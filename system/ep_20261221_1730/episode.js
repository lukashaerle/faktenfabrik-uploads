// EPISODE (STIL FLACH, Nachtlauf 21.12.2026 17:30) – Kurz erklärt: „Warum gibt es fast nie weiße Weihnachten?“
// Quellen: wetter.net „Weiße Weihnachten im Flachland: Chance meist nur bis 20 Prozent“ (26.11.2026, DWD-Auswertung 1991–2020: weiß = an allen drei
//   Tagen 24.–26.12. mindestens 1 cm Schnee; weite Teile höchstens 20 %, Norddeutsches Tiefland/Flussniederungen bis 10 %, Mittelgebirge 20–50 %,
//   Gipfel Bayerischer Wald/Alpen 90–100 %; gegenüber 1961–1990 in tiefen und mittleren Lagen 10–20 Prozentpunkte weniger; zuletzt 2010 in vielen Teilen weiß).
//   DWD, Thema des Tages 10.12.2020 (A. Leyser, gespiegelt bei wetterdienst.de): Weihnachtstauwetter = einer der verlässlichsten Witterungsregelfälle,
//   milde Atlantikluft von Westen, Regen zehrt den Schnee auf. DWD-Pressemitteilung 08.12.2021 „Der Klimawandel vertreibt weiße Weihnachten aus Deutschland“.
// PLAN (eine Handlung pro Absatz, Bewegung startet auf dem Wort). 21. = ungerader Tag -> 17:30 OHNE Kaltstart (K8).
//  1 Hook      A · Weihnachtsdorf bei Nacht, Schnee fällt; „höchstens“: fünf Jahres-Kacheln fallen ein, vier Regen, „5.“: die fünfte wird weiß.
//  2 Frage     B · Grauer Regentag, Schneemann schmilzt zur Pfütze, Figur hebt die Arme; „weiße“: nah, die Möhre fällt.
//  3 Erstens   C · Wetterradar dreht sich · „drei“: drei Kalenderblätter 24/25/26 fallen ein, Schneehauben wachsen · „Zentimeter“: Lineal, Schnee steigt auf 1.
//  4 Norden    D · Flache Küste im Regen · „10.“: zehn Kacheln, nur eine weiß · „Alpengipfeln“: Schwenk auf verschneite Gipfel, neun werden weiß.
//  5 Wärmer    E · Thermometer steigt, Schneemann sackt · „Chancen“: zwei Balken 1961–1990 / 1991–2020, der zweite sackt ab · „20“: große Zahl −20.
//  6 Tauwetter F · Abreißkalender 20→24 vor verschneitem Dorf · „Weihnachtstauwetter“: Thermometer schießt hoch, Dachschnee rutscht, es tropft (Wow 1).
//  7 Atlantik  G · Meer links, warme Luftpfeile und Wolke ziehen über das Land · „Regen“: Schneedecke wird weggeregnet, Spritzer (Wow 2).
//  8 2010      H · Jahreszähler rast von 2025 zurück, Dorf versinkt im Schnee · „2010“: gelber Stempel, Funken (Wow 3).
//  9 Bitte     I · Marken-Blau: Figur am Fenster, Sprechblasen mit Flocke/Tropfen ploppen · „Schreib’s“: Blasen pulsen.
// 10 Loop      A (tau = t − DUR).
import { boot } from '../stil3d/core/boot.js';
import { Overlay } from '../stil3d/core/overlay.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { clamp, lerp, pr, sstep, eo3, eio, back, mulberry32 } from '../stil3d/core/util.js';
import { S, F, buehne2d, KAM2D, anker2d, flut, huegel, berge } from '../flach/flach.js';
import { mod, puls, zeig, tf, op, verlauf, mensch, reihe, haus, funken, kristall, flocken, thermometer, tropfen, radar, wolke } from '../flach/objekte.js';
import { kalenderblatt } from '../flach/handy.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);

// ---------- Zeitplan
const tB = absatz(2) - 0.06, tC = absatz(3) - 0.06, tD = absatz(4) - 0.06, tE = absatz(5) - 0.06, tF = absatz(6) - 0.06, tG = absatz(7) - 0.06, tH = absatz(8) - 0.06, tI = absatz(9) - 0.06, tJ = absatz(10) - 0.06;
const tHoe = wt('höchstens'), t5 = wt('5'), tJahr = wt('Jahr', 1);
const tNie = wt('nie'), tWei = wt('weiße', 0, { ab: 4 }), tWeih = wt('Weihnachten', 1);
const tWD = wt('Wetterdienst'), tStr = wt('streng'), tDrei = wt('drei'), tTage = wt('Tage'), tLang = wt('lang'), tMind = wt('mindestens'), tZent = wt('Zentimeter'), tSchnee = wt('Schnee');
const tNord = wt('Norden'), t10 = wt('10'), tAlp = wt('Alpengipfeln'), tImm = wt('immer');
const tZw = wt('Zweitens'), tWaer = wt('wärmer'), tCh = wt('Chancen'), tSank = wt('sanken'), t20 = wt('20');
const tFest = wt('Fest'), tTau = wt('Weihnachtstauwetter');
const tAtl = wt('Atlantikluft'), tStroe = wt('strömt'), tReg = wt('Regen'), tFri = wt('frisst');
const tZul = wt('Zuletzt'), t2010 = wt('2010');
const tWann = wt('Wann'), tDu = wt('du', 1), tSchr = wt('Schreib'), tKomm = wt('Kommentare');
const cA = tHoe - 0.06, cB = tWei - 0.06, cC1 = tWD - 0.06, cC2 = tDrei - 0.06, cC3 = tZent - 0.08, cD1 = t10 - 0.06, cD2 = tAlp - 0.06;
const cE1 = tWaer - 0.06, cE2 = tCh - 0.06, cE3 = t20 - 0.06, cF = tTau - 0.06, cG = tReg - 0.06, cH = t2010 - 0.06, cI = tSchr - 0.06;
const GR = [['A', -9], ['B', tB], ['C1', tC], ['C2', cC2], ['C3', cC3], ['D', tD], ['E1', tE], ['E2', cE2], ['F1', tF], ['F2', cF], ['G1', tG], ['G2', cG], ['H', tH], ['I', tI], ['A', tJ]];
const szene = (t) => { let s = 'A'; for (const [n, a] of GR) if (t >= a) s = n; return s; };
const FLUTEN = [[tB, '#4d5b6e', F.gelb], [tC, '#0f5a56', F.gelb], [tD, '#1f5f9a', F.gelb], [tE, '#a8461f', F.gelb], [tF, '#5b2a86', F.gelb], [tG, '#0f6a86', F.gelb], [tH, '#2c3f7a', F.gelb], [tI, F.marke, F.gelb], [tJ, '#3a2a72', F.gelb]];
window.__ffSchnitte = [cA, tB, cB, tC, cC1, cC2, cC3, tD, cD1, cD2, tE, cE1, cE2, cE3, tF, cF, tG, cG, tH, cH, tI, cI, tJ];

