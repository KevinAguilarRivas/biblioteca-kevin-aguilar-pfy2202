import { Link } from 'react-router-dom';
import { formatearFecha, iniciales, plural } from '../utils/formato';

// Tarjeta de usuario con los libros que tiene prestados actualmente
export default function UsuarioCard({ usuario }) {
  const { id, nombre, tipo, totalActivos, prestamos } = usuario;

  return (
    <article className="panel flex h-full flex-col gap-4" data-testid="usuario-card">
      <div className="flex items-center gap-3">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-lt-ambar-claro font-display font-bold text-lt-madera" aria-hidden="true">
          {iniciales(nombre)}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-lg">{nombre}</h3>
          <p className="text-sm text-lt-suave">{tipo}</p>
        </div>
        <span className={`tag ${totalActivos > 0 ? 'tag-alerta' : 'tag-neutro'}`}>
          {plural(totalActivos, 'libro', 'libros')}
        </span>
      </div>

      <div className="flex-1">
        {prestamos.length === 0 ? (
          <p className="text-sm text-lt-suave">No tiene libros prestados actualmente.</p>
        ) : (
          <ul className="grid gap-3" aria-label={`Libros prestados a ${nombre}`}>
            {prestamos.map(({ id: idPrestamo, libro, fechaPrestamo, fechaDevolucion }) => (
              <li key={idPrestamo} className="rounded-md bg-lt-papel px-3 py-2 text-sm">
                <p className="font-semibold">{libro.titulo}</p>
                <p className="text-lt-suave">{libro.autor} · <span className="whitespace-nowrap">ISBN <span className="font-mono">{libro.isbn}</span></span></p>
                <p className="mt-1">
                  Préstamo: <strong>{formatearFecha(fechaPrestamo)}</strong> · Devolución:{' '}
                  <strong>{formatearFecha(fechaDevolucion)}</strong>
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Link to={`/usuarios/${id}`} className="btn btn-secondary btn-sm self-start" aria-label={`Ver historial de ${nombre}`}>
        Ver historial
      </Link>
    </article>
  );
}
