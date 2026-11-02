import { useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router';
import { categorias, niveles, productos } from '../data/productos.js';
import TarjetaProducto from '../componentes/TarjetaProducto.jsx';

const POR_PAGINA = 12;
const RANGOS = [
  { id: '', nombre: 'Cualquier precio', min: 0, max: Infinity },
  { id: 'hasta-500', nombre: 'Hasta $500.000', min: 0, max: 500000 },
  { id: '500-2000', nombre: '$500.000 a $2.000.000', min: 500000, max: 2000000 },
  { id: 'desde-2000', nombre: 'Más de $2.000.000', min: 2000000, max: Infinity },
];
const normal = (t) => t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

export default function Catalogo() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const cat = params.get('cat') ?? '';
  const nivel = params.get('nivel') ?? '';
  const rango = params.get('precio') ?? '';
  const orden = params.get('orden') ?? 'relevancia';
  const pagina = Math.max(1, Number(params.get('pagina')) || 1);

  useEffect(() => { document.title = 'Catálogo | Traste (demo)'; }, []);

  function cambiar(clave, valor) {
    const n = new URLSearchParams(params);
    if (valor) n.set(clave, valor); else n.delete(clave);
    if (clave !== 'pagina') n.delete('pagina');
    setParams(n);
  }

  const resultado = useMemo(() => {
    const r = RANGOS.find((x) => x.id === rango) ?? RANGOS[0];
    const texto = normal(q);
    const lista = productos.filter((p) => (!cat || p.categoria === cat)
      && (!nivel || p.nivel === nivel)
      && p.precio >= r.min && p.precio <= r.max
      && (!texto || normal(`${p.nombre} ${p.resumen} ${p.categoria}`).includes(texto)));
    if (orden === 'menor') lista.sort((a, b) => a.precio - b.precio);
    if (orden === 'mayor') lista.sort((a, b) => b.precio - a.precio);
    if (orden === 'nombre') lista.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
    return lista;
  }, [q, cat, nivel, rango, orden]);

  const paginas = Math.max(1, Math.ceil(resultado.length / POR_PAGINA));
  const actual = Math.min(pagina, paginas);
  const visibles = resultado.slice((actual - 1) * POR_PAGINA, actual * POR_PAGINA);
  const hayFiltros = q || cat || nivel || rango;

  return (
    <div className="pagina catalogo">
      <h1>{cat ? categorias.find((c) => c.id === cat)?.nombre : q ? `Resultados para “${q}”` : 'Catálogo'}</h1>
      <div className="catalogo-cuerpo">
        <form className="filtros" onSubmit={(e) => e.preventDefault()}>
          <label>Categoría
            <select value={cat} onChange={(e) => cambiar('cat', e.target.value)}>
              <option value="">Todas</option>
              {categorias.map((c) => <option key={c.id} value={c.id}>{c.nombre}</option>)}
            </select>
          </label>
          <label>Nivel
            <select value={nivel} onChange={(e) => cambiar('nivel', e.target.value)}>
              <option value="">Todos</option>
              {niveles.map((n) => <option key={n}>{n}</option>)}
            </select>
          </label>
          <label>Precio
            <select value={rango} onChange={(e) => cambiar('precio', e.target.value)}>
              {RANGOS.map((r) => <option key={r.id} value={r.id}>{r.nombre}</option>)}
            </select>
          </label>
          <label>Ordenar por
            <select value={orden} onChange={(e) => cambiar('orden', e.target.value === 'relevancia' ? '' : e.target.value)}>
              <option value="relevancia">Relevancia</option>
              <option value="menor">Menor precio</option>
              <option value="mayor">Mayor precio</option>
              <option value="nombre">Nombre</option>
            </select>
          </label>
          {hayFiltros && <button type="button" className="boton-texto" onClick={() => setParams({})}>Limpiar filtros</button>}
        </form>
        <div>
          <h2 className="sr">Productos</h2>
          <p className="conteo" role="status">{resultado.length} {resultado.length === 1 ? 'producto' : 'productos'}</p>
          {visibles.length ? (
            <div className="rejilla rejilla-3">
              {visibles.map((p, i) => <TarjetaProducto key={p.id} p={p} prioridad={i === 0} />)}
            </div>
          ) : (
            <div className="vacio">
              <p>Nada coincide con esos filtros.</p>
              <button type="button" className="boton" onClick={() => setParams({})}>Ver todo el catálogo</button>
            </div>
          )}
          {paginas > 1 && (
            <nav className="paginacion" aria-label="Páginas">
              {Array.from({ length: paginas }, (_, i) => i + 1).map((n) => (
                <button key={n} type="button" aria-current={n === actual ? 'page' : undefined} onClick={() => { cambiar('pagina', n > 1 ? String(n) : ''); window.scrollTo(0, 0); }}>{n}</button>
              ))}
            </nav>
          )}
        </div>
      </div>
    </div>
  );
}
