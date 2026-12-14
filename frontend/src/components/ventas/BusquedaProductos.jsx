import { useEffect, useRef } from "react";

function BusquedaProductos({

  busqueda,
  buscarProductos,

  categorias,
  categoriaSeleccionada,
  setCategoriaSeleccionada,

  distribuidoras,
  distribuidoraSeleccionada,
  setDistribuidoraSeleccionada,

  productosBusqueda,
  agregarDesdeBusqueda

}) {

  return (

    <div className="panel-busqueda">

      {/* TITULO */}
      <h2 className="titulo-busqueda">
        🔍 Buscar Productos
      </h2>

      {/* INPUT BUSQUEDA */}
      <input
        type="text"
        placeholder="Buscar nombre o código..."
        className="input-busqueda"
        value={busqueda}
        onChange={(e) =>
          buscarProductos(e.target.value)
        }
      />

      {/* FILTROS */}
      <div className="filtros-busqueda">

        {/* CATEGORIAS */}
        <select
          value={categoriaSeleccionada}
          onChange={(e) => {

            setCategoriaSeleccionada(
              e.target.value
            );

            buscarProductos(
              busqueda,
              e.target.value,
              distribuidoraSeleccionada
            );

          }}
        >

          <option value="">
            Todas las categorías
          </option>

          {
            categorias.map((cat) => (

              <option
                key={cat.id}
                value={cat.id}
              >
                {cat.nombre}
              </option>

            ))
          }

        </select>

        {/* DISTRIBUIDORAS */}
        <select
          value={distribuidoraSeleccionada}
          onChange={(e) => {

            setDistribuidoraSeleccionada(
              e.target.value
            );

            buscarProductos(
              busqueda,
              categoriaSeleccionada,
              e.target.value
            );

          }}
        >

          <option value="">
            Todas las distribuidoras
          </option>

          {
            distribuidoras.map((dist) => (

              <option
                key={dist.id}
                value={dist.id}
              >
                {dist.nombre}
              </option>

            ))
          }

        </select>

      </div>

      {/* LISTA PRODUCTOS */}
      <div className="lista-productos">

        {
          productosBusqueda.length > 0 ? (

            productosBusqueda.map((producto) => (

              <div
                key={producto.id}
                className="producto-busqueda"
              >

                {/* INFO */}
                <div className="producto-info">

                  <h3>
                    {producto.nombre}
                  </h3>

                  <p>
                    Código:
                    {" "}
                    {producto.codigo_barras}
                  </p>

                  <span>
                    Bs {producto.precio}
                  </span>

                </div>

                {/* BOTON */}
                <button
                  className="btn-agregar-producto"
                  onClick={() =>
                    agregarDesdeBusqueda(producto)
                  }
                >
                  +
                </button>

              </div>

            ))

          ) : (

            <div className="sin-resultados">

              No se encontraron productos

            </div>

          )
        }

      </div>

    </div>

  );

}

export default BusquedaProductos;