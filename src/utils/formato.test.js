import { formatearFecha, iniciales, plural } from './formato';

describe('utilidades de formato', () => {
  test('formatea la fecha como día-mes-año', () => {
    expect(formatearFecha('2026-12-02')).toBe('02-12-2026');
    expect(formatearFecha(null)).toBe('—');
  });

  test('usa singular o plural según la cantidad', () => {
    expect(plural(1, 'libro')).toBe('1 libro');
    expect(plural(3, 'libro')).toBe('3 libros');
    expect(plural(0, 'copia prestada', 'copias prestadas')).toBe('0 copias prestadas');
  });

  test('obtiene las iniciales del nombre', () => {
    expect(iniciales('Camila Rojas')).toBe('CR');
    expect(iniciales('joaquín reyes soto')).toBe('JR');
  });
});
