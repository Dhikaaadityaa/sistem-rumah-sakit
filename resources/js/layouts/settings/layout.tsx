import { Link } from '@inertiajs/react';
import { Shield, User } from 'lucide-react';
import type { PropsWithChildren } from 'react';
import { Button } from '@/components/ui/button';
import { useCurrentUrl } from '@/hooks/use-current-url';
import { cn, toUrl } from '@/lib/utils';
import { edit } from '@/routes/profile';
import { edit as editSecurity } from '@/routes/security';
import type { NavItem } from '@/types';

const sidebarNavItems: NavItem[] = [
    {
        title: 'Profil',
        href: edit(),
        icon: User,
    },
    {
        title: 'Keamanan',
        href: editSecurity(),
        icon: Shield,
    },
];

export default function SettingsLayout({ children }: PropsWithChildren) {
    const { isCurrentOrParentUrl } = useCurrentUrl();

    return (
        <div className="min-h-full bg-slate-50 p-4 md:p-6 lg:p-8">

            <div className="mb-6">
                <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                    Pengaturan Akun
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                    Kelola informasi profil dan keamanan kata sandi akun Anda.
                </p>
            </div>

            <div className="flex flex-col gap-6 lg:flex-row lg:items-start">

                <aside className="w-full lg:w-56 lg:shrink-0">
                    <nav
                        className="flex flex-row gap-1 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm lg:flex-col"
                        aria-label="Pengaturan"
                    >
                        {sidebarNavItems.map((item, index) => {
                            const active = isCurrentOrParentUrl(item.href);

                            return (
                                <Button
                                    key={`${toUrl(item.href)}-${index}`}
                                    size="sm"
                                    variant="ghost"
                                    asChild
                                    className={cn(
                                        'flex-1 justify-start gap-2.5 rounded-xl font-medium lg:w-full',
                                        active
                                            ? 'bg-teal-600 text-white hover:bg-teal-700 hover:text-white'
                                            : 'text-slate-600 hover:bg-teal-50 hover:text-teal-800',
                                    )}
                                >
                                    <Link href={item.href}>
                                        {item.icon && (
                                            <item.icon className="size-4" />
                                        )}
                                        {item.title}
                                    </Link>
                                </Button>
                            );
                        })}
                    </nav>
                </aside>

                <div className="min-w-0 flex-1">
                    <section className="max-w-2xl space-y-6">{children}</section>
                </div>
            </div>
        </div>
    );
}
