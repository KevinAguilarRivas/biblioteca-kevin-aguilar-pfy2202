import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { fallarGraphQL, fallarRest, renderApp } from '../test-utils/render';

describe('página de inicio', () => {
  test('muestra el resumen de la biblioteca (GraphQL)', async () => {
    renderApp('/');
    expect(await screen.findByTestId('total-libros')).toHaveTextContent('36');
    expect(screen.getByTestId('copias-prestadas')).toHaveTextContent('21');
    expect(screen.getByTestId('copias-disponibles')).toHaveTextContent('60');
    expect(screen.getByTestId('usuarios-activos')).toHaveTextContent('11');
  });

  test('al elegir un género abre el listado filtrado (Redux)', async () => {
    const { store } = renderApp('/');
    userEvent.click(await screen.findByRole('button', { name: /Poesía/ }));
    expect(await screen.findByRole('heading', { level: 1, name: 'Libros por género' })).toBeInTheDocument();
    expect(store.getState().catalogo.generoActivo).toBe('Poesía');
    expect(await screen.findByTestId('conteo-libros')).toHaveTextContent('Mostrando 4 de 4 libros de Poesía');
  });

  test('muestra errores y permite reintentar', async () => {
    fallarGraphQL('Resumen', 'Resumen caído');
    fallarRest('generos', 'Géneros caídos');
    renderApp('/');
    expect(await screen.findByText('Resumen caído')).toBeInTheDocument();
    expect(await screen.findByText('Géneros caídos')).toBeInTheDocument();

    const { server } = require('../mocks/server');
    server.resetHandlers();
    screen.getAllByRole('button', { name: 'Reintentar' }).forEach((b) => userEvent.click(b));
    expect(await screen.findByTestId('total-libros')).toHaveTextContent('36');
    expect(await screen.findByRole('button', { name: /Novela/ })).toBeInTheDocument();
  });
});
