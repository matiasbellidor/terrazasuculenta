"use client";

import { useEffect, useState } from "react";
import BotonLiquido from "@/components/BotonLiquido";
import { contarPlantas } from "@/components/BotonPedido";
import { formatearPrecio } from "@/lib/datos";
import { linkWhatsApp, mensajeDePedido } from "@/lib/mensaje";
import { abrirPedido, totalesDe, usePedido } from "@/lib/pedido";

// Barra fija del celular. Se esconde mientras haya a la vista algo marcado con data-sin-barra: la
// portada y el pie, que ya tienen sus propios botones.
// `consulta` es el mensaje con el pedido vacío; en una ficha habla de esa planta (`producto`).
export default function BarraMovil({ idioma, t, consulta, producto, catalogo = "#catalogo" }) {
  const pedido = usePedido();
  const { cantidad, total } = totalesDe(pedido);
  const [visible, mostrar] = useState(false);

  useEffect(() => {
    const aLaVista = new Set();
    const vigia = new IntersectionObserver(
      (entradas) => {
        for (const { isIntersecting, target } of entradas) {
          if (isIntersecting) aLaVista.add(target);
          else aLaVista.delete(target);
        }
        mostrar(aLaVista.size === 0);
      },
      // La portada deja de contar cuando ya pasó más de media pantalla.
      { rootMargin: "-45% 0px 0px 0px" }
    );
    document.querySelectorAll("[data-sin-barra]").forEach((nodo) => vigia.observe(nodo));
    return () => vigia.disconnect();
  }, []);

  return (
    <div className="barra-movil" data-visible={visible ? "" : undefined} inert={!visible}>
      {cantidad > 0 ? (
        <>
          <button type="button" className="barra-resumen" onClick={() => abrirPedido()}>
            <span>{contarPlantas(cantidad, t)}</span>
            <strong>{formatearPrecio(total, idioma)}</strong>
          </button>
          <BotonLiquido
            href={linkWhatsApp(mensajeDePedido(pedido, idioma))}
            variante="brote"
            whatsapp
            data-ubicacion="barra_movil"
            data-pedido=""
          >
            {t.enviarCorto}
          </BotonLiquido>
        </>
      ) : (
        <>
          <BotonLiquido href={catalogo} variante="contorno-claro">
            {t.verSuculentas}
          </BotonLiquido>
          <BotonLiquido
            href={linkWhatsApp(consulta)}
            variante="brote"
            whatsapp
            data-ubicacion="barra_movil"
            data-producto={producto}
          >
            WhatsApp
          </BotonLiquido>
        </>
      )}
    </div>
  );
}
