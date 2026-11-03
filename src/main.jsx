import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import '@fontsource-variable/bodoni-moda';
import '@fontsource/hanken-grotesk/400.css';
import '@fontsource/hanken-grotesk/700.css';
import './estilos.css';
import App from './App.jsx';
import { TiendaProvider } from './estado/Tienda.jsx';

// "/" y "/catalogo" llegan prerenderizados: se hidratan para conservar el DOM.
// En otras rutas o con filtros, un script del HTML ya vació #root (scripts/prerender.mjs).
const raiz = document.getElementById('root');
const prerenderizado = raiz.hasChildNodes();
const arbol = (
  <StrictMode>
    <BrowserRouter>
      <TiendaProvider hidratar={prerenderizado}>
        <App />
      </TiendaProvider>
    </BrowserRouter>
  </StrictMode>
);
if (prerenderizado) hydrateRoot(raiz, arbol);
else createRoot(raiz).render(arbol);
