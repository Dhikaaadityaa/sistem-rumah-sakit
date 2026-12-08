<?php

namespace App\Policies;

use App\Models\Appointment;
use App\Models\User;

class AppointmentPolicy
{

    public function viewAny(User $user): bool
    {
        return true;
    }

    public function view(User $user, Appointment $appointment): bool
    {
        return $user->isAdmin() || $appointment->user_id === $user->id;
    }

    public function create(User $user): bool
    {
        return $user->isPatient();
    }

    public function update(User $user, Appointment $appointment): bool
    {
        return $user->isPatient()
            && $appointment->user_id === $user->id
            && $appointment->status === Appointment::PENDING;
    }

    public function cancel(User $user, Appointment $appointment): bool
    {
        return in_array($appointment->status, [Appointment::PENDING, Appointment::CONFIRMED], true)
            && ($user->isAdmin() || $appointment->user_id === $user->id);
    }

    public function manage(User $user, Appointment $appointment): bool
    {
        return $user->isAdmin()
            && ! empty(Appointment::TRANSITIONS[$appointment->status]);
    }

    public function delete(User $user, Appointment $appointment): bool
    {
        return $user->isAdmin();
    }
}
