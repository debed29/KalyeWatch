
import { Link } from '@inertiajs/react';
import { MapPin, ShieldCheck } from 'lucide-react';

import AppLogoIcon from '@/components/app-logo-icon';

export default function AuthFooter() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative z-10 border-t border-sky-300/15 bg-[#031126]/90 backdrop-blur-xl">

            <div className="mx-auto max-w-7xl px-5 py-4 sm:px-8">

                {/* Footer main content */}
                <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">

                    {/* Brand */}
                    <Link
                        href="/"
                        className="group flex items-center gap-2.5"
                    >
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-sky-400/30 bg-sky-400/10 transition-colors group-hover:bg-sky-400/20">
                            <AppLogoIcon className="h-6 w-6 fill-current text-sky-400" />
                        </div>

                        <div>
                            <p className="text-sm font-bold tracking-tight text-white">
                                Kalye
                                <span className="text-sky-400">Watch</span>
                            </p>

                            <p className="text-[9px] font-medium uppercase tracking-[0.16em] text-slate-400">
                                Community Safety Platform
                            </p>
                        </div>
                    </Link>

                    {/* Location */}
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                        <MapPin className="h-4 w-4 text-sky-400" />

                        <span>
                            Barangay Panghulo · Malabon City
                        </span>
                    </div>

                    {/* Quick links */}
                    <nav
                        aria-label="Footer navigation"
                        className="flex items-center gap-4 text-xs"
                    >
                        <Link
                            href="/"
                            className="text-slate-400 transition-colors hover:text-sky-400"
                        >
                            Home
                        </Link>

                        <span className="h-3 w-px bg-slate-700" />

                        <Link
                            href="/register"
                            className="text-slate-400 transition-colors hover:text-sky-400"
                        >
                            Create account
                        </Link>
                    </nav>

                </div>

                {/* Footer bottom */}
                <div className="mt-4 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-3 sm:flex-row">

                    <p className="text-[11px] text-slate-500">
                        © {currentYear} KalyeWatch. All rights reserved.
                    </p>

                    <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                        <ShieldCheck className="h-3.5 w-3.5 text-sky-400" />

                        <span>
                            Building safer streets and communities.
                        </span>
                    </div>

                </div>

            </div>
        </footer>
    );
}
