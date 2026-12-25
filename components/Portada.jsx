import Image from "next/image";
import Link from "next/link";
import BotonLiquido from "@/components/BotonLiquido";
import { buscarProducto, formatearPrecio, nombresDe, precioDesde } from "@/lib/datos";
import { foto } from "@/lib/fotos";
import { conIdioma } from "@/lib/idiomas";
import { rellenar } from "@/lib/rellenar";

// La foto entra por la derecha (en el celular, por arriba) y el texto va sobre la sombra que cae en
// diagonal. El fondo es la misma foto en miniatura, estirada: sigue los colores sin mostrar un corte.
export default function Portada({ idioma, t }) {
  const { src, ancho, alto, foco, alt, producto } = foto("portada", idioma);
  const planta = producto && buscarProducto(producto);

  return (
    <section id="portada" className="portada" data-sin-barra="" data-portada="">
      {/* El texto se apoya abajo: si el navegador pintara la portada a medio llegar, saltaría. Con esto
          espera a tenerla entera para el primer pintado. */}
      <link rel="expect" href="#portada" blocking="render" />
      <Image src={src} alt="" width={ancho} height={alto} sizes="32px" className="portada-fondo" />
      <div className="portada-foto">
        <Image
          src={src}
          alt={alt}
          width={ancho}
          height={alto}
          preload
          sizes="(min-width: 1024px) 64vw, 100vw"
          style={{ objectPosition: foco }}
        />
      </div>

      <div className="pagina portada-texto">
        <div className="portada-sombra" />
        <h1 className="lineas" data-tras-intro="">
          {t.hero.titulo.map((linea) => (
            <span key={linea} className="linea">
              <span>{linea} </span>
            </span>
          ))}
        </h1>
        <p>
          {rellenar(t.hero.texto, { precio: formatearPrecio(precioDesde, idioma) })}
        </p>
        <div className="portada-botones">
          <BotonLiquido href="#catalogo" variante="brote">
            {t.hero.principal}
          </BotonLiquido>
          <BotonLiquido href="#regalos" variante="contorno-claro">
            {t.hero.secundario}
          </BotonLiquido>
        </div>
        {planta && (
          <Link
            href={conIdioma(idioma, `/suculentas/${producto}`)}
            data-detalle={producto}
            className="portada-credito"
          >
            {rellenar(t.hero.enLaFoto, {
              nombre: nombresDe(planta, idioma).principal,
              precio: formatearPrecio(planta.precio, idioma),
            })}
          </Link>
        )}
      </div>
    </section>
  );
}
