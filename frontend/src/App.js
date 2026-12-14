import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Productos from "./pages/Productos";
import Ventas from "./pages/Ventas";
import Clientes from "./pages/Clientes";
import Reportes from "./pages/Reportes";
import Usuarios from "./pages/Usuarios";
import HistorialVentas from "./pages/HistorialVentas";

import {
  Routes,
  Route
} from "react-router-dom";

import "./styles/layout.css";

function App() {

  return (

    <div className="layout">

      <Sidebar />

      <div className="main">

        <Navbar />

        <Routes>

          <Route
            path="/"
            element={<Productos />}
          />

          <Route
            path="/ventas"
            element={<Ventas />}
          />

        <Route
  path="/historial-ventas"
  element={<HistorialVentas />}
/>
          <Route
            path="/clientes"
            element={<Clientes />}
          />

          <Route
            path="/reportes"
            element={<Reportes />}
          />

          <Route
            path="/usuarios"
            element={<Usuarios />}
          />

        </Routes>

      </div>

    </div>

  );
}

export default App;