<?php

namespace App\Http\Middleware;

use App\Support\Menu;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{

    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    public function share(Request $request): array
{
    return [
        ...parent::share($request),

        'name' => config('app.name'),

        'auth' => [
            'user' => $request->user(),
        ],

        'sidebarOpen' => ! $request->hasCookie('sidebar_state')
            || $request->cookie('sidebar_state') === 'true',

        'flash' => [
            'sukses' => fn () => $request->session()->get('sukses'),
        ],

        'menu' => fn () => $request->user()
            ? Menu::for($request->user())
            : [],
    ];
}
}
