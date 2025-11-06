"use client";
import Link from "next/link";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
// 1. Importamos las NUEVAS acciones
import { addUserSong, setPlayerSong } from "../../store"; 

export default function SearchPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();

  // Leemos la lista MAESTRA de canciones
  const allSongs = useSelector((state) => state.music.allSongs);

  // Lógica de búsqueda (sin cambios)
  const filteredSongs = allSongs.filter((song) =>
    song.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    song.artist.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 2. CONECTAMOS LA ACCIÓN DE AÑADIR
  const handleAddSong = (song) => {
    dispatch(addUserSong(song)); // <-- Envía la canción al reducer
  };

  // 3. CONECTAMOS LA ACCIÓN DE REPRODUCIR
  const handlePlaySong = (song) => {
    dispatch(setPlayerSong(song)); // <-- Envía la canción al reproductor
  };

  return (
    <div>
      <nav>
        <Link href="/">Volver al Inicio</Link>
      </nav>

      <h1>Buscar Canciones</h1>

      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Busca por título o artista..."
        style={{ width: "300px", marginBottom: "20px" }}
      />

      {/* La lista de resultados (sin cambios en el HTML) */}
      <div>
        {filteredSongs.length > 0 ? (
          filteredSongs.map((song) => (
            <div 
              key={song.id} 
              style={{ 
                border: "1px solid #555", 
                padding: "10px", 
                margin: "10px 0", 
                display: "flex", 
                justifyContent: "space-between" 
              }}
            >
              <div>
                <strong>{song.title}</strong>
                <p style={{ margin: 0 }}>{song.artist}</p>
              </div>
              <div>
                {/* Estos botones ahora SÍ funcionan */}
                <button onClick={() => handleAddSong(song)}>Añadir</button>
                <button onClick={() => handlePlaySong(song)} style={{ marginLeft: "5px" }}>
                  Reproducir
                </button>
              </div>
            </div>
          ))
        ) : (
          <p>No se encontraron canciones. ¿Agregaste alguna como Admin?</p>
        )}
      </div>
    </div>
  );
}