import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { fallarGraphQL, renderApp } from '../test-utils/render';

describe('historial de un usuario', () => {
  test('se abre desde la lista de usuarios', async () => {
    renderApp('/usuarios');
    userEvent.click(await screen.findByRole('link', { name: 'Ver historial de Fernanda Silva' }));
    expect(await screen.findByRole('heading', { level: 1, name: 'Fernanda Silva' })).toBeInTheDocument();
  });

  test('muestra todos sus préstamos con fechas y estado', async () => {
    renderApp('/usuarios/u01');
    expect(await screen.findByRole('heading', { level: 1, name: 'Camila Rojas' })).toBeInTheDocument();
    expect(screen.getByText('Estudiante · u01@lecturasparatodos.cl')).toBeInTheDocument();
    expect(screen.getByTestId('prestamos-activos')).toHaveTextContent('2');
    expect(screen.getByTestId('prestamos-totales')).toHaveTextContent('3');

    const filas = within(screen.getByRole('table')).getAllByRole('row').slice(1);
    expect(filas).toHaveLength(3);
    expect(filas[2]).toHaveTextContent('El principito');
    expect(filas[2]).toHaveTextContent('Devuelto');
    expect(within(filas[0]).getByRole('link', { name: 'Cien años de soledad' })).toHaveAttribute(
      'href',
      '/libros/978-956-0000-01-9'
    );
  });

  test('avisa si el usuario no existe', async () => {
    renderApp('/usuarios/u99');
    expect(await screen.findByText('Usuario no encontrado')).toBeInTheDocument();
    expect(screen.getByText('No existe el usuario "u99".')).toBeInTheDocument();
  });

  test('muestra el error de GraphQL', async () => {
    fallarGraphQL('Usuario', 'Sin conexión');
    renderApp('/usuarios/u01');
    expect(await screen.findByText('Sin conexión')).toBeInTheDocument();
  });
});
