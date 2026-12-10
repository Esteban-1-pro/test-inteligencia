# 02. Bancos de ítems de inteligencia de dominio público o licencia abierta

## Resumen ejecutivo

- **ICAR no puede publicarse en una web pública.** Aunque el proyecto se describe como "public domain", la distribución actual (PsychArchives) está bajo una **Scientific Use License v1**, de uso académico exclusivo. Publicar los ítems online "puede invalidarlos para la investigación" según la propia FAQ.
- La dirección del proyecto es **icar-project.com** (no .org); la información de la web del proyecto sugiere que su contenido se ha trasladado allí.
- **Raven, WAIS y Mensa: no usar.** Los ítems de Raven tienen copyright de Pearson (© NCS Pearson) y están sujetos a marca registrada y a restricciones de reproducción. WAIS es de Pearson y Mensa tiene material protegido.
- **Alternativa recomendada:** generar matrices y series propias de forma procedimental (licencia propia o MIT), y tareas de span de memoria con implementaciones MIT en JavaScript.

## 1. ICAR (International Cognitive Ability Resource)

**Licencia y condiciones** (fuente: página de la Universidad Técnica de Dortmund, https://sms.statistik.tu-dortmund.de/en/research/projects/completed-research-projects/international-cognitive-ability-resource-icar/):
- Los tests, generadores automáticos de ítems y datos (ZPID_Einreichung.zip, ~1,05 GB) se distribuyen en PsychArchives bajo **Scientific Use License v1** (texto: https://doi.org/10.23668/psycharchives.4988; también https://www.psycharchives.org/en/item/7466aa16-69bd-49ea-baef-7f828f5b223f).
- "ICAR is intended for academic use exclusively": requiere afiliación académica. No se permite uso en webs de carácter comercial ni **uso no comercial en páginas personales**.
- Cubre la docencia, pero **no compartir los materiales en cursos abiertos**.
- El readme.txt del mismo depósito está bajo **CC-BY 4.0** (https://creativecommons.org/licenses/by/4.0/), pero el material de ítems no.
- Puntuación: "free to score ICAR items using any psychometric procedure for binary items".
- Ha terminado la inclusión de nuevos materiales por falta de financiación.

Fuente de la PsychArchives: https://psycharchives.org/en/item/be35b8b4-2bc7-4691-964d-52cfc1cf17a9

**Conclusión:** no publicar ítems ICAR en GitHub Pages. Sí se puede citar el proyecto y enlazar a la fuente oficial, y usar ICAR para uso académico propio en un entorno no público. Para una web pública, hay que pedir permiso expreso a los autores o usar alternativas.

**Ítems y estructura** (Condon & Revelle, 2014, *Intelligence* 43, 52–64; resumen y datos según https://personality-project.org/revelle/publications/condon.icar.14.pdf):
- Cuatro tipos de ítem: Matrix Reasoning, Letter-Number Series, Verbal Reasoning y 3D Rotation.
- Companion de datos (Journal of Open Psychology Data, 2016; https://doaj.org/article/e90aa359ea554359931b440c40c0f737): 60 ítems (9 series, 11 matrices, 16 razonamiento verbal, 24 rotación 3D).
- ICAR16 (16 ítems) es la muestra oficial; la FAQ de Dortmund menciona un "Sample Test" de 12 ítems, "sorprendentemente robusto".
- Muestra de ~97.000 participantes online más muestra universitaria presencial (según el resumen del artículo).

**Parámetros psicométricos:** no he podido verificar valores concretos de dificultad, discriminación ni fiabilidad por ítem a partir del texto completo, así que **no los reporto como cifras**. Sí consta: un estudio de 2020 (https://doi.org/10.1177/0734282920943455) reporta que ICAR16 correlaciona con el CI total del WAIS-IV (r = .81), aunque pide replicación. Para parámetros exactos, hay que consultar el PDF de Condon & Revelle 2014 y el Apéndice A del material suplementario.

## 2. Alternativas con licencia abierta

**Matrices generadas procedimentalmente**
- **Corvus** (https://github.com/Thimbleby/Corvus): generador automático de tests tipo Raven, en **JavaScript**, licencia **GPL-3.0**. Incluye Corax para diseñar ítems sin programar. Ojo: GPL-3 es copyleft; si se integra código, la web resultante debe ser GPL. Usarlo como referencia de diseño o generar ítems propios sin copiar código.
- **matRiks** (paquete R, código abierto, reglas espaciales y lógicas; https://pmc.ncbi.nlm.nih.gov/articles/PMC12405199): no está en JavaScript, licencia no verificada.
- **raven-gen** (Python, https://pypi.org/project/raven-gen/0.1.0): generador estilo RAVEN dataset; licencia no verificada.

Recomendación: diseñar **matrices propias** con reglas (progresión, suma, rotación, constancia) y generar ítems en JS. Es lo más seguro.

**Series numéricas**: generadores propios trivial en JS (progresiones aritméticas, geométricas, Fibonacci-like, cuadráticas). Sin fuente externa que licenciar; sólo hay que documentar que son ítems originales.

**Span de memoria (digit span)** implementables en JS:
- **vekteo/digit_span_jspsych** (https://github.com/vekteo/digit_span_jspsych): MIT, JavaScript, sobre jsPsych.
- **expfactory-experiments/digit-span** (https://www.github.com/expfactory-experiments/digit-span): MIT, JavaScript.
- **exios66/digit-span-test** (https://awesome.ecosyste.ms/projects/github.com%2Fexios66%2Fdigit-span-test): metadatos dicen MIT, pero el README tiene un placeholder; **verificar el LICENSE antes de usar**.
- Evitar **Digit Span Tester** (SourceForge, GPLv2/v3; https://digitspantester.sourceforge.io) si no se quiere copyleft.

Nota: el digit span es una medida de memoria de trabajo, no de inteligencia general; conviene tratarlo como tarea complementaria.

## 3. Riesgo de copyright: qué NO usar

- **Raven's Progressive Matrices / Raven's 2**: Pearson declara copyright y marca registrada; prohíbe reproducir sin permiso por escrito y las adaptaciones (fuentes: https://www.pearsonclinical.co.uk/content/dam/school/global/clinical/uk-clinical/files/ravens-2-sample-score-report-paper-form.pdf y https://www.talentlens.com/content/dam/school/global/Global-Talentlens/uk/Assessments/RavensAdaptive/Ravens-Adaptive-Manual.pdf). Que sea antiguo (1938) no implica dominio público de las ediciones actuales. Tampoco usar ítems que "imiten" Raven con texto o figuras casi idénticos.
- **WAIS (Pearson)**: material protegido y de uso restringido a profesionales cualificados.
- **Mensa**: sus tests son propiedad de la organización; no reutilizar.
- **Cualquier banco de ítems con licencia "uso académico" o "no comercial" sin permiso explícito**: ICAR entra aquí.

Regla práctica: sólo se publica lo que se haya creado desde cero o lo que tenga licencia explícita de redistribución (CC-BY, MIT, GPL con código y ítems enlazados). Citar siempre la fuente y no copiar textos literales de manuales.

## Fuentes principales

- ICAR Dortmund: https://sms.statistik.tu-dortmund.de/en/research/projects/completed-research-projects/international-cognitive-ability-resource-icar/
- PsychArchives ICAR: https://psycharchives.org/en/item/be35b8b4-2bc7-4691-964d-52cfc1cf17a9
- Condon & Revelle 2014: https://personality-project.org/revelle/publications/condon.icar.14.pdf
- JOPD 2016 (datos): https://doaj.org/article/e90aa359ea554359931b440c40c0f737
- Corvus: https://github.com/Thimbleby/Corvus
- Pearson Raven's 2: https://www.pearsonclinical.co.uk/content/dam/school/global/clinical/uk-clinical/files/ravens-2-sample-score-report-paper-form.pdf

*Limitaciones:* no se leyó el texto completo de la Scientific Use License ni del artículo de 2014; los puntos sobre licencias de Corvus, matRiks, raven-gen y los digit span con licencia no confirmada deben verificarse en sus repositorios.
