import { Plus } from "lucide-react";
import AbrirArmado from "@/components/AbrirArmado";
import BotonLiquido from "@/components/BotonLiquido";
import DibujoMaceta from "@/components/DibujoMaceta";

// Cómo se arma cada maceta, por capas. Empieza cerrada para no alejar el catálogo de lo que sigue;
// con <details> el texto queda en el HTML y lo leen los buscadores.
export default function Armado({ t }) {
  return (
    <section id="armado" aria-labelledby="armado-titulo" className="armado">
      <div className="armado-panel">
        <h2 id="armado-titulo">{t.armado.titulo}</h2>
        <p className="armado-texto">{t.armado.texto}</p>
        <details className="armado-detalle">
          <summary className="enlace">
            {t.armado.ver}
            <Plus className="size-5" aria-hidden="true" />
          </summary>
          <div className="armado-capas">
            <DibujoMaceta />
            <ol role="list">
              {t.armado.capas.map(({ nombre, texto }) => (
                <li key={nombre}>
                  <strong>{nombre}</strong> {texto}
                </li>
              ))}
            </ol>
            <div className="armado-pie">
              <p>{t.armado.nota}</p>
              <BotonLiquido href="#catalogo">{t.armado.boton}</BotonLiquido>
            </div>
          </div>
        </details>
      </div>
      <AbrirArmado />
    </section>
  );
}
