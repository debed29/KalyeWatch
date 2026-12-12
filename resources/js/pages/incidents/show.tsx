
import { Head, Link } from '@inertiajs/react';
import {
    ArrowLeft,
    CalendarDays,
    Clock,
    MapPin,
    History,
    ShieldCheck,
} from 'lucide-react';

type StatusHistory = {
    id: number;
    old_status: string | null;
    new_status: string;
    severity: string | null;
    reason: string | null;
    created_at: string;
    actor: {
        id: number;
        name: string;
    } | null;
};

type Incident = {
    id: number;
    category: string;
    incident_date: string;
    incident_time: string | null;
    location_description: string;
    description: string;
    status: string;
    severity: string | null;
    rejection_reason: string | null;
    created_at: string;
    status_histories: StatusHistory[];
};

type Props = {
    incident: Incident;
    isAdministrator: boolean;
};

// Status badge colors adapt to both appearance modes.
const statusStyles: Record<string, string> = {
    pending:
        'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
    under_review:
        'bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300',
    verified:
        'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300',
    rejected:
        'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300',
};

function formatStatus(status: string): string {
    return status
        .replaceAll('_', ' ')
        .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function formatDate(date: string): string {
    return new Date(`${date.slice(0, 10)}T00:00:00`).toLocaleDateString(
        'en-PH',
        {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        },
    );
}

function formatTime(time: string | null): string {
    if (!time) {
        return 'Not provided';
    }

    const [hours, minutes] = time.slice(0, 5).split(':').map(Number);
    const date = new Date();

    date.setHours(hours, minutes, 0, 0);

    return date.toLocaleTimeString('en-PH', {
        hour: 'numeric',
        minute: '2-digit',
    });
}

function formatDateTime(date: string): string {
    return new Date(date).toLocaleString('en-PH', {
        dateStyle: 'medium',
        timeStyle: 'short',
    });
}

export default function IncidentShow({
    incident,
    isAdministrator,
}: Props) {
    const status = incident.status.toLowerCase();

    const backUrl = isAdministrator
        ? '/admin/incidents'
        : '/incidents';

    return (
        <>
            <Head title={`Incident #${incident.id} | KalyeWatch`} />

            <main className="mx-auto w-full max-w-6xl space-y-6 bg-background p-4 text-foreground sm:p-6">

                {/* Back navigation */}
                <Link
                    href={backUrl}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 transition hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300"
                >
                    <ArrowLeft className="size-4" />

                    {isAdministrator
                        ? 'Back to Incident Review'
                        : 'Back to My Reports'}
                </Link>

                {/* Page heading */}
                <header>
                    <p className="text-sm font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
                        Incident Information
                    </p>

                    <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                            Report #{incident.id}
                        </h1>

                        <span
                            className={`rounded-full px-4 py-2 text-sm font-semibold ${
                                statusStyles[status] ??
                                'bg-secondary text-secondary-foreground'
                            }`}
                        >
                            {formatStatus(incident.status)}
                        </span>
                    </div>

                    <p className="mt-2 text-sm text-muted-foreground">
                        View the incident information and complete review
                        history.
                    </p>
                </header>

                {/* Incident information card */}
                <section className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-7">

                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <h2 className="text-xl font-bold text-card-foreground">
                            {incident.category}
                        </h2>

                        <span className="text-xs text-muted-foreground">
                            Report ID: #{incident.id}
                        </span>
                    </div>

                    {/* Incident date, time, and location */}
                    <div className="mt-7 grid gap-6 sm:grid-cols-2">

                        {/* Incident date */}
                        <div className="flex items-start gap-3">
                            <CalendarDays className="mt-1 size-5 shrink-0 text-emerald-600 dark:text-emerald-400" />

                            <div>
                                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                    Incident Date
                                </p>

                                <p className="mt-1 text-sm font-medium text-card-foreground">
                                    {formatDate(incident.incident_date)}
                                </p>
                            </div>
                        </div>

                        {/* Incident time */}
                        <div className="flex items-start gap-3">
                            <Clock className="mt-1 size-5 shrink-0 text-emerald-600 dark:text-emerald-400" />

                            <div>
                                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                    Incident Time
                                </p>

                                <p className="mt-1 text-sm font-medium text-card-foreground">
                                    {formatTime(incident.incident_time)}
                                </p>
                            </div>
                        </div>

                        {/* Street / location */}
                        <div className="flex items-start gap-3 sm:col-span-2">
                            <MapPin className="mt-1 size-5 shrink-0 text-emerald-600 dark:text-emerald-400" />

                            <div>
                                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                    Street / Location
                                </p>

                                <p className="mt-1 text-sm font-medium text-card-foreground">
                                    {incident.location_description}
                                </p>
                            </div>
                        </div>

                        {/* Incident description */}
                        <div className="sm:col-span-2">
                            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                Incident Description
                            </p>

                            <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-card-foreground">
                                {incident.description}
                            </p>
                        </div>

                        {/* Assigned severity */}
                        {incident.severity && (
                            <div className="sm:col-span-2">
                                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                    Assigned Severity
                                </p>

                                <p className="mt-2 font-semibold text-emerald-700 dark:text-emerald-400">
                                    {incident.severity}
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Rejection information */}
                    {status === 'rejected' &&
                        incident.rejection_reason && (
                            <div className="mt-6 rounded-xl border border-rose-200 bg-rose-50 p-4 dark:border-rose-900 dark:bg-rose-950/30">
                                <h3 className="font-semibold text-rose-800 dark:text-rose-300">
                                    Rejection Reason
                                </h3>

                                <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-rose-700 dark:text-rose-200">
                                    {incident.rejection_reason}
                                </p>
                            </div>
                        )}
                </section>

                {/* Incident status history */}
                <section className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-7">

                    <div className="flex items-start gap-3">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                            <History className="size-5" />
                        </div>

                        <div>
                            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
                                Activity Timeline
                            </p>

                            <h2 className="mt-1 text-xl font-bold text-card-foreground">
                                Status History
                            </h2>

                            <p className="mt-1 text-sm text-muted-foreground">
                                A record of status changes and moderation
                                decisions for this incident.
                            </p>
                        </div>
                    </div>

                    {incident.status_histories.length > 0 ? (
                        <ol className="mt-8 space-y-7">
                            {incident.status_histories.map(
                                (history, index) => (
                                    <li
                                        key={history.id}
                                        className="relative flex gap-4"
                                    >
                                        {/* Timeline indicator */}
                                        <div className="flex shrink-0 flex-col items-center">
                                            <span className="flex size-4 items-center justify-center rounded-full bg-emerald-500 ring-4 ring-emerald-500/15">
                                                <span className="size-1.5 rounded-full bg-white" />
                                            </span>

                                            {index !==
                                                incident.status_histories
                                                    .length -
                                                    1 && (
                                                <span className="mt-2 min-h-12 w-px flex-1 bg-border" />
                                            )}
                                        </div>

                                        {/* Timeline content */}
                                        <div className="min-w-0 flex-1 pb-2">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <h3 className="font-semibold text-card-foreground">
                                                    {history.old_status
                                                        ? `${formatStatus(history.old_status)} → `
                                                        : ''}
                                                    {formatStatus(
                                                        history.new_status,
                                                    )}
                                                </h3>

                                                {history.new_status ===
                                                    'verified' && (
                                                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                                                        <ShieldCheck className="size-3" />
                                                        Approved
                                                    </span>
                                                )}
                                            </div>

                                            <p className="mt-2 text-xs text-muted-foreground">
                                                {formatDateTime(
                                                    history.created_at,
                                                )}
                                            </p>

                                            <p className="mt-2 text-sm text-muted-foreground">
                                                Recorded by:{' '}
                                                <span className="font-medium text-card-foreground">
                                                    {history.actor?.name ??
                                                        'Account unavailable'}
                                                </span>
                                            </p>

                                            {history.severity && (
                                                <p className="mt-2 text-sm text-muted-foreground">
                                                    Assigned severity:{' '}
                                                    <span className="font-medium text-card-foreground">
                                                        {history.severity}
                                                    </span>
                                                </p>
                                            )}

                                            {history.reason && (
                                                <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-muted-foreground">
                                                    {history.reason}
                                                </p>
                                            )}
                                        </div>
                                    </li>
                                ),
                            )}
                        </ol>
                    ) : (
                        <div className="mt-7 rounded-xl bg-muted p-5 text-center">
                            <History className="mx-auto size-8 text-muted-foreground" />

                            <p className="mt-3 font-medium text-card-foreground">
                                No status history available
                            </p>

                            <p className="mt-1 text-sm text-muted-foreground">
                                Updates will appear here when this report is
                                reviewed.
                            </p>
                        </div>
                    )}
                </section>

                {/* Back navigation at the bottom */}
                <div className="flex justify-start">
                    <Link
                        href={backUrl}
                        className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-semibold text-card-foreground transition hover:bg-accent"
                    >
                        <ArrowLeft className="size-4" />
                        Back to {isAdministrator ? 'Incident Review' : 'My Reports'}
                    </Link>
                </div>
            </main>
        </>
    );
}
