import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import PageHeader from '../components/PageHeader';
import FiltroGeneros from '../components/FiltroGeneros';
import LibroCard from '../components/LibroCard';
import Loader from '../components/Loader';
import ErrorMensaje from '../components/ErrorMensaje';
import EstadoVacio from '../components/EstadoVacio';
import {
  buscarLibro,
  cargarGeneros,
  cargarLibros,
  seleccionarGenero,
  selectCatalogo,
  selectLibrosVisibles,
} from '../store/catalogoSlice';

// Listado de libros por género (API REST, estado en Redux)
export default function Libros() {
  const dispatch = useDispatch();
  const { generos, estadoGeneros, errorGeneros, generoActivo, busqueda, resultado, estadoLibros, errorLibros } =
    useSelector(selectCatalogo);
  const visibles = useSelector(selectLibrosVisibles);

  useEffect(() => {
    if (estadoGeneros === 'inactivo') dispatch(cargarGeneros());
  }, [dispatch, estadoGeneros]);

  useEffect(() => {
    dispatch(cargarLibros(generoActivo));
  }, [dispatch, generoActivo]);

  return (
    <section className="section">
      <div className="container-app">
        <PageHeader
          title="Libros por género"
          subtitle="Copias prestadas y disponibles de cada libro, y quién tiene las copias prestadas."
        />

        {estadoGeneros === 'error' && (
          <ErrorMensaje titulo="No pudimos cargar los géneros" error={errorGeneros} onReintentar={() => dispatch(cargarGeneros())} />
        )}
        {estadoGeneros === 'listo' && (
          <FiltroGeneros
            generos={generos}
            activo={generoActivo}
            onCambiar={(genero) => dispatch(seleccionarGenero(genero))}
            busqueda={busqueda}
            onBuscar={(texto) => dispatch(buscarLibro(texto))}
          />
        )}

        {estadoLibros === 'cargando' && <Loader texto={`Cargando libros de ${generoActivo}…`} />}
        {estadoLibros === 'error' && (
          <ErrorMensaje error={errorLibros} onReintentar={() => dispatch(cargarLibros(generoActivo))} />
        )}
        {estadoLibros === 'listo' && (
          <>
            <p className="mb-4 text-lt-suave" data-testid="conteo-libros">
              Mostrando {visibles.length} de {resultado.total} libros de {resultado.genero}
              {resultado.total > resultado.maximo && ` (máximo ${resultado.maximo} por género)`}
            </p>
            {visibles.length === 0 ? (
              <EstadoVacio>
                <p>No hay libros de {generoActivo} que coincidan con “{busqueda}”.</p>
                <button type="button" className="btn btn-secondary" onClick={() => dispatch(buscarLibro(''))}>
                  Quitar búsqueda
                </button>
              </EstadoVacio>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {visibles.map((libro) => (
                  <LibroCard key={libro.isbn} libro={libro} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
