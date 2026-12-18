import { generosConTotal, librosPorGenero, resumenGeneral, resumenLibro } from './db';
import { LIBROS, MAX_LIBROS_POR_GENERO, PRESTAMOS } from '../data/biblioteca';

describe('lógica del backend mock', () => {
  test('lista como máximo 10 libros por género', () => {
    const novela = librosPorGenero('Novela');
    expect(novela.total).toBe(12);
    expect(novela.libros).toHaveLength(MAX_LIBROS_POR_GENERO);
    expect(novela.libros.every((l) => l.genero === 'Novela')).toBe(true);
  });

  test('ordena los libros del género por los más prestados', () => {
    const { libros } = librosPorGenero('Novela');
    expect(libros[0].titulo).toBe('Cien años de soledad');
    const prestadas = libros.map((l) => l.prestadas);
    expect([...prestadas].sort((a, b) => b - a)).toEqual(prestadas);
  });

  test('calcula copias prestadas, disponibles y quién las tiene', () => {
    const cien = resumenLibro(LIBROS.find((l) => l.titulo === 'Cien años de soledad'));
    expect(cien).toMatchObject({ copias: 3, prestadas: 3, disponibles: 0 });
    expect(cien.prestatarios.map((p) => p.nombre)).toEqual(['Camila Rojas', 'Valentina Muñoz', 'Joaquín Reyes']);
  });

  test('un préstamo devuelto no cuenta como copia prestada', () => {
    const principito = resumenLibro(LIBROS.find((l) => l.titulo === 'El principito'));
    expect(principito).toMatchObject({ prestadas: 0, disponibles: 4, prestatarios: [] });
  });

  test('entrega los géneros con su total de libros', () => {
    expect(generosConTotal()).toContainEqual({ nombre: 'Poesía', totalLibros: 4 });
  });

  test('el resumen general cuadra con los datos', () => {
    const resumen = resumenGeneral();
    expect(resumen.totalLibros).toBe(LIBROS.length);
    expect(resumen.copiasPrestadas).toBe(PRESTAMOS.filter((p) => !p.devuelto).length);
    expect(resumen.copiasPrestadas + resumen.copiasDisponibles).toBe(resumen.totalCopias);
  });

  test('ningún libro tiene más copias prestadas que copias totales', () => {
    LIBROS.forEach((libro) => expect(resumenLibro(libro).disponibles).toBeGreaterThanOrEqual(0));
  });
});
