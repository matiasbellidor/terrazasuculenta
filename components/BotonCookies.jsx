"use client";

import { GA_ID, responderConsentimiento } from "@/lib/analitica";

// Para cambiar de opinión sobre las cookies: vuelve a mostrar el aviso. Sin Analytics no hace falta.
export default function BotonCookies({ children }) {
  if (!GA_ID) return null;
  return (
    <button type="button" data-requiere-js="" onClick={() => responderConsentimiento("preguntar")}>
      {children}
    </button>
  );
}
