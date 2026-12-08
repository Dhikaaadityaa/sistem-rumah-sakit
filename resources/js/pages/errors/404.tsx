import { Head, Link } from '@inertiajs/react';
import { Activity, ArrowLeft, FileSearch, Home } from 'lucide-react';

type Props = {
    status?: number;
    role?: string | null;
};

export default function NotFound({ role }: Props) {
    return (
        <div className="flex min-h-svh flex-col items-center justify-center bg-gradient-to-br from-white via-teal-50 to-emerald-100 px-6 py-12 text-center text-slate-900">
            <Head title="404 - Halaman Tidak Ditemukan" />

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
                    <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 ring-1 ring-amber-200">
                        <FileSearch className="size-7" />
                    </div>

                    <p className="mt-4 text-xs font-bold tracking-widest text-amber-600 uppercase">
                        Error 404
                    </p>
                    <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900">
                        Halaman Tidak Ditemukan
                    </h1>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                        Maaf, halaman yang Anda cari tidak tersedia atau alamat
                        URL yang dimasukkan salah.
                    </p>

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
