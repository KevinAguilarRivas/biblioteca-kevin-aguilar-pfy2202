import { crearStore } from './index';
import reducer, {
  buscarLibro,
  cargarGeneros,
  cargarLibros,
  estadoInicial,
  seleccionarGenero,
  selectLibrosVisibles,
} from './catalogoSlice';
import usuariosReducer, {
  alternarSoloConPrestamos,
  buscarUsuario,
  filtrarTipo,
  filtrarUsuarios,
  limpiarFiltros,
} from './usuariosSlice';
import { fallarRest } from '../test-utils/render';

describe('Redux: catálogo', () => {
  test('parte con Novela seleccionada y sin datos', () => {
    const store = crearStore();
    expect(store.getState().catalogo).toEqual(estadoInicial);
  });

  test('al cambiar de género se limpia la búsqueda', () => {
    let estado = reducer(estadoInicial, buscarLibro('cien'));
    estado = reducer(estado, seleccionarGenero('Poesía'));
    expect(estado).toMatchObject({ generoActivo: 'Poesía', busqueda: '' });
  });

  test('cargarGeneros y cargarLibros guardan la respuesta de la API REST', async () => {
    const store = crearStore();
    await store.dispatch(cargarGeneros());
    await store.dispatch(cargarLibros('Novela'));
    const { catalogo } = store.getState();
    expect(catalogo.estadoGeneros).toBe('listo');
    expect(catalogo.generos).toHaveLength(6);
    expect(catalogo.estadoLibros).toBe('listo');
    expect(catalogo.resultado.libros).toHaveLength(10);
  });

  test('guarda el error si la API falla', async () => {
    fallarRest('generos', 'Sin conexión');
    fallarRest('libros', 'Sin libros');
    const store = crearStore();
    await store.dispatch(cargarGeneros());
    await store.dispatch(cargarLibros('Novela'));
    expect(store.getState().catalogo).toMatchObject({
      estadoGeneros: 'error',
      errorGeneros: 'Sin conexión',
      estadoLibros: 'error',
      errorLibros: 'Sin libros',
    });
  });

  test('ignora la respuesta de un género que ya no está seleccionado', async () => {
    const store = crearStore();
    const peticion = store.dispatch(cargarLibros('Novela'));
    store.dispatch(seleccionarGenero('Poesía'));
    await peticion;
    expect(store.getState().catalogo.resultado).toBeNull();

    fallarRest('libros');
    const fallida = store.dispatch(cargarLibros('Poesía'));
    store.dispatch(seleccionarGenero('Infantil'));
    await fallida;
    expect(store.getState().catalogo.errorLibros).toBeNull();
  });

  test('busca por título, autor o ISBN sin importar tildes ni mayúsculas', async () => {
    const store = crearStore();
    await store.dispatch(cargarLibros('Novela'));
    expect(selectLibrosVisibles(store.getState())).toHaveLength(10);

    store.dispatch(buscarLibro('MARQUEZ'));
    expect(selectLibrosVisibles(store.getState()).map((l) => l.titulo)).toEqual(
      expect.arrayContaining(['Cien años de soledad', 'El amor en los tiempos del cólera'])
    );

    store.dispatch(buscarLibro('978-956-0000-10-1'));
    expect(selectLibrosVisibles(store.getState())).toHaveLength(1);
  });

  test('sin resultado no hay libros visibles', () => {
    expect(selectLibrosVisibles(crearStore().getState())).toEqual([]);
  });
});

describe('Redux: filtros de usuarios', () => {
  const USUARIOS = [
    { nombre: 'Camila Rojas', tipo: 'Estudiante', totalActivos: 2, prestamos: [{ libro: { titulo: 'El Hobbit' } }] },
    { nombre: 'Sebastián Araya', tipo: 'Comunidad', totalActivos: 0, prestamos: [] },
  ];

  test('los reducers actualizan y limpian los filtros', () => {
    let estado = usuariosReducer(undefined, buscarUsuario('ana'));
    estado = usuariosReducer(estado, filtrarTipo('Docente'));
    estado = usuariosReducer(estado, alternarSoloConPrestamos());
    expect(estado).toEqual({ busqueda: 'ana', tipo: 'Docente', soloConPrestamos: true });
    expect(usuariosReducer(estado, limpiarFiltros())).toEqual({ busqueda: '', tipo: 'Todos', soloConPrestamos: false });
  });

  test.each([
    [{ busqueda: '', tipo: 'Todos', soloConPrestamos: false }, 2],
    [{ busqueda: 'hobbit', tipo: 'Todos', soloConPrestamos: false }, 1],
    [{ busqueda: 'araya', tipo: 'Todos', soloConPrestamos: false }, 1],
    [{ busqueda: '', tipo: 'Comunidad', soloConPrestamos: false }, 1],
    [{ busqueda: '', tipo: 'Todos', soloConPrestamos: true }, 1],
    [{ busqueda: 'zzz', tipo: 'Todos', soloConPrestamos: false }, 0],
  ])('filtrarUsuarios con %o deja %i usuarios', (filtros, cantidad) => {
    expect(filtrarUsuarios(USUARIOS, filtros)).toHaveLength(cantidad);
  });
});
