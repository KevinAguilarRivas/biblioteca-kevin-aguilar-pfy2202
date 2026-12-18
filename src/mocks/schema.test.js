import { graphql } from 'graphql';
import { schema, rootValue } from './schema';

const ejecutar = (source, variableValues) => graphql({ schema, rootValue, source, variableValues });

describe('API GraphQL mock', () => {
  test('entrega un usuario con sus préstamos y los datos del libro', async () => {
    const { data, errors } = await ejecutar(
      '{ usuario(id: "u01") { nombre totalActivos prestamos { fechaPrestamo fechaDevolucion estado libro { titulo autor isbn } } } }'
    );
    expect(errors).toBeUndefined();
    expect(data.usuario.nombre).toBe('Camila Rojas');
    expect(data.usuario.totalActivos).toBe(2);
    expect(data.usuario.prestamos).toHaveLength(3);
    expect(data.usuario.prestamos[0]).toEqual({
      fechaPrestamo: '2026-12-02',
      fechaDevolucion: '2026-12-16',
      estado: 'En préstamo',
      libro: { titulo: 'Cien años de soledad', autor: 'Gabriel García Márquez', isbn: '978-956-0000-01-9' },
    });
  });

  test('filtra solo los préstamos activos', async () => {
    const { data } = await ejecutar('{ usuario(id: "u01") { prestamos(soloActivos: true) { estado } } }');
    expect(data.usuario.prestamos).toEqual([{ estado: 'En préstamo' }, { estado: 'En préstamo' }]);
  });

  test('entrega un libro con los usuarios que tienen sus copias', async () => {
    const { data } = await ejecutar(
      '{ libro(isbn: "978-956-0000-14-9") { titulo prestadas disponibles prestamosActivos { usuario { nombre } } } }'
    );
    expect(data.libro).toMatchObject({ titulo: 'Harry Potter y la piedra filosofal', prestadas: 2, disponibles: 2 });
    expect(data.libro.prestamosActivos.map((p) => p.usuario.nombre)).toEqual(['Valentina Muñoz', 'Javiera Pérez']);
  });

  test('devuelve null si el usuario o el libro no existen', async () => {
    const { data } = await ejecutar('{ usuario(id: "x") { nombre } libro(isbn: "x") { titulo } }');
    expect(data).toEqual({ usuario: null, libro: null });
  });

  test('lista todos los usuarios y el resumen', async () => {
    const { data } = await ejecutar('{ usuarios { id } resumen { totalUsuarios totalLibros } }');
    expect(data.usuarios).toHaveLength(12);
    expect(data.resumen).toEqual({ totalUsuarios: 12, totalLibros: 36 });
  });
});
