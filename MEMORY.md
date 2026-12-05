# MEMORY.md - Diario de Estudio

Memoria del proyecto entre sesiones. Máximo 50 líneas: resume o elimina lo que ya no aporte.

## Estado actual

- v1 funcionando: registrar sesiones (fecha, tema, minutos), racha actual, mejor racha (con icono de copa), total de minutos de la semana (con icono de reloj), días estudiados en el mes (con icono de calendario) e historial.
- Datos en localStorage.
- Constitución del proyecto en `docs/constitution.md` (6 principios: stack, spec/código, capas, tests, datos, idioma); `AGENTS.md` obliga a leerla al empezar.

## Decisiones (y por qué)

- Sin backend ni dependencias: cualquiera debe poder abrirlo con doble clic.
- Fecha editable en el formulario: permite registrar días pasados y ver crecer la racha.
- La mejor racha se calcula desde las sesiones al renderizar (no se guarda): evita duplicar estado y se mantiene correcta al añadir días pasados.
- La semana empieza en lunes y termina en domingo (convención en España); el total de minutos también se calcula al renderizar.
- El fuego y el texto "días seguidos" van en la misma fila que el número, para asociarlos directamente a la racha actual.
- La mejor racha y el total semanal cuentan también fechas futuras; los días del mes no.
- Los días del mes son días únicos del mes natural (del 1 al último) y excluyen fechas futuras: "he estudiado" refleja días ya transcurridos; una sesión futura contará cuando llegue su fecha.
- Identidad visual de cristal oscuro (skill glass-dark-ui): fondo azul noche con resplandores ámbar, azul y violeta, tarjetas translúcidas con desenfoque, borde degradado enmascarado y acento ámbar; Georgia para títulos y cifras, Trebuchet MS para la interfaz, sin fuentes externas. Da profundidad sin romper el funcionamiento con doble clic.

## Aprendizaje y errores a evitar

- No mezclar la racha actual (viva, termina hoy o ayer) con la mejor racha (máximo histórico).
- Leer `.agents/skills/local-dates/SKILL.md` antes de tocar fechas, semanas o rachas.
- Chrome DevTools puede abrir `file://` y conserva `localStorage` entre recargas: sirve para probar la persistencia real sin abrir el archivo a mano.

## Próximos pasos

- (Vacío por ahora)
