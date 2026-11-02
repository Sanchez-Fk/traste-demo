import { useEffect } from 'react';
import { fotos } from '../data/fotos.js';

export default function Creditos() {
  useEffect(() => { document.title = 'Créditos | Traste (demo)'; }, []);
  return (
    <div className="pagina acceso creditos">
      <h1>Créditos de fotos</h1>
      <p>Todas las fotos vienen de Unsplash, bajo la <a href="https://unsplash.com/license" target="_blank" rel="noopener">Licencia de Unsplash</a>. Las personas que las tomaron no tienen relación con esta tienda ficticia, y los productos no representan a ninguna marca.</p>
      <ul>
        {Object.entries(fotos).map(([nombre, f]) => (
          <li key={nombre}><a href={f.pagina} target="_blank" rel="noopener">{nombre.replaceAll('-', ' ')}</a>, por <a href={f.perfil} target="_blank" rel="noopener">{f.autor}</a></li>
        ))}
      </ul>
    </div>
  );
}
