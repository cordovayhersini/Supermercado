import { useEffect, useState } from "react";
import {
  obtenerVentasService
} from "../services/ventaService";

import "../styles/historialVentas.css";

function HistorialVentas() {

  const [ventas, setVentas] =
    useState([]);

  useEffect(() => {

    cargarVentas();

  }, []);

  const cargarVentas = async () => {

    try {

      const response =
        await obtenerVentasService();

      setVentas(response.data);

    } catch (error) {

      console.error(error);

    }

  };

return (

  <div className="historial-container">

    <h1 className="historial-titulo">
      📋 Historial de Ventas
    </h1>

    <div className="tabla-contenedor">

      <table className="tabla-historial">

        <thead>

         <tr>
  <th>ID</th>
  <th>Fecha</th>
  <th>Cliente</th>
  <th>NIT / CI</th>
  <th>Total</th>
</tr>

        </thead>

        <tbody>

          {
            ventas.length > 0 ?

            ventas.map((venta) => (

<tr key={venta.id}>

  <td>
    <span className="badge-id">
      #{venta.id}
    </span>
  </td>

  <td>
    {new Date(venta.fecha).toLocaleString()}
  </td>

  <td>
    {
      venta.nombres
        ? `${venta.nombres} ${venta.apellidos}`
        : <span className="cliente-vacio">
            Consumidor Final
          </span>
    }
  </td>

  <td>
    {venta.nit_ci || "-"}
  </td>

  <td className="total-venta">
    Bs {Number(venta.total).toFixed(2)}
  </td>

</tr>

            ))

            :

            <tr>

              <td
                colSpan="4"
                className="sin-ventas"
              >
                No existen ventas registradas
              </td>

            </tr>

          }

        </tbody>

      </table>

    </div>

  </div>

);
}

export default HistorialVentas;