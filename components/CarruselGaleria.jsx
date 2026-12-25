"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { crearDesplazamiento } from "@/lib/desplazamiento";

// Altos de la fila en px (los mismos de .galeria-foto): con ellos se calcula qué ancho pedir de cada foto.
const ALTO = 432;
const ALTO_CELULAR = 288;
// Con menos fotos que estas se repite la tira, para que en pantallas anchas no se vea el final.
const MINIMO = 12;

// Se mueve siempre: con el mouse encima va más lento y nunca frena. Se arrastra, tiene flechas y acepta
// la rueda horizontal. Solo queda quieto con el botón de pausa o si el sistema pide menos movimiento.
export default function CarruselGaleria({ fotos, t }) {
  const [desplazamiento] = useState(() => crearDesplazamiento());
  const [emblaRef, embla] = useEmblaCarousel({ loop: true, align: "start", dragFree: true }, [
    desplazamiento,
  ]);
  const [cerca, acercar] = useState(false);
  const [enPausa, pausar] = useState(false);
  const caja = useRef(null);
  const quieto = useRef(false);

  const mover = useCallback(
    (paso) => {
      if (!embla) return;
      desplazamiento.pausarYMover(() =>
        paso > 0 ? embla.scrollNext(quieto.current) : embla.scrollPrev(quieto.current)
      );
    },
    [embla, desplazamiento]
  );

  useEffect(() => {
    const reducido = matchMedia("(prefers-reduced-motion: reduce)");
    const alCambiar = () => {
      quieto.current = reducido.matches;
      desplazamiento.frenar("reducido", reducido.matches);
    };
    alCambiar();
    reducido.addEventListener("change", alCambiar);

    // Embla mide toda la tira al arrancar: espera a que esté cerca. Y lejos de la pantalla no gasta batería.
    const vigia = new IntersectionObserver(
      ([{ isIntersecting }]) => {
        if (isIntersecting) acercar(true);
        desplazamiento.frenar("lejos", !isIntersecting);
      },
      { rootMargin: "50% 0px" }
    );
    vigia.observe(caja.current);
    return () => {
      reducido.removeEventListener("change", alCambiar);
      vigia.disconnect();
    };
  }, [desplazamiento]);

  // Rueda horizontal o gesto de costado en el touchpad: una foto por gesto.
  useEffect(() => {
    const nodo = caja.current;
    let ultimo = 0;
    const alRodar = (evento) => {
      if (Math.abs(evento.deltaX) <= Math.abs(evento.deltaY)) return;
      evento.preventDefault();
      if (evento.timeStamp - ultimo < 350) return;
      ultimo = evento.timeStamp;
      mover(evento.deltaX);
    };
    nodo.addEventListener("wheel", alRodar, { passive: false });
    return () => nodo.removeEventListener("wheel", alRodar);
  }, [mover]);

  const alternarPausa = () => {
    desplazamiento.frenar("pausa", !enPausa);
    pausar(!enPausa);
  };

  const tira = fotos.length < MINIMO ? [...fotos, ...fotos] : fotos;

  return (
    <div
      ref={caja}
      role="region"
      aria-roledescription={t.tipo}
      aria-label={t.carrusel}
      data-carousel=""
      className="galeria-caja"
    >
      <div
        ref={cerca ? emblaRef : undefined}
        className="galeria-ventana"
        // Solo el mouse lo hace más lento: con el dedo no existe "encima".
        onPointerEnter={(evento) => evento.pointerType === "mouse" && desplazamiento.lento(true)}
        onPointerLeave={(evento) => evento.pointerType === "mouse" && desplazamiento.lento(false)}
      >
        <ul className="galeria-tira">
          {tira.map(({ src, ancho, alto, foco, alt }, i) => {
            const razon = ancho / alto;
            const copia = i >= fotos.length;
            return (
              <li key={i} aria-hidden={copia || undefined}>
                <span className="marco galeria-foto" style={{ "--razon": razon.toFixed(3) }}>
                  <Image
                    src={src}
                    alt={copia ? "" : alt}
                    width={ancho}
                    height={alto}
                    sizes={`(min-width: 64rem) ${Math.round(ALTO * razon)}px, ${Math.round(ALTO_CELULAR * razon)}px`}
                    style={{ objectPosition: foco }}
                    draggable={false}
                  />
                </span>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="pagina galeria-controles" data-requiere-js="">
        <button type="button" aria-label={t.anterior} onClick={() => mover(-1)}>
          <ChevronLeft className="size-6" aria-hidden="true" />
        </button>
        <button type="button" aria-label={t.siguiente} onClick={() => mover(1)}>
          <ChevronRight className="size-6" aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label={enPausa ? t.reanudar : t.pausar}
          onClick={alternarPausa}
          className="galeria-pausa"
        >
          {enPausa ? (
            <Play className="size-5" aria-hidden="true" />
          ) : (
            <Pause className="size-5" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
}
