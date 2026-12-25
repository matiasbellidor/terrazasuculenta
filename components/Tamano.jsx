import Emoji from "@/components/Emoji";
import { rellenar } from "@/lib/rellenar";

// Medida de la maceta y por qué dos plantas no son iguales: ventana de detalle y ficha.
export default function Tamano({ maceta, t }) {
  return (
    <div className="tamano">
      <p className="tamano-maceta">
        <Emoji>📏</Emoji> {maceta ? rellenar(t.maceta, { cm: maceta }) : t.macetaSinDato}
      </p>
      <p>{t.tamanoNota}</p>
    </div>
  );
}
