import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import '@fontsource-variable/bodoni-moda';
import '@fontsource/hanken-grotesk/400.css';
import '@fontsource/hanken-grotesk/700.css';
import './estilos.css';
import App from './App.jsx';
import { TiendaProvider } from './estado/Tienda.jsx';

// El estado de la tienda en servidor es siempre el inicial: no hay localStorage
// ni sesión del navegador, así que el HTML coincide con el primer render del cliente.
export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <TiendaProvider hidratar>
        <App />
      </TiendaProvider>
    </StaticRouter>,
  );
}
