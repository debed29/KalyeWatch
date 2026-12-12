import { Link, usePage } from '@inertiajs/react';

import {
    BarChart3,
    Bell,
    ClipboardCheck,
    ClipboardList,
    FilePlus2,
    History,
    Home,
    LayoutGrid,
    MapPin,
    Users,
} from 'lucide-react';

import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';

import type { NavItem } from '@/types';

export function AppSidebar() {
    const page = usePage();
    const isAdministrator =
        page.props.auth.user.role === 'administrator';

    const dashboardUrl = '/dashboard';

    const workspaceNavItems: NavItem[] = [
        {
            title: 'Dashboard',
            href: dashboardUrl,
            icon: LayoutGrid,
        },
        {
            title: 'Submit Incident',
            href: '/incidents/create',
            icon: FilePlus2,
        },
        {
            title: 'My Reports',
            href: '/incidents',
            icon: ClipboardList,
        },
        {
            title: 'Notifications',
            href: '/notifications',
            icon: Bell,
        },
    ];

    const administrationNavItems: NavItem[] = [
       {
            title: 'Incident Review',
            href: '/admin/incidents',
            icon: ClipboardCheck,
        },
        {
            title: 'Incident Analytics',
            href: '/admin/analytics',
            icon: BarChart3,
        },
        {
            title: 'Incident Audit Trail',
            href: '/admin/audit-trail',
            icon: History,
        },
        {
            title: 'User Management',
            href: '/admin/users',
            icon: Users,
        },
        {
            title: 'User Role Audit Trail',
            href: '/admin/user-role-audit-trail',
            icon: History,
        },
    ];

    const navGroups: { title: string; items: NavItem[] }[] = [
        {
            title: 'Workspace',
            items: workspaceNavItems,
        },
        ...(isAdministrator
            ? [
                  {
                      title: 'Administration',
                      items: administrationNavItems,
                  },
              ]
            : []),
    ];

    const footerNavItems: NavItem[] = [
        {
            title: 'Public Homepage',
            href: '/',
            icon: Home,
        },
        {
            title: 'Safety Map',
            href: '/safety-map',
            icon: MapPin,
        },
    ];

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboardUrl} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent className="overflow-auto md:overflow-visible md:min-h-max">
                        <NavMain
                    groups={navGroups}
                    unreadCount={
                        page.props.unreadNotificationsCount ?? 0
                    }
                />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter
                    items={footerNavItems}
                    className="mt-auto"
                />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
