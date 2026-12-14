import { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";


function ModalEditarProducto({
  mostrar,
  cerrar,
  producto,
  distribuidores,
  categorias,
  actualizarLista
}) {

const [guardando, setGuardando] =
  useState(false);

const [datos, setDatos] = useState({
  nombre: "",
  descripcion: "",
  precio: "",
  stock: "",
  codigo_barras: "",
  id_distribuidor: "",
  id_categoria: "",
  imagen: null
});


useEffect(() => {

  if (producto) {

    console.log("PRODUCTO EDITAR:", producto);

   setDatos({
  nombre: producto.nombre || "",
  descripcion: producto.descripcion || "",
  precio: producto.precio || "",
  stock: producto.stock || "",
  codigo_barras: producto.codigo_barras || "",
  id_distribuidor: producto.id_distribuidor || "",
  id_categoria: producto.categoria_id || "",
  imagen: null
});
  }

}, [producto]);

  if (!mostrar || !producto) return null;

 const guardarCambios = async () => {

  if (!datos.nombre.trim()) {
  return Swal.fire(
    "Advertencia",
    "Ingrese un nombre",
    "warning"
  );
}

if (!datos.codigo_barras.trim()) {
  return Swal.fire(
    "Advertencia",
    "Ingrese el código de barras",
    "warning"
  );
}

if (!datos.id_categoria) {
  return Swal.fire(
    "Advertencia",
    "Seleccione una categoría",
    "warning"
  );
}

if (!datos.id_distribuidor) {
  return Swal.fire(
    "Advertencia",
    "Seleccione un distribuidor",
    "warning"
  );
}

if (parseFloat(datos.precio) <= 0) {
  return Swal.fire(
    "Advertencia",
    "Precio inválido",
    "warning"
  );
}

if (parseInt(datos.stock) < 0) {
  return Swal.fire(
    "Advertencia",
    "Stock inválido",
    "warning"
  );
}
  try {


    setGuardando(true);
    const formData = new FormData();

    formData.append(
      "nombre",
      datos.nombre
    );

    formData.append(
      "descripcion",
      datos.descripcion
    );

    formData.append(
      "precio",
      datos.precio
    );

    formData.append(
      "stock",
      datos.stock
    );

    formData.append(
      "codigo_barras",
      datos.codigo_barras
    );

    formData.append(
      "id_distribuidor",
      datos.id_distribuidor
    );

    if (datos.imagen) {

      formData.append(
        "imagen",
        datos.imagen
      );

    }
    formData.append(
  "id_categoria",
  datos.id_categoria
);

    await axios.put(
      `http://localhost:4000/productos/${producto.id}`,
      formData
    );

    Swal.fire({
      icon: "success",
      title: "Actualizado",
      text: "Producto actualizado correctamente"
    });

    actualizarLista();

    cerrar();

  } catch (error) {

    console.error(error);

    Swal.fire({
      icon: "error",
      title: "Error",
      text: "No se pudo actualizar"
    });

  }
  finally {

    setGuardando(false);

  }

};


  return (
    <div className="modal-overlay">

      <div className="modal-productos">

        <h2>
          ✏️ Editar Producto
        </h2>

        <div className="form-grid">

          <input
            type="text"
            placeholder="Nombre"
            value={datos.nombre}
            onChange={(e) =>
              setDatos({
                ...datos,
                nombre: e.target.value
              })
            }
          />

          <input
            type="text"
            placeholder="Código de Barras"
            value={datos.codigo_barras}
            onChange={(e) =>
              setDatos({
                ...datos,
                codigo_barras: e.target.value
              })
            }
          />

         <input
  type="number"
  step="0.01"
  placeholder="Precio"
  value={datos.precio}
  onChange={(e) =>
    setDatos({
      ...datos,
      precio: e.target.value
    })
  }
/>

          <input
            type="number"
            placeholder="Stock"
            value={datos.stock}
            onChange={(e) =>
              setDatos({
                ...datos,
                stock: e.target.value
              })
            }
          />

          <select
            value={datos.id_distribuidor}
            onChange={(e) =>
              setDatos({
                ...datos,
                id_distribuidor:
                  e.target.value
              })
            }
          >

     
            <option value="">
              Seleccione Distribuidor
            </option>

           {distribuidores?.map((d) => (

              <option
                key={d.id}
                value={d.id}
              >
                {d.nombre}
              </option>

            ))}
          </select>

            <select
  value={datos.id_categoria}
  onChange={(e) =>
    setDatos({
      ...datos,
      id_categoria: e.target.value
    })
  }
>

  <option value="">
    Seleccione Categoría
  </option>

  {categorias?.map((c) => (

    <option
      key={c.id}
      value={c.id}
    >
      {c.nombre}
    </option>

  ))}

</select>
      <input
  type="file"
  accept="image/*"
  onChange={(e) =>
    setDatos({
      ...datos,
      imagen: e.target.files[0]
    })
  }
/> 

{datos.imagen && (
  <small>
    📷 {datos.imagen.name}
  </small>
)}

          <div></div>

          <textarea
            className="descripcion"
            placeholder="Descripción"
            value={datos.descripcion}
            onChange={(e) =>
              setDatos({
                ...datos,
                descripcion:
                  e.target.value
              })
            }
          />

        </div>

        <div className="preview-imagen">

       <img
  src={
    datos.imagen
      ? URL.createObjectURL(datos.imagen)
      : `http://localhost:4000${producto.imagen}`
  }
  alt={producto.nombre}
/>

        </div>

<div className="info-actual">

  <p>
    <strong>Categoría actual:</strong>
    {" "}
    {producto.categoria}
  </p>

  <p>
    <strong>Distribuidor actual:</strong>
    {" "}
    {producto.distribuidor}
  </p>

</div>
        <div className="acciones-modal">

          <button
            className="btn-cancelar"
            onClick={cerrar}
          >
            Cancelar
          </button>

        <button
  className="btn-guardar"
  onClick={guardarCambios}
  disabled={guardando}
>
  {
    guardando
      ? "Guardando..."
      : "💾 Guardar Cambios"
  }
</button>

        </div>

      </div>

    </div>
  );
}

export default ModalEditarProducto;