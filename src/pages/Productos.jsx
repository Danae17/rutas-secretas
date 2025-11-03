import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { CarritoContext } from "../context/CarritoContext.jsx";
import "../styles/productos.css";

export default function Productos() {
  const { agregarAlCarrito } = useContext(CarritoContext);

  const [productos] = useState([
    {
      id: 1,
      nombre: "Tour al Sur de Chile",
      descripcion: "Explora la Patagonia y sus paisajes únicos.",
      precio: 85000,
      imagen: "/Images/Rutas_Secretas-removebg-preview.png",
    },
    {
      id: 2,
      nombre: "Ruta del Vino",
      descripcion: "Degusta los mejores vinos del Valle Central.",
      precio: 65000,
      imagen: "/Images/logo_basic.png",
    },
    {
      id: 3,
      nombre: "Aventura en la Cordillera",
      descripcion: "Excursión de trekking con vistas impresionantes.",
      precio: 95000,
      imagen: "/Images/user.png",
    },
  ]);

  return (
    <div className="productos-container">
      <h1>Productos - Rutas Secretas Chile</h1>

      <div className="lista-productos">
        {productos.map((p) => (
          <div key={p.id} className="producto-card">
            <Link to={`/detalle/${p.id}`}>
              <img src={p.imagen} alt={p.nombre} />
              <h3>{p.nombre}</h3>
            </Link>
            <p>{p.descripcion}</p>
            <p><strong>${p.precio.toLocaleString()}</strong></p>
            <button onClick={() => agregarAlCarrito(p)}>Agregar al Carrito</button>
          </div>
        ))}
      </div>
    </div>
  );
}

