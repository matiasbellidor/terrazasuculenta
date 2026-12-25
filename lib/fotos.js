// Todas las fotos del sitio y en qué lugar va cada una. Solo se usa en el servidor.
//
// Para sumar una foto de Instagram: guardala en public/images/instagram/ con su código en minúscula
// (r1c5.jpg = fila 1, columna 5 del mapa) y volvé a publicar. Aparece sola en su lugar: cada lugar
// lleva una lista de candidatas y usa la primera que exista. Las medidas se leen del archivo.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { productos } from "@/lib/datos";

const CARPETA = join(process.cwd(), "public", "images");

// `foco` es el punto que no se puede cortar al recortar la foto (izquierda y arriba).
const FOTOS = {
  // Fotos que ya están en el repositorio, con el producto que muestran.
  gollum: {
    archivo: "crassula-ovata-gollum.jpg",
    foco: "50% 46%",
    producto: "crassula-ovata-gollum",
    es: "Jade Gollum en maceta de barro, sobre una mesa de madera en la terraza",
    en: "Gollum jade in a clay pot on a wooden table on the terrace",
  },
  pachyphytum: {
    archivo: "pachyphytum-oviferum-terraza.jpg",
    foco: "50% 42%",
    producto: "pachyphytum-oviferum",
    es: "Una mano sostiene una Piedra de luna en maceta de barro, al sol",
    en: "A hand holding Moonstones in a clay pot, in the sun",
  },
  echeveria: {
    archivo: "echeveria.jpg",
    foco: "56% 50%",
    producto: "echeveria",
    es: "Rosa de piedra en maceta de barro, con los edificios de Buenos Aires detrás",
    en: "Stone rose in a clay pot with Buenos Aires buildings behind it",
  },
  haworthiopsis: {
    archivo: "haworthiopsis-fasciata.jpg",
    foco: "50% 48%",
    producto: "haworthiopsis-fasciata",
    es: "Cebrita en maceta de barro, con sus franjas blancas en relieve",
    en: "Zebra plant in a clay pot, with its raised white stripes",
  },
  mix: {
    archivo: "mix-rosetas-coloridas.jpg",
    foco: "50% 50%",
    producto: "mix-rosetas-coloridas",
    es: "Mix de rosetas visto desde arriba: una pachyveria azulada rodeada de rosetas verdes y rosadas",
    en: "Rosette mix seen from above: a bluish pachyveria surrounded by green and pink rosettes",
  },
  minis: {
    archivo: "sucus-mini-para-regalar.jpg",
    foco: "46% 52%",
    producto: "sucus-mini-para-regalar",
    es: "Filas de suculentas pequeñas de distintos colores al sol",
    en: "Rows of small succulents in different colors in the sun",
  },

  // Fotos sueltas de arreglos. Las dos últimas miden 480 × 480: solo para lugares chicos.
  arregloPerfil: {
    archivo: "instagram/arreglo-maceta-oscura-perfil.jpg",
    foco: "50% 50%",
    es: "Arreglo de suculentas en una maceta oscura",
    en: "Succulent arrangement in a dark pot",
  },
  arregloCenital: {
    archivo: "instagram/arreglo-cenital-rosetas.jpg",
    foco: "50% 50%",
    es: "Arreglo de rosetas visto desde arriba",
    en: "Rosette arrangement seen from above",
  },
  arregloTerracota: {
    archivo: "instagram/arreglo-terracota-echeveria-azul.jpg",
    foco: "50% 50%",
    es: "Echeveria azulada en maceta de terracota",
    en: "Bluish echeveria in a terracotta pot",
  },
  arregloSedum: {
    archivo: "instagram/arreglo-maceta-gris-sedum.jpg",
    foco: "50% 50%",
    es: "Sedum en maceta gris",
    en: "Sedum in a grey pot",
  },

  // Fotos de Instagram, por código.
  r1c1: {
    foco: "50% 50%",
    es: "Echeveria violeta en una maceta gastada",
    en: "Purple echeveria in a weathered pot",
  },
  r1c4: {
    foco: "50% 50%",
    producto: "mix-rosetas-coloridas",
    es: "Mix de rosetas visto desde arriba: una pachyveria azulada rodeada de rosetas verdes y rosadas",
    en: "Rosette mix seen from above: a bluish pachyveria surrounded by green and pink rosettes",
  },
  r1c5: {
    foco: "50% 55%",
    es: "Cuatro cuencos facetados de cemento con suculentas sobre la alfombra de yute",
    en: "Four faceted concrete bowls with succulents on the jute rug",
  },
  r2c2: {
    foco: "50% 50%",
    es: "Composición de suculentas en cuenco de cemento",
    en: "Succulent composition in a concrete bowl",
  },
  r3c1: {
    foco: "50% 50%",
    es: "Una mano sostiene un cuenco con suculentas",
    en: "A hand holding a bowl of succulents",
  },
  r4c1: {
    foco: "50% 50%",
    producto: "sucus-mini-para-regalar",
    es: "Filas de suculentas pequeñas de distintos colores al sol",
    en: "Rows of small succulents in different colors in the sun",
  },
  r4c3: {
    foco: "50% 50%",
    es: "Cuenco redondo de cemento con suculentas",
    en: "Round concrete bowl with succulents",
  },
  r4c4: {
    foco: "50% 45%",
    es: "Jade Gollum en maceta gris de cemento",
    en: "Gollum jade in a grey concrete pot",
  },
  r7c4: {
    foco: "50% 50%",
    es: "Composición de suculentas en cuenco de cemento",
    en: "Succulent composition in a concrete bowl",
  },
  r7c5: {
    foco: "50% 50%",
    es: "Macetas chicas de cemento con suculentas",
    en: "Small concrete pots with succulents",
  },
  r8c5: {
    foco: "50% 50%",
    es: "Haworthias en una maceta facetada de cemento",
    en: "Haworthias in a faceted concrete pot",
  },
  r9c1: {
    foco: "50% 50%",
    es: "Cuenco con suculentas al lado de un sillón gris",
    en: "Bowl of succulents next to a grey armchair",
  },
  r9c3: {
    foco: "50% 48%",
    producto: "haworthiopsis-fasciata",
    es: "Cebrita en maceta de barro, con sus franjas blancas en relieve",
    en: "Zebra plant in a clay pot, with its raised white stripes",
  },
  r9c5: {
    foco: "50% 50%",
    es: "Cactus en macetas de color",
    en: "Cacti in colored pots",
  },
  r11c1: {
    foco: "50% 50%",
    es: "Roseta clara vista de cerca",
    en: "Close-up of a pale rosette",
  },
  r11c3: {
    foco: "50% 50%",
    es: "La terraza con sus plantas y el cielo de Buenos Aires",
    en: "The terrace with its plants and the Buenos Aires sky",
  },
  r11c5: {
    foco: "50% 42%",
    producto: "pachyphytum-oviferum",
    es: "Una mano sostiene una Piedra de luna en maceta de barro, al sol",
    en: "A hand holding Moonstones in a clay pot, in the sun",
  },
  r12c2: {
    foco: "50% 46%",
    producto: "crassula-ovata-gollum",
    es: "Jade Gollum en maceta de barro, sobre una mesa de madera en la terraza",
    en: "Gollum jade in a clay pot on a wooden table on the terrace",
  },
  r12c4: {
    foco: "56% 50%",
    producto: "echeveria",
    es: "Rosa de piedra en maceta de barro, con los edificios de Buenos Aires detrás",
    en: "Stone rose in a clay pot with Buenos Aires buildings behind it",
  },
  r12c5: {
    foco: "50% 50%",
    es: "Sedum colgante en maceta",
    en: "Trailing sedum in a pot",
  },
};

