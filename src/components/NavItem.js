import { NavLink } from 'react-router-dom';

// Enlace de navegación que resalta la ruta activa
export default function NavItem({ to, end, className = 'nav-link', activeClassName = 'nav-link-active', children }) {
  return (
    <NavLink to={to} end={end} className={({ isActive }) => `${className} ${isActive ? activeClassName : ''}`}>
      {children}
    </NavLink>
  );
}
