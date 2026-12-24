"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useDragControls,
  useReducedMotion,
} from "motion/react";
import { X } from "lucide-react";
import Aviso from "@/components/Aviso";
import BotonLiquido from "@/components/BotonLiquido";
import { contarPlantas } from "@/components/BotonPedido";
import ControlPedido from "@/components/ControlPedido";
import { registrarVistaPedido } from "@/lib/analitica";
import { BARRIOS } from "@/lib/barrios";
import {
  SLUG_MINIS,
  SLUG_MIX,
  buscarProducto,
  formatearPrecio,
  nombresDe,
} from "@/lib/datos";
import { conIdioma } from "@/lib/idiomas";
import { linkWhatsApp, mensajeDePedido } from "@/lib/mensaje";
import {
  LARGO_BARRIO,
  LARGO_DEDICATORIA,
  avisar,
  cantidadDe,
  cerrarPantallas,
  deshacer,
  elegirEntrega,
  escribirBarrio,
  escribirDedicatoria,
  marcarRegalo,
  totalesDe,
  useAnterior,
  usePantalla,
  usePedido,
  vaciar,
} from "@/lib/pedido";
import { rellenar } from "@/lib/rellenar";

// En qué renglón estaba lo que se quitó. Al vaciar vuelve todo: el primero.
const renglonDe = ({ slug, pedido }) =>
  Math.max(0, pedido.items.findIndex((item) => item.slug === slug));

// Se acomoda como una hoja al viento: sin rebote.
const SUAVE = { type: "spring", duration: 0.55, bounce: 0 };

function Renglon({ slug, idioma, t, foto, quieto, children }) {
  const producto = buscarProducto(slug);
  return (
    <motion.li
      layout={quieto ? false : "position"}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={quieto ? { opacity: 0 } : { opacity: 0, x: 40 }}
      transition={SUAVE}
      className="renglon"
    >
      <Image src={foto.src} alt="" width={foto.ancho} height={foto.alto} sizes="80px" />
      <div className="renglon-datos">
        <p className="renglon-nombre">{nombresDe(producto, idioma).principal}</p>
        {children(producto)}
      </div>
      <ControlPedido slug={slug} idioma={idioma} t={t} />
    </motion.li>
  );
}

function Entrega({ pedido, t }) {
  const lista = useId();
  const nota = useId();
  return (
    <fieldset className="campo">
      <legend>{t.entrega}</legend>
      <div className="opciones">
        {["envio", "retiro"].map((opcion) => (
          <label key={opcion}>
            <input
              type="radio"
              name="entrega"
              value={opcion}
              checked={pedido.entrega === opcion}
              onChange={() => elegirEntrega(opcion)}
            />
            <span aria-hidden="true">{opcion === "envio" ? "🛵" : "📍"}</span>
            {t[opcion]}
          </label>
        ))}
      </div>
      {pedido.entrega === "envio" && (
        <label className="campo-texto">
          <span>{t.barrio}</span>
          <input
            type="text"
            list={lista}
            value={pedido.barrio}
            maxLength={LARGO_BARRIO}
            placeholder={t.barrioEjemplo}
            autoComplete="address-level3"
            enterKeyHint="done"
            aria-describedby={nota}
            onChange={(evento) => escribirBarrio(evento.target.value)}
          />
          <datalist id={lista}>
            {BARRIOS.map((barrio) => (
              <option key={barrio} value={barrio} />
            ))}
          </datalist>
        </label>
      )}
      {pedido.entrega && (
        <p id={nota} className="campo-nota">
          {pedido.entrega === "envio" ? t.notaEnvio : t.retiroNota}
        </p>
      )}
    </fieldset>
  );
}

function Regalo({ pedido, t }) {
  const quedan = useId();
  return (
    <div className="campo">
      <label className="interruptor">
        <span>
          <strong>
            <span aria-hidden="true">🎁</span> {t.regalo}
          </strong>
          <span className="campo-nota">{t.regaloNota}</span>
        </span>
        <input
          type="checkbox"
          role="switch"
          checked={pedido.regalo}
          onChange={(evento) => marcarRegalo(evento.target.checked)}
        />
      </label>
      {pedido.regalo && (
        <label className="campo-texto">
          <span>{t.dedicatoria}</span>
          <textarea
            rows={2}
            value={pedido.dedicatoria}
            maxLength={LARGO_DEDICATORIA}
            placeholder={t.dedicatoriaEjemplo}
            aria-describedby={quedan}
            onChange={(evento) => escribirDedicatoria(evento.target.value)}
          />
          <span id={quedan} className="campo-nota">
            {rellenar(t.quedan, { cantidad: LARGO_DEDICATORIA - pedido.dedicatoria.length })}
          </span>
        </label>
      )}
    </div>
  );
}

