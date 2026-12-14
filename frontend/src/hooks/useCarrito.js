// src/hooks/useCarrito.js

import { useState } from "react";

function useCarrito() {

  const [carrito, setCarrito] = useState([]);

  const [total, setTotal] = useState(0);

  // =========================
  // CALCULAR TOTAL
  // =========================
  const calcularTotal = (productos) => {

    const suma = productos.reduce(

      (acc, item) =>

        acc + (item.precio * item.cantidad),

      0

    );

    setTotal(suma);

  };

  // =========================
  // AGREGAR PRODUCTO
  // =========================
  const agregarProductoCarrito = (producto) => {

    const existe = carrito.find(
      (item) => item.id === producto.id
    );

    let nuevoCarrito = [];

    if (existe) {

      nuevoCarrito = carrito.map((item) =>

        item.id === producto.id
          ? {
              ...item,
              cantidad: item.cantidad + 1
            }
          : item

      );

    } else {

      nuevoCarrito = [

        ...carrito,

        {
          ...producto,
          cantidad: 1
        }

      ];

    }

    setCarrito(nuevoCarrito);

    calcularTotal(nuevoCarrito);

  };

  // =========================
  // ELIMINAR PRODUCTO
  // =========================
  const eliminarProducto = (id) => {

    const nuevoCarrito = carrito.filter(
      (item) => item.id !== id
    );

    setCarrito(nuevoCarrito);

    calcularTotal(nuevoCarrito);

  };

  // =========================
  // CANCELAR VENTA
  // =========================
  const cancelarVenta = () => {

    setCarrito([]);

    setTotal(0);

  };

  return {

    carrito,
    total,

    agregarProductoCarrito,

    eliminarProducto,

    cancelarVenta

  };

}

export default useCarrito;