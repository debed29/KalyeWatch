<?php

namespace App\Http\Controllers\Settings;

use App\Http\Controllers\Controller;
use App\Http\Requests\Settings\PasswordUpdateRequest;
use App\Http\Requests\Settings\TwoFactorAuthenticationRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;
use Illuminate\Support\Facades\Mail;
use Illuminate\Validation\ValidationException;
use Throwable;
use Inertia\Response;
use Illuminate\Validation\Rules\Password;

class SecurityController extends Controller
{
    /**
     * Verification code lifetime in minutes.
     */
    private const CODE_EXPIRATION_MINUTES = 10;

    /**
     * Maximum incorrect verification code attempts.
     */
    private const MAX_CODE_ATTEMPTS = 5;

    /**
     * Show the user's security settings page.
     */
    public function edit(TwoFactorAuthenticationRequest $request): Response
    {
        $email = (string) $request->user()->email;
        $atPosition = strrpos($email, '@');

        $maskedEmail = $atPosition !== false && $atPosition > 1
            ? substr($email, 0, 1)
                .str_repeat('*', max(3, $atPosition - 1))
                .substr($email, $atPosition)
            : $email;

        return Inertia::render('settings/security', [
            'passwordRules' => Password::defaults()->toPasswordRulesString(),
            'emailAddress' => $maskedEmail,
            'passwordUpdated' => (bool) $request->session()->get(
                'password_updated',
                false
            ),
        ]);
    }

    /**
     * Send a six-digit verification code to the user's registered email.
     */
    public function sendVerificationCode(
        Request $request
    ): RedirectResponse {
        // Verify the user's current password before sending a code.
        $request->validate([
            'current_password' => [
                'required',
                'string',
                'current_password',
            ],
        ]);

        $user = $request->user();

        // Generate a cryptographically secure six-digit code.
        $code = (string) random_int(100000, 999999);

        try {
            Mail::raw(
                "Hello {$user->name},\n\n"
                ."Your KalyeWatch password change verification code is:\n\n"
                ."{$code}\n\n"
                ."This code expires in "
                .self::CODE_EXPIRATION_MINUTES
                ." minutes and can only be used once.\n\n"
                ."If you did not request this password change, "
                ."please ignore this email and secure your account.\n\n"
                ."KalyeWatch Security Team",
                function ($message) use ($user): void {
                    $message
                        ->to($user->email, $user->name)
                        ->subject(
                            'KalyeWatch Password Change Verification Code'
                        );
                }
            );
        } catch (Throwable $exception) {
            report($exception);

            return back()->withErrors([
                'current_password' =>
                    'We could not send the verification email. '
                    .'Please check your email configuration and try again.',
            ]);
        }

        // Store only the hashed code, never the original code.
        $cacheKey = $this->verificationCacheKey($user->id);

        Cache::put(
            $cacheKey,
            [
                'code_hash' => Hash::make($code),
                'expires_at' => now()
                    ->addMinutes(self::CODE_EXPIRATION_MINUTES)
                    ->timestamp,
                'attempts' => 0,
            ],
            now()->addMinutes(self::CODE_EXPIRATION_MINUTES)
        );

        return back()->with(
            'status',
            'password-verification-sent'
        );
    }

    /**
     * Update the user's password after successful email verification.
     */
    public function update(
        PasswordUpdateRequest $request
    ): RedirectResponse {
        $validated = $request->validated();
        $user = $request->user();

        $cacheKey = $this->verificationCacheKey($user->id);

        $verification = Cache::get($cacheKey);

        // Make sure an active verification code exists.
        if (
            ! is_array($verification) ||
            ! isset(
                $verification['code_hash'],
                $verification['expires_at'],
                $verification['attempts']
            ) ||
            now()->timestamp > (int) $verification['expires_at']
        ) {
            Cache::forget($cacheKey);

            throw ValidationException::withMessages([
                'email_verification_code' =>
                    'Your verification code has expired. '
                    .'Please request a new code.',
            ]);
        }

        // Stop repeated incorrect attempts.
        if ((int) $verification['attempts'] >= self::MAX_CODE_ATTEMPTS) {
            Cache::forget($cacheKey);

            throw ValidationException::withMessages([
                'email_verification_code' =>
                    'Too many incorrect attempts. Please request a new code.',
            ]);
        }

        // Compare the submitted code with the stored hash.
        $codeIsValid = Hash::check(
            (string) $validated['email_verification_code'],
            (string) $verification['code_hash']
        );

        if (! $codeIsValid) {
            $verification['attempts']++;

            if (
                $verification['attempts'] >= self::MAX_CODE_ATTEMPTS
            ) {
                Cache::forget($cacheKey);

                throw ValidationException::withMessages([
                    'email_verification_code' =>
                        'Too many incorrect attempts. '
                        .'Please request a new verification code.',
                ]);
            }

            // Keep the verification record only for its remaining lifetime.
            $remainingSeconds = max(
                1,
                (int) $verification['expires_at'] - now()->timestamp
            );

            Cache::put(
                $cacheKey,
                $verification,
                now()->addSeconds($remainingSeconds)
            );

            throw ValidationException::withMessages([
                'email_verification_code' =>
                    'The verification code is incorrect. Please try again.',
            ]);
        }

        // Consume the verification code so it cannot be reused.
        Cache::forget($cacheKey);

        // Update the user's password using Laravel's password hashing cast.
        $user->update([
            'password' => $validated['password'],
        ]);

        // Show the existing KalyeWatch success toast.
        Inertia::flash('toast', [
            'type' => 'success',
            'message' => __('Password changed successfully.'),
        ]);

        // Return to Security Settings with a five-second success state.
        return to_route('security.edit')
            ->with('password_updated', true);
    }

    /**
     * Create a user-specific verification cache key.
     */
    private function verificationCacheKey(int $userId): string
    {
        return "password-change-verification:{$userId}";
    }
}
