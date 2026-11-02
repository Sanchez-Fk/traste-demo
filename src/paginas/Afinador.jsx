import { useEffect, useState } from 'react';
import { pulsar } from '../lib/sonido.js';

const INSTRUMENTOS = {
  Ukulele: [['Sol', 392], ['Do', 261.63], ['Mi', 329.63], ['La', 440]],
  Guitarra: [['Mi', 82.41], ['La', 110], ['Re', 146.83], ['Sol', 196], ['Si', 246.94], ['Mi', 329.63]],
  Bajo: [['Mi', 41.2], ['La', 55], ['Re', 73.42], ['Sol', 98]],
  Mandolina: [['Sol', 196], ['Re', 293.66], ['La', 440], ['Mi', 659.25]],
};

export default function Afinador() {
  const [instrumento, setInstrumento] = useState('Ukulele');
  const [ultima, setUltima] = useState(null);
  useEffect(() => { document.title = 'Afinador | Traste (demo)'; }, []);
  const cuerdas = INSTRUMENTOS[instrumento];

  return (
    <div className="pagina afinador">
      <h1>Afinador de referencia</h1>
      <p>Toca una cuerda de tu instrumento y compárala con la nota. El sonido se genera en tu navegador.</p>
      <div className="selector" role="radiogroup" aria-label="Instrumento">
        {Object.keys(INSTRUMENTOS).map((n) => (
          <button key={n} type="button" role="radio" aria-checked={n === instrumento} onClick={() => { setInstrumento(n); setUltima(null); }}>{n}</button>
        ))}
      </div>
      <ol className="cuerdas">
        {cuerdas.map(([nota, frecuencia], i) => (
          <li key={`${nota}${i}`}>
            <button type="button" className={ultima === i ? 'sonando' : ''} style={{ '--grosor': `${2 + (i * 4) / cuerdas.length}px` }} onClick={() => { pulsar(frecuencia, 0, { duracion: 2.4, brillo: 0.4985 }); setUltima(i); }}>
              <span className="nota">{nota}</span>
              <span className="linea" aria-hidden="true" />
              <span className="hercios">{frecuencia} Hz</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
