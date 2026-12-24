import MarcoFoto from "@/components/MarcoFoto";
import MovimientoHistoria from "@/components/MovimientoHistoria";
import { foto } from "@/lib/fotos";

const PASOS = [
  { lugar: "historia-terraza", abre: "izquierda" },
  { lugar: "historia-mano", abre: "derecha" },
  { lugar: "historia-casa", abre: "izquierda" },
];

export default function Historia({ idioma, t }) {
  return (
    <section id="nosotros" aria-labelledby="nosotros-titulo" className="historia">
      <div className="historia-escena">
        {PASOS.map(({ lugar, abre }, i) => {
          const Frase = i === 0 ? "h2" : "p";
          return (
            <div key={lugar} className="historia-paso">
              <MarcoFoto
                foto={foto(lugar, idioma)}
                abre={abre}
                sizes="(min-width: 64rem) 48vw, (min-width: 40rem) 60vw, 100vw"
              />
              <Frase id={i === 0 ? "nosotros-titulo" : undefined} className="historia-frase">
                {t.historia.frases[i]}
              </Frase>
            </div>
          );
        })}
        <div className="historia-cierre">
          <div className="zigzag" />
          <p>{t.historia.cierre}</p>
        </div>
      </div>
      <MovimientoHistoria />
    </section>
  );
}
