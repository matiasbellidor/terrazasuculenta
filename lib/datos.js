export const WHATSAPP_NUMERO = "5491133941717";
export const WHATSAPP_VISIBLE = "+54 9 11 3394-1717";
export const INSTAGRAM_URL = "https://www.instagram.com/terrazasuculenta.ba/";
export const INSTAGRAM_USUARIO = "@terrazasuculenta.ba";

// Cuenta que recibe los pagos: la muestra el paso "Pago" de "Mi pedido". Si se vacían el alias y el CBU,
// ese paso no aparece y el pago se coordina por WhatsApp. lib/cuenta.js revisa los datos antes de publicar.
export const CUENTA_BANCARIA = {
  titular: "Maria Alejandra Klimachuk",
  alias: "terrazasuculenta.ba",
  cbu: "0000003100045424968918", // CBU o CVU: 22 números, sin espacios
  banco: "Mercado Pago S.A.",
  // Link de cobro de Mercado Pago de esta misma cuenta: lo abren el botón "Pagar con Mercado Pago" y el
  // QR, que se dibuja solo. Vacío, no aparece ninguno de los dos.
  link: "https://mpago.la/1VNSZn9",
};

// Seguidores reales de Instagram (1.649 en diciembre de 2026). Se muestra redondeado hacia abajo.
export const SEGUIDORES_INSTAGRAM = 1600;

// Sección "Arreglos a pedido": apagada hasta que la dueña confirme que esas piezas están a la venta.
export const MOSTRAR_ARREGLOS = false;

// Cómo va armada cada maceta (malla, pometina, sustrato, micorrizas): un renglón en cada tarjeta, la
// versión corta en el detalle y en la ficha, y la larga en la portada (#armado). Vale para todos los
// productos. En false no aparece en ningún lado. Datos de la dueña.
export const MOSTRAR_ARMADO = true;

// Tope del filtro "Hasta $25.000".
export const TOPE_ECONOMICO = 25000;

// El envío en CABA es gratis cuando las plantas del pedido suman más que esto.
export const ENVIO_GRATIS_DESDE = 100000;
export const tieneEnvioGratis = (total) => total > ENVIO_GRATIS_DESDE;

// En español: "$48.999". En inglés se aclara "ARS" para que no se lea como dólares.
export const formatearPrecio = (precio, idioma) =>
  idioma === "en"
    ? `ARS $${precio.toLocaleString("en-US")}`
    : `$${precio.toLocaleString("es-AR")}`;

