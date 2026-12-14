import { useState } from "react";

function ModalProductos({
  mostrar,
  cerrar,
  distribuidores,
  guardarProductos
}) {

  const [producto, setProducto] = useState({
    nombre: "",
    descripcion: "",
    precio: "",
    stock: "",
    codigo_barras: "",
    id_distribuidor: "",
    imagen: null
  });

  const [lista, setLista] = useState([]);

  if (!mostrar) return null;

const agregarProducto = () => {

  if (
    !producto.nombre ||
    !producto.precio ||
    !producto.stock ||
    !producto.codigo_barras ||
    !producto.id_distribuidor ||
    !producto.imagen
  ) {
    alert("Complete todos los campos");
    return;
  }

  setLista([
    ...lista,
    producto
  ]);

  setProducto({
    nombre: "",
    descripcion: "",
    precio: "",
    stock: "",
    codigo_barras: "",
    id_distribuidor: "",
    imagen: null
  });
};

  const eliminarProducto = (index) => {

    setLista(
      lista.filter(
        (_, i) => i !== index
      )
    );

  };

  return (
    <div className="modal-overlay">

     <div className="modal-productos">

  <div className="modal-header">
    <h2>📦 Registrar Productos</h2>
  </div>

  <div className="form-grid">

    <input
      placeholder="Nombre del producto"
      value={producto.nombre}
      onChange={(e) =>
        setProducto({
          ...producto,
          nombre: e.target.value
        })
      }
    />

    <input
      placeholder="Código de barras"
      value={producto.codigo_barras}
      onChange={(e) =>
        setProducto({
          ...producto,
          codigo_barras: e.target.value
        })
      }
    />

    <input
      type="number"
      placeholder="Precio"
      value={producto.precio}
      onChange={(e) =>
        setProducto({
          ...producto,
          precio: e.target.value
        })
      }
    />

    <input
      type="number"
      placeholder="Stock"
      value={producto.stock}
      onChange={(e) =>
        setProducto({
          ...producto,
          stock: e.target.value
        })
      }
    />

    <select
      value={producto.id_distribuidor}
      onChange={(e) =>
        setProducto({
          ...producto,
          id_distribuidor: e.target.value
        })
      }
    >
      <option value="">
        Seleccione Distribuidor
      </option>

      {distribuidores.map((d) => (
        <option key={d.id} value={d.id}>
          {d.nombre}
        </option>
      ))}
    </select>

    <input
      type="file"
      onChange={(e) =>
        setProducto({
          ...producto,
          imagen: e.target.files[0]
        })
      }
    />

    <textarea
      className="descripcion"
      placeholder="Descripción del producto"
      value={producto.descripcion}
      onChange={(e) =>
        setProducto({
          ...producto,
          descripcion: e.target.value
        })
      }
    />

  </div>

  {producto.imagen && (
    <div className="preview-imagen">
      <img
        src={URL.createObjectURL(producto.imagen)}
        alt="preview"
      />
    </div>
  )}

  <button
    className="btn-agregar"
    onClick={agregarProducto}
  >
    ➕ Agregar a Lista
  </button>

  <hr />

  <h3>🛒 Productos Pendientes</h3>

  <div className="lista-productos">

    {lista.map((p, index) => (
      <div
        key={index}
        className="card-producto"
      >
        <span>{p.nombre}</span>

        <button
          onClick={() =>
            eliminarProducto(index)
          }
        >
          ❌
        </button>
      </div>
    ))}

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
      onClick={() => {
        if (lista.length === 0) {
          alert("No hay productos para registrar");
          return;
        }

        guardarProductos(lista);
      }}
    >
      💾 Registrar Todos
    </button>

  </div>

</div>

    </div>
  );
}

export default ModalProductos;