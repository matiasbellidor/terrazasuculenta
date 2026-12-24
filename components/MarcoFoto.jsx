import Image from "next/image";

// Foto con marco que se abre al llegar a la pantalla mientras la imagen se acomoda (app/globals.css, .marco).
// `foto` sale de lib/fotos.js. `abre` es el lado desde donde se abre: arriba, abajo, izquierda,
// derecha o centro. Sin `abre`, la foto está visible desde el principio.
export default function MarcoFoto({ foto, sizes, abre, alt = foto.alt, className = "", ...resto }) {
  return (
    <span className={`marco ${className}`} data-abre={abre}>
      <Image
        src={foto.src}
        alt={alt}
        width={foto.ancho}
        height={foto.alto}
        sizes={sizes}
        style={{ objectPosition: foto.foco }}
        {...resto}
      />
    </span>
  );
}
