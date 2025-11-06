"use client";
import Link from "next/link";
import { useSelector, useDispatch } from "react-redux";
// 1. Importamos las acciones que usaremos
import { removeUserSong, setPlayerSong } from "../../store";

export default function UserSongsPage() {
  const dispatch = useDispatch();
  
  // 2. Leemos la lista de CANCIONES DEL USUARIO
  const userSongs = useSelector((state) => state.music.userSongs);
  const user = useSelector((state) => state.user.data);

  // 3. Conectamos las acciones
  const handleRemoveSong = (songId) => {
    dispatch(removeUserSong(songId)); // <-- Borra de la lista
  };

  const handlePlaySong = (song) => {
    dispatch(setPlayerSong(song)); // <-- Envía al reproductor
  };

  return (
    <div>
      {/* ¡OJO! Aún no hemos agregado "Mis Canciones" a la barra de navegación.
        Haremos eso en el siguiente paso.
      */}
      <nav>
        <Link href="/">Volver al Inicio</Link>
      </nav>

      <h1>Mis Canciones</h1>
      
      {/* Si no está logueado, mostrar mensaje */}
      {!user && (
        <p>Debes <Link href="/login">iniciar sesión</Link> para ver tus canciones.</p>
      )}

      {/* Si está logueado, mostrar la lista */}
      {user && (
        <div>
          {userSongs.length === 0 ? (
            <p>Aún no has añadido canciones. ¡Ve a "Buscar"!</p>
          ) : (
            userSongs.map((song) => (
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
                  {/* El botón de "x" para eliminar */}
                  <button onClick={() => handleRemoveSong(song.id)} style={{ marginRight: "5px" }}>
                    x
                  </button>
                  <button onClick={() => handlePlaySong(song)}>
                    Reproducir
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}