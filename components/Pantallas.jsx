"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Aviso from "@/components/Aviso";
import { abrirDetalle, usePantalla } from "@/lib/pedido";

const cargarCajon = () => import("@/components/CajonPedido");
const cargarDetalle = () => import("@/components/DetalleProducto");

// Oscurece la página apenas se toca, por si el cajón todavía se está descargando.
const Espera = () => <div className="espera" />;

const CajonPedido = dynamic(cargarCajon, { ssr: false, loading: Espera });
const DetalleProducto = dynamic(cargarDetalle, { ssr: false });

// Las ventanas de la página. Se descargan recién cuando alguien va a usarlas.
export default function Pantallas({ idioma, t, fotos }) {
  const { cajon, detalle } = usePantalla();
  const [usadas, usar] = useState({ cajon: false, detalle: false });
  if ((cajon && !usadas.cajon) || (detalle && !usadas.detalle)) {
    usar({ cajon: usadas.cajon || cajon, detalle: usadas.detalle || Boolean(detalle) });
  }

  useEffect(() => {
    // Acercarse a un botón ya adelanta la descarga.
    const alAcercarse = ({ target }) => {
      if (target.closest?.("a[data-detalle]")) cargarDetalle();
      if (target.closest?.('.control, [aria-haspopup="dialog"]')) cargarCajon();
    };

    // Los enlaces a una planta abren la ventana de detalle. Con Ctrl, o si algo falla, van a la ficha.
    const alHacerClic = (evento) => {
      const enlace = evento.target.closest?.("a[data-detalle]");
      if (!enlace || evento.button || evento.metaKey || evento.ctrlKey || evento.shiftKey) return;
      evento.preventDefault();
      cargarDetalle().then(
        () => abrirDetalle(enlace.dataset.detalle),
        () => location.assign(enlace.href)
      );
    };

    const gestos = ["pointerover", "pointerdown", "focusin"];
    gestos.forEach((tipo) => document.addEventListener(tipo, alAcercarse, { passive: true }));
    document.addEventListener("click", alHacerClic, true);
    return () => {
      gestos.forEach((tipo) => document.removeEventListener(tipo, alAcercarse));
      document.removeEventListener("click", alHacerClic, true);
    };
  }, []);

  return (
    <>
      <Aviso />
      {usadas.detalle && <DetalleProducto idioma={idioma} t={t} fotos={fotos} />}
      {usadas.cajon && <CajonPedido idioma={idioma} t={t.pedido} fotos={fotos} />}
    </>
  );
}
