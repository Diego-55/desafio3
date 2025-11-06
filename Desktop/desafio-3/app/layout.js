"use client"
import "./globals.css";
import { store } from "../store";
import { Provider, useSelector } from "react-redux";

// Este es el nuevo componente reproductor
function Player() {
  // Leemos la canción actual del store
  const currentSong = useSelector((state) => state.music.currentSong);

  // Si no hay canción, no muestra nada
  if (!currentSong) {
    return null;
  }

  // Si SÍ hay canción, muestra esta barra fija
  return (
    <div style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      width: '100%',
      backgroundColor: '#222',
      borderTop: '1px solid #555',
      padding: '10px 20px',
      zIndex: 1000,
    }}>
      <p style={{ margin: 0, color: 'white' }}>
        <strong>Reproduciendo:</strong> {currentSong.title} - {currentSong.artist}
      </p>
    </div>
  );
}

// Este es tu layout principal
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* El Provider envuelve todo, como antes */}
        <Provider store={store}>
          {children}
          
          {/* 1. Añadimos el reproductor aquí */}
          <Player />
          
          {/* 2. Añadimos un 'padding' al body para que el reproductor
              no tape el contenido de abajo (opcional pero recomendado) */}
          <style jsx global>{`
            body {
              padding-bottom: 60px; // Espacio para el reproductor
            }
          `}</style>
          
        </Provider>
      </body>
    </html>
  );
}