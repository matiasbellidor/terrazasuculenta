import { renderSVG } from "uqr";
import { cuenta } from "@/lib/cuenta";

// El QR del paso de pago se dibuja con el mismo link que abre el botón: los dos llevan a la misma cuenta.
export const GET = () =>
  cuenta?.link
    ? new Response(renderSVG(cuenta.link, { ecc: "M", border: 2 }), {
        headers: { "Content-Type": "image/svg+xml" },
      })
    : new Response(null, { status: 404 });
