// EPISODE (STIL FLACH, Nachtlauf 18.12.2026 17:30) – Mythos oder Fakt? #23: „Deine Rotweinsoße köchelt 15 Minuten: Ist der Alkohol weg?“ → MYTHOS (Auflösung erst am Ende).
// Quellen: USDA Table of Nutrient Retention Factors, Release 6 (eingerührt und geköchelt: 15 min 40 %, 30 min 35 %, 1 h 25 %, 2 h 10 %, 2,5 h 5 %; flambiert 75 %), zitiert von der
//          Idaho State University 2019; Augustin u. a. 1992, J Am Diet Assoc (4–85 % je nach Zubereitung); Uni Kopenhagen/Snitkjaer 2017, Food Chemistry (Menge hängt stark von Topf und Einkochen ab).
// BILDIDEE: 1 gelber Tropfen = 5 % vom Alkohol. Im aufgeschnittenen Topf bleiben genau 8 von 20 (40 %), dann 1 von 20 (5 %), in der Pfanne 15 von 20 (75 %).
// PLAN (eine Handlung pro Absatz, Bewegung startet auf dem Wort), 17:30 an geradem Tag = MIT Kaltstart (K8):
//  0 Kalt      E · 0,8 s Stichflamme aus der Pfanne, Blitz, dann
//  1 Hook      A · Winterabend am Herd: Koch rührt, Wecker läuft auf 15; „Ist“: nah an den Topf, gelbe Tropfen steigen mit dem Dampf auf.
//  2 Frage     B · Deckel hebt sich, ein Alkohol-Tropfen schaut heraus; „glaubst“: er schaut dich an.
//  3 Küche     C · Koch gießt Rotwein in den Topf; „Der“: Sprechblase nah, Tropfen löst sich in Dampf auf.
//  4 Dafür     D · Zwei Kolben, Thermometer steigt: bei 78 kocht der gelbe, bei 100 der blaue.
//  5 Flamme    E · Dunkle Küche, Stichflamme aus der Pfanne (Wow 1).
//  6 Dagegen   F · Unter der Lupe: gelbe und blaue Tropfen wirbeln ineinander; „Forscher“: Labor, Lupe fährt über Pfanne, Topf, Auflaufform.
//  7 Bitte     G · Marken-Blau: Waage kippt zwischen rot und grün.
//  8 Urteil    H · Topf steht unter Druck, Deckel fliegt, Stempel (Wow 2); Topf im Schnitt: 12 von 20 Tropfen entweichen; Tabelle mit fallenden Balken.
//  9 Zeit      I · Wecker rast 2,5 Stunden, nur 1 Tropfen bleibt; Pfanne im Schnitt: Feuer geht aus, 15 Tropfen glühen (Wow 3).
// 10 Ende      · Fabrik-Abspann, „Also“ → zurück an den Herd (Loop).
import { boot } from '../stil3d/core/boot.js';
import { Overlay } from '../stil3d/core/overlay.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { clamp, lerp, pr, sstep, eo3, eio, back, mulberry32 } from '../stil3d/core/util.js';
import { S, F, buehne2d, KAM2D, anker2d, flut } from '../flach/flach.js';
import { mod, puls, zeig, tf, op, verlauf, mensch, schneewolke, funken, fabrik, flocken, thermometer } from '../flach/objekte.js';
import { ALK, ALK2, WEIN, WEIN2, alk, dampf, topf, schnitt, feuer, pfanne, wecker, gas, kolben, flasche, kochmuetze } from '../flach/kueche.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);

// ---------- Zeitplan
const tB = absatz(2) - 0.06, tC = absatz(3) - 0.08, tD = absatz(4) - 0.06, tE = absatz(5) - 0.05, tF = absatz(6) - 0.04, tG = absatz(7) - 0.06, tH = absatz(8) - 0.1, tI = absatz(9) - 0.05, tJ = absatz(10) - 0.05, tA2 = wt('Also') - 0.05;
const t15 = wt('15'), tIst = wt('Ist'), tWeg = wt('weg'), tWas = wt('Was'), tGl = wt('glaubst'), tKue = wt('Küche'), tDer = wt('Der', 0, { ab: 8 }), tVerk = wt('verkocht'), tAlk = wt('Alkohol', 1), tSied = wt('siedet'), t78 = wt('78'), tWa = wt('Wasser'), t100 = wt('100');
const tFla = wt('Flambieren'), tBre = wt('brennen'), tEr = wt('Er', 0, { ab: 17.3 }), tMi = wt('mischt'), tFo = wt('Forscher'), tNg = wt('nachgemessen'), tKomm = wt('Kommentare'), tMy2 = wt('Mythos', 1), tFa2 = wt('Fakt', 0, { ab: 22 });
const tAntw = wt('Antwort'), tMy3 = wt('Mythos', 2), tRund = wt('Rund'), t40 = wt('40'), tBl = wt('bleiben'), tSagt = wt('sagt'), tUS = wt('US'), t25 = wt('2,5'), tNoch = wt('noch'), t5 = wt('5', 0, { ab: 30.6 }), tUnd = wt('Und'), tFl2 = wt('flambiert'), t75 = wt('75');
const szene = (t) => (t < tB ? 'A' : t < tC ? 'B' : t < tD ? 'C' : t < tE ? 'D' : t < tF ? 'E' : t < tG ? 'F' : t < tH ? 'G' : t < tI ? 'H' : t < tJ ? 'I' : t < tA2 ? 'J' : 'A');
const FLUTEN = [[tB, '#1d6b74', F.gelb], [tC, '#a8452f', F.gelb], [tD, '#2c3f8a', F.gelb], [tE, '#1a1024', '#ff8a24'], [tF, '#0f5a6e', '#ffffff'], [tG, F.marke, F.gelb], [tH, '#5a1030', F.gelb], [tI, '#8a4a12', F.gelb], [tJ, F.gelb, F.tinte], [tA2, '#7a3b2a', F.gelb]];
const cA = tIst - 0.06, cB = tWas - 0.06, cC = tDer - 0.06, cD1 = tAlk - 0.08, cD2 = tWa - 0.06, cE = wt('siehst') - 0.05, cF = tFo - 0.06, cG = tMy2 - 0.06, cH1 = tMy3 - 0.1, cH2 = tRund - 0.06, cH3 = tSagt - 0.06, cI = tUnd - 0.06, cI2 = t75 - 0.08;
const KALT = 0.8, KALT_AB = tFla + 0.2;
window.__ffSchnitte = [KALT, cA, tB, cB, tC, cC, tD, cD1, cD2, tE, cE, tF, cF, tG, cG, tH, cH1, cH2, cH3, tI, tNoch, cI, cI2, tJ, tA2];

