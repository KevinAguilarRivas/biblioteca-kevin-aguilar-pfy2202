# Lecturas para Todos – Gestión de préstamos de biblioteca

Aplicación en **React** para la biblioteca "Lecturas para Todos". Permite ver los usuarios con los libros que tienen prestados y filtrar los libros por género, mostrando cuántas copias están prestadas y disponibles y quién tiene cada copia.

Evaluación Final Transversal (Semana 9) de **Desarrollo Frontend II (PFY2202)** de Duoc UC.

- **Autor:** Kevin Aguilar
- **Repositorio:** https://github.com/KevinAguilarRivas/biblioteca-kevin-aguilar-pfy2202
- **Sitio publicado (gh-pages):** https://kevinaguilarrivas.github.io/biblioteca-kevin-aguilar-pfy2202/

![Inicio](docs/capturas/01-inicio.png)

## Requerimientos del caso y cómo se cumplen

| Requerimiento | Dónde se cumple |
|---|---|
| Ver los usuarios con los libros que tienen prestados: nombre, título, autor, ISBN y fechas de préstamo y devolución | Página **Usuarios** (`/usuarios`) y **historial del usuario** (`/usuarios/:id`), con datos de GraphQL |
| Filtrar los libros por género, con un máximo de 10 libros por género | Página **Libros** (`/libros`): filtro por género con datos de REST (`GET /api/libros?genero=`). Novela tiene 12 títulos y se muestran 10 |
| Para cada libro, copias prestadas y disponibles | Barra de copias y contadores en cada tarjeta y en el **detalle del libro** (`/libros/:isbn`) |
| Para cada libro, título, autor e ISBN | Tarjeta del libro y detalle |
| Para cada libro, los usuarios que tienen copias prestadas | Lista "Prestado a" en la tarjeta y tabla de usuarios en el detalle |
| Sin login | Se entra directo a la página principal |
| Solo lectura | No hay operaciones de creación, modificación ni eliminación |
| Backend mock consumido por REST y GraphQL | MSW 2 (`src/mocks`), igual en el navegador y en las pruebas |
| Cobertura de pruebas unitarias mayor al 70 % | **98,7 %** de sentencias (Jest + React Testing Library) |
| Cobertura de pruebas E2E mayor al 50 % | **91,8 %** de sentencias (Cypress + @cypress/code-coverage) |

## Tecnologías

- **React 19** (Create React App), HTML, JavaScript y CSS
- **React Router DOM 7**: rutas anidadas, rutas con parámetros, carga diferida (`lazy`) y página 404
- **Redux Toolkit + React Redux**: estado global del catálogo (géneros, libros y género activo con `createAsyncThunk`) y de los filtros de usuarios
- **Tailwind CSS 3**: diseño responsive con paleta propia (`tailwind.config.js`) y clases reutilizables con `@apply` (`src/index.css`)
- **MSW 2** como backend mock, con **REST** (`fetch`) y **GraphQL** (Apollo Client + `graphql`)
- **Jest + React Testing Library** (pruebas unitarias), **Cypress** (pruebas E2E) y **ESLint**

## Instalación y uso

Requisitos: Node.js 18 o superior y Google Chrome (para Cypress).

```bash
npm install
npm start          # http://localhost:3000
npm run build      # versión de producción en /build
```

## Estructura del proyecto

```
src/
├── api/bibliotecaApi.js      # Cliente REST (fetch)
├── graphql/                  # Cliente Apollo y consultas GraphQL
├── store/                    # Redux: store, catalogoSlice y usuariosSlice
├── mocks/                    # Backend mock con MSW
│   ├── handlers.js           #   Endpoints REST y GraphQL
│   ├── schema.js             #   Esquema y resolvers GraphQL
│   ├── db.js                 #   Cálculos: copias, prestatarios, máximo 10 por género
│   ├── browser.js / server.js
├── data/biblioteca.js        # Libros, usuarios y préstamos de ejemplo
├── routes/AppRoutes.js       # Rutas de React Router
├── layouts/MainLayout.js     # Menú, contenido y pie de página
├── pages/                    # Inicio, Libros, LibroDetalle, Usuarios, UsuarioDetalle, NotFound
├── components/               # Componentes reutilizables (LibroCard, UsuarioCard, FiltroGeneros…)
└── utils/formato.js          # Formato de fechas, plurales e iniciales
cypress/
├── e2e/biblioteca.cy.js      # Pruebas E2E
└── capturas/capturas.cy.js   # Genera las capturas de docs/capturas
```

## Rutas

| Ruta | Página | Fuente de datos |
|---|---|---|
| `/` | Inicio: resumen de la biblioteca y accesos por género | GraphQL (`resumen`) y REST (`/api/generos`) |
| `/libros` | Libros por género (máximo 10) con copias y prestatarios | REST (`/api/libros?genero=`) vía Redux |
| `/libros/:isbn` | Detalle del libro y usuarios con copias prestadas | GraphQL (`libro`) |
| `/usuarios` | Usuarios con sus libros prestados y filtros | GraphQL (`usuarios`) + filtros en Redux |
| `/usuarios/:usuarioId` | Historial completo de préstamos del usuario | GraphQL (`usuario`) |
| `*` | Página 404 | — |

La aplicación usa `HashRouter` para que las rutas funcionen en GitHub Pages (por ejemplo `#/libros`).

