import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { buscarProducto } from '../data/productos.js';
import { useTienda } from '../estado/Tienda.jsx';
import { dinero } from '../lib/dinero.js';
import { ETAPAS, etapaPedido } from '../lib/carrito.js';

const fecha = (n) => new Intl.DateTimeFormat('es-CO', { dateStyle: 'medium', timeStyle: 'short' }).format(n);

// Vuelve a pintar para que el estado simulado avance solo.
function useTic() {
  const [, setT] = useState(0);
  useEffect(() => {
    const i = setInterval(() => setT((n) => n + 1), 5000);
    return () => clearInterval(i);
  }, []);
}

const nombreEtapa = (p) => (p.cancelado ? 'Cancelado' : ETAPAS[etapaPedido(p)]);

export function Pedidos() {
  const { pedidos, usuario } = useTienda();
  useTic();
  useEffect(() => { document.title = 'Mis pedidos | Traste (demo)'; }, []);
  const mios = pedidos.filter((p) => p.correo === usuario.correo);
  return (
    <div className="pagina">
      <h1>Mis pedidos</h1>
      {mios.length ? (
        <ul className="lista-pedidos">
          {mios.map((p) => (
            <li key={p.id}>
              <Link to={`/pedidos/${p.id}`}>{p.id}</Link>
              <span>{fecha(p.fecha)}</span>
              <span>{nombreEtapa(p)}</span>
              <strong>{dinero(p.totales.total)}</strong>
            </li>
          ))}
        </ul>
      ) : (
        <div className="vacio"><p>Aún no has hecho ningún pedido.</p><Link className="boton" to="/catalogo">Ver el catálogo</Link></div>
      )}
    </div>
  );
}

export function Pedido() {
  const { id } = useParams();
  const { pedidos, usuario, despachar, avisar } = useTienda();
  useTic();
  const p = pedidos.find((x) => x.id === id && x.correo === usuario.correo);
  useEffect(() => { document.title = `Pedido ${id} | Traste (demo)`; }, [id]);

  if (!p) {
    return <div className="pagina"><h1>No encontramos ese pedido</h1><div className="vacio"><Link className="boton" to="/pedidos">Ver mis pedidos</Link></div></div>;
  }
  const etapa = etapaPedido(p);

  return (
    <div className="pagina pedido">
      <nav className="migas" aria-label="Ruta"><Link to="/pedidos">Mis pedidos</Link> / {p.id}</nav>
      <h1>Pedido {p.id}</h1>
      <p>{fecha(p.fecha)}</p>
      <p>Pago simulado con la tarjeta terminada en {p.tarjeta}: no se cobró nada.</p>
      {p.cancelado ? <p className="agotado">Este pedido fue cancelado y sus unidades volvieron a estar disponibles.</p> : (
        <ol className="etapas" aria-label="Estado del pedido">
          {ETAPAS.map((e, i) => <li key={e} className={i <= etapa ? 'hecho' : ''} aria-current={i === etapa ? 'step' : undefined}>{e}</li>)}
        </ol>
      )}
      {!p.cancelado && etapa < 3 && <p className="nota">El estado avanza solo para la demostración: en unos minutos llega a "Entregado".</p>}
      <div className="pedido-cuerpo">
        <section>
          <h2>Productos</h2>
          <ul className="lineas-pedido">
            {p.lineas.map((l) => {
              const prod = buscarProducto(l.id);
              return <li key={l.id}><Link to={`/producto/${l.id}`}>{l.cantidad} × {prod?.nombre ?? l.id}</Link><span>{dinero(l.precio * l.cantidad)}</span></li>;
            })}
          </ul>
          <dl className="totales">
            <div><dt>Subtotal</dt><dd>{dinero(p.totales.subtotal)}</dd></div>
            {p.totales.descuento > 0 && <div><dt>Descuento ({p.cupon})</dt><dd>−{dinero(p.totales.descuento)}</dd></div>}
            <div><dt>Envío</dt><dd>{p.totales.envio ? dinero(p.totales.envio) : 'Gratis'}</dd></div>
            <div className="total"><dt>Total</dt><dd>{dinero(p.totales.total)}</dd></div>
          </dl>
        </section>
        <section>
          <h2>Entrega</h2>
          <p>{p.direccion.nombre}<br />{p.direccion.direccion}<br />{p.direccion.ciudad}<br />{p.direccion.telefono}</p>
          {!p.cancelado && etapa < 2 && (
            <button type="button" className="boton boton-secundario" onClick={() => { despachar({ tipo: 'cancelar', id: p.id }); avisar('Pedido cancelado.'); }}>Cancelar pedido</button>
          )}
        </section>
      </div>
    </div>
  );
}
