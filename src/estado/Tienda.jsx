import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useReducer, useRef, useState } from 'react';
import { buscarProducto, productos } from '../data/productos.js';
import { agregar, calcularTotales, etapaPedido, fijar } from '../lib/carrito.js';

const CLAVE = 'traste-demo-v1';
export const CUENTA_DEMO = { correo: 'demo@traste.demo', clave: 'traste123', nombre: 'Cuenta Demo' };

async function huella(texto) {
  const datos = new TextEncoder().encode(`traste:${texto}`);
  const hash = await crypto.subtle.digest('SHA-256', datos);
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

const inicial = {
  carrito: [], favoritos: [], usuarios: [], sesion: null, pedidos: [], vendidos: {}, resenas: {}, cupon: null,
};

function cargar() {
  if (typeof window === 'undefined') return inicial;
  try {
    return { ...inicial, ...JSON.parse(localStorage.getItem(CLAVE) ?? '{}') };
  } catch {
    return inicial;
  }
}

const stockDe = (e, id) => (buscarProducto(id)?.stock ?? 0) - (e.vendidos[id] ?? 0);

function reductor(e, a) {
  switch (a.tipo) {
    case 'reemplazar': return a.estado;
    case 'agregar': return { ...e, carrito: agregar(e.carrito, a.id, a.cantidad, stockDe(e, a.id)) };
    case 'fijar': return { ...e, carrito: fijar(e.carrito, a.id, a.cantidad, stockDe(e, a.id)) };
    case 'vaciar': return { ...e, carrito: [], cupon: null };
    case 'cupon': return { ...e, cupon: a.cupon };
    case 'favorito':
      return { ...e, favoritos: e.favoritos.includes(a.id) ? e.favoritos.filter((x) => x !== a.id) : [...e.favoritos, a.id] };
    case 'registrar': return { ...e, usuarios: [...e.usuarios, a.usuario], sesion: a.usuario.correo };
    case 'entrar': return { ...e, sesion: a.correo };
    case 'salir': return { ...e, sesion: null };
    case 'perfil':
      return { ...e, usuarios: e.usuarios.map((u) => (u.correo === e.sesion ? { ...u, ...a.datos } : u)) };
    case 'pedido': {
      const vendidos = { ...e.vendidos };
      a.pedido.lineas.forEach((l) => { vendidos[l.id] = (vendidos[l.id] ?? 0) + l.cantidad; });
      return { ...e, pedidos: [a.pedido, ...e.pedidos], vendidos, carrito: [], cupon: null };
    }
    case 'cancelar': {
      const pedido = e.pedidos.find((p) => p.id === a.id);
      if (!pedido || pedido.cancelado || etapaPedido(pedido) >= 2) return e;
      const vendidos = { ...e.vendidos };
      pedido.lineas.forEach((l) => { vendidos[l.id] = Math.max(0, (vendidos[l.id] ?? 0) - l.cantidad); });
      return { ...e, vendidos, pedidos: e.pedidos.map((p) => (p.id === a.id ? { ...p, cancelado: true } : p)) };
    }
    case 'resena': {
      const lista = e.resenas[a.id] ?? [];
      return { ...e, resenas: { ...e.resenas, [a.id]: [a.resena, ...lista.filter((r) => r.correo !== a.resena.correo)] } };
    }
    default: return e;
  }
}

const Ctx = createContext(null);
export const useTienda = () => useContext(Ctx);

export const precios = Object.fromEntries(productos.map((p) => [p.id, p.precio]));

// Con HTML prerenderizado, el primer render usa el estado vacío del servidor
// para hidratar sin discrepancias, y lo guardado se carga antes de pintar.
export function TiendaProvider({ children, hidratar = false }) {
  const [estado, despachar] = useReducer(reductor, undefined, hidratar ? () => inicial : cargar);
  const [avisos, setAvisos] = useState([]);
  const siguiente = useRef(0);
  const cargado = useRef(!hidratar);

  useLayoutEffect(() => {
    if (cargado.current) return;
    cargado.current = true;
    despachar({ tipo: 'reemplazar', estado: cargar() });
  }, []);

  useEffect(() => {
    // Nunca se guarda el estado vacío de la hidratación encima de lo guardado.
    if (!cargado.current || estado === inicial) return;
    try { localStorage.setItem(CLAVE, JSON.stringify(estado)); } catch {}
  }, [estado]);

  const avisar = useCallback((texto) => {
    const id = ++siguiente.current;
    setAvisos((l) => [...l, { id, texto }]);
    setTimeout(() => setAvisos((l) => l.filter((a) => a.id !== id)), 3200);
  }, []);

  const valor = useMemo(() => {
    const usuario = estado.usuarios.find((u) => u.correo === estado.sesion)
      ?? (estado.sesion === CUENTA_DEMO.correo ? { correo: CUENTA_DEMO.correo, nombre: CUENTA_DEMO.nombre } : null);
    return {
      ...estado,
      usuario,
      avisos,
      avisar,
      despachar,
      stock: (id) => stockDe(estado, id),
      unidades: estado.carrito.reduce((s, l) => s + l.cantidad, 0),
      totales: (envio) => calcularTotales(estado.carrito, precios, { cupon: estado.cupon, envio }),
      async entrar(correo, clave) {
        const c = correo.trim().toLowerCase();
        if (c === CUENTA_DEMO.correo && clave === CUENTA_DEMO.clave) {
          despachar({ tipo: 'entrar', correo: c });
          return true;
        }
        const u = estado.usuarios.find((x) => x.correo === c);
        if (u && u.huella === (await huella(clave))) {
          despachar({ tipo: 'entrar', correo: c });
          return true;
        }
        return false;
      },
      async registrar({ nombre, correo, clave }) {
        const c = correo.trim().toLowerCase();
        if (c === CUENTA_DEMO.correo || estado.usuarios.some((u) => u.correo === c)) return false;
        despachar({ tipo: 'registrar', usuario: { nombre: nombre.trim(), correo: c, huella: await huella(clave) } });
        return true;
      },
    };
  }, [estado, avisos, avisar]);

  return <Ctx.Provider value={valor}>{children}</Ctx.Provider>;
}
