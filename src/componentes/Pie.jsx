import { Link } from 'react-router';

export default function Pie() {
  return (
    <footer className="pie">
      <p className="pie-marca">Traste</p>
      <p>Una tienda ficticia construida con React para demostrar compras completas de principio a fin. Nada de lo que hagas aquí sale de tu navegador.</p>
      <nav aria-label="Pie" className="pie-nav">
        <Link to="/catalogo">Catálogo</Link>
        <Link to="/afinador">Afinador</Link>
        <Link to="/creditos">Créditos de fotos</Link>
      </nav>
    </footer>
  );
}
