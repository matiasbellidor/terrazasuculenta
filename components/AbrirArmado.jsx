"use client";

import { useEffect } from "react";

// "Cómo armamos cada maceta" empieza cerrada. Si se llega con su ancla (#armado), desde el detalle, la
// ficha o un enlace compartido, se abre sola.
export default function AbrirArmado() {
  useEffect(() => {
    const abrir = () => {
      const capas = document.querySelector("#armado details");
      if (capas) capas.open = true;
    };
    const revisar = () => location.hash === "#armado" && abrir();

    // Al llegar desde la ficha sin recargar, el navegador baja antes de dibujar las tarjetas de arriba y la
    // sección puede quedar corrida. Cuando ya se dibujaron, se acomoda arriba.
    const acomodar = () =>
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          const seccion = document.querySelector("#armado");
          if (seccion && Math.abs(seccion.getBoundingClientRect().top) > 2) {
            seccion.scrollIntoView({ block: "start", behavior: "instant" });
          }
        })
      );
    if (location.hash === "#armado") acomodar();

    // Desde la misma página el enlace no siempre cambia la dirección: se abre al tocarlo.
    const alHacerClic = (evento) => {
      const enlace = evento.target.closest?.('a[href$="#armado"]');
      if (enlace && enlace.pathname === location.pathname) abrir();
    };

    revisar();
    window.addEventListener("hashchange", revisar);
    document.addEventListener("click", alHacerClic, true);
    return () => {
      window.removeEventListener("hashchange", revisar);
      document.removeEventListener("click", alHacerClic, true);
    };
  }, []);

  return null;
}
