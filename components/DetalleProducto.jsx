"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import Aviso from "@/components/Aviso";
import BotonLiquido from "@/components/BotonLiquido";
import ComoVaArmada from "@/components/ComoVaArmada";
import ControlPedido from "@/components/ControlPedido";
import Cuidados from "@/components/Cuidados";
import Emoji from "@/components/Emoji";
import MarcoFoto from "@/components/MarcoFoto";
import Tamano from "@/components/Tamano";
import { registrarVistaProducto } from "@/lib/analitica";
import { MOSTRAR_ARMADO, buscarProducto, formatearPrecio, nombresDe } from "@/lib/datos";
import { conIdioma } from "@/lib/idiomas";
import { linkWhatsApp, mensajeDePlanta } from "@/lib/mensaje";
import { abrirPedido, cantidadDe, cerrarPantallas, usePantalla, usePedido } from "@/lib/pedido";
import { rellenar } from "@/lib/rellenar";

// Ventana con todo sobre una planta. Es un <dialog> nativo: atrapa el foco, se cierra con Escape y
// devuelve el foco a la tarjeta. La entrada y la salida son de CSS (app/pedido.css).
export default function DetalleProducto({ idioma, t, fotos }) {
  const { detalle } = usePantalla();
  const pedido = usePedido();
  const ventana = useRef(null);
  // Mientras se cierra sigue mostrando la última planta.
  const [slug, recordar] = useState(detalle);
  if (detalle && detalle !== slug) recordar(detalle);

  useLayoutEffect(() => {
    if (detalle && !ventana.current.open) ventana.current.showModal();
    if (!detalle && ventana.current.open) ventana.current.close();
  }, [detalle]);

  useEffect(() => {
    if (detalle) registrarVistaProducto(buscarProducto(detalle));
  }, [detalle]);

  const producto = buscarProducto(slug);
  const info = producto[idioma];
  const { principal, secundario } = nombresDe(producto, idioma);

  return (
    <dialog
      ref={ventana}
      className="ventana detalle"
      aria-labelledby="detalle-titulo"
      onClose={detalle ? cerrarPantallas : undefined}
      onClick={(evento) => evento.target === evento.currentTarget && cerrarPantallas()}
    >
      <div className="detalle-cuerpo">
        <MarcoFoto
          key={slug}
          foto={fotos[slug]}
          sizes="(min-width: 64rem) 30rem, (min-width: 40rem) 45vw, 100vw"
          className="detalle-foto"
          loading="eager"
        />
        <div className="detalle-datos">
          <h2 id="detalle-titulo">{principal}</h2>
          <p className="tarjeta-segundo">{secundario}</p>
          <p className="precio">{formatearPrecio(producto.precio, idioma)}</p>
          <p className="detalle-incluye">
            <Emoji>🎁</Emoji> {t.catalogo.incluye}
          </p>
          <p className="detalle-texto">{info.descripcion}</p>
          {MOSTRAR_ARMADO && (
            <ComoVaArmada idioma={idioma} t={t.producto.armado} alIr={cerrarPantallas} />
          )}
          <h3>{t.producto.cuidados}</h3>
          <Cuidados info={info} t={t.producto} />
          <h3>{t.producto.tamano}</h3>
          <Tamano maceta={producto.maceta} t={t.producto} />
          <Link
            href={conIdioma(idioma, `/suculentas/${slug}`)}
            className="enlace"
            onClick={cerrarPantallas}
          >
            {t.producto.verFicha}
          </Link>
        </div>
        <div className="detalle-acciones">
          <div className="acciones">
            <BotonLiquido
              href={linkWhatsApp(mensajeDePlanta(producto, idioma))}
              whatsapp
              data-ubicacion="detalle"
              data-producto={slug}
              aria-label={rellenar(t.catalogo.comprarAria, { nombre: principal })}
            >
              {t.catalogo.comprar}
            </BotonLiquido>
            <ControlPedido key={slug} slug={slug} idioma={idioma} t={t.pedido} />
          </div>
          {cantidadDe(pedido, slug) > 0 && (
            <button type="button" className="enlace" onClick={() => abrirPedido()}>
              {t.pedido.ver}
            </button>
          )}
        </div>
      </div>
      <button
        type="button"
        className="ventana-cerrar"
        aria-label={t.producto.cerrar}
        onClick={cerrarPantallas}
      >
        <X className="size-6" aria-hidden="true" />
      </button>
      <Aviso />
    </dialog>
  );
}
