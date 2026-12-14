import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import {
  crearConfiguracionStockService,
  actualizarConfiguracionStockService,
  obtenerConfiguracionProductoService
} from "../services/stockService";

import "../styles/stock.css";

function ModalStock({
  mostrar,
  cerrar,
  configuracion,
  productos,
  actualizarLista
}) {


    const [filtro, setFiltro] = useState("");

const [productoSeleccionado,
  setProductoSeleccionado] =
  useState(null);

  const [idProducto, setIdProducto] =
    useState("");

  const [stockMinimo, setStockMinimo] =
    useState("");

  const [stockIdeal, setStockIdeal] =
    useState("");

  useEffect(() => {

    if (configuracion) {

      setIdProducto(
        configuracion.id_producto
      );

      setStockMinimo(
        configuracion.stock_minimo
      );

      setStockIdeal(
        configuracion.stock_ideal
      );

    } else {

      setIdProducto("");

      setStockMinimo("");

      setStockIdeal("");

    }

  }, [configuracion, mostrar]);

  const guardar = async () => {

    if (
      !idProducto ||
      !stockMinimo ||
      !stockIdeal
    ) {

      Swal.fire(
        "Campos requeridos",
        "Complete todos los campos",
        "warning"
      );

      return;

    }

    try {

      const datos = {
        id_producto: idProducto,
        stock_minimo: stockMinimo,
        stock_ideal: stockIdeal
      };

      if (configuracion) {

        await actualizarConfiguracionStockService(
          configuracion.id,
          datos
        );

        Swal.fire(
          "Actualizado",
          "Configuración actualizada correctamente",
          "success"
        );

      } else {

        await crearConfiguracionStockService(
          datos
        );

        Swal.fire(
          "Registrado",
          "Configuración creada correctamente",
          "success"
        );

      }

      actualizarLista();

      cerrar();

    } catch (error) {

      console.error(error);

      Swal.fire(
        "Error",
        error.response?.data?.error ||
          "No se pudo guardar",
        "error"
      );

    }

  };


  
const seleccionarProducto = async (
  producto
) => {

  setProductoSeleccionado(producto);

  setIdProducto(producto.id);

  try {

    const response =
      await obtenerConfiguracionProductoService(
        producto.id
      );

    setStockMinimo(
      response.data.stock_minimo
    );

    setStockIdeal(
      response.data.stock_ideal
    );

  } catch (error) {

    setStockMinimo("");

    setStockIdeal("");

  }

};

  if (!mostrar) return null;

const productosFiltrados =
  productos.filter((producto) =>
    producto.nombre
      .toLowerCase()
      .includes(
        filtro.toLowerCase()
      )
  );

  return (
    <div className="modal-overlay">

      <div className="modal-contenido modal-stock">

        <h2>
          {configuracion
            ? "Editar Configuración"
            : "Configurar Stock"}
        </h2>

       <input
  type="text"
  placeholder="🔍 Buscar producto"
  value={filtro}
  onChange={(e) =>
    setFiltro(e.target.value)
  }
  className="buscador-stock"
/>

<div className="tabla-stock">

  <table>

    <thead>
      <tr>
        <th>Producto</th>
        <th>Stock</th>
      </tr>
      
    </thead>

    <tbody>

      {productosFiltrados.map(
        (producto) => (

          <tr
            key={producto.id}
            onClick={() =>
              seleccionarProducto(
                producto
              )
            }
            className={
              productoSeleccionado?.id ===
              producto.id
                ? "fila-stock-activa"
                : ""
            }
          >

            <td>
              {producto.nombre}
            </td>


            <td>
              {producto.stock}
            </td>

          </tr>
          

        )
      )}

    </tbody>

  </table>

</div>

      {productoSeleccionado && (

  <div className="producto-stock">

    <h3>
      {productoSeleccionado.nombre}
    </h3>
        <div className="stock-info">

  <div className="stock-card">
    <h4>Stock Actual</h4>
    <span>{productoSeleccionado.stock}</span>
  </div>

  <div className="stock-card">
    <h4>Stock Mínimo</h4>
    <span>{stockMinimo || 0}</span>
  </div>

  <div className="stock-card">
    <h4>Stock Ideal</h4>
    <span>{stockIdeal || 0}</span>
  </div>

</div>

    <p>
      Stock actual:
      {productoSeleccionado.stock}
    </p>

  </div>

)}

        <div className="stock-formulario">

  <input
    type="number"
    placeholder="Stock mínimo"
    value={stockMinimo}
    onChange={(e) =>
      setStockMinimo(e.target.value)
    }
  />

  <input
    type="number"
    placeholder="Stock ideal"
    value={stockIdeal}
    onChange={(e) =>
      setStockIdeal(e.target.value)
    }
  />

</div>

        <div className="modal-botones">

          <button
            className="btn-guardar"
            onClick={guardar}
          >
            💾 Guardar
          </button>

          <button
            className="btn-cancelar"
            onClick={cerrar}
          >
            ❌ Cancelar
          </button>

        </div>

      </div>

    </div>
  );
}

export default ModalStock;