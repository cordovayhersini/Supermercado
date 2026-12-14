// src/services/ventasService.js

import axios from "axios";

const API = "http://localhost:4000";

// =============================
// CREAR VENTA
// =============================
export const crearVentaService = async (datosVenta) => {

  return await axios.post(
    `${API}/ventas`,
    datosVenta
  );

};

// =============================
// OBTENER VENTAS
// =============================
export const obtenerVentasService = async () => {

  return await axios.get(
    `${API}/ventas`
  );

};



// =============================
// ELIMINAR / ANULAR VENTA
// =============================
export const eliminarVentaService = async (id) => {

  return await axios.delete(
    `${API}/ventas/${id}`
  );

};