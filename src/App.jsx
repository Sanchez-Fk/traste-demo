import { useEffect, useRef, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router';
import { useTienda } from './estado/Tienda.jsx';
import Encabezado from './componentes/Encabezado.jsx';
import Pie from './componentes/Pie.jsx';
import Cajon from './componentes/Cajon.jsx';
import Inicio from './paginas/Inicio.jsx';
import Catalogo from './paginas/Catalogo.jsx';
import Producto from './paginas/Producto.jsx';
import Favoritos from './paginas/Favoritos.jsx';
import { Entrar, Registro } from './paginas/Acceso.jsx';
import Pago from './paginas/Pago.jsx';
import { Pedidos, Pedido } from './paginas/Pedidos.jsx';
import Cuenta from './paginas/Cuenta.jsx';
import Afinador from './paginas/Afinador.jsx';
import Creditos from './paginas/Creditos.jsx';
import NoEncontrada from './paginas/NoEncontrada.jsx';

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
        <div className="escena" key={lugar.pathname}>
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