// ---------- Töne
const SOUNDS = [], ton = (t, art, g = 0.6) => SOUNDS.push([+t.toFixed(3), art, g]);
ton(0.05, 'ding', 0.3); for (let i = 0; i < 5; i++) ton(cA + 0.05 + i * 0.16, 'pop', 0.45); ton(t5 + 0.05, 'ding', 0.5);
FLUTEN.forEach(([t]) => ton(t - 0.12, 'whoosh', 0.5));
ton(tNie, 'hit', 0.35); ton(cB, 'swipe', 0.4); ton(tWeih + 0.2, 'pop', 0.45);
ton(cC1, 'swipe', 0.4); for (let i = 0; i < 5; i++) ton(tWD + 0.1 + i * 0.14, 'tick', 0.35); ton(tStr, 'hit', 0.4);
ton(tDrei, 'pop', 0.5); ton(tTage, 'pop', 0.5); ton(tLang, 'pop', 0.5); ton(tMind + 0.1, 'swipe', 0.35); ton(cC3, 'swipe', 0.4); for (let i = 0; i < 6; i++) ton(tZent + i * 0.08, 'tick', 0.36); ton(tSchnee + 0.05, 'ding', 0.5);
ton(tNord, 'swipe', 0.35); for (let i = 0; i < 10; i++) ton(cD1 + 0.05 + i * 0.05, 'pop', 0.3); ton(tJahr + 0.1, 'ding', 0.35); ton(cD2, 'swipe', 0.45); for (let i = 0; i < 9; i++) ton(tAlp + 0.3 + i * 0.07, 'tick', 0.35); ton(tImm, 'ding', 0.45);
for (let i = 0; i < 6; i++) ton(tZw + 0.2 + i * 0.12, 'tick', 0.36); ton(cE2, 'pop', 0.5); ton(tSank + 0.05, 'swipe', 0.45); ton(cE3, 'hit', 0.5);
for (let i = 0; i < 4; i++) ton(tF + 0.25 + i * 0.4, 'swipe', 0.35); ton(tTau + 0.4, 'hit', 0.4); for (let i = 0; i < 5; i++) ton(tTau + 0.7 + i * 0.18, 'pop', 0.3);
ton(tAtl, 'swipe', 0.4); ton(tStroe, 'whoosh', 0.4); ton(cG, 'hit', 0.4); for (let i = 0; i < 8; i++) ton(tReg + 0.25 + i * 0.16, 'pop', 0.28);
for (let i = 0; i < 12; i++) ton(tZul + 0.1 + i * 0.13, 'tick', 0.36); ton(t2010 - 0.2, 'whoosh', 0.55); ton(t2010 + 0.1, 'thud', 0.9);
ton(tWann, 'pop', 0.45); ton(tDu, 'pop', 0.45); ton(tSchr, 'pop', 0.5); ton(tKomm, 'pop', 0.5);

const CSS = `
.zahl .u { font: 600 30px/34px "FF Plex Mono"; letter-spacing: 4px; color: rgba(245,242,233,.94); text-shadow: 0 2px 10px rgba(0,0,0,.7); margin-top: 6px; }
.zahl .n { font: 900 150px/156px "FF Inter Display"; color: #ffd33d; letter-spacing: -2px; text-shadow: 0 6px 24px rgba(0,0,0,.55); }
.hook .k { font-size: 70px; line-height: 80px; }
`;

// ---------- Kamera: Schlüssel [t, cx, cy, z, dauer]
function kam(keys) { return (t) => { let c = { cx: keys[0][1], cy: keys[0][2], z: keys[0][3] };
  for (let i = 1; i < keys.length; i++) { const k = sstep(0, 1, pr(t, keys[i][0], keys[i][4] || 0.45)); if (k <= 0) break; c = { cx: lerp(c.cx, keys[i][1], k), cy: lerp(c.cy, keys[i][2], k), z: Math.exp(lerp(Math.log(c.z), Math.log(keys[i][3]), k)) }; }
  c.z *= 1 + 0.01 * Math.sin(t * 0.7); return c; }; }
const setzK = (g, c) => g.setAttribute('transform', `translate(${(540 - c.cx * c.z).toFixed(2)},${(960 - c.cy * c.z).toFixed(2)}) scale(${c.z.toFixed(5)})`);
const schirm = (c, x, y) => [(x - c.cx) * c.z + 540, (y - c.cy) * c.z + 960];
const KA = kam([[-9, 540, 980, 1.0], [cA, 540, 960, 1.06, 0.5]]);
const KB = kam([[tB, 470, 960, 1.0], [cB, 640, 1050, 1.35, 0.5]]);
const KC1 = kam([[tC, 540, 940, 0.92], [cC1, 540, 930, 1.08, 0.6]]), KC2 = kam([[tC, 540, 960, 1.0], [tMind, 540, 950, 1.05, 0.6]]), KC3 = kam([[tC, 540, 1000, 1.08], [tSchnee, 540, 980, 1.0, 0.5]]);
const KD = kam([[tD, 420, 980, 1.0], [cD1, 520, 960, 0.95, 0.5], [cD2, 1560, 940, 1.0, 0.6]]);
const KE1 = kam([[tE, 540, 960, 1.08], [cE1, 540, 950, 1.0, 0.5]]), KE2 = kam([[tE, 540, 960, 0.96], [cE3, 540, 980, 1.04, 0.5]]);
const KF1 = kam([[tF, 540, 960, 1.0], [tFest, 540, 950, 1.06, 0.5]]), KF2 = kam([[tF, 620, 900, 1.12], [tTau + 0.6, 540, 960, 1.0, 0.9]]);
const KG1 = kam([[tG, 540, 960, 1.0], [tStroe, 620, 960, 1.05, 0.8]]), KG2 = kam([[tG, 540, 1040, 1.15], [tFri, 540, 1000, 1.05, 0.8]]);
const KH = kam([[tH, 540, 960, 1.0], [cH, 540, 950, 1.08, 0.4]]);
const KI = kam([[tI, 540, 960, 1.0], [cI, 540, 980, 1.05, 0.5]]);

