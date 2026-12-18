import { createSlice } from '@reduxjs/toolkit';

// Filtros de la página de usuarios (se mantienen al navegar entre páginas)
export const TIPOS_USUARIO = ['Todos', 'Estudiante', 'Docente', 'Comunidad'];

export const estadoInicial = {
  busqueda: '',
  tipo: 'Todos',
  soloConPrestamos: false,
};

const usuariosSlice = createSlice({
  name: 'usuarios',
  initialState: estadoInicial,
  reducers: {
    buscarUsuario(state, action) {
      state.busqueda = action.payload;
    },
    filtrarTipo(state, action) {
      state.tipo = action.payload;
    },
    alternarSoloConPrestamos(state) {
      state.soloConPrestamos = !state.soloConPrestamos;
    },
    limpiarFiltros() {
      return estadoInicial;
    },
  },
});

export const { buscarUsuario, filtrarTipo, alternarSoloConPrestamos, limpiarFiltros } = usuariosSlice.actions;
export default usuariosSlice.reducer;

export const selectFiltrosUsuarios = (state) => state.usuarios;

// Aplica los filtros a la lista de usuarios que entrega GraphQL
export function filtrarUsuarios(usuarios, { busqueda, tipo, soloConPrestamos }) {
  const texto = busqueda.trim().toLowerCase();
  return usuarios.filter(
    (u) =>
      (tipo === 'Todos' || u.tipo === tipo) &&
      (!soloConPrestamos || u.totalActivos > 0) &&
      (!texto ||
        u.nombre.toLowerCase().includes(texto) ||
        u.prestamos.some((p) => p.libro.titulo.toLowerCase().includes(texto)))
  );
}
