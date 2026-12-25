// Comportamientos de toda la página. Cada función escucha una sola vez en el documento, así los
// componentes pueden ser de servidor y no suman JavaScript por tarjeta.

const raiz = () => document.documentElement;

// Encabezado: transparente arriba de todo, se esconde al bajar y vuelve, ya con fondo, al subir.
// <html data-barra="arriba | oculta | fija"> y data-solida, que se mantiene mientras se esconde.
let alturaAnterior = 0;

export function mostrarBarra() {
  raiz().dataset.barra = "fija";
  raiz().dataset.solida = "";
  // Se mide desde acá: lo que se venía bajando antes ya no la esconde.
  alturaAnterior = window.scrollY;
}

export function iniciarBarra() {
  alturaAnterior = window.scrollY;
  let pendiente = false;

  const actualizar = () => {
    pendiente = false;
    const y = Math.max(0, window.scrollY);
    const avance = y - alturaAnterior;
    if (y < 48) {
      raiz().dataset.barra = "arriba";
      delete raiz().dataset.solida;
    } else if (avance > 6) raiz().dataset.barra = "oculta";
    else if (avance < -6 || !raiz().dataset.barra) mostrarBarra();
    if (Math.abs(avance) > 6) alturaAnterior = y;
  };

  const alDesplazar = () => {
    if (pendiente) return;
    pendiente = true;
    requestAnimationFrame(actualizar);
  };

  actualizar();
  window.addEventListener("scroll", alDesplazar, { passive: true });
  return () => window.removeEventListener("scroll", alDesplazar);
}

// Antes de tocar un nodo que dibujó el servidor hay que esperar a que React lo tome como propio.
const hidratado = (nodo) => Object.keys(nodo).some((clave) => clave.startsWith("__reactFiber$"));

// Marcos de fotos y titulares: cada uno se abre una sola vez, al entrar en pantalla (data-visto).
export function iniciarAperturas() {
  const SELECTOR = "[data-abre]";

  const abrir = (nodo) => {
    if (hidratado(nodo)) nodo.dataset.visto = "";
    else setTimeout(() => abrir(nodo), 80);
  };

  const vigia = new IntersectionObserver(
    (entradas) => {
      for (const { isIntersecting, target } of entradas) {
        if (!isIntersecting) continue;
        vigia.unobserve(target);
        abrir(target);
      }
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.12 }
  );

  const vigilar = (nodo) => {
    if (nodo.nodeType !== Node.ELEMENT_NODE) return;
    if (nodo.matches(SELECTOR)) vigia.observe(nodo);
    nodo.querySelectorAll(SELECTOR).forEach((hijo) => vigia.observe(hijo));
  };

  // Lo que aparece después (otra página, el catálogo filtrado) también se vigila.
  const cambios = new MutationObserver((registros) =>
    registros.forEach(({ addedNodes }) => addedNodes.forEach(vigilar))
  );

  vigilar(document.body);
  cambios.observe(document.body, { childList: true, subtree: true });
  return () => {
    vigia.disconnect();
    cambios.disconnect();
  };
}

// La planta se inclina hasta 2° hacia el puntero (--inclina, en la tarjeta con data-inclina).
export function iniciarInclinacion() {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};
  let tarjeta = null;
  let caja;

  const alMover = (evento) => {
    const actual = evento.target.closest?.("[data-inclina]") ?? null;
    if (actual !== tarjeta) {
      tarjeta?.style.removeProperty("--inclina");
      tarjeta = actual;
      caja = tarjeta?.getBoundingClientRect();
    }
    if (!tarjeta) return;
    const lado = ((evento.clientX - caja.left) / caja.width) * 2 - 1;
    tarjeta.style.setProperty("--inclina", `${(lado * 2).toFixed(2)}deg`);
  };

  document.addEventListener("pointermove", alMover, { passive: true });
  return () => document.removeEventListener("pointermove", alMover);
}

// El logo del encabezado lleva siempre arriba de todo. Desde otra página abre la portada; si ya se está
// en ella, sube y saca de la dirección la sección en la que se estaba.
export function iniciarSubida() {
  const alHacerClic = (evento) => {
    const logo = evento.target.closest?.("a[data-arriba]");
    if (!logo || evento.button || evento.metaKey || evento.ctrlKey || evento.shiftKey) return;
    if (logo.pathname !== location.pathname) return;
    evento.preventDefault();
    if (location.hash) history.replaceState(null, "", logo.pathname + location.search);
    window.scrollTo({ top: 0 });
  };
  document.addEventListener("click", alHacerClic, true);
  return () => document.removeEventListener("click", alHacerClic, true);
}

// El menú del celular es un popover nativo: al elegir una sección se cierra solo.
export function iniciarMenu() {
  const alHacerClic = (evento) =>
    evento.target.closest?.("[popover] a")?.closest("[popover]").hidePopover?.();
  document.addEventListener("click", alHacerClic);
  return () => document.removeEventListener("click", alHacerClic);
}
