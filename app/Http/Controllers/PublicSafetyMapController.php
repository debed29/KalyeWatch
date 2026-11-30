<?php

namespace App\Http\Controllers;

use App\Models\Incident;
use Illuminate\Support\Facades\File;
use Inertia\Inertia;
use Inertia\Response;

class PublicSafetyMapController extends Controller
{
    /**
     * Minimum number of incidents required before public disclosure.
     */
    private const MINIMUM_PUBLIC_GROUP_SIZE = 5;

    public function __invoke(): Response
    {
        // Load the street geometry prepared for Barangay Panghulo.
        $streetFile = resource_path('data/panghulo-streets.geojson');

        if (! File::exists($streetFile)) {
            abort(500, 'The Panghulo street map data could not be found.');
        }

        $streetData = json_decode(
            File::get($streetFile),
            true
        );

        if (
            ! is_array($streetData) ||
            ! isset($streetData['features']) ||
            ! is_array($streetData['features'])
        ) {
            abort(500, 'The Panghulo street map data is invalid.');
        }

        // Retrieve verified incidents only.
        // Exact coordinates, dates, descriptions, and reporter information
        // are not included in the public response.
        $incidents = Incident::query()
            ->where('status', 'verified')
            ->get([
                'location_description',
                'category',
                'severity',
            ]);

        // Group verified statistics by normalized street name.
        $statisticsByStreet = [];

        foreach ($incidents as $incident) {
            $streetKey = $this->normalizeStreetName(
                $incident->location_description
            );

            // Ignore locations that cannot be matched to a named street.
            if ($streetKey === '') {
                continue;
            }

            if (! isset($statisticsByStreet[$streetKey])) {
                $statisticsByStreet[$streetKey] = [
                    'total' => 0,
                    'categories' => [],
                    'severities' => [],
                ];
            }

            $statisticsByStreet[$streetKey]['total']++;

            // Count incidents by category internally.
            $category = $incident->category;

            $statisticsByStreet[$streetKey]['categories'][$category] =
                ($statisticsByStreet[$streetKey]['categories'][$category] ?? 0) + 1;

            // Count incidents by severity internally.
            $severity = $incident->severity ?: 'Not assigned';

            $statisticsByStreet[$streetKey]['severities'][$severity] =
                ($statisticsByStreet[$streetKey]['severities'][$severity] ?? 0) + 1;
        }

        // Prepare public street features.
        // Multiple road segments with the same name share one statistic.
        $streets = [];

        foreach ($streetData['features'] as $feature) {
            $properties = $feature['properties'] ?? [];
            $geometry = $feature['geometry'] ?? null;
            $name = $properties['name'] ?? null;

            // Only display named streets with valid line geometry.
            if (
                ! is_string($name) ||
                ! is_array($geometry) ||
                ! in_array(
                    $geometry['type'] ?? null,
                    ['LineString', 'MultiLineString'],
                    true
                )
            ) {
                continue;
            }

            $streetKey = $this->normalizeStreetName($name);

            $statistics = $statisticsByStreet[$streetKey] ?? [
                'total' => 0,
                'categories' => [],
                'severities' => [],
            ];

            $total = $statistics['total'];

            // Only disclose category labels with at least five reports.
            $publicCategories = [];

            if ($total >= self::MINIMUM_PUBLIC_GROUP_SIZE) {
                foreach ($statistics['categories'] as $category => $count) {
                    if ($count >= self::MINIMUM_PUBLIC_GROUP_SIZE) {
                        $publicCategories[] = $category;
                    }
                }
            }

            // Only disclose severity labels with at least five reports.
            $publicSeverities = [];

            if ($total >= self::MINIMUM_PUBLIC_GROUP_SIZE) {
                foreach ($statistics['severities'] as $severity => $count) {
                    if ($count >= self::MINIMUM_PUBLIC_GROUP_SIZE) {
                        $publicSeverities[] = $severity;
                    }
                }
            }

            sort($publicCategories);
            sort($publicSeverities);

            $streets[] = [
                'name' => $name,
                'road_type' => $properties['highway'] ?? 'unknown',

                // Public street geometry contains no incident coordinates.
                'geometry' => $geometry,

                // Only privacy-protected aggregate information is returned.
                'statistics' => [
                    'density_band' => $this->densityBand($total),
                    'categories' => $publicCategories,
                    'severities' => $publicSeverities,
                ],
            ];
        }

        return Inertia::render('safety-map/index', [
            'streets' => $streets,

            // Never expose the exact barangay-wide incident total.
            'totalVerifiedIncidentsBand' => $this->densityBand(
                $incidents->count()
            ),
        ]);
    }

    /**
     * Convert an incident count into a broad public density range.
     */
    private function densityBand(int $count): string
    {
        return match (true) {
            $count < self::MINIMUM_PUBLIC_GROUP_SIZE => 'insufficient',
            $count < 10 => '5-9',
            $count < 20 => '10-19',
            default => '20+',
        };
    }

    /**
     * Normalize street labels for consistent matching.
     */
    private function normalizeStreetName(string $name): string
    {
        $normalized = mb_strtolower(trim($name));

        // Replace punctuation with spaces and normalize repeated whitespace.
        $normalized = preg_replace('/[^\p{L}\p{N}]+/u', ' ', $normalized);

        return trim(preg_replace('/\s+/u', ' ', $normalized) ?? '');
    }
}
