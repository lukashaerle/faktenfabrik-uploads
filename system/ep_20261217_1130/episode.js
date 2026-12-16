// EPISODE (STIL FLACH) – Kleingedruckt #22: Dein Weihnachtsbaum aus dem Wald kann 300 Euro kosten.
// Fakten: Fall aus Neuruppin, erzählt von Rechtsanwalt E. Khazaeli (Berliner Zeitung, 24.12.2022): Mann stiehlt Tanne im Forst und bringt sie heim,
//   Förster folgt ihm, stellt ihn zur Rede, bietet den Baum für 30 € an, Mann lehnt ab; Amtsgericht Neuruppin: Strafbefehl wegen Diebstahls,
//   15 Tagessätze zu je 20 € = 300 €. § 242 StGB: Freiheitsstrafe bis zu fünf Jahren oder Geldstrafe. Wald: Land, Gemeinde oder privat.
// PLAN (ein Absatz = eine Handlung, Bewegung startet auf dem Wort). KALTSTART (K8): 0–0,8 s = Baum kracht in den Schnee (aus Szene B).
//  1 Hook      A  Nachtwald: Mann sägt an großer Tanne, Späne fliegen; „300“: Münzen prasseln herab, Schild 300 €.
//  2 Fall      B  Totale: Tanne kippt, Schnee-Explosion; „holt“: er zieht sie weg.
//  3 Förster   C  Fahrt durch den Wald bis zum Haus, Lichtkegel folgt; „stellt“: Lampe trifft ihn, er dreht sich um, Stempel ERWISCHT.
//  4 Angebot   D  Vor der Haustür: Preisschild „30 €“ schwingt an den Baum; „Baum gehört“: Haken + Glitzer.
//  5 Nein      D  Kopfschütteln, Preisschild fällt in den Schnee · Q  Preisschild riesig, „Hättest du bezahlt?“
//  6 Strafe    E  Gerichtsgebäude schickt Umschlag in den Briefkasten · F  Schreiben + Stempel DIEBSTAHL · G  3 Münzen gegen Turm aus 30 Münzen.
//  7 Wald      H  Drei Waldstücke bekommen Fahnen (Land, Gemeinde, privat) · I  Gitter kracht vor den Baum.
//  8 Legal     K  Heller Baumhof mit Lichterkette: Säge, Haken, Glitzer.
//  9 Bitte     L  Marken-Blau: Papierflieger vom Handy zum Freund mit Säge, Sprechblase mit Baum wird durchgestrichen.
// 10 Loop      A  (tau = t − DUR).
import { boot } from '../stil3d/core/boot.js';
import { Overlay } from '../stil3d/core/overlay.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { clamp, lerp, pr, sstep, eo3, eio, back, mulberry32 } from '../stil3d/core/util.js';
import { S, F, buehne2d, KAM2D, anker2d, flut, schnee } from '../flach/flach.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);

// ---------- Zeitplan
const tB = absatz(2) - 0.08, tC = absatz(3) - 0.06, tD = absatz(4) - 0.08, tN = absatz(5), tQ = wt('Hättest') - 0.06, tE = absatz(6) - 0.06;
const tF = wt('Strafbefehl') - 0.06, tG = wt('300', 1) - 0.06, tH = absatz(7) - 0.08, tI = wt('Möglich') - 0.06, tK = absatz(8) - 0.04, tL = absatz(9) - 0.06, tJ = absatz(10) - 0.05;
const t300 = wt('300'), tMann = wt('Mann'), tHolt = wt('holt'), tForst = wt('aus', 2);
const tFall = tMann - 0.1, tHit = tFall + 0.85;
const tStellt = wt('stellt'), tRede = wt('Rede'), t30 = wt('30'), tBaum = wt('Baum', 0), tIhm = wt('ihm', 1), tNein = wt('nein');
const tPost = wt('Post'), tAmt = wt('Amtsgericht'), tDieb = wt('Diebstahls'), tEuro3 = wt('Euro', 2);
const tW1 = wt('Wald', 1), tW2 = wt('gehört', 1), tW3 = wt('jemandem'), t5 = wt('5');
const tFA = wt('Forstamt'), tBH = wt('Baumhof'), tSS = wt('Selber'), tEin = wt('einladen');
const tSagt = wt('sagt', 1), tIch = wt('Ich'), tWald3 = wt('Wald', 2);
const szene = (t) => (t < tB ? 'A' : t < tC ? 'B' : t < tQ ? 'C' : t < tE ? 'Q' : t < tF ? 'E' : t < tG ? 'F' : t < tH ? 'G' : t < tI ? 'H' : t < tK ? 'I' : t < tL ? 'K' : t < tJ ? 'L' : 'A');
const FLUTEN = [[tB, '#2d5d9a', F.gelb], [tC, '#12305a', '#fff3c4'], [tD, '#7a4a12', F.gelb], [tQ, '#5b2a86', F.gelb], [tE, '#7a1e2e', F.gelb], [tG, '#1d1204', F.gelb],
  [tH, '#1f7a52', F.gelb], [tI, '#7a1e2e', '#15171c'], [tK, '#2fa0a8', F.gelb], [tL, F.marke, F.gelb], [tJ, '#12305a', F.gelb]];

// ---------- Kamera: Schlüssel [t, cx, cy, z] – Weltpunkt (cx, cy) liegt bei (540, 950)
function kam(keys, t) {
  let c = { cx: keys[0][1], cy: keys[0][2], z: keys[0][3] };
  for (let i = 1; i < keys.length; i++) { const [k0, cx, cy, z, d = 0.45] = keys[i], k = sstep(k0 - 0.04, k0 + d, t); if (k <= 0) break;
    c = { cx: lerp(c.cx, cx, k), cy: lerp(c.cy, cy, k), z: Math.exp(lerp(Math.log(c.z), Math.log(z), k)) }; }
  return c;
}
const KA = [[-9, 560, 960, 1.0], [0.1, 545, 990, 1.07, 1.7], [t300, 560, 950, 1.0]];
const KB = [[0, 660, 960, 0.8], [tFall, 720, 960, 0.8], [tHit - 0.25, 690, 980, 0.84, 0.3], [tHolt, 620, 980, 0.9, 0.6], [tForst, 400, 980, 0.92, 1.0]];
const KQ = [[0, 540, 950, 1.0], [tQ + 0.5, 540, 950, 1.1, 0.9]];
const KE = [[0, 470, 960, 1.0], [tAmt - 0.1, 690, 1000, 1.14, 0.6]];
const KF = [[0, 540, 950, 1.0], [wt('wegen') - 0.05, 540, 960, 1.08]];
const KG = [[0, 540, 950, 1.0], [tEuro3, 600, 900, 1.07]];
const KH = [[0, 540, 960, 0.96], [tW1, 300, 980, 1.08], [tW2, 540, 980, 1.08], [tW3, 620, 970, 1.0]];
const KI = [[0, 540, 960, 1.12], [t5 - 0.1, 540, 950, 1.0, 0.25]];
const KK = [[0, 540, 960, 1.0], [tFA, 780, 1000, 1.2], [tBH, 270, 980, 1.16], [tSS, 560, 1010, 1.2], [tEin, 540, 960, 1.04]];
const KL = [[0, 540, 960, 1.0], [tSagt, 640, 960, 1.06], [tIch, 720, 950, 1.16]];
const atmen = (c, t) => ({ ...c, z: c.z * (1 + 0.006 * Math.sin(t * 0.8)) });
const setze = (g, c) => g.setAttribute('transform', `translate(${(540 - c.cx * c.z).toFixed(2)},${(950 - c.cy * c.z).toFixed(2)}) scale(${c.z.toFixed(5)})`);
const schirm = (c, x, y) => [(x - c.cx) * c.z + 540, (y - c.cy) * c.z + 950];

// ---------- Töne
const SOUNDS = [], ton = (t, art, g = 0.6) => SOUNDS.push([+t.toFixed(3), art, g]);
ton(0.16, 'swipe', 0.5); ton(0.42, 'hit', 0.6);                       // Kaltstart: Baum schlägt auf
for (let i = 0; i < 4; i++) ton(0.95 + 0.26 * i, 'swipe', 0.28);
for (let i = 0; i < 8; i++) ton(t300 + 0.1 + 0.08 * i, 'tick', 0.42); ton(t300 + 0.75, 'ding', 0.55);
ton(tB - 0.12, 'whoosh', 0.55); ton(tFall + 0.15, 'swipe', 0.5); ton(tHit, 'hit', 0.7); ton(tHolt, 'swipe', 0.4); for (let i = 0; i < 4; i++) ton(tHolt + 0.3 + 0.32 * i, 'tick', 0.35);
ton(tC - 0.12, 'whoosh', 0.6); for (let i = 0; i < 4; i++) ton(tC + 0.25 + 0.3 * i, 'tick', 0.35); ton(tStellt, 'pop', 0.6); ton(tRede - 0.18, 'whoosh', 0.5); ton(tRede - 0.06, 'thud', 0.75);
ton(tD - 0.12, 'whoosh', 0.6); ton(t30, 'pop', 0.6); ton(tBaum + 0.1, 'ding', 0.6);
ton(tNein - 0.05, 'cut', 0.6); ton(tNein + 0.42, 'thud', 0.6); ton(tQ - 0.12, 'whoosh', 0.6); ton(tQ + 0.45, 'pop', 0.5);
ton(tE - 0.12, 'whoosh', 0.6); ton(tPost, 'swipe', 0.5); ton(tAmt + 0.5, 'thud', 0.5);
ton(tF, 'swipe', 0.5); ton(tDieb - 0.18, 'whoosh', 0.5); ton(tDieb, 'thud', 0.8);
ton(tG - 0.12, 'whoosh', 0.55); for (let i = 0; i < 12; i++) ton(tG + 0.12 + 0.065 * i, 'tick', 0.45); ton(tG + 0.95, 'hit', 0.55);
ton(tH - 0.12, 'whoosh', 0.6); ton(tW1 + 0.1, 'pop', 0.55); ton(tW2 + 0.15, 'pop', 0.55); ton(tW3 + 0.15, 'pop', 0.55);
ton(tI - 0.12, 'whoosh', 0.6); ton(t5 + 0.02, 'hit', 0.75); ton(t5 + 0.3, 'thud', 0.45);
ton(tK - 0.12, 'whoosh', 0.6); ton(tFA, 'pop', 0.5); ton(tBH, 'pop', 0.5); ton(tSS, 'swipe', 0.35); ton(tSS + 0.28, 'swipe', 0.35); ton(tEin + 0.05, 'ding', 0.6);
ton(tL - 0.12, 'whoosh', 0.6); ton(tL + 0.35, 'swipe', 0.5); ton(tSagt + 0.25, 'pop', 0.55); ton(tIch, 'pop', 0.5); ton(tWald3 + 0.05, 'cut', 0.6); ton(tWald3 + 0.2, 'hit', 0.5); ton(tJ - 0.12, 'whoosh', 0.6);
window.__ffSchnitte = [0.8, t300, tB, tHit - 0.25, tHolt, tC, tStellt, tD, t30, tBaum, tNein, tQ, tE, tAmt, tF, tG, tEuro3, tH, tW1, tW3, tI, t5, tK, tFA, tBH, tSS, tEin, tL, tSagt, tIch, tJ, DUR - 1.0];

