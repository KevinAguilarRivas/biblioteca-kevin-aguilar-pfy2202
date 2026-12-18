// Filtro por género (píldoras en escritorio, select en móvil) y búsqueda dentro del género
export default function FiltroGeneros({ generos, activo, onCambiar, busqueda, onBuscar }) {
  return (
    <div className="mb-6 flex flex-col gap-4">
      <div className="hidden flex-wrap gap-2 md:flex" role="group" aria-label="Filtrar por género">
        {generos.map(({ nombre, totalLibros }) => {
          const seleccionado = nombre === activo;
          return (
            <button
              key={nombre}
              type="button"
              onClick={() => onCambiar(nombre)}
              aria-pressed={seleccionado}
              className={`pill ${seleccionado ? 'pill-active' : 'pill-idle'}`}
            >
              {nombre}
              <span className="badge-count">{totalLibros}</span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-4 md:grid-cols-[minmax(260px,420px)]">
        <div className="md:hidden">
          <label htmlFor="filtroGenero" className="form-label">Género</label>
          <select id="filtroGenero" className="form-input" value={activo} onChange={(e) => onCambiar(e.target.value)}>
            {generos.map(({ nombre, totalLibros }) => (
              <option key={nombre} value={nombre}>{`${nombre} (${totalLibros})`}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="buscarLibro" className="form-label">Buscar en {activo}</label>
          <div className="flex gap-2">
            <input
              id="buscarLibro"
              type="search"
              className="form-input"
              placeholder="Título, autor o ISBN…"
              value={busqueda}
              onChange={(e) => onBuscar(e.target.value)}
            />
            {busqueda && (
              <button type="button" className="btn btn-secondary" onClick={() => onBuscar('')}>
                Limpiar
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
