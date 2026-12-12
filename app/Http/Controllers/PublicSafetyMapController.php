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

    /**
     * Maximum distance allowed when matching an incident to one of
     * multiple street segments that share the same name.
     */
    private const MAX_SEGMENT_MATCH_DISTANCE_METERS = 150.0;

    public function __invoke(): Response
    {
        // Load the street geometry prepared for Barangay Panghulo.
        $streetFile = resource_path('data/panghulo-streets.geojson');

        if (! File::exists($streetFile)) {
            abort(500, 'The Panghulo street map data could not be found.');
        }

        $streetData = json_decode(File::get($streetFile), true);

        if (
            ! is_array($streetData) ||
            ! isset($streetData['features']) ||
            ! is_array($streetData['features'])
        ) {
            abort(500, 'The Panghulo street map data is invalid.');
        }

        /*
         * Prepare each GeoJSON feature independently.
         * The feature ID distinguishes road segments with identical names.
         */
        $streetFeatures = [];
        $featuresByStreet = [];

        foreach ($streetData['features'] as $index => $feature) {
            $properties = $feature['properties'] ?? [];
            $geometry = $feature['geometry'] ?? null;
            $name = $properties['name'] ?? null;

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

            $featureId = (string) (
                $feature['id']
                ?? $properties['@id']
                ?? "street-feature-{$index}"
            );

            $streetKey = $this->normalizeStreetName($name);

            if ($streetKey === '') {
                continue;
            }

            $street = [
                'id' => $featureId,
                'name' => $name,
                'street_key' => $streetKey,
                'road_type' => $properties['highway'] ?? 'unknown',
                'geometry' => $geometry,
            ];

            $streetFeatures[] = $street;
            $featuresByStreet[$streetKey][] = $street;
        }

        // Initialize independent statistics for every road feature.
        $statisticsByFeature = [];

        foreach ($streetFeatures as $street) {
            $statisticsByFeature[$street['id']] = [
                'total' => 0,
                'categories' => [],
                'severities' => [],
            ];
        }

        /*
         * Retrieve verified incidents only.
         * Coordinates are used internally for matching and are never
         * returned as part of the public map response.
         */
        $incidents = Incident::query()
            ->where('status', 'verified')
            ->get([
                'location_description',
                'latitude',
                'longitude',
                'category',
                'severity',
            ]);

        foreach ($incidents as $incident) {
            $streetKey = $this->normalizeStreetName(
                $incident->location_description
            );

            $candidates = $featuresByStreet[$streetKey] ?? [];

            if (count($candidates) === 0) {
                continue;
            }

            $selectedFeature = null;

            /*
             * Preserve existing name-based matching when there is
             * only one road feature with the reported street name.
             */
            if (count($candidates) === 1) {
                $selectedFeature = $candidates[0];
            } else {
                /*
                 * Duplicate street names require coordinates so the
                 * incident can be matched to the correct road segment.
                 */
                if (
                    $incident->latitude === null ||
                    $incident->longitude === null
                ) {
                    continue;
                }

                $nearestDistance = INF;

                foreach ($candidates as $candidate) {
                    $distance = $this->distanceToGeometryMeters(
                        (float) $incident->latitude,
                        (float) $incident->longitude,
                        $candidate['geometry']
                    );

                    if ($distance < $nearestDistance) {
                        $nearestDistance = $distance;
                        $selectedFeature = $candidate;
                    }
                }

                // Do not assign an incident too far from any candidate.
                if (
                    $nearestDistance >
                    self::MAX_SEGMENT_MATCH_DISTANCE_METERS
                ) {
                    continue;
                }
            }

            if ($selectedFeature === null) {
                continue;
            }

            $featureId = $selectedFeature['id'];

            // Count the incident only against its selected road segment.
            $statisticsByFeature[$featureId]['total']++;

            $category = $incident->category;

            $statisticsByFeature[$featureId]['categories'][$category] =
                ($statisticsByFeature[$featureId]['categories'][$category] ?? 0) + 1;

            $severity = $incident->severity ?: 'Not assigned';

            $statisticsByFeature[$featureId]['severities'][$severity] =
                ($statisticsByFeature[$featureId]['severities'][$severity] ?? 0) + 1;
        }

        /*
         * Prepare the public street features.
         * Duplicate street names receive distinct display labels.
         */
        $streets = [];
        $segmentCounters = [];

        foreach ($streetFeatures as $street) {
            $featureId = $street['id'];
            $streetKey = $street['street_key'];

            $sameNameCount = count($featuresByStreet[$streetKey]);

            $displayName = $street['name'];

            if ($sameNameCount > 1) {
                $segmentCounters[$streetKey] =
                    ($segmentCounters[$streetKey] ?? 0) + 1;

                $displayName .= ' — Segment '
                    .$segmentCounters[$streetKey]
                    .' of '
                    .$sameNameCount;
            }

            $statistics = $statisticsByFeature[$featureId];
            $total = $statistics['total'];

            // Only disclose categories with at least five incidents.
            $publicCategories = [];

            if ($total >= self::MINIMUM_PUBLIC_GROUP_SIZE) {
                foreach ($statistics['categories'] as $category => $count) {
                    if ($count >= self::MINIMUM_PUBLIC_GROUP_SIZE) {
                        $publicCategories[] = $category;
                    }
                }
            }

            // Only disclose severity labels with at least five incidents.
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
                'id' => $featureId,
                'name' => $street['name'],
                'display_name' => $displayName,
                'road_type' => $street['road_type'],
                'geometry' => $street['geometry'],

                // Return only privacy-protected aggregate information.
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
     * Calculate the shortest distance from a point to a street geometry.
     *
     * Uses a local meter-based projection suitable for the small
     * geographic area covered by Barangay Panghulo.
     */
    private function distanceToGeometryMeters(
        float $latitude,
        float $longitude,
        array $geometry
    ): float {
        $lines = match ($geometry['type'] ?? null) {
            'LineString' => [$geometry['coordinates'] ?? []],
            'MultiLineString' => $geometry['coordinates'] ?? [],
            default => [],
        };

        $metersPerLongitudeDegree =
            111320.0 * cos(deg2rad($latitude));

        $metersPerLatitudeDegree = 110574.0;

        $pointX = $longitude * $metersPerLongitudeDegree;
        $pointY = $latitude * $metersPerLatitudeDegree;

        $minimumDistance = INF;

        foreach ($lines as $line) {
            if (! is_array($line) || count($line) < 2) {
                continue;
            }

            for ($i = 0; $i < count($line) - 1; $i++) {
                $start = $line[$i];
                $end = $line[$i + 1];

                if (
                    ! is_array($start) ||
                    ! is_array($end) ||
                    count($start) < 2 ||
                    count($end) < 2 ||
                    ! is_numeric($start[0]) ||
                    ! is_numeric($start[1]) ||
                    ! is_numeric($end[0]) ||
                    ! is_numeric($end[1])
                ) {
                    continue;
                }

                // Convert line endpoints to approximate meters.
                $startX = (float) $start[0] *
                    $metersPerLongitudeDegree;
                $startY = (float) $start[1] *
                    $metersPerLatitudeDegree;

                $endX = (float) $end[0] *
                    $metersPerLongitudeDegree;
                $endY = (float) $end[1] *
                    $metersPerLatitudeDegree;

                $deltaX = $endX - $startX;
                $deltaY = $endY - $startY;

                $lengthSquared =
                    ($deltaX * $deltaX) + ($deltaY * $deltaY);

                if ($lengthSquared <= 0) {
                    $closestX = $startX;
                    $closestY = $startY;
                } else {
                    // Project the incident point onto the line segment.
                    $position = (
                        (($pointX - $startX) * $deltaX) +
                        (($pointY - $startY) * $deltaY)
                    ) / $lengthSquared;

                    // Keep the projection inside the segment.
                    $position = max(0.0, min(1.0, $position));

                    $closestX = $startX + ($position * $deltaX);
                    $closestY = $startY + ($position * $deltaY);
                }

                $distance = sqrt(
                    (($pointX - $closestX) ** 2) +
                    (($pointY - $closestY) ** 2)
                );

                $minimumDistance = min(
                    $minimumDistance,
                    $distance
                );
            }
        }

        return $minimumDistance;
    }

    /**
     * Convert an incident count into a privacy-protected density range.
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
     * Normalize street names for consistent matching.
     */
    private function normalizeStreetName(string $name): string
    {
        $normalized = mb_strtolower(trim($name));

        $normalized = preg_replace(
            '/[^\p{L}\p{N}]+/u',
            ' ',
            $normalized
        );

        return trim(
            preg_replace('/\s+/u', ' ', $normalized) ?? ''
        );
    }
}
