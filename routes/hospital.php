<?php

use App\Http\Controllers\AppointmentController;
use App\Http\Controllers\DoctorController;
use App\Http\Controllers\RecapController;
use App\Http\Controllers\RoomController;
use App\Http\Controllers\SpecialtyController;
use Illuminate\Support\Facades\Route;

Route::middleware(["auth", "verified"])->group(function () {

    Route::middleware("role:admin")->group(function () {
        Route::get("recap", RecapController::class)->name("recap");

        Route::resource("specialties", SpecialtyController::class)->except("show");
        Route::resource("doctors", DoctorController::class)->except(["index", "show"]);
        Route::resource("rooms", RoomController::class)->except(["index", "show"]);

        Route::patch("appointments/{appointment}/status", [AppointmentController::class, "updateStatus"])
            ->name("appointments.status");
        Route::delete("appointments/{appointment}", [AppointmentController::class, "destroy"])
            ->name("appointments.destroy");
    });

    Route::middleware("role:patient")->group(function () {
        Route::resource("appointments", AppointmentController::class)
            ->only(["create", "store", "edit", "update"]);
    });

    Route::resource("doctors", DoctorController::class)->only(["index", "show"]);
    Route::resource("rooms", RoomController::class)->only("index");

    Route::patch("appointments/{appointment}/cancel", [AppointmentController::class, "cancel"])
        ->name("appointments.cancel");
    Route::resource("appointments", AppointmentController::class)->only(["index", "show"]);
});