// Para agregar una planta: sumá un objeto acá y su foto en lib/fotos.js.
// `nombre` es el nombre científico; si el producto no es una especie (un mix, un combo), poné
// tipo: "conjunto" y se puede traducir con `nombre` dentro de `es` y `en`.
// Campos que usan los filtros: `interior`, `muyFacil` y `ordenRegalo` (cuáles van primero para regalar).
// `maceta` es el diámetro en centímetros (maceta: 12). Sin ese dato, la ficha ofrece pasarlo por WhatsApp.
export const productos = [
  {
    slug: "mix-rosetas-coloridas",
    tipo: "conjunto",
    nombre: "Mix de rosetas coloridas",
    precio: 48999,
    maceta: null,
    ordenRegalo: 2,
    es: {
      nombreComun: "Pachyveria y otras rosetas",
      descripcion:
        "Varias suculentas juntas en una misma maceta: una pachyveria azulada (una cruza de Pachyphytum y Echeveria) rodeada de rosetas verdes, rosadas y cobrizas. Un centro de mesa que ya viene armado.",
      luz: "Mucha luz, con sol suave; así mantienen sus colores",
      luzCorta: "Mucha luz",
      riego: "Cada 10–15 días, con la tierra bien seca",
      riegoCorto: "Cada 10–15 días",
      dificultad: "Fácil",
      crecimiento: "Varias rosetas en una misma maceta",
    },
    en: {
      nombre: "Colorful rosette mix",
      nombreComun: "Pachyveria and other rosettes",
      descripcion:
        "Several succulents together in one pot: a bluish pachyveria (a cross between Pachyphytum and Echeveria) surrounded by green, pink and copper rosettes. A ready-made centerpiece.",
      luz: "Bright light with soft sun keeps their colors",
      luzCorta: "Bright light",
      riego: "Every 10–15 days, once the soil is fully dry",
      riegoCorto: "Every 10–15 days",
      dificultad: "Easy",
      crecimiento: "Several rosettes in one pot",
    },
  },
  {
    slug: "crassula-ovata-gollum",
    tipo: "planta",
    nombre: "Crassula ovata 'Gollum'",
    precio: 48999,
    maceta: null,
    muyFacil: true,
    es: {
      nombreComun: "Jade Gollum",
      descripcion:
        "Hojas tubulares que terminan en una ventosa, como pequeñas trompetas. Crece como un arbolito y, con buena luz, se le ponen rojas las puntas.",
      luz: "Mucha luz, con algunas horas de sol directo",
      luzCorta: "Mucha luz",
      riego: "Cada 15–20 días; en invierno, una vez por mes",
      riegoCorto: "Cada 15–20 días",
      dificultad: "Muy fácil",
      crecimiento: "Crece lento; con los años puede superar los 50 cm",
    },
    en: {
      nombreComun: "Gollum jade",
      descripcion:
        "Tubular leaves that end in a suction-cup tip, like tiny trumpets. It grows like a little tree, and in bright light the tips turn red.",
      luz: "Bright light with a few hours of direct sun",
      luzCorta: "Bright light",
      riego: "Every 15–20 days; once a month in winter",
      riegoCorto: "Every 15–20 days",
      dificultad: "Very easy",
      crecimiento: "Slow-growing; can exceed 50 cm over the years",
    },
  },
  {
    slug: "pachyphytum-oviferum",
    tipo: "planta",
    nombre: "Pachyphytum oviferum",
    precio: 48999,
    maceta: null,
    es: {
      nombreComun: "Piedra de luna",
      descripcion:
        "Hojas gorditas con forma de huevo, cubiertas de un polvillo que les da un tono verde grisáceo con reflejos lilas. Conviene tocarla poco para no borrarlo.",
      luz: "Sol directo o mucha luz; así toma tonos rosados",
      luzCorta: "Sol directo o mucha luz",
      riego: "Escaso, cada 2–3 semanas",
      riegoCorto: "Cada 2–3 semanas",
      dificultad: "Media",
      crecimiento: "Hasta 10 cm de alto",
    },
    en: {
      nombreComun: "Moonstones",
      descripcion:
        "Plump, egg-shaped leaves covered in a powdery coating that gives them a grey-green tone with lilac hints. Handle it gently so the powder stays.",
      luz: "Direct sun or very bright light brings out pink tones",
      luzCorta: "Direct sun or bright light",
      riego: "Sparingly, every 2–3 weeks",
      riegoCorto: "Every 2–3 weeks",
      dificultad: "Moderate",
      crecimiento: "Up to 10 cm tall",
    },
  },
  {
    slug: "echeveria",
    tipo: "planta",
    nombre: "Echeveria",
    precio: 48999,
    maceta: null,
    es: {
      nombreComun: "Rosa de piedra",
      descripcion:
        "Roseta compacta verde agua con las puntas rojizas. Con más sol, el borde de las hojas se pone más rojo.",
      luz: "Mucha luz, con algunas horas de sol directo",
      luzCorta: "Mucha luz",
      riego: "Cada 10–15 días, con la tierra bien seca",
      riegoCorto: "Cada 10–15 días",
      dificultad: "Fácil",
      crecimiento: "Roseta compacta que entra en la palma de la mano",
    },
    en: {
      nombreComun: "Stone rose",
      descripcion:
        "Compact sea-green rosette with reddish tips. With more sun, the leaf edges turn redder.",
      luz: "Bright light with a few hours of direct sun",
      luzCorta: "Bright light",
      riego: "Every 10–15 days, once the soil is fully dry",
      riegoCorto: "Every 10–15 days",
      dificultad: "Easy",
      crecimiento: "Compact rosette that fits in the palm of your hand",
    },
  },
  {
    slug: "haworthiopsis-fasciata",
    tipo: "planta",
    nombre: "Haworthiopsis fasciata",
    precio: 48999,
    maceta: null,
    interior: true,
    muyFacil: true,
    es: {
      nombreComun: "Cebrita",
      descripcion:
        "Hojas firmes y puntiagudas con franjas blancas en relieve, como una cebra. Antes se la conocía como Haworthia fasciata. Ideal para interiores.",
      luz: "Luz indirecta brillante; ideal para interiores",
      luzCorta: "Luz indirecta brillante",
      riego: "Cada 2–3 semanas",
      riegoCorto: "Cada 2–3 semanas",
      dificultad: "Muy fácil",
      crecimiento: "Entre 8 y 15 cm de alto",
    },
    en: {
      nombreComun: "Zebra plant",
      descripcion:
        "Firm, pointed leaves with raised white stripes, like a zebra. Formerly known as Haworthia fasciata. Great for indoors.",
      luz: "Bright indirect light; ideal indoors",
      luzCorta: "Bright indirect light",
      riego: "Every 2–3 weeks",
      riegoCorto: "Every 2–3 weeks",
      dificultad: "Very easy",
      crecimiento: "8–15 cm tall",
    },
  },
  {
    slug: "sucus-mini-para-regalar",
    tipo: "conjunto",
    nombre: "Sucus mini para regalar",
    precio: 22119,
    maceta: null,
    ordenRegalo: 1,
    es: {
      nombreComun: "Suculentas pequeñas",
      descripcion:
        "Echeverias y otras rosetas chiquitas en tonos verdes, rosados y anaranjados. Ideales como detalle para regalar o para empezar una colección. Preguntanos por WhatsApp qué variedades hay.",
      luz: "Mucha luz, con algunas horas de sol directo",
      luzCorta: "Mucha luz",
      riego: "Cada 7–10 días: en maceta chica la tierra se seca más rápido",
      riegoCorto: "Cada 7–10 días",
      dificultad: "Fácil",
      crecimiento: "Pequeñas, en maceta chica",
    },
    en: {
      nombre: "Mini succulents for gifting",
      nombreComun: "Small succulents",
      descripcion:
        "Tiny echeverias and other rosettes in green, pink and orange tones. Perfect as a small gift or to start a collection. Ask us on WhatsApp which varieties are available.",
      luz: "Bright light with a few hours of direct sun",
      luzCorta: "Bright light",
      riego: "Every 7–10 days: small pots dry out faster",
      riegoCorto: "Every 7–10 days",
      dificultad: "Easy",
      crecimiento: "Small, in a little pot",
    },
  },
];

export const SLUG_MINIS = "sucus-mini-para-regalar";
export const SLUG_MIX = "mix-rosetas-coloridas";

export const buscarProducto = (slug) => productos.find((producto) => producto.slug === slug);

export const nombreDe = (producto, idioma) => producto[idioma].nombre ?? producto.nombre;

// Cómo se muestra: las plantas llevan adelante el nombre común ("Cebrita"), que es como se buscan, y
// el científico los acompaña. En los conjuntos manda el nombre del producto.
export function nombresDe(producto, idioma) {
  const { nombreComun } = producto[idioma];
  const nombre = nombreDe(producto, idioma);
  return producto.tipo === "planta"
    ? { principal: nombreComun, secundario: nombre }
    : { principal: nombre, secundario: nombreComun };
}

export const precioDesde = Math.min(...productos.map((producto) => producto.precio));
