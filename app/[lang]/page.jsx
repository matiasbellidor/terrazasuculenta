import { notFound } from "next/navigation";
import Armado from "@/components/Armado";
import Arreglos from "@/components/Arreglos";
import BarraMovil from "@/components/BarraMovil";
import Catalogo from "@/components/Catalogo";
import ComoComprar from "@/components/ComoComprar";
import Galeria from "@/components/Galeria";
import Historia from "@/components/Historia";
import JsonLd from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import Pie from "@/components/Pie";
import Portada from "@/components/Portada";
import PreguntasFrecuentes from "@/components/PreguntasFrecuentes";
import Regalos from "@/components/Regalos";
import { MOSTRAR_ARMADO, MOSTRAR_ARREGLOS } from "@/lib/datos";
import { grafo, negocio, sitio } from "@/lib/esquemas";
import { esIdioma } from "@/lib/idiomas";
import { alternativas } from "@/lib/sitio";
import { textos } from "@/lib/textos";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { alternates: alternativas(lang, "/") };
}

// El recorrido va de la terraza a la casa de quien visita.
export default async function Page({ params }) {
  const { lang } = await params;
  if (!esIdioma(lang)) notFound();
  const t = textos[lang];

  return (
    <>
      <JsonLd datos={grafo(negocio(lang), sitio(lang))} />
      <Navbar idioma={lang} sobreFoto />
      <main id="contenido">
        <Portada idioma={lang} t={t} />
        <Catalogo idioma={lang} t={t} />
        {MOSTRAR_ARMADO && <Armado t={t} />}
        <Historia idioma={lang} t={t} />
        <Regalos idioma={lang} t={t} />
        {MOSTRAR_ARREGLOS && <Arreglos idioma={lang} t={t} />}
        <Galeria idioma={lang} t={t} />
        <ComoComprar t={t} />
        <PreguntasFrecuentes idioma={lang} t={t} />
      </main>
      <Pie idioma={lang} enPortada />
      <BarraMovil idioma={lang} t={t.pedido} consulta={t.whatsapp.consulta} />
    </>
  );
}
