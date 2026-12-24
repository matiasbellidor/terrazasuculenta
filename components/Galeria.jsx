import CarruselGaleria from "@/components/CarruselGaleria";
import { InstagramIcon } from "@/components/IconosMarca";
import { INSTAGRAM_URL, SEGUIDORES_INSTAGRAM } from "@/lib/datos";
import { fotosDeGaleria } from "@/lib/fotos";
import { rellenar } from "@/lib/rellenar";

export default function Galeria({ idioma, t }) {
  const seguidores = SEGUIDORES_INSTAGRAM.toLocaleString(idioma === "en" ? "en-US" : "es-AR");

  return (
    <section id="ideas" aria-labelledby="ideas-titulo" className="galeria">
      <div className="pagina galeria-cabeza">
        <h2 id="ideas-titulo" className="titulo">
          {t.galeria.titulo}
        </h2>
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="enlace">
          <InstagramIcon className="size-5 shrink-0" />
          {rellenar(t.galeria.seguidores, { cantidad: seguidores })}
        </a>
      </div>
      <CarruselGaleria fotos={fotosDeGaleria(idioma)} t={t.galeria} />
    </section>
  );
}
