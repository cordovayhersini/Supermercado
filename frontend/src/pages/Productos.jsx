import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/productos.css";
import "../styles/categorias.css";

import Swal from "sweetalert2";
import ModalProductos from "../components/ModalProductos";
import ModalEditarProducto from "../components/ModalEditarProducto";
import agregarIcon from "../assets/icons/agregar.png";

import ModalDistribuidora from "../components/ModalDistribuidora";
import ModalCategoria from "../components/ModalCategorias";
import ModalStock from "../components/ModalStock";

import {
  obtenerConfiguracionesStockService
} from "../services/stockService";

import {

  buscarProductosService,

  obtenerCategoriasService,

  obtenerDistribuidorasService,

  obtenerProductosService,

  eliminarProductoService,

  crearProductoService

} from "../services/productosService";


//buscar productos 



function Productos() {

const [mostrarModal, setMostrarModal] =
  useState(false);


 

  const [productos, setProductos] = useState([]);
  const [distribuidores, setDistribuidores] = useState([]);
const [idDistribuidor, setIdDistribuidor] = useState("");
 
const [vista, setVista] = useState("lista");


const [productoSeleccionado, setProductoSeleccionado] = useState(null);


const [mostrarEditar, setMostrarEditar] =
  useState(false);

const [productoEditar, setProductoEditar] =
  useState(null);


//filtros de busqueda 
const [busqueda, setBusqueda] = useState("");

const [categoria, setCategoria] =
  useState("");

const [distribuidora, setDistribuidora] =
  useState("");

const [categorias, setCategorias] =
  useState([]);

//busqueda productos 

const [
  mostrarModalDistribuidora,
  setMostrarModalDistribuidora
] = useState(false);

const [
  mostrarModalCategoria,
  setMostrarModalCategoria
] = useState(false);

const [
  distribuidoraEditar,
  
  setDistribuidoraEditar
] = useState(null);

const [
  categoriaEditar,
  setCategoriaEditar
] = useState(null);

const [ordenPrecio, setOrdenPrecio] = useState("");


const [filtroStock, setFiltroStock] = useState("");


const [mostrarStockMinimo, setMostrarStockMinimo] =
  useState(false);

const [mostrarStockIdeal, setMostrarStockIdeal] =
  useState(false);

  

const [ocultarId, setOcultarId] =
  useState(false);

const [
  mostrarModalStock,
  setMostrarModalStock
] = useState(false);

const [
  stockEditar,
  setStockEditar
] = useState(null);

const [configStock, setConfigStock] =
  useState(null);



const obtenerConfiguracionesStock = async () => {

  try {

    const response =
      await obtenerConfiguracionesStockService();

    setConfigStock(response.data);

  } catch (error) {

    console.error(error);

  }

};


//obtener categorias 
const obtenerCategorias = async () => {
  try {

    const response =
      await obtenerCategoriasService();

    setCategorias(response.data);

  } catch (error) {

    console.error(error);

  }
};

  // OBTENER PRODUCTOS
const obtenerProductos = async () => {
  try {

    const response =
      await obtenerProductosService();

    setProductos(response.data);

    if (response.data.length > 0) {
      setProductoSeleccionado(
        response.data[0]
      );
    }

  } catch (error) {

    console.error(error);

  }
};

//buscar productos 
const buscarProductos = async (
  texto = busqueda,
  categoriaFiltro = categoria,
  distribuidoraFiltro = distribuidora
) => {

  setBusqueda(texto);

  try {

    const response =
      await buscarProductosService(
        texto,
        categoriaFiltro,
        distribuidoraFiltro
      );

    setProductos(response.data);

  } catch (error) {

    console.error(error);

  }

};

// OBTENER DISTRIBUIDORES
const obtenerDistribuidores = async () => {
  try {

    const response = await obtenerDistribuidorasService();

    setDistribuidores(response.data);

  } catch (error) {
    console.error(error);
  }
};

const guardarProductos = async (
  lista
) => {

  try {

    for (const producto of lista) {

      const formData =
        new FormData();

        formData.append(
  "id_categoria",
  producto.id_categoria
);
      formData.append(
        "nombre",
        producto.nombre
      );

      formData.append(
        "descripcion",
        producto.descripcion
      );

      formData.append(
        "precio",
        producto.precio
      );

      formData.append(
        "stock",
        producto.stock
      );

      formData.append(
        "codigo_barras",
        producto.codigo_barras
      );

      formData.append(
        "id_distribuidor",
        producto.id_distribuidor
      );

      formData.append(
        "categoria_id",
        1
      );

      formData.append(
        "imagen",
        producto.imagen
      );
      

    await crearProductoService(formData);

    }

    obtenerProductos();

    setMostrarModal(false);

  } catch (error) {

    console.error(error);

  }

};

const eliminarProducto = async (id) => {

  const resultado = await Swal.fire({
    title: "¿Eliminar producto?",
    text: "Esta acción no se puede deshacer",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Sí, eliminar",
    cancelButtonText: "Cancelar"
  });

  if (!resultado.isConfirmed) return;

  try {

  await eliminarProductoService(id);

    Swal.fire(
      "Eliminado",
      "Producto eliminado correctamente",
      "success"
    );

    obtenerProductos();

  } catch (error) {

    console.error(error);

    Swal.fire(
      "Error",
      "No se pudo eliminar",
      "error"
    );

  }
};

const editarProducto = (producto) => {

  setProductoEditar(producto);

  setMostrarEditar(true);

};

useEffect(() => {

  obtenerProductos();

  obtenerDistribuidores();

  obtenerCategorias();

  obtenerConfiguracionesStock();

}, []);

const productosFiltrados = [...productos]
  .filter((producto) => {

    const stock = Number(producto.stock);

    const configuracion =
      configStock?.find(
        (c) =>
          Number(c.id_producto) ===
          Number(producto.id)
      );

    const stockMinimo =
      configuracion?.stock_minimo || 10;

    if (filtroStock === "agotado") {
      return stock <= 0;
    }

    if (filtroStock === "bajo") {
      return (
        stock > 0 &&
        stock <= stockMinimo
      );
    }

    if (filtroStock === "disponible") {
      return stock > stockMinimo;
    }

    return true;
  });

if (ordenPrecio === "asc") {
  productosFiltrados.sort(
    (a, b) => Number(a.precio) - Number(b.precio)
  );
}

if (ordenPrecio === "desc") {
  productosFiltrados.sort(
    (a, b) => Number(b.precio) - Number(a.precio)
  );
}

const stockConfigMap = Object.fromEntries(
  (configStock || []).map((c) => [
    Number(c.id_producto),
    c
  ])
);

  return (

    
    <div className="container">

      <h1 className="titulo">
        🛒 Sistema de Supermercado
      </h1>


   <div className="barra-superior">
    


<div className="filtros-productos">

  <input
    type="text"
    placeholder="🔍 Buscar por nombre o código"
    value={busqueda}
   onChange={(e) =>
  buscarProductos(e.target.value)
}
  />

<div className="filtro-con-boton">

  <select
    value={distribuidora}
    onChange={(e) => {

      setDistribuidora(
        e.target.value
      );

      buscarProductos(
        busqueda,
        categoria,
        e.target.value
      );

    }}
  >

    <option value="">
      Todas las distribuidoras
    </option>

    {distribuidores.map((d) => (

      <option
        key={d.id}
        value={d.id}
      >
        {d.nombre}
      </option>

    ))}

  </select>

<button
  className="btn-agregar-filtro"
  onClick={() => {

    setDistribuidoraEditar(null);

    setMostrarModalDistribuidora(true);

  }}
>
  <img
    src={agregarIcon}
    alt="Agregar"
    className="icono-agregar"
  />
</button>

</div>

<div className="filtro-con-boton">

  <select
    value={categoria}
    onChange={(e) => {

      setCategoria(
        e.target.value
      );

      buscarProductos(
        busqueda,
        e.target.value,
        distribuidora
      );

    }}
  >

    <option value="">
      Todas las categorías
    </option>

    {categorias.map((c) => (

      <option
        key={c.id}
        value={c.id}
      >
        {c.nombre}
      </option>

    ))}

  </select>

 <button
  className="btn-agregar-filtro"
  onClick={() => {

    setCategoriaEditar(null);

    setMostrarModalCategoria(true);

  }}
>
  <img
    src={agregarIcon}
    alt="Agregar"
    className="icono-agregar"
  />
</button>

</div>

  <select
  value={ordenPrecio}
  onChange={(e) => setOrdenPrecio(e.target.value)}
>
  <option value="">
    Precio: Cualquiera
  </option>

  <option value="desc">
    Mayor precio
  </option>

  <option value="asc">
    Menor precio
  </option>
</select>

<select
  value={filtroStock}
  onChange={(e) =>
    setFiltroStock(e.target.value)
  }
>
  <option value="">
    📦 Stock: Todos
  </option>

  <option value="agotado">
    ❌ Agotados
  </option>

  <option value="bajo">
    ⚠ Stock Bajo
  </option>

  <option value="disponible">
    ✅ Disponibles
  </option>
</select>
<button
  className="btn-agregar-filtro"
  onClick={() => {

    setStockEditar(null);

    setMostrarModalStock(true);

  }}
>
  ⚙️
</button>


</div> 



 <div className="switch-vista">

    <span
      className={
        vista === "lista"
          ? "texto-activo"
          : ""
      }
    >
      📋 Lista
    </span>

    <label className="switch">

      <input
        type="checkbox"
        checked={vista === "cards"}
        onChange={() =>
          setVista(
            vista === "lista"
              ? "cards"
              : "lista"
          )
        }
      />

      <span className="slider"></span>

    </label>

      <span
      className={
        vista === "cards"
          ? "texto-activo"
          : ""
      }
    >
      📦 Tarjetas
    </span>

  </div>
<div className="check-list">

<label className="check-stock-config">
  <input
    type="checkbox"
    checked={mostrarStockMinimo}
    onChange={(e) =>
      setMostrarStockMinimo(
        e.target.checked
      )
    }
  />
  Mostrar Stock Mínimo
</label>

<label className="check-stock-config">
  <input
    type="checkbox"
    checked={mostrarStockIdeal}
    onChange={(e) =>
      setMostrarStockIdeal(
        e.target.checked
      )
    }
  />
  Mostrar Stock Ideal
</label>

<label className="check-stock-config">
  <input
    type="checkbox"
    checked={ocultarId}
    onChange={(e) =>
      setOcultarId(
        e.target.checked
      )
    }
  />
  Ocultar ID
</label>

</div>

</div>



      {/* PRODUCTOS */}
   {vista === "cards" ? (
  <div className="contenedor-productos">

    {productosFiltrados.map((producto) => (

      <div key={producto.id} className="card">

        <h2 className="nombre">
          {producto.nombre}
        </h2>

        <p className="codigo">
          Código: {producto.codigo_barras}
        </p>

        <p className="distribuidor">
          Distribuidor: {producto.distribuidor}
        </p>

        <div className="contenido-card">

          <div className="columna-imagen">
            <img
              src={`http://localhost:4000${producto.imagen}`}
              alt={producto.nombre}
              className="imagen"
            />
          </div>

          <div className="columna-detalles">

            <p className="descripcion">
              {producto.descripcion}
            </p>

            <p className="precio">
              💰 Bs {producto.precio}
            </p>

            <p className="stock">
              📦 Stock: {producto.stock}
            </p>
<div className="acciones-producto">

  <button
    className="btn-editar"
    onClick={() => editarProducto(producto)}
  >
    ✏️ Editar
  </button>

  <button
    className="btn-eliminar"
    onClick={() => eliminarProducto(producto.id)}
  >
    🗑 Eliminar
  </button>

</div>


          </div>


        </div>
        

      </div>


    ))}
    

  </div>
) : (
<div className="contenedor-lista">


    
<div className="tabla-productos">

  <table>

    <thead>
      <tr>
       {!ocultarId && <th>ID</th>}
        <th>Nombre</th>
        <th>Código</th>
        <th>Distribuidor</th>
        <th>Categoria</th>

        <th>Precio</th>
        <th>Stock</th>

{mostrarStockMinimo && (
  <th>Stock Mín.</th>
)}

{mostrarStockIdeal && (
  <th>Stock Ideal</th>
)}

      </tr>
    </thead>

    <tbody>

    {productosFiltrados.map((producto) => {

  const config =
    stockConfigMap[Number(producto.id)];

  return (

    <tr
      key={producto.id}
      className={
        productoSeleccionado?.id === producto.id
          ? "fila-seleccionada"
          : ""
      }
      onClick={() =>
        setProductoSeleccionado(producto)
      }
    >

      {!ocultarId && (
  <td>{producto.id}</td>
)}
      <td>{producto.nombre}</td>
      <td>{producto.codigo_barras}</td>
      <td>{producto.distribuidor}</td>
      <td>{producto.categoria}</td>

      <td>Bs {producto.precio}</td>

      <td
  className={(() => {

    if (!config)
      return "";

    const stock =
      Number(producto.stock);

    const minimo =
      Number(config.stock_minimo);

    const ideal =
      Number(config.stock_ideal);

    if (stock <= minimo)
      return "stock-critico";

    if (stock < ideal)
      return "stock-medio";

    return "stock-ok";

  })()}
>
  {producto.stock}
</td>

{mostrarStockMinimo && (
  <td>
    {config?.stock_minimo ?? "-"}
  </td>
)}

{mostrarStockIdeal && (
  <td>
    {config?.stock_ideal ?? "-"}
  </td>
)}

    </tr>

  );

})}

    </tbody>

  </table>


</div>
<div className="panel-detalle">

  {productoSeleccionado ? (

    <>
    <div className="detalle-superior">

  <div className="detalle-info">

    <h2>{productoSeleccionado.nombre}</h2>

    <p>
      <strong>ID:</strong> {productoSeleccionado.id}
    </p>

    <p>
      <strong>Código:</strong> {productoSeleccionado.codigo_barras}
    </p>

    <p>
      <strong>Distribuidor:</strong> {productoSeleccionado.distribuidor}
    </p>

    <p>
      <strong>Precio:</strong> Bs {productoSeleccionado.precio}
    </p>

    <p>
      <strong>Stock:</strong> {productoSeleccionado.stock}
    </p>

  </div>

  <img
    src={`http://localhost:4000${productoSeleccionado.imagen}`}
    alt={productoSeleccionado.nombre}
    className="detalle-imagen"
  />

</div>

<div className="detalle-descripcion">

  <h3>Descripción</h3>

  <p>{productoSeleccionado.descripcion}</p>


</div>
<div className="acciones-producto">

  <button
    className="btn-editar"
    onClick={() =>
      editarProducto(productoSeleccionado)
    }
  >
    ✏️ Editar
  </button>

  <button
    className="btn-eliminar"
    onClick={() =>
      eliminarProducto(productoSeleccionado.id)
    }
  >
    🗑 Eliminar
  </button>

</div>
    </>

  ) : (

    <div className="sin-seleccion">
      Seleccione un producto
    </div>

  )}

</div>
  </div>
  
)}

<ModalStock
  mostrar={mostrarModalStock}
  cerrar={() => setMostrarModalStock(false)}
  configuracion={stockEditar}
  productos={productos}
actualizarLista={obtenerProductos}
/>

           <ModalProductos
      mostrar={mostrarModal}
      cerrar={() => setMostrarModal(false)}
      distribuidores={distribuidores}
      guardarProductos={guardarProductos}
    />

<ModalEditarProducto
  mostrar={mostrarEditar}
  cerrar={() => setMostrarEditar(false)}
  producto={productoEditar}
  distribuidores={distribuidores}
  categorias={categorias}
  actualizarLista={obtenerProductos}
/>

<ModalDistribuidora
  mostrar={mostrarModalDistribuidora}
  cerrar={() => setMostrarModalDistribuidora(false)}
  distribuidora={distribuidoraEditar}
  actualizarLista={obtenerDistribuidores}
/>

<ModalCategoria
  mostrar={mostrarModalCategoria}
  cerrar={() =>
    setMostrarModalCategoria(false)
  }
  categoria={categoriaEditar}
  actualizarLista={obtenerCategorias}
/>

      </div>


     
  );



 
}



export default Productos;