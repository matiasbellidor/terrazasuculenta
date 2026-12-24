"use client";

import { useEffect, useSyncExternalStore } from "react";
import {
  GA_ID,
  comercio,
  iniciarAnalitica,
  leerConsentimiento,
  registrarEvento,
  responderConsentimiento,
  suscribirConsentimiento,
} from "@/lib/analitica";
import { buscarProducto } from "@/lib/datos";
import { leerPedido } from "@/lib/pedido";

// Cada clic en un enlace de WhatsApp es la conversión del sitio: se registra como generate_lead con
// dónde estaba el botón (data-ubicacion) y qué se pide: una planta (data-producto) o el pedido
// entero (data-pedido).
function alHacerClic(evento) {
  if (evento.type === "auxclick" && evento.button !== 1) return;
  const enlace = evento.target.closest?.('a[href^="https://wa.me/"]');
  if (!enlace) return;

  const { ubicacion = "otro", producto } = enlace.dataset;
  const esPedido = "pedido" in enlace.dataset;
  const { items, regalo, entrega } = leerPedido();
  const planta = buscarProducto(producto);
  const renglones = esPedido
    ? items.map(({ slug, cantidad }) => ({ planta: buscarProducto(slug), cantidad }))
    : planta && [{ planta, cantidad: 1 }];

  registrarEvento("generate_lead", {
    method: "whatsapp",
    ubicacion,
    producto: esPedido ? "pedido" : (planta?.slug ?? "consulta"),
    idioma: document.documentElement.lang,
    ...(renglones && comercio(renglones)),
    ...(esPedido && { regalo: regalo ? "si" : "no", entrega: entrega || "sin elegir" }),
  });

  // GA4 registra solo los clics salientes con la dirección completa, y la de un pedido lleva escritos
  // el barrio y la dedicatoria. El evento se corta acá, antes de que lo vea; el enlace abre igual.
  if (esPedido) evento.stopImmediatePropagation();
}

export default function Analitica({ t }) {
  const respuesta = useSyncExternalStore(
    suscribirConsentimiento,
    leerConsentimiento,
    () => "pendiente"
  );

  useEffect(() => {
    if (!GA_ID) return;
    iniciarAnalitica();
    // En window y en la fase de captura: corre antes que cualquier otro oyente de la página.
    window.addEventListener("click", alHacerClic, true);
    window.addEventListener("auxclick", alHacerClic, true);
    return () => {
      window.removeEventListener("click", alHacerClic, true);
      window.removeEventListener("auxclick", alHacerClic, true);
    };
  }, []);

  if (!GA_ID || (respuesta !== null && respuesta !== "preguntar")) return null;

  return (
    <section
      className="cookies"
      aria-label={t.etiqueta}
      data-pedida={respuesta === "preguntar" ? "" : undefined}
    >
      <p>{t.texto}</p>
      <div>
        <button type="button" onClick={() => responderConsentimiento("no")}>
          {t.rechazar}
        </button>
        <button type="button" onClick={() => responderConsentimiento("si")}>
          {t.aceptar}
        </button>
      </div>
    </section>
  );
}
