import axios from "axios";

const API = "http://localhost:4000";


// =========================
// BUSCAR PRODUCTO POR CÓDIGO
// =========================
export const buscarProductoPorCodigo = async (codigo) => {

  return await axios.get(
    `${API}/productos/codigo/${codigo}`
  );

};


// =========================
// BUSCAR PRODUCTOS
// (nombre, código, categoría,
// distribuidora)
// =========================
export const buscarProductosService = async (
  busqueda,
  categoria,
  distribuidora
) => {

  return await axios.get(
    `${API}/productos/busqueda`,
    {
      params: {

        busqueda,
        categoria,
        distribuidora

      }
    }
  );

};


// =========================
// OBTENER CATEGORÍAS
// =========================
export const obtenerCategoriasService = async () => {

  return await axios.get(
    `${API}/categorias`
  );

};



// =========================
// OBTENER DISTRIBUIDORAS
// =========================
export const obtenerDistribuidorasService = async () => {

  return await axios.get(
    `${API}/distribuidores`
  );

};


// =========================
// OBTENER TODOS LOS PRODUCTOS
// =========================
export const obtenerProductosService = async () => {

  return await axios.get(
    `${API}/productos`
  );

};


// =========================
// CREAR PRODUCTO
// =========================
export const crearProductoService = async (
  formData
) => {

  return await axios.post(
    `${API}/productos`,
    formData,
    {
      headers: {
        "Content-Type":
          "multipart/form-data"
      }
    }
  );

};


// =========================
// ACTUALIZAR PRODUCTO
// =========================
export const actualizarProductoService = async (
  id,
  datos
) => {

  return await axios.put(
    `${API}/productos/${id}`,
    datos
  );

};


// =========================
// ELIMINAR PRODUCTO
// =========================
export const eliminarProductoService = async (
  id
) => {

  return await axios.delete(
    `${API}/productos/${id}`
  );

};


