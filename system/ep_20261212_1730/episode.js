// EPISODE (STIL FLACH, Vorproduktion für 12.12.2026 17:30) – Mythos oder Fakt? #17: „Nach drei Sekunden vergisst dein Goldfisch alles.“
// → MYTHOS (Auflösung erst am Ende, Regel 08.12.).
// Quellen: Gee, Stephenson & Wright (1994), J Exp Anal Behav 62(1):1–13 – 8 Goldfische lernten, per Hebel Futter zu holen; Futter nur
//          1 Stunde in 24 Stunden, immer zur selben Zeit; die Fische sagten die Futterzeit voraus (Training 4 Wochen).
//          Culum Brown (Macquarie University) bei Live Science: Erinnerungen über Wochen, Monate, sogar Jahre; Goldfische lernen
//          Labyrinthe und Fluchtwege aus Netzen.
// PLAN (eine Handlung pro Absatz, Bewegung startet auf dem Wort):
//  1 Hook   · Nacht-Aquarium, Goldfisch schwimmt; Denkblase zählt 3-2-1, „alles“: Blase platzt leer; „Mythos“ → Fahrt an den Fisch.
//  2 Frage  · Türkis: Fisch dreht sich zur Kamera, Kacheln MYTHOS? / FAKT? (Overlay), Blasen steigen.
//  3 Versuch· Labor-Blau: Aquarium, „Hebel“: Hebel fährt von oben ins Wasser, Etikett HEBEL, Zoom auf den Hebel.
//  4 Futter · Orange: Fisch stupst den Hebel („Drückt“), „Futter“: Futter-Regen + Blasen-Wirbel (Wow); „nur“: 24-h-Uhr, 1-Stunden-Keil leuchtet.
//  5 Uhrzeit· Violett: Uhrzeiger rast (Tage vergehen), Keil leuchtet bei jedem Durchgang; „Den Rest“: Fisch drückt außerhalb – Spender bleibt leer.
//  6 Wochen · Petrol: Kacheln 1–4 (Wochen) leuchten nacheinander; „pünktlich“: Zeiger erreicht den Keil, Fisch drückt genau dann – Futter + Ding.
//  7 Bitte  · Marken-Blau: Aquarium + Fisch, Kacheln MYTHOS / FAKT für die Kommentare.
//  8 Urteil · Stempel MYTHOS (whoosh+thud); „Goldfische“: Kacheln 1–6 (Monate) zählen hoch, Denkblase mit Hebel bleibt.
//  9 Brown  · Tiefblau: Labyrinth von oben, „Labyrinth“: Fisch schwimmt den Weg zum Futter, Funken am Ziel.
// 10 Ende   · Fabrik-Abspann „Mehr Fakten frisch aus der Fabrik“, „Also“ → zurück ins Startbild (Loop).
import { boot } from '../stil3d/core/boot.js';
import { Overlay } from '../stil3d/core/overlay.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { clamp, lerp, pr, sstep, eo3, eio, back, mulberry32 } from '../stil3d/core/util.js';
import { S, F, buehne2d, KAM2D, anker2d, flut } from '../flach/flach.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);

// ---------- Zeitplan
const tB = absatz(2) - 0.05, tC = absatz(3) - 0.07, tD = absatz(4) - 0.06, tE = absatz(5) - 0.05, tF = absatz(6) - 0.05, tG = absatz(7) - 0.05;
const tH = absatz(8) - 0.04, tI = absatz(9) - 0.05, tJ = absatz(10) - 0.05, tA2 = wt('Also') - 0.05;
const tSek = wt('Sekunden'), tVerg = wt('vergisst'), tAll = wt('alles'), tMy1 = wt('Mythos');
const tHebel = wt('Hebel'), tDrue = wt('Drückt'), tFut = wt('Futter'), tNur = wt('nur'), tStd = wt('Stunde');
const tImmer = wt('Immer'), tDen = wt('Den'), tNichts = wt('nichts');
const tWoch = wt('Wochen'), tPue = wt('pünktlich'), tFzeit = wt('Futterzeit');
const tMy2 = wt('Mythos', 1), tFakt2 = wt('Fakt', 1), tAnt = wt('Antwort'), tMy3 = wt('Mythos', 2), tGold = wt('Goldfische'), tMon = wt('Monate');
const tSagt = wt('Sagt'), tSie = wt('Sie'), tWege = wt('Wege'), tLab = wt('Labyrinth');
const szene = (t) => (t < tB ? 'A' : t < tC ? 'B' : t < tD ? 'C' : t < tE ? 'D' : t < tF ? 'E' : t < tG ? 'Fz' : t < tH ? 'G' : t < tI ? 'H' : t < tJ ? 'I' : t < tA2 ? 'J' : 'A');
const FLUTEN = [[tB, '#1d6b74', F.gelb], [tC, '#1b3f7a', F.gelb], [tD, '#c2591f', '#ffe9a8'], [tE, '#4a1f7a', F.gelb], [tF, '#0f5a63', '#ffffff'],
  [tG, F.marke, F.gelb], [tH, '#5a1420', F.gelb], [tI, '#123a6b', '#ffffff'], [tJ, F.gelb, F.tinte], [tA2, '#0a1a3a', F.gelb]];

// Schnitte
const C_A0 = 1.25, C_A = tMy1 - 0.02, C_C1 = tHebel - 0.08, C_D1 = tNur - 0.05, C_E1 = tDen - 0.05, C_F1 = tPue - 0.05;
const C_G = tMy2 - 0.05, C_H0 = tMy3 - 0.3, C_H1 = tGold - 0.05, C_H2 = tMon - 0.05, C_I1 = tSie - 0.05;
window.__ffSchnitte = [C_A0, C_A, tB, tC, C_C1, tD, C_D1, tE, C_E1, tF, C_F1, tG, C_G, tH, C_H0, C_H1, C_H2, tI, C_I1, tJ, tA2];

