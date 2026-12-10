# 06. Cómo reducir el margen de ±9 puntos de CI

Simulación propia: `sim/sim_precision.py`, resultados en `sim/resultados.txt`. 3.000 personas simuladas por escenario, CAT con EAP y parámetros a priori con error. "±IC95" es el margen real (1,96 × RMSE) en puntos de CI.

## Resultados

| Escenario | Margen real ±IC95 | Cobertura del IC del modelo |
|---|---|---|
| A. Base: 40 ítems, 4 opciones, a=1,2, error en b τ=0,7 | **±9,0** | 87 % |
| B. 8 opciones en lugar de 4 | ±7,8 | 85 % |
| C. Respuesta abierta (escribir la respuesta, sin azar) | ±6,5 | 86 % |
| D. 60 ítems | ±7,6 | 85 % |
| E. Ítems más discriminativos (a=1,6) | ±8,2 | 82 % |
| F. Dificultad mejor modelada (τ=0,4) | ±7,6 | 92 % |
| G. C+E+F con 40 ítems | **±4,5** | 89 % |
| H. C+E+F con 60 ítems | ±3,7 | 89 % |
| I. Mezcla realista (c=0,1; a=1,4; τ=0,5; 50 ítems) | **±5,4** | 88 % |
| J. I + error sistemático de escala de 0,3 DE | ±9,3 (sesgo de -3,9) | 55 % |
| K. A + error sistemático de escala de 0,3 DE | ±11,5 | 73 % |

Referencia: el WAIS-IV da un IC95 del CI total de unos ±5 puntos.

## Conclusiones

1. **La palanca más potente es eliminar el acierto por azar.** Con series numéricas y de letras de respuesta abierta (c=0) y matrices de 8 opciones se pasa de ±9 a ±6,5 por sí solo, sin alargar el test.
2. **Modelar bien la dificultad** (τ bajo) es la segunda palanca, y además hace honesto el intervalo (la cobertura sube al 92 %). Se consigue con plantillas de ítem muy controladas: una sola regla variando por nivel, sin ambigüedad ni distractores defectuosos, y con revisión manual de cada plantilla.
3. **Ítems muy discriminativos (a alto)** solo ayudan si lo son de verdad. Suponerlo sin serlo estrecha el intervalo aparente pero no el real: la cobertura cae al 82 %. Hay que diseñar para conseguirlo (ítems inequívocos) y no presuponerlo.
4. **Alargar el test** rinde poco: de 40 a 60 ítems se gana poco más de 1 punto, a cambio de 15 minutos más. Óptimo: unos 50 ítems en 35-45 minutos.
5. **Combinando todo se puede llegar a unos ±5**, equivalente al WAIS, en la parte de *medida*.
6. **El límite real es el anclaje de la escala.** Si la dificultad media del banco está desviada 0,3 DE respecto a la población (algo muy probable sin datos), todos los resultados se desplazan unos 4-5 puntos y el margen vuelve a ±9. Este error es **igual para todos**: no afecta al orden entre personas ni al perfil de fortalezas y debilidades, pero sí al número absoluto. **Sin datos de población no se puede eliminar, solo declarar.**
7. **El IC del modelo es demasiado estrecho** (cobertura del 85-89 %, objetivo 95 %). Hay que inflar el SE con f ≈ 1,3 calculado por simulación.

## Qué se descarta
- **Prior informativo** (estrechar el prior N(0,1)): reduce el IC artificialmente y sesga a los extremos hacia 100. No es honesto.
- **Tiempos de respuesta como información extra** (modelo de van der Linden): requiere calibración con datos reales. Sin datos puede añadir sesgo.
- **Alargar a más de 60 ítems**: rendimiento decreciente, fatiga y abandono.

## Cómo comunicarlo en el informe
- **Precisión de la medida: ±5-6 puntos** (IC95 con SE inflado).
- Aparte, en texto: **"Escala sin baremo poblacional: el nivel absoluto puede desviarse varios puntos. El perfil entre áreas es más fiable que la cifra global."**
- Mostrar el CI como rango (p. ej. 108-120) y el percentil como rango.

## Única vía para reducir el error de anclaje (decisión del autor)
Que el autor y personas cercanas que ya tengan un CI medido profesionalmente hagan el test y le comuniquen el resultado *por su cuenta* (de palabra, fuera de la web). Con eso se ajusta a mano la constante de la fórmula de dificultad. La web sigue sin recoger nada. Es opcional; con 10-20 personas da una corrección orientativa, no un baremo.
