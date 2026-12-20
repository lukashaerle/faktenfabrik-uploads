// EPISODE (STIL FLACH, Nachtlauf 20.12.2026 17:30) – Mythos oder Fakt? #25: „Haben Rentiere eine rote Nase?“ → HALB WAHR (Auflösung erst am Ende).
// Quellen: Ince u. a., „Why Rudolph's nose is red: observational study“, BMJ 2012;345:e8311 (PMC3524369): 5 Menschen, 2 Rentiere (Rangifer tarandus); Dichte durchbluteter Äderchen 15 bzw. 20 mm/mm²;
//          Bild 3A: Infrarotbild nach dem Laufband, Farbskala blau 15 °C, weiß 19 °C, rot 24 °C. Pressetext BMJ/EurekAlert 17.12.2012 (Schutz vor dem Erfrieren). Popular Science: Nase meist mit kurzem Fell bedeckt, Rot mit bloßem Auge kaum zu sehen.
// PLAN (eine Handlung pro Absatz, Bewegung startet auf dem Wort), 17:30 an geradem Tag = MIT Kaltstart (K8):
//  0 Kalt      C2 · 0,8 s Sturzflug durchs Mikroskop in ein pulsierendes Äderchen-Netz, Blitz, dann
//  1 Hook      A · Polarnacht: Rentier schaut dich an, die Nase steckt unter einer Schneehaube mit „?“; „Haben“: nah heran, „Nase“: die Haube bebt.
//  2 Frage     B · Das Tier trabt durch den Schnee, taucht die Nase ein (Schnee spritzt); „Was“: nah am Kopf, es blinzelt dich an.
//  3 Dafür     C · Zwei Rentiere traben ins Labor, Forscher hält ihnen das Mikroskop hin; „per Mikroskop“: Sturzflug durch die Linse (Wow 1).
//  4 Zahl      D · Zwei Quadratmillimeter: 15 Schlingen beim Menschen, 20 beim Rentier (1 Schlinge = 1 mm), Blut fließt; „20“: Totale, beide nebeneinander.
//  5 Kälte     E · Schneesturm, Eiskristalle fliegen auf die Nase zu, Blut strömt hin, sie schmelzen (Wow 2).
//  6 Dagegen   F · Makro: Schneehaube rutscht ab, „wächst“: Haar für Haar sprießt auf der Nase.
//  7 Bitte     G · Marken-Blau: rote und grüne Tafel baumeln am Geweih, der Kopf neigt sich.
//  8 Urteil    H · Zwei Farbhälften knallen zusammen, Stempel HALB WAHR; Galopp auf dem Laufband; „nur“: Sucher der Wärmekamera fährt übers Tier (Wow 3), Nase leuchtet.
//  9 Auflösung I · Wärmebild mit Farbskala 15/19/24; „Ohne Kamera“: Sucher fällt weg, braunes Fell.
// 10 Ende      · Fabrik-Abspann, „Also“ → zurück in die Polarnacht (Loop).
import { boot } from '../stil3d/core/boot.js';
import { Overlay } from '../stil3d/core/overlay.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { clamp, lerp, pr, sstep, eo3, eio, back, mulberry32 } from '../stil3d/core/util.js';
import { S, F, buehne2d, KAM2D, flut, berge } from '../flach/flach.js';
import { mod, puls, zeig, tf, op, verlauf, mensch, reihe, schneewolke, funken, fabrik, flocken, kristall, tropfen } from '../flach/objekte.js';
import { renKopf, renTier, NATUR, WARM, haarnadel, laufband, waermekamera } from '../flach/rentier.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);

// ---------- Zeitplan
const tB = absatz(2) - 0.06, tC = absatz(3) - 0.06, tD = absatz(4) - 0.06, tE = absatz(5) - 0.06, tF = absatz(6) - 0.06, tG = absatz(7) - 0.06, tH = absatz(8) - 0.06, tI = absatz(9) - 0.06, tJ = absatz(10) - 0.06, tA2 = wt('Also') - 0.05;
const tNa = wt('Nase'), tWas = wt('Was'), tGl = wt('glaubst'), tFo = wt('Forscher'), tZw = wt('zwei'), tPer = wt('per'), tMe = wt('Mensch'), t15 = wt('15'), tRen2 = wt('das', 0, { ab: wt('15') }), t20 = wt('20'), tBl = wt('Blut'), tVo = wt('vorm'), tEr = wt('Erfrieren');
const tAuf = wt('Auf'), tWa = wt('wächst'), tKo = wt('Kommentare'), tMy2 = wt('Mythos', 1), tFa2 = wt('Fakt', 0, { ab: wt('Mythos', 1) }), tHa = wt('Halb'), tNach = wt('Nach'), tLeu = wt('leuchtet'), tAb = wt('aber'), tNur = wt('nur'), tWk = wt('Wärmekamera'), t24 = wt('24'), tOh = wt('Ohne'), tVa = wt('vor', 0, { ab: wt('Ohne') });
const szene = (t) => (t < tB ? 'A' : t < tC ? 'B' : t < tD ? 'C' : t < tE ? 'D' : t < tF ? 'E' : t < tG ? 'F' : t < tH ? 'G' : t < tI ? 'H' : t < tJ ? 'I' : t < tA2 ? 'J' : 'A');
const FLUTEN = [[tB, '#2b5a8f', F.gelb], [tC, '#0f6b66', F.gelb], [tD, '#7a1526', '#ffffff'], [tE, '#24406e', '#ffffff'], [tF, '#6a3f22', F.gelb], [tG, F.marke, F.gelb], [tH, '#2a1040', F.gelb], [tI, '#141c5c', '#ff5a40'], [tJ, F.gelb, F.tinte], [tA2, '#1d2f66', F.gelb]];
const cA = wt('Haben') - 0.06, cB = tWas - 0.06, cC1 = tFo - 0.06, cC = tPer - 0.04, cD1 = tMe - 0.06, cD2 = tRen2 - 0.04, cD3 = t20 - 0.06, cE = tVo - 0.06, cF = tWa - 0.1, cG = tMy2 - 0.06, cH1 = tHa - 0.08, cH2 = tNach - 0.06, cH3 = tNur - 0.1, cI = tOh - 0.06, cI2 = tVa - 0.04;
const KALT = 0.8, KALT_AB = cC + 0.45;
window.__ffSchnitte = [KALT, cA, tB, cB, tC, cC1, cC, tD, cD1, cD2, cD3, tE, cE, tF, cF, tG, cG, tH, cH1, cH2, cH3, tI, t24, cI, cI2, tJ, tA2];

