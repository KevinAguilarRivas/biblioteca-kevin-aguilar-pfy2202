import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Loader from '../components/Loader';

// Páginas con carga diferida (lazy loading)
const Inicio = lazy(() => import('../pages/Inicio'));
const Libros = lazy(() => import('../pages/Libros'));
const LibroDetalle = lazy(() => import('../pages/LibroDetalle'));
const Usuarios = lazy(() => import('../pages/Usuarios'));
const UsuarioDetalle = lazy(() => import('../pages/UsuarioDetalle'));
const NotFound = lazy(() => import('../pages/NotFound'));

// Sin login: se entra directo a la página principal
export default function AppRoutes() {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Inicio />} />

          <Route path="libros">
            <Route index element={<Libros />} />
            <Route path=":isbn" element={<LibroDetalle />} />
          </Route>

          <Route path="usuarios">
            <Route index element={<Usuarios />} />
            <Route path=":usuarioId" element={<UsuarioDetalle />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
