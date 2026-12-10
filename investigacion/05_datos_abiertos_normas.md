# 05. Datos abiertos y normas para anclar la puntuación

Fecha de investigación: 2026-12-10. Se hicieron unas 10 búsquedas y varias consultas directas a páginas. Todo lo marcado como **[NO VERIFICADO]** no se confirmó en la fuente primaria.

## Resumen

- **Usable con atribución (CC BY 4.0):** stimuli de rotación mental de Ganis & Kievit (2015) y el artículo de datos ICAR de Condon & Revelle (2016). Los números publicados (medias, porcentajes) son citables.
- **Pendiente de verificar:** la licencia del dataset ICAR en Harvard Dataverse. Hasta confirmarla, no asumir CC0.
- **No usar sin permiso:** los datos de openpsychometrics.org no tienen licencia declarada.
- **Sin norma abierta encontrada:** span de dígitos en adultos españoles con medias y DE por edad.
- **EsPal y SUBTLEX-ESP:** son de acceso libre según sus publicaciones, pero no encontré texto de licencia. Pedir confirmación a los autores antes de publicar derivados.

## 1. ICAR / SAPA (Harvard Dataverse)

- **Dataset:** "Selected ICAR Data from the SAPA-Project" (Condon & Revelle). Publicado en *Journal of Open Psychology Data*, 2016, DOI del artículo 10.5334/jopd.25 (Ubiquity/reference-global). Licencia del artículo: **CC BY 4.0**.
- **DOI del dataset:** 10.7910/DVN/AD9RVY, según un PDF secundario (`dev.scholarsbank.uoregon.edu`). La redirección a Dataverse devolvió contenido vacío. **[NO VERIFICADO]**
- **Licencia del dataset en Dataverse:** **[NO VERIFICADO]**. No pude leer la página de términos. Comprobar el apartado "Terms of Use" antes de usar.
- **Contenido:** unas 97.000 personas, 60 ítems de ICAR: 9 de series, 11 de matrices, 16 verbales y 24 de rotación 3D. Recogidos entre agosto de 2010 y mayo de 2013.
- **Estadísticos de ítem por tipo (% de acierto):** **no encontrados** en los resultados. Sería necesario descargar el archivo de datos y calcularlos. Esto es legítimo con una licencia abierta confirmada.
- **Uso propuesto:** calibrar la dificultad relativa entre tipos de ítem (con datos propios sería lo más fiable), y como referencia de la estructura factorial. No copiar ítems.

## 2. Open Psychometrics (`openpsychometrics.org/_rawdata`)

- **Datasets relevantes:**
  - `VIQT_data.zip`: test de vocabulario, 45 ítems, n = 12.173.
  - `MGKT_data.zip`: conocimiento general, 32 ítems de 5 opciones, n = 19.218.
  - `FSIQ_0.1_data.zip`: versión alfa, n = 3.194.
  - `IQ1.zip`: 25 ítems, n = 400.
- **Licencia:** **ninguna declarada**. La página dice "For general public edification", "All data is anonymous" y que los participantes fueron informados de que sus respuestas se usarían para investigación.
- **Conclusión legal:** sin licencia explícita, no hay permiso claro de reutilización. No redistribuir los ficheros ni incluir los ítems. Como mucho, citar agregados publicados, y pedir permiso al responsable del sitio si se quiere usar.
- Los ítems de vocabulario pueden estar protegidos por copyright, aunque los datos de respuesta sean otra cosa.

## 3. Normas de span de dígitos directo e inverso (adultos, España)

No encontré un artículo de acceso abierto con medias y DE por edad para dígitos directo e inverso en población española. Candidatos **[NO VERIFICADOS]**:

- Sebastián & Mediavilla, *Psicothema* (pii 4240): amplitud verbal de dígitos directos en 987 adultos de 35 a 90 años. Desciende con la edad. El PDF devolvió datos binarios y no pude leer las tablas. Revisar si es accesible y si incluye inversos.
- Tamayo et al., *Neurología* 2012 (NEURONORMA jóvenes): normas de dígitos ajustadas por edad y escolaridad. Acceso no comprobado.
- Congreso SEN 2023 (*Neurology Perspectives*): normas de dígitos directos e inversos para mayores españoles. Solo resumen.
- Iñesta et al., 2021: cita normas de WAIS-III para adultos españoles de 55 a 87 años. Sin verificar.

Mientras no haya una fuente verificada, el anclaje debe basarse en normas propias o en el manual Wechsler, solo como referencia.

## 4. EsPal y SUBTLEX-ESP

- **EsPal:** Duchon et al. (2013), *Behavior Research Methods*, DOI 10.3758/s13428-013-0326-1. Se describe como "freely available" en bcbl.eu/databases/espal. La página de bcbl.eu no mostró licencia. Contacto de los autores en el artículo. **Licencia: [NO VERIFICADO]**.
- **SUBTLEX-ESP:** Cuetos et al. (2011), *Psicológica*. Basado en subtítulos de 41,5 millones de palabras. No encontré página de descarga ni licencia. **[NO VERIFICADO]**
- **Uso para dificultad de vocabulario:** sí es adecuado. Las frecuencias de palabra son el predictor más usado de dificultad léxica. Son útiles para ordenar palabras por dificultad. Usarlas como indicador, no como norma de población.

## 5. Rotación mental (Ganis & Kievit, 2015)

- **Artículo:** *Journal of Open Psychology Data* 3, e3 (2015), con licencia **CC BY 4.0** (según búsqueda; **[NO VERIFICADO]** en la página original).
- **Stimuli:** 48 objetos 3D con sus rotaciones, 384 imágenes en total, con pistas de sombreado. Una mitad se puede alinear por rotación sobre el eje vertical y la otra no.
- **Datos:** piloto con N = 54 (edad y sexo). Están en figshare. Pedir citar el artículo.
- **Tasas de acierto por ángulo:** **no obtenidas**. El artículo describe una tendencia lineal de tiempos y errores con la disparidad angular. Para las cifras exactas hay que descargar el dataset de figshare.

## Qué se puede usar y para qué

| Recurso | Uso legal claro | Para qué |
|---|---|---|
| Ganis & Kievit 2015 (CC BY 4.0) | Sí, con atribución | Stimuli y tendencia de dificultad angular |
| Condon & Revelle 2016 (artículo CC BY 4.0) | Sí, el artículo | Estructura de los ítems ICAR |
| ICAR dataset en Dataverse | **Pendiente** de licencia | Estadísticos por tipo de ítem |
| Open Psychometrics VIQT/MGKT | **No** sin permiso | Solo cita de contexto |
| EsPal / SUBTLEX-ESP | **Pendiente** de licencia | Frecuencias léxicas para dificultad |
| Normas de dígitos en España | Ninguna verificada | Anclaje, requiere fuente |

## Pasos siguientes

1. Confirmar la licencia del dataset ICAR en Dataverse (DOI 10.7910/DVN/AD9RVY, no verificado).
2. Escribir a los autores de EsPal y SUBTLEX-ESP pidiendo permiso explícito para uso en una web gratuita.
3. Escribir al responsable de openpsychometrics.org si se quieren usar los datos VIQT.
4. Leer las tablas de Sebastián & Mediavilla y de NEURONORMA para obtener medias y DE de dígitos.
