# Revisión psicométrica y lingüística de los bancos verbales

Archivos revisados: `docs/js/items.js` (`VERBAL_BANK`, 29 ítems; `VERBAL_BANK_EN`, 30 ítems) y `docs/js/i18n.js` (`verbalPractice`, ES y EN). No se ha modificado ningún archivo.

Metodología: comprobación de cada clave y de cada distractor contra el DRAE (ES) y Merriam-Webster/Cambridge (EN), según mi conocimiento de las acepciones. No se hicieron consultas web, porque ningún caso requería verificación externa. Los índices son de base 0 dentro de cada array (el `índice` 0 es "Perro es a ladrar…"). `b` es la dificultad a priori actual.

Hallazgo global: ninguna clave es errónea. Los problemas son de calibración, de pistas en el enunciado, de distractores arrastrados de la versión ES que no funcionan en inglés y de una analogía mal formada en EN. Hay dos fallos sistémicos:

1. **Pista por glosa en el enunciado (ES).** Los ítems 11 (dilatar), 17 (prolijo) y 25 (prístino) incluyen una definición entre paréntesis. La versión EN no la lleva, así que el mismo constructo mide cosas distintas en cada idioma.
2. **Distractores calcados del español que no tienen sentido en inglés** (`paltry`, `staunch`, `nefarious`). Esos distractores son eliminables por descarte, lo que baja la dificultad real.

## Tabla de ítems con problema

