// Genera las capturas de pantalla para el documento de entrega (no es parte de la suite E2E).
// Uso: npm run capturas  (con la app corriendo en http://localhost:3000)

// El menú es fijo (sticky); se deja estático para que no se repita en la captura de página completa
const capturar = (nombre) => {
  cy.get('header').invoke('css', 'position', 'static');
  cy.screenshot(nombre, { capture: 'fullPage', overwrite: true });
};

describe('Capturas de la aplicación', () => {
  it('escritorio', () => {
    cy.viewport(1366, 900);
    cy.visit('/');
    cy.get('[data-testid="total-libros"]').should('have.text', '36');
    capturar('01-inicio');

    cy.get('header').contains('a', 'Libros').click();
    cy.get('[data-testid="libro-card"]').should('have.length', 10);
    capturar('02-libros-novela');

    cy.contains('button', 'Fantasía').click();
    cy.get('[data-testid="libro-card"]').should('have.length', 6);
    capturar('03-libros-fantasia');

    cy.contains('[data-testid="libro-card"]', 'Harry Potter').contains('Ver detalle').click();
    cy.get('tbody tr').should('have.length', 2);
    capturar('04-detalle-libro');

    cy.get('header').contains('a', 'Usuarios').click();
    cy.get('[data-testid="usuario-card"]').should('have.length', 12);
    capturar('05-usuarios');

    cy.get('[aria-label="Ver historial de Camila Rojas"]').click();
    cy.get('tbody tr').should('have.length', 3);
    capturar('06-historial-usuario');
  });

  it('móvil', () => {
    cy.viewport('iphone-x');
    cy.visit('/#/libros');
    cy.get('[data-testid="libro-card"]').should('have.length', 10);
    cy.get('[aria-label="Abrir menú de navegación"]').click();
    cy.screenshot('07-movil-libros', { capture: 'viewport', overwrite: true });
  });
});
