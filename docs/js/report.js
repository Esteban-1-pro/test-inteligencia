// Informe de resultados orientativo, con estructura de informe psicométrico profesional.
import { F_INFL, CI_MIN, CI_MAX } from "./core.js";
import { t, lang } from "./i18n.js";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const pctTxt = (p) => (p < 1 ? "<1" : p > 99 ? ">99" : Math.round(p));
const pctRange = (r) => { const a = pctTxt(r.pctLo), b = pctTxt(r.pctHi); return a === b ? `${a}` : `${a}–${b}`; };
const ciTxt = (r) => (r.floor ? `<${CI_MIN}` : r.ceil ? `>${CI_MAX}` : r.ciShown);
const catOf = (raw) => { const ci = Math.round(raw); return t("cats")[ci >= 130 ? 6 : ci >= 120 ? 5 : ci >= 110 ? 4 : ci >= 90 ? 3 : ci >= 80 ? 2 : ci >= 70 ? 1 : 0]; };
const clamp = (v) => Math.min(CI_MAX, Math.max(CI_MIN, v));

function bellSvg(r) {
  const W = 720, H = 190, base = H - 34, x = (v) => 20 + ((v - 50) / 100) * (W - 40);
  const y = (v) => base - 130 * Math.exp(-0.5 * ((v - 100) / 15) ** 2);
  let d = `M${x(50)},${base}`;
  for (let v = 50; v <= 150; v++) d += ` L${x(v).toFixed(1)},${y(v).toFixed(1)}`;
  // área bajo la curva dentro del intervalo
  let band = `M${x(r.lo)},${base}`;
  for (let v = r.lo; v <= r.hi; v += 0.5) band += ` L${x(v).toFixed(1)},${y(v).toFixed(1)}`;
  band += ` L${x(r.hi)},${base} Z`;
  const m = clamp(r.ci);
  const cuts = [70, 80, 90, 110, 120, 130];
  return `<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="${t("bellAria", { s: ciTxt(r), lo: r.lo, hi: r.hi })}">
    ${cuts.map((c) => `<line x1="${x(c)}" x2="${x(c)}" y1="${base}" y2="${base - 6}" stroke="#aeb7c9"/>`).join("")}
    <path class="band" d="${band}" fill="#d6efe9"/>
    <path d="${d}" fill="none" stroke="#14213d" stroke-width="1.8"/>
    <line x1="${x(50)}" x2="${x(150)}" y1="${base}" y2="${base}" stroke="#14213d"/>
    <g class="marker"><line x1="${x(m)}" x2="${x(m)}" y1="${y(m) - 14}" y2="${base}" stroke="#0b7563" stroke-width="2.5"/>
      <circle cx="${x(m)}" cy="${y(m) - 14}" r="5" fill="#0b7563"/></g>
    ${[55, 70, 85, 100, 115, 130, 145].map((v) => `<text x="${x(v)}" y="${H - 12}" text-anchor="middle" font-size="12" fill="#59627a" font-family="Georgia, serif">${v}</text>`).join("")}
  </svg>`;
}

function profileSvg(idx) {
  const keys = Object.keys(idx), W = 720, rowH = 50, top = 8, H = keys.length * rowH + 34;
  const x = (v) => 230 + ((v - 55) / 90) * (W - 250);
  return `<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="${t("profAria")}">
    <rect x="${x(90)}" y="0" width="${x(110) - x(90)}" height="${H - 26}" fill="#eef1f7"/>
    <line x1="${x(100)}" x2="${x(100)}" y1="0" y2="${H - 26}" stroke="#aeb7c9" stroke-dasharray="3 3"/>
    ${keys.map((k, i) => {
      const r = idx[k], yy = top + i * rowH + 20, m = clamp(r.ci);
      return `<text x="0" y="${yy + 5}" font-size="15" fill="#14213d" font-family="Georgia, serif">${t(`idx.${k}`)}</text>
        <line x1="${x(r.lo)}" x2="${x(r.hi)}" y1="${yy}" y2="${yy}" stroke="#0b7563" stroke-width="8" stroke-linecap="round" opacity=".28"/>
        <circle cx="${x(m)}" cy="${yy}" r="6.5" fill="#14213d"/>
        <text x="${W}" y="${yy + 5}" text-anchor="end" font-size="13" fill="#59627a">${ciTxt(r)}</text>`;
    }).join("")}
    ${[55, 70, 85, 100, 115, 130, 145].map((v) => `<text x="${x(v)}" y="${H - 8}" text-anchor="middle" font-size="12" fill="#59627a" font-family="Georgia, serif">${v}</text>`).join("")}
  </svg>`;
}

function spanDesc(v, m, sd) {
  const z = (v - m) / sd;
  return z < -1 ? t("spanLow") : z > 1 ? t("spanHigh") : t("spanMid");
}