// ---------- Töne
const SOUNDS = [], ton = (t, art, g = 0.6) => SOUNDS.push([+t.toFixed(3), art, g]);
ton(0.16, 'swipe', 0.5); ton(0.5, 'hit', 0.5); ton(cA, 'swipe', 0.4); ton(tNa, 'pop', 0.5); ton(tNa + 0.25, 'pop', 0.4);
FLUTEN.forEach(([t]) => ton(t - 0.12, 'whoosh', 0.55));
for (let i = 0; i < 4; i++) ton(tB + 0.3 + i * 0.17, 'tick', 0.36); ton(tB + 1.15, 'hit', 0.42); ton(cB, 'swipe', 0.4); ton(tGl, 'pop', 0.5);
for (let i = 0; i < 4; i++) ton(tC + 0.25 + i * 0.16, 'tick', 0.36); ton(cC1, 'swipe', 0.4); ton(tZw, 'pop', 0.5); ton(cC, 'whoosh', 0.6); ton(cC + 0.5, 'hit', 0.5); for (let i = 0; i < 5; i++) ton(cC + 0.65 + i * 0.15, 'pop', 0.34);
ton(tD + 0.35, 'pop', 0.45); ton(cD1, 'swipe', 0.4); for (let i = 0; i < 15; i += 2) ton(cD1 + 0.12 + i * 0.07, 'tick', 0.4); ton(t15 + 0.35, 'ding', 0.45); ton(cD2, 'swipe', 0.45); for (let i = 0; i < 10; i++) ton(cD2 + 0.1 + i * 0.08, 'tick', 0.42); ton(t20 + 0.02, 'hit', 0.65); ton(t20 + 0.35, 'ding', 0.5);
for (let i = 0; i < 4; i++) ton(tBl + i * 0.16, 'pop', 0.38); ton(cE, 'swipe', 0.4); for (let i = 0; i < 3; i++) ton(tEr + i * 0.2, 'ding', 0.34);
ton(tAuf + 0.1, 'swipe', 0.45); ton(tAuf + 0.45, 'hit', 0.45); for (let i = 0; i < 8; i++) ton(cF + i * 0.1, 'tick', 0.4);
ton(tG + 0.35, 'pop', 0.45); ton(tG + 0.7, 'pop', 0.45); ton(tMy2, 'pop', 0.55); ton(tFa2, 'pop', 0.55);
for (let i = 0; i < 5; i++) ton(tH + 0.15 + i * 0.12, 'tick', 0.42); ton(tHa - 0.2, 'whoosh', 0.55); ton(tHa + 0.1, 'thud', 0.9); for (let i = 0; i < 9; i++) ton(cH2 + 0.1 + i * 0.19, 'tick', 0.4); ton(tNur - 0.12, 'swipe', 0.5); ton(tNur + 0.2, 'pop', 0.4); ton(tWk + 0.1, 'whoosh', 0.5); ton(tWk + 0.5, 'hit', 0.6);
for (let i = 0; i < 6; i++) ton(tI + 0.4 + i * 0.12, 'tick', 0.42); ton(t24 + 0.1, 'ding', 0.5); ton(cI, 'swipe', 0.5); ton(cI + 0.4, 'pop', 0.45); ton(cI2, 'swipe', 0.35); ton(tJ + 0.34, 'pop', 0.5);

const CSS = `
.wahl .l, .zahl .u { font: 600 30px/36px "FF Plex Mono"; letter-spacing: 4px; color: rgba(245,242,233,.96); text-shadow: 0 2px 10px rgba(0,0,0,.8); }
.wahl .row { margin-top: 18px; display: flex; justify-content: center; gap: 34px; }
.wahl b { display: block; padding: 0 34px; height: 128px; border-radius: 22px; font: 900 84px/128px "FF Inter Display"; box-shadow: 0 8px 0 rgba(0,0,0,.35); }
.wahl b.m { background: var(--red); color: #fff; } .wahl b.f { background: var(--green); color: var(--ink); }
.zahl .n { font: 900 140px/146px "FF Inter Display"; color: #ffd33d; letter-spacing: -2px; text-shadow: 0 6px 24px rgba(0,0,0,.55); }
`;

// ---------- Kamera: Schlüssel [t, cx, cy, z, dauer]
function kam(keys) { return (t) => { let c = { cx: keys[0][1], cy: keys[0][2], z: keys[0][3] };
  for (let i = 1; i < keys.length; i++) { const k = sstep(0, 1, pr(t, keys[i][0], keys[i][4] || 0.45)); if (k <= 0) break; c = { cx: lerp(c.cx, keys[i][1], k), cy: lerp(c.cy, keys[i][2], k), z: Math.exp(lerp(Math.log(c.z), Math.log(keys[i][3]), k)) }; }
  c.z *= 1 + 0.01 * Math.sin(t * 0.7); return c; }; }
const setzK = (g, c) => g.setAttribute('transform', `translate(${(540 - c.cx * c.z).toFixed(2)},${(960 - c.cy * c.z).toFixed(2)}) scale(${c.z.toFixed(5)})`);
const KA = kam([[-9, 540, 960, 1.0], [cA, 540, 935, 1.1, 0.5]]);
const KB = kam([[tB, 540, 960, 1.0], [cB, 690, 850, 1.4, 0.5]]);
const KC = kam([[tC, 540, 960, 1.0], [cC1, 600, 985, 1.12, 0.5], [tZw, 540, 950, 1.0, 0.6]]);
const KD = kam([[tD, 250, 905, 1.0], [cD1, 250, 975, 1.08], [cD2, 830, 975, 1.08, 0.5], [cD3, 540, 930, 0.84, 0.4]]);
const KE = kam([[tE, 540, 960, 0.98], [cE, 690, 870, 1.4, 0.6]]);
const KF = kam([[tF, 540, 960, 0.95], [cF, 540, 985, 1.08, 0.6]]);
const KG = kam([[tG, 540, 960, 1.06], [cG, 540, 970, 0.98]]);
const KH = kam([[tH, 540, 960, 1.25, 0.3], [cH1, 540, 960, 1.0, 0.25]]), KH2 = kam([[tH, 540, 960, 0.9], [cH2, 540, 960, 0.98, 0.6], [cH3, 600, 940, 1.1, 0.8], [tWk + 0.12, 770, 790, 2.05, 0.55]]);
const KI = kam([[tI, 540, 960, 1.0], [t24, 560, 960, 1.1, 0.5]]), KI2 = kam([[tI, 540, 960, 1.0], [cI2, 540, 985, 1.2, 0.6]]);

