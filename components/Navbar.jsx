import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import BotonIdioma from "@/components/BotonIdioma";
import BotonPedido from "@/components/BotonPedido";
import { InstagramIcon, WhatsAppIcon } from "@/components/IconosMarca";
import { INSTAGRAM_URL } from "@/lib/datos";
import { conIdioma } from "@/lib/idiomas";
import { linkWhatsApp } from "@/lib/mensaje";
import { textos } from "@/lib/textos";

const externo = { target: "_blank", rel: "noopener noreferrer" };

export function Marca({ inicio }) {
  return (
    <Link href={inicio} className="marca" data-arriba="">
      <Image
        src="/images/roseta.svg"
        alt=""
        width={44}
        height={44}
        unoptimized
        loading="eager"
        className="logo-roseta"
        data-tras-intro=""
      />
      <span className="marca-nombre">
        Terraza <span>Suculenta</span>
      </span>
    </Link>
  );
}

// `ruta`: ruta de la página actual sin idioma, para que el botón de idioma lleve a su equivalente.
// `sobreFoto`: la página empieza con una foto oscura y el encabezado va transparente encima.
export default function Navbar({ idioma, ruta = "/", sobreFoto = false }) {
  const t = textos[idioma];
  const inicio = conIdioma(idioma);
  const seccion = (ancla) => (ruta === "/" ? `#${ancla}` : `${inicio}#${ancla}`);
  const enlaces = [
    ["catalogo", t.nav.catalogo],
    ["regalos", t.nav.regalos],
    ["como-comprar", t.nav.comoComprar],
  ];

  return (
    <header className="encabezado" data-sobre-foto={sobreFoto ? "" : undefined}>
      <div className="pagina encabezado-fila">
        <Marca inicio={inicio} />

        <nav aria-label={t.nav.principal} className="encabezado-enlaces">
          {enlaces.map(([ancla, texto]) => (
            <a key={ancla} href={seccion(ancla)}>
              {texto}
            </a>
          ))}
        </nav>

        <div className="encabezado-lado">
          <BotonIdioma idioma={idioma} ruta={ruta} t={t.nav} />
          <a
            href={INSTAGRAM_URL}
            {...externo}
            aria-label={t.nav.instagramAria}
            className="encabezado-icono max-lg:hidden"
          >
            <InstagramIcon className="size-5" />
          </a>
          <BotonPedido t={t.pedido} />
          <button
            type="button"
            popoverTarget="menu"
            aria-label={t.nav.menu}
            className="encabezado-icono lg:hidden"
          >
            <Menu className="size-6" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div id="menu" popover="auto" className="menu">
        <div className="pagina encabezado-fila">
          <span className="marca-nombre">{t.nav.menu}</span>
          <button
            type="button"
            popoverTarget="menu"
            popoverTargetAction="hide"
            aria-label={t.nav.cerrar}
            className="encabezado-icono"
          >
            <X className="size-6" aria-hidden="true" />
          </button>
        </div>
        <nav aria-label={t.nav.menu} className="pagina menu-enlaces">
          {[...enlaces, ["nosotros", t.nav.nosotros], ["preguntas", t.nav.preguntas]].map(
            ([ancla, texto]) => (
              <a key={ancla} href={seccion(ancla)}>
                {texto}
              </a>
            )
          )}
        </nav>
        <div className="pagina menu-pie">
          <a
            href={linkWhatsApp(t.whatsapp.consulta)}
            {...externo}
            data-ubicacion="barra"
          >
            <WhatsAppIcon className="size-5" />
            WhatsApp
          </a>
          <a href={INSTAGRAM_URL} {...externo}>
            <InstagramIcon className="size-5" />
            {t.nav.instagram}
          </a>
        </div>
      </div>
    </header>
  );
}
