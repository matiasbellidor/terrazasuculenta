// La roseta de la marca en vectores: la usan la animación de entrada, el logo del encabezado y el pie.
// Cada pétalo se dibuja apuntando hacia arriba, con la base en el centro de la flor (0,0), y después
// se gira. Así se puede abrir desde el centro.

// Medidos sobre public/images/logo.png, de atrás hacia adelante.
// anillo (1 = pimpollo, 5 = exterior), ángulo en grados, largo, apertura (medio ancho en grados),
// caída (cuánto se inclina el borde hacia un lado) y punta (0 = redondeado).
const PETALOS = [
  [5, 63, 690, 25, 0.03, 0],
  [5, 129, 706, 22, -0.04, 0.4],
  [5, 168, 700, 23, 0.05, 0],
  [5, 242, 740, 24, -0.03, 0],
  [5, 291, 722, 24, 0.04, 0.5],
  [5, -2, 712, 24, 0.02, 0.7],
  [5, 192, 704, 28, -0.03, 0.4],
  [5, 319, 684, 29, -0.05, 0],
  [5, 28, 664, 31, 0.05, 0.4],
  [5, 101, 686, 30, 0.03, 0.8],
  [5, 149, 660, 31, -0.04, 0],
  [5, 222, 652, 32, 0.04, 0],
  [5, 262, 684, 29, -0.02, 0.4],
  [4, 353, 516, 32, 0.03, 0.8],
  [4, 65, 496, 38, -0.05, 0.3],
  [4, 185, 506, 34, 0.02, 0.9],
  [4, 298, 474, 36, 0.05, 0],
  [4, 20, 362, 42, -0.04, 0.3],
  [4, 121, 446, 41, 0.04, 0],
  [4, 233, 402, 45, -0.03, 0.3],
  [3, 164, 322, 41, 0.03, 0.4],
  [3, 311, 286, 48, -0.05, 0],
  [3, 73, 206, 54, 0.05, 0.3],
  [2, 236, 156, 50, -0.03, 0.3],
  [2, 6, 124, 58, 0.04, 0.6],
  [2, 154, 110, 58, -0.03, 0],
  [1, 300, 48, 52, 0, 0.5],
  [1, 80, 46, 52, 0, 0.5],
  [1, 190, 44, 54, 0, 0.3],
  [1, 15, 30, 62, 0, 0.9],
];

export const RADIO = 750;
const GRADO = Math.PI / 180;
const FILO = 10;

// Azar con semilla: la flor sale siempre igual.
function azar(semilla) {
  let estado = semilla * 7919 + 17;
  return () => {
    estado = (estado * 16807) % 2147483647;
    return estado / 2147483647;
  };
}

const enPolar = (radio, angulo) => [radio * Math.sin(angulo), -radio * Math.cos(angulo)];
const compactar = (d) => d.replace(/ -/g, "-");

// Curva suave que pasa por los puntos medios, con coordenadas relativas y enteras para que pese poco.
function curva(puntos, cerrada) {
  let [px, py] = puntos[0].map(Math.round);
  let d = `M${px} ${py}`;
  for (let i = 1; i < puntos.length - 1; i++) {
    const [cx, cy] = puntos[i];
    const [sx, sy] = puntos[i + 1];
    const fin = i === puntos.length - 2;
    const x = Math.round(fin ? sx : (cx + sx) / 2);
    const y = Math.round(fin ? sy : (cy + sy) / 2);
    d += `q${Math.round(cx) - px} ${Math.round(cy) - py} ${x - px} ${y - py}`;
    [px, py] = [x, y];
  }
  return compactar(cerrada ? `${d}z` : d);
}

function segmento([ax, ay], [bx, by]) {
  const [x, y] = [Math.round(ax), Math.round(ay)];
  return compactar(`M${x} ${y}l${Math.round(bx) - x} ${Math.round(by) - y}`);
}

