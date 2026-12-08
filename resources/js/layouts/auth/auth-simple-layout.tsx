import { Link } from '@inertiajs/react';
import { Activity } from 'lucide-react';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="flex min-h-svh flex-col items-center justify-center bg-gradient-to-br from-white via-teal-50 to-emerald-100 p-6 text-slate-900 md:p-10">
            <div className="w-full max-w-md">
                <div className="mb-6 flex flex-col items-center gap-3 text-center">
                    <Link
                        href={home()}
                        className="flex items-center gap-2.5 text-teal-800 transition hover:opacity-90"
                    >
                        <div className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-teal-700 to-teal-600 text-white shadow-sm">
                            <Activity className="size-6" />
                        </div>
                        <div className="text-left">
                            <p className="text-sm font-bold tracking-tight text-slate-900">
                                Sistem Rumah Sakit
                            </p>
                            <p className="text-xs text-slate-600">
                                Portal Layanan Kesehatan
                            </p>
                        </div>
                    </Link>
                </div>

                <div className="rounded-2xl border border-teal-100 bg-white p-6 text-slate-900 shadow-sm md:p-8 [&_input]:border-slate-300 [&_input]:bg-white [&_input]:text-slate-900 [&_input]:placeholder:text-slate-400 [&_label]:font-medium [&_label]:text-slate-700">
                    <div className="mb-6 space-y-1.5 text-center">
                        <h1 className="text-xl font-bold tracking-tight text-slate-900">
                            {title}
                        </h1>
                        <p className="text-sm text-slate-500">{description}</p>
                    </div>

                    {children}
                </div>

                <p className="mt-6 text-center text-xs text-slate-400">
                    &copy; {new Date().getFullYear()} Sistem Informasi Rumah
                    Sakit
                </p>
            </div>
        </div>
    );
}
