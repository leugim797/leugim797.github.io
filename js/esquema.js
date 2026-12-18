// Esquema animado del Panteón (sección "Cómo trabajo").
// Dibuja las tarjetas y flechas del SVG de index.html y anima el flujo de trabajo en bucle.
// Solo se mueve si el sistema no pide reducir movimiento y el esquema está a la vista.
(() => {
  const esquema = document.getElementById("esquema");
  if (!esquema) return;

  // ── Datos del esquema ─────────────────────────────────────────────────────────────
  const SVG_NS = "http://www.w3.org/2000/svg";

  // Tarjetas del equipo: [id, nombre, verbo, x, y, ancho]
  const TARJETAS = [
    ["apolo", "APOLO", "diseña", 1217, 390, 225],
    ["hefesto", "HEFESTO", "programa", 1459, 390, 225],
    ["hermes", "HERMES", "investiga", 1700, 390, 225],
    ["argos", "ARGOS", "revisa el código", 1217, 632, 346],
    ["artemisa", "ARTEMISA", "prueba la web", 1579, 632, 346],
  ];

  // Flechas: id, color, puntos de inicio y fin (la punta va en el fin), etiqueta y su posición
  const FLECHAS = [
    { id: "apruebo", color: "verde", desde: [489, 522], hasta: [642, 522], etiqueta: ["apruebo", 566, 490] },
    { id: "consulta", color: "verde", desde: [644, 626], hasta: [490, 626], etiqueta: ["consulta", 566, 675] },
    { id: "encarga", color: "verde", desde: [1030, 522], hasta: [1183, 522], etiqueta: ["encarga", 1107, 490] },
    { id: "informan", color: "verde", desde: [1185, 626], hasta: [1032, 626], etiqueta: ["informan", 1107, 675] },
    { id: "terminado", color: "verde", desde: [1957, 574], hasta: [2111, 574] },
    { id: "cosecha", color: "oscura", desde: [2292, 702], hasta: [2292, 936] },
    { id: "propone", color: "oscura", desde: [2113, 1049], hasta: [1958, 1049] },
    { id: "mejora", color: "oscura", desde: [837, 938], hasta: [837, 829] },
  ];

  // Guion del bucle (en segundos de guion; RITMO lo acelera: 1.4 → el bucle dura 10 s). viaje: la chispa recorre la flecha; brillo: se ilumina una caja.
  const PERIODO = 14, RITMO = 1.4;
  const VIAJES = [
    ["apruebo", 0.3, 1.2], ["encarga", 1.9, 2.8], ["informan", 5.4, 6.3], ["consulta", 7.0, 7.9],
    ["terminado", 8.6, 9.4], ["cosecha", 9.7, 10.7], ["propone", 10.9, 11.8], ["mejora", 12.0, 12.8],
  ];
  const BRILLOS = [
    ["atenea", 1.2, 0.9], ["apolo", 2.8, 0.9], ["hefesto", 3.15, 0.9], ["hermes", 3.5, 0.9],
    ["argos", 4.2, 1.1], ["artemisa", 4.4, 1.1], ["atenea", 6.3, 0.8], ["yo", 7.9, 0.8],
    ["proyecto", 9.4, 0.7], ["demeter", 10.7, 0.7], ["version", 11.8, 0.7], ["atenea", 12.8, 0.9],
  ];

  // ── Construcción ─────────────────────────────────────────────────────────────────
  function crear(etiqueta, atributos, padre) {
    const elemento = document.createElementNS(SVG_NS, etiqueta);
    for (const [nombre, valor] of Object.entries(atributos)) elemento.setAttribute(nombre, valor);
    if (padre) padre.appendChild(elemento);
    return elemento;
  }

  const grupoTarjetas = document.getElementById("tarjetas");
  for (const [id, nombre, verbo, x, y, ancho] of TARJETAS) {
    crear("rect", { x, y, width: ancho, height: 147, rx: 10, fill: "var(--blanco)" }, grupoTarjetas);
    crear("rect", { class: "aro", id: "aro-" + id, x, y, width: ancho, height: 147, rx: 10 }, grupoTarjetas);
    crear("text", { class: "titulo centro", x: x + ancho / 2, y: y + 72, "font-size": 54 }, grupoTarjetas).textContent = nombre;
    crear("text", { class: "centro", x: x + ancho / 2, y: y + 110, "font-size": 29 }, grupoTarjetas).textContent = verbo;
  }

  const grupoFlechas = document.getElementById("flechas");
  const piezas = {};
  for (const flecha of FLECHAS) {
    const [x1, y1] = flecha.desde, [x2, y2] = flecha.hasta;
    const largo = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / largo, uy = (y2 - y1) / largo;
    const punta = 20;  // la línea acaba donde empieza la punta
    const finLinea = [x2 - ux * punta, y2 - uy * punta];
    const g = crear("g", { class: "flecha " + flecha.color }, grupoFlechas);
    crear("line", { class: "base", x1, y1, x2: finLinea[0], y2: finLinea[1] }, g);
    const rastro = crear("line", { class: "rastro", x1, y1, x2: x1, y2: y1 }, g);
    // Punta: triángulo apoyado en el final
    const px = -uy, py = ux;
    crear("polygon", { class: "punta", points: [
      [x2, y2], [finLinea[0] + px * 11, finLinea[1] + py * 11], [finLinea[0] - px * 11, finLinea[1] - py * 11],
    ].map(p => p.join(",")).join(" ") }, g);
    if (flecha.etiqueta) {
      const [texto, ex, ey] = flecha.etiqueta;
      crear("text", { class: "etiqueta centro", x: ex, y: ey }, g).textContent = texto;
    }
    const halo = crear("circle", { class: "halo", r: 22, cx: x1, cy: y1 }, grupoFlechas);
    const chispa = crear("circle", { class: "chispa", r: 10, cx: x1, cy: y1 }, grupoFlechas);
    piezas[flecha.id] = { g, rastro, halo, chispa, x1, y1, x2: finLinea[0], y2: finLinea[1] };
  }

  // ── Animación: pintar(segundo) deja el esquema como se ve en ese instante ─────────────
  const suave = x => (x <= 0 ? 0 : x >= 1 ? 1 : x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

  function pintar(segundo) {
    const t = (((segundo * RITMO) % PERIODO) + PERIODO) % PERIODO;

    for (const [id, inicio, fin] of VIAJES) {
      const p = piezas[id];
      const avance = (t - inicio) / (fin - inicio);           // 0 → 1 mientras viaja
      const despues = (t - fin) / 0.6;                         // 0 → 1 mientras se apaga
      const viajando = avance >= 0 && avance <= 1;
      const apagandose = despues > 0 && despues < 1;
      const k = suave(avance);
      const x = p.x1 + (p.x2 - p.x1) * k, y = p.y1 + (p.y2 - p.y1) * k;

      p.g.classList.toggle("activa", viajando || apagandose);
      p.rastro.setAttribute("x2", viajando ? x : p.x2);
      p.rastro.setAttribute("y2", viajando ? y : p.y2);
      p.rastro.style.opacity = viajando ? 1 : apagandose ? 1 - despues : 0;
      const visible = viajando ? Math.min(1, avance * 6, (1 - avance) * 6 + .2) : 0;
      for (const punto of [p.chispa, p.halo]) {
        punto.setAttribute("cx", x); punto.setAttribute("cy", y);
        punto.style.opacity = punto === p.halo ? visible * .3 : visible;
      }
    }

    const intensidad = {};
    for (const [id, inicio, duracion] of BRILLOS) {
      const fase = (t - inicio) / duracion;
      if (fase >= 0 && fase <= 1) intensidad[id] = Math.max(intensidad[id] || 0, Math.sin(Math.PI * fase));
    }
    for (const aro of document.querySelectorAll(".aro")) {
      aro.style.opacity = (intensidad[aro.id.slice(4)] || 0).toFixed(3);
    }
    // La versión nueva se marca cuando el ciclo de mejora llega a ella
    const marca = intensidad.version || 0;
    document.getElementById("version-nueva").style.fill = marca > .05 ? "var(--brillo)" : "";
  }

  // Solo se anima si el sistema no pide reducir movimiento y el esquema está a la vista
  const sinMovimiento = matchMedia("(prefers-reduced-motion: reduce)");
  let visible = true, origen = performance.now();
  if (!sinMovimiento.matches) {
    esquema.classList.add("animado");
    new IntersectionObserver(([entrada]) => { visible = entrada.isIntersecting; }).observe(esquema);
    const bucle = ahora => {
      if (visible && !document.hidden) pintar((ahora - origen) / 1000);
      requestAnimationFrame(bucle);
    };
    requestAnimationFrame(bucle);
  }
})();
