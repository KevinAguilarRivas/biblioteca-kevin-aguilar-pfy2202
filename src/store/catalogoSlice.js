import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit';
import { obtenerGeneros, obtenerLibrosPorGenero } from '../api/bibliotecaApi';

// Estado del catálogo: géneros y libros del género seleccionado (ambos desde la API REST)

export const cargarGeneros = createAsyncThunk('catalogo/cargarGeneros', () => obtenerGeneros());

export const cargarLibros = createAsyncThunk('catalogo/cargarLibros', (genero) => obtenerLibrosPorGenero(genero));

export const GENERO_INICIAL = 'Novela';

export const estadoInicial = {
  generos: [],
  estadoGeneros: 'inactivo', // Inactivo | cargando | listo | error
  errorGeneros: null,
  generoActivo: GENERO_INICIAL,
  busqueda: '',
  resultado: null, // { genero, total, maximo, libros }
  estadoLibros: 'inactivo',
  errorLibros: null,
};

const catalogoSlice = createSlice({
  name: 'catalogo',
  initialState: estadoInicial,
  reducers: {
    seleccionarGenero(state, action) {
      state.generoActivo = action.payload;
      state.busqueda = '';
    },
    buscarLibro(state, action) {
      state.busqueda = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(cargarGeneros.pending, (state) => {
        state.estadoGeneros = 'cargando';
        state.errorGeneros = null;
      })
      .addCase(cargarGeneros.fulfilled, (state, action) => {
        state.estadoGeneros = 'listo';
        state.generos = action.payload;
      })
      .addCase(cargarGeneros.rejected, (state, action) => {
        state.estadoGeneros = 'error';
        state.errorGeneros = action.error.message;
      })
      .addCase(cargarLibros.pending, (state) => {
        state.estadoLibros = 'cargando';
        state.errorLibros = null;
      })
      .addCase(cargarLibros.fulfilled, (state, action) => {
        // Si el usuario cambió de género mientras cargaba, se ignora la respuesta antigua
        if (action.meta.arg !== state.generoActivo) return;
        state.estadoLibros = 'listo';
        state.resultado = action.payload;
      })
      .addCase(cargarLibros.rejected, (state, action) => {
        if (action.meta.arg !== state.generoActivo) return;
        state.estadoLibros = 'error';
        state.errorLibros = action.error.message;
      });
  },
});

export const { seleccionarGenero, buscarLibro } = catalogoSlice.actions;
export default catalogoSlice.reducer;

// Selectores
export const selectCatalogo = (state) => state.catalogo;

const normalizar = (texto) =>
  texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

// Libros del género filtrados por título, autor o ISBN
export const selectLibrosVisibles = createSelector(
  [(state) => state.catalogo.resultado, (state) => state.catalogo.busqueda],
  (resultado, busqueda) => {
    if (!resultado) return [];
    const texto = normalizar(busqueda.trim());
    if (!texto) return resultado.libros;
    return resultado.libros.filter((l) =>
      [l.titulo, l.autor, l.isbn].some((campo) => normalizar(campo).includes(texto))
    );
  }
);
