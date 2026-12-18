import { Link } from 'react-router-dom';
import BarraCopias, { EtiquetaDisponibilidad } from './Disponibilidad';
import { formatearFecha } from '../utils/formato';

// Tarjeta de un libro: detalles, copias y usuarios que tienen copias prestadas
export default function LibroCard({ libro }) {
  const { isbn, titulo, autor, anio, prestadas, disponibles, prestatarios } = libro;

  return (
    <article className="panel flex h-full flex-col gap-4 transition hover:-translate-y-0.5 hover:shadow-libro" data-testid="libro-card">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg leading-snug">{titulo}</h3>
          <p className="text-lt-suave">{autor} · {anio}</p>
        </div>
        <EtiquetaDisponibilidad disponibles={disponibles} />
      </div>

      <p className="text-sm">
        <span className="font-semibold">ISBN:</span> <span className="font-mono" data-testid="isbn">{isbn}</span>
      </p>

      <BarraCopias prestadas={prestadas} disponibles={disponibles} />

      <div className="flex-1">
        <h4 className="mb-1 text-sm font-semibold text-lt-madera">Prestado a</h4>
        {prestatarios.length === 0 ? (
          <p className="text-sm text-lt-suave">Ninguna copia prestada actualmente.</p>
        ) : (
          <ul className="grid gap-1 text-sm" aria-label={`Usuarios con ${titulo}`}>
            {prestatarios.map((p) => (
              <li key={`${p.usuarioId}-${p.fechaPrestamo}`} className="flex flex-wrap justify-between gap-x-2">
                <Link to={`/usuarios/${p.usuarioId}`} className="enlace">{p.nombre}</Link>
                <span className="text-lt-suave">devuelve el {formatearFecha(p.fechaDevolucion)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Link to={`/libros/${isbn}`} className="btn btn-secondary btn-sm self-start" aria-label={`Ver detalle de ${titulo}`}>
        Ver detalle
      </Link>
    </article>
  );
}
