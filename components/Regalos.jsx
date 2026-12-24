import Link from "next/link";
import BotonLiquido from "@/components/BotonLiquido";
import BotonRegalo from "@/components/BotonRegalo";
import ControlPedido from "@/components/ControlPedido";
import MarcoFoto from "@/components/MarcoFoto";
import { formatearPrecio, nombresDe, productos } from "@/lib/datos";
import { foto } from "@/lib/fotos";
import { conIdioma } from "@/lib/idiomas";
import { linkWhatsApp } from "@/lib/mensaje";

const opciones = productos
  .filter(({ ordenRegalo }) => ordenRegalo)
  .sort((a, b) => a.ordenRegalo - b.ordenRegalo);

export default function Regalos({ idioma, t }) {
  return (
    <section id="regalos" aria-labelledby="regalos-titulo" className="regalos en-sombra filo">
      <div className="pagina regalos-grilla">
        <h2 id="regalos-titulo" className="regalos-titulo lineas" data-abre="lineas">
          {t.regalos.titulo.map((linea) => (
            <span key={linea} className="linea">
              <span>{linea} </span>
            </span>
          ))}
        </h2>
        <MarcoFoto
          foto={foto("regalo", idioma)}
          abre="centro"
          sizes="(min-width: 64rem) 42vw, 100vw"
          className="regalos-foto"
        />
        <div className="regalos-datos">
          <p>{t.regalos.texto}</p>
          <ul className="regalos-opciones">
            {opciones.map((producto) => (
              <li key={producto.slug}>
                <Link
                  href={conIdioma(idioma, `/suculentas/${producto.slug}`)}
                  data-detalle={producto.slug}
                >
                  <span>{nombresDe(producto, idioma).principal}</span>
                  <span className="precio">{formatearPrecio(producto.precio, idioma)}</span>
                </Link>
                <ControlPedido
                  slug={producto.slug}
                  idioma={idioma}
                  t={t.pedido}
                  variante="contorno-claro"
                />
              </li>
            ))}
          </ul>
          <BotonRegalo>{t.regalos.boton}</BotonRegalo>
          <noscript>
            <BotonLiquido
              href={linkWhatsApp(t.whatsapp.regalo)}
              variante="brote"
              whatsapp
              data-ubicacion="regalo"
            >
              {t.regalos.boton}
            </BotonLiquido>
          </noscript>
        </div>
      </div>
    </section>
  );
}
