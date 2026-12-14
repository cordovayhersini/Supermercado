import { useState } from "react";
import { registrarVenta } from "../services/ventasService";

export function useVentas() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const crearVenta = async ({ usuario_id, cliente_id, carrito }) => {
    setLoading(true);
    setError(null);

    try {
      const total = carrito.reduce(
        (acc, item) => acc + item.precio * item.cantidad,
        0
      );

      const data = await registrarVenta({
        usuario_id,
        cliente_id,
        carrito,
        total,
      });

      return data;
    } catch (err) {
      setError(err.response?.data?.error || "Error al registrar venta");
    } finally {
      setLoading(false);
    }
  };

  return {
    crearVenta,
    loading,
    error,
  };
}