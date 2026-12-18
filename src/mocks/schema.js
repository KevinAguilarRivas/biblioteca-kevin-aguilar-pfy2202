import { buildSchema } from 'graphql';
import { USUARIOS } from '../data/biblioteca';
import {
  buscarLibro,
  buscarUsuario,
  prestamosActivosDeLibro,
  prestamosDeUsuario,
  resumenGeneral,
  resumenLibro,
} from './db';

// Esquema de la API GraphQL mock
export const schema = buildSchema(`
  type Libro {
    isbn: ID!
    titulo: String!
    autor: String!
    genero: String!
    anio: Int!
    copias: Int!
    prestadas: Int!
    disponibles: Int!
    prestamosActivos: [Prestamo!]!
  }

  type Usuario {
    id: ID!
    nombre: String!
    tipo: String!
    email: String!
    totalActivos: Int!
    prestamos(soloActivos: Boolean = false): [Prestamo!]!
  }

  type Prestamo {
    id: ID!
    fechaPrestamo: String!
    fechaDevolucion: String!
    devuelto: Boolean!
    estado: String!
    libro: Libro!
    usuario: Usuario!
  }

  type Resumen {
    totalLibros: Int!
    totalCopias: Int!
    copiasPrestadas: Int!
    copiasDisponibles: Int!
    totalUsuarios: Int!
    usuariosConPrestamos: Int!
  }

  type Query {
    resumen: Resumen!
    usuarios: [Usuario!]!
    usuario(id: ID!): Usuario
    libro(isbn: ID!): Libro
  }
`);

// Los campos relacionados se resuelven con funciones, así GraphQL solo calcula lo que se pide
function libroGQL(libro) {
  const resumen = resumenLibro(libro);
  return {
    ...resumen,
    prestamosActivos: () => prestamosActivosDeLibro(libro.isbn).map(prestamoGQL),
  };
}

function usuarioGQL(usuario) {
  return {
    ...usuario,
    totalActivos: () => prestamosDeUsuario(usuario.id).filter((p) => !p.devuelto).length,
    prestamos: ({ soloActivos }) =>
      prestamosDeUsuario(usuario.id)
        .filter((p) => !soloActivos || !p.devuelto)
        .map(prestamoGQL),
  };
}

function prestamoGQL(prestamo) {
  return {
    ...prestamo,
    estado: prestamo.devuelto ? 'Devuelto' : 'En préstamo',
    libro: () => libroGQL(buscarLibro(prestamo.isbn)),
    usuario: () => usuarioGQL(buscarUsuario(prestamo.usuarioId)),
  };
}

// Resolvers
export const rootValue = {
  resumen: () => resumenGeneral(),
  usuarios: () => USUARIOS.map(usuarioGQL),
  usuario: ({ id }) => {
    const usuario = buscarUsuario(id);
    return usuario && usuarioGQL(usuario);
  },
  libro: ({ isbn }) => {
    const libro = buscarLibro(isbn);
    return libro && libroGQL(libro);
  },
};
