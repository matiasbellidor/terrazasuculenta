"use client";

import { useRef } from "react";
import { Minus, Plus } from "lucide-react";
import BotonLiquido from "@/components/BotonLiquido";
import { contarPlantas } from "@/components/BotonPedido";
import { buscarProducto, formatearPrecio, nombresDe, tieneEnvioGratis } from "@/lib/datos";
import {
  MAXIMO_POR_PLANTA,
  avisar,
  cantidadDe,
  ponerCantidad,
  totalesDe,
  usePedido,
} from "@/lib/pedido";
import { rellenar } from "@/lib/rellenar";

// "Sumar" que se convierte en − n +. El botón de sumar es siempre el mismo, así el foco no se pierde.
export default function ControlPedido({ slug, idioma, t, variante = "contorno" }) {
  const pedido = usePedido();
  const mas = useRef(null);
  const cantidad = cantidadDe(pedido, slug);
  const { principal: nombre } = nombresDe(buscarProducto(slug), idioma);

  const cambiar = (nueva) => {
    ponerCantidad(slug, nueva);
    const { items } = pedido;
    const total = totalesDe({
      items: [...items.filter((item) => item.slug !== slug), { slug, cantidad: nueva }],
    });
    const mensaje = nueva === 0 ? t.quitada : cantidad === 0 ? t.sumada : t.cambiada;
    const cambio = rellenar(mensaje, {
      nombre,
      cantidad: cantidad === 0 ? contarPlantas(total.cantidad, t) : nueva,
      total: formatearPrecio(total.total, idioma),
    });
    const llegaAlEnvioGratis =
      pedido.entrega !== "retiro" &&
      tieneEnvioGratis(total.total) &&
      !tieneEnvioGratis(totalesDe(pedido).total);
    avisar(llegaAlEnvioGratis ? `${cambio} ${t.envioGratis}` : cambio);
    if (nueva === 0) mas.current?.focus();
  };

  return (
    <div
      className="control"
      data-lleno={cantidad ? "" : undefined}
      data-requiere-js=""
      role="group"
      aria-label={cantidad ? `${nombre}: ${rellenar(t.cantidadAria, { cantidad })}` : nombre}
    >
      {cantidad > 0 && (
        <>
          <button
            type="button"
            className="control-menos"
            aria-label={rellenar(t.menos, { nombre })}
            onClick={() => cambiar(cantidad - 1)}
          >
            <Minus className="size-5" aria-hidden="true" />
          </button>
          <span key={cantidad} className="control-numero" aria-hidden="true">
            {cantidad}
          </span>
        </>
      )}
      <BotonLiquido
        ref={mas}
        variante={variante}
        className="control-mas"
        icono={<Plus className="boton-icono" aria-hidden="true" />}
        aria-label={rellenar(cantidad ? t.mas : t.sumarAria, { nombre })}
        disabled={cantidad >= MAXIMO_POR_PLANTA}
        onClick={() => cambiar(cantidad + 1)}
      >
        {cantidad === 0 && (
          <>
            <span className="control-corto">{t.sumar}</span>
            <span className="control-largo">{t.sumarLargo}</span>
          </>
        )}
      </BotonLiquido>
    </div>
  );
}
