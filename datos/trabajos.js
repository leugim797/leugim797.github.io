/* =====================================================================
   Datos del portfolio. La web se genera a partir de este archivo.

   TRABAJOS    Proyectos y prácticas. Los campos vacíos no se muestran.
               "versiones" guarda otras versiones del mismo trabajo, solo
               con los campos que cambian respecto a la principal.
   EVOLUCION   Los pasos de la sección "De práctica a juego".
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
      "Aventura gráfica para navegador en una Granada steampunk, con 9 puzles y dos finales. Se juega en ordenador.",
    problema:
      "Quería llevar un ejercicio de clase más lejos: de adivinar una combinación a investigar, hablar con personajes y resolver acertijos.",
    queDecidi:
      "La historia, los puzles, el arte y la música. También que cada pista importe para llegar al final bueno.",
    queCambie:
      "Como ya sabía las respuestas, no podía juzgar la dificultad. Se lo di a probar a otras personas, vi qué pasaban por alto y lo resalté.",
    queAprendi: "",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    demo: "https://leugim797.github.io/candela-corazon-granada/",
    codigo: "https://github.com/leugim797/candela-corazon-granada",
    clip: "",
    imagen: "img/candela-personajes.jpg",
    descripcionImagen:
      "Plaza Nueva en el juego: una vendedora, un orador en el escenario rodeado de gente y un guardia junto a la farola",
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
      "El agente que programa se quedaba a medias en 14 de 32 encargos, casi siempre esperando pruebas largas. Las pasé a segundo plano y, en un proyecto posterior, dejó de ocurrir desde la primera etapa.",
    queAprendi: "",
    tecnologias: ["Claude Code", "Markdown"],
    demo: "#como-trabajo",
    textoDemo: "Cómo funciona",
    codigo: "https://github.com/leugim797/panteon",
    clip: "",
    imagen: "img/panteon-equipo.webp",
    descripcionImagen:
      "Flujo de trabajo: yo defino, apruebo y reviso; Atenea reparte el trabajo entre Apolo, Hefesto, Argos, Artemisa y Hermes; Deméter propone mejoras para la versión siguiente",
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
      "Clase, proyectos y casa en un solo sitio. Lee el Excel compartido de clase y las entregas de Canvas. Lo uso a diario para organizarme y, como delegado, para avisar a la clase de entregas, prácticas y exámenes.",
    problema:
      "Las tareas de clase estaban repartidas entre un Excel compartido y el campus, y las mías en otro sitio.",
    queDecidi:
      "Separar los datos de las páginas, para poder cambiar de dónde vienen sin rehacerlas.",
    queCambie:
      "Quería escribir también en el Excel, pero había que descargarlo, cambiarlo, borrar el original y subir la copia. En un archivo que comparte toda la clase era demasiado riesgo, así que el panel solo lo lee.",
    queAprendi: "",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    demo: "https://leugim797.github.io/panel-de-tareas/?demo",
    codigo: "https://github.com/leugim797/panel-de-tareas",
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
    demo: "https://leugim797.github.io/practicas-daw/caja-fuerte/",
    codigo: "https://github.com/leugim797/practicas-daw/tree/main/caja-fuerte",
    clip: "",
    imagen: "img/caja-fuerte-juego.jpg",
    descripcionImagen: "Caja fuerte con tres ruedas de números, flechas para girarlas y el historial de intentos",
    destacado: false,
    versiones: [
      {
        nombre: "Con IA",
        etiqueta: "Dirigido con IA",
        cambio:
          "Pasa a ser El Sello del Archimago: la misma idea con anillos de runas, pistas escondidas y hechizos.",
        demo: "https://leugim797.github.io/practicas-daw/caja-fuerte/con-ia/",
        codigo: "https://github.com/leugim797/practicas-daw/tree/main/caja-fuerte/con-ia",
        clip: "",
        imagen: "img/sello-puzle.jpg",
        descripcionImagen:
          "El puzle: cinco anillos de runas, las pistas de la última invocación, el maná y las velas que marcan los intentos",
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
    imagen: "img/escano-351.webp",
    descripcionImagen: "Pantalla de inicio: un hemiciclo de puntos con un escaño más en el centro, el tuyo",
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
    demo: "https://leugim797.github.io/clepsidra/",
    codigo: "https://github.com/leugim797/clepsidra",
    clip: "",
    imagen: "img/clepsidra.webp",
    descripcionImagen: "Temporizador en marcha, con una sesión de estudio de Programación",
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
    imagen: "img/alea-iacta-est.webp",
    descripcionImagen: "Tragaperras con el número 15 y un nombre inventado, las notas y el orden de presentación",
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
    demo: "https://leugim797.github.io/practicas-daw/calculadora/",
    codigo: "https://github.com/leugim797/practicas-daw/tree/main/calculadora",
    clip: "",
    imagen: "img/calculadora.webp",
    descripcionImagen: "Tabla con tres juegos inventados, su puntuación y su peso",
    destacado: false,
    versiones: [
      {
        nombre: "Con IA",
        etiqueta: "Dirigido con IA",
        cambio: "La misma práctica, rehecha con IA.",
        demo: "https://leugim797.github.io/practicas-daw/calculadora/con-ia/",
        codigo: "https://github.com/leugim797/practicas-daw/tree/main/calculadora/con-ia",
        clip: "",
        imagen: "img/calculadora-ia.webp",
        descripcionImagen: "La calculadora como hoja de personaje: retrato, nivel, atributos y logros",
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
    demo: "https://leugim797.github.io/practicas-daw/aventura/",
    codigo: "https://github.com/leugim797/practicas-daw/tree/main/aventura",
    clip: "",
    imagen: "img/aventura.webp",
    descripcionImagen: "El vestíbulo de la mansión, en pixel art",
    destacado: false,
    versiones: [
      {
        nombre: "Con IA",
        etiqueta: "Dirigido con IA",
        cambio: "La aventura, con ilustraciones que generé en Gemini.",
        demo: "https://leugim797.github.io/practicas-daw/aventura/con-ia/",
        codigo: "https://github.com/leugim797/practicas-daw/tree/main/aventura/con-ia",
        clip: "",
        imagen: "img/aventura-ia.webp",
        descripcionImagen: "El vestíbulo de la mansión, ilustrado, con las opciones para seguir la historia",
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
    imagen: "img/sistema-solar.webp",
    descripcionImagen: "El Sol, los planetas y el cinturón de asteroides en 3D, con el menú de planetas",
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
    demo: "https://leugim797.github.io/practicas-daw/mapa-sensible/",
    codigo: "https://github.com/leugim797/practicas-daw/tree/main/mapa-sensible",
    clip: "",
    imagen: "img/mapa-sensible.webp",
    descripcionImagen: "Plano de un piso dibujado como mapa de un reino de fantasía",
    destacado: false,
    versiones: [
      {
        nombre: "Con IA",
        etiqueta: "Dirigido con IA",
        cambio: "La misma práctica, rehecha con IA.",
        demo: "https://leugim797.github.io/practicas-daw/mapa-sensible/con-ia/",
        codigo: "https://github.com/leugim797/practicas-daw/tree/main/mapa-sensible/con-ia",
        clip: "",
        imagen: "img/mapa-sensible-ia.webp",
        descripcionImagen: "El mapa del reino con más detalle, junto a un índice de crónicas",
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
    demo: "https://leugim797.github.io/practicas-daw/zodiaco/",
    codigo: "https://github.com/leugim797/practicas-daw/tree/main/zodiaco",
    clip: "",
    imagen: "img/zodiaco.webp",
    descripcionImagen: "Ficha de Leo con su símbolo, sus rasgos y su descripción",
    destacado: false,
    versiones: [
      {
        nombre: "Con IA",
        etiqueta: "Dirigido con IA",
        cambio: "La misma práctica, rehecha con IA.",
        demo: "https://leugim797.github.io/practicas-daw/zodiaco/con-ia/",
        codigo: "https://github.com/leugim797/practicas-daw/tree/main/zodiaco/con-ia",
        clip: "",
        imagen: "img/zodiaco-ia.webp",
        descripcionImagen: "Ficha de Leo como carta, sobre un cielo estrellado",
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
    demo: "https://leugim797.github.io/agenda-congreso-ia/",
    codigo: "https://github.com/leugim797/agenda-congreso-ia",
    clip: "",
    imagen: "img/agenda-congreso.webp",
    descripcionImagen: "Agenda del congreso por salas y horas, con las sesiones elegidas a un lado",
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
    demo: "https://leugim797.github.io/practicas-daw/catalogo/",
    codigo: "https://github.com/leugim797/practicas-daw/tree/main/catalogo",
    clip: "",
    imagen: "img/catalogo.webp",
    descripcionImagen: "Mapa en pixel art con primavera, verano, otoño e isla tropical",
    destacado: false,
    versiones: [
      {
        nombre: "Con IA",
        etiqueta: "Dirigido con IA",
        cambio: "Un catálogo nuevo, hecho desde cero con IA.",
        demo: "https://leugim797.github.io/practicas-daw/catalogo/con-ia/",
        codigo: "https://github.com/leugim797/practicas-daw/tree/main/catalogo/con-ia",
        clip: "",
        imagen: "img/catalogo-ia.webp",
        descripcionImagen: "Mapa de la granja con las cuatro zonas del catálogo",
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
    demo: "https://leugim797.github.io/practicas-daw/areas-figuras/",
    codigo: "https://github.com/leugim797/practicas-daw/tree/main/areas-figuras",
    clip: "",
    imagen: "img/areas-figuras.webp",
    descripcionImagen: "Las nueve figuras con sus medidas, para elegir cuál calcular",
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
    imagen: "img/caja-fuerte-juego.jpg",
    descripcionImagen: "Caja fuerte con tres ruedas de números, flechas para girarlas y el historial de intentos",
  },
  {
    titulo: "El Sello del Archimago",
    fecha: "2026-12",
    texto: "La misma idea con anillos de runas, pistas escondidas y hechizos.",
    etiqueta: "Dirigido con IA",
    clip: "",
    imagen: "img/sello-puzle.jpg",
    descripcionImagen:
      "El puzle: cinco anillos de runas, las pistas de la última invocación, el maná y las velas que marcan los intentos",
  },
  {
    titulo: "Candela",
    fecha: "2026-12",
    texto: "Una aventura completa, con personajes, música y vídeos.",
    etiqueta: "Dirigido con IA",
    clip: "",
    imagen: "img/candela-puzle.jpg",
    descripcionImagen: "Puzle de la farola: engranajes que hay que colocar en el mecanismo",
  },
];
