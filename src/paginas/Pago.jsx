import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { buscarProducto } from '../data/productos.js';
import { useTienda } from '../estado/Tienda.jsx';
import { dinero } from '../lib/dinero.js';
import { ENVIOS } from '../lib/carrito.js';
import { esTarjetaPrueba, luhn, TARJETA_PRUEBA, vencimientoValido } from '../lib/tarjeta.js';

const PASOS = ['Dirección', 'Envío', 'Pago'];
const CIUDADES = ['Medellín', 'Bogotá', 'Cali', 'Barranquilla', 'Otra ciudad'];

export default function Pago() {
  const { carrito, usuario, totales, despachar, avisar, cupon, stock } = useTienda();
  const [paso, setPaso] = useState(0);
  const [dir, setDir] = useState({ nombre: usuario?.nombre ?? '', direccion: usuario?.direccion ?? '', ciudad: usuario?.ciudad ?? 'Medellín', telefono: usuario?.telefono ?? '' });
  const [envio, setEnvio] = useState('estandar');
  const [tarjeta, setTarjeta] = useState({ numero: '', vence: '', cvv: '' });
  const [errores, setErrores] = useState({});
  const [procesando, setProcesando] = useState(false);
  const ir = useNavigate();
  const t = totales(envio);

  useEffect(() => { document.title = 'Pagar | Traste (demo)'; }, []);

  if (!carrito.length && !procesando) {
    return (
      <div className="pagina">
        <h1>Pagar</h1>
        <div className="vacio"><p>Tu carrito está vacío.</p><Link className="boton" to="/catalogo">Ver el catálogo</Link></div>
      </div>
    );
  }

  function validarDireccion() {
    const n = {};
    if (dir.nombre.trim().length < 2) n.nombre = 'Escribe quién recibe el pedido.';
    if (dir.direccion.trim().length < 6) n.direccion = 'Escribe la dirección completa.';
    if (!/^[\d\s+()-]{7,}$/.test(dir.telefono)) n.telefono = 'Escribe un teléfono de al menos 7 dígitos.';
    setErrores(n);
    return !Object.keys(n).length;
  }

  function validarTarjeta() {
    const n = {};
    if (!luhn(tarjeta.numero)) n.numero = 'Ese número de tarjeta no es válido.';
    else if (!esTarjetaPrueba(tarjeta.numero)) n.numero = `Esto es una simulación: usa la tarjeta de prueba ${TARJETA_PRUEBA}.`;
    if (!vencimientoValido(tarjeta.vence)) n.vence = 'Usa el formato MM/AA con una fecha futura.';
    if (!/^\d{3}$/.test(tarjeta.cvv)) n.cvv = 'Escribe 3 dígitos.';
    setErrores(n);
    return !Object.keys(n).length;
  }

  function pagar(e) {
    e.preventDefault();
    if (!validarTarjeta()) return;
    const sinStock = carrito.find((l) => l.cantidad > stock(l.id));
    if (sinStock) { setErrores({ general: `Ya no hay suficientes unidades de ${buscarProducto(sinStock.id).nombre}. Ajusta tu carrito.` }); return; }
    setProcesando(true);
    const id = `TR-${Date.now().toString(36).toUpperCase()}`;
    setTimeout(() => {
      despachar({
        tipo: 'pedido',
        pedido: {
          id, fecha: Date.now(), correo: usuario.correo, lineas: carrito.map((l) => ({ ...l, precio: buscarProducto(l.id).precio })),
          direccion: dir, envio, cupon, totales: t, tarjeta: tarjeta.numero.replace(/\D/g, '').slice(-4),
        },
      });
      avisar('Pedido confirmado. Pago simulado: no se cobró nada.');
      ir(`/pedidos/${id}`, { replace: true });
    }, 900);
  }

  const err = (k) => (errores[k] ? <span className="error" id={`e-${k}`}>{errores[k]}</span> : null);
  const inv = (k) => ({ 'aria-invalid': Boolean(errores[k]), 'aria-describedby': errores[k] ? `e-${k}` : undefined });

  return (
    <div className="pagina pago">
      <h1>Pagar</h1>
      <ol className="pasos">
        {PASOS.map((nombre, i) => <li key={nombre} aria-current={i === paso ? 'step' : undefined} className={i < paso ? 'hecho' : ''}>{i + 1}. {nombre}</li>)}
      </ol>
      <div className="pago-cuerpo">
        <div>
          {paso === 0 && (
            <form className="formulario" noValidate onSubmit={(e) => { e.preventDefault(); if (validarDireccion()) { setPaso(1); } }}>
              <h2>¿A dónde lo enviamos?</h2>
              <label>Quién recibe<input autoComplete="name" value={dir.nombre} onChange={(e) => setDir({ ...dir, nombre: e.target.value })} {...inv('nombre')} />{err('nombre')}</label>
              <label>Dirección<input autoComplete="street-address" value={dir.direccion} onChange={(e) => setDir({ ...dir, direccion: e.target.value })} {...inv('direccion')} />{err('direccion')}</label>
              <label>Ciudad<select value={dir.ciudad} onChange={(e) => setDir({ ...dir, ciudad: e.target.value })}>{CIUDADES.map((c) => <option key={c}>{c}</option>)}</select></label>
              <label>Teléfono<input type="tel" autoComplete="tel" value={dir.telefono} onChange={(e) => setDir({ ...dir, telefono: e.target.value })} {...inv('telefono')} />{err('telefono')}</label>
              <button type="submit" className="boton">Continuar al envío</button>
            </form>
          )}
          {paso === 1 && (
            <form className="formulario" onSubmit={(e) => { e.preventDefault(); setErrores({}); setPaso(2); }}>
              <h2>¿Cómo lo enviamos?</h2>
              <fieldset className="opciones">
                <legend className="sr">Método de envío</legend>
                {Object.entries(ENVIOS).map(([id, op]) => {
                  const costo = totales(id).envio;
                  return (
                    <label key={id} className="opcion">
                      <input type="radio" name="envio" checked={envio === id} onChange={() => setEnvio(id)} />
                      <span>{op.nombre}</span>
                      <strong>{costo ? dinero(costo) : 'Gratis'}</strong>
                    </label>
                  );
                })}
              </fieldset>
              <div className="fila-botones">
                <button type="button" className="boton boton-secundario" onClick={() => setPaso(0)}>Volver</button>
                <button type="submit" className="boton">Continuar al pago</button>
              </div>
            </form>
          )}
          {paso === 2 && (
            <form className="formulario" noValidate onSubmit={pagar}>
              <h2>Pago de prueba</h2>
              <p className="nota-demo">No escribas una tarjeta real. Usa <button type="button" className="boton-texto" onClick={() => setTarjeta({ numero: TARJETA_PRUEBA, vence: '12/30', cvv: '123' })}>la tarjeta de prueba {TARJETA_PRUEBA}</button>; el pago es simulado y no se cobra nada.</p>
              <label>Número de tarjeta<input inputMode="numeric" autoComplete="off" value={tarjeta.numero} onChange={(e) => setTarjeta({ ...tarjeta, numero: e.target.value })} {...inv('numero')} />{err('numero')}</label>
              <div className="fila-campos">
                <label>Vence (MM/AA)<input inputMode="numeric" autoComplete="off" value={tarjeta.vence} onChange={(e) => setTarjeta({ ...tarjeta, vence: e.target.value })} {...inv('vence')} />{err('vence')}</label>
                <label>CVV<input inputMode="numeric" autoComplete="off" maxLength="3" value={tarjeta.cvv} onChange={(e) => setTarjeta({ ...tarjeta, cvv: e.target.value })} {...inv('cvv')} />{err('cvv')}</label>
              </div>
              {errores.general && <p className="error" role="alert">{errores.general}</p>}
              <div className="fila-botones">
                <button type="button" className="boton boton-secundario" disabled={procesando} onClick={() => setPaso(1)}>Volver</button>
                <button type="submit" className="boton" disabled={procesando}>{procesando ? 'Procesando…' : `Pagar ${dinero(t.total)}`}</button>
              </div>
            </form>
          )}
        </div>
        <aside className="resumen" aria-label="Resumen del pedido">
          <h2>Tu pedido</h2>
          <ul>
            {carrito.map((l) => {
              const p = buscarProducto(l.id);
              return <li key={l.id}><span>{l.cantidad} × {p.nombre}</span><span>{dinero(p.precio * l.cantidad)}</span></li>;
            })}
          </ul>
          <dl className="totales">
            <div><dt>Subtotal</dt><dd>{dinero(t.subtotal)}</dd></div>
            {t.descuento > 0 && <div><dt>Descuento ({cupon})</dt><dd>−{dinero(t.descuento)}</dd></div>}
            <div><dt>Envío</dt><dd>{t.envio ? dinero(t.envio) : 'Gratis'}</dd></div>
            <div className="total"><dt>Total</dt><dd>{dinero(t.total)}</dd></div>
          </dl>
        </aside>
      </div>
    </div>
  );
}
