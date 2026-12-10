// Idiomas: español e inglés. La preferencia se guarda en localStorage (preferencia
// solicitada por la persona, exenta de consentimiento según la LSSI art. 22.2).
export const AUTHOR = "Blocklight";
export const CONTACT = "pepelacor847@gmail.com";

const STR = {
  es: {
    partOf: "Parte {n} de {t}",
    subIntro: "{n} preguntas, con {s} segundos como máximo cada una. La dificultad se ajusta a tus respuestas.",
    practiceIntro: "Antes, un ejemplo de práctica que no cuenta.",
    seeExample: "Ver el ejemplo",
    practice: "Ejemplo de práctica",
    correct: "Correcto",
    incorrect: "No es correcto",
    understood: "Has entendido la tarea.",
    wasAnswer: "La respuesta correcta era {a}.",
    optionN: "la opción {n}",
    startPart: "Empezar esta parte",
    matrixQ: "¿Qué figura completa la casilla vacía?",
    rotQ: "¿Cuál es el modelo girado, sin reflejar?",
    model: "Modelo",
    answer: "Responder",
    yourAnswer: "Tu respuesta",
    emptyCell: "casilla vacía",
    option: "Opción {n}",
    keysHint: "También puedes responder con las teclas 1 a {n}.",
    enterHint: "Escribe la respuesta y pulsa Intro.",
    alphabet: "Alfabeto de referencia (sin Ñ)",
    spanFwd: "Dígitos en orden directo",
    spanBwd: "Dígitos en orden inverso",
    spanIntroFwd: "Verás números de uno en uno. Al terminar, escríbelos en el mismo orden.",
    spanIntroBwd: "Verás números de uno en uno. Al terminar, escríbelos al revés, del último al primero.",
    spanRule: "La secuencia crece de longitud. La parte termina cuando fallas los dos intentos de una misma longitud.",
    spanExample: "Si ves 3, 8, 1, escribe {e}.",
    begin: "Empezar",
    digitsN: "{n} dígitos",
    trial: "intento {n} de 2",
    typeFwd: "Escribe los dígitos en el mismo orden",
    typeBwd: "Escribe los dígitos al revés",
    leave: "Si sales ahora, perderás el progreso del test.",
    flagFast: "El {p} % de las respuestas se dio en menos de 2 segundos.",
    flagSame: "En las preguntas con opciones, el {p} % de las respuestas eligió la misma posición.",
    flagTimeout: "Se agotó el tiempo en el {p} % de las preguntas.",
    flagHidden: "Se salió de la pestaña o ventana del test {p} veces.",
    heroRight: "Correcto. En el test habrá 12 matrices como esta, cada vez más difíciles.",
    heroWrong: "No es esa. Fíjate en cómo cambia cada fila de izquierda a derecha.",
    // informe
    rTitle: "Informe de resultados orientativo",
    rSub: "Test de capacidades cognitivas",
    rDate: "Fecha", rDuration: "Duración", rForm: "Código de forma", rAge: "Edad", rMin: "{n} min",
    rWarn: "<b>Resultado orientativo</b> con fines informativos y educativos. <b>No son datos médicos ni clínicos</b>, no es un diagnóstico y no debe usarse para decisiones médicas, psicológicas, educativas, laborales ni legales.",
    rGlobalLab: "Puntuación global estimada",
    rCI: "Intervalo de confianza del 95 %",
    rPct: "Percentil",
    rCat: "Categoría",
    rGlobalTxt: "Tu puntuación global se sitúa en el rango <b>{cat}</b>. Con un 95 % de confianza, la medida está entre <b>{lo} y {hi}</b>, es decir, por encima de aproximadamente el {pct} % de la población de referencia teórica.",
    rOut: "La puntuación queda fuera del rango que este test mide con fiabilidad (55-145); solo se indica el límite.",
    h1: "Prueba aplicada", h2: "Perfil por áreas", h3: "Fortalezas y debilidades relativas", h4: "Interpretación",
    h5: "Validez de la aplicación", h6: "Limitaciones", h7: "Recomendaciones", h8: "Referencias",
    rTest: "Test adaptativo de {n} preguntas originales en cinco tareas (matrices, series numéricas, series de letras, rotación mental y razonamiento verbal), más amplitud de dígitos directa e inversa. Modelo teórico: Cattell-Horn-Carroll (CHC). Puntuación: teoría de respuesta al ítem (modelo 3PL, estimación EAP), escala de media 100 y desviación típica 15. <b>Normas provisionales:</b> la dificultad de las preguntas se fijó por diseño, no con una muestra de población (ver la <a href=\"metodologia.html\">metodología</a>).",
    thIndex: "Área", thScore: "Puntuación", thCI: "IC 95 %", thPct: "Percentil", thCat: "Categoría",
    rStrength: "Fortaleza relativa: <b>{x}</b>.", rWeak: "Debilidad relativa: <b>{x}</b>.",
    rSelf: "Se comparan con tu propio nivel global, no con otras personas.",
    rFlat: "Ninguna diferencia entre áreas supera el margen de error: el perfil es homogéneo. Las diferencias que se ven en el gráfico pueden deberse al azar de la medida.",
    rSpan: "<b>Memoria de trabajo (dígitos).</b> Directa: {f} dígitos ({fd}). Inversa: {b} dígitos ({bd}). Se informa aparte y no entra en la puntuación global; las referencias son aproximadas.",
    spanLow: "por debajo de lo habitual en adultos", spanMid: "dentro de lo habitual en adultos", spanHigh: "por encima de lo habitual en adultos",
    rInvalid: "<b>Resultado posiblemente no válido.</b> {f} Puede deberse a respuestas al azar, distracciones o ayuda externa.",
    rValid: "No se detectaron patrones anómalos (respuestas muy rápidas, respuestas repetidas ni exceso de tiempos agotados). Aciertos: {c} de {n}. En un test adaptativo, el número de aciertos no es la puntuación.",
    lim: [
      "<b>Sin baremo de población.</b> La escala 100/15 transforma la estimación del modelo; no procede de una muestra normativa. El nivel absoluto puede desviarse varios puntos para todas las personas por igual. El perfil entre áreas es más fiable que la cifra global.",
      "El intervalo incluye un factor de seguridad (×{f}) obtenido por simulación para compensar la incertidumbre de los parámetros.",
      "Aplicación sin supervisión: no se pueden controlar la ayuda externa, el cansancio ni las distracciones.",
      "Repetir el test eleva el resultado por efecto de práctica; los resultados de varios intentos no son comparables.",
      "Normas pensadas para adultos: no es adecuado para menores de 16 años. El área verbal depende del dominio del idioma.",
    ],
    rec: [
      "Toma el resultado como una orientación general, no como una medida exacta.",
      "Si necesitas una evaluación formal (escolar, clínica, laboral o legal), acude a un psicólogo colegiado, que usará pruebas baremadas en condiciones controladas.",
      "Un test breve en internet no describe a una persona ni su potencial.",
    ],
    print: "Descargar PDF o imprimir",
    home: "Volver al inicio",
    bellAria: "Curva normal con la puntuación {s} y el intervalo {lo}-{hi}",
    profAria: "Perfil por áreas con intervalos de confianza",
    cats: ["Muy bajo", "Límite", "Medio bajo", "Medio", "Medio alto", "Superior", "Muy superior"],
    idx: { Gf: "Razonamiento fluido", Gq: "Razonamiento cuantitativo", Gv: "Procesamiento visoespacial", Gc: "Conocimiento verbal" },
    interp: {
      Gf: ["Identificar reglas abstractas en problemas nuevos te resultó relativamente más costoso que a la media de referencia.",
        "Tu capacidad para detectar reglas y resolver problemas nuevos sin apoyarte en conocimientos previos está en el rango esperado.",
        "Destacas en problemas nuevos: identificas con facilidad reglas y patrones abstractos."],
      Gq: ["Razonar con relaciones numéricas te resultó relativamente más costoso que a la media de referencia.",
        "Tu razonamiento con relaciones numéricas (progresiones, operaciones combinadas) está en el rango esperado.",
        "Descubres con facilidad relaciones numéricas complejas, incluidas series con varias reglas."],
      Gv: ["Manipular figuras mentalmente te resultó relativamente más costoso que a la media de referencia.",
        "Tu capacidad para representar y girar figuras mentalmente está en el rango esperado.",
        "Representas y giras figuras mentalmente con facilidad y las distingues de su imagen en espejo."],
      Gc: ["Tu vocabulario y tu manejo de relaciones entre conceptos quedan por debajo de la media de referencia. Esta área depende mucho de la escolarización y del idioma.",
        "Tu vocabulario y tu razonamiento con conceptos verbales están en el rango esperado.",
        "Muestras un vocabulario amplio y facilidad para relacionar conceptos verbales."],
    },
    sub: {
      mat: ["Matrices", "Cada fila de la cuadrícula sigue unas reglas sobre la forma, el número, el relleno y el tamaño. Elige la figura que completa la casilla vacía."],
      num: ["Series numéricas", "Escribe el número que continúa la serie. Puede haber sumas, productos, series intercaladas o diferencias que cambian."],
      let: ["Series de letras", "Escribe lo que continúa la serie. Tienes el alfabeto debajo como referencia. Algunas series alternan dos secuencias o combinan letras y números."],
      rot: ["Rotación mental", "Una de las cuatro figuras es el modelo girado. Las otras tres son su imagen en espejo, también giradas. Solo vale girar, no voltear."],
      ver: ["Razonamiento verbal", "Elige la palabra que completa la analogía, o el sinónimo o antónimo que se pide."],
    },
    verbalPractice: { s: "Grande es a pequeño como alto es a…", o: ["ancho", "bajo", "largo", "lejos", "fuerte", "nuevo"], a: 1 },
  },
  en: {
    partOf: "Part {n} of {t}",
    subIntro: "{n} questions, with at most {s} seconds each. The difficulty adjusts to your answers.",
    practiceIntro: "First, a practice example that doesn't count.",
    seeExample: "See the example",
    practice: "Practice example",
    correct: "Correct",
    incorrect: "Not quite",
    understood: "You've got the idea.",
    wasAnswer: "The correct answer was {a}.",
    optionN: "option {n}",
    startPart: "Start this part",
    matrixQ: "Which figure completes the empty cell?",
    rotQ: "Which one is the model rotated, not mirrored?",
    model: "Model",
    answer: "Answer",
    yourAnswer: "Your answer",
    emptyCell: "empty cell",
    option: "Option {n}",
    keysHint: "You can also answer with keys 1 to {n}.",
    enterHint: "Type your answer and press Enter.",
    alphabet: "Reference alphabet",
    spanFwd: "Digits forward",
    spanBwd: "Digits backward",
    spanIntroFwd: "You'll see numbers one at a time. When they stop, type them in the same order.",
    spanIntroBwd: "You'll see numbers one at a time. When they stop, type them in reverse, from last to first.",
    spanRule: "The sequences get longer. This part ends when you miss both attempts at the same length.",
    spanExample: "If you see 3, 8, 1, type {e}.",
    begin: "Start",
    digitsN: "{n} digits",
    trial: "attempt {n} of 2",
    typeFwd: "Type the digits in the same order",
    typeBwd: "Type the digits in reverse",
    leave: "If you leave now, your test progress will be lost.",
    flagFast: "{p}% of answers were given in under 2 seconds.",
    flagSame: "In multiple-choice questions, {p}% of answers picked the same position.",
    flagTimeout: "Time ran out on {p}% of questions.",
    flagHidden: "The test tab or window was left {p} times.",
    heroRight: "Correct. The test has 12 matrices like this one, getting harder as you go.",
    heroWrong: "Not that one. Look at how each row changes from left to right.",
    rTitle: "Indicative results report",
    rSub: "Cognitive abilities test",
    rDate: "Date", rDuration: "Duration", rForm: "Form code", rAge: "Age", rMin: "{n} min",
    rWarn: "<b>Indicative result</b> for informational and educational purposes. <b>This is not medical or clinical data</b>, it is not a diagnosis and it must not be used for medical, psychological, educational, employment or legal decisions.",
    rGlobalLab: "Estimated overall score",
    rCI: "95% confidence interval",
    rPct: "Percentile",
    rCat: "Category",
    rGlobalTxt: "Your overall score falls in the <b>{cat}</b> range. With 95% confidence, the measurement lies between <b>{lo} and {hi}</b>, that is, above roughly {pct}% of the theoretical reference population.",
    rOut: "The score is outside the range this test measures reliably (55-145); only the limit is reported.",
    h1: "Test administered", h2: "Profile by area", h3: "Relative strengths and weaknesses", h4: "Interpretation",
    h5: "Validity of this session", h6: "Limitations", h7: "Recommendations", h8: "References",
    rTest: "Adaptive test of {n} original questions across five tasks (matrices, number series, letter series, mental rotation and verbal reasoning), plus forward and backward digit span. Theoretical model: Cattell-Horn-Carroll (CHC). Scoring: item response theory (3PL model, EAP estimation), on a scale with mean 100 and standard deviation 15. <b>Provisional norms:</b> question difficulty was set by design, not with a population sample (see the <a href=\"metodologia.html\">methodology</a>).",
    thIndex: "Area", thScore: "Score", thCI: "95% CI", thPct: "Percentile", thCat: "Category",
    rStrength: "Relative strength: <b>{x}</b>.", rWeak: "Relative weakness: <b>{x}</b>.",
    rSelf: "These are compared with your own overall level, not with other people.",
    rFlat: "No difference between areas exceeds the margin of error: the profile is even. Differences visible in the chart may be due to measurement chance.",
    rSpan: "<b>Working memory (digits).</b> Forward: {f} digits ({fd}). Backward: {b} digits ({bd}). Reported separately and not included in the overall score; reference values are approximate.",
    spanLow: "below what is usual for adults", spanMid: "within what is usual for adults", spanHigh: "above what is usual for adults",
    rInvalid: "<b>Result possibly not valid.</b> {f} This may be due to random answering, distractions or outside help.",
    rValid: "No unusual patterns were detected (very fast answers, repeated answers or too many timeouts). Correct answers: {c} of {n}. In an adaptive test, the number of correct answers is not the score.",
    lim: [
      "<b>No population norms.</b> The 100/15 scale transforms the model estimate; it does not come from a normative sample. The absolute level may be off by several points for everyone alike. The profile across areas is more reliable than the overall figure.",
      "The interval includes a safety factor (×{f}) obtained by simulation to account for parameter uncertainty.",
      "Unsupervised session: outside help, fatigue and distractions cannot be controlled.",
      "Retaking the test raises the result through practice effects; results from several attempts are not comparable.",
      "Norms are meant for adults: not suitable for people under 16. The verbal area depends on language proficiency.",
    ],
    rec: [
      "Treat the result as a general indication, not an exact measurement.",
      "If you need a formal assessment (educational, clinical, employment or legal), see a licensed psychologist, who will use normed tests under controlled conditions.",
      "A short online test does not describe a person or their potential.",
    ],
    print: "Download PDF or print",
    home: "Back to start",
    bellAria: "Normal curve with score {s} and interval {lo}-{hi}",
    profAria: "Profile by area with confidence intervals",
    cats: ["Very low", "Borderline", "Low average", "Average", "High average", "Superior", "Very superior"],
    idx: { Gf: "Fluid reasoning", Gq: "Quantitative reasoning", Gv: "Visual-spatial processing", Gc: "Verbal knowledge" },
    interp: {
      Gf: ["Identifying abstract rules in new problems was relatively harder for you than for the reference average.",
        "Your ability to spot rules and solve new problems without relying on prior knowledge is in the expected range.",
        "You stand out on new problems: you identify abstract rules and patterns with ease."],
      Gq: ["Reasoning with numerical relationships was relatively harder for you than for the reference average.",
        "Your reasoning with numerical relationships (progressions, combined operations) is in the expected range.",
        "You readily uncover complex numerical relationships, including series with several rules."],
      Gv: ["Manipulating figures mentally was relatively harder for you than for the reference average.",
        "Your ability to picture and mentally rotate figures is in the expected range.",
        "You picture and rotate figures mentally with ease and tell them apart from their mirror image."],
      Gc: ["Your vocabulary and handling of relationships between concepts are below the reference average. This area depends heavily on schooling and language.",
        "Your vocabulary and verbal reasoning are in the expected range.",
        "You show a broad vocabulary and ease in relating verbal concepts."],
    },
    sub: {
      mat: ["Matrices", "Each row of the grid follows rules about shape, number, fill and size. Choose the figure that completes the empty cell."],
      num: ["Number series", "Type the number that continues the series. There may be additions, products, interleaved series or changing differences."],
      let: ["Letter series", "Type what continues the series. The alphabet is shown below for reference. Some series alternate two sequences or combine letters and numbers."],
      rot: ["Mental rotation", "One of the four figures is the model rotated. The other three are its mirror image, also rotated. Only rotating counts, not flipping."],
      ver: ["Verbal reasoning", "Choose the word that completes the analogy, or the synonym or opposite asked for."],
    },
    verbalPractice: { s: "Big is to small as tall is to…", o: ["wide", "short", "long", "far", "strong", "new"], a: 1 },
  },
};