// ---------- Töne
const SOUNDS = [], ton = (t, art, g = 0.6) => SOUNDS.push([+t.toFixed(3), art, g]);
ton(0.16, 'swipe', 0.5); ton(0.5, 'hit', 0.5);
for (let i = 0; i < 5; i++) ton(t15 - 0.45 + i * 0.12, 'tick', 0.42); ton(t15 + 0.2, 'ding', 0.5); ton(cA, 'swipe', 0.4); ton(tWeg, 'pop', 0.45);
FLUTEN.forEach(([t]) => ton(t - 0.12, 'whoosh', 0.55));
ton(tB + 0.22, 'pop', 0.5); ton(tB + 0.36, 'pop', 0.5); for (let i = 0; i < 4; i++) ton(tB + 0.7 + i * 0.12, 'tick', 0.38); ton(tGl, 'pop', 0.5);
ton(tKue, 'pop', 0.4); for (let i = 0; i < 4; i++) ton(tC + 0.5 + i * 0.16, 'tick', 0.36); ton(cC, 'swipe', 0.4); ton(tVerk + 0.1, 'pop', 0.45); ton(tVerk + 0.45, 'swipe', 0.35);
ton(cD1, 'swipe', 0.4); for (let i = 0; i < 6; i++) ton(tSied - 0.2 + i * 0.1, 'tick', 0.42); ton(t78 + 0.1, 'ding', 0.5); ton(t78 + 0.45, 'pop', 0.4); ton(cD2, 'swipe', 0.4); for (let i = 0; i < 5; i++) ton(t100 - 0.5 + i * 0.09, 'tick', 0.42); ton(t100 + 0.1, 'ding', 0.5);
ton(tFla + 0.05, 'whoosh', 0.65); ton(tFla + 0.32, 'hit', 0.6); ton(tBre + 0.05, 'hit', 0.4);
ton(tMi, 'swipe', 0.45); for (let i = 0; i < 5; i++) ton(tMi + 0.2 + i * 0.13, 'pop', 0.34); ton(cF, 'swipe', 0.4); for (let i = 0; i < 3; i++) ton(tNg - 0.1 + i * 0.3, 'ding', 0.36);
ton(tG + 0.35, 'pop', 0.45); ton(tG + 0.75, 'pop', 0.45); ton(tMy2, 'pop', 0.55); ton(tFa2, 'pop', 0.55);
for (let i = 0; i < 5; i++) ton(tAntw + i * 0.12, 'tick', 0.42); ton(tMy3 - 0.2, 'whoosh', 0.55); ton(tMy3 + 0.1, 'thud', 0.9); ton(tMy3 + 0.4, 'swipe', 0.35);
for (let i = 0; i < 10; i++) ton(tRund + 0.04 + i * 0.1, 'pop', 0.34); ton(tBl, 'ding', 0.5); ton(cH3, 'swipe', 0.4); for (let i = 0; i < 5; i++) ton(tUS + i * 0.17, 'pop', 0.42);
for (let i = 0; i < 9; i++) ton(tI + 0.2 + i * 0.12, 'tick', 0.45); ton(t5, 'hit', 0.55); ton(cI, 'whoosh', 0.55); for (let i = 0; i < 5; i++) ton(tFl2 + 0.15 + i * 0.12, 'pop', 0.34); ton(t75 + 0.02, 'hit', 0.65); ton(t75 + 0.4, 'ding', 0.5); ton(tJ + 0.34, 'pop', 0.5);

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
const KA = kam([[-9, 540, 960, 1.0], [cA, 440, 878, 1.32, 0.5]]);
const KB = kam([[tB, 540, 960, 1.04], [cB, 540, 900, 1.32]]);
const KC = kam([[tC, 540, 975, 1.0], [cC, 690, 800, 1.42]]);
const KD = kam([[tD, 540, 960, 0.96], [cD1, 430, 958, 1.17], [cD2, 640, 958, 1.17]]);
const KE = kam([[tE, 560, 960, 1.0], [cE, 520, 978, 1.1, 1.0]]);
const KF = kam([[tF, 540, 950, 0.96], [tMi - 0.1, 540, 940, 1.06, 1.1]]), KF2 = kam([[tF, 540, 960, 0.95], [cF, 540, 970, 1.04, 1.0]]);
const KG = kam([[tG, 540, 960, 1.05], [cG, 540, 975, 0.97]]);
const KH = kam([[tH, 540, 960, 1.2, 0.3], [cH1, 540, 960, 1.0, 0.3]]), KH2 = kam([[tH, 540, 960, 0.92], [cH2, 540, 965, 1.0, 1.6]]), KH3 = kam([[tH, 540, 960, 0.9], [cH3, 540, 950, 1.0, 0.8]]);
const KI = kam([[tI, 540, 965, 1.0], [tNoch - 0.1, 520, 985, 1.06, 0.6]]), KI2 = kam([[tI, 540, 960, 0.98], [cI2, 540, 1010, 1.1, 0.4]]);

