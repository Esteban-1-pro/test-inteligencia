// Flujo del test: portada → subtests adaptativos → dígitos → informe. Nada se envía a ningún servidor.
import { mulberry32, Posterior, optimalB, resumen } from "./core.js";
import { SUBTESTS, ALPHABET } from "./items.js";
import { renderReport } from "./report.js";
import { t, lang, onLangChange, lockLang } from "./i18n.js";

const $app = document.getElementById("app");
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const TOTAL_PARTS = SUBTESTS.length + 1;

/* ----------------------------- dibujo SVG ------------------------------ */
const FILL = { none: "#fff", gray: "#9aa3b5", black: "#14213d" };
function shapeSvg(shape, cx, cy, r, fill) {
  const f = `fill="${FILL[fill]}" stroke="#14213d" stroke-width="2" stroke-linejoin="round"`;
  if (shape === "circle") return `<circle cx="${cx}" cy="${cy}" r="${r}" ${f}/>`;
  if (shape === "square") return `<rect x="${cx - r * 0.9}" y="${cy - r * 0.9}" width="${r * 1.8}" height="${r * 1.8}" ${f}/>`;
  if (shape === "triangle") return `<polygon points="${cx},${cy - r} ${cx + r},${cy + r * 0.8} ${cx - r},${cy + r * 0.8}" ${f}/>`;
  return `<polygon points="${cx},${cy - r} ${cx + r},${cy} ${cx},${cy + r} ${cx - r},${cy}" ${f}/>`;
}
function cellSvg(cell, size = 84) {
  if (!cell) return `<svg viewBox="0 0 84 84" width="${size}" height="${size}" role="img" aria-label="${t("emptyCell")}"><text x="42" y="54" text-anchor="middle" font-size="30" font-family="Georgia, serif" fill="#59627a">?</text></svg>`;
  const r = 12 * cell.size, step = 26, x0 = 42 - ((cell.count - 1) * step) / 2;
  let out = "";
  for (let i = 0; i < cell.count; i++) out += shapeSvg(cell.shape, x0 + i * step, 42, r, cell.fill);
  return `<svg viewBox="0 0 84 84" width="${size}" height="${size}" aria-hidden="true">${out}</svg>`;
}
function polySvg(cells0, angle = 0, mirror = false, size = 130) {
  const cells = mirror ? cells0.map(([x, y]) => [-x, y]) : cells0;
  const cx = cells.reduce((s, c) => s + c[0], 0) / cells.length + 0.5;
  const cy = cells.reduce((s, c) => s + c[1], 0) / cells.length + 0.5;
  // Escala para que la figura quepa girada a cualquier ángulo (radio máximo ≤ 64).
  const rmax = Math.max(...cells.map(([x, y]) => Math.hypot(Math.abs(x + 0.5 - cx) + 0.5, Math.abs(y + 0.5 - cy) + 0.5)));
  const u = Math.min(26, 64 / rmax);
  const rects = cells.map(([x, y]) => `<rect x="${(x - cx) * u}" y="${(y - cy) * u}" width="${u}" height="${u}" fill="#14213d" stroke="#fff" stroke-width="1.5"/>`).join("");
  return `<svg viewBox="-70 -70 140 140" width="${size}" height="${size}" aria-hidden="true"><g transform="rotate(${angle})">${rects}</g></svg>`;
}
function matrixHtml(item, optSize = 64) {
  const cells = [...item.cells, null].map((c, i) => `<div class="mcell${i === 8 ? " blank" : ""}">${cellSvg(c)}</div>`).join("");
  const opts = item.options.map((o, i) => `<button type="button" class="opt" data-i="${i}" aria-label="${t("option", { n: i + 1 })}"><span class="k">${i + 1}</span>${cellSvg(o, optSize)}</button>`).join("");
  return { grid: `<div class="matrix">${cells}</div>`, opts: `<div class="opts opts8">${opts}</div>` };
}

/* ---------------------------- presentación ----------------------------- */
function track(part) {
  return `<div class="track" aria-hidden="true">${Array.from({ length: TOTAL_PARTS }, (_, i) => `<i class="${i < part ? "done" : i === part ? "now" : ""}"></i>`).join("")}</div>`;
}

