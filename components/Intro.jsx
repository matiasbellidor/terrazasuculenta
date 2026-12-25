"use client";

import { rosetaEnCapas, tonosDeRoseta } from "@/lib/roseta";

// La animación vive en app/intro.css y empieza con el primer pintado, sin esperar a React.
// El dibujo va solo en el HTML del servidor: en el navegador no hace falta volver a generarlo ni
// descargarlo dos veces. Por eso tampoco se repite al navegar o cambiar de idioma.
const enServidor = typeof window === "undefined";
const NOMBRE = "Terraza Suculenta";

const letras = () =>
  [...NOMBRE].map((letra, i) => `<span style="--l:${i}">${letra}</span>`).join("");

const ESCENA = enServidor
  ? `<svg width="0" height="0" style="position:absolute"><defs>${tonosDeRoseta()}</defs></svg>` +
    `<div class="intro-telon intro-telon-atras"></div>` +
    `<div class="intro-telon"><p class="intro-nombre">${letras()}</p></div>` +
    `<div class="intro-viaje"><div class="intro-flor">${rosetaEnCapas()}</div></div>`
  : "";

// Corre en el <head>, antes de pintar: elige la versión, permite saltearla y la retira al final.
// Si la página no termina de cargar, a los 6 segundos muestra igual lo que espera al scroll.
// data-gesto marca el primer movimiento de la persona: recién ahí se dibujan los emoji de las tarjetas.
const ARRANQUE = enServidor
  ? `(function () {
  var raiz = document.documentElement, version = "completa";
  raiz.dataset.js = "";
  try {
    if (/\\/suculentas\\//.test(location.pathname) || localStorage.getItem("ts-intro")) version = "corta";
    else localStorage.setItem("ts-intro", "1");
  } catch (e) {}
  raiz.dataset.intro = version;
  var eventos = ["pointerdown", "wheel", "touchmove", "keydown"];
  function saltar() {
    eventos.forEach(function (tipo) { removeEventListener(tipo, saltar, true); });
    if (!document.getAnimations) return;
    document.getAnimations().forEach(function (animacion) {
      var nodo = animacion.effect && animacion.effect.target;
      if (nodo && nodo.closest(".intro, [data-tras-intro]")) animacion.updatePlaybackRate(4);
    });
  }
  eventos.forEach(function (tipo) { addEventListener(tipo, saltar, { capture: true, passive: true }); });
  ["pointerdown", "pointermove", "keydown", "scroll"].forEach(function (tipo) {
    addEventListener(tipo, function () { raiz.dataset.gesto = ""; }, { once: true, capture: true, passive: true });
  });
  document.addEventListener("animationend", function (evento) {
    if (evento.animationName !== "intro-fin") return;
    raiz.dataset.intro = "no";
    eventos.forEach(function (tipo) { removeEventListener(tipo, saltar, true); });
  });
  setTimeout(function () { if (!("motor" in raiz.dataset)) delete raiz.dataset.js; }, 6000);
})();`
  : "";

export function ScriptIntro() {
  return (
    <script
      type={enServidor ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: ARRANQUE }}
    />
  );
}

export default function Intro() {
  return (
    <div
      className="intro"
      aria-hidden="true"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: ESCENA }}
    />
  );
}
