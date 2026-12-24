import { Plus } from "lucide-react";
import { WhatsAppIcon } from "@/components/IconosMarca";
import { formatearPrecio, nombresDe, precioDesde, productos } from "@/lib/datos";
import { linkWhatsApp } from "@/lib/mensaje";
import { rellenar } from "@/lib/rellenar";

const enMinuscula = (texto) => texto[0].toLowerCase() + texto.slice(1);

// Los datos de las respuestas (precio, plantas más fáciles y su riego) salen de lib/datos.js.
function datosDe(idioma) {
  const [primera, segunda] = productos.filter(({ muyFacil }) => muyFacil);
  return {
    precio: formatearPrecio(precioDesde, idioma),
    facil1: nombresDe(primera, idioma).principal,
    facil2: nombresDe(segunda, idioma).principal,
    riego1: enMinuscula(primera[idioma].riegoCorto),
    riego2: enMinuscula(segunda[idioma].riegoCorto),
  };
}

export default function PreguntasFrecuentes({ idioma, t }) {
  const datos = datosDe(idioma);

  return (
    <section id="preguntas" aria-labelledby="preguntas-titulo" className="preguntas">
      <div className="pagina preguntas-grilla">
        <h2 id="preguntas-titulo" className="titulo">
          {t.preguntas.titulo}
        </h2>
        {/* <details> deja las respuestas en el HTML: las leen Google y los asistentes de IA. */}
        <div className="preguntas-lista">
          {t.preguntas.lista.map(({ pregunta, respuesta }, i) => (
            <details key={pregunta} open={i === 0}>
              <summary>
                {pregunta}
                <Plus className="size-6" aria-hidden="true" />
              </summary>
              <p>{rellenar(respuesta, datos)}</p>
            </details>
          ))}
        </div>
        <div>
          <p>{t.preguntas.ayuda}</p>
          <a
            href={linkWhatsApp(t.whatsapp.consulta)}
            target="_blank"
            rel="noopener noreferrer"
            data-ubicacion="preguntas"
            className="enlace"
          >
            <WhatsAppIcon className="size-5" />
            {t.preguntas.escribinos}
          </a>
        </div>
      </div>
    </section>
  );
}
