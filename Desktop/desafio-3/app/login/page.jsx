"use client";
import Link from "next/link";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../../store"; 
import { useRouter } from "next/navigation"; 

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const router = useRouter(); 

  const handleLogin = () => {
    // --- SIMULACIÓN DE LOGIN ---
    
    // Si el email es "admin@gmail.com", tiene rol de "admin"
    let userData;
    if (email === "admin@gmail.com") {
      userData = { name: "Admin Diego", role: "admin" }; // <-- CAMBIADO
    } else {
      userData = { name: "Usuario Común", role: "user" };
    }

    // 1. Guardamos el usuario en el estado global de Redux
    dispatch(login(userData));

    // 2. Redirigimos al usuario a la página de inicio
    router.push("/"); 
  };

  return (
    <div>
      <h1>Iniciar Sesión</h1>

      <div style={{ display: 'flex', flexDirection: 'column', width: '300px', gap: '10px' }}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email (prueba con admin@gmail.com)" // <-- CAMBIADO
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Contraseña (puedes poner lo que sea)"
        />
        <button onClick={handleLogin}>Entrar</button>
      </div>
      
      <br/>
      <Link href="/">Volver al Inicio</Link>
    </div>
  );
}