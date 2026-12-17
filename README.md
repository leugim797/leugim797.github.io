# Portfolio de Miguel Ángel Herrera

Web hecha con HTML, CSS y JavaScript, sin frameworks. Para verla, abre `index.html` con doble clic.

## Añadir un trabajo

1. Guarda el clip en `clips/` (MP4 sin sonido, 5-8 segundos, 1,5 MB como máximo) y una captura en `img/`.
   Nombres en minúsculas, sin espacios, tildes ni eñes.
2. Abre `datos/trabajos.js` y copia el bloque de la plantilla que hay al principio.
3. Pégalo justo debajo de `const TRABAJOS = [` y rellénalo. Lo que no tengas, déjalo como `""`.
4. Guarda y recarga la página. El orden por fecha y los filtros se actualizan solos.

Si los trabajos desaparecen, casi siempre falta una coma o unas comillas: pulsa F12 y la consola dice la línea.

## Dónde está cada cosa

| Quiero cambiar | Archivo |
|---|---|
| Un trabajo, un clip, un enlace o "De práctica a juego" | `datos/trabajos.js` |
| La presentación, "Cómo trabajo", el contacto o añadir el currículum | `index.html` |
| Los colores (están al principio) y los tamaños | `css/estilos.css` |
| Cuántos trabajos se ven antes de "Ver más" | `js/app.js`, apartado 1 |

## Publicar

Sube el contenido de esta carpeta a la raíz del repositorio `leugim797.github.io`. Antes, comprueba que no haya datos personales en las capturas.

Las letras Bebas Neue y Montserrat tienen licencia abierta (SIL OFL); el texto de cada licencia está en `fuentes/`.
