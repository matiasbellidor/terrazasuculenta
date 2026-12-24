import FiltrosCatalogo from "@/components/FiltrosCatalogo";
import TarjetaProducto from "@/components/TarjetaProducto";
import { TOPE_ECONOMICO, formatearPrecio, productos } from "@/lib/datos";

const ABRE = { conjunto: ["izquierda", "derecha"], planta: ["arriba", "abajo"] };

export default function Catalogo({ idioma, t }) {
  const vistos = { conjunto: 0, planta: 0 };
  const tarjetas = Object.fromEntries(
    productos.map((producto) => [
      producto.slug,
      <TarjetaProducto
        key={producto.slug}
        producto={producto}
        idioma={idioma}
        t={t}
        abre={ABRE[producto.tipo][vistos[producto.tipo]++ % 2]}
      />,
    ])
  );

  return (
    <section id="catalogo" aria-labelledby="catalogo-titulo" className="catalogo">
      <div className="pagina">
        <h2 id="catalogo-titulo" className="titulo">
          {t.catalogo.titulo}
        </h2>
        <p className="bajada">{t.catalogo.texto}</p>
        <FiltrosCatalogo
          tarjetas={tarjetas}
          t={t.catalogo}
          precioTope={formatearPrecio(TOPE_ECONOMICO, idioma)}
        />
      </div>
    </section>
  );
}
