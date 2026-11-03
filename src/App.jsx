import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router';
import { useTienda } from './estado/Tienda.jsx';
import Encabezado from './componentes/Encabezado.jsx';
import Pie from './componentes/Pie.jsx';
import Cajon from './componentes/Cajon.jsx';
import Inicio from './paginas/Inicio.jsx';
import Catalogo from './paginas/Catalogo.jsx';

const Producto = lazy(() => import('./paginas/Producto.jsx'));
const Favoritos = lazy(() => import('./paginas/Favoritos.jsx'));
const Entrar = lazy(() => import('./paginas/Acceso.jsx').then((m) => ({ default: m.Entrar })));
const Registro = lazy(() => import('./paginas/Acceso.jsx').then((m) => ({ default: m.Registro })));
const Pago = lazy(() => import('./paginas/Pago.jsx'));
const Pedidos = lazy(() => import('./paginas/Pedidos.jsx').then((m) => ({ default: m.Pedidos })));
const Pedido = lazy(() => import('./paginas/Pedidos.jsx').then((m) => ({ default: m.Pedido })));
const Cuenta = lazy(() => import('./paginas/Cuenta.jsx'));
const Afinador = lazy(() => import('./paginas/Afinador.jsx'));
const Creditos = lazy(() => import('./paginas/Creditos.jsx'));
const NoEncontrada = lazy(() => import('./paginas/NoEncontrada.jsx'));

function Privada({ children }) {
  const { usuario } = useTienda();
  const lugar = useLocation();
  if (!usuario) return <Navigate to="/entrar" replace state={{ desde: lugar.pathname }} />;
  return children;
}

export default function App() {
  const lugar = useLocation();
  const { avisos } = useTienda();
  const [cajon, setCajon] = useState(false);
  const principal = useRef(null);
  const primera = useRef(true);

  useEffect(() => {
    primera.current = false;
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    setCajon(false);
  }, [lugar.pathname]);

  return (
    <>
      <a className="saltar" href="#principal">Saltar al contenido</a>
      <div className="demo-aviso">
        Proyecto de demostración de José Manuel Sánchez Marín. Tienda, precios y pagos ficticios.
      </div>
      <Encabezado abrirCarrito={() => setCajon(true)} />
      <main id="principal" ref={principal}>
        <div className={primera.current ? "escena quieta" : "escena"} key={lugar.pathname}>
        <Suspense fallback={<div className="pagina" aria-busy="true" />}>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/catalogo" element={<Catalogo />} />
          <Route path="/producto/:id" element={<Producto abrirCarrito={() => setCajon(true)} />} />
          <Route path="/favoritos" element={<Favoritos />} />
          <Route path="/entrar" element={<Entrar />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/pago" element={<Privada><Pago /></Privada>} />
          <Route path="/pedidos" element={<Privada><Pedidos /></Privada>} />
          <Route path="/pedidos/:id" element={<Privada><Pedido /></Privada>} />
          <Route path="/cuenta" element={<Privada><Cuenta /></Privada>} />
          <Route path="/afinador" element={<Afinador />} />
          <Route path="/creditos" element={<Creditos />} />
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
        </Suspense>
        </div>
      </main>
      <Pie />
      <Cajon abierto={cajon} cerrar={() => setCajon(false)} />
      <div className="avisos" role="status" aria-live="polite">
        {avisos.map((a) => <div className="aviso" key={a.id}>{a.texto}</div>)}
      </div>
    </>
  );
}
