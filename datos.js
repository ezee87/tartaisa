// ============================================================================
// TARTAISA · Las Torres de Cotillas (Murcia)
// De dónde sale cada dato:
//   - Ficha de Google Maps (12/12/2026): dirección, teléfono, nota y reseñas.
//   - Instagram @tartaisa: biografía, destacadas (cupcakes, galletas, figuras, sin
//     fondant, minitartas, sabores y rellenos) y enlace de WhatsApp.
//   - Horario: el que confirmó el usuario desde Google.
// Lo marcado con CONFIRMAR hay que verificarlo con la dueña (Isabel) antes de entregar.
// Las rutas img/… ya están decididas (ver prompts/tartaisa.md).
// ============================================================================

window.NEGOCIO = {
  nombre: "TartaIsa",
  nombreCorto: "TartaIsa",
  firma: "repostería creativa",                 // así se lee en su logo
  rubro: "Tartas personalizadas por encargo",
  ciudad: "Las Torres de Cotillas, Murcia",
  lugar: "Repostería creativa · Las Torres de Cotillas",
  lema: "Tartas personalizadas, figuras y detalles dulces hechos por Isa en Las Torres de Cotillas.",

  seo: {
    titulo: "TartaIsa | Tartas personalizadas en Las Torres de Cotillas, Murcia",
    descripcion: "Tartas personalizadas con o sin fondant, minitartas, cupcakes, galletas y figuras en Las Torres de Cotillas, Murcia. Arma tu pedido por WhatsApp."
  },

  contacto: {
    whatsapp: "+34 640 62 75 53",        // el del enlace de pedidos de su Instagram
    telefono: "+34 640 62 75 53",
    mensajeWhatsapp: "¡Hola Isa! Quería preguntarte por una tarta.",
    instagram: "tartaisa",
    email: "",
    direccion: "Calle Dalí, 8, bajo · 30565 Las Torres de Cotillas, Murcia",
    mapa: "Tartaisa, Calle Dalí 8, Las Torres de Cotillas",
    enlaceMapa: "https://www.google.com/maps/place/?q=place_id:ChIJ2S7M1zd_ZA0RX8KAOpfqx0I",
    titulo: "Contacto\ntienda y obrador",
    intro: "Ven a recoger tu tarta a la tienda o cuéntame tu idea.\nPara encargar, lo más rápido es WhatsApp.",
    foto: "img/isabel.webp",
    fotoAlt: "Isa junto a una tarta de cinco pisos de La Bella y la Bestia",
    fotoPie: ""
  },

  logo: "",                             // sin imagen: la marca es solo el texto «TartaIsa» (img/logo.svg queda como archivo, ya no se usa en la web)

  valoracion: { nota: 5.0, cantidad: 121 },    // Google Maps, 12/12/2026

  // ---------- Identidad visual (cielo turquesa con nubes, petróleo y coral: el turquesa de su logo y de sus tartas) ----------
  // Contrastes: petróleo sobre crema 13:1 y sobre turquesa 9,4:1; blanco sobre coral 4,8:1; coral sobre crema 4,6:1.
  tema: {
    portada: "#A6E6DE",      // turquesa cielo, el de la tarta de La Bella
    fondo: "#FFFAF3",
    tono: "#E2F6F2",
    superficie: "#FFFFFF",
    tinta: "#0B3443",
    suave: "#3F5F69",
    primario: "#0B3443",     // petróleo
    sobrePrimario: "#FFFAF3",
    acento: "#CF3F1F",       // coral
    sobreAcento: "#FFFFFF",
    dorado: "#F2B233",
    oscuro: "#0B3443",
    sobreOscuro: "#F1FBF9",
    radio: "20px"
  },
  tipografias: {
    titulos: { familia: "Fraunces", google: "Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..700", peso: 400, espaciado: "-0.015em" },
    texto:   { familia: "Hanken Grotesk", google: "Hanken+Grotesk:wght@400..700" },
    acento:  { familia: "Dancing Script", google: "Dancing+Script:wght@500..700", respaldo: "cursive" }
  },

  // ---------- 1. Portada ----------
  portada: {
    titulo: "Tartas que\n*cuentan historias*",
    subtitulo: "Repostería creativa por encargo en Las Torres de Cotillas.\nCada detalle, hecho a mano por Isa.",
    boton: "Encarga tu tarta",
    foto: "img/p-bella.webp",
    fotoAlt: "Tarta de cinco pisos de La Bella y la Bestia con una rosa iluminada",
    video: "img/v-bella.mp4",
    videoDesde: 38,
    videoHasta: 55,
    pegatinas: [
      { src: "img/gotica-rosas.webp", alt: "Tarta negra de dos pisos con rosas rojas de pasta" },
      { src: "img/caperucita.webp", alt: "Tarta de Caperucita con figura modelada a mano y un árbol" }
    ],
    sello: "Fisio y repostera · 223 mil en Instagram · "
  },

  // ---------- 2. Especialidades ----------
  especialidades: {
    titulo: "Todo lo que\nsale del obrador",
    intro: "Ideas para empezar.\nToca la flecha y tu pedido arranca con esa opción.",
    items: [
      { nombre: "Tartas con fondant", frase: "Figuras modeladas a mano y escenas completas, con el personaje que quieras.", foto: "img/dino-sergio.webp", alt: "Tarta de dos pisos con dinosaurios modelados y el nombre «Sergio»", elige: { producto: "fondant" } },
      { nombre: "Tartas sin fondant", frase: "Crema, manga y lazos, para quien prefiere lo clásico.", foto: "img/corazon.webp", alt: "Tarta de corazón en crema con lazos granate y «thirty»", elige: { producto: "sinfondant" } },
      { nombre: "Bodas y celebraciones", frase: "Varios pisos, flores y diseño a tu medida para el día grande.", foto: "img/gotica-rosas.webp", alt: "Tarta negra de dos pisos con rosas rojas", elige: { producto: "fondant" } },
      { nombre: "Minitartas", frase: "Del tamaño justo para un detalle o un cumplemés.", foto: "img/vaca.webp", alt: "Tarta pequeña con cara de vaca y el nombre «Laura»", elige: { producto: "minitarta" } },
      { nombre: "Cupcakes", frase: "A juego con tu fiesta, uno a uno.", foto: "img/p-cupcakes.webp", alt: "Caja de cupcakes de Blancanieves con manzanas y castillos", elige: { producto: "cupcakes" } },
      { nombre: "Figuras", frase: "Solo la figura, para rematar tu propia tarta.", foto: "img/dino-bronto.webp", alt: "Figura de dinosaurio modelada junto a un número uno", elige: { producto: "figuras" } }
    ]
  },

  // ---------- 3. La tarta por dentro ----------
  porDentro: {
    titulo: "Bonita por fuera,\nrica por dentro",
    intro: "Cuatro capas, y en todas decides tú.",
    capas: [
      { nombre: "Bizcocho", texto: "Chocolate, vainilla, red velvet o carrot cake: tú eliges la base.", color: "#7A4B35" },
      { nombre: "Relleno", texto: "Kinder, Oreo, Nutella, queso o crema de queso, según el sabor.", color: "#A8486A" },
      { nombre: "Cobertura", texto: "Fondant para figuras y escenas, o crema a la manga si lo prefieres sin fondant.", color: "#F6E9DC" },
      { nombre: "Decoración", texto: "Figuras, flores, nombres y detalles modelados uno a uno.", color: "#6FC9C0" }
    ],
    boton: "Ahora, ármala tú"
  },

  // ---------- 4. Arma tu pedido ----------
  armador: {
    titulo: "Arma tu\npedido",
    intro: "Elige paso a paso.\nAl final se abre WhatsApp con el pedido ya escrito: solo tienes que enviarlo.",
    antelacionDias: null,               // CONFIRMAR: no publica la antelación mínima
    fechasCerradas: [],
    textos: {
      sinPrecio: "Te confirmo el presupuesto por WhatsApp",
      aviso: "El pedido queda confirmado cuando te responda por WhatsApp. Si tienes una foto de referencia, mándala en ese mismo chat.",
      saludo: "¡Hola Isa! Quiero hacer un encargo:"
    },
    pasos: [
      {
        id: "producto", etiqueta: "Producto", titulo: "¿Qué te preparo?", tipo: "unica", obligatorio: true,
        opciones: [
          { id: "fondant", nombre: "Tarta con fondant", corto: "tarta con fondant", detalle: "Con figuras y escenas modeladas." },
          { id: "sinfondant", nombre: "Tarta sin fondant", corto: "tarta sin fondant", detalle: "Crema, manga y lazos." },
          { id: "minitarta", nombre: "Minitarta", corto: "minitarta", detalle: "Para un detalle o cumplemés.", saltar: ["tamano"] },
          { id: "cupcakes", nombre: "Cupcakes", corto: "cupcakes", detalle: "Decorados a juego.", saltar: ["sabor"] },
          { id: "galletas", nombre: "Galletas", corto: "galletas", detalle: "Decoradas.", saltar: ["sabor"] },
          { id: "figuras", nombre: "Figuras", corto: "figuras", detalle: "Solo la figura.", saltar: ["sabor", "alergias"] }
        ]
      },
      {
        // Cantidades orientativas: no publica tamaños. CONFIRMAR
        id: "tamano", etiqueta: "Tamaño", titulo: "¿Para cuántos?", tipo: "unica", obligatorio: true,
        ayuda: "Si dudas, elige lo más cercano y lo ajustamos por WhatsApp.",
        opciones: [
          { id: "r10", nombre: "Unas 10 raciones", corto: "10 raciones", solo: ["fondant", "sinfondant"] },
          { id: "r15", nombre: "Unas 15 raciones", corto: "15 raciones", solo: ["fondant", "sinfondant"] },
          { id: "r25", nombre: "Unas 25 raciones", corto: "25 raciones", solo: ["fondant", "sinfondant"] },
          { id: "r40", nombre: "40 raciones o más", corto: "40 raciones o más", solo: ["fondant", "sinfondant"] },
          { id: "u6", nombre: "Unas 6 unidades", corto: "6 unidades", solo: ["cupcakes", "galletas"] },
          { id: "u12", nombre: "Unas 12 unidades", corto: "12 unidades", solo: ["cupcakes", "galletas"] },
          { id: "u24", nombre: "24 unidades o más", corto: "24 unidades o más", solo: ["cupcakes", "galletas"] },
          { id: "f1", nombre: "Una figura", corto: "una figura", solo: ["figuras"] },
          { id: "f2", nombre: "Dos o tres figuras", corto: "dos o tres figuras", solo: ["figuras"] },
          { id: "f4", nombre: "Más de tres figuras", corto: "más de tres figuras", solo: ["figuras"] }
        ]
      },
      {
        // Sabores y rellenos de su destacada de Instagram
        id: "sabor", etiqueta: "Sabor", titulo: "¿Qué sabor y relleno?", tipo: "unica", obligatorio: true, capa: "bizcocho",
        ayuda: "Si buscas otra combinación, cuéntamela en el paso de tu idea.",
        opciones: [
          { id: "chocokinder", nombre: "Chocolate y Kinder", corto: "chocolate y Kinder", color: "#8A5433" },
          { id: "chocooreo", nombre: "Chocolate y Oreo", corto: "chocolate y Oreo", color: "#4A3A38" },
          { id: "chocoqueso", nombre: "Chocolate y queso", corto: "chocolate y queso", color: "#7A4B35" },
          { id: "chocnutella", nombre: "Chocolate y Nutella", corto: "chocolate y Nutella", color: "#5C3321" },
          { id: "redvelvet", nombre: "Red Velvet", corto: "red velvet", color: "#A52A3A" },
          { id: "carrot", nombre: "Carrot cake", corto: "carrot cake", color: "#D98B45" },
          { id: "vainillaqueso", nombre: "Vainilla y crema de queso", corto: "vainilla y crema de queso", color: "#F1D9A6" }
        ]
      },
      {
        id: "idea", etiqueta: "Tu idea", titulo: "¿Cómo la imaginas?", tipo: "texto", obligatorio: true, max: 500,
        ayuda: "Temática, personajes, colores, nombre y edad. Cuanto más detalle, mejor.",
        placeholder: "Por ejemplo: de dinosaurios, para Sergio, que cumple 1 año, en tonos verdes"
      },
      {
        id: "alergias", etiqueta: "Alergias", titulo: "¿Alguna alergia o algo que deba saber?", tipo: "texto", max: 300,
        placeholder: "Por ejemplo: alergia a los frutos secos"
      },
      {
        id: "fecha", etiqueta: "Fecha", titulo: "¿Para qué día la necesitas?", tipo: "fecha", obligatorio: true,
        nota: "Si tu fecha está cerca, escríbeme igualmente y te digo si llego."
      },
      {
        id: "entrega", etiqueta: "Recogida", titulo: "Recogida y tu nombre", tipo: "unica", obligatorio: true, porDefecto: "recogida",
        opciones: [
          { id: "recogida", nombre: "Recogida en la tienda", corto: "recogida", detalle: "Calle Dalí, 8 · Las Torres de Cotillas" }
        ],
        campos: [{ id: "nombre", etiqueta: "Tu nombre", placeholder: "Nombre y apellido", obligatorio: true, autocompletar: "name", max: 60 }]
      }
    ],
    mensaje: {
      lineas: [
        { etiqueta: "Producto", de: ["producto"] },
        { etiqueta: "Tamaño", de: ["tamano"] },
        { etiqueta: "Sabor", de: ["sabor"] },
        { etiqueta: "Mi idea", de: ["idea"] },
        { etiqueta: "Alergias o notas", de: ["alergias"], vacio: "ninguna" },
        { etiqueta: "Fecha", de: ["fecha", "entrega"] },
        { etiqueta: "Nombre", de: ["entrega.nombre"] }
      ]
    }
  },

  // ---------- 5. Galería ----------
  // `desde`–`hasta` (segundos): tramo donde se ve la tarta. Portada y rejilla reproducen solo ese tramo;
  // el visor ampliado, el vídeo entero desde 0.
  galeria: {
    titulo: "Galería\nobras que\nse comen",
    intro: "Cada una empezó con una idea.\nToca la que quieras para verla en grande.",
    visibles: 9,
    botonMas: "Ver más tartas",
    items: [
      { video: "img/v-arcoiris.mp4", poster: "img/p-arcoiris.webp", desde: 34, hasta: 47, alt: "Tarta de cuatro pisos de unicornios y arcoíris" },
      { video: "img/v-hada.mp4", poster: "img/p-hada.webp", desde: 27, hasta: 35, alt: "Tarta de dos pisos con un hada y una puerta de bosque, para Sofía" },
      { video: "img/v-buzz.mp4", poster: "img/p-buzz.webp", desde: 20, hasta: 32, alt: "Tarta de Toy Story con Buzz, Woody y Perdigón" },
      { video: "img/v-spiderman.mp4", poster: "img/p-spiderman.webp", desde: 37, hasta: 45, alt: "Tarta de Spider-Man con edificios y el nombre «Carlos»" },
      { src: "img/gotica-rosas.webp", alt: "Tarta negra con rosas rojas" },
      { src: "img/emma.webp", alt: "Tarta morada de Rapunzel con trenza de flores, mariposas y el nombre «Emma»" },
      { src: "img/ferrari.webp", alt: "Tarta roja con un coche de carreras y banderas" },
      { video: "img/v-woody.mp4", poster: "img/p-woody.webp", desde: 17, hasta: 28, alt: "Tarta de Woody y Rex para Gonzalo" },
      { src: "img/mulan.webp", alt: "Tarta rosa de Mulán con flores de cerezo" },
      { src: "img/caperucita.webp", alt: "Tarta de Caperucita Roja en el bosque" },
      { video: "img/v-unicornio.mp4", poster: "img/p-unicornio.webp", desde: 19, hasta: 28, alt: "Tarta rosa con un unicornio y un arcoíris, para Jimena" },
      { video: "img/v-camion.mp4", poster: "img/p-camion.webp", desde: 0, hasta: 15, alt: "Tarta con forma de camión" },
      { src: "img/viajes.webp", alt: "Tarta azul de viajes y libros para Sofía, que cumple 18" },
      { src: "img/pua.webp", alt: "Tarta rosa con Pua, el cerdito de Vaiana" },
      { src: "img/leon.webp", alt: "Tarta de la selva con león y mono, para Antonio" },
      { src: "img/sirena.webp", alt: "Tarta azul de sirenas con colas moradas, con un nombre en el frente" },
      { src: "img/bob-esponja.webp", alt: "Tarta de Bob Esponja y sus amigos" },
      { src: "img/granja.webp", alt: "Tarta amarilla de granja, para Sofía" },
      { src: "img/coche-pedro.webp", alt: "Tarta de carreras para Pedro, que cumple 4" },
      { src: "img/cars.webp", alt: "Tarta de Rayo McQueen para Arturo" },
      { src: "img/moto.webp", alt: "Tarta de motocross con banderas, para Azael" },
      { src: "img/dino-gloria.webp", alt: "Tarta con un dinosaurio, para Gloria" },
      { src: "img/woody-botas.webp", alt: "Tarta de vaquero con el número 1" },
      { src: "img/basket.webp", alt: "Tarta con aro de baloncesto y «13 años y sigo sin tocar el aro»" }
    ]
  },

  // ---------- 6. Cómo encargar ----------
  comoEncargar: {
    titulo: "Cómo\nencargar",
    intro: "De tu idea a la mesa, en tres pasos.",
    pasos: [
      { titulo: "Eliges", texto: "Arma tu pedido aquí: qué quieres, para cuántos, sabor y fecha.", foto: "img/dino-triceratops.webp", alt: "Figura de triceratops modelada a mano" },
      { titulo: "Me escribes", texto: "El pedido llega a mi WhatsApp ya escrito. Si tienes una foto o un dibujo, mándalo en el mismo chat.", foto: "img/caperucita-detalle.webp", alt: "Detalle de Caperucita modelada" },
      { titulo: "Recoges", texto: "Te confirmo precio y fecha, y vienes a por ella a la tienda.", foto: "img/p-camion.webp", alt: "Tarta con forma de camión sobre su base" }
    ],
    boton: "Empieza tu pedido"
  },

  // ---------- 7. Opiniones ----------
  // Reseñas textuales de su ficha de Google, recortadas con «…». No reescribir.
  resenas: {
    titulo: "Opiniones\nde quienes\nya repiten",
    intro: "Reseñas de Google.",
    items: [
      { autor: "Julieth Martínez", texto: "Isabel, de TartaIsa, fue la responsable de nuestra tarta de boda y cumplió con creces nuestras expectativas!! Desde el principio nos orientó muy bien, tanto en las combinaciones de sabores como en el estilo de la tarta…" },
      { autor: "Bárbara", texto: "Muy contenta con mi tarta de cumpleaños. Captó la idea a la perfección: quedó preciosa por fuera y buenísima por dentro (la tarta era de chocolate con relleno de oreo). Se nota el cariño que le pone al trabajo. … ¡Sin duda repetiré!" },
      { autor: "Jose Ubeda", texto: "Encantado con el trato, la comunicación y el servicio. Las tartas, además de ser auténticas obras de arte, están deliciosas. Se nota el cariño y la dedicación en cada detalle." },
      { autor: "Paula San", texto: "Encargamos la tarta del primer cumple de mi hijo inspirada en la Casa de Mickey Mouse y fue un éxito! Super realista y bonita, pero además riquísima! Gracias Isa" }
    ]
  },

  // ---------- 8. Preguntas ----------
  preguntas: {
    titulo: "Preguntas\nantes de encargar",
    intro: "¿Te queda otra duda?\nEscríbeme por WhatsApp.",
    items: [
      { pregunta: "¿Haces tartas sin fondant?", respuesta: "Sí. En el primer paso del pedido elige «Tarta sin fondant» y cuéntame el estilo que te gusta." },
      { pregunta: "¿Qué sabores hay?", respuesta: "Chocolate y Kinder, chocolate y Oreo, chocolate y queso, chocolate y Nutella, red velvet, carrot cake y vainilla con crema de queso. Si quieres otra combinación, pregúntame." },
      { pregunta: "¿Puedo pedir solo las figuras?", respuesta: "Sí, también vendo figuras sueltas, además de minitartas, cupcakes y galletas." },
      { pregunta: "¿Puedo mandarte un dibujo o una foto?", respuesta: "Claro. Envíalo por WhatsApp y parto de ahí para diseñar tu tarta." },
      { pregunta: "¿Dónde se recoge?", respuesta: "En la tienda y obrador de la Calle Dalí, 8, bajo, en Las Torres de Cotillas." }
    ]
  },

  // ---------- Horario ----------
  horario: [
    { texto: "Lunes a viernes", horas: "9:30 – 13:30", dias: [1, 2, 3, 4, 5], tramos: [["09:30", "13:30"]] },
    { texto: "Sábado", horas: "11:00 – 12:30", dias: [6], tramos: [["11:00", "12:30"]] },
    { texto: "Domingo", horas: "Cerrado", dias: [0], tramos: [] }
  ],

  // ---------- 10. Cierre y pie ----------
  cierre: {
    titulo: "¿Tienes\nuna idea?",
    texto: "Cuéntamela.\nYo la convierto en tarta.",
    boton: "Encarga tu tarta",
    botonWhatsapp: "Pregúntame por WhatsApp"
  },
  cinta: ["Tartas personalizadas", "Fondant", "Sin fondant", "Figuras", "Cupcakes", "Galletas", "Minitartas", "Las Torres de Cotillas"],

  credito: { texto: "", url: "" }
};
