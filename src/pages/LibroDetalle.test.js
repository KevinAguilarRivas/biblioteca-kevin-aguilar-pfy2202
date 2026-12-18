import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { fallarGraphQL, renderApp } from '../test-utils/render';

describe('detalle de un libro', () => {
  test('se abre desde el listado y muestra quién tiene cada copia', async () => {
    renderApp('/libros');
    userEvent.click(await screen.findByRole('link', { name: 'Ver detalle de Cien años de soledad' }));
    expect(await screen.findByRole('heading', { level: 1, name: 'Cien años de soledad' })).toBeInTheDocument();
    expect(screen.getByText('Sin copias disponibles')).toBeInTheDocument();
    expect(within(screen.getByRole('table')).getAllByRole('row')).toHaveLength(4);
  });

  test('muestra datos, disponibilidad y préstamos activos (GraphQL)', async () => {
    renderApp('/libros/978-956-0000-14-9');
    expect(await screen.findByRole('heading', { level: 1, name: 'Harry Potter y la piedra filosofal' })).toBeInTheDocument();
    expect(screen.getByText('J. K. Rowling')).toBeInTheDocument();
    expect(screen.getByTestId('copias-totales')).toHaveTextContent('4');
    expect(screen.getByTestId('copias-prestadas')).toHaveTextContent('2');
    expect(screen.getByTestId('copias-disponibles')).toHaveTextContent('2');

    const filas = within(screen.getByRole('table')).getAllByRole('row').slice(1);
    expect(filas).toHaveLength(2);
    expect(filas[0]).toHaveTextContent('Valentina Muñoz');
    expect(filas[0]).toHaveTextContent('10-12-2026');
    expect(filas[0]).toHaveTextContent('24-12-2026');
  });

  test('avisa cuando todas las copias están disponibles', async () => {
    renderApp('/libros/978-956-0000-33-0');
    expect(await screen.findByText('Todas las copias están disponibles en la biblioteca.')).toBeInTheDocument();
  });

  test('avisa si el libro no existe', async () => {
    renderApp('/libros/000-0');
    expect(await screen.findByText('Libro no encontrado')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Volver a libros' })).toHaveAttribute('href', '/libros');
  });

  test('muestra el error de GraphQL y permite reintentar', async () => {
    fallarGraphQL('Libro', 'Sin conexión');
    renderApp('/libros/978-956-0000-14-9');
    expect(await screen.findByText('Sin conexión')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Reintentar' })).toBeInTheDocument();
  });
});
