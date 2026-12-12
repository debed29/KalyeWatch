
import { Head, router, useForm } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';

import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

import SecurityController, {
    edit,
} from '@/actions/App/Http/Controllers/Settings/SecurityController';

type Props = {
    passwordRules: string;
    emailAddress: string;
    passwordUpdated?: boolean;
};

export default function Security(props: Props) {
    const form = useForm({
        current_password: '',
        email_verification_code: '',
        password: '',
        password_confirmation: '',
    });

    const [codeSent, setCodeSent] = useState(false);
    const [sendingCode, setSendingCode] = useState(false);
    const [passwordUpdated, setPasswordUpdated] = useState(
        props.passwordUpdated ?? false,
    );

    /*
     * After a successful password change, keep the success message visible
     * for five seconds, then refresh the Security Settings page.
     */
    useEffect(() => {
        if (!passwordUpdated) {
            return;
        }

        const redirectTimer = window.setTimeout(() => {
            router.visit('/settings/security', {
                replace: true,
            });
        }, 5000);

        return () => {
            window.clearTimeout(redirectTimer);
        };
    }, [passwordUpdated]);

    /**
     * Request an email verification code.
     */
    function requestVerificationCode() {
        form.clearErrors();
        setSendingCode(true);

        router.post(
            '/settings/password/verification-code',
            {
                current_password: form.data.current_password,
            },
            {
                preserveScroll: true,

                onSuccess: () => {
                    setCodeSent(true);
                    form.clearErrors('current_password');
                    form.clearErrors('email_verification_code');
                },

                onError: (errors) => {
                    if (errors.current_password) {
                        form.setError(
                            'current_password',
                            errors.current_password,
                        );
                    }
                },

                onFinish: () => {
                    setSendingCode(false);
                },
            },
        );
    }

    /**
     * Submit the password change after entering the email code.
     */
    function updatePassword(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        form.put('/settings/password', {
            preserveScroll: true,

            onSuccess: () => {
                form.reset();
                setCodeSent(false);
                setPasswordUpdated(true);
            },
        });
    }

    return (
        <>
            <Head title="Security settings" />

            <h1 className="sr-only">Security settings</h1>

            <div className="space-y-6">
                {/* Successful password update message */}
                {passwordUpdated && (
                    <div
                        role="status"
                        aria-live="polite"
                        className="rounded-xl border border-emerald-300 bg-emerald-50 p-4 dark:border-emerald-800 dark:bg-emerald-950/40"
                    >
                        <div className="flex items-start gap-3">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-lg text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300">
                                ✓
                            </span>

                            <div>
                                <h3 className="font-semibold text-emerald-900 dark:text-emerald-200">
                                    Password changed successfully!
                                </h3>

                                <p className="mt-1 text-sm text-emerald-800 dark:text-emerald-300">
                                    Your account password has been updated.
                                </p>

                                <p className="mt-2 text-xs text-emerald-700 dark:text-emerald-400">
                                    Returning to Security Settings in 5
                                    seconds...
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                <Heading
                    variant="small"
                    title="Update password"
                    description="Verify your email address before changing your account password."
                />

                <form onSubmit={updatePassword} className="space-y-6">
                    {/* Current password */}
                    <div className="grid gap-2">
                        <Label htmlFor="current_password">
                            Current password
                        </Label>

                        <PasswordInput
                            id="current_password"
                            name="current_password"
                            value={form.data.current_password}
                            onChange={(event) =>
                                form.setData(
                                    'current_password',
                                    event.target.value,
                                )
                            }
                            className="mt-1 block w-full"
                            autoComplete="current-password"
                            placeholder="Enter your current password"
                            required
                        />

                        <InputError
                            message={form.errors.current_password}
                        />
                    </div>

                    {/* Email verification request */}
                    {!codeSent && (
                        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-900">
                            <div className="space-y-2">
                                <h3 className="font-semibold text-gray-900 dark:text-white">
                                    Email verification required
                                </h3>

                                <p className="text-sm leading-6 text-gray-600 dark:text-gray-400">
                                    We will send a six-digit verification code
                                    to your registered email address:
                                </p>

                                <p className="font-semibold text-emerald-700 dark:text-emerald-400">
                                    {props.emailAddress}
                                </p>

                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                    For your protection, your current password
                                    must be confirmed before sending the code.
                                </p>
                            </div>

                            <Button
                                type="button"
                                disabled={
                                    sendingCode ||
                                    !form.data.current_password.trim() ||
                                    passwordUpdated
                                }
                                onClick={requestVerificationCode}
                                className="mt-4"
                            >
                                {sendingCode
                                    ? 'Sending verification code...'
                                    : 'Send Verification Code'}
                            </Button>
                        </div>
                    )}

                    {/* Show these fields after the verification email is sent. */}
                    {codeSent && (
                        <>
                            {/* Email code */}
                            <div className="space-y-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900 dark:bg-emerald-950/20">
                                <div>
                                    <h3 className="font-semibold text-emerald-900 dark:text-emerald-200">
                                        Verification code sent
                                    </h3>

                                    <p className="mt-1 text-sm leading-6 text-emerald-800 dark:text-emerald-300">
                                        A six-digit code was sent to{' '}
                                        <strong>{props.emailAddress}</strong>.
                                        Enter the code from your email. It
                                        expires in 10 minutes.
                                    </p>
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="email_verification_code">
                                        Email verification code
                                    </Label>

                                    <Input
                                        id="email_verification_code"
                                        name="email_verification_code"
                                        type="text"
                                        inputMode="numeric"
                                        autoComplete="one-time-code"
                                        pattern="[0-9]{6}"
                                        maxLength={6}
                                        value={
                                            form.data.email_verification_code
                                        }
                                        onChange={(event) => {
                                            const value =
                                                event.target.value.replace(
                                                    /\D/g,
                                                    '',
                                                );

                                            form.setData(
                                                'email_verification_code',
                                                value,
                                            );

                                            form.clearErrors(
                                                'email_verification_code',
                                            );
                                        }}
                                        placeholder="Enter 6-digit code"
                                        className="max-w-sm text-center text-lg tracking-[0.4em]"
                                        required
                                    />

                                    <InputError
                                        message={
                                            form.errors.email_verification_code
                                        }
                                    />
                                </div>

                                <Button
                                    type="button"
                                    variant="outline"
                                    disabled={sendingCode || form.processing}
                                    onClick={requestVerificationCode}
                                >
                                    {sendingCode
                                        ? 'Sending...'
                                        : 'Resend Verification Code'}
                                </Button>
                            </div>

                            {/* New password */}
                            <div className="grid gap-2">
                                <Label htmlFor="password">
                                    New password
                                </Label>

                                <PasswordInput
                                    id="password"
                                    name="password"
                                    value={form.data.password}
                                    onChange={(event) =>
                                        form.setData(
                                            'password',
                                            event.target.value,
                                        )
                                    }
                                    className="mt-1 block w-full"
                                    autoComplete="new-password"
                                    placeholder="Enter your new password"
                                    passwordrules={props.passwordRules}
                                    required
                                />

                                <InputError message={form.errors.password} />
                            </div>

                            {/* Confirm password */}
                            <div className="grid gap-2">
                                <Label htmlFor="password_confirmation">
                                    Confirm new password
                                </Label>

                                <PasswordInput
                                    id="password_confirmation"
                                    name="password_confirmation"
                                    value={form.data.password_confirmation}
                                    onChange={(event) =>
                                        form.setData(
                                            'password_confirmation',
                                            event.target.value,
                                        )
                                    }
                                    className="mt-1 block w-full"
                                    autoComplete="new-password"
                                    placeholder="Confirm your new password"
                                    passwordrules={props.passwordRules}
                                    required
                                />

                                <InputError
                                    message={
                                        form.errors.password_confirmation
                                    }
                                />
                            </div>

                            {/* Submit password update */}
                            <div className="flex items-center gap-4">
                                <Button
                                    type="submit"
                                    disabled={
                                        form.processing ||
                                        sendingCode ||
                                        passwordUpdated ||
                                        form.data.email_verification_code
                                            .length !== 6
                                    }
                                >
                                    {form.processing
                                        ? 'Updating password...'
                                        : 'Verify and Update Password'}
                                </Button>
                            </div>
                        </>
                    )}
                </form>
            </div>
        </>
    );
}

Security.layout = {
    breadcrumbs: [
        {
            title: 'Security settings',
            href: edit(),
        },
    ],
};
