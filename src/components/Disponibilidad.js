import { plural } from '../utils/formato';

// Etiqueta según las copias disponibles
export function EtiquetaDisponibilidad({ disponibles }) {
  if (disponibles === 0) return <span className="tag tag-agotado">Sin copias disponibles</span>;
  if (disponibles === 1) return <span className="tag tag-alerta">Última copia</span>;
  return <span className="tag tag-ok">Disponible</span>;
}

// Barra con las copias prestadas y disponibles de un libro
export default function BarraCopias({ prestadas, disponibles }) {
  const total = prestadas + disponibles;
  const porcentaje = Math.round((prestadas / total) * 100);

  return (
    <div>
      <div
        className="h-2.5 overflow-hidden rounded-full bg-green-200"
        role="progressbar"
        aria-label="Copias prestadas"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={prestadas}
      >
        <div className="h-full rounded-full bg-lt-ladrillo" style={{ width: `${porcentaje}%` }} />
      </div>
      <dl className="mt-2 grid grid-cols-2 gap-2 text-sm">
        <div>
          <dt className="text-lt-suave">Prestadas</dt>
          <dd className="font-bold text-lt-ladrillo" data-testid="copias-prestadas">{prestadas}</dd>
        </div>
        <div className="text-right">
          <dt className="text-lt-suave">Disponibles</dt>
          <dd className="font-bold text-lt-verde" data-testid="copias-disponibles">{disponibles}</dd>
        </div>
      </dl>
      <p className="sr-only">{`${plural(prestadas, 'copia prestada', 'copias prestadas')} de ${total}`}</p>
    </div>
  );
}
