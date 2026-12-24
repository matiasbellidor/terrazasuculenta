import { Gloock, Hanken_Grotesk } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import Analitica from "@/components/Analitica";
import Intro, { ScriptIntro } from "@/components/Intro";
import MotorPagina from "@/components/MotorPagina";
import Pantallas from "@/components/Pantallas";
import { formatearPrecio, precioDesde } from "@/lib/datos";
import { fotosDeProductos } from "@/lib/fotos";
import { IDIOMAS, atributoLang, esIdioma } from "@/lib/idiomas";
import { rellenar } from "@/lib/rellenar";
import { URL_SITIO } from "@/lib/sitio";
import { textos } from "@/lib/textos";

const gloock = Gloock({
  variable: "--font-gloock",
  weight: "400",
  subsets: ["latin"],
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
});

export function generateStaticParams() {
  return IDIOMAS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (!esIdioma(lang)) notFound();
  const t = textos[lang];
  const descripcion = rellenar(t.meta.descripcion, { precio: formatearPrecio(precioDesde, lang) });
  return {
    metadataBase: new URL(URL_SITIO),
    title: t.meta.titulo,
    description: descripcion,
    // Los íconos salen solos de app/icon.png y app/apple-icon.png.
    openGraph: {
      title: "Terraza Suculenta",
      description: descripcion,
      siteName: "Terraza Suculenta",
      locale: lang === "en" ? "en_US" : "es_AR",
      type: "website",
      images: [
        {
          url: lang === "en" ? "/opengraph-image-en.jpg" : "/opengraph-image.jpg",
          width: 1200,
          height: 630,
          alt: t.meta.imagenAlt,
        },
      ],
    },
  };
}

export const viewport = {
  themeColor: "#14231b",
  // La página llega hasta los bordes en celulares con muesca; los márgenes los cuida el CSS.
  viewportFit: "cover",
};

export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  // Solo existen / (español) y /en: cualquier otro primer segmento da 404.
  if (!esIdioma(lang)) notFound();
  const t = textos[lang];
  const { catalogo, producto, pedido } = t;

  return (
    <html
      lang={atributoLang(lang)}
      data-scroll-behavior="smooth"
      className={`${gloock.variable} ${hanken.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <ScriptIntro />
      </head>
      <body>
        <a href="#contenido" className="saltar">
          {t.nav.saltar}
        </a>
        <Intro />
        {children}
        <Pantallas
          idioma={lang}
          t={{ catalogo, producto, pedido }}
          fotos={fotosDeProductos(lang)}
        />
        <MotorPagina />
        <Analitica t={t.cookies} />
      </body>
    </html>
  );
}