// ---------- Bausteine
const puls = (t, t0, d = 0.35) => (t < t0 || t > t0 + d ? 0 : Math.sin((Math.PI * (t - t0)) / d));
const mod = (a, n) => ((a % n) + n) % n;
const verlauf = (defs, id, stops, x2 = 0, y2 = 1) => { const g = S('linearGradient', { id, x1: 0, y1: 0, x2, y2 }, defs); for (const [o, c, op = 1] of stops) S('stop', { offset: o, 'stop-color': c, 'stop-opacity': op }, g); return `url(#${id})`; };
const zeig = (e, on) => (e.style.display = on ? '' : 'none');
const tf = (e, x, y, s = 1, r = 0) => e.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})${r ? ` rotate(${r.toFixed(2)})` : ''}${s !== 1 ? ` scale(${Math.max(0.0001, s).toFixed(4)})` : ''}`);
const HAKEN = 'M-40 2 L-12 30 L44 -30';
const euro = (v) => v.toFixed(2).replace('.', ',');
const ZIFFER = { 'font-family': 'FF Inter Display', 'font-weight': 900, 'text-anchor': 'middle' };
function hinter(p, defs, id, stops, boden, bodenY = 1240) {
  const g = S('g', {}, p);
  S('rect', { x: -800, y: -400, width: 2700, height: 2800, fill: verlauf(defs, id, stops) }, g);
  S('rect', { x: -800, y: -400, width: 2700, height: 2800, fill: 'url(#fl-punkte)' }, g);
  S('rect', { x: -800, y: bodenY, width: 2700, height: 900, fill: boden }, g);
  return g;
}

const SCHILD = 'M0 -1 L0.86 -0.68 L0.8 0.12 Q0.62 0.72 0 1 Q-0.62 0.72 -0.8 0.12 L-0.86 -0.68 Z';
function schild(p, r, farbe) {
  const g = S('g', {}, p), s = S('g', { transform: `scale(${r})` }, g);
  S('path', { d: SCHILD, fill: '#000', opacity: 0.25, transform: 'translate(0.06,0.08)' }, s);
  S('path', { d: SCHILD, fill: farbe, stroke: '#fff', 'stroke-width': 0.08 }, s);
  S('path', { d: 'M0 -1 L0.86 -0.68 L0.8 0.12 Q0.62 0.72 0 1 Z', fill: '#000', opacity: 0.12 }, s);
  const sym = S('g', { transform: `scale(${0.95 / 70})` }, s);
  S('path', { d: HAKEN, fill: 'none', stroke: '#fff', 'stroke-width': 18, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, sym);
  return g;
}
function funken(p, { n = 18, seed = 4, farben = [F.gelb, '#ffffff'] } = {}) {
  const g = S('g', {}, p), r = mulberry32(seed), P = [];
  for (let i = 0; i < n; i++) P.push({ e: S('circle', { r: (3 + 4 * r()).toFixed(1), fill: farben[i % farben.length] }, g), a: r() * 6.28, v: 180 + 320 * r() });
  return (t, t0, x, y, dauer = 0.7) => { const u = t - t0; if (u < 0 || u > dauer) { g.style.display = 'none'; return; } g.style.display = '';
    P.forEach((q) => { q.e.setAttribute('cx', (x + Math.cos(q.a) * q.v * u).toFixed(1)); q.e.setAttribute('cy', (y + Math.sin(q.a) * q.v * u + 500 * u * u).toFixed(1)); q.e.setAttribute('opacity', (1 - u / dauer).toFixed(2)); }); };
}
function glitzer(p, { n = 14, seed = 8 } = {}) {
  const g = S('g', {}, p), r = mulberry32(seed), P = [];
  for (let i = 0; i < n; i++) P.push({ e: S('path', { d: 'M0 -14 L3 -3 L14 0 L3 3 L0 14 L-3 3 L-14 0 L-3 -3 Z', fill: i % 2 ? F.gelb : '#fff7d6' }, g), a: r() * 6.28, d: 90 + 170 * r(), ph: r() });
  return (t, t0, x, y, dauer = 1.6) => { const u = t - t0; if (u < 0 || u > dauer) { g.style.display = 'none'; return; } g.style.display = '';
    P.forEach((q) => { const k = eo3(clamp((u / dauer) * 1.3)), s = Math.sin(Math.PI * clamp((u / dauer) * 1.15 - q.ph * 0.15)); tf(q.e, x + Math.cos(q.a) * q.d * k, y + Math.sin(q.a) * q.d * k, 0.4 + 0.9 * Math.max(0, s), u * 120); q.e.setAttribute('opacity', clamp(s).toFixed(2)); }); };
}
// Münze (seitlich gekippt, ohne Motiv), Ursprung Mitte
function muenze(p, gross = 1) {
  const g = S('g', {}, p), rx = 30 * gross, ry = 11 * gross;
  S('ellipse', { cx: 0, cy: 6 * gross, rx, ry, fill: '#9c6b12' }, g); S('rect', { x: -rx, y: 0, width: 2 * rx, height: 6 * gross, fill: '#9c6b12' }, g);
  S('ellipse', { cx: 0, cy: 0, rx, ry, fill: '#f2c94c' }, g); S('ellipse', { cx: 0, cy: 0, rx: rx * 0.72, ry: ry * 0.72, fill: 'none', stroke: '#c9971f', 'stroke-width': 2.5 * gross }, g);
  S('ellipse', { cx: -rx * 0.3, cy: -ry * 0.3, rx: rx * 0.25, ry: ry * 0.22, fill: '#fff6cf', opacity: 0.6 }, g);
  return g;
}
// Münzregen: Münzen fallen nacheinander auf einen Haufen bei (x, y)
function muenzregen(p, { n = 12, seed = 5, gross = 1 } = {}) {
  const r = mulberry32(seed), P = [];
  for (let i = 0; i < n; i++) { const lage = i < 5 ? [(i - 2) * 46, 0] : i < 9 ? [(i - 6.5) * 46, -14] : [(i - 10) * 44, -28];
    P.push({ e: muenze(p, gross), dx: lage[0] * gross + (r() - 0.5) * 10, dy: lage[1] * gross, x0: (r() - 0.5) * 300, w: (r() - 0.5) * 900 }); }
  return (t, t0, x, y) => { P.forEach((q, i) => { const u = (t - t0 - i * 0.06) / 0.45; zeig(q.e, u > 0);
    if (u <= 0) return; const k = Math.min(1, u), fall = k * k, hop = u > 1 ? Math.max(0, Math.sin(Math.PI * Math.min(1, (u - 1) * 2.2))) * 16 * Math.exp(-(u - 1) * 3) : 0;
    tf(q.e, x + lerp(q.x0, q.dx, k), lerp(y - 520, y + q.dy, fall) - hop, clamp(u * 3), u < 1 ? q.w * (1 - k) : 0); }); };
}
function handy(p, { bild = '#1b2f5c' } = {}) {
  const g = S('g', {}, p);
  S('rect', { x: -170, y: -320, width: 340, height: 640, rx: 48, fill: '#0b0f1a' }, g); S('rect', { x: -150, y: -292, width: 300, height: 584, rx: 32, fill: bild }, g);
  S('rect', { x: -40, y: -304, width: 80, height: 14, rx: 7, fill: '#0b0f1a' }, g);
  return g;
}
const BIRNEN = ['#ffd33d', '#ff5a3c', '#7fe3ff', '#7dff8a', '#ff9ad5', '#fff1c6'];
function kette(p, pt, n, { r = 7, seed = 1 } = {}) {
  const g = S('g', {}, p); let d = '';
  for (let i = 0; i <= 40; i++) { const [x, y] = pt(i / 40); d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); }
  S('path', { d, fill: 'none', stroke: '#2a2f3d', 'stroke-width': 2.5 }, g);
  const rnd = mulberry32(seed), B = [];
  for (let i = 0; i < n; i++) { const [x, y] = pt((i + 0.5) / n), f = BIRNEN[i % BIRNEN.length];
    const gl = S('circle', { cx: x.toFixed(1), cy: (y + r).toFixed(1), r: r * 3.2, fill: f, opacity: 0 }, g);
    S('ellipse', { cx: x.toFixed(1), cy: (y + r).toFixed(1), rx: r * 0.75, ry: r, fill: f }, g); B.push({ gl, ph: rnd() * 6.28 }); }
  return { g, set(t) { B.forEach((q) => q.gl.setAttribute('opacity', (0.22 * (0.75 + 0.25 * Math.sin(t * 3 + q.ph))).toFixed(3))); } };
}
const durchhang = (x0, x1, y, sag) => (u) => [lerp(x0, x1, u), y + sag * 4 * u * (1 - u)];


// ---------- Eigene Gegenstände
// Tanne (Ursprung = Stammfuß, steht nach oben). h = Höhe, b = halbe Breite unten, schnee = Schneekappen
function tanne(p, { h = 640, b = 200, stufen = 6, farben = ['#14503c', '#1a6148', '#217355'], schneeF = '#eaf3fb', seed = 5, stamm = 0.17, stammB = 46 } = {}) {
  const g = S('g', {}, p), r = mulberry32(seed), y0 = -h * stamm, H = h + y0;
  S('rect', { x: -stammB / 2, y: y0 - 40, width: stammB, height: -y0 + 40, fill: '#7a4a28' }, g); S('rect', { x: stammB * 0.12, y: y0 - 40, width: stammB * 0.38, height: -y0 + 40, fill: '#5a3419' }, g);
  for (let i = 0; i < stufen; i++) {
    const u = i / stufen, yb = y0 - H * u * 0.86, w = b * Math.pow(1 - u, 0.85) + 12, th = (H / stufen) * 1.75 * (1 - 0.15 * u), yt = i === stufen - 1 ? -h : yb - th, n = 7 - Math.floor(i * 0.6);
    let d = `M0 ${yt.toFixed(1)} L${w.toFixed(1)} ${yb.toFixed(1)} `; const Z = [];
    for (let k = 1; k <= n; k++) { const x = w - (2 * w * k) / n, xm = x + w / n; Z.push([xm, yb + 20 - 8 * r()]); d += `Q${(xm + w / n * 0.5).toFixed(1)} ${(yb + 26).toFixed(1)} ${xm.toFixed(1)} ${(yb + 4).toFixed(1)} Q${(xm - w / n * 0.5).toFixed(1)} ${(yb + 24).toFixed(1)} ${x.toFixed(1)} ${yb.toFixed(1)} `; }
    S('path', { d: d + 'Z', fill: farben[i % farben.length] }, g);
    S('path', { d: `M0 ${yt.toFixed(1)} L${w.toFixed(1)} ${yb.toFixed(1)} L${(w * 0.22).toFixed(1)} ${(yb + 8).toFixed(1)} Z`, fill: '#000', opacity: 0.16 }, g);
    if (schneeF) { const q = 0.72, xl = -w * q, yl = lerp(yt, yb, q), kx = w * 0.46, ky = lerp(yt, yb, 0.46);
      S('path', { d: `M0 ${yt.toFixed(1)} L${xl.toFixed(1)} ${yl.toFixed(1)} Q${(xl * 0.78).toFixed(1)} ${(yl + 14).toFixed(1)} ${(xl * 0.62).toFixed(1)} ${(yl - th * 0.12).toFixed(1)} Q${(xl * 0.42).toFixed(1)} ${(yl + 4).toFixed(1)} ${(xl * 0.28).toFixed(1)} ${(yl - th * 0.22).toFixed(1)} Q${(kx * 0.1).toFixed(1)} ${(ky + 8).toFixed(1)} ${(kx * 0.5).toFixed(1)} ${(ky - 6).toFixed(1)} L${kx.toFixed(1)} ${ky.toFixed(1)} Z`, fill: schneeF, opacity: 0.92 }, g); }
  }
  return g;
}
// Baumreihe für den Hintergrund (schnell, eine Farbe + Kappe)
function reihe(p, { x0 = -1100, x1 = 2300, y = 1240, h = [260, 420], farbe = '#15304f', kappe = '#6f8fb8', seed = 3, ab = [80, 170], op = 1 } = {}) {
  const g = S('g', { opacity: op }, p), r = mulberry32(seed);
  for (let x = x0; x < x1; x += lerp(ab[0], ab[1], r())) { const H = lerp(h[0], h[1], r()), b = H * 0.27; let d = '', k = '';
    for (let i = 0; i < 4; i++) { const yb = y - H * (0.1 + 0.22 * i), w = b * (1 - i * 0.21), yt = i === 3 ? y - H : yb - H * 0.38; d += `M${(x - w).toFixed(1)} ${yb.toFixed(1)} L${x.toFixed(1)} ${yt.toFixed(1)} L${(x + w).toFixed(1)} ${yb.toFixed(1)} Z `;
      k += `M${x.toFixed(1)} ${yt.toFixed(1)} L${(x - w * 0.55).toFixed(1)} ${lerp(yt, yb, 0.55).toFixed(1)} L${(x - w * 0.18).toFixed(1)} ${lerp(yt, yb, 0.44).toFixed(1)} L${(x + w * 0.3).toFixed(1)} ${lerp(yt, yb, 0.3).toFixed(1)} Z `; }
    S('rect', { x: x - 7, y: y - H * 0.12, width: 14, height: H * 0.12, fill: '#0a1524' }, g); S('path', { d, fill: farbe }, g); if (kappe) S('path', { d: k, fill: kappe, opacity: 0.7 }, g); }
  return g;
}
// Nachtwald mit Mond, drei Tiefen-Ebenen und Schneeboden. update(cx): ferne Ebenen wandern langsamer
function wald(p, defs, id, { mond = [860, 690], seed = 1 } = {}) {
  hinter(p, defs, id, [[0, '#060d20'], [0.45, '#0f2348'], [0.75, '#2b4f86']], '#c9d8ea', 1232);
  const sg = S('g', {}, p), r = mulberry32(seed + 40); for (let i = 0; i < 60; i++) S('circle', { cx: (-700 + r() * 2500).toFixed(0), cy: (250 + r() * 600).toFixed(0), r: (1.5 + 2 * r()).toFixed(1), fill: '#fff', opacity: (0.25 + 0.5 * r()).toFixed(2) }, sg);
  if (mond) { S('circle', { cx: mond[0], cy: mond[1], r: 108, fill: '#fff3c4', opacity: 0.09 }, sg); S('circle', { cx: mond[0], cy: mond[1], r: 60, fill: '#fff3c4' }, sg); S('circle', { cx: mond[0] - 18, cy: mond[1] - 12, r: 11, fill: '#e8d9a2' }, sg); S('circle', { cx: mond[0] + 16, cy: mond[1] + 18, r: 7, fill: '#e8d9a2' }, sg); }
  const fern = S('g', {}, p), mitte = S('g', {}, p);
  reihe(fern, { y: 1225, h: [240, 400], farbe: '#1c3c66', kappe: '#4f76a8', seed: seed + 1, ab: [60, 130] });
  S('rect', { x: -1400, y: 1060, width: 4200, height: 180, fill: verlauf(defs, id + 'n', [[0, '#7fa6d6', 0], [1, '#a9c4e4', 0.5]]) }, p);
  reihe(mitte, { y: 1236, h: [300, 520], farbe: '#12344a', kappe: '#9dbbd9', seed: seed + 2, ab: [130, 260] });
  const boden = S('g', {}, p); S('path', { d: 'M-1400 1250 Q-1000 1214 -600 1240 T200 1236 T1000 1240 T1800 1236 T2800 1244 L2800 2300 L-1400 2300 Z', fill: '#e6eff9' }, boden);
  S('path', { d: 'M-1400 1330 Q-800 1290 -200 1330 T900 1320 T2000 1330 T2800 1320 L2800 2300 L-1400 2300 Z', fill: '#c3d4e8' }, boden); S('path', { d: 'M-1400 1500 Q-600 1450 100 1500 T1500 1490 T2800 1500 L2800 2300 L-1400 2300 Z', fill: '#9fb6d2' }, boden);
  return { update(cx) { tf(sg, (cx - 540) * 0.92, 0); tf(fern, (cx - 540) * 0.6, 0); tf(mitte, (cx - 540) * 0.3, 0); } };
}
// Mensch (Wintermantel). Ursprung zwischen den Füßen, schaut nach rechts (blick −1: links). hut: 'muetze' | 'foerster'
const HX = 0, HY = -120, SCH = -264;
function mensch(p, { mantel = '#c8442f', akzent = F.gelb, haut = '#e8b48c', hut = 'muetze', bart = null, hose = ['#222838', '#2d3548'] } = {}) {
  const g = S('g', {}, p), i = S('g', {}, g);
  S('ellipse', { cx: 0, cy: 4, rx: 74, ry: 12, fill: '#0b1a30', opacity: 0.3 }, i);
  const arm = (dunkel) => { const a = S('g', {}, i); const l = S('path', { fill: 'none', stroke: mantel, 'stroke-width': 31, 'stroke-linecap': 'round' }, a), m = S('path', { fill: 'none', stroke: '#000', 'stroke-width': 31, 'stroke-linecap': 'round', opacity: dunkel }, a), h = S('circle', { r: 17, fill: dunkel > 0.2 ? '#3a4258' : '#4a546e' }, a); return { a, l, m, h }; };
  const a2 = arm(0.3);
  const bein = (c) => { const b = S('g', {}, i); S('rect', { x: -16, y: 0, width: 32, height: 116, rx: 12, fill: c }, b); S('path', { d: 'M-17 94 L19 94 Q44 100 44 120 L-17 120 Z', fill: '#14161e' }, b); return b; };
  const b1 = bein(hose[0]), b2 = bein(hose[1]);
  const o = S('g', {}, i);
  S('path', { d: 'M-54 -100 Q-58 -292 0 -298 Q58 -292 58 -100 Z', fill: mantel }, o); S('path', { d: 'M14 -100 L14 -296 Q58 -290 58 -100 Z', fill: '#000', opacity: 0.13 }, o);
  S('rect', { x: -56, y: -150, width: 114, height: 16, fill: '#000', opacity: 0.28 }, o); S('rect', { x: 10, y: -154, width: 24, height: 24, rx: 4, fill: F.gelb }, o);
  const k = S('g', {}, o);
  S('circle', { cx: 4, cy: -342, r: 48, fill: haut }, k);
  if (bart) S('path', { d: 'M-18 -330 Q-10 -282 26 -284 Q56 -290 52 -332 Q34 -318 14 -326 Q-4 -334 -18 -330 Z', fill: bart }, k);
  S('circle', { cx: 52, cy: -336, r: 9, fill: '#d99c74' }, k); S('circle', { cx: 30, cy: -346, r: 5.5, fill: F.tinte }, k); const braue = S('rect', { x: 20, y: -364, width: 24, height: 6, rx: 3, fill: '#5a3a22' }, k);
  if (hut === 'foerster') { S('path', { d: 'M-42 -366 Q-40 -424 6 -420 Q50 -424 50 -366 Z', fill: '#2f5d3a' }, k); S('rect', { x: -44, y: -382, width: 96, height: 14, fill: '#1c3a24' }, k); S('path', { d: 'M-72 -358 Q0 -384 84 -358 Q84 -370 50 -376 L-42 -376 Q-72 -370 -72 -358 Z', fill: '#274f31' }, k); S('path', { d: 'M-34 -384 Q-54 -440 -22 -456 Q-18 -420 -20 -384 Z', fill: '#e9e2d0' }, k); }
  else { S('path', { d: 'M-46 -352 Q-48 -412 4 -412 Q56 -412 54 -352 Z', fill: akzent }, k); S('rect', { x: -50, y: -364, width: 110, height: 22, rx: 11, fill: '#f5f2e9' }, k); S('circle', { cx: 4, cy: -416, r: 15, fill: '#f5f2e9' }, k); }
  S('rect', { x: -46, y: -308, width: 98, height: 31, rx: 15, fill: akzent }, o); S('rect', { x: -44, y: -292, width: 27, height: 80, rx: 10, fill: akzent }, o);
  const a1 = arm(0.1);
  const setArm = (A, x, y, sx, sy) => { const ex = (sx + x) / 2 + 10, ey = Math.max(sy, y) * 0.55 + Math.min(sy, y) * 0.45 + 34, d = `M${sx.toFixed(1)} ${sy.toFixed(1)} Q${ex.toFixed(1)} ${ey.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`; A.l.setAttribute('d', d); A.m.setAttribute('d', d); A.h.setAttribute('cx', x.toFixed(1)); A.h.setAttribute('cy', y.toFixed(1)); };
  return { g, vorn: a1.a, set({ x, y = 1240, s = 1, blick = 1, ph = 0, gang = 0, lehne = 0, arm = null, arm2 = null, kopf = 0, kx = 0 }) {
    g.setAttribute('transform', `translate(${x.toFixed(1)},${(y - 5 * gang * Math.abs(Math.sin(ph))).toFixed(1)}) scale(${(s * blick).toFixed(4)},${s.toFixed(4)})`);
    b1.setAttribute('transform', `translate(-14,-122) rotate(${(28 * gang * Math.sin(ph) + lehne * 0.3).toFixed(1)})`); b2.setAttribute('transform', `translate(16,-122) rotate(${(-28 * gang * Math.sin(ph) - lehne * 0.5).toFixed(1)})`);
    o.setAttribute('transform', `rotate(${lehne.toFixed(2)} ${HX} ${HY})`); k.setAttribute('transform', `translate(${kx.toFixed(1)},0) rotate(${kopf.toFixed(1)} 4 -300)`);
    const w = (lehne * Math.PI) / 180, sx = -(SCH - HY) * Math.sin(w), sy = HY + (SCH - HY) * Math.cos(w), sw = 34 * gang * Math.sin(ph);
    const p1 = arm || [sx + 8 - sw * 1.3, sy + 122], p2 = arm2 || [sx + 8 + sw * 1.3, sy + 120]; setArm(a1, p1[0], p1[1], sx - 4, sy); setArm(a2, p2[0], p2[1], sx + 8, sy); } };
}
// Bügelsäge: Ursprung = Griff, Blatt zeigt nach rechts
function saege(p) { const g = S('g', {}, p); S('path', { d: 'M4 0 Q0 -70 50 -72 L170 -62 Q214 -58 214 0', fill: 'none', stroke: '#ff5a3c', 'stroke-width': 13, 'stroke-linecap': 'round' }, g); S('path', { d: 'M2 -5 L216 -5 L216 5 ' + Array.from({ length: 18 }, (_, i) => `L${210 - i * 12} 12 L${204 - i * 12} 4`).join(' ') + ' L2 5 Z', fill: '#dfe6ee' }, g); S('rect', { x: -14, y: -22, width: 28, height: 40, rx: 12, fill: '#15171c' }, g); return g; }
// Späne an der Schnittstelle
function spaene(p, n = 20, seed = 9) { const g = S('g', {}, p), r = mulberry32(seed), P = []; for (let i = 0; i < n; i++) P.push({ e: S('rect', { width: (5 + 6 * r()).toFixed(1), height: 5, rx: 2, fill: i % 3 ? '#f1cf94' : '#d9a45e' }, g), a: -0.4 - 1.3 * r(), v: 150 + 210 * r(), o: r() });
  return (t, x, y, an = 1) => { zeig(g, an > 0); if (an <= 0) return; P.forEach((q) => { const u = mod(t * 1.7 + q.o, 1) * 0.8; tf(q.e, x - Math.cos(q.a) * q.v * u, y + Math.sin(q.a) * q.v * u + 560 * u * u, 1, u * 700 * (q.o - 0.5)); q.e.setAttribute('opacity', clamp(1.3 - u * 1.5).toFixed(2)); }); }; }
// Schnee-Explosion entlang einer Strecke (Wow-Moment)
function schneewolke(p, { n = 46, seed = 5 } = {}) { const g = S('g', {}, p), r = mulberry32(seed), P = []; for (let i = 0; i < n; i++) P.push({ e: S('circle', { fill: i % 3 ? '#ffffff' : '#d7e5f5' }, g), u: r(), v: 120 + 520 * r(), w: (r() - 0.5) * 420, r: 12 + 52 * r() * r(), k: i % 4 === 0 });
  return (t, t0, x0, x1, y, d = 1.5) => { const u = t - t0; zeig(g, u >= 0 && u < d); if (u < 0 || u >= d) return; P.forEach((q) => { const f = 1 - Math.exp(-3.2 * u), kl = q.k ? 0.28 : 1; q.e.setAttribute('cx', (lerp(x0, x1, q.u) + q.w * f).toFixed(1)); q.e.setAttribute('cy', (y - q.v * f * 0.75 + (q.k ? 900 : 190) * u * u).toFixed(1)); q.e.setAttribute('r', (q.r * kl * (0.5 + 1.1 * f)).toFixed(1)); q.e.setAttribute('opacity', (0.88 * Math.pow(1 - u / d, 1.2)).toFixed(3)); }); }; }
// Preisschild (nur Ziffern), Ursprung = Öse oben
function preis(p, text, { farbe = F.gelb, s = 1 } = {}) { const g = S('g', {}, p), i = S('g', { transform: `scale(${s})` }, g); S('path', { d: 'M-84 46 L0 -10 L84 46 L84 190 Q84 206 68 206 L-68 206 Q-84 206 -84 190 Z', fill: '#000', opacity: 0.25, transform: 'translate(8,10)' }, i); S('path', { d: 'M-84 46 L0 -10 L84 46 L84 190 Q84 206 68 206 L-68 206 Q-84 206 -84 190 Z', fill: farbe }, i); S('path', { d: 'M0 -10 L84 46 L84 190 Q84 206 68 206 L30 206 Z', fill: '#000', opacity: 0.07 }, i); S('circle', { cy: 26, r: 13, fill: '#14171f' }, i);
  S('text', { ...ZIFFER, x: 0, y: 146, 'font-size': 62, fill: F.tinte }, i, text); return g; }
function umschlag(p) { const g = S('g', {}, p); S('rect', { x: -92, y: -58, width: 192, height: 126, rx: 10, fill: '#000', opacity: 0.25 }, g); S('rect', { x: -96, y: -64, width: 192, height: 128, rx: 10, fill: '#f3c93c' }, g); S('path', { d: 'M-96 -56 L0 16 L96 -56 Q96 -64 86 -64 L-86 -64 Q-96 -64 -96 -56 Z', fill: '#dcae22' }, g); S('circle', { cx: 0, cy: 12, r: 18, fill: F.rot }, g); return g; }
function gericht(p) { const g = S('g', {}, p); S('ellipse', { cx: 0, cy: 8, rx: 360, ry: 22, fill: '#000', opacity: 0.3 }, g);
  for (let i = 0; i < 3; i++) S('rect', { x: -330 + i * 22, y: -28 - i * 26, width: 660 - i * 44, height: 28, fill: ['#b9a88a', '#cbbb9c', '#dccdae'][i] }, g);
  S('rect', { x: -270, y: -400, width: 540, height: 320, fill: '#a8967a' }, g); S('rect', { x: -56, y: -250, width: 112, height: 170, rx: 56, fill: '#3a2418' }, g); S('rect', { x: -56, y: -190, width: 112, height: 110, fill: '#3a2418' }, g);
  for (let i = 0; i < 6; i++) { const x = -250 + i * 100; if (i === 2 || i === 3) { S('rect', { x: x + (i === 2 ? -26 : 6), y: -394, width: 40, height: 314, fill: '#efe3c8' }, g); S('rect', { x: x + (i === 2 ? -2 : 30), y: -394, width: 16, height: 314, fill: '#000', opacity: 0.12 }, g); continue; } S('rect', { x: x - 20, y: -394, width: 40, height: 314, fill: '#efe3c8' }, g); S('rect', { x: x + 4, y: -394, width: 16, height: 314, fill: '#000', opacity: 0.12 }, g); }
  S('rect', { x: -300, y: -430, width: 600, height: 40, fill: '#efe3c8' }, g); S('path', { d: 'M-320 -430 L0 -570 L320 -430 Z', fill: '#dccdae' }, g); S('path', { d: 'M0 -570 L320 -430 L110 -430 Z', fill: '#000', opacity: 0.1 }, g); S('path', { d: 'M-250 -444 L0 -552 L250 -444 Z', fill: '#b9a88a' }, g);
  S('text', { ...ZIFFER, x: 0, y: -456, 'font-size': 82, fill: '#efe3c8' }, g, '§'); S('path', { d: 'M-320 -430 L0 -570 L320 -430 L300 -440 L0 -584 L-300 -440 Z', fill: '#ffffff' }, g); return g; }
function briefkasten(p) { const g = S('g', {}, p); S('ellipse', { cx: 6, cy: 4, rx: 90, ry: 12, fill: '#000', opacity: 0.3 }, g); S('rect', { x: -14, y: -190, width: 28, height: 190, fill: '#5a3a22' }, g); const k = S('g', { transform: 'translate(0,-190)' }, g);
  S('path', { d: 'M-110 0 L-110 -110 Q-110 -170 -50 -170 L60 -170 Q110 -170 110 -110 L110 0 Z', fill: '#3b6fb0' }, k); S('path', { d: 'M20 0 L20 -170 L60 -170 Q110 -170 110 -110 L110 0 Z', fill: '#000', opacity: 0.15 }, k); S('rect', { x: -84, y: -118, width: 168, height: 18, rx: 9, fill: '#14203a' }, k); const kl = S('rect', { x: -84, y: -124, width: 168, height: 24, rx: 8, fill: '#5b90d4' }, k); return { g, k, kl }; }
function haus(p) { const g = S('g', {}, p); S('rect', { x: -360, y: -470, width: 520, height: 470, fill: '#a8553a' }, g); for (let j = 0; j < 9; j++) for (let i = 0; i < 6; i++) if ((i * 7 + j * 3) % 4 === 0) S('rect', { x: -350 + i * 86 + (j % 2) * 30, y: -460 + j * 50, width: 52, height: 18, rx: 3, fill: '#000', opacity: 0.1 }, g);
  S('path', { d: 'M-420 -450 L-100 -690 L220 -450 Z', fill: '#4a2a30' }, g); S('path', { d: 'M-440 -440 L-100 -700 L240 -440 L196 -440 L-100 -664 L-396 -440 Z', fill: '#f2f7fc' }, g);
  S('rect', { x: -320, y: -330, width: 150, height: 140, rx: 8, fill: '#f5f2e9' }, g); S('rect', { x: -308, y: -318, width: 126, height: 116, fill: '#ffd98a' }, g); S('rect', { x: -249, y: -318, width: 8, height: 116, fill: '#f5f2e9' }, g); S('rect', { x: -308, y: -264, width: 126, height: 8, fill: '#f5f2e9' }, g);
  S('rect', { x: -60, y: -300, width: 160, height: 300, rx: 8, fill: '#f5f2e9' }, g); S('rect', { x: -44, y: -284, width: 128, height: 284, fill: '#2f5d3a' }, g); S('circle', { cx: 62, cy: -140, r: 9, fill: F.gelb }, g); S('circle', { cx: 20, cy: -196, r: 34, fill: 'none', stroke: '#1d8a54', 'stroke-width': 16 }, g); S('circle', { cx: 20, cy: -164, r: 8, fill: F.rot }, g); S('rect', { x: -80, y: -14, width: 200, height: 18, fill: '#d9e3ee' }, g); return g; }
// Lichtkegel nach links, Ursprung = Lampe
function kegel(p, defs, id, L = 900) { const g = S('g', {}, p); S('path', { d: `M0 -10 L${-L} -170 L${-L} 150 L0 10 Z`, fill: verlauf(defs, id, [[0, '#fff3c4', 0], [0.45, '#fff3c4', 0.28], [1, '#fff3c4', 0.75]], 1, 0) }, g); S('circle', { r: 26, fill: '#fff8dc', opacity: 0.5 }, g); S('circle', { r: 13, fill: '#fffbe8' }, g); return g; }
function flieger(p) { const g = S('g', {}, p); S('path', { d: 'M-90 -10 L100 -46 L-34 30 Z', fill: '#ffffff' }, g); S('path', { d: 'M-34 30 L100 -46 L-20 66 Z', fill: '#c9d6ea' }, g); S('path', { d: 'M-34 30 L-20 66 L4 38 Z', fill: '#93a6c4' }, g); return g; }
const liegen = (e, x, y, grad, sx = 0.62, sy = 1) => e.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${grad.toFixed(2)}) scale(${sx.toFixed(3)},${sy.toFixed(3)})`);

