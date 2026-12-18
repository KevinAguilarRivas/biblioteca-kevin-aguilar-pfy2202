// Pruebas E2E de Lecturas para Todos. El backend (REST y GraphQL) lo simula MSW en el navegador, igual que al usar la app.

// Navega con el menú superior, como lo haría un usuario
const irA = (pagina) => cy.get('header').contains('a', pagina).click();
const tarjetaLibro = (titulo) => cy.contains('[data-testid="libro-card"]', titulo);

describe('Lecturas para Todos - Pruebas E2E', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.contains('h1', 'Préstamos y copias').should('be.visible');
  });

  it('1. Entra sin login y muestra el resumen de la biblioteca (GraphQL)', () => {
    cy.get('[data-testid="total-libros"]').should('have.text', '36');
    cy.get('[data-testid="copias-prestadas"]').should('have.text', '21');
    cy.get('[data-testid="copias-disponibles"]').should('have.text', '60');
    cy.contains('button', 'Misterio').should('be.visible');
  });

  it('2. Filtra por género y muestra máximo 10 libros (REST + Redux)', () => {
    irA('Libros');
    cy.get('[data-testid="conteo-libros"]').should('contain', 'Mostrando 10 de 12 libros de Novela (máximo 10 por género)');
    cy.get('[data-testid="libro-card"]').should('have.length', 10);

    cy.contains('button', 'Fantasía').click();
    cy.get('[data-testid="libro-card"]').should('have.length', 6);
    cy.contains('button', 'Ciencia ficción').click();
    cy.get('[data-testid="libro-card"]').should('have.length', 5).and('contain', 'Fahrenheit 451');
  });

  it('3. Cada libro indica copias prestadas, disponibles, detalles y usuarios', () => {
    irA('Libros');
    tarjetaLibro('Cien años de soledad').within(() => {
      cy.contains('Gabriel García Márquez');
      cy.get('[data-testid="isbn"]').should('have.text', '978-956-0000-01-9');
      cy.get('[data-testid="copias-prestadas"]').should('have.text', '3');
      cy.get('[data-testid="copias-disponibles"]').should('have.text', '0');
      cy.contains('Sin copias disponibles');
      cy.get('li').should('have.length', 3).first().should('contain', 'Camila Rojas');
    });
  });

  it('4. El género elegido en el inicio se mantiene en Redux al navegar', () => {
    cy.contains('button', 'Poesía').click();
    cy.get('[data-testid="conteo-libros"]').should('contain', 'Mostrando 4 de 4 libros de Poesía');
    irA('Usuarios');
    irA('Libros');
    cy.contains('button', 'Poesía').should('have.attr', 'aria-pressed', 'true');
  });

  it('5. Busca dentro del género por título, autor o ISBN', () => {
    irA('Libros');
    cy.get('input[type="search"]').type('marquez');
    cy.get('[data-testid="libro-card"]').should('have.length', 3);
    cy.get('input[type="search"]').clear();
    cy.get('input[type="search"]').type('tolkien');
    cy.contains('No hay libros de Novela que coincidan').should('be.visible');
    cy.contains('button', 'Quitar búsqueda').click();
    cy.get('[data-testid="libro-card"]').should('have.length', 10);
  });

  it('6. Detalle del libro con los usuarios que tienen copias (GraphQL)', () => {
    irA('Libros');
    cy.contains('button', 'Fantasía').click();
    tarjetaLibro('Harry Potter y la piedra filosofal').contains('Ver detalle').click();

    cy.url().should('include', '/libros/978-956-0000-14-9');
    cy.contains('h1', 'Harry Potter y la piedra filosofal').should('be.visible');
    cy.get('[data-testid="copias-totales"]').should('have.text', '4');
    cy.get('tbody tr').should('have.length', 2);
    cy.contains('tr', 'Valentina Muñoz').should('contain', '10-12-2026').and('contain', '24-12-2026');

    cy.contains('a', 'Valentina Muñoz').click();
    cy.contains('h1', 'Valentina Muñoz').should('be.visible');
  });

  it('7. Lista usuarios con sus libros prestados y los filtra', () => {
    irA('Usuarios');
    cy.get('[data-testid="conteo-usuarios"]').should('contain', 'Mostrando 12 de 12 usuarios');
    cy.contains('[data-testid="usuario-card"]', 'Camila Rojas')
      .should('contain', 'Cien años de soledad')
      .and('contain', 'Préstamo: 02-12-2026')
      .and('contain', 'Devolución: 16-12-2026');

    cy.get('#tipoUsuario').select('Docente');
    cy.get('[data-testid="usuario-card"]').should('have.length', 3);
    cy.get('#buscarUsuario').type('Neruda inexistente');
    cy.contains('No hay usuarios que coincidan').should('be.visible');
    cy.contains('button', 'Limpiar filtros').click();
    cy.contains('label', 'Solo con préstamos activos').click();
    cy.get('[data-testid="usuario-card"]').should('have.length', 11);
  });

  it('8. Historial completo de un usuario con estado de cada préstamo', () => {
    irA('Usuarios');
    cy.get('[aria-label="Ver historial de Camila Rojas"]').click();
    cy.contains('h1', 'Camila Rojas').should('be.visible');
    cy.get('[data-testid="prestamos-activos"]').should('have.text', '2');
    cy.get('tbody tr').should('have.length', 3);
    cy.contains('tr', 'El principito').should('contain', 'Devuelto');
    cy.contains('tr', 'El Hobbit').contains('a', 'El Hobbit').click();
    cy.contains('h1', 'El Hobbit').should('be.visible');
  });

  it('9. Muestra un error si la API REST falla y se recupera al reintentar', () => {
    cy.window().its('msw').then(({ worker, http, HttpResponse }) => {
      worker.use(http.get('*/api/libros', () => HttpResponse.json({ mensaje: 'Servicio no disponible' }, { status: 500 })));
    });
    irA('Libros');
    cy.get('[role="alert"]').should('contain', 'Servicio no disponible');

    cy.window().its('msw').then(({ worker }) => worker.resetHandlers());
    cy.contains('button', 'Reintentar').click();
    cy.get('[data-testid="libro-card"]').should('have.length', 10);
  });

  it('10. Avisa si el libro, el usuario o la página no existen', () => {
    cy.visit('/#/libros/000-0');
    cy.contains('Libro no encontrado').should('be.visible');
    cy.visit('/#/usuarios/u99');
    cy.contains('Usuario no encontrado').should('be.visible');
    cy.contains('a', 'Volver a usuarios').click();
    cy.get('[data-testid="usuario-card"]').should('have.length', 12);
    cy.visit('/#/no-existe');
    cy.contains('La página que buscas no existe.').should('be.visible');
  });

  it('11. En móvil se usa el menú desplegable y el select de géneros', () => {
    cy.viewport('iphone-x');
    cy.get('[aria-label="Abrir menú de navegación"]').click();
    cy.get('#menu-movil').contains('a', 'Libros').click();
    cy.get('#menu-movil').should('not.exist');
    cy.get('#filtroGenero').select('Misterio');
    cy.get('[data-testid="conteo-libros"]').should('contain', 'libros de Misterio');
  });
});
