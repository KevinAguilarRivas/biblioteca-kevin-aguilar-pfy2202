/** @type {import('tailwindcss').Config} */
module.exports = {
  // Tailwind solo genera las clases que encuentra en estos archivos
  content: ['./src/**/*.{js,jsx}', './public/index.html'],
  theme: {
    extend: {
      // Paleta "Lecturas para Todos": papel, tinta, ladrillo y ámbar
      colors: {
        lt: {
          papel: '#faf6ef',
          'papel-alt': '#f3ebdd',
          tarjeta: '#ffffff',
          borde: '#e6dccb',
          tinta: '#2b2118',
          suave: '#6b5d4f',
          ladrillo: '#9a3412',
          'ladrillo-osc': '#7c2d12',
          ambar: '#d97706',
          'ambar-claro': '#fde68a',
          verde: '#15803d',
          rojo: '#b91c1c',
          madera: '#3b2416',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Source Sans 3"', 'Segoe UI', 'sans-serif'],
      },
      backgroundImage: {
        'lt-hero': 'linear-gradient(135deg, #3b2416 0%, #7c2d12 55%, #b45309 100%)',
      },
      borderRadius: {
        lt: '14px',
      },
      boxShadow: {
        libro: '0 12px 30px rgba(59, 36, 22, 0.14)',
      },
    },
  },
  plugins: [],
};