// ---------- Töne
const SOUNDS = [], ton = (t, art, g = 0.6) => SOUNDS.push([+t.toFixed(3), art, g]);
ton(0.05, 'pop', 0.4); ton(tSek, 'tick', 0.45); ton(tVerg, 'tick', 0.45); ton(tAll, 'pop', 0.55); ton(C_A0, 'swipe', 0.35); ton(C_A, 'whoosh', 0.4);
FLUTEN.forEach(([t]) => ton(t - 0.12, 'whoosh', 0.55));
ton(tB + 0.2, 'pop', 0.5); ton(tB + 0.35, 'pop', 0.5);
ton(tHebel, 'swipe', 0.5); ton(tHebel + 0.55, 'hit', 0.45);
ton(tDrue + 0.25, 'tick', 0.55); for (let i = 0; i < 6; i++) ton(tFut + 0.1 + i * 0.13, 'pop', 0.35); ton(tNur, 'swipe', 0.45); ton(tStd, 'ding', 0.5);
for (let i = 0; i < 6; i++) ton(tImmer + 0.1 + i * 0.28, 'tick', 0.4); ton(tDen + 0.3, 'tick', 0.5); ton(tNichts, 'hit', 0.45);
for (let i = 0; i < 4; i++) ton(tWoch + i * 0.3, 'pop', 0.45); ton(tPue + 0.3, 'tick', 0.5); ton(tFzeit + 0.05, 'ding', 0.6);
ton(tG + 0.3, 'pop', 0.5); ton(tMy2, 'pop', 0.55); ton(tFakt2, 'pop', 0.55);
ton(tAnt, 'tick', 0.4); ton(tMy3 - 0.2, 'whoosh', 0.55); ton(tMy3 + 0.1, 'thud', 0.9);
for (let i = 0; i < 6; i++) ton(tGold + 0.1 + i * 0.32, 'tick', 0.45); ton(tMon + 0.1, 'ding', 0.5);
ton(tSagt, 'pop', 0.45); ton(tWege, 'swipe', 0.45); ton(tLab + 0.6, 'ding', 0.55);
ton(tJ + 0.34, 'pop', 0.5);

const CSS = `
.wahl .l { font: 600 30px/34px "FF Plex Mono"; letter-spacing: 5px; color: rgba(245,242,233,.9); text-shadow: 0 2px 10px rgba(0,0,0,.6); }
.wahl .row { margin-top: 18px; display: flex; justify-content: center; gap: 34px; }
.wahl b { display: block; padding: 0 34px; height: 128px; border-radius: 22px; font: 900 84px/128px "FF Inter Display"; box-shadow: 0 8px 0 rgba(0,0,0,.35); }
.wahl b.m { background: var(--red); color: #fff; } .wahl b.f { background: var(--green); color: var(--ink); }
.ro .v.m { font-size: 112px; line-height: 126px; }
.ro .l, .ro .z { text-shadow: 0 2px 10px rgba(0,0,0,.6); }
`;

// ---------- Hilfen
const mod = (a, n) => ((a % n) + n) % n;
const puls = (t, t0, d = 0.35) => (t < t0 || t > t0 + d ? 0 : Math.sin((Math.PI * (t - t0)) / d));
const tr = (el, x, y, s = 1, r = 0, sx = 1) => el.setAttribute('transform', `translate(${x.toFixed(2)},${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${(s * sx).toFixed(4)},${s.toFixed(4)})`);
const op = (el, o) => { o = clamp(o); if (o <= 0.002) el.style.display = 'none'; else { el.style.display = ''; el.setAttribute('opacity', o.toFixed(3)); } };
function grad(defs, id, stops, vert = true) { const g = S('linearGradient', { id, x1: 0, y1: 0, x2: vert ? 0 : 1, y2: vert ? 1 : 0 }, defs); for (const [o, c, a = 1] of stops) S('stop', { offset: o, 'stop-color': c, 'stop-opacity': a }, g); return `url(#${id})`; }
function kam(keys) {
  return (t) => { let c = { cx: keys[0][1], cy: keys[0][2], z: keys[0][3] };
    for (let i = 1; i < keys.length; i++) { const k = sstep(0, 1, pr(t, keys[i][0], 0.45)); if (k <= 0) break;
      c = { cx: lerp(c.cx, keys[i][1], k), cy: lerp(c.cy, keys[i][2], k), z: Math.exp(lerp(Math.log(c.z), Math.log(keys[i][3]), k)) }; }
    c.z *= 1 + 0.012 * Math.sin(t * 0.7);
    return c; };
}
const setzK = (g, c) => g.setAttribute('transform', `translate(${(540 - c.cx * c.z).toFixed(2)},${(960 - c.cy * c.z).toFixed(2)}) scale(${c.z.toFixed(5)})`);
const schirm = (c, x, y) => [(x - c.cx) * c.z + 540, (y - c.cy) * c.z + 960];
let NR = 0;

