import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import '@fontsource-variable/bodoni-moda';
import '@fontsource/hanken-grotesk/400.css';
import '@fontsource/hanken-grotesk/700.css';
import './estilos.css';
import App from './App.jsx';
import { TiendaProvider } from './estado/Tienda.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <TiendaProvider>
        <App />
      </TiendaProvider>
    </BrowserRouter>
  </StrictMode>,
);
