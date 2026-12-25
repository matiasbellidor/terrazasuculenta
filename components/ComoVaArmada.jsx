import Link from "next/link";
import { conIdioma } from "@/lib/idiomas";

// Cómo va armada la maceta, en corto: ventana de detalle y ficha. El enlace lleva a la versión completa
// de la portada (#armado), que se abre sola al llegar (components/AbrirArmado.jsx).
export default function ComoVaArmada({ idioma, t, Titulo = "h3", alIr }) {
  return (
    <>
      <Titulo>{t.titulo}</Titulo>
      <ul className="armado-corto">
        {t.capas.map(({ nombre, texto }) => (
          <li key={nombre}>
            <strong>{nombre}</strong>
            {texto}
          </li>
        ))}
      </ul>
      <Link href={`${conIdioma(idioma)}#armado`} className="enlace" onClick={alIr}>
        {t.enlace}
      </Link>
    </>
  );
}
