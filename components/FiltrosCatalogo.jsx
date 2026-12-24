"use client";

import { useState } from "react";
import { TOPE_ECONOMICO, productos } from "@/lib/datos";
import { rellenar } from "@/lib/rellenar";

// Cada filtro sale de los datos de lib/datos.js: al sumar una planta se acomoda sola.
const FILTROS = {
  todas: () => true,
  interior: (producto) => producto.interior,
  faciles: (producto) => producto.muyFacil,
  // Todas se pueden regalar: este filtro solo cambia el orden.
  regalo: () => true,
  economicas: (producto) => producto.precio <= TOPE_ECONOMICO,
};

const ULTIMO = productos.length + 1;
const ordenDeRegalo = [...productos].sort(
  (a, b) => (a.ordenRegalo ?? ULTIMO) - (b.ordenRegalo ?? ULTIMO)
);

// Los conjuntos van en banda ancha. Las plantas comparten renglón, y si quedan una o dos se agrandan.
function formaDe(producto, plantas) {
  if (producto.tipo === "conjunto" || plantas === 1) return "banda";
  return plantas === 2 ? "media" : "columna";
}

// `tarjetas`: { slug: tarjeta ya dibujada en el servidor }. Las que no corresponden al filtro se ocultan
// sin desmontarlas, así las fotos no se vuelven a cargar.
export default function FiltrosCatalogo({ tarjetas, t, precioTope }) {
  const [{ filtro, turno }, elegir] = useState({ filtro: "todas", turno: 0 });
  const lista = filtro === "regalo" ? ordenDeRegalo : productos;
  const visibles = lista.filter(FILTROS[filtro]);
  const plantas = visibles.filter(({ tipo }) => tipo === "planta").length;
  const bandas = visibles.filter((producto) => formaDe(producto, plantas) === "banda");
  const columnas = visibles.filter((producto) => formaDe(producto, plantas) !== "banda");

  return (
    <>
      <div className="filtros" role="group" aria-label={t.filtrar} data-requiere-js="">
        {Object.keys(FILTROS).map((clave) => (
          <button
            key={clave}
            type="button"
            aria-pressed={clave === filtro}
            onClick={() => elegir({ filtro: clave, turno: turno + 1 })}
          >
            {rellenar(t.filtros[clave], { precio: precioTope })}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        {turno > 0 &&
          (visibles.length === 1
            ? t.resultado
            : rellenar(t.resultados, { cantidad: visibles.length }))}
      </p>
      <ul className="catalogo-lista" data-turno={turno && (turno % 2 ? "impar" : "par")}>
        {lista.map((producto) => (
          <li
            key={producto.slug}
            hidden={!visibles.includes(producto)}
            data-forma={formaDe(producto, plantas)}
            data-espejo={bandas.indexOf(producto) % 2 === 1 ? "" : undefined}
            data-baja={columnas.indexOf(producto) % 2 === 1 ? "" : undefined}
          >
            {tarjetas[producto.slug]}
          </li>
        ))}
      </ul>
    </>
  );
}
