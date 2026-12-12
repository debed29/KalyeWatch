
import { Head, Link, router } from '@inertiajs/react';

// Both notification types use Laravel's existing database notifications.
type NotificationData = {
    alert_type?: string;
    incident_id?: number;
    category?: string;
    status?: string;
    severity?: string;
    priority?: string;
    incident_date?: string;
    approximate_area?: string;
    message?: string;
    reason?: string | null;
    link?: string;
};

type Notification = {
    id: string;
    data: NotificationData;
    read_at: string | null;
    created_at: string;
};

type PaginationLink = {
    url: string | null;
    label: string;
    active: boolean;
};

type Props = {
    notifications: {
        data: Notification[];
        total: number;
        links: PaginationLink[];
    };
    unreadCount: number;
};

export default function Notifications({
    notifications,
    unreadCount,
}: Props) {
    // Mark all notifications as read.
    function markAllAsRead() {
        router.patch('/notifications/read-all', {}, {
            preserveScroll: true,
        });
    }

    // Mark one notification as read.
    function markAsRead(id: string) {
        router.patch(`/notifications/${id}/read`, {}, {
            preserveScroll: true,
        });
    }

    return (
        <>
            <Head title="Notifications | KalyeWatch" />

            <main className="mx-auto w-full max-w-5xl space-y-6 bg-background p-4 text-foreground sm:p-6">

                {/* Page heading */}
                <header className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                            Community Safety
                        </p>

                        <h1 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                            Notifications
                        </h1>

                        <p className="mt-2 text-sm text-muted-foreground">
                            Report updates and community safety alerts.
                        </p>

                        <p className="mt-1 text-sm text-muted-foreground">
                            {unreadCount} unread notification(s)
                        </p>
                    </div>

                    {unreadCount > 0 && (
                        <button
                            type="button"
                            onClick={markAllAsRead}
                            className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground transition hover:bg-accent"
                        >
                            Mark all as read
                        </button>
                    )}
                </header>

                {/* Notification list */}
                <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">

                    {notifications.data.length === 0 ? (
                        /* Empty state */
                        <div className="flex min-h-64 flex-col items-center justify-center px-6 py-12 text-center">
                            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted">
                                <span className="text-2xl text-muted-foreground">
                                    ♧
                                </span>
                            </div>

                            <h2 className="mt-4 font-semibold text-foreground">
                                No notifications yet
                            </h2>

                            <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
                                Your report updates and community safety alerts
                                will appear here.
                            </p>
                        </div>
                    ) : (
                        /* Render notifications */
                        notifications.data.map((notification) => {
                            const isSafetyAlert =
                                notification.data.alert_type ===
                                'community_safety_alert';

                            const isHighPriority =
                                notification.data.priority === 'high';

                            return (
                                <article
                                    key={notification.id}
                                    className={`border-b border-border p-5 transition-colors last:border-0 sm:p-6 ${
                                        notification.read_at
                                            ? 'hover:bg-accent/40'
                                            : 'bg-emerald-50/60 hover:bg-emerald-50 dark:bg-emerald-950/20 dark:hover:bg-emerald-950/30'
                                    }`}
                                >
                                    <div className="flex items-start justify-between gap-4">

                                        <div className="min-w-0 flex-1">

                                            {/* Notification type */}
                                            <span
                                                className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                                                    isSafetyAlert
                                                        ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                                                        : 'bg-secondary text-secondary-foreground'
                                                }`}
                                            >
                                                {isSafetyAlert
                                                    ? 'Community Safety Alert'
                                                    : 'Report Update'}
                                            </span>

                                            {/* Incident category */}
                                            <h2 className="mt-3 text-lg font-semibold text-card-foreground">
                                                {notification.data.category ??
                                                    'Incident Notification'}
                                            </h2>

                                            {/* Notification message */}
                                            <p className="mt-2 text-sm leading-6 text-muted-foreground">
                                                {notification.data.message ??
                                                    'You have a new KalyeWatch notification.'}
                                            </p>

                                            {/* Community safety alert details */}
                                            {isSafetyAlert && (
                                                <div className="mt-4 space-y-3">

                                                    {notification.data.severity && (
                                                        <p className="text-sm text-foreground">
                                                            Severity:{' '}
                                                            <span className="font-semibold">
                                                                {notification.data.severity}
                                                            </span>
                                                        </p>
                                                    )}

                                                    {isHighPriority && (
                                                        <span className="inline-flex rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-800 dark:bg-rose-950 dark:text-rose-300">
                                                            High Priority
                                                        </span>
                                                    )}

                                                    {notification.data.incident_date && (
                                                        <p className="text-sm text-muted-foreground">
                                                            Incident Date:{' '}
                                                            {notification.data.incident_date}
                                                        </p>
                                                    )}

                                                    {notification.data.approximate_area && (
                                                        <p className="text-sm text-muted-foreground">
                                                            Area:{' '}
                                                            {notification.data.approximate_area}
                                                        </p>
                                                    )}

                                                    <div>
                                                        <Link
                                                            href={
                                                                notification.data.link ??
                                                                '/safety-map'
                                                            }
                                                            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
                                                        >
                                                            View Safety Map
                                                            <span>→</span>
                                                        </Link>
                                                    </div>
                                                </div>
                                            )}

                                            {/* Report update details */}
                                            {!isSafetyAlert && (
                                                <div className="mt-3 space-y-3">

                                                    {notification.data.status && (
                                                        <p className="text-sm text-muted-foreground">
                                                            Status:{' '}
                                                            <span className="font-semibold capitalize text-foreground">
                                                                {notification.data.status.replaceAll(
                                                                    '_',
                                                                    ' ',
                                                                )}
                                                            </span>
                                                        </p>
                                                    )}

                                                    {notification.data.reason && (
                                                        <p className="text-sm leading-6 text-muted-foreground">
                                                            Reason:{' '}
                                                            {notification.data.reason}
                                                        </p>
                                                    )}

                                                    <Link
                                                        href={`/notifications/${notification.id}/open`}
                                                        method="post"
                                                        as="button"
                                                        preserveScroll
                                                        className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 transition hover:text-emerald-800 hover:underline dark:text-emerald-400 dark:hover:text-emerald-300"
                                                    >
                                                        View Incident Report
                                                        <span>→</span>
                                                    </Link>
                                                </div>
                                            )}

                                            {/* Notification date */}
                                            <p className="mt-4 text-xs text-muted-foreground">
                                                {new Date(
                                                    notification.created_at,
                                                ).toLocaleString('en-PH', {
                                                    month: 'short',
                                                    day: 'numeric',
                                                    year: 'numeric',
                                                    hour: 'numeric',
                                                    minute: '2-digit',
                                                })}
                                            </p>

                                            {/* Individual mark-as-read action */}
                                            {!notification.read_at && (
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        markAsRead(
                                                            notification.id,
                                                        )
                                                    }
                                                    className="mt-4 text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400"
                                                >
                                                    Mark as read
                                                </button>
                                            )}
                                        </div>

                                        {/* Unread indicator */}
                                        {!notification.read_at && (
                                            <span className="shrink-0 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                                                New
                                            </span>
                                        )}
                                    </div>
                                </article>
                            );
                        })
                    )}
                </section>

                {/* Pagination */}
                {notifications.links.length > 3 && (
                    <nav
                        aria-label="Notification pagination"
                        className="flex flex-wrap justify-center gap-2"
                    >
                        {notifications.links.map((link, index) => (
                            link.url ? (
                                <Link
                                    key={`${link.label}-${index}`}
                                    href={link.url}
                                    preserveScroll
                                    className={`rounded-lg border px-3 py-2 text-sm font-medium transition ${
                                        link.active
                                            ? 'border-emerald-700 bg-emerald-700 text-white'
                                            : 'border-border bg-card text-foreground hover:bg-accent'
                                    }`}
                                >
                                    {link.label
                                        .replace(/&laquo;|&raquo;/g, '')
                                        .replace(/<[^>]*>/g, '')
                                        .trim()}
                                </Link>
                            ) : (
                                <span
                                    key={`${link.label}-${index}`}
                                    className="cursor-not-allowed rounded-lg border border-border px-3 py-2 text-sm text-muted-foreground opacity-50"
                                >
                                    {link.label
                                        .replace(/&laquo;|&raquo;/g, '')
                                        .replace(/<[^>]*>/g, '')
                                        .trim()}
                                </span>
                            )
                        ))}
                    </nav>
                )}

            </main>
        </>
    );
}
