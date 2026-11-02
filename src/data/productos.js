// Catálogo ficticio: los productos, precios y existencias son de demostración.
export const categorias = [
  { id: 'ukuleles', nombre: 'Ukuleles' },
  { id: 'acusticas', nombre: 'Acústicas' },
  { id: 'clasicas', nombre: 'Clásicas' },
  { id: 'electricas', nombre: 'Eléctricas' },
  { id: 'bajos', nombre: 'Bajos' },
  { id: 'mandolinas', nombre: 'Mandolinas' },
  { id: 'accesorios', nombre: 'Accesorios' },
];

export const niveles = ['Principiante', 'Intermedio', 'Avanzado'];

const p = (id, nombre, categoria, precio, foto, nivel, stock, resumen, specs, sonido, enfoque = 'center') => ({
  id, nombre, categoria, precio, foto, nivel, stock, resumen, specs, sonido, enfoque,
});

export const productos = [
  p('ukulele-zebrano', 'Ukulele soprano Zebrano', 'ukuleles', 320000, 'ukulele-zebrano', 'Principiante', 14, 'Pequeño, liviano y con un tono brillante. El punto de partida ideal.', { Tapa: 'Zebrano laminado', Escala: '35 cm', Cuerdas: '4 de nailon' }, 'ukulele', 'center bottom'),
  p('ukulele-viajero', 'Ukulele concierto Viajero', 'ukuleles', 480000, 'ukulele-viajero', 'Intermedio', 9, 'Más proyección y espacio entre trastes, sin dejar de caber en el morral.', { Tapa: 'Caoba laminada', Escala: '38 cm', Cuerdas: '4 de fluorocarbono' }, 'ukulele'),
  p('ukulele-arce', 'Ukulele tenor Arce', 'ukuleles', 640000, 'ukulele-arce', 'Avanzado', 5, 'Cuerpo amplio y sustain largo para quienes tocan con los dedos.', { Tapa: 'Arce macizo', Escala: '43 cm', Cuerdas: '4 de fluorocarbono' }, 'ukulele'),
  p('acustica-dreadnought', 'Acústica Dreadnought Abeto', 'acusticas', 1890000, 'acustica-dreadnought', 'Intermedio', 7, 'Graves firmes y mucho volumen. Hecha para rasguear.', { Tapa: 'Abeto macizo', Escala: '64,5 cm', Cuerdas: '6 de acero' }, 'acero', 'center bottom'),
  p('acustica-om', 'Acústica OM Natural', 'acusticas', 2350000, 'acustica-om', 'Avanzado', 4, 'Equilibrada y detallada, pensada para fingerpicking.', { Tapa: 'Cedro macizo', Escala: '63,5 cm', Cuerdas: '6 de acero' }, 'acero', 'center bottom'),
  p('acustica-viaje', 'Acústica de viaje Koa', 'acusticas', 1250000, 'acustica-viaje', 'Principiante', 11, 'Tres cuartos de tamaño, voz grande y funda incluida.', { Tapa: 'Koa laminado', Escala: '60 cm', Cuerdas: '6 de acero' }, 'acero', 'center bottom'),
  p('clasica-cedro', 'Clásica de concierto Cedro', 'clasicas', 980000, 'clasica-cedro', 'Intermedio', 8, 'Respuesta cálida y cuello cómodo para horas de estudio.', { Tapa: 'Cedro macizo', Escala: '65 cm', Cuerdas: '6 de nailon' }, 'clasica', 'center bottom'),
  p('clasica-blanca', 'Clásica de estudio Blanca', 'clasicas', 720000, 'clasica-blanca', 'Principiante', 13, 'Suave para los dedos y con un acabado que no pasa desapercibido.', { Tapa: 'Abeto laminado', Escala: '65 cm', Cuerdas: '6 de nailon' }, 'clasica'),
  p('electrica-blanca', 'Eléctrica Plana Crema', 'electricas', 2100000, 'electrica-blanca', 'Intermedio', 6, 'Dos micrófonos simples, mucho ataque y un puente directo.', { Cuerpo: 'Fresno', Micrófonos: '2 simples', Escala: '64,8 cm' }, 'electrica', 'center bottom'),
  p('electrica-semihueca', 'Semihueca Sunburst', 'electricas', 3400000, 'electrica-semihueca', 'Avanzado', 3, 'Cuerpo con aire para jazz, blues y todo lo que suene cálido.', { Cuerpo: 'Arce laminado', Micrófonos: '2 dobles', Escala: '62,8 cm' }, 'electrica', 'center bottom'),
  p('electrica-angular', 'Eléctrica Angular Negra', 'electricas', 2750000, 'electrica-angular', 'Avanzado', 5, 'Forma agresiva, salida alta y sostén de sobra para metal.', { Cuerpo: 'Caoba', Micrófonos: '2 dobles activos', Escala: '64,8 cm' }, 'electrica', 'center bottom'),
  p('bajo-rojo', 'Bajo de 4 cuerdas Rojo', 'bajos', 1650000, 'bajo-rojo', 'Principiante', 8, 'Cuello delgado y un sonido redondo que empuja la banda.', { Cuerpo: 'Tilo', Micrófonos: 'P/J', Escala: '86 cm' }, 'bajo', 'center bottom'),
  p('bajo-grafito', 'Bajo de 5 cuerdas Grafito', 'bajos', 3100000, 'bajo-grafito', 'Avanzado', 2, 'Una cuerda más abajo, electrónica activa y estuche incluido.', { Cuerpo: 'Fresno', Micrófonos: '2 dobles activos', Escala: '86 cm' }, 'bajo'),
  p('mandolina', 'Mandolina Estilo F', 'mandolinas', 1780000, 'mandolina', 'Intermedio', 4, 'Tapa tallada y un ataque que corta entre cualquier conjunto.', { Tapa: 'Abeto tallado', Escala: '35 cm', Cuerdas: '8 de acero' }, 'mandolina', 'center bottom'),
  p('cejillo', 'Cejillo de resorte', 'accesorios', 45000, 'cejillo', 'Principiante', 40, 'Cambia de tono con una mano. Sirve para guitarra y ukulele.', { Material: 'Aluminio', Compatible: 'Cuello plano y curvo' }, null),
  p('puas-surtidas', 'Púas surtidas x12', 'accesorios', 28000, 'puas-surtidas', 'Principiante', 60, 'Doce colores y tres calibres para encontrar tu favorita.', { Material: 'Celuloide', Calibres: '0,46 / 0,71 / 0,96 mm' }, null),
  p('puas-celuloide', 'Púas blancas x6', 'accesorios', 18000, 'puas-celuloide', 'Intermedio', 75, 'Calibre medio, buen agarre y un ataque limpio.', { Material: 'Celuloide', Calibre: '0,71 mm' }, null),
  p('correa-tejida', 'Correa tejida con cuero', 'accesorios', 120000, 'correa-tejida', 'Principiante', 18, 'Tejido resistente con extremos de cuero. Incluye una púa.', { Largo: 'Ajustable, 80 a 140 cm', Ancho: '5 cm' }, null),
];

export const buscarProducto = (id) => productos.find((x) => x.id === id);
