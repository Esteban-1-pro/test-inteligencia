# Fiabilidad y validez sin datos propios: investigación

Leyenda: [V] = verificado en fuente consultada; [M] = de memoria / literatura conocida, NO verificado; [C] = cálculo propio.
Nota: las búsquedas devolvieron pocas cifras primarias. Las fuentes originales (Embretson 1998, Primi 2002, Arendasy & Sommer) están tras paywall; las cifras exactas deben contrastarse antes de citarlas.

## 1. Generación automática de ítems (AIG) y predicción de dificultad

- Embretson (1998), Cognitive Design System: modelo de procesamiento de la tarea, variación controlada de rasgos del estímulo y predicción de b con LLTM [V descripción]. Fuente: https://www.psychometrics.cam.ac.uk/system/files/documents/AIG.pdf
- Calidad de ajuste del LLTM: R² = (σ²β − σ²ε)/σ²β, donde σ²β es la varianza de b entre ítems [V]. Fuente: https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2019.00884/full
- Matrices: Primi (2002, Intelligence 30:41-70) estudió nº de elementos, nº de transformaciones/reglas, tipo de regla y organización perceptiva. Resumen secundario: la organización perceptiva explicó por sí sola el 40,8 % de la varianza de b [V en resumen de tercero, contrastar]. Es el predictor más fuerte, por delante de la cantidad de información. Fuente: https://www.bohrium.com/paper-details/complexity-of-geometric-inductive-reasoning-tasks/811058644438220801-5140
- Carpenter, Just & Shell (1990): nº de reglas y tipo de regla (constante < progresión < distribución de 3 < distribución de 2) más gestión de metas predicen la dificultad del APM [M]. Los modelos combinados suelen dar R² ≈ .40-.80 según el banco [M, rango orientativo].
- Embretson (ART): r entre b predicho y b empírico ≈ .7-.8 (R² ≈ .5-.65) [M, no verificado].
- Arendasy & Sommer (matrices IMak y verbales): ajuste Rasch y dificultad explicable con LLTM y LLTM con efectos aleatorios [V cualitativo], sin R² verificado. Fuente: https://www.wikipedia.com/wiki/Automatic_item_generation
- Matrices 2025 (Preuß & Preckel): la correspondencia entre elementos depende de principios de diseño, y las reglas de cambio afectan a la dificultad por demanda de gestión de metas, según nº y complejidad [V]. Fuente: https://mdpi.com/2079-3200/13/2/22
- Conclusión: con características de diseño bien elegidas se explica de ~40 % a ~75 % de la varianza de b. El resto es ruido de ítem. Los b a priori valen para un CI aproximado, no para uno clínico.

Fórmula práctica (plantilla, coeficientes a fijar por juicio y NO publicados como universales):
b = β0 + β1·nReglas + β2·tipoRegla(ponderado) + β3·nElementos + β4·ruidoPerceptivo + β5·(distractores similares).
Orden de magnitud inicial [C/M]: cada regla adicional ≈ +0,5 a +0,8 logit; tipo de regla "distribución de 3" ≈ +0,5 sobre "constante". Son valores iniciales de partida, no publicados.

## 2. Series numéricas

- Un generador con operadores cognitivos (ANSIG) mostró que todos los operadores predicen b significativamente [V]. Fuente: https://eldorado.tu-dortmund.de:443/bitstream/2003/38486/1/jintelligence-06-00020.pdf
- Sun, Liu & Luo (2019): las características del estímulo explicaron el 77 % de la varianza de b en series numéricas [V]. Fuente: https://frontiersin.org/articles/10.3389/fpsyg.2019.00884/pdf
- Predictores clásicos (Holzman, Pellegrino & Glaser 1983; Simon & Kotovsky 1963): nº de operaciones, tamaño de los números, nº de periodos, carga de memoria de trabajo, tipo de relación (aditiva < multiplicativa < alternante/entrelazada) [M].
- Series letra-número: se modelan igual (longitud del periodo, nº de reglas, saltos de alfabeto) [M].

## 3. Rotación mental

