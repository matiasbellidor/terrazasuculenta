import brote from "@/components/emojis/brote.webp";
import gota from "@/components/emojis/gota.webp";
import lugar from "@/components/emojis/lugar.webp";
import maceta from "@/components/emojis/maceta.webp";
import mensaje from "@/components/emojis/mensaje.webp";
import moto from "@/components/emojis/moto.webp";
import regalo from "@/components/emojis/regalo.webp";
import regla from "@/components/emojis/regla.webp";
import sol from "@/components/emojis/sol.webp";
import tarjeta from "@/components/emojis/tarjeta.webp";

const DIBUJOS = {
  "🌱": brote,
  "💧": gota,
  "📍": lugar,
  "🪴": maceta,
  "💬": mensaje,
  "🛵": moto,
  "🎁": regalo,
  "📏": regla,
  "☀️": sol,
  "💳": tarjeta,
};

// Los emojis de Apple van como imagen: escritos como texto, Windows y Android dibujan los suyos.
// Uno que todavía no tenga su archivo sale como texto.
export default function Emoji({ children }) {
  const dibujo = DIBUJOS[children];
  if (!dibujo) return <span aria-hidden="true">{children}</span>;
  return (
    // Pesan menos de 8 KB y el nombre del archivo lleva su huella: no hace falta el optimizador.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={dibujo.src}
      alt=""
      width={dibujo.width}
      height={dibujo.height}
      loading="lazy"
      decoding="async"
      className="emoji"
    />
  );
}
