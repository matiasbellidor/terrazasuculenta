// Todos los textos de la página, en español e inglés.
// Los datos de cada planta (nombre común, cuidados) están en lib/datos.js.
// Los huecos como {nombre} se completan con lib/rellenar.js.
import { cuenta } from "@/lib/cuenta";
import { ENVIO_GRATIS_DESDE, formatearPrecio } from "@/lib/datos";

const GRATIS_ES = formatearPrecio(ENVIO_GRATIS_DESDE, "es");
const GRATIS_EN = formatearPrecio(ENVIO_GRATIS_DESDE, "en");

// Va en la ficha de cada planta y en las preguntas frecuentes. Texto de la dueña.
const TAMANO_ES =
  "El tamaño se indica según el diámetro de la maceta en la que crece. Todas las plantas son únicas y pueden variar en forma y color según la época del año.";
const TAMANO_EN =
  "Size is given as the diameter of the pot the plant grows in. Every plant is unique, and its shape and color can vary with the time of year.";

export const textos = {
  es: {
    meta: {
      titulo: "Suculentas en Palermo con envío en CABA | Terraza Suculenta",
      descripcion:
        `Suculentas con maceta y presentación de regalo, desde {precio}. Envío en CABA, gratis arriba de ${GRATIS_ES}, o retiro en Las Cañitas. Pedís por WhatsApp.`,
      imagenAlt:
        "Suculentas para tu casa o para regalar. Con maceta y presentación de regalo, de Terraza Suculenta.",
      negocio:
        "Tienda de suculentas en Palermo, Buenos Aires. Cada planta viene con maceta y presentación de regalo.",
    },
    nav: {
      saltar: "Saltar al contenido",
      principal: "Principal",
      inicio: "Inicio",
      catalogo: "Catálogo",
      regalos: "Regalos",
      comoComprar: "Cómo comprar",
      nosotros: "La terraza",
      galeria: "Fotos",
      preguntas: "Preguntas",
      menu: "Menú",
      cerrar: "Cerrar",
      idioma: "View in English",
      idiomaCorto: "English",
      instagram: "Instagram",
      instagramAria: "Instagram de Terraza Suculenta",
    },
    hero: {
      titulo: ["Suculentas", "para tu casa", "o para regalar"],
      texto:
        `Suculentas con maceta y presentación de regalo, desde {precio}. Envíos en CABA (gratis arriba de ${GRATIS_ES}) y retiro en Las Cañitas.`,
      principal: "Elegir mi suculenta",
      secundario: "Quiero hacer un regalo",
      enLaFoto: "En la foto: {nombre}, {precio}",
    },
    catalogo: {
      titulo: "Elegí la tuya",
      texto: `El precio incluye la planta, la maceta y la presentación de regalo. Si tu pedido supera los ${GRATIS_ES}, el envío en CABA es gratis.`,
      filtrar: "Filtrar el catálogo",
      filtros: {
        todas: "Todas",
        interior: "Para interior",
        faciles: "Las más fáciles",
        regalo: "Para regalar",
        economicas: "Hasta {precio}",
      },
      resultado: "1 opción",
      resultados: "{cantidad} opciones",
      comprar: "Comprar por WhatsApp",
      comprarAria: "Comprar por WhatsApp: {nombre}",
      incluye: "Incluye maceta y presentación de regalo",
      armado: "Con drenaje y sustrato preparado para suculentas.",
      verCuidados: "Ver cuidados",
      luz: "Luz",
      riego: "Riego",
    },
    producto: {
      migas: "Ruta de navegación",
      cuidados: "Cómo se cuida",
      luz: "Luz",
      riego: "Riego",
      dificultad: "Dificultad",
      crecimiento: "Cómo crece",
      tamano: "Tamaño y apariencia",
      maceta: "Maceta de {cm} cm de diámetro",
      macetaSinDato: "Pedinos la medida por WhatsApp",
      tamanoNota: TAMANO_ES,
      otras: "Seguí mirando",
      volver: "Ver todo el catálogo",
      verFicha: "Abrir la ficha completa",
      cerrar: "Cerrar",
      // Cómo va armada la maceta, en corto: ventana de detalle y ficha. Texto de la dueña.
      armado: {
        titulo: "Cómo va armada",
        capas: [
          {
            nombre: "Malla de drenaje",
            texto: " en el orificio: retiene el sustrato y deja salir el agua.",
          },
          {
            nombre: "Base de pometina",
            texto: ", una piedra volcánica porosa: ayuda a que el agua escurra y las raíces respiren.",
          },
          {
            nombre: "Sustrato liviano",
            texto: ", preparado para suculentas y para la humedad de Buenos Aires.",
          },
        ],
        enlace: "Ver qué lleva el sustrato",
      },
    },
    // Cómo va armada la maceta, completo: sección #armado de la portada. Texto de la dueña.
    armado: {
      titulo: "Cómo armamos cada maceta",
      texto:
        "Las suculentas guardan agua en las hojas y no toleran el exceso de riego. Por eso cada maceta se arma por capas.",
      ver: "Ver las capas",
      capas: [
        {
          nombre: "Drenaje protegido.",
          texto:
            "Una malla plástica en el orificio de abajo evita que se escape el sustrato, sin tapar la salida del agua.",
        },
        {
          nombre: "Base de pometina.",
          texto:
            "Una piedra volcánica natural, liviana y muy porosa. Ayuda a que el agua escurra, oxigena las raíces y reduce el riesgo de encharcamiento.",
        },
        {
          nombre: "Sustrato liviano y de secado rápido.",
          texto: "Turba rubia, humus de lombriz, compost de hojas, perlita y pometina granulada.",
        },
        {
          nombre: "Micorrizas y trichodermas.",
          texto: "Microorganismos benéficos que acompañan a las raíces.",
        },
      ],
      nota: "El cuidado sigue en tu casa: cada planta tiene su ficha de luz y riego.",
      boton: "Elegir mi suculenta",
    },
    historia: {
      frases: [
        "Todo empieza en una terraza de Buenos Aires.",
        "Elegimos cada planta a mano, por su forma, su color y su salud.",
        "Y termina en ese rincón de tu casa que pedía algo vivo.",
      ],
      cierre: "Desde 2023, en Palermo.",
    },
    regalos: {
      titulo: ["Un regalo", "que sigue", "creciendo"],
      texto:
        "Ya viene con maceta y presentación de regalo. Si es para otra persona, lo enviamos dentro de CABA y podés sumar una dedicatoria al mensaje.",
      boton: "Armar un regalo",
    },
    arreglos: {
      titulo: "Arreglos a pedido",
      texto: "Contanos qué espacio tenés y te pasamos opciones.",
      boton: "Pedir opciones por WhatsApp",
    },
    galeria: {
      titulo: "Una vuelta por la terraza",
      seguidores: "Más de {cantidad} personas nos siguen en Instagram",
      tipo: "carrusel",
      carrusel: "Fotos de la terraza",
      anterior: "Foto anterior",
      siguiente: "Foto siguiente",
      pausar: "Pausar el movimiento",
      reanudar: "Reanudar el movimiento",
    },
    comoComprar: {
      titulo: "Cómo comprar",
      pasos: [
        {
          emoji: "🪴",
          titulo: "Elegís",
          texto: "Una suculenta o varias, para vos o para regalar.",
        },
        {
          emoji: "💬",
          titulo: "Nos escribís",
          texto:
            "El mensaje de WhatsApp ya sale con tu pedido. Pagás por transferencia, Mercado Pago o en efectivo.",
        },
        {
          emoji: "🛵",
          titulo: "La recibís",
          texto: `En tu casa, dentro de CABA, o la retirás en Las Cañitas. El envío es gratis arriba de ${GRATIS_ES}.`,
        },
      ],
    },
    preguntas: {
      titulo: "Preguntas frecuentes",
      ayuda: "¿Te quedó otra duda?",
      escribinos: "Preguntar por WhatsApp",
      lista: [
        {
          pregunta: "¿Hacen envíos?",
          respuesta: `Sí, dentro de CABA. Si tu pedido supera los ${GRATIS_ES}, el envío es gratis; si no, el costo lo coordinamos por WhatsApp, igual que el día.`,
        },
        {
          pregunta: "¿Y si no tengo mano para las plantas?",
          respuesta:
            "Empezá por la {facil1} o la {facil2}, las dos más fáciles del catálogo. La {facil1} se riega {riego1} y la {facil2}, {riego2}. Cada planta tiene su ficha de cuidados y, si algo no te cierra, nos escribís.",
        },
        {
          pregunta: "¿Qué incluye el precio?",
          respuesta:
            `La suculenta, su maceta y la presentación de regalo. Hay desde {precio}. El envío se coordina aparte y es gratis arriba de ${GRATIS_ES}.`,
        },
        {
          pregunta: "¿Me llega igual a la de la foto?",
          respuesta: TAMANO_ES,
        },
        {
          pregunta: "¿Puedo retirarla?",
          respuesta: "Sí, en Las Cañitas, Palermo. La dirección te la pasamos por WhatsApp.",
        },
        {
          pregunta: "¿Cómo pago?",
          respuesta: cuenta
            ? "Por transferencia, desde «Mi pedido»: copiás los datos, transferís desde Mercado Pago o tu banco y nos mandás el comprobante por WhatsApp. Si preferís efectivo, lo coordinamos por WhatsApp."
            : "Por transferencia bancaria, con Mercado Pago o en efectivo.",
        },
        {
          pregunta: "¿La pueden mandar como regalo a otra persona?",
          respuesta:
            "Sí, dentro de CABA. Armá el pedido, marcá «Es para regalo» y, si querés, escribí una dedicatoria: va en el mensaje.",
        },
      ],
    },
    pie: {
      titulo: ["¿Qué rincón", "de tu casa va a", "cobrar vida?"],
      boton: "Pedir por WhatsApp",
      botonPedido: "Enviar mi pedido",
      ayuda: "¿No sabés cuál elegir? Mandanos una foto de tu espacio y te ayudamos.",
      mandarFoto: "Mandar una foto por WhatsApp",
      respuestas: [
        { emoji: "🛵", texto: `Envíos en CABA, gratis arriba de ${GRATIS_ES}` },
        { emoji: "📍", texto: "Retiro en Las Cañitas" },
        { emoji: "💳", texto: "Transferencia, Mercado Pago o efectivo" },
      ],
      navegacion: "Secciones",
      contacto: "Contacto",
      contactoAria: "Contacto {numero} por WhatsApp",
      lema: "Decorá tu hogar con simplicidad y estética.",
      derechos: "Palermo, Buenos Aires",
    },
    pedido: {
      titulo: "Mi pedido",
      abrir: "Mi pedido, {cantidad}",
      vacioAria: "Mi pedido, vacío",
      cerrar: "Cerrar mi pedido",
      unaPlanta: "1 planta",
      plantas: "{cantidad} plantas",
      sumar: "Sumar",
      sumarLargo: "Sumar al pedido",
      sumarAria: "Sumar al pedido: {nombre}",
      mas: "Sumar otra: {nombre}",
      menos: "Quitar una: {nombre}",
      cantidadAria: "{cantidad} en tu pedido",
      sumada: "{nombre} se sumó a tu pedido. Van {cantidad}, {total}.",
      cambiada: "{nombre}: {cantidad} en tu pedido. Total {total}.",
      quitada: "Quitaste {nombre} de tu pedido.",
      deshacer: "Deshacer",
      cadaUna: "{precio} cada una",
      vacio: "Todavía no sumaste ninguna suculenta.",
      vacioRegalo: "Elegí qué vas a regalar.",
      paraEmpezar: "Para empezar",
      sugerencia: "¿Le sumás algo?",
      verSuculentas: "Ver suculentas",
      ver: "Ver mi pedido",
      verYPagar: "Ver mi pedido y pagar",
      entrega: "¿Cómo la recibís?",
      envio: "Envío en CABA",
      retiro: "Retiro en Las Cañitas",
      barrio: "Barrio (opcional)",
      barrioEjemplo: "Belgrano",
      retiroNota: "La dirección te la pasamos por WhatsApp.",
      regalo: "Es para regalo",
      regaloNota: "La presentación de regalo ya está incluida.",
      dedicatoria: "Dedicatoria (opcional)",
      dedicatoriaEjemplo: "Feliz cumple, Sofi",
      quedan: "Quedan {cantidad} caracteres",
      total: "Total plantas",
      notaEnvio: "El envío se coordina por WhatsApp.",
      notaEnvioGratis: "El envío es gratis. El día se coordina por WhatsApp.",
      faltaEnvio: "Te faltan {monto} para el envío gratis en CABA.",
      envioGratis: "Tu envío en CABA es gratis.",
      gratis: "Gratis",
      enviar: "Enviar pedido por WhatsApp",
      enviarCorto: "Enviar pedido",
      nota: "Se abre WhatsApp con el pedido escrito.",
      privacidad: "Guardamos este pedido solo en tu navegador.",
      vaciar: "Vaciar pedido",
      vaciado: "Vaciaste tu pedido.",
      pago: {
        etapas: ["Pedido", "Pago", "Comprobante"],
        etapasAria: "Pasos de la compra",
        ir: "Pagar por transferencia",
        otros: "Si preferís pagar en efectivo, lo coordinamos por WhatsApp.",
        faltaEntrega: "Elegí cómo la recibís para poder pagar.",
        titulo: "Transferencia",
        volver: "Volver al pedido",
        ayuda:
          "Transferí desde Mercado Pago o la app de tu banco. Antes de confirmar, fijate que el titular sea {titular}.",
        mercadoPago: "Pagar con Mercado Pago",
        qr: "Escaneá con la cámara del celu: abre el pago en Mercado Pago.",
        qrAlt: "Código QR para pagar con Mercado Pago",
        monto: "Monto",
        alias: "Alias",
        titular: "Titular",
        banco: "Banco",
        copiar: "Copiar",
        copiado: "Copiado",
        copiarAria: "Copiar {dato}",
        copiadoAviso: "{dato} copiado.",
        noCopiado: "No se pudo copiar. Mantené apretado el dato para seleccionarlo.",
        envioAparte: "El monto es por las plantas. El costo del envío lo coordinamos por WhatsApp.",
        envioGratis: "Tu envío en CABA es gratis. El día lo coordinamos por WhatsApp.",
        retiro: "La retirás en Las Cañitas. La dirección te la pasamos por WhatsApp.",
        total: "Total a transferir",
        enviar: "Ya transferí, mandar comprobante",
        nota: "Se abre WhatsApp con el pedido escrito. Adjuntá ahí el comprobante.",
      },
    },
    cookies: {
      texto:
        "Si aceptás, usamos cookies de Google Analytics para saber qué plantas interesan más.",
      aceptar: "Aceptar",
      rechazar: "No, gracias",
      etiqueta: "Cookies",
      cambiar: "Cambiar cookies",
    },
    whatsapp: {
      consulta: "¡Hola Terraza Suculenta! Tengo una consulta.",
      ayuda:
        "¡Hola Terraza Suculenta! No sé cuál elegir. Les mando una foto de mi espacio para que me ayuden.",
      regalo: "¡Hola Terraza Suculenta! Quiero hacer un regalo.",
      arreglo:
        "¡Hola Terraza Suculenta! Quiero un arreglo a pedido. Les cuento qué espacio tengo: ",
    },
  },

  en: {
    meta: {
      titulo: "Succulents in Palermo, Buenos Aires | Terraza Suculenta",
      descripcion:
        `Succulents with their pot and gift presentation, from {precio}. Delivery in Buenos Aires City, free over ${GRATIS_EN}, or pickup in Las Cañitas. Order on WhatsApp.`,
      imagenAlt:
        "Succulents for your home or as a gift. With their pot and gift presentation, by Terraza Suculenta.",
      negocio:
        "Succulent shop in Palermo, Buenos Aires. Every plant comes with its pot and a gift presentation.",
    },
    nav: {
      saltar: "Skip to content",
      principal: "Main",
      inicio: "Home",
      catalogo: "Catalog",
      regalos: "Gifts",
      comoComprar: "How to buy",
      nosotros: "The terrace",
      galeria: "Photos",
      preguntas: "Questions",
      menu: "Menu",
      cerrar: "Close",
      idioma: "Ver en español",
      idiomaCorto: "Español",
      instagram: "Instagram",
      instagramAria: "Terraza Suculenta on Instagram",
    },
    hero: {
      titulo: ["Succulents", "for your home", "or as a gift"],
      texto:
        `Succulents with their pot and gift presentation, from {precio}. Delivery in Buenos Aires City (free over ${GRATIS_EN}), pickup in Las Cañitas.`,
      principal: "Choose my succulent",
      secundario: "I want to send a gift",
      enLaFoto: "In the photo: {nombre}, {precio}",
    },
    catalogo: {
      titulo: "Choose yours",
      texto: `The price includes the plant, its pot and the gift presentation. If your order is over ${GRATIS_EN}, delivery in Buenos Aires City is free.`,
      filtrar: "Filter the catalog",
      filtros: {
        todas: "All",
        interior: "For indoors",
        faciles: "The easiest",
        regalo: "For gifting",
        economicas: "Up to {precio}",
      },
      resultado: "1 option",
      resultados: "{cantidad} options",
      comprar: "Buy on WhatsApp",
      comprarAria: "Buy on WhatsApp: {nombre}",
      incluye: "Pot and gift presentation included",
      armado: "With drainage and a soil mix prepared for succulents.",
      verCuidados: "See care",
      luz: "Light",
      riego: "Watering",
    },
    producto: {
      migas: "Breadcrumb",
      cuidados: "How to care for it",
      luz: "Light",
      riego: "Watering",
      dificultad: "Difficulty",
      crecimiento: "How it grows",
      tamano: "Size and appearance",
      maceta: "Pot diameter: {cm} cm",
      macetaSinDato: "Ask us for the pot size on WhatsApp",
      tamanoNota: TAMANO_EN,
      otras: "Keep looking",
      volver: "See the full catalog",
      verFicha: "Open the full page",
      cerrar: "Close",
      armado: {
        titulo: "How it's potted",
        capas: [
          {
            nombre: "Drainage mesh",
            texto: " over the hole: it holds the soil in and lets the water out.",
          },
          {
            nombre: "Pumice base",
            texto: ", a porous volcanic stone: it helps water drain and lets the roots breathe.",
          },
          {
            nombre: "Light soil mix",
            texto: ", prepared for succulents and for Buenos Aires humidity.",
          },
        ],
        enlace: "See what's in the soil mix",
      },
    },
    armado: {
      titulo: "How we pot each plant",
      texto:
        "Succulents store water in their leaves and don't tolerate overwatering. That's why each pot is built in layers.",
      ver: "See the layers",
      capas: [
        {
          nombre: "Protected drainage.",
          texto:
            "A plastic mesh over the bottom hole keeps the soil from escaping without blocking the water's way out.",
        },
        {
          nombre: "Pumice base.",
          texto:
            "A natural volcanic stone, light and very porous. It helps water drain, brings oxygen to the roots and reduces the risk of waterlogging.",
        },
        {
          nombre: "Light, fast-drying soil mix.",
          texto: "Blonde peat, worm castings, leaf compost, perlite and granulated pumice.",
        },
        {
          nombre: "Mycorrhizae and Trichoderma.",
          texto: "Beneficial microorganisms that live alongside the roots.",
        },
      ],
      nota: "The care continues at home: every plant has its own light and watering guide.",
      boton: "Choose my succulent",
    },
    historia: {
      frases: [
        "It all starts on a terrace in Buenos Aires.",
        "We pick every plant by hand, for its shape, its color and its health.",
        "And it ends in that corner of your home that was asking for something alive.",
      ],
      cierre: "Since 2023, in Palermo.",
    },
    regalos: {
      titulo: ["A gift", "that keeps", "growing"],
      texto:
        "It comes with its pot and a gift presentation. If it's for someone else, we deliver within Buenos Aires City and you can add a dedication to the message.",
      boton: "Put a gift together",
    },
    arreglos: {
      titulo: "Arrangements made to order",
      texto: "Tell us about your space and we'll send you options.",
      boton: "Ask for options on WhatsApp",
    },
    galeria: {
      titulo: "A walk around the terrace",
      seguidores: "More than {cantidad} people follow us on Instagram",
      tipo: "carousel",
      carrusel: "Photos of the terrace",
      anterior: "Previous photo",
      siguiente: "Next photo",
      pausar: "Pause the movement",
      reanudar: "Resume the movement",
    },
    comoComprar: {
      titulo: "How to buy",
      pasos: [
        {
          emoji: "🪴",
          titulo: "You choose",
          texto: "One succulent or several, for you or as a gift.",
        },
        {
          emoji: "💬",
          titulo: "You message us",
          texto:
            "The WhatsApp message already carries your order. Pay by bank transfer, Mercado Pago or cash.",
        },
        {
          emoji: "🛵",
          titulo: "You get it",
          texto: `At home, within Buenos Aires City, or pick it up in Las Cañitas. Delivery is free over ${GRATIS_EN}.`,
        },
      ],
    },
    preguntas: {
      titulo: "Frequently asked questions",
      ayuda: "Is there anything else?",
      escribinos: "Ask on WhatsApp",
      lista: [
        {
          pregunta: "Do you deliver?",
          respuesta:
            `Yes, within Buenos Aires City. If your order is over ${GRATIS_EN}, delivery is free; if not, we arrange the cost on WhatsApp, along with the day.`,
        },
        {
          pregunta: "What if I'm not good with plants?",
          respuesta:
            "Start with the {facil1} or the {facil2}, the two easiest in the catalog. Water the {facil1} {riego1} and the {facil2} {riego2}. Every plant has its care sheet and, if something isn't clear, you can message us.",
        },
        {
          pregunta: "What does the price include?",
          respuesta:
            `The succulent, its pot and the gift presentation. Prices start at {precio}. Delivery is arranged separately and is free over ${GRATIS_EN}.`,
        },
        {
          pregunta: "Will it look just like the photo?",
          respuesta: TAMANO_EN,
        },
        {
          pregunta: "Can I pick it up?",
          respuesta: "Yes, in Las Cañitas, Palermo. We'll send you the address on WhatsApp.",
        },
        {
          pregunta: "How do I pay?",
          respuesta: cuenta
            ? "By transfer, from “My order”: copy the account details, pay from Mercado Pago or your bank and send us the receipt on WhatsApp. If you prefer cash, we arrange it on WhatsApp."
            : "By bank transfer, with Mercado Pago or in cash.",
        },
        {
          pregunta: "Can you send it as a gift to someone else?",
          respuesta:
            "Yes, within Buenos Aires City. Put your order together, turn on “It's a gift” and write a dedication if you like: it goes in the message.",
        },
      ],
    },
    pie: {
      titulo: ["Which corner", "of your home", "comes to life?"],
      boton: "Order on WhatsApp",
      botonPedido: "Send my order",
      ayuda: "Not sure which one to choose? Send us a photo of your space and we'll help.",
      mandarFoto: "Send a photo on WhatsApp",
      respuestas: [
        { emoji: "🛵", texto: `Delivery in Buenos Aires City, free over ${GRATIS_EN}` },
        { emoji: "📍", texto: "Pickup in Las Cañitas" },
        { emoji: "💳", texto: "Bank transfer, Mercado Pago or cash" },
      ],
      navegacion: "Sections",
      contacto: "Contact",
      contactoAria: "Contact {numero} on WhatsApp",
      lema: "Decorate your home with simplicity and style.",
      derechos: "Palermo, Buenos Aires",
    },
    pedido: {
      titulo: "My order",
      abrir: "My order, {cantidad}",
      vacioAria: "My order, empty",
      cerrar: "Close my order",
      unaPlanta: "1 plant",
      plantas: "{cantidad} plants",
      sumar: "Add",
      sumarLargo: "Add to my order",
      sumarAria: "Add to my order: {nombre}",
      mas: "Add one more: {nombre}",
      menos: "Remove one: {nombre}",
      cantidadAria: "{cantidad} in your order",
      sumada: "{nombre} was added to your order. {cantidad} so far, {total}.",
      cambiada: "{nombre}: {cantidad} in your order. Total {total}.",
      quitada: "You removed {nombre} from your order.",
      deshacer: "Undo",
      cadaUna: "{precio} each",
      vacio: "You haven't added any succulents yet.",
      vacioRegalo: "Choose what you'd like to give.",
      paraEmpezar: "Good places to start",
      sugerencia: "Add something else?",
      verSuculentas: "See succulents",
      ver: "See my order",
      verYPagar: "See my order and pay",
      entrega: "How would you like to get it?",
      envio: "Delivery in the city",
      retiro: "Pickup in Las Cañitas",
      barrio: "Neighborhood (optional)",
      barrioEjemplo: "Belgrano",
      retiroNota: "We'll send you the address on WhatsApp.",
      regalo: "It's a gift",
      regaloNota: "The gift presentation is already included.",
      dedicatoria: "Dedication (optional)",
      dedicatoriaEjemplo: "Happy birthday, Sofi",
      quedan: "{cantidad} characters left",
      total: "Plants total",
      notaEnvio: "We arrange delivery on WhatsApp.",
      notaEnvioGratis: "Delivery is free. We arrange the day on WhatsApp.",
      faltaEnvio: "You're {monto} away from free delivery in Buenos Aires City.",
      envioGratis: "Your delivery in Buenos Aires City is free.",
      gratis: "Free",
      enviar: "Send order on WhatsApp",
      enviarCorto: "Send order",
      nota: "WhatsApp opens with your order written.",
      privacidad: "We keep this order only in your browser.",
      vaciar: "Empty my order",
      vaciado: "Your order is empty.",
      pago: {
        etapas: ["Order", "Payment", "Receipt"],
        etapasAria: "Steps of your purchase",
        ir: "Pay by bank transfer",
        otros: "If you'd rather pay in cash, we arrange it on WhatsApp.",
        faltaEntrega: "Choose how you'd like to get it before paying.",
        titulo: "Bank transfer",
        volver: "Back to my order",
        ayuda:
          "Transfer from Mercado Pago or any Argentine bank app. Before you confirm, check that the account holder is {titular}.",
        mercadoPago: "Pay with Mercado Pago",
        qr: "Scan it with your phone camera: it opens the payment in Mercado Pago.",
        qrAlt: "QR code to pay with Mercado Pago",
        monto: "Amount",
        alias: "Alias",
        titular: "Account holder",
        banco: "Bank",
        copiar: "Copy",
        copiado: "Copied",
        copiarAria: "Copy {dato}",
        copiadoAviso: "{dato} copied.",
        noCopiado: "Copying didn't work. Press and hold the text to select it.",
        envioAparte: "This amount covers the plants. We arrange the delivery cost on WhatsApp.",
        envioGratis: "Your delivery in Buenos Aires City is free. We arrange the day on WhatsApp.",
        retiro: "You pick it up in Las Cañitas. We send you the address on WhatsApp.",
        total: "Total to transfer",
        enviar: "I've paid, send the receipt",
        nota: "WhatsApp opens with your order written. Attach the receipt there.",
      },
    },
    cookies: {
      texto: "If you accept, we use Google Analytics cookies to learn which plants people like most.",
      aceptar: "Accept",
      rechazar: "No, thanks",
      etiqueta: "Cookies",
      cambiar: "Change cookies",
    },
    whatsapp: {
      consulta: "Hi Terraza Suculenta! I have a question.",
      ayuda:
        "Hi Terraza Suculenta! I'm not sure which one to choose. I'll send you a photo of my space so you can help me.",
      regalo: "Hi Terraza Suculenta! I'd like to send a gift.",
      arreglo:
        "Hi Terraza Suculenta! I'd like an arrangement made to order. Here's my space: ",
    },
  },
};
