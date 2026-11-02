import { useEffect } from 'react';
import { Link } from 'react-router';
import { buscarProducto } from '../data/productos.js';
import { useTienda } from '../estado/Tienda.jsx';
import TarjetaProducto from '../componentes/TarjetaProducto.jsx';

export default function Favoritos() {
  const { favoritos } = useTienda();
  useEffect(() => { document.title = 'Favoritos | Traste (demo)'; }, []);
  return (
    <div className="pagina">
      <h1>Favoritos</h1>
      <h2 className="sr">Productos guardados</h2>
      {favoritos.length ? (
        <div className="rejilla">{favoritos.map((id) => buscarProducto(id)).filter(Boolean).map((p) => <TarjetaProducto key={p.id} p={p} />)}</div>
      ) : (
        <div className="vacio">
          <p>Todavía no has guardado nada. Toca "Guardar" en cualquier instrumento.</p>
          <Link className="boton" to="/catalogo">Ver el catálogo</Link>
        </div>
      )}
    </div>
  );
}
