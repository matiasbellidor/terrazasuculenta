import Link from "next/link";
import { conIdioma } from "@/lib/idiomas";

// Un solo botón: lleva a la misma página en el otro idioma y muestra a cuál pasa.
// `ruta` es la ruta de la página sin idioma ("/" o "/suculentas/..."). Se recibe por prop
// porque usePathname() devuelve la ruta interna reescrita (/es/...) al prerenderizar.
export default function BotonIdioma({ idioma, ruta, t }) {
  const otro = idioma === "es" ? "en" : "es";

  return (
    <Link
      href={conIdioma(otro, ruta)}
      hrefLang={otro}
      lang={otro}
      aria-label={`${otro.toUpperCase()}, ${t.idioma}`}
      className="encabezado-idioma"
    >
      {otro}
    </Link>
  );
}
