// Generadores de ítems originales. La dificultad b de cada ítem se calcula a priori
// a partir de rasgos de diseño (modelo tipo LLTM). Ver metodologia.html.
import { randInt, pick, shuffle } from "./core.js";

// Elige al azar entre las 3 configuraciones con b más próximo al objetivo (randomesque).
function chooseConfig(rng, configs, target) {
  const sorted = configs.slice().sort((x, y) => Math.abs(x.b - target) - Math.abs(y.b - target));
  return pick(rng, sorted.slice(0, 3));
}

/* ---------------------------- MATRICES (Gf) ---------------------------- */
const SHAPES = ["circle", "square", "triangle", "diamond"];
const MATRIX_CONFIGS = [];
for (let k = 1; k <= 4; k++)
  for (let d = 0; d <= k; d++) {
    if (k === 4 && d === 0) continue; // con forma variando, la forma exige distribución
    MATRIX_CONFIGS.push({ k, d, b: -2.0 + 0.8 * (k - 1) + 0.35 * d });
  }

function genMatrix(rng, target) {
  const cfg = chooseConfig(rng, MATRIX_CONFIGS, target);
  const attrs = ["shape", "count", "fill", "size"];
  let varying, rules;
  for (;;) {
    varying = shuffle(rng, attrs).slice(0, cfg.k);
    const order = shuffle(rng, varying);
    rules = {};
    order.forEach((a, i) => (rules[a] = i < cfg.d ? "dist" : "prog"));
    if (rules.shape !== "prog") break; // la forma no tiene orden: solo distribución
  }
  const shapeVals = shuffle(rng, SHAPES).slice(0, 3);
  const values = {
    shape: shapeVals,
    count: [1, 2, 3],
    fill: ["none", "gray", "black"],
    size: [0.55, 0.78, 1.0],
  };
  const grid = []; // índices 0..2 por atributo
  const constIdx = {}, perm = {}, variant = {}, dir = {};
  for (const a of attrs) {
    constIdx[a] = randInt(rng, 0, 2);
    perm[a] = shuffle(rng, [0, 1, 2]);
    variant[a] = rng() < 0.5;
    dir[a] = rng() < 0.5;
  }
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 3; c++) {
      const cell = {};
      for (const a of attrs) {
        if (!(a in rules)) cell[a] = constIdx[a];
        else if (rules[a] === "prog") cell[a] = dir[a] ? c : 2 - c;
        else cell[a] = perm[a][variant[a] ? (r + c) % 3 : (c - r + 3) % 3];
      }
      grid.push(cell);
    }
  const answerCell = grid[8];
  // Opciones en diseño factorial 2x2x2 sobre 3 atributos: cada valor aparece en 4 de 8
  // opciones, de modo que la respuesta no se deduce por frecuencia.
  const fact = [...shuffle(rng, varying), ...shuffle(rng, attrs.filter((a) => !varying.includes(a)))].slice(0, 3);
  const alt = {};
  for (const a of fact) alt[a] = pick(rng, [0, 1, 2].filter((v) => v !== answerCell[a]));
  const opts = [];
  for (let m = 0; m < 8; m++) {
    const o = { ...answerCell };
    fact.forEach((a, i) => { if (m & (1 << i)) o[a] = alt[a]; });
    opts.push(o);
  }
  const shuffled = shuffle(rng, opts.map((o, i) => ({ o, ok: i === 0 })));
  const toView = (cell) => ({
    shape: values.shape[cell.shape], count: values.count[cell.count],
    fill: values.fill[cell.fill], size: values.size[cell.size],
  });
  return {
    kind: "matrix", b: cfg.b, a: 1.3, c: 1 / 8,
    cells: grid.slice(0, 8).map(toView),
    options: shuffled.map((x) => toView(x.o)),
    answer: shuffled.findIndex((x) => x.ok),
    feat: `reglas=${cfg.k}, distribución=${cfg.d}`,
    check(r) { return r === this.answer; },
  };
}

