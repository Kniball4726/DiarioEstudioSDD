# Constitución del Diario de Estudio

1. **Stack mínimo.** La app son solo `index.html`, `styles.css` y `app.js`, sin frameworks, dependencias, CDN, build ni servidor; se verifica abriendo `index.html` en `file://`.
2. **La spec manda.** Toda función visible está descrita en `AGENTS.md` y toda decisión en `MEMORY.md`; un cambio de comportamiento actualiza spec y código a la vez.
3. **Lógica e interfaz separadas.** Las funciones de cálculo no tocan el DOM y las de pintado no deciden reglas (racha, semana, mes); se revisa en `app.js`.
4. **Tests sin instalar nada.** La verificación es `node --check app.js` más la lista manual de `AGENTS.md`; no se instalan dependencias ni herramientas de test.
5. **Datos del usuario protegidos.** Las sesiones solo viven en `localStorage`, nunca se envían por red ni se borran sin pedirlo, y el historial se pinta con `textContent`.
6. **Todo en español.** Textos, nombres de variables y funciones, comentarios y mensajes de error; sin mezclar inglés.
