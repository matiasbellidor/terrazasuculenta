import { scroll } from "motion";

// Escribe en --p, de 0 a 1, cuánto se recorrió de la sección. El dibujo lo hace el CSS.
export const seguirRecorrido = (seccion) =>
  scroll((avance) => seccion.style.setProperty("--p", avance.toFixed(4)), {
    target: seccion,
    offset: ["start start", "end end"],
  });
