"use client";

import { useEffect, useRef } from "react";
import { ShoppingBag } from "lucide-react";
import { mostrarBarra } from "@/lib/motor";
import { abrirPedido, totalesDe, usePedido } from "@/lib/pedido";
import { rellenar } from "@/lib/rellenar";

export const contarPlantas = (cantidad, t) =>
  cantidad === 1 ? t.unaPlanta : rellenar(t.plantas, { cantidad });

// Botón "Mi pedido" del encabezado. El número salta cuando se suma algo: `key` lo vuelve a montar.
export default function BotonPedido({ t }) {
  const { cantidad } = totalesDe(usePedido());
  const previa = useRef(cantidad);

  // Al sumar, el encabezado vuelve a la vista para que se vea cambiar el número.
  useEffect(() => {
    if (cantidad > previa.current && window.scrollY > 48) mostrarBarra();
    previa.current = cantidad;
  }, [cantidad]);

  return (
    <button
      type="button"
      onClick={() => abrirPedido()}
      aria-label={
        cantidad ? rellenar(t.abrir, { cantidad: contarPlantas(cantidad, t) }) : t.vacioAria
      }
      aria-haspopup="dialog"
      className="encabezado-pedido"
      data-requiere-js=""
    >
      <ShoppingBag className="size-5" aria-hidden="true" />
      <span className="max-lg:hidden">{t.titulo}</span>
      {cantidad > 0 && (
        <span key={cantidad} className="contador">
          {cantidad}
        </span>
      )}
    </button>
  );
}
