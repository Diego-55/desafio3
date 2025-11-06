"use client"
import Link from "next/link"
import { useSelector, useDispatch } from "react-redux"
import { increment, decrement, removeTask, logout } from "../store" 

export default function Home() {
  const count = useSelector((state) => state.counter.value)
  const tasks = useSelector((state) => state.tasks.list)
  const user = useSelector((state) => state.user.data)
  
  const dispatch = useDispatch()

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
            {/* ESTO ES NUEVO: Link a Mis Canciones */}
            <Link href="/mis-canciones">Mis Canciones</Link> |
            {/* FIN DE LO NUEVO */}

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

      <h1>Página de Inicio</h1>
      <h2>Contador: {count}</h2>
      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
      <hr />
      <h2>Mis Tareas</h2>
      <div>
        {tasks.length === 0 && <p>No hay tareas pendientes.</p>}
        {tasks.map((task) => (
          <div key={task.id} style={{ display: 'flex', alignItems: 'center', margin: '5px' }}>
            <p style={{ margin: 0, marginRight: '10px' }}>{task.text}</p>
            <button onClick={() => dispatch(removeTask(task.id))}>x</button>
          </div>
        ))}
      </div>
    </div>
  )
}