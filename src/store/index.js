import { configureStore } from '@reduxjs/toolkit';
import catalogoReducer from './catalogoSlice';
import usuariosReducer from './usuariosSlice';

// Crea el store de Redux (se usa una función para que cada prueba tenga un store nuevo)
export const crearStore = (preloadedState) =>
  configureStore({
    reducer: {
      catalogo: catalogoReducer,
      usuarios: usuariosReducer,
    },
    preloadedState,
  });
