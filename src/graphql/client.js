import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client';

// Cliente Apollo para la API GraphQL mock
export const client = new ApolloClient({
  link: new HttpLink({ uri: `${process.env.PUBLIC_URL}/graphql` }),
  cache: new InMemoryCache({
    typePolicies: {
      Libro: { keyFields: ['isbn'] },
    },
  }),
});
