"use client";

import BotonLiquido from "@/components/BotonLiquido";
import { abrirPedido } from "@/lib/pedido";

// Abre "Mi pedido" con la opción de regalo ya marcada.
export default function BotonRegalo({ children }) {
  return (
    <BotonLiquido
      variante="brote"
      className="boton-grande"
      aria-haspopup="dialog"
      data-requiere-js=""
      onClick={() => abrirPedido({ regalo: true })}
    >
      {children}
    </BotonLiquido>
  );
}
