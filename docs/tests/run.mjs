// Pruebas del motor y de los generadores. Uso: node tests/run.mjs
import { mulberry32, Posterior, optimalB, F_INFL } from "../js/core.js";
import { SUBTESTS, VERBAL_BANK, VERBAL_BANK_EN, isChiral } from "../js/items.js";

let fails = 0;
const ok = (cond, msg) => { if (!cond) { fails++; console.log("FALLO:", msg); } };
const rng = mulberry32(123);

// 1. Validez de los ítems generados
for (const sub of SUBTESTS) {
  const bs = new Set();
  for (let i = 0; i < 1500; i++) {
    const target = -3 + 6 * rng();
    const used = new Set();
    if (sub.key === "ver" && i % 25 === 0) used.clear();
    const it = sub.gen(rng, target, used, i % 2 ? "en" : "es");
    bs.add(it.b);
    if (it.kind === "matrix") {
      const keys = it.options.map((o) => JSON.stringify(o));
      ok(new Set(keys).size === 8, "matriz: opciones repetidas");
      ok(it.answer >= 0 && it.check(it.answer), "matriz: respuesta");
    } else if (it.kind === "rotation") {
      ok(isChiral(it.shape), "rotación: figura no quiral");
      ok(!it.options[it.answer].mirror && it.options.filter((o) => !o.mirror).length === 1, "rotación: respuesta única");
    } else if (it.kind === "text") {
      ok(new Set(it.options).size === 6 && it.check(it.answer), "verbal: opciones");
    } else {
      ok(it.check(it.answer) && it.check(" " + it.answer.toLowerCase() + " "), "abierta: comprobación");
      if (!it.letters) {
        const nums = it.prompt.replace(", ?", "").split(", ").map(Number);
        ok(nums.every(Number.isInteger) && Math.abs(Number(it.answer)) < 1e6, `números: ${it.prompt}`);
        ok(new Set(nums).size > 2, `serie degenerada: ${it.prompt} → ${it.answer}`);
      }
    }
  }
  console.log(`${sub.key}: dificultades disponibles ${[...bs].length}, rango ${Math.min(...bs).toFixed(2)} a ${Math.max(...bs).toFixed(2)}`);
}
ok([...VERBAL_BANK, ...VERBAL_BANK_EN].every((v) => new Set(v.o).size === 6), "banco verbal: opciones únicas");
console.log(`Banco verbal: ES ${VERBAL_BANK.length}, EN ${VERBAL_BANK_EN.length}`);

// 2. Simulación del test completo con los generadores reales
//    (b real = b a priori + error N(0, 0,5); a real con ruido).
function gauss(r) { return Math.sqrt(-2 * Math.log(r() + 1e-12)) * Math.cos(2 * Math.PI * r()); }
const N = 1500;
let se2 = 0, cover = 0, err = 0, bias = 0, seMean = 0;
for (let p = 0; p < N; p++) {
  const theta = gauss(rng);
  const post = new Posterior();
  const used = new Set();
  for (const sub of SUBTESTS) {
    for (let k = 0; k < sub.n; k++) {
      const est = post.stats().theta;
      const ref = sub.key === "mat" ? [1.3, 1 / 8] : sub.key === "rot" ? [1.3, 0.25] : sub.key === "ver" ? [1.2, 1 / 6] : [1.3, 0];
      const it = sub.gen(rng, optimalB(est, ...ref), used);
      const bTrue = it.b + 0.5 * gauss(rng), aTrue = it.a * Math.exp(0.2 * gauss(rng));
      const P = it.c + (1 - it.c) / (1 + Math.exp(-1.7 * aTrue * (theta - bTrue)));
      post.update(it, rng() < P);
    }
  }
  const s = post.stats();
  const e = (s.theta - theta) * 15;
  err += e * e; bias += e; seMean += s.se * 15;
  if (Math.abs(s.theta - theta) < 1.96 * s.se * F_INFL) cover++;
}
const rmse = Math.sqrt(err / N);
console.log(`Simulación (${N} personas, 50 ítems): RMSE=${rmse.toFixed(2)} pts, ±IC95 real=${(1.96 * rmse).toFixed(2)}, SE modelo=${(seMean / N).toFixed(2)}, sesgo=${(bias / N).toFixed(2)}, cobertura IC con f=${F_INFL}: ${(100 * cover / N).toFixed(1)} %`);
ok(cover / N > 0.92, "cobertura del IC < 92 %");

console.log(fails ? `${fails} fallos` : "Todas las pruebas superadas");
process.exit(fails ? 1 : 0);
