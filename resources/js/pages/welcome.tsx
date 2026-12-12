
import { Head, Link, usePage } from '@inertiajs/react';
import AppLogoIcon from '@/components/app-logo-icon';

import {
    ArrowRight,
    Bell,
    CheckCircle2,
    ClipboardList,
    FilePlus2,
    MapPin,
    MapPinned,
    ShieldCheck,
    Users,
} from 'lucide-react';

export default function Welcome() {
    const { auth } = usePage().props;
    const isAuthenticated = Boolean(auth.user);

    const primaryLink = isAuthenticated ? '/dashboard' : '/register';

    return (
        <>
            <Head title="KalyeWatch | Community Safety Platform" />

            <div className="relative min-h-screen overflow-hidden bg-[#061426] text-white">

                {/* Background decorations */}
                <div className="pointer-events-none absolute inset-0">
                    <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-sky-500/10 blur-[120px]" />
                    <div className="absolute -right-40 top-40 h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[120px]" />

                    <div
                        className="absolute inset-0 opacity-[0.04]"
                        style={{
                            backgroundImage:
                                'linear-gradient(rgba(125,211,252,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(125,211,252,0.5) 1px, transparent 1px)',
                            backgroundSize: '55px 55px',
                        }}
                    />
                </div>

                {/* Navigation */}
                <header className="relative z-20 border-b border-white/10 bg-[#061426]/80 backdrop-blur-xl">
                    <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">

                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-300/30 bg-sky-400/10">
                                <AppLogoIcon className="h-8 w-8 fill-current text-sky-400" />
                            </div>

                            <div>
                                <h1 className="text-xl font-bold tracking-tight">
                                    Kalye<span className="text-sky-400">Watch</span>
                                </h1>
                                <p className="text-[9px] uppercase tracking-[0.2em] text-slate-400">
                                    Community Safety Platform
                                </p>
                            </div>
                        </Link>

                        {/* Navigation links */}
                        <nav className="hidden items-center gap-8 md:flex">
                            <a href="#home" className="text-sm text-slate-300 transition hover:text-sky-400">
                                Home
                            </a>
                            <a
                                href="#about"
                                className="text-sm text-slate-300 transition hover:text-sky-400"
                            >
                                About Us
                            </a>
                            <a href="#features" className="text-sm text-slate-300 transition hover:text-sky-400">
                                Features
                            </a>

                            <a href="#how-it-works" className="text-sm text-slate-300 transition hover:text-sky-400">
                                How It Works
                            </a>

                            <Link href="/safety-map" className="text-sm text-slate-300 transition hover:text-sky-400">
                                Safety Map
                            </Link>
                        </nav>

                        {/* Authentication buttons */}
                        <div className="flex items-center gap-2">
                            {isAuthenticated ? (
                                <Link
                                    href="/dashboard"
                                    className="rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href="/login"
                                        className="hidden rounded-lg border border-white/15 px-4 py-2.5 text-sm font-medium text-white transition hover:border-cyan-400/50 hover:bg-white/5 sm:block"
                                    >
                                        Log In
                                    </Link>

                                    <Link
                                        href="/register"
                                        className="rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:brightness-110"
                                    >
                                        Get Started
                                    </Link>
                                </>
                            )}
                        </div>

                    </div>
                </header>

                {/* Hero section */}
                <main id="home" className="relative z-10">

                    <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 md:grid-cols-2 md:py-28">

                        {/* Hero content */}
                        <div>
                            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2">
                                <ShieldCheck className="h-4 w-4 text-cyan-400" />

                                <span className="text-xs font-medium tracking-wide text-cyan-200">
                                    Building a safer community together
                                </span>
                            </div>

                            <h2 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                                Safer Streets,
                                <span className="block bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
                                    Stronger Communities.
                                </span>
                            </h2>

                            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
                                Welcome to KalyeWatch, a community-based
                                street safety and incident reporting platform
                                designed to help residents report incidents,
                                monitor updates, and stay informed about
                                their community.
                            </p>

                            {/* Hero buttons */}
                            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                                <Link
                                    href={primaryLink}
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-7 py-3.5 text-sm font-bold text-white shadow-xl shadow-blue-500/20 transition hover:-translate-y-0.5 hover:brightness-110"
                                >
                                    {isAuthenticated ? 'Go to Dashboard' : 'Get Started'}

                                    <ArrowRight className="h-4 w-4" />
                                </Link>

                                <Link
                                    href="/safety-map"
                                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-sky-300/30 bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-sky-400/10"
                                >
                                    <MapPin className="h-4 w-4 text-sky-400" />
                                    Explore Safety Map
                                </Link>
                            </div>

                            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-slate-400">
                                <span className="flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                                    Community reporting
                                </span>

                                <span className="flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                                    Report tracking
                                </span>
                            </div>
                        </div>

                        {/* Right-side visual panel */}
                        <div className="relative mx-auto w-full max-w-lg">

                            <div className="absolute -inset-5 rounded-3xl bg-blue-500/10 blur-3xl" />

                            <div className="relative overflow-hidden rounded-3xl border border-sky-300/20 bg-[#0b1d36]/90 p-5 shadow-2xl shadow-blue-950/50 backdrop-blur-xl sm:p-7">

                                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                                    <div className="flex items-center gap-3">
                                        <div className="rounded-xl bg-sky-400/10 p-3">
                                            <MapPinned className="h-6 w-6 text-sky-400" />
                                        </div>

                                        <div>
                                            <h3 className="text-sm font-bold text-white">
                                                KalyeWatch Overview
                                            </h3>
                                            <p className="mt-1 text-xs text-slate-400">
                                                Barangay Panghulo
                                            </p>
                                        </div>
                                    </div>

                                    <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[10px] font-medium text-emerald-300">
                                        Community Platform
                                    </span>
                                </div>

                                {/* Decorative map illustration */}
                                <div className="relative mt-5 h-56 overflow-hidden rounded-2xl border border-sky-300/10 bg-[#07172d]">

                                    <div className="absolute inset-0 opacity-20"
                                        style={{
                                            backgroundImage:
                                                'linear-gradient(rgba(56,189,248,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,.5) 1px, transparent 1px)',
                                            backgroundSize: '35px 35px',
                                        }}
                                    />

                                    <svg
                                        viewBox="0 0 420 230"
                                        className="absolute inset-0 h-full w-full"
                                        fill="none"
                                    >
                                        <path d="M-20 55 L440 175" stroke="#164e75" strokeWidth="13" />
                                        <path d="M80 -20 L180 250" stroke="#164e75" strokeWidth="15" />
                                        <path d="M270 -20 L200 250" stroke="#164e75" strokeWidth="11" />
                                        <path d="M-20 165 L440 55" stroke="#164e75" strokeWidth="13" />

                                        <path d="M-20 55 L440 175" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="6 5" />
                                        <path d="M80 -20 L180 250" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="6 5" />
                                        <path d="M270 -20 L200 250" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="6 5" />

                                        <circle cx="125" cy="90" r="11" fill="#0ea5e9" fillOpacity=".2" stroke="#38bdf8" strokeWidth="2"/>
                                        <circle cx="125" cy="90" r="4" fill="#38bdf8"/>

                                        <circle cx="300" cy="125" r="11" fill="#0ea5e9" fillOpacity=".2" stroke="#38bdf8" strokeWidth="2"/>
                                        <circle cx="300" cy="125" r="4" fill="#38bdf8"/>

                                        <circle cx="235" cy="48" r="8" fill="#22c55e" fillOpacity=".2" stroke="#4ade80" strokeWidth="2"/>
                                    </svg>

                                    <div className="absolute bottom-3 left-3 rounded-lg border border-white/10 bg-[#07172d]/90 px-3 py-2">
                                        <p className="text-[10px] text-slate-400">
                                            Location
                                        </p>
                                        <p className="text-xs font-semibold text-white">
                                            Barangay Panghulo
                                        </p>
                                    </div>

                                    <div className="absolute right-3 top-3 rounded-lg bg-sky-400/10 p-2">
                                        <MapPinned className="h-5 w-5 text-sky-400" />
                                    </div>
                                </div>

                                {/* Feature highlights */}
                                <div className="mt-5 grid grid-cols-2 gap-3">
                                    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                                        <FilePlus2 className="h-5 w-5 text-sky-400" />
                                        <p className="mt-3 text-sm font-semibold text-white">
                                            Incident Reports
                                        </p>
                                        <p className="mt-1 text-xs text-slate-400">
                                            Submit and track reports
                                        </p>
                                    </div>

                                    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                                        <Bell className="h-5 w-5 text-sky-400" />
                                        <p className="mt-3 text-sm font-semibold text-white">
                                            Safety Updates
                                        </p>
                                        <p className="mt-1 text-xs text-slate-400">
                                            Stay informed
                                        </p>
                                    </div>
                                </div>

                            </div>
                        </div>

                    </section>

                    {/* About Us section */}
                    <section
                        id="about"
                        className="scroll-mt-20 border-y border-white/10 bg-[#081a30]/80 py-20"
                    >
                        <div className="mx-auto max-w-7xl px-5 sm:px-8">

                            {/* Section heading */}
                            <div className="mx-auto mb-14 max-w-3xl text-center">

                                <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">
                                    About Us
                                </p>

                                <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
                                    Making Our Community Safer Together
                                </h2>

                                <p className="mt-5 text-sm leading-8 text-slate-400 sm:text-base">
                                    KalyeWatch is a community-based street safety and incident
                                    reporting platform designed to support residents of
                                    Barangay Panghulo, Malabon City.
                                </p>

                            </div>

                            {/* About content */}
                            <div className="grid items-center gap-10 md:grid-cols-2">

                                {/* About description */}
                                <div>

                                    <div className="mb-5 inline-flex rounded-xl border border-sky-400/20 bg-sky-400/10 p-3">
                                        <ShieldCheck className="h-7 w-7 text-sky-400" />
                                    </div>

                                    <h3 className="text-2xl font-bold text-white">
                                        Our Purpose
                                    </h3>

                                    <p className="mt-5 text-sm leading-8 text-slate-400">
                                        We aim to provide residents with an accessible way to
                                        report incidents, monitor report progress, and access
                                        community street safety information.
                                    </p>

                                    <p className="mt-4 text-sm leading-8 text-slate-400">
                                        Through responsible reporting and administrator review,
                                        KalyeWatch helps organize incident information and
                                        supports greater community awareness.
                                    </p>

                                    <div className="mt-7 flex items-center gap-3">
                                        <MapPin className="h-5 w-5 text-cyan-400" />

                                        <span className="text-sm font-medium text-slate-200">
                                            Barangay Panghulo, Malabon City
                                        </span>
                                    </div>

                                </div>

                                {/* Mission and vision cards */}
                                <div className="grid gap-5">

                                    <div className="rounded-2xl border border-sky-300/15 bg-[#0b1d36] p-6 transition hover:border-sky-400/40">

                                        <div className="flex items-center gap-3">
                                            <div className="rounded-xl bg-sky-400/10 p-3">
                                                <Users className="h-6 w-6 text-sky-400" />
                                            </div>

                                            <h3 className="text-lg font-bold text-white">
                                                Our Mission
                                            </h3>
                                        </div>

                                        <p className="mt-4 text-sm leading-7 text-slate-400">
                                            To provide a community-centered platform where
                                            residents can report incidents, follow report
                                            updates, and access useful street safety information.
                                        </p>

                                    </div>

                                    <div className="rounded-2xl border border-sky-300/15 bg-[#0b1d36] p-6 transition hover:border-sky-400/40">

                                        <div className="flex items-center gap-3">
                                            <div className="rounded-xl bg-sky-400/10 p-3">
                                                <MapPinned className="h-6 w-6 text-sky-400" />
                                            </div>

                                            <h3 className="text-lg font-bold text-white">
                                                Our Vision
                                            </h3>
                                        </div>

                                        <p className="mt-4 text-sm leading-7 text-slate-400">
                                            To support a more informed and safety-aware
                                            community through accessible incident information
                                            and responsible community participation.
                                        </p>

                                    </div>

                                </div>

                            </div>

                            {/* Bottom message */}
                            <div className="mt-12 border-t border-white/10 pt-8 text-center">
                                <p className="text-sm font-medium text-slate-300">
                                    Together, we can help build safer streets and stronger communities.
                                </p>
                            </div>

                        </div>
                    </section>

                    {/* Features section */}
                    <section id="features" className="border-y border-white/10 bg-[#081a30]/75 py-20">
                        <div className="mx-auto max-w-7xl px-5 sm:px-8">

                            <div className="mx-auto mb-12 max-w-2xl text-center">
                                <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">
                                    Platform Features
                                </p>

                                <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
                                    Your Community, Better Informed
                                </h2>

                                <p className="mt-4 text-sm leading-7 text-slate-400">
                                    Tools that help residents report incidents,
                                    track reports, and access community safety information.
                                </p>
                            </div>

                            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

                                <FeatureCard
                                    icon={<FilePlus2 className="h-6 w-6" />}
                                    title="Incident Reporting"
                                    description="Submit incident details, locations, and supporting evidence through the platform."
                                />

                                <FeatureCard
                                    icon={<ClipboardList className="h-6 w-6" />}
                                    title="Report Tracking"
                                    description="Monitor your submitted reports and review their status history."
                                />

                                <FeatureCard
                                    icon={<MapPinned className="h-6 w-6" />}
                                    title="Public Safety Map"
                                    description="Explore street-level safety information based on verified incident reports."
                                />

                                <FeatureCard
                                    icon={<Bell className="h-6 w-6" />}
                                    title="Notifications"
                                    description="Receive updates about your reports and community safety alerts."
                                />

                            </div>
                        </div>
                    </section>

                    {/* How it works */}
                    <section id="how-it-works" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">

                        <div className="mx-auto mb-12 max-w-2xl text-center">
                            <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">
                                Simple Process
                            </p>

                            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
                                How KalyeWatch Works
                            </h2>

                            <p className="mt-4 text-sm text-slate-400">
                                A simple process for community incident reporting.
                            </p>
                        </div>

                        <div className="grid gap-6 md:grid-cols-3">

                            <StepCard
                                number="01"
                                icon={<Users className="h-6 w-6" />}
                                title="Create an Account"
                                description="Register as a community member to access incident reporting and tracking features."
                            />

                            <StepCard
                                number="02"
                                icon={<FilePlus2 className="h-6 w-6" />}
                                title="Submit a Report"
                                description="Provide incident details and a location within the supported community area."
                            />

                            <StepCard
                                number="03"
                                icon={<ShieldCheck className="h-6 w-6" />}
                                title="Receive Updates"
                                description="Authorized administrators review reports and provide status updates."
                            />

                        </div>
                    </section>

                    {/* Call to action */}
                    <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
                        <div className="relative overflow-hidden rounded-3xl border border-sky-300/20 bg-gradient-to-r from-[#0b3150] to-[#102c62] px-7 py-12 text-center sm:px-12">

                            <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />

                            <div className="relative">
                                <ShieldCheck className="mx-auto h-10 w-10 text-cyan-300" />

                                <h2 className="mt-5 text-2xl font-bold text-white sm:text-3xl">
                                    Be Part of a Safer Community
                                </h2>

                                <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-300">
                                    Help build awareness and support community
                                    safety through responsible incident reporting.
                                </p>

                                <Link
                                    href={primaryLink}
                                    className="mt-7 inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-7 py-3.5 text-sm font-bold text-[#061426] transition hover:bg-cyan-300"
                                >
                                    {isAuthenticated ? 'Open Dashboard' : 'Join KalyeWatch'}
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                            </div>
                        </div>
                    </section>

                </main>

                {/* Footer */}
                <footer className="relative z-10 border-t border-white/10 bg-[#031126]">

                    <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-7 sm:flex-row sm:px-8">

                        <Link href="/" className="flex items-center gap-2.5">
                            <AppLogoIcon className="h-8 w-8 fill-current text-sky-400" />

                            <span className="text-lg font-bold">
                                Kalye<span className="text-sky-400">Watch</span>
                            </span>
                        </Link>

                        <p className="text-center text-xs text-slate-400">
                            © {new Date().getFullYear()} KalyeWatch. All rights reserved.
                        </p>

                        <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-slate-400">
                            <Link href="/safety-map" className="transition hover:text-sky-400">
                                Safety Map
                            </Link>

                            <Link href="/login" className="transition hover:text-sky-400">
                                Log In
                            </Link>

                            <Link href="/register" className="transition hover:text-sky-400">
                                Sign Up
                            </Link>
                        </div>
                    </div>

                    <p className="border-t border-white/5 px-5 py-3 text-center text-[10px] text-slate-500">
                        KalyeWatch is an information and reporting platform and does not replace emergency services.
                    </p>

                </footer>

            </div>
        </>
    );
}

