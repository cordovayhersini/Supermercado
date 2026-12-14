import axios from "axios";

const API =
  "http://localhost:4000/distribuidores";

// OBTENER DISTRIBUIDORAS
export const obtenerDistribuidorasService =
  () => {

    return axios.get(API);

};

// CREAR DISTRIBUIDORA
export const crearDistribuidoraService =
  (datos) => {

    return axios.post(
      API,
      datos
    );

};

// ACTUALIZAR DISTRIBUIDORA
export const editarDistribuidoraService =
  (id, datos) => {

    return axios.put(
      `${API}/${id}`,
      datos
    );

};

// ELIMINAR DISTRIBUIDORA
export const eliminarDistribuidoraService =
  (id) => {

    return axios.delete(
      `${API}/${id}`
    );

};

// BUSCAR DISTRIBUIDORAS
export const buscarDistribuidorasService =
  (texto) => {

    return axios.get(
      `${API}/busqueda/${texto}`
    );

};