- Shepard & Metzler (1971): el tiempo de respuesta crece linealmente con el ángulo; los errores también aumentan con el ángulo [V cualitativo]. Fuente: https://en.wikipedia.com/wiki/Mental_rotation
- No se encontraron tasas de acierto por ángulo [no verificado]. Valor orientativo [M]: ~95 % a 0-60°, ~85-90 % a 120°, ~75-85 % a 180° en tareas de 2 alternativas, con adivinación del 50 %.
- Recomendación: b = b0 + β·ángulo/180 + γ·(3D vs 2D) + δ·(nº de rotaciones/ejes). Fijar c = .5 (2 alternativas). Usar 3PL con c fijo o corregir por adivinación; el 2PL sobrestima la capacidad en ítems binarios con azar alto.
- Evitar mezclar velocidad y exactitud: fijar un tiempo límite por ítem.

## 4. Vocabulario

- La frecuencia basada en subtítulos predice mejor el reconocimiento léxico que libros o prensa (SUBTLEX-ESP, Cuetos et al. 2011) [V]. Fuente: https://www.uv.es/revispsi/articulos2.11/1CUETOS.pdf
- LexTALE-Esp usa la frecuencia como criterio básico de dificultad [V]. Fuente: https://www.uv.es/revispsi/articulos1.14/3IZURA.pdf
- En alemán, la frecuencia SUBTLEX explicó la dificultad de ítems de conocimiento [V]. Fuente: https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10439082/
- No se encontró un coeficiente concreto frecuencia-b para ítems de opción múltiple en español. Estimación [M]: r ≈ -.5 a -.7 entre log-frecuencia y b del objetivo. Es una guía débil, que mejora si se añaden longitud, familiaridad y plausibilidad de los distractores.
- Riesgo de validez: el vocabulario depende de educación y L1 (cristalizada). No mezclar con θ fluido; reportar subescalas.

## 5. CAT con banco generado

- Regla SE < 0,3: ejemplo del NIH Toolbox, con mínimo de 12 ítems [V]. Fuente: https://link.springer.com/article/10.3758/s13428-018-1068-x. Un estudio de 2018 halló que la regla SE da el mejor equilibrio entre precisión y eficiencia [V].
- Con θ~N(0,1): SE = 0,3 ⇒ fiabilidad ≈ 1 − SE² = .91 [C]. En escala CI (SD 15), SE_CI = 15·0,3 = 4,5 puntos; IC95 ≈ ±8,8.
- Número de ítems [C, depende del banco]: un ítem 2PL bien dirigido con a=1,2 da información máx. a²/4 ≈ 0,36. SE = 0,3 requiere I = 11,1, es decir, ≈ 31 ítems ideales. Con a=1,5 (info 0,56), ≈ 20 ítems. Con a=0,8, ≈ 70. Planear 20-40 ítems por dominio, o por factor g compuesto, con tope de ~60.
- Ganancia: un CAT suele reducir longitud ~40-50 % a igual precisión [M].
- Para colas (|θ| > 2) el banco ha de tener b hasta ±3; si no, usar regla de parada de reducción predicha de SE (PSER) [V]. Fuente: https://eld.bl.uk/catalog/100105747728_0x000001
- Control de exposición, como randomesque (elegir al azar entre los 5 más informativos) o Sympson-Hetter, y balanceo de contenido (matrices, series, etc.). Con a priori, la selección por máxima información favorece ítems con a sobrestimado ("maldición del ganador") [V]. Fuente: https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11947018/ . Mitigar encogiendo a hacia 1 y limitando a ≤ 1,5.
- Para span de dígitos, usar puntuación separada (no 2PL): longitud máxima o suma, convertida con tabla.

## 6. Formas paralelas, práctica y longitud (Spearman-Brown)

- Spearman-Brown: k = ρ(1−r)/[r(1−ρ)], con ρ la fiabilidad objetivo y r la actual [C].
  - Subtest de 10 ítems con r = .70 ⇒ para ρ = .90 se necesita k = 3,86 (≈ 39 ítems).
  - r = .80 ⇒ k = 2,25 (≈ 23 ítems).
  - r = .60 ⇒ k = 6 (≈ 60 ítems).
  - Un compuesto de 6 subtests con r = .75 y correlaciones medias entre ellos de .45 da α_compuesto ≈ 6·.45/(1+5·.45) = .83 en consistencia entre subtests; la fiabilidad real del compuesto es mayor si se consideran las fiabilidades de cada subtest [C].
