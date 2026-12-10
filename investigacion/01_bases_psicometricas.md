# Bases psicométricas para un test de inteligencia online breve (20-40 min)

Nota de método: las URL marcadas [leída] se consultaron en esta investigación; las marcadas [no verificada en texto] provienen de la búsqueda o de conocimiento previo, y las cifras concretas deben confirmarse en la fuente antes de publicarlas. El PDF de Condon & Revelle (2014) no pudo extraerse como texto, así que los valores de fiabilidad del ICAR son aproximados.

## 1. Modelo CHC, factor g y qué se puede medir en web

- CHC integra la teoría Gf-Gc de Cattell-Horn y el modelo de tres estratos de Carroll: estrato III = g; estrato II = ~9-10 capacidades amplias; estrato I = decenas de capacidades estrechas (Schneider & McGrew, 2012/2018).
- Capacidades amplias relevantes: Gf (razonamiento fluido), Gc (conocimiento comprensivo/verbal), Gv (procesamiento visoespacial), Gq (conocimiento cuantitativo), Gwm (memoria de trabajo), Gs (velocidad de procesamiento), Ga (auditiva), Glr (almacenamiento y recuperación a largo plazo).
- Viabilidad en web sin supervisión:
  - Buena: Gf (matrices, series), Gv (rotación mental 3D, matrices), Gq (series numéricas, aritmética breve), Gc verbal (analogías, razonamiento verbal; ojo con sesgo cultural/idiomático).
  - Aceptable con cuidado: Gwm (span de dígitos o n-back; depende de la latencia del navegador y de la distracción; usar tiempos medidos en cliente con tolerancia).
  - Poco recomendable: Gs de precisión (latencias de dispositivo), Ga (audio no controlado) y Glr.
- Un único puntaje de "CI" es una estimación de g: en una batería breve, Gf+Gv+Gq+Gc aportan la mayor carga en g. Gf tiene la saturación más alta en g.
- Fuentes:
  - Schneider & McGrew (2018), "The CHC theory of cognitive abilities", en Flanagan & McDonough (eds.), Contemporary Intellectual Assessment, 4.ª ed. Resumen: https://en.wikipedia.org/wiki/Cattell%E2%80%93Horn%E2%80%93Carroll_theory [no verificada en texto]
  - Canivez & Youngstrom (2019), críticas a CHC: https://www.ux1.eiu.edu/~glcanivez/Adobe pdf/Publications-Papers/Canivez & Youngstrom (2019) CHC Challenges.pdf [no verificada en texto]
  - Carroll (1993), Human Cognitive Abilities (libro).

## 2. Escala CI y clasificación

Conversión puntuación bruta → CI:

- z = (X − μ_norma) / σ_norma
- CI = 100 + 15·z
- Percentil = 100 · Φ(z), con Φ la función de distribución normal estándar.
- Con IRT: z = (θ̂ − μ_θ) / σ_θ, donde μ_θ y σ_θ vienen de la población de referencia (ver sección 5).

Referencias de percentil: CI 70 → 2,3; 80 → 9,1; 85 → 15,9; 90 → 25; 100 → 50; 110 → 75; 115 → 84; 120 → 91; 130 → 97,7; 145 → 99,9.

Clasificación Wechsler (WAIS-IV/WISC-V) con etiquetas en español:

| CI | Etiqueta |
|---|---|
| ≥ 130 | Muy superior |
| 120-129 | Superior |
| 110-119 | Medio alto |
| 90-109 | Medio |
| 80-89 | Medio bajo |
| 70-79 | Límite (fronterizo) |
| < 70 | Extremadamente bajo |

Con un test breve y sin norma propia, se recomienda reportar bandas amplias y no cifras exactas. No dar CI inferiores a ~70 o superiores a ~145: la estimación en los extremos es poco fiable.

Fuente: Wechsler / Pearson, WAIS-IV Technical Manual (clasificaciones descriptivas) https://www.pearsonassessments.com [no verificada en texto].

## 3. Fiabilidad, SEM e intervalos de confianza

- Alfa de Cronbach: α = k/(k−1) · (1 − Σσ²_i / σ²_X), con k ítems. Para ítems dicotómicos equivale a KR-20. Revelle recomienda complementar con omega jerárquico/total.
- Spearman-Brown, para estimar el efecto de la longitud: r_nuevo = n·r / (1 + (n−1)·r), con n = factor de cambio de longitud.
- Error típico de medida: SEM = DE · √(1 − r_xx). Con DE = 15:
  - r = 0,95 → SEM ≈ 3,4
  - r = 0,90 → SEM ≈ 4,7
  - r = 0,85 → SEM ≈ 5,8
  - r = 0,80 → SEM ≈ 6,7
  - r = 0,70 → SEM ≈ 8,2
