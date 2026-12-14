import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/clientes.css";

function Clientes() {

  const [clientes, setClientes] = useState([]);

  const [tipoCliente, setTipoCliente] =
    useState("PERSONA");

  const [nombres, setNombres] = useState("");
  const [apellidos, setApellidos] = useState("");
  const [ciNit, setCiNit] = useState("");
  const [celular, setCelular] = useState("");
  const [correo, setCorreo] = useState("");
  const [direccion, setDireccion] = useState("");
const [editando, setEditando] = useState(false);
const [idEditar, setIdEditar] = useState(null);


const cargarCliente = (cliente) => {

  setEditando(true);
  setIdEditar(cliente.id);

  setTipoCliente(cliente.tipo_cliente);
  setNombres(cliente.nombres);
  setApellidos(cliente.apellidos || "");
  setCiNit(cliente.nit_ci);
  setCelular(cliente.celular);
  setCorreo(cliente.correo);
  setDireccion(cliente.direccion);

};

  // OBTENER CLIENTES
  const obtenerClientes = async () => {

    try {

      const response = await axios.get(
        "http://localhost:4000/clientes"
      );

      setClientes(response.data);

    } catch (error) {

      console.error(error);

    }

  };

  // INSERTAR CLIENTE
  const insertarCliente = async () => {

    try {

      await axios.post(
        "http://localhost:4000/clientes",
        {
          tipo_cliente: tipoCliente,
          nombres,
          apellidos,
          nit_ci: ciNit,
          celular,
          correo,
          direccion
        }
      );

    limpiarFormulario();

      obtenerClientes();

    } catch (error) {

      console.error(error);

    }

  };



  //actualizar 

  const actualizarCliente = async () => {

  try {

    await axios.put(
      `http://localhost:4000/clientes/${idEditar}`,
      {
        tipo_cliente: tipoCliente,
        nombres,
        apellidos,
        nit_ci: ciNit,
        celular,
        correo,
        direccion
      }
    );

    limpiarFormulario();

    setEditando(false);
    setIdEditar(null);

    obtenerClientes();

  } catch (error) {

    console.error(error);

  }

};

const eliminarCliente = async (id) => {

  const confirmar = window.confirm(
    "¿Deseas eliminar este cliente?"
  );

  if (!confirmar) return;

  try {

    await axios.delete(
      `http://localhost:4000/clientes/${id}`
    );

    obtenerClientes();

  } catch (error) {

    console.error(error);

  }

};

const limpiarFormulario = () => {

  setTipoCliente("PERSONA");
  setNombres("");
  setApellidos("");
  setCiNit("");
  setCelular("");
  setCorreo("");
  setDireccion("");

};

  useEffect(() => {

    obtenerClientes();

  }, []);

  return (

    <div className="container">

      <h1 className="titulo">
        👥 Gestión de Clientes
      </h1>

      {/* FORMULARIO */}
      <div className="formulario">

        {/* TIPO CLIENTE */}
        <select
          value={tipoCliente}
          onChange={(e) =>
            setTipoCliente(e.target.value)
          }
        >

          <option value="PERSONA">
            PERSONA
          </option>

          <option value="EMPRESA">
            EMPRESA
          </option>

        </select>

        <input
          type="text"
          placeholder={
            tipoCliente === "EMPRESA"
              ? "Razón Social"
              : "Nombres"
          }
          value={nombres}
          onChange={(e) =>
            setNombres(e.target.value)
          }
        />

        {/* SOLO PERSONAS */}
        {tipoCliente === "PERSONA" && (

          <input
            type="text"
            placeholder="Apellidos"
            value={apellidos}
            onChange={(e) =>
              setApellidos(e.target.value)
            }
          />

        )}

        <input
          type="text"
          placeholder="NIT / CI"
          value={ciNit}
          onChange={(e) =>
            setCiNit(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Celular"
          value={celular}
          onChange={(e) =>
            setCelular(e.target.value)
          }
        />

        <input
          type="email"
          placeholder="Correo"
          value={correo}
          onChange={(e) =>
            setCorreo(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Dirección"
          value={direccion}
          onChange={(e) =>
            setDireccion(e.target.value)
          }
        />

        <button
  onClick={
    editando
      ? actualizarCliente
      : insertarCliente
  }
>
  {editando
    ? "Actualizar Cliente"
    : "Guardar Cliente"}
</button>

      </div>

      {/* TABLA */}
      <div className="tabla-container">

        <table className="tabla-clientes">

          <thead>

            <tr>
              <th>ID</th>
              <th>Tipo</th>
              <th>Cliente</th>
              <th>NIT/CI</th>
              <th>Celular</th>
              <th>Correo</th>
              <th>Dirección</th>
              <th>Acciones</th>
            </tr>

          </thead>

          <tbody>

            {clientes.map((cliente) => (

              <tr key={cliente.id}>

                <td>{cliente.id}</td>

                <td>
                  {cliente.tipo_cliente}
                </td>

                <td>

                  {cliente.apellidos
                    ? `${cliente.nombres} ${cliente.apellidos}`
                    : cliente.nombres}

                </td>

                <td>{cliente.nit_ci}</td>

                <td>{cliente.celular}</td>

                <td>{cliente.correo}</td>

                <td>{cliente.direccion}</td>

                <td>

                  <button className="boton-ver">
                    Ver
                  </button>

                 <button
  className="boton-editar"
  onClick={() =>
    cargarCliente(cliente)
  }
>
  Editar
</button>

                  <button className="boton-eliminar">
                    Eliminar
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );

}

export default Clientes;