| Idioma | Índice | Enunciado | Problema | Gravedad | Corrección propuesta |
|---|---|---|---|---|---|
| EN | 22 | Prodigal is to miser as loquacious is to… | La analogía mezcla categorías gramaticales: *prodigal* es adjetivo y *miser* es sustantivo, mientras que las opciones son adjetivos. Además "prodigal" evoca "the prodigal son" (el que regresa), no solo "derrochador". | Media | Enunciado: "Spendthrift is to miser as talkative person is to…" (opciones sustantivo: "recluse"…) o, más simple, **"Prodigal is to miserly as loquacious is to…"** con las mismas opciones. Mantener b 1.1. |
| EN | 25 | Opposite of “pristine” (opciones: corrupted, original, pure, ancient, primitive, intact) | Los 5 distractores son sinónimos de *pristine* (Merriam: "original, earliest" / "pure, untouched"), así que la clave es la única opción distinta y se resuelve por descarte, sin saber la palabra. "Corrupted" es un antónimo discutible (el natural es *spoiled / soiled / dirty*). | Media | Opciones: **["soiled", "pure", "ancient", "intact", "elegant", "hasty"]**, con clave "soiled" (mezcla sinónimos con distractores neutros). Mantener b 1.4. |
| ES | 25 | Antónimo de «prístino» (puro, original): | La glosa regala el significado. Como los 5 distractores son sinónimos de la glosa, la clave ("alterado") sale por descarte. Además el DRAE da "antiguo, primero, original", por lo que "antiguo" y "primitivo" son sinónimos y no antónimos. | Media | Quitar la glosa: **"Antónimo de «prístino»:"** con opciones **["alterado", "puro", "antiguo", "intacto", "elegante", "rápido"]**. b 1.4 (o 1.5 sin glosa). |
| EN | 18 | Synonym of “paltry” (brave, festive, musical, frequent, valuable) | Los distractores *brave, festive, musical* son restos de la versión ES ("baladí" ~ balada, valiente) y carecen de sentido en inglés. El ítem se resuelve por descarte, y "valuable" es el único distractor plausible. | Media | Opciones: **["insignificant", "pallid", "palatable", "generous", "frequent", "valuable"]** (parónimos: pallid, palatable). b 0.9 (paltry es menos frecuente de lo que sugiere 0.7). |
| EN | 20 | Synonym of “staunch” (acidic, bitter, mild, nearby, weak) | Los distractores *acidic, bitter, mild, nearby* están calcados de "acérrimo" (ácido, amargo, templado, cercano) y no funcionan para *staunch*. "Nearby" y "acidic" son absurdos y fáciles de descartar. | Media | Opciones: **["steadfast", "stale", "stealthy", "fickle", "hesitant", "bitter"]**. b 0.9 (sin cambios). |
| ES | 16 | Sinónimo de «diligente»: aplicado | El DRAE define "diligente" como "cuidadoso, exacto y activo" y "pronto, ligero en el obrar". "Aplicado" (estudioso, con aplicación) no es sinónimo estricto. Algún hablante dudará con "inteligente" o "amable", y el ítem premia al que descarta los parónimos en *-ente*. | Media | Clave **"solícito"** o, mejor, **"cuidadoso"**, con las demás opciones iguales y "aplicado" como distractor. Bajar b a 0.3. |
| ES | 12 | Escaso (antónimo) b=0.0 | Mala calibración: "escaso/abundante" es léxico de uso cotidiano y lo resuelve casi cualquier adulto. Está por encima de "obsoleto" (-0.4) y de "dilatar" (-0.2), que son claramente más difíciles. | Media | **b = -0.9**. Mismo problema en EN (índice 12, "scarce", b 0.0). Propongo **b = -0.8** en EN. |
| ES | 11 | Antónimo de «dilatar» (ensanchar): contraer | La glosa "(ensanchar)" fija la acepción y facilita la respuesta. Sin ella, "retrasar" también es una acepción DRAE de "dilatar" (diferir), pero el distractor es un sinónimo y no un antónimo, así que no hay ambigüedad real. Opciones "ampliar/extender/estirar" son sinónimos de la glosa y la clave es la única distinta (efecto de descarte). | Baja | Cambiar a **"Antónimo de «dilatar» (un metal):"** o quitar la glosa; o mantener y asumir el tipo de ítem. Con b = -0.2 es razonable. |
| ES | 17 | Antónimo de «prolijo» (extenso en exceso): conciso | La glosa regala el significado. Además el DRAE da una segunda acepción de "prolijo" ("cuidadoso, esmerado"), de modo que "minucioso" y "pulcro" funcionan como distractores con sentido propio sin cuestionar la clave. | Baja | Quitar la glosa: **"Antónimo de «prolijo»:"** y **subir b a 0.8** (sin glosa es más difícil). EN ("verbose", b 0.6) no lleva glosa; mantener b 0.6 y alinear ambos idiomas. |
| EN | 11 | Opposite of “expand” b=-0.2 | "expand/contract" es de nivel muy básico. EN es sensiblemente más fácil que su equivalente ES ("dilatar"). | Baja | **b = -1.0**. |
| EN | 15 | Synonym of “meagre” → scanty | La clave ("scanty") es menos frecuente que el término del enunciado, y *meagre* (UK) es muy común ("meagre salary"). | Baja | Clave **"sparse"** o **"inadequate"** y **b = 0.3**. |
| ES | 9 | Termómetro es a temperatura como barómetro es a… presión | "Altura" es defendible como distractor (barómetro aneroide/altímetro) y "lluvia" como uso popular ("el barómetro anuncia lluvia"). La relación pretendida es "mide → magnitud", y ambos distractores son más débiles, pero un hablante técnico podría dudar. | Baja | Sustituir "altura" por **"temperatura" no** (repetiría). Mejor: **["presión", "volumen", "sonido", "distancia", "velocidad", "peso"]**. Mismo cambio en EN. b = -0.8 (es de nivel fácil). |
| ES/EN | ES 21, EN 18 | Baladí / paltry (b 1.0 / 0.7) | En ES "baladí" y "pusilánime" tienen ambas b 1.0, y "baladí" es más raro que "pusilánime". En EN "paltry" va por debajo de "meagre" y "diligent", que son más comunes. | Baja | ES: **baladí b 1.3** y pusilánime 1.0. EN: ver arriba (paltry 0.9). |
| ES | 10 | Sinónimo de «obsoleto», b -0.4 | Calibración algo baja respecto de analogías sencillas, pero aceptable. Distractores *obstinado/oscuro/absoluto* son parónimos útiles. | Baja | Sin cambio; si se reordena, **b = -0.3**. |
| ES | 14 | Hipótesis es a experimento como acusación es a juicio | La relación (algo que se somete a prueba/contraste) es correcta pero abstracta, y la analogía mezcla campos (ciencia/derecho). No hay segunda clave. Sesgo cultural leve: requiere familiaridad con el método científico y el proceso penal. | Baja | Sin cambio. Opcional: b 0.3 → 0.4. |
| ES/EN | ES 8, EN 8 | Arquitecto/edificio como compositor/sinfonía | Léxico culturalmente cargado (música clásica). El ítem es sencillo pero no neutro. | Baja | Aceptable. Si se busca neutralidad: "Panadero es a pan como escritor es a…" (libro). |

