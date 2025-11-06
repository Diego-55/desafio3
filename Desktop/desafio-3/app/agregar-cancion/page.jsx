"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { addSong } from "../../store"; // <-- 1. IMPORTAMOS LA ACCIÓN

export default function AddSongPage() {
  const [songTitle, setSongTitle] = useState("");
  const [songArtist, setSongArtist] = useState("");

  const user = useSelector((state) => state.user.data);
  const router = useRouter();
  const dispatch = useDispatch();

  // --- LÓGICA DE PROTECCIÓN ---
  useEffect(() => {
    if (!user || user.role !== "admin") {
      router.push("/login"); 
    }
  }, [user, router]);

  const handleAddSong = () => {
    if (songTitle.trim() === "" || songArtist.trim() === "") return; // Evitar vacíos

    // --- 2. CONECTAMOS EL DISPATCH ---
    // Ahora esto SÍ guarda la canción en Redux
    dispatch(addSong({ title: songTitle, artist: songArtist }));
    
    setSongTitle("");
    setSongArtist("");
  };

  // --- HTML (sin cambios) ---
  if (!user || user.role !== "admin") {
    return <p>Cargando...</p>;
  }

  return (
    <div>
      <nav>
        <Link href="/">Volver al Inicio</Link>
      </nav>

      <h1>Panel de Admin: Agregar Canción</h1>
      <p>Bienvenido, {user.name}. Solo tú puedes ver esto.</p>

      <div style={{ display: 'flex', flexDirection: 'column', width: '300px', gap: '10px' }}>
        <input
          type="text"
          value={songTitle}
          onChange={(e) => setSongTitle(e.target.value)}
          placeholder="Título de la canción"
        />
        <input
          type="text"
          value={songArtist}
          onChange={(e) => setSongArtist(e.target.value)}
          placeholder="Nombre del artista"
        />
        <button onClick={handleAddSong}>Agregar Canción</button>
      </div>
    </div>
  );
}