/* Reusable feature card */
function FeatureCard({
    icon,
    title,
    description,
}: {
    icon: React.ReactNode;
    title: string;
    description: string;
}) {
    return (
        <div className="group rounded-2xl border border-white/10 bg-[#0b1d36]/70 p-6 transition duration-300 hover:-translate-y-1 hover:border-sky-400/40 hover:bg-[#102745]">

            <div className="inline-flex rounded-xl border border-sky-400/20 bg-sky-400/10 p-3 text-sky-400 transition group-hover:bg-sky-400/20">
                {icon}
            </div>

            <h3 className="mt-5 text-base font-bold text-white">
                {title}
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-400">
                {description}
            </p>
        </div>
    );
}

/* Reusable how-it-works card */
function StepCard({
    number,
    icon,
    title,
    description,
}: {
    number: string;
    icon: React.ReactNode;
    title: string;
    description: string;
}) {
    return (
        <div className="rounded-2xl border border-white/10 bg-[#0b1d36]/70 p-6">

            <div className="flex items-center justify-between">
                <div className="rounded-xl bg-sky-400/10 p-3 text-sky-400">
                    {icon}
                </div>

                <span className="text-3xl font-extrabold text-sky-400/30">
                    {number}
                </span>
            </div>

            <h3 className="mt-6 text-lg font-bold text-white">
                {title}
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-400">
                {description}
            </p>
        </div>
    );
}
