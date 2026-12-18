// Peticiones a la API REST de la biblioteca
const BASE_URL = `${process.env.PUBLIC_URL}/api`;

async function obtenerJSON(url) {
  const respuesta = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!respuesta.ok) {
    const cuerpo = await respuesta.json().catch(() => ({}));
    throw new Error(cuerpo.mensaje ?? `Error ${respuesta.status} al consultar la API.`);
  }
  return respuesta.json();
}

// GET /api/generos
export const obtenerGeneros = () => obtenerJSON(`${BASE_URL}/generos`);

// GET /api/libros?genero=...
export const obtenerLibrosPorGenero = (genero) =>
  obtenerJSON(`${BASE_URL}/libros?genero=${encodeURIComponent(genero)}`);

// GET /api/libros/:isbn
export const obtenerLibro = (isbn) => obtenerJSON(`${BASE_URL}/libros/${encodeURIComponent(isbn)}`);