- Formas paralelas con semilla: generar cada forma muestreando clones de plantillas con restricción de b y a iguales (ítems isomorfos). Fijar la semilla en la URL (?s=) permite reproducir la forma sin guardar datos.
- Efecto de práctica en tests de razonamiento: ≈ +0,2 a +0,3 SD en repetición (Hausknecht et al. 2007, meta-análisis) [M, no verificado]. Con ítems nuevos por semilla, el efecto disminuye pero no desaparece (aprendizaje de reglas). Avisar de que repetir no es comparable.
- Fiabilidad de test-retest no estimable sin datos. Reportar solo fiabilidad condicional teórica (1−SE²) y advertir que es una cota superior.

## 7. Validación sin muestra: simulación Monte Carlo

Plan mínimo (ejecutable en Node en el repositorio, 1 vez, con semilla fija):
1. Simular N = 10 000 θ ~ N(0,1) (y una muestra uniforme [−3,3] para colas).
2. Parámetros verdaderos = a priori + error: b_verdadero = b_prior + ε, con ε ~ N(0, τ²). Tomar τ = sqrt(1 − R²)·SD(b). Con R² = .5 y SD(b) = 1,2, τ ≈ 0,85; con R² = .75, τ = 0,6. a_verdadero ~ logN(0, 0,3) distinta de la usada para puntuar.
3. Responder con el modelo 2PL (+ azar c si aplica), puntuar con parámetros a priori y EAP con prior N(0,1), mismo CAT.
4. Métricas: sesgo (media θ̂−θ) por intervalo de θ, RMSE, correlación θ,θ̂, cobertura del IC95 (θ̂ ± 1,96·SE) y longitud media del test. Objetivos orientativos: |sesgo| < 0,05 en |θ|<2, r > .90, cobertura 93-97 %.
- Esperable [V cualitativo]: el error de calibración sesga θ̂ hasta ≥ 0,3 SD en los extremos y subestima los SE [V]. Fuentes: https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11947018/ , https://pmc.ncbi.nlm.nih.gov/articles/PMC9228691
- Inflar SE por incertidumbre de parámetros [C, enfoque propio, no una fórmula publicada única]:
  - SE_total² = SE_EAP² + SE_param², con SE_param² ≈ τ²·Σ(a_i²·P_i·Q_i)² / (Σ a_i²·P_i·Q_i)² · … en la práctica: calcular SE_param por simulación (varianza de θ̂ entre réplicas con b perturbado) y ajustar un factor de inflación f (típico 1,2-1,5).
  - Alternativa más simple: reportar SE_total = f·SE con f derivado de la simulación (por ejemplo, f = RMSE/SE_medio).
- Comunicar: mostrar el CI como intervalo (p. ej. "CI estimado 108, rango 98-118"), no como un número puntual. Etiquetar como "estimación orientativa, sin normas propias".
- Honestidad sobre la validez: la escala (100, 15) es solo la transformación de un θ definido por un prior N(0,1). Sin muestra normativa, el CI equivale a un percentil bajo el supuesto de que la población que hace el test es N(0,1). Es probable que los participantes sean autoseleccionados (más altos). Avisar de ello.

## 8. Recomendaciones accionables
1. Diseñar cada ítem desde una plantilla con rasgos codificados y calcular b_prior con un LLTM de coeficientes explícitos (nº reglas, tipo, elementos, ruido, ángulo, frecuencia).
2. Documentar los coeficientes y revisarlos con simulación de sensibilidad; esperar R² de b de .5-.75.
3. Anclar cada banco con ítems en un rango amplio de b (−3 a +3) y a bajo-moderado (0,8-1,4).
4. Usar un CAT con EAP, prior N(0,1), SE < 0,3, mín. 12 y máx. 30-40 por dominio, con randomesque.
5. Incluir c fijo (1/k) en opción múltiple y 3PL con c fijo en rotación (c = .5).
6. Hacer una simulación Monte Carlo con error de b (τ = 0,6-0,9) y publicar sesgo, RMSE y cobertura.
7. Inflar SE con el factor de la simulación (≈1,2-1,5) y mostrar rangos.
8. Usar semillas en la URL para formas paralelas y avisar del efecto de práctica.
9. Vocabulario: b a priori desde log-frecuencia SUBTLEX-ESP más longitud y distractores, con peso menor.
10. Mostrar la advertencia de que no hay normas propias y que es solo orientativo.

## Lagunas / no verificado
R² concretos de Embretson, Primi y Arendasy & Sommer; tasas de acierto por ángulo; r frecuencia-b en español; efecto de práctica; mejora del CAT ~40-50 %.
