/* =====================================================================
   Pinta la web a partir de datos/trabajos.js.
   Para añadir trabajos no hace falta tocar este archivo.

   1. Ajustes
   2. Ayudas pequeñas
   3. Imagen y clip
   4. Destacados
   5. De práctica a juego
   6. Tarjetas (con sus versiones)
   7. Filtros
   8. Lista por meses y "Ver más"
   9. Arranque
   ===================================================================== */


/* ---------- 1. Ajustes ---------- */

const TRABAJOS_POR_TANDA = 9;   // cuántos se ven al principio y con cada "Ver más"
const MAXIMO_DESTACADOS = 3;

const MESES = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio",
  "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

// Cada etiqueta de autoría tiene su clase en css/estilos.css
const CLASES_ETIQUETA = {
  "Versión de clase": "etiqueta-clase",
  "Apoyado con IA": "etiqueta-apoyado",
  "Dirigido con IA": "etiqueta-dirigido",
};

// Nombres más naturales para los botones del filtro
const NOMBRES_FILTRO = {
  "Proyecto personal": "Proyectos personales",
  "Práctica": "Otras prácticas",
};

// true si la persona ha pedido menos movimiento en su sistema
const menosMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;


/* ---------- 2. Ayudas pequeñas ---------- */

// Crea un elemento con su clase y su texto. Ejemplo: crear("p", "nota", "Hola")
function crear(nombre, clase, texto) {
  const elemento = document.createElement(nombre);
  if (clase) elemento.className = clase;
  if (texto) elemento.textContent = texto;
  return elemento;
}

// "2026-12-05" o "2026-12"  ->  "Diciembre de 2026"
function mesEnTexto(fecha) {
  const [anio, mes] = String(fecha || "").split("-");
  const nombre = MESES[Number(mes) - 1];
  return nombre ? nombre + " de " + anio : "Sin fecha";
}