// ---------- eigene Gegenstände
const schneeBoden = (p, y, farben) => farben.map((f, i) => S('path', { d: `M -900 ${y + i * 95} Q -450 ${y - 34 + i * 95} 0 ${y + 4 + i * 95} T 900 ${y - 4 + i * 95} T 1900 ${y + i * 95} L 1900 2700 L -900 2700 Z`, fill: f }, p));
function sterne(p, n, seed, y1 = 800) { const r = mulberry32(seed), g = S('g', {}, p); for (let i = 0; i < n; i++) S('circle', { cx: (-300 + r() * 1700).toFixed(0), cy: (-100 + r() * y1).toFixed(0), r: (1.6 + 2.4 * r()).toFixed(1), fill: '#fff', opacity: (0.3 + 0.6 * r()).toFixed(2) }, g); return g; }
// Regen: schräge Striche. update(t, menge)
function regen(p, { n = 70, x0 = -200, y0 = 300, w = 1500, h = 1100, seed = 3, farbe = '#a9cff5', v = [900, 1300], len = [34, 60] } = {}) {
  const r = mulberry32(seed), g = S('g', { stroke: farbe, 'stroke-linecap': 'round' }, p), P = [];
  for (let i = 0; i < n; i++) { const l = lerp(len[0], len[1], r()); P.push({ e: S('path', { d: `M 0 0 l ${(-l * 0.25).toFixed(1)} ${l.toFixed(1)}`, 'stroke-width': (3 + 3 * r()).toFixed(1) }, g), bx: r() * w, by: r() * h, v: lerp(v[0], v[1], r()), o: 0.4 + 0.5 * r() }); }
  return { g, update(t, menge = 1) { P.forEach((q, i) => { if (i >= menge * n) { q.e.style.display = 'none'; return; } q.e.style.display = ''; const y = y0 + mod(q.by + q.v * t, h), x = x0 + mod(q.bx - q.v * 0.25 * t, w); q.e.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})`); q.e.setAttribute('opacity', q.o.toFixed(2)); }); } };
}
// Jahres-Kachel: Regen- oder Schnee-Symbol. set(x, y, s, weiss 0..1) – dreht sich beim Umschlagen
function kachel(p, a = 130) {
  const g = S('g', {}, p), d = S('g', {}, g); S('rect', { x: -a / 2 + 6, y: -a / 2 + 9, width: a, height: a, rx: a * 0.2, fill: '#000', opacity: 0.28 }, d);
  const bg = S('rect', { x: -a / 2, y: -a / 2, width: a, height: a, rx: a * 0.2 }, d);
  const rg = S('g', {}, d); const tr = tropfen(rg, '#5fb0ff'); tf(tr, 0, 6, a / 200);
  const sg = S('g', {}, d); const kr = kristall(sg, { w: 26, innen: '#7cc4f0', farbe: '#2b6cb0' }); kr.set(0, 0, a / 760);
  return { g, set(x, y, s, w) { tf(g, x, y, s); const q = clamp(w), fl = Math.max(0.03, Math.abs(Math.cos(Math.PI * q))); bg.setAttribute('fill', q > 0.5 ? '#f4f9ff' : '#2b3b5c'); d.setAttribute('transform', `scale(${fl.toFixed(3)},1)`); zeig(rg, q <= 0.5); zeig(sg, q > 0.5); } };
}
// Schneemann. set(x, y, s, schmelz 0..1, möhre fällt 0..1)
function schneemann(p) {
  const g = S('g', {}, p), pf = S('ellipse', { cx: 0, cy: 4, rx: 90, ry: 16, fill: '#7fa6c8', opacity: 0.75 }, g), k = S('g', {}, g);
  S('circle', { cx: 0, cy: -120, r: 125, fill: '#eef4fa' }, k); S('circle', { cx: 0, cy: -320, r: 92, fill: '#f6f9fc' }, k); S('circle', { cx: 0, cy: -470, r: 66, fill: '#ffffff' }, k);
  S('path', { d: 'M 40 -200 A 125 125 0 0 1 -20 3 A 130 130 0 0 0 40 -200 Z', fill: '#c9d7e6', opacity: 0.7 }, k);
  for (const y of [-350, -300, -250]) S('circle', { cx: 0, cy: y, r: 10, fill: '#26304a' }, k); for (const x of [-22, 22]) S('circle', { cx: x, cy: -485, r: 9, fill: '#26304a' }, k);
  S('rect', { x: -70, y: -552, width: 140, height: 18, rx: 6, fill: '#26304a' }, k); S('rect', { x: -48, y: -640, width: 96, height: 96, rx: 8, fill: '#26304a' }, k); S('rect', { x: -48, y: -572, width: 96, height: 16, fill: F.rot }, k);
  const n = S('path', { d: 'M 0 -8 L 70 0 L 0 8 Z', fill: '#ff8a2e' }, g);
  return { g, set(x, y, s, m, nk = 0) { tf(g, x, y, s); const q = clamp(m); k.setAttribute('transform', `scale(${(1 + 0.45 * q).toFixed(3)},${(1 - 0.78 * q).toFixed(3)})`); pf.setAttribute('rx', (90 + 170 * q).toFixed(1)); pf.setAttribute('ry', (16 + 16 * q).toFixed(1));
    const ny = lerp(-470 * (1 - 0.78 * q), -10, eo3(clamp(nk))); n.setAttribute('transform', `translate(10,${ny.toFixed(1)}) rotate(${(70 * clamp(nk)).toFixed(1)})`); } };
}
// Lineal (gelb), 1 Einheit = 200 px, Ursprung = Fuß
function lineal(p) { const g = S('g', {}, p); S('rect', { x: -52, y: -520, width: 104, height: 540, rx: 14, fill: '#000', opacity: 0.25, transform: 'translate(10,10)' }, g); S('rect', { x: -52, y: -520, width: 104, height: 540, rx: 14, fill: F.gelb }, g);
  for (let i = 0; i <= 33; i++) { const y = -i * 15; S('rect', { x: -52, y: y - 3, width: i % 10 === 0 ? 56 : i % 5 === 0 ? 38 : 22, height: 6, fill: F.tinte }, g); }
  for (const z of [1, 2, 3]) S('text', { x: 30, y: -z * 150 + 22, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 64, fill: F.tinte }, g, String(z)); return g; }
const haken = (p) => { const g = S('g', {}, p); S('circle', { r: 56, fill: F.gruen }, g); S('path', { d: 'M -26 2 L -6 22 L 28 -20', fill: 'none', stroke: '#fff', 'stroke-width': 16, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g); return g; };
const pfeil = (p, farbe = F.rot) => { const g = S('g', {}, p); S('path', { d: 'M -26 -90 L 26 -90 L 26 0 L 62 0 L 0 70 L -62 0 L -26 0 Z', fill: farbe }, g); return g; };
const warmPfeil = (p) => { const g = S('g', {}, p); S('path', { d: 'M -120 -22 L 60 -22 L 60 -54 L 130 0 L 60 54 L 60 22 L -120 22 Z', fill: '#ff9a3d' }, g); S('path', { d: 'M -120 -22 L 60 -22 L 60 -54 L 80 -38 L 80 -8 L -120 -8 Z', fill: '#ffc27a' }, g); return g; };
function dachSchnee(p) { return S('path', { d: 'M -448 -444 L -100 -712 L 248 -444 Q 230 -410 200 -432 L -100 -668 L -400 -432 Q -430 -410 -448 -444 Z', fill: '#ffffff' }, p); }

async function build() {
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const { svg, defs } = buehne2d({}); const Z = {}, c = { Z };
  const welt = (id, stops) => { const root = S('g', {}, svg); S('rect', { width: 1080, height: 1920, fill: verlauf(defs, 'h' + id, stops) }, root); S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, root); Z[id] = { root, w: S('g', {}, root) }; return Z[id].w; };

  // A – Weihnachtsdorf bei Nacht
  const A = welt('A', [[0, '#0d1036'], [0.45, '#2a2a6e'], [0.75, '#6a4a9a'], [1, '#c98ab0']]);
  sterne(A, 70, 4); S('circle', { cx: 960, cy: 660, r: 46, fill: '#fff4d6' }, A); S('circle', { cx: 960, cy: 660, r: 84, fill: '#fff4d6', opacity: 0.15 }, A);
  huegel(A, { x0: -400, x1: 1600, y: 1230, farbe: '#4a3d80', hoehe: [90, 190], breite: [400, 700] }); reihe(A, { x0: -300, x1: 1500, y: 1236, h: [190, 330], farbe: '#2a2860', kappe: '#e4dcf4', seed: 12 });
  for (const [x, y] of [[140, 1252], [1000, 1262]]) { const hh = S('g', { transform: `translate(${x},${y}) scale(0.5)` }, A); haus(hh); dachSchnee(hh); }
  schneeBoden(A, 1250, ['#f4f1fb', '#dcd6ee', '#bdb4dc']);
  const hA = S('g', { transform: 'translate(600,1262) scale(0.86)' }, A); haus(hA); dachSchnee(hA);
  c.flA = flocken(A, { n: 60, x0: -100, y0: 420, w: 1300, h: 1100, seed: 8, r: [9, 22], v: [70, 140] });
  c.kaA = Array.from({ length: 5 }, () => kachel(A, 150)); c.fuA = funken(A, { n: 20, seed: 5, farben: ['#ffffff', '#bfe6ff', F.gelb] });

  // B – grauer Regentag, Schneemann schmilzt
  const B = welt('B', [[0, '#2e3a4c'], [0.6, '#5d6f86'], [1, '#8a9bb0']]);
  huegel(B, { x0: -400, x1: 1700, y: 1220, farbe: '#4f6b5a', hoehe: [70, 150], breite: [400, 700] }); reihe(B, { x0: -300, x1: 1500, y: 1226, h: [180, 300], farbe: '#2f4a3e', kappe: null, seed: 5 });
  S('rect', { x: -900, y: 1226, width: 2900, height: 1500, fill: '#5f8a5a' }, B); S('rect', { x: -900, y: 1226, width: 2900, height: 14, fill: '#79a36f' }, B);
  for (const [x, w] of [[120, 150], [980, 130]]) S('ellipse', { cx: x, cy: 1300, rx: w, ry: 16, fill: '#7f98b4', opacity: 0.7 }, B);
  const hB = S('g', { transform: 'translate(210,1236) scale(0.6)' }, B); haus(hB);
  c.smB = schneemann(B); c.mB = mensch(B, { mantel: '#19a7a0', akzent: F.gelb }); c.reB = regen(B, { n: 90, seed: 7 });

  // C1 – Wetterradar
  const C1 = welt('C1', [[0, '#031a1c'], [1, '#0f5a56']]); S('circle', { cx: 540, cy: 900, r: 440, fill: '#2fc27b', opacity: 0.07 }, C1); c.raC = radar(C1, 320);
  S('path', { d: 'M 470 1290 L 610 1290 L 590 1230 L 490 1230 Z', fill: '#f5f2e9' }, C1); S('rect', { x: 360, y: 1282, width: 360, height: 26, rx: 13, fill: '#f5f2e9' }, C1);
  // C2 – drei Kalenderblätter
  const C2 = welt('C2', [[0, '#071a33'], [0.6, '#0f3f6a'], [1, '#2a6fa8']]); c.flC2 = flocken(C2, { n: 40, x0: -100, y0: 420, w: 1300, h: 1000, seed: 18, r: [8, 18], v: [60, 120] });
  S('rect', { x: -900, y: 1250, width: 2900, height: 1500, fill: '#cfe2f4' }, C2);
  c.kC = ['24', '25', '26'].map((z) => { const k = kalenderblatt(C2, { kopf: '#e0382c' }); k.blatt(z, z, 0); const hb = S('path', { d: 'M -250 -262 Q -250 -330 -180 -330 L 180 -330 Q 250 -330 250 -262 L 250 -250 L -250 -250 Z', fill: '#ffffff' }, k.g); return { k, hb }; });
  c.haC2 = [0, 1, 2].map(() => haken(C2));
  // C3 – Lineal im Schnee
  const C3 = welt('C3', [[0, '#0b2547'], [0.6, '#2f6aa8'], [1, '#8fc0e8']]); c.flC3 = flocken(C3, { n: 46, x0: -100, y0: 420, w: 1300, h: 1000, seed: 28, r: [10, 22], v: [90, 160] });
  S('rect', { x: -900, y: 1250, width: 2900, height: 1500, fill: '#3d5f3a' }, C3); c.liC = lineal(C3); tf(c.liC, 540, 1250, 1);
  c.snC = S('path', { fill: '#ffffff' }, C3); c.snC2 = S('path', { fill: '#dbeaf7' }, C3); c.haC3 = haken(C3);

  // D – Küste im Norden … Alpengipfel (breite Welt)
  const D = welt('D', [[0, '#0e2a52'], [0.6, '#3a6fa8'], [1, '#9cc4e6']]);
  S('rect', { x: -900, y: 1150, width: 1300, height: 1700, fill: '#1f5f9a' }, D); for (let i = 0; i < 6; i++) S('path', { d: `M ${-800 + i * 30} ${1180 + i * 40} q 60 -20 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0`, fill: 'none', stroke: '#7fc4f0', 'stroke-width': 6, opacity: 0.6 }, D);
  S('path', { d: 'M 400 1150 Q 420 1120 520 1120 L 1100 1120 L 1100 2800 L 400 2800 Z', fill: '#6e9a5a' }, D); S('rect', { x: 1100, y: 1120, width: 1900, height: 1700, fill: '#5f8a4a' }, D);
  for (const x of [640, 820, 1000]) { const hh = S('g', { transform: `translate(${x},1124) scale(0.36)` }, D); haus(hh); }
  const lt = S('g', { transform: 'translate(470,1124)' }, D); S('path', { d: 'M -30 0 L -20 -300 L 20 -300 L 30 0 Z', fill: '#f5f2e9' }, lt); for (const y of [-80, -200]) S('rect', { x: -28, y, width: 56, height: 40, fill: F.rot }, lt); S('rect', { x: -26, y: -340, width: 52, height: 40, rx: 8, fill: F.gelb }, lt);
  berge(D, { x0: 1250, x1: 2300, y: 1124, seed: 21, farben: ['#4a5f8a', '#5a73a3'], kappe: '#ffffff', breite: [380, 560], hoehe: [520, 760] });
  c.reD = regen(D, { n: 60, x0: -300, y0: 500, w: 1400, h: 700, seed: 9 }); c.flD = flocken(D, { n: 50, x0: 1150, y0: 380, w: 1200, h: 800, seed: 31, r: [9, 20], v: [70, 140] });
  c.kaDg = S('g', {}, Z.D.root); c.kaD = Array.from({ length: 10 }, () => kachel(c.kaDg, 84));

  // E1 – Thermometer steigt
  const E1 = welt('E1', [[0, '#2a0f05'], [0.6, '#7a2c10'], [1, '#d0622a']]); c.glE = S('circle', { cx: 540, cy: 900, r: 420, fill: '#ffb46b', opacity: 0.12 }, E1);
  S('rect', { x: -900, y: 1250, width: 2900, height: 1500, fill: '#5a200c' }, E1); c.thE = thermometer(E1, { h: 620, vmax: 20, vmin: -20, ziffern: [0] }); c.smE = schneemann(E1);
  // E2 – zwei Balken
  const E2 = welt('E2', [[0, '#1d0a05'], [0.55, '#5c2410'], [1, '#b0521f']]); S('rect', { x: -900, y: 1160, width: 2900, height: 14, fill: '#f5f2e9' }, E2);
  c.b1 = S('rect', { x: 230, width: 230, rx: 18, fill: '#bfe2ff' }, E2); c.b2 = S('rect', { x: 620, width: 230, rx: 18, fill: '#7fb8e8' }, E2); c.b2g = S('rect', { x: 620, width: 230, rx: 18, fill: 'none', stroke: '#bfe2ff', 'stroke-width': 8, 'stroke-dasharray': '18 14' }, E2);
  c.kr1 = kristall(E2, { w: 26 }); c.kr2 = kristall(E2, { w: 26 }); c.pfE = pfeil(E2); c.fuE = funken(E2, { n: 24, seed: 11 });

  // F1 – Abreißkalender vor verschneitem Dorf
  const F1 = welt('F1', [[0, '#170a33'], [0.6, '#3b1d63'], [1, '#7548b0']]); reihe(F1, { y: 1240, h: [200, 340], farbe: '#2a1850', kappe: '#efe6ff', seed: 41 }); schneeBoden(F1, 1240, ['#f6f2fc', '#e0d6f0', '#c4b4e0']);
  c.flF1 = flocken(F1, { n: 50, x0: -100, y0: 420, w: 1300, h: 1000, seed: 48, r: [9, 20], v: [70, 130] }); c.kaF = kalenderblatt(F1, { kopf: '#2f9e8f' });
  // F2 – Tauwetter am Haus
  const F2 = welt('F2', [[0, '#3b1d63'], [0.5, '#a04a6a'], [1, '#f0a070']]); c.skyF = S('rect', { width: 1080, height: 1920, fill: verlauf(defs, 'hF2b', [[0, '#3a5f9a'], [1, '#c3d6ea']]) }, Z.F2.root); Z.F2.root.insertBefore(c.skyF, F2);
  reihe(F2, { y: 1240, h: [200, 340], farbe: '#3a2a5a', kappe: null, seed: 41 }); S('rect', { x: -900, y: 1240, width: 2900, height: 1500, fill: '#6e9a5a' }, F2); c.boF = schneeBoden(F2, 1240, ['#f6f2fc', '#e0d6f0', '#c4b4e0']);
  const hF = S('g', { transform: 'translate(680,1252) scale(1.0)' }, F2); haus(hF); c.daF = dachSchnee(hF); c.trF = Array.from({ length: 7 }, () => tropfen(hF, '#7cc4ff'));
  c.thF = thermometer(F2, { h: 520, vmax: 20, vmin: -20, ziffern: [0] }); c.dampF = Array.from({ length: 10 }, () => S('circle', { fill: '#ffffff' }, F2)); c.reF = regen(F2, { n: 40, seed: 77 });

  // G1 – Atlantik: warme Luft zieht übers Land
  const G1 = welt('G1', [[0, '#062a3f'], [0.6, '#0f6a86'], [1, '#5fb0c8']]);
  S('rect', { x: -900, y: 1150, width: 1300, height: 1700, fill: '#1567a8' }, G1); for (let i = 0; i < 7; i++) S('path', { d: `M ${-800 + (i % 2) * 60} ${1185 + i * 32} q 40 -18 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0`, fill: 'none', stroke: '#8fd0f5', 'stroke-width': 6, opacity: 0.55 }, G1);
  S('path', { d: 'M 400 1150 Q 420 1120 520 1120 L 2000 1120 L 2000 2800 L 400 2800 Z', fill: '#f2f7fc' }, G1); reihe(G1, { x0: 560, x1: 1600, y: 1124, h: [120, 210], farbe: '#2f5a4a', kappe: '#ffffff', seed: 6, ab: [60, 120] });
  c.woG = wolke(G1, { eis: false, farbe: '#e6eef6', schatten: '#b7c7d8', dunkel: '#8da2b8' }); c.pfG = Array.from({ length: 6 }, () => warmPfeil(G1)); c.reG = regen(G1, { n: 50, x0: 0, y0: 700, w: 700, h: 430, seed: 12 });
  // G2 – Regen frisst den Schnee
  const G2 = welt('G2', [[0, '#1d2a3c'], [0.6, '#40566e'], [1, '#7a8ea4']]); S('rect', { x: -900, y: 1180, width: 2900, height: 1600, fill: '#4f7a45' }, G2);
  for (let i = 0; i < 40; i++) S('path', { d: `M ${-200 + i * 40} 1182 l 8 -26 l 8 26`, fill: '#6f9a5a' }, G2);
  c.snG = S('path', { fill: '#ffffff' }, G2); c.snG2 = S('path', { fill: '#dfe8f2' }, G2); c.reG2 = regen(G2, { n: 120, x0: -200, y0: 380, w: 1500, h: 900, seed: 15, v: [1300, 1700], len: [50, 90] });
  c.spG = Array.from({ length: 14 }, () => S('path', { d: 'M -18 0 Q -10 -22 0 -26 Q 10 -22 18 0', fill: 'none', stroke: '#cfe6ff', 'stroke-width': 6, 'stroke-linecap': 'round' }, G2));

  // H – 2010: Dorf versinkt im Schnee
  const H = welt('H', [[0, '#0d1538'], [0.6, '#2c3f7a'], [1, '#6f86c0']]); sterne(H, 40, 23); reihe(H, { y: 1236, h: [200, 360], farbe: '#253a6b', kappe: '#a9bce0', seed: 33 });
  S('rect', { x: -900, y: 1238, width: 2900, height: 1500, fill: '#d5deef' }, H); const hH = S('g', { transform: 'translate(560,1244) scale(0.9)' }, H); haus(hH); dachSchnee(hH);
  c.haH = S('path', { fill: '#ffffff' }, H); c.flH = flocken(H, { n: 150, x0: -120, y0: 420, w: 1320, h: 1400, seed: 93, r: [12, 30], v: [200, 380] }); c.fuH = funken(H, { n: 30, seed: 3, farben: [F.gelb, '#ffffff', '#bfe6ff'] });

  // I – Bitte (Marken-Blau)
  const I = welt('I', [[0, '#1f5fb0'], [1, '#1a5299']]); S('rect', { x: -900, y: 1290, width: 2900, height: 1400, fill: '#123f7c' }, I);
  const fe = S('g', { transform: 'translate(540,960)' }, I); S('rect', { x: -250, y: -300, width: 500, height: 560, rx: 26, fill: '#f5f2e9' }, fe); S('rect', { x: -226, y: -276, width: 452, height: 512, fill: '#24364f' }, fe);
  c.flI = flocken(fe, { n: 22, x0: -226, y0: -276, w: 452, h: 512, seed: 61, r: [8, 16], v: [60, 110] }); S('rect', { x: -6, y: -276, width: 12, height: 512, fill: '#f5f2e9' }, fe); S('rect', { x: -226, y: -30, width: 452, height: 12, fill: '#f5f2e9' }, fe); S('rect', { x: -280, y: 236, width: 560, height: 30, rx: 12, fill: '#e0d6c4' }, fe);
  c.mI = mensch(I, { mantel: '#ff7a2e', akzent: F.gelb, hut: 'haar', schal: false, hand: '#e8b48c', haar: '#5a3a22' });
  c.bI = [[190, 780, 1], [890, 740, 0], [170, 1160, 0], [890, 1150, 1]].map(([x, y, s], i) => { const g = S('g', {}, I); S('path', { d: `M -90 -70 Q -90 -94 -66 -94 L 66 -94 Q 90 -94 90 -70 L 90 30 Q 90 54 66 54 L ${i % 2 ? '40 54 L 58 94 L 4 54' : '-4 54 L -58 94 L -40 54'} L -66 54 Q -90 54 -90 30 Z`, fill: '#f5f2e9' }, g);
    if (s) { const k = kristall(g, { w: 30, farbe: '#2b6cb0', innen: '#8fd0f5' }); k.set(0, -20, 0.2); } else { const tr = tropfen(g, '#3f8fe0'); tf(tr, 0, -14, 0.9); } return [g, x, y, i]; });

  c.fl = flut(svg);

  // ---------- Text (HTML)
  const ov = new Overlay(DATA, { chip: 'kurz erklärt' }); c.ov = ov;
  const bl = (html, tIn, tOut, cls = 'hl s', top = 335) => ov.block({ html, cls, top, tIn, tOut });
  const hook = '<span class="k">WEISSE WEIHNACHTEN</span><br>HÖCHSTENS JEDES<br><span class="y">5. JAHR</span>';
  bl(hook, -1, tB - 0.1, 'hl s hook'); bl(hook, tJ + 0.15, 99, 'hl s hook');
  bl('WARUM <span class="y">FAST NIE</span><br>WEISS?', tB + 0.12, tC - 0.1);
  bl('<span class="y">ERSTENS:</span><br>DER WETTERDIENST', tC + 0.12, cC2 - 0.1); bl('<span class="y">3 TAGE</span><br>AM STÜCK', cC2 + 0.08, cC3 - 0.1); bl('MINDESTENS<br><span class="y">1 CM SCHNEE</span>', cC3 + 0.08, tD - 0.1);
  bl('IM <span class="y">NORDEN</span>', tD + 0.12, cD1 - 0.1); bl('NUR JEDES<br><span class="y">10. JAHR</span>', cD1 + 0.06, cD2 - 0.1); bl('ALPENGIPFEL:<br><span class="y">FAST IMMER</span>', cD2 + 0.08, tE - 0.1);
  bl('<span class="y">ZWEITENS:</span><br>ES WIRD WÄRMER', tE + 0.12, cE2 - 0.1); bl('DIE CHANCEN<br><span class="y">SANKEN</span>', cE2 + 0.08, cE3 - 0.1);
  bl('<div class="n">−20</div><div class="u">PROZENTPUNKTE (BIS ZU)</div>', cE3 + 0.04, tF - 0.1, 'zahl');
  bl('<span class="y">DRITTENS:</span><br>KURZ VORM FEST', tF + 0.12, cF - 0.1); bl('WEIHNACHTS-<br><span class="y">TAUWETTER</span>', cF + 0.08, tG - 0.1);
  bl('MILDE LUFT<br>VOM <span class="y">ATLANTIK</span>', tG + 0.12, cG - 0.1); bl('REGEN FRISST<br>DEN <span class="y">SCHNEE</span>', cG + 0.08, tH - 0.1);
  const bH = bl('<div class="n">2025</div><div class="u">ZULETZT WEISS IN VIELEN REGIONEN</div>', tH + 0.12, cH - 0.12, 'zahl');
  ov.stamp({ text: '2010', kind: 'gelb', top: 350, tIn: t2010 + 0.1, tOut: tI - 0.1, rot: -6 });
  bl('WANN HATTEST<br><span class="y">DU</span> ZULETZT?', tI + 0.12, cI - 0.1); bl('<span class="y">SCHREIB’S</span><br>IN DIE KOMMENTARE', cI + 0.06, tJ - 0.1);
  c.T = { nH: bH.el.querySelector('.n') };
  const AN = c.AN = {}, an = (n) => (AN[n] = anker2d(-500, -500));
  ov.tag({ html: '1961–1990', cls: 'dark', anchor: an('b1'), off: [0, 0], tIn: cE2 + 0.2, tOut: tF - 0.12 }); ov.tag({ html: '1991–2020', cls: 'yel', anchor: an('b2'), off: [0, 0], tIn: cE2 + 0.35, tOut: tF - 0.12 });
  ov.tag({ html: 'DWD 1991–2020', cls: 'dark', anchor: an('d'), off: [0, 0], tIn: cD1 + 0.3, tOut: tE - 0.12 });
  c.sounds = SOUNDS; return c;
}

function frame(t, c) {
  const sz = szene(t), tau = t >= tJ ? t - DUR : t, Z = c.Z; for (const k in Z) Z[k].root.style.display = k === sz ? '' : 'none';
  const put = (n, K, x, y) => { const p = schirm(K, x, y); c.AN[n].x = p[0]; c.AN[n].y = p[1]; };

  if (sz === 'A') { const K = KA(tau), u = tau + 40; setzK(Z.A.w, K); c.flA.update(u, 1);
    c.kaA.forEach((k, i) => { const p = pr(tau, cA + i * 0.16, 0.35), x = 140 + i * 200, y = lerp(560, 800, eo3(p)) + 5 * Math.sin(u * 2 + i); const w = i === 4 ? eio(pr(tau, t5 - 0.05, 0.3)) : 0; k.set(x, y, back(p) * (1 + 0.12 * puls(tau, t5 + 0.2, 0.35) * (i === 4 ? 1 : 0)) + 0.0001, w); op(k.g, p > 0 ? 1 : 0); });
    c.fuA.update(tau, t5 + 0.15, 940, 800, 1.3, 0.7); }
  if (sz === 'B') { setzK(Z.B.w, KB(t)); c.reB.update(t, 1); const m = eio(pr(t, tB, tWeih + 0.6 - tB)); c.smB.set(700, 1270, 0.82, 0.15 + 0.75 * m, pr(t, tWeih + 0.15, 0.5));
    const sh = puls(t, tNie - 0.05, 0.7); c.mB.set({ x: 360, y: 1290, s: 1.0, blick: 1, kopf: -6 + 4 * Math.sin(t * 2), arm: [lerp(40, 110, sh), lerp(-150, -330, sh)], arm2: [lerp(-20, -90, sh), lerp(-150, -330, sh)] }); }
  if (sz === 'C1') { setzK(Z.C1.w, KC1(t)); tf(c.raC.g, 540, 900, 1.0); c.raC.update(t - tC + 0.5); }
  if (sz === 'C2') { setzK(Z.C2.w, KC2(t)); c.flC2.update(t, 1);
    [tDrei, tTage, tLang].forEach((t0, i) => { const p = pr(t, t0 - 0.12, 0.35), x = 210 + i * 330, y = lerp(560, 920, eo3(p)); c.kC[i].k.set(x, y, 0.52 * back(p) + 0.0001, 4 * Math.sin(t * 1.6 + i) * p); op(c.kC[i].k.g, p > 0 ? 1 : 0);
      const h = eo3(pr(t, tMind + i * 0.18, 0.5)); c.kC[i].hb.setAttribute('transform', `translate(0,-250) scale(1,${Math.max(0.01, h).toFixed(3)}) translate(0,250)`); op(c.kC[i].hb, h);
      const q = back(clamp(pr(t, tMind + 0.4 + i * 0.18, 0.3))); tf(c.haC2[i], x, y + 220, 1.0 * q + 0.0001); op(c.haC2[i], q > 0.01 ? 1 : 0); }); }
  if (sz === 'C3') { setzK(Z.C3.w, KC3(t)); c.flC3.update(t, 1); const h = lerp(15, 150, eio(pr(t, tZent, tSchnee - tZent + 0.1))), y = 1250 - h;
    const sp = (o, a) => `M -900 ${(y + o).toFixed(1)} Q -300 ${(y + o - a).toFixed(1)} 200 ${(y + o).toFixed(1)} Q 480 ${(y + o + a * 0.6).toFixed(1)} 760 ${(y + o - a * 0.7).toFixed(1)} T 1900 ${(y + o).toFixed(1)} L 1900 2800 L -900 2800 Z`;
    c.snC.setAttribute('d', sp(0, 10)); c.snC2.setAttribute('d', sp(60, 8)); const q = back(clamp(pr(t, tSchnee + 0.05, 0.3))); tf(c.haC3, 760, 1250 - 150, q + 0.0001); op(c.haC3, q > 0.01 ? 1 : 0); }
  if (sz === 'D') { const K = KD(t); setzK(Z.D.w, K); c.reD.update(t, 1); c.flD.update(t, 1);
    const sh = pr(t, cD1 - 0.04, 0.4); op(c.kaDg, sh > 0 ? 1 : 0);
    c.kaD.forEach((k, i) => { const p = pr(t, cD1 + i * 0.05, 0.3), x = 126 + i * 92; const w = i === 9 ? eio(pr(t, tJahr - 0.1, 0.25)) : i > 0 ? eio(pr(t, tAlp + 0.25 + i * 0.07, 0.25)) : 0;
      k.set(x, 760 + 4 * Math.sin(t * 2 + i), back(p) + 0.0001, w); });
    put('d', { cx: 540, cy: 960, z: 1 }, 540, 870); }
  if (sz === 'E1') { setzK(Z.E1.w, KE1(t)); const v = lerp(-12, 9, eio(pr(t, tE + 0.1, cE2 - tE - 0.1))); tf(c.thE.g, 300, 1180, 0.9); c.thE.stand(v); op(c.glE, 0.1 + 0.12 * pr(t, tWaer, 0.4) + 0.03 * Math.sin(t * 6)); c.smE.set(740, 1260, 0.7, 0.25 + 0.55 * eio(pr(t, tWaer - 0.2, 0.9))); }
  if (sz === 'E2') { const K = KE2(t); setzK(Z.E2.w, K); const p1 = eo3(pr(t, cE2, 0.4)), p2 = eo3(pr(t, cE2 + 0.15, 0.4)), d = eio(pr(t, tSank, 0.8)), H1 = 440 * p1, H2 = (440 - 190 * d) * p2;
    c.b1.setAttribute('y', (1160 - H1).toFixed(1)); c.b1.setAttribute('height', Math.max(0, H1).toFixed(1)); c.b2.setAttribute('y', (1160 - H2).toFixed(1)); c.b2.setAttribute('height', Math.max(0, H2).toFixed(1));
    c.b2g.setAttribute('y', '720'); c.b2g.setAttribute('height', '440'); op(c.b2g, 0.7 * d);
    c.kr1.set(345, 1160 - H1 - 70, 0.18 * p1 + 0.0001, t * 20); c.kr2.set(735, 1160 - H2 - 70, 0.18 * p2 + 0.0001, t * 20); const pa = back(clamp(pr(t, tSank + 0.1, 0.3))); tf(c.pfE, 900, 900 + 30 * Math.sin(t * 5) * pa, pa + 0.0001); op(c.pfE, pa > 0.01 ? 1 : 0);
    c.fuE.update(t, cE3 + 0.05, 735, 1160 - H2, 1.2, 0.7); put('b1', K, 345, 1215); put('b2', K, 735, 1215); }
  if (sz === 'F1') { setzK(Z.F1.w, KF1(t)); c.flF1.update(t, 1); const T = [tF + 0.25, tF + 0.65, tF + 1.05, tFest - 0.2], D = ['20', '21', '22', '23', '24']; let i = 0; while (i < 4 && t >= T[i]) i++;
    const k = i > 0 ? pr(t, T[i - 1], 0.4) : 1; if (k < 1) c.kaF.blatt(D[i], D[i - 1], k); else c.kaF.blatt(D[i], D[i], 0); c.kaF.set(540, 930, 1.0 + 0.06 * puls(t, tFest, 0.4), 2 * Math.sin(t * 1.4)); }
  if (sz === 'F2') { setzK(Z.F2.w, KF2(t)); const q = eio(pr(t, tTau, 1.2)); op(c.skyF, q); tf(c.thF.g, 250, 1170, 0.85); c.thF.stand(lerp(-6, 12, eio(pr(t, tTau, 0.7))));
    const sl = eio(pr(t, tTau + 0.5, 0.9)); c.daF.setAttribute('transform', `translate(${(-260 * sl).toFixed(1)},${(380 * sl * sl).toFixed(1)}) rotate(${(-18 * sl).toFixed(1)} -100 -560)`); op(c.daF, 1 - pr(t, tTau + 1.2, 0.3));
    c.boF.forEach((e, i) => op(e, 1 - eio(pr(t, tTau + 0.3 + i * 0.2, 0.8)))); c.reF.update(t, pr(t, tTau + 0.2, 0.6));
    c.trF.forEach((e, i) => { const u = mod((t - tTau) * 1.3 + i / 7, 1), on = t > tTau + 0.2; tf(e, -400 + i * 95, -440 + 520 * u * u, 0.45); op(e, on ? 1 - u * 0.6 : 0); });
    c.dampF.forEach((e, i) => { const u = mod(t * 0.5 + i / 10, 1); e.setAttribute('cx', (140 + i * 90 + 20 * Math.sin(t + i)).toFixed(1)); e.setAttribute('cy', (1290 - 130 * u).toFixed(1)); e.setAttribute('r', (10 + 24 * u).toFixed(1)); op(e, 0.25 * (1 - u) * pr(t, tTau + 0.3, 0.5)); }); }
  if (sz === 'G1') { setzK(Z.G1.w, KG1(t)); const x = lerp(-220, 780, eio(pr(t, tG, cG - tG))); c.woG.set(x, 700 + 10 * Math.sin(t * 2), 0.95);
    c.pfG.forEach((g, i) => { const u = mod(t * 0.6 + i / 6, 1); tf(g, lerp(-300, 1300, u), 880 + (i % 3) * 120, 0.9); op(g, Math.min(1, u * 5) * Math.min(1, (1 - u) * 5) * pr(t, tAtl - 0.1, 0.4)); });
    c.reG.g.setAttribute('transform', `translate(${(x - 350).toFixed(1)},0)`); c.reG.update(t, pr(t, tStroe, 0.4)); }
  if (sz === 'G2') { setzK(Z.G2.w, KG2(t)); c.reG2.update(t, 1); const h = lerp(240, 8, eio(pr(t, tReg + 0.1, tH - tReg - 0.3))), y = 1180 - h;
    const sp = (o, a) => `M -900 ${(y + o).toFixed(1)} Q -300 ${(y + o - a).toFixed(1)} 200 ${(y + o).toFixed(1)} Q 480 ${(y + o + a * 0.8).toFixed(1)} 760 ${(y + o - a * 0.7).toFixed(1)} T 1900 ${(y + o).toFixed(1)} L 1900 1182 L -900 1182 Z`;
    c.snG.setAttribute('d', sp(0, 14)); c.snG2.setAttribute('d', sp(Math.min(h, 40), 10));
    c.spG.forEach((e, i) => { const u = mod(t * 2.2 + i / 14, 1); tf(e, -40 + i * 82 + 30 * Math.sin(i * 3), y + 4, 0.6 + 0.8 * u); op(e, 0.9 * (1 - u)); }); }
  if (sz === 'H') { setzK(Z.H.w, KH(t)); const p = eio(pr(t, tZul, t2010 - tZul)); c.T.nH.textContent = String(Math.round(lerp(2025, 2010, p))); c.flH.update(t, 0.3 + 0.7 * p);
    const h = sstep(tH, t2010 + 0.6, t), y = lerp(1250, 1120, h); c.haH.setAttribute('d', `M -900 ${y.toFixed(1)} Q -300 ${(y - 60 * h).toFixed(1)} 200 ${y.toFixed(1)} Q 480 ${(y + 40 * h).toFixed(1)} 760 ${(y - 50 * h).toFixed(1)} T 1900 ${y.toFixed(1)} L 1900 2800 L -900 2800 Z`); op(c.haH, pr(h, 0, 0.1));
    c.fuH.update(t, t2010 + 0.12, 540, 520, 2.2, 0.8); }
  if (sz === 'I') { setzK(Z.I.w, KI(t)); c.flI.update(t, 1); c.mI.set({ x: 540, y: 1300, s: 0.95, blick: -1, kopf: 6 * Math.sin(t * 2), arm: [lerp(30, 70, puls(t, tDu, 0.5)), lerp(-180, -240, puls(t, tDu, 0.5))], arm2: [20, -180] });
    c.bI.forEach(([g, x, y, i]) => { const e = back(clamp(pr(t, tI + 0.15 + i * 0.18, 0.3))); tf(g, x, y + 8 * Math.sin(t * 2.5 + i), 0.9 * e * (1 + 0.1 * puls(t, tSchr + i * 0.1, 0.35)) + 0.0001, 4 * Math.sin(t * 2 + i)); }); }

  let fk = 0, ff = FLUTEN[0]; for (const f of FLUTEN) { const k = (t - (f[0] - 0.2)) / 0.4; if (k > 0 && k < 1) { fk = k; ff = f; } } c.fl(fk, ff[1], ff[2]);
  c.ov.update(t, null, KAM2D);
}

boot({ DUR, build, frame });
