import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { fallarRest, renderApp } from '../test-utils/render';
import { server } from '../mocks/server';

const tarjetas = () => screen.getAllByTestId('libro-card');
const tarjeta = (titulo) => tarjetas().find((t) => within(t).queryByRole('heading', { name: titulo }));

describe('libros por género', () => {
  test('muestra como máximo 10 libros del género con sus detalles', async () => {
    renderApp('/libros');
    expect(await screen.findByTestId('conteo-libros')).toHaveTextContent(
      'Mostrando 10 de 12 libros de Novela (máximo 10 por género)'
    );
    expect(tarjetas()).toHaveLength(10);

    const cien = tarjeta('Cien años de soledad');
    expect(within(cien).getByText(/Gabriel García Márquez/)).toBeInTheDocument();
    expect(within(cien).getByTestId('isbn')).toHaveTextContent('978-956-0000-01-9');
    expect(within(cien).getByTestId('copias-prestadas')).toHaveTextContent('3');
    expect(within(cien).getByTestId('copias-disponibles')).toHaveTextContent('0');
    expect(within(cien).getByText('Sin copias disponibles')).toBeInTheDocument();
  });

  test('indica qué usuarios tienen las copias prestadas', async () => {
    renderApp('/libros');
    await screen.findByTestId('conteo-libros');
    const lista = screen.getByRole('list', { name: 'Usuarios con Cien años de soledad' });
    expect(within(lista).getAllByRole('link').map((a) => a.textContent)).toEqual([
      'Camila Rojas',
      'Valentina Muñoz',
      'Joaquín Reyes',
    ]);
    expect(within(lista).getByText('devuelve el 16-12-2026')).toBeInTheDocument();

    const rayuela = tarjeta('Rayuela');
    expect(within(rayuela).getByText('Última copia')).toBeInTheDocument();
    const quijote = tarjeta('Don Quijote de la Mancha');
    expect(within(quijote).getByText('Disponible')).toBeInTheDocument();
    const hijo = tarjeta('Hijo de ladrón');
    expect(within(hijo).getByText('Ninguna copia prestada actualmente.')).toBeInTheDocument();
  });

  test('filtra por género con las píldoras', async () => {
    renderApp('/libros');
    await screen.findByTestId('conteo-libros');
    userEvent.click(screen.getByRole('button', { name: /Ciencia ficción/ }));
    expect(await screen.findByText('Mostrando 5 de 5 libros de Ciencia ficción')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Ciencia ficción/ })).toHaveAttribute('aria-pressed', 'true');
    expect(tarjeta('Dune')).toBeDefined();
  });

  test('filtra por género con el select (móvil)', async () => {
    renderApp('/libros');
    await screen.findByTestId('conteo-libros');
    userEvent.selectOptions(screen.getByLabelText('Género'), 'Infantil');
    expect(await screen.findByText('Mostrando 4 de 4 libros de Infantil')).toBeInTheDocument();
  });

  test('busca dentro del género y permite quitar la búsqueda', async () => {
    renderApp('/libros');
    await screen.findByTestId('conteo-libros');
    const buscador = screen.getByLabelText('Buscar en Novela');

    userEvent.type(buscador, 'allende');
    expect(tarjetas()).toHaveLength(1);
    userEvent.click(screen.getByRole('button', { name: 'Limpiar' }));
    expect(tarjetas()).toHaveLength(10);

    userEvent.type(buscador, 'tolkien');
    expect(screen.getByText(/No hay libros de Novela que coincidan/)).toBeInTheDocument();
    userEvent.click(screen.getByRole('button', { name: 'Quitar búsqueda' }));
    expect(tarjetas()).toHaveLength(10);
  });

  test('si falla la API muestra el error y se recupera al reintentar', async () => {
    fallarRest('generos', 'Géneros caídos');
    fallarRest('libros', 'Libros caídos');
    renderApp('/libros');
    expect(await screen.findByText('Géneros caídos')).toBeInTheDocument();
    expect(await screen.findByText('Libros caídos')).toBeInTheDocument();

    server.resetHandlers();
    screen.getAllByRole('button', { name: 'Reintentar' }).forEach((b) => userEvent.click(b));
    expect(await screen.findByTestId('conteo-libros')).toHaveTextContent('Mostrando 10 de 12');
    expect(screen.getByRole('group', { name: 'Filtrar por género' })).toBeInTheDocument();
  });

  test('el enlace de un usuario abre su historial', async () => {
    renderApp('/libros');
    await screen.findByTestId('conteo-libros');
    userEvent.click(screen.getAllByRole('link', { name: 'Camila Rojas' })[0]);
    expect(await screen.findByRole('heading', { level: 1, name: 'Camila Rojas' })).toBeInTheDocument();
  });
});
