<?php
// create authentication routes
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\RegisterUserController;
use App\Http\Controllers\LoginUserController;

Route::middleware('guest')->group(function () {
    Route::post('/register', [RegisterUserController::class, 'register'])->name('register.post');

    Route::post('/login', [LoginUserController::class, 'login'])->name('login.post');
});

Route::middleware('auth:sanctum')->get('/logout', [LoginUserController::class, 'logout']);