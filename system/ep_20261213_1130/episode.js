// EPISODE (STIL FLACH) – Kleingedruckt #18: Das ändert sich 2027 – Beitragsbemessungsgrenzen steigen.
// Fakten (Bundesregierung „Beitragsbemessungsgrenzen 2027“, Kabinett 12.10.2026, Bundesrat 20.11.2026; DRV):
//   ab 1.1.2027 Beitragsbemessungsgrenze Kranken-/Pflegeversicherung 6.375 €/Monat (2026: 5.812,50 €) → +562,50 €;
//   Rentenversicherung (allgemein) 8.850 €/Monat (2026: 8.450 €). Wer unter der alten Grenze verdient, merkt nichts.
// PLAN (ein Absatz = eine Handlung, Bewegung startet auf dem Wort):
//  1 Hook      – Gehalts-Säule aus Geldscheinen, gelbe Grenz-Latte; darunter rot = beitragspflichtig, Münzen fließen in die Kasse.
//                „Januar“: Kalenderblatt 1 ploppt; „mehr“: Latte springt hoch (Funken); „Beiträge“: Münzschwall in die Kasse.
//  2 Regierung – Gebäude mit Säulen; auf „Grenze“ wird die Latte an Seilen hochgezogen; „Kranken“/„Pflege“: Herz + Plus-Plakette.
//  3 Zahlen    – Säule groß: „Bisher“ Latte bei 5.812,50 (Zähler), „Januar“ Kalender, „6.375“ Latte rast hoch, Zähler rast (Wow).
//  4 Scheibe   – Zoom auf die neue Scheibe zwischen alter und neuer Linie: glüht rot („562“), Münzregen in die Kasse („kosten“).
//  5 Rente     – Messlatte mit Schieber 8.450 → 8.850 („8.850“), Münzstapel wächst.
//  6 Aber      – kleine Säule unter der alten Linie, Latte zieht weit darüber hoch, grüner Haken („nichts“).
//  7 Trick     – zwei Abrechnungen 12 und 1 nebeneinander, Lupe fährt über die unterste Zeile („Dezember“).
//  8 Bitte     – Marken-Blau: Handy mit Teilen-Pfeil, Pfeile zu drei Häusern („jemandem“).
//  9 Abspann   – gezeichnete Fabrik, „Mehr Fakten frisch aus der Fabrik.“
// 10 Loop      – zurück ins Startbild (Szene A mit tau = t − DUR).
import { boot } from '../stil3d/core/boot.js';
import { Overlay } from '../stil3d/core/overlay.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { clamp, lerp, pr, sstep, eo3, eio, back, mulberry32 } from '../stil3d/core/util.js';
import { S, F, buehne2d, KAM2D, anker2d, flut } from '../flach/flach.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);

// ---------- Zeitplan
const tB = absatz(2) - 0.06, tC = absatz(3) - 0.06, tD = absatz(4) - 0.06, tE = absatz(5) - 0.06, tF = absatz(6) - 0.06;
const tG = absatz(7) - 0.06, tH = absatz(8) - 0.06, tI = absatz(9) - 0.06, tJ = absatz(10) - 0.06;
const tJan = wt('Januar'), tMehr = wt('mehr'), tGeh = wt('Gehalt'), tBei = wt('Beiträge');
const tBund = wt('Bundesregierung'), tGr = wt('Grenze'), tKr = wt('Kranken'), tPfl = wt('Pflegeversicherung');
const tBish = wt('Bisher'), t5812 = wt('5.812'), tMon = wt('Monat'), tJan2 = wt('Januar', 0, { ab: absatz(3) }), t6375 = wt('6.375');
const t562 = wt('562'), tGeh2 = wt('Gehalt', 0, { ab: absatz(4) }), tKost = wt('kosten');
const tRente = wt('Rente'), tSteigt = wt('steigt'), t8850 = wt('8.850');
const tVerd = wt('Verdienst'), tAlt = wt('alten'), tNichts = wt('nichts');
const tTrick = wt('Trick'), tJanA = wt('Januar', 0, { ab: absatz(7) }), tNeben = wt('neben'), tDez = wt('Dezember');
const tSchickt = wt('schickt'), tJem = wt('jemandem'), tGut = wt('gut', 0, { ab: absatz(8) }), tFakten = wt('Fakten');
const szene = (t) => (t < tB ? 'A' : t < tC ? 'B' : t < tD ? 'C' : t < tE ? 'D' : t < tF ? 'E' : t < tG ? 'F' : t < tH ? 'G' : t < tI ? 'H' : t < tJ ? 'I' : 'A');
const FLUTEN = [[tB, '#2d5d9a', F.gelb], [tC, '#7a2a3a', F.gelb], [tE, '#1f8a7a', '#ffffff'], [tF, '#5b2a86', F.gelb],
  [tG, '#c4552a', F.gelb], [tH, F.marke, F.gelb], [tI, F.gelb, F.tinte], [tJ, '#7a2a3a', F.gelb]];

// ---------- Kamera: Schlüssel [t, cx, cy, z] – Weltpunkt (cx, cy) liegt bei (540, 950)
function kam(keys, t) {
  let c = { cx: keys[0][1], cy: keys[0][2], z: keys[0][3] };
  for (let i = 1; i < keys.length; i++) { const [k0, cx, cy, z] = keys[i], k = sstep(k0 - 0.04, k0 + 0.45, t); if (k <= 0) break;
    c = { cx: lerp(c.cx, cx, k), cy: lerp(c.cy, cy, k), z: Math.exp(lerp(Math.log(c.z), Math.log(z), k)) }; }
  return c;
}
const KA = [[0, 560, 940, 1.0], [-1.7, 560, 945, 1.04], [tJan, 590, 920, 1.08], [tBei, 600, 950, 1.0]];
const KB = [[0, 540, 960, 1.0], [tGr, 540, 900, 1.08], [tKr, 540, 820, 1.2]];
const KC = [[0, 560, 950, 1.0], [tBish, 450, 900, 1.2], [tJan2, 560, 900, 1.08], [t6375, 470, 840, 1.3]];
const KD = [[0, 470, 840, 1.3], [t562, 440, 820, 1.6], [tKost, 570, 930, 1.02]];
const KE = [[0, 540, 960, 1.0], [tSteigt, 470, 900, 1.15], [t8850, 470, 820, 1.3]];
const KF = [[0, 540, 960, 1.0], [tAlt, 500, 900, 1.12], [tNichts, 470, 1000, 1.2]];
const KG = [[0, 480, 960, 1.04], [tJanA, 540, 960, 1.0], [tDez, 540, 1040, 1.1]];
const KH = [[0, 540, 980, 1.0], [tJem, 540, 980, 1.06], [tGut, 560, 960, 1.12]];
const atmen = (c, t) => ({ ...c, z: c.z * (1 + 0.006 * Math.sin(t * 0.8)) });
const setze = (g, c) => g.setAttribute('transform', `translate(${(540 - c.cx * c.z).toFixed(2)},${(950 - c.cy * c.z).toFixed(2)}) scale(${c.z.toFixed(5)})`);
const schirm = (c, x, y) => [(x - c.cx) * c.z + 540, (y - c.cy) * c.z + 950];

