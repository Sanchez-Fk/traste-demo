// Síntesis de cuerda pulsada (Karplus-Strong). Es una aproximación, no el instrumento real.
let audio = null;

export function pulsar(frecuencia, retraso = 0, { brillo = 0.497, duracion = 1.6, volumen = 0.2 } = {}) {
  audio ??= new (window.AudioContext || window.webkitAudioContext)();
  const n = Math.round(audio.sampleRate / frecuencia);
  const total = Math.floor(audio.sampleRate * duracion);
  const buf = audio.createBuffer(1, total, audio.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  for (let i = n; i < total; i++) d[i] = brillo * (d[i - n] + (i - n + 1 < i ? d[i - n + 1] : d[i - n]));
  const fuente = audio.createBufferSource();
  const g = audio.createGain();
  g.gain.value = volumen;
  fuente.buffer = buf;
  fuente.connect(g).connect(audio.destination);
  fuente.start(audio.currentTime + retraso);
}

const ACORDES = {
  ukulele: { notas: [392, 261.63, 329.63, 440], brillo: 0.496 },
  clasica: { notas: [82.41, 123.47, 164.81, 207.65, 246.94, 329.63], brillo: 0.494 },
  acero: { notas: [82.41, 123.47, 164.81, 207.65, 246.94, 329.63], brillo: 0.4985 },
  electrica: { notas: [82.41, 123.47, 164.81], brillo: 0.4992 },
  bajo: { notas: [41.2, 61.74], brillo: 0.4985 },
  mandolina: { notas: [392, 587.33, 880, 1318.5], brillo: 0.497 },
};

export function rasgar(tipo) {
  const a = ACORDES[tipo];
  if (!a) return;
  a.notas.forEach((f, i) => pulsar(f, i * 0.035, { brillo: a.brillo }));
}
