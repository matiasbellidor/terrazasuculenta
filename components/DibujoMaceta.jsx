"use client";

// Corte de una maceta con sus capas, de la malla de abajo al sustrato. Decorativo: la lista de al lado dice
// lo mismo con palabras. Es de cliente para que el dibujo viaje una sola vez, en el HTML: como componente
// de servidor iba también en los datos de la página y la portada pasaba un umbral de peso que Lighthouse
// cobra con una vuelta de red más.

// Piedras de pometina, perlita y granos del sustrato: [x, y, radio].
const PIEDRAS = [
  [60, 224, 6], [74, 222, 7], [89, 225, 6], [103, 221, 6.5], [117, 224, 7], [131, 222, 6],
  [145, 225, 6.5], [159, 222, 6], [173, 224, 6.5], [187, 222, 6], [66, 236, 6.5], [81, 237, 6],
  [95, 235, 6], [109, 234, 5.5], [123, 234, 5.5], [137, 235, 5.5], [151, 236, 6], [165, 237, 6.5],
  [179, 236, 6],
];
const PERLITA = [
  [52, 140], [70, 158], [86, 134], [96, 200], [60, 190], [148, 138], [166, 160], [176, 200],
  [156, 206], [78, 182], [184, 146], [143, 172], [108, 208], [66, 206], [172, 180], [92, 152],
];
const GRANOS = [
  [58, 168], [84, 196], [150, 190], [180, 130], [100, 138], [160, 146], [74, 142], [132, 206],
  [188, 170], [64, 154],
];
// Microorganismos junto a las raíces.
const VIDA = [[104, 180], [139, 186], [121, 196], [90, 169], [112, 154], [127, 147]];
// Hojas de la roseta: [giro, escala]. Primero las de atrás.
const HOJAS_ATRAS = [[-62, 1.05], [-24, 1.05], [24, 1.05], [62, 1.05]];
const HOJAS_FRENTE = [[-84, 0.85], [-42, 1], [0, 1.1], [42, 1], [84, 0.85]];
// Número de cada capa, de abajo hacia arriba, y el punto que señala.
const GUIAS = [
  [1, 250, 136, 244],
  [2, 222, 165, 228],
  [3, 185, 165, 185],
  [4, 147, 127, 147],
];

// Cada grupo va en un solo trazo, no en un elemento por punto.
const circulos = (lista) =>
  lista.map(([x, y, r]) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`).join("");
// Un tramo de largo cero con punta redonda dibuja un punto del grosor del trazo.
const puntos = (lista) => lista.map(([x, y]) => `M${x} ${y}h0`).join("");
const TRAZOS = {
  piedras: circulos(PIEDRAS),
  perlita: puntos(PERLITA),
  granos: puntos(GRANOS),
  vida: puntos(VIDA),
};

export default function DibujoMaceta() {
  return (
    <svg viewBox="0 64 264 208" className="dibujo-maceta" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="maceta-adentro">
          <path d="M34 84h172l-26 163H60z" />
        </clipPath>
        <pattern id="maceta-malla" width="4" height="3" patternUnits="userSpaceOnUse">
          <path d="M0 0h4M0 0v3" className="m-malla" />
        </pattern>
        <path id="maceta-hoja" d="M0 0C-9-12-10-38 0-52C10-38 9-12 0 0Z" />
      </defs>
      <path d="M20 84h200l-3 22h-5l-24 150H52L28 106h-5z" className="m-pared" />
      <path d="M34 84h172l-26 163H60z" className="m-hueco" />
      <g clipPath="url(#maceta-adentro)">
        <rect x="30" y="214" width="180" height="40" className="m-pometina" />
        <path d={TRAZOS.piedras} className="m-piedra" />
        <rect x="30" y="126" width="180" height="91" className="m-sustrato" />
        <path d={TRAZOS.perlita} className="m-perlita" />
        <path d={TRAZOS.granos} className="m-grano" />
        <path
          d="M120 126c-2 24-12 39-20 64M120 126c3 26 14 42 22 70M120 126c0 24-1 49 1 79M110 160c-10 6-18 8-26 10"
          className="m-raiz"
        />
        <path d={TRAZOS.vida} className="m-vida" />
      </g>
      <rect x="110" y="246" width="20" height="11" className="m-hueco" />
      <rect x="100" y="241" width="40" height="6" fill="url(#maceta-malla)" className="m-borde-malla" />
      <path d="M120 259c-3 5-4 7-4 9a4 4 0 0 0 8 0c0-2-1-4-4-9z" className="m-gota" />
      {[...HOJAS_ATRAS, ...HOJAS_FRENTE].map(([giro, escala], i) => (
        <use
          key={giro + escala}
          href="#maceta-hoja"
          transform={`translate(120 128) rotate(${giro}) scale(${escala})`}
          className={i < HOJAS_ATRAS.length ? "m-hoja-atras" : "m-hoja"}
        />
      ))}
      {GUIAS.map(([numero, y, x, yPunto]) => (
        <g key={numero}>
          <path d={`M233 ${y}H${x + 4}`} className="m-guia" />
          <circle cx={x} cy={yPunto} r="2.6" className="m-punto" />
          <circle cx="244" cy={y} r="11" className="m-numero" />
          <text x="244" y={y} dy="0.35em" textAnchor="middle">
            {numero}
          </text>
        </g>
      ))}
    </svg>
  );
}
