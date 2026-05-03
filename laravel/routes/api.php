<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\ProductController;
use Illuminate\Support\Facades\Route;

// Public routes
Route::post('/login', [AuthController::class, 'login']);

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

    // Product routes with permission middleware
    Route::get('/products', [ProductController::class, 'index'])
        ->middleware('permission:view_product');

    Route::post('/products', [ProductController::class, 'store'])
        ->middleware('permission:create_product');

    Route::get('/products/{id}', [ProductController::class, 'show'])
        ->middleware('permission:view_product');

    Route::put('/products/{id}', [ProductController::class, 'update'])
        ->middleware('permission:update_product');

    Route::delete('/products/{id}', [ProductController::class, 'destroy'])
        ->middleware('permission:delete_product');
});
