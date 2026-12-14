function ScannerBox({

  codigo,
  setCodigo,

  buscarProducto,

  inputRef

}) {

  return (

    <div className="scanner-box">

      {/* INPUT ESCANER */}
      <input
        ref={inputRef}
        type="text"
        placeholder="Escanee el código..."
        value={codigo}
        autoFocus
        className="input-scanner"

        onChange={(e) =>
          setCodigo(e.target.value)
        }

        onKeyDown={(e) => {

          if (e.key === "Enter") {

            buscarProducto();

          }

        }}
      />

      {/* BOTON */}
      <button
        className="btn-agregar"
        onClick={buscarProducto}
      >
        Agregar
      </button>

    </div>

  );

}

export default ScannerBox;