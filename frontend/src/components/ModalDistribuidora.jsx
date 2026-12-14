import { useEffect, useState } from "react";
import Swal from "sweetalert2";

import "../styles/distribuidoras.css";

import guardarIcon from "../assets/icons/guardar.png";
import putIcon from "../assets/icons/reemplazar.png";
import cerrarIcon from "../assets/icons/boton-x.png";
import limpiarIcon from "../assets/icons/x.png";
import volverIcon from "../assets/icons/volver.png";
import deleteIcon from "../assets/icons/delete.png";


import {
  obtenerDistribuidorasService,
  crearDistribuidoraService,
  editarDistribuidoraService,
  eliminarDistribuidoraService
} from "../services/distribuidoraService";


function ModalDistribuidora({
  mostrar,
  cerrar,
  actualizarLista
}) {

  const [
    distribuidoras,
    setDistribuidoras
  ] = useState([]);

  const [
    idSeleccionado,
    setIdSeleccionado
  ] = useState(null);

  const [
    guardando,
    setGuardando
  ] = useState(false);

  const [
    datosOriginales,
    setDatosOriginales
  ] = useState(null);

  const [
    datos,
    setDatos
  ] = useState({
    nombre: "",
    telefono: "",
    correo: "",
    direccion: ""
  });

  useEffect(() => {

    if (mostrar) {

      cargarDistribuidoras();

      limpiarFormulario();

    }

  }, [mostrar]);

  const cargarDistribuidoras =
    async () => {

      try {

        const res =
          await obtenerDistribuidorasService();

        setDistribuidoras(
          res.data
        );

      } catch (error) {

        console.error(error);

      }

    };

  const seleccionarDistribuidora =
    (dist) => {

      setIdSeleccionado(
        dist.id
      );

      setDatos({

        nombre:
          dist.nombre || "",

        telefono:
          dist.telefono || "",

        correo:
          dist.correo || "",

        direccion:
          dist.direccion || ""

      });

      setDatosOriginales(
        dist
      );

    };

  const limpiarFormulario =
    () => {

      setIdSeleccionado(
        null
      );

      setDatosOriginales(
        null
      );

      setDatos({

        nombre: "",
        telefono: "",
        correo: "",
        direccion: ""

      });

    };

  const guardarDistribuidora =
    async () => {

      if (!datos.nombre.trim()) {

        return Swal.fire(
          "Advertencia",
          "Ingrese el nombre de la distribuidora",
          "warning"
        );

      }

      if (
        datos.correo &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
          datos.correo
        )
      ) {

        return Swal.fire(
          "Advertencia",
          "Correo inválido",
          "warning"
        );

      }

      try {

        setGuardando(true);

        if (idSeleccionado) {

          const resultado =
            await Swal.fire({

              title:
                "¿Actualizar distribuidora?",

              html: `
                <b>
                  ${datosOriginales.nombre}
                </b>
                <br>
                ⬇️
                <br>
                <b>
                  ${datos.nombre}
                </b>
              `,

              icon: "question",

              showCancelButton: true,

              confirmButtonColor:
                "#2563eb",

              cancelButtonColor:
                "#d33",

              confirmButtonText:
                "Sí, actualizar",

              cancelButtonText:
                "Cancelar"

            });

          if (
            !resultado.isConfirmed
          ) {

            setGuardando(false);

            return;

          }

          await editarDistribuidoraService(
            idSeleccionado,
            datos
          );

          Swal.fire({

            icon: "success",

            title:
              "Actualizado",

            html: `
              Distribuidora modificada:
              <br><br>
              <b>
                ${datosOriginales.nombre}
              </b>
              ➜
              <b>
                ${datos.nombre}
              </b>
            `

          });

        } else {

          await crearDistribuidoraService(
            datos
          );

          Swal.fire(
            "Registrado",
            "Distribuidora creada correctamente",
            "success"
          );

        }

        await cargarDistribuidoras();

        await actualizarLista();

        limpiarFormulario();

      } catch (error) {

        console.error(error);

        Swal.fire(
          "Error",
          "No se pudo guardar la distribuidora",
          "error"
        );

      } finally {

        setGuardando(false);

      }

    };

