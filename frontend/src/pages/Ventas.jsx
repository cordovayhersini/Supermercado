import ScannerBox from "../components/ventas/ScannerBox";
import TablaVentas from "../components/ventas/TablaVentas";
import BusquedaProductos from "../components/ventas/BusquedaProductos";
import ModalFactura from "../components/ventas/ModalFactura";
import {buscarClientesService} from "../services/clienteService";
import {
  crearVentaService
} from "../services/ventaService";

import {

  buscarProductoPorCodigo,

  buscarProductosService,

  obtenerCategoriasService,

  obtenerDistribuidorasService,
  

} from "../services/productosService";


import Swal from "sweetalert2";

import "../styles/ventas.css";

import { useEffect, useRef, useState } from "react";

import useCarrito from "../hooks/useCarrito";


function Ventas() {

  const [clientesBusqueda, setClientesBusqueda] =
  useState([]);

const [mostrarClientes, setMostrarClientes] =
  useState(false);
  const [codigo, setCodigo] = useState("");
 

const [busqueda, setBusqueda] = useState("");
const [productosBusqueda, setProductosBusqueda] = useState([]);
  
const [mensaje, setMensaje] = useState("");
const [tipoMensaje, setTipoMensaje] = useState("");
const [mostrarMensaje, setMostrarMensaje] = useState(false);

const [mostrarModal, setMostrarModal] = useState(false);

const [cliente, setCliente] = useState("");
const [nit, setNit] = useState("");
const [montoRecibido, setMontoRecibido] = useState("");
const [cambio, setCambio] = useState(0);

const [categorias, setCategorias] = useState([]);
const [distribuidoras, setDistribuidoras] = useState([]);

const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("");
const [distribuidoraSeleccionada, setDistribuidoraSeleccionada] = useState("");


const [clienteId, setClienteId] =
  useState(null);

  const inputRef = useRef();

  const {

  carrito,

  total,

  agregarProductoCarrito,

  eliminarProducto,

  cancelarVenta

} = useCarrito();

  const mostrarAlerta = (texto, tipo) => {

  setMensaje(texto);

  setTipoMensaje(tipo);

  setMostrarMensaje(true);

  setTimeout(() => {

    setMostrarMensaje(false);

  }, 3000);

};

  // MANTENER FOCUS EN EL INPUT
  useEffect(() => {

    inputRef.current.focus();

     obtenerCategorias();
  obtenerDistribuidoras();

  }, []);
//CONFIRMAR VENTA 

//categorias 
const obtenerCategorias = async () => {

  try {

   const response =
  await obtenerCategoriasService();

    setCategorias(response.data);

  } catch (error) {

    console.error(error);

  }

};




const obtenerDistribuidoras = async () => {

  try {

   const response =
  await obtenerDistribuidorasService();
    setDistribuidoras(response.data);

  } catch (error) {

    console.error(error);

  }

};





// BUSCAR PRODUCTO POR CÓDIGO
const buscarProducto = async () => {

  if (!codigo.trim()) return;

  try {

    const response =
      await buscarProductoPorCodigo(codigo);

    const producto = response.data;

    // SONIDO ESCANEO
    const audio = new Audio("/beep.mp3");
    audio.play();

    // AGREGAR AL CARRITO
    agregarProductoCarrito(producto);

    setCodigo("");

    inputRef.current.focus();

  } catch (error) {

    console.error(error);

    mostrarAlerta(
      "Producto no encontrado",
      "error"
    );

    setCodigo("");

    inputRef.current.focus();

  }

};

  //BUSCARPRODUCTOS 
const buscarProductos = async (
  texto = busqueda,
  categoria = categoriaSeleccionada,
  distribuidora = distribuidoraSeleccionada
) => {

  setBusqueda(texto);

  try {

  const response =
    await buscarProductosService(

      texto,
      categoria,
      distribuidora

    );

    setProductosBusqueda(response.data);

  } catch (error) {

    console.error(error);

  }

};

const agregarDesdeBusqueda = (producto) => {

  agregarProductoCarrito(producto);

  mostrarAlerta(
    "Producto agregado",
    "success"
  );

};






  // GENERAR FACTURA
const generarFactura = () => {

  if (carrito.length === 0) {

    mostrarAlerta(
      "No hay productos en el carrito",
      "warning"
    );

    return;
  }

  setMostrarModal(true);

};

const calcularCambio = (valor) => {

  setMontoRecibido(valor);

  const recibido = parseFloat(valor) || 0;

  const vuelto = recibido - total;

  setCambio(vuelto);

};

const buscarClientes = async (
  texto
) => {

  setCliente(texto);

  if (!texto.trim()) {

    setClientesBusqueda([]);

    return;

  }

  try {

    const response =
      await buscarClientesService(texto);

    setClientesBusqueda(
      response.data
    );

    setMostrarClientes(true);

  } catch (error) {

    console.error(error);

  }

};

const seleccionarCliente = (
  clienteSeleccionado
) => {

  const nombreCompleto =
    clienteSeleccionado.apellidos
      ? `${clienteSeleccionado.nombres}
         ${clienteSeleccionado.apellidos}`
      : clienteSeleccionado.nombres;

  setCliente(nombreCompleto);

  setNit(
    clienteSeleccionado.nit_ci
  );

  setClienteId(
    clienteSeleccionado.id
  );

  setMostrarClientes(false);

};

const confirmarVenta = async () => {

  if (montoRecibido === "") {

    mostrarAlerta(
      "Ingrese el dinero recibido",
      "warning"
    );

    return;

  }

  if (parseFloat(montoRecibido) < total) {

    mostrarAlerta(
      "El dinero es insuficiente",
      "error"
    );

    return;

  }

  // FORMATEAR CARRITO
  const carritoFormateado = carrito.map(
    (item) => ({
      id: item.id,
      cantidad: item.cantidad,
      precio: item.precio
    })
  );

  // DATOS PARA BACKEND
 const venta = {

  usuario_id: 1,

  cliente_id: clienteId,

  carrito: carritoFormateado,

  total

};
  try {

    await crearVentaService(venta);

    mostrarAlerta(
      "Venta realizada correctamente",
      "success"
    );

    setMostrarModal(false);

    setCliente("");
    setNit("");
    setClienteId(null);

    setMontoRecibido("");

    setCambio(0);

    cancelarVenta();

  } catch (error) {

    console.error(error);

    mostrarAlerta(
      "Error al registrar venta",
      "error"
    );

  }

};

return (
  <>

    <div className="ventas-container">

      <h1 className="titulo">
        Modulo de Ventas
      </h1>

      <div className="contenedor-ventas">

        {/* IZQUIERDA */}
        <div className="panel-venta">

          {/* SCANNER */}
          <ScannerBox

            codigo={codigo}
            setCodigo={setCodigo}

            buscarProducto={buscarProducto}

            inputRef={inputRef}

          />

          {/* TABLA */}
          <TablaVentas

            carrito={carrito}

            eliminarProducto={eliminarProducto}

          />

          {/* FOOTER */}
          <div className="footer-ventas">

            <div className="total-box">

              TOTAL:
              <span>
                Bs {total.toFixed(2)}
              </span>

            </div>

            <div className="acciones">

              <button
                className="btn-cancelar"
                onClick={cancelarVenta}
              >
                Cancelar
              </button>

              <button
                className="btn-facturar"
                onClick={generarFactura}
              >
                Facturar
              </button>

            </div>

          </div>

        </div>

        {/* DERECHA */}
        <BusquedaProductos

          busqueda={busqueda}

          buscarProductos={buscarProductos}

          categorias={categorias}

          categoriaSeleccionada={
            categoriaSeleccionada
          }

          setCategoriaSeleccionada={
            setCategoriaSeleccionada
          }

          distribuidoras={distribuidoras}

          distribuidoraSeleccionada={
            distribuidoraSeleccionada
          }

          setDistribuidoraSeleccionada={
            setDistribuidoraSeleccionada
          }

          productosBusqueda={
            productosBusqueda
          }

          agregarDesdeBusqueda={
            agregarDesdeBusqueda
          }

        />

      </div>

    </div>

    {/* ALERTA */}
    {
      mostrarMensaje && (

        <div
          className={`alerta ${tipoMensaje}`}
        >

          {tipoMensaje === "success" && "✔ "}
          {tipoMensaje === "error" && "❌ "}
          {tipoMensaje === "warning" && "⚠ "}

          {mensaje}

        </div>

      )
    }

    {/* MODAL */}
   <ModalFactura

  mostrarModal={mostrarModal}

  setMostrarModal={setMostrarModal}

  cliente={cliente}
  setCliente={setCliente}

  nit={nit}
  setNit={setNit}

  total={total}

  montoRecibido={montoRecibido}

  calcularCambio={calcularCambio}

  cambio={cambio}

  confirmarVenta={confirmarVenta}

  // NUEVOS
  buscarClientes={buscarClientes}

  mostrarClientes={mostrarClientes}

  clientesBusqueda={clientesBusqueda}

  seleccionarCliente={seleccionarCliente}

/>  </>
);

}
export default Ventas;