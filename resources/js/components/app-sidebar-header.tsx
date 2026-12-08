import { usePage } from '@inertiajs/react';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { SidebarTrigger } from '@/components/ui/sidebar';
import type { BreadcrumbItem as BreadcrumbItemType } from '@/types';

export function AppSidebarHeader({
    breadcrumbs = [],
}: {
    breadcrumbs?: BreadcrumbItemType[];
}) {

    const { auth } = usePage().props;
    const user = auth?.user as { name?: string; role?: string } | undefined;

    const isAdmin = user?.role === 'admin';

    return (
        <header className="flex h-16 shrink-0 items-center justify-between gap-4 border-b border-teal-200/80 bg-gradient-to-r from-white via-teal-50 to-emerald-100 px-4 text-slate-800 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 md:px-6">

            <div className="flex items-center gap-3 [&_a]:text-slate-600 [&_span]:font-semibold [&_span]:text-slate-900">
                <SidebarTrigger className="-ml-1 text-teal-800 hover:bg-teal-100 hover:text-teal-950" />
                <div className="h-4 w-px bg-teal-200" />
                <Breadcrumbs breadcrumbs={breadcrumbs} />
            </div>

            {user && (
                <div className="flex items-center gap-2.5">
                    <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            isAdmin
                                ? 'bg-teal-100 text-teal-800 ring-1 ring-teal-600/20'
                                : 'bg-emerald-100 text-emerald-800 ring-1 ring-emerald-600/20'
                        }`}
                    >
                        {isAdmin ? 'Admin' : 'Pasien'}
                    </span>
                    <span className="hidden text-sm font-medium text-slate-700 sm:inline">
                        {user.name}
                    </span>
                </div>
            )}
        </header>
    );
}
