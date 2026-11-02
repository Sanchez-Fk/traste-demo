# Traste (demo)

Tienda online ficticia de instrumentos de cuerda, creada por José Manuel Sánchez Marín para demostrar una compra completa en React. Los productos, precios, cuentas y pagos son simulados; todo se guarda en el `localStorage` del navegador.

## Funciones

- Catálogo con búsqueda, filtros, orden y paginación guardados en la URL
- Carrito con cupón (`DEMO10`), existencias y envío calculado
- Registro e inicio de sesión simulados, con rutas privadas
- Pago en tres pasos con validación de tarjeta (Luhn) y tarjeta de prueba `4242 4242 4242 4242`
- Pedidos con estado que avanza solo, y cancelación que devuelve existencias
- Favoritos, reseñas, perfil y afinador con síntesis de sonido (Web Audio)

Cuenta de demostración: `demo@traste.demo` / `traste123`.

## Comandos

```bash
npm install
npm run dev
npm test
npm run build
```

Las fotos son de Unsplash, bajo la Licencia de Unsplash; los créditos están en `/creditos`.
