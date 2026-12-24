"use client";

import { useAviso } from "@/lib/pedido";

// Lo que cambia en el pedido, para lector de pantalla. Cada ventana lleva el suyo: con una abierta,
// lo que queda detrás no se anuncia.
export default function Aviso() {
  return (
    <p className="sr-only" role="status">
      {useAviso()}
    </p>
  );
}
