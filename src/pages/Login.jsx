import "../styles/Login.css";

export default function Login() {
  return (
    <div className="login">
      <h1>Iniciar Sesión</h1>
      <form>
        <input type="text" placeholder="Correo electrónico" />
        <input type="password" placeholder="Contraseña" />
        <button>Entrar</button>
      </form>
    </div>
  );
}