## Backend mock (MSW)

MSW intercepta las peticiones en el navegador con un Service Worker, así la aplicación funciona sin servidor, incluso publicada en GitHub Pages. Las pruebas unitarias usan los mismos handlers con `msw/node`.

### API REST

| Método y ruta | Respuesta |
|---|---|
| `GET /api/generos` | Géneros con su cantidad de títulos |
| `GET /api/libros?genero=Novela` | `{ genero, total, maximo, libros }`: hasta 10 libros, los más prestados primero, con `prestadas`, `disponibles` y `prestatarios` |
| `GET /api/libros/:isbn` | Un libro con sus copias y prestatarios (404 si no existe) |

Si falta el género responde 400 y si no existe, 404.

### API GraphQL

```graphql
type Query {
  resumen: Resumen!
  usuarios: [Usuario!]!
  usuario(id: ID!): Usuario
  libro(isbn: ID!): Libro
}
```

`Usuario.prestamos(soloActivos: Boolean)` entrega cada préstamo con su libro (título, autor, ISBN), fecha de préstamo, fecha de devolución y estado. `Libro.prestamosActivos` entrega los usuarios que tienen copias prestadas.

## Estado global con Redux

| Slice | Qué guarda |
|---|---|
| `catalogo` | Géneros, género activo, búsqueda y libros del género. `cargarGeneros` y `cargarLibros` son thunks que llaman a la API REST y guardan los estados `cargando`, `listo` y `error` |
| `usuarios` | Filtros de la página de usuarios: búsqueda, tipo de usuario y "solo con préstamos activos" |

Como el estado es global, el género elegido en el inicio se mantiene al navegar entre páginas.

## Pruebas y calidad de código

| Comando | Qué hace |
|---|---|
| `npm run lint` | Revisa el código con ESLint |
| `npm run test:coverage` | Pruebas unitarias con reporte de cobertura (carpeta `coverage/`) |
| `npm run test:e2e` | Levanta la app instrumentada y ejecuta Cypress en Chrome. Genera la cobertura E2E en `coverage-e2e/` |
| `npm run coverage:e2e` | Muestra el resumen de la última cobertura E2E |
| `npm run cypress:open` | Abre Cypress en modo interactivo (necesita `npm run start:e2e` en otra terminal) |
| `npm run capturas` | Regenera las capturas de `docs/capturas` (necesita la app corriendo) |

### Pruebas unitarias (Jest + React Testing Library)

70 pruebas en 12 archivos. En `package.json` se configuró un mínimo de 70 % (`coverageThreshold`), así que el comando falla si la cobertura baja.

| Aspecto | Cobertura |
|---|---|
| Sentencias | 98,69 % |
| Ramas | 98,01 % |
| Funciones | 97,27 % |
| Líneas | 99,61 % |

| Archivo | Qué prueba |
|---|---|
| `src/App.test.js` | Entrada sin login, navegación, menú móvil y 404 |
| `src/api/bibliotecaApi.test.js` | API REST: géneros, máximo 10 por género, errores 400 y 404 |
| `src/mocks/db.test.js` | Cálculo de copias, prestatarios, orden y resumen |
| `src/mocks/schema.test.js` | API GraphQL: usuarios, préstamos, libros y resumen |
| `src/store/store.test.js` | Reducers, thunks y selectores de Redux |
| `src/utils/formato.test.js` | Formato de fechas, plurales e iniciales |
| `src/components/components.test.js` | Componentes reutilizables |
| `src/pages/*.test.js` | Cada página con datos, filtros, errores y reintentos |

### Pruebas E2E (Cypress)

11 pruebas en `cypress/e2e/biblioteca.cy.js`. La aplicación se instrumenta con `@cypress/instrument-cra` y `@cypress/code-coverage` junta la cobertura de cada prueba.

| Aspecto | Cobertura E2E |
|---|---|
| Sentencias | 91,77 % |
| Ramas | 85,62 % |
| Funciones | 91,33 % |
| Líneas | 93,38 % |

1. Entra sin login y muestra el resumen de la biblioteca (GraphQL).
2. Filtra por género y muestra máximo 10 libros (REST + Redux).
3. Cada libro indica copias prestadas, disponibles, detalles y usuarios.
4. El género elegido en el inicio se mantiene en Redux al navegar.
5. Busca dentro del género por título, autor o ISBN.
6. Detalle del libro con los usuarios que tienen copias (GraphQL).
7. Lista usuarios con sus libros prestados y los filtra.
8. Historial completo de un usuario con el estado de cada préstamo.
9. Muestra un error si la API REST falla y se recupera al reintentar.
10. Avisa si el libro, el usuario o la página no existen.
11. En móvil usa el menú desplegable y el select de géneros.

## Capturas

| Libros por género | Detalle de libro |
|---|---|
| ![Libros](docs/capturas/02-libros-novela.png) | ![Detalle](docs/capturas/04-detalle-libro.png) |

| Usuarios | Historial de usuario |
|---|---|
| ![Usuarios](docs/capturas/05-usuarios.png) | ![Historial](docs/capturas/06-historial-usuario.png) |

## Publicación en GitHub Pages

```bash
npm run deploy   # compila y publica la carpeta build en la rama gh-pages
```

Los datos son de ejemplo: los ISBN son ficticios y las fechas de devolución corresponden a un plazo de 14 días.
