<?php

use App\Http\Controllers\Settings\ProfileController;
use App\Http\Controllers\Settings\SecurityController;
use Illuminate\Support\Facades\Route;

// Profile settings are available to authenticated users.
Route::middleware(['auth'])->group(function () {
    Route::redirect('settings', '/settings/profile');

    Route::get('settings/profile', [
        ProfileController::class,
        'edit',
    ])->name('profile.edit');

    Route::patch('settings/profile', [
        ProfileController::class,
        'update',
    ])->name('profile.update');
});

// Additional settings require email verification.

// Additional settings require email verification.
Route::middleware(['auth', 'verified'])->group(function () {
    Route::delete('settings/profile', [
        ProfileController::class,
        'destroy',
    ])->name('profile.destroy');

    Route::get('settings/security', [
        SecurityController::class,
        'edit',
    ])->name('security.edit');

    // Send the password change verification code to the user's email.
    Route::post('settings/password/verification-code', [
        SecurityController::class,
        'sendVerificationCode',
    ])
        ->middleware('throttle:3,1')
        ->name('user-password.verification-code');

    // Update the password only after email verification.
    Route::put('settings/password', [
        SecurityController::class,
        'update',
    ])
        ->middleware('throttle:6,1')
        ->name('user-password.update');

    Route::inertia('settings/appearance', 'settings/appearance')
        ->name('appearance.edit');
});