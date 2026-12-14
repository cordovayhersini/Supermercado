import axios from "axios";

const API =
  "http://localhost:4000/configuracion-stock";

// =========================
// OBTENER CONFIGURACIONES
// =========================

// Obtener todas las configuraciones
export const obtenerConfiguracionesStockService = () => {
  return axios.get(API);
};

// Obtener configuración de un producto
export const obtenerConfiguracionProductoService = (
  idProducto
) => {
  return axios.get(
    `${API}/producto/${idProducto}`
  );
};

// =========================
// CREAR
// =========================

export const crearConfiguracionStockService = (
  datos
) => {
  return axios.post(
    API,
    datos
  );
};

// =========================
// ACTUALIZAR
// =========================

export const actualizarConfiguracionStockService = (
  id,
  datos
) => {
  return axios.put(
    `${API}/${id}`,
    datos
  );
};

// =========================
// ELIMINAR
// =========================

export const eliminarConfiguracionStockService = (
  id
) => {
  return axios.delete(
    `${API}/${id}`
  );
};

// =========================
// FILTRO POR ESTADO STOCK
// (para usar más adelante)
// =========================

export const obtenerProductosPorEstadoStockService = (
  estado
) => {
  return axios.get(
    `${API}/estado/${estado}`
  );
};