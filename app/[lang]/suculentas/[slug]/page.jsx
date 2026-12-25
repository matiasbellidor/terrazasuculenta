import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BarraMovil from "@/components/BarraMovil";
import BotonLiquido from "@/components/BotonLiquido";
import ComoVaArmada from "@/components/ComoVaArmada";
import ControlPedido from "@/components/ControlPedido";
import Cuidados from "@/components/Cuidados";
import Emoji from "@/components/Emoji";
import EventoVistaProducto from "@/components/EventoVistaProducto";
import JsonLd from "@/components/JsonLd";
import MarcoFoto from "@/components/MarcoFoto";
import Navbar from "@/components/Navbar";
import Pie from "@/components/Pie";
import Tamano from "@/components/Tamano";
import {
  MOSTRAR_ARMADO,
  buscarProducto,
  formatearPrecio,
  nombresDe,
  productos,
} from "@/lib/datos";
import { grafo, migas, producto as esquemaProducto } from "@/lib/esquemas";
import { fotoDeProducto, fotoParaCompartir } from "@/lib/fotos";
import { conIdioma, esIdioma } from "@/lib/idiomas";
import { linkWhatsApp, mensajeDePlanta } from "@/lib/mensaje";
import { rellenar } from "@/lib/rellenar";
import { alternativas } from "@/lib/sitio";
import { textos } from "@/lib/textos";

// La ficha es estática y llega entera: es mejor esperar un instante que mostrar un hueco mientras carga.
export const instant = false;

export function generateStaticParams() {
  return productos.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const planta = buscarProducto(slug);
  if (!planta || !esIdioma(lang)) notFound();
  const { principal, secundario } = nombresDe(planta, lang);
  const nombre = `${principal} (${secundario})`;
  const { src, ancho, alto, alt } = fotoParaCompartir(slug, lang);
  const descripcion = `${planta[lang].descripcion} ${formatearPrecio(planta.precio, lang)}. ${textos[lang].catalogo.incluye}.`;

  return {
    title: `${nombre} | Terraza Suculenta`,
    description: descripcion,
    alternates: alternativas(lang, `/suculentas/${slug}`),
    openGraph: {
      title: nombre,
      description: descripcion,
      siteName: "Terraza Suculenta",
      locale: lang === "en" ? "en_US" : "es_AR",
      type: "website",
      images: [{ url: src, width: ancho, height: alto, alt }],
    },
  };
}

export default async function PaginaProducto({ params }) {
  const { lang, slug } = await params;
  const planta = buscarProducto(slug);
  if (!planta || !esIdioma(lang)) notFound();

  const t = textos[lang];
  const info = planta[lang];
  const { principal, secundario } = nombresDe(planta, lang);
  const catalogo = `${conIdioma(lang)}#catalogo`;
  const mensaje = mensajeDePlanta(planta, lang);

  return (
    <>
      <JsonLd datos={grafo(esquemaProducto(planta, lang), migas(planta, lang))} />
      <EventoVistaProducto slug={slug} />
      <Navbar idioma={lang} ruta={`/suculentas/${slug}`} />
      <main id="contenido" className="ficha">
        <article className="ficha-planta">
          <MarcoFoto
            foto={fotoDeProducto(slug, lang)}
            preload
            sizes="(min-width: 64rem) 46vw, 100vw"
            className="ficha-foto"
          />
          <div className="ficha-datos">
            <nav aria-label={t.producto.migas}>
              <ol className="migas">
                <li>
                  <Link href={conIdioma(lang)}>{t.nav.inicio}</Link>
                </li>
                <li>
                  <Link href={catalogo}>{t.nav.catalogo}</Link>
                </li>
                <li aria-current="page">{principal}</li>
              </ol>
            </nav>
            <h1>{principal}</h1>
            <p className="tarjeta-segundo">{secundario}</p>
            <p className="precio">{formatearPrecio(planta.precio, lang)}</p>
            <p className="detalle-incluye">
              <Emoji>🎁</Emoji> {t.catalogo.incluye}
            </p>
            <div className="ficha-acciones" data-sin-barra="">
              <div className="acciones">
                <BotonLiquido
                  href={linkWhatsApp(mensaje)}
                  whatsapp
                  data-ubicacion="ficha"
                  data-producto={slug}
                  aria-label={rellenar(t.catalogo.comprarAria, { nombre: principal })}
                >
                  {t.catalogo.comprar}
                </BotonLiquido>
                <ControlPedido slug={slug} idioma={lang} t={t.pedido} />
              </div>
            </div>
            <ul className="pistas">
              {t.pie.respuestas.map(({ emoji, texto }) => (
                <li key={texto}>
                  <Emoji>{emoji}</Emoji>
                  <span>{texto}</span>
                </li>
              ))}
            </ul>
            <p className="ficha-descripcion">{info.descripcion}</p>
            {MOSTRAR_ARMADO && <ComoVaArmada idioma={lang} t={t.producto.armado} Titulo="h2" />}
            <h2>{t.producto.cuidados}</h2>
            <Cuidados info={info} t={t.producto} />
            <h2>{t.producto.tamano}</h2>
            <Tamano maceta={planta.maceta} t={t.producto} />
          </div>
        </article>

        <section aria-labelledby="otras-titulo" className="pagina otras">
          <h2 id="otras-titulo">{t.producto.otras}</h2>
          <ul>
            {productos
              .filter((otra) => otra.slug !== slug)
              .map((otra) => {
                const { src, ancho, alto, foco } = fotoDeProducto(otra.slug, lang);
                return (
                  <li key={otra.slug}>
                    <Link href={conIdioma(lang, `/suculentas/${otra.slug}`)} data-inclina="">
                      <span className="marco">
                        <Image
                          src={src}
                          alt=""
                          width={ancho}
                          height={alto}
                          sizes="(min-width: 64rem) 19vw, 6rem"
                          style={{ objectPosition: foco }}
                        />
                      </span>
                      <span className="otras-nombre">{nombresDe(otra, lang).principal}</span>
                      <span className="precio">{formatearPrecio(otra.precio, lang)}</span>
                    </Link>
                  </li>
                );
              })}
          </ul>
          <Link href={catalogo} className="enlace">
            {t.producto.volver}
          </Link>
        </section>
      </main>
      <Pie idioma={lang} />
      <BarraMovil idioma={lang} t={t.pedido} consulta={mensaje} producto={slug} catalogo={catalogo} />
    </>
  );
}
