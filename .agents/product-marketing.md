# Product Marketing Context — Terraza Suculenta

**Document version:** v8
**Last updated:** 2026-12-25

> **Fuentes:** **[dueña]** = lo confirmó el usuario. **[sitio]** = texto redactado por Claude, sin validar con clientes. **[inferido]** = deducción a confirmar. **PENDIENTE** = falta el dato; no inventarlo.

## Product Overview
**One-liner:** Tienda boutique de suculentas en Palermo (CABA): cada planta viene con su maceta y una presentación de regalo, y se compra por WhatsApp. [dueña]
**What it does:** Vende suculentas de interior como objeto decorativo. El cliente elige en el catálogo web, escribe por WhatsApp con un mensaje ya armado y se coordinan el pago y la entrega. [dueña]
**Product category:** Suculentas y plantas de interior para decorar y regalar. [dueña]
**Product type:** Comercio local B2C, sin local a la calle. Catálogo web con "Mi pedido", que se arma en el navegador y sin crear una cuenta; la venta se cierra por chat. [dueña]
**Business model:** Venta por unidad. **$48.999 ARS** por planta y **$22.119 ARS** las "sucus mini para regalar" (suba del 40 %, 2026-12-24). El precio incluye la suculenta, su maceta y la presentación de regalo. [dueña]
- **Pagos:** transferencia bancaria, Mercado Pago o efectivo. Desde "Mi pedido" se paga en el momento: con el botón o el QR de Mercado Pago, o copiando el alias o el CVU, y se manda el comprobante por WhatsApp. La plata se comprueba en la cuenta, el sitio no lo sabe. [dueña]
- PENDIENTE: escanear una vez el QR y confirmar que Mercado Pago muestra a la titular y deja escribir el monto. El link está en `CUENTA_BANCARIA` (`lib/datos.js`): si cambia ahí, cambian el botón y el QR.
- **Tamaño y apariencia:** el tamaño se indica según el diámetro de la maceta en la que crece. Todas las plantas son únicas y pueden variar en forma y color según la época del año. [dueña]
- **Cómo va armada cada maceta (confirmado por la dueña, 2026-12-25):** por capas, de abajo hacia arriba. [dueña]
  1. **Drenaje protegido:** una malla plástica en el orificio de abajo evita que se escape el sustrato, sin tapar la salida del agua.
  2. **Base de pometina:** una piedra volcánica natural, liviana y muy porosa. Ayuda a que el agua escurra, oxigena las raíces y reduce el riesgo de encharcamiento.
  3. **Sustrato liviano y de secado rápido:** turba rubia, humus de lombriz, compost de hojas, perlita y pometina granulada. Preparado para suculentas y para la humedad de Buenos Aires.
  4. **Micorrizas y trichodermas:** microorganismos benéficos que acompañan a las raíces.
  - Por qué: las suculentas guardan agua en las hojas y no toleran el exceso de riego.
  - En el sitio: un renglón en cada tarjeta, la versión corta en el detalle y la ficha ("Cómo va armada") y la completa en la portada (`#armado`). Todo depende de `MOSTRAR_ARMADO` en `lib/datos.js`.
  - Límites: no decir ni insinuar que la planta no se va a morir, que dura garantizado ni que está protegida contra hongos o podredumbre. Se usan los verbos suaves ("ayuda a", "reduce el riesgo", "acompañan"). No sumar ingredientes, beneficios ni garantías.
- PENDIENTE: si todos los productos, incluidas las sucus mini, se arman con las cuatro capas. Hoy el sitio lo muestra en los seis.
- PENDIENTE: el diámetro de cada maceta (`maceta` en `lib/datos.js`). Mientras falte, la ficha invita a pedir la medida por WhatsApp.
- **Entrega:** envíos dentro de CABA, gratis si el pedido supera los $100.000 (`ENVIO_GRATIS_DESDE` en `lib/datos.js`), o retiro en un punto de Las Cañitas (Palermo). La dirección se pasa por WhatsApp y el horario se coordina. [dueña]
- PENDIENTE: costo del envío por debajo de $100.000 y demora.
- PENDIENTE: si los arreglos en cuencos de Instagram están a la venta y desde qué precio. La sección está hecha y apagada (`MOSTRAR_ARREGLOS` en `lib/datos.js`).
- **Catálogo (fotos reales de la dueña):** Crassula ovata 'Gollum', Pachyphytum oviferum, Echeveria, Haworthiopsis fasciata (cebrita), Mix de rosetas coloridas (pachyveria y otras) y Sucus mini para regalar. Las fichas de cuidado las redactó Claude a partir de fuentes de jardinería: PENDIENTE que las valide la dueña.

