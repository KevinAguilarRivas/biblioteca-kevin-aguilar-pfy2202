import { http, graphql, HttpResponse, delay } from 'msw';
import { graphql as ejecutarGraphQL } from 'graphql';
import { GENEROS } from '../data/biblioteca';
import { schema, rootValue } from './schema';
import { buscarLibro, generosConTotal, librosPorGenero, resumenLibro } from './db';

// Retardo para simular la red (en las pruebas unitarias no se espera)
const LATENCIA_MS = process.env.NODE_ENV === 'test' ? 0 : 400;

export const handlers = [
  // ---------- REST ("*" para que funcione también publicado en GitHub Pages) ----------

  // GET /api/generos
  http.get('*/api/generos', async () => {
    await delay(LATENCIA_MS);
    return HttpResponse.json(generosConTotal());
  }),

  // GET /api/libros?genero=Novela  → máximo 10 libros del género con copias y prestatarios
  http.get('*/api/libros', async ({ request }) => {
    await delay(LATENCIA_MS);
    const genero = new URL(request.url).searchParams.get('genero');

    if (!genero) {
      return HttpResponse.json({ mensaje: 'Debes indicar un género.' }, { status: 400 });
    }
    if (!GENEROS.includes(genero)) {
      return HttpResponse.json({ mensaje: `El género "${genero}" no existe.` }, { status: 404 });
    }
    return HttpResponse.json(librosPorGenero(genero));
  }),

  // GET /api/libros/:isbn
  http.get('*/api/libros/:isbn', async ({ params }) => {
    await delay(LATENCIA_MS);
    const libro = buscarLibro(params.isbn);
    if (!libro) {
      return HttpResponse.json({ mensaje: `No existe un libro con ISBN ${params.isbn}.` }, { status: 404 });
    }
    return HttpResponse.json(resumenLibro(libro));
  }),

  // ---------- GraphQL (usa el esquema de schema.js) ----------
  graphql.operation(async ({ query, variables }) => {
    await delay(LATENCIA_MS);
    const { data, errors } = await ejecutarGraphQL({ schema, source: query, variableValues: variables, rootValue });
    return HttpResponse.json({
      data,
      errors: errors?.map((e) => ({ message: e.message, path: e.path })),
    });
  }),
];