async function build() {
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const { svg, defs } = buehne2d({}); const Z = {}, c = { Z };
  const welt = (id, stops, n = 1) => { const root = S('g', {}, svg); S('rect', { width: 1080, height: 1920, fill: verlauf(defs, 'h' + id, stops) }, root); S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, root); Z[id] = { root, w: S('g', {}, root) }; for (let i = 2; i <= n; i++) Z[id]['w' + i] = S('g', {}, root); return Z[id]; };
  const voll = (p, id, stops) => { S('rect', { x: -900, y: -900, width: 2900, height: 3800, fill: verlauf(defs, id, stops) }, p); S('rect', { x: -900, y: -900, width: 2900, height: 3800, fill: 'url(#fl-punkte)' }, p); };
  const rund = (id, f, a) => { const g = S('radialGradient', { id }, defs); for (const [o, k] of [[0, a], [0.5, a * 0.5], [1, 0]]) S('stop', { offset: o, 'stop-color': f, 'stop-opacity': k }, g); return `url(#${id})`; };
  const boden = (p, y, f, f2) => { S('path', { d: `M -900 ${y + 20} Q -200 ${y - 40} 400 ${y} T 1990 ${y - 10} L 1990 2800 L -900 2800 Z`, fill: f }, p); S('path', { d: `M -900 ${y + 190} Q 100 ${y + 90} 800 ${y + 170} T 1990 ${y + 150} L 1990 2800 L -900 2800 Z`, fill: f2 }, p); };
  const polar = (p, id) => { const L = []; for (let i = 0; i < 4; i++) L.push(S('path', { fill: 'none', stroke: i % 2 ? '#59f0c0' : '#8a7bff', 'stroke-width': 110 - i * 12, 'stroke-linecap': 'round', opacity: 0.17 }, p)); return (t) => L.forEach((e, i) => { let d = ''; for (let x = -300; x <= 1400; x += 100) d += `${d ? 'L' : 'M'} ${x} ${(600 + i * 62 + 60 * Math.sin(x * 0.005 + t * 0.6 + i * 1.3) + 24 * Math.sin(x * 0.013 - t * 0.9 + i)).toFixed(1)} `; e.setAttribute('d', d); }); };
  const sterne = (p, seed) => { const r = mulberry32(seed); for (let i = 0; i < 60; i++) S('circle', { cx: (r() * 1500 - 200).toFixed(0), cy: (r() * 800).toFixed(0), r: (1.5 + r() * 3).toFixed(1), fill: '#fff', opacity: (0.3 + r() * 0.6).toFixed(2) }, p); };
  const hauch = (p, n, seed) => { const r = mulberry32(seed), P = []; for (let i = 0; i < n; i++) P.push([S('circle', { fill: '#eaf4ff' }, p), r(), r()]); return (t, x, y, dx, dy, st = 1) => P.forEach(([e, a, b], i) => { const k = mod(t * 0.5 + i / n, 1); e.setAttribute('cx', (x + dx * k + 34 * (a - 0.5)).toFixed(1)); e.setAttribute('cy', (y + dy * k + 34 * (b - 0.5)).toFixed(1)); e.setAttribute('r', (12 + 46 * k).toFixed(1)); op(e, st * 0.34 * Math.min(1, k * 6) * (1 - k)); }); };

  // A – Polarnacht, Kopf von vorn mit Schneehaube
  const A = welt('A', [[0, '#0a1238'], [0.5, '#274a8c'], [1, '#7fa8d8']]).w; sterne(A, 3); c.poA = polar(A); berge(A, { x0: -500, x1: 1600, y: 1180, seed: 4, farben: ['#1f3a70', '#2b4c88'], kappe: '#cfe0f3', breite: [300, 520], hoehe: [220, 380] }); reihe(A, { y: 1230, h: [230, 400], farbe: '#12305a', kappe: '#a9c4e2', seed: 8 }); boden(A, 1210, '#dfeaf6', '#c3d6ea');
  c.heA = [0, 1].map(() => renTier(A)); c.reA = renKopf(A, NATUR, { haube: true }); c.haA = hauch(A, 9, 5); c.flA = flocken(A, { n: 60, seed: 2, r: [7, 16], y0: 300, h: 1600 });

  // B – im Schnee
  const B = welt('B', [[0, '#173b6e'], [0.55, '#5a93c8'], [1, '#f4c9a0']]).w; S('circle', { cx: 790, cy: 880, r: 130, fill: '#fff0c9', opacity: 0.9 }, B); S('circle', { cx: 790, cy: 880, r: 230, fill: '#ffe2b0', opacity: 0.25 }, B); berge(B, { x0: -500, x1: 1600, y: 1130, seed: 9, farben: ['#3a6699', '#4a78ab'], kappe: '#eef5fc', hoehe: [160, 300] }); c.baB = S('g', {}, B); reihe(c.baB, { y: 1180, h: [200, 340], farbe: '#245080', kappe: '#d6e6f5', seed: 5, x0: -700, x1: 3000 }); boden(B, 1170, '#f1f6fc', '#cfdfee');
  c.reB = renTier(B); c.snB = S('g', {}, c.reB.oben); for (const [x, y, q, f] of [[150, 24, 34, '#c9dcf0'], [172, 30, 32, '#dfeaf6'], [154, 6, 32, '#fff'], [176, 10, 30, '#fff']]) S('circle', { cx: x, cy: y, r: q, fill: f }, c.snB); c.huB = S('path', { d: 'M 560 1290 Q 640 1120 780 1130 Q 930 1120 1010 1290 Z', fill: '#f8fbff' }, B); c.swB = schneewolke(B, { n: 44, seed: 8 }); c.haB = hauch(B, 7, 2); c.flB = flocken(B, { n: 36, seed: 6, r: [7, 15], y0: 300, h: 1600 });

  // C – Labor, dann Sturzflug durchs Mikroskop
  const C = welt('C', [[0, '#073a3c'], [0.6, '#138079'], [1, '#5cc4ae']], 2); { const p = C.w; for (let i = 0; i < 5; i++) S('rect', { x: -180 + i * 300, y: 560, width: 240, height: 330, rx: 18, fill: '#0b5a5a', opacity: 0.65 }, p); for (let i = 0; i < 5; i++) { S('rect', { x: -160 + i * 300, y: 580, width: 200, height: 290, rx: 10, fill: '#bff3ec', opacity: 0.2 }, p); S('path', { d: `M ${-160 + i * 300} 820 l 60 -90 l 50 60 l 40 -44 l 50 74 l 0 50 l -200 0 Z`, fill: '#fff', opacity: 0.5 }, p); } S('rect', { x: -900, y: 1232, width: 2900, height: 1500, fill: '#0a4a4a' }, p); S('rect', { x: -900, y: 1226, width: 2900, height: 16, fill: '#8fe0d2' }, p); }
  c.reC2 = renTier(C.w); c.frC = mensch(C.w, { mantel: '#f7fafc', akzent: F.gelb, hut: 'haar', haar: '#b5552e', schal: false, hand: '#8fe0ff' }); c.reC = renTier(C.w); c.miC = S('g', {}, C.w); S('rect', { x: 0, y: -19, width: 128, height: 38, rx: 16, fill: '#f5f2e9' }, c.miC); S('rect', { x: -34, y: -12, width: 44, height: 24, rx: 8, fill: '#26304a' }, c.miC); S('circle', { cx: 64, cy: 0, r: 9, fill: F.gruen }, c.miC); c.liC = S('path', { d: 'M -32 -10 L -110 -44 L -110 44 L -32 10 Z', fill: '#fff6c8', opacity: 0.6 }, c.miC); c.haC = S('circle', { r: 26, fill: '#8fe0ff' }, C.w);
  S('rect', { x: -900, y: -900, width: 2900, height: 3800, fill: '#12040a' }, C.w2); c.tuC = Array.from({ length: 9 }, (_, i) => S('circle', { cx: 540, cy: 940, r: 100, fill: 'none', stroke: i % 2 ? '#8a1c2c' : '#c93a3a' }, C.w2)); c.glC = S('circle', { cx: 540, cy: 940, r: 560, fill: rund('glC', '#ff5a40', 0.75) }, C.w2); c.neC = S('g', {}, C.w2); c.nC = []; { const r = mulberry32(21); for (let ri = 0; ri < 4; ri++) { const n = 5 + ri * 5; for (let i = 0; i < n; i++) { const a = (i / n) * 6.283 + ri * 0.4; c.nC.push({ h: haarnadel(c.neC, { seed: r() * 9, ader: i % 3 ? '#ff5340' : '#ff7a52' }), x: Math.cos(a) * (70 + ri * 135), y: Math.sin(a) * (70 + ri * 135), a: (a * 180) / Math.PI + 90, s: 1.0 + 0.25 * ri, u: ri * 0.1 + r() * 0.1 }); } } } c.raC = S('circle', { cx: 540, cy: 940, r: 640, fill: 'none', stroke: '#0a0508', 'stroke-width': 490, opacity: 0.85 }, C.w2); S('circle', { cx: 540, cy: 940, r: 395, fill: 'none', stroke: '#f5f2e9', 'stroke-width': 20 }, C.w2);

  // D – zwei Quadratmillimeter
  const D = welt('D', [[0, '#2a0812'], [1, '#8c1f30']]).w; S('circle', { cx: 540, cy: 900, r: 620, fill: '#ff8a70', opacity: 0.07 }, D);
  c.meD = mensch(D, { mantel: '#2f7fb8', akzent: F.gelb, hut: 'haar', schal: true, hand: '#e8b48c' }); c.kD = renKopf(D, NATUR, { koerper: false }); c.kD.schnee(0);
  c.fD = [[250, '#f0b99a', '#ffd9c2'], [830, '#b98f74', '#d9b79c']].map(([x, f, r]) => { S('rect', { x: x - 246, y: 780, width: 516, height: 516, rx: 34, fill: '#000', opacity: 0.28 }, D); S('rect', { x: x - 258, y: 766, width: 516, height: 516, rx: 34, fill: '#f5f2e9' }, D); S('rect', { x: x - 236, y: 788, width: 472, height: 472, rx: 18, fill: f }, D); S('circle', { cx: x - 60, cy: 975, r: 172, fill: r, opacity: 0.35 }, D); return S('g', {}, D); });
  c.hD = [[], []]; for (let i = 0; i < 15; i++) c.hD[0].push({ h: haarnadel(c.fD[0], { seed: i }), x: 250 - 176 + (i % 5) * 88, y: 924 + Math.floor(i / 5) * 154, s: 1.12 }); for (let i = 0; i < 20; i++) c.hD[1].push({ h: haarnadel(c.fD[1], { seed: i * 1.7 }), x: 830 - 176 + (i % 5) * 88, y: 898 + Math.floor(i / 5) * 116, s: 0.83 });
  c.fuD = funken(D, { n: 26, seed: 5, farben: ['#ff8a70', F.gelb, '#fff'] });

  // E – Schneesturm
  const E = welt('E', [[0, '#0b1a3c'], [0.6, '#2c5590'], [1, '#86b4dc']]).w; berge(E, { x0: -600, x1: 1700, y: 1160, seed: 14, farben: ['#28497e', '#345a92'], kappe: '#b9d0ea', hoehe: [180, 330] }); reihe(E, { y: 1200, h: [220, 380], farbe: '#1a3a68', kappe: '#9bb9da', seed: 12 }); boden(E, 1190, '#d5e3f2', '#b5cbe3');
  c.reE = renTier(E); c.snE = S('g', {}, c.reE.oben); c.adE = ['M -60 56 C 0 30 60 34 160 20', 'M -50 74 C 20 58 80 60 158 34', 'M -66 30 C 0 4 70 12 158 10'].map((d) => { S('path', { d, fill: 'none', stroke: '#8f1420', 'stroke-width': 15, 'stroke-linecap': 'round', opacity: 0.5 }, c.snE); return S('path', { d, fill: 'none', stroke: '#ff5a44', 'stroke-width': 9, 'stroke-linecap': 'round', pathLength: 100, 'stroke-dasharray': '9 11' }, c.snE); }); c.glE = S('circle', { cx: 162, cy: 20, r: 120, fill: rund('glE', '#ff9a50', 0.9) }, c.snE);
  c.krE = Array.from({ length: 9 }, (_, i) => kristall(E, { w: 26, innen: i % 2 ? '#8fd0f5' : '#bfe6ff' })); c.trE = Array.from({ length: 9 }, () => tropfen(E)); c.wiE = S('g', { stroke: '#fff', 'stroke-linecap': 'round' }, E); c.wE = []; { const r = mulberry32(7); for (let i = 0; i < 34; i++) c.wE.push([S('path', { 'stroke-width': (4 + r() * 6).toFixed(1), opacity: (0.2 + r() * 0.35).toFixed(2) }, c.wiE), r() * 2200, 380 + r() * 1400, 900 + r() * 900, 90 + r() * 190]); } c.flE = flocken(E, { n: 60, seed: 4, r: [8, 18], y0: 250, h: 1700, v: [260, 520] });

  // F – Makro Nase
  const Fz = welt('F', [[0, '#2a160c'], [0.6, '#8a5730'], [1, '#e0a868']]).w; S('circle', { cx: 540, cy: 900, r: 520, fill: '#ffd79a', opacity: 0.16 }, Fz); c.reF = renKopf(Fz); c.swF = schneewolke(Fz, { n: 46, seed: 3 }); c.haF = hauch(Fz, 10, 9);

  // G – Bitte
  const G = welt('G', [[0, '#1f5fb0'], [1, '#1a5299']]).w; S('circle', { cx: 540, cy: 960, r: 430, fill: '#8fc0ff', opacity: 0.12 }, G); c.reG = renKopf(G); c.taG = [0, 1].map((i) => { const g = S('g', {}, G); S('path', { d: 'M 0 0 L -52 74 M 0 0 L 52 74', stroke: '#f5f2e9', 'stroke-width': 7, 'stroke-linecap': 'round' }, g); S('rect', { x: -84, y: 80, width: 168, height: 168, rx: 34, fill: '#000', opacity: 0.2 }, g); S('rect', { x: -90, y: 72, width: 168, height: 168, rx: 34, fill: i ? F.gruen : F.rot }, g); S('path', { d: i ? 'M -50 158 L -18 192 L 42 120' : 'M -44 118 L 32 194 M 32 118 L -44 194', fill: 'none', stroke: '#fff', 'stroke-width': 25, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g); return g; });

  // H – Urteil, dann Laufband mit Wärmekamera
  const H = welt('H', [[0, '#12081f'], [1, '#3a1c5c']], 2); c.haH = [0, 1].map((i) => S('rect', { x: i ? 540 : -1060, y: -900, width: 1600, height: 3800, fill: i ? '#1f8a58' : '#c03a28' }, H.w)); c.liH = S('rect', { x: 526, y: -900, width: 28, height: 3800, fill: F.gelb }, H.w); c.stH = S('circle', { cx: 540, cy: 960, r: 460, fill: '#fff', opacity: 0.07 }, H.w); c.reH = renKopf(H.w); c.swH = schneewolke(H.w, { n: 60, seed: 12 }); c.fuH = funken(H.w, { n: 30, seed: 9 });
  voll(H.w2, 'hH2', [[0, '#0f2f3a'], [0.6, '#2a7f86'], [1, '#7fcfc4']]); const wand = (p, a, b) => { for (let i = 0; i < 9; i++) S('rect', { x: -500 + i * 240, y: 520, width: 14, height: 740, fill: a, opacity: 0.4 }, p); S('rect', { x: -900, y: 1262, width: 2900, height: 1500, fill: b }, p); }; wand(H.w2, '#0f4a52', '#0c3a44'); c.maH = S('g', { stroke: '#d9fff6', 'stroke-width': 9, 'stroke-linecap': 'round', opacity: 0.35 }, H.w2); c.mH = Array.from({ length: 9 }, (_, i) => [S('path', {}, c.maH), i]);
  c.lbH = laufband(H.w2, { b: 360 }); c.tiH = renTier(H.w2); c.kaH = waermekamera(H.w2);
  { const id = 'cpWk', cp = S('clipPath', { id }, defs); c.cpH = S('rect', { rx: 26 }, cp); const w = c.wkH = S('g', { 'clip-path': `url(#${id})` }, H.w2); voll(w, 'hWk', [[0, '#0b0f3c'], [0.6, '#141c62'], [1, '#1d2a86']]); wand(w, '#2a3aa0', '#0b0f3c'); const l = S('g', { opacity: 0.45 }, w); c.lwH = laufband(l, { b: 360 }); S('rect', { x: -900, y: -900, width: 2900, height: 3800, fill: '#141c62', opacity: 0.45 }, w); c.twH = renTier(w, WARM); c.raH = S('rect', { rx: 26, fill: 'none', stroke: '#f5f2e9', 'stroke-width': 16 }, H.w2); c.reH2 = S('circle', { r: 13, fill: F.rot }, H.w2); }

  // I – Wärmebild mit Skala / ohne Kamera
  const I = welt('I', [[0, '#0b0f3c'], [1, '#1f2c8c']], 2); { const p = I.w; for (let i = 0; i < 9; i++) S('path', { d: `M -300 ${620 + i * 90} H 1400`, stroke: '#5a6cff', 'stroke-width': 3, opacity: 0.22 }, p); c.reI = renKopf(p, WARM); c.reI.schnee(0); c.reI.fell(0);
    const sk = c.skI = S('g', { transform: 'translate(858,1190)' }, p); S('rect', { x: -46, y: -560, width: 92, height: 592, rx: 46, fill: '#000', opacity: 0.3, transform: 'translate(8,10)' }, sk); S('rect', { x: -46, y: -560, width: 92, height: 592, rx: 46, fill: '#f5f2e9' }, sk); S('rect', { x: -28, y: -542, width: 56, height: 556, rx: 28, fill: verlauf(defs, 'skala', [[0, '#ff2a16'], [0.16, '#ff2a16'], [0.55, '#ffffff'], [0.95, '#2f6fe0'], [1, '#2f6fe0']]) }, sk);
    for (const [v, y] of [[24, -496], [19, -236], [15, -26]]) S('text', { x: -66, y: y + 18, 'text-anchor': 'end', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 54, fill: '#f5f2e9' }, sk, String(v)); c.zeI = S('path', { d: 'M 52 0 L 104 -32 L 104 32 Z', fill: F.gelb }, sk); c.blI = S('circle', { r: 130, fill: 'none', stroke: F.gelb, 'stroke-width': 12 }, p); }
  voll(I.w2, 'hI2', [[0, '#173b6e'], [0.55, '#5a93c8'], [1, '#f1dcc2']]); berge(I.w2, { x0: -500, x1: 1600, y: 1200, seed: 4, farben: ['#3f6c9f', '#5280b0'], kappe: '#fff', hoehe: [200, 360] }); reihe(I.w2, { y: 1240, h: [230, 400], farbe: '#2a5886', kappe: '#e2eefa', seed: 8 }); boden(I.w2, 1230, '#f4f8fd', '#d6e4f1'); c.reI2 = renKopf(I.w2); c.reI2.schnee(0); c.flI = flocken(I.w2, { n: 46, seed: 9, r: [7, 16], y0: 300, h: 1600 }); c.haI = hauch(I.w2, 9, 4);
  c.suI = S('g', {}, I.root); S('path', { d: 'M -540 -960 H 540 V 960 H -540 Z M -470 -640 V 640 H 470 V -640 Z', fill: '#26304a', 'fill-rule': 'evenodd' }, c.suI); S('rect', { x: -470, y: -640, width: 940, height: 1280, rx: 10, fill: '#1f2c8c', opacity: 0.5 }, c.suI);

  c.schirm = S('rect', { x: 0, y: 210, width: 1080, height: 440, fill: verlauf(defs, 'schirm', [[0, '#070a14', 0], [0.28, '#070a14', 0.5], [0.66, '#070a14', 0.5], [1, '#070a14', 0]]) }, svg);
  c.fab = fabrik(svg); c.fl = flut(svg); c.blitz = S('rect', { width: 1080, height: 1920, fill: '#eef6ff', opacity: 0 }, svg);

  // ---------- Text (HTML)
  const ov = new Overlay(DATA, { chip: 'Mythos oder Fakt?', folge: 25 }); c.ov = ov;
  const bl = (html, tIn, tOut, cls = 'hl s') => ov.block({ html, cls, top: cls === 'hl s' ? 335 : 338, tIn, tOut });
  const hook = 'HABEN RENTIERE<br><span class="y">ROTE NASEN?</span>';
  bl(hook, -1, tB - 0.1); bl(hook, tA2 + 0.25, 99);
  bl('<div class="l">WAS GLAUBST DU?</div><div class="row"><b class="m">MYTHOS?</b><b class="f">FAKT?</b></div>', tB + 0.12, tC - 0.1, 'wahl');
  bl('<span class="y">DAFÜR</span><br>SPRICHT', tC + 0.15, cC1 - 0.1); bl('STUDIE MIT<br><span class="y">2 RENTIEREN</span>', cC1 + 0.08, cC - 0.1); bl('BLICK IN<br><span class="y">DIE NASE</span>', cC + 0.2, tD - 0.1);
  bl('1 SCHLINGE =<br><span class="y">1 MILLIMETER</span>', tD + 0.15, cD1 - 0.1); const b1 = bl('<div class="n">0 mm</div><div class="u">MENSCH · PRO QUADRATMILLIMETER</div>', cD1 + 0.08, cD2 - 0.1, 'zahl'), b2 = bl('<div class="n">0 mm</div><div class="u">RENTIER · PRO QUADRATMILLIMETER</div>', cD2 + 0.08, tE - 0.1, 'zahl');
  bl('VIEL BLUT,<br><span class="y">IN DER NASE</span>', tE + 0.15, cE - 0.1); bl('SCHUTZ VOR<br><span class="y">DEM ERFRIEREN</span>', cE + 0.08, tF - 0.1);
  bl('<span class="y">DAGEGEN</span><br>SPRICHT', tF + 0.15, cF - 0.1); bl('NASE<br><span class="y">MIT FELL</span>', cF + 0.08, tG - 0.1);
  bl('WAS TIPPST<br><span class="y">DU?</span>', tG + 0.15, cG - 0.2); const bG = bl('<div class="l">SCHREIB’S IN DIE KOMMENTARE:</div><div class="row"><b class="m">MYTHOS</b><b class="f">FAKT</b></div>', cG + 0.02, tH - 0.1, 'wahl');
  bl('DIE<br><span class="y">ANTWORT</span>', tH + 0.15, tHa - 0.12); ov.stamp({ text: 'HALB WAHR', kind: 'gelb', top: 388, rot: -6, tIn: tHa + 0.1, tOut: cH2 - 0.04 }).el.style.fontSize = '112px';
  bl('NACH DEM<br><span class="y">LAUFBAND</span>', cH2 + 0.1, cH3 - 0.1); bl('NUR IM<br><span class="y">WÄRMEBILD</span>', cH3 + 0.08, tI - 0.1);
  const bI = bl('<div class="n">15 °C</div><div class="u">ROT = WARM</div>', tI + 0.15, cI - 0.1, 'zahl'); bl('OHNE<br><span class="y">KAMERA</span>', cI + 0.1, cI2 - 0.1); bl('VOR ALLEM<br><span class="y">FELL</span>', cI2 + 0.08, tJ - 0.1);
  bl('MEHR <span class="y">FAKTEN</span>', tJ + 0.2, tA2 - 0.1, 'hl'); ov.block({ cls: 'hl xs', top: 478, tIn: tJ + 0.34, tOut: tA2 - 0.1, html: 'FRISCH AUS DER FABRIK' });
  c.T = { kG: [...bG.el.querySelectorAll('b')], d1: b1.el.querySelector('.n'), d2: b2.el.querySelector('.n'), i: bI.el.querySelector('.n') };
  c.sounds = SOUNDS; return c;
}