function Cajon({ idioma, t, fotos }) {
  const ventana = useRef(null);
  const lista = useRef(null);
  const botonDeshacer = useRef(null);
  const arrastre = useDragControls();
  const quieto = useReducedMotion();
  // El cajón solo existe en el navegador, así que se puede medir la pantalla al abrirlo.
  const [deCostado] = useState(() => matchMedia("(min-width: 48rem)").matches);
  const pedido = usePedido();
  const anterior = useAnterior();
  const { cantidad, total } = totalesDe(pedido);
  const vacio = cantidad === 0;

  useLayoutEffect(() => {
    const nodo = ventana.current;
    nodo.showModal();
    // Cerrar antes de desmontar devuelve el foco a donde estaba.
    return () => nodo.close();
  }, []);

  useEffect(() => {
    registrarVistaPedido(
      pedido.items.map(({ slug, cantidad }) => ({ planta: buscarProducto(slug), cantidad }))
    );
    // Solo al abrir.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Al quitar una planta desaparece el botón que tenía el foco: pasa a "Deshacer".
  const [alAbrir] = useState(anterior);
  useEffect(() => {
    if (anterior !== alAbrir) botonDeshacer.current?.focus();
  }, [anterior, alAbrir]);

  // Y al deshacer desaparece "Deshacer": pasa a los controles de la planta que volvió.
  function volverAtras() {
    const renglon = renglonDe(anterior);
    flushSync(deshacer);
    lista.current?.children[renglon]?.querySelector("button")?.focus();
  }

  const sugerencias = [SLUG_MINIS, SLUG_MIX].filter((slug) => !cantidadDe(pedido, slug));
  const fuera = quieto ? { opacity: 0 } : deCostado ? { x: "100%" } : { y: "100%" };
  const renglon = { idioma, t, quieto };

  return (
    <dialog
      ref={ventana}
      className="cajon"
      aria-labelledby="pedido-titulo"
      onCancel={(evento) => {
        evento.preventDefault();
        cerrarPantallas();
      }}
      onClose={(evento) => {
        if (!evento.currentTarget.open) cerrarPantallas();
      }}
    >
      <motion.div
        className="cajon-fondo"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={cerrarPantallas}
      />
      <motion.div
        className="cajon-hoja"
        initial={fuera}
        animate={{ opacity: 1, x: 0, y: 0 }}
        exit={fuera}
        transition={SUAVE}
        drag={deCostado ? false : "y"}
        dragControls={arrastre}
        dragListener={false}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 1 }}
        onDragEnd={(_, { offset, velocity }) => {
          if (offset.y > 120 || velocity.y > 500) cerrarPantallas();
        }}
      >
        <div
          className="cajon-cabeza"
          onPointerDown={(evento) => {
            if (!evento.target.closest("button")) arrastre.start(evento);
          }}
        >
          <h2 id="pedido-titulo">{t.titulo}</h2>
          {!vacio && <p>{contarPlantas(cantidad, t)}</p>}
          <button
            type="button"
            className="cajon-cerrar"
            aria-label={t.cerrar}
            onClick={cerrarPantallas}
          >
            <X className="size-6" aria-hidden="true" />
          </button>
        </div>

        <motion.div layoutScroll className="cajon-cuerpo">
          {anterior && (
            <p className="cajon-deshacer">
              <span>
                {anterior.slug
                  ? rellenar(t.quitada, {
                      nombre: nombresDe(buscarProducto(anterior.slug), idioma).principal,
                    })
                  : t.vaciado}
              </span>
              <button ref={botonDeshacer} type="button" className="enlace" onClick={volverAtras}>
                {t.deshacer}
              </button>
            </p>
          )}

          {vacio && <p className="cajon-vacio">{pedido.regalo ? t.vacioRegalo : t.vacio}</p>}

          <ul ref={lista} className="renglones">
            <AnimatePresence initial={false} mode="popLayout">
              {pedido.items.map(({ slug, cantidad }) => (
                <Renglon key={slug} slug={slug} foto={fotos[slug]} {...renglon}>
                  {({ precio }) => (
                    <p>
                      <span className="renglon-precio">
                        {formatearPrecio(precio * cantidad, idioma)}
                      </span>
                      {cantidad > 1 && (
                        <span className="campo-nota">
                          {rellenar(t.cadaUna, { precio: formatearPrecio(precio, idioma) })}
                        </span>
                      )}
                    </p>
                  )}
                </Renglon>
              ))}
            </AnimatePresence>
          </ul>

          {sugerencias.length > 0 && (
            <section className="sugerencia">
              <h3>{vacio ? t.paraEmpezar : t.sugerencia}</h3>
              <ul className="renglones">
                {(vacio ? sugerencias : sugerencias.slice(0, 1)).map((slug) => (
                  <Renglon key={slug} slug={slug} foto={fotos[slug]} {...renglon}>
                    {({ precio }) => (
                      <p className="renglon-precio">{formatearPrecio(precio, idioma)}</p>
                    )}
                  </Renglon>
                ))}
              </ul>
            </section>
          )}

          {vacio ? (
            <a
              href={`${conIdioma(idioma)}#catalogo`}
              className="enlace"
              onClick={cerrarPantallas}
            >
              {t.verSuculentas}
            </a>
          ) : (
            <>
              <Entrega pedido={pedido} t={t} />
              <Regalo pedido={pedido} t={t} />
              <p className="cajon-final">
                <span>{t.privacidad}</span>
                <button
                  type="button"
                  className="enlace cajon-vaciar"
                  onClick={() => {
                    vaciar();
                    avisar(t.vaciado);
                  }}
                >
                  {t.vaciar}
                </button>
              </p>
            </>
          )}
        </motion.div>

        {!vacio && (
          <div className="cajon-pie">
            <p className="cajon-total">
              <span>{t.total}</span>
              <span className="precio">{formatearPrecio(total, idioma)}</span>
            </p>
            <BotonLiquido
              href={linkWhatsApp(mensajeDePedido(pedido, idioma))}
              whatsapp
              data-ubicacion="pedido"
              data-pedido=""
              className="boton-ancho"
            >
              {t.enviar}
            </BotonLiquido>
            <p className="campo-nota">{t.nota}</p>
          </div>
        )}
        <Aviso />
      </motion.div>
    </dialog>
  );
}

// "Mi pedido": cajón al costado en pantallas grandes y hoja desde abajo en el celular.
export default function CajonPedido(props) {
  const { cajon } = usePantalla();
  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{cajon && <Cajon key="cajon" {...props} />}</AnimatePresence>
    </MotionConfig>
  );
}