## Target Audience
**Target:** Personas de CABA que compran suculentas para decorar su casa o para regalar. Los dos usos pesan parecido. [dueña]
**Primary use case:** Sumar algo vivo y estético a un rincón de la casa sin complicarse; o hacer un regalo lindo y duradero. [dueña + inferido]
**Jobs to be done:**
- "Quiero que mi casa se vea más linda sin complicarme." [inferido]
- "Quiero un regalo lindo, que llegue presentado y dure más que unas flores." [dueña: presentación de regalo]
- "Quiero una planta que no se me muera." [inferido]
**Use cases:** escritorio, living, estante, balcón; regalo de cumpleaños o Día de la Madre. [sitio + inferido]
**Idioma:** el sitio tiene versión en inglés. No hay datos de que exista público extranjero: es prioridad baja. [dueña: no lo confirmó]

## Personas (B2C)
| Persona | Le importa | Su desafío | Qué le prometemos |
|---|---|---|---|
| Decora su casa | Estética, poco cuidado | No sabe cuál elegir ni cómo cuidarla | Fichas de cuidado y asesoramiento por WhatsApp |
| Busca un regalo | Presentación, que llegue bien y a tiempo | Coordinar la entrega para otra persona | Presentación de regalo incluida, envío en CABA o retiro en Las Cañitas |

## Problems & Pain Points [inferido]
**Core problem:** Querer plantas, pero temer que se mueran o no saber elegir.
**Why alternatives fall short:** los viveros grandes abruman y no tienen criterio estético; en los marketplaces no hay asesoramiento ni presentación de regalo.
**Emotional tension:** "no tengo mano para las plantas"; "¿le va a gustar el regalo?".

## Competitive Landscape
PENDIENTE: la dueña no nombró competidores.
- Inferido: otras tiendas de plantas por Instagram en CABA, viveros de barrio, flores como regalo.

## Differentiation
- Presentación de regalo incluida en el precio. [dueña]
- Precios simples: $48.999 por planta y $22.119 las sucus mini, siempre con maceta. [dueña]
- Envío gratis en CABA arriba de $100.000. [dueña]
- Trato directo por WhatsApp, con retiro en Las Cañitas o envío en CABA. [dueña]
- Selección con criterio estético ("boutique", "simplicidad y estética"). [dueña]
- Cada maceta armada por capas: malla de drenaje, base de pometina, sustrato liviano para suculentas y micorrizas. [dueña]

## Objections
| Objection | Response |
|---|---|
| "¿Cómo la recibo?" | Envío en CABA (gratis arriba de $100.000) o retiro en Las Cañitas, coordinado por WhatsApp. [dueña] |
| "¿Cómo pago?" | Transferencia, Mercado Pago o efectivo. [dueña] |
| "$48.999 es caro para una suculenta" | Incluye maceta y presentación de regalo, y la maceta va armada por capas: malla, pometina y sustrato para suculentas. [dueña] |
| "Se me va a morir" | La maceta se arma por capas para que el agua escurra (sin prometer que no se muera); ficha de cuidados por planta y consultas por WhatsApp. [dueña + sitio] |
| "¿Me llega igual a la de la foto?" | Cada planta es única: forma y color cambian con la época del año. [dueña] |
| "¿Es confiable?" | Más de 1.600 seguidores en Instagram (1.649 en diciembre de 2026); funcionan desde 2023. [dueña] |

**Anti-persona:** quien busca la planta más barata o compras mayoristas. [inferido]

## Switching Dynamics [inferido]
**Push:** plantas que se murieron; viveros abrumadores; regalos repetidos.
**Pull:** estética, presentación de regalo, trato personal.
**Habit:** vivero de siempre, flores.
**Anxiety:** que llegue mal; comprar por chat a un emprendimiento chico.

## Customer Language
PENDIENTE: no hay mensajes ni reseñas reales. Pedirlos con permiso cuando existan.
**Words to use:** suculenta, maceta, presentación de regalo, rincón, decorar, regalar, simplicidad, estética, Palermo, Las Cañitas.
**Words to avoid:** superlativos sin prueba ("las mejores"); "vivero" como autodefinición (la dueña dice "tienda boutique").

## Brand Voice
Fuentes: el lema de la dueña y el estilo pedido ("minimalista, natural y profesional"). **La marca habla de vos.** [dueña]

