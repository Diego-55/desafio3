<?php

use Illuminateate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController; // Asegúrate que esta línea esté

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

// --- INICIO DE TU CÓDIGO ---

// AÑADIMOS LA NUEVA RUTA DE REGISTRO
Route::post('/register', [AuthController::class, 'register']);

// Estas ya las tenías
Route::post('/login', [AuthController::class, 'login']);
Route::get('/perfil', [AuthController::class, 'perfil']);
// --- FIN DE TU CÓDIGO ---


Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});