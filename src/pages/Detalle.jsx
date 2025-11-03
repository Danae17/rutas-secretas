import { useParams } from "react-router-dom";
import { useState, useContext, useEffect } from "react";
import { CarritoContext } from "../context/CarritoContext.jsx";
import "../styles/productos.css";
import { Link } from "react-router-dom";


export default function Detalle() {
  const { id } = useParams();
  const { agregarAlCarrito } = useContext(CarritoContext);
  const [producto, setProducto] = useState(null);

  // Lista de productos simulada (debería venir de una API o archivo JSON)
  const productos = [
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
  ];

  useEffect(() => {
    const encontrado = productos.find((p) => p.id === parseInt(id));
    setProducto(encontrado);
  }, [id]);

  if (!producto) return <h2>Producto no encontrado 😔</h2>;

  return (
    <div className="detalle-container">
      <h1>Detalle del Producto</h1>
      <div className="detalle-card">
        <img src={producto.imagen} alt={producto.nombre} />
        <div className="detalle-info">
          <h2>{producto.nombre}</h2>
          <p>{producto.descripcion}</p>
          <h3>Precio: ${producto.precio.toLocaleString()}</h3>
          <button onClick={() => agregarAlCarrito(producto)}>
             Agregar al Carrito
          </button>
          <Link
            to="/reserva"
            state={{ producto }}
            className="btn-reservar"
          >
           Reservar este tour
          </Link>
        </div>
      </div>
    </div>
  );
}

