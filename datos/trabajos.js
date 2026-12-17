/* =====================================================================
   TRABAJOS DEL PORTFOLIO
   Este es el único archivo que hay que tocar para añadir un trabajo.

   CÓMO AÑADIR UNO
   1. Copia el bloque de la plantilla, desde la llave { hasta },
   2. Pégalo justo debajo de la línea  const TRABAJOS = [
   3. Rellénalo. Lo que no tengas, déjalo vacío: "" (la web no lo enseña).
   4. Guarda y recarga la página. El orden por fecha y los filtros salen solos.

   PLANTILLA

  {
    titulo: "",
    fecha: "2027-01-15",
    curso: "1.º de DAW",
    tipo: "Práctica",
    asignatura: "Programación",
    etiqueta: "Versión de clase",
    queHace: "",
    queAprendi: "",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    demo: "",
    codigo: "",
    clip: "",
    imagen: "",
    descripcionImagen: "",
    destacado: false,
    versiones: [],
  },

   QUÉ VA EN CADA CAMPO
   titulo             Nombre del trabajo.
   fecha              "AAAA-MM-DD". Si no sabes el día, vale "AAAA-MM".
   curso              Siempre escrito igual: "1.º de DAW" o "2.º de DAW".
   tipo               "Práctica" o "Proyecto personal".
   asignatura         "Programación", "Lenguaje de Marcas"... En un proyecto personal, "".
   etiqueta           "Versión de clase", "Apoyado con IA" o "Dirigido con IA".
   queHace            2 frases como máximo.
   queAprendi         1 frase.
   tecnologias        Lista. Escríbelas siempre igual, porque con ellas se hace el filtro.
   demo               Dirección de la web funcionando.
   codigo             Dirección del código en GitHub.
   clip               "clips/nombre.mp4": sin sonido, 5-8 segundos, 1,5 MB como máximo.
   imagen             "img/nombre.jpg": se ve mientras carga el clip o si el clip falla.
   descripcionImagen  Qué se ve en la imagen, para quien no puede verla.
   destacado          true o false. Como máximo 3 trabajos con true.
   versiones          Otras versiones del mismo trabajo (ver más abajo).

   CAMPOS OPCIONALES
   estado             "En desarrollo", "En fase final"... Se ve junto a la etiqueta.
   textoDemo          Cambia el texto del enlace "Ver funcionando".
   problema, queDecidi, queCambie    Solo se ven en los destacados.

   TRABAJO CON VERSIÓN DE CLASE Y VERSIÓN CON IA
   Los campos de arriba son la versión de clase. La otra va en "versiones",
   y solo necesita lo que sea distinto:

    versiones: [
      {
        nombre: "Con IA",
        etiqueta: "Dirigido con IA",
        cambio: "Una frase sobre qué cambió.",
        demo: "",
        codigo: "",
        clip: "",
        imagen: "",
      },
    ],

   SI ALGO NO SE VE
   Casi siempre falta una coma o unas comillas. Pulsa F12 y mira la
   pestaña "Consola": dice en qué línea está el error.
   ===================================================================== */

