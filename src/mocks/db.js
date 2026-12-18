import { GENEROS, LIBROS, MAX_LIBROS_POR_GENERO, PRESTAMOS, USUARIOS } from '../data/biblioteca';

// "Base de datos" del backend mock: funciones que calculan la información a partir de los datos

export const buscarUsuario = (id) => USUARIOS.find((u) => u.id === id) ?? null;
export const buscarLibro = (isbn) => LIBROS.find((l) => l.isbn === isbn) ?? null;

export const prestamosActivosDeLibro = (isbn) => PRESTAMOS.filter((p) => p.isbn === isbn && !p.devuelto);

// Libro con sus copias prestadas/disponibles y quiénes tienen las copias prestadas
export function resumenLibro(libro) {
  const activos = prestamosActivosDeLibro(libro.isbn);
  return {
    ...libro,
    prestadas: activos.length,
    disponibles: libro.copias - activos.length,
    prestatarios: activos.map((p) => ({
      usuarioId: p.usuarioId,
      nombre: buscarUsuario(p.usuarioId).nombre,
      fechaPrestamo: p.fechaPrestamo,
      fechaDevolucion: p.fechaDevolucion,
    })),
  };
}

export const generosConTotal = () =>
  GENEROS.map((nombre) => ({ nombre, totalLibros: LIBROS.filter((l) => l.genero === nombre).length }));

// Libros de un género: primero los más prestados y como máximo 10
export function librosPorGenero(genero) {
  const delGenero = LIBROS.filter((l) => l.genero === genero).map(resumenLibro);
  delGenero.sort((a, b) => b.prestadas - a.prestadas || a.titulo.localeCompare(b.titulo, 'es'));
  return {
    genero,
    total: delGenero.length,
    maximo: MAX_LIBROS_POR_GENERO,
    libros: delGenero.slice(0, MAX_LIBROS_POR_GENERO),
  };
}

export const prestamosDeUsuario = (usuarioId) => PRESTAMOS.filter((p) => p.usuarioId === usuarioId);

export function resumenGeneral() {
  const totalCopias = LIBROS.reduce((suma, l) => suma + l.copias, 0);
  const copiasPrestadas = PRESTAMOS.filter((p) => !p.devuelto).length;
  return {
    totalLibros: LIBROS.length,
    totalCopias,
    copiasPrestadas,
    copiasDisponibles: totalCopias - copiasPrestadas,
    totalUsuarios: USUARIOS.length,
    usuariosConPrestamos: new Set(PRESTAMOS.filter((p) => !p.devuelto).map((p) => p.usuarioId)).size,
  };
}
