import { describe, expect, it } from 'vitest';
import { agregar, calcularTotales, etapaPedido, fijar, validarCupon } from './carrito.js';
import { esTarjetaPrueba, luhn, vencimientoValido } from './tarjeta.js';

const precios = { a: 500000, b: 200000 };

describe('carrito', () => {
  it('suma cantidades sin superar las existencias', () => {
    const l = agregar([{ id: 'a', cantidad: 2 }], 'a', 5, 4);
    expect(l).toEqual([{ id: 'a', cantidad: 4 }]);
  });
  it('quita la línea al fijar cero', () => {
    expect(fijar([{ id: 'a', cantidad: 2 }], 'a', 0, 4)).toEqual([]);
  });
  it('da envío estándar gratis desde un millón, después del cupón', () => {
    const lineas = [{ id: 'a', cantidad: 2 }];
    expect(calcularTotales(lineas, precios).envio).toBe(0);
    const conCupon = calcularTotales(lineas, precios, { cupon: 'DEMO10' });
    expect(conCupon.descuento).toBe(100000);
    expect(conCupon.envio).toBe(18000);
    expect(conCupon.total).toBe(918000);
  });
  it('cobra siempre el envío express', () => {
    expect(calcularTotales([{ id: 'a', cantidad: 3 }], precios, { envio: 'express' }).envio).toBe(35000);
  });
  it('no cobra envío a un carrito vacío', () => {
    expect(calcularTotales([], precios).total).toBe(0);
  });
  it('acepta cupones sin importar mayúsculas', () => {
    expect(validarCupon(' demo10 ')).toBe('DEMO10');
    expect(validarCupon('NOPE')).toBeNull();
  });
});

describe('pedidos', () => {
  it('avanza por etapas según el tiempo', () => {
    const fecha = 0;
    expect(etapaPedido({ fecha }, 10000)).toBe(0);
    expect(etapaPedido({ fecha }, 40000)).toBe(1);
    expect(etapaPedido({ fecha }, 130000)).toBe(2);
    expect(etapaPedido({ fecha }, 400000)).toBe(3);
    expect(etapaPedido({ fecha, cancelado: true }, 400000)).toBe(-1);
  });
});

describe('tarjeta', () => {
  it('valida Luhn y reconoce la tarjeta de prueba', () => {
    expect(luhn('4242 4242 4242 4242')).toBe(true);
    expect(luhn('4242 4242 4242 4241')).toBe(false);
    expect(esTarjetaPrueba('4242424242424242')).toBe(true);
    expect(esTarjetaPrueba('5555555555554444')).toBe(false);
  });
  it('rechaza vencimientos pasados o mal escritos', () => {
    const hoy = new Date(2026, 10, 2);
    expect(vencimientoValido('12/30', hoy)).toBe(true);
    expect(vencimientoValido('01/20', hoy)).toBe(false);
    expect(vencimientoValido('13/30', hoy)).toBe(false);
  });
});
