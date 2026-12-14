import { FaTrash } from "react-icons/fa";

function TablaVentas({

  carrito,
  eliminarProducto

}) {

  return (

    <div className="tabla-container">

      <table className="tabla-ventas">

        <thead>

          <tr>

            <th>Producto</th>

            <th>Precio</th>

            <th>Cantidad</th>

            <th>Subtotal</th>

            <th>Acción</th>

          </tr>

        </thead>

        <tbody>

          {
            carrito.length > 0 ? (

              carrito.map((item) => (

                <tr key={item.id}>

                  {/* PRODUCTO */}
                  <td>

                    <div className="producto-tabla">

                    

                      <div>

                        <strong>
                          {item.nombre}
                        </strong>

                        <p>
                          Código:
                          {" "}
                          {item.codigo_barras}
                        </p>

                      </div>

                    </div>

                  </td>

                  {/* PRECIO */}
                  <td>

                    Bs {Number(item.precio).toFixed(2)}

                  </td>

                  {/* CANTIDAD */}
                  <td>

                    {item.cantidad}

                  </td>

                  {/* SUBTOTAL */}
                  <td>

                    Bs {
                      (
                        item.precio *
                        item.cantidad
                      ).toFixed(2)
                    }

                  </td>

                  {/* ACCION */}
                  <td>

                    <button
                      className="btn-eliminar"
                      onClick={() =>
                        eliminarProducto(item.id)
                      }
                    >

                      <FaTrash />

                    </button>

                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td
                  colSpan="5"
                  className="sin-productos"
                >

                  No hay productos agregados

                </td>

              </tr>

            )
          }

        </tbody>

      </table>

    </div>

  );

}

export default TablaVentas;