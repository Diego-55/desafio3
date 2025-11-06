"use client";
import Link from "next/link";
import { useState } from "react"; // Para guardar lo que se escribe en el input
import { useDispatch } from "react-redux";
import { addTask } from "../../store"; // Importamos la nueva acción

export default function AddTask() {
  const [taskText, setTaskText] = useState(""); // Estado local para el input
  const dispatch = useDispatch();

  const handleAddTask = () => {
    if (taskText.trim() === "") return; // No agregar tareas vacías
    dispatch(addTask(taskText)); // Envía el texto de la tarea a Redux
    setTaskText(""); // Limpia el input
  };

  return (
    <div>
      <nav>
        <Link href="/">Inicio</Link> |
        <Link href="/about">Acerca de</Link> |
        <Link href="/contact">Contacto</Link> |
        <Link href="/agregar-tareas">Agregar Tareas</Link>
      </nav>
      
      <h1>Agregar Nueva Tarea</h1>
      
      {/* El input y el botón que pide el desafío */}
      <input
        type="text"
        value={taskText}
        onChange={(e) => setTaskText(e.target.value)}
        placeholder="Escribe tu tarea..."
      />
      <button onClick={handleAddTask}>Agregar Tarea</button>
    </div>
  );
}