/* ------------------------ SERIES NUMÉRICAS (Gq) ------------------------ */
const NUM_CONFIGS = [
  { id: "ar1", b: -2.2, f(r) { const s = randInt(r, 1, 20), d = randInt(r, 2, 5); return seq(7, (i) => s + d * i); } },
  { id: "ar2", b: -1.6, f(r) { const d = pick(r, [-9, -8, -7, -6, -4, -3, 6, 7, 8, 9, 11, 12, 13]); const s = d < 0 ? randInt(r, 70, 99) : randInt(r, 3, 30); return seq(7, (i) => s + d * i); } },
  { id: "geo", b: -1.0, f(r) { const s = randInt(r, 1, 4), q = pick(r, [2, 3]); return seq(7, (i) => s * q ** i).slice(q === 3 ? 1 : 0); } },
  { id: "alt", b: -0.2, f(r) { const a = randInt(r, 1, 9), da = randInt(r, 2, 5), b = randInt(r, 30, 60), db = -randInt(r, 2, 4); return seq(9, (i) => (i % 2 ? b + db * ((i - 1) / 2) : a + da * (i / 2))); } },
  { id: "dif2", b: 0.2, f(r) { let x = randInt(r, 1, 10), d = randInt(r, 1, 4); const e = randInt(r, 1, 3); return seq(7, () => { const v = x; x += d; d += e; return v; }); } },
  { id: "sq", b: 0.4, f(r) { const n0 = randInt(r, 1, 4), k = randInt(r, -3, 5); return seq(7, (i) => (n0 + i) ** 2 + k); } },
  { id: "fib", b: 0.6, f(r) { const t = [randInt(r, 1, 5), randInt(r, 2, 7)]; while (t.length < 8) t.push(t[t.length - 1] + t[t.length - 2]); return t; } },
  { id: "ops", b: 1.0, f(r) { let x = randInt(r, 1, 5); const a = randInt(r, 1, 4), q = pick(r, [2, 3]); return seq(8, (i) => { const v = x; x = i % 2 ? x * q : x + a; return v; }); } },
  { id: "prod", b: 1.1, f(r) { let x = randInt(r, 1, 3); return seq(7, (i) => { const v = x; x = x * (i + 1); return v; }); } },
  { id: "difgeo", b: 1.2, f(r) { let x = randInt(r, 1, 10), d = randInt(r, 1, 3); return seq(7, () => { const v = x; x += d; d *= 2; return v; }); } },
  { id: "muladd", b: 1.5, f(r) { const k = pick(r, [-1, 1, 2, 3]); let x = randInt(r, k < 0 ? 2 : 1, 4); return seq(7, () => { const v = x; x = 2 * x + k; return v; }); } },
  { id: "cube", b: 1.3, f(r) { const n0 = randInt(r, 1, 3), k = randInt(r, -2, 4); return seq(6, (i) => (n0 + i) ** 3 + k); } },
  { id: "prodprev", b: 1.9, f(r) { const t = [randInt(r, 1, 2), randInt(r, 2, 3)]; while (t.length < 7) t.push(t[t.length - 1] * t[t.length - 2]); return t.slice(0, 7); } },
  { id: "sqcube", b: 2.0, f(r) { const n0 = randInt(r, 1, 3); return seq(9, (i) => (i % 2 ? (n0 + (i - 1) / 2) ** 3 : (n0 + i / 2) ** 2)); } },
  { id: "dif3", b: 2.2, f(r) { let x = randInt(r, 1, 9), d = randInt(r, 1, 3), e = randInt(r, 1, 2), g = 1; return seq(7, () => { const v = x; x += d; d += e * g; g++; return v; }); } },
  { id: "mixalt", b: 1.7, f(r) { const a = randInt(r, 2, 9), da = randInt(r, 3, 7), g = randInt(r, 1, 3); return seq(9, (i) => (i % 2 ? g * 2 ** ((i - 1) / 2) : a + da * (i / 2))); } },
];
function seq(n, fn) { return Array.from({ length: n }, (_, i) => fn(i)); }

function genNumber(rng, target) {
  const cfg = chooseConfig(rng, NUM_CONFIGS, target);
  const t = cfg.f(rng);
  const answer = t[t.length - 1];
  return {
    kind: "open", b: cfg.b, a: 1.3, c: 0,
    prompt: t.slice(0, -1).join(", ") + ", ?",
    answer: String(answer), feat: cfg.id, inputMode: "numeric",
    check(r) { return String(r).trim().replace(/\s/g, "") === this.answer; },
  };
}

