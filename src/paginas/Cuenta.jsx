import { useEffect, useState } from 'react';
import { CUENTA_DEMO, useTienda } from '../estado/Tienda.jsx';

export default function Cuenta() {
  const { usuario, despachar, avisar, pedidos, favoritos } = useTienda();
  const esDemo = usuario.correo === CUENTA_DEMO.correo;
  const [d, setD] = useState({ nombre: usuario.nombre ?? '', direccion: usuario.direccion ?? '', ciudad: usuario.ciudad ?? '', telefono: usuario.telefono ?? '' });
  useEffect(() => { document.title = 'Mi cuenta | Traste (demo)'; }, []);
  const campo = (k) => (e) => setD({ ...d, [k]: e.target.value });

  return (
    <div className="pagina acceso">
      <h1>Mi cuenta</h1>
      <p>{usuario.correo}. {pedidos.filter((p) => p.correo === usuario.correo).length} pedidos, {favoritos.length} favoritos.</p>
      {esDemo ? <p className="nota-demo">La cuenta de demostración no se puede editar. Crea una cuenta propia para probar esta parte.</p> : (
        <form className="formulario" onSubmit={(e) => { e.preventDefault(); despachar({ tipo: 'perfil', datos: { ...d, nombre: d.nombre.trim() || usuario.nombre } }); avisar('Guardamos tus datos en este navegador.'); }}>
          <label>Nombre<input value={d.nombre} onChange={campo('nombre')} autoComplete="name" /></label>
          <label>Dirección<input value={d.direccion} onChange={campo('direccion')} autoComplete="street-address" /></label>
          <label>Ciudad<input value={d.ciudad} onChange={campo('ciudad')} /></label>
          <label>Teléfono<input type="tel" value={d.telefono} onChange={campo('telefono')} autoComplete="tel" /></label>
          <button type="submit" className="boton">Guardar cambios</button>
        </form>
      )}
    </div>
  );
}
