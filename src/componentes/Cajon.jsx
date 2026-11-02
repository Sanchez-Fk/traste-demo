import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { buscarProducto } from '../data/productos.js';
import { useTienda } from '../estado/Tienda.jsx';
import { dinero } from '../lib/dinero.js';
import { ENVIO_GRATIS_DESDE, validarCupon } from '../lib/carrito.js';

export default function Cajon({ abierto, cerrar }) {
  const { carrito, despachar, totales, cupon, stock, avisar } = useTienda();
  const dialogo = useRef(null);
  const [codigo, setCodigo] = useState('');
  const [error, setError] = useState('');
  const t = totales('estandar');

  useEffect(() => {
    const d = dialogo.current;
    if (abierto && !d.open) d.showModal();
    if (!abierto && d.open) d.close();
  }, [abierto]);

  function aplicar(e) {
    e.preventDefault();
    const c = validarCupon(codigo);
    if (!c) { setError('Ese cupón no existe. Prueba con DEMO10.'); return; }
    setError('');
    setCodigo('');
    despachar({ tipo: 'cupon', cupon: c });
    avisar('Cupón aplicado.');
  }

  return (
    <dialog ref={dialogo} className="cajon" aria-label="Carrito" onClose={cerrar} onClick={(e) => { if (e.target === dialogo.current) cerrar(); }}>
      <div className="cajon-interior">
        <div className="cajon-cabeza">
          <h2>Tu carrito</h2>
          <button type="button" className="boton-texto" onClick={cerrar}>Cerrar</button>
        </div>
        {!carrito.length ? (
          <div className="vacio">
            <p>Tu carrito está vacío.</p>
            <Link className="boton" to="/catalogo" onClick={cerrar}>Ver el catálogo</Link>
          </div>
        ) : (
          <>
            <ul className="lineas">
              {carrito.map((l) => {
                const p = buscarProducto(l.id);
                return (
                  <li key={l.id}>
                    <img src={`/img/${p.foto}.webp`} alt="" style={{ objectPosition: p.enfoque }} />
                    <div>
                      <Link to={`/producto/${p.id}`} onClick={cerrar}>{p.nombre}</Link>
                      <p>{dinero(p.precio * l.cantidad)}</p>
                      <div className="cantidad">
                        <button type="button" aria-label={`Quitar una unidad de ${p.nombre}`} onClick={() => despachar({ tipo: 'fijar', id: l.id, cantidad: l.cantidad - 1 })}>−</button>
                        <output aria-label="Cantidad">{l.cantidad}</output>
                        <button type="button" aria-label={`Añadir una unidad de ${p.nombre}`} disabled={l.cantidad >= stock(l.id)} onClick={() => despachar({ tipo: 'fijar', id: l.id, cantidad: l.cantidad + 1 })}>+</button>
                        <button type="button" className="boton-texto" onClick={() => despachar({ tipo: 'fijar', id: l.id, cantidad: 0 })}>Quitar</button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <form className="cupon" onSubmit={aplicar}>
              <label htmlFor="cupon">Cupón</label>
              <div>
                <input id="cupon" value={codigo} onChange={(e) => setCodigo(e.target.value)} placeholder="DEMO10" aria-invalid={Boolean(error)} aria-describedby={error ? 'cupon-error' : undefined} />
                <button type="submit" className="boton boton-secundario">Aplicar</button>
              </div>
              {error && <p className="error" id="cupon-error">{error}</p>}
              {cupon && <p className="ok">Cupón {cupon} aplicado. <button type="button" className="boton-texto" onClick={() => despachar({ tipo: 'cupon', cupon: null })}>Quitar</button></p>}
            </form>
            <dl className="totales">
              <div><dt>Subtotal</dt><dd>{dinero(t.subtotal)}</dd></div>
              {t.descuento > 0 && <div><dt>Descuento</dt><dd>−{dinero(t.descuento)}</dd></div>}
              <div><dt>Envío estándar</dt><dd>{t.envio ? dinero(t.envio) : 'Gratis'}</dd></div>
              <div className="total"><dt>Total</dt><dd>{dinero(t.total)}</dd></div>
            </dl>
            {t.envio > 0 && <p className="nota">Envío estándar gratis desde {dinero(ENVIO_GRATIS_DESDE)}.</p>}
            <Link className="boton boton-ancho" to="/pago" onClick={cerrar}>Ir a pagar</Link>
          </>
        )}
      </div>
    </dialog>
  );
}
