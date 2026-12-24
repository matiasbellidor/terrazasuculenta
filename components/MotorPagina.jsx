"use client";

import { useEffect } from "react";
import { iniciarLiquido } from "@/lib/liquido";
import {
  iniciarAperturas,
  iniciarBarra,
  iniciarInclinacion,
  iniciarMenu,
} from "@/lib/motor";

// Enciende los comportamientos de la página. data-motor avisa al CSS que ya puede confiar en ellos.
export default function MotorPagina() {
  useEffect(() => {
    const { dataset } = document.documentElement;
    dataset.js = "";
    dataset.motor = "";
    const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const apagar = [
      iniciarBarra(),
      iniciarAperturas(),
      iniciarMenu(),
      ...(quieto ? [] : [iniciarLiquido(), iniciarInclinacion()]),
    ];
    return () => apagar.forEach((parar) => parar());
  }, []);

  return null;
}
