import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import "../styles/categorias.css";

import guardarIcon from "../assets/icons/guardar.png";
import putIcon from "../assets/icons/reemplazar.png";
import cerrarIcon from "../assets/icons/boton-x.png";
import limpiarIcon from "../assets/icons/x.png";
import volverIcon from "../assets/icons/volver.png";


import deleteIcon from "../assets/icons/delete.png";

import {
  crearCategoriaService,
  editarCategoriaService,
  obtenerCategoriasService,
  eliminarCategoriaService
} from "../services/categoriaService";





function ModalCategoria({
  mostrar,
  cerrar,
  actualizarLista
}) {
  const [categorias, setCategorias] =
    useState([]);


    const [nombreOriginal,
  setNombreOriginal] =
  useState("");

  const [idSeleccionado,
    setIdSeleccionado] =
    useState(null);

  const [nombre,
    setNombre] =
    useState("");

  const [guardando,
    setGuardando] =
    useState(false);

  useEffect(() => {
    if (mostrar) {
      cargarCategorias();
    }
  }, [mostrar]);

  const cargarCategorias =
    async () => {
      try {
        const res =
          await obtenerCategoriasService();

        setCategorias(res.data);
      } catch (error) {
        console.log(error);
      }
    };

 
  const seleccionarCategoria =
  (cat) => {

    setIdSeleccionado(cat.id);

    setNombre(cat.nombre);

    setNombreOriginal(
      cat.nombre
    );

  };

  const limpiarFormulario = () => {

  setIdSeleccionado(null);

  setNombre("");

  setNombreOriginal("");

};

  const guardarCategoria =
    async () => {

      if (!nombre.trim()) {

        return Swal.fire(
          "Advertencia",
          "Ingrese un nombre",
          "warning"
        );

      }

      try {

        setGuardando(true);


       if (idSeleccionado) {

  const resultado =
    await Swal.fire({

      title:
        "¿Actualizar categoría?",

      html: `
        <b>${nombreOriginal}</b>
        <br>
        ⬇️
        <br>
        <b>${nombre}</b>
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

  if (!resultado.isConfirmed) {

    setGuardando(false);

    return;

  }

  await editarCategoriaService(
    idSeleccionado,
    {
      nombre
    }
  );

  Swal.fire({
    icon: "success",
    title: "Actualizado",
    html: `
      Categoría modificada:
      <br><br>
      <b>${nombreOriginal}</b>
      ➜
      <b>${nombre}</b>
    `
  });

} else {

          await crearCategoriaService({
            nombre
          });

          Swal.fire(
            "Registrado",
            "Categoría creada",
            "success"
          );

        }

        await cargarCategorias();

        await actualizarLista();

        limpiarFormulario();

      } catch (error) {

        Swal.fire(
          "Error",
          "No se pudo guardar",
          "error"
        );

      } finally {

        setGuardando(false);

      }

    };

  const eliminarCategoria = async () => {

  if (!idSeleccionado) return;

  const resultado = await Swal.fire({
    title: "¿Eliminar categoría?",
    html: `
      Se eliminará:
      <br><br>
      <b>${nombreOriginal}</b>
    `,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#dc2626",
    cancelButtonColor: "#6b7280",
    confirmButtonText: "Sí, eliminar",
    cancelButtonText: "Cancelar"
  });

  if (!resultado.isConfirmed) return;

  try {

    await eliminarCategoriaService(
      idSeleccionado
    );

    Swal.fire(
      "Eliminado",
      "La categoría fue eliminada correctamente",
      "success"
    );

    await cargarCategorias();

    await actualizarLista();

    limpiarFormulario();

  } catch (error) {

    Swal.fire(
      "Error",
      "No se pudo eliminar la categoría",
      "error"
    );

  }
};
    

  if (!mostrar) return null;

  return (
    <div className="modal-overlay">

      <div className="modal-categoria-admin">

        <h2>
          📂 Gestión de Categorías
        </h2>
<p className="subtitulo-categoria">
  Administre las categorías disponibles para sus productos.
</p>
        <div className="contenedor-categorias">

          <div className="panel-tabla">

            <h3>
              Categorías Registradas
            </h3>

            <table>

              <thead>

                <tr>

                  <th>ID</th>

                  <th>Nombre</th>

                </tr>

              </thead>

              <tbody>

                {
                  categorias.map(
                    (cat) => (

                   <tr
  key={cat.id}
  onClick={() =>
    seleccionarCategoria(cat)
  }
  className={
    idSeleccionado === cat.id
      ? "fila-activa"
      : ""
  }
>

                      <td>
                        {cat.id}
                      </td>

                      <td>
                        {cat.nombre}
                      </td>

                    </tr>

                  ))
                }

              </tbody>

            </table>

          </div>

          <div className="panel-formulario">

  <h3>
    {
      idSeleccionado
        ? "Editar Categoría"
        : "Insertar Nueva Categoría"
    }
  </h3>

  {
    idSeleccionado && (
      <>
        <label className="label-categoria">
          Nombre Actual
        </label>

        <input
          type="text"
          value={nombreOriginal}
          disabled
          className="input-bloqueado"
        />

        <label className="label-categoria">
          Nuevo Nombre
        </label>
      </>
    )
  }

  <div className="input-con-icono">

    <input
      type="text"
      placeholder={
        idSeleccionado
          ? "Nuevo nombre"
          : "Nombre categoría"
      }
      value={nombre}
      onChange={(e) =>
        setNombre(e.target.value)
      }
    />

  

    {
      nombre && (
        <button
          type="button"
          className="btn-limpiar-input"
          onClick={limpiarFormulario}
        >
          <img
            src={limpiarIcon}
            alt="Limpiar"
          />
        </button>
      )
    }
    

  </div>

  <p className="texto-ayuda">
    {
      idSeleccionado
        ? "Seguro que desea modificar esta categoría."
        : "Ingrese el nombre de la nueva categoría."
    }
  </p>
 


<div className="acciones-categoria">

  <button
    className="btn-principal-categoria"
    onClick={guardarCategoria}
    disabled={guardando}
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
        ? "Actualizar Categoría"
        : "Insertar Categoría"
    }
  </button>

  {idSeleccionado && (
    <div className="acciones-secundarias">

      <button
        className="btn-eliminar-categoria"
        onClick={eliminarCategoria}
      >
        <img
          src={deleteIcon}
          alt=""
          className="icono-boton"
        />
        Eliminar
      </button>

      <button
        className="btn-volver-categoria"
        onClick={limpiarFormulario}
      >
        <img
          src={volverIcon}
          alt=""
          className="icono-boton"
        />
        Volver
      </button>

    </div>
  )}

</div>

 <p className="texto-ayuda">
    {
      idSeleccionado
        ? ""
        : "Si desea editar o modificar un producto haga click en la fila del producto a modificar."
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

export default ModalCategoria;