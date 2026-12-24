import BotonCookies from "@/components/BotonCookies";
import { InstagramIcon, WhatsAppIcon } from "@/components/IconosMarca";
import PedidoEnPie from "@/components/PedidoEnPie";
import RosetaPie from "@/components/RosetaPie";
import { INSTAGRAM_URL, INSTAGRAM_USUARIO, WHATSAPP_VISIBLE } from "@/lib/datos";
import { conIdioma } from "@/lib/idiomas";
import { linkWhatsApp } from "@/lib/mensaje";
import { textos } from "@/lib/textos";

const externo = { target: "_blank", rel: "noopener noreferrer" };

// La última escena: primero el pedido, después las respuestas que faltan y al final los enlaces.
// `inicio` es la portada cuando el pie está en otra página; en la portada alcanza con el ancla.
export default function Pie({ idioma, enPortada = false }) {
  const t = textos[idioma];
  const inicio = enPortada ? "" : conIdioma(idioma);
  const secciones = [
    ["catalogo", t.nav.catalogo],
    ["regalos", t.nav.regalos],
    ["como-comprar", t.nav.comoComprar],
    ["nosotros", t.nav.nosotros],
    ["ideas", t.nav.galeria],
    ["preguntas", t.nav.preguntas],
  ];

  return (
    <footer className="pie en-sombra filo" data-sin-barra="">
      <div className="pagina pie-grilla">
        <div className="pie-cierre">
          <h2 className="pie-titulo lineas" data-abre="lineas">
            {t.pie.titulo.map((linea) => (
              <span key={linea} className="linea">
                <span>{linea} </span>
              </span>
            ))}
          </h2>
          <div>
            <PedidoEnPie
              idioma={idioma}
              t={{ pie: t.pie, pedido: t.pedido }}
              consulta={t.whatsapp.consulta}
            />
            <p className="pie-ayuda">
              {t.pie.ayuda}{" "}
              <a
                href={linkWhatsApp(t.whatsapp.ayuda)}
                {...externo}
                data-ubicacion="pie"
                className="enlace"
              >
                {t.pie.mandarFoto}
              </a>
            </p>
          </div>
          <ul className="pie-respuestas">
            {t.pie.respuestas.map(({ emoji, texto }) => (
              <li key={texto}>
                <span aria-hidden="true">{emoji}</span>
                {texto}
              </li>
            ))}
          </ul>
        </div>

        <RosetaPie />

        <div className="pie-datos">
          <p>{t.pie.lema}</p>
          <nav aria-label={t.pie.navegacion}>
            <ul>
              {secciones.map(([ancla, texto]) => (
                <li key={ancla}>
                  <a href={`${inicio}#${ancla}`}>{texto}</a>
                </li>
              ))}
            </ul>
          </nav>
          <ul>
            <li>
              <a href={INSTAGRAM_URL} {...externo}>
                <InstagramIcon className="size-5" />
                {INSTAGRAM_USUARIO}
              </a>
            </li>
            <li>
              <a href={linkWhatsApp(t.whatsapp.consulta)} {...externo} data-ubicacion="pie">
                <WhatsAppIcon className="size-5" />
                {WHATSAPP_VISIBLE}
              </a>
            </li>
          </ul>
          <p className="pie-derechos">
            © Terraza Suculenta. {t.pie.derechos}
            <BotonCookies>{t.cookies.cambiar}</BotonCookies>
          </p>
        </div>
      </div>
      <p className="pie-marca" aria-hidden="true">
        Terraza <span>Suculenta</span>
      </p>
    </footer>
  );
}
