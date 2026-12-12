import { Link } from '@inertiajs/react';

import {
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';

import { useCurrentUrl } from '@/hooks/use-current-url';
import type { NavItem } from '@/types';

type NavMainProps = {
    groups: {
        title: string;
        items: NavItem[];
    }[];
    unreadCount?: number;
};

export function NavMain({
    groups,
    unreadCount = 0,
}: NavMainProps) {
    const { isCurrentUrl } = useCurrentUrl();

    return (
        <>
            {groups.map((group) => (
                <SidebarGroup
                    key={group.title}
                    className="px-2 py-1"
                >
                    <SidebarGroupLabel className="px-2 text-xs font-semibold uppercase tracking-wider text-sidebar-foreground/60">
                        {group.title}
                    </SidebarGroupLabel>

                    <SidebarMenu>
                        {group.items.map((item) => (
                            <SidebarMenuItem key={item.title}>
                                <SidebarMenuButton
                                    asChild
                                    isActive={isCurrentUrl(item.href)}
                                    tooltip={{
                                        children: item.title,
                                    }}
                                    className="h-10 rounded-xl"
                                >
                                    <Link
                                        href={item.href}
                                        prefetch
                                        className="flex w-full items-center gap-3"
                                    >
                                        {item.icon && (
                                            <item.icon className="h-5 w-5" />
                                        )}

                                        <span>{item.title}</span>

                                        {item.title ===
                                            'Notifications' &&
                                            unreadCount > 0 && (
                                                <span className="ml-auto inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1.5 text-xs font-semibold text-white">
                                                    {unreadCount > 99
                                                        ? '99+'
                                                        : unreadCount}
                                                </span>
                                            )}
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        ))}
                    </SidebarMenu>
                </SidebarGroup>
            ))}
        </>
    );
}
