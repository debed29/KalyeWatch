<?php

use App\Models\Incident;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

// Prepare a community reporter for the map tests.
beforeEach(function () {
    $this->reporter = User::factory()->create([
        'role' => 'community_user',
    ]);
});

/**
 * Create an incident for public safety map testing.
 *
 * @param  array<string, mixed>  $overrides
 */
function createPublicSafetyMapIncident(
    User $reporter,
    array $overrides = []
): Incident {
    $incident = (new Incident)->forceFill(array_merge([
        'user_id' => $reporter->id,
        'category' => 'Theft or Robbery',
        'incident_date' => now()->subDays(2)->toDateString(),
        'incident_time' => '20:30:00',
        'description' => 'Private test incident description.',
        'location_description' => 'Rodriguez Street',
        'latitude' => 14.6850229,
        'longitude' => 120.9548916,
        'source_type' => 'community_user',
        'status' => 'verified',
        'severity' => 'High',
        'verified_at' => now(),
    ], $overrides));

    $incident->save();

    return $incident;
}

test('public safety map is accessible without authentication', function () {
    $this->get(route('safety-map.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('safety-map/index')
            ->has('streets')
        );
});

test('public safety map suppresses street statistics below five incidents', function () {
    // Four reports must not be publicly identifiable by street.
    for ($i = 0; $i < 4; $i++) {
        createPublicSafetyMapIncident($this->reporter);
    }

    $this->get(route('safety-map.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('safety-map/index')
            ->where('streets.0.name', 'Rodriguez Street')
            ->where('streets.0.statistics.density_band', 'insufficient')
            ->where('streets.0.statistics.categories', [])
            ->where('streets.0.statistics.severities', [])
            ->missing('streets.0.statistics.total')
            ->missing('streets.0.statistics.recent_dates')
            ->where('totalVerifiedIncidentsBand', 'insufficient')
            ->missing('totalVerifiedIncidents')
        );
});

test('public safety map displays broad ranges and only sufficiently large categories', function () {
    // Five reports in one category.
    for ($i = 0; $i < 5; $i++) {
        createPublicSafetyMapIncident($this->reporter, [
            'category' => 'Theft or Robbery',
            'severity' => 'High',
        ]);
    }

    // Two reports in small groups must be suppressed.
    for ($i = 0; $i < 2; $i++) {
        createPublicSafetyMapIncident($this->reporter, [
            'category' => 'Vandalism',
            'severity' => 'Moderate',
        ]);
    }

    $this->get(route('safety-map.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('safety-map/index')
            ->where('streets.0.name', 'Rodriguez Street')
            ->where('streets.0.statistics.density_band', '5-9')
            ->where('streets.0.statistics.categories', [
                'Theft or Robbery',
            ])
            ->where('streets.0.statistics.severities', [
                'High',
            ])
            ->missing('streets.0.statistics.total')
            ->missing('streets.0.statistics.recent_dates')
            ->where('totalVerifiedIncidentsBand', '5-9')
            ->missing('totalVerifiedIncidents')
        );
});

test('public safety map excludes incidents that are not verified', function () {
    // Five pending incidents must not appear in public statistics.
    for ($i = 0; $i < 5; $i++) {
        createPublicSafetyMapIncident($this->reporter, [
            'status' => 'pending',
            'verified_at' => null,
        ]);
    }

    $this->get(route('safety-map.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('safety-map/index')
            ->where('streets.0.statistics.density_band', 'insufficient')
            ->where('totalVerifiedIncidentsBand', 'insufficient')
        );
});
