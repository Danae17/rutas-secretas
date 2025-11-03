import { useState, useContext } from "react";
import { useLocation } from "react-router-dom";
import { CarritoContext } from "../context/CarritoContext.jsx";
import "../styles/reserva.css";

export default function Reserva() {
  const { agregarAlCarrito } = useContext(CarritoContext);
  const location = useLocation();

  // Si viene un producto desde Detalle.jsx
  const producto = location.state?.producto || null;

  const [formData, setFormData] = useState({
    nombre: "",
    correo: "",
    fecha: "",
    personas: 1,
  });

  const [mensaje, setMensaje] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.nombre || !formData.correo || !formData.fecha) {
      setMensaje("Por favor completa todos los campos.");
      return;
    }

    // Agregar producto al carrito con la reserva
    if (producto) {
      agregarAlCarrito({ ...producto, reserva: formData });
    }

    setMensaje("✅ ¡Reserva realizada con éxito!");
    setFormData({ nombre: "", correo: "", fecha: "", personas: 1 });
  };

  return (
    <div className="reserva-container">
      <h1>Reserva tu experiencia</h1>

      {producto && (
        <div className="producto-reservado">
          <h2>{producto.nombre}</h2>
          <img src={producto.imagen} alt={producto.nombre} />
          <p>Precio: ${producto.precio.toLocaleString()}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="reserva-form">
        <label>Nombre completo:</label>
        <input
          type="text"
          name="nombre"
          value={formData.nombre}
          onChange={handleChange}
        />

        <label>Correo electrónico:</label>
        <input
          type="email"
          name="correo"
          value={formData.correo}
          onChange={handleChange}
        />

        <label>Fecha de la reserva:</label>
        <input
          type="date"
          name="fecha"
          value={formData.fecha}
          onChange={handleChange}
        />

        <label>Cantidad de personas:</label>
        <input
          type="number"
          name="personas"
          value={formData.personas}
          min="1"
          onChange={handleChange}
        />

        <button type="submit">Confirmar reserva</button>
      </form>

      {mensaje && <p className="mensaje">{mensaje}</p>}
    </div>
  );
}
