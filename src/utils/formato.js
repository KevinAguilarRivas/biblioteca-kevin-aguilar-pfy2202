// Convierte "2026-12-02" en "02-12-2026" (sin usar Date para evitar desfases por zona horaria)
export function formatearFecha(iso) {
  if (!iso) return '—';
  const [anio, mes, dia] = iso.split('-');
  return `${dia}-${mes}-${anio}`;
}

// "1 copia" / "2 copias"
export const plural = (cantidad, singular, pluralTexto = `${singular}s`) =>
  `${cantidad} ${cantidad === 1 ? singular : pluralTexto}`;

// Iniciales para el avatar del usuario
export const iniciales = (nombre) =>
  nombre
    .split(' ')
    .slice(0, 2)
    .map((parte) => parte[0])
    .join('')
    .toUpperCase();
