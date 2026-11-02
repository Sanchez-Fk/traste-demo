import { Link } from 'react-router';
import { categorias } from '../data/productos.js';
import { dinero } from '../lib/dinero.js';
import { fotoProducto } from '../lib/foto.js';
import { rasgar } from '../lib/sonido.js';
import { useTienda } from '../estado/Tienda.jsx';

export default function TarjetaProducto({ p, prioridad = false, sizes = '(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 30vw' }) {
  const { favoritos, despachar, avisar, stock } = useTienda();
  const quedan = stock(p.id);
  const es = favoritos.includes(p.id);
  return (
    <article className="tarjeta">
      <Link to={`/producto/${p.id}`} className="tarjeta-foto" aria-hidden="true" tabIndex={-1}>
        <img {...fotoProducto(p.foto, sizes)} alt="" loading={prioridad ? 'eager' : 'lazy'} fetchPriority={prioridad ? 'high' : undefined} decoding="async" style={{ objectPosition: p.enfoque }} />
      </Link>
      <div className="tarjeta-cuerpo">
        <p className="tarjeta-cat">{categorias.find((c) => c.id === p.categoria).nombre}</p>
        <h3><Link to={`/producto/${p.id}`}>{p.nombre}</Link></h3>
        <p className="precio">{dinero(p.precio)}</p>
        {quedan <= 0 ? <p className="agotado">Agotado</p> : quedan <= 3 ? <p className="pocos">Quedan {quedan}</p> : null}
        <div className="tarjeta-acciones">
          {p.sonido && <button type="button" className="boton-texto" onClick={() => rasgar(p.sonido)} aria-label={`Escuchar una aproximación de ${p.nombre}`}>Escuchar</button>}
          <button type="button" className="boton-texto" aria-pressed={es} onClick={() => { despachar({ tipo: 'favorito', id: p.id }); avisar(es ? 'Quitado de favoritos.' : 'Guardado en favoritos.'); }}>
            {es ? 'Guardado' : 'Guardar'}
          </button>
        </div>
      </div>
    </article>
  );
}