function dibujarPetalo([anillo, angulo, largo, apertura, caida, punta], indice) {
  const sorteo = azar(indice + 1);
  const entre = (desde, hasta) => desde + sorteo() * (hasta - desde);
  const tope = apertura * GRADO;
  const fases = [entre(0, 6.3), entre(0, 6.3), entre(0, 6.3)];
  const ladeo = entre(-0.3, 0.3);

  // u va de -1 (borde izquierdo) a 1 (borde derecho). El radio cae a cero en los costados y se
  // mantiene parejo en el medio: es la forma de abanico de los pétalos del logo.
  const orilla = (u) => {
    const abanico = Math.pow(1 - Math.pow(Math.abs(u), 4.4), 0.5);
    const ondas =
      0.017 * Math.sin(u * 5.4 + fases[0]) +
      0.014 * Math.sin(u * 11 + fases[1]) +
      0.01 * Math.sin(u * 21 + fases[2]);
    const pico = 0.045 * punta * Math.exp(-Math.pow((u - ladeo) / 0.09, 2));
    return largo * (abanico * (1 + ondas + caida * u) + pico);
  };

  const pasos = { 1: 8, 2: 14, 3: 20, 4: 24, 5: 26 }[anillo];
  const contorno = [];
  for (let i = 0; i <= pasos; i++) {
    // Más puntos cerca de los costados, donde la curva dobla.
    const u = Math.sin(((i / pasos) * 2 - 1) * (Math.PI / 2));
    contorno.push(enPolar(orilla(u), u * tope));
  }

  // Borde doblado: una segunda línea que se acerca al contorno y se vuelve a separar.
  let doblez = "";
  if (anillo > 1) {
    const vueltas = entre(10, 15);
    const fase = entre(0, 6.3);
    const cortes = anillo === 2 ? 12 : 28;
    const linea = [];
    for (let i = 0; i <= cortes; i++) {
      const u = -0.95 + (i / cortes) * 1.9;
      const entra = Math.pow(0.5 + 0.5 * Math.sin(u * vueltas + fase), 1.5);
      linea.push(enPolar(orilla(u) - largo * (0.008 + 0.05 * entra), u * tope * 0.985));
    }
    doblez = curva(linea);
  }

  // Grabado: nervaduras largas que mueren antes del borde y, entre ellas, un rayado corto en la base
  // que hace de sombra.
  let nervios = "";
  const cantidad = { 1: 0, 2: 4, 3: 9, 4: 11, 5: 11 }[anillo];
  const base = { 1: 0.3, 2: 0.34, 3: 0.36, 4: 0.44, 5: 0.6 }[anillo];
  for (let i = 0; i < cantidad; i++) {
    const u = ((i + 0.5) / cantidad) * 1.76 - 0.88 + entre(-0.03, 0.03);
    const borde = orilla(u);
    const inicio = largo * (base + entre(-0.04, 0.05));
    const fin = borde * (i % 2 ? entre(0.74, 0.84) : entre(0.83, 0.91));
    if (fin - inicio > largo * 0.08) {
      nervios += curva([
        enPolar(inicio, u * tope * 0.95),
        enPolar((inicio + fin) / 2, u * tope * 0.97),
        enPolar(fin, u * tope),
      ]);
    }
    const v = u + 0.88 / cantidad;
    if (anillo > 2 && Math.abs(v) < 0.92) {
      const corte = largo * (base + entre(0.08, 0.17));
      nervios += segmento(
        enPolar(largo * (base - 0.08), v * tope * 0.95),
        enPolar(Math.min(corte, orilla(v) * 0.9), v * tope * 0.96)
      );
    }
  }

  return { anillo, angulo, contorno, trazo: curva(contorno, true), doblez, nervios };
}

// Rectángulo que ocupa el pétalo ya girado, para que cada uno sea una capa chica.
function medirCaja(puntos, angulo) {
  const giro = angulo * GRADO;
  const xs = [0];
  const ys = [0];
  for (const [x, y] of puntos) {
    xs.push(x * Math.cos(giro) - y * Math.sin(giro));
    ys.push(x * Math.sin(giro) + y * Math.cos(giro));
  }
  const x = Math.floor(Math.min(...xs)) - FILO;
  const y = Math.floor(Math.min(...ys)) - FILO;
  return {
    x,
    y,
    ancho: Math.ceil(Math.max(...xs)) + FILO - x,
    alto: Math.ceil(Math.max(...ys)) + FILO - y,
  };
}

// Orden de apertura: del pimpollo hacia afuera y, dentro de cada anillo, en espiral.
function ordenDeApertura() {
  const orden = [];
  PETALOS.map(([anillo, angulo], indice) => ({ anillo, angulo: (angulo + 360) % 360, indice }))
    .sort((a, b) => a.anillo - b.anillo || a.angulo - b.angulo)
    .forEach(({ indice }, puesto) => (orden[indice] = puesto));
  return orden;
}