export function renderReport($app, r) {
  const g = r.global;
  const date = new Date(r.date).toLocaleDateString(lang === "es" ? "es-ES" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
  const rows = Object.entries(r.idx).map(([k, v]) => `<tr><td>${t(`idx.${k}`)}</td><td>${ciTxt(v)}</td><td>${v.lo}–${v.hi}</td><td>${pctRange(v)}</td><td>${catOf(v.ci)}</td></tr>`).join("");
  // Fortalezas y debilidades relativas: diferencia respecto al global mayor que su error combinado.
  const sw = Object.entries(r.idx).map(([k, v]) => {
    const diff = (v.theta - g.theta) * 15;
    return { k, diff, sig: Math.abs(diff) > 1.96 * 15 * Math.sqrt(v.seR ** 2 + g.seR ** 2) };
  });
  const names = (arr) => arr.map((s) => t(`idx.${s.k}`)).join(", ");
  const str = sw.filter((s) => s.sig && s.diff > 0), weak = sw.filter((s) => s.sig && s.diff < 0);
  const v = r.validity;
  const flags = v.flags.map((f) => (typeof f === "string" ? f : t(f[0], { p: f[1] }))).join(" ");
  const lvl = (raw) => { const ci = Math.round(raw); return ci < 90 ? 0 : ci < 110 ? 1 : 2; };

  $app.innerHTML = `<article class="report sheet">
  <header>
    <div><p class="muted">${t("rSub")}</p><h1>${t("rTitle")}</h1></div>
    <dl><dt>${t("rDate")}</dt><dd>${date}</dd><dt>${t("rDuration")}</dt><dd>${t("rMin", { n: Math.max(1, Math.round(r.minutes)) })}</dd>
    <dt>${t("rForm")}</dt><dd>${esc(r.seed)}</dd>${r.age ? `<dt>${t("rAge")}</dt><dd>${esc(r.age)}</dd>` : ""}</dl>
  </header>
  <div class="note"><p>${t("rWarn")}</p></div>

  <div class="result">
    <div class="score">${ciTxt(g)}<small>${t("rGlobalLab")}</small></div>
    <dl><dt>${t("rCI")}</dt><dd>${g.lo}–${g.hi}</dd><dt>${t("rPct")}</dt><dd>${pctRange(g)}</dd><dt>${t("rCat")}</dt><dd>${catOf(g.ci)}</dd></dl>
  </div>
  ${bellSvg(g)}
  <p>${t("rGlobalTxt", { cat: catOf(g.ci).toLowerCase(), lo: g.lo, hi: g.hi, pct: pctRange(g) })} ${g.floor || g.ceil ? t("rOut") : ""}</p>

  <h2>${t("h1")}</h2>
  <p>${t("rTest", { n: r.nItems })}</p>

  <h2>${t("h2")}</h2>
  ${profileSvg(r.idx)}
  <div class="tablewrap"><table><thead><tr><th>${t("thIndex")}</th><th>${t("thScore")}</th><th>${t("thCI")}</th><th>${t("thPct")}</th><th>${t("thCat")}</th></tr></thead><tbody>${rows}</tbody></table></div>

  <h2>${t("h3")}</h2>
  <p>${str.length || weak.length ? `${str.length ? t("rStrength", { x: names(str) }) + " " : ""}${weak.length ? t("rWeak", { x: names(weak) }) + " " : ""}${t("rSelf")}` : t("rFlat")}</p>

  <h2>${t("h4")}</h2>
  <ul>${Object.entries(r.idx).map(([k, x]) => `<li><b>${t(`idx.${k}`)}.</b> ${t("interp")[k][lvl(x.ci)]}</li>`).join("")}
  <li>${t("rSpan", { f: r.span.fwd, fd: spanDesc(r.span.fwd, 6.5, 1.2), b: r.span.bwd, bd: spanDesc(r.span.bwd, 4.8, 1.3) })}</li></ul>

  <h2>${t("h5")}</h2>
  ${v.flags.length ? `<div class="alert"><p>${t("rInvalid", { f: flags })}</p></div>` : `<p>${t("rValid", { c: r.correct, n: r.nItems })}</p>`}

  <h2>${t("h6")}</h2>
  <ul>${t("lim").map((s) => `<li>${s.replace("{f}", F_INFL)}</li>`).join("")}</ul>

  <h2>${t("h7")}</h2>
  <ul>${t("rec").map((s) => `<li>${s}</li>`).join("")}</ul>

  <h2>${t("h8")}</h2>
  <ul class="refs">
    <li>Carpenter, P. A., Just, M. A. & Shell, P. (1990). What one intelligence test measures. <i>Psychological Review, 97</i>, 404-431.</li>
    <li>Condon, D. M. & Revelle, W. (2014). The International Cognitive Ability Resource. <i>Intelligence, 43</i>, 52-64.</li>
    <li>Embretson, S. E. (1998). A cognitive design system approach to generating valid tests. <i>Psychological Methods, 3</i>, 380-396.</li>
    <li>International Test Commission (2005). <i>Guidelines on Computer-Based and Internet Delivered Testing</i>.</li>
    <li>McGrew, K. S. (2009). CHC theory and the human cognitive abilities project. <i>Intelligence, 37</i>, 1-10.</li>
  </ul>

  <div class="actions noprint"><button type="button" class="btn" onclick="print()">${t("print")}</button>
  <a class="btn quiet" href="./">${t("home")}</a></div>
  </article>`;
  window.scrollTo(0, 0);
}
