"use client";

import { useEffect, useRef, useState } from "react";

// La roseta de la entrada, que se vuelve a abrir despacio al llegar al final de la página.
// Los pétalos se arman recién al acercarse. La imagen queda para cuando no hay JavaScript.
export default function RosetaPie() {
  const marco = useRef(null);
  // null: todavía no hizo falta; "": no se pudo cargar.
  const [petalos, armar] = useState(null);
  const [abierta, abrir] = useState(false);

  useEffect(() => {
    let vigente = true;

    const cerca = new IntersectionObserver(
      ([{ isIntersecting }]) => {
        if (!isIntersecting) return;
        cerca.disconnect();
        import("@/lib/roseta").then(
          ({ rosetaEnCapas, tonosDeRoseta }) => {
            if (!vigente) return;
            armar(
              `<svg width="0" height="0" style="position:absolute"><defs>${tonosDeRoseta("pie")}</defs></svg>` +
                rosetaEnCapas("pie")
            );
          },
          () => vigente && armar("")
        );
      },
      { rootMargin: "120% 0px" }
    );

    const aLaVista = new IntersectionObserver(
      ([{ isIntersecting }]) => {
        if (!isIntersecting) return;
        aLaVista.disconnect();
        abrir(true);
      },
      { threshold: 0.35 }
    );

    cerca.observe(marco.current);
    aLaVista.observe(marco.current);
    return () => {
      vigente = false;
      cerca.disconnect();
      aLaVista.disconnect();
    };
  }, []);

  return (
    <div
      ref={marco}
      className="pie-roseta"
      data-abierta={abierta ? "" : undefined}
      data-espera={petalos === null ? "" : undefined}
      aria-hidden="true"
    >
      {petalos ? (
        <div dangerouslySetInnerHTML={{ __html: petalos }} />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element -- SVG chico: no hay nada que optimizar.
        <img src="/images/roseta.svg" alt="" width="1540" height="1540" loading="lazy" />
      )}
    </div>
  );
}
