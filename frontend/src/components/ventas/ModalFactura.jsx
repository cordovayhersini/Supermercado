import { useEffect, useRef } from "react";

function ModalFactura({

  mostrarModal,
  setMostrarModal,

  cliente,
  setCliente,

  nit,
  setNit,

  total,

  montoRecibido,
  calcularCambio,

  cambio,

  confirmarVenta,

  // NUEVOS PROPS
  buscarClientes,
  mostrarClientes,
  clientesBusqueda,
  seleccionarCliente

}) {

  const inputDineroRef = useRef();

  // AUTOFOCUS
  useEffect(() => {

    if (mostrarModal) {

      inputDineroRef.current.focus();

    }

  }, [mostrarModal]);

  // CERRAR CON ESC
  useEffect(() => {

    const cerrarModal = (e) => {

      if (e.key === "Escape") {

        setMostrarModal(false);

      }

    };

    window.addEventListener(
      "keydown",
      cerrarModal
    );

    return () => {

      window.removeEventListener(
        "keydown",
        cerrarModal
      );

    };

  }, []);

  if (!mostrarModal) return null;

  return (

    <div className="modal-overlay">

      <div className="modal-factura">

        <h2>
          Facturación
        </h2>

        {/* CLIENTE */}
        <div className="grupo-input">

          <label>
            Nombre Cliente
          </label>

          <div className="autocomplete">

            <input
              type="text"
              placeholder="Nombre o Empresa"
              value={cliente}

              onChange={(e) =>
                buscarClientes(
                  e.target.value
                )
              }
            />

            {mostrarClientes &&
             clientesBusqueda.length > 0 && (

              <div className="lista-clientes">

                {clientesBusqueda.map((c) => (

                  <div
                    key={c.id}

                    className="cliente-item"

                    onClick={() =>
                      seleccionarCliente(c)
                    }
                  >

                    {

                      c.apellidos

                      ? `${c.nombres}
                         ${c.apellidos}`

                      : c.nombres

                    }

                    {" - "}
                    {c.nit_ci}

                  </div>

                ))}

              </div>

            )}

          </div>

        </div>

        {/* NIT */}
        <div className="grupo-input">

          <label>
            NIT / CI
          </label>

          <input
            type="text"
            value={nit}
            onChange={(e) =>
              setNit(e.target.value)
            }
            placeholder="Ingrese NIT"
          />

        </div>

        {/* TOTAL */}
        <div className="grupo-input">

          <label>
            Total a Pagar
          </label>

          <input
            type="text"
            value={`Bs ${total.toFixed(2)}`}
            disabled
          />

        </div>

        {/* DINERO */}
        <div className="grupo-input">

          <label>
            Dinero Recibido
          </label>

          <input
            ref={inputDineroRef}

            type="number"

            value={montoRecibido}

            onChange={(e) =>
              calcularCambio(
                e.target.value
              )
            }

            placeholder="0.00"

            onKeyDown={(e) => {

              if (e.key === "Enter") {

                confirmarVenta();

              }

            }}
          />

        </div>

        {/* CAMBIO */}
        <div className="cambio-box">

          <span>
            Cambio:
          </span>

          <strong>
            Bs {cambio.toFixed(2)}
          </strong>

        </div>

        {/* BOTONES */}
        <div className="acciones-modal">

          <button
            className="btn-cerrar"

            onClick={() =>
              setMostrarModal(false)
            }
          >
            Cancelar
          </button>

          <button
            className="btn-confirmar"

            onClick={confirmarVenta}
          >
            Confirmar Venta
          </button>

        </div>

      </div>

    </div>

  );

}

export default ModalFactura;