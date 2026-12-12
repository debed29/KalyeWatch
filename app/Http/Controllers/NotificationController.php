<?php

namespace App\Http\Controllers;

use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use App\Models\Incident;
class NotificationController extends Controller
{
        public function open(
        Request $request,
        string $id
    ): RedirectResponse {
        // Only open notifications belonging to the signed-in user.
        $notification = $request->user()
            ->notifications()
            ->where('id', $id)
            ->firstOrFail();

        // Opening a notification automatically marks it as read.
        if (! $notification->read_at) {
            $notification->markAsRead();
        }

        $data = $notification->data;

        // Public safety alerts lead to the privacy-protected safety map.
        if (
            ($data['alert_type'] ?? null) ===
            'community_safety_alert'
        ) {
            return redirect()->route('safety-map.index');
        }

        // Find the incident associated with a private report update.
        $incidentId = filter_var(
            $data['incident_id'] ?? null,
            FILTER_VALIDATE_INT
        );

        if (! is_int($incidentId) || $incidentId < 1) {
            return redirect()->route('notifications.index')
                ->with('status', 'The linked incident could not be found.');
        }

        // Verify that the incident belongs to the signed-in user.
        $incident = Incident::query()
            ->where('user_id', $request->user()->id)
            ->findOrFail($incidentId);

        return redirect()->route('incidents.show', $incident);
    }
    public function index(Request $request): Response
    {
        $notifications = $request->user()
            ->notifications()
            ->latest()
            ->paginate(10);

        return Inertia::render('notifications/index', [
            'notifications' => $notifications,
            'unreadCount' => $request->user()
                ->unreadNotifications()
                ->count(),
        ]);
    }

    public function markAsRead(
        Request $request,
        string $id
    ): RedirectResponse {
        $notification = $request->user()
            ->notifications()
            ->where('id', $id)
            ->firstOrFail();

        $notification->markAsRead();

        return back();
    }

    public function markAllAsRead(
        Request $request
    ): RedirectResponse {
        $request->user()
            ->unreadNotifications()
            ->update(['read_at' => now()]);

        return back();
    }
}
