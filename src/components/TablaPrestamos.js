import { Link } from 'react-router-dom';
import { formatearFecha } from '../utils/formato';

// Tabla de préstamos de un usuario: libro (título, autor, ISBN) y fechas
export default function TablaPrestamos({ prestamos, mostrarEstado = true, titulo = 'Préstamos' }) {
  return (
    <div className="overflow-x-auto rounded-lt border border-lt-borde bg-white">
      <table className="tabla">
        <caption className="sr-only">{titulo}</caption>
        <thead>
          <tr>
            <th scope="col">Título</th>
            <th scope="col">Autor</th>
            <th scope="col">ISBN</th>
            <th scope="col">Préstamo</th>
            <th scope="col">Devolución</th>
            {mostrarEstado && <th scope="col">Estado</th>}
          </tr>
        </thead>
        <tbody>
          {prestamos.map(({ id, libro, fechaPrestamo, fechaDevolucion, estado }) => (
            <tr key={id}>
              <td>
                <Link to={`/libros/${libro.isbn}`} className="enlace">{libro.titulo}</Link>
              </td>
              <td>{libro.autor}</td>
              <td className="whitespace-nowrap font-mono">{libro.isbn}</td>
              <td className="whitespace-nowrap">{formatearFecha(fechaPrestamo)}</td>
              <td className="whitespace-nowrap">{formatearFecha(fechaDevolucion)}</td>
              {mostrarEstado && (
                <td>
                  <span className={`tag ${estado === 'Devuelto' ? 'tag-neutro' : 'tag-alerta'}`}>{estado}</span>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