// "Lenguaje de Marcas"  ->  "lenguaje-de-marcas" (para direcciones e id)
function simplificar(texto) {
  return texto.normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

// Quita los repetidos y los vacíos de una lista
function sinRepetir(lista) {
  return [...new Set(lista)].filter(Boolean);
}

// Una práctica se filtra por su asignatura; un proyecto personal, por su tipo
function categoriaDe(trabajo) {
  return trabajo.asignatura || trabajo.tipo || "";
}

// Las tecnologías del trabajo y las de todas sus versiones
function tecnologiasDe(trabajo) {
  const lista = [...(trabajo.tecnologias || [])];
  for (const version of trabajo.versiones || []) {
    lista.push(...(version.tecnologias || []));
  }
  return sinRepetir(lista);
}

function crearEtiqueta(texto) {
  return crear("span", "etiqueta " + (CLASES_ETIQUETA[texto] || "etiqueta-clase"), texto);
}

// La etiqueta de autoría y, si lo hay, el estado ("En desarrollo"...)
function crearEtiquetas(trabajo) {
  const grupo = crear("div", "etiquetas");
  if (trabajo.etiqueta) grupo.append(crearEtiqueta(trabajo.etiqueta));
  if (trabajo.estado) grupo.append(crear("span", "etiqueta etiqueta-estado", trabajo.estado));
  return grupo;
}

// Párrafo con un principio en negrita. Si no hay texto, no devuelve nada.
function crearParrafo(negrita, texto) {
  if (!texto) return null;
  const parrafo = crear("p");
  parrafo.append(crear("strong", "", negrita + " "), texto);
  return parrafo;
}

function crearEnlace(texto, direccion, titulo) {
  const enlace = crear("a", "", texto);
  enlace.href = direccion;
  let extra = ": " + titulo;

  // Los enlaces a otra web se abren en otra pestaña, para no perder el portfolio
  if (!direccion.startsWith("#")) {
    enlace.target = "_blank";
    enlace.rel = "noopener";
    extra += " (se abre en otra pestaña)";
  }
  enlace.append(crear("span", "oculto", extra));   // solo para lectores de pantalla
  return enlace;
}

// "Ver funcionando" y "Ver código". El que no exista no aparece.
function crearEnlaces(datos) {
  if (!datos.demo && !datos.codigo) return null;
  const grupo = crear("div", "enlaces");
  if (datos.demo) grupo.append(crearEnlace(datos.textoDemo || "Ver funcionando", datos.demo, datos.titulo));
  if (datos.codigo) grupo.append(crearEnlace("Ver código", datos.codigo, datos.titulo));
  return grupo;
}

// Mete en "padre" solo los hijos que existen (los null se saltan)
function rellenar(padre, hijos) {
  padre.replaceChildren(...hijos.filter(Boolean));
}


/* ---------- 3. Imagen y clip ---------- */

// Avisa cuando un clip se acerca a la pantalla: entonces se descarga y se pone en marcha.
const vigilante = new IntersectionObserver((avisos) => {
  for (const aviso of avisos) {
    const video = aviso.target;
    if (aviso.isIntersecting) {
      if (!video.src) video.src = video.dataset.clip;
      if (video.dataset.pausado !== "si") reproducir(video);
    } else {
      video.pause();
    }
  }
}, { rootMargin: "200px" });

function reproducir(video) {
  // Si el navegador no deja reproducir, se queda la imagen fija
  video.play().catch(() => {});
}

// Devuelve el recuadro con la imagen y, encima, el clip.
// Si falla el clip, queda la imagen. Si no queda nada, el recuadro desaparece.
function crearMedio(datos) {
  if (!datos.imagen && !datos.clip) return null;
  const recuadro = crear("div", "medio");

  function quitar(...elementos) {
    for (const elemento of elementos) elemento.remove();
    if (!recuadro.querySelector("img, video")) recuadro.remove();
  }

  if (datos.imagen) {
    const imagen = crear("img");
    imagen.loading = "lazy";
    imagen.alt = datos.descripcionImagen || "";
    imagen.addEventListener("error", () => quitar(imagen));
    imagen.src = datos.imagen;
    recuadro.append(imagen);
  }

  if (datos.clip) {
    const video = crear("video");
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = "none";
    video.dataset.clip = datos.clip;
    video.dataset.pausado = menosMovimiento ? "si" : "no";
    video.setAttribute("aria-hidden", "true");   // la imagen ya lleva la descripción

    const boton = crear("button", "boton-clip");
    boton.type = "button";
    function actualizarBoton() {
      const parado = video.dataset.pausado === "si";
      boton.textContent = parado ? "Reproducir" : "Pausar";
      boton.setAttribute("aria-label", (parado ? "Reproducir" : "Pausar") + " el clip de " + datos.titulo);
    }
    boton.addEventListener("click", () => {
      if (video.dataset.pausado === "si") {
        video.dataset.pausado = "no";
        reproducir(video);
      } else {
        video.dataset.pausado = "si";
        video.pause();
      }
      actualizarBoton();
    });
    actualizarBoton();

    // El clip y su botón no se ven hasta que el clip está listo
    video.addEventListener("loadeddata", () => recuadro.classList.add("con-clip"));
    video.addEventListener("playing", () => video.classList.add("visible"));
    if (menosMovimiento) video.preload = "metadata";
    video.addEventListener("error", () => quitar(video, boton));

    recuadro.append(video, boton);
    vigilante.observe(video);
  }
  return recuadro;
}


/* ---------- 4. Destacados ---------- */

function idDestacado(trabajo) {
  return "destacado-" + simplificar(trabajo.titulo);
}

function pintarDestacados(destacados) {
  const lista = document.getElementById("lista-destacados");

  for (const trabajo of destacados) {
    const articulo = crear("article", "destacado");
    articulo.id = idDestacado(trabajo);

    const texto = crear("div", "destacado-texto");
    rellenar(texto, [
      crearEtiquetas(trabajo),
      crear("h3", "", trabajo.titulo),
      crear("p", "", trabajo.queHace),
      crearParrafo("El problema:", trabajo.problema),
      crearParrafo("Qué decidí yo:", trabajo.queDecidi),
      crearParrafo("Qué cambié por el camino:", trabajo.queCambie),
      crearParrafo("Qué aprendí:", trabajo.queAprendi),
      crearEnlaces(trabajo),
    ]);

    rellenar(articulo, [crearMedio(trabajo), texto]);
    lista.append(articulo);
  }
  document.getElementById("destacados").hidden = destacados.length === 0;
}


/* ---------- 5. De práctica a juego ---------- */

function pintarEvolucion(pasos) {
  const lista = document.getElementById("lista-evolucion");
  pasos.forEach((paso, posicion) => {
    const elemento = crear("li");
    rellenar(elemento, [
      crearMedio(paso),
      crear("h3", "", (posicion + 1) + ". " + paso.titulo),
      paso.fecha ? crear("p", "fecha", mesEnTexto(paso.fecha)) : null,
      crear("p", "", paso.texto),
      crearEtiquetas(paso),
    ]);
    lista.append(elemento);
  });
  document.getElementById("evolucion").hidden = pasos.length === 0;
}


/* ---------- 6. Tarjetas ---------- */

function crearTarjeta(trabajo, esDestacado) {
  const tarjeta = crear("article", "tarjeta");

  // La primera versión es el propio trabajo. Las demás copian sus datos y
  // cambian solo lo que traen. La demo, el código, el clip y la imagen no se
  // copian, para no enseñar en una versión los de otra.
  const versiones = [{ nombre: "Clase", ...trabajo }];
  for (const version of trabajo.versiones || []) {
    versiones.push({
      ...trabajo, demo: "", codigo: "", clip: "", imagen: "", descripcionImagen: "", queAprendi: "",
      ...version,
    });
  }

  function pintar(elegida) {
    const datos = versiones[elegida];

    let selector = null;
    if (versiones.length > 1) {
      selector = crear("div", "versiones");
      selector.setAttribute("role", "group");
      selector.setAttribute("aria-label", "Versiones de " + trabajo.titulo);
      versiones.forEach((version, posicion) => {
        const boton = crear("button", "", version.nombre || "Versión " + (posicion + 1));
        boton.type = "button";
        boton.setAttribute("aria-pressed", posicion === elegida);
        boton.addEventListener("click", () => {
          pintar(posicion);
          tarjeta.querySelectorAll(".versiones button")[posicion].focus({ preventScroll: true });
        });
        selector.append(boton);
      });
    }

    const cuerpo = crear("div", "tarjeta-cuerpo");
    rellenar(cuerpo, [
      crear("p", "fecha", categoriaDe(trabajo)),
      crear("h4", "", trabajo.titulo),
      selector,
      crear("p", "", datos.cambio || datos.queHace),
      crearParrafo("Qué aprendí:", datos.queAprendi),
      crear("p", "tecnologias", (datos.tecnologias || []).join(" · ")),
    ]);

    // Un destacado ya se cuenta entero arriba: aquí va con un enlace a su sitio
    const pie = crear("div", "tarjeta-pie");
    let enlaces = crearEnlaces(datos);
    if (esDestacado) {
      enlaces = crear("div", "enlaces");
      enlaces.append(crearEnlace("Ver en destacados", "#" + idDestacado(trabajo), trabajo.titulo));
    }
    rellenar(pie, [crearEtiquetas(datos), enlaces]);
    cuerpo.append(pie);

    // El clip de un destacado ya se reproduce arriba: aquí basta con su imagen
    rellenar(tarjeta, [crearMedio(esDestacado ? { ...datos, clip: "" } : datos), cuerpo]);
  }

  pintar(0);
  return tarjeta;
}


/* ---------- 7. Filtros ---------- */

// Lo que hay elegido ahora. Vacío quiere decir "todos".
const filtros = { tipo: "", tecnologia: "", fecha: "" };

// Opciones posibles de cada filtro: { valor, texto, grupo }.
// El valor es el que sale en la dirección de la página.
const opciones = { tipo: [], tecnologia: [], fecha: [] };

// Saca las opciones de los datos: un trabajo nuevo puede traer opciones nuevas
function prepararOpciones(trabajos) {
  const alfabetico = (a, b) => a.localeCompare(b, "es");
  const aOpcion = (texto) => ({ valor: simplificar(texto), texto: texto });

  opciones.tipo = sinRepetir(trabajos.map(categoriaDe)).sort(alfabetico)
    .map((tipo) => ({ valor: simplificar(tipo), texto: NOMBRES_FILTRO[tipo] || tipo }));

  opciones.tecnologia = sinRepetir(trabajos.flatMap(tecnologiasDe)).sort(alfabetico).map(aOpcion);

  // La fecha se puede elegir por curso, por año o por mes
  const fechas = trabajos.map((trabajo) => trabajo.fecha || "");
  const cursos = sinRepetir(trabajos.map((trabajo) => trabajo.curso)).sort(alfabetico).map(aOpcion);
  const anios = sinRepetir(fechas.map((fecha) => fecha.slice(0, 4))).sort().reverse();
  const meses = sinRepetir(fechas.map((fecha) => fecha.slice(0, 7))).sort().reverse();
  opciones.fecha = [
    ...cursos.map((curso) => ({ ...curso, grupo: "Curso" })),
    ...anios.map((anio) => ({ valor: anio, texto: anio, grupo: "Año" })),
    ...meses.map((mes) => ({ valor: mes, texto: mesEnTexto(mes), grupo: "Mes" })),
  ];
}

// true si el trabajo cumple todos los filtros elegidos
function cumpleFiltros(trabajo) {
  const { tipo, tecnologia, fecha } = filtros;
  if (tipo && simplificar(categoriaDe(trabajo)) !== tipo) return false;
  if (tecnologia && !tecnologiasDe(trabajo).map(simplificar).includes(tecnologia)) return false;
  if (fecha) {
    const esSuCurso = simplificar(trabajo.curso || "") === fecha;
    const esSuFecha = (trabajo.fecha || "").startsWith(fecha);   // "2026" o "2026-12"
    if (!esSuCurso && !esSuFecha) return false;
  }
  return true;
}

function pintarControles() {
  const grupo = document.getElementById("filtro-tipo");
  for (const opcion of [{ valor: "", texto: "Todos" }, ...opciones.tipo]) {
    const boton = crear("button", "", opcion.texto);
    boton.type = "button";
    boton.dataset.valor = opcion.valor;
    boton.addEventListener("click", () => cambiarFiltros({ tipo: opcion.valor }));
    grupo.append(boton);
  }
  pintarDesplegable("tecnologia", "Todas");
  pintarDesplegable("fecha", "Todas");

  document.getElementById("quitar-filtros").addEventListener("click", () => {
    cambiarFiltros({ tipo: "", tecnologia: "", fecha: "" });
    grupo.firstChild.focus();   // el botón pulsado desaparece; el foco pasa a "Todos"
  });

  document.getElementById("copiar-enlace").addEventListener("click", async (evento) => {
    const boton = evento.currentTarget;
    const textoNormal = "Copiar enlace con estos filtros";
    try {
      await navigator.clipboard.writeText(location.href);
      boton.textContent = "Enlace copiado";
    } catch {
      boton.textContent = "No se ha podido: copia la dirección del navegador";
    }
    setTimeout(() => { boton.textContent = textoNormal; }, 3000);
  });
}

function pintarDesplegable(nombre, textoVacio) {
  const desplegable = document.getElementById("filtro-" + nombre);
  desplegable.append(new Option(textoVacio, ""));
  for (const opcion of opciones[nombre]) {
    let destino = desplegable;
    if (opcion.grupo) {
      destino = [...desplegable.children].find((hijo) => hijo.label === opcion.grupo && hijo.tagName === "OPTGROUP");
      if (!destino) {
        destino = crear("optgroup");
        destino.label = opcion.grupo;
        desplegable.append(destino);
      }
    }
    destino.append(new Option(opcion.texto, opcion.valor));
  }
  desplegable.addEventListener("change", () => cambiarFiltros({ [nombre]: desplegable.value }));
}

function cambiarFiltros(cambios) {
  Object.assign(filtros, cambios);
  visibles = TRABAJOS_POR_TANDA;
  guardarFiltrosEnDireccion();
  pintarLista();
}

// Pone los filtros en la dirección (?tipo=programacion) para poder compartirla
function guardarFiltrosEnDireccion() {
  const partes = new URLSearchParams();
  for (const nombre in filtros) {
    if (filtros[nombre]) partes.set(nombre, filtros[nombre]);
  }
  const busqueda = partes.toString();
  try {
    history.replaceState(null, "", location.pathname + (busqueda ? "?" + busqueda + "#trabajos" : ""));
  } catch {
    // Algún navegador no lo permite con doble clic. Los filtros funcionan igual.
  }
}

function leerFiltrosDeDireccion() {
  const partes = new URLSearchParams(location.search);
  for (const nombre in filtros) {
    const valor = partes.get(nombre);
    // Si la opción no existe, no se hace caso
    if (opciones[nombre].some((opcion) => opcion.valor === valor)) filtros[nombre] = valor;
  }
}


/* ---------- 8. Lista por meses y "Ver más" ---------- */

let trabajosOrdenados = [];
let destacados = [];
let visibles = TRABAJOS_POR_TANDA;

function pintarLista() {
  const encontrados = trabajosOrdenados.filter(cumpleFiltros);
  const aLaVista = encontrados.slice(0, visibles);
  const lista = document.getElementById("lista-trabajos");
  lista.replaceChildren();

  let mesActual = null;
  let rejilla = null;
  for (const trabajo of aLaVista) {
    const mes = mesEnTexto(trabajo.fecha);
    if (mes !== mesActual) {            // empieza un mes nuevo
      mesActual = mes;
      rejilla = crear("div", "rejilla");
      lista.append(crear("h3", "mes", mes), rejilla);
    }
    rejilla.append(crearTarjeta(trabajo, destacados.includes(trabajo)));
  }

  if (encontrados.length === 0) {
    lista.append(crear("p", "sin-resultados", "No hay trabajos con esa combinación. Prueba a cambiar o quitar algún filtro."));
  }

  const hayFiltros = Boolean(filtros.tipo || filtros.tecnologia || filtros.fecha);
  const palabra = encontrados.length === 1 ? " trabajo" : " trabajos";
  document.getElementById("resumen").textContent = aLaVista.length < encontrados.length
    ? "Se ven " + aLaVista.length + " de " + encontrados.length + palabra
    : encontrados.length + palabra;
  document.getElementById("quitar-filtros").hidden = !hayFiltros;
  document.getElementById("copiar-enlace").hidden = !hayFiltros;
  document.getElementById("ver-mas").hidden = aLaVista.length === encontrados.length;

  // Los controles enseñan lo que hay elegido
  for (const boton of document.getElementById("filtro-tipo").children) {
    boton.setAttribute("aria-pressed", boton.dataset.valor === filtros.tipo);
  }
  document.getElementById("filtro-tecnologia").value = filtros.tecnologia;
  document.getElementById("filtro-fecha").value = filtros.fecha;
}

function verMas() {
  const primeroNuevo = visibles;
  visibles += TRABAJOS_POR_TANDA;
  pintarLista();
  // El foco pasa a la primera tarjeta nueva, para quien usa el teclado
  const tarjeta = document.querySelectorAll("#lista-trabajos .tarjeta")[primeroNuevo];
  tarjeta.tabIndex = -1;
  tarjeta.focus({ preventScroll: true });
}


/* ---------- 9. Arranque ---------- */

// Avisos en la consola (F12) para encontrar despistes en los datos
function revisarDatos(trabajos) {
  for (const trabajo of trabajos) {
    const nombre = trabajo.titulo;
    if (!/^\d{4}-(0[1-9]|1[0-2])(-\d{2})?$/.test(trabajo.fecha || "")) {
      console.warn(nombre + ": la fecha debe ser como \"2027-01-15\" o \"2027-01\".");
    }
    if (!CLASES_ETIQUETA[trabajo.etiqueta]) console.warn(nombre + ": revisa cómo está escrita la etiqueta.");
    if (!categoriaDe(trabajo)) console.warn(nombre + ": le falta el tipo o la asignatura.");
  }
  if (trabajos.filter((trabajo) => trabajo.destacado).length > MAXIMO_DESTACADOS) {
    console.warn("Hay más de " + MAXIMO_DESTACADOS + " destacados: solo se ven en grande los primeros.");
  }
}

function arrancar() {
  // Si datos/trabajos.js tiene un error, TRABAJOS no existe
  if (typeof TRABAJOS === "undefined") {
    const aviso = document.getElementById("aviso-datos");
    aviso.textContent = "Ahora mismo no se pueden cargar los trabajos. Puedes verlos en mi GitHub.";
    aviso.hidden = false;
    for (const id of ["destacados", "evolucion", "trabajos"]) document.getElementById(id).hidden = true;
    console.error("Hay un error en datos/trabajos.js. Suele ser una coma o unas comillas: mira el mensaje de arriba.");
    return;
  }

  // Se saltan los huecos y los bloques sin título
  const trabajos = TRABAJOS.filter((trabajo) => trabajo && trabajo.titulo);
  revisarDatos(trabajos);

  // Del más reciente al más antiguo. Con la misma fecha, en el orden del archivo.
  trabajosOrdenados = [...trabajos].sort((a, b) => (b.fecha || "").localeCompare(a.fecha || ""));
  destacados = trabajos.filter((trabajo) => trabajo.destacado).slice(0, MAXIMO_DESTACADOS);

  pintarDestacados(destacados);
  pintarEvolucion(typeof EVOLUCION === "undefined" ? [] : EVOLUCION);

  prepararOpciones(trabajos);
  pintarControles();
  leerFiltrosDeDireccion();
  pintarLista();
  document.getElementById("ver-mas").addEventListener("click", verMas);

  // Las secciones se acaban de pintar: se vuelve al sitio que pide la dirección (#trabajos...)
  if (location.hash.length > 1) {
    const destino = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (destino) destino.scrollIntoView({ behavior: "instant" });
  }
}

arrancar();
