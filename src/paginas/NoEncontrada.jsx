import { Link } from 'react-router';

export default function NoEncontrada() {
  return (
    <div className="pagina">
      <h1>Esta cuerda no existe</h1>
      <div className="vacio">
        <p>La página que buscas no está aquí.</p>
        <Link className="boton" to="/catalogo">Ir al catálogo</Link>
      </div>
    </div>
  );
}
