import { Head, Link, router } from '@inertiajs/react';
import { useEffect } from 'react';

export default function EmailVerified() {
    useEffect(() => {
        const redirectTimer = window.setTimeout(() => {
            router.visit('/login', {
                replace: true,
            });
        }, 5000);

        return () => window.clearTimeout(redirectTimer);
    }, []);

    return (
        <>
            <Head title="Email Successfully Verified" />

            <div className="flex flex-col items-center gap-5 py-6 text-center">
                {/* Success icon */}
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="44"
                        height="44"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M20 6 9 17l-5-5" />
                    </svg>
                </div>

                {/* Success message */}
                <div className="space-y-2">
                    <h1 className="text-2xl font-bold tracking-tight">
                        Email Successfully Verified!
                    </h1>

                    <p className="max-w-md text-sm text-muted-foreground">
                        Congratulations! Your KalyeWatch account has been
                        successfully verified. You can now sign in to your
                        account and access community safety features.
                    </p>
                </div>

                {/* Automatic redirect information */}
                <div className="w-full space-y-2 rounded-lg bg-muted p-4">
                    <p className="text-sm font-medium">Verification Complete</p>

                    <p className="text-sm text-muted-foreground">
                        You will be redirected to the login page in 5 seconds.
                    </p>
                </div>

                {/* Manual login option */}
                <Link
                    href="/login"
                    className="text-sm font-medium text-primary underline underline-offset-4"
                >
                    Continue to Login Now
                </Link>
            </div>
        </>
    );
}

EmailVerified.layout = {
    title: 'Email Verification Successful',
    description: 'Your KalyeWatch account is now verified.',
};