/* ------------------------ SERIES DE LETRAS (Gf) ------------------------ */
export const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const L = (i) => ALPHABET[i];
const LET_CONFIGS = [
  { id: "l1", b: -2.0, n: 6, steps: () => [1] },
  { id: "l2", b: -1.3, n: 6, steps: (r) => [pick(r, [2, 3])] },
  { id: "lback", b: -0.8, n: 6, steps: (r) => [-pick(r, [1, 2])] },
  { id: "lnum", b: -0.1, n: 5, pair: true },
  { id: "linc", b: 0.3, n: 6, inc: true },
  { id: "lalt", b: 0.6, n: 8, alt: true },
  { id: "lcyc", b: 1.0, n: 8, steps: (r) => shuffle(r, [1, 1, pick(r, [2, 3])]) },
  { id: "lincalt", b: 1.4, n: 8, alt: true, inc: true },
  { id: "lincback", b: 1.7, n: 6, incBack: true },
  { id: "lfib", b: 2.0, n: 6, fib: true },
];

function genLetter(rng, target) {
  const cfg = chooseConfig(rng, LET_CONFIGS, target);
  for (let tries = 0; tries < 200; tries++) {
    let out = null;
    if (cfg.pair) {
      const s = randInt(rng, 0, 6), k = pick(rng, [2, 3]), n0 = randInt(rng, 1, 5), m = pick(rng, [2, 3]);
      const idx = seq(cfg.n, (i) => s + k * i);
      if (idx[idx.length - 1] <= 25) out = idx.map((x, i) => L(x) + (n0 + m * i));
    } else if (cfg.alt) {
      const a0 = randInt(rng, 0, 10), b0 = randInt(rng, 15, 25);
      const half = cfg.n / 2;
      const A = [], B = [];
      for (let i = 0, x = a0, y = b0; i < half; i++) {
        A.push(x); B.push(y);
        x += cfg.inc ? i + 1 : 1; y -= cfg.inc ? 1 : 2;
      }
      const all = [];
      for (let i = 0; i < half; i++) all.push(A[i], B[i]);
      if (all.every((x) => x >= 0 && x <= 25)) out = all.map(L);
    } else if (cfg.fib || cfg.incBack) {
      // fib: saltos 1, 1, 2, 3, 5…; incBack: retrocesos 1, 2, 3, 4…
      const steps = cfg.fib ? [1, 1, 2, 3, 5, 8] : [-1, -2, -3, -4, -5];
      const start = cfg.fib ? randInt(rng, 0, 4) : randInt(rng, 15, 25);
      const idx = [start];
      for (let i = 1; i < cfg.n; i++) idx.push(idx[i - 1] + steps[i - 1]);
      if (idx.every((x) => x >= 0 && x <= 25)) out = idx.map(L);
    } else {
      const st = cfg.inc ? null : cfg.steps(rng);
      const start = randInt(rng, 0, 25);
      const idx = [start];
      for (let i = 1; i < cfg.n; i++) idx.push(idx[i - 1] + (cfg.inc ? i : st[(i - 1) % st.length]));
      if (idx.every((x) => x >= 0 && x <= 25)) out = idx.map(L);
    }
    if (out) {
      return {
        kind: "open", b: cfg.b, a: 1.3, c: 0, letters: true,
        prompt: out.slice(0, -1).join("  ") + "  ?",
        answer: out[out.length - 1], feat: cfg.id,
        check(r) { return String(r).toUpperCase().replace(/\s/g, "") === this.answer; },
      };
    }
  }
  throw new Error("No se pudo generar una serie de letras");
}

/* ------------------------- ROTACIÓN MENTAL (Gv) ------------------------ */
const ROT_CONFIGS = [];
for (const n of [5, 6, 7, 8, 9, 10])
  for (const ang of [45, 90, 135, 180]) ROT_CONFIGS.push({ n, ang, b: -1.5 + 0.009 * ang + 0.3 * (n - 5) });

const norm = (cells) => {
  const mx = Math.min(...cells.map((c) => c[0])), my = Math.min(...cells.map((c) => c[1]));
  return cells.map(([x, y]) => [x - mx, y - my]).sort((p, q) => p[0] - q[0] || p[1] - q[1]).map((p) => p.join(",")).join(";");
};
const rot90 = (cells) => cells.map(([x, y]) => [-y, x]);
const mirror = (cells) => cells.map(([x, y]) => [-x, y]);
function allRots(cells) {
  const out = []; let c = cells;
  for (let i = 0; i < 4; i++) { out.push(norm(c)); c = rot90(c); }
  return out;
}
export function isChiral(cells) {
  const r = new Set(allRots(cells));
  return !allRots(mirror(cells)).some((k) => r.has(k));
}

