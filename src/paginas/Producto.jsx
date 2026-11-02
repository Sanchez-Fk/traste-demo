import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { buscarProducto, categorias, productos } from '../data/productos.js';
import { useTienda } from '../estado/Tienda.jsx';
import { dinero } from '../lib/dinero.js';
import { fotoProducto } from '../lib/foto.js';
import { rasgar } from '../lib/sonido.js';
import TarjetaProducto from '../componentes/TarjetaProducto.jsx';
import NoEncontrada from './NoEncontrada.jsx';

export default function Producto({ abrirCarrito }) {
  const { id } = useParams();
  const p = buscarProducto(id);
  const { stock, despachar, avisar, favoritos, usuario, resenas, carrito } = useTienda();
  const [cantidad, setCantidad] = useState(1);
  const [estrellas, setEstrellas] = useState(5);
  const [texto, setTexto] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    setCantidad(1);
    if (p) document.title = `${p.nombre} | Traste (demo)`;
  }, [p]);

  if (!p) return <NoEncontrada />;

  const quedan = stock(p.id);
  const enCarrito = carrito.find((l) => l.id === p.id)?.cantidad ?? 0;
  const disponibles = quedan - enCarrito;
  const lista = resenas[p.id] ?? [];
  const media = lista.length ? lista.reduce((s, r) => s + r.estrellas, 0) / lista.length : 0;
  const parecidos = productos.filter((x) => x.categoria === p.categoria && x.id !== p.id).slice(0, 3);
  const es = favoritos.includes(p.id);

  function comprar() {
    despachar({ tipo: 'agregar', id: p.id, cantidad });
    avisar(`${p.nombre} está en tu carrito.`);
    abrirCarrito();
  }

  function opinar(e) {
    e.preventDefault();
    if (texto.trim().length < 10) { setError('Cuéntanos un poco más: escribe al menos 10 caracteres.'); return; }
    setError('');
    despachar({ tipo: 'resena', id: p.id, resena: { correo: usuario.correo, nombre: usuario.nombre, estrellas, texto: texto.trim(), fecha: Date.now() } });
    setTexto('');
    avisar('Gracias: publicamos tu reseña en este navegador.');
  }

  return (
    <div className="pagina">
      <nav className="migas" aria-label="Ruta">
        <Link to="/catalogo">Catálogo</Link> / <Link to={`/catalogo?cat=${p.categoria}`}>{categorias.find((c) => c.id === p.categoria).nombre}</Link>
      </nav>
      <div className="ficha">
        <img className="ficha-foto" {...fotoProducto(p.foto, '(max-width: 900px) 100vw, 55vw')} alt={p.nombre} fetchPriority="high" style={{ objectPosition: p.enfoque }} />
        <div>
          <h1>{p.nombre}</h1>
          <p className="ficha-precio">{dinero(p.precio)}</p>
          <p className="ficha-resumen">{p.resumen}</p>
          <dl className="specs">
            <div><dt>Nivel</dt><dd>{p.nivel}</dd></div>
            {Object.entries(p.specs).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
          {quedan <= 0 ? <p className="agotado">Agotado por ahora.</p> : (
            <>
              <p className="existencias">{disponibles > 0 ? `${disponibles} disponibles` : 'Ya tienes en tu carrito todas las unidades disponibles.'}</p>
              {disponibles > 0 && (
                <div className="comprar">
                  <label htmlFor="cantidad">Cantidad</label>
                  <select id="cantidad" value={Math.min(cantidad, disponibles)} onChange={(e) => setCantidad(Number(e.target.value))}>
                    {Array.from({ length: Math.min(disponibles, 10) }, (_, i) => <option key={i + 1}>{i + 1}</option>)}
                  </select>
                  <button type="button" className="boton" onClick={comprar}>Añadir al carrito</button>
                </div>
              )}
            </>
          )}
          <div className="ficha-extra">
            {p.sonido && <button type="button" className="boton boton-secundario" onClick={() => rasgar(p.sonido)}>Escuchar una aproximación</button>}
            <button type="button" className="boton boton-secundario" aria-pressed={es} onClick={() => despachar({ tipo: 'favorito', id: p.id })}>{es ? 'Quitar de favoritos' : 'Guardar en favoritos'}</button>
          </div>
          {p.sonido && <p className="nota">El sonido es una síntesis generada en tu navegador, no una grabación de este instrumento.</p>}
        </div>
      </div>

      <section className="resenas">
        <h2>Reseñas {lista.length > 0 && <span className="media">{media.toFixed(1)} de 5, {lista.length} {lista.length === 1 ? 'reseña' : 'reseñas'}</span>}</h2>
        {lista.length ? (
          <ul>
            {lista.map((r) => (
              <li key={r.correo}>
                <p><strong>{r.nombre}</strong>, {r.estrellas} de 5</p>
                <p>{r.texto}</p>
              </li>
            ))}
          </ul>
        ) : <p>Todavía nadie ha opinado sobre este instrumento. Las reseñas se guardan solo en tu navegador.</p>}
        {usuario ? (
          <form className="formulario" onSubmit={opinar}>
            <label>Tu calificación
              <select value={estrellas} onChange={(e) => setEstrellas(Number(e.target.value))}>
                {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} de 5</option>)}
              </select>
            </label>
            <label>Tu reseña
              <textarea rows="3" value={texto} onChange={(e) => setTexto(e.target.value)} aria-invalid={Boolean(error)} />
            </label>
            {error && <p className="error">{error}</p>}
            <button type="submit" className="boton boton-secundario">Publicar reseña</button>
          </form>
        ) : <p><Link to="/entrar" state={{ desde: `/producto/${p.id}` }}>Entra</Link> para escribir una reseña.</p>}
      </section>

      {parecidos.length > 0 && (
        <section className="bloque bloque-pegado">
          <div className="bloque-cabeza"><h2>También te puede interesar</h2></div>
          <div className="rejilla rejilla-3">{parecidos.map((x) => <TarjetaProducto key={x.id} p={x} />)}</div>
        </section>
      )}
    </div>
  );
}