// ---------- Töne
const SOUNDS = [], ton = (t, art, g = 0.6) => SOUNDS.push([+t.toFixed(3), art, g]);
ton(tJan, 'pop', 0.55); ton(tMehr - 0.05, 'whoosh', 0.45); ton(tMehr + 0.25, 'ding', 0.45); for (let i = 0; i < 6; i++) ton(tBei + 0.1 * i, 'tick', 0.45);
ton(tB - 0.12, 'whoosh', 0.55); ton(tBund, 'pop', 0.45); ton(tGr, 'swipe', 0.5); ton(tKr, 'pop', 0.55); ton(tPfl, 'pop', 0.55);
ton(tC - 0.12, 'whoosh', 0.6); ton(tBish, 'pop', 0.45); for (let i = 0; i < 6; i++) ton(t5812 + 0.12 * i, 'tick', 0.4); ton(tJan2, 'pop', 0.55);
for (let i = 0; i < 9; i++) ton(t6375 + 0.1 * i, 'tick', 0.45); ton(t6375 + 0.95, 'ding', 0.6);
ton(tD - 0.12, 'whoosh', 0.55); ton(t562, 'thud', 0.7); for (let i = 0; i < 8; i++) ton(tKost + 0.11 * i, 'tick', 0.45);
ton(tE - 0.12, 'whoosh', 0.6); ton(tRente, 'pop', 0.5); for (let i = 0; i < 6; i++) ton(t8850 + 0.12 * i, 'tick', 0.45); ton(t8850 + 0.8, 'ding', 0.55);
ton(tF - 0.12, 'whoosh', 0.6); ton(tVerd, 'pop', 0.5); ton(tAlt, 'swipe', 0.45); ton(tNichts, 'whoosh', 0.4); ton(tNichts + 0.2, 'thud', 0.7);
ton(tG - 0.12, 'whoosh', 0.6); ton(tTrick, 'pop', 0.45); ton(tJanA, 'pop', 0.5); ton(tNeben, 'swipe', 0.45); ton(tDez + 0.15, 'ding', 0.55);
ton(tH - 0.12, 'whoosh', 0.6); ton(tJem, 'pop', 0.6); ton(tJem + 0.15, 'pop', 0.5); ton(tJem + 0.3, 'pop', 0.5); ton(tGut, 'ding', 0.5);
ton(tI - 0.12, 'whoosh', 0.6); ton(tI + 0.34, 'pop', 0.5); ton(tJ - 0.12, 'whoosh', 0.6);
window.__ffSchnitte = [tJan, tBei, tB, tGr, tKr, tC, tBish, t5812 + 0.9, tJan2, t6375, t6375 + 1.6, tD, t562, tGeh2, tKost, tE, tSteigt, t8850,
  tF, tAlt, tNichts, tG, tJanA, tNeben, tDez, tH, tJem, tGut, tI, tFakten + 0.8, tJ, DUR - 1.6];

