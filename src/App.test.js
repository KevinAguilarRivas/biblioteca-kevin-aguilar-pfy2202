import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderApp } from './test-utils/render';

describe('navegación con React Router', () => {
  test('entra directo a la página principal, sin login', async () => {
    renderApp('/');
    expect(await screen.findByRole('heading', { level: 1, name: /Préstamos y copias/ })).toBeInTheDocument();
    expect(screen.queryByLabelText(/contraseña/i)).not.toBeInTheDocument();
  });

  test('el menú lleva a Libros y a Usuarios', async () => {
    renderApp('/');
    const menu = screen.getByRole('navigation', { name: 'Navegación principal' });

    userEvent.click(within(menu).getByRole('link', { name: 'Libros' }));
    expect(await screen.findByRole('heading', { level: 1, name: 'Libros por género' })).toBeInTheDocument();

    userEvent.click(within(menu).getByRole('link', { name: 'Usuarios' }));
    expect(await screen.findByRole('heading', { level: 1, name: 'Usuarios' })).toBeInTheDocument();
  });

  test('el menú móvil se abre y se cierra al cambiar de página', async () => {
    renderApp('/');
    const boton = screen.getByRole('button', { name: 'Abrir menú de navegación' });
    userEvent.click(boton);
    expect(boton).toHaveAttribute('aria-expanded', 'true');

    const menu = screen.getByRole('navigation', { name: 'Navegación principal' });
    userEvent.click(within(menu).getAllByRole('link', { name: 'Usuarios' })[1]);
    expect(await screen.findByRole('heading', { level: 1, name: 'Usuarios' })).toBeInTheDocument();
    await waitFor(() => expect(boton).toHaveAttribute('aria-expanded', 'false'));
  });

  test('una ruta que no existe muestra la página 404', async () => {
    renderApp('/ruta-inventada');
    expect(await screen.findByText('La página que buscas no existe.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Volver al inicio' })).toHaveAttribute('href', '/');
  });
});
