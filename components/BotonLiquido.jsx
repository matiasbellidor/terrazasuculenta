import Link from "next/link";
import { WhatsAppIcon } from "@/components/IconosMarca";

// Botón con relleno líquido: el efecto está en lib/liquido.js y los colores en app/globals.css (.boton).
// El texto va dos veces: la copia vive dentro del líquido con su propio color, así cada letra tiene
// contraste de sobra antes, durante y después.
// Con `href` es un enlace (los externos abren aparte); sin `href`, un <button>.
export default function BotonLiquido({
  href,
  variante = "primario",
  whatsapp = false,
  icono,
  className = "",
  children,
  ...resto
}) {
  const cara = (
    <>
      {whatsapp ? <WhatsAppIcon className="boton-icono" /> : icono}
      <span>{children}</span>
    </>
  );
  const contenido = (
    <>
      <span className="boton-cara">{cara}</span>
      <span className="boton-ola" aria-hidden="true">
        {cara}
      </span>
    </>
  );
  const clase = `boton boton-${variante} ${className}`;

  if (!href) {
    return (
      <button type="button" className={clase} {...resto}>
        {contenido}
      </button>
    );
  }
  if (/^https?:/.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={clase} {...resto}>
        {contenido}
      </a>
    );
  }
  // Las anclas de la misma página van como enlace común: funcionan sin JavaScript.
  if (href.startsWith("#")) {
    return (
      <a href={href} className={clase} {...resto}>
        {contenido}
      </a>
    );
  }
  return (
    <Link href={href} className={clase} {...resto}>
      {contenido}
    </Link>
  );
}
