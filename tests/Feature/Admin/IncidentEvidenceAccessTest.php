<?php

use App\Models\Incident;
use App\Models\User;
use Illuminate\Support\Facades\Storage;

beforeEach(function () {
    // Create an administrator.
    $this->admin = User::factory()->create([
        'role' => 'administrator',
    ]);

    // Create a community user.
    $this->communityUser = User::factory()->create([
        'role' => 'community_user',
    ]);

    // Create the incident reporter.
    $this->reporter = User::factory()->create([
        'role' => 'community_user',
    ]);

    // Create a pending incident.
    $this->incident = (new Incident)->forceFill([
        'user_id' => $this->reporter->id,
        'category' => 'Robbery',
        'incident_date' => now()->toDateString(),
        'incident_time' => '20:30:00',
        'description' => 'Test incident description.',
        'location_description' => 'Near a local street.',
        'latitude' => 14.7000000,
        'longitude' => 120.9500000,
        'source_type' => 'community_user',
        'status' => 'pending',
    ]);

    $this->incident->save();

    // Create a fake private storage disk.
    Storage::fake('local');

    // Store a test evidence image.
    $this->evidencePath = 'private/evidence.jpg';

    Storage::disk('local')->put(
        $this->evidencePath,
        'fake-jpeg-content'
    );

    // Create the database record for the evidence.
    $this->image = $this->incident->images()->create([
        'path' => $this->evidencePath,
        'mime_type' => 'image/jpeg',
        'size_bytes' => 12345,
    ]);
});

test('guests cannot access private incident evidence', function () {
    $this->get(route('admin.incidents.evidence', [
        'incident' => $this->incident->id,
        'image' => $this->image->id,
    ]))->assertRedirect(route('login'));
});

test('community users cannot access private incident evidence', function () {
    $this->actingAs($this->communityUser)
        ->get(route('admin.incidents.evidence', [
            'incident' => $this->incident->id,
            'image' => $this->image->id,
        ]))
        ->assertForbidden();
});

test('administrators can access valid private incident evidence', function () {
    $this->actingAs($this->admin)
        ->get(route('admin.incidents.evidence', [
            'incident' => $this->incident->id,
            'image' => $this->image->id,
        ]))
        ->assertOk()
        ->assertHeader('Content-Type', 'image/jpeg')
        ->assertHeader('Cache-Control', 'no-store, private')
        ->assertHeader('X-Content-Type-Options', 'nosniff')
        ->assertStreamedContent('fake-jpeg-content');
});

test('evidence cannot be accessed through a different incident', function () {
    // Create another incident.
    $otherIncident = $this->incident->replicate();
    $otherIncident->save();

    $this->actingAs($this->admin)
        ->get(route('admin.incidents.evidence', [
            'incident' => $otherIncident->id,
            'image' => $this->image->id,
        ]))
        ->assertNotFound();
});

test('unsupported evidence MIME types are rejected', function () {
    // Change the image MIME type to an unsupported format.
    $this->image->update([
        'mime_type' => 'application/pdf',
    ]);

    $this->actingAs($this->admin)
        ->get(route('admin.incidents.evidence', [
            'incident' => $this->incident->id,
            'image' => $this->image->id,
        ]))
        ->assertNotFound();
});

test('missing private evidence files return not found', function () {
    // Remove the evidence file from storage.
    Storage::disk('local')->delete($this->evidencePath);

    $this->actingAs($this->admin)
        ->get(route('admin.incidents.evidence', [
            'incident' => $this->incident->id,
            'image' => $this->image->id,
        ]))
        ->assertNotFound();
});
