import { useEffect, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router';
import { CUENTA_DEMO, useTienda } from '../estado/Tienda.jsx';

const correoValido = (c) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.trim());

function Aviso() {
  return <p className="nota-demo">Inicio de sesión simulado. Los datos se guardan solo en este navegador: no uses una contraseña real.</p>;
}

export function Entrar() {
  const { entrar, usuario, avisar } = useTienda();
  const [correo, setCorreo] = useState('');
  const [clave, setClave] = useState('');
  const [error, setError] = useState('');
  const ir = useNavigate();
  const destino = useLocation().state?.desde ?? '/';
  useEffect(() => { document.title = 'Entrar | Traste (demo)'; }, []);

  if (usuario) return <Navigate to={destino} replace />;

  async function enviar(c, k) {
    if (await entrar(c, k)) { avisar('Hola de nuevo.'); ir(destino, { replace: true }); return; }
    setError('El correo o la contraseña no coinciden. Revísalos o usa la cuenta de demostración.');
  }

  return (
    <div className="pagina acceso">
      <h1>Entrar</h1>
      <Aviso />
      <form className="formulario" noValidate onSubmit={(e) => { e.preventDefault(); enviar(correo, clave); }}>
        <label>Correo<input type="email" autoComplete="username" value={correo} onChange={(e) => setCorreo(e.target.value)} aria-invalid={Boolean(error)} /></label>
        <label>Contraseña<input type="password" autoComplete="current-password" value={clave} onChange={(e) => setClave(e.target.value)} aria-invalid={Boolean(error)} /></label>
        {error && <p className="error" role="alert">{error}</p>}
        <button type="submit" className="boton boton-ancho">Entrar</button>
      </form>
      <button type="button" className="boton boton-secundario boton-ancho" onClick={() => enviar(CUENTA_DEMO.correo, CUENTA_DEMO.clave)}>Entrar con la cuenta de demostración</button>
      <p>¿Aún no tienes cuenta? <Link to="/registro" state={{ desde: destino }}>Crear una</Link></p>
    </div>
  );
}

export function Registro() {
  const { registrar, usuario, avisar } = useTienda();
  const [d, setD] = useState({ nombre: '', correo: '', clave: '', repetir: '' });
  const [errores, setErrores] = useState({});
  const ir = useNavigate();
  const destino = useLocation().state?.desde ?? '/';
  useEffect(() => { document.title = 'Crear cuenta | Traste (demo)'; }, []);

  if (usuario) return <Navigate to={destino} replace />;
  const campo = (k) => (e) => setD({ ...d, [k]: e.target.value });

  async function enviar(e) {
    e.preventDefault();
    const n = {};
    if (d.nombre.trim().length < 2) n.nombre = 'Escribe tu nombre.';
    if (!correoValido(d.correo)) n.correo = 'Escribe un correo válido, como nombre@correo.com.';
    if (d.clave.length < 8) n.clave = 'Usa al menos 8 caracteres.';
    if (d.repetir !== d.clave) n.repetir = 'Las contraseñas no coinciden.';
    setErrores(n);
    if (Object.keys(n).length) return;
    if (await registrar(d)) { avisar(`Bienvenido, ${d.nombre.trim()}.`); ir(destino, { replace: true }); return; }
    setErrores({ correo: 'Ya existe una cuenta con ese correo. Entra con ella.' });
  }

  const Error = ({ k }) => (errores[k] ? <span className="error" id={`e-${k}`}>{errores[k]}</span> : null);
  const props = (k) => ({ 'aria-invalid': Boolean(errores[k]), 'aria-describedby': errores[k] ? `e-${k}` : undefined });

  return (
    <div className="pagina acceso">
      <h1>Crear cuenta</h1>
      <Aviso />
      <form className="formulario" noValidate onSubmit={enviar}>
        <label>Nombre<input autoComplete="name" value={d.nombre} onChange={campo('nombre')} {...props('nombre')} /><Error k="nombre" /></label>
        <label>Correo<input type="email" autoComplete="username" value={d.correo} onChange={campo('correo')} {...props('correo')} /><Error k="correo" /></label>
        <label>Contraseña<input type="password" autoComplete="new-password" value={d.clave} onChange={campo('clave')} {...props('clave')} /><Error k="clave" /></label>
        <label>Repite la contraseña<input type="password" autoComplete="new-password" value={d.repetir} onChange={campo('repetir')} {...props('repetir')} /><Error k="repetir" /></label>
        <button type="submit" className="boton boton-ancho">Crear cuenta</button>
      </form>
      <p>¿Ya tienes cuenta? <Link to="/entrar" state={{ desde: destino }}>Entrar</Link></p>
    </div>
  );
}