const TRABAJOS = [
  // ---------- Diciembre de 2026 ----------

  {
    titulo: "Candela y el Corazón de Granada",
    fecha: "2026-12",
    curso: "1.º de DAW",
    tipo: "Proyecto personal",
    asignatura: "",
    etiqueta: "Dirigido con IA",
    estado: "En fase final",
    queHace:
      "Aventura gráfica para navegador en una Granada steampunk, con 9 puzles y dos finales.",
    problema:
      "Quería llevar un ejercicio de clase más lejos: de adivinar una combinación a investigar, hablar con personajes y resolver acertijos.",
    queDecidi:
      "La historia, los puzles, el arte y la música. También que cada pista importe para llegar al final bueno.",
    queCambie: "",
    queAprendi: "",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    demo: "",
    codigo: "",
    clip: "",
    imagen: "img/candela-plaza-nueva.jpg",
    descripcionImagen:
      "Plaza Nueva en el juego, con la fuente y la Alhambra al fondo",
    destacado: true,
    versiones: [],
  },

  {
    titulo: "El Panteón",
    fecha: "2026-11",
    curso: "1.º de DAW",
    tipo: "Proyecto personal",
    asignatura: "",
    etiqueta: "Dirigido con IA",
    queHace:
      "Mi equipo de agentes para Claude Code: Atenea dirige y seis agentes diseñan, programan, revisan, prueban, investigan y proponen mejoras.",
    problema:
      "Trabajaba pasando resúmenes a mano entre el chat y Claude Code, y gastaba más uso del necesario.",
    queDecidi:
      "Que Atenea planifique pero no escriba código, y que ninguna etapa avance sin mi visto bueno.",
    queCambie:
      "Tras un proyecto lento y caro añadí a Deméter, que al terminar cada trabajo propone mejoras reales para la versión siguiente.",
    queAprendi: "",
    tecnologias: ["Claude Code", "Markdown"],
    demo: "#como-trabajo",
    textoDemo: "Cómo funciona",
    codigo: "",
    clip: "",
    imagen: "img/el-panteon.svg",
    descripcionImagen:
      "Esquema del equipo: Atenea dirige a Apolo, Hefesto, Argos, Artemisa, Hermes y Deméter",
    destacado: true,
    versiones: [],
  },

  {
    titulo: "Panel de tareas",
    fecha: "2026-12",
    curso: "1.º de DAW",
    tipo: "Proyecto personal",
    asignatura: "",
    etiqueta: "Dirigido con IA",
    queHace:
      "Clase, proyectos y casa en un solo sitio. Lee el Excel compartido de clase y las entregas de Canvas.",
    problema:
      "Las tareas de clase estaban repartidas entre un Excel compartido y el campus, y las mías en otro sitio.",
    queDecidi:
      "Separar los datos de las páginas, para poder cambiar de dónde vienen sin rehacerlas.",
    queCambie:
      "Al principio quería escribir también en el Excel; al final decidí que el panel solo lo lea.",
    queAprendi: "",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    demo: "",
    codigo: "",
    clip: "",
    imagen: "img/panel-de-tareas.jpg",
    descripcionImagen:
      "Página Hoy del panel, con las tareas del día y el calendario",
    destacado: true,
    versiones: [],
  },

  {
    titulo: "Abre la caja fuerte",
    fecha: "2026-12",
    curso: "1.º de DAW",
    tipo: "Práctica",
    asignatura: "Programación",
    etiqueta: "Apoyado con IA",
    queHace:
      "Adivina una combinación al azar en cinco intentos, con historial y ruedas giratorias.",
    queAprendi: "",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    demo: "",
    codigo: "",
    clip: "",
    imagen: "img/caja-fuerte.svg",
    descripcionImagen: "Caja fuerte de la práctica con la combinación 3 0 5",
    destacado: false,
    versiones: [
      {
        nombre: "Con IA",
        etiqueta: "Dirigido con IA",
        cambio:
          "Pasa a ser El Sello del Archimago: la misma idea con anillos de runas, pistas escondidas y hechizos.",
        demo: "",
        codigo: "",
        clip: "",
        imagen: "img/sello-del-archimago.jpg",
        descripcionImagen:
          "Estudio del archimago con un sello de piedra en la pared",
      },
    ],
  },

  {
    titulo: "Escaño 351",
    fecha: "2026-12",
    curso: "1.º de DAW",
    tipo: "Proyecto personal",
    asignatura: "",
    etiqueta: "Dirigido con IA",
    queHace:
      "Compara tus respuestas con votaciones reales del Congreso. Una prueba automática vigila que sea neutral.",
    queAprendi: "",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    demo: "https://leugim797.github.io/Esca-o-351/",
    codigo: "https://github.com/leugim797/Esca-o-351",
    clip: "",
    imagen: "",
    descripcionImagen: "",
    destacado: false,
    versiones: [],
  },

  // ---------- Noviembre de 2026 ----------

  {
    titulo: "Clepsidra",
    fecha: "2026-11",
    curso: "1.º de DAW",
    tipo: "Proyecto personal",
    asignatura: "",
    etiqueta: "Dirigido con IA",
    queHace:
      "Temporizador de estudio con resumen semanal. Fue el primer proyecto en el que probé mi propio método de diseño.",
    queAprendi: "",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    demo: "",
    codigo: "",
    clip: "",
    imagen: "",
    descripcionImagen: "",
    destacado: false,
    versiones: [],
  },

  {
    titulo: "Alea Iacta Est",
    fecha: "2026-11",
    curso: "1.º de DAW",
    tipo: "Proyecto personal",
    asignatura: "",
    etiqueta: "Dirigido con IA",
    queHace:
      "Tragaperras para sortear quién presenta en clase, con notas que se pueden exportar.",
    queAprendi: "",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    demo: "",
    codigo: "",
    clip: "",
    imagen: "",
    descripcionImagen: "",
    destacado: false,
    versiones: [],
  },

  {
    titulo: "Calculadora de habilidad",
    fecha: "2026-11",
    curso: "1.º de DAW",
    tipo: "Práctica",
    asignatura: "Programación",
    etiqueta: "Versión de clase",
    queHace:
      "Media y media ponderada de tus puntuaciones en videojuegos, con validación y tabla de resultados.",
    queAprendi: "",
    tecnologias: ["HTML", "JavaScript"],
    demo: "",
    codigo: "",
    clip: "",
    imagen: "",
    descripcionImagen: "",
    destacado: false,
    versiones: [
      {
        nombre: "Con IA",
        etiqueta: "Dirigido con IA",
        cambio: "La misma práctica, rehecha con IA.",
        demo: "",
        codigo: "",
        clip: "",
        imagen: "",
      },
    ],
  },

  {
    titulo: "Aventura en la mansión",
    fecha: "2026-11",
    curso: "1.º de DAW",
    tipo: "Práctica",
    asignatura: "Lenguaje de Marcas",
    etiqueta: "Apoyado con IA",
    queHace:
      "Historia de vampiros en la que tú eliges, con 31 páginas y 9 finales.",
    queAprendi: "",
    tecnologias: ["HTML"],
    demo: "",
    codigo: "",
    clip: "",
    imagen: "",
    descripcionImagen: "",
    destacado: false,
    versiones: [
      {
        nombre: "Con IA",
        etiqueta: "Dirigido con IA",
        cambio: "La aventura, con ilustraciones que generé en Gemini.",
        demo: "",
        codigo: "",
        clip: "",
        imagen: "",
      },
    ],
  },

  {
    titulo: "Sistema Solar 3D",
    fecha: "2026-11",
    curso: "1.º de DAW",
    tipo: "Proyecto personal",
    asignatura: "",
    etiqueta: "Dirigido con IA",
    queHace:
      "Maqueta interactiva con fichas de datos de NASA y ESA. Pensada solo para ordenador.",
    queAprendi: "",
    tecnologias: ["HTML", "CSS", "JavaScript", "Three.js"],
    demo: "",
    codigo: "",
    clip: "",
    imagen: "",
    descripcionImagen: "",
    destacado: false,
    versiones: [],
  },

  {
    titulo: "Mapa sensible",
    fecha: "2026-11",
    curso: "1.º de DAW",
    tipo: "Práctica",
    asignatura: "Lenguaje de Marcas",
    etiqueta: "Versión de clase",
    queHace:
      "Un piso de estudiantes convertido en reino de fantasía: mapa de 5 zonas con formulario.",
    queAprendi: "",
    tecnologias: ["HTML", "CSS"],
    demo: "",
    codigo: "",
    clip: "",
    imagen: "",
    descripcionImagen: "",
    destacado: false,
    versiones: [
      {
        nombre: "Con IA",
        etiqueta: "Dirigido con IA",
        cambio: "La misma práctica, rehecha con IA.",
        demo: "",
        codigo: "",
        clip: "",
        imagen: "",
      },
    ],
  },

  {
    titulo: "Signos del Zodiaco",
    fecha: "2026-11",
    curso: "1.º de DAW",
    tipo: "Práctica",
    asignatura: "Programación",
    etiqueta: "Versión de clase",
    queHace: "Ficha de cada signo con su imagen, sus rasgos y su descripción.",
    queAprendi: "",
    tecnologias: ["HTML", "JavaScript"],
    demo: "",
    codigo: "",
    clip: "",
    imagen: "",
    descripcionImagen: "",
    destacado: false,
    versiones: [
      {
        nombre: "Con IA",
        etiqueta: "Dirigido con IA",
        cambio: "La misma práctica, rehecha con IA.",
        demo: "",
        codigo: "",
        clip: "",
        imagen: "",
      },
    ],
  },

  // ---------- Octubre de 2026 ----------

  {
    titulo: "Agenda del congreso de IA",
    fecha: "2026-10",
    curso: "1.º de DAW",
    tipo: "Proyecto personal",
    asignatura: "",
    etiqueta: "Dirigido con IA",
    queHace:
      "Rediseño no oficial de la agenda del IV Congreso de IA de Andalucía.",
    queAprendi: "",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    demo: "",
    codigo: "",
    clip: "",
    imagen: "",
    descripcionImagen: "",
    destacado: false,
    versiones: [],
  },

  {
    titulo: "Catálogo de Stardew Valley",
    fecha: "2026-10",
    curso: "1.º de DAW",
    tipo: "Práctica",
    asignatura: "Lenguaje de Marcas",
    etiqueta: "Apoyado con IA",
    queHace:
      "Doce cultivos repartidos en varias páginas, con mapa de imagen y pixel art propio.",
    queAprendi: "",
    tecnologias: ["HTML"],
    demo: "",
    codigo: "",
    clip: "",
    imagen: "",
    descripcionImagen: "",
    destacado: false,
    versiones: [
      {
        nombre: "Con IA",
        etiqueta: "Dirigido con IA",
        cambio: "Un catálogo nuevo, hecho desde cero con IA.",
        demo: "",
        codigo: "",
        clip: "",
        imagen: "",
      },
    ],
  },

  {
    titulo: "Áreas de figuras planas",
    fecha: "2026-10",
    curso: "1.º de DAW",
    tipo: "Práctica",
    asignatura: "Programación",
    etiqueta: "Versión de clase",
    queHace:
      "Mi primera práctica de Programación: calcula el área de nueve figuras con funciones y formularios.",
    queAprendi: "",
    tecnologias: ["HTML", "JavaScript"],
    demo: "",
    codigo: "",
    clip: "",
    imagen: "",
    descripcionImagen: "",
    destacado: false,
    versiones: [],
  },
];

/* =====================================================================
   DE PRÁCTICA A JUEGO
   Los tres pasos de esa sección, en orden. El número lo pone la web.
   ===================================================================== */

const EVOLUCION = [
  {
    titulo: "Abre la caja fuerte",
    fecha: "2026-12",
    texto: "El ejercicio: adivinar una combinación en cinco intentos.",
    etiqueta: "Apoyado con IA",
    clip: "",
    imagen: "img/caja-fuerte.svg",
    descripcionImagen: "Caja fuerte de la práctica de clase",
  },
  {
    titulo: "El Sello del Archimago",
    fecha: "2026-12",
    texto: "La misma idea con anillos de runas, pistas escondidas y hechizos.",
    etiqueta: "Dirigido con IA",
    clip: "",
    imagen: "img/sello-del-archimago.jpg",
    descripcionImagen:
      "Estudio del archimago con un sello de piedra en la pared",
  },
  {
    titulo: "Candela",
    fecha: "2026-12",
    texto: "Una aventura completa, con personajes, música y vídeos.",
    etiqueta: "Dirigido con IA",
    clip: "",
    imagen: "img/candela-portada.jpg",
    descripcionImagen: "Candela mira la Alhambra steampunk desde un mirador",
  },
];
