import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { readFile, readdir, rm, writeFile, mkdir } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const raiz = resolve(import.meta.dirname, '..');
const dist = join(raiz, 'dist');
const distSsr = join(raiz, 'dist-ssr');
const rutas = [
  { url: '/', archivo: join(dist, 'index.html') },
  { url: '/catalogo', archivo: join(dist, 'catalogo.html'), titulo: 'Catálogo | Traste (demo)' },
];

function binVite() {
  try {
    return createRequire(import.meta.url).resolve('vite/bin/vite.js');
  } catch {
    return join(raiz, 'node_modules', 'vite', 'bin', 'vite.js');
  }
}

console.log('Prerender: compilando la entrada de servidor…');
execFileSync(
  process.execPath,
  [binVite(), 'build', '--ssr', 'src/entrada-servidor.jsx', '--outDir', 'dist-ssr'],
  { cwd: raiz, stdio: 'inherit' },
);

const archivos = await readdir(distSsr);
const entrada = archivos.find((a) => /^entrada-servidor\.(m?js)$/.test(a))
  ?? archivos.find((a) => a.endsWith('.mjs') || a.endsWith('.js'));

if (!entrada) {
  throw new Error(`No se encontró el bundle de servidor en ${distSsr}`);
}

const { render } = await import(pathToFileURL(join(distSsr, entrada)).href);
const plantilla = await readFile(join(dist, 'index.html'), 'utf8');
const raizVacia = '<div id="root"></div>';

if (!plantilla.includes(raizVacia)) {
  throw new Error('dist/index.html no contiene <div id="root"></div>');
}

for (const { url, archivo, titulo } of rutas) {
  // Si este HTML se sirve para otra ruta (fallback SPA) o con filtros en la URL,
  // se vacía antes del primer pintado para no mostrar una página equivocada.
  const guarda = `<script>if(location.pathname!==${JSON.stringify(url)}||location.search)document.getElementById('root').textContent=''</script>`;
  let html = plantilla.replace(raizVacia, `<div id="root">${render(url)}</div>${guarda}`);
  if (titulo) html = html.replace(/<title>.*?<\/title>/, `<title>${titulo}</title>`);
  await mkdir(dirname(archivo), { recursive: true });
  await writeFile(archivo, html);
  console.log(`Prerender: ${url} -> ${archivo.slice(raiz.length + 1)}`);
}

await rm(distSsr, { recursive: true, force: true });
console.log('Prerender: listo.');
