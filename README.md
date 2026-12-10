# Test de capacidades cognitivas (orientativo)

Test de inteligencia **gratuito, sin registro y sin recogida de datos**, basado en el modelo
Cattell-Horn-Carroll (CHC) y en la teoría de respuesta al ítem (3PL, estimación EAP, test adaptativo).
Funciona íntegramente en el navegador. Disponible en español e inglés.

**Web:** https://blocklight-1.github.io/test-inteligencia/

> **Aviso:** resultado orientativo con fines informativos y educativos. No son datos médicos ni
> clínicos, no es un diagnóstico y no debe usarse para decisiones médicas, psicológicas,
> educativas, laborales ni legales.

## Estructura

| Carpeta | Contenido |
|---|---|
| `docs/` | La web publicada en GitHub Pages (HTML, CSS y JavaScript sin dependencias). |
| `docs/js/core.js` | Motor psicométrico: modelo 3PL, EAP, intervalos de confianza. |
| `docs/js/items.js` | Generadores de ítems originales y bancos verbales (ES/EN). |
| `docs/tests/` | Pruebas del motor y simulación Monte Carlo: `node docs/tests/run.mjs`. |
| `investigacion/` | Investigación de base: psicometría, licencias, formato de informe, fiabilidad y simulaciones. |
| `PLAN.md` | Plan del proyecto: legalidad, diseño, puntuación y riesgos. |

## Probar en local

```
python -m http.server 8765 --directory docs
```

y abrir http://localhost:8765. Con `?semilla=12345` se obtiene una forma reproducible.

## Licencias

- Código: MIT (`LICENSE`).
- Ítems, textos e informes: CC BY-NC-SA 4.0 (`docs/LICENSE-CONTENT.md`).

Ningún ítem procede de tests con derechos de autor (Raven, WAIS, Mensa, ICAR).

Un proyecto de **Blocklight**. Contacto: pepelacor847@gmail.com
