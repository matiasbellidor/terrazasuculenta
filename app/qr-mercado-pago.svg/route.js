import { encode } from "uqr";
import { cuenta } from "@/lib/cuenta";

// El QR del paso de pago, con el dibujo de la marca: puntos redondeados, aros verdes y centros de barro.
// Sale del mismo link que abre el botón, así los dos llevan siempre a la misma cuenta.
const TINTA = "#16201a";
const HOJA = "#2e5a44";
const BARRO = "#9a4a2c";
const MARGEN = 2;
const ESQUINA = 7;

function dibujar(link) {
  // "H" es la corrección más alta: se lee aunque la pantalla esté rayada o con reflejos.
  const { data, size } = encode(link, { ecc: "H", border: 0 });
  const lejos = size - ESQUINA;
  const enEsquina = (x, y) => (x < ESQUINA && (y < ESQUINA || y >= lejos)) || (x >= lejos && y < ESQUINA);

  const puntos = data.flatMap((fila, y) =>
    fila.flatMap((lleno, x) => (lleno && !enEsquina(x, y) ? `M${x + 0.35} ${y + 0.35}h.3v.3h-.3z` : []))
  );
  const esquinas = [
    [0, 0],
    [lejos, 0],
    [0, lejos],
  ].map(
    ([x, y]) =>
      `<rect x="${x + 0.5}" y="${y + 0.5}" width="6" height="6" rx="1.9" fill="none" stroke="${HOJA}"/>` +
      `<rect x="${x + 2}" y="${y + 2}" width="3" height="3" rx=".9" fill="${BARRO}"/>`
  );

  const lado = size + MARGEN * 2;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-MARGEN} ${-MARGEN} ${lado} ${lado}">` +
    `<path fill="#fff" d="M${-MARGEN} ${-MARGEN}h${lado}v${lado}h-${lado}z"/>` +
    `<path fill="${TINTA}" stroke="${TINTA}" stroke-width=".6" stroke-linejoin="round" d="${puntos.join("")}"/>` +
    `${esquinas.join("")}</svg>`
  );
}

export const GET = () =>
  cuenta?.link
    ? new Response(dibujar(cuenta.link), { headers: { "Content-Type": "image/svg+xml" } })
    : new Response(null, { status: 404 });
