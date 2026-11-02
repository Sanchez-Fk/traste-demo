export function luhn(numero) {
  const d = numero.replace(/\D/g, '');
  if (d.length < 13 || d.length > 19) return false;
  let suma = 0;
  [...d].reverse().forEach((c, i) => {
    let n = Number(c);
    if (i % 2) { n *= 2; if (n > 9) n -= 9; }
    suma += n;
  });
  return suma % 10 === 0;
}

export function vencimientoValido(valor, ahora = new Date()) {
  const m = /^(\d{2})\/(\d{2})$/.exec(valor.trim());
  if (!m) return false;
  const mes = Number(m[1]);
  const anio = 2000 + Number(m[2]);
  if (mes < 1 || mes > 12) return false;
  return new Date(anio, mes, 1) > ahora;
}

// Solo se acepta la tarjeta de prueba: nadie debe escribir una real aquí.
export const TARJETA_PRUEBA = '4242 4242 4242 4242';
export const esTarjetaPrueba = (numero) => numero.replace(/\D/g, '') === TARJETA_PRUEBA.replace(/\D/g, '');
