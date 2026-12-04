# AGENTS.md - Diario de Estudio

Web estática de 3 archivos (`index.html`, `styles.css`, `app.js`): "Diario de estudio".

## Stack y estructura

- HTML, CSS y JavaScript puros, sin frameworks, librerias, npm, bundler ni build.
- `index.html` (estructura), `styles.css` (estilos), `app.js` (logica y datos)
- debe funcionar abriendo `index.html` con doble click (`file://`): nada de modulos ES (`type="module"`), `fetch` a archivos locales ni nada que requiera servidor.

## convenciones

- contexto de la interfaz en español
- codigo simple, nombres descriptivos y comentarios solo donde aporten
- diseño limpio y responsive; cualquier pantalla debe verse bien en el movil

## Reglas del proyecto

- Debe funcionar abriendo `index.html` con doble clic: sin servidor, sin instalación, sin frameworks, librerías, CDN ni build. No añadas más archivos ni dividas el JS/CSS.
- Todos los textos de la interfaz van en español.
- Mantén el alcance mínimo: el formulario, la racha, el historial y `localStorage`. No añadas editar, borrar, filtros ni otras funciones no pedidas.
- El HTML no debe depender de rutas absolutas ni de módulos ES; `app.js` se carga con `<script src="app.js">`.

## Memoria

- al empezar lee `MEMORY.md` para conocer el estado del proyecto y las decisiones tomadas.
- al terminar una tarea, actualizalo: estado actual, decisiones importantes (con su porque) y errores a evitar
- Mantenlo breve (maximo 50 lineas): resume o elimina lo que ya no aporte
- Si algo se convierte en una regla permanente, propon moverlo a `AGENTS.md` en lugar de dejarlo en la memoria.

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
- Prueba manual: abrir `index.html`, guardar una sesión, recargar y comprobar que sigue; probar fecha de ayer y validaciones (tema vacío, minutos 0).
- Mejor racha: registrar una secuencia antigua más larga que la actual y comprobar que se muestra; después rellenar un día que una rachas y ver que ambas suben.
- Total semanal: comprobar que una sesión del domingo anterior y otra del lunes siguiente no suman, y que dos sesiones del mismo día sí.
- Días del mes: comprobar que dos sesiones del mismo día cuentan una vez, que una sesión del mes anterior y otra futura no cuentan, y que el día 1 y el último del mes sí.
