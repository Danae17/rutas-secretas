import "../styles/Registro.css";

export default function Registro() {
  return (
    <div className="registro">
      <h1>Registro de Usuario</h1>
      <form>
        <input type="text" placeholder="Nombre completo" />
        <input type="email" placeholder="Correo" />
        <input type="password" placeholder="Contraseña" />
        <button>Registrarse</button>
      </form>
    </div>
  );
}
