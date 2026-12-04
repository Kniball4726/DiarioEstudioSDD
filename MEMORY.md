# MEMORY.md - Diario de Estudio

Memoria del proyecto entre sesiones. Máximo 50 líneas: resume o elimina lo que ya no aporte.

## Estado actual

- v1 funcionando: registrar sesiones (fecha, tema, minutos), racha actual, mejor racha (con icono de copa) e historial.
- Datos en localStorage.

## Decisiones (y por qué)

- Sin backend ni dependencias: cualquiera debe poder abrirlo con doble clic.
- Fecha editable en el formulario: permite registrar días pasados y ver crecer la racha.
- La mejor racha se calcula desde las sesiones al renderizar (no se guarda): evita duplicar estado y se mantiene correcta al añadir días pasados.
- Se cuentan también fechas futuras, igual que el resto del formulario; no hay reglas extra.

## Aprendizaje y errores a evitar

- No mezclar la racha actual (viva, termina hoy o ayer) con la mejor racha (máximo histórico).

## Próximos pasos

- (Vacío por ahora)
