# Plan de medición: Google Analytics 4

**Herramienta:** GA4, cargado por el propio sitio (`lib/analitica.js` y `components/Analitica.jsx`).
**Última actualización:** 2026-12-24.

## Cómo activarlo (una sola vez)
1. Entrá a https://analytics.google.com con la cuenta de Google del negocio y creá una propiedad "Terraza Suculenta" (zona horaria Argentina, moneda ARS).
2. Creá un flujo de datos "Web" con la URL del sitio en vercel.app y copiá el **ID de medición** (empieza con `G-`).
3. En Vercel: proyecto > Settings > Environment Variables, agregá `NEXT_PUBLIC_GA_ID` con ese ID, en el entorno Production.
4. Volvé a publicar el sitio: Deployments > Redeploy. Mientras la variable no exista, el sitio no carga Analytics ni muestra el aviso de cookies.
5. En GA4: Administrar > Eventos, marcá `generate_lead` como **evento clave**.
6. En GA4: Administrar > Definiciones personalizadas, creá estas dimensiones de alcance "Evento": `ubicacion`, `producto`, `idioma`, `entrega` y `regalo`.
7. En GA4: Administrar > Flujos de datos > (tu flujo) > **Ocultar datos**, sumá `text` a los parámetros de URL. Es una segunda protección para el texto de los mensajes (ver "Privacidad").

## Consentimiento
Analytics se carga recién cuando la persona acepta el aviso de cookies. El aviso aparece al pasar la portada, así no tapa los botones de la primera pantalla, y en el pie queda "Cambiar cookies". Si alguien no acepta, sus clics no se cuentan: los números de GA4 son un piso, no el total.

## Eventos

| Evento | Cuándo se dispara | Parámetros | Para qué sirve |
|---|---|---|---|
| `page_view` | Automático, en cada página | (los de GA4) | Tráfico y de dónde viene |
| `click` (saliente) | Automático, con la medición mejorada de GA4 activada | `link_url` | Clics a Instagram |
| `view_item` | Al abrir la ventana de detalle o una ficha `/suculentas/...` | `currency`, `value`, `items` | Qué plantas interesan más |
| `add_to_cart` | Al sumar una planta a "Mi pedido" o subir su cantidad | `currency`, `value`, `items` | Qué plantas se combinan |
| `view_cart` | Al abrir "Mi pedido" con algo adentro | `currency`, `value`, `items` | Cuántos pedidos se arman |
| `begin_checkout` | Al pasar al pago por transferencia dentro de "Mi pedido" | `currency`, `value`, `items` | Cuántos quieren pagar en el momento |
| `generate_lead` | Clic en cualquier enlace de WhatsApp | `method` = whatsapp; `ubicacion`; `producto`; `idioma`. Si es una planta o un pedido: `currency`, `value` e `items`. Si es un pedido: `entrega` y `regalo` | **Conversión principal**: qué se pide y qué botón genera mensajes |

**Valores de `ubicacion`:**

| Valor | Dónde está el botón |
|---|---|
| `barra` | Menú del encabezado |
| `portada` | Reservado: hoy la portada lleva al catálogo y a regalos |
| `tarjeta` | Tarjeta del catálogo |
| `detalle` | Ventana de detalle de una planta |
| `ficha` | Página propia de una planta |
| `regalo` | Sección de regalos, cuando el navegador no tiene JavaScript |
| `arreglos` | Arreglos a pedido (sección apagada por defecto) |
| `preguntas` | Preguntas frecuentes |
| `pie` | Cierre de la página |
| `barra_movil` | Barra fija del celular |
| `pedido` | "Enviar pedido por WhatsApp" dentro de "Mi pedido" |
| `pago` | "Ya transferí, mandar comprobante", en el paso de pago |

**Valores de `producto`:** el slug de la planta, `pedido` (pedido armado) o `consulta` (mensaje sin planta).
**Valores de `entrega`:** `envio`, `retiro` o `sin elegir`. **Valores de `regalo`:** `si` o `no`.

**Limitación:** el evento cuenta clics que abren WhatsApp, no ventas cerradas. La venta se confirma en el chat. Con `ubicacion` = `pago` pasa lo mismo: la persona avisa que transfirió, y la plata se comprueba en el banco.

El paso de pago sale de `CUENTA_BANCARIA` (`lib/datos.js`). Si se vacían el alias y el CVU, desaparece, y con él `begin_checkout` y `ubicacion` = `pago`.

## Preguntas que conviene mirar cada mes
- Pedidos de más de una planta: `generate_lead` con `producto` = `pedido`, y su `value` promedio.
- De los que abren "Mi pedido" (`view_cart`), cuántos lo envían (`generate_lead` con `producto` = `pedido`).
- De los que llegan al pago (`begin_checkout`), cuántos mandan el comprobante (`generate_lead` con `ubicacion` = `pago`).
- Qué `ubicacion` genera más mensajes en el celular: `tarjeta`, `barra_movil` o `pedido`.

## Privacidad
**La dedicatoria y el barrio nunca se mandan a Analytics.** Los datos de la cuenta bancaria tampoco. Los eventos propios no los incluyen. El riesgo está en la medición mejorada: GA4 guarda la dirección completa de cada clic saliente, y la de un pedido de WhatsApp lleva el mensaje escrito. Por eso `components/Analitica.jsx` corta ese clic antes de que Analytics lo vea. Si alguna vez se cambia ese archivo, hay que volver a probarlo.

## Link para la bio de Instagram
Usá este link en la bio, reemplazando el dominio por el real:

`https://(tu-proyecto).vercel.app/?utm_source=instagram&utm_medium=social&utm_campaign=bio`

Así las visitas que llegan desde Instagram aparecen separadas en GA4. Usá siempre minúsculas y guiones.
