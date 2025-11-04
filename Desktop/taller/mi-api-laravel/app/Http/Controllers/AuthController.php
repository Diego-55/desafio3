<?php

namespace App\Http\Controllers;

use Exception;
use Firebase\JWT\JWT;
use Firebase\JWT\Key;
use Illuminate\Http\Request;
use App\Models\User; // <-- IMPORTANTE: Importamos el modelo User
use Illuminate\Support\Facades\Hash; // <-- IMPORTANTE: Importamos el Hash

class AuthController extends Controller
{
    private $secret = 'clave_secreta_123';

    /**
     * Función para registrar un nuevo usuario (Parte III)
     */
    public function register(Request $request)
    {
        // Validación
        $request->validate([
            'name' => 'required|string',
            'email' => 'required|string|email|unique:users',
            'password' => 'required|string|min:4'
        ]);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            //  Hasheamos la contraseña
            'password' => Hash::make($request->password), 
        ]);

        return response()->json(['message' => 'Usuario creado exitosamente!', 'user' => $user], 201);
    }

    /**
     * Función de Login actualizada (Parte III)
     */
    public function login(Request $request)
    {
        // [cite: 71] El documento pide "usuario y contraseña obligatorios"
        // Usaremos 'email' como el 'usuario'
        $request->validate([
            'user' => 'required|string',
            'password' => 'required|string',
        ]);

        $user = User::where('email', $request->input('user'))->first();

        // [cite: 73] Verificamos si el usuario existe Y si la contraseña es correcta
        if ($user && Hash::check($request->input('password'), $user->password)) {
            
            $payload = [
                'sub' => $user->id,
                'name' => $user->name,
                'iat' => time(),
                'exp' => time() + 3600 // 1 hora de expiración
            ];
            
            $token = JWT::encode($payload, $this->secret, 'HS256');
            
            // [cite: 73] Devolvemos el token y el tipo de usuario 
            return response()->json([
                'token' => $token,
                'user' => [
                    'name' => $user->name,
                    'tipo' => 'normal' // Valor de ejemplo
                ]
            ]);
        }

        // [cite: 74] Credenciales inválidas
        return response()->json(['error' => 'Usuario o contraseña inválidos'], 401);
    }

    /**
     * Función de Perfil (no cambia)
     */
    public function perfil(Request $request)
    {
        $auth = $request->header('Authorization');
        if (!$auth) {
            return response()->json(['error' => 'Token requerido'], 401);
        };
        $token = str_replace('Bearer ', '', $auth);
        try {
            $data = JWT::decode($token, new Key($this->secret, 'HS256'));
            return response()->json(['perfil' => $data]);
        } catch (Exception $e) {
            return response()->json(['error' => 'Token inválido o expirado'], 403);
        }
    }
}