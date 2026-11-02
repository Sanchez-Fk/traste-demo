import { useEffect } from 'react';
import { Link } from 'react-router';
import { categorias, productos } from '../data/productos.js';
import { fotoGrande } from '../lib/foto.js';
import TarjetaProducto from '../componentes/TarjetaProducto.jsx';

const destacado = (id) => productos.find((p) => p.id === id);

// Los trastes de un diapasón se estrechan según 2^(1/12): las categorías también.
const anchos = categorias.map((_, i) => 2 ** (-i / 12));

export default function Inicio() {
  useEffect(() => { document.title = 'Traste, instrumentos de cuerda (demo)'; }, []);
  return (
    <>
      <section className="portada">
        <img className="portada-foto" {...fotoGrande('portada')} width="2000" height="1333" alt="Guitarra clásica sobre el piso, atravesada por un rayo de sol" fetchPriority="high" />
        <div className="portada-texto">
          <h1>Instrumentos para quedarse.</h1>
          <p>Ukuleles, guitarras, bajos y mandolinas elegidos uno por uno.</p>
          <Link className="boton boton-claro" to="/catalogo">Ver la colección</Link>
        </div>
      </section>

      <nav className="diapason" aria-label="Categorías" style={{ gridTemplateColumns: anchos.map((a) => `${a.toFixed(3)}fr`).join(' ') }}>
        {categorias.map((c) => <Link key={c.id} to={`/catalogo?cat=${c.id}`}>{c.nombre}</Link>)}
      </nav>

      <section className="seleccion">
        <div className="seleccion-cabeza">
          <h2>La selección</h2>
          <Link to="/catalogo">Ver todo el catálogo</Link>
        </div>
        <div className="seleccion-rejilla">
          <TarjetaProducto p={destacado('electrica-semihueca')} sizes="(max-width: 900px) 100vw, 50vw" />
          <TarjetaProducto p={destacado('ukulele-viajero')} sizes="(max-width: 900px) 50vw, 22vw" />
          <TarjetaProducto p={destacado('clasica-cedro')} sizes="(max-width: 900px) 50vw, 22vw" />
        </div>
      </section>

      <figure className="franja">
        <img {...fotoGrande('puente')} width="2000" height="1333" alt="Puente y cuerdas de una guitarra acústica, de cerca" loading="lazy" decoding="async" />
      </figure>

      <section className="escuchar">
        <img {...fotoGrande('boca', '(max-width: 900px) 100vw, 45vw')} width="1333" height="2000" alt="Boca y cuerdas de una guitarra acústica, de cerca" loading="lazy" decoding="async" />
        <div>
          <h2>Antes de decidir, escúchalo.</h2>
          <p>Cada instrumento tiene una aproximación de su timbre, sintetizada en tu navegador. Y si ya tienes el tuyo, el afinador te da las notas de referencia.</p>
          <Link className="boton boton-claro" to="/afinador">Abrir el afinador</Link>
        </div>
      </section>
    </>
  );
}
