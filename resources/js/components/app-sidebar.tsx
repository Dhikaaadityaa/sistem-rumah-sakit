import { Link, usePage } from '@inertiajs/react';
import {
    CalendarDays,
    ClipboardList,
    DoorOpen,
    LayoutGrid,
    Stethoscope,
    Users,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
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
import { dashboard } from '@/routes';
import type { NavItem } from '@/types';

const allNavItems: (NavItem & { adminOnly?: boolean })[] = [
    {
        title: 'Dasbor',
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'Janji Temu',
        href: '/appointments',
        icon: CalendarDays,
    },
    {
        title: 'Dokter',
        href: '/doctors',
        icon: Stethoscope,
    },
    {
        title: 'Ruangan',
        href: '/rooms',
        icon: DoorOpen,
    },
    {
        title: 'Spesialisasi',
        href: '/specialties',
        icon: Users,
        adminOnly: true,
    },
    {
        title: 'Rekap',
        href: '/recap',
        icon: ClipboardList,
        adminOnly: true,
    },
];

export function AppSidebar() {

    const { auth } = usePage().props;

    const isAdmin =
        (auth?.user as { role?: string } | undefined)?.role === 'admin';

    const mainNavItems = allNavItems.filter(
        (item) => !item.adminOnly || isAdmin,
    );

    return (
        <Sidebar
            collapsible="icon"
            variant="inset"
            className="border-r border-teal-200/80 bg-gradient-to-b from-white via-teal-50 to-emerald-100 text-slate-800 [&_[data-sidebar=menu-button]]:text-slate-700 [&_[data-sidebar=menu-button]:hover]:bg-teal-100/70 [&_[data-sidebar=menu-button]:hover]:text-teal-900 [&_[data-sidebar=menu-button][data-active=true]]:bg-teal-600 [&_[data-sidebar=menu-button][data-active=true]]:text-white [&_[data-sidebar=sidebar]]:bg-gradient-to-b [&_[data-sidebar=sidebar]]:from-white [&_[data-sidebar=sidebar]]:via-teal-50 [&_[data-sidebar=sidebar]]:to-emerald-100 [&_[data-sidebar=sidebar]]:text-slate-800"
        >

            <SidebarHeader className="border-b border-teal-100/70 bg-transparent">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent className="bg-transparent">
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter className="border-t border-teal-100/70 bg-transparent">
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
