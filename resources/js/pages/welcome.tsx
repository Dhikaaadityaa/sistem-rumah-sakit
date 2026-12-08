import { Head, Link, usePage } from '@inertiajs/react';
import {
    Activity,
    CalendarCheck2,
    DoorOpen,
    ShieldCheck,
    Stethoscope,
} from 'lucide-react';
import { dashboard, login, register } from '@/routes';

export default function Welcome() {
    const { auth } = usePage().props;

    return (
        <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
            <Head title="Sistem Informasi Rumah Sakit" />

            <header className="border-b border-slate-200 bg-white">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                    <div className="flex items-center gap-2.5">
                        <div className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-700 to-teal-600 text-white shadow-sm">
                            <Activity className="size-5" />
                        </div>
                        <div>
                            <p className="text-sm font-bold tracking-tight text-slate-900">
                                Sistem Rumah Sakit
                            </p>
                            <p className="text-xs text-slate-500">
                                Portal Layanan Kesehatan
                            </p>
                        </div>
                    </div>

                    <nav className="flex items-center gap-3">
                        {auth.user ? (
                            <Link
                                href={dashboard()}
                                className="rounded-xl bg-teal-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800"
                            >
                                Ke Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href={login()}
                                    className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                                >
                                    Masuk
                                </Link>
                                <Link
                                    href={register()}
                                    className="rounded-xl bg-teal-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800"
                                >
                                    Daftar Pasien
                                </Link>
                            </>
                        )}
                    </nav>
                </div>
            </header>

            <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 py-12 md:py-20">
                <section className="rounded-3xl bg-gradient-to-r from-teal-800 to-teal-600 p-8 text-white shadow-sm md:p-12">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-teal-50 ring-1 ring-white/20">
                        <ShieldCheck className="size-3.5" />
                        Layanan Terintegrasi Admin &amp; Pasien
                    </span>

                    <h1 className="mt-4 max-w-2xl text-3xl font-bold tracking-tight md:text-4xl">
                        Kelola Jadwal Dokter, Ruangan, dan Janji Temu Rumah Sakit
                        dengan Mudah
                    </h1>
                    <p className="mt-4 max-w-xl text-sm leading-relaxed text-teal-50 md:text-base">
                        Sistem informasi rumah sakit untuk memudahkan pasien
                        membuat janji temu secara online dan membantu admin
                        mengelola data dokter, spesialisasi, ruangan, serta
                        rekap layanan.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                        {auth.user ? (
                            <Link
                                href={dashboard()}
                                className="rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-teal-800 shadow-sm transition hover:bg-teal-50"
                            >
                                Buka Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href={login()}
                                    className="rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-teal-800 shadow-sm transition hover:bg-teal-50"
                                >
                                    Masuk ke Sistem
                                </Link>
                                <Link
                                    href={register()}
                                    className="rounded-xl bg-white/15 px-5 py-2.5 text-sm font-medium text-white ring-1 ring-white/25 transition hover:bg-white/25"
                                >
                                    Daftar Akun Baru
                                </Link>
                            </>
                        )}
                    </div>
                </section>

                <section className="mt-10 grid gap-5 md:grid-cols-3">
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                        <div className="flex size-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                            <Stethoscope className="size-5" />
                        </div>
                        <h2 className="mt-4 font-bold text-slate-900">
                            Data Dokter &amp; Spesialisasi
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-slate-500">
                            Cari dokter berdasarkan nama dan bidang spesialisasi
                            secara cepat dan terstruktur.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                        <div className="flex size-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                            <CalendarCheck2 className="size-5" />
                        </div>
                        <h2 className="mt-4 font-bold text-slate-900">
                            Janji Temu Online
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-slate-500">
                            Pasien dapat mengajukan, mengubah, memantau status,
                            atau membatalkan janji temu kapan saja.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                        <div className="flex size-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                            <DoorOpen className="size-5" />
                        </div>
                        <h2 className="mt-4 font-bold text-slate-900">
                            Manajemen Ruangan &amp; Rekap
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-slate-500">
                            Admin dapat memantau ketersediaan ruangan,
                            mengonfirmasi janji temu, dan melihat rekap bulanan.
                        </p>
                    </div>
                </section>
            </main>

            <footer className="border-t border-slate-200 bg-white py-5 text-center text-xs text-slate-500">
                &copy; {new Date().getFullYear()} Sistem Informasi Rumah Sakit.
                Semua hak dilindungi.
            </footer>
        </div>
    );
}