function timerBar(secs, onTimeout) {
  const start = performance.now();
  let raf;
  const tick = () => {
    const el = document.getElementById("tbar");
    if (!el) return;
    const left = Math.max(0, 1 - (performance.now() - start) / (secs * 1000));
    el.style.transform = `scaleX(${left})`;
    el.classList.toggle("low", left < 0.2);
    if (left <= 0) return onTimeout();
    raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(raf);
}

// Muestra un ítem y resuelve con {resp, rt, timeout}.
function showItem(item, { part, title, progress, secs }) {
  return new Promise((resolve) => {
    const t0 = performance.now();
    let done = false;
    let stop = () => {};
    const finish = (resp, timeout = false) => {
      if (done) return;
      done = true;
      stop();
      document.removeEventListener("keydown", onKey);
      const b = $app.querySelector(`.opt[data-i="${resp}"]`);
      if (b) b.classList.add("picked");
      setTimeout(() => resolve({ resp, rt: performance.now() - t0, timeout }), b ? 140 : 0);
    };
    let body = "", nOpts = 0;
    if (item.kind === "matrix") {
      const m = matrixHtml(item);
      nOpts = 8;
      body = `${m.grid}<p class="q">${t("matrixQ")}</p>${m.opts}`;
    } else if (item.kind === "rotation") {
      nOpts = 4;
      body = `<div class="model">${polySvg(item.shape)}<span>${t("model")}</span></div><p class="q">${t("rotQ")}</p>
        <div class="opts opts4">${item.options.map((o, i) => `<button type="button" class="opt" data-i="${i}" aria-label="${t("option", { n: i + 1 })}"><span class="k">${i + 1}</span>${polySvg(item.shape, o.angle, o.mirror, 120)}</button>`).join("")}</div>`;
    } else if (item.kind === "text") {
      nOpts = item.options.length;
      body = `<p class="stem">${esc(item.stem)}</p><div class="opts opts-text">${item.options.map((o, i) => `<button type="button" class="opt txt" data-i="${i}"><span class="k">${i + 1}</span>${esc(o)}</button>`).join("")}</div>`;
    } else {
      body = `<p class="series">${esc(item.prompt)}</p>
        ${item.letters ? `<div class="alpha" role="note" aria-label="${t("alphabet")}">${ALPHABET.split("").map((l, i) => `<span><b>${l}</b><small>${i + 1}</small></span>`).join("")}</div>` : ""}
        <form class="answer"><input id="ans" autocomplete="off" spellcheck="false" ${item.inputMode === "numeric" ? 'inputmode="numeric"' : 'autocapitalize="characters"'} aria-label="${t("yourAnswer")}" required>
        <button class="btn">${t("answer")}</button></form>`;
    }
    $app.innerHTML = `<section class="stage">${track(part)}
      <div class="itemhead"><strong>${esc(title)}</strong><span>${esc(progress)}</span></div>
      <div class="timer"><div id="tbar"></div></div><div class="itembody k-${item.kind}">${body}</div>
      <p class="hint">${nOpts ? t("keysHint", { n: nOpts }) : t("enterHint")}</p></section>`;
    window.scrollTo(0, 0);
    $app.querySelectorAll(".opt").forEach((b) => b.addEventListener("click", () => finish(Number(b.dataset.i))));
    const onKey = (e) => {
      const n = Number(e.key);
      if (nOpts && n >= 1 && n <= nOpts) finish(n - 1);
    };
    document.addEventListener("keydown", onKey);
    const form = $app.querySelector("form.answer");
    if (form) {
      const inp = document.getElementById("ans");
      inp.focus();
      form.addEventListener("submit", (e) => { e.preventDefault(); if (inp.value.trim()) finish(inp.value); });
    }
    // Al agotarse el tiempo se acepta lo que ya esté escrito.
    stop = timerBar(secs, () => { const inp = document.getElementById("ans"); finish(inp && inp.value.trim() ? inp.value : null, true); });
  });
}

function screen(part, html) {
  return new Promise((resolve) => {
    $app.innerHTML = `<section class="stage screen">${track(part)}<div class="sheet">${html}</div></section>`;
    window.scrollTo(0, 0);
    const b = $app.querySelector("[data-next]");
    b.focus();
    b.addEventListener("click", () => resolve());
  });
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function verbalPractice() {
  const p = t("verbalPractice");
  return { kind: "text", b: -3, a: 1, c: 1 / 6, stem: p.s, options: p.o, answer: p.a, check(r) { return r === p.a; } };
}
const answerText = (item) => (item.kind === "open" ? item.answer : t("optionN", { n: item.answer + 1 }));
const REF = { mat: [1.3, 1 / 8], rot: [1.3, 0.25], ver: [1.2, 1 / 6], num: [1.3, 0], let: [1.3, 0] };

/* ------------------------------- test ---------------------------------- */
async function runSubtests(st) {
  for (let s = 0; s < SUBTESTS.length; s++) {
    const sub = SUBTESTS[s];
    const [name, help] = t(`sub.${sub.key}`);
    await screen(s, `<p class="meta">${t("partOf", { n: s + 1, t: TOTAL_PARTS })}</p><h2>${name}</h2><p>${help}</p>
      <p class="muted">${t("subIntro", { n: sub.n, s: sub.secs })} ${t("practiceIntro")}</p>
      <button class="btn" data-next>${t("seeExample")}</button>`);
    const prac = sub.key === "ver" ? verbalPractice() : sub.gen(st.rng, -3, new Set());
    const pr = await showItem(prac, { part: s, title: name, progress: t("practice"), secs: sub.secs * 2 });
    const ok = pr.resp !== null && prac.check(pr.resp);
    await screen(s, `<p class="verdict ${ok ? "ok" : "no"}">${ok ? t("correct") : t("incorrect")}</p>
      <p>${ok ? t("understood") : t("wasAnswer", { a: `<b>${esc(answerText(prac))}</b>` })}</p><p class="muted">${help}</p>
      <button class="btn" data-next>${t("startPart")}</button>`);

    for (let k = 0; k < sub.n; k++) {
      const { theta } = st.post.stats();
      // Se evita repetir una pregunta idéntica en la misma sesión.
      let item, key;
      for (let tries = 0; tries < 20; tries++) {
        item = sub.gen(st.rng, optimalB(theta, ...REF[sub.key]), st.usedVerbal, st.lang);
        key = item.prompt || item.stem || JSON.stringify(item.cells || item.shape);
        if (!st.seen.has(key)) break;
      }
      st.seen.add(key);
      const r = await showItem(item, { part: s, title: name, progress: `${k + 1} / ${sub.n}`, secs: sub.secs });
      const correct = r.resp !== null && item.check(r.resp);
      st.post.update(item, correct);
      st.idx[sub.index].update(item, correct);
      st.log.push({ sub: sub.key, b: item.b, correct, rt: Math.round(r.rt), timeout: r.timeout, resp: r.resp, kind: item.kind });
    }
  }
}

async function runSpan(st, backward) {
  const part = SUBTESTS.length;
  const label = backward ? t("spanBwd") : t("spanFwd");
  await screen(part, `<p class="meta">${t("partOf", { n: TOTAL_PARTS, t: TOTAL_PARTS })}</p><h2>${label}</h2>
    <p>${backward ? t("spanIntroBwd") : t("spanIntroFwd")}</p><p class="muted">${t("spanRule")} ${t("spanExample", { e: `<b>${backward ? "183" : "381"}</b>` })}</p>
    <button class="btn" data-next>${t("begin")}</button>`);
  const first = backward ? 2 : 3;
  let best = first - 1;
  for (let len = first; len <= (backward ? 8 : 9); len++) {
    let hits = 0;
    for (let tr = 0; tr < 2; tr++) {
      const digits = [];
      while (digits.length < len) {
        const d = Math.floor(st.rng() * 10);
        if (d !== digits[digits.length - 1]) digits.push(d);
      }
      const head = `${track(part)}<div class="itemhead"><strong>${label}</strong><span>${t("digitsN", { n: len })}, ${t("trial", { n: tr + 1 })}</span></div><div class="timer"></div>`;
      $app.innerHTML = `<section class="stage">${head}<div class="digit" id="dig" aria-live="assertive"></div></section>`;
      const el = document.getElementById("dig");
      await sleep(700);
      for (const d of digits) {
        el.textContent = d;
        await sleep(800);
        el.textContent = "";
        await sleep(250);
      }
      const resp = await new Promise((resolve) => {
        $app.innerHTML = `<section class="stage">${head}<p class="q">${backward ? t("typeBwd") : t("typeFwd")}</p>
          <form class="answer"><input id="ans" inputmode="numeric" autocomplete="off" aria-label="${t("yourAnswer")}" required><button class="btn">${t("answer")}</button></form></section>`;
        const inp = document.getElementById("ans");
        inp.focus();
        $app.querySelector("form").addEventListener("submit", (e) => { e.preventDefault(); resolve(inp.value.replace(/\D/g, "")); });
      });
      if (resp === (backward ? digits.slice().reverse() : digits).join("")) hits++;
    }
    if (hits === 0) break;
    best = len;
  }
  return best;
}

function validity(log, hidden = 0) {
  const fast = log.filter((l) => l.rt < 2000 && !l.timeout).length / log.length;
  const mc = log.filter((l) => !l.timeout && l.kind !== "open");
  const counts = {};
  mc.forEach((l) => (counts[l.resp] = (counts[l.resp] || 0) + 1));
  const same = mc.length ? Math.max(0, ...Object.values(counts)) / mc.length : 0;
  const timeouts = log.filter((l) => l.timeout).length / log.length;
  const flags = [];
  if (fast > 0.2) flags.push(["flagFast", Math.round(fast * 100)]);
  if (same > 0.5) flags.push(["flagSame", Math.round(same * 100)]);
  if (timeouts > 0.4) flags.push(["flagTimeout", Math.round(timeouts * 100)]);
  if (hidden >= 2) flags.push(["flagHidden", hidden]);
  return { fast, same, timeouts, hidden, flags };
}

async function startTest(age) {
  const seed = Number(new URL(location.href).searchParams.get("semilla")) || Math.floor(Math.random() * 1e9);
  const st = {
    seed, lang, rng: mulberry32(seed), post: new Posterior(), usedVerbal: new Set(), seen: new Set(), log: [],
    idx: { Gf: new Posterior(), Gq: new Posterior(), Gv: new Posterior(), Gc: new Posterior() },
  };
  const t0 = Date.now();
  lockLang(true);
  st.hidden = 0;
  const onVis = () => { if (document.hidden) st.hidden++; };
  document.addEventListener("visibilitychange", onVis);
  document.body.classList.add("testing");
  window.onbeforeunload = (e) => { e.preventDefault(); return t("leave"); };
  await runSubtests(st);
  const fwd = await runSpan(st, false);
  const bwd = await runSpan(st, true);
  window.onbeforeunload = null;
  document.removeEventListener("visibilitychange", onVis);
  lockLang(false);
  document.body.classList.remove("testing");
  const res = {
    version: "1.1", seed, lang, date: new Date().toISOString(), minutes: (Date.now() - t0) / 60000, age,
    global: resumen(st.post.stats()),
    idx: Object.fromEntries(Object.entries(st.idx).map(([k, p]) => [k, resumen(p.stats())])),
    span: { fwd, bwd }, validity: validity(st.log, st.hidden), nItems: st.log.length,
    correct: st.log.filter((l) => l.correct).length,
  };
  try { sessionStorage.setItem("ti-resultado", JSON.stringify(res)); } catch {}
  showReport(res);
}

function showReport(res) {
  renderReport($app, res);
  onLangChange(() => renderReport($app, res));
}

/* ------------------------------ portada -------------------------------- */
function heroPuzzle() {
  const fig = document.getElementById("hero-puzzle");
  if (!fig) return;
  const item = SUBTESTS[0].gen(mulberry32(20261210), -0.6);
  const draw = () => {
    const m = matrixHtml(item, 52);
    fig.querySelectorAll(":scope > :not(figcaption)").forEach((n) => n.remove());
    fig.insertAdjacentHTML("beforeend", `${m.grid}${m.opts}<p class="feedback" aria-live="polite"></p>`);
    const fb = fig.querySelector(".feedback");
    fig.querySelectorAll(".opt").forEach((b) => b.addEventListener("click", () => {
      fig.querySelectorAll(".opt").forEach((x) => x.classList.remove("picked"));
      b.classList.add("picked");
      const ok = Number(b.dataset.i) === item.answer;
      fb.className = `feedback ${ok ? "ok" : "no"}`;
      fb.textContent = ok ? t("heroRight") : t("heroWrong");
    }));
  };
  draw();
  onLangChange(draw);
}

const ageNone = () => { const o = document.getElementById("age-none"); if (o) o.textContent = lang === "es" ? "Prefiero no indicarla" : "Prefer not to say"; };

let saved = null;
try { saved = sessionStorage.getItem("ti-resultado"); } catch {}
const form = document.getElementById("start");
if (saved && new URL(location.href).searchParams.has("informe")) {
  try { showReport(JSON.parse(saved)); } catch { sessionStorage.removeItem("ti-resultado"); location.replace("./"); }
} else if (form) {
  heroPuzzle();
  ageNone();
  onLangChange(ageNone);
  if (saved) document.getElementById("last").hidden = false;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    startTest(document.getElementById("age").value || null);
  });
}
