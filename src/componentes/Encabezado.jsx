import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import { useTienda } from '../estado/Tienda.jsx';

export default function Encabezado({ abrirCarrito }) {
  const { unidades, usuario, favoritos, despachar, avisar } = useTienda();
  const [q, setQ] = useState('');
  const ir = useNavigate();

  function buscar(e) {
    e.preventDefault();
    ir(q.trim() ? `/catalogo?q=${encodeURIComponent(q.trim())}` : '/catalogo');
  }

  return (
    <header className="encabezado">
      <nav aria-label="Principal" className="nav-principal">
        <NavLink to="/catalogo">Catálogo</NavLink>
        <NavLink to="/afinador">Afinador</NavLink>
        <form className="buscador" role="search" onSubmit={buscar}>
          <label className="sr" htmlFor="buscar">Buscar instrumentos</label>
          <input id="buscar" type="search" placeholder="Buscar" value={q} onChange={(e) => setQ(e.target.value)} />
        </form>
      </nav>
      <Link className="marca" to="/" aria-label="Traste, inicio">Traste</Link>
      <div className="acciones-encabezado">
        <NavLink to="/favoritos">Favoritos{favoritos.length ? ` (${favoritos.length})` : ''}</NavLink>
        {usuario ? (
          <>
            <NavLink to="/pedidos">Pedidos</NavLink>
            <NavLink to="/cuenta">Cuenta</NavLink>
            <button type="button" className="enlace-boton" onClick={() => { despachar({ tipo: 'salir' }); avisar('Cerraste sesión.'); ir('/'); }}>Salir</button>
          </>
        ) : <NavLink to="/entrar">Entrar</NavLink>}
        <button type="button" className="carrito-boton" onClick={abrirCarrito}>Carrito ({unidades})</button>
      </div>
    </header>
  );
}