const lidschlag = (t, ...z) => z.reduce((a, q) => a + puls(t, q, 0.2), 0);
function frameSzene(t, c, tEcht) {
  const sz = szene(t), tau = t >= tA2 ? t - DUR : t, Z = c.Z; for (const k in Z) Z[k].root.style.display = k === sz ? '' : 'none'; c.fab.g.style.display = sz === 'J' ? '' : 'none';
  const wahl = (T, s) => ['w', 'w2'].forEach((k, i) => T[k] && zeig(T[k], i + 1 === s));

  if (sz === 'A') { const u = tau + 40; setzK(Z.A.w, KA(tau)); c.poA(u); c.heA[0].set({ x: 130 + 14 * (tau + 2), y: 1236, s: 0.5, blick: 1, ph: u * 5, gang: 0.5, kopf: [10, 60], nick: 18 }); c.heA[1].set({ x: 950 - 12 * (tau + 2), y: 1228, s: 0.44, blick: -1, ph: u * 5 + 1, gang: 0.5 });
    const b = puls(tau, tNa - 0.02, 0.5); c.reA.set({ x: 540, y: 1000, s: 1.1, rot: 2.4 * Math.sin(u * 1.3) + 3 * b * Math.sin(u * 30), blick: [0.5 * Math.sin(u * 0.9), 0.15 + 0.5 * pr(tau, tNa - 0.3, 0.3)], lid: lidschlag(tau, 0.95, 2.1), ohr: 7 * Math.sin(u * 2.1) }); c.reA.schnee(1, 5 * b); c.haA(u, 540, 1240, 190, -40, 1); c.flA.update(u, 1); }
  if (sz === 'B') { setzK(Z.B.w, KB(t)); const k = eo3(pr(t, tB - 0.1, 1.15)), ta = eio(pr(t, tB + 0.85, 0.35)) * (1 - eio(pr(t, cB - 0.12, 0.4))), sn = pr(t, tB + 1.18, 0.05); c.baB.setAttribute('transform', `translate(${(-300 * k - 12 * (t - tB)).toFixed(1)},0)`); c.reB.set({ x: lerp(-260, 430, k), y: 1250, s: 1.08, ph: 15 * k, gang: 1 - pr(k, 0.86, 0.14), kopf: [34 * ta, 200 * ta], nick: 52 * ta + 2 * Math.sin(t * 2), lid: lidschlag(t, tGl - 0.05, tGl + 0.4) }); op(c.snB, sn); c.swB(t, tB + 1.16, 690, 860, 1150, 1.2); op(c.huB, 1); if (t > cB + 0.1) c.haB(t, c.reB.N[0] + 10, c.reB.N[1] + 10, 130, -20, 1); else c.haB(t, 0, 0, 0, 0, 0); c.flB.update(t, 1); }
  if (sz === 'C') { const s2 = t >= cC; wahl(Z.C, s2 ? 2 : 1);
    if (!s2) { setzK(Z.C.w, KC(t)); const k = eo3(pr(t, tC, 1.0)), z = eo3(pr(t, tZw - 0.25, 0.75)); c.reC.set({ x: lerp(-420, 235, k), y: 1262, s: 0.84, ph: 13 * k, gang: 1 - pr(k, 0.86, 0.14), kopf: [4, 14 + 5 * Math.sin(t * 2)], nick: 3 * Math.sin(t * 1.7), lid: lidschlag(t, tFo + 0.4) }); c.reC2.set({ x: lerp(-620, 60, z), y: 1232, s: 0.76, ph: 12 * z, gang: 1 - pr(z, 0.86, 0.14), kopf: [40, -70], nick: -4 + 3 * Math.sin(t * 2.1) });
      const [nx, ny] = c.reC.N, h = eo3(pr(t, cC1 - 0.3, 0.5)), mx = nx + lerp(210, 46, h), my = ny + lerp(120, 4, h); tf(c.miC, mx, my, 1, lerp(40, 4, h)); op(c.liC, h * (0.55 + 0.15 * Math.sin(t * 20))); const hx = mx + 122, hy = my + 10; c.haC.setAttribute('cx', hx.toFixed(1)); c.haC.setAttribute('cy', hy.toFixed(1)); const s = 1.4, fx = 880; c.frC.set({ x: fx, y: 1300, s, blick: -1, lehne: 5, kopf: 5 + 3 * Math.sin(t * 3), arm: [(fx - hx) / s, (hy - 1300) / s], arm2: [40, -150] }); }
    else { const u = t - cC, e = eio(clamp(u / 0.75)); setzK(Z.C.w2, { cx: 540, cy: 960, z: 1 + 0.02 * u }); c.tuC.forEach((q, i) => { const k = mod(i / 9 + u * 1.5, 1); q.setAttribute('r', (30 + 620 * k * k).toFixed(1)); q.setAttribute('stroke-width', (10 + 90 * k).toFixed(1)); op(q, (1 - e) * 0.9 * Math.min(1, k * 4)); }); op(c.glC, 0.35 + 0.65 * e * (0.85 + 0.15 * Math.sin(t * 9))); c.neC.setAttribute('transform', `translate(540,940) rotate(${(u * 14).toFixed(2)}) scale(${(0.3 + 0.75 * e + 0.06 * u).toFixed(4)})`); c.nC.forEach((q) => { q.h.set(0, 0, q.s * (1 + 0.05 * Math.sin(t * 9 + q.x)), eo3(clamp((u - 0.05 - q.u) / 0.4)), t); const m = q.h.g; m.setAttribute('transform', `translate(${q.x.toFixed(1)},${q.y.toFixed(1)}) rotate(${q.a.toFixed(1)}) ` + m.getAttribute('transform').replace(/^translate\([^)]*\)\s*/, '')); }); } }
  if (sz === 'D') { setzK(Z.D.w, KD(t)); c.meD.set({ x: 250, y: 1140, s: 1.35, blick: 1, kopf: 3 * Math.sin(t * 2.4), arm: [60, -130], arm2: [-50, -130] }); c.kD.set({ x: 830, y: 740, s: 0.55, rot: 3 * Math.sin(t * 1.8), blick: [-0.6, 0.6], lid: lidschlag(t, t20 - 0.4), ohr: 8 * Math.sin(t * 3) });
    c.hD[0].forEach((q, i) => q.h.set(q.x, q.y, q.s, eo3(pr(t, cD1 + 0.1 + i * 0.07, 0.3)), t)); c.hD[1].forEach((q, i) => q.h.set(q.x, q.y, q.s, eo3(pr(t, cD2 + 0.08 + i * 0.042, 0.28)), t)); c.T.d1.textContent = Math.round(15 * clamp((t - cD1 - 0.1) / (15 * 0.07))) + ' mm'; c.T.d2.textContent = Math.round(20 * clamp((t - cD2 - 0.08) / (20 * 0.042))) + ' mm'; c.fuD.update(t, t20, 830, 1020, 2.6, 0.9); }
  if (sz === 'E') { setzK(Z.E.w, KE(t)); c.reE.set({ x: 360 + 10 * Math.sin(t * 1.4), y: 1270, s: 1.08, ph: (t - tE) * 6, gang: 0.45, kopf: [10, 26 + 5 * Math.sin(t * 2)], nick: 5, lid: 0.35 }); const b = pr(t, tBl - 0.1, 0.35); c.adE.forEach((q, i) => q.setAttribute('stroke-dashoffset', (-(t * 95 + i * 7)).toFixed(1))); op(c.snE, b); op(c.glE, b * (0.7 + 0.3 * Math.sin(t * 8)));
    const [nx, ny] = c.reE.N; c.krE.forEach((q, i) => { const k = clamp(mod((t - tE) * 0.62 + i / 9, 1) / 0.86), a = -0.9 + (i * 0.41) % 1.7, R = lerp(720, 92, k), x = nx + Math.cos(a) * R, y = ny + Math.sin(a) * R, m = pr(k, 0.8, 0.2) * b; q.set(x, y, (0.13 + 0.03 * (i % 3)) * (1 - m), t * 60 + i * 40); op(q.g, Math.min(1, k * 5) * (1 - m)); const f = mod((t - tE) * 0.62 + i / 9, 1), z = clamp((f - 0.72) / 0.28); tf(c.trE[i], nx + Math.cos(a) * 110, ny + Math.sin(a) * 110 + 150 * z * z, 0.42, 0); op(c.trE[i], b * (f > 0.72 ? 1 - z : 0)); });
    c.wE.forEach(([e, x, y, v, l]) => { const q = mod(x - v * t, 2200) - 500; e.setAttribute('d', `M ${q.toFixed(1)} ${y.toFixed(1)} l ${l.toFixed(1)} ${(-l * 0.12).toFixed(1)}`); }); c.flE.update(t * 1.4, 1); }
  if (sz === 'F') { setzK(Z.F.w, KF(t)); const f = Math.max(0, t - tAuf - 0.08); c.reF.set({ x: 540, y: 800, s: 1.95, rot: 1.6 * Math.sin(t * 1.5) + 5 * puls(t, tAuf, 0.35), blick: [0, 1], lid: lidschlag(t, tAuf + 0.1), ohr: 6 * Math.sin(t * 2) }); c.reF.schnee(1 - pr(f, 0.3, 0.12), 420 * f * f + 60 * f); c.swF(t, tAuf + 0.12, 380, 700, 1200, 1.4); c.reF.fell(pr(t, cF - 0.02, 0.95), t); c.haF(t, 540, 1080, 260, -60, f > 0.4 ? 0.8 : 0); }
  if (sz === 'G') { setzK(Z.G.w, KG(t)); const w = t < cG ? 7 * Math.sin((t - tG) * 3.4) * pr(t, tG + 0.15, 0.5) : 8 * (puls(t, tFa2 - 0.05, 0.6) - puls(t, tMy2 - 0.05, 0.62)); c.reG.set({ x: 540, y: 1010, s: 0.9, rot: w, blick: [w / 8, 0], lid: lidschlag(t, tG + 1.0), ohr: 7 * Math.sin(t * 2.6) }); c.reG.schnee(1, 0);
    const a = (w * Math.PI) / 180; c.taG.forEach((g, i) => { const dx = (i ? 1 : -1) * 338 * 0.9, dy = -(316 + 260) * 0.9, x = 540 + dx * Math.cos(a) - dy * Math.sin(a), y = 1010 + 234 + dx * Math.sin(a) + dy * Math.cos(a), e = back(clamp(pr(t, tG + 0.28 + i * 0.35, 0.32))); tf(g, x, y, Math.max(0.0001, e) * (1 + 0.14 * puls(t, i ? tFa2 : tMy2, 0.35)), 7 * Math.sin(t * 3 + i) - w * 0.6); }); c.T.kG.forEach((b, i) => { b.style.transform = `scale(${(1 + 0.1 * puls(t, i ? tFa2 : tMy2, 0.35)).toFixed(4)})`; }); }
  if (sz === 'H') { const s = t < cH2 ? 1 : 2; wahl(Z.H, s);
    if (s === 1) { setzK(Z.H.w, KH(t)); const b = tHa + 0.1, k = Math.pow(pr(t, b - 0.22, 0.22), 2), po = t >= b; tf(c.haH[0], lerp(-1100, 0, k), 0); tf(c.haH[1], lerp(1100, 0, k), 0); op(c.liH, po ? 1 : 0); op(c.stH, 0.08 + 0.05 * Math.sin(t * 8)); const sp = pr(t, tH, b - tH); c.reH.set({ x: 540, y: 960, s: 1.08 + 0.08 * puls(t, b, 0.3), rot: po ? 1.5 * Math.sin(t * 3) : 4 * Math.sin(t * 9) * sp, blick: [po ? 0 : Math.sin(t * 9), 0.1], lid: lidschlag(t, b + 0.5), ohr: po ? 14 * puls(t, b, 0.4) : 5 }); const q = Math.max(0, t - b); c.reH.schnee(1 - pr(q, 0.1, 0.1), -300 * q); c.swH(t, b, 320, 760, 1130, 1.3); c.fuH.update(t, b, 540, 1100, 2.6, 0.9); }
    else { const K = KH2(t); setzK(Z.H.w2, K); const u = t - cH2, weg = 640 * u, G = { x: 400 + 8 * Math.sin(t * 3), y: 1172, s: 0.85, ph: u * 13.5, gang: 1, kopf: [26, 22], nick: 4 }; tf(c.lbH.g, 400, 1176); tf(c.lwH.g, 400, 1176); c.lbH.update(weg); c.lwH.update(weg); c.tiH.set(G); c.twH.set(G); tf(c.kaH, 985, 1262, 1.0); c.mH.forEach(([e, i]) => { const x = mod(i * 260 - weg * 1.3, 2100) - 500; e.setAttribute('d', `M ${x.toFixed(1)} ${600 + ((i * 173) % 560)} h ${120 + ((i * 61) % 120)}`); });
      const a = eo3(pr(t, tNur - 0.12, 0.35)), gr = eio(pr(t, tWk + 0.08, 0.45)), bx = lerp(560, 760, 0) * a, w = lerp(380, 1700, gr), h = lerp(400, 2600, gr), mx = lerp(lerp(980, lerp(330, 650, eio(pr(t, tNur + 0.2, 0.55))), a), 640, gr), my = lerp(lerp(900, 840, a), 900, gr), x0 = mx - (w * a) / 2, y0 = my - (h * a) / 2; for (const e of [c.cpH, c.raH]) { e.setAttribute('x', x0.toFixed(1)); e.setAttribute('y', y0.toFixed(1)); e.setAttribute('width', Math.max(1, w * a).toFixed(1)); e.setAttribute('height', Math.max(1, h * a).toFixed(1)); } op(c.wkH, a > 0 ? 1 : 0); op(c.raH, a > 0 ? 1 : 0); c.reH2.setAttribute('cx', (x0 + 34).toFixed(1)); c.reH2.setAttribute('cy', (y0 + 34).toFixed(1)); op(c.reH2, a * (Math.sin(t * 12) > 0 ? 1 : 0.2)); } }
  if (sz === 'I') { const s = t < cI ? 1 : 2; wahl(Z.I, s); op(c.suI, 0);
    if (s === 1) { setzK(Z.I.w, KI(t)); const k = eio(pr(t, tI + 0.3, t24 + 0.15 - tI - 0.3)), v = 15 + 9 * k; c.reI.set({ x: 400, y: 960, s: 1.0, rot: 2.5 * Math.sin(t * 1.6), ohr: 6 * Math.sin(t * 2.4), lid: 0 }); const y = v < 19 ? lerp(-26, -236, (v - 15) / 4) : lerp(-236, -496, (v - 19) / 5); tf(c.zeI, 0, y, 1 + 0.25 * puls(t, t24 + 0.1, 0.4)); c.T.i.textContent = Math.round(v) + ' °C'; const r = pr(t, t24 + 0.1, 0.3); c.blI.setAttribute('cx', 400); c.blI.setAttribute('cy', 1120); c.blI.setAttribute('r', (lerp(230, 148, eo3(r)) + 7 * Math.sin(t * 7)).toFixed(1)); op(c.blI, r); }
    else { const u = t - cI, f = eio(clamp(u / 0.5)); setzK(Z.I.w2, KI2(t)); c.reI2.set({ x: 540, y: 960, s: 1.1, rot: 2.2 * Math.sin(t * 1.5), blick: [0.2 * Math.sin(t), 0.1], lid: lidschlag(t, cI + 0.6, cI2 + 0.5), ohr: 8 * Math.sin(t * 2.2) }); c.reI2.fell(1, t); c.flI.update(t, 1); c.haI(t, 540, 1210, 200, -40, 1); if (f < 1) { tf(c.suI, 540 + 160 * f, 960 + 2300 * f, 1, 22 * f); op(c.suI, 1); } } }
  if (sz === 'J') c.fab.update(t - tJ);
  op(c.schirm, sz === 'J' || (sz === 'H' && t > tHa && t < cH2) ? 0 : 1);

  let fk = 0, ff = FLUTEN[0]; for (const f of FLUTEN) { const k = (t - (f[0] - 0.2)) / 0.4; if (k > 0 && k < 1) { fk = k; ff = f; } } c.fl(fk, ff[1], ff[2]);
  op(c.blitz, sz === 'H' ? 0.55 * puls(t, tHa + 0.08, 0.22) : 0);
  c.ov.update(tEcht, null, KAM2D);
}
// KALTSTART (K8, gerader Tag): 0,8 s Sturzflug in die Äderchen, Titel und Untertitel laufen in echter Zeit weiter, dann Blitz und Startbild.
function frame(t, c) { frameSzene(t < KALT ? KALT_AB + t : t, c, t); if (t >= KALT && t < KALT + 0.2) op(c.blitz, 0.75 * (1 - (t - KALT) / 0.2)); }

boot({ DUR, build, frame });
