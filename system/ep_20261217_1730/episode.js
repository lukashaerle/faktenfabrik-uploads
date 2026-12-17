// EPISODE (STIL FLACH, Nachtlauf 17.12.2026 17:30) – Mythos oder Fakt? #22: „Minus 30 Grad vor deiner Tür: zu kalt zum Schneien?“ → MYTHOS (Auflösung erst am Ende).
// Quellen: The Weather Network „Can it ever be too cold to snow?“ (keine Temperaturgrenze; maximaler Wasserdampf 0 °C 3,83 g/kg, −30 °C 0,32 g/kg = rund ein Zwölftel;
//          stärkster Schneefall knapp unter 0 °C); National Weather Service, MythBuster Monday („never too cold for snow, but perhaps too dry“);
//          PopSci mit Mark Serreze/NSIDC (Inneres der Antarktis: nur wenige Zentimeter Niederschlag pro Jahr, er sammelt sich über Jahrtausende).
// PLAN (eine Handlung pro Absatz, Bewegung startet auf dem Wort), 17:30 an ungeradem Tag = ohne Kaltstart (K8):
//  1 Hook      A · Frostabend vor der Haustür: Riesen-Thermometer fällt auf −30; „kalt“: Hand streckt sich aus, ein einzelner Kristall schwebt heran.
//  2 Frage     B · Türkis: vereiste Wolke bibbert, Eiszapfen wachsen, Flocken fallen und bleiben bei „glaubst“ in der Luft stehen. Kacheln.
//  3 Einer     C · Abendrot am Zaun: Opa hebt den Finger; „zu kalt“: Sprechblase nah, Kristall mit Verbotszeichen.
//  4 Dafür     D · Dampfpunkte fliegen ein, ein Kristall wächst Arm für Arm (Wow 1); „Eisluft“: Eiswüste mit Kaktus, letzte Tropfen verdunsten.
//  5 Zwölftel  E · Zwei Gläser: −30 bekommt 1 Tropfen, 0 bekommt 12.
//  6 Dagegen   F · Antarktis von oben → Fahrt ins Herz; Station, Thermometer rutscht unter −30; „alles weiß“: Fahrt durch Schicht um Schicht.
//  7 Bitte     G · Marken-Blau: Wolke, Sprechblasen ploppen rot/grün, Kacheln pulsen.
//  8 Urteil    H · Stempel, Wolke platzt auf: Schneesturm (Wow 2); Thermometer fällt, es schneit weiter; Wolke wird ausgewrungen; Wetterradar.
//  9 Richtig   I · Straße: −30 → ein paar Flocken; „Richtig“: Thermometer steigt auf −1, dicker Schneefall begräbt Auto und Haus (Wow 3).
// 10 Ende      · Fabrik-Abspann, „Also“ → zurück ins Startbild (Loop).
import { boot } from '../stil3d/core/boot.js';
import { Overlay } from '../stil3d/core/overlay.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { clamp, lerp, pr, sstep, eo3, eio, back, mulberry32 } from '../stil3d/core/util.js';
import { S, F, buehne2d, KAM2D, anker2d, flut, auto, tannen, huegel } from '../flach/flach.js';
import { mod, puls, zeig, tf, op, verlauf, mensch, reihe, haus, schneewolke, funken, fabrik, wolke, kristall, flocken, thermometer, TROPFEN, tropfen, glas, radar, station, kaktus, antarktis } from '../flach/objekte.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);

// ---------- Zeitplan
const tB = absatz(2) - 0.06, tC = absatz(3) - 0.06, tD = absatz(4) - 0.06, tE = absatz(5) - 0.06, tF = absatz(6) - 0.06, tG = absatz(7) - 0.06, tH = absatz(8) - 0.1, tI = absatz(9) - 0.05, tJ = absatz(10) - 0.05, tA2 = wt('Also') - 0.05;
const tKalt = wt('kalt'), tSchn = wt('Schneien'), tWas = wt('Was'), tGl = wt('glaubst'), tImm = wt('immer'), tZu = wt('zu', 2), tSchnee = wt('Schnee', 1), tBr = wt('braucht'), tWD = wt('Wasserdampf'), tEis = wt('Eisluft'), tTro = wt('trocken');
const t30 = wt('30', 1), tNur = wt('nur'), tZw = wt('Zwölftel'), tWie = wt('wie'), tNull = wt('null'), tHerz = wt('Herzen'), tAnt = wt('Antarktis'), tKae = wt('kälter'), tUnd = wt('Und', 1), tWei = wt('weiß');
const tKomm = wt('Kommentare'), tMy2 = wt('Mythos', 1), tFa2 = wt('Fakt', 1), tAntw = wt('Antwort'), tMy3 = wt('Mythos', 2), tNie = wt('Nie'), tHoe = wt('höchstens'), tTr2 = wt('trocken', 1), tSagt = wt('sagt', 1), tUS = wt('US');
const tFael = wt('fällt'), tWen = wt('wenig'), tRi = wt('Richtig'), tViel = wt('viel', 1), tKn = wt('knapp');
const szene = (t) => (t < tB ? 'A' : t < tC ? 'B' : t < tD ? 'C' : t < tE ? 'D' : t < tF ? 'E' : t < tG ? 'F' : t < tH ? 'G' : t < tI ? 'H' : t < tJ ? 'I' : t < tA2 ? 'J' : 'A');
const FLUTEN = [[tB, '#1d6b74', F.gelb], [tC, '#a8452f', F.gelb], [tD, '#4a2a8a', F.gelb], [tE, '#0f5a6e', '#ffffff'], [tF, '#1f5f9a', F.gelb], [tG, F.marke, F.gelb], [tH, '#5a1030', F.gelb], [tI, '#2c3f7a', F.gelb], [tJ, F.gelb, F.tinte], [tA2, '#3a2a72', F.gelb]];
const cA = tKalt - 0.3, cB = tWas - 0.06, cC = tZu - 0.08, cD1 = tBr - 0.1, cD2 = tEis - 0.14, cE1 = tNur - 0.06, cE2 = tWie - 0.06, cF1 = tHerz - 0.1, cF2 = tAnt + 0.2, cF3 = tUnd - 0.1, cG = tMy2 - 0.06;
const cH1 = tMy3 - 0.1, cH2 = tNie - 0.1, cH3 = tHoe - 0.06, cH4 = tSagt - 0.06, cI1 = tRi - 0.1, cI2 = tKn - 0.06;
window.__ffSchnitte = [cA, tB, cB, tC, cC, tD, cD1, cD2, tE, cE1, cE2, tF, cF1, cF2, cF3, tG, cG, tH, cH1, cH2, cH3, cH4, tI, cI1, cI2, tJ, tA2];

