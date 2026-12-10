# Resumen de la investigación: test de inteligencia con base científica (GitHub Pages)

Fecha: 2026-12-10. Detalle y fuentes en `01_bases_psicometricas.md`, `02_bancos_de_items.md` y `03_formato_informe.md`.

## 1. Qué medir (modelo CHC)
- Marco: Cattell-Horn-Carroll, con g arriba, capacidades amplias en medio y capacidades estrechas abajo.
- Se miden con fiabilidad en web: **Gf** (matrices, series), **Gv** (rotación 3D), **Gq** (series numéricas o razonamiento cuantitativo) y **Gc** verbal (analogías, vocabulario).
- **Gwm** (memoria de trabajo, span de dígitos): aceptable con cuidado. **No recomendables online**: velocidad de procesamiento de precisión (Gs), auditiva (Ga) y recuperación a largo plazo (Glr).
- Diseño recomendado: **30-40 ítems en unos 30 minutos**, repartidos en matrices, series, rotación, verbal y numérico.

## 2. Ítems: qué se puede usar
- **ICAR no se puede publicar** en una web pública. Su licencia (Scientific Use License v1) es solo académica y prohíbe páginas personales. Sí se puede citar como referencia científica.
- **Prohibido** usar Raven, WAIS o Mensa, ni ítems que los imiten: tienen copyright de Pearson o de la organización.
- **Solución**: ítems **originales generados en JS** (matrices por reglas, series numéricas o de letras, rotación) y span de dígitos propio. Corvus (GPL-3) solo sirve como referencia de diseño, sin copiar código. Hay implementaciones de digit span con licencia MIT (expfactory, vekteo).

## 3. Puntuación
- Escala CI: **z = (X−μ)/σ; CI = 100 + 15z; percentil = Φ(z)**.
- Modelo recomendado: **TRI 2PL** con estimación **EAP** en rejilla (prior N(0,1)). Error típico SE(θ) = 1/√I(θ). Ojo: EAP contrae los resultados hacia la media.
- Fiabilidad: alfa o KR-20. **SEM = 15·√(1−r)**. Los IC al 90 % y 95 % se calculan al estilo Wechsler sobre la puntuación verdadera estimada, con SE_est = 15·√(r(1−r)).
- No reportar CI por debajo de ~70 ni por encima de ~145: con pocos ítems, los extremos no son fiables.

## 4. Normas (el punto crítico)
- Sin muestra normativa propia, el CI es **provisional**. Opciones honestas:
  1. Parámetros iniciales a priori (dificultad diseñada por reglas), etiquetados como "norma provisional".
  2. **Recalibrar** con las respuestas reales una vez haya ≥500 casos (TRI 2PL), con consentimiento y datos anónimos.
  3. Ítems ancla o calibración contra un test con norma: lo ideal, pero requiere un estudio.
- El resultado se presenta como relativo a una "muestra de referencia online", nunca como CI clínico.

## 5. Informe profesional (modelo WAIS/WISC adaptado)
Secciones: datos y fecha, pruebas aplicadas, **CI global con IC 95 % y percentil**, **índices por área** (Gf, Gv, Gq, Gc, Gwm), comparación entre índices (fortalezas y debilidades relativas solo si la diferencia supera el error), interpretación cualitativa, limitaciones y recomendaciones.

| CI | Categoría |
|---|---|
| ≥130 | Muy superior |
| 120-129 | Superior |
| 110-119 | Medio alto |
| 90-109 | Medio |
| 80-89 | Medio bajo |
| 70-79 | Límite |
| ≤69 | Muy bajo |

Redacción: "su puntuación se sitúa en…", nunca "es…". Dar siempre un intervalo, no solo un número.

## 6. Ética y avisos obligatorios (ITC 2005 / ITC-ATP 2022, APA 9.06 y 9.10, Standards AERA/APA/NCME)
Avisos visibles antes y después del test:
- No es un diagnóstico clínico y no sustituye una evaluación profesional.
- Existe un margen de error y las normas son provisionales.
- No usarlo para decisiones importantes (clínicas, laborales, legales).
- Sin supervisión no se puede controlar la ayuda externa.
- Menores de edad y accesibilidad.
- Privacidad (RGPD): si se recogen datos para recalibrar, pedir consentimiento y anonimizar.

## 7. Arquitectura propuesta para GitHub Pages
- Web estática HTML/CSS/JS sin backend. La generación de ítems y el cálculo EAP se hacen en el navegador.
- Informe final en pantalla y exportable a PDF con `window.print()`.
- Recalibración (opcional, más adelante): requiere un servicio externo para guardar respuestas, porque GitHub Pages no tiene base de datos.

## 8. Pendiente de verificar
- Valores exactos de fiabilidad del ICAR16 (α≈.8) y su correlación con el WAIS-IV (r≈.81). Están marcados como aproximados.
- Rangos descriptivos exactos de la edición española de Pearson.
- Licencias de los repositorios de digit span antes de reutilizar código.

## 9. Ampliación: máxima fiabilidad sin recoger datos (ver 04 y 05)
- **Dificultad a priori por diseño (LLTM/AIG)**: cada ítem sale de una plantilla con rasgos codificados (nº y tipo de reglas, nº de elementos, ruido perceptivo, ángulo de rotación…) y su dificultad b se calcula con coeficientes explícitos. Los rasgos explican ~50-75 % de la varianza de la dificultad (series: 77 %, Sun et al. 2019; matrices: ~41 % solo por organización perceptiva, Primi).
- **Test adaptativo (CAT)** con EAP, selección "randomesque" y balanceo de contenido. Parada con SE<0,3 (fiabilidad ≈ .91, ±8,8 puntos de CI al 95 %), mínimo 12 ítems (criterio del NIH Toolbox), unos 30-40 en total.
- **Modelo**: 3PL con azar fijo c = 1/k (k = nº de opciones), a limitado a 1,0-1,5 para no sobrestimar precisión.
- **Spearman-Brown**: para fiabilidad de .90 hacen falta unos 23-39 ítems según la calidad.
- **Simulación Monte Carlo** (10.000 casos, con error en b de τ≈0,6-0,9): medir sesgo, RMSE y cobertura del IC95 (objetivo 93-97 %), e **inflar el SE** con el factor resultante (f≈1,2-1,5).
- **Span de dígitos**: se puntúa aparte, por longitud máxima, y no entra en el CI global. No se verificaron normas españolas abiertas.
- **Formas paralelas** con semilla; avisar de que hay efecto de práctica al repetir.
- **Datos abiertos utilizables**: estímulos de rotación de Ganis & Kievit 2015 (CC BY 4.0, con atribución). El dataset ICAR de Dataverse, Open Psychometrics, SUBTLEX-ESP y EsPal tienen licencia no confirmada: **no usar**. La dificultad verbal se fija por juicio experto.
- **Límite insalvable**: la escala 100/15 es una transformación de θ con prior N(0,1), no un baremo poblacional. El resultado es orientativo.
