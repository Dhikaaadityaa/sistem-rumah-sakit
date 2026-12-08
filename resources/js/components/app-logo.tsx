import { Activity } from 'lucide-react';

export default function AppLogo() {
    return (
        <>

            <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-gradient-to-br from-teal-700 to-emerald-600 text-white shadow-sm">
                <Activity className="size-4" />
            </div>

            <div className="ml-1 grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-semibold text-slate-900">
                    Sistem Rumah Sakit
                </span>
                <span className="truncate text-xs text-teal-700">
                    Portal Layanan
                </span>
            </div>
        </>
    );
}
