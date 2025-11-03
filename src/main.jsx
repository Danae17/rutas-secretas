import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CarritoProvider } from "./context/CarritoContext.jsx";
import App from "./App.jsx"; 
import Inicio from "./pages/Inicio.jsx";
import Blogs from "./pages/Blogs.jsx";
import Carrito from "./pages/Carrito.jsx";
import Contactos from "./pages/Contactos.jsx";
import Detalle from "./pages/Detalle.jsx";
import Login from "./pages/Login.jsx";
import Nosotros from "./pages/Nosotros.jsx";
import Productos from "./pages/Productos.jsx";
import Registro from "./pages/Registro.jsx";
import Reserva from "./pages/Reserva.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import "./styles/Global.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <CarritoProvider>
        <App />
        <Navbar />
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/carrito" element={<Carrito />} />
          <Route path="/contactos" element={<Contactos />} />
          <Route path="/detalle/:id" element={<Detalle />} />
          <Route path="/login" element={<Login />} />
          <Route path="/nosotros" element={<Nosotros />} />
          <Route path="/productos" element={<Productos />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/reserva" element={<Reserva />} />
        </Routes>
        <Footer />
      </CarritoProvider>
    </BrowserRouter>
  </React.StrictMode>
);


