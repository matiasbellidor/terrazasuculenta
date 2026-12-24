// Relleno líquido de los botones (components/BotonLiquido.jsx).
// El líquido sube desde el borde de abajo, primero en el punto donde entró el puntero, y se vacía al
// salir. Un solo motor para toda la página. Sin este archivo, el botón se llena igual con CSS.
const COLUMNAS = 24;
const LLENAR = 580;
const VACIAR = 520;
const TOQUE = 240;

const suavizar = (t) => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);
const acotar = (valor) => Math.max(0, Math.min(1, valor));

// Contorno del líquido con `avance` de 0 (vacío) a 1 (lleno).
function superficie(avance, entrada, fase) {
  const puntos = ["0% 101%"];
  for (let i = 0; i <= COLUMNAS; i++) {
    const x = i / COLUMNAS;
    const lejania = Math.abs(x - entrada);
    // Lejos del puntero llega más tarde; la cresta se aplana a medida que se llena.
    const nivel = avance * 1.55 - lejania ** 1.25 * 0.6 * (1 - avance * 0.35);
    const agitado = Math.sin(avance * Math.PI) * 0.075;
    const ola = agitado * Math.sin(x * 9 + fase) + agitado * 0.45 * Math.sin(x * 19 - fase * 1.7);
    puntos.push(`${(x * 100).toFixed(1)}% ${(101 - Math.max(0, nivel + ola) * 101).toFixed(1)}%`);
  }
  puntos.push("100% 101%");
  return `polygon(${puntos.join(",")})`;
}

export function iniciarLiquido() {
  const estados = new WeakMap();

  function estadoDe(boton) {
    if (!estados.has(boton)) {
      estados.set(boton, { ola: boton.querySelector(".boton-ola"), avance: 0, entrada: 0.5 });
    }
    return estados.get(boton);
  }

  function animar(boton, meta, duracion) {
    const estado = estadoDe(boton);
    if (!estado.ola) return;
    cancelAnimationFrame(estado.cuadro);
    const desde = estado.avance;
    const tiempo = Math.max(1, duracion * Math.abs(meta - desde));
    let inicio;
    const paso = (ahora) => {
      inicio ??= ahora;
      const t = acotar((ahora - inicio) / tiempo);
      estado.avance = desde + (meta - desde) * suavizar(t);
      if (t < 1) {
        estado.ola.style.clipPath = superficie(estado.avance, estado.entrada, ahora / 130);
        estado.cuadro = requestAnimationFrame(paso);
      } else {
        // Lleno del todo, o vacío y otra vez a cargo del CSS.
        estado.ola.style.clipPath = meta ? "none" : "";
      }
    };
    estado.cuadro = requestAnimationFrame(paso);
  }

  function marcarEntrada(boton, evento) {
    const { left, width } = boton.getBoundingClientRect();
    estadoDe(boton).entrada = acotar((evento.clientX - left) / width);
  }

  const botonDe = (nodo) => nodo?.closest?.(".boton");

  const alEntrar = (evento) => {
    const boton = botonDe(evento.target);
    if (evento.pointerType !== "mouse" || !boton || boton.contains(evento.relatedTarget)) return;
    marcarEntrada(boton, evento);
    animar(boton, 1, LLENAR);
  };

  const alSalir = (evento) => {
    const boton = botonDe(evento.target);
    if (evento.pointerType !== "mouse" || !boton || boton.contains(evento.relatedTarget)) return;
    marcarEntrada(boton, evento);
    animar(boton, 0, VACIAR);
  };

  // Con el dedo: se llena rápido al apoyar y se vacía solo. El enlace no espera.
  const alTocar = (evento) => {
    const boton = botonDe(evento.target);
    if (evento.pointerType === "mouse" || !boton) return;
    marcarEntrada(boton, evento);
    animar(boton, 1, TOQUE);
    setTimeout(() => animar(boton, 0, VACIAR), TOQUE + 180);
  };

  document.addEventListener("pointerover", alEntrar, { passive: true });
  document.addEventListener("pointerout", alSalir, { passive: true });
  document.addEventListener("pointerdown", alTocar, { passive: true });
  return () => {
    document.removeEventListener("pointerover", alEntrar);
    document.removeEventListener("pointerout", alSalir);
    document.removeEventListener("pointerdown", alTocar);
  };
}
