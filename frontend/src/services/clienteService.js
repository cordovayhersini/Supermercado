import axios from "axios";

const API =
  "http://localhost:4000/clientes";

// BUSCAR CLIENTES
export const buscarClientesService =
  (texto) => {

    return axios.get(
      `${API}/busqueda/${texto}`
    );

};