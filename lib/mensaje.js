// Los mensajes que se abren escritos en WhatsApp.
import {
  WHATSAPP_NUMERO,
  buscarProducto,
  formatearPrecio,
  nombresDe,
  tieneEnvioGratis,
} from "@/lib/datos";
import { rellenar } from "@/lib/rellenar";

const PARTES = {
  es: {
    comprar: "¡Hola Terraza Suculenta! Quiero comprar:",
    pedido: "¡Hola Terraza Suculenta! Quiero hacer este pedido:",
    total: "Total plantas",
    entrega: "Entrega",
    envio: "envío en CABA",
    envioGratis: "envío gratis en CABA",
    retiro: "retiro en Las Cañitas",
    sinElegir: "a coordinar",
    regalo: "Es para regalo 🎁",
    dedicatoria: "Dedicatoria",
    transferido: "Pago: ya transferí {monto}. Acá va el comprobante.",
  },
  en: {
    comprar: "Hi Terraza Suculenta! I'd like to buy:",
    pedido: "Hi Terraza Suculenta! I'd like to place this order:",
    total: "Plants total",
    entrega: "Delivery",
    envio: "Buenos Aires City",
    envioGratis: "free, Buenos Aires City",
    retiro: "pickup in Las Cañitas",
    sinElegir: "to be arranged",
    regalo: "It's a gift 🎁",
    dedicatoria: "Dedication",
    transferido: "Payment: I've transferred {monto}. Here's the receipt.",
  },
};

// encodeURIComponent falla si un emoji quedó cortado al medio (por ejemplo, por el largo máximo).
const sinMitades = (texto) =>
  Array.from(texto)
    .filter((letra) => letra.length > 1 || letra < "\ud800" || letra > "\udfff")
    .join("");

export const linkWhatsApp = (mensaje) =>
  `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(sinMitades(mensaje))}`;

// Una planta se nombra completa, "Echeveria (Rosa de piedra)"; un conjunto, solo con su nombre.
function nombreCompleto(producto, idioma) {
  const { principal, secundario } = nombresDe(producto, idioma);
  return producto.tipo === "planta" ? `${secundario} (${principal})` : principal;
}

export const mensajeDePlanta = (producto, idioma) =>
  `${PARTES[idioma].comprar} 1 × ${nombreCompleto(producto, idioma)}, ${formatearPrecio(producto.precio, idioma)}`;

// `transferido`: la persona ya pagó desde "Mi pedido" y va a adjuntar el comprobante.
export function mensajeDePedido(pedido, idioma, { transferido = false } = {}) {
  const p = PARTES[idioma];
  let total = 0;
  const renglones = pedido.items.map(({ slug, cantidad }) => {
    const producto = buscarProducto(slug);
    const subtotal = producto.precio * cantidad;
    total += subtotal;
    return `• ${cantidad} × ${nombreCompleto(producto, idioma)}: ${formatearPrecio(subtotal, idioma)}`;
  });

  const barrio = pedido.barrio.trim().replace(/\s+/g, " ");
  const conEnvio = pedido.entrega === "envio";
  const entrega =
    conEnvio && tieneEnvioGratis(total) ? p.envioGratis : (p[pedido.entrega] ?? p.sinElegir);
  const dedicatoria = pedido.dedicatoria.trim();

  return [
    p.pedido,
    ...renglones,
    `${p.total}: ${formatearPrecio(total, idioma)}`,
    `${p.entrega}: ${entrega}${conEnvio && barrio ? ` (${barrio})` : ""}`,
    ...(pedido.regalo
      ? [`${p.regalo}${dedicatoria ? ` ${p.dedicatoria}: "${dedicatoria}"` : ""}`]
      : []),
    ...(transferido ? [rellenar(p.transferido, { monto: formatearPrecio(total, idioma) })] : []),
  ].join("\n");
}