function polyomino(rng, n) {
  for (;;) {
    const cells = [[0, 0]];
    const has = (x, y) => cells.some((c) => c[0] === x && c[1] === y);
    while (cells.length < n) {
      const [x, y] = pick(rng, cells);
      const [dx, dy] = pick(rng, [[1, 0], [-1, 0], [0, 1], [0, -1]]);
      if (!has(x + dx, y + dy)) cells.push([x + dx, y + dy]);
    }
    const w = Math.max(...cells.map((c) => c[0])) - Math.min(...cells.map((c) => c[0]));
    const h = Math.max(...cells.map((c) => c[1])) - Math.min(...cells.map((c) => c[1]));
    if (isChiral(cells) && w >= 1 && h >= 1) return cells;
  }
}

function genRotation(rng, target) {
  const cfg = chooseConfig(rng, ROT_CONFIGS, target);
  const shape = polyomino(rng, cfg.n);
  const ok = rng() < 0.5 ? cfg.ang : 360 - cfg.ang;
  const others = shuffle(rng, [45, 90, 135, 180, 225, 270, 315].filter((a) => a !== ok)).slice(0, 3);
  const opts = shuffle(rng, [{ mirror: false, angle: ok, ok: true }, ...others.map((a) => ({ mirror: true, angle: a, ok: false }))]);
  return {
    kind: "rotation", b: cfg.b, a: 1.3, c: 1 / 4, shape,
    options: opts.map(({ mirror, angle }) => ({ mirror, angle })),
    answer: opts.findIndex((o) => o.ok), feat: `celdas=${cfg.n}, ángulo=${cfg.ang}`,
    check(r) { return r === this.answer; },
  };
}

/* ------------------------ RAZONAMIENTO VERBAL (Gc) --------------------- */
// Banco original. La primera opción es la correcta (se barajan al mostrar).
// b fijado por juicio experto (frecuencia de uso y nivel de vocabulario).
export const VERBAL_BANK = [
  { b: -2.2, s: "Perro es a ladrar como gato es a…", o: ["maullar", "relinchar", "mugir", "piar", "rugir", "balar"] },
  { b: -2.0, s: "Sinónimo de «rápido»:", o: ["veloz", "lento", "alto", "fuerte", "claro", "frío"] },
  { b: -1.8, s: "Día es a noche como blanco es a…", o: ["negro", "gris", "luz", "color", "claro", "sol"] },
  { b: -1.6, s: "Antónimo de «abrir»:", o: ["cerrar", "entrar", "romper", "girar", "empujar", "salir"] },
  { b: -1.5, s: "Sed es a beber como fatiga es a…", o: ["descansar", "correr", "sudar", "trabajar", "comer", "gritar"] },
  { b: -1.2, s: "Cabeza es a sombrero como pie es a…", o: ["zapato", "pierna", "dedo", "suelo", "guante", "andar"] },
  { b: -0.9, s: "Libro es a biblioteca como cuadro es a…", o: ["museo", "pintor", "marco", "pincel", "lienzo", "color"] },
  { b: -0.8, s: "Neurona es a cerebro como ladrillo es a…", o: ["muro", "arcilla", "albañil", "cemento", "horno", "rojo"] },
  { b: -0.6, s: "Arquitecto es a edificio como compositor es a…", o: ["sinfonía", "orquesta", "músico", "piano", "director", "auditorio"] },
  { b: -0.8, s: "Termómetro es a temperatura como barómetro es a…", o: ["presión", "volumen", "sonido", "distancia", "velocidad", "peso"] },
  { b: -0.4, s: "Sinónimo de «obsoleto»:", o: ["anticuado", "obstinado", "nuevo", "oscuro", "absoluto", "útil"] },
  { b: -0.2, s: "Antónimo de «dilatar» (un metal):", o: ["contraer", "ampliar", "retrasar", "dilucidar", "extender", "estirar"] },
  { b: -0.9, s: "Antónimo de «escaso»:", o: ["abundante", "poco", "raro", "caro", "pequeño", "nulo"] },
  { b: 0.2, s: "Sinónimo de «efímero»:", o: ["pasajero", "eterno", "etéreo", "efusivo", "débil", "lejano"] },
  { b: 0.3, s: "Hipótesis es a experimento como acusación es a…", o: ["juicio", "delito", "cárcel", "juez", "abogado", "culpa"] },
  { b: 0.4, s: "Sinónimo de «exiguo»:", o: ["escaso", "exigente", "enorme", "extraño", "exacto", "joven"] },
  { b: 0.3, s: "Sinónimo de «diligente»:", o: ["cuidadoso", "perezoso", "inteligente", "amable", "dirigente", "elegante"] },
  { b: 0.8, s: "Antónimo de «prolijo»:", o: ["conciso", "extenso", "minucioso", "ordenado", "lento", "pulcro"] },
  { b: 0.8, s: "Sinónimo de «inefable»:", o: ["indescriptible", "incapaz", "ineficaz", "inevitable", "insípido", "infalible"] },
  { b: 0.9, s: "Sinónimo de «pertinaz»:", o: ["obstinado", "pertinente", "breve", "cortés", "perezoso", "puntual"] },
  { b: 1.0, s: "Sinónimo de «pusilánime»:", o: ["cobarde", "valiente", "pequeño", "enfermizo", "generoso", "tranquilo"] },
  { b: 1.3, s: "Sinónimo de «baladí»:", o: ["insignificante", "valiente", "festivo", "musical", "frecuente", "valioso"] },
  { b: 1.1, s: "Pródigo es a avaro como locuaz es a…", o: ["taciturno", "hablador", "tacaño", "generoso", "elocuente", "ruidoso"] },
  { b: 1.2, s: "Sinónimo de «acérrimo»:", o: ["tenaz", "ácido", "amargo", "templado", "cercano", "débil"] },
  { b: 1.3, s: "Sinónimo de «abstruso»:", o: ["incomprensible", "abstracto", "absurdo", "obtuso", "abstemio", "sencillo"] },
  { b: 1.5, s: "Antónimo de «prístino»:", o: ["alterado", "puro", "antiguo", "intacto", "elegante", "rápido"] },
  { b: 1.5, s: "Sinónimo de «conspicuo»:", o: ["ilustre", "oculto", "sospechoso", "conspirador", "discreto", "breve"] },
  { b: 1.6, s: "Sinónimo de «nefando»:", o: ["abominable", "oscuro", "inocente", "nervioso", "nefrítico", "imposible"] },
  { b: 1.8, s: "Sinónimo de «proceloso»:", o: ["tempestuoso", "procesal", "lento", "prolijo", "sereno", "fecundo"] },
  { b: 1.6, s: "Sinónimo de «exégesis»:", o: ["interpretación", "expulsión", "exageración", "exigencia", "excavación", "éxito"] },
  { b: 1.7, s: "Sinónimo de «inicuo»:", o: ["injusto", "inocuo", "inicial", "ingenuo", "inútil", "antiguo"] },
  { b: 1.9, s: "Sinónimo de «procaz»:", o: ["desvergonzado", "perezoso", "procesado", "prolífico", "tímido", "veloz"] },
];