const eliminarDistribuidora =
  async () => {

    if (!idSeleccionado)
      return;

    const resultado =
      await Swal.fire({

        title:
          "¿Eliminar distribuidora?",

        html: `
          Se eliminará:
          <br><br>
          <b>
            ${datosOriginales.nombre}
          </b>
        `,

        icon: "warning",

        showCancelButton: true,

        confirmButtonColor:
          "#dc2626",

        cancelButtonColor:
          "#6b7280",

        confirmButtonText:
          "Sí, eliminar",

        cancelButtonText:
          "Cancelar"

      });

    if (!resultado.isConfirmed)
      return;

    try {

      await eliminarDistribuidoraService(
        idSeleccionado
      );

      Swal.fire(
        "Eliminado",
        "La distribuidora fue eliminada correctamente",
        "success"
      );

      await cargarDistribuidoras();

      await actualizarLista();

      limpiarFormulario();

    } catch (error) {

      Swal.fire(
        "Error",
        "No se pudo eliminar la distribuidora",
        "error"
      );

    }

};

  if (!mostrar)
    return null;

  return (

    <div className="modal-overlay">

      <div className="modal-distribuidora-admin">

        <h2>
          🚚 Gestión de Distribuidoras
        </h2>

        <p className="subtitulo-distribuidora">
          Administre las distribuidoras
          disponibles para el abastecimiento
          de productos.
        </p>

        <div className="contenedor-distribuidoras">

          <div className="panel-tabla-distribuidora">

            <h3>
              Distribuidoras Registradas
            </h3>

            <table>

              <thead>

                <tr>

                  <th>ID</th>

                  <th>Nombre</th>

                  <th>Teléfono</th>

                </tr>

              </thead>

              <tbody>

                {
                  distribuidoras.map(
                    (dist) => (

                    <tr
                      key={dist.id}
                      onClick={() =>
                        seleccionarDistribuidora(
                          dist
                        )
                      }
                      className={
                        idSeleccionado ===
                        dist.id
                          ? "fila-activa"
                          : ""
                      }
                    >

                      <td>
                        {dist.id}
                      </td>

                      <td>
                        {dist.nombre}
                      </td>

                      <td>
                        {dist.telefono}
                      </td>

                    </tr>

                  ))
                }

              </tbody>

            </table>

          </div>

          <div className="panel-formulario-distribuidora">

            <h3>

              {
                idSeleccionado
                  ? "Editar Distribuidora"
                  : "Insertar Nueva Distribuidora"
              }

            </h3>

            {
              idSeleccionado && (

                <>

                  <label>
                    Nombre Actual
                  </label>

                  <input
                    type="text"
                    value={
                      datosOriginales?.nombre
                    }
                    disabled
                    className="input-bloqueado"
                  />

                  <label>
                    Nuevo Nombre
                  </label>

                </>

              )
            }

            <div className="input-con-icono">

              <input
                type="text"
                placeholder="Nombre"
                value={datos.nombre}
                onChange={(e) =>
                  setDatos({
                    ...datos,
                    nombre:
                      e.target.value
                  })
                }
              />

              {
                datos.nombre && (

                  <button
                    type="button"
                    className="btn-limpiar-input"
                    onClick={
                      limpiarFormulario
                    }
                  >

                    <img
                      src={limpiarIcon}
                      alt="Limpiar"
                    />

                  </button>

                )
              }

            </div>

            <input
              type="text"
              placeholder="Teléfono"
              value={datos.telefono}
              onChange={(e) =>
                setDatos({
                  ...datos,
                  telefono:
                    e.target.value
                })
              }
            />

            <input
              type="email"
              placeholder="Correo"
              value={datos.correo}
              onChange={(e) =>
                setDatos({
                  ...datos,
                  correo:
                    e.target.value
                })
              }
            />

            <textarea
              placeholder="Dirección"
              value={datos.direccion}
              onChange={(e) =>
                setDatos({
                  ...datos,
                  direccion:
                    e.target.value
                })
              }
            />

            <p className="texto-ayuda">

              {
                idSeleccionado
                  ? "Seguro que desea modificar esta distribuidora."
                  : "Ingrese los datos de la nueva distribuidora."
              }

            </p>

            <div className="acciones-distribuidora">

              <button
                className="btn-principal-distribuidora"
                onClick={
                  guardarDistribuidora
                }
                disabled={
                  guardando
                }
              >

                <img
                  src={
                    idSeleccionado
                      ? putIcon
                      : guardarIcon
                  }
                  alt=""
                  className="icono-boton"
                />

                {
                  guardando
                    ? "Guardando..."
                    : idSeleccionado
                    ? "Actualizar Distribuidora"
                    : "Insertar Distribuidora"
                }

              </button>

              {
                idSeleccionado && (

                  <div className="acciones-secundarias">

  <button
    className="btn-eliminar-distribuidora"
    onClick={
      eliminarDistribuidora
    }
  >

    <img
      src={deleteIcon}
      alt=""
      className="icono-boton"
    />

    Eliminar

  </button>

  <button
    className="btn-volver-distribuidora"
    onClick={
      limpiarFormulario
    }
  >

    <img
      src={volverIcon}
      alt=""
      className="icono-boton"
    />

    Volver

  </button>

</div>

                )
              }

            </div>

            <p className="texto-ayuda">

              {
                idSeleccionado
                  ? ""
                  : "Si desea editar una distribuidora haga click sobre una fila de la tabla."
              }

            </p>

          </div>

        </div>

        <button
          className="btn-cerrar-modal"
          onClick={cerrar}
        >

          <img
            src={cerrarIcon}
            alt="Cerrar"
            className="icono-cerrar"
          />

        </button>

      </div>

    </div>

  );

}

export default ModalDistribuidora;