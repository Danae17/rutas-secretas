import { Link } from "react-router-dom";
import "../styles/Global.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <img src="/Images/logo_basic.png" alt="Logo Rutas Secretas" className="logo" />
      <ul>
        <li><Link to="/">Inicio</Link></li>
        <li><Link to="/productos">Productos</Link></li>
        <li><Link to="/blogs">Blogs</Link></li>
        <li><Link to="/nosotros">Nosotros</Link></li>
        <li><Link to="/contactos">Contactos</Link></li>
        <li><Link to="/login">Login</Link></li>
        <li><Link to="/carrito">Carrito</Link></li>
      </ul>
    </nav>
  );
}