function detect() {
  const q = new URL(location.href).searchParams.get("lang");
  if (q === "es" || q === "en") return q;
  try { const s = localStorage.getItem("ti-lang"); if (s === "es" || s === "en") return s; } catch {}
  return (navigator.language || "es").toLowerCase().startsWith("es") ? "es" : "en";
}

export let lang = detect();

export function t(key, vars = {}) {
  const v = key.split(".").reduce((o, k) => (o == null ? o : o[k]), STR[lang]);
  if (typeof v !== "string") return v;
  return v.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? vars[k] : `{${k}}`));
}

const listeners = [];
export const onLangChange = (fn) => listeners.push(fn);

function apply() {
  document.documentElement.lang = lang;
  const tt = document.documentElement.dataset[`title${lang === "es" ? "Es" : "En"}`];
  if (tt) document.title = tt;
  document.querySelectorAll(".langswitch button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.setLang === lang)));
  document.querySelectorAll("[data-contact]").forEach((el) => { el.textContent = CONTACT; if (el.tagName === "A") el.href = `mailto:${CONTACT}`; });
  document.querySelectorAll("[data-author]").forEach((el) => (el.textContent = AUTHOR));
}

export function setLang(l) {
  lang = l;
  try { localStorage.setItem("ti-lang", l); } catch {}
  apply();
  listeners.forEach((fn) => fn(l));
}

export function lockLang(locked) {
  document.querySelectorAll(".langswitch button").forEach((b) => (b.disabled = locked));
}

document.querySelectorAll(".langswitch button").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.setLang)));
apply();
