# AGENTS.md - Diario de Estudio

Web estática de 3 archivos (`index.html`, `styles.css`, `app.js`): "Diario de estudio".

## Antes de empezar

- Lee `docs/constitution.md`, `MEMORY.md` y, si existe, la spec activa (`specs/NNN-*/`). Los 6 principios de la constitución son innegociables.

## Stack y estructura

- HTML, CSS y JavaScript puros: sin frameworks, librerías, npm, bundler ni build.
- `index.html` (estructura), `styles.css` (estilos) y `app.js` (lógica y datos).
- Debe funcionar abriendo `index.html` con doble clic (`file://`): nada de módulos ES (`type="module"`), `fetch` a archivos locales ni nada que requiera servidor. `app.js` se carga con `<script src="app.js">` y el HTML no usa rutas absolutas.

## Convenciones

- Todo en español: textos, nombres de variables y funciones, comentarios y mensajes de error.
- Código simple, nombres descriptivos y comentarios solo donde aporten.
- Diseño limpio y responsive; cualquier pantalla debe verse bien en el móvil.

## Reglas del proyecto

- No añadas archivos a la app ni dividas `app.js`/`styles.css`; pregunta antes de crear docs, specs o tests.
- No añadas dependencias, frameworks ni pasos de build.
- Mantén el alcance mínimo: formulario, racha, historial y `localStorage`. No añadas editar, borrar, filtros ni otras funciones no pedidas.
- No cambies el formato de los datos guardados (`diarioDeEstudio.sesiones`) sin preguntar.

## Memoria

- Al terminar una tarea, actualiza `MEMORY.md`: estado actual, decisiones importantes (con su porqué) y errores a evitar.
- Mantenlo breve (máximo 50 líneas): resume o elimina lo que ya no aporte.
- Si algo se convierte en una regla permanente, propón moverlo a `AGENTS.md`.

## Detalles que no son obvios

- Fechas siempre locales, nunca UTC. Usa los helpers `fechaISO()` y `desdeISO()` de `app.js`; no uses `toISOString()` ni `new Date("AAAA-MM-DD")` (se interpretan en UTC).
- Clave de `localStorage`: `diarioDeEstudio.sesiones`. Cada sesión es `{ fecha: "AAAA-MM-DD", tema, minutos }`.
- Regla de racha en `calcularRacha()`: cuenta días con al menos una sesión; si hoy no hay sesión pero ayer sí, la racha sigue viva; un hueco la rompe. No la simplifiques a "días desde la última sesión".
- Racha actual vs. mejor racha: `calcularRacha()` es la racha viva que termina hoy (o ayer); `calcularMejorRacha()` es el máximo histórico de días consecutivos y no depende de hoy. No mezcles ambas reglas.
- Total semanal en `calcularMinutosSemana()`: semana de lunes a domingo con fechas locales; suma las sesiones cuya `fecha` cae entre ambos días (incluidos).
- Días del mes en `calcularDiasMes()`: días únicos del mes natural actual (del 1 al último) con `fecha <= hoy`; no cuenta sesiones sueltas ni fechas futuras. Se calcula al renderizar.
- El historial se ordena en una copia por fecha descendente; el orden guardado no es el de visualización.
- Las sesiones se pintan con `textContent`, no `innerHTML`, para evitar inyección de HTML. Mantenlo así al tocar el historial.
- En la vista previa del navegador de OpenCode (`oc-preview:`) `localStorage` no persiste entre recargas; para probar la persistencia hay que abrir el archivo directamente con doble clic.

## Verificación

- Sintaxis: `node --check app.js`.
- Tests: `node --test` (cuando existan archivos de test).
- Prueba manual: abrir `index.html`, guardar una sesión, recargar y comprobar que sigue; probar fecha de ayer y validaciones (tema vacío, minutos 0).
- Mejor racha: registrar una secuencia antigua más larga que la actual y comprobar que se muestra; después rellenar un día que una rachas y ver que ambas suben.
- Total semanal: comprobar que una sesión del domingo anterior y otra del lunes siguiente no suman, y que dos sesiones del mismo día sí.
- Días del mes: comprobar que dos sesiones del mismo día cuentan una vez, que una sesión del mes anterior y otra futura no cuentan, y que el día 1 y el último del mes sí.