// Qué foto va en cada lugar, en orden de preferencia.
const LUGARES = {
  portada: ["r1c5", "arregloPerfil", "gollum"],
  "historia-terraza": ["r11c3", "echeveria"],
  "historia-mano": ["r3c1", "pachyphytum"],
  "historia-casa": ["r9c1", "haworthiopsis"],
  regalo: ["r1c1", "arregloCenital", "mix"],
  "producto/crassula-ovata-gollum": ["r12c2", "gollum"],
  "producto/pachyphytum-oviferum": ["r11c5", "pachyphytum"],
  "producto/echeveria": ["r12c4", "echeveria"],
  "producto/haworthiopsis-fasciata": ["r9c3", "haworthiopsis"],
  "producto/mix-rosetas-coloridas": ["r1c4", "mix"],
  "producto/sucus-mini-para-regalar": ["r4c1", "minis"],
};

// Los arreglos a pedido muestran las que existan; si no hay ninguna, la primera del respaldo.
const ARREGLOS = ["r4c3", "r7c4", "r2c2", "r7c5"];
const RESPALDO_ARREGLOS = ["arregloCenital", "arregloPerfil", "mix"];

// La galería usa las que existan; si son pocas, completa con las fotos del catálogo.
const GALERIA = ["r4c4", "r8c5", "r9c5", "r11c1", "r12c5", "r4c3", "r2c2", "r7c5"];
const RESPALDO_GALERIA = ["echeveria", "minis", "gollum", "mix", "pachyphytum", "haworthiopsis"];
const MINIMO_GALERIA = 6;

