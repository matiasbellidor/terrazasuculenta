// Google Analytics 4 (ver .agents/medicion.md). Se carga recién cuando la persona acepta las cookies.
// Nunca se envían la dedicatoria ni el barrio.
import { nombreDe } from "@/lib/datos";

// ID de medición (G-XXXXXXX). Se configura en Vercel; sin él no se carga ni se envía nada.
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

const CLAVE = "ts-cookies";
const oyentes = new Set();
let activa = false;
// "si", "no", null si todavía no contestó o "preguntar" si pidió ver el aviso de nuevo.
// Queda en memoria por si no hay almacenamiento.
let respuesta;

export function leerConsentimiento() {
  if (respuesta === undefined) {
    try {
      respuesta = localStorage.getItem(CLAVE);
    } catch {
      respuesta = null;
    }
  }
  return respuesta;
}

export function suscribirConsentimiento(avisar) {
  oyentes.add(avisar);
  return () => oyentes.delete(avisar);
}

export function responderConsentimiento(nueva) {
  respuesta = nueva;
  try {
    if (nueva === "preguntar") localStorage.removeItem(CLAVE);
    else localStorage.setItem(CLAVE, nueva);
  } catch {
    // Sin almacenamiento vale para esta visita.
  }
  if (nueva === "si") iniciarAnalitica();
  else apagarAnalitica();
  oyentes.forEach((avisar) => avisar());
}

export function iniciarAnalitica() {
  if (!GA_ID || activa || leerConsentimiento() !== "si") return;
  activa = true;
  window[`ga-disable-${GA_ID}`] = false;
  if (window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js espera el objeto arguments, no un arreglo.
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID);
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.append(script);
}

// Si se arrepiente: no se envía nada más y se borran las cookies de Google.
function apagarAnalitica() {
  activa = false;
  window[`ga-disable-${GA_ID}`] = true;
  document.cookie.split("; ").forEach((cookie) => {
    const [nombre] = cookie.split("=");
    if (!nombre.startsWith("_ga")) return;
    for (const dominio of ["", `; domain=.${location.hostname}`]) {
      document.cookie = `${nombre}=; max-age=0; path=/${dominio}`;
    }
  });
}

export function registrarEvento(nombre, parametros) {
  iniciarAnalitica();
  if (activa) window.gtag("event", nombre, parametros);
}

const articulo = (planta, cantidad = 1) => ({
  item_id: planta.slug,
  item_name: nombreDe(planta, "es"),
  price: planta.precio,
  quantity: cantidad,
});

// Valor y artículos en el formato de comercio de GA4. `renglones`: [{ planta, cantidad }].
export const comercio = (renglones) => ({
  currency: "ARS",
  value: renglones.reduce((suma, { planta, cantidad }) => suma + planta.precio * cantidad, 0),
  items: renglones.map(({ planta, cantidad }) => articulo(planta, cantidad)),
});

// Al ver una planta (ventana de detalle o ficha).
export const registrarVistaProducto = (planta) =>
  registrarEvento("view_item", comercio([{ planta, cantidad: 1 }]));

export const registrarSuma = (planta, cantidad) =>
  registrarEvento("add_to_cart", comercio([{ planta, cantidad }]));

export const registrarVistaPedido = (renglones) =>
  registrarEvento("view_cart", comercio(renglones));

export const registrarInicioPago = (renglones) =>
  registrarEvento("begin_checkout", comercio(renglones));
