
import { Form, Head, Link } from '@inertiajs/react';

import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { store } from '@/routes/login';
import { request } from '@/routes/password';

type Props = {
    status?: string;
    canResetPassword: boolean;
};

export default function Login({ status, canResetPassword }: Props) {
    return (
        <>
            <Head title="Log in" />

            <Form
                {...store.form()}
                resetOnSuccess={['password']}
                className="flex flex-col gap-4"
            >
                {({ processing, errors }) => (
                    <div className="grid gap-4">

                        {/* Email address */}
                        <div className="grid gap-1.5">
                            <Label htmlFor="email" className="text-slate-100">
                                Email address
                            </Label>

                            <Input
                                id="email"
                                type="email"
                                name="email"
                                required
                                autoFocus
                                tabIndex={1}
                                autoComplete="email"
                                placeholder="email@example.com"
                                className="h-10 rounded-xl border-slate-500/70 bg-white/5 text-white placeholder:text-slate-400 focus-visible:border-cyan-300 focus-visible:ring-cyan-300/30"
                            />

                            <InputError message={errors.email} />
                        </div>

                        {/* Password */}
                        <div className="grid gap-1.5">
                            <div className="flex items-center justify-between">
                                <Label htmlFor="password" className="text-slate-100">
                                    Password
                                </Label>

                                {canResetPassword && (
                                    <TextLink
                                        href={request()}
                                        className="text-xs font-medium text-cyan-300 no-underline hover:text-cyan-200"
                                        tabIndex={5}
                                    >
                                        Forgot password?
                                    </TextLink>
                                )}
                            </div>

                            <PasswordInput
                                id="password"
                                name="password"
                                required
                                tabIndex={2}
                                autoComplete="current-password"
                                placeholder="Password"
                                className="h-10 rounded-xl border-slate-500/70 bg-white/5 text-white placeholder:text-slate-400 focus-visible:border-cyan-300 focus-visible:ring-cyan-300/30"
                            />

                            <InputError message={errors.password} />
                        </div>

                        {/* Remember me */}
                        <div className="flex items-center gap-2">
                            <Checkbox
                                id="remember"
                                name="remember"
                                tabIndex={3}
                                className="border-slate-500 data-[state=checked]:border-cyan-400 data-[state=checked]:bg-cyan-500"
                            />

                            <Label htmlFor="remember" className="text-sm text-slate-200">
                                Remember me
                            </Label>
                        </div>

                        {/* Login button */}
                        <Button
                            type="submit"
                            className="mt-1 h-11 w-full rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:from-cyan-400 hover:to-blue-500"
                            tabIndex={4}
                            disabled={processing}
                            data-test="login-button"
                        >
                            {processing && <Spinner />}
                            Log in
                        </Button>
                    </div>
                )}
            </Form>

            {/* Sign up */}
            <div className="mt-4 text-center">
                <p className="text-xs text-slate-300">
                    Don't have an account?
                </p>

                <Button
                    asChild
                    type="button"
                    variant="outline"
                    className="mt-2 h-10 w-full rounded-xl border-cyan-400/60 bg-white/[0.02] text-slate-100 hover:bg-cyan-400/10 hover:text-white"
                >
                    <Link href="/register">
                        Sign Up
                    </Link>
                </Button>
            </div>

            {/* Login status */}
            {status && (
                <div className="mt-3 text-center text-sm font-medium text-emerald-400">
                    {status}
                </div>
            )}
        </>
    );
}

Login.layout = {
    title: 'Log in to your account',
    description: 'Access KalyeWatch to report, monitor, and help keep your community safe.',
};