// ---------- Bausteine
const puls = (t, t0, d = 0.35) => (t < t0 || t > t0 + d ? 0 : Math.sin((Math.PI * (t - t0)) / d));
const mod = (a, n) => ((a % n) + n) % n;
const verlauf = (defs, id, stops, x2 = 0, y2 = 1) => { const g = S('linearGradient', { id, x1: 0, y1: 0, x2, y2 }, defs); for (const [o, c, op = 1] of stops) S('stop', { offset: o, 'stop-color': c, 'stop-opacity': op }, g); return `url(#${id})`; };
const zeig = (e, on) => (e.style.display = on ? '' : 'none');
const tf = (e, x, y, s = 1, r = 0) => e.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})${r ? ` rotate(${r.toFixed(2)})` : ''}${s !== 1 ? ` scale(${Math.max(0.0001, s).toFixed(4)})` : ''}`);
const HAKEN = 'M-40 2 L-12 30 L44 -30';
const fmt = (v, dez = false) => { const n = Math.floor(v + 1e-6), s = String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); return dez ? s + ',' + String(Math.round((v - n) * 100)).padStart(2, '0') : s; };

// Welt „Säule“: Boden y 1280, Säule x 250–550, Skala 0,1 px pro Euro (Beispielgehalt 7.000 €).
const GR = 1280, SX0 = 250, SX1 = 550, K = 0.085, LOHN = 7000, ALT = 5812.5, NEU = 6375;
const yv = (v) => GR - v * K;

function saeule(p, defs, id, { lohn = LOHN, x0 = SX0, x1 = SX1 } = {}) {
  const g = S('g', {}, p), top = yv(lohn);
  S('ellipse', { cx: (x0 + x1) / 2, cy: GR + 8, rx: (x1 - x0) / 2 + 40, ry: 22, fill: '#000', opacity: 0.3 }, g);
  S('rect', { x: x0, y: top, width: x1 - x0, height: GR - top, rx: 10, fill: '#5fbf86' }, g);
  for (let y = GR - 14; y > top + 4; y -= 14) S('rect', { x: x0, y, width: x1 - x0, height: 3, fill: '#3c8a5c', opacity: 0.8 }, g);
  S('rect', { x: x0 + 30, y: top, width: 26, height: GR - top, fill: '#8fe0ae', opacity: 0.35 }, g);
  const rot = S('rect', { x: x0, width: x1 - x0, fill: F.rot, opacity: 0.62 }, g);
  const glut = S('rect', { x: x0 - 6, width: x1 - x0 + 12, rx: 6, fill: '#ff8a3c', opacity: 0 }, g);
  S('rect', { x: x0 + 6, y: top - 30, width: x1 - x0 - 12, height: 36, rx: 8, fill: '#5fbf86' }, g);
  S('rect', { x: x0 + 20, y: top - 24, width: x1 - x0 - 40, height: 24, rx: 6, fill: 'none', stroke: '#3c8a5c', 'stroke-width': 4 }, g);
  S('circle', { cx: (x0 + x1) / 2, cy: top - 12, r: 9, fill: '#3c8a5c' }, g);
  return { g, rot, glut, top, setRot(y) { rot.setAttribute('y', y.toFixed(1)); rot.setAttribute('height', Math.max(0, GR - y).toFixed(1)); } };
}
// Grenz-Latte (Ursprung = Mitte der Latte), mit Funken
function latte(p, w = 420) {
  const g = S('g', {}, p);
  S('rect', { x: -w / 2 - 70, y: -3, width: w + 470, height: 6, fill: F.gelb, opacity: 0.55, 'stroke-dasharray': '0' }, g);
  for (let x = -w / 2 - 70; x < w / 2 + 400; x += 40) S('rect', { x, y: -3, width: 22, height: 6, fill: '#1a1a1a', opacity: 0.0 }, g);
  S('rect', { x: -w / 2, y: -14, width: w, height: 28, rx: 14, fill: F.gelb }, g);
  for (let i = 0; i < 7; i++) S('rect', { x: -w / 2 + 30 + i * 56, y: -14, width: 26, height: 28, fill: F.tinte, opacity: 0.85, transform: 'skewX(-25)' }, g);
  S('rect', { x: -w / 2 - 16, y: -26, width: 22, height: 52, rx: 8, fill: '#c9a020' }, g); S('rect', { x: w / 2 - 6, y: -26, width: 22, height: 52, rx: 8, fill: '#c9a020' }, g);
  return g;
}
function funken(p, { n = 18, seed = 4 } = {}) {
  const g = S('g', {}, p), r = mulberry32(seed), P = [];
  for (let i = 0; i < n; i++) P.push({ e: S('circle', { r: (3 + 4 * r()).toFixed(1), fill: i % 3 ? F.gelb : '#ffffff' }, g), a: r() * 6.28, v: 180 + 320 * r() });
  return (t, t0, x, y, dauer = 0.7) => { const u = t - t0; if (u < 0 || u > dauer) { g.style.display = 'none'; return; } g.style.display = '';
    P.forEach((q) => { q.e.setAttribute('cx', (x + Math.cos(q.a) * q.v * u).toFixed(1)); q.e.setAttribute('cy', (y + Math.sin(q.a) * q.v * u + 500 * u * u).toFixed(1)); q.e.setAttribute('opacity', (1 - u / dauer).toFixed(2)); }); };
}
function muenze(p, r = 22) { const g = S('g', {}, p); S('circle', { r, fill: '#e3a923' }, g); S('circle', { r: r * 0.72, fill: '#ffd34d' }, g); S('rect', { x: -r * 0.12, y: -r * 0.4, width: r * 0.24, height: r * 0.8, rx: 3, fill: '#c48a14' }, g); return g; }
// Münzstrom von der Säule (x 555, y ys..ye) in die Kasse (xk, yk). update(t, an, ys, ye)
function strom(p, xk, yk, { n = 26, seed = 21, r = 18 } = {}) {
  const rnd = mulberry32(seed), M = [];
  for (let i = 0; i < n; i++) M.push({ e: muenze(p, r), ph: i / n, q: rnd(), w: (rnd() - 0.5) * 500 });
  return (t, an, ys, ye, tempo = 1.0) => M.forEach((m) => { if (an <= 0 || m.q > an) { m.e.style.display = 'none'; return; }
    const u = mod(t * tempo / 0.95 + m.ph, 1), y0 = lerp(ys, ye, m.q), x = lerp(SX1 + 10, xk, eio(u)), y = lerp(y0, yk, u) - 170 * Math.sin(Math.PI * u);
    m.e.style.display = ''; tf(m.e, x, y, 1, m.w * u); m.e.setAttribute('opacity', (clamp(u / 0.12) * clamp((1 - u) / 0.1)).toFixed(2)); });
}
// Kasse (Topf mit Herz), Öffnung oben bei (x, y-110)
function kasse(p, x, y) {
  const g = S('g', { transform: `translate(${x},${y})` }, p);
  S('ellipse', { cx: 0, cy: 100, rx: 130, ry: 20, fill: '#000', opacity: 0.3 }, g);
  S('path', { d: 'M-115 -100 L115 -100 L95 100 Q95 110 85 110 L-85 110 Q-95 110 -95 100 Z', fill: '#2f6fd0' }, g);
  S('path', { d: 'M20 -100 L115 -100 L95 100 Q95 110 85 110 L40 110 Z', fill: '#000', opacity: 0.12 }, g);
  S('rect', { x: -128, y: -118, width: 256, height: 30, rx: 12, fill: '#4a8ae8' }, g);
  S('rect', { x: -60, y: -110, width: 120, height: 12, rx: 6, fill: '#0c2b57' }, g);
  S('path', { d: 'M0 50 C-60 10 -50 -40 -18 -40 C-6 -40 0 -30 0 -22 C0 -30 6 -40 18 -40 C50 -40 60 10 0 50 Z', fill: '#ff6b8a' }, g);
  return g;
}
// Kalenderblatt mit Ziffer
function kalender(p, ziffer, { w = 170, h = 190, rot = F.rot } = {}) {
  const g = S('g', {}, p);
  S('rect', { x: -w / 2 + 6, y: -h / 2 + 8, width: w, height: h, rx: 16, fill: '#000', opacity: 0.25 }, g);
  S('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 16, fill: '#f5f2e9' }, g);
  S('rect', { x: -w / 2, y: -h / 2, width: w, height: 46, rx: 16, fill: rot }, g); S('rect', { x: -w / 2, y: -h / 2 + 30, width: w, height: 16, fill: rot }, g);
  S('circle', { cx: -w / 4, cy: -h / 2 + 4, r: 8, fill: '#2a2f3d' }, g); S('circle', { cx: w / 4, cy: -h / 2 + 4, r: 8, fill: '#2a2f3d' }, g);
  S('text', { x: 0, y: h / 2 - 30, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 118, fill: F.tinte }, g, ziffer);
  return g;
}
function haken(p, r = 70, farbe = F.gruen) { const g = S('g', {}, p); S('circle', { r, fill: farbe }, g); S('path', { d: HAKEN, fill: 'none', stroke: '#fff', 'stroke-width': 18, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', transform: `scale(${r / 70})` }, g); return g; }
function figur(p, farbe = '#ffb347') { const g = S('g', {}, p); S('ellipse', { cx: 0, cy: 0, rx: 70, ry: 14, fill: '#000', opacity: 0.3 }, g);
  S('rect', { x: -48, y: -230, width: 96, height: 160, rx: 44, fill: farbe }, g); S('rect', { x: -40, y: -90, width: 32, height: 90, rx: 14, fill: '#2a2f3d' }, g); S('rect', { x: 8, y: -90, width: 32, height: 90, rx: 14, fill: '#2a2f3d' }, g);
  S('circle', { cx: 0, cy: -280, r: 52, fill: '#e7b48a' }, g); S('path', { d: 'M-52 -290 Q-50 -345 0 -340 Q50 -345 52 -290 Q30 -312 0 -308 Q-30 -312 -52 -290 Z', fill: '#4a2f1d' }, g);
  S('circle', { cx: -18, cy: -282, r: 6, fill: F.tinte }, g); S('circle', { cx: 18, cy: -282, r: 6, fill: F.tinte }, g); S('path', { d: 'M-18 -258 Q0 -244 18 -258', fill: 'none', stroke: F.tinte, 'stroke-width': 5, 'stroke-linecap': 'round' }, g); return g; }
// Gehaltsabrechnung (Ursprung Mitte): Kopf mit Monatsziffer, Zeilen, unterste Zeile (Netto) als Balken mit Länge netto (0..1)
function abrechnung(p, ziffer, netto, farbe) {
  const g = S('g', {}, p);
  S('rect', { x: -170, y: -250, width: 340, height: 500, rx: 16, fill: '#000', opacity: 0.25, transform: 'translate(8,10)' }, g);
  S('rect', { x: -170, y: -250, width: 340, height: 500, rx: 16, fill: '#f5f2e9' }, g);
  S('rect', { x: -170, y: -250, width: 340, height: 90, rx: 16, fill: farbe }, g); S('rect', { x: -170, y: -180, width: 340, height: 20, fill: farbe }, g);
  S('text', { x: 0, y: -178, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 76, fill: '#fff' }, g, ziffer);
  for (let i = 0; i < 6; i++) { S('rect', { x: -130, y: -120 + i * 44, width: 120, height: 12, rx: 6, fill: '#c7c9cf' }, g); S('rect', { x: 40, y: -120 + i * 44, width: 90, height: 12, rx: 6, fill: i === 2 || i === 3 ? '#ff9a8a' : '#c7c9cf' }, g); }
  S('rect', { x: -140, y: 150, width: 280, height: 4, fill: '#2a2f3d' }, g);
  const nb = S('rect', { x: -130, y: 180, width: 260 * netto, height: 34, rx: 10, fill: F.gelb }, g);
  return { g, nb };
}

// Lichterkette (für die Fabrik-Kulisse, aus dem Vorbild)
const BIRNEN = ['#ffd33d', '#ff5a3c', '#7fe3ff', '#7dff8a', '#ff9ad5', '#fff1c6'];

// Lichterkette entlang einer Kurve (Punkte-Funktion pt(u) -> [x, y]). set(an, t, blink): an = Anteil eingeschalteter Birnen 0..1
function kette(p, pt, n, { warm = false, r = 7, seed = 1 } = {}) {
  const g = S('g', {}, p); let d = '';
  for (let i = 0; i <= 40; i++) { const [x, y] = pt(i / 40); d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); }
  S('path', { d, fill: 'none', stroke: '#2a2f3d', 'stroke-width': 2.5 }, g);
  const rnd = mulberry32(seed), B = [];
  for (let i = 0; i < n; i++) { const [x, y] = pt((i + 0.5) / n), f = warm ? '#ffd98a' : BIRNEN[i % BIRNEN.length];
    const gl = S('circle', { cx: x.toFixed(1), cy: (y + r).toFixed(1), r: r * 3.2, fill: f, opacity: 0 }, g);
    const b = S('ellipse', { cx: x.toFixed(1), cy: (y + r).toFixed(1), rx: r * 0.75, ry: r, fill: '#3a3f4e' }, g);
    B.push({ gl, b, f, ph: rnd() * 6.28 }); }
  return { g, set(an, t, blink = 0) { B.forEach((q, i) => { const on = (i + 0.5) / n <= an; const w = 1 - blink * (0.5 + 0.5 * Math.sin(t * 9 + q.ph * 3)) ;
    q.b.setAttribute('fill', on ? q.f : '#3a3f4e'); q.gl.setAttribute('opacity', on ? (0.22 * (0.75 + 0.25 * Math.sin(t * 3 + q.ph)) * w).toFixed(3) : 0); if (on && blink) q.b.setAttribute('opacity', (0.35 + 0.65 * w).toFixed(2)); else q.b.removeAttribute('opacity'); }); } };
}
const durchhang = (x0, x1, y, sag) => (u) => [lerp(x0, x1, u), y + sag * 4 * u * (1 - u)];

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
  const kg = S('g', {}, g), KI = []; for (let i = 0; i < 6; i++) { const k = S('g', {}, kg); S('rect', { x: -46, y: -92, width: 92, height: 92, rx: 16, fill: F.gelb }, k); S('rect', { x: -46, y: -22, width: 92, height: 22, rx: 0, fill: '#000', opacity: 0.12 }, k);
    S('text', { x: 0, y: -24, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 66, fill: F.tinte }, k, '!'); KI.push(k); }
  S('rect', { x: -30, y: 1150, width: 1140, height: 30, rx: 15, fill: '#07162e' }, g);
  const RO = []; for (let i = 0; i < 13; i++) { const r = S('g', {}, g); S('circle', { r: 16, fill: '#0b2247' }, r); S('rect', { x: -1.5, y: -12, width: 3, height: 24, fill: '#2a5ea8' }, r); RO.push(r); }
  const lk = kette(g, durchhang(140, 940, 800, 40), 18, { seed: 77 });
  return { g, update(t) { const u = t - tI;
    for (let i = 0; i < 12; i++) { const ph = (u * 0.42 + i / 12) % 1, q = i % 2; R[i].setAttribute('cx', ((q ? 799 : 700) + Math.sin(ph * 5 + i) * 18 + ph * 46).toFixed(1)); R[i].setAttribute('cy', ((q ? 800 : 740) - ph * 150).toFixed(1)); R[i].setAttribute('r', (14 + ph * 34).toFixed(1)); R[i].setAttribute('opacity', (Math.min(1, ph * 6) * (1 - ph) * 0.9).toFixed(3)); }
    KI.forEach((k, i) => k.setAttribute('transform', `translate(${(mod(i * 240 + u * 250 + 60, 1440) - 180).toFixed(1)},1150)`));
    RO.forEach((r, i) => r.setAttribute('transform', `translate(${45 + i * 90},1199) rotate(${((u * 250 * 57.3) / 16).toFixed(1)})`));
    lk.set(1, t); } };
}

async function build() {
  const { svg, defs } = buehne2d({});

  // Szene A/C/D: Gehalts-Säule
  const As = S('g', {}, svg);
  S('rect', { x: -800, y: -400, width: 2700, height: 2800, fill: verlauf(defs, 'ah', [[0, '#1c0a1e'], [0.55, '#4a1430'], [1, '#7a2a3a']]) }, As);
  S('rect', { x: -800, y: -400, width: 2700, height: 2800, fill: 'url(#fl-punkte)' }, As);
  S('rect', { x: -800, y: GR, width: 2700, height: 900, fill: '#2a0c1a' }, As); S('rect', { x: -800, y: GR, width: 2700, height: 12, fill: '#4a1a2c' }, As);
  const sA = saeule(As, defs, 'a');
  const altL = S('line', { x1: SX0 - 60, x2: SX1 + 330, y1: yv(ALT), y2: yv(ALT), stroke: '#ffffff', 'stroke-width': 5, 'stroke-dasharray': '18 14', opacity: 0.7 }, As);
  const kasA = kasse(As, 820, 1170);
  const stA = strom(As, 820, 1060, { n: 28, seed: 21 });
  const latA = latte(As); const fuA = funken(As, { seed: 6 });
  const kalA = kalender(As, '1');

  // Szene B: Regierung hebt die Latte
  const Bs = S('g', {}, svg);
  S('rect', { x: -800, y: -400, width: 2700, height: 2800, fill: verlauf(defs, 'bh', [[0, '#081a33'], [0.6, '#16355f'], [1, '#2d5d9a']]) }, Bs);
  S('rect', { x: -800, y: -400, width: 2700, height: 2800, fill: 'url(#fl-punkte)' }, Bs);
  S('rect', { x: -800, y: GR, width: 2700, height: 900, fill: '#0b2240' }, Bs);
  { const g = S('g', { transform: `translate(540,${GR})` }, Bs);
    S('path', { d: 'M-340 -390 L0 -520 L340 -390 Z', fill: '#e9e4d6' }, g); S('path', { d: 'M0 -520 L340 -390 L0 -390 Z', fill: '#000', opacity: 0.1 }, g);
    S('rect', { x: -340, y: -390, width: 680, height: 36, fill: '#d6cfbd' }, g);
    for (let i = 0; i < 6; i++) { S('rect', { x: -300 + i * 112, y: -354, width: 54, height: 300, fill: '#f5f2e9' }, g); S('rect', { x: -273 + i * 112, y: -354, width: 27, height: 300, fill: '#000', opacity: 0.08 }, g); }
    for (let i = 0; i < 3; i++) S('rect', { x: -350 - i * 18, y: -54 + i * 18, width: 700 + i * 36, height: 18, fill: i % 2 ? '#c9c2b0' : '#d6cfbd' }, g);
    S('rect', { x: -8, y: -640, width: 8, height: 120, fill: '#8f86a3' }, g); S('path', { d: 'M0 -640 L80 -615 L0 -590 Z', fill: F.gelb }, g); }
  const seilB = [S('line', { stroke: '#cfd6e0', 'stroke-width': 5 }, Bs), S('line', { stroke: '#cfd6e0', 'stroke-width': 5 }, Bs)];
  const latB = latte(Bs, 520); const fuB = funken(Bs, { seed: 9 });
  const pfeilB = [380, 700].map((x) => { const g = S('g', {}, Bs); S('path', { d: 'M0 -60 L44 0 L16 0 L16 60 L-16 60 L-16 0 L-44 0 Z', fill: F.gelb }, g); return { g, x }; });
  const herzB = S('g', {}, Bs); S('circle', { r: 62, fill: '#f5f2e9' }, herzB); S('path', { d: 'M0 34 C-50 0 -42 -40 -15 -40 C-5 -40 0 -32 0 -25 C0 -32 5 -40 15 -40 C42 -40 50 0 0 34 Z', fill: '#ff4b6a' }, herzB);
  const plusB = S('g', {}, Bs); S('circle', { r: 62, fill: '#f5f2e9' }, plusB); S('circle', { r: 46, fill: '#2f6fd0' }, plusB); S('rect', { x: -9, y: -28, width: 18, height: 56, rx: 4, fill: '#fff' }, plusB); S('rect', { x: -28, y: -9, width: 56, height: 18, rx: 4, fill: '#fff' }, plusB);

  // Szene E: Rente – Messlatte
  const Es = S('g', {}, svg);
  S('rect', { x: -800, y: -400, width: 2700, height: 2800, fill: verlauf(defs, 'eh', [[0, '#04201e'], [0.6, '#0e4c48'], [1, '#1f8a7a']]) }, Es);
  S('rect', { x: -800, y: -400, width: 2700, height: 2800, fill: 'url(#fl-punkte)' }, Es);
  S('rect', { x: -800, y: GR, width: 2700, height: 900, fill: '#06302c' }, Es);
  const yE = (v) => 1250 - (v - 8000) * 0.6;
  S('rect', { x: 260, y: 600, width: 120, height: 680, rx: 14, fill: '#e9c46a' }, Es); S('rect', { x: 330, y: 600, width: 50, height: 680, rx: 0, fill: '#000', opacity: 0.08 }, Es);
  for (let v = 8000; v <= 9100; v += 50) { const big = v % 250 === 0; S('rect', { x: 260, y: yE(v) - 2, width: big ? 70 : 38, height: 4, fill: '#5a3f12' }, Es); }
  const altE = S('line', { x1: 240, x2: 620, y1: yE(8450), y2: yE(8450), stroke: '#ffffff', 'stroke-width': 5, 'stroke-dasharray': '18 14', opacity: 0.7 }, Es);
  const schE = S('g', {}, Es); S('path', { d: 'M0 0 L60 -40 L300 -40 L300 40 L60 40 Z', fill: F.gelb }, schE); S('rect', { x: 90, y: -16, width: 180, height: 32, rx: 10, fill: F.tinte, opacity: 0.85 }, schE);
  const fuE = funken(Es, { seed: 12 });
  const stapelE = S('g', {}, Es), MZE = []; for (let i = 0; i < 26; i++) { const g = S('g', {}, stapelE); S('ellipse', { cx: 0, cy: 8, rx: 80, ry: 22, fill: '#c48a14' }, g); S('rect', { x: -80, y: -8, width: 160, height: 16, fill: '#e3a923' }, g); S('ellipse', { cx: 0, cy: -8, rx: 80, ry: 22, fill: '#ffd34d' }, g); MZE.push(g); }

  // Szene F: kleine Säule unter der alten Linie
  const Fs = S('g', {}, svg);
  S('rect', { x: -800, y: -400, width: 2700, height: 2800, fill: verlauf(defs, 'fh', [[0, '#14062a'], [0.6, '#33125a'], [1, '#5b2a86']]) }, Fs);
  S('rect', { x: -800, y: -400, width: 2700, height: 2800, fill: 'url(#fl-punkte)' }, Fs);
  S('rect', { x: -800, y: GR, width: 2700, height: 900, fill: '#1e0a36' }, Fs);
  const sF = saeule(Fs, defs, 'f', { lohn: 3600 }); sF.setRot(sF.top - 40);
  const altF = S('line', { x1: SX0 - 60, x2: 980, y1: yv(ALT), y2: yv(ALT), stroke: '#ffffff', 'stroke-width': 5, 'stroke-dasharray': '18 14', opacity: 0.7 }, Fs);
  const latF = latte(Fs); const figF = figur(Fs); tf(figF, 780, GR); const hakF = haken(Fs, 80);
  const randF = S('rect', { x: SX0 - 10, y: yv(3600) - 40, width: SX1 - SX0 + 20, height: GR - yv(3600) + 40, rx: 16, fill: 'none', stroke: F.gruen, 'stroke-width': 12, opacity: 0 }, Fs);

  // Szene G: zwei Abrechnungen + Lupe
  const Gs = S('g', {}, svg);
  S('rect', { x: -800, y: -400, width: 2700, height: 2800, fill: verlauf(defs, 'gh', [[0, '#2b1036'], [0.6, '#6a2440'], [1, '#c4552a']]) }, Gs);
  S('rect', { x: -800, y: -400, width: 2700, height: 2800, fill: 'url(#fl-punkte)' }, Gs);
  S('rect', { x: -800, y: 1300, width: 2700, height: 900, fill: '#5a2418' }, Gs);
  const abD = abrechnung(Gs, '12', 0.82, '#2d5d9a'), abJ = abrechnung(Gs, '1', 0.74, F.rot);
  const lupe = S('g', {}, Gs); S('circle', { r: 92, fill: '#bfe6ff', opacity: 0.25 }, lupe); S('circle', { r: 92, fill: 'none', stroke: '#2a2f3d', 'stroke-width': 18 }, lupe);
  S('rect', { x: 60, y: 60, width: 34, height: 130, rx: 14, fill: '#2a2f3d', transform: 'rotate(-45 77 125)' }, lupe);

  // Szene H: Bitte (Marken-Blau)
  const Hs = S('g', {}, svg);
  S('rect', { x: -500, y: -200, width: 2100, height: 2400, fill: F.marke }, Hs); S('rect', { x: -500, y: -200, width: 2100, height: 2400, fill: 'url(#fl-punkte)' }, Hs);
  S('rect', { x: -500, y: 1240, width: 2100, height: 900, fill: '#123f7c' }, Hs);
  const handy = S('g', { transform: 'translate(300,960)' }, Hs);
  S('rect', { x: -140, y: -260, width: 280, height: 520, rx: 40, fill: '#0b0f1a' }, handy); S('rect', { x: -122, y: -232, width: 244, height: 464, rx: 26, fill: '#1b2f5c' }, handy);
  { const m = abrechnung(handy, '1', 0.7, F.rot); tf(m.g, 0, -40, 0.5); }
  const teil = S('g', { transform: 'translate(0,170)' }, handy); S('circle', { r: 52, fill: F.gelb }, teil); S('path', { d: 'M-20 18 L-20 -6 Q-20 -18 -8 -18 L18 -18 M6 -32 L22 -18 L6 -4', fill: 'none', stroke: F.tinte, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, teil);
  const HAUS = [[760, 760], [820, 1010], [740, 1220]].map(([x, y]) => { const g = S('g', {}, Hs); S('rect', { x: -70, y: -60, width: 140, height: 110, fill: '#f5f2e9' }, g); S('path', { d: 'M-88 -60 L0 -120 L88 -60 Z', fill: F.gelb }, g);
    S('rect', { x: -20, y: -10, width: 40, height: 60, fill: '#1f5fb0' }, g); return { g, x, y }; });
  const PFEIL = HAUS.map(() => S('circle', { r: 16, fill: F.gelb }, Hs));

  const fab = fabrik(svg), fl = flut(svg);
  const blitz = S('rect', { width: 1080, height: 1920, fill: '#fff8e0', opacity: 0 }, svg);

  // ---------- Text (HTML)
  const ov = new Overlay(DATA, { chip: 'Kleingedruckt', folge: 18 });
  const kopf = 'AB JANUAR<br><span class="y">MEHR BEITRÄGE</span>';
  ov.block({ cls: 'hl s', html: kopf, top: 345, tIn: -1, tOut: tB - 0.12 }); ov.block({ cls: 'hl s', html: kopf, top: 345, tIn: tJ + 0.25, tOut: 99 });
  ov.block({ cls: 'hl s', top: 345, tIn: tB + 0.2, tOut: tKr - 0.2, html: 'DIE GRENZE<br><span class="y">STEIGT</span>' });
  ov.block({ cls: 'hl xs', top: 345, tIn: tKr, tOut: tC - 0.12, html: 'KRANKEN- UND<br><span class="y">PFLEGEVERSICHERUNG</span>' });
  const bC1 = ov.block({ cls: 'ro', top: 345, tIn: tC + 0.15, tOut: tJan2 - 0.28, html: '<div class="l">GRENZE KRANKEN + PFLEGE</div><div class="v"><span class="y"><span class="n">0</span> €</span></div><div class="z">BISHER · PRO MONAT</div>' });
  const bC2 = ov.block({ cls: 'ro', top: 345, tIn: tJan2, tOut: tD - 0.12, html: '<div class="l">GRENZE KRANKEN + PFLEGE</div><div class="v"><span class="y"><span class="n">5.812,50</span> €</span></div><div class="z">AB 1. JANUAR 2027</div>' });
  ov.block({ cls: 'ro', top: 345, tIn: t562 - 0.05, tOut: tE - 0.12, html: '<div class="l">ZUSÄTZLICH BEITRAGSPFLICHTIG</div><div class="v"><span class="y">+562,50 €</span></div><div class="z">PRO MONAT · BEI GEHALT AB 6.375 €</div>' });
  const bE = ov.block({ cls: 'ro', top: 345, tIn: tE + 0.15, tOut: tF - 0.12, html: '<div class="l">GRENZE RENTE</div><div class="v"><span class="y"><span class="n">8.450</span> €</span></div><div class="z">AB 1. JANUAR 2027 · PRO MONAT</div>' });
  ov.block({ cls: 'hl s', top: 345, tIn: tF + 0.15, tOut: tNichts - 0.15, html: 'UNTER DER<br><span class="y">ALTEN GRENZE?</span>' });
  ov.block({ cls: 'hl s', top: 345, tIn: tNichts, tOut: tG - 0.12, html: 'ÄNDERT SICH<br><span class="y">NICHTS</span>' });
  ov.block({ cls: 'hl s', top: 345, tIn: tG + 0.15, tOut: tJanA - 0.2, html: 'DER <span class="y">TRICK</span>:' });
  ov.block({ cls: 'hl s', top: 345, tIn: tJanA, tOut: tH - 0.12, html: 'JANUAR NEBEN<br><span class="y">DEZEMBER</span>' });
  ov.block({ cls: 'hl s', top: 345, tIn: tH + 0.15, tOut: tI - 0.12, html: 'CREW, SCHICKT DAS<br><span class="y">WEITER</span>' });
  ov.block({ top: 335, tIn: tI + 0.2, tOut: tJ - 0.1, html: 'MEHR <span class="y">FAKTEN</span>' });
  ov.block({ cls: 'hl xs', top: 478, tIn: tI + 0.34, tOut: tJ - 0.1, html: 'FRISCH AUS DER FABRIK' });
  const AN = {}, an = (n) => (AN[n] = anker2d(-500, -500));
  ov.tag({ html: 'BEITRAGSPFLICHTIG', cls: 'red', anchor: an('rot'), off: [0, 0], tIn: tBish + 0.3, tOut: tJan2 - 0.1 });
  ov.tag({ html: 'NEUE GRENZE', cls: 'yel', anchor: an('neu'), off: [0, -70], tIn: t6375 + 0.6, tOut: tD - 0.1 });
  ov.tag({ html: 'ALTE GRENZE', cls: 'dark', anchor: an('alt'), off: [0, 60], tIn: t6375 + 0.6, tOut: tD - 0.1 });
  ov.tag({ html: 'BEISPIEL: 7.000 € BRUTTO', cls: 'dark', anchor: an('bsp'), off: [0, 0], tIn: tKost, tOut: tE - 0.1 });
  ov.tag({ html: 'ALTE GRENZE', cls: 'dark', anchor: an('altF'), off: [0, 60], tIn: tAlt, tOut: tG - 0.1 });
  ov.tag({ html: 'NETTO', cls: 'yel', anchor: an('netto'), off: [0, 110], tIn: tDez + 0.3, tOut: tH - 0.1 });
  const T = { nC1: bC1.el.querySelector('.n'), nC2: bC2.el.querySelector('.n'), nE: bE.el.querySelector('.n') };

  return { As, sA, altL, kasA, stA, latA, fuA, kalA, Bs, seilB, latB, fuB, pfeilB, herzB, plusB, Es, yE, altE, schE, fuE, MZE,
    Fs, sF, altF, latF, hakF, randF, Gs, abD, abJ, lupe, Hs, teil, HAUS, PFEIL, fab, fl, blitz, ov, AN, T, sounds: SOUNDS };
}

function frame(t, c) {
  const s = szene(t), tau = t >= tJ ? t - DUR : t, A = c.AN;
  zeig(c.As, s === 'A' || s === 'C' || s === 'D'); zeig(c.Bs, s === 'B'); zeig(c.Es, s === 'E'); zeig(c.Fs, s === 'F'); zeig(c.Gs, s === 'G'); zeig(c.Hs, s === 'H');
  zeig(c.fab.g, s === 'I'); if (s === 'I') c.fab.update(t);
  let bl = 0;
  const set = (n, p) => { A[n].x = p[0]; A[n].y = p[1]; };

  if (s === 'A' || s === 'C' || s === 'D') {
    let K, v, kal = 0, strAn = 0.35, ys = yv(NEU), ye = GR - 20, tempo = 1, mv = -9;
    if (s === 'A') { K = kam(KA, tau); mv = tMehr; v = lerp(ALT, NEU, eo3(pr(tau, tMehr, 0.5))); kal = back(pr(tau, tJan, 0.35), 1.6); strAn = tau >= tBei ? 1 : 0.35; tempo = tau >= tBei ? 1.5 : 1; ys = yv(v);
      zeig(c.altL, false); }
    if (s === 'C') { K = kam(KC, t); mv = t6375; v = lerp(ALT, NEU, eo3(pr(t, t6375, 0.9))); kal = back(pr(t, tJan2, 0.35), 1.6) * (1 - eo3(pr(t, t6375 + 0.4, 0.3))); ys = yv(v); zeig(c.altL, t >= t6375); }
    if (s === 'D') { K = kam(KD, t); v = NEU; kal = 0; zeig(c.altL, true);
      if (t >= tKost) { strAn = 1; tempo = 1.6; ys = yv(NEU); ye = yv(ALT); } else { ys = yv(NEU); } }
    K = atmen(K, t); setze(c.As, K);
    const yl = yv(v); c.sA.setRot(yl); tf(c.latA, (SX0 + SX1) / 2, yl);
    c.fuA(s === 'A' ? tau : t, mv + 0.1, SX1 + 10, yl, 0.8);
    const gl = s === 'D' ? clamp(pr(t, t562, 0.25)) * (0.55 + 0.25 * Math.sin(t * 10)) : 0;
    c.sA.glut.setAttribute('y', yv(NEU).toFixed(1)); c.sA.glut.setAttribute('height', (yv(ALT) - yv(NEU)).toFixed(1)); c.sA.glut.setAttribute('opacity', gl.toFixed(3));
    if (s === 'D') bl = t >= t562 ? 0.4 * (1 - pr(t, t562, 0.22)) : 0;
    c.stA(t, strAn, ys, ye, tempo);
    zeig(c.kalA, kal > 0.001); tf(c.kalA, 790, 800, Math.max(0.001, kal), -6);
    tf(c.kasA, 820, 1170, 1 + 0.06 * puls(t, tBei + 0.4, 0.4) + 0.06 * puls(t, tKost + 0.5, 0.4));
    if (s === 'C') { c.T.nC1.textContent = fmt(ALT * eo3(pr(t, t5812 - 0.1, 0.8)), true); c.T.nC2.textContent = t < t6375 ? '5.812,50' : fmt(lerp(ALT, NEU, eo3(pr(t, t6375, 0.9))), true).replace(',00', ''); }
    set('rot', schirm(K, (SX0 + SX1) / 2, (yl + GR) / 2 - 60)); set('neu', schirm(K, SX1 + 160, yv(NEU))); set('alt', schirm(K, SX1 + 160, yv(ALT))); set('bsp', schirm(K, (SX0 + SX1) / 2, yv(LOHN) + 230));
  }
  if (s === 'B') {
    const K = atmen(kam(KB, t), t); setze(c.Bs, K);
    const y = lerp(820, 650, eo3(pr(t, tGr, 0.8)));
    tf(c.latB, 540, y); c.seilB.forEach((l, i) => { const x = i ? 780 : 300; l.setAttribute('x1', x); l.setAttribute('x2', x); l.setAttribute('y1', 260); l.setAttribute('y2', y - 14); });
    c.fuB(t, tGr + 0.1, 540, y, 0.8);
    c.pfeilB.forEach((p, i) => { const k = pr(t, tGr + 0.1 * i, 0.4); zeig(p.g, k > 0 && t < tKr); tf(p.g, p.x, lerp(860, 760, eo3(k)) - 30 * Math.sin(t * 5), 0.8); });
    const hk = back(pr(t, tKr, 0.35), 1.6), pk = back(pr(t, tPfl, 0.35), 1.6);
    zeig(c.herzB, t >= tKr); tf(c.herzB, 420, y - 90, Math.max(0.001, hk)); zeig(c.plusB, t >= tPfl); tf(c.plusB, 660, y - 90, Math.max(0.001, pk));
  }
  if (s === 'E') {
    const K = atmen(kam(KE, t), t); setze(c.Es, K);
    const k = eo3(pr(t, t8850, 0.8)), y = c.yE(lerp(8450, 8850, k));
    tf(c.schE, 380, y, 1);
    c.fuE(t, t8850 + 0.1, 400, y, 0.8);
    const n = Math.round(lerp(8, 12, eo3(pr(t, tRente, 0.6))) + 8 * k);
    c.MZE.forEach((m, i) => { zeig(m, i < n); tf(m, 780, GR - 30 - i * 26); });
    c.T.nE.textContent = fmt(lerp(8450, 8850, eo3(pr(t, t8850, 0.8))));
    zeig(c.altE, t >= t8850 + 0.3);
  }
  if (s === 'F') {
    const K = atmen(kam(KF, t), t); setze(c.Fs, K);
    const v = lerp(ALT, NEU + 900, eo3(pr(t, tNichts, 0.7))), yl = yv(v);
    tf(c.latF, (SX0 + SX1) / 2, yl);
    zeig(c.altF, t >= tAlt); c.altF.setAttribute('opacity', (0.7 * clamp((t - tAlt) / 0.3)).toFixed(2));
    const hk = back(pr(t, tNichts + 0.15, 0.4), 1.6); zeig(c.hakF, t >= tNichts + 0.15); tf(c.hakF, 780, 820, Math.max(0.001, hk));
    c.randF.setAttribute('opacity', (0.9 * clamp(pr(t, tNichts + 0.15, 0.3))).toFixed(2));
    set('altF', schirm(K, SX1 + 220, yv(ALT)));
  }
  if (s === 'G') {
    const K = atmen(kam(KG, t), t); setze(c.Gs, K);
    tf(c.abD.g, 290, 960, 1, -3);
    const jk = eo3(pr(t, tJanA, 0.6)); zeig(c.abJ.g, t >= tJanA - 0.05); tf(c.abJ.g, lerp(1300, 780, jk), 960, 1, lerp(12, 3, jk));
    const lk = eio(pr(t, tDez, 0.7)); zeig(c.lupe, t >= tNeben); tf(c.lupe, lerp(200, 790, lk), 1157 + (t < tDez ? lerp(200, 0, eo3(pr(t, tNeben, 0.4))) : 0), 1);
    const hl = clamp(pr(t, tDez + 0.3, 0.3)); [c.abD, c.abJ].forEach((a) => a.nb.setAttribute('fill', hl > 0.5 ? '#ffb000' : F.gelb));
    set('netto', schirm(K, 540, 1157));
  }
  if (s === 'H') {
    const K = atmen(kam(KH, t), t); setze(c.Hs, K);
    tf(c.teil, 0, 170, 1 + 0.12 * puls(t, tJem - 0.1, 0.4));
    c.HAUS.forEach((h, i) => { const kk = back(pr(t, tJem + 0.15 * i + 0.25, 0.35), 1.5); zeig(h.g, t >= tJem + 0.15 * i + 0.25); tf(h.g, h.x, h.y, 1.4 * Math.max(0.001, kk) * (1 + 0.06 * puls(t, tGut, 0.4))); });
    c.PFEIL.forEach((p, i) => { const u = pr(t, tJem + 0.15 * i - 0.1, 0.35); zeig(p, u > 0 && u < 1); const [x0, y0] = [300, 1130], h = c.HAUS[i]; p.setAttribute('cx', lerp(x0, h.x, eio(u)).toFixed(1)); p.setAttribute('cy', (lerp(y0, h.y, eio(u)) - 120 * Math.sin(Math.PI * u)).toFixed(1)); });
  }

  c.blitz.setAttribute('opacity', bl.toFixed(3)); zeig(c.blitz, bl > 0.002);
  let fk = 0, ff = FLUTEN[0]; for (const f of FLUTEN) { const k = (t - (f[0] - 0.2)) / 0.4; if (k > 0 && k < 1) { fk = k; ff = f; } }
  c.fl(fk, ff[1], ff[2]);
  c.ov.update(t, null, KAM2D);
}

boot({ DUR, build, frame });
