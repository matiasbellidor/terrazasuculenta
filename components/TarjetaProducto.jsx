import Link from "next/link";
import BotonLiquido from "@/components/BotonLiquido";
import ControlPedido from "@/components/ControlPedido";
import Emoji from "@/components/Emoji";
import MarcoFoto from "@/components/MarcoFoto";
import { MOSTRAR_ARMADO, formatearPrecio, nombresDe } from "@/lib/datos";
import { fotoDeProducto } from "@/lib/fotos";
import { conIdioma } from "@/lib/idiomas";
import { linkWhatsApp, mensajeDePlanta } from "@/lib/mensaje";
import { rellenar } from "@/lib/rellenar";

// La misma tarjeta sirve para todas las formas del catálogo (banda, media, columna): las acomoda el CSS.
// Toda la tarjeta abre el detalle: el enlace del nombre se estira sobre ella (app/secciones.css).
export default function TarjetaProducto({ producto, idioma, t, abre }) {
  const info = producto[idioma];
  const { principal, secundario } = nombresDe(producto, idioma);
  const foto = fotoDeProducto(producto.slug, idioma);
  const esConjunto = producto.tipo === "conjunto";

  return (
    <article
      className="tarjeta"
      style={{ "--razon": (foto.ancho / foto.alto).toFixed(3) }}
      data-inclina=""
    >
      <MarcoFoto
        foto={foto}
        alt=""
        abre={abre}
        sizes={
          esConjunto
            ? `(min-width: 40rem) ${foto.ancho > foto.alto ? 54 : 42}vw, 100vw`
            : "(min-width: 64rem) 24vw, (min-width: 40rem) 48vw, 44vw"
        }
        className="tarjeta-foto"
      />
      <div className="tarjeta-datos">
        <h3>
          <Link href={conIdioma(idioma, `/suculentas/${producto.slug}`)} data-detalle={producto.slug}>
            {principal}
          </Link>
        </h3>
        <p className="tarjeta-segundo">{secundario}</p>
        {esConjunto && <p className="tarjeta-descripcion">{info.descripcion}</p>}
        <p className="precio">{formatearPrecio(producto.precio, idioma)}</p>
        <ul className="pistas">
          <li>
            <Emoji>☀️</Emoji>
            <span>
              <span className="sr-only">{t.catalogo.luz}: </span>
              {info.luzCorta}
            </span>
          </li>
          <li>
            <Emoji>💧</Emoji>
            <span>
              <span className="sr-only">{t.catalogo.riego}: </span>
              {info.riegoCorto}
            </span>
          </li>
          {/* Cómo va armada va en el mismo renglón: aparte, el botón bajaba igual y sumaba una viñeta. */}
          <li>
            <Emoji>🎁</Emoji>
            <span>
              {t.catalogo.incluye}
              {MOSTRAR_ARMADO && `. ${t.catalogo.armado}`}
            </span>
          </li>
        </ul>
      </div>
      <div className="tarjeta-acciones">
        <div className="acciones">
          <BotonLiquido
            href={linkWhatsApp(mensajeDePlanta(producto, idioma))}
            whatsapp
            data-ubicacion="tarjeta"
            data-producto={producto.slug}
            aria-label={rellenar(t.catalogo.comprarAria, { nombre: principal })}
          >
            {t.catalogo.comprar}
          </BotonLiquido>
          <ControlPedido slug={producto.slug} idioma={idioma} t={t.pedido} />
        </div>
      </div>
    </article>
  );
}
