// Reglas de compra: funciones puras para poder probarlas sin interfaz.
export const ENVIOS = {
  estandar: { nombre: 'Estándar, 3 a 5 días hábiles', precio: 18000 },
  express: { nombre: 'Express, 1 a 2 días hábiles', precio: 35000 },
};
export const ENVIO_GRATIS_DESDE = 1000000;
export const CUPONES = { DEMO10: 0.1 };

export function agregar(lineas, id, cantidad, stock) {
  const actual = lineas.find((l) => l.id === id)?.cantidad ?? 0;
  const nueva = Math.min(actual + cantidad, stock);
  if (nueva <= 0) return lineas.filter((l) => l.id !== id);
  return actual ? lineas.map((l) => (l.id === id ? { ...l, cantidad: nueva } : l)) : [...lineas, { id, cantidad: nueva }];
}

export function fijar(lineas, id, cantidad, stock) {
  const nueva = Math.min(cantidad, stock);
  if (nueva <= 0) return lineas.filter((l) => l.id !== id);
  return lineas.map((l) => (l.id === id ? { ...l, cantidad: nueva } : l));
}

export function validarCupon(codigo) {
  const c = codigo.trim().toUpperCase();
  return CUPONES[c] ? c : null;
}

export function calcularTotales(lineas, precios, { cupon = null, envio = 'estandar' } = {}) {
  const subtotal = lineas.reduce((s, l) => s + (precios[l.id] ?? 0) * l.cantidad, 0);
  const descuento = Math.round(subtotal * (CUPONES[cupon] ?? 0));
  const base = subtotal - descuento;
  const costoEnvio = !lineas.length ? 0 : envio === 'estandar' && base >= ENVIO_GRATIS_DESDE ? 0 : ENVIOS[envio].precio;
  return { subtotal, descuento, envio: costoEnvio, total: base + costoEnvio };
}

// Estado simulado del pedido según el tiempo transcurrido.
export const ETAPAS = ['Recibido', 'Preparando', 'Enviado', 'Entregado'];
const TIEMPOS = [0, 30, 120, 300];
export function etapaPedido(pedido, ahora = Date.now()) {
  if (pedido.cancelado) return -1;
  const s = (ahora - pedido.fecha) / 1000;
  return TIEMPOS.reduce((e, t, i) => (s >= t ? i : e), 0);
}