const porciento = (valor) => `${+(valor * 100).toFixed(2)}%`;

// Roseta con cada pétalo en su propia capa HTML: al abrirse solo cambian transform y opacity, que el
// navegador anima sin usar el hilo principal (justo cuando React está arrancando).
// Cada pétalo son dos capas: el dibujo en línea y, encima, el mismo dibujo con color.
// `prefijo` evita que se repitan los id cuando hay más de una en la página.
export function rosetaEnCapas(prefijo = "p") {
  const orden = ordenDeApertura();
  return PETALOS.map((datos, indice) => {
    const petalo = dibujarPetalo(datos, indice);
    const { x, y, ancho, alto } = medirCaja(petalo.contorno, petalo.angulo);
    const lado = RADIO * 2;
    const estilo =
      `left:${porciento((x + RADIO) / lado)};top:${porciento((y + RADIO) / lado)};` +
      `width:${porciento(ancho / lado)};height:${porciento(alto / lado)};` +
      `transform-origin:${porciento(-x / ancho)} ${porciento(-y / alto)};--o:${orden[indice]}`;
    const id = `${prefijo}${indice}`;
    const abre = `viewBox="${x} ${y} ${ancho} ${alto}"><g transform="rotate(${petalo.angulo})">`;
    return (
      `<span class="petalo petalo-${petalo.anillo}" style="${estilo}">` +
      `<svg ${abre}<path id="${id}" class="petalo-borde" d="${petalo.trazo}"/>` +
      `<g id="${id}n" class="petalo-grabado"><path d="${petalo.nervios}"/>` +
      `<path class="petalo-doblez" d="${petalo.doblez}"/></g></g></svg>` +
      `<svg class="petalo-color" ${abre}<use href="#${id}" fill="url(#${prefijo}tono-${petalo.anillo})"/>` +
      `<use href="#${id}n"/></g></svg></span>`
    );
  }).join("");
}

// Tonos de cada anillo: verde en la base, azul de pachyveria hacia afuera y un dejo lila en la punta.
const TONOS = {
  1: ["#7d9c84", "#a9bfae", "#c6d2c0", "#e0e6cf"],
  2: ["#3f6f58", "#7da394", "#a9c0bf", "#cdcfe3"],
  3: ["#2a5540", "#5c8a7e", "#8ea9b6", "#c0b9dc"],
  4: ["#1f4433", "#44756a", "#7894a4", "#aca7d3"],
  5: ["#183528", "#335f51", "#5f8093", "#9196c6"],
};

export function tonosDeRoseta(prefijo = "p") {
  return Object.entries(TONOS)
    .map(
      ([anillo, colores]) =>
        `<radialGradient id="${prefijo}tono-${anillo}" cx=".5" cy="1" r="1.02">` +
        [0.24, 0.58, 0.84, 1]
          .map((corte, i) => `<stop offset="${corte}" stop-color="${colores[i]}"/>`)
          .join("") +
        `</radialGradient>`
    )
    .join("");
}

// Roseta quieta en un solo SVG, para el logo. En tamaños chicos va sin grabado.
export function rosetaQuieta({ grabado = false, linea = "#eef1ec", grosor = 16 } = {}) {
  const petalos = PETALOS.map((datos, indice) => {
    const petalo = dibujarPetalo(datos, indice);
    if (!grabado && petalo.anillo === 1 && indice % 2) return "";
    const detalle = grabado
      ? `<path stroke-width="${grosor * 0.45}" d="${petalo.nervios}"/>` +
        `<path stroke-width="${grosor * 0.65}" d="${petalo.doblez}"/>`
      : "";
    return (
      `<g transform="rotate(${petalo.angulo})">` +
      `<path fill="url(#ptono-${petalo.anillo})" d="${petalo.trazo}"/>${detalle}</g>`
    );
  }).join("");
  const lado = RADIO * 2 + 40;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-lado / 2} ${-lado / 2} ${lado} ${lado}">` +
    `<defs>${tonosDeRoseta()}</defs><g fill="none" stroke="${linea}" stroke-width="${grosor}" ` +
    `stroke-linejoin="round" stroke-linecap="round">${petalos}</g></svg>`
  );
}
