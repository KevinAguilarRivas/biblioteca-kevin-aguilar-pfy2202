import Logo from './Logo';
import NavItem from './NavItem';
import { ENLACES } from './Header';

// Pie de página con el menú inferior
export default function Footer() {
  return (
    <footer className="mt-8 bg-lt-madera pb-6 pt-10 text-amber-100/80">
      <div className="container-app">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-8">
            <Logo />
            <p className="mt-3 max-w-[60ch]">
              Sistema de consulta de préstamos y disponibilidad de copias de la biblioteca. Proyecto académico de
              Desarrollo Frontend II (PFY2202) — Duoc UC.
            </p>
          </div>
          <nav className="md:col-span-4" aria-label="Menú inferior">
            <h2 className="mb-3 font-sans text-sm uppercase tracking-[0.12em] text-white">Explora</h2>
            <ul className="grid gap-1">
              {ENLACES.map(({ to, texto }) => (
                <li key={to}>
                  <NavItem to={to} end={to === '/'} className="hover:text-white" activeClassName="text-white">
                    {texto}
                  </NavItem>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <hr className="my-6 border-white/15" />
        <p className="text-center text-sm">© {new Date().getFullYear()} Lecturas para Todos · Kevin Aguilar</p>
      </div>
    </footer>
  );
}
