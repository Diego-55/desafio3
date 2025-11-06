"use client";
import Link from "next/link";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, logout } from "../../store";

export default function About() {
  const count = useSelector((state) => state.counter.value);
  const user = useSelector((state) => state.user.data);
  const dispatch = useDispatch();

  return (
    <div>
      <nav>
        <Link href="/">Inicio</Link> |
        <Link href="/about">Acerca de</Link> |
        <Link href="/contact">Contacto</Link> |
        <Link href="/agregar-tareas">Agregar Tareas</Link> |
        <Link href="/buscar">Buscar</Link> |

        {/* --- LÓGICA DE LOGIN --- */}
        {user ? (
          <>
            <Link href="/mis-canciones">Mis Canciones</Link> |
            {user.role === "admin" && (
              <>
                <Link href="/agregar-cancion">Agregar Canción (Admin)</Link> |
              </>
            )}
            <span>Hola, {user.name}</span>
            <button onClick={() => dispatch(logout())} style={{ marginLeft: '10px' }}>
              Cerrar Sesión
            </button>
          </>
        ) : (
          <Link href="/login">Login</Link>
        )}
        {/* --- FIN DE LÓGICA --- */}
      </nav>

      <h1>Página de Acerca de</h1>
      
      {/* --- AÑADE TU INFO AQUÍ --- */}
      <h3>Sobre este Proyecto</h3>
      <p>
        Esta es la página del Desafío 3, construida para aprender
        sobre enrutamiento en Next.js y manejo de estado global con Redux.
      </p>
      <p>
        Tecnologías usadas: Next.js (App Router), React y Redux Toolkit.
      </p>
      {/* --- FIN DE TU INFO --- */}


      <h2>Contador: {count}</h2>
      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
    </div>
  );
}