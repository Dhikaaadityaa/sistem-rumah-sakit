import { Head, Link } from '@inertiajs/react';
import { Activity, ArrowLeft, Home, ShieldAlert } from 'lucide-react';

type Props = {
    status?: number;
    message?: string | null;
    role?: string | null;
};

export default function Forbidden({ message, role }: Props) {
    const roleLabel =
        role === 'admin' ? 'Admin' : role === 'patient' ? 'Pasien' : null;

    return (
        <div className="flex min-h-svh flex-col items-center justify-center bg-gradient-to-br from-white via-teal-50 to-emerald-100 px-6 py-12 text-center text-slate-900">
            <Head title="403 - Akses Ditolak" />

            <div className="w-full max-w-md">

                <div className="mb-6 flex items-center justify-center gap-2.5">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-700 to-emerald-600 text-white shadow-sm">
                        <Activity className="size-5" />
                    </div>
                    <div className="text-left">
                        <p className="text-sm font-bold tracking-tight text-slate-900">
                            Sistem Rumah Sakit
                        </p>
                        <p className="text-xs text-teal-700">
                            Portal Layanan Kesehatan
                        </p>
                    </div>
                </div>

                <div className="rounded-2xl border border-teal-100 bg-white p-8 shadow-sm">
                    <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 ring-1 ring-rose-200">
                        <ShieldAlert className="size-7" />
                    </div>

                    <p className="mt-4 text-xs font-bold tracking-widest text-rose-600 uppercase">
                        Error 403
                    </p>
                    <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900">
                        Akses Ditolak
                    </h1>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                        {message ||
                            'Maaf, Anda tidak memiliki hak akses untuk membuka halaman ini.'}
                    </p>

                    {roleLabel && (
                        <div className="mt-4">
                            <span className="inline-flex items-center rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 ring-1 ring-teal-600/20">
                                Login sebagai: {roleLabel}
                            </span>
                        </div>
                    )}

                    <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                        <button
                            type="button"
                            onClick={() => window.history.back()}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                        >
                            <ArrowLeft className="size-4" />
                            Kembali
                        </button>
                        <Link
                            href={role ? '/dashboard' : '/'}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800"
                        >
                            <Home className="size-4" />
                            {role ? 'Ke Dasbor' : 'Ke Beranda'}
                        </Link>
                    </div>
                </div>

                <p className="mt-6 text-xs text-slate-500">
                    &copy; {new Date().getFullYear()} Sistem Informasi Rumah
                    Sakit
                </p>
            </div>
        </div>
    );
}