## Calibración y orden relativo

El orden global es razonable. Estos son los desajustes relevantes para el modelo de 2PL/Rasch que use los `b`:

- **ES `escaso` (0.0) y EN `scarce` (0.0)** son mucho más fáciles que sus vecinos. Bajar a -0.9 y -0.8.
- **EN `expand` (-0.2)** debe bajar a -1.0.
- **ES `diligente` (0.5)** y **EN `diligent` (0.5)** son más fáciles que `efímero` (0.2): bajar a 0.3.
- **ES `baladí` (1.0)** debe subir a 1.3 porque es una palabra más rara que `pusilánime`.
- **EN `pusillanimous` (1.6)** es coherente con su rareza en inglés, pero está 0.6 por encima del equivalente ES (1.0). Esa diferencia es defendible. Documentar que el banco EN no es una traducción literal y que los `b` no son comparables entre idiomas.
- **EN `pertinacious` (1.2)** es una palabra muy rara en inglés (más que `pertinaz` en español). Subir a 1.4.
- **Escalones ausentes en la zona alta**: tras `proceloso`/`obstreperous` (1.8) no hay ítems por encima de 1.6, y hay pocos en 1.0–1.5 para el rango más informativo. Añadir 2 o 3 ítems en 1.0–1.7 (ej. analogías de relación abstracta) mejoraría la precisión en el extremo superior.

## Sesgo cultural o regional

- No se detectan términos exclusivos de un país: "maullar, relinchar, mugir, piar, rugir, balar" son estándar. "Pincel, lienzo, marco" son universales.
- Léxico muy literario (`proceloso`, `nefando`, `prístino`, `baladí`, `conspicuo`) mide vocabulario culto y correlaciona con nivel educativo y lectura, no solo con capacidad. Es inherente al constructo Gc. Conviene advertirlo en el aviso del test.
- ES `conspicuo`: en español significa "ilustre, sobresaliente", mientras que en inglés *conspicuous* significa "visible/llamativo". Es un falso amigo que penaliza al bilingüe. No es un error.
- EN `recondite` (1.5) y `abstruse` (1.3) son casi sinónimos. Si aparecen en la misma sesión, la clave de uno ("obscure") puede orientar sobre la del otro. Comprobar que `genVerbal` no los sirve juntos, o evitar solapes semánticos con una etiqueta de campo.

## Versión inglesa e ortografía

- La ortografía es coherente y británica: `grey`, `colour`, `meagre`. Mantenerlo en todo el producto. Si hubiese alguna cadena EN con `color` o `gray` en la interfaz, unificar.
- `meow` es aceptable en BrE (variante `miaow`). `staunch` es correcta en ambos (el verbo `stanch/staunch` es otra cosa).
- Los enunciados "Synonym of / Opposite of" son idiomáticos y fieles al formato típico de los tests.
- Problemas de idiomaticidad detectados: sólo el ítem 22 (concordancia de categoría gramatical) y los distractores calcados (18, 20).

## Práctica verbal (`i18n.js`, `verbalPractice`)

- ES: "Grande es a pequeño como alto es a…" con clave "bajo" (índice 1). Correcto y de dificultad mínima, adecuado para práctica. "Bajo" es la clave inequívoca; "corto" no está entre las opciones.
- EN: "Big is to small as tall is to…" con clave "short" (índice 1). Correcto. "Long" es un distractor plausible pero la oposición natural de *tall* es *short*. Sin cambios.

## Ítems revisados sin problema

- ES: 0 (perro/ladrar), 1 (rápido/veloz), 2 (día/noche), 3 (abrir/cerrar), 4 (sed/beber), 5 (cabeza/sombrero), 6 (libro/biblioteca), 7 (neurona/ladrillo), 13 (efímero/pasajero), 15 (exiguo/escaso), 18 (inefable), 19 (pertinaz), 20 (pusilánime), 22 (pródigo/avaro/locuaz), 23 (acérrimo), 24 (abstruso), 26 (conspicuo), 27 (nefando), 28 (proceloso).
- EN: 0 a 7, 9, 10, 13, 14, 16, 17, 19, 21 (nefarious), 23, 24 (abstruse), 26 (recondite), 27 (pusillanimous), 28 (obstreperous), con la salvedad de las recalibraciones de `b` indicadas más arriba para `expand`, `scarce`, `diligent`, `pertinacious` y `meagre`.
