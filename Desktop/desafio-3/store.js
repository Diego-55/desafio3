import { configureStore, createSlice } from "@reduxjs/toolkit";

// 1. SLICE DEL CONTADOR
const counterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
  },
});
export const { increment, decrement } = counterSlice.actions;


// 2. SLICE DE LAS TAREAS
const tasksSlice = createSlice({
  name: "tasks",
  initialState: {
    list: [], 
  },
  reducers: {
    addTask: (state, action) => {
      state.list.push({ id: Date.now(), text: action.payload });
    },
    removeTask: (state, action) => {
      state.list = state.list.filter((task) => task.id !== action.payload);
    },
  },
});
export const { addTask, removeTask } = tasksSlice.actions;


// 3. SLICE DEL USUARIO
const userSlice = createSlice({
  name: "user",
  initialState: {
    data: null,
  },
  reducers: {
    login: (state, action) => {
      state.data = action.payload;
    },
    logout: (state) => {
      state.data = null;
    },
  },
});
export const { login, logout } = userSlice.actions;


// 4. SLICE DE MÚSICA (EL QUE TIENE EL ARREGLO)
const musicSlice = createSlice({
  name: "music",
  initialState: {
    allSongs: [], 
    userSongs: [], 
    currentSong: null,
  },
  reducers: {
    addSong: (state, action) => {
      state.allSongs.push({ ...action.payload, id: Date.now() });
    },
    // Reducer para AÑADIR a "Mis Canciones" (LA ACCIÓN QUE FALTABA)
    addUserSong: (state, action) => {
      const songExists = state.userSongs.find((song) => song.id === action.payload.id);
      if (!songExists) {
        state.userSongs.push(action.payload);
      }
    },
    // Reducer para BORRAR de "Mis Canciones"
    removeUserSong: (state, action) => {
      state.userSongs = state.userSongs.filter((song) => song.id !== action.payload);
    },
    // Reducer para el REPRODUCTOR
    setPlayerSong: (state, action) => {
      state.currentSong = action.payload;
    },
  },
});
// ¡AQUÍ ESTÁ LA CLAVE! AHORA SÍ SE EXPORTA
export const { addSong, addUserSong, removeUserSong, setPlayerSong } = musicSlice.actions;


// 5. CONFIGURACIÓN DEL STORE
export const store = configureStore({
  reducer: {
    counter: counterSlice.reducer,
    tasks: tasksSlice.reducer,
    user: userSlice.reducer,
    music: musicSlice.reducer,
  },
});