// ---------- Töne
const SOUNDS = [], ton = (t, art, g = 0.6) => SOUNDS.push([+t.toFixed(3), art, g]);
for (let i = 0; i < 6; i++) ton(0.06 + i * 0.12, 'tick', 0.4); ton(0.82, 'ding', 0.35); ton(cA, 'swipe', 0.4); ton(tSchn + 0.1, 'pop', 0.45);
FLUTEN.forEach(([t]) => ton(t - 0.12, 'whoosh', 0.55));
ton(tB + 0.22, 'pop', 0.5); ton(tB + 0.36, 'pop', 0.5); for (let i = 0; i < 5; i++) ton(tB + 0.6 + i * 0.1, 'tick', 0.35); ton(tGl, 'ding', 0.4);
ton(tImm - 0.1, 'pop', 0.45); ton(cC, 'swipe', 0.4); ton(tZu + 0.22, 'hit', 0.45);
ton(tSchnee, 'pop', 0.4); for (let i = 0; i < 8; i++) ton(tWD + i * 0.09, 'tick', 0.36); ton(tWD + 0.74, 'ding', 0.45); ton(cD2, 'whoosh', 0.45); ton(tTro, 'hit', 0.4);
ton(tNur + 0.1, 'pop', 0.65); ton(tZw, 'hit', 0.4); for (let i = 0; i < 12; i++) ton(tWie + 0.1 + i * 0.033, 'pop', 0.34); ton(tWie + 0.6, 'ding', 0.45);
ton(tHerz, 'swipe', 0.5); ton(tAnt + 0.02, 'pop', 0.5); for (let i = 0; i < 6; i++) ton(tKae - 0.05 + i * 0.09, 'tick', 0.42); ton(cF3, 'swipe', 0.5); ton(tWei, 'pop', 0.4);
for (let i = 0; i < 5; i++) ton(tG + 0.3 + i * 0.2, 'pop', 0.4); ton(tMy2, 'pop', 0.55); ton(tFa2, 'pop', 0.55);
for (let i = 0; i < 6; i++) ton(tAntw + i * 0.12, 'tick', 0.42); ton(tMy3 - 0.2, 'whoosh', 0.55); ton(tMy3 + 0.1, 'thud', 0.9); ton(tMy3 + 0.35, 'swipe', 0.4);
for (let i = 0; i < 6; i++) ton(tNie + i * 0.1, 'tick', 0.42); ton(cH3, 'swipe', 0.45); ton(tTr2 + 0.15, 'pop', 0.5); ton(cH4, 'swipe', 0.4); ton(tUS + 0.05, 'ding', 0.45); ton(tUS + 0.75, 'ding', 0.3);
ton(tFael, 'pop', 0.4); ton(tWen, 'pop', 0.4); ton(cI1, 'whoosh', 0.5); for (let i = 0; i < 7; i++) ton(tRi + 0.05 + i * 0.1, 'tick', 0.42); ton(tKn, 'hit', 0.45); ton(tJ + 0.34, 'pop', 0.5);

const CSS = `
.wahl .l, .zahl .u { font: 600 30px/34px "FF Plex Mono"; letter-spacing: 5px; color: rgba(245,242,233,.94); text-shadow: 0 2px 10px rgba(0,0,0,.7); }
.wahl .row { margin-top: 18px; display: flex; justify-content: center; gap: 34px; }
.wahl b { display: block; padding: 0 34px; height: 128px; border-radius: 22px; font: 900 84px/128px "FF Inter Display"; box-shadow: 0 8px 0 rgba(0,0,0,.35); }
.wahl b.m { background: var(--red); color: #fff; } .wahl b.f { background: var(--green); color: var(--ink); }
.zahl .n { font: 900 150px/156px "FF Inter Display"; color: #ffd33d; letter-spacing: -2px; text-shadow: 0 6px 24px rgba(0,0,0,.55); }
`;

// ---------- Kamera: Schlüssel [t, cx, cy, z, dauer]
function kam(keys) { return (t) => { let c = { cx: keys[0][1], cy: keys[0][2], z: keys[0][3] };
  for (let i = 1; i < keys.length; i++) { const k = sstep(0, 1, pr(t, keys[i][0], keys[i][4] || 0.45)); if (k <= 0) break; c = { cx: lerp(c.cx, keys[i][1], k), cy: lerp(c.cy, keys[i][2], k), z: Math.exp(lerp(Math.log(c.z), Math.log(keys[i][3]), k)) }; }
  c.z *= 1 + 0.01 * Math.sin(t * 0.7); return c; }; }
const setzK = (g, c) => g.setAttribute('transform', `translate(${(540 - c.cx * c.z).toFixed(2)},${(960 - c.cy * c.z).toFixed(2)}) scale(${c.z.toFixed(5)})`);
const schirm = (c, x, y) => [(x - c.cx) * c.z + 540, (y - c.cy) * c.z + 960];
const KA = kam([[-9, 540, 960, 1.0], [cA, 560, 950, 1.1, 0.55]]);
const KB = kam([[tB, 540, 960, 1.08], [cB, 540, 975, 0.97]]);
const KC = kam([[tC, 520, 975, 1.0], [cC, 650, 870, 1.24]]);
const KD = kam([[tD, 540, 930, 1.7], [cD1 - 0.35, 540, 940, 0.98, 0.9]]), KD2 = kam([[tD, 540, 965, 0.94], [cD2, 540, 960, 1.06, 1.4]]);
const KE = kam([[tE, 330, 985, 1.1], [cE1, 300, 1010, 1.22], [cE2, 540, 965, 1.0]]);
const KF = kam([[tF, 540, 950, 0.9], [cF1, 575, 925, 1.9, 0.9]]), KF2 = kam([[tF, 540, 960, 0.92], [cF2, 540, 960, 1.03, 0.9]]);
const KG = kam([[tG, 540, 960, 1.07], [cG, 540, 970, 0.97]]);
const KH = kam([[tH, 540, 930, 1.25, 0.3], [cH1, 540, 960, 1.0, 0.3]]), KH2 = kam([[tH, 540, 960, 0.94], [cH2, 540, 960, 1.04, 0.8]]), KH3 = kam([[tH, 540, 960, 0.9], [cH3, 540, 940, 1.05, 0.6]]), KH4 = kam([[tH, 540, 960, 0.88], [cH4, 540, 950, 1.02, 0.7]]);
const KI = kam([[tI, 560, 975, 1.06], [cI1, 540, 960, 0.98], [cI2, 600, 975, 1.06, 0.8]]);

// Atemwölkchen. (t, x, y, richtung)
function hauch(p, n = 7) { const P = Array.from({ length: n }, () => S('circle', { fill: '#ffffff' }, p)); return (t, x, y, ri = -1, st = 1) => P.forEach((e, i) => { const k = mod(t * 0.55 + i / n * 0.55, 1), q = k * 1.6; if (q > 1) { e.style.display = 'none'; return; } e.style.display = ''; e.setAttribute('cx', (x + ri * (20 + 120 * q) + 8 * Math.sin(i * 2)).toFixed(1)); e.setAttribute('cy', (y - 40 * q * q).toFixed(1)); e.setAttribute('r', (8 + 30 * q).toFixed(1)); e.setAttribute('opacity', (0.42 * st * Math.min(1, q * 6) * (1 - q)).toFixed(3)); }); }
function sterne(p, n, seed, y1 = 800) { const r = mulberry32(seed), g = S('g', {}, p); for (let i = 0; i < n; i++) S('circle', { cx: (-300 + r() * 1700).toFixed(0), cy: (-100 + r() * y1).toFixed(0), r: (1.6 + 2.4 * r()).toFixed(1), fill: '#fff', opacity: (0.3 + 0.6 * r()).toFixed(2) }, g); return g; }
function verbot(p) { const g = S('g', { fill: 'none', stroke: F.rot, 'stroke-width': 24 }, p); S('circle', { r: 118 }, g); S('path', { d: 'M -83 -83 L 83 83' }, g); return g; }
const schneeBoden = (p, y, farben) => farben.forEach((f, i) => S('path', { d: `M -900 ${y + i * 95} Q -450 ${y - 34 + i * 95} 0 ${y + 4 + i * 95} T 900 ${y - 4 + i * 95} T 1900 ${y + i * 95} L 1900 2700 L -900 2700 Z`, fill: f }, p));

async function build() {
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const { svg, defs } = buehne2d({}); const Z = {}, c = { Z };
  const welt = (id, stops, n = 1) => { const root = S('g', {}, svg); S('rect', { width: 1080, height: 1920, fill: verlauf(defs, 'h' + id, stops) }, root); S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, root); Z[id] = { root, w: S('g', {}, root) }; for (let i = 2; i <= n; i++) Z[id]['w' + i] = S('g', {}, root); return Z[id]; };
  const voll = (p, id, stops) => { S('rect', { x: -900, y: -900, width: 2900, height: 3800, fill: verlauf(defs, id, stops) }, p); S('rect', { x: -900, y: -900, width: 2900, height: 3800, fill: 'url(#fl-punkte)' }, p); };

  // A – vor deiner Tür
  const A = welt('A', [[0, '#15123f'], [0.35, '#3a2a72'], [0.62, '#b0567f'], [1, '#ffb28a']]).w;
  sterne(A, 70, 4); huegel(A, { x0: -400, x1: 1600, y: 1230, farbe: '#5d3f80', hoehe: [90, 190], breite: [400, 700] }); reihe(A, { x0: -300, x1: 620, y: 1236, h: [190, 330], farbe: '#33285f', kappe: '#c9a9cf', seed: 12 });
  schneeBoden(A, 1236, ['#f4ecf6', '#d9cbe6', '#b9a8d3']);
  const hA = S('g', { transform: 'translate(1030,1250) scale(0.98)' }, A); haus(hA); S('path', { d: 'M -44 -284 L 84 -284 L 84 0 L -44 0 Z', fill: '#ffd98a' }, hA); S('path', { d: 'M -44 -284 L -104 -262 L -104 14 L -44 0 Z', fill: '#24492d' }, hA); S('circle', { cx: -92, cy: -126, r: 7, fill: F.gelb }, hA);
  S('path', { d: 'M 985 1250 L 1125 1250 L 900 1420 L 560 1420 Z', fill: '#ffe2a0', opacity: 0.55 }, A);
  c.thA = thermometer(A, { h: 520 }); c.mA = mensch(A, { mantel: '#19a7a0', akzent: F.gelb }); c.hA = hauch(A); c.krA = kristall(A, { w: 24 }); c.glA = S('circle', { r: 120, fill: '#ffffff', opacity: 0.16 }, A); A.insertBefore(c.glA, c.krA.g);
  c.fr = []; { const r = mulberry32(31); for (let i = 0; i < 26; i++) { const k = kristall(A, { w: 26 }); c.fr.push([k, -20 + (i % 9) * 140 + r() * 60, 1560 + Math.floor(i / 9) * 150 + r() * 70, 0.16 + r() * 0.2, r() * 60, r()]); } }

  // B – bibbernde Wolke
  const B = welt('B', [[0, '#06262e'], [1, '#1d7a80']]).w; S('circle', { cx: 540, cy: 900, r: 430, fill: '#7ff0e6', opacity: 0.08 }, B); schneeBoden(B, 1270, ['#d9f3f2', '#a9d9da', '#7dbcc0']); c.flB = flocken(B, { n: 26, x0: 220, y0: 860, w: 640, h: 420, seed: 8, r: [13, 24], v: [110, 190] }); c.woB = wolke(B);

  // C – Opa am Zaun
  const C = welt('C', [[0, '#4a1a3a'], [0.4, '#c2523f'], [0.66, '#ffb066'], [1, '#ffe0a3']]).w;
  S('circle', { cx: 250, cy: 900, r: 130, fill: '#fff0c0' }, C); huegel(C, { x0: -400, x1: 1600, y: 1240, farbe: '#a3504a', hoehe: [80, 170], breite: [400, 700] }); reihe(C, { y: 1240, h: [150, 290], farbe: '#7a3346', kappe: '#f3c9b0', seed: 22, ab: [90, 200] }); schneeBoden(C, 1244, ['#fff3ea', '#f2d6cf', '#dcb5b8']);
  for (let i = 0; i < 16; i++) { const x = -160 + i * 92; S('path', { d: `M ${x} 1266 L ${x} 1096 L ${x + 23} 1070 L ${x + 46} 1096 L ${x + 46} 1266 Z`, fill: '#8a4a34' }, C); S('path', { d: `M ${x - 4} 1100 L ${x + 23} 1062 L ${x + 50} 1100 Q ${x + 23} 1088 ${x - 4} 1100 Z`, fill: '#fff' }, C); } S('rect', { x: -400, y: 1130, width: 1900, height: 24, fill: '#6e3827' }, C); S('rect', { x: -400, y: 1206, width: 1900, height: 24, fill: '#6e3827' }, C);
  c.mC2 = mensch(C, { mantel: '#19a7a0', akzent: F.gelb }); c.mC = mensch(C, { mantel: '#5b3a8c', akzent: '#ff7a4a', bart: '#f1ede4', hose: ['#3a2a26', '#4a3630'] }); c.hC = hauch(C);
  const bc = c.bC = S('g', {}, C); S('path', { d: 'M -215 -150 Q -215 -190 -175 -190 L 175 -190 Q 215 -190 215 -150 L 215 110 Q 215 150 175 150 L -90 150 L -190 226 L -165 150 Q -215 150 -215 110 Z', fill: '#000', opacity: 0.2, transform: 'translate(10,12)' }, bc); S('path', { d: 'M -215 -150 Q -215 -190 -175 -190 L 175 -190 Q 215 -190 215 -150 L 215 110 Q 215 150 175 150 L -90 150 L -190 226 L -165 150 Q -215 150 -215 110 Z', fill: '#f8f5ee' }, bc);
  c.krC = kristall(bc, { farbe: '#3aa0e8', innen: '#bfe6ff', w: 26 }); c.voC = verbot(bc); c.flC = flocken(C, { n: 0 });

  // D – Kristall wächst / Eiswüste
  const D = welt('D', [[0, '#150b3a'], [0.6, '#4a2a8a'], [1, '#7a4ab8']], 2); sterne(D.w, 60, 9, 1900); c.gD = S('circle', { cx: 540, cy: 940, r: 380, fill: '#b79bff', opacity: 0.14 }, D.w); c.krD = kristall(D.w, { w: 21, innen: '#9fc4ff' });
  c.dD = []; { const r = mulberry32(77); for (let i = 0; i < 90; i++) c.dD.push([S('path', { d: TROPFEN, fill: i % 3 ? '#8fd8ff' : '#e2f6ff' }, D.w), r() * 6.283, 620 + r() * 420, 0.5 + r() * 0.5, r(), 0.2 + r() * 0.26]); }
  voll(D.w2, 'hD2', [[0, '#0c2e55'], [0.45, '#2f78ad'], [0.62, '#a9dcf2'], [1, '#dff3fb']]); S('circle', { cx: 800, cy: 720, r: 74, fill: '#f4fbff', opacity: 0.95 }, D.w2); S('circle', { cx: 800, cy: 720, r: 120, fill: '#f4fbff', opacity: 0.2 }, D.w2);
  huegel(D.w2, { x0: -500, x1: 1700, y: 1180, farbe: '#7db8d8', hoehe: [60, 130], breite: [300, 600] }); S('rect', { x: -900, y: 1172, width: 2900, height: 1600, fill: '#bfe2f2' }, D.w2);
  { const r = mulberry32(15); let d = ''; for (let j = 0; j < 7; j++) { const y = 1190 + j * j * 17 + j * 24, yy = 1190 + (j + 1) * (j + 1) * 17 + (j + 1) * 24; d += `M -600 ${y} `; for (let x = -600; x < 1700; x += 70 + j * 22) { d += `L ${(x + r() * 40).toFixed(0)} ${(y + (r() - 0.5) * (10 + j * 8)).toFixed(0)} `; } for (let x = -600; x < 1700; x += 120 + j * 46) { const q = x + r() * 60; d += `M ${q.toFixed(0)} ${y} L ${(q + (r() - 0.5) * 70).toFixed(0)} ${((y + yy) / 2).toFixed(0)} L ${(q + (r() - 0.5) * 60).toFixed(0)} ${yy} `; } } S('path', { d, fill: 'none', stroke: '#5f9fc4', 'stroke-width': 7, 'stroke-linejoin': 'round' }, D.w2); }
  const ka = S('g', { transform: 'translate(330,1252) scale(1.25)' }, D.w2); kaktus(ka); c.tD = [[620, 960], [760, 1060], [880, 930], [690, 1130], [560, 1080]].map(([x, y], i) => [tropfen(D.w2, '#3f9fe0'), x, y, i]); c.daD = hauch(D.w2, 10);

  // E – zwei Gläser
  const E = welt('E', [[0, '#04202c'], [1, '#12708a']]).w; S('rect', { x: -900, y: 1244, width: 2900, height: 1500, fill: '#0a3f52' }, E); S('rect', { x: -900, y: 1244, width: 2900, height: 14, fill: '#3fb0c9' }, E);
  S('circle', { cx: 290, cy: 1000, r: 300, fill: '#58bdf5', opacity: 0.1 }, E); S('circle', { cx: 780, cy: 1000, r: 330, fill: '#ffb46b', opacity: 0.12 }, E);
  const gE = (x, b, t, f) => { const g = S('g', { transform: `translate(${x},1242)` }, E), q = glas(g, b, 440, f), sch = S('g', { transform: 'translate(0,-72)' }, g); S('rect', { x: -b + 44, y: -54, width: 2 * b - 88, height: 100, rx: 18, fill: f }, sch); S('text', { x: 0, y: 24, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 76, fill: F.tinte }, sch, t); return q.innen; };
  const g1 = gE(290, 170, '−30°', '#8fd8ff'), g2 = gE(780, 170, '0°', '#ffb46b'); c.tE1 = tropfen(g1); c.tE2 = Array.from({ length: 12 }, () => tropfen(g2)); c.fuE = funken(E, { n: 16, seed: 3, farben: ['#8fd8ff', '#ffffff'] });

  // F – Antarktis
  const Fz = welt('F', [[0, '#08203f'], [1, '#1f5f9a']], 3); S('circle', { cx: 540, cy: 950, r: 470, fill: '#0f4f86' }, Fz.w); S('circle', { cx: 540, cy: 950, r: 470, fill: 'none', stroke: '#7fc4f0', 'stroke-width': 10, opacity: 0.7 }, Fz.w);
  for (const q of [170, 320]) S('circle', { cx: 540, cy: 950, r: q, fill: 'none', stroke: '#9fd4f5', 'stroke-width': 3, 'stroke-dasharray': '10 12', opacity: 0.5 }, Fz.w); { const r = mulberry32(6); for (let i = 0; i < 46; i++) { const a = -0.25 + r() * 3.64, q = 372 + r() * 80; S('path', { d: `M ${(540 + q * Math.cos(a)).toFixed(0)} ${(950 + q * Math.sin(a)).toFixed(0)} l ${(8 + 14 * r()).toFixed(0)} -9 l 14 12 l -12 14 Z`, fill: '#e6f3fb', opacity: 0.9 }, Fz.w); } }
  c.an = S('g', { transform: 'translate(540,950)' }, Fz.w); antarktis(c.an, 12.6); c.pin = S('g', {}, Fz.w); S('path', { d: 'M 0 0 C -14 -34 -44 -50 -44 -84 A 44 44 0 0 1 44 -84 C 44 -50 14 -34 0 0 Z', fill: F.rot }, c.pin); S('circle', { cy: -84, r: 17, fill: '#fff' }, c.pin); c.pr = S('circle', { fill: 'none', stroke: F.rot, 'stroke-width': 5 }, Fz.w);
  voll(Fz.w2, 'hF2', [[0, '#1a3f7a'], [0.42, '#6fa9dc'], [0.55, '#ffe3c2'], [1, '#fff2e0']]); S('circle', { cx: 250, cy: 985, r: 70, fill: '#fffbe6' }, Fz.w2); S('circle', { cx: 250, cy: 985, r: 135, fill: '#fff6d0', opacity: 0.35 }, Fz.w2);
  S('rect', { x: -900, y: 1085, width: 2900, height: 2200, fill: '#e4eff9' }, Fz.w2); schneeBoden(Fz.w2, 1210, ['#f6fafd', '#d8e7f4', '#bcd3e8']); { const r = mulberry32(2); for (let i = 0; i < 26; i++) { const x = -500 + r() * 2100, y = 1100 + r() * 360; S('path', { d: `M ${x.toFixed(0)} ${y.toFixed(0)} q ${(60 + 60 * r()).toFixed(0)} -12 ${(150 + 120 * r()).toFixed(0)} 0`, fill: 'none', stroke: '#b4cde3', 'stroke-width': 6, 'stroke-linecap': 'round' }, Fz.w2); } }
  const sF = S('g', { transform: 'translate(340,1196) scale(0.96)' }, Fz.w2); station(sF); c.drift = flocken(Fz.w2, { n: 26, x0: -200, y0: 1050, w: 1500, h: 260, seed: 41, r: [5, 10], v: [8, 24] }); c.mF = mensch(Fz.w2, { mantel: '#ff7a2e', akzent: '#2a4f8a' }); c.hF = hauch(Fz.w2); c.thF = thermometer(Fz.w2, { h: 520, rahmen: '#14213a' });
  voll(Fz.w3, 'hF3', [[0, '#6fa9dc'], [1, '#eaf5fd']]); const LF = ['#ffffff', '#eef6fc', '#dcebf8', '#cbe1f4', '#b6d5ef', '#a2c9ea', '#8dbce4', '#77aedd', '#619fd5', '#4c8fcb', '#397ebf', '#296eb1']; { const r = mulberry32(51); LF.forEach((f, i) => { const y = 980 + i * 115, a = 10 + r() * 14; S('path', { d: `M -700 ${y} Q -300 ${y - a} 100 ${y} T 900 ${y} T 1700 ${y} L 1700 3600 L -700 3600 Z`, fill: f }, Fz.w3); for (let j = 0; j < 9; j++) S('circle', { cx: (-100 + r() * 1300).toFixed(0), cy: (y + 25 + r() * 70).toFixed(0), r: (3 + r() * 6).toFixed(1), fill: '#fff', opacity: 0.7 }, Fz.w3); }); }
  const sF3 = S('g', { transform: 'translate(400,984) scale(0.62)' }, Fz.w3); station(sF3); c.flF = flocken(Fz.w3, { n: 12, x0: -100, y0: 520, w: 1280, h: 460, seed: 19, r: [10, 17], v: [70, 120] }); c.mark = S('path', { d: 'M 890 985 L 890 2300', stroke: F.rot, 'stroke-width': 12, 'stroke-dasharray': '26 18', 'stroke-linecap': 'round' }, Fz.w3);

  // G – Bitte
  const G = welt('G', [[0, '#1f5fb0'], [1, '#1a5299']]).w; S('rect', { x: -900, y: 1290, width: 2900, height: 1400, fill: '#123f7c' }, G); c.woG = wolke(G);
  c.bG = [[215, 730, 0, 0.8], [860, 700, 1, 0.9], [170, 1170, 1, 0.85], [880, 1160, 0, 0.95], [540, 1215, 1, 0.7]].map(([x, y, f, s], i) => { const g = S('g', {}, G); S('path', { d: `M -90 -60 Q -90 -84 -66 -84 L 66 -84 Q 90 -84 90 -60 L 90 20 Q 90 44 66 44 L ${i % 2 ? '40 44 L 58 84 L 4 44' : '-4 44 L -58 84 L -40 44'} L -66 44 Q -90 44 -90 20 Z`, fill: f ? F.gruen : F.rot }, g); S('path', { d: f ? 'M -34 -22 L -8 6 L 38 -50' : 'M -28 -48 L 28 8 M 28 -48 L -28 8', fill: 'none', stroke: '#fff', 'stroke-width': 17, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g); return [g, x, y, s, i]; });

  // H – Urteil
  const H = welt('H', [[0, '#1c0514'], [1, '#6a1538']], 4); c.riH = S('circle', { cx: 540, cy: 930, r: 400, fill: '#ff9ab8', opacity: 0.1 }, H.w); schneeBoden(H.w, 1262, ['#f9e9f0', '#dfbccb', '#c397ab']); c.flH = flocken(H.w, { n: 150, x0: -160, y0: 560, w: 1400, h: 1400, seed: 61, r: [9, 26], v: [520, 980] }); c.woH = wolke(H.w); c.swH = schneewolke(H.w, { n: 60, seed: 12 }); c.fuH = funken(H.w, { n: 20, seed: 9 });
  voll(H.w2, 'hH2', [[0, '#071a3f'], [1, '#2b6fb0']]); reihe(H.w2, { y: 1270, h: [200, 400], farbe: '#123a66', kappe: '#9cc4e6', seed: 17 }); schneeBoden(H.w2, 1262, ['#eef6fd', '#c9dff1', '#a4c5e2']); c.flH2 = flocken(H.w2, { n: 46, x0: -100, y0: 560, w: 1300, h: 800, seed: 71, r: [12, 24], v: [150, 290] }); c.thH = thermometer(H.w2, { h: 560 });
  voll(H.w3, 'hH3', [[0, '#2a1503'], [1, '#c06a1c']]); S('circle', { cx: 540, cy: 930, r: 380, fill: '#ffd79a', opacity: 0.14 }, H.w3); S('rect', { x: -900, y: 1262, width: 2900, height: 1500, fill: '#7a3f0c' }, H.w3); c.woH3 = wolke(H.w3, { eis: false, farbe: '#fff4e2', schatten: '#ecd0a8', dunkel: '#c79c68' });
  c.pfH = [-1, 1].map((s) => { const g = S('g', {}, H.w3); S('path', { d: 'M -70 -17 L 14 -17 L 14 -52 L 76 0 L 14 52 L 14 17 L -70 17 Z', fill: F.rot }, g); return [g, s]; }); c.trH = tropfen(H.w3, '#58bdf5'); c.krH = kristall(H.w3, { w: 30 });
  voll(H.w4, 'hH4', [[0, '#031a1c'], [1, '#0f5a56']]); c.raH = radar(H.w4, 300); S('path', { d: 'M 470 1270 L 610 1270 L 590 1200 L 490 1200 Z', fill: '#f5f2e9' }, H.w4); S('rect', { x: 360, y: 1262, width: 360, height: 26, rx: 13, fill: '#f5f2e9' }, H.w4);

  // I – wenig / richtig viel
  const I = welt('I', [[0, '#0d1538'], [0.6, '#2c3f7a'], [1, '#6f86c0']]); c.hiI = S('rect', { width: 1080, height: 1920, fill: verlauf(defs, 'hI2', [[0, '#4a5b8c'], [1, '#c3cfe8']]) }, I.root); I.root.insertBefore(c.hiI, I.w);
  c.stI = sterne(I.w, 46, 23); reihe(I.w, { y: 1236, h: [200, 360], farbe: '#253a6b', kappe: '#a9bce0', seed: 33 }); const hI = S('g', { transform: 'translate(745,1244) scale(0.8)' }, I.w); haus(hI); S('rect', { x: -900, y: 1238, width: 2900, height: 1500, fill: '#d5deef' }, I.w); S('rect', { x: -900, y: 1290, width: 2900, height: 1500, fill: '#3b4668' }, I.w);
  const aI = S('g', { transform: 'translate(990,1296) scale(3.7)' }, I.w); auto(aI, { farbe: '#ffb52e', schatten: '#dd8a12', licht: false }).set({ x: 0 }); c.flI1 = flocken(I.w, { n: 9, x0: 0, y0: 560, w: 1080, h: 740, seed: 91, r: [12, 18], v: [80, 130] });
  c.haI = S('path', { fill: '#ffffff' }, I.w); c.haI2 = S('path', { fill: '#dfe8f5' }, I.w); c.dach = S('path', { d: 'M 388 892 Q 520 750 640 680 Q 665 655 690 680 Q 810 750 942 892 Q 915 908 886 884 Q 790 790 665 728 Q 540 790 444 884 Q 408 914 388 892 Z', fill: '#ffffff' }, I.w); c.flI2 = flocken(I.w, { n: 150, x0: -120, y0: 540, w: 1320, h: 1400, seed: 93, r: [14, 32], v: [230, 430] }); c.thI = thermometer(I.w, { h: 520, ziffern: [0, -30] });

  c.fab = fabrik(svg); c.fl = flut(svg);

  // ---------- Text (HTML)
  const ov = new Overlay(DATA, { chip: 'Mythos oder Fakt?', folge: 22 }); c.ov = ov;
  const bl = (html, tIn, tOut, cls = 'hl s') => ov.block({ html, cls, top: cls === 'hl s' ? 335 : 338, tIn, tOut });
  const hook = '−30 GRAD: ZU KALT<br>ZUM <span class="y">SCHNEIEN?</span>';
  bl(hook, -1, tB - 0.1); bl(hook, tA2 + 0.25, 99);
  bl('<div class="l">WAS GLAUBST DU?</div><div class="row"><b class="m">MYTHOS?</b><b class="f">FAKT?</b></div>', tB + 0.12, tC - 0.1, 'wahl');
  bl('EINER SAGT<br>ES <span class="y">IMMER</span>', tC + 0.15, cC - 0.1); bl('„ZU KALT<br>FÜR <span class="y">SCHNEE!</span>“', cC + 0.08, tD - 0.1);
  bl('<span class="y">DAFÜR</span><br>SPRICHT', tD + 0.15, cD1 - 0.1); bl('SCHNEE BRAUCHT<br><span class="y">WASSERDAMPF</span>', cD1 + 0.08, cD2 - 0.1); bl('EISLUFT IST<br><span class="y">TROCKEN</span>', cD2 + 0.08, tE - 0.1);
  bl('BEI<br><span class="y">−30 GRAD</span>', tE + 0.15, tZw - 0.14); bl('<div class="n">1/12</div><div class="u">MAX. WASSERDAMPF JE KILO LUFT</div>', tZw - 0.02, tF - 0.1, 'zahl');
  bl('<span class="y">DAGEGEN</span><br>SPRICHT', tF + 0.15, cF1 - 0.1); bl('MITTEN IN DER<br><span class="y">ANTARKTIS</span>', cF1 + 0.08, cF2 - 0.1); bl('NOCH<br><span class="y">KÄLTER</span>', cF2 + 0.08, cF3 - 0.1); bl('ABER ALLES<br>IST <span class="y">WEISS</span>', cF3 + 0.08, tG - 0.1);
  bl('WAS TIPPST<br><span class="y">DU?</span>', tG + 0.15, cG - 0.2); const bG = bl('<div class="l">SCHREIB’S IN DIE KOMMENTARE:</div><div class="row"><b class="m">MYTHOS</b><b class="f">FAKT</b></div>', cG + 0.02, tH - 0.1, 'wahl');
  bl('DIE<br><span class="y">ANTWORT</span>', tH + 0.2, tMy3 - 0.12); ov.stamp({ text: 'MYTHOS', kind: 'rot', top: 350, tIn: tMy3 + 0.1, tOut: cH2 - 0.04 });
  bl('NIE<br><span class="y">ZU KALT</span>', cH2 + 0.1, cH3 - 0.1); bl('HÖCHSTENS<br><span class="y">ZU TROCKEN</span>', cH3 + 0.08, cH4 - 0.1); bl('SAGT DER US-<br><span class="y">WETTERDIENST</span>', cH4 + 0.08, tI - 0.1);
  const bI = bl('<div class="n">−30 °C</div><div class="u">ES SCHNEIT WENIG</div>', tI + 0.15, tJ - 0.1, 'zahl'); bl('MEHR <span class="y">FAKTEN</span>', tJ + 0.2, tA2 - 0.1, 'hl'); ov.block({ cls: 'hl xs', top: 478, tIn: tJ + 0.34, tOut: tA2 - 0.1, html: 'FRISCH AUS DER FABRIK' });
  c.T = { kG: [...bG.el.querySelectorAll('b')], n: bI.el.querySelector('.n'), u: bI.el.querySelector('.u') };
  const AN = c.AN = {}, an = (n) => (AN[n] = anker2d(-500, -500));
  ov.tag({ html: '0,32 g', cls: 'dark', anchor: an('e1'), off: [0, -62], tIn: tNur + 0.25, tOut: tF - 0.12 }); ov.tag({ html: '3,83 g', cls: 'yel', anchor: an('e2'), off: [0, -62], tIn: tWie + 0.4, tOut: tF - 0.12 });
  c.sounds = SOUNDS; return c;
}

const zahl = (v) => String(Math.round(v)).replace('-', '−') + ' °C';
function frame(t, c) {
  const sz = szene(t), tau = t >= tA2 ? t - DUR : t, Z = c.Z; for (const k in Z) Z[k].root.style.display = k === sz ? '' : 'none'; c.fab.g.style.display = sz === 'J' ? '' : 'none';
  const put = (n, K, x, y) => { const p = schirm(K, x, y); c.AN[n].x = p[0]; c.AN[n].y = p[1]; };
  const wahl = (T, s) => ['w', 'w2', 'w3', 'w4'].forEach((k, i) => T[k] && zeig(T[k], i + 1 === s));

  if (sz === 'A') { const K = KA(tau), u = tau + 40; setzK(Z.A.w, K);                       // tau läuft am Ende negativ -> nahtloser Loop
    const v = lerp(4, -30, eio(pr(tau, -1.9, 2.7))); tf(c.thA.g, 175, 1130, 0.94); c.thA.stand(v + 0.4 * Math.sin(u * 9) * (tau > 0.8 ? 1 : 0));
    const a = sstep(cA - 0.1, cA + 0.45, tau), zit = 2.2 * Math.sin(u * 34); c.mA.set({ x: 800 + zit, y: 1262, s: 1.2, blick: -1, lehne: 3 * a, kopf: -7 * a, arm: [lerp(34, 128, a), lerp(-190, -246, a) + 3 * Math.sin(u * 3)], arm2: [lerp(20, 26, a), -196] }); c.hA(u, 735, 868);
    const k = eo3(pr(tau, cA, 1.1)), x = 610 + 60 * Math.sin(u * 1.2) * (1 - k), y = lerp(430, 862, k) + 7 * Math.sin(u * 2.4); c.krA.set(x, y, 0.21 * (1 + 0.16 * puls(tau, tSchn + 0.1, 0.4)), u * 26); op(c.krA.g, pr(tau, cA, 0.2)); c.glA.setAttribute('cx', x.toFixed(1)); c.glA.setAttribute('cy', y.toFixed(1)); op(c.glA, 0.16 * pr(tau, tSchn - 0.1, 0.4));
    c.fr.forEach(([q, fx, fy, s, r, p]) => { q.set(fx, fy, s, r); q.wachs(clamp(pr(tau, -1.6 + p * 1.2, 1.5))); op(q.g, 0.42); }); }
  if (sz === 'B') { setzK(Z.B.w, KB(t)); const z = 5 * Math.sin(t * 38) * (t < tGl ? 1 : 0.25); c.woB.set(540 + z, 830 + 6 * Math.sin(t * 2), 1.08, 1.08 + 0.02 * Math.sin(t * 19)); c.woB.zapfen(pr(t, tB + 0.2, 1.3)); const ts = t < tGl ? t : tGl + (1 - Math.exp(-(t - tGl) * 5)) / 5; c.flB.update(ts, pr(t, tB + 0.2, 0.8)); }
  if (sz === 'C') { setzK(Z.C.w, KC(t)); const f = eo3(pr(t, tC + 0.15, 0.4)), w = Math.sin((t - tC) * 11) * f; c.mC.set({ x: 290, y: 1290, s: 1.16, lehne: 4 * f, kopf: -3 + 3 * w, arm: [lerp(20, 92, f) + 12 * w, lerp(-150, -352, f)], arm2: [-30, -150] }); c.hC(t, 0, 0, 1, 0); c.mC2.set({ x: 900, y: 1290, s: 0.98, blick: -1, kopf: 8 * Math.sin(t * 2.6), lehne: -3 });
    const e = back(clamp(pr(t, tImm - 0.1, 0.35))); tf(c.bC, 690, 745, 0.86 * e, 1.5 * Math.sin(t * 2)); c.krC.set(0, -20, 0.43, t * 22); const q = back(clamp(pr(t, tZu + 0.14, 0.25))); tf(c.voC, 0, -20, 1.12 * q + 0.0001); op(c.voC, t > tZu + 0.14 ? 1 : 0); }
  if (sz === 'D') { const s2 = t >= cD2; wahl(Z.D, s2 ? 2 : 1);
    if (!s2) { setzK(Z.D.w, KD(t)); const k = lerp(0.16 * eo3(pr(t, tD + 0.1, 0.7)), 1, sstep(0, 1, pr(t, tSchnee - 0.05, 1.35))); c.krD.wachs(k); c.krD.set(540, 940, 1.02, 9 * (t - tD)); op(c.gD, 0.16 + 0.06 * Math.sin(t * 5));
      c.dD.forEach(([e, a, R, s, p, g], i) => { const q = mod(t * s + p, 1), r = lerp(R, 300 * k * 0.8 + 20, q * q), w = a + 0.7 * q; tf(e, 540 + r * Math.cos(w), 940 + r * Math.sin(w), g * (1 - 0.6 * q), (w * 180) / Math.PI + 90); op(e, Math.min(1, q * 5) * Math.min(1, (1 - q) * 5) * pr(t, tSchnee - 0.2 + i * 0.006, 0.3)); }); }
    else { setzK(Z.D.w2, KD2(t)); c.tD.forEach(([e, x, y, i]) => { const q = pr(t, tEis + 0.12 + i * 0.12, 0.45); tf(e, x + 5 * Math.sin(t * 3 + i), y - 60 * q + 8 * Math.sin(t * 2.2 + i * 2), 1.15 * (1 - eio(q)) + 0.0001); op(e, 1 - q); }); c.daD(t, 700, 1010, 1, 0.9 * (1 - pr(t, tTro, 0.5))); } }
  if (sz === 'E') { const K = KE(t); setzK(Z.E.w, K); const q = pr(t, tNur + 0.02, 0.4), y = lerp(-350, -196, q * q), sq = puls(t, tNur + 0.42, 0.22), e0 = back(pr(t, tNur + 0.02, 0.2)); op(c.tE1, q > 0 ? 1 : 0); c.tE1.setAttribute('transform', `translate(0,${y.toFixed(1)}) scale(${(1.25 * e0 * (1 + 0.2 * sq) + 0.0001).toFixed(3)},${(1.25 * e0 * (1 - 0.22 * sq) + 0.0001).toFixed(3)})`); c.fuE.update(t, tNur + 0.36, 290, 1060, 0.8, 0.6);
    c.tE2.forEach((e, i) => { const u = pr(t, tWie - 0.04 + i * 0.033, 0.26), x = -96 + (i % 3) * 96, yy = -186 - Math.floor(i / 3) * 74; tf(e, x, lerp(yy - 70, yy, u * u), 0.7 * back(u) + 0.0001, 0); op(e, u > 0 ? 1 : 0); }); put('e1', K, 290, 750); put('e2', K, 780, 750); }
  if (sz === 'F') { const s = t < cF2 ? 1 : t < cF3 ? 2 : 3; wahl(Z.F, s);
    if (s === 1) { setzK(Z.F.w, KF(t)); c.an.setAttribute('transform', `translate(540,950) rotate(${(-14 + 10 * eo3(pr(t, tF, 2.2))).toFixed(2)})`); const p = pr(t, tHerz + 0.05, 0.35), e = back(p); tf(c.pin, 580, lerp(700, 925, eo3(p)), 0.62 * e + 0.0001); op(c.pin, p > 0 ? 1 : 0); const q = mod((t - tHerz) * 1.1, 1); c.pr.setAttribute('cx', 580); c.pr.setAttribute('cy', 925); c.pr.setAttribute('r', (70 * q).toFixed(1)); op(c.pr, p >= 1 ? 1 - q : 0); }
    if (s === 2) { setzK(Z.F.w2, KF2(t)); c.drift.update(t * 1 + 3, 1); c.mF.set({ x: 655 + 2 * Math.sin(t * 33), y: 1276, s: 0.62, blick: -1, arm: [30, -200], arm2: [24, -190], kopf: -4 }); c.hF(t, 622, 1070, -1, 0.9); tf(c.thF.g, 790, 1150, 0.9); c.thF.stand(lerp(-24, -52, eio(pr(t, tKae - 0.25, 0.75)))); }
    if (s === 3) { const q = eio(pr(t, cF3 + 0.12, 1.5)); setzK(Z.F.w3, { cx: 540, cy: lerp(990, 1140, q), z: lerp(1.3, 0.72, q) }); c.flF.update(t, 1, 980); c.mark.setAttribute('d', `M 880 990 L 880 ${lerp(1000, 2300, q).toFixed(0)}`); } }
  if (sz === 'G') { setzK(Z.G.w, KG(t)); c.woG.set(540, 930 + 8 * Math.sin(t * 2.2), 0.98 * (1 + 0.012 * Math.sin(t * 6)), 0.98, 1.5 * Math.sin(t * 1.7)); c.woG.zapfen(1); c.bG.forEach(([g, x, y, s, i]) => { const e = back(clamp(pr(t, tG + 0.28 + i * 0.2, 0.3))); tf(g, x, y + 8 * Math.sin(t * 2.5 + i), s * e + 0.0001, 4 * Math.sin(t * 2 + i)); });
    c.T.kG.forEach((b, i) => { b.style.transform = `scale(${(1 + 0.1 * puls(t, i ? tFa2 : tMy2, 0.35)).toFixed(4)})`; }); }
  if (sz === 'H') { const s = t < cH2 ? 1 : t < cH3 ? 2 : t < cH4 ? 3 : 4; wahl(Z.H, s);
    if (s === 1) { setzK(Z.H.w, KH(t)); const b = tMy3 + 0.12, sp = pr(t, tAntw, tMy3 - tAntw), po = t >= b ? 1 : 0, zi = 9 * sp * Math.sin(t * 46) * (1 - po); c.woH.set(540 + zi, 860, (1 + 0.14 * sp) * (po ? 1.14 - 0.14 * eo3(pr(t, b, 0.3)) : 1), (1 + 0.08 * sp) * (po ? 0.9 + 0.1 * eo3(pr(t, b, 0.3)) : 1)); c.woH.zapfen(po ? 1 - pr(t, b, 0.1) : 1); c.flH.update(t, po ? eo3(pr(t, b, 0.35)) : 0); c.swH(t, b, 260, 820, 1000, 1.2); c.fuH.update(t, b, 540, 900, 2.0, 0.8); op(c.riH, 0.15 + 0.07 * Math.sin(t * 6)); }
    if (s === 2) { setzK(Z.H.w2, KH2(t)); c.flH2.update(t, 1); tf(c.thH.g, 490, 1140, 0.98); c.thH.stand(lerp(-20, -56, eio(pr(t, tNie - 0.05, 0.85)))); }
    if (s === 3) { setzK(Z.H.w3, KH3(t)); const q = eio(pr(t, tHoe, 0.75)), w = 4 * Math.sin(t * 26) * q; c.woH3.set(540 + w, 850, 1.05 * (1 - 0.42 * q), 1.05 * (1 + 0.16 * q), w * 0.5); c.pfH.forEach(([g, d]) => tf(g, 540 + d * (lerp(445, 300, q) + 8 * Math.sin(t * 12)), 870, 1, d > 0 ? 180 : 0));
      const f = pr(t, tTr2 - 0.12, 0.75), y = lerp(1010, 1190, f * f), m = pr(t, tTr2 + 0.2, 0.2); tf(c.trH, 540, y, 0.8 * pr(t, tTr2 - 0.16, 0.15) * (1 - m) + 0.0001); op(c.trH, 1 - m); c.krH.set(540, y, 0.2 * back(m) + 0.0001, t * 60); op(c.krH.g, m); }
    if (s === 4) { setzK(Z.H.w4, KH4(t)); tf(c.raH.g, 540, 900, 1.0); c.raH.update(t - cH4 + 0.6); } }
  if (sz === 'I') { const K = KI(t), w = eio(pr(t, tRi - 0.05, 0.9)), h = sstep(tRi + 0.15, tJ - 0.15, t); setzK(Z.I.w, K); op(c.hiI, w); op(c.stI, 1 - w); tf(c.thI.g, 150, 1150, 0.9); const v = lerp(-30, -1, w); c.thI.stand(v); c.T.n.textContent = zahl(v); c.T.u.textContent = t < tRi - 0.05 ? 'ES SCHNEIT WENIG' : v < -6 ? 'ES WIRD MILDER' : 'KNAPP UNTER NULL: VIEL SCHNEE';
    c.flI1.update(t, 1); c.flI2.update(t, eo3(pr(t, tRi, 1.1))); const y = lerp(1312, 1108, h); const hh = (o, a) => `M -900 ${(y + o).toFixed(1)} Q -300 ${(y + o - a).toFixed(1)} 200 ${(y + o).toFixed(1)} Q 480 ${(y + o + a * 0.6).toFixed(1)} 760 ${(y + o - a * 0.7).toFixed(1)} T 1900 ${(y + o).toFixed(1)} L 1900 2800 L -900 2800 Z`; c.haI.setAttribute('d', hh(0, 70 * h)); c.haI2.setAttribute('d', hh(150, 60)); op(c.haI, pr(h, 0, 0.12)); op(c.haI2, pr(h, 0.05, 0.2));
    op(c.dach, pr(h, 0.1, 0.3)); }
  if (sz === 'J') c.fab.update(t - tJ);

  let fk = 0, ff = FLUTEN[0]; for (const f of FLUTEN) { const k = (t - (f[0] - 0.2)) / 0.4; if (k > 0 && k < 1) { fk = k; ff = f; } } c.fl(fk, ff[1], ff[2]);
  c.ov.update(t, null, KAM2D);
}

boot({ DUR, build, frame });
