import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ApolloProvider } from '@apollo/client';
import { Provider } from 'react-redux';
import { http, graphql, HttpResponse } from 'msw';
import App from '../App';
import { client } from '../graphql/client';
import { crearStore } from '../store';
import { server } from '../mocks/server';

// Renderiza con Redux (store nuevo en cada prueba), el router y Apollo
export function renderConProviders(ui, { ruta = '/', store = crearStore() } = {}) {
  const resultado = render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[ruta]}>
        <ApolloProvider client={client}>{ui}</ApolloProvider>
      </MemoryRouter>
    </Provider>
  );
  return { ...resultado, store };
}

// Renderiza la aplicación completa en una ruta
export const renderApp = (ruta = '/', opciones) => renderConProviders(<App />, { ruta, ...opciones });

// Simula una caída del backend REST
export const fallarRest = (ruta, mensaje = 'Servicio no disponible') =>
  server.use(http.get(`*/api/${ruta}`, () => HttpResponse.json({ mensaje }, { status: 500 })));

// Simula un error en una consulta GraphQL
export const fallarGraphQL = (operacion, mensaje = 'GraphQL no disponible') =>
  server.use(graphql.query(operacion, () => HttpResponse.json({ errors: [{ message: mensaje }] })));
