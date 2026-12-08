import { Form, Head, Link, usePage } from '@inertiajs/react';
import { CheckCircle2, Mail, ShieldCheck, UserRound } from 'lucide-react';
import ProfileController from '@/actions/App/Http/Controllers/Settings/ProfileController';
import DeleteUser from '@/components/delete-user';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { edit } from '@/routes/profile';
import { send } from '@/routes/verification';
import type { Auth } from '@/types';

type PageProps = {
    auth: Auth;
};

export default function Profile({
    mustVerifyEmail,
    status,
}: {
    mustVerifyEmail: boolean;
    status?: string;
}) {
    const { auth } = usePage<PageProps>().props;
    const user = auth.user as typeof auth.user & { role?: string };
    const isAdmin = user.role === 'admin';

    const initials = user.name
        .split(' ')
        .map((part) => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();

    return (
        <>
            <Head title="Pengaturan Profil" />

            <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                    <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-700 to-emerald-600 text-lg font-bold text-white shadow-sm">
                        {initials}
                    </div>
                    <div>
                        <div className="flex flex-wrap items-center gap-2">
                            <h2 className="text-lg font-bold text-slate-900">
                                {user.name}
                            </h2>
                            <span
                                className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                    isAdmin
                                        ? 'bg-teal-50 text-teal-700 ring-1 ring-teal-600/20'
                                        : 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20'
                                }`}
                            >
                                {isAdmin ? 'Admin' : 'Pasien'}
                            </span>
                        </div>
                        <p className="mt-0.5 flex items-center gap-1.5 text-sm text-slate-500">
                            <Mail className="size-3.5" />
                            {user.email}
                        </p>
                    </div>
                </div>

                {user.email_verified_at && (
                    <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 ring-1 ring-emerald-600/20 sm:self-center">
                        <ShieldCheck className="size-3.5" />
                        Email Terverifikasi
                    </span>
                )}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="mb-5 flex items-center gap-2.5 border-b border-slate-100 pb-4">
                    <div className="flex size-9 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                        <UserRound className="size-4" />
                    </div>
                    <div>
                        <h3 className="font-bold text-slate-900">
                            Informasi Profil
                        </h3>
                        <p className="text-xs text-slate-500">
                            Perbarui nama lengkap dan alamat email akun Anda.
                        </p>
                    </div>
                </div>

                <Form
                    {...ProfileController.update.form()}
                    options={{
                        preserveScroll: true,
                    }}
                    className="space-y-5"
                >
                    {({ processing, errors, recentlySuccessful }) => (
                        <>
                            <div className="grid gap-2">
                                <Label
                                    htmlFor="name"
                                    className="text-slate-700"
                                >
                                    Nama Lengkap
                                </Label>

                                <Input
                                    id="name"
                                    className="block w-full border-slate-300 bg-white text-slate-900"
                                    defaultValue={user.name}
                                    name="name"
                                    required
                                    autoComplete="name"
                                    placeholder="Masukkan nama lengkap"
                                />

                                <InputError message={errors.name} />
                            </div>

                            <div className="grid gap-2">
                                <Label
                                    htmlFor="email"
                                    className="text-slate-700"
                                >
                                    Alamat Email
                                </Label>

                                <Input
                                    id="email"
                                    type="email"
                                    className="block w-full border-slate-300 bg-white text-slate-900"
                                    defaultValue={user.email}
                                    name="email"
                                    required
                                    autoComplete="username"
                                    placeholder="nama@rumahsakit.test"
                                />

                                <InputError message={errors.email} />
                            </div>

                            {mustVerifyEmail &&
                                user.email_verified_at === null && (
                                    <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-sm text-amber-800">
                                        <p>
                                            Alamat email Anda belum
                                            terverifikasi.{' '}
                                            <Link
                                                href={send()}
                                                as="button"
                                                className="font-semibold underline underline-offset-4 hover:text-amber-950"
                                            >
                                                Kirim ulang email verifikasi.
                                            </Link>
                                        </p>

                                        {status ===
                                            'verification-link-sent' && (
                                            <p className="mt-2 text-xs font-medium text-emerald-700">
                                                Tautan verifikasi baru telah
                                                dikirim ke email Anda.
                                            </p>
                                        )}
                                    </div>
                                )}

                            <div className="flex items-center gap-4 pt-2">
                                <Button
                                    disabled={processing}
                                    data-test="update-profile-button"
                                    className="bg-teal-700 text-white hover:bg-teal-800"
                                >
                                    Simpan Perubahan
                                </Button>

                                {recentlySuccessful && (
                                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700">
                                        <CheckCircle2 className="size-4" />
                                        Perubahan disimpan
                                    </span>
                                )}
                            </div>
                        </>
                    )}
                </Form>
            </div>

            <div className="rounded-2xl border border-rose-200 bg-white p-6 shadow-sm">
                <DeleteUser />
            </div>
        </>
    );
}

Profile.layout = {
    breadcrumbs: [
        {
            title: 'Pengaturan Profil',
            href: edit(),
        },
    ],
};
