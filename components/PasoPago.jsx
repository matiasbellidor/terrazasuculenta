"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, Check, Copy } from "lucide-react";
import BotonLiquido from "@/components/BotonLiquido";
import Emoji from "@/components/Emoji";
import { registrarInicioPago } from "@/lib/analitica";
import { copiar } from "@/lib/copiar";
import { cuenta } from "@/lib/cuenta";
import { buscarProducto, formatearPrecio, tieneEnvioGratis } from "@/lib/datos";
import { linkWhatsApp, mensajeDePedido } from "@/lib/mensaje";
import { avisar, volverAlPedido } from "@/lib/pedido";
import { rellenar } from "@/lib/rellenar";

const ICONO = { className: "boton-icono", "aria-hidden": true };

// Los 22 números se cortan, si hace falta, entre sus dos bloques.
const enBloques = (numeros) => (
  <>
    {numeros.slice(0, 8)}
    <wbr />
    {numeros.slice(8)}
  </>
);

// El monto se copia sin signos ni puntos, como lo piden las apps de los bancos.
const datosDeLaCuenta = (total, idioma, t) =>
  [
    { nombre: t.monto, valor: formatearPrecio(total, idioma), copia: String(total) },
    { nombre: t.alias, valor: cuenta.alias, copia: cuenta.alias },
    {
      nombre: cuenta.cbu.startsWith("000") ? "CVU" : "CBU",
      valor: cuenta.cbu && enBloques(cuenta.cbu),
      copia: cuenta.cbu,
    },
    { nombre: t.titular, valor: cuenta.titular },
    { nombre: t.banco, valor: cuenta.banco },
  ].filter(({ valor }) => valor);

const comoLlega = ({ entrega }, total, t) =>
  entrega === "retiro"
    ? ["📍", t.retiro]
    : ["🛵", tieneEnvioGratis(total) ? t.envioGratis : t.envioAparte];

// En el celular va primero el botón, que abre la app; en la computadora, el QR, que se escanea con el teléfono.
function MercadoPago({ t }) {
  return (
    <div className="pago-mp">
      <BotonLiquido
        href={cuenta.link}
        variante="contorno"
        icono={
          <Image src="/images/mercado-pago.png" alt="" width={144} height={144} unoptimized className="pago-logo" />
        }
      >
        {t.mercadoPago}
      </BotonLiquido>
      <figure className="pago-qr">
        {/* El link va en la dirección para que un cambio de cuenta nunca muestre un QR guardado. */}
        <Image
          src={`/qr-mercado-pago.svg?${encodeURIComponent(cuenta.link)}`}
          alt={t.qrAlt}
          width={180}
          height={180}
          unoptimized
        />
        <figcaption>{t.qr}</figcaption>
      </figure>
    </div>
  );
}

// Segundo paso de "Mi pedido": los datos para transferir y el botón que manda el comprobante.
// El sitio no puede saber si la transferencia llegó: eso se confirma en el chat.
export default function PasoPago({ pedido, total, idioma, t }) {
  const lista = useRef(null);
  const [copiado, marcarCopiado] = useState("");
  const [fallo, marcarFallo] = useState(false);
  const [emoji, llegada] = comoLlega(pedido, total, t);

  useEffect(() => {
    registrarInicioPago(
      pedido.items.map(({ slug, cantidad }) => ({ planta: buscarProducto(slug), cantidad }))
    );
    // Solo al entrar al paso.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!copiado) return;
    const espera = setTimeout(() => marcarCopiado(""), 4000);
    return () => clearTimeout(espera);
  }, [copiado]);

  async function copiarDato({ nombre, copia }) {
    const listo = await copiar(copia, lista.current);
    marcarCopiado(listo ? nombre : "");
    marcarFallo(!listo);
    if (listo) avisar(rellenar(t.copiadoAviso, { dato: nombre }));
  }

  return (
    <>
      <div className="cajon-cuerpo cajon-paso">
        <button type="button" className="enlace volver" onClick={volverAlPedido}>
          <ArrowLeft className="size-5" aria-hidden="true" />
          {t.volver}
        </button>

        <p>{rellenar(t.ayuda, { titular: cuenta.titular })}</p>

        {cuenta.link && <MercadoPago t={t} />}

        <dl ref={lista} className="cuenta">
          {datosDeLaCuenta(total, idioma, t).map((dato) => (
            <div key={dato.nombre}>
              <dt>{dato.nombre}</dt>
              <dd>
                <span className="cuenta-valor">{dato.valor}</span>
                {dato.copia && (
                  <BotonLiquido
                    variante="contorno"
                    icono={copiado === dato.nombre ? <Check {...ICONO} /> : <Copy {...ICONO} />}
                    aria-label={rellenar(t.copiarAria, { dato: dato.nombre })}
                    onClick={() => copiarDato(dato)}
                  >
                    {copiado === dato.nombre ? t.copiado : t.copiar}
                  </BotonLiquido>
                )}
              </dd>
            </div>
          ))}
        </dl>
        {fallo && (
          <p className="campo-error" role="alert">
            {t.noCopiado}
          </p>
        )}

        <p className="pago-llegada">
          <Emoji>{emoji}</Emoji>
          <span>{llegada}</span>
        </p>
      </div>

      <div className="cajon-pie">
        <p className="cajon-total">
          <span>{t.total}</span>
          <span className="precio">{formatearPrecio(total, idioma)}</span>
        </p>
        <BotonLiquido
          href={linkWhatsApp(mensajeDePedido(pedido, idioma, { transferido: true }))}
          whatsapp
          data-ubicacion="pago"
          data-pedido=""
          className="boton-ancho"
        >
          {t.enviar}
        </BotonLiquido>
        <p className="campo-nota">{t.nota}</p>
      </div>
    </>
  );
}
