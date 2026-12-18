import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import Button from '../components/Button';
import Loader from '../components/Loader';
import ErrorMensaje from '../components/ErrorMensaje';
import { RESUMEN } from '../graphql/queries';
import { cargarGeneros, seleccionarGenero, selectCatalogo } from '../store/catalogoSlice';

const ICONOS = {
  Novela: '📖',
  Fantasía: '🐉',
  'Ciencia ficción': '🚀',
  Misterio: '🕵️',
  Poesía: '🪶',
  Infantil: '🧸',
};

export default function Inicio() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { generos, estadoGeneros, errorGeneros } = useSelector(selectCatalogo);
  const { data, loading, error, refetch } = useQuery(RESUMEN);

  useEffect(() => {
    if (estadoGeneros === 'inactivo') dispatch(cargarGeneros());
  }, [dispatch, estadoGeneros]);

  // Guarda el género en Redux y abre el listado ya filtrado
  const verGenero = (genero) => {
    dispatch(seleccionarGenero(genero));
    navigate('/libros');
  };

  const resumen = data?.resumen;
  const stats = resumen
    ? [
        { valor: resumen.totalLibros, texto: 'títulos en la colección', id: 'total-libros' },
        { valor: resumen.copiasPrestadas, texto: 'copias prestadas', id: 'copias-prestadas' },
        { valor: resumen.copiasDisponibles, texto: 'copias disponibles', id: 'copias-disponibles' },
        { valor: resumen.usuariosConPrestamos, texto: `de ${resumen.totalUsuarios} usuarios con préstamos`, id: 'usuarios-activos' },
      ]
    : [];

  return (
    <>
      <section className="bg-lt-hero py-12 text-white sm:py-16" aria-labelledby="hero-titulo">
        <div className="container-app grid items-center gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-12">
          <div>
            <p className="mb-3 font-bold uppercase tracking-[0.2em] text-amber-200">Biblioteca comunitaria</p>
            <h1 id="hero-titulo" className="mb-4 text-[clamp(2rem,5vw,3.2rem)] font-extrabold leading-[1.1] text-white">
              Préstamos y copias, siempre a la vista
            </h1>
            <p className="mb-7 max-w-[52ch] text-lg text-amber-50/90">
              Consulta qué libros están disponibles por género, cuántas copias quedan y quién tiene cada préstamo.
            </p>
            <div className="flex flex-wrap gap-2">
              <Button to="/libros" size="lg" className="!bg-lt-ambar hover:!bg-amber-700">Explorar libros</Button>
              <Button to="/usuarios" variant="light" size="lg">Ver usuarios</Button>
            </div>
          </div>

          <div aria-live="polite">
            {loading && <Loader texto="Cargando resumen…" />}
            {error && <ErrorMensaje titulo="No pudimos cargar el resumen" error={error} onReintentar={() => refetch()} />}
            {resumen && (
              <ul className="grid grid-cols-2 gap-4" aria-label="Resumen de la biblioteca">
                {stats.map((s) => (
                  <li key={s.id} className="flex flex-col rounded-lt border border-white/20 bg-black/20 p-5">
                    <strong className="font-display text-3xl" data-testid={s.id}>{s.valor}</strong>
                    <span className="text-amber-50/90">{s.texto}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="generos-titulo">
        <div className="container-app">
          <div className="section-head">
            <h2 id="generos-titulo">Explora por género</h2>
            <p>Elige un género para ver hasta 10 libros con sus copias y préstamos.</p>
          </div>

          {estadoGeneros === 'cargando' && <Loader texto="Cargando géneros…" />}
          {estadoGeneros === 'error' && (
            <ErrorMensaje error={errorGeneros} onReintentar={() => dispatch(cargarGeneros())} />
          )}
          {estadoGeneros === 'listo' && (
            <ul className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {generos.map(({ nombre, totalLibros }) => (
                <li key={nombre}>
                  <button
                    type="button"
                    onClick={() => verGenero(nombre)}
                    className="panel flex w-full items-center gap-4 text-left transition hover:-translate-y-0.5 hover:border-lt-ladrillo hover:shadow-libro"
                  >
                    <span className="text-4xl" aria-hidden="true">{ICONOS[nombre] ?? '📚'}</span>
                    <span>
                      <span className="block font-display text-lg font-bold text-lt-madera">{nombre}</span>
                      <span className="text-sm text-lt-suave">{totalLibros} títulos</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
