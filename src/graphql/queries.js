import { gql } from '@apollo/client';

const CAMPOS_PRESTAMO = gql`
  fragment CamposPrestamo on Prestamo {
    id
    fechaPrestamo
    fechaDevolucion
    estado
    libro {
      isbn
      titulo
      autor
      genero
    }
  }
`;

// Totales de la biblioteca (página de inicio)
export const RESUMEN = gql`
  query Resumen {
    resumen {
      totalLibros
      totalCopias
      copiasPrestadas
      copiasDisponibles
      totalUsuarios
      usuariosConPrestamos
    }
  }
`;

// Usuarios con los libros que tienen prestados
export const USUARIOS = gql`
  ${CAMPOS_PRESTAMO}
  query Usuarios {
    usuarios {
      id
      nombre
      tipo
      totalActivos
      prestamos(soloActivos: true) {
        ...CamposPrestamo
      }
    }
  }
`;

// Un usuario con todo su historial de préstamos
export const USUARIO = gql`
  ${CAMPOS_PRESTAMO}
  query Usuario($id: ID!) {
    usuario(id: $id) {
      id
      nombre
      tipo
      email
      totalActivos
      prestamos {
        ...CamposPrestamo
      }
    }
  }
`;

// Un libro con los usuarios que tienen sus copias prestadas
export const LIBRO = gql`
  query Libro($isbn: ID!) {
    libro(isbn: $isbn) {
      isbn
      titulo
      autor
      genero
      anio
      copias
      prestadas
      disponibles
      prestamosActivos {
        id
        fechaPrestamo
        fechaDevolucion
        usuario {
          id
          nombre
          tipo
        }
      }
    }
  }
`;
