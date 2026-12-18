// Mensaje para listas vacías
export default function EstadoVacio({ icono = '🔍', children }) {
  return (
    <div className="flex min-h-[180px] flex-col items-center justify-center gap-4 rounded-lt border border-dashed border-lt-borde p-8 text-center text-lt-suave">
      <span className="text-5xl" aria-hidden="true">{icono}</span>
      {children}
    </div>
  );
}
