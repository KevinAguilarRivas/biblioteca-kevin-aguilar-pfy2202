import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Logo from './Logo';
import NavItem from './NavItem';

export const ENLACES = [
  { to: '/', texto: 'Inicio' },
  { to: '/libros', texto: 'Libros' },
  { to: '/usuarios', texto: 'Usuarios' },
];

// Menú superior (en móvil se despliega con un botón)
export default function Header() {
  const { pathname } = useLocation();
  const [menuAbierto, setMenuAbierto] = useState(false);

  // En móvil, cierra el menú cada vez que cambia la página
  useEffect(() => {
    setMenuAbierto(false);
  }, [pathname]);

  const links = ENLACES.map(({ to, texto }) => (
    <NavItem key={to} to={to} end={to === '/'}>
      {texto}
    </NavItem>
  ));

  return (
    <header className="sticky top-0 z-30 bg-lt-madera shadow-md">
      <nav className="container-app" aria-label="Navegación principal">
        <div className="flex h-16 items-center justify-between">
          <Logo />
          <div className="hidden items-center gap-1 md:flex">{links}</div>
          <button
            type="button"
            className="btn btn-sm border border-white/30 text-white md:hidden"
            aria-expanded={menuAbierto}
            aria-controls="menu-movil"
            aria-label="Abrir menú de navegación"
            onClick={() => setMenuAbierto((abierto) => !abierto)}
          >
            <span aria-hidden="true" className="text-xl leading-none">☰</span>
          </button>
        </div>

        {menuAbierto && (
          <div id="menu-movil" className="flex flex-col gap-1 pb-3 md:hidden">
            {links}
          </div>
        )}
      </nav>
    </header>
  );
}
