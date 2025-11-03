import { useContext } from "react";
import { CarritoContext } from "../context/CarritoContext.jsx";
import "../styles/carrito.css";

export default function Carrito() {
  const { carrito, eliminarDelCarrito, limpiarCarrito } = useContext(CarritoContext);

  return (
    <div className="carrito-container">
      <h1> Mi Carrito / Reservas</h1>

      {carrito.length === 0 ? (
        <p>No hay productos ni reservas en tu carrito.</p>
      ) : (
        <>
          <ul className="carrito-lista">
            {carrito.map((item, index) => (
              <li key={index} className="carrito-item">
                <img src={item.imagen} alt={item.nombre} />
                <div>
                  <h3>{item.nombre}</h3>
                  <p>Precio: ${item.precio.toLocaleString()}</p>

                  {item.reserva && (
                    <div className="reserva-info">
                      <p><b>Reserva:</b></p>
                      <p>Nombre: {item.reserva.nombre}</p>
                      <p>Fecha: {item.reserva.fecha}</p>
                      <p>Personas: {item.reserva.personas}</p>
                    </div>
                  )}
                </div>
                <button onClick={() => eliminarDelCarrito(index)}>❌ Eliminar</button>
              </li>
            ))}
          </ul>

          <div className="carrito-acciones">
            <button onClick={limpiarCarrito}>🧹 Vaciar Carrito</button>
          </div>
        </>
      )}
    </div>
  );
}

