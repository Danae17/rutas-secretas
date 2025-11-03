import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Blogs from "./pages/Blogs";
import Carrito from "./pages/Carrito";
import Contactos from "./pages/Contactos";
import Detalle from "./pages/Detalle";
import Login from "./pages/Login";
import Nosotros from "./pages/Nosotros";
import Productos from "./pages/Productos";
import Registro from "./pages/Registro";
import Reserva from "./pages/Reserva";
import "./styles/Global.css";

function App() {
  return (
    <div>
      <header>
        <nav className="navbar">
          <Link to="/">Inicio</Link>
          <Link to="/productos">Productos</Link>
          <Link to="/blogs">Blogs</Link>
          <Link to="/nosotros">Nosotros</Link>
          <Link to="/contactos">Contactos</Link>
          <Link to="/carrito">Carrito</Link>
          <Link to="/login">Login</Link>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/productos" element={<Productos />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/nosotros" element={<Nosotros />} />
          <Route path="/contactos" element={<Contactos />} />
          <Route path="/carrito" element={<Carrito />} />
          <Route path="/detalle" element={<Detalle />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/reserva" element={<Reserva />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;