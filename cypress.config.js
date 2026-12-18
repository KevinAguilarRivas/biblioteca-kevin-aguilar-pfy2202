const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:3000',
    defaultCommandTimeout: 8000,
    viewportWidth: 1280,
    viewportHeight: 800,
    // Registra la tarea de cobertura (@cypress/code-coverage) para medir el código que recorren las pruebas E2E
    setupNodeEvents(on, config) {
      require('@cypress/code-coverage/task')(on, config);
      return config;
    },
  },
});