async function build() {
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const { svg, defs } = buehne2d({}); const Z = {}, c = { Z };
  const welt = (id, stops, n = 1) => { const root = S('g', {}, svg); S('rect', { width: 1080, height: 1920, fill: verlauf(defs, 'h' + id, stops) }, root); S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, root); Z[id] = { root, w: S('g', {}, root) }; for (let i = 2; i <= n; i++) Z[id]['w' + i] = S('g', {}, root); return Z[id]; };
  const voll = (p, id, stops) => { S('rect', { x: -900, y: -900, width: 2900, height: 3800, fill: verlauf(defs, id, stops) }, p); S('rect', { x: -900, y: -900, width: 2900, height: 3800, fill: 'url(#fl-punkte)' }, p); };
  const rund = (id, f, a) => { const g = S('radialGradient', { id }, defs); for (const [o, k] of [[0, a], [0.5, a * 0.5], [1, 0]]) S('stop', { offset: o, 'stop-color': f, 'stop-opacity': k }, g); return `url(#${id})`; };
  const tisch = (p, y, oben, front) => { S('rect', { x: -900, y: y + 30, width: 2900, height: 1600, fill: front }, p); S('rect', { x: -900, y, width: 2900, height: 34, fill: oben }, p); };
  const kacheln = (p, y0, y1, f, o = 0.1) => { let d = ''; for (let y = y0; y <= y1; y += 92) d += `M -500 ${y} H 1600 `; for (let x = -490; x < 1600; x += 92) d += `M ${x} ${y0} V ${y1} `; S('path', { d, stroke: f, 'stroke-width': 5, opacity: o, fill: 'none' }, p); };
  const koch = (p, o = {}) => { const m = mensch(p, { mantel: '#f3efe6', akzent: '#c8442f', hut: 'haar', schal: false, hand: '#e8b48c', ...o }); kochmuetze(m); return m; };
  const regal = (p, x, y, w, f) => { S('rect', { x, y, width: w, height: 16, rx: 6, fill: f }, p); let q = x + 34, i = 0; const fa = ['#d9573b', '#e9b949', '#3f9c8f', '#f1e7d2', '#8c5aa8']; while (q < x + w - 50) { const h = 62 + (i * 37) % 40; S('rect', { x: q - 22, y: y - h, width: 52, height: h, rx: 10, fill: fa[i % 5] }, p); S('rect', { x: q - 18, y: y - h - 12, width: 44, height: 16, rx: 6, fill: '#3a241c' }, p); q += 74; i++; } };

  // A – am Herd
  const A = welt('A', [[0, '#3a1620'], [0.5, '#a04a34'], [1, '#e08a52']]).w; S('rect', { x: -900, y: 540, width: 2900, height: 720, fill: '#c96f48' }, A); kacheln(A, 540, 1240, '#ffe0bd', 0.28); S('rect', { x: -900, y: 526, width: 2900, height: 18, fill: '#7a3524' }, A);
  { const id = 'cpFenster', cp = S('clipPath', { id }, defs); S('rect', { x: 84, y: 600, width: 250, height: 250 }, cp); S('rect', { x: 64, y: 580, width: 290, height: 290, rx: 12, fill: '#f5ead8' }, A); const w = S('g', { 'clip-path': `url(#${id})` }, A); S('rect', { x: 84, y: 600, width: 250, height: 250, fill: '#1b2a5c' }, w); S('path', { d: 'M 60 820 Q 190 770 360 826 L 360 880 L 60 880 Z', fill: '#e8eefb' }, w); S('path', { d: 'M 250 812 l 34 -96 l 34 96 Z M 256 776 l 28 -86 l 28 86 Z', fill: '#17415a' }, w); c.flA = flocken(w, { n: 22, x0: 70, y0: 590, w: 280, h: 270, seed: 5, r: [5, 9], v: [40, 80] }); S('rect', { x: 203, y: 600, width: 12, height: 250, fill: '#f5ead8' }, A); S('rect', { x: 84, y: 716, width: 250, height: 12, fill: '#f5ead8' }, A); S('rect', { x: 46, y: 862, width: 326, height: 20, rx: 8, fill: '#7a3524' }, A); }
  regal(A, 420, 690, 220, '#7a3524'); c.glA = S('circle', { cx: 370, cy: 960, r: 360, fill: '#ffd79a', opacity: 0.16 }, A);
  c.mA = koch(A); tisch(A, 1236, '#f1e3cd', '#3a1c1a'); S('rect', { x: 100, y: 1226, width: 540, height: 18, rx: 9, fill: '#1c1a20' }, A); for (let i = 0; i < 3; i++) { S('circle', { cx: 190 + i * 180, cy: 1500, r: 40, fill: '#f1e3cd' }, A); S('rect', { x: 185 + i * 180, y: 1466, width: 10, height: 34, rx: 5, fill: '#c8442f' }, A); }
  c.gaA = gas(A, { b: 190 }); c.daA = dampf(A, { n: 18, seed: 3, deck: 0.34 }); c.toA = topf(A, { b: 232, h: 236, farbe: '#e9b949', dunkel: '#c08d28', rand: '#fff3d6' }); c.loA = S('path', { fill: 'none', stroke: '#8a5a34', 'stroke-width': 20, 'stroke-linecap': 'round' }, c.toA.rein); c.alA = Array.from({ length: 6 }, () => alk(A)); c.weA = wecker(A, { R: 82 });

  // B – der Tropfen schaut heraus
  const B = welt('B', [[0, '#06262e'], [1, '#1d7a80']]).w; S('circle', { cx: 540, cy: 930, r: 420, fill: '#7ff0e6', opacity: 0.08 }, B); tisch(B, 1240, '#8fd6cf', '#0d3c42'); c.daB = dampf(B, { n: 18, seed: 9, deck: 0.28 }); c.toB = topf(B, { b: 275, h: 290, farbe: '#e2583e', dunkel: '#b23a26', rand: '#ffe9df', deckel: true }); c.alB = alk(c.toB.rein, { augen: true }); c.toB.g.insertBefore(c.toB.deckel, c.toB.rein);

  // C – „Der verkocht doch!“
  const C = welt('C', [[0, '#3d1330'], [0.5, '#a8452f'], [1, '#f0a35e']]).w; kacheln(C, 600, 1240, '#ffd9a8', 0.16); S('rect', { x: -900, y: 560, width: 1010, height: 30, rx: 8, fill: '#5c2418' }, C); for (const [x, h] of [[-20, 120], [70, 160]]) { S('rect', { x: x - 5, y: 590, width: 10, height: h, fill: '#e9d2b0' }, C); S('circle', { cx: x, cy: 600 + h, r: 34, fill: '#d98b45' }, C); }
  c.mC = koch(C, { bart: '#f1ede4', hose: ['#3a2a26', '#4a3630'] }); tisch(C, 1240, '#ffe0b0', '#4a1c18'); c.toC = topf(C, { b: 190, h: 200, farbe: '#3f9c8f', dunkel: '#2c756b' }); c.daC = dampf(C, { n: 12, seed: 6 }); c.giC = S('path', { fill: 'none', stroke: WEIN2, 'stroke-width': 17, 'stroke-linecap': 'round' }, C); c.fsC = flasche(C); c.hdC = S('circle', { r: 25, fill: '#e8b48c' }, C);
  const bc = c.bC = S('g', {}, C), BP = 'M -215 -150 Q -215 -190 -175 -190 L 175 -190 Q 215 -190 215 -150 L 215 110 Q 215 150 175 150 L -60 150 L -176 226 L -150 150 Q -215 150 -215 110 Z'; S('path', { d: BP, fill: '#000', opacity: 0.2, transform: 'translate(10,12)' }, bc); S('path', { d: BP, fill: '#f8f5ee' }, bc); c.daC2 = dampf(bc, { n: 16, seed: 21, farbe: '#b9c6d8', deck: 0.75, r: [18, 46] }); c.alC = alk(bc, { augen: true, farbe: '#ffb520' }); c.toC2 = topf(bc, { b: 92, h: 74, farbe: '#3f9c8f', dunkel: '#2c756b', rand: '#cfe6e2' });

  // D – Siedepunkte
  const D = welt('D', [[0, '#0b1238'], [0.6, '#2c3f8a'], [1, '#5b74c8']]).w; tisch(D, 1240, '#9fb2f0', '#17235c'); for (const x of [215, 835]) { S('circle', { cx: x, cy: 1020, r: 230, fill: x < 500 ? ALK : '#58bdf5', opacity: 0.1 }, D); S('path', { d: `M ${x - 130} 1240 L ${x - 108} 1130 L ${x + 108} 1130 L ${x + 130} 1240`, fill: 'none', stroke: '#0b1238', 'stroke-width': 16, 'stroke-linejoin': 'round' }, D); }
  c.gaD = [215, 835].map((x) => { const q = gas(D, { b: 62, n: 5 }); tf(q.g, x, 1186, 1); return q; }); c.daD = [dampf(D, { n: 12, seed: 4, farbe: ALK2, deck: 0.5, r: [16, 46] }), dampf(D, { n: 12, seed: 5, farbe: '#d9f1ff', deck: 0.5, r: [16, 46] })]; c.koD = [kolben(D), kolben(D, { farbe: '#3fa4ea', hell: '#a6dcff', seed: 7 })]; c.thD = thermometer(D, { h: 500, vmax: 120, vmin: 0, ziffern: [0, 100] });

  // E – Flambieren
  const E = welt('E', [[0, '#0c0714'], [0.6, '#2a1230'], [1, '#5c2030']]).w; kacheln(E, 560, 1240, '#ffb46b', 0.08); c.glE = S('circle', { cx: 480, cy: 880, r: 620, fill: rund('glE', '#ff8a24', 0.6) }, E); regal(E, 690, 700, 300, '#1c0d18');
  tisch(E, 1262, '#6b2a30', '#1c0a14'); c.gaE = gas(E, { b: 200 }); c.pfE = pfanne(E, { b: 290, h: 120 }); c.feE = feuer(E, { n: 11, seed: 6, funkenN: 40 }); c.ecE = S('g', {}, E); { const P2 = pfanne(c.ecE, { b: 290, h: 120 }); P2.g.childNodes.forEach((n, i) => { if (i < 6) n.style.display = 'none'; }); } c.arE = S('g', {}, E); S('path', { d: 'M 10 -14 L 420 30 L 420 150 L 10 34 Z', fill: '#f3efe6' }, c.arE); S('path', { d: 'M 10 10 L 420 92 L 420 150 L 10 34 Z', fill: '#cfc8ba' }, c.arE); S('rect', { x: -70, y: -40, width: 104, height: 80, rx: 34, fill: '#e8b48c' }, c.arE); for (let i = 0; i < 4; i++) S('rect', { x: -66 + i * 23, y: 2, width: 20, height: 44, rx: 10, fill: '#d99c74' }, c.arE);
  c.fuE = funken(E, { n: 30, seed: 11 });

  // F – Mischung unter der Lupe / Labor
  const Fz = welt('F', [[0, '#04202c'], [1, '#12708a']], 2); const id = 'cpLupe', cp = S('clipPath', { id }, defs); S('circle', { cx: 540, cy: 935, r: 322 }, cp); S('path', { d: 'M 770 1165 L 1010 1405', stroke: '#14181f', 'stroke-width': 74, 'stroke-linecap': 'round' }, Fz.w); S('path', { d: 'M 770 1165 L 820 1215', stroke: '#f5f2e9', 'stroke-width': 50 }, Fz.w); S('circle', { cx: 540, cy: 935, r: 352, fill: '#f5f2e9' }, Fz.w);
  const lu = S('g', { 'clip-path': `url(#${id})` }, Fz.w); S('rect', { x: 200, y: 600, width: 700, height: 700, fill: '#4a0f28' }, lu); c.wF = S('g', {}, lu); c.mF = []; { const r = mulberry32(12); for (let i = 0; i < 52; i++) { const gelb = i % 2, a = r() * 6.283, q = Math.sqrt(r()) * 296; c.mF.push({ a: alk(c.wF, gelb ? {} : { farbe: '#3fa4ea', hell: '#c9eaff' }), gelb, sx: (r() - 0.5) * 560, sy: (gelb ? -1 : 1) * (40 + r() * 230), a0: a, q, ph: r() * 6.3, s: 0.78 + 0.3 * r() }); } } S('path', { d: 'M 296 820 Q 350 690 470 648', fill: 'none', stroke: '#fff', 'stroke-width': 20, 'stroke-linecap': 'round', opacity: 0.55 }, Fz.w);
  voll(Fz.w2, 'hF2', [[0, '#0d3a44'], [1, '#2f9c95']]); S('circle', { cx: 540, cy: 900, r: 400, fill: '#bff3ec', opacity: 0.09 }, Fz.w2); c.frF = [mensch(Fz.w2, { mantel: '#f7fafc', akzent: F.gelb, hut: 'haar', haar: '#2b2430', schal: false, hand: '#e8b48c' }), mensch(Fz.w2, { mantel: '#f7fafc', akzent: F.gelb, hut: 'haar', haar: '#b5552e', haut: '#c98d62', schal: false, hand: '#c98d62' })]; tisch(Fz.w2, 1230, '#e7fbf8', '#0c4a4c');
  const pF = pfanne(Fz.w2, { b: 120, h: 56 }); pF.set(220, 1228, 1); c.feF = feuer(Fz.w2, { n: 6, seed: 3, funkenN: 8 }); c.feF.set(220, 1174); const tF2 = topf(Fz.w2, { b: 116, h: 130, farbe: '#e9b949', dunkel: '#c08d28' }); tF2.set(540, 1228); c.toF = tF2; c.daF = dampf(Fz.w2, { n: 10, seed: 8, r: [14, 36] });
  const of = S('g', { transform: 'translate(850,1228)' }, Fz.w2); S('path', { d: 'M -124 -84 L 124 -84 L 104 0 L -104 0 Z', fill: '#e2583e' }, of); S('path', { d: 'M 60 -84 L 124 -84 L 104 0 L 48 0 Z', fill: '#b23a26' }, of); S('path', { d: 'M -116 -84 Q -90 -134 -50 -112 Q -10 -150 30 -114 Q 80 -134 116 -84 Z', fill: '#f2c25a' }, of); S('path', { d: 'M -80 -98 q 14 -14 30 -4 M -6 -112 q 18 -12 34 2 M 60 -100 q 12 -10 24 0', stroke: '#c9822a', 'stroke-width': 9, 'stroke-linecap': 'round', fill: 'none' }, of);
  c.luF = S('g', {}, Fz.w2); S('path', { d: 'M 92 92 L 196 196', stroke: '#14181f', 'stroke-width': 38, 'stroke-linecap': 'round' }, c.luF); S('circle', { r: 128, fill: '#dffcff', opacity: 0.26 }, c.luF); S('circle', { r: 128, fill: 'none', stroke: F.gelb, 'stroke-width': 24 }, c.luF); S('path', { d: 'M -78 -40 Q -54 -80 -14 -90', fill: 'none', stroke: '#fff', 'stroke-width': 13, 'stroke-linecap': 'round' }, c.luF);

  // G – Waage
  const G = welt('G', [[0, '#1f5fb0'], [1, '#1a5299']]).w; S('rect', { x: -900, y: 1262, width: 2900, height: 1400, fill: '#123f7c' }, G); S('circle', { cx: 540, cy: 900, r: 400, fill: '#8fc0ff', opacity: 0.1 }, G); S('rect', { x: 526, y: 720, width: 28, height: 500, rx: 12, fill: '#0c2b57' }, G); S('path', { d: 'M 400 1262 Q 410 1200 540 1196 Q 670 1200 680 1262 Z', fill: '#0c2b57' }, G); c.baG = S('g', {}, G); S('rect', { x: -320, y: -15, width: 640, height: 30, rx: 15, fill: F.gelb }, c.baG); S('circle', { r: 34, fill: F.gelb }, c.baG); S('circle', { r: 14, fill: '#0c2b57' }, c.baG);
  c.scG = [0, 1].map((i) => { const g = S('g', {}, G); S('path', { d: 'M 0 0 L -120 210 M 0 0 L 120 210', stroke: '#dbe8ff', 'stroke-width': 8 }, g); const k = S('g', {}, g); S('rect', { x: -84, y: 40, width: 168, height: 168, rx: 34, fill: i ? F.gruen : F.rot }, k); S('path', { d: i ? 'M -44 126 L -12 160 L 48 88' : 'M -38 86 L 38 162 M 38 86 L -38 162', fill: 'none', stroke: '#fff', 'stroke-width': 25, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, k); S('path', { d: 'M -146 206 L 146 206 Q 120 268 0 270 Q -120 268 -146 206 Z', fill: '#f5f2e9' }, g); S('path', { d: 'M 30 206 L 146 206 Q 120 268 0 270 Q 30 250 30 206 Z', fill: '#000', opacity: 0.12 }, g); return [g, k]; });

  // H – Urteil
  const H = welt('H', [[0, '#1c0514'], [1, '#6a1538']], 3); c.riH = S('circle', { cx: 540, cy: 960, r: 400, fill: '#ff9ab8', opacity: 0.1 }, H.w); tisch(H.w, 1250, '#d98aa5', '#2c0818'); c.gaH = gas(H.w, { b: 210 }); c.daH = dampf(H.w, { n: 22, seed: 15, deck: 0.4 }); c.toH = topf(H.w, { b: 265, h: 290, farbe: '#e9b949', dunkel: '#c08d28', rand: '#fff3d6', deckel: true }); c.alH = Array.from({ length: 14 }, () => alk(H.w)); c.swH = schneewolke(H.w, { n: 56, seed: 12 }); c.fuH = funken(H.w, { n: 26, seed: 9, farben: [ALK, '#ffffff', WEIN2] });
  voll(H.w2, 'hH2', [[0, '#0a1f2c'], [1, '#1f6f7c']]); S('circle', { cx: 540, cy: 1000, r: 430, fill: '#9ff0e6', opacity: 0.09 }, H.w2); tisch(H.w2, 1262, '#9fdcd6', '#0c3540'); c.daH2 = dampf(H.w2, { n: 16, seed: 2, deck: 0.22 }); c.snH = schnitt(H.w2, { b: 330, h: 470, gr: 0.86, farbe: '#e9b949', dunkel: '#c08d28' });
  voll(H.w3, 'hH3', [[0, '#1f5f9a'], [0.5, '#8fcdf0'], [1, '#fff0c9']]); S('circle', { cx: 860, cy: 700, r: 92, fill: '#fff3b8' }, H.w3); S('circle', { cx: 860, cy: 700, r: 150, fill: '#fff3b8', opacity: 0.3 }, H.w3); S('path', { d: 'M -900 1180 Q 200 1080 1990 1190 L 1990 2700 L -900 2700 Z', fill: '#e0a93a' }, H.w3); c.weiz = []; { const r = mulberry32(4); for (let i = 0; i < 58; i++) { const x = -60 + (i % 29) * 42 + r() * 20, y = i < 29 ? 1290 : 1400, g = S('g', {}, H.w3); S('path', { d: 'M 0 0 L 0 -170', stroke: i < 29 ? '#b27d1e' : '#8f6114', 'stroke-width': 8 }, g); for (let j = 0; j < 5; j++) for (const s of [-1, 1]) S('ellipse', { cx: s * 10, cy: -120 - j * 17, rx: 7, ry: 13, fill: i < 29 ? '#ffd56b' : '#f0b93f', transform: `rotate(${s * 24} ${s * 10} ${-120 - j * 17})` }, g); c.weiz.push([g, x, y, r() * 6]); if (i === 28) c.blH = S('g', {}, H.w3); } }
  S('rect', { x: -900, y: 1262, width: 2900, height: 1500, fill: '#2e1a04', opacity: 0.62 }, H.w3);
  S('rect', { x: -318, y: -300, width: 660, height: 620, rx: 18, fill: '#000', opacity: 0.22 }, c.blH); S('rect', { x: -330, y: -316, width: 660, height: 620, rx: 18, fill: '#fbf8f0' }, c.blH); S('rect', { x: -330, y: -316, width: 660, height: 66, rx: 18, fill: '#1f7a4d' }, c.blH); S('circle', { cx: -286, cy: -283, r: 13, fill: '#fff' }, c.blH); S('path', { d: 'M -280 230 L 290 230', stroke: '#2a303c', 'stroke-width': 7, 'stroke-linecap': 'round' }, c.blH); c.baH = [40, 35, 25, 10, 5].map((v, i) => { const x = -222 + i * 112; S('text', { x, y: 282, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 42, fill: '#2a303c' }, c.blH, ['15', '30', '60', '120', '150'][i]); return [S('rect', { x: x - 38, width: 76, rx: 10, fill: i ? ALK : F.rot }, c.blH), v * 10.2]; });

  // I – 2,5 Stunden / flambiert
  const I = welt('I', [[0, '#2a1206'], [0.6, '#8a4a12'], [1, '#d98b35']], 2); S('circle', { cx: 400, cy: 1000, r: 420, fill: '#ffd79a', opacity: 0.1 }, I.w); tisch(I.w, 1262, '#ffd79a', '#3a1a08'); c.daI = dampf(I.w, { n: 16, seed: 14, deck: 0.22 }); c.snI = schnitt(I.w, { b: 290, h: 420, gr: 0.82, farbe: '#3f9c8f', dunkel: '#2c756b' }); c.weI = wecker(I.w, { R: 118 });
  voll(I.w2, 'hI2', [[0, '#0c0714'], [1, '#4a1830']]); c.glI = S('circle', { cx: 480, cy: 930, r: 560, fill: rund('glI', '#ff8a24', 0.9) }, I.w2); tisch(I.w2, 1262, '#a04a5a', '#1c0a14'); c.feI = feuer(I.w2, { n: 11, seed: 16, funkenN: 34 }); c.raI = dampf(I.w2, { n: 16, seed: 31, farbe: '#b7a9c4', deck: 0.4 }); c.snI2 = schnitt(I.w2, { b: 350, h: 270, pfanne: true, spalten: 7, farbe: '#596377', dunkel: '#39414f', gr: 0.74, seed: 3 }); c.fuI = funken(I.w2, { n: 24, seed: 19 });

  c.fab = fabrik(svg); c.fl = flut(svg); c.blitz = S('rect', { width: 1080, height: 1920, fill: '#fff1d6', opacity: 0 }, svg);

  // ---------- Text (HTML)
  const ov = new Overlay(DATA, { chip: 'Mythos oder Fakt?', folge: 23 }); c.ov = ov;
  const bl = (html, tIn, tOut, cls = 'hl s') => ov.block({ html, cls, top: cls === 'hl s' ? 335 : 338, tIn, tOut });
  const hook = 'NACH 15 MINUTEN<br><span class="y">ALKOHOL WEG?</span>';
  bl(hook, -1, tB - 0.1); bl(hook, tA2 + 0.25, 99);
  bl('<div class="l">WAS GLAUBST DU?</div><div class="row"><b class="m">MYTHOS?</b><b class="f">FAKT?</b></div>', tB + 0.12, tC - 0.1, 'wahl');
  bl('IN JEDER<br><span class="y">KÜCHE</span>', tC + 0.15, cC - 0.1); bl('„DER<br><span class="y">VERKOCHT</span> DOCH!“', cC + 0.08, tD - 0.1);
  bl('<span class="y">DAFÜR</span><br>SPRICHT', tD + 0.15, cD1 - 0.1); bl('ALKOHOL SIEDET<br><span class="y">FRÜHER</span>', cD1 + 0.08, tE - 0.1);
  bl('ER <span class="y">BRENNT</span><br>SOGAR', tE + 0.15, tF - 0.1);
  bl('<span class="y">DAGEGEN</span><br>SPRICHT', tF + 0.15, tEr - 0.14); bl('ER MISCHT SICH<br>MIT <span class="y">WASSER</span>', tEr, cF - 0.1); bl('FORSCHER<br><span class="y">MESSEN NACH</span>', cF + 0.08, tG - 0.1);
  bl('WAS TIPPST<br><span class="y">DU?</span>', tG + 0.15, cG - 0.2); const bG = bl('<div class="l">SCHREIB’S IN DIE KOMMENTARE:</div><div class="row"><b class="m">MYTHOS</b><b class="f">FAKT</b></div>', cG + 0.02, tH - 0.1, 'wahl');
  bl('DIE<br><span class="y">ANTWORT</span>', tH + 0.2, tMy3 - 0.12); ov.stamp({ text: 'MYTHOS', kind: 'rot', top: 378, tIn: tMy3 + 0.1, tOut: cH2 - 0.04 });
  const bH = bl('<div class="n">100 %</div><div class="u">DES ALKOHOLS NACH 15 MINUTEN</div>', cH2 + 0.06, cH3 - 0.1, 'zahl'); bl('LAUT US-AGRAR-<br><span class="y">MINISTERIUM</span>', cH3 + 0.08, tI - 0.1);
  const bI = bl('<div class="n">40 %</div><div class="u">DES ALKOHOLS NACH 2,5 STUNDEN</div>', tI + 0.15, cI - 0.1, 'zahl'), bI2 = bl('<div class="n">100 %</div><div class="u">DES ALKOHOLS NACH DER FLAMME</div>', cI + 0.08, tJ - 0.1, 'zahl');
  bl('MEHR <span class="y">FAKTEN</span>', tJ + 0.2, tA2 - 0.1, 'hl'); ov.block({ cls: 'hl xs', top: 478, tIn: tJ + 0.34, tOut: tA2 - 0.1, html: 'FRISCH AUS DER FABRIK' });
  c.T = { kG: [...bG.el.querySelectorAll('b')], h: bH.el.querySelector('.n'), i: bI.el.querySelector('.n'), i2: bI2.el.querySelector('.n') };
  const AN = c.AN = {}, an = (n) => (AN[n] = anker2d(-500, -500));
  ov.tag({ html: 'ALKOHOL: 78 °C', cls: 'yel', anchor: an('d1'), off: [60, -100], tIn: t78 + 0.1, tOut: cD2 - 0.12 }); ov.tag({ html: 'WASSER: 100 °C', cls: 'dark', anchor: an('d2'), off: [-60, -100], tIn: t100 + 0.08, tOut: tE - 0.16 });
  c.sounds = SOUNDS; return c;
}

