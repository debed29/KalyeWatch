
import { Link } from '@inertiajs/react';
import AppLogoIcon from '@/components/app-logo-icon';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';
import AuthFooter from '@/components/auth-footer';
import { ArrowLeft } from 'lucide-react';

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="relative flex min-h-svh flex-col overflow-hidden bg-[#061426] text-white">

            {/* Nighttime city background */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
            >
                <div className="absolute inset-0 bg-gradient-to-br from-[#07345c] via-[#061a36] to-[#020b19]" />

                {/* Ambient blue lighting */}
                <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-sky-500/25 blur-[100px]" />
                <div className="absolute -right-32 top-1/4 h-96 w-96 rounded-full bg-blue-600/20 blur-[100px]" />

                {/* Cityscape and glowing waves */}
                <svg
                    className="absolute inset-0 h-full w-full"
                    viewBox="0 0 1600 900"
                    preserveAspectRatio="xMidYMid slice"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <defs>
                        <linearGradient id="city-wave" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#0284c7" />
                            <stop offset="55%" stopColor="#0754e8" />
                            <stop offset="100%" stopColor="#0ea5e9" />
                        </linearGradient>

                        <filter id="city-blur">
                            <feGaussianBlur stdDeviation="12" />
                        </filter>

                        <filter id="light-glow">
                            <feGaussianBlur stdDeviation="8" />
                        </filter>
                    </defs>

                    {/* Distant buildings */}
                    <g opacity=".35" filter="url(#city-blur)">
                        <rect x="0" y="490" width="220" height="230" fill="#102d52" />
                        <rect x="190" y="440" width="180" height="280" fill="#14345d" />
                        <rect x="340" y="510" width="220" height="210" fill="#102d52" />
                        <rect x="1050" y="470" width="210" height="250" fill="#102d52" />
                        <rect x="1260" y="500" width="180" height="220" fill="#14345d" />
                        <rect x="1420" y="460" width="180" height="260" fill="#102d52" />
                    </g>

                    {/* Distant glowing city windows */}
                    <g fill="#38bdf8" opacity=".65" filter="url(#light-glow)">
                        <circle cx="170" cy="560" r="7" />
                        <circle cx="370" cy="600" r="6" />
                        <circle cx="1230" cy="550" r="8" />
                        <circle cx="1450" cy="590" r="7" />
                    </g>

                    {/* Streetlights */}
                    <g fill="none" stroke="#8ebbd9" strokeWidth="5" opacity=".6">
                        <path d="M145 680 V380 Q145 325 205 325" />
                        <path d="M1450 680 V385 Q1450 325 1390 325" />
                    </g>

                    {/* Glowing streetlight lamps */}
                    <g filter="url(#light-glow)" fill="#fbbf24">
                        <ellipse cx="205" cy="325" rx="23" ry="9" />
                        <ellipse cx="1390" cy="325" rx="23" ry="9" />
                    </g>

                    <g fill="#fff7db">
                        <ellipse cx="205" cy="325" rx="13" ry="4" />
                        <ellipse cx="1390" cy="325" rx="13" ry="4" />
                    </g>

                    {/* Foreground city skyline */}
                    <path
                        d="M0 790 L45 790 V755 H90 V780 H120 V730 H180 V765 H215 V700 H265 V780 H300 V745 H350 V780 H400 V720 H460 V770 H500 V790 H1600 V900 H0 Z"
                        fill="#04172d"
                        opacity=".95"
                    />

                    {/* Skyline windows */}
                    <g fill="#075985" opacity=".65">
                        <path d="M55 770h8v8h-8zm16 0h8v8h-8zm-16 16h8v8h-8zm16 0h8v8h-8z" />
                        <path d="M130 745h8v8h-8zm16 0h8v8h-8zm-16 16h8v8h-8zm16 0h8v8h-8z" />
                        <path d="M225 715h8v8h-8zm16 0h8v8h-8zm-16 16h8v8h-8zm16 0h8v8h-8z" />
                        <path d="M415 735h8v8h-8zm16 0h8v8h-8zm-16 16h8v8h-8zm16 0h8v8h-8z" />
                    </g>

                    {/* Blue wave decorations */}
                    <path
                        d="M0 690 C220 570 340 770 590 755 C800 740 1030 870 1250 760 C1400 690 1510 620 1600 610"
                        fill="none"
                        stroke="url(#city-wave)"
                        strokeWidth="45"
                        opacity=".28"
                    />

                    <path
                        d="M0 690 C220 570 340 770 590 755 C800 740 1030 870 1250 760 C1400 690 1510 620 1600 610"
                        fill="none"
                        stroke="#0891b2"
                        strokeWidth="2"
                    />

                    <path
                        d="M0 145 C230 10 370 95 570 -20"
                        fill="none"
                        stroke="url(#city-wave)"
                        strokeWidth="85"
                        opacity=".35"
                    />

                    <path
                        d="M1100 900 C1280 780 1420 820 1600 700"
                        fill="none"
                        stroke="#0284c7"
                        strokeWidth="55"
                        opacity=".3"
                    />

                    {/* Map location marker */}
                    <g transform="translate(150 650)">
                        <path
                            d="M0 0 C-26 -34 -26 -65 0 -65 C26 -65 26 -34 0 0Z"
                            fill="#38bdf8"
                        />
                        <circle cy="-42" r="10" fill="#082f49" />
                    </g>
                </svg>
            </div>
            {/* Back to Home button */}
            <div className="absolute left-5 top-5 z-20 sm:left-8 sm:top-7">
                <Link
                    href={home()}
                    className="inline-flex items-center gap-2 rounded-xl border border-sky-300/20 bg-[#0b1d36]/80 px-4 py-2.5 text-sm font-medium text-slate-200 shadow-lg backdrop-blur-md transition-all duration-300 hover:border-cyan-400/60 hover:bg-cyan-400/10 hover:text-cyan-300"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Home
                </Link>
            </div>
            {/* Main login content */}
            <main className="relative z-10 flex flex-1 items-center justify-center px-4 py-4 sm:py-5">
                <section className="w-full max-w-[440px] rounded-3xl border border-cyan-300/40 bg-[#06172f]/85 px-6 py-6 shadow-[0_0_45px_rgba(14,165,233,0.14)] backdrop-blur-xl sm:px-8 sm:py-7">

                    {/* KalyeWatch branding */}
                    <header className="flex items-center justify-center gap-3">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-300/40 bg-cyan-400/10">
                            <AppLogoIcon className="h-9 w-9 fill-current text-cyan-300" />
                        </div>

                        <div>
                            <Link href={home()} className="text-2xl font-bold tracking-tight">
                                Kalye<span className="text-sky-400">Watch</span>
                            </Link>

                            <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.22em] text-cyan-200/75">
                                Community Safety Platform
                            </p>
                        </div>
                    </header>

                    {/* Page heading */}
                    <div className="mt-6 space-y-1.5 text-center">
                        <h1 className="text-xl font-bold text-white sm:text-2xl">
                            {title}
                        </h1>

                        <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                            {description}
                        </p>
                    </div>

                    {/* Authentication form */}
                    <div className="mt-6">
                        {children}
                    </div>
                </section>
            </main>

            {/* Minimal footer */}
            <footer className="relative z-10 border-t border-white/10 bg-[#031126]/80 px-4 py-3 backdrop-blur-md">
                <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 text-center sm:flex-row">

                    <Link href={home()} className="flex items-center gap-2">
                        <AppLogoIcon className="h-6 w-6 fill-current text-cyan-400" />
                        <span className="text-sm font-bold text-white">
                            Kalye<span className="text-sky-400">Watch</span>
                        </span>
                    </Link>

                    <p className="text-xs text-slate-400">
                        © {new Date().getFullYear()} KalyeWatch. All rights reserved.
                    </p>

                    <p className="text-xs text-slate-400">
                        Barangay Panghulo · Malabon City
                    </p>
                </div>
            </footer>
        </div>
    );
}
