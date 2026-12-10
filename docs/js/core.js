// Motor psicométrico: PRNG con semilla, modelo 3PL, posterior EAP en rejilla, utilidades estadísticas.

export function mulberry32(seed) {
  let s = seed >>> 0;
  return function () {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const randInt = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));
export const pick = (rng, arr) => arr[Math.floor(rng() * arr.length)];
export function shuffle(rng, arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Factor de inflación del error típico, obtenido por simulación Monte Carlo
// (investigacion/06_reducir_margen_error.md): compensa el error de los parámetros a priori.
export const F_INFL = 1.3;
const D = 1.7;

export const GRID = Array.from({ length: 161 }, (_, i) => -4 + i * 0.05);

export function p3(theta, a, b, c) {
  return c + (1 - c) / (1 + Math.exp(-D * a * (theta - b)));
}

export function info3(theta, a, b, c) {
  const P = p3(theta, a, b, c);
  const Q = 1 - P;
  return (D * a) ** 2 * (Q / P) * ((P - c) / (1 - c)) ** 2;
}

// Dificultad que maximiza la información en theta para un ítem 3PL (Birnbaum).
export function optimalB(theta, a, c) {
  return theta + Math.log((1 + Math.sqrt(1 + 8 * c)) / 2) / (D * a);
}

export class Posterior {
  constructor() {
    this.lp = GRID.map((t) => -0.5 * t * t); // prior N(0,1)
    this.n = 0;
  }
  update(item, correct) {
    for (let i = 0; i < GRID.length; i++) {
      const P = Math.min(Math.max(p3(GRID[i], item.a, item.b, item.c), 1e-9), 1 - 1e-9);
      this.lp[i] += correct ? Math.log(P) : Math.log(1 - P);
    }
    this.n++;
  }
  stats() {
    const m = Math.max(...this.lp);
    const w = this.lp.map((v) => Math.exp(v - m));
    const s = w.reduce((x, y) => x + y, 0);
    let mean = 0;
    for (let i = 0; i < GRID.length; i++) mean += (w[i] / s) * GRID[i];
    let v = 0;
    for (let i = 0; i < GRID.length; i++) v += (w[i] / s) * (GRID[i] - mean) ** 2;
    return { theta: mean, se: Math.sqrt(v) };
  }
}

// Función de distribución normal estándar (Abramowitz-Stegun 7.1.26).
export function normCdf(z) {
  const t = 1 / (1 + 0.3275911 * Math.abs(z) / Math.SQRT2);
  const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-(z * z) / 2);
  return z >= 0 ? (1 + y) / 2 : (1 - y) / 2;
}

export const CI_MIN = 55;
export const CI_MAX = 145;

export function toCI(theta) {
  return 100 + 15 * theta;
}

export function clampCI(v) {
  return Math.min(CI_MAX, Math.max(CI_MIN, v));
}

export function categoria(ci) {
  if (ci >= 130) return "Muy superior";
  if (ci >= 120) return "Superior";
  if (ci >= 110) return "Medio alto";
  if (ci >= 90) return "Medio";
  if (ci >= 80) return "Medio bajo";
  if (ci >= 70) return "Límite";
  return "Muy bajo";
}

// Resumen de una puntuación TRI para el informe.
export function resumen(st) {
  const seR = st.se * F_INFL;
  const ci = toCI(st.theta);
  const half = 1.96 * 15 * seR;
  return {
    theta: st.theta,
    se: st.se,
    seR,
    ci,
    ciShown: Math.round(clampCI(ci)),
    lo: Math.round(clampCI(ci - half)),
    hi: Math.round(clampCI(ci + half)),
    pct: normCdf(st.theta) * 100,
    pctLo: normCdf((clampCI(ci - half) - 100) / 15) * 100,
    pctHi: normCdf((clampCI(ci + half) - 100) / 15) * 100,
    cat: categoria(ci),
    floor: ci < CI_MIN,
    ceil: ci > CI_MAX,
  };
}
