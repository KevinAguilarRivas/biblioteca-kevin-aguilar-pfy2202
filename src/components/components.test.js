import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import BarraCopias, { EtiquetaDisponibilidad } from './Disponibilidad';
import Button from './Button';
import EstadoVacio from './EstadoVacio';
import ErrorMensaje from './ErrorMensaje';
import PageHeader from './PageHeader';
import TablaPrestamos from './TablaPrestamos';

describe('componentes reutilizables', () => {
  test.each([
    [0, 'Sin copias disponibles'],
    [1, 'Última copia'],
    [3, 'Disponible'],
  ])('con %i copias disponibles muestra "%s"', (disponibles, texto) => {
    render(<EtiquetaDisponibilidad disponibles={disponibles} />);
    expect(screen.getByText(texto)).toBeInTheDocument();
  });

  test('la barra indica las copias prestadas sobre el total', () => {
    render(<BarraCopias prestadas={1} disponibles={3} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '1');
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuemax', '4');
    expect(screen.getByText('1 copia prestada de 4')).toBeInTheDocument();
  });

  test('Button funciona como botón o como enlace', () => {
    render(
      <MemoryRouter>
        <Button variant="secondary" size="sm">Acción</Button>
        <Button to="/libros">Ir</Button>
      </MemoryRouter>
    );
    expect(screen.getByRole('button', { name: 'Acción' })).toHaveClass('btn-secondary', 'btn-sm');
    expect(screen.getByRole('link', { name: 'Ir' })).toHaveAttribute('href', '/libros');
  });

  test('EstadoVacio, ErrorMensaje y PageHeader muestran su contenido', () => {
    render(
      <>
        <PageHeader title="Título" subtitle="Bajada"><span>extra</span></PageHeader>
        <EstadoVacio>Nada por aquí</EstadoVacio>
        <ErrorMensaje error="texto de error" />
      </>
    );
    expect(screen.getByRole('heading', { name: 'Título' })).toBeInTheDocument();
    expect(screen.getByText('extra')).toBeInTheDocument();
    expect(screen.getByText('Nada por aquí')).toBeInTheDocument();
    expect(screen.getByRole('alert')).toHaveTextContent('texto de error');
    expect(screen.queryByRole('button', { name: 'Reintentar' })).not.toBeInTheDocument();
  });

  test('TablaPrestamos puede ocultar la columna de estado', () => {
    const prestamos = [
      { id: 'P1', fechaPrestamo: '2026-12-01', fechaDevolucion: '2026-12-15', estado: 'En préstamo', libro: { isbn: '1', titulo: 'Libro', autor: 'Autor' } },
    ];
    render(
      <MemoryRouter>
        <TablaPrestamos prestamos={prestamos} mostrarEstado={false} />
      </MemoryRouter>
    );
    expect(screen.queryByRole('columnheader', { name: 'Estado' })).not.toBeInTheDocument();
    expect(screen.getByRole('cell', { name: '15-12-2026' })).toBeInTheDocument();
  });
});
