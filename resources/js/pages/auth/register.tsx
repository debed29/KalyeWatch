
import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';

import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        post('/register', {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <>
            <Head title="Create Account" />

            <form onSubmit={submit} className="flex flex-col gap-3">

                {/* Registration fields */}
                <div className="grid gap-3">

                    {/* Full name */}
                    <div className="grid gap-1">
                        <Label htmlFor="name" className="text-sm text-slate-100">
                            Full name
                        </Label>

                        <Input
                            id="name"
                            type="text"
                            autoComplete="name"
                            autoFocus
                            placeholder="Enter your full name"
                            value={data.name}
                            onChange={(event) =>
                                setData('name', event.target.value)
                            }
                            required
                            className="h-9 rounded-xl border-slate-500/70 bg-white/5 text-sm text-white placeholder:text-slate-400 focus-visible:border-cyan-300 focus-visible:ring-cyan-300/30"
                        />

                        <InputError
                            message={errors.name}
                            className="text-xs"
                        />
                    </div>

                    {/* Email address */}
                    <div className="grid gap-1">
                        <Label htmlFor="email" className="text-sm text-slate-100">
                            Email address
                        </Label>

                        <Input
                            id="email"
                            type="email"
                            autoComplete="email"
                            placeholder="email@example.com"
                            value={data.email}
                            onChange={(event) =>
                                setData('email', event.target.value)
                            }
                            required
                            className="h-9 rounded-xl border-slate-500/70 bg-white/5 text-sm text-white placeholder:text-slate-400 focus-visible:border-cyan-300 focus-visible:ring-cyan-300/30"
                        />

                        <InputError
                            message={errors.email}
                            className="text-xs"
                        />
                    </div>

                    {/* Password */}
                    <div className="grid gap-1">
                        <Label htmlFor="password" className="text-sm text-slate-100">
                            Password
                        </Label>

                        <PasswordInput
                            id="password"
                            autoComplete="new-password"
                            placeholder="Create a password"
                            value={data.password}
                            onChange={(event) =>
                                setData('password', event.target.value)
                            }
                            required
                            className="h-9 rounded-xl border-slate-500/70 bg-white/5 text-sm text-white placeholder:text-slate-400 focus-visible:border-cyan-300 focus-visible:ring-cyan-300/30"
                        />

                        <InputError
                            message={errors.password}
                            className="text-xs"
                        />
                    </div>

                    {/* Confirm password */}
                    <div className="grid gap-1">
                        <Label
                            htmlFor="password_confirmation"
                            className="text-sm text-slate-100"
                        >
                            Confirm password
                        </Label>

                        <PasswordInput
                            id="password_confirmation"
                            autoComplete="new-password"
                            placeholder="Confirm your password"
                            value={data.password_confirmation}
                            onChange={(event) =>
                                setData(
                                    'password_confirmation',
                                    event.target.value,
                                )
                            }
                            required
                            className="h-9 rounded-xl border-slate-500/70 bg-white/5 text-sm text-white placeholder:text-slate-400 focus-visible:border-cyan-300 focus-visible:ring-cyan-300/30"
                        />
                    </div>

                </div>

                {/* Create account button */}
                <Button
                    type="submit"
                    disabled={processing}
                    className="mt-1 h-10 w-full rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:from-cyan-400 hover:to-blue-500"
                >
                    {processing && <Spinner />}
                    Create Account
                </Button>

                {/* Login navigation */}
                <div className="flex items-center gap-3 pt-1">
                    <span className="h-px flex-1 bg-white/10" />

                    <span className="text-xs text-slate-400">
                        Already have an account?
                    </span>

                    <span className="h-px flex-1 bg-white/10" />
                </div>

                <Button
                    asChild
                    type="button"
                    variant="outline"
                    className="h-9 w-full rounded-xl border-cyan-400/60 bg-white/[0.02] text-slate-100 hover:bg-cyan-400/10 hover:text-white"
                >
                    <Link href="/login">
                        Log in to your account
                    </Link>
                </Button>

            </form>
        </>
    );
}

// Uses the same shared authentication layout and footer as Login.
Register.layout = {
    title: 'Create your account',
    description: 'Join your community and help make Panghulo safer.',
};
