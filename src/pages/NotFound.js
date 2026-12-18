import Button from '../components/Button';

export default function NotFound() {
  return (
    <section className="section">
      <div className="container-app">
        <div className="panel mx-auto max-w-md text-center">
          <p className="font-display text-6xl font-extrabold text-lt-ladrillo">404</p>
          <p className="mt-2 text-lt-suave">La página que buscas no existe.</p>
          <Button to="/" className="mt-6">Volver al inicio</Button>
        </div>
      </div>
    </section>
  );
}
