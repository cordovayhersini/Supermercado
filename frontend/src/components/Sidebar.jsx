import { useState } from "react";
import { Link } from "react-router-dom";


import productosIcon from "../assets/icons/productos.png";
import ventasIcon from "../assets/icons/ventas.png";
import clientesIcon from "../assets/icons/clientes.png";
import reportesIcon from "../assets/icons/reportes.png";
import usuariosIcon from "../assets/icons/usuarios.png";
import logoIcon from "../assets/icons/logo.png";

import "../styles/layout.css";
import HistorialVentas
from "../pages/HistorialVentas";



function Sidebar() {
  const [expandido, setExpandido] = useState(false);

  // MENU MOVIL
  const [menuMovil, setMenuMovil] = useState(false);

  return (
    <>
      {/* BOTON HAMBURGUESA */}
      <button
        className="btn-menu"
        onClick={() => setMenuMovil(true)}
      >
        ☰
      </button>

      {/* FONDO OSCURO */}
      {menuMovil && (
        <div
          className="overlay"
          onClick={() => setMenuMovil(false)}
        ></div>
      )}

      <div
        className={
          menuMovil
            ? "sidebar sidebar-movil-activo"
            : expandido
            ? "sidebar expandido"
            : "sidebar"
        }
        onMouseEnter={() => window.innerWidth > 768 && setExpandido(true)}
        onMouseLeave={() => window.innerWidth > 768 && setExpandido(false)}
      >
        {/* BOTON CERRAR */}
        <button
          className="cerrar-menu"
          onClick={() => setMenuMovil(false)}
        >
          ✕
        </button>

        {/* LOGO */}
        <div className="logo">
          <img
            src={logoIcon}
            alt="logo"
            className="icono-logo"
          />

          {(expandido || menuMovil) && <span>Market</span>}
        </div>

        {/* MENÚ */}
        <ul>

  <Link to="/" className="link-menu">

    <li>

      <img
        src={productosIcon}
        alt="productos"
        className="icono-img"
      />

      {(expandido || menuMovil) &&
        <span>Productos</span>
      }

    </li>

  </Link>

  <Link to="/ventas" className="link-menu">

    <li>

      <img
        src={ventasIcon}
        alt="ventas"
        className="icono-img"
      />

      {(expandido || menuMovil) &&
        <span>Ventas</span>
      }

    </li>

  </Link>

<Link
  to="/historial-ventas"
  className="link-menu"
>

  <li>

    <img
      src={ventasIcon}
      alt="historial"
      className="icono-img"
    />

    {(expandido || menuMovil) &&
      <span>Historial Ventas</span>
    }

  </li>

</Link>


  <Link to="/clientes" className="link-menu">

    <li>

      <img
        src={clientesIcon}
        alt="clientes"
        className="icono-img"
      />

      {(expandido || menuMovil) &&
        <span>Clientes</span>
      }

    </li>

  </Link>

  <Link to="/reportes" className="link-menu">

    <li>

      <img
        src={reportesIcon}
        alt="reportes"
        className="icono-img"
      />

      {(expandido || menuMovil) &&
        <span>Reportes</span>
      }

    </li>

  </Link>

  <Link to="/usuarios" className="link-menu">

    <li>

      <img
        src={usuariosIcon}
        alt="usuarios"
        className="icono-img"
      />

      {(expandido || menuMovil) &&
        <span>Usuarios</span>
      }

    </li>

  </Link>

</ul>
      </div>
    </>
  );
}

export default Sidebar;