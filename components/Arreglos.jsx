import BotonLiquido from "@/components/BotonLiquido";
import MarcoFoto from "@/components/MarcoFoto";
import { fotosDeArreglos } from "@/lib/fotos";
import { linkWhatsApp } from "@/lib/mensaje";

// Arreglos a pedido, sin precio publicado. Se enciende con MOSTRAR_ARREGLOS en lib/datos.js.
export default function Arreglos({ idioma, t }) {
  const fotos = fotosDeArreglos(idioma);

  return (
    <section id="arreglos" aria-labelledby="arreglos-titulo" className="arreglos">
      <div className="pagina arreglos-grilla">
        <div className="arreglos-texto">
          <h2 id="arreglos-titulo" className="titulo">
            {t.arreglos.titulo}
          </h2>
          <p className="bajada">{t.arreglos.texto}</p>
          <BotonLiquido
            href={linkWhatsApp(t.whatsapp.arreglo)}
            whatsapp
            data-ubicacion="arreglos"
          >
            {t.arreglos.boton}
          </BotonLiquido>
        </div>
        <ul className="arreglos-fotos" data-cantidad={fotos.length}>
          {fotos.map((foto, i) => (
            <li key={foto.src}>
              <MarcoFoto
                foto={foto}
                abre={i % 2 ? "abajo" : "arriba"}
                sizes={
                  fotos.length === 1
                    ? "(min-width: 64rem) 50vw, 100vw"
                    : "(min-width: 64rem) 30vw, 50vw"
                }
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
