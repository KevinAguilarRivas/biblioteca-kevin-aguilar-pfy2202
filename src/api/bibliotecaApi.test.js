import { obtenerGeneros, obtenerLibro, obtenerLibrosPorGenero } from './bibliotecaApi';
import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server';

describe('API REST de la biblioteca', () => {
  test('GET /api/generos entrega los 6 géneros', async () => {
    const generos = await obtenerGeneros();
    expect(generos.map((g) => g.nombre)).toEqual(['Novela', 'Fantasía', 'Ciencia ficción', 'Misterio', 'Poesía', 'Infantil']);
  });

  test('GET /api/libros?genero= entrega máximo 10 libros con copias y prestatarios', async () => {
    const resultado = await obtenerLibrosPorGenero('Novela');
    expect(resultado).toMatchObject({ genero: 'Novela', total: 12, maximo: 10 });
    expect(resultado.libros).toHaveLength(10);
    expect(resultado.libros[0]).toEqual(
      expect.objectContaining({ titulo: expect.any(String), autor: expect.any(String), isbn: expect.any(String), prestadas: 3, disponibles: 0 })
    );
  });

  test('acepta géneros con espacios y tildes', async () => {
    const resultado = await obtenerLibrosPorGenero('Ciencia ficción');
    expect(resultado.total).toBe(5);
  });

  test('responde 404 si el género no existe', async () => {
    await expect(obtenerLibrosPorGenero('Terror')).rejects.toThrow('El género "Terror" no existe.');
  });

  test('responde 400 si no se indica el género', async () => {
    const respuesta = await fetch('/api/libros');
    expect(respuesta.status).toBe(400);
  });

  test('GET /api/libros/:isbn entrega un libro o 404', async () => {
    await expect(obtenerLibro('978-956-0000-10-1')).resolves.toMatchObject({ titulo: 'El túnel', disponibles: 0 });
    await expect(obtenerLibro('000')).rejects.toThrow('No existe un libro con ISBN 000.');
  });

  test('si el servidor no envía mensaje, usa uno genérico', async () => {
    server.use(http.get('*/api/generos', () => new HttpResponse('caído', { status: 503 })));
    await expect(obtenerGeneros()).rejects.toThrow('Error 503 al consultar la API.');
  });
});