// Banco en inglés: mismo enfoque (dificultad por juicio experto); no es una traducción literal.
export const VERBAL_BANK_EN = [
  { b: -2.2, s: "Dog is to bark as cat is to…", o: ["meow", "neigh", "moo", "chirp", "roar", "bleat"] },
  { b: -2.0, s: "Synonym of “fast”:", o: ["quick", "slow", "tall", "strong", "clear", "cold"] },
  { b: -1.8, s: "Day is to night as white is to…", o: ["black", "grey", "light", "colour", "bright", "sun"] },
  { b: -1.6, s: "Opposite of “open”:", o: ["close", "enter", "break", "turn", "push", "leave"] },
  { b: -1.5, s: "Thirst is to drink as tiredness is to…", o: ["rest", "run", "sweat", "work", "eat", "shout"] },
  { b: -1.2, s: "Head is to hat as foot is to…", o: ["shoe", "leg", "toe", "floor", "glove", "walk"] },
  { b: -0.9, s: "Book is to library as painting is to…", o: ["museum", "painter", "frame", "brush", "canvas", "colour"] },
  { b: -0.8, s: "Neuron is to brain as brick is to…", o: ["wall", "clay", "builder", "cement", "oven", "red"] },
  { b: -0.6, s: "Architect is to building as composer is to…", o: ["symphony", "orchestra", "musician", "piano", "conductor", "auditorium"] },
  { b: -0.8, s: "Thermometer is to temperature as barometer is to…", o: ["pressure", "volume", "sound", "distance", "speed", "weight"] },
  { b: -0.4, s: "Synonym of “obsolete”:", o: ["outdated", "obstinate", "new", "obscure", "absolute", "useful"] },
  { b: -1.0, s: "Opposite of “expand”:", o: ["contract", "enlarge", "delay", "explain", "extend", "stretch"] },
  { b: -0.8, s: "Opposite of “scarce”:", o: ["abundant", "few", "rare", "expensive", "small", "none"] },
  { b: 0.2, s: "Synonym of “ephemeral”:", o: ["fleeting", "eternal", "ethereal", "effusive", "weak", "distant"] },
  { b: 0.3, s: "Hypothesis is to experiment as accusation is to…", o: ["trial", "crime", "prison", "judge", "lawyer", "guilt"] },
  { b: 0.3, s: "Synonym of “meagre”:", o: ["sparse", "eager", "enormous", "strange", "exact", "young"] },
  { b: 0.3, s: "Synonym of “diligent”:", o: ["industrious", "lazy", "intelligent", "kind", "elegant", "dignified"] },
  { b: 0.6, s: "Opposite of “verbose”:", o: ["concise", "lengthy", "detailed", "orderly", "slow", "neat"] },
  { b: 0.9, s: "Synonym of “paltry”:", o: ["insignificant", "pallid", "palatable", "generous", "frequent", "valuable"] },
  { b: 0.8, s: "Synonym of “ineffable”:", o: ["indescribable", "incapable", "ineffective", "inevitable", "insipid", "infallible"] },
  { b: 0.9, s: "Synonym of “staunch”:", o: ["steadfast", "stale", "stealthy", "fickle", "hesitant", "bitter"] },
  { b: 1.0, s: "Synonym of “nefarious”:", o: ["wicked", "dark", "innocent", "nervous", "nebulous", "impossible"] },
  { b: 1.1, s: "Prodigal is to miserly as loquacious is to…", o: ["taciturn", "talkative", "stingy", "generous", "eloquent", "noisy"] },
  { b: 1.4, s: "Synonym of “pertinacious”:", o: ["stubborn", "pertinent", "brief", "courteous", "lazy", "punctual"] },
  { b: 1.3, s: "Synonym of “abstruse”:", o: ["incomprehensible", "abstract", "absurd", "obtuse", "abstemious", "simple"] },
  { b: 1.4, s: "Opposite of “pristine”:", o: ["soiled", "pure", "ancient", "intact", "elegant", "hasty"] },
  { b: 1.5, s: "Synonym of “recondite”:", o: ["obscure", "reconditioned", "recent", "obvious", "reckless", "friendly"] },
  { b: 1.6, s: "Synonym of “pusillanimous”:", o: ["cowardly", "brave", "tiny", "sickly", "generous", "calm"] },
  { b: 1.8, s: "Synonym of “obstreperous”:", o: ["unruly", "obvious", "obedient", "oblique", "quiet", "thorough"] },
  { b: 1.5, s: "Synonym of “obsequious”:", o: ["servile", "obvious", "obscure", "grateful", "stubborn", "silent"] },
  { b: 1.7, s: "Synonym of “perspicacious”:", o: ["shrewd", "sweaty", "transparent", "persistent", "talkative", "generous"] },
  { b: 1.9, s: "Synonym of “inveterate”:", o: ["habitual", "invented", "inverted", "reluctant", "youthful", "furious"] },
];
const BANKS = { es: VERBAL_BANK, en: VERBAL_BANK_EN };

function genVerbal(rng, target, used, lang = "es") {
  const bank = BANKS[lang] || VERBAL_BANK;
  const free = bank.map((it, i) => ({ ...it, i })).filter((it) => !used.has(it.i));
  const it = chooseConfig(rng, free, target);
  used.add(it.i);
  const opts = shuffle(rng, it.o.map((t, k) => ({ t, ok: k === 0 })));
  return {
    kind: "text", b: it.b, a: 1.2, c: 1 / 6, stem: it.s,
    options: opts.map((x) => x.t), answer: opts.findIndex((x) => x.ok), feat: `banco#${it.i}`,
    check(r) { return r === this.answer; },
  };
}

/* ------------------------------ SUBTESTS ------------------------------- */
export const SUBTESTS = [
  {
    key: "mat", index: "Gf", n: 12, secs: 75, gen: genMatrix,
  },
  {
    key: "num", index: "Gq", n: 10, secs: 75, gen: genNumber,
  },
  {
    key: "let", index: "Gf", n: 8, secs: 60, gen: genLetter,
  },
  {
    key: "rot", index: "Gv", n: 10, secs: 40, gen: genRotation,
  },
  {
    key: "ver", index: "Gc", n: 10, secs: 40, gen: genVerbal,
  },
];
