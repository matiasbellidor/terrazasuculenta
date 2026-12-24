"use client";

import { useEffect, useRef } from "react";

// En pantallas grandes, la historia avanza con el scroll. Motion se descarga recién al acercarse.
// En el celular, sin JavaScript o con movimiento reducido son tres fotos una abajo de la otra.
export default function MovimientoHistoria() {
  const marca = useRef(null);

  useEffect(() => {
    const seccion = marca.current.closest("section");
    const escena = matchMedia("(min-width: 64rem) and (prefers-reduced-motion: no-preference)");
    let parar;
    let vigente = true;

    const apagar = () => {
      parar?.();
      parar = undefined;
      seccion.style.removeProperty("--p");
    };

    const encender = async () => {
      try {
        const { seguirRecorrido } = await import("@/lib/recorrido");
        if (vigente && escena.matches && !parar) parar = seguirRecorrido(seccion);
      } catch {
        seccion.dataset.quieta = "";
      }
    };

    const vigia = new IntersectionObserver(
      ([{ isIntersecting }]) => {
        if (!isIntersecting || !escena.matches) return;
        encender();
      },
      { rootMargin: "100% 0px" }
    );

    const alCambiar = () => (escena.matches ? encender() : apagar());
    vigia.observe(seccion);
    escena.addEventListener("change", alCambiar);
    return () => {
      vigente = false;
      vigia.disconnect();
      escena.removeEventListener("change", alCambiar);
      apagar();
    };
  }, []);

  return <span ref={marca} hidden />;
}
