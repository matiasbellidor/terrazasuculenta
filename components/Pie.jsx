import BotonCookies from "@/components/BotonCookies";
import Emoji from "@/components/Emoji";
import { InstagramIcon, WhatsAppIcon } from "@/components/IconosMarca";
import PedidoEnPie from "@/components/PedidoEnPie";
import RosetaPie from "@/components/RosetaPie";
import { INSTAGRAM_URL, INSTAGRAM_USUARIO, WHATSAPP_VISIBLE } from "@/lib/datos";
import { conIdioma } from "@/lib/idiomas";
import { linkWhatsApp } from "@/lib/mensaje";
import { rellenar } from "@/lib/rellenar";
import { textos } from "@/lib/textos";

const externo = { target: "_blank", rel: "noopener noreferrer" };

// A la vista va el nombre; con el mouse o el teclado aparece el dato. En el celular se ven los dos.
function Contacto({ icono: Icono, nombre, dato, ...resto }) {
  return (
    <a {...externo} {...resto} className="contacto">
      <Icono className="size-5" />
      <span className="contacto-textos">
        <span>{nombre}</span> <span>{dato}</span>
      </span>
    </a>
  );
}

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
                <Emoji>{emoji}</Emoji>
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
              <Contacto
                href={linkWhatsApp(t.whatsapp.consulta)}
                icono={WhatsAppIcon}
                nombre={t.pie.contacto}
                dato={WHATSAPP_VISIBLE}
                aria-label={rellenar(t.pie.contactoAria, { numero: WHATSAPP_VISIBLE })}
                data-ubicacion="pie"
              />
            </li>
            <li>
              <Contacto
                href={INSTAGRAM_URL}
                icono={InstagramIcon}
                nombre={t.nav.instagram}
                dato={INSTAGRAM_USUARIO}
              />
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