// ---------- Gegenstände (flach, zwei Töne pro Fläche, keine Umrisse)
// Goldfisch, Kopf nach rechts, Ursprung = Körpermitte, Länge ~260. set(x, y, s, richtung ±1, t, schlag)
function fisch(p, { farbe = '#ff8a1f', dunkel = '#e0640f', hell = '#ffc061' } = {}) {
  const g = S('g', {}, p);
  const schw = S('g', {}, g);
  S('path', { d: 'M -62 0 C -100 -30 -140 -78 -150 -64 C -128 -30 -128 30 -150 64 C -140 78 -100 30 -62 0 Z', fill: dunkel }, schw);
  S('path', { d: 'M -62 0 C -96 -18 -124 -48 -134 -42 C -118 -16 -118 16 -134 42 C -124 48 -96 18 -62 0 Z', fill: farbe, opacity: 0.85 }, schw);
  S('path', { d: 'M 10 -58 C 30 -104 -40 -112 -56 -66 L -30 -50 Z', fill: dunkel }, g);
  S('path', { d: 'M 112 0 C 96 -64 -20 -76 -74 -22 L -74 22 C -20 76 96 64 112 0 Z', fill: farbe }, g);
  S('path', { d: 'M 108 10 C 90 58 -20 70 -72 18 L -74 22 C -20 76 96 64 112 0 Z', fill: hell, opacity: 0.9 }, g);
  S('path', { d: 'M 40 -54 C 30 -20 30 20 40 56', stroke: dunkel, 'stroke-width': 6, fill: 'none', opacity: 0.5 }, g);
  const flosse = S('path', { d: 'M 20 18 C 0 40 -16 52 -26 46 C -18 34 0 22 20 18 Z', fill: dunkel }, g);
  S('circle', { cx: 70, cy: -14, r: 15, fill: '#ffffff' }, g); S('circle', { cx: 75, cy: -14, r: 8, fill: '#15171c' }, g); S('circle', { cx: 78, cy: -18, r: 3, fill: '#ffffff' }, g);
  S('path', { d: 'M 104 10 Q 110 14 104 18', stroke: dunkel, 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round' }, g);
  return { g, set(x, y, s, dir, t, schlag = 1) {
    tr(g, x, y, s, 0, dir);
    schw.setAttribute('transform', `rotate(${(14 * schlag * Math.sin(t * 7)).toFixed(2)} -62 0)`);
    flosse.setAttribute('transform', `rotate(${(10 * Math.sin(t * 5 + 1)).toFixed(2)} 20 18)`); } };
}
// Aquarium, Ursprung Mitte, Breite 2w, Höhe 2h
function aquarium(p, defs, { w = 380, h = 270, wasser = ['#1f7fb8', '#0d3d66'] } = {}) {
  const g = S('g', {}, p), id = 'aq' + NR++;
  S('ellipse', { cx: 0, cy: h + 26, rx: w + 40, ry: 26, fill: '#000', opacity: 0.25 }, g);
  S('rect', { x: -w - 14, y: -h - 14, width: 2 * w + 28, height: 2 * h + 28, rx: 22, fill: '#dff4ff', opacity: 0.16 }, g);
  S('rect', { x: -w, y: -h + 30, width: 2 * w, height: 2 * h - 30, rx: 8, fill: grad(defs, id, [[0, wasser[0]], [1, wasser[1]]]) }, g);
  S('rect', { x: -w, y: -h + 30, width: 2 * w, height: 10, fill: '#bfe9ff', opacity: 0.5 }, g);
  for (let i = 0; i < 4; i++) S('path', { d: `M ${-w + 60 + i * 190} ${-h + 40} L ${-w + 140 + i * 190} ${-h + 40} L ${-w + 40 + i * 190} ${h} L ${-w - 40 + i * 190} ${h} Z`, fill: '#ffffff', opacity: 0.035 }, g);
  const r = mulberry32(21 + NR);
  for (let i = 0; i < 26; i++) S('ellipse', { cx: -w + 20 + r() * (2 * w - 40), cy: h - 18 + r() * 10, rx: 14 + r() * 14, ry: 10 + r() * 6, fill: ['#c9a36a', '#a57f4c', '#e0c48e'][i % 3] }, g);
  const pf = S('g', {}, g);
  for (const [px, hh, c] of [[-w + 70, 230, '#1f8a5a'], [-w + 110, 170, '#2fae6f'], [w - 90, 260, '#1f8a5a'], [w - 50, 190, '#2fae6f']]) {
    const blatt = S('path', { d: `M ${px} ${h - 10} C ${px - 30} ${h - hh * 0.4} ${px + 30} ${h - hh * 0.7} ${px} ${h - hh} C ${px + 22} ${h - hh * 0.7} ${px - 10} ${h - hh * 0.4} ${px + 14} ${h - 10} Z`, fill: c }, pf); blatt.dataset.px = px; }
  S('rect', { x: -w - 14, y: -h - 14, width: 2 * w + 28, height: 16, rx: 8, fill: '#2a303c' }, g);
  return { g, pf };
}
// Blasen in einem Rechteck. update(t, k)
function blasen(p, { n = 18, x0 = -360, w = 720, y0 = 250, h = 480, seed = 2 } = {}) {
  const r = mulberry32(seed), g = S('g', {}, p), P = [];
  for (let i = 0; i < n; i++) P.push({ c: S('circle', { fill: 'none', stroke: '#dff4ff', 'stroke-width': 3 }, g), x: x0 + r() * w, ph: r(), v: 0.18 + r() * 0.25, rr: 5 + r() * 9 });
  return { g, update(t, k = 1, boost = 0) {
    for (const q of P) { const ph = mod(t * (q.v + boost * 0.6) + q.ph, 1);
      q.c.setAttribute('cx', (q.x + 10 * Math.sin(ph * 12 + q.ph * 6)).toFixed(1)); q.c.setAttribute('cy', (y0 - ph * h).toFixed(1)); q.c.setAttribute('r', (q.rr * (0.6 + 0.6 * ph) * (1 + boost * 0.5)).toFixed(1)); op(q.c, k * Math.sin(ph * Math.PI) * 0.75); } } };
}
// Hebel, hängt von oben. Ursprung = Unterkante Griff. set(x, y, s, druck 0..1)
function hebel(p) {
  const g = S('g', {}, p), in_ = S('g', {}, g);
  S('rect', { x: -9, y: -340, width: 18, height: 290, rx: 9, fill: '#c9d1d9' }, in_); S('rect', { x: 2, y: -340, width: 7, height: 290, fill: '#8a949e' }, in_);
  S('rect', { x: -38, y: -62, width: 76, height: 62, rx: 16, fill: F.gelb }, in_); S('rect', { x: -38, y: -18, width: 76, height: 18, rx: 8, fill: '#000', opacity: 0.15 }, in_);
  const glow = S('circle', { cx: 0, cy: -31, r: 70, fill: F.gelb, opacity: 0 }, g);
  return { g, glow, set(x, y, s, d) { tr(g, x, y, s, 0); in_.setAttribute('transform', `translate(0,${(26 * d).toFixed(1)})`); } };
}
// Futterspender oben + Futter-Regen. update(t, t0, x, y, s, leer)
function futter(p, { n = 26, seed = 5 } = {}) {
  const r = mulberry32(seed), g = S('g', {}, p), P = [];
  for (let i = 0; i < n; i++) P.push({ c: S('circle', { fill: ['#8a4a1c', '#b8642a', '#6b3a14'][i % 3] }, g), dx: (r() - 0.5) * 220, v: 0.7 + r() * 0.6, d: r() * 0.5, rr: 7 + r() * 5 });
  return { g, update(t, t0, x, y, s = 1, leer = false, hoehe = 420) {
    const u = t - t0; if (u < 0 || u > 3.2) { g.style.display = 'none'; return; } g.style.display = '';
    for (const q of P) { const k = clamp((u - q.d) / 1.6 * q.v); const yy = y + (k * k * 0.6 + k * 0.4) * hoehe * s;
      q.c.setAttribute('cx', (x + q.dx * eo3(clamp(k * 2)) * s + 8 * Math.sin(u * 4 + q.dx) * s).toFixed(1)); q.c.setAttribute('cy', yy.toFixed(1)); q.c.setAttribute('r', (q.rr * s).toFixed(1));
      if (leer) { q.c.setAttribute('fill', 'none'); q.c.setAttribute('stroke', '#8a949e'); q.c.setAttribute('stroke-dasharray', '3 3'); }
      op(q.c, u > q.d ? (leer ? 0.6 : 1) * (1 - clamp((u - 2.4) / 0.8)) : 0); } } };
}
function spender(p) {
  const g = S('g', {}, p);
  S('path', { d: 'M -70 -60 L 70 -60 L 40 10 L -40 10 Z', fill: '#3a4250' }, g); S('path', { d: 'M 20 -60 L 70 -60 L 40 10 L 10 10 Z', fill: '#2a303c' }, g);
  S('rect', { x: -24, y: 8, width: 48, height: 22, rx: 6, fill: '#1c212b' }, g);
  const lamp = S('circle', { cx: 0, cy: -28, r: 13, fill: F.gelb }, g);
  return { g, lamp };
}
// 24-Stunden-Uhr mit 1-Stunden-Keil (Futterzeit). set(x, y, s, stunden, glow)
const KEIL_H = 8; // Futterzeit 8–9 Uhr (Beispiel im Bild)
function uhr24(p, r) {
  const g = S('g', {}, p);
  S('circle', { r: r + 22, fill: '#0b0d12' }, g); S('circle', { r, fill: '#f5f2e9' }, g); S('circle', { r: r * 0.86, fill: '#ebe6d8' }, g);
  const a0 = (KEIL_H * 15 - 90) * Math.PI / 180, a1 = ((KEIL_H + 1) * 15 - 90) * Math.PI / 180, rr = r * 0.96;
  const keilD = `M 0 0 L ${(rr * Math.cos(a0)).toFixed(1)} ${(rr * Math.sin(a0)).toFixed(1)} A ${rr} ${rr} 0 0 1 ${(rr * Math.cos(a1)).toFixed(1)} ${(rr * Math.sin(a1)).toFixed(1)} Z`;
  const keil = S('path', { d: keilD, fill: F.gelb }, g), keilGlow = S('path', { d: keilD, fill: '#fff3a0', opacity: 0, transform: 'scale(1.06)' }, g);
  for (let i = 0; i < 24; i++) S('rect', { x: -3, y: -r + 8, width: 6, height: i % 6 ? 14 : 30, rx: 3, fill: '#1c212b', transform: `rotate(${i * 15})` }, g);
  const zg = S('rect', { x: -8, y: -r * 0.84, width: 16, height: r * 0.94, rx: 8, fill: '#1c212b' }, g);
  S('circle', { r: 16, fill: F.rot }, g);
  return { g, set(x, y, s, h, gl = 0) { tr(g, x, y, s, 0); zg.setAttribute('transform', `rotate(${(mod(h, 24) * 15).toFixed(2)})`); op(keilGlow, gl); op(keil, 0.75 + 0.25 * gl); } };
}
const inKeil = (h) => mod(h, 24) >= KEIL_H && mod(h, 24) < KEIL_H + 1;
// Kacheln mit Ziffern (Wochen/Monate). set(x, y, s, k) – Kachel i leuchtet ab k > i
function kacheln(p, n, { spalten = n, gr = 120, abst = 24 } = {}) {
  const g = S('g', {}, p), K = [];
  const zeilen = Math.ceil(n / spalten), W = spalten * gr + (spalten - 1) * abst, H = zeilen * gr + (zeilen - 1) * abst;
  for (let i = 0; i < n; i++) { const x = (i % spalten) * (gr + abst) - W / 2, y = Math.floor(i / spalten) * (gr + abst) - H / 2, k = S('g', {}, g);
    const bg = S('rect', { x, y, width: gr, height: gr, rx: 22, fill: '#2a303c' }, k);
    const tx = S('text', { x: x + gr / 2, y: y + gr * 0.7, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': gr * 0.58, fill: '#5a6270' }, k, String(i + 1));
    K.push({ k, bg, tx, cx: x + gr / 2, cy: y + gr / 2 }); }
  return { g, set(x, y, s, k) { tr(g, x, y, s, 0); K.forEach((q, i) => { const a = clamp(k - i); q.bg.setAttribute('fill', a > 0.5 ? F.gelb : '#2a303c'); q.tx.setAttribute('fill', a > 0.5 ? F.tinte : '#5a6270');
    const b = a > 0 && a < 1 ? 1 + 0.12 * Math.sin(a * Math.PI) : 1; q.k.setAttribute('transform', `translate(${q.cx},${q.cy}) scale(${b.toFixed(3)}) translate(${-q.cx},${-q.cy})`); }); } };
}
// Denkblase. set(x, y, s, k)
function blase(p) {
  const g = S('g', {}, p);
  S('circle', { cx: -70, cy: 70, r: 12, fill: '#f5f2e9' }, g); S('circle', { cx: -40, cy: 40, r: 20, fill: '#f5f2e9' }, g);
  for (const [cx, cy, r] of [[0, -20, 70], [60, -40, 62], [-56, -40, 56], [20, -82, 54]]) S('circle', { cx, cy, r, fill: '#f5f2e9' }, g);
  const inhalt = S('g', {}, g);
  return { g, inhalt, set(x, y, s, k) { tr(g, x, y, s * clamp(back(clamp(k)), 0, 1.2) + 0.001, 0); op(g, k > 0.01 ? 1 : 0); } };
}
// Funken
function funken(p, { n = 14, seed = 4, farben = [F.gelb, '#ffffff', '#ff9a2e'] } = {}) {
  const r = mulberry32(seed), g = S('g', {}, p), P = [];
  for (let i = 0; i < n; i++) P.push({ c: S('circle', { fill: farben[i % farben.length] }, g), a: (i / n) * Math.PI * 2 + r() * 0.3, v: 120 + r() * 160, rr: 4 + r() * 6 });
  return { g, update(t, t0, x, y, s = 1, d = 0.7) {
    const k = (t - t0) / d; if (k <= 0 || k >= 1) { g.style.display = 'none'; return; } g.style.display = '';
    for (const q of P) { const e = eo3(k); q.c.setAttribute('cx', (x + Math.cos(q.a) * q.v * e * s).toFixed(1)); q.c.setAttribute('cy', (y + Math.sin(q.a) * q.v * e * s + 60 * k * k * s).toFixed(1));
      q.c.setAttribute('r', (q.rr * (1 - k) * s).toFixed(1)); q.c.setAttribute('opacity', (1 - k).toFixed(3)); } } };
}
// Labyrinth von oben: 5×5 Zellen, Weg als Zellfolge
const LZ = 112, LN = 5;
const LPFAD = [[0, 0], [0, 1], [1, 1], [1, 0], [2, 0], [3, 0], [4, 0], [4, 1], [3, 1], [2, 1], [2, 2], [1, 2], [0, 2], [0, 3], [0, 4], [1, 4], [1, 3], [2, 3], [3, 3], [3, 2], [4, 2], [4, 3], [4, 4], [3, 4], [2, 4]];
function labyrinth(p) {
  const g = S('g', {}, p), L = LN * LZ;
  S('rect', { x: -24, y: -24, width: L + 48, height: L + 48, rx: 26, fill: '#0e2a4e' }, g);
  const spur = S('polyline', { fill: 'none', stroke: F.gelb, 'stroke-width': 14, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0.55 }, g);
  const offen = new Set(); for (let i = 1; i < LPFAD.length; i++) { const a = LPFAD[i - 1], b = LPFAD[i]; offen.add(a + '|' + b); offen.add(b + '|' + a); }
  let d = `M ${LZ} 0 L ${L} 0 L ${L} ${L} L 0 ${L} L 0 0`;
  for (let x = 0; x < LN; x++) for (let y = 0; y < LN; y++) {
    if (x + 1 < LN && !offen.has([x, y] + '|' + [x + 1, y])) d += ` M ${(x + 1) * LZ} ${y * LZ} L ${(x + 1) * LZ} ${(y + 1) * LZ}`;
    if (y + 1 < LN && !offen.has([x, y] + '|' + [x, y + 1])) d += ` M ${x * LZ} ${(y + 1) * LZ} L ${(x + 1) * LZ} ${(y + 1) * LZ}`; }
  S('path', { d, stroke: '#7fb8ff', 'stroke-width': 16, 'stroke-linecap': 'round', fill: 'none' }, g);
  const zx = 2.5 * LZ, zy = 4.5 * LZ, ziel = S('g', {}, g); S('circle', { cx: zx, cy: zy, r: 40, fill: F.gelb, opacity: 0.18 }, ziel);
  for (let i = 0; i < 5; i++) S('circle', { cx: zx - 22 + i * 11, cy: zy + (i % 2 ? 10 : -8), r: 9, fill: '#b8642a' }, ziel);
  return { g, spur };
}
const lpunkt = (k) => { const n = LPFAD.length - 1, f = clamp(k) * n, i = Math.min(n - 1, Math.floor(f)), u = f - i, a = LPFAD[i], b = LPFAD[i + 1];
  return { x: (lerp(a[0], b[0], u) + 0.5) * LZ, y: (lerp(a[1], b[1], u) + 0.5) * LZ, dx: b[0] - a[0], dy: b[1] - a[1], i, u }; };

// Abspann-Fabrik (wie im Vorbild)
function fabrik(svg) {
  const g = S('g', {}, svg); g.style.display = 'none';
  S('rect', { width: 1080, height: 1920, fill: F.marke }, g); S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, g);
  S('rect', { y: 1215, width: 1080, height: 705, fill: '#123f7c' }, g);
  const rg = S('g', {}, g), R = []; for (let i = 0; i < 12; i++) R.push(S('circle', { fill: '#dbe8ff' }, rg));
  S('rect', { x: 668, y: 752, width: 64, height: 190, fill: '#0c2b57' }, g); S('rect', { x: 660, y: 740, width: 80, height: 22, rx: 4, fill: '#091f40' }, g);
  S('rect', { x: 772, y: 812, width: 54, height: 130, fill: '#0c2b57' }, g); S('rect', { x: 765, y: 800, width: 68, height: 20, rx: 4, fill: '#091f40' }, g);
  S('path', { d: 'M 150 1150 L 150 930 L 290 840 L 290 930 L 430 840 L 430 930 L 570 840 L 570 930 L 930 930 L 930 1150 Z', fill: '#0f3468' }, g);
  S('path', { d: 'M 290 840 L 290 930 L 150 930 Z M 430 840 L 430 930 L 290 930 Z M 570 840 L 570 930 L 430 930 Z', fill: '#16458a' }, g);
  for (let i = 0; i < 4; i++) S('rect', { x: 186 + i * 98, y: 968, width: 70, height: 78, rx: 8, fill: F.gelb, opacity: i % 2 ? 0.95 : 0.78 }, g);
  const lg = S('g', { transform: 'translate(752,1012)' }, g); S('rect', { x: -58, y: -58, width: 116, height: 116, rx: 22, fill: F.gelb }, lg);
  S('text', { x: 0, y: 38, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 104, fill: F.tinte }, lg, '!');
  const kg = S('g', {}, g), KS = []; for (let i = 0; i < 6; i++) { const k = S('g', {}, kg); S('rect', { x: -46, y: -92, width: 92, height: 92, rx: 16, fill: F.gelb }, k); S('rect', { x: -46, y: -22, width: 92, height: 22, fill: '#000', opacity: 0.12 }, k);
    S('text', { x: 0, y: -24, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 66, fill: F.tinte }, k, '!'); KS.push(k); }
  S('rect', { x: -30, y: 1150, width: 1140, height: 30, rx: 15, fill: '#07162e' }, g);
  const RO = []; for (let i = 0; i < 13; i++) { const r = S('g', {}, g); S('circle', { r: 16, fill: '#0b2247' }, r); S('rect', { x: -1.5, y: -12, width: 3, height: 24, fill: '#2a5ea8' }, r); RO.push(r); }
  return { g, update(t) { const u = t - tJ;
    for (let i = 0; i < 12; i++) { const ph = (u * 0.42 + i / 12) % 1, q = i % 2; R[i].setAttribute('cx', ((q ? 799 : 700) + Math.sin(ph * 5 + i) * 18 + ph * 46).toFixed(1)); R[i].setAttribute('cy', ((q ? 800 : 740) - ph * 150).toFixed(1)); R[i].setAttribute('r', (14 + ph * 34).toFixed(1)); R[i].setAttribute('opacity', (Math.min(1, ph * 6) * (1 - ph) * 0.9).toFixed(3)); }
    KS.forEach((k, i) => k.setAttribute('transform', `translate(${(mod(i * 240 + u * 250 + 60, 1440) - 180).toFixed(1)},1150)`));
    RO.forEach((r, i) => r.setAttribute('transform', `translate(${45 + i * 90},1199) rotate(${((u * 250 * 57.3) / 16).toFixed(1)})`)); } };
}

// ---------- Kameras [t, cx, cy, z]
const KA = kam([[-3, 540, 1010, 1], [C_A0, 580, 1020, 1.08], [C_A, 600, 1010, 1.3]]);
const KB = kam([[tB, 540, 1020, 1.0]]);
const KC = kam([[tC, 540, 1010, 1.0], [C_C1, 640, 930, 1.35]]);
const KD = kam([[tD, 560, 990, 1.0], [C_D1, 540, 1040, 1.0]]);
const KE = kam([[tE, 540, 1000, 1.0], [C_E1, 580, 980, 1.06]]);
const KF = kam([[tF, 540, 1010, 1.05], [C_F1, 560, 1050, 1.0]]);
const KG = kam([[tG, 540, 1040, 1.12], [C_G, 540, 1030, 1.0]]);
const KH = kam([[tH, 540, 1040, 1.0], [C_H0, 540, 1010, 1.12], [C_H1, 540, 1060, 1.0], [C_H2, 540, 1080, 1.1]]);
const KI = kam([[tI, 540, 1040, 0.95], [C_I1, 540, 1060, 1.05]]);

async function build() {
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const { svg, defs } = buehne2d({});
  const Z = {};
  const welt = (id, bg) => { const root = S('g', {}, svg); S('rect', { width: 1080, height: 1920, fill: bg }, root); const w = S('g', {}, root); S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, w); Z[id] = { root, w }; return Z[id]; };
  const sub = (p, x, y) => S('g', { transform: `translate(${x},${y})` }, p);

  // A – Nacht-Aquarium mit Denkblase
  const A = welt('A', grad(defs, 'hA', [[0, '#05101f'], [1, '#0f2a4a']]));
  const aqA = aquarium(sub(A.w, 540, 1030), defs), blA = blasen(sub(A.w, 540, 1030), { seed: 3 });
  const fiA = fisch(A.w), dbA = blase(A.w);
  const ziA = S('text', { x: 0, y: 2, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 120, fill: F.tinte }, dbA.inhalt, '3');
  const puA = S('g', {}, dbA.inhalt); for (let i = 0; i < 8; i++) S('circle', { cx: 0, cy: -10, r: 10, fill: '#8a949e' }, puA);

  // B – Frage
  const B = welt('B', grad(defs, 'hB', [[0, '#0b2a33'], [1, '#1d6b74']]));
  const ringB = S('circle', { cx: 540, cy: 1080, r: 340, fill: '#7ff0e6', opacity: 0.08 }, B.w);
  const blB = blasen(sub(B.w, 540, 1080), { n: 22, seed: 7, y0: 300, h: 600 }), fiB = fisch(B.w);

  // C – Versuch (Labor)
  const C = welt('C', grad(defs, 'hC', [[0, '#081a3a'], [1, '#1b3f7a']]));
  const aqC = aquarium(sub(C.w, 540, 1050), defs), blC = blasen(sub(C.w, 540, 1050), { seed: 9 }), fiC = fisch(C.w), heC = hebel(C.w);

  // D – Futter
  const D = welt('D', grad(defs, 'hD', [[0, '#2a1006'], [0.6, '#6b2a0e'], [1, '#c2591f']]));
  const aqD = aquarium(sub(D.w, 540, 1050), defs), blD = blasen(sub(D.w, 540, 1050), { n: 30, seed: 11 });
  const spD = spender(sub(D.w, 690, 800)), heD = hebel(D.w), fiD = fisch(D.w), fuD = futter(D.w, { seed: 6 });
  const uhrD = uhr24(D.w, 250);

  // E – Uhrzeit
  const E = welt('E', grad(defs, 'hE', [[0, '#14082a'], [1, '#4a1f7a']]));
  const uhrE = uhr24(E.w, 230);
  const aqE = aquarium(sub(E.w, 540, 1180), defs, { w: 300, h: 150 }), spE = spender(sub(E.w, 790, 1040)), heE = hebel(E.w), fiE = fisch(E.w), fuE = futter(E.w, { n: 14, seed: 8 });

  // F – Wochen
  const Fz = welt('Fz', grad(defs, 'hF', [[0, '#06262b'], [1, '#0f5a63']]));
  const kaF = kacheln(Fz.w, 4, { gr: 130 }), uhrF = uhr24(Fz.w, 190);
  const aqF = aquarium(sub(Fz.w, 540, 1180), defs, { w: 300, h: 150 }), spF = spender(sub(Fz.w, 790, 1040)), heF = hebel(Fz.w), fiF = fisch(Fz.w), fuF = futter(Fz.w, { n: 18, seed: 12 });
  const fkF = funken(Fz.w, { seed: 3 });

  // G – Bitte (Marken-Blau)
  const G = welt('G', F.marke);
  S('rect', { x: -600, y: 1290, width: 2300, height: 900, fill: '#123f7c' }, G.w);
  const aqG = aquarium(sub(G.w, 540, 1060), defs, { wasser: ['#2a8fd0', '#164f8a'] }), blG = blasen(sub(G.w, 540, 1060), { seed: 13 }), fiG = fisch(G.w);

  // H – Urteil
  const H = welt('H', grad(defs, 'hH', [[0, '#1a060b'], [1, '#5a1420']]));
  const blH = blasen(sub(H.w, 540, 1100), { n: 22, seed: 15, y0: 300, h: 650 }), fiH = fisch(H.w), dbH = blase(H.w);
  { const m = sub(dbH.inhalt, 0, -30); S('rect', { x: -6, y: -60, width: 12, height: 60, rx: 6, fill: '#8a949e' }, m); S('rect', { x: -24, y: -6, width: 48, height: 36, rx: 10, fill: F.gelb }, m); }
  const kaH = kacheln(H.w, 6, { spalten: 6, gr: 110, abst: 18 });

  // I – Labyrinth
  const I = welt('I', grad(defs, 'hI', [[0, '#061428'], [1, '#123a6b']]));
  const laI = labyrinth(sub(I.w, 260, 780)), fiI = fisch(I.w), fkI = funken(I.w, { seed: 8 });

  const fab = fabrik(svg), fl = flut(svg);

  // ---------- Text (HTML)
  const ov = new Overlay(DATA, { chip: 'Mythos oder Fakt?', folge: 17 });
  const hook = 'NACH 3 SEKUNDEN<br>ALLES <span class="y">VERGESSEN?</span>';
  ov.block({ html: hook, cls: 'hl s', top: 335, tIn: -1, tOut: tMy1 - 0.04 });
  ov.block({ html: hook, cls: 'hl s', top: 335, tIn: tA2 + 0.25, tOut: 99 });
  ov.block({ html: 'MYTHOS<br>ODER <span class="y">FAKT?</span>', cls: 'hl s', top: 335, tIn: tMy1 + 0.14, tOut: tB - 0.1 });
  ov.block({ cls: 'wahl', top: 345, tIn: tB + 0.1, tOut: tC - 0.08, html: '<div class="l">WAS GLAUBST DU?</div><div class="row"><b class="m">MYTHOS?</b><b class="f">FAKT?</b></div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tC + 0.15, tOut: tD - 0.1, html: 'DER <span class="y">VERSUCH</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tD + 0.15, tOut: C_D1 - 0.08, html: 'HEBEL =<br><span class="y">FUTTER</span>' });
  ov.block({ cls: 'ro', top: 345, tIn: C_D1 + 0.05, tOut: tE - 0.1, html: '<div class="l">ABER NUR</div><div class="v m"><span class="y">1</span> STUNDE</div><div class="z">PRO TAG</div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tE + 0.15, tOut: C_E1 - 0.08, html: 'IMMER ZUR<br>SELBEN <span class="y">UHRZEIT</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: C_E1 + 0.1, tOut: tF - 0.1, html: 'SONST:<br><span class="y">NICHTS</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tF + 0.15, tOut: C_F1 - 0.08, html: 'NACH <span class="y">WOCHEN</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: C_F1 + 0.05, tOut: tG - 0.1, html: 'PÜNKTLICH ZUR<br><span class="y">FUTTERZEIT</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tG + 0.2, tOut: C_G - 0.1, html: 'WAS TIPPT<br>IHR, <span class="y">CREW?</span>' });
  const bG = ov.block({ cls: 'wahl', top: 345, tIn: C_G + 0.05, tOut: tH - 0.08, html: '<div class="l">CREW, IN DIE KOMMENTARE:</div><div class="row"><b class="m">MYTHOS</b><b class="f">FAKT</b></div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tH + 0.15, tOut: tMy3 - 0.08, html: 'DIE <span class="y">ANTWORT</span>' });
  ov.stamp({ text: 'MYTHOS', kind: 'rot', top: 400, tIn: tMy3 + 0.1, tOut: C_H1 - 0.12 });
  ov.block({ cls: 'hl s', top: 335, tIn: C_H1 + 0.05, tOut: tI - 0.1, html: 'ERINNERUNG<br>ÜBER <span class="y">MONATE</span>' });
  ov.block({ cls: 'hl xs', top: 345, tIn: tI + 0.15, tOut: C_I1 - 0.1, html: 'FISCHFORSCHER<br><span class="y">CULUM BROWN</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: C_I1 + 0.05, tOut: tJ - 0.1, html: 'WEGE DURCHS<br><span class="y">LABYRINTH</span>' });
  ov.block({ top: 335, tIn: tJ + 0.2, tOut: tA2 - 0.1, html: 'MEHR <span class="y">FAKTEN</span>' });
  ov.block({ cls: 'hl xs', top: 478, tIn: tJ + 0.34, tOut: tA2 - 0.1, html: 'FRISCH AUS DER FABRIK' });
  const T = { kG: [...bG.el.querySelectorAll('b')] };

  const AN = {}, an = (n) => (AN[n] = anker2d(-500, -500));
  ov.tag({ html: 'HEBEL', cls: 'yel', anchor: an('heb'), off: [-190, 0], tIn: tHebel + 0.5, tOut: tD - 0.12 });
  ov.tag({ html: 'MONAT', cls: 'dark', anchor: an('mon'), off: [0, 110], tIn: tGold + 0.3, tOut: tI - 0.12 });

  return { Z, aqA, blA, fiA, dbA, ziA, puA, ringB, blB, fiB, aqC, blC, fiC, heC, blD, spD, heD, fiD, fuD, uhrD, uhrE, spE, heE, fiE, fuE,
    kaF, uhrF, spF, heF, fiF, fuF, fkF, blG, fiG, blH, fiH, dbH, kaH, laI, fiI, fkI, fab, fl, ov, T, AN, sounds: SOUNDS };
}

function frame(t, c) {
  const sz = szene(t), tau = t >= tA2 ? t - DUR : t;
  for (const k in c.Z) c.Z[k].root.style.display = k === sz ? '' : 'none';
  c.fab.g.style.display = sz === 'J' ? '' : 'none';
  const A = c.AN, put = (n, K, x, y) => { const p = schirm(K, x, y); A[n].x = p[0]; A[n].y = p[1]; };

  if (sz === 'A') { const K = KA(tau); setzK(c.Z.A.w, K); const u = tau + 40;   // tau läuft am Ende negativ -> nahtloser Loop
    c.blA.update(u);
    const fx = 470 + 60 * Math.sin(u * 0.6), fy = 1060 + 14 * Math.sin(u * 1.3);
    c.fiA.set(fx, fy, 1.05, Math.cos(u * 0.6) >= 0 ? 1 : -1, u);
    const kB = tau < 0 ? 1 : 1 - eo3(pr(tau, tAll + 0.45, 0.25));
    c.dbA.set(fx + 150, fy - 230, 1, kB);
    const z = tau < 0 ? 3 : tau < tVerg ? (tau < tSek ? 3 : 2) : tau < tAll ? 1 : 0;
    c.ziA.textContent = String(Math.max(1, z)); op(c.ziA, z > 0 ? 1 : 0);
    const pk = pr(tau, tAll, 0.45); [...c.puA.children].forEach((q, i) => { const a = (i / 8) * 6.28; q.setAttribute('cx', (Math.cos(a) * 80 * eo3(pk)).toFixed(1)); q.setAttribute('cy', (-10 + Math.sin(a) * 60 * eo3(pk)).toFixed(1)); op(q, pk > 0 && pk < 1 && tau >= 0 ? 1 - pk : 0); }); }
  if (sz === 'B') { const K = KB(t); setzK(c.Z.B.w, K); c.blB.update(t, 1, 0.3);
    const d = eio(pr(t, tB + 0.1, 0.5)); c.fiB.set(540, 1080, 1.9, Math.cos(d * Math.PI) >= 0 ? 1 : -1, t, 0.6);
    c.fiB.g.setAttribute('transform', `translate(540,1080) scale(${(1.9 * Math.cos(d * Math.PI) || 0.01).toFixed(3)},1.9)`); op(c.ringB, 0.6 + 0.4 * Math.sin(t * 4)); }
  if (sz === 'C') { const K = KC(t); setzK(c.Z.C.w, K); c.blC.update(t);
    c.fiC.set(400 + 40 * Math.sin(t * 0.8), 1110, 0.95, 1, t);
    const hk = eo3(pr(t, tHebel, 0.55)); c.heC.set(700, lerp(760, 930, hk), 1, 0); op(c.heC.g, eo3(pr(t, tHebel - 0.05, 0.3))); put('heb', K, 700, 900); }
  if (sz === 'D') { const K = KD(t); setzK(c.Z.D.w, K); c.blD.update(t, 1, 1.5 * Math.max(0, 1 - Math.abs(t - tFut - 0.5)));
    const hin = eio(pr(t, tD, tDrue - tD + 0.2)), stups = puls(t, tDrue + 0.15, 0.35);
    c.heD.set(690, 930, 1, stups); op(c.heD.glow, stups * 0.5);
    c.fiD.set(lerp(380, 590, hin) + 18 * stups, 940 + 10 * Math.sin(t * 2), 1, 1, t, 1 + stups);
    c.fuD.update(t, tFut - 0.05, 690, 830, 1);
    op(c.spD.lamp, t > tFut - 0.1 && t < tFut + 1.2 ? 1 : 0.35);
    const uk = eo3(pr(t, C_D1 + 0.05, 0.35)); c.uhrD.set(540, 1050, uk * 1.0 + 0.001, lerp(7.4, KEIL_H + 0.5, eio(pr(t, C_D1, 1.2))), puls(t, tStd, 0.6));
    op(c.uhrD.g, uk); }
  if (sz === 'E') { const K = KE(t); setzK(c.Z.E.w, K);
    const hE = t < C_E1 ? (t - tE) * 14 : (C_E1 - tE) * 14 + (t - C_E1) * 1.2;
    const h = KEIL_H + 2 + hE; c.uhrE.set(500, 800, 0.7, h, inKeil(h) ? 1 : 0);
    const st = puls(t, tDen + 0.3, 0.35); c.heE.set(790, 1110, 0.62, st);
    c.fiE.set(lerp(480, 722, eio(pr(t, C_E1, 0.6))) + 12 * st, 1150 + 6 * Math.sin(t * 2), 0.62, 1, t);
    c.fuE.update(t, tNichts - 0.2, 790, 1050, 0.7, true, 220); op(c.spE.lamp, 0.25); }
  if (sz === 'Fz') { const K = KF(t); setzK(c.Z.Fz.w, K);
    c.kaF.set(540, 690, 1, t < tWoch ? 0 : 1 + (t - tWoch) / 0.3);
    const h = lerp(KEIL_H - 1.6, KEIL_H + 0.25, eio(pr(t, C_F1, tFzeit - C_F1 + 0.05)));
    const uk = eo3(pr(t, C_F1 - 0.1, 0.3)); c.uhrF.set(500, 830, 0.72 * uk + 0.001, h, inKeil(h) ? 1 : 0); op(c.uhrF.g, uk);
    op(c.kaF.g, 1 - uk);
    const st = puls(t, tFzeit - 0.1, 0.35); c.heF.set(790, 1110, 0.62, st); op(c.heF.glow, st * 0.6);
    c.fiF.set(722 + 12 * st, 1150 + 6 * Math.sin(t * 2), 0.62, 1, t);
    c.fuF.update(t, tFzeit + 0.05, 790, 1050, 0.7, false, 220); op(c.spF.lamp, t > tFzeit ? 1 : 0.3);
    c.fkF.update(t, tFzeit + 0.05, 500, 830, 1.2); }
  if (sz === 'G') { const K = KG(t); setzK(c.Z.G.w, K); c.blG.update(t);
    c.fiG.set(540 + 120 * Math.sin(t * 0.7), 1090, 1.1, Math.cos(t * 0.7) >= 0 ? 1 : -1, t);
    c.T.kG.forEach((b, i) => { const p = puls(t, i ? tFakt2 : tMy2, 0.35); b.style.transform = `scale(${(1 + 0.1 * p).toFixed(4)})`; }); }
  if (sz === 'H') { const K = KH(t); setzK(c.Z.H.w, K); c.blH.update(t, 1, 0.4 * puls(t, tMy3 + 0.1, 0.6));
    const weg = eio(pr(t, C_H1 - 0.05, 0.45));
    c.fiH.set(lerp(540, 380, weg), lerp(1050, 1180, weg), lerp(1.7, 1.05, weg) * (1 + 0.04 * puls(t, tMy3 + 0.1, 0.3)), 1, t);
    c.dbH.set(lerp(540, 380, weg) + 230, lerp(1050, 1180, weg) - 170, 0.8, weg);
    c.kaH.set(540, 730, 1, t < tGold ? 0 : 1 + (t - tGold - 0.1) / 0.32); op(c.kaH.g, weg);
    put('mon', K, 540, 730); }
  if (sz === 'I') { const K = KI(t); setzK(c.Z.I.w, K);
    const k = eio(pr(t, tWege - 0.1, tLab - tWege + 0.7)), q = lpunkt(k);
    c.laI.spur.setAttribute('points', LPFAD.slice(0, q.i + 1).map((a) => `${(a[0] + 0.5) * LZ},${(a[1] + 0.5) * LZ}`).join(' ') + ` ${q.x.toFixed(1)},${q.y.toFixed(1)}`);
    const dir = q.dx < 0 ? -1 : 1; c.fiI.set(260 + q.x, 780 + q.y, 0.34, dir, t);
    c.fiI.g.setAttribute('transform', `translate(${(260 + q.x).toFixed(1)},${(780 + q.y).toFixed(1)}) rotate(${q.dy ? (q.dy > 0 ? 90 : -90) : q.dx < 0 ? 180 : 0}) scale(0.34)`);
    c.fkI.update(t, tLab + 0.6, 260 + 2.5 * LZ, 780 + 4.5 * LZ, 1); }
  if (sz === 'J') c.fab.update(t);

  let fk = 0, ff = FLUTEN[0]; for (const f of FLUTEN) { const k = (t - (f[0] - 0.2)) / 0.4; if (k > 0 && k < 1) { fk = k; ff = f; } }
  c.fl(fk, ff[1], ff[2]);
  c.ov.update(t, null, KAM2D);
}

boot({ DUR, build, frame });