const proz = (v) => Math.round(v) + ' %';
function frameSzene(t, c, tEcht) {
  const sz = szene(t), tau = t >= tA2 ? t - DUR : t, Z = c.Z; for (const k in Z) Z[k].root.style.display = k === sz ? '' : 'none'; c.fab.g.style.display = sz === 'J' ? '' : 'none';
  const put = (n, K, x, y) => { const p = schirm(K, x, y); c.AN[n].x = p[0]; c.AN[n].y = p[1]; };
  const wahl = (T, s) => ['w', 'w2', 'w3'].forEach((k, i) => T[k] && zeig(T[k], i + 1 === s));

  if (sz === 'A') { const u = tau + 40, K = KA(tau); setzK(Z.A.w, K); c.flA.update(u, 1); op(c.glA, 0.15 + 0.04 * Math.sin(u * 5)); c.toA.set(370, 1206); c.toA.koch(u, 1); c.gaA.g.setAttribute('transform', 'translate(370,1186)'); c.gaA.update(u);
    const a = u * 3.4, lx = 46 * Math.cos(a), ly = -232 + 9 * Math.sin(a), gx = 250 + 22 * Math.cos(a), gy = -350 + 8 * Math.sin(a); c.loA.setAttribute('d', `M ${lx.toFixed(1)} ${ly.toFixed(1)} L ${gx.toFixed(1)} ${gy.toFixed(1)}`);
    const s = 1.42, mx = 800; c.mA.set({ x: mx, y: 1440, s, blick: -1, lehne: 4 + 1.5 * Math.sin(a), kopf: 7 + 2 * Math.sin(u * 2), arm: [(mx - 370 - gx - 4) / s, (1206 + gy + 14 - 1440) / s], arm2: [50, -150] });
    const n = sstep(cA - 0.1, cA + 0.4, tau); c.daA.update(u, 370, 960, 330, 0.8 + 0.2 * n, 400); c.alA.forEach((q, i) => { const k = mod(u * 0.42 + i / 6, 1), vis = pr(tau, cA - 0.1, 0.3); q.set(290 + (i * 67) % 190 + 24 * Math.sin(k * 6 + i), lerp(962, 650, k), 0.72 * Math.min(1, k * 5), 10 * Math.sin(u * 3 + i)); op(q.g, vis * Math.min(1, k * 6) * Math.pow(1 - k, 0.6)); });
    c.weA.set(955, 1142, 0.92, tau > t15 + 0.2 && tau < t15 + 0.9 ? 5 * Math.sin(u * 46) : 0); c.weA.min(15 * eio(pr(tau, 0.35, t15 - 0.1))); }
  if (sz === 'B') { setzK(Z.B.w, KB(t)); c.toB.set(540, 1250); c.toB.koch(t); c.daB.update(t, 540, 940, 420, 0.6 + 0.4 * pr(t, tB, 0.8), 330); const k = eio(pr(t, tB + 0.35, 0.75)), z = Math.sin(t * 31) * (1 - k) * 2.4; tf(c.toB.deckel, lerp(0, 46, k), -290 - 8 - 138 * k + z, 1, 9 * k + z * 0.6); const h = eo3(pr(t, tB + 0.6, 0.7)); c.alB.set(-40 + 6 * Math.sin(t * 1.8), lerp(-232, -332, h), 1.75 * (0.4 + 0.6 * h), 5 * Math.sin(t * 2.3)); op(c.alB.g, pr(t, tB + 0.5, 0.15)); const b = t < tGl - 0.1 ? -1 + 2 * eio(pr(t, tB + 1.15, 0.5)) : 0; c.alB.blick(b, t < tGl - 0.1 ? -0.4 : 0.2, puls(t, tGl - 0.2, 0.22) + puls(t, tGl + 0.35, 0.18)); }
  if (sz === 'C') { setzK(Z.C.w, KC(t)); const g = eo3(pr(t, tC + 0.15, 0.5)), p = pr(t, tC + 0.5, 0.2), ende = pr(t, tDer + 0.5, 0.3); c.toC.set(660, 1246); c.toC.koch(t); c.daC.update(t, 660, 1030, 240, 0.8, 260);
    const s = 1.4, mx = 270, w = 118 * g - 4; const fx = 560, fy = lerp(1000, 905, g); c.fsC.setAttribute('transform', `translate(${fx},${fy.toFixed(1)}) rotate(${w.toFixed(1)}) scale(0.74)`); const ra = (w * Math.PI) / 180, hx = fx - Math.sin(ra) * 160, hy = fy + Math.cos(ra) * 160; c.hdC.setAttribute('cx', hx.toFixed(1)); c.hdC.setAttribute('cy', hy.toFixed(1)); c.mC.set({ x: mx, y: 1450, s, blick: 1, lehne: 3 * g, kopf: -3 + 4 * Math.sin((t - tC) * 7) * pr(t, tKue, 0.3), arm: [(hx - mx) / s, (hy - 1450) / s], arm2: [46, -140] });
    c.giC.setAttribute('d', `M ${fx + 4} ${fy.toFixed(1)} Q ${fx + 92} ${(fy + 18).toFixed(1)} ${fx + 96} ${lerp(fy, 1046, p).toFixed(1)}`); op(c.giC, p > 0 ? 1 - ende : 0); const e = back(clamp(pr(t, tKue - 0.1, 0.35))); tf(c.bC, 725, 770, 0.8 * e + 0.0001, 1.3 * Math.sin(t * 2));
    const v = pr(t, tVerk, 0.75), y = lerp(40, -70, eio(v)); tf(c.toC2.g, 0, 128, 1); c.toC2.koch(t); c.alC.set(8 * Math.sin(t * 3), lerp(30, y, 1), 1.15 * (1 - 0.55 * v), 6 * Math.sin(t * 3)); op(c.alC.g, 1 - pr(v, 0.45, 0.5)); c.alC.blick(0.3, 0); c.daC2.update(t, 0, 20, lerp(90, 210, v), 0.35 + 0.65 * v, 170); }
  if (sz === 'D') { const K = KD(t), v = t < cD2 ? lerp(20, 78, eio(pr(t, tD + 0.3, t78 + 0.15 - tD - 0.3))) : lerp(78, 100, eio(pr(t, cD2, t100 + 0.1 - cD2))); setzK(Z.D.w, K); tf(c.thD.g, 490, 1150, 1); c.thD.stand(v); const k1 = 0.12 + 0.88 * pr(t, t78, 0.3), k2 = 0.06 + 0.94 * pr(t, t100, 0.3); c.gaD.forEach((q) => q.update(t)); [[0, 215, k1], [1, 835, k2]].forEach(([i, x, k]) => { c.koD[i].set(x, 1126, 1); c.koD[i].kocht(t, k); c.daD[i].update(t, x, 790, 110, pr(k, 0.15, 0.6), 250); }); put('d1', K, 215, 860); put('d2', K, 835, 860); }
  if (sz === 'E') { setzK(Z.E.w, KE(t)); const k = eo3(pr(t, tFla, 0.4)), st = 1 + 0.28 * puls(t, tFla + 0.1, 0.5) + 0.12 * pr(t, tBre - 0.05, 0.3), ro = -3 * k + 1.5 * Math.sin(t * 2.2); c.gaE.g.setAttribute('transform', 'translate(440,1216)'); c.gaE.update(t); c.pfE.set(440, 1210, 1, ro); tf(c.ecE, 440, 1210, 1, ro); c.feE.set(440, 1104 - 2 * k); c.feE.update(t, 490, 520 * st, 0.16 + 0.84 * k); op(c.glE, 0.2 + 0.8 * k * (0.85 + 0.15 * Math.sin(t * 13))); const a = (ro * Math.PI) / 180; tf(c.arE, 440 + Math.cos(a) * 560, 1210 + Math.sin(a) * 560 - 92, 1, 4 + ro); c.fuE.update(t, tFla + 0.04, 440, 960, 2.6, 0.9); }
  if (sz === 'F') { const s2 = t >= cF; wahl(Z.F, s2 ? 2 : 1);
    if (!s2) { setzK(Z.F.w, KF(t)); const m = eio(pr(t, tMi - 0.05, 1.15)), w = 2.6 * m; c.mF.forEach((q) => { const a = q.a0 + w, x = lerp(q.sx, Math.cos(a) * q.q, m), y = lerp(q.sy, Math.sin(a) * q.q, m); q.a.set(540 + x + 9 * Math.sin(t * 2.2 + q.ph), 935 + y + 9 * Math.cos(t * 1.9 + q.ph), q.s, 14 * Math.sin(t * 1.7 + q.ph)); }); }
    else { setzK(Z.F.w2, KF2(t)); c.frF[0].set({ x: 385, y: 1480, s: 1.75, blick: -1, kopf: 8 + 3 * Math.sin(t * 2.5), lehne: 4, arm: [70, -170], arm2: [30, -150] }); c.frF[1].set({ x: 705, y: 1480, s: 1.75, blick: 1, kopf: 8 + 3 * Math.sin(t * 2.2 + 1), lehne: 4, arm: [70, -170], arm2: [30, -150] }); c.feF.update(t, 190, 190, 1); c.toF.koch(t); c.daF.update(t, 540, 1080, 150, 0.9, 200); const k = t < tNg ? eo3(pr(t, cF, 0.4)) * 0 : 0, l = eio(pr(t, tNg - 0.12, 0.42)) + eio(pr(t, tNg + 0.34, 0.42)); tf(c.luF, 220 + 315 * l + k, 1130 - 26 * Math.sin(Math.min(1, mod(l, 1)) * Math.PI), eo3(pr(t, cF + 0.02, 0.35)) + 0.0001, 0); } }
  if (sz === 'G') { setzK(Z.G.w, KG(t)); const w = t < cG ? 11 * Math.sin((t - tG) * 3.6) * pr(t, tG + 0.2, 0.5) : 11 * (puls(t, tMy2 - 0.05, 0.62) * -1 + puls(t, tFa2 - 0.05, 0.62)), a = (w * Math.PI) / 180; tf(c.baG, 540, 730, 1, w); c.scG.forEach(([g, k], i) => { const d = i ? 1 : -1; tf(g, 540 + d * 305 * Math.cos(a), 730 + d * 305 * Math.sin(a), 1, 1.6 * Math.sin(t * 2.4 + i)); const e = back(clamp(pr(t, tG + 0.3 + i * 0.4, 0.3))) * (1 + 0.1 * puls(t, i ? tFa2 : tMy2, 0.35)); k.setAttribute('transform', `translate(0,${(208 * (1 - e)).toFixed(1)}) scale(${Math.max(0.0001, e).toFixed(4)})`); });
    c.T.kG.forEach((b, i) => { b.style.transform = `scale(${(1 + 0.1 * puls(t, i ? tFa2 : tMy2, 0.35)).toFixed(4)})`; }); }
  if (sz === 'H') { const s = t < cH2 ? 1 : t < cH3 ? 2 : 3; wahl(Z.H, s);
    if (s === 1) { setzK(Z.H.w, KH(t)); const b = tMy3 + 0.12, sp = pr(t, tH + 0.2, tMy3 - tH), po = t >= b, zi = 7 * sp * Math.sin(t * 47) * (po ? 0 : 1), q = Math.max(0, t - b); c.gaH.g.setAttribute('transform', 'translate(540,1202)'); c.gaH.update(t, 1 + sp); c.toH.set(540 + zi, 1226, 1); c.toH.koch(t, 1 + 0.4 * sp); tf(c.toH.deckel, 1250 * q, -290 - (po ? 620 * q - 900 * q * q : 4 + 12 * sp * Math.abs(Math.sin(t * 23))), 1, 170 * q); c.daH.update(t, 540, 925, 560, po ? 1 : 0.35 + 0.5 * sp, 380); c.swH(t, b, 330, 750, 920, 1.3); c.fuH.update(t, b, 540, 900, 2.2, 0.9); op(c.riH, 0.14 + 0.06 * Math.sin(t * 6));
      c.alH.forEach((e, i) => { const a = -Math.PI * (0.12 + (0.76 * i) / 13), v = 620 + ((i * 137) % 300); e.set(540 + Math.cos(a) * v * q, 910 + Math.sin(a) * v * q + 900 * q * q, 0.85, 200 * q * (i % 2 ? 1 : -1)); op(e.g, po ? 1 - pr(q, 0.6, 0.3) : 0); }); }
    if (s === 2) { setzK(Z.H.w2, KH2(t)); c.daH2.update(t, 540, 800, 560, 0.8, 230); c.snH.set(540, 1266, 1); const t0 = tRund - 0.02, dt = 0.095; c.snH.update(t, (r) => (r < 12 ? pr(t, t0 + r * dt, 0.75) : 0), pr(t, tBl, 0.25) * (0.6 + 0.4 * Math.sin(t * 9))); c.T.h.textContent = proz(100 - 60 * clamp((t - t0 - 0.1) / (12 * dt))); }
    if (s === 3) { setzK(Z.H.w3, KH3(t)); c.weiz.forEach(([g, x, y, p]) => tf(g, x, y, 1, 6 * Math.sin(t * 2 + p + x * 0.004))); const e = eo3(pr(t, cH3 + 0.04, 0.5)); tf(c.blH, 505, lerp(1500, 915, e), 0.96, lerp(8, -1.5, e)); c.baH.forEach(([r, h], i) => { const k = eo3(pr(t, tUS - 0.12 + i * 0.17, 0.4)) * h + 0.1; r.setAttribute('y', (227 - k).toFixed(1)); r.setAttribute('height', k.toFixed(1)); }); } }
  if (sz === 'I') { const s = t < cI ? 1 : 2; wahl(Z.I, s);
    if (s === 1) { setzK(Z.I.w, KI(t)); const m = eio(pr(t, tI + 0.1, t5 - tI - 0.05)); c.daI.update(t, 390, 830, 480, 0.8, 250); c.snI.set(390, 1266, 1); c.snI.update(t, (r) => (r < 12 ? 1 : r < 19 ? pr(t, tI + 0.15 + (r - 12) * 0.16, 0.6) : 0), pr(t, t5 - 0.1, 0.25) * 2.4); c.weI.set(850, 830, 1, m >= 1 && t < t5 + 0.5 ? 5 * Math.sin(t * 46) : 0); c.weI.min(150 * m); c.T.i.textContent = proz(lerp(40, 5, clamp((t - tI - 0.25) / (t5 - tI - 0.25)))); }
    else { setzK(Z.I.w2, KI2(t)); const aus = pr(t, t75 - 0.02, 0.3), an = eo3(pr(t, cI, 0.3)); c.feI.set(470, 1030); c.feI.update(t, 600, 420, an * (1 - aus)); op(c.glI, 0.8 * (1 - aus) + 0.1); c.raI.update(t, 470, 1000, 560, aus * (1 - 0.5 * pr(t, t75 + 0.6, 0.6)), 380); c.snI2.set(470, 1266, 1); c.snI2.update(t, (r) => (r < 5 ? pr(t, tFl2 + 0.08 + r * 0.13, 0.6) : 0), aus * (0.8 + 0.5 * Math.sin(t * 8))); c.fuI.update(t, t75, 470, 1000, 2.4, 0.8); c.T.i2.textContent = proz(100 - 25 * clamp((t - tFl2 - 0.15) / (t75 - tFl2 - 0.1))); } }
  if (sz === 'J') c.fab.update(t - tJ);

  let fk = 0, ff = FLUTEN[0]; for (const f of FLUTEN) { const k = (t - (f[0] - 0.2)) / 0.4; if (k > 0 && k < 1) { fk = k; ff = f; } } c.fl(fk, ff[1], ff[2]);
  op(c.blitz, sz === 'H' ? 0.55 * puls(t, tMy3 + 0.08, 0.22) : 0);
  c.ov.update(tEcht, null, KAM2D);
}
// KALTSTART (K8, gerader Tag): 0,8 s Stichflamme, Titel und Untertitel laufen in echter Zeit weiter, dann Blitz und Startbild.
function frame(t, c) { frameSzene(t < KALT ? KALT_AB + t : t, c, t); if (t >= KALT && t < KALT + 0.2) op(c.blitz, 0.75 * (1 - (t - KALT) / 0.2)); }

boot({ DUR, build, frame });