const SCHNITT = 66;                                                  // Schnitthöhe über dem Boden
const zug = (t, f = 3.8) => Math.sin(t * f * 2 * Math.PI * 0.55);    // Säge hin und her

async function build() {
  const { svg, defs } = buehne2d({});
  const Sz = {}; const neu = (n) => (Sz[n] = S('g', {}, svg));

  // A – Startbild: Säge am Stamm
  const A = neu('A'), wA = wald(A, defs, 'wa', { mond: [880, 700], seed: 1 });
  const tA = S('g', {}, A); tanne(tA, { h: 640, b: 225, seed: 5 });
  const mA = mensch(A), sA = saege(A), spA = spaene(A); const mrA = muenzregen(A, { n: 14, seed: 5, gross: 1.25 }), fuA = funken(A, { n: 26, seed: 6 });
  const snA = schnee(A, { n: 60, x0: -200, y0: 450, w: 1500, h: 1300, seed: 4, r: [2, 6] });
  A.insertBefore(sA, mA.g);

  // B – Totale: Baum fällt, Schnee-Explosion, er zieht ihn weg
  const B = neu('B'), wB = wald(B, defs, 'wb', { mond: [330, 640], seed: 11 });
  const stumpf = S('g', {}, B); S('rect', { x: -25, y: -SCHNITT, width: 50, height: SCHNITT + 6, fill: '#7a4a28' }, stumpf); S('rect', { x: 4, y: -SCHNITT, width: 21, height: SCHNITT + 6, fill: '#5a3419' }, stumpf); S('ellipse', { cx: 0, cy: -SCHNITT, rx: 25, ry: 8, fill: '#f1cf94' }, stumpf); S('ellipse', { cx: 0, cy: -SCHNITT, rx: 13, ry: 4, fill: '#d9a45e' }, stumpf); tf(stumpf, 560, 1240);
  const tBg = S('g', {}, B); const tBi = tanne(tBg, { h: 690, b: 215, seed: 5 }); tBi.setAttribute('transform', `translate(0,${SCHNITT})`);
  const mB = mensch(B), sB = saege(B), spB = spaene(B, 18, 12); B.insertBefore(sB, mB.g);
  const wo1 = schneewolke(B, { n: 56, seed: 5 }), wo2 = schneewolke(B, { n: 18, seed: 8 }); const snB = schnee(B, { n: 70, x0: -500, y0: 350, w: 2300, h: 1400, seed: 9, r: [2, 6] });
  const spur = S('path', { d: '', fill: 'none', stroke: '#c3d4e8', 'stroke-width': 20, 'stroke-linecap': 'round' }, B); B.insertBefore(spur, stumpf);

  // C/D – Waldrand bis zur Haustür: Förster folgt, Angebot, Nein
  const C = neu('C'), wC = wald(C, defs, 'wc', { mond: [790, 745], seed: 21 });
  const hC = haus(C); tf(hC, 40, 1244); S('path', { d: 'M100 1250 L420 1330 L-60 1420 L-200 1250 Z', fill: '#ffd98a', opacity: 0.28 }, C);
  const tLg = S('g', {}, C); tanne(tLg, { h: 520, b: 165, seed: 5 }); const tSt = S('g', {}, C); tanne(tSt, { h: 600, b: 190, seed: 5 }); tf(tSt, 560, 1242);
  const keg = kegel(C, defs, 'kg', 1000);
  const mC = mensch(C), fC = mensch(C, { mantel: '#3f6b45', akzent: '#d9a45e', hut: 'foerster', bart: '#e9e2d0', hose: ['#2a2f26', '#3a4034'] });
  const lampe = S('g', {}, C); S('rect', { x: -4, y: -13, width: 62, height: 26, rx: 8, fill: '#15171c' }, lampe); S('path', { d: 'M-4 -13 L-24 -21 L-24 21 L-4 13 Z', fill: '#3a3f4e' }, lampe);
  const aus = S('g', {}, C); S('circle', { r: 46, fill: F.rot }, aus); S('text', { ...ZIFFER, x: 0, y: 26, 'font-size': 74, fill: '#fff' }, aus, '!');
  const faden = S('path', { d: 'M0 -44 Q6 -20 0 26', fill: 'none', stroke: '#f5f2e9', 'stroke-width': 5 }), pD = preis(C, '30 €', { s: 1.15 }); pD.appendChild(faden);
  const okD = schild(C, 62, F.gruen), glD = glitzer(C, { n: 18, seed: 8 }); const kr = S('g', { stroke: F.rot, 'stroke-width': 26, 'stroke-linecap': 'round' }, C), kr1 = S('line', {}, kr), kr2 = S('line', {}, kr);
  const snC = schnee(C, { n: 70, x0: -500, y0: 350, w: 2300, h: 1400, seed: 13, r: [2, 6] });

  // Q – Hättest du bezahlt? Preisschild riesig
  const Q = neu('Q'); hinter(Q, defs, 'qh', [[0, '#14062a'], [0.6, '#33125a'], [1, '#5b2a86']], '#1e0a36', 1240);
  const str = S('g', {}, Q); for (let i = 0; i < 12; i++) S('path', { d: 'M0 0 L-70 -1500 L70 -1500 Z', fill: '#ffffff', opacity: 0.05, transform: `rotate(${i * 30})` }, str);
  const pQ = preis(Q, '30 €', { s: 2.5 }); const schQ = S('g', { opacity: 0 }, Q); const coQ = [0, 1, 2].map(() => muenze(Q, 1.5));

  // E – Gericht schickt Post
  const E = neu('E'); hinter(E, defs, 'eh', [[0, '#1c0a14'], [0.55, '#4a1424'], [1, '#8a2a38']], '#d9c9d0', 1240); reihe(E, { y: 1242, h: [140, 260], farbe: '#3a1420', kappe: '#a0606e', seed: 31 });
  S('rect', { x: -800, y: 1240, width: 2700, height: 900, fill: '#e9dfe6' }, E); S('rect', { x: -800, y: 1330, width: 2700, height: 900, fill: '#b99aa6' }, E);
  const geE = gericht(E); tf(geE, 350, 1244); const umE = umschlag(E), bkE = briefkasten(E); tf(bkE.g, 880, 1250); const snE = schnee(E, { n: 60, x0: -200, y0: 400, w: 1500, h: 1300, seed: 15, r: [2, 5] });

  // F – Schreiben mit Siegel
  const Fs = neu('F'); hinter(Fs, defs, 'fh', [[0, '#1c0a14'], [0.55, '#4a1424'], [1, '#8a2a38']], '#2a0a14', 1250);
  const bl = S('g', {}, Fs); S('rect', { x: -268, y: -330, width: 560, height: 700, rx: 14, fill: '#000', opacity: 0.35 }, bl); S('rect', { x: -280, y: -350, width: 560, height: 700, rx: 14, fill: '#f5f2e9' }, bl); S('rect', { x: -280, y: -350, width: 560, height: 92, rx: 14, fill: '#c9b48a' }, bl); S('rect', { x: -280, y: -290, width: 560, height: 32, fill: '#c9b48a' }, bl);
  S('circle', { cx: -216, cy: -304, r: 34, fill: '#f5f2e9' }, bl); S('text', { ...ZIFFER, x: -216, y: -286, 'font-size': 50, fill: '#8a2a38' }, bl, '§'); const zl = [];
  for (let i = 0; i < 9; i++) { const w = [420, 460, 300, 450, 440, 380, 460, 420, 240][i]; zl.push({ e: S('rect', { x: -230, y: -214 + i * 46, height: 16, rx: 7, fill: i === 2 ? '#8a2a38' : '#b9b4a4' }, bl), w }); }
  S('circle', { cx: 190, cy: 270, r: 50, fill: 'none', stroke: '#8a2a38', 'stroke-width': 8 }, bl); S('path', { d: 'M160 262 L190 246 L220 262 M168 266 L168 290 M190 266 L190 290 M212 266 L212 290 M158 298 L222 298', stroke: '#8a2a38', 'stroke-width': 7, fill: 'none' }, bl);
  const stF = S('g', {}, Fs); S('rect', { x: -46, y: -210, width: 92, height: 150, rx: 30, fill: '#7a4a28' }, stF); S('circle', { cy: -220, r: 60, fill: '#8f5a33' }, stF); S('rect', { x: -170, y: -70, width: 340, height: 56, rx: 12, fill: '#2a2f3d' }, stF); S('rect', { x: -160, y: -16, width: 320, height: 16, fill: F.rot }, stF);

  // G – 3 Münzen gegen 30 Münzen (je 10 €)
  const G = neu('G'); hinter(G, defs, 'gh', [[0, '#1d1204'], [0.55, '#5a3a0a'], [1, '#a8741c']], '#3a2608', 1240);
  const turm = (x, n) => Array.from({ length: n }, (_, i) => { const m = muenze(G, 2.6); m.dataset.x = x + 5 * Math.sin(i * 2.3); m.dataset.y = 1222 - i * 17; return m; }); S('ellipse', { cx: 250, cy: 1240, rx: 130, ry: 22, fill: '#000', opacity: 0.3 }, G); S('ellipse', { cx: 700, cy: 1240, rx: 130, ry: 22, fill: '#000', opacity: 0.3 }, G);
  const t1 = turm(250, 3), t2 = turm(700, 30), fuG = funken(G, { n: 30, seed: 22 });

  // H – drei Waldstücke mit Fahnen
  const H = neu('H'); hinter(H, defs, 'hh', [[0, '#04170f'], [0.55, '#0d3b2a'], [1, '#2a8a62']], '#0a2a1c', 1240); reihe(H, { y: 1180, h: [180, 320], farbe: '#114a35', kappe: '#5fa58a', seed: 41, ab: [70, 150] });
  const stueck = [[250, '#3b7be0', 3], [540, '#ffd33d', 6], [830, '#ff5a3c', 9]].map(([x, f, sd], i) => { const g = S('g', {}, H), ii = S('g', {}, g); S('ellipse', { cx: 0, cy: 26, rx: 150, ry: 38, fill: '#000', opacity: 0.3 }, ii); S('path', { d: 'M-146 0 L-120 52 Q0 92 120 52 L146 0 Z', fill: '#5a3a22' }, ii); S('ellipse', { cx: 0, cy: 0, rx: 146, ry: 36, fill: '#e6eff9' }, ii);
    [[-84, -6, 290, 66], [78, -8, 320, 70], [-14, 12, 390, 86]].forEach(([dx, dy, h, b], k) => { const q = S('g', { transform: `translate(${dx},${dy})` }, ii); tanne(q, { h, b, stufen: 5, seed: sd + k, stammB: 18 }); });
    const fa = S('g', { transform: 'translate(112,10)' }, ii); S('rect', { x: -5, y: -400, width: 10, height: 406, rx: 4, fill: '#e9dfc8' }, fa); const tu = S('path', { fill: f }, fa); S('circle', { cy: -404, r: 10, fill: F.gelb }, fa); return { g, ii, fa, tu, x, i }; });

  // I – Gitter
  const I = neu('I'); hinter(I, defs, 'ih', [[0, '#15090c'], [0.6, '#3a1218'], [1, '#6a1c26']], '#1c0a0e', 1240);
  for (let j = 0; j < 12; j++) for (let i = 0; i < 12; i++) if ((i * 5 + j * 7) % 3 === 0) S('rect', { x: -260 + i * 140 + (j % 2) * 60, y: 420 + j * 68, width: 120, height: 52, rx: 6, fill: '#000', opacity: 0.12 }, I);
  S('rect', { x: 700, y: 640, width: 170, height: 170, rx: 14, fill: '#0f2348' }, I); S('circle', { cx: 800, cy: 710, r: 34, fill: '#fff3c4' }, I); for (let i = 0; i < 3; i++) S('rect', { x: 736 + i * 44, y: 640, width: 10, height: 170, fill: '#0c0e13' }, I);
  S('path', { d: 'M700 810 L870 810 L620 1400 L120 1400 Z', fill: '#fff3c4', opacity: 0.07 }, I); const mI = mensch(I); const sI = S('g', {}, I); tanne(sI, { h: 330, b: 105, stufen: 5, seed: 5, stammB: 28 }); tf(sI, 660, 1262);
  const git = S('g', {}, I); S('rect', { x: -300, y: 572, width: 1700, height: 44, rx: 8, fill: '#3a3f4e' }, git); for (let i = 0; i < 13; i++) { S('rect', { x: -216 + i * 126, y: 600, width: 34, height: 660, rx: 10, fill: '#59617a' }, git); S('rect', { x: -216 + i * 126 + 20, y: 600, width: 14, height: 660, rx: 6, fill: '#2a2f3d' }, git); S('rect', { x: -216 + i * 126 + 5, y: 600, width: 5, height: 660, fill: '#fff', opacity: 0.3 }, git); } S('rect', { x: -300, y: 1226, width: 1700, height: 44, rx: 8, fill: '#3a3f4e' }, git);
  const fuI = funken(I, { n: 34, seed: 25, farben: [F.gelb, '#ffffff', '#ff9a3c'] });

  // K – Baumhof bei Tag
  const K = neu('K'); hinter(K, defs, 'kh', [[0, '#1f7f96'], [0.5, '#4fb5c2'], [0.8, '#ffd9a0']], '#eef5fb', 1180); S('circle', { cx: 850, cy: 800, r: 130, fill: '#fff3c4', opacity: 0.35 }, K); S('circle', { cx: 850, cy: 800, r: 70, fill: '#fff3c4' }, K);
  S('path', { d: 'M-800 1160 Q-200 1010 400 1120 T1900 1060 L1900 1300 L-800 1300 Z', fill: '#cfe3ee' }, K);
  [[1120, 130, 90], [1170, 190, 130]].forEach(([y, h, ab], j) => { for (let i = 0; i < 26; i++) { const q = S('g', { transform: `translate(${-560 + i * ab + (j % 2) * 40},${y})` }, K); tanne(q, { h, b: h * 0.3, stufen: 4, seed: i + j * 30, stammB: 10, farben: ['#1f7a52', '#268a5e', '#2fa06c'] }); } });
  S('path', { d: 'M-800 1200 Q0 1170 540 1200 T1900 1190 L1900 2300 L-800 2300 Z', fill: '#f4f9fd' }, K); S('path', { d: 'M-800 1330 Q0 1290 700 1330 T1900 1320 L1900 2300 L-800 2300 Z', fill: '#cfdfec' }, K);
  const bude = S('g', { transform: 'translate(190,1250)' }, K); S('rect', { x: -170, y: -250, width: 340, height: 250, fill: '#8a5a33' }, bude); for (let i = 0; i < 6; i++) S('rect', { x: -170, y: -250 + i * 42, width: 340, height: 4, fill: '#000', opacity: 0.18 }, bude); S('rect', { x: -140, y: -220, width: 280, height: 110, fill: '#3a2418' }, bude); S('rect', { x: -186, y: -116, width: 372, height: 24, rx: 6, fill: '#c98a4b' }, bude);
  for (let i = 0; i < 7; i++) S('path', { d: `M${-200 + i * 57} -330 L${-143 + i * 57} -330 L${-143 + i * 57} -246 Q${-171 + i * 57} -216 ${-200 + i * 57} -246 Z`, fill: i % 2 ? '#f5f2e9' : '#ff5a3c' }, bude); S('path', { d: 'M-206 -330 L199 -330 L180 -356 L-186 -356 Z', fill: '#ffffff' }, bude);
  const coK = muenze(bude, 0.9); tf(coK, 60, -124); const coK2 = muenze(bude, 0.9); tf(coK2, 66, -136); const lk = kette(K, durchhang(-60, 1140, 720, 60), 20, { r: 11, seed: 3 });
  const stK = S('g', {}, K); S('rect', { x: -14, y: -44, width: 28, height: 48, fill: '#7a4a28' }, stK); S('ellipse', { cy: -44, rx: 14, ry: 5, fill: '#f1cf94' }, stK); tf(stK, 610, 1250);
  const tKg = S('g', {}, K); const tKi = tanne(tKg, { h: 400, b: 130, seed: 5, stammB: 28, farben: ['#1f7a52', '#268a5e', '#2fa06c'] }); tKi.setAttribute('transform', 'translate(0,44)');
  const fK = mensch(K, { mantel: '#3f6b45', akzent: '#d9a45e', hut: 'foerster', bart: '#e9e2d0', hose: ['#2a2f26', '#3a4034'] }); const mK = mensch(K), sK = saege(K), spK = spaene(K, 16, 33); K.insertBefore(sK, mK.g); const okK = schild(K, 74, F.gruen), glK = glitzer(K, { n: 22, seed: 4 });

  // L – Bitte
  const L = neu('L'); S('rect', { x: -500, y: -200, width: 2100, height: 2400, fill: F.marke }, L); S('rect', { x: -500, y: -200, width: 2100, height: 2400, fill: 'url(#fl-punkte)' }, L); S('rect', { x: -500, y: 1240, width: 2100, height: 900, fill: '#123f7c' }, L);
  const hL = handy(L, { bild: '#0f2348' }); const bi = S('g', { transform: 'translate(0,150)' }, hL); tanne(bi, { h: 330, b: 105, stufen: 5, seed: 5, stammB: 26 }); S('rect', { x: -150, y: 150, width: 300, height: 80, fill: '#e6eff9' }, hL); const play = S('g', { transform: 'translate(0,-10)' }, hL); S('circle', { r: 58, fill: F.gelb }, play); S('path', { d: 'M-18 -28 L32 0 L-18 28 Z', fill: F.tinte }, play);
  const mL = mensch(L, { mantel: '#7a4fc0', akzent: '#ff9a3c' }), sL = saege(L); L.insertBefore(sL, mL.g);
  const blase = S('g', {}, L); S('path', { d: 'M-130 -220 L130 -220 Q160 -220 160 -190 L160 -110 L214 -84 L160 -50 L160 10 Q160 40 130 40 L-130 40 Q-160 40 -160 10 L-160 -190 Q-160 -220 -130 -220 Z', fill: '#f5f2e9' }, blase); const bB = S('g', { transform: 'translate(0,24)' }, blase); tanne(bB, { h: 225, b: 74, stufen: 5, seed: 5, stammB: 20, schneeF: null });
  const kB = S('g', { stroke: F.rot, 'stroke-width': 26, 'stroke-linecap': 'round' }, blase), kB1 = S('line', {}, kB), kB2 = S('line', {}, kB); const flL = flieger(L), fuL = funken(L, { n: 22, seed: 14 });

  const fl = flut(svg), blitz = S('rect', { width: 1080, height: 1920, fill: '#fff8e0', opacity: 0 }, svg);

  // ---------- Text (HTML)
  const st = document.createElement('style'); st.textContent = '.ro .v.m { font-size: 116px; line-height: 130px; } .ro .l, .ro .z { text-shadow: 0 2px 10px rgba(0,0,0,.6); }'; document.head.appendChild(st);
  const ov = new Overlay(DATA, { chip: 'Kleingedruckt', folge: 22 });
  const kopf = 'WEIHNACHTSBAUM<br><span class="y">AUS DEM WALD?</span>';
  ov.block({ cls: 'hl s', html: kopf, top: 335, tIn: -1, tOut: tB - 0.12 }); ov.block({ cls: 'hl s', html: kopf, top: 335, tIn: tJ + 0.25, tOut: 99 });
  ov.block({ cls: 'ro', top: 335, tIn: tB + 0.15, tOut: tC - 0.12, html: '<div class="l">ECHTER FALL AUS</div><div class="v m"><span class="y">NEURUPPIN</span></div><div class="z">LAUT BERLINER ZEITUNG</div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tC + 0.15, tOut: tRede - 0.28, html: 'DER FÖRSTER<br><span class="y">FOLGT IHM</span>' });
  ov.stamp({ text: 'ERWISCHT', kind: 'rot', top: 380, tIn: tRede - 0.1, tOut: tD - 0.12 });
  ov.block({ cls: 'ro', top: 335, tIn: tD + 0.15, tOut: tNein - 0.2, html: '<div class="l">ANGEBOT VOM FÖRSTER</div><div class="v"><span class="y">30 €</span></div><div class="z">UND DER BAUM GEHÖRT IHM</div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tNein, tOut: tQ - 0.1, html: 'DER MANN<br>SAGT <span class="r">NEIN</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tQ + 0.12, tOut: tE - 0.1, html: 'HÄTTEST DU<br><span class="y">BEZAHLT?</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tE + 0.12, tOut: tF - 0.12, html: 'POST VOM<br><span class="y">AMTSGERICHT</span>' });
  ov.block({ cls: 'hl', top: 350, tIn: tF + 0.08, tOut: tG - 0.1, html: 'STRAFBEFEHL' });
  ov.stamp({ text: 'DIEBSTAHL', kind: 'rot', top: 735, tIn: tDieb, tOut: tG - 0.12, rot: -8 }).el.style.fontSize = '104px';
  const bG = ov.block({ cls: 'ro', top: 335, tIn: tG + 0.1, tOut: tH - 0.12, html: '<div class="l">STATT 30 €</div><div class="v"><span class="y"><span class="n">30</span> €</span></div><div class="z">ZEHNMAL SO VIEL</div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tH + 0.15, tOut: tI - 0.1, html: 'JEDER WALD<br><span class="y">GEHÖRT JEMANDEM</span>' });
  ov.block({ cls: 'ro', top: 335, tIn: tI + 0.15, tOut: tK - 0.12, html: '<div class="l">§ 242 STGB · DIEBSTAHL</div><div class="v m">BIS <span class="r">5 JAHRE</span></div><div class="z">ODER GELDSTRAFE</div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tK + 0.15, tOut: tSS - 0.1, html: 'HIER IST ES<br><span class="y">ERLAUBT</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tSS, tOut: tL - 0.12, html: 'SELBST SÄGEN,<br><span class="y">DANN BEZAHLEN</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tL + 0.15, tOut: tJ - 0.12, html: 'SCHICK IHM<br><span class="y">DIESES VIDEO</span>' });
  const AN = {}, an = (n) => (AN[n] = anker2d(-500, -500));
  ov.tag({ html: '300 €', cls: 'yel', anchor: an('a300'), off: [190, -70], tIn: t300 + 0.35, tOut: tB - 0.12 });
  ov.tag({ html: 'LAND', cls: 'dark', anchor: an('h0'), off: [0, 0], tIn: tW1 + 0.1, tOut: tI - 0.12 });
  ov.tag({ html: 'GEMEINDE', cls: 'dark', anchor: an('h1'), off: [0, 0], tIn: tW2 + 0.15, tOut: tI - 0.12 });
  ov.tag({ html: 'PRIVAT', cls: 'dark', anchor: an('h2'), off: [0, 0], tIn: tW3 + 0.15, tOut: tI - 0.12 });
  ov.tag({ html: 'FORSTAMT', cls: 'yel', anchor: an('fa'), off: [-40, -90], tIn: tFA, tOut: tBH - 0.1 });
  ov.tag({ html: 'BAUMHOF', cls: 'yel', anchor: an('bh'), off: [90, -90], tIn: tBH, tOut: tSS - 0.08 });
  ov.tag({ html: '30 €', cls: 'dark', anchor: an('g1'), off: [0, -70], tIn: tG + 0.25, tOut: tH - 0.12 });
  const T = { nG: bG.el.querySelector('.n') };

  return { Sz, wA, tA, mA, sA, spA, mrA, fuA, snA, wB, tBg, mB, sB, spB, wo1, wo2, snB, spur, wC, tLg, tSt, keg, mC, fC, lampe, aus, pD, okD, glD, kr, kr1, kr2, snC, str, pQ, coQ, umE, bkE, geE, snE, bl, zl, stF, t1, t2, fuG, stueck, mI, git, fuI,
    lk, tKg, fK, mK, sK, spK, okK, glK, hL, play, mL, sL, blase, kB, kB1, kB2, flL, fuL, fl, blitz, ov, AN, T, sounds: SOUNDS };
}

const kreuz = (g, a, b, t, t0, x, y, s) => { const k1 = eo3(pr(t, t0, 0.14)), k2 = eo3(pr(t, t0 + 0.11, 0.14)); zeig(g, k1 > 0); zeig(b, k2 > 0); const L = (l, x1, y1, x2, y2) => { l.setAttribute('x1', x1.toFixed(1)); l.setAttribute('y1', y1.toFixed(1)); l.setAttribute('x2', x2.toFixed(1)); l.setAttribute('y2', y2.toFixed(1)); }; L(a, x - s, y - s, x - s + 2 * s * k1, y - s + 2 * s * k1); L(b, x + s, y - s, x + s - 2 * s * k2, y - s + 2 * s * k2); };
// Figur sägt: Griff der Säge in Weltkoordinaten -> Arm der Figur
function saegt(m, s, x, y, gx, gy, sc = 1, lehne = 26) { tf(s, gx, gy, sc); m.set({ x, y, s: sc, lehne, arm: [(gx - x) / sc, (gy - y) / sc], arm2: [(gx - x) / sc + 26, (gy - y) / sc - 46] }); }

function frameSzene(t, c, tEcht) {
  const s = szene(t), tau = t >= tJ ? t - DUR : t, A = c.AN;
  for (const n in c.Sz) zeig(c.Sz[n], n === s);
  let blk = 0; const set = (n, p) => { A[n].x = p[0]; A[n].y = p[1]; };

  if (s === 'A') {
    const K = atmen(kam(KA, tau), tau); setze(c.Sz.A, K); c.wA.update(K.cx); c.snA.update(t);
    const z = zug(tau), gx = 452 + 34 * z; saegt(c.mA, c.sA, 330, 1244, gx, 1240 - SCHNITT, 1.06, 27 + 3 * z); c.spA(tau, 618, 1240 - SCHNITT, 1);
    const wa = 0.5 * z + 2.2 * puls(tau, t300 + 0.1, 0.5); c.tA.setAttribute('transform', `translate(645,1242) rotate(${wa.toFixed(2)})`);
    c.mrA(tau, t300 + 0.05, 830, 1252); c.fuA(tau, t300 + 0.75, 830, 1180, 0.8); set('a300', schirm(K, 650, 900));
  }
  if (s === 'B') {
    const K = atmen(kam(KB, t), t); setze(c.Sz.B, K); c.wB.update(K.cx); c.snB.update(t);
    const px = 560, py = 1240 - SCHNITT, fk = clamp((t - tFall) / 0.85), w = fk < 1 ? 86 * Math.pow(fk, 2.6) : 86 - 5 * Math.exp(-(t - tHit) * 6) * Math.abs(Math.sin((t - tHit) * 13));
    const zk = eio(pr(t, tHolt + 0.15, 2.1)), weg = 440 * zk, hoch = sstep(tHolt - 0.1, tHolt + 0.3, t);
    liegen(c.tBg, px - weg - 30 * hoch, py - 20 * sstep(0.6, 1, fk) - 44 * hoch, w + 8 * hoch, lerp(1, 0.6, sstep(0.55, 1, fk)), 1);
    if (t < tHolt - 0.15) { const an = t < tFall - 0.05, z = zug(t), gx = 366 + 34 * z - (an ? 0 : 60 * eo3(pr(t, tFall, 0.4))); saegt(c.mB, c.sB, lerp(250, 200, eo3(pr(t, tFall, 0.5))), 1244, an ? gx : lerp(gx, 290, eo3(pr(t, tFall, 0.4))), py, 1, an ? 27 : lerp(27, -6, eo3(pr(t, tFall, 0.4)))); zeig(c.sB, true); c.spB(t, 535, py, an ? 1 : 0); }
    else { const gk = eo3(pr(t, tHolt - 0.15, 0.35)); zeig(c.sB, false); c.spB(t, 0, 0, 0); const hx = px - weg - 34 * hoch, x = lerp(200, hx - 70, gk); c.mB.set({ x, y: 1244, blick: t < tHolt + 0.1 ? 1 : -1, ph: (440 * zk) / 48, gang: zk > 0.01 && zk < 0.99 ? 1 : 0, lehne: t < tHolt + 0.1 ? 20 * gk : 10, arm: t < tHolt + 0.1 ? [70, -110] : [-72, -118], arm2: t < tHolt + 0.1 ? [60, -120] : null }); }
    c.spur.setAttribute('d', weg > 5 ? `M${px + 560} 1262 L${(px - weg + 300).toFixed(1)} 1262` : 'M0 -900 L0 -900');
    c.wo1(t, tHit - 0.06, px + 60, px + 720, 1250, 1.7); c.wo2(t, tHolt + 0.2, px, px + 300, 1250, 1.2);
    if (t >= tHit) blk = 0.28 * (1 - pr(t, tHit, 0.18));
  }
  if (s === 'C') {
    const vor = t < tD;                                                            // vor: Verfolgung · danach: Angebot vor der Haustür
    const gk = clamp(pr(t, tC - 0.1, tStellt - tC + 0.1)), lauf = 1 - Math.pow(1 - gk, 1.6), x = lerp(900, 270, lauf);
    let K; if (vor) K = { cx: lerp(1160, 560, lauf), cy: 960, z: 0.92 }, K = t < tStellt ? K : kam([[0, 560, 960, 0.92], [tStellt, 520, 980, 1.0]], t);
    else K = kam([[0, 540, 960, 1.0], [t30, 590, 960, 1.12], [tBaum, 450, 970, 1.1], [tN, 400, 960, 1.14], [tNein, 440, 950, 1.2]], t);
    K = atmen(K, t); setze(c.Sz.C, K); c.wC.update(K.cx); c.snC.update(t); zeig(c.tLg, vor); zeig(c.tSt, !vor); zeig(c.aus, vor && t >= tStellt); zeig(c.keg, vor);
    if (vor) {
      const steht = t >= tStellt, ph = (900 - x) / 46, da = steht ? eo3(pr(t, tStellt, 0.25)) : 0;
      liegen(c.tLg, x + 78, 1240 - lerp(118, 62, da), lerp(98, 90, da), 0.6, 1);
      c.mC.set({ x, y: 1244, blick: steht ? 1 : -1, ph, gang: gk < 1 ? 1 : 0, lehne: steht ? -8 * Math.exp(-(t - tStellt) * 3) : 11, arm: steht ? [44, -300 + 40 * (1 - da)] : [-76, -122], arm2: steht ? [-30, -310 + 40 * (1 - da)] : null });
      const fx = x + lerp(820, 690, lauf), fy = 1244; c.fC.set({ x: fx, y: fy, blick: -1, ph: ph + 1, gang: gk < 1 ? 1 : 0, lehne: 6, arm: [92, -216] });
      const lx = fx - 104, ly = fy - 218, zx = x + 10, zy = 1244 - 250, such = (1 - sstep(0.45, 0.9, gk)) * 9 * Math.sin(t * 5), a = (Math.atan2(zy - ly, zx - lx) * 180) / Math.PI - 180 + such; tf(c.lampe, lx, ly, 1, a); tf(c.keg, lx - 20, ly, 1, a); c.keg.setAttribute('opacity', (0.75 + 0.25 * da).toFixed(2));
      tf(c.aus, x + 6, 1244 - 490, Math.max(0.001, back(pr(t, tStellt + 0.05, 0.28), 2)));
    } else zeig(c.lampe, false);
    if (vor) zeig(c.lampe, true);
    const pk = !vor && t >= t30 - 0.05; zeig(c.pD, pk); zeig(c.okD, !vor && t >= tBaum); zeig(c.kr, false); c.glD(t, tBaum + 0.05, 445, 900, 1.3);
    if (!vor) {
      const ns = t >= tNein - 0.1 ? Math.sin((t - tNein + 0.1) * 17) * Math.exp(-(t - tNein + 0.1) * 1.6) : 0, ab = sstep(tNein - 0.15, tNein + 0.1, t);
      c.mC.set({ x: 250, y: 1244, kx: 9 * ns, kopf: 5 * ns, lehne: -5 * ab, arm: ab > 0 ? [lerp(10, 60, ab), lerp(-140, -215, ab)] : null, arm2: ab > 0 ? [lerp(10, 30, ab), lerp(-140, -200, ab)] : null });
      const ze = eo3(pr(t, t30 - 0.2, 0.35)); c.fC.set({ x: 880, y: 1244, blick: -1, lehne: 3, arm: [lerp(12, 118, ze), lerp(-140, -262, ze) + 4 * Math.sin(t * 5)], arm2: null });
      const sw = 16 * Math.sin((t - t30) * 7) * Math.exp(-(t - t30) * 1.9); const fa = clamp((t - tNein) / 0.42), nb = t > tNein + 0.42 ? 16 * Math.max(0, Math.sin((t - tNein - 0.42) * 16)) * Math.exp(-(t - tNein - 0.42) * 7) : 0; if (pk) tf(c.pD, 650 + 20 * fa, 905 + 190 * fa * fa - nb, Math.max(0.001, back(pr(t, t30 - 0.05, 0.3), 1.8)), sw + 78 * fa * fa);
      tf(c.okD, 445, 800, Math.max(0.001, back(pr(t, tBaum, 0.3), 1.8)) * (1 - sstep(tNein - 0.15, tNein, t)) + 0.001);
    }
    if (t >= tRede && vor) blk = 0.25 * (1 - pr(t, tRede, 0.2));
  }
  if (s === 'Q') { const K = atmen(kam(KQ, t), t); setze(c.Sz.Q, K); tf(c.str, 540, 1000, 1, t * 14); const u = t - tQ; tf(c.pQ, 540, 640, Math.max(0.001, 0.7 + 0.3 * back(pr(t, tQ - 0.1, 0.4), 1.6)), 10 * Math.sin(u * 4.2 + 0.6));
    c.coQ.forEach((m, i) => { const k = clamp((t - tQ - 0.3 - i * 0.12) / 0.35); zeig(m, k > 0); tf(m, 300 + i * 240, lerp(700, 1230, k * k)); }); }
  if (s === 'E') { const K = atmen(kam(KE, t), t); setze(c.Sz.E, K); c.snE.update(t);
    const k = clamp((t - (tPost - 0.15)) / (tAmt + 0.5 - tPost + 0.15)), e = eio(k) * 0.6 + k * 0.4, ex = lerp(350, 880, e), ey = lerp(1080, 960, e) - 330 * Math.sin(Math.PI * e); zeig(c.umE, k > 0 && k < 1); tf(c.umE, ex, ey, lerp(0.35, 1, Math.min(1, e * 2.2)) * (k > 0.9 ? lerp(1, 0.75, (k - 0.9) * 10) : 1), 360 * eio(k));
    const hk = puls(t, tAmt + 0.5, 0.4); c.bkE.k.setAttribute('transform', `translate(0,-190) rotate(${(6 * hk * Math.sin(t * 40)).toFixed(1)}) scale(1,${(1 - 0.08 * hk).toFixed(3)})`); c.bkE.kl.setAttribute('y', (-124 - 22 * puls(t, tAmt + 0.3, 0.45)).toFixed(1)); tf(c.geE, 350, 1244, 1 + 0.02 * puls(t, tPost - 0.15, 0.4)); }
  if (s === 'F') { const K = atmen(kam(KF, t), t); setze(c.Sz.F, K); const k = back(pr(t, tF - 0.05, 0.42), 1.1); tf(c.bl, 540, lerp(1900, 930, k) + 10 * puls(t, tDieb, 0.25), 1, lerp(14, -2, k)); c.zl.forEach((q, i) => q.e.setAttribute('width', (q.w * eo3(pr(t, tF + 0.15 + i * 0.07, 0.25))).toFixed(1)));
    const r = pr(t, tDieb - 0.3, 0.3), h = pr(t, tDieb + 0.04, 0.28); zeig(c.stF, r > 0 && h < 1); tf(c.stF, 540 + 850 * (1 - eo3(r)) + 900 * h * h, 930 - 60 * Math.sin(Math.PI * r) - 40 * h, 1.15, -8 + 14 * (1 - r) + 14 * h);
    if (t >= tDieb) blk = 0.3 * (1 - pr(t, tDieb, 0.2)); }
  if (s === 'G') { const K = atmen(kam(KG, t), t); setze(c.Sz.G, K); const n = lerp(3, 30, eio(pr(t, tG + 0.08, 0.85)));
    const leg = (arr, f) => arr.forEach((m, i) => { const k = f(i); zeig(m, k > 0); if (k > 0) tf(m, +m.dataset.x, lerp(+m.dataset.y - 110, +m.dataset.y, k * k)); }); leg(c.t1, () => 1); leg(c.t2, (i) => clamp((n - i) / 3)); c.T.nG.textContent = String(Math.round(n) * 10); c.fuG(t, tG + 0.95, 700, 730, 0.9);
    set('g1', schirm(K, 250, 1170)); if (t >= tG + 0.95) blk = 0.25 * (1 - pr(t, tG + 0.95, 0.2)); }
  if (s === 'H') { const K = atmen(kam(KH, t), t); setze(c.Sz.H, K); const tt = [tW1 + 0.1, tW2 + 0.15, tW3 + 0.15];
    c.stueck.forEach((q, i) => { const k = back(pr(t, tH - 0.1 + i * 0.1, 0.45), 1.3), y = lerp(1500, 1130, k) + 6 * Math.sin(t * 2 + i); tf(q.g, q.x, y, 0.92); const f = back(pr(t, tt[i], 0.3), 1.8); q.fa.setAttribute('transform', `translate(112,10) scale(1,${Math.max(0.001, f).toFixed(3)})`); zeig(q.fa, t >= tt[i]);
      const a = 9 * Math.sin(t * 8 + i), b = 9 * Math.sin(t * 8 + i + 1.6); q.tu.setAttribute('d', `M4 -392 Q44 ${(-404 + a).toFixed(1)} 84 ${(-390 + b).toFixed(1)} T130 -386 L130 -310 Q100 ${(-300 + b).toFixed(1)} 70 ${(-314 + a).toFixed(1)} T4 -310 Z`); set('h' + i, schirm(K, q.x - 10, 1130 + 62)); }); }
  if (s === 'I') { const K = atmen(kam(KI, t), t); setze(c.Sz.I, K); const k = clamp((t - (t5 - 0.22)) / 0.24), n = t > t5 + 0.02 ? 14 * Math.exp(-(t - t5) * 7) * Math.abs(Math.sin((t - t5) * 20)) : 0; tf(c.git, 0, lerp(-1400, 0, k * k) - n); zeig(c.git, k > 0); const an = sstep(t5 + 0.05, t5 + 0.4, t);
    c.mI.set({ x: 400, y: 1262, lehne: 4 * an, kopf: 10 * an, arm: [lerp(10, 62, an), lerp(-140, -200, an)], arm2: [lerp(10, -30, an), lerp(-140, -205, an)] }); c.fuI(t, t5 + 0.02, 540, 1240, 0.9); if (t >= t5 + 0.02) blk = 0.35 * (1 - pr(t, t5 + 0.02, 0.2)); }
  if (s === 'K') { const K = atmen(kam(KK, t), t); setze(c.Sz.K, K); c.lk.set(t); const fk = pr(t, tEin - 0.1, 0.45), z = zug(t), an = t > tK + 0.2 && fk <= 0; saegt(c.mK, c.sK, 372, 1254, 478 + 26 * z * (an ? 1 : 0) - 40 * eo3(fk), 1206, 0.86, lerp(26, 4, eo3(fk)) + 2 * z * (an ? 1 : 0)); c.spK(t, 594, 1206, an ? 1 : 0);
    liegen(c.tKg, 610, 1206, 24 * back(fk, 1.2) + (an ? 0.6 * z : 0), 1, 1); const win = sstep(tFA - 0.1, tFA + 0.2, t) * (1 - sstep(tBH, tBH + 0.3, t)), hal = sstep(tEin - 0.2, tEin + 0.1, t); c.fK.set({ x: 880, y: 1262, s: 0.95, blick: -1, arm: win > 0 ? [lerp(12, 60, win), lerp(-140, -380, win) + 12 * win * Math.sin(t * 14)] : hal > 0 ? [lerp(12, 100, hal), lerp(-140, -230, hal)] : null });
    zeig(c.okK, t >= tEin); tf(c.okK, 560, 730, Math.max(0.001, back(pr(t, tEin, 0.32), 1.8))); c.glK(t, tEin + 0.05, 560, 730, 1.2); set('fa', schirm(K, 890, 1262 - 400)); set('bh', schirm(K, 190, 910)); }
  if (s === 'L') { const K = atmen(kam(KL, t), t); setze(c.Sz.L, K); const hk = eo3(pr(t, tL - 0.1, 0.4)); tf(c.hL, lerp(-200, 290, hk), 950, 0.86, lerp(-14, -5, hk)); c.play.setAttribute('transform', `translate(0,-10) scale(${(1 + 0.14 * puls(t, tL + 0.25, 0.35)).toFixed(3)})`);
    const mk = eo3(pr(t, tL + 0.02, 0.45)), mx = lerp(1300, 800, mk), fk = clamp((t - tL - 0.35) / (tSagt + 0.25 - tL - 0.35)); const lach = t > tIch ? 3 * Math.sin(t * 13) : 0;
    c.mL.set({ x: mx, y: 1250, blick: -1, ph: (1300 - mx) / 46, gang: mk < 0.98 ? 1 : 0, arm: [34, -190], kopf: -4 + lach }); c.sL.setAttribute('transform', `translate(${(mx - 34).toFixed(1)},1060) rotate(-52) scale(1.0)`);
    zeig(c.flL, fk > 0 && fk < 1); const e = eio(fk); tf(c.flL, lerp(330, mx - 60, e), lerp(930, 1090, e) - 260 * Math.sin(Math.PI * e), 0.9, lerp(-24, 40, e)); c.fuL(t, tSagt + 0.25, mx - 50, 1030, 0.7);
    const bk = back(pr(t, tIch - 0.05, 0.3), 1.6); zeig(c.blase, t >= tIch - 0.05); tf(c.blase, mx - 330, 905, Math.max(0.001, bk)); kreuz(c.kB, c.kB1, c.kB2, t, tWald3 + 0.03, 0, -90, 84); }

  c.blitz.setAttribute('opacity', blk.toFixed(3)); zeig(c.blitz, blk > 0.002);
  let fk = 0, ff = FLUTEN[0]; for (const f of FLUTEN) { const k = (t - (f[0] - 0.2)) / 0.4; if (k > 0 && k < 1) { fk = k; ff = f; } }
  c.fl(fk, ff[1], ff[2]);
  c.ov.update(tEcht, null, KAM2D);
}

// KALTSTART (K8): 0–0,8 s Baum schlägt auf (Szene B), Titel und Untertitel in echter Zeit, dann harter Schnitt mit Blitz.
const KALT = 0.8;
function frame(t, c) {
  frameSzene(t < KALT ? tHit - 0.4 + t : t, c, t);
  if (t >= KALT && t < KALT + 0.2) { c.blitz.setAttribute('opacity', (0.75 * (1 - (t - KALT) / 0.2)).toFixed(3)); c.blitz.style.display = ''; }
}

boot({ DUR, build, frame });
