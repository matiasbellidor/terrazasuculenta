// "Mi pedido": qué plantas se eligieron y cómo se reciben. Vive en el navegador, sin cuentas ni servidor.
import { useSyncExternalStore } from "react";
import { registrarSuma } from "@/lib/analitica";
import { buscarProducto } from "@/lib/datos";

const CLAVE = "ts-pedido";
const CLAVE_PAGO = "ts-pago";
const VERSION = 1;

export const MAXIMO_POR_PLANTA = 20;
export const LARGO_BARRIO = 60;
export const LARGO_DEDICATORIA = 160;

const VACIO = { items: [], entrega: "", barrio: "", regalo: false, dedicatoria: "" };
const SIN_PANTALLA = { cajon: false, pagando: false, detalle: null };

const texto = (valor, largo) => (typeof valor === "string" ? valor.slice(0, largo) : "");

// Lo guardado pudo quedar viejo o alterado: se acepta solo lo que hoy tiene sentido.
function sanear(datos) {
  if (datos?.version !== VERSION || !Array.isArray(datos.items)) return VACIO;
  const vistos = new Set();
  const items = datos.items.flatMap((item) => {
    const { slug, cantidad } = item ?? {};
    const entera = Math.floor(Number(cantidad));
    if (!buscarProducto(slug) || vistos.has(slug) || !(entera > 0)) return [];
    vistos.add(slug);
    return [{ slug, cantidad: Math.min(entera, MAXIMO_POR_PLANTA) }];
  });
  return {
    items,
    entrega: ["envio", "retiro"].includes(datos.entrega) ? datos.entrega : "",
    barrio: texto(datos.barrio, LARGO_BARRIO),
    regalo: datos.regalo === true,
    dedicatoria: texto(datos.dedicatoria, LARGO_DEDICATORIA),
  };
}

// El almacenamiento puede no estar (modo privado, cookies bloqueadas): el pedido sigue en memoria.
function leerGuardado() {
  try {
    return sanear(JSON.parse(localStorage.getItem(CLAVE)));
  } catch {
    return VACIO;
  }
}

function guardar(pedido) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify({ version: VERSION, ...pedido }));
  } catch {
    // Sin almacenamiento no se guarda, pero se puede comprar igual.
  }
}

// Si el celular recarga la página mientras la persona está en la app del banco, vuelve al mismo paso.
function leerPantalla({ items }) {
  try {
    if (items.length && sessionStorage.getItem(CLAVE_PAGO)) {
      return { ...SIN_PANTALLA, cajon: true, pagando: true };
    }
  } catch {
    // Sin almacenamiento arranca con todo cerrado.
  }
  return SIN_PANTALLA;
}

function recordarPago(pagando) {
  try {
    if (pagando) sessionStorage.setItem(CLAVE_PAGO, "1");
    else sessionStorage.removeItem(CLAVE_PAGO);
  } catch {
    // Nada que recordar.
  }
}

// Estado compartido fuera de React, sin proveedor: cada componente se suscribe a lo que usa.
function crearAlmacen(inicial) {
  let valor = inicial;
  const oyentes = new Set();
  return {
    leer: () => valor,
    poner(nuevo) {
      valor = nuevo;
      oyentes.forEach((avisar) => avisar());
    },
    suscribir(avisar) {
      oyentes.add(avisar);
      return () => oyentes.delete(avisar);
    },
  };
}

const enNavegador = typeof window !== "undefined";
const pedido = crearAlmacen(enNavegador ? leerGuardado() : VACIO);
const pantalla = crearAlmacen(enNavegador ? leerPantalla(pedido.leer()) : SIN_PANTALLA);
const aviso = crearAlmacen("");
const anterior = crearAlmacen(null);

// Otra pestaña cambió el pedido.
if (enNavegador) {
  window.addEventListener("storage", ({ key }) => {
    if (key === CLAVE || key === null) pedido.poner(leerGuardado());
  });
}

function cambiar(cambios) {
  const nuevo = { ...pedido.leer(), ...cambios };
  pedido.poner(nuevo);
  guardar(nuevo);
}

export const leerPedido = pedido.leer;

export const cantidadDe = ({ items }, slug) =>
  items.find((item) => item.slug === slug)?.cantidad ?? 0;

export function totalesDe({ items }) {
  return items.reduce(
    (suma, { slug, cantidad }) => ({
      cantidad: suma.cantidad + cantidad,
      total: suma.total + cantidad * buscarProducto(slug).precio,
    }),
    { cantidad: 0, total: 0 }
  );
}

export function ponerCantidad(slug, cantidad) {
  const actual = pedido.leer();
  const nueva = Math.max(0, Math.min(cantidad, MAXIMO_POR_PLANTA));
  const previa = cantidadDe(actual, slug);
  if (nueva === previa) return;
  anterior.poner(nueva === 0 ? { slug, pedido: actual } : null);
  const items =
    nueva === 0
      ? actual.items.filter((item) => item.slug !== slug)
      : previa === 0
        ? [...actual.items, { slug, cantidad: nueva }]
        : actual.items.map((item) => (item.slug === slug ? { slug, cantidad: nueva } : item));
  cambiar({ items });
  if (nueva > previa) registrarSuma(buscarProducto(slug), nueva - previa);
}

export const sumar = (slug) => ponerCantidad(slug, cantidadDe(pedido.leer(), slug) + 1);

export const elegirEntrega = (entrega) => cambiar({ entrega });
export const escribirBarrio = (barrio) => cambiar({ barrio: texto(barrio, LARGO_BARRIO) });
export const marcarRegalo = (regalo) => cambiar({ regalo });
export const escribirDedicatoria = (dedicatoria) =>
  cambiar({ dedicatoria: texto(dedicatoria, LARGO_DEDICATORIA) });

// Borra también lo guardado en el navegador.
export function vaciar() {
  anterior.poner({ slug: null, pedido: pedido.leer() });
  pedido.poner(VACIO);
  try {
    localStorage.removeItem(CLAVE);
  } catch {
    // Nada guardado que borrar.
  }
}

export function deshacer() {
  const { pedido: previo } = anterior.leer() ?? {};
  if (previo) cambiar(previo);
  anterior.poner(null);
}

// Al cambiar de ventana se limpia el aviso, para que no se vuelva a leer uno viejo.
function mostrar(cambios) {
  aviso.poner("");
  pantalla.poner({ ...SIN_PANTALLA, ...cambios });
  recordarPago(cambios.cajon && cambios.pagando);
}

export function abrirPedido({ regalo = false } = {}) {
  if (regalo) marcarRegalo(true);
  mostrar({ cajon: true });
}

export const irAPagar = () => mostrar({ cajon: true, pagando: true });
export const volverAlPedido = () => mostrar({ cajon: true });
export const abrirDetalle = (slug) => mostrar({ detalle: slug });
// Conserva el paso: el cajón tarda un instante en irse y mientras tanto no puede cambiar de contenido.
export const cerrarPantallas = () => mostrar({ pagando: pantalla.leer().pagando });

// Lo que se le lee a quien usa lector de pantalla cuando cambia el pedido.
export const avisar = (mensaje) => aviso.poner(mensaje);

export const usePedido = () =>
  useSyncExternalStore(pedido.suscribir, pedido.leer, () => VACIO);
export const usePantalla = () =>
  useSyncExternalStore(pantalla.suscribir, pantalla.leer, () => SIN_PANTALLA);
export const useAviso = () => useSyncExternalStore(aviso.suscribir, aviso.leer, () => "");
export const useAnterior = () =>
  useSyncExternalStore(anterior.suscribir, anterior.leer, () => null);
