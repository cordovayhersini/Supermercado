import axios from "axios";

const API =
  "http://localhost:4000/categorias";

// CREAR CATEGORÍA
export const crearCategoriaService =
  (datos) => {
    return axios.post(
      API,
      datos
    );
  };

// EDITAR CATEGORÍA
export const editarCategoriaService =
  (id, datos) => {
    return axios.put(
      `${API}/${id}`,
      datos
    );
  };

// OBTENER CATEGORÍAS
export const obtenerCategoriasService =
  () => {
    return axios.get(API);
  };

// ELIMINAR CATEGORÍA
export const eliminarCategoriaService =
  (id) => {
    return axios.delete(
      `${API}/${id}`
    );
  };