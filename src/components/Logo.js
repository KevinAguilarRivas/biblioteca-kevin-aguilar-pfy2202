import { Link } from 'react-router-dom';

// Logo del sitio
export default function Logo() {
  return (
    <Link to="/" className="inline-flex items-center gap-2.5" aria-label="Lecturas para Todos, ir al inicio">
      <span className="inline-grid h-10 w-10 place-items-center rounded-[10px] bg-lt-ambar text-xl" aria-hidden="true">
        📚
      </span>
      <span className="font-display text-lg font-extrabold leading-tight text-white">
        Lecturas <span className="text-lt-ambar">para Todos</span>
      </span>
    </Link>
  );
}
