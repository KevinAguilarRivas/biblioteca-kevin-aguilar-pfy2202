import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { fallarGraphQL, renderApp } from '../test-utils/render';

const tarjetas = () => screen.getAllByTestId('usuario-card');

describe('usuarios y sus préstamos', () => {
  test('lista los usuarios con los libros que tienen prestados', async () => {
    renderApp('/usuarios');
    expect(await screen.findByTestId('conteo-usuarios')).toHaveTextContent('Mostrando 12 de 12 usuarios');

    const libros = screen.getByRole('list', { name: 'Libros prestados a Camila Rojas' });
    const items = within(libros).getAllByRole('listitem');
    expect(items).toHaveLength(2);
    expect(items[0]).toHaveTextContent('Cien años de soledad');
    expect(items[0]).toHaveTextContent('Gabriel García Márquez');
    expect(items[0]).toHaveTextContent('978-956-0000-01-9');
    expect(items[0]).toHaveTextContent('Préstamo: 02-12-2026');
    expect(items[0]).toHaveTextContent('Devolución: 16-12-2026');

    expect(screen.getByText('No tiene libros prestados actualmente.')).toBeInTheDocument();
  });

  test('los filtros se guardan en Redux y se pueden limpiar', async () => {
    const { store } = renderApp('/usuarios');
    await screen.findByTestId('conteo-usuarios');

    userEvent.selectOptions(screen.getByLabelText('Tipo de usuario'), 'Docente');
    expect(tarjetas()).toHaveLength(3);
    expect(store.getState().usuarios.tipo).toBe('Docente');

    userEvent.type(screen.getByLabelText('Buscar'), 'Dune');
    expect(screen.getByText('No hay usuarios que coincidan con los filtros.')).toBeInTheDocument();

    userEvent.click(screen.getByRole('button', { name: 'Limpiar filtros' }));
    expect(tarjetas()).toHaveLength(12);

    userEvent.click(screen.getByLabelText('Solo con préstamos activos'));
    expect(tarjetas()).toHaveLength(11);
  });

  test('busca por título de libro prestado', async () => {
    renderApp('/usuarios');
    await screen.findByTestId('conteo-usuarios');
    userEvent.type(screen.getByLabelText('Buscar'), 'Cien años');
    expect(tarjetas().map((t) => within(t).getByRole('heading').textContent)).toEqual([
      'Camila Rojas',
      'Valentina Muñoz',
      'Joaquín Reyes',
    ]);
  });

  test('muestra el error de GraphQL', async () => {
    fallarGraphQL('Usuarios', 'Servidor caído');
    renderApp('/usuarios');
    expect(await screen.findByText('Servidor caído')).toBeInTheDocument();
  });
});
