<?php

use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Inertia\Testing\AssertableInertia as Assert;
use Laravel\Fortify\Features;
use Illuminate\Support\Facades\Cache;

test('security page is displayed', function () {
    $this->skipUnlessFortifyHas(Features::twoFactorAuthentication());

    Features::twoFactorAuthentication([
        'confirm' => true,
        'confirmPassword' => true,
    ]);

    $user = User::factory()->create();

    $this->actingAs($user)
        ->get(route('security.edit'))
        ->assertInertia(fn (Assert $page) => $page
            ->component('settings/security')
            ->where('canManageTwoFactor', true)
            ->where('twoFactorEnabled', false),
        );
});

test('security page renders without two factor when feature is disabled', function () {
    $this->skipUnlessFortifyHas(Features::twoFactorAuthentication());

    config(['fortify.features' => []]);

    $user = User::factory()->create();

    $this->actingAs($user)
        ->get(route('security.edit'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('settings/security')
            ->where('canManageTwoFactor', false)
            ->missing('twoFactorEnabled')
            ->missing('requiresConfirmation'),
        );
});

test('password can be updated after email verification', function () {
    $user = User::factory()->create();

    // Simulate a verification code that was sent to the user's email.
    // The actual code is stored as a hash.
    Cache::put(
        "password-change-verification:{$user->id}",
        [
            'code_hash' => Hash::make('123456'),
            'expires_at' => now()->addMinutes(10)->timestamp,
            'attempts' => 0,
        ],
        now()->addMinutes(10)
    );

    $response = $this
        ->actingAs($user)
        ->from(route('security.edit'))
        ->put(route('user-password.update'), [
            'current_password' => 'password',
            'email_verification_code' => '123456',
            'password' => 'new-password',
            'password_confirmation' => 'new-password',
        ]);

    $response
        ->assertSessionHasNoErrors()
        ->assertRedirect(route('security.edit'))
        ->assertSessionHas('password_updated', true);

    expect(Hash::check(
        'new-password',
        $user->refresh()->password
    ))->toBeTrue();

    // Verify that the email code cannot be reused.
    expect(Cache::missing(
        "password-change-verification:{$user->id}"
    ))->toBeTrue();
});