"use client";

import { useEffect, useLayoutEffect } from "react";
import { iniciarLiquido } from "@/lib/liquido";
import {
  iniciarAperturas,
  iniciarBarra,
  iniciarInclinacion,
  iniciarMenu,
} from "@/lib/motor";

// Enciende los comportamientos de la página. data-motor avisa al CSS que ya puede confiar en ellos.
export default function MotorPagina() {
  // Al cambiar de idioma React arma un <html> nuevo, sin las marcas del arranque (components/Intro.jsx).
  // La intro ya pasó y la persona ya tocó la página: se reponen antes de pintar.
  useLayoutEffect(() => {
    const { dataset } = document.documentElement;
    if ("intro" in dataset) return;
    dataset.intro = "no";
    dataset.gesto = "";
  }, []);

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
