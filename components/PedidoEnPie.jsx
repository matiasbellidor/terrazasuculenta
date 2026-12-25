"use client";

import BotonLiquido from "@/components/BotonLiquido";
import { cuenta } from "@/lib/cuenta";
import { buscarProducto, formatearPrecio, nombresDe, tieneEnvioGratis } from "@/lib/datos";
import { linkWhatsApp, mensajeDePedido } from "@/lib/mensaje";
import { abrirPedido, totalesDe, usePedido } from "@/lib/pedido";

// El botón final. Si hay un pedido a medio armar, lo muestra y propone enviarlo.
export default function PedidoEnPie({ idioma, t, consulta }) {
  const pedido = usePedido();
  const { cantidad, total } = totalesDe(pedido);

  if (!cantidad) {
    return (
      <BotonLiquido
        href={linkWhatsApp(consulta)}
        variante="brote"
        whatsapp
        className="boton-grande"
        data-ubicacion="pie"
      >
        {t.pie.boton}
      </BotonLiquido>
    );
  }

  return (
    <div className="pie-pedido">
      <ul>
        {pedido.items.map(({ slug, cantidad }) => {
          const producto = buscarProducto(slug);
          return (
            <li key={slug}>
              <span>
                {cantidad} × {nombresDe(producto, idioma).principal}
              </span>
              <span>{formatearPrecio(producto.precio * cantidad, idioma)}</span>
            </li>
          );
        })}
        {pedido.entrega !== "retiro" && tieneEnvioGratis(total) && (
          <li>
            <span>{t.pedido.envio}</span>
            <span>{t.pedido.gratis}</span>
          </li>
        )}
        <li className="pie-total">
          <span>{t.pedido.total}</span>
          <span className="precio">{formatearPrecio(total, idioma)}</span>
        </li>
      </ul>
      <BotonLiquido
        href={linkWhatsApp(mensajeDePedido(pedido, idioma))}
        variante="brote"
        whatsapp
        className="boton-grande"
        data-ubicacion="pie"
        data-pedido=""
      >
        {t.pie.botonPedido}
      </BotonLiquido>
      <button type="button" className="enlace" onClick={() => abrirPedido()}>
        {cuenta ? t.pedido.verYPagar : t.pedido.ver}
      </button>
    </div>
  );
}
