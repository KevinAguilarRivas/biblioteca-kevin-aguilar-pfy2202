import { useDispatch, useSelector } from 'react-redux';
import { useQuery } from '@apollo/client';
import PageHeader from '../components/PageHeader';
import UsuarioCard from '../components/UsuarioCard';
import Loader from '../components/Loader';
import ErrorMensaje from '../components/ErrorMensaje';
import EstadoVacio from '../components/EstadoVacio';
import { USUARIOS } from '../graphql/queries';
import {
  TIPOS_USUARIO,
  alternarSoloConPrestamos,
  buscarUsuario,
  filtrarTipo,
  filtrarUsuarios,
  limpiarFiltros,
  selectFiltrosUsuarios,
} from '../store/usuariosSlice';

// Usuarios con los libros que tienen prestados (API GraphQL, filtros en Redux)
export default function Usuarios() {
  const dispatch = useDispatch();
  const filtros = useSelector(selectFiltrosUsuarios);
  const { data, loading, error, refetch } = useQuery(USUARIOS);

  let contenido;
  if (loading) {
    contenido = <Loader texto="Cargando usuarios…" />;
  } else if (error) {
    contenido = <ErrorMensaje error={error} onReintentar={() => refetch()} />;
  } else {
    const visibles = filtrarUsuarios(data.usuarios, filtros);
    contenido = (
      <>
        <p className="mb-4 text-lt-suave" data-testid="conteo-usuarios">
          Mostrando {visibles.length} de {data.usuarios.length} usuarios
        </p>
        {visibles.length === 0 ? (
          <EstadoVacio>
            <p>No hay usuarios que coincidan con los filtros.</p>
            <button type="button" className="btn btn-secondary" onClick={() => dispatch(limpiarFiltros())}>
              Limpiar filtros
            </button>
          </EstadoVacio>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibles.map((u) => (
              <UsuarioCard key={u.id} usuario={u} />
            ))}
          </div>
        )}
      </>
    );
  }

  return (
    <section className="section">
      <div className="container-app">
        <PageHeader title="Usuarios" subtitle="Usuarios de la biblioteca y los libros que tienen en préstamo." />

        <div className="panel mb-6 grid gap-4 md:grid-cols-[1fr_220px_auto] md:items-end">
          <div>
            <label htmlFor="buscarUsuario" className="form-label">Buscar</label>
            <input
              id="buscarUsuario"
              type="search"
              className="form-input"
              placeholder="Nombre del usuario o título del libro…"
              value={filtros.busqueda}
              onChange={(e) => dispatch(buscarUsuario(e.target.value))}
            />
          </div>
          <div>
            <label htmlFor="tipoUsuario" className="form-label">Tipo de usuario</label>
            <select
              id="tipoUsuario"
              className="form-input"
              value={filtros.tipo}
              onChange={(e) => dispatch(filtrarTipo(e.target.value))}
            >
              {TIPOS_USUARIO.map((tipo) => (
                <option key={tipo} value={tipo}>{tipo}</option>
              ))}
            </select>
          </div>
          <label className="flex cursor-pointer items-center gap-2 py-2 font-semibold">
            <input
              type="checkbox"
              className="h-4 w-4 accent-lt-ladrillo"
              checked={filtros.soloConPrestamos}
              onChange={() => dispatch(alternarSoloConPrestamos())}
            />
            Solo con préstamos activos
          </label>
        </div>

        {contenido}
      </div>
    </section>
  );
}