| Attribute | Means | Doesn't mean | Example line |
|---|---|---|---|
| Simple | Frases cortas, sin tecnicismos de jardinería | Seco o frío | "Decorá tu hogar con simplicidad y estética." [dueña] |
| Estético | Vocabulario visual: forma, color, rincón | Pretencioso o de lujo inaccesible | "Cada ejemplar se elige por su forma, su color y su salud." [sitio] |
| Cercano | Voseo; ofrece ayuda por WhatsApp | Exceso de emojis o tono vendedor | "Te asesoramos por WhatsApp para que encuentres la ideal." [sitio] |
| Claro | Precio, qué incluye, cómo se paga y se recibe | Corporativo | "Incluye maceta y presentación de regalo." |

**Never use (and why):** testimonios, cifras, premios o reseñas inventados (regla de la dueña).

## Proof Points
**Metrics:** más de 1.600 seguidores en Instagram (1.649 en diciembre de 2026) [dueña]; desde 2023 [dueña]. No hay cifras de ventas para mostrar. [dueña]
**Testimonials:** ninguno real todavía. El sitio no tiene sección de testimonios hasta contar con historias reales y permiso para publicarlas. La galería muestra fotos reales; las ilustraciones generadas se sacaron. [dueña]
**Value themes:**
| Theme | Proof |
|---|---|
| Listo para regalar | Presentación de regalo incluida [dueña] |
| Simple de comprar | Precio único, WhatsApp, envío o retiro [dueña] |
| Fácil de cuidar | Fichas de cuidado (PENDIENTE validar) |

## Goals
**Business goal:** vender por WhatsApp desde la web. Lanzamiento: Día de la Madre (2026-10-18). [dueña]
**Conversion action:** abrir WhatsApp con un pedido claro: "Comprar por WhatsApp" (una planta) o "Enviar pedido por WhatsApp" (varias). En GA4 se mide como evento `generate_lead` (ver `medicion.md`).
**Current metrics:** ninguna todavía. PENDIENTE confirmar que `NEXT_PUBLIC_GA_ID` esté cargada en Vercel.
**Domain:** subdominio de vercel.app. [dueña]
**Google Business Profile:** no tienen; se recomienda crearlo como negocio con zona de servicio (CABA), sin mostrar la dirección. [dueña + recomendación]

## Paid Ads
No hacen anuncios por ahora.

## Learnings
| Date | Learning | Evidence | Applies to | Status |
|---|---|---|---|---|
| 2026-10-18 | No inventar testimonios, cifras, premios ni datos | Regla de la dueña | Todas las skills | active |
| 2026-10-18 | La marca habla de vos | Confirmado por la dueña | Copy | active |
| 2026-12-24 | El nombre común va adelante y el científico acompaña ("Cebrita") | Brief del rediseño: así se buscan | Copy, SEO | active |
| 2026-12-24 | No decir que las plantas se cultivan en la terraza: las fotos las muestran ahí y es todo lo que se sabe | Brief del rediseño | Copy | active |
| 2026-12-25 | Titular: "Suculentas para tu casa o para regalar". Reemplaza "Un pedacito de terraza para tu casa", que a la dueña no le gusta | Pedido de la dueña | Portada, imágenes para compartir | active |
| 2026-12-25 | El armado por capas responde "¿va a sobrevivir?" y justifica el precio, pero nunca se promete que la planta dure ni que no tenga hongos | Pedido de la dueña | Copy, fichas | active |

## Changelog
- v8 (2026-12-25) — Titular nuevo ("Suculentas para tu casa o para regalar") y cómo va armada cada maceta, confirmado por la dueña.
- v7 (2026-12-25) — Botón y QR de Mercado Pago en el paso de pago, con los colores de la marca.
- v6 (2026-12-24) — Pago por transferencia desde "Mi pedido" (falta el link de Mercado Pago para el botón y el QR) y aclaración de tamaño y apariencia en cada ficha (faltan los diámetros).
- v5 (2026-12-24) — Precios 40 % más altos ($48.999 y $22.119) y envío gratis en CABA arriba de $100.000.
- v4 (2026-12-24) — Rediseño "La terraza": pedido de varias plantas en un solo mensaje, sección de regalos, 1.649 seguidores, sin ilustraciones generadas.
- v3 (2026-10-18) — Nuevo catálogo con fotos reales de la dueña (6 artículos) y segundo precio: $15.799 las sucus mini para regalar.
- v2 (2026-10-18) — Respuestas de la dueña: pagos, envíos en CABA, retiro en Las Cañitas, qué incluye el precio, voseo, dominio vercel.app, 1.004 seguidores en Instagram, compran para casa y para regalar.
- v1 (2026-10-18) — Borrador inicial deducido del código y del contenido del sitio.
