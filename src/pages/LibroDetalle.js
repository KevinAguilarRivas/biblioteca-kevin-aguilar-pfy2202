import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import Button from '../components/Button';
import Loader from '../components/Loader';
import ErrorMensaje from '../components/ErrorMensaje';
import BarraCopias, { EtiquetaDisponibilidad } from '../components/Disponibilidad';
import { LIBRO } from '../graphql/queries';
import { formatearFecha } from '../utils/formato';

// Detalle de un libro con los usuarios que tienen copias prestadas (API GraphQL)
export default function LibroDetalle() {
  const { isbn } = useParams();
  const { data, loading, error, refetch } = useQuery(LIBRO, { variables: { isbn } });

  let contenido;
  if (loading) {
    contenido = <Loader texto="Cargando libro…" />;
  } else if (error) {
    contenido = <ErrorMensaje error={error} onReintentar={() => refetch()} />;
  } else if (!data.libro) {
    contenido = (
      <ErrorMensaje titulo="Libro no encontrado" error={`No existe un libro con ISBN ${isbn}.`}>
        <Button to="/libros" variant="secondary">Volver a libros</Button>
      </ErrorMensaje>
    );
  } else {
    const libro = data.libro;
    contenido = (
      <>
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="panel">
            <p className="mb-1 text-sm font-bold uppercase tracking-[0.1em] text-lt-ambar">{libro.genero}</p>
            <h1 className="mb-2 text-[clamp(1.7rem,3.5vw,2.4rem)]">{libro.titulo}</h1>
            <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
              <div>
                <dt className="text-sm text-lt-suave">Autor</dt>
                <dd className="font-semibold">{libro.autor}</dd>
              </div>
              <div>
                <dt className="text-sm text-lt-suave">ISBN</dt>
                <dd className="font-mono font-semibold">{libro.isbn}</dd>
              </div>
              <div>
                <dt className="text-sm text-lt-suave">Año</dt>
                <dd className="font-semibold">{libro.anio}</dd>
              </div>
              <div>
                <dt className="text-sm text-lt-suave">Copias totales</dt>
                <dd className="font-semibold" data-testid="copias-totales">{libro.copias}</dd>
              </div>
            </dl>
          </div>

          <div className="panel flex flex-col justify-center gap-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg">Disponibilidad</h2>
              <EtiquetaDisponibilidad disponibles={libro.disponibles} />
            </div>
            <BarraCopias prestadas={libro.prestadas} disponibles={libro.disponibles} />
          </div>
        </div>

        <h2 className="mb-3 mt-10 text-xl">Usuarios con copias prestadas</h2>
        {libro.prestamosActivos.length === 0 ? (
          <p className="panel text-lt-suave">Todas las copias están disponibles en la biblioteca.</p>
        ) : (
          <div className="overflow-x-auto rounded-lt border border-lt-borde bg-white">
            <table className="tabla">
              <caption className="sr-only">Usuarios con copias prestadas de {libro.titulo}</caption>
              <thead>
                <tr>
                  <th scope="col">Usuario</th>
                  <th scope="col">Tipo</th>
                  <th scope="col">Fecha de préstamo</th>
                  <th scope="col">Fecha de devolución</th>
                </tr>
              </thead>
              <tbody>
                {libro.prestamosActivos.map(({ id, usuario, fechaPrestamo, fechaDevolucion }) => (
                  <tr key={id}>
                    <td>
                      <Link to={`/usuarios/${usuario.id}`} className="enlace">{usuario.nombre}</Link>
                    </td>
                    <td>{usuario.tipo}</td>
                    <td>{formatearFecha(fechaPrestamo)}</td>
                    <td>{formatearFecha(fechaDevolucion)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </>
    );
  }

  return (
    <section className="section">
      <div className="container-app">
        <Link to="/libros" className="enlace mb-5 inline-block">← Volver a libros</Link>
        {contenido}
      </div>
    </section>
  );
}
