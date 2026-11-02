// Cada producto tiene dos tamaños para no enviar 900 px a un celular.
export const fotoProducto = (nombre, sizes) => ({
  src: `/img/${nombre}.webp`,
  srcSet: `/img/${nombre}-480.webp 480w, /img/${nombre}.webp 900w`,
  sizes,
});

export const fotoGrande = (nombre, sizes = '100vw') => ({
  src: `/img/${nombre}.webp`,
  srcSet: `/img/${nombre}-1000.webp 1000w, /img/${nombre}.webp 2000w`,
  sizes,
});