const archivoDe = (id) => FOTOS[id].archivo ?? `instagram/${id}.jpg`;
const existe = (id) => existsSync(join(CARPETA, archivoDe(id)));

// Ancho y alto de un JPG, leídos de su encabezado.
function medir(archivo) {
  const datos = readFileSync(join(CARPETA, archivo));
  let i = 2;
  while (i < datos.length) {
    if (datos[i] !== 0xff) {
      i++;
      continue;
    }
    const marca = datos[i + 1];
    const esMedida = marca >= 0xc0 && marca <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marca);
    if (esMedida) return { alto: datos.readUInt16BE(i + 5), ancho: datos.readUInt16BE(i + 7) };
    i += marca === 0xff ? 1 : 2 + datos.readUInt16BE(i + 2);
  }
  throw new Error(`No se pudo leer la medida de ${archivo}`);
}

// Cada archivo se lee una sola vez.
const medidas = new Map();
function medidaDe(archivo) {
  if (!medidas.has(archivo)) medidas.set(archivo, medir(archivo));
  return medidas.get(archivo);
}

function armar(id, idioma) {
  const { foco, producto } = FOTOS[id];
  const archivo = archivoDe(id);
  return {
    src: `/images/${archivo}`,
    ...medidaDe(archivo),
    foco,
    alt: FOTOS[id][idioma],
    producto,
  };
}

// La foto que corresponde a un lugar, lista para pasarla como prop.
export const foto = (lugar, idioma) => armar(LUGARES[lugar].find(existe), idioma);

export const fotoDeProducto = (slug, idioma) => foto(`producto/${slug}`, idioma);

// La foto que acompaña al enlace de una planta en WhatsApp y en las redes, donde las pesadas no se ven.
// Las livianas (1200 px de ancho) están en public/images/compartir/ con el mismo nombre.
export function fotoParaCompartir(slug, idioma) {
  const elegida = fotoDeProducto(slug, idioma);
  const archivo = `compartir/${elegida.src.replace("/images/", "")}`;
  return existsSync(join(CARPETA, archivo))
    ? { ...elegida, src: `/images/${archivo}`, ...medidaDe(archivo) }
    : elegida;
}

export const fotosDeProductos = (idioma) =>
  Object.fromEntries(productos.map(({ slug }) => [slug, fotoDeProducto(slug, idioma)]));

export function fotosDeArreglos(idioma) {
  const propias = ARREGLOS.filter(existe);
  const elegidas = propias.length ? propias : [RESPALDO_ARREGLOS.find(existe)];
  return elegidas.map((id) => armar(id, idioma));
}

export function fotosDeGaleria(idioma) {
  const propias = GALERIA.filter(existe);
  const faltan = Math.max(0, MINIMO_GALERIA - propias.length);
  return [...propias, ...RESPALDO_GALERIA.slice(0, faltan)].map((id) => armar(id, idioma));
}
