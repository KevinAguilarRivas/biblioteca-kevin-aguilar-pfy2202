import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import Button from '../components/Button';
import Loader from '../components/Loader';
import ErrorMensaje from '../components/ErrorMensaje';
import TablaPrestamos from '../components/TablaPrestamos';
import { USUARIO } from '../graphql/queries';
import { iniciales } from '../utils/formato';

// Historial de préstamos de un usuario (API GraphQL)
export default function UsuarioDetalle() {
  const { usuarioId } = useParams();
  const { data, loading, error, refetch } = useQuery(USUARIO, { variables: { id: usuarioId } });

  let contenido;
  if (loading) {
    contenido = <Loader texto="Cargando usuario…" />;
  } else if (error) {
    contenido = <ErrorMensaje error={error} onReintentar={() => refetch()} />;
  } else if (!data.usuario) {
    contenido = (
      <ErrorMensaje titulo="Usuario no encontrado" error={`No existe el usuario "${usuarioId}".`}>
        <Button to="/usuarios" variant="secondary">Volver a usuarios</Button>
      </ErrorMensaje>
    );
  } else {
    const { nombre, tipo, email, totalActivos, prestamos } = data.usuario;
    contenido = (
      <>
        <div className="panel mb-8 flex flex-col gap-4 sm:flex-row sm:items-center">
          <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-lt-ambar-claro font-display text-2xl font-bold text-lt-madera" aria-hidden="true">
            {iniciales(nombre)}
          </span>
          <div className="flex-1">
            <h1 className="text-[clamp(1.6rem,3vw,2.2rem)]">{nombre}</h1>
            <p className="text-lt-suave">{tipo} · {email}</p>
          </div>
          <dl className="flex gap-6">
            <div className="text-center">
              <dt className="text-sm text-lt-suave">Préstamos activos</dt>
              <dd className="font-display text-2xl font-bold text-lt-ladrillo" data-testid="prestamos-activos">{totalActivos}</dd>
            </div>
            <div className="text-center">
              <dt className="text-sm text-lt-suave">Total de préstamos</dt>
              <dd className="font-display text-2xl font-bold" data-testid="prestamos-totales">{prestamos.length}</dd>
            </div>
          </dl>
        </div>

        <h2 className="mb-3 text-xl">Libros prestados</h2>
        {prestamos.length === 0 ? (
          <p className="panel text-lt-suave">Este usuario aún no ha solicitado libros.</p>
        ) : (
          <TablaPrestamos prestamos={prestamos} titulo={`Préstamos de ${nombre}`} />
        )}
      </>
    );
  }

  return (
    <section className="section">
      <div className="container-app">
        <Link to="/usuarios" className="enlace mb-5 inline-block">← Volver a usuarios</Link>
        {contenido}
      </div>
    </section>
  );
}
