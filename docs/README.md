# Test de capacidades cognitivas (orientativo)

Test de inteligencia gratuito, sin registro y sin recogida de datos, basado en el modelo CHC
y en la teoría de respuesta al ítem (3PL, EAP, test adaptativo). Funciona íntegramente en el
navegador y se publica en GitHub Pages.

**Aviso:** resultado orientativo. No son datos médicos ni clínicos ni un diagnóstico.

- `index.html`: portada y test. `metodologia.html`, `privacidad.html`, `aviso-legal.html`.
- `js/core.js`: motor psicométrico. `js/items.js`: generadores de ítems. `js/app.js`: flujo. `js/report.js`: informe.
- `tests/`: pruebas del motor (`node tests/run.mjs`, desde esta carpeta).
- Forma reproducible: `?semilla=12345` en la URL.

Licencias: código MIT; ítems y textos CC BY-NC-SA 4.0.