- Intervalo de confianza, como en los informes Wechsler: se centra en la puntuación verdadera estimada, CI_estimado = r·(CI_obs − 100) + 100, con error típico de estimación SE_est = DE · √(r(1−r)). IC 90% = CI_est ± 1,645·SE_est; IC 95% = CI_est ± 1,96·SE_est.
- Ejemplo: r = 0,85, CI observado 120 → CI_est = 117; SE_est = 15·√(0,85·0,15) = 5,36; IC 95% = 117 ± 10,5 = [106,5; 127,5].
- Con IRT, el SEM es condicional: SE(θ) = 1/√I(θ), donde I(θ) es la información del test. La fiabilidad empírica es r ≈ 1 − SE²/σ²_θ. Informar el IC con el SE(θ) propio de cada persona, no con un SEM único.
- Un test de 25-40 ítems de Gf/Gv/Gq/Gc con buenos ítems puede alcanzar α ≈ 0,85-0,90. Un test de 16 ítems queda en α ≈ 0,8 (ver ICAR16, sección 5).
- Fuentes:
  - Revelle & Condon (2019), Reliability from α to ω: https://personality-project.org/revelle/publications/reliability-final.pdf [aparece en resultados de búsqueda, no leída]
  - Revelle (2018), tutorial de alfa/omega (paquete psych para R).

## 4. TRI / IRT

- Modelo 2PL: P(X_i=1 | θ) = 1 / (1 + exp(−a_i(θ − b_i))). a_i = discriminación, b_i = dificultad. Rasch = 1PL con a_i = 1 (o a común). El 3PL añade un parámetro de azar c_i (útil en opción múltiple con 4-6 alternativas; c ≈ 1/nº de opciones). Usar 2PL si se publican a y b; si se usa opción múltiple, valorar 3PL con c fijado.
- Función de información del ítem (2PL): I_i(θ) = a_i² · P_i(θ) · (1 − P_i(θ)). Información del test: I(θ) = Σ I_i(θ). SE(θ) = 1/√I(θ).
- Estimación EAP con parámetros fijos (algoritmo simple para un test pequeño):
  1. Rejilla de cuadratura, p. ej. θ_q = −4, −3,9, …, 4 (81 puntos) con prior N(0,1): w_q ∝ φ(θ_q).
  2. Verosimilitud: L(θ_q) = Π_i P_i(θ_q)^{x_i} · (1 − P_i(θ_q))^{1−x_i}.
  3. EAP: θ̂ = Σ θ_q · L(θ_q) · w_q / Σ L(θ_q) · w_q.
  4. Error: SE = √( Σ (θ_q − θ̂)² L(θ_q) w_q / Σ L(θ_q) w_q ) (desviación posterior).
- El EAP está sesgado hacia la media del prior (contracción); con pocos ítems, las puntuaciones extremas se acortan. Para un test no adaptativo corto es más honesto mostrar bandas amplias que una cifra única.
- Ítems omitidos o por tiempo: tratarlos como ausentes (no como erróneos) en la verosimilitud, o penalizar según una regla declarada de antemano. Documentar la regla.
- Test adaptativo (CAT): elegir el siguiente ítem con máxima I(θ̂). Solo es viable con un banco calibrado de >100 ítems; no es realista sin muestra propia.
- Fuentes:
  - Embretson & Reise (2000), Item Response Theory for Psychologists (libro).
  - Paquete mirt (Chalmers 2012, J. Stat. Softw.) https://www.jstatsoft.org/article/view/v048i06 [no verificada en texto]
  - Kolen & Brennan (2014) para equiparación y escalas.

## 5. Normas y cómo aproximarlas honestamente

Cómo se obtienen normas formales: muestra estratificada (edad, sexo, educación, región), típicamente N ≥ 1.000 repartido por tramos de edad, con tablas de conversión por tramo (a menudo suavizadas por continuous norming / modelos GAMLSS). Requiere muestreo probabilístico, que una web voluntaria no ofrece (autoselección, gente con más educación).

Sin muestra propia, opciones de menor a mayor honestidad:

1. Usar ítems de dominio público con parámetros y datos publicados: el ICAR (Condon & Revelle, 2014). Ítems de matrices (11), series de letras y números (9), razonamiento verbal (16) y rotación 3D (24) en la versión de 60 ítems; el ICAR16 toma 4 de cada tipo. Datos de ~97.000 personas vía SAPA (muestra de conveniencia web, sesgada a población con estudios, de EE. UU. mayoritariamente). El artículo reporta fiabilidades de orden α ≈ 0,8 (ICAR16) y mayor en el conjunto completo [valores exactos: verificar en el artículo]. Un estudio de 2020 (n = 97, estudiantes) halló correlación alta de ICAR16 con el WAIS-IV (cifra citada en búsqueda: r ≈ 0,81; no verificada) y recomienda réplicas.
2. Calibrar los parámetros a, b de cada ítem con los datos SAPA/ICAR publicados (Journal of Open Psychology Data, 2016: https://doaj.org/article/e90aa359ea554359931b440c40c0f737; datos en Dataverse) y fijar la escala θ ~ N(0,1) en esa muestra. Con esos parámetros, θ̂ queda en la métrica de la muestra SAPA, no de la población general.
3. Pre-norma propia: recoger los primeros N respuestas (objetivo ≥ 300-500) y recalibrar. Enlazar a la escala ICAR con ítems ancla comunes (equiparación). Declarar "norma provisional".
4. Anclaje externo: si se aplicaran a la vez un test con norma (WAIS, Raven) a una submuestra, se pueden calibrar las equivalencias (regresión o equiparación lineal). Más costoso.

Regla práctica: CI_reportado = 100 + 15·(θ̂ − μ_ref)/σ_ref, donde μ_ref y σ_ref son la media y DE de θ en la muestra de referencia. Etiquetar el resultado como "estimación respecto a una muestra de referencia online" y no como "CI poblacional".

Efecto Flynn y edad: los CI deben ajustarse por edad (la capacidad fluida cae con la edad adulta). Sin normas por edad, advertir que la puntuación no está corregida por edad.

Fuentes:
- Condon & Revelle (2014), The International Cognitive Ability Resource, Intelligence 43, 52-64: https://personality-project.org/revelle/publications/condon.icar.14.pdf [PDF no extraíble como texto]
- Proyecto ICAR (Univ. de Cambridge, Psychometrics Centre; dominio público y código abierto) [leída]: https://www.psychometrics.cam.ac.uk/research/the-international-cognitive-ability-resource-icar
- Datos SAPA, J. Open Psychol. Data: https://doaj.org/article/e90aa359ea554359931b440c40c0f737
- Validación ICAR16 vs WAIS-IV (Educ. Psychol. Meas., 2020): https://journals.sagepub.com/doi/pdf/10.1177/0734282920943455 [aparece en búsqueda, no leída]
- Sitio del proyecto (redirige a TU Dortmund): https://sms.statistik.tu-dortmund.de/en/research/projects/completed-research-projects/international-cognitive-ability-resource-icar/

## 6. Limitaciones, ética y disclaimers

Marco: ITC Guidelines on Computer-Based and Internet-Delivered Testing (2005; publicadas en Int. J. Testing 6, 143-172, 2006), organizadas en cuatro ejes: aspectos tecnológicos, calidad, control y seguridad. Actualizadas por las ITC/ATP Guidelines for Technology-Based Assessment (2022). Complementarias: Standards for Educational and Psychological Testing (AERA/APA/NCME, 2014) y el código ético de la APA, norma 9 (evaluación).

- Fuentes:
  - ITC guidelines (resumen BPS) [leída en búsqueda]: https://www.bps.org.uk/node/9367
  - Cambridge (Ind. Organ. Psychol.): https://www.cambridge.org/core/journals/industrial-and-organizational-psychology/article/abs/international-test-commission-guidelines-on-computerbased-and-internetdelivered-testing/F5CD98F957D779E5F05979DBF072CABA
  - Listado Buros (incluye ITC/ATP 2022): https://buros.org/standards-codes-guidelines/
  - Aust. Psych. Soc., online testing: https://psychology.org.au/APS/media/Resource-Finder/Testing/Online-psychological-testing.pdf
  - ITC: https://www.intestcom.org
  - APA Ethics Code, norma 9: https://www.apa.org/ethics/code

Disclaimers mínimos (texto sugerido en la web):

1. Uso solo orientativo, educativo y de entretenimiento; no es un instrumento clínico ni sustituye una evaluación por un psicólogo colegiado.
2. No sirve para diagnóstico, selección de personal, decisiones educativas, acceso a sociedades de alto CI ni fines legales.
3. El resultado es una estimación con margen de error amplio (mostrar IC 90/95%); puede variar entre intentos y por sueño, estrés, dispositivo o distracciones.
4. Las normas son provisionales y se basan en datos publicados de una muestra online no representativa; no equivalen a un CI de WAIS/WISC.
5. Entorno no supervisado: no se garantiza identidad ni condiciones estándar; los ítems pueden filtrarse.
6. Mide un subconjunto de capacidades (razonamiento, visoespacial, numérica, verbal); no abarca creatividad, inteligencia emocional ni práctica.
7. Privacidad: informar qué datos se guardan, base legal y finalidad (RGPD en la UE), consentimiento explícito para usar respuestas anónimas en calibración, derecho de supresión, sin datos personales innecesarios.
8. Menores: no ofrecer a menores de 16-18 años sin consentimiento parental; tono cuidadoso con resultados bajos y enlace a recursos profesionales.
9. Accesibilidad: avisar que el test no es válido para quien no tenga el idioma, la visión o la motricidad necesarias; ofrecer contraste y tamaños adaptables.
10. Seguridad e integridad: no mostrar ítems ni respuestas tras el test, aleatorizar el orden, registrar tiempos, evitar copias; no reutilizar ítems con copyright (Raven, WAIS): usar ítems propios o de dominio público (ICAR).

## Resumen de decisiones recomendadas

- Batería de 30-40 ítems (matrices, series, rotación 3D, razonamiento verbal, numérico), 25-35 min, 2PL con EAP, parámetros ICAR/SAPA en la fase inicial.
- Reportar CI = 100 + 15z como banda (p. ej. ±1 SE(θ) convertido), con etiqueta Wechsler y disclaimers visibles antes y después del test.
- Recoger datos anónimos con consentimiento y recalibrar parámetros y normas tras ≥ 500 respuestas.
