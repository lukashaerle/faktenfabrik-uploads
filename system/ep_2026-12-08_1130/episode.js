// EPISODE (STIL FLACH) – Kleingedruckt #11: Guckloch in der Eisscheibe.
// Fakten: ADAC (Presse „Ohne Guckloch, aber mit Bergpiktogramm“): Guckloch reicht nicht, Scheiben + beide Außenspiegel frei, Bußgeld 10 €,
//         bei Unfall Mithaftung. HUK-Ratgeber „Vereiste Scheibe“: § 23 StVO, 10 €, mit Gefährdung/Unfall ab 35 €; Tipp „fünf Minuten früher losgehen“.
// PLAN (ein Absatz = eine Handlung, Bewegung startet auf dem Wort):
//  1 Hook      – Auto von vorn, Scheibe vereist. Kratzer kratzt auf „Guckloch“ ein kleines Loch; Zoom aufs Loch („Das“); Strafzettel unter den Wischer („zehn“).
//  2 Sicht     – Blick von innen: alles Eis, nur das Loch. Zoom ins Loch („Sicht“): draußen Laterne, Rest verborgen. „§ 23 StVO“ auf „so will es“.
//  3 Alle      – Draufsicht: Frontscheibe („alle“), Seitenscheiben („Scheiben“), Heckscheibe, Spiegel („Spiegel“) tauen frei. „nicht nur ein Loch“: zweites Auto mit Guckloch, Kreuz.
//  4 Gefährdung– Seitenansicht Zebrastreifen: Fußgänger tritt auf „jemanden“ auf die Straße, Auto mit vereisten Scheiben bremst knapp. Zähler 10 → 35 € auf „fünfunddreißig“.
//  5 Unfall    – Auto rollt auf „kracht“ auf den Vordermann (Knall-Stern), Zoom, Stempel MITHAFTUNG.
//  6 Trick     – Wecker klingelt auf „Stell“, Minutenzeiger geht auf „fünf“ 5 Minuten zurück.
//  7 Ganze     – wieder das Auto von vorn: Kratzer räumt die ganze Scheibe frei, Stempel FREIE SICHT.
//  8 Bitte     – Marken-Blau: Kacheln 1 GUCKLOCH / 2 GANZE SCHEIBE mit Mini-Autos, Puls auf den Wörtern.
//  9 Abspann   – gezeichnete Fabrik (aus dem Vorbild), „Mehr Fakten frisch aus der Fabrik.“
// 10 Loop      – zurück ins Startbild (Szene A mit tau = t − DUR).
import { boot } from '../stil3d/core/boot.js';
import { Overlay } from '../stil3d/core/overlay.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { clamp, lerp, pr, sstep, eo3, eio, back, mulberry32 } from '../stil3d/core/util.js';
import { S, F, buehne2d, KAM2D, anker2d, auto, tannen, flut } from '../flach/flach.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);

// ---------- Zeitplan
const tB = absatz(2) - 0.06, tC = absatz(3) - 0.06, tD = absatz(4) - 0.06, tE = absatz(5) - 0.06, tF = absatz(6) - 0.06;
const tG = absatz(7) - 0.06, tH = absatz(8) - 0.06, tI = absatz(9) - 0.06, tJ = absatz(10) - 0.06;
const tLoch = wt('Guckloch'), tDas = wt('Das'), tZehn = wt('zehn');
const tSicht = wt('Sicht'), tSo = wt('so');
const tAlle = wt('alle'), tScheiben = wt('Scheiben'), tSpiegel = wt('Spiegel'), tNicht = wt('nicht'), tLochC = wt('Loch');
const tJem = wt('jemanden'), t35 = wt('fünfunddreißig');
const tKracht = wt('kracht'), tDroht = wt('droht'), tMit = wt('Mithaftung');
const tTrick = wt('Trick'), tStell = wt('Stell'), tFuenf = wt('fünf', 1);
const tSchaffst = wt('schaffst'), tGanze = wt('ganze'), tGanz = wt('ganz', 1);
const tG1 = wt('Guckloch', 1), tG2 = wt('ganze', 1), tFakten = wt('Fakten');
const szene = (t) => (t < tB ? 'A' : t < tC ? 'B' : t < tD ? 'C' : t < tE ? 'D' : t < tF ? 'E' : t < tG ? 'F' : t < tH ? 'G' : t < tI ? 'H' : t < tJ ? 'I' : 'A');
const FLUTEN = [[tB, '#2d5d9a', F.gelb], [tC, '#ff5a3c', F.gelb], [tD, '#69d2e7', '#ffffff'], [tE, '#ff4b33', F.gelb], [tF, '#8a3c8f', F.gelb],
  [tG, '#2d5d9a', F.gelb], [tH, F.marke, F.gelb], [tI, F.gelb, F.tinte], [tJ, '#2d5d9a', F.gelb]];

// ---------- Kamera je Szene: Schlüssel [t, cx, cy, z] – Weltpunkt (cx, cy) liegt bei (540, 950); Übergang 0,45 s ab Schlüssel 2
function kam(keys, t) {
  let c = { cx: keys[0][1], cy: keys[0][2], z: keys[0][3] };
  for (let i = 1; i < keys.length; i++) { const [k0, cx, cy, z] = keys[i], k = sstep(k0 - 0.04, k0 + 0.45, t); if (k <= 0) break;
    c = { cx: lerp(c.cx, cx, k), cy: lerp(c.cy, cy, k), z: Math.exp(lerp(Math.log(c.z), Math.log(z), k)) }; }
  return c;
}
const KA = [[0, 540, 990, 0.97], [-1.4, 540, 975, 1.03], [tDas, 470, 845, 1.75], [tZehn, 575, 905, 1.25]];
const KB = [[0, 540, 960, 1.0], [tSicht, 390, 905, 2.0], [tSo, 540, 985, 1.04]];
const KC = [[0, 540, 940, 1.0], [tScheiben, 540, 905, 1.13], [tSpiegel, 540, 850, 1.45], [tNicht, 840, 935, 0.66]];
const KD = [[0, 225, -68, 3.0], [tJem, 405, -50, 4.3], [t35, 345, -82, 2.7]];
const KE = [[0, 520, -68, 3.0], [tDroht, 600, -46, 4.6], [tMit, 560, -70, 3.2]];
const KF = [[0, 540, 1010, 0.95], [tStell, 540, 990, 1.12], [tFuenf, 560, 1000, 1.3]];
const KG = [[0, 540, 975, 1.03], [tGanze, 540, 880, 1.28], [tGanz, 540, 990, 1.0]];
const KH = [[0, 540, 1000, 1.0], [tG1, 470, 1000, 1.06], [tG2, 610, 1000, 1.06]];
const atmen = (c, t) => ({ ...c, z: c.z * (1 + 0.006 * Math.sin(t * 0.8)) });
const setze = (g, c) => g.setAttribute('transform', `translate(${(540 - c.cx * c.z).toFixed(2)},${(950 - c.cy * c.z).toFixed(2)}) scale(${c.z.toFixed(5)})`);
const schirm = (c, x, y) => [(x - c.cx) * c.z + 540, (y - c.cy) * c.z + 950];

// ---------- Töne
const SOUNDS = [], ton = (t, art, g = 0.6) => SOUNDS.push([+t.toFixed(3), art, g]);
ton(tLoch, 'swipe', 0.5); ton(tLoch + 0.35, 'swipe', 0.4); ton(tDas, 'whoosh', 0.35); ton(tZehn, 'pop', 0.6); ton(tZehn + 0.12, 'ding', 0.45);
ton(tB - 0.12, 'whoosh', 0.6); ton(tSicht, 'whoosh', 0.35); ton(tSo, 'pop', 0.55);
ton(tC - 0.12, 'whoosh', 0.6); ton(tAlle, 'swipe', 0.5); ton(tScheiben, 'pop', 0.5); ton(tScheiben + 0.2, 'pop', 0.4); ton(tScheiben + 0.4, 'pop', 0.4);
ton(tSpiegel, 'ding', 0.5); ton(tSpiegel + 0.15, 'ding', 0.4); ton(tNicht, 'whoosh', 0.35); ton(tLochC, 'swipe', 0.55);
ton(tD - 0.12, 'whoosh', 0.6); ton(tJem, 'pop', 0.5); ton(tJem + 0.26, 'swipe', 0.6);
for (let i = 0; i < 6; i++) ton(t35 + 0.08 * i, 'tick', 0.55); ton(t35 + 0.5, 'ding', 0.5);
ton(tE - 0.12, 'whoosh', 0.6); ton(tKracht, 'hit', 0.7); ton(tDroht, 'whoosh', 0.3); ton(tMit - 0.2, 'whoosh', 0.55); ton(tMit, 'thud', 0.85);
ton(tF - 0.12, 'whoosh', 0.6); ton(tTrick, 'pop', 0.5); for (let i = 0; i < 6; i++) ton(tStell + 0.12 * i, 'tick', 0.5); ton(tFuenf, 'swipe', 0.5); ton(tFuenf + 0.35, 'ding', 0.5);
ton(tG - 0.12, 'whoosh', 0.6); for (let i = 0; i < 5; i++) ton(tSchaffst + 0.05 + 0.33 * i, 'swipe', 0.45); ton(tGanz - 0.2, 'whoosh', 0.55); ton(tGanz, 'thud', 0.85);
ton(tH - 0.12, 'whoosh', 0.6); ton(tG1, 'pop', 0.6); ton(tG2, 'pop', 0.6);
ton(tI - 0.12, 'whoosh', 0.6); ton(tI + 0.34, 'pop', 0.5); ton(tJ - 0.12, 'whoosh', 0.6);
window.__ffSchnitte = [tDas, tZehn, tB, tSicht, tSo, tC, tScheiben, tSpiegel, tNicht, tD, tJem, t35, tE, tDroht, tMit, tF, tStell, tFuenf, tG, tGanze, tGanz, tH, tG1, tG2, tI, tFakten + 0.8, tJ];

const CSS = `
.tipp .l { font: 600 30px/34px "FF Plex Mono"; letter-spacing: 5px; color: rgba(245,242,233,.9); text-shadow: 0 2px 10px rgba(0,0,0,.6); }
.tipp .row { margin-top: 18px; display: flex; justify-content: center; gap: 60px; }
.tipp .k b { display: block; margin: 0 auto; width: 150px; height: 128px; border-radius: 22px; background: var(--yel); color: var(--ink); font: 900 100px/128px "FF Inter Display"; box-shadow: 0 8px 0 rgba(0,0,0,.35); }
.tipp .k span { display: block; margin-top: 16px; font: 600 28px/30px "FF Plex Mono"; letter-spacing: 2px; color: var(--paper); text-shadow: 0 2px 10px rgba(0,0,0,.6); }
.stamp.klein { font-size: 84px; line-height: 88px; }
.ro .l, .ro .z { text-shadow: 0 2px 10px rgba(0,0,0,.7); }
`;

// ---------- Bausteine
const puls = (t, t0, d = 0.35) => (t < t0 || t > t0 + d ? 0 : Math.sin((Math.PI * (t - t0)) / d));
const mod = (a, n) => ((a % n) + n) % n;
const verlauf = (defs, id, stops, x2 = 0, y2 = 1) => { const g = S('linearGradient', { id, x1: 0, y1: 0, x2, y2 }, defs); for (const [o, c, op = 1] of stops) S('stop', { offset: o, 'stop-color': c, 'stop-opacity': op }, g); return `url(#${id})`; };

// Eis auf einer Scheibe: Form d, Rahmen [x, y, w, h]. Loch (Kreis), Bahnen (frei gekratzt), Deckkraft.
function eis(p, defs, id, d, [bx, by, bw, bh], seed) {
  const cl = S('clipPath', { id: 'ec-' + id }, defs); S('path', { d }, cl);
  const m = S('mask', { id: 'em-' + id, maskUnits: 'userSpaceOnUse', x: bx - 20, y: by - 20, width: bw + 40, height: bh + 40 }, defs);
  S('rect', { x: bx - 20, y: by - 20, width: bw + 40, height: bh + 40, fill: '#fff' }, m);
  const loch = S('circle', { cx: 0, cy: 0, r: 0, fill: '#000' }, m);
  const striche = S('g', { stroke: '#000', 'stroke-linecap': 'round', fill: 'none' }, m);
  const g = S('g', { 'clip-path': `url(#ec-${id})` }, p), fr = S('g', { mask: `url(#em-${id})` }, g);
  S('rect', { x: bx, y: by, width: bw, height: bh, fill: verlauf(defs, 'eg-' + id, [[0, '#eef6fc'], [0.6, '#cfe2f1'], [1, '#b7d2e8']]), opacity: 0.96 }, fr);
  const r = mulberry32(seed), kr = S('g', { stroke: '#ffffff', 'stroke-linecap': 'round', fill: 'none' }, fr);
  const n = Math.max(2, Math.round((bw * bh) / 2600)), sk = Math.min(1, Math.sqrt(Math.min(bw, bh) / 200));
  for (let i = 0; i < n; i++) { const x = bx + r() * bw, y = by + r() * bh, L = (10 + r() * 34) * sk, k = 5 + Math.floor(r() * 2), a0 = r() * 6.28; let dd = '';
    for (let j = 0; j < k; j++) { const a = a0 + (j * 6.283) / k, ex = x + Math.cos(a) * L, ey = y + Math.sin(a) * L, mx = x + Math.cos(a) * L * 0.55, my = y + Math.sin(a) * L * 0.55;
      dd += `M${x.toFixed(1)} ${y.toFixed(1)}L${ex.toFixed(1)} ${ey.toFixed(1)}`;
      for (const s of [-0.7, 0.7]) dd += `M${mx.toFixed(1)} ${my.toFixed(1)}L${(mx + Math.cos(a + s) * L * 0.3).toFixed(1)} ${(my + Math.sin(a + s) * L * 0.3).toFixed(1)}`; }
    S('path', { d: dd, 'stroke-width': ((1 + r() * 1.6) * sk).toFixed(1), opacity: (0.35 + r() * 0.5).toFixed(2) }, kr); }
  for (let i = 0; i < n * 2; i++) S('circle', { cx: (bx + r() * bw).toFixed(1), cy: (by + r() * bh).toFixed(1), r: ((0.8 + r() * 2.2) * sk).toFixed(1), fill: '#ffffff', opacity: (0.3 + r() * 0.5).toFixed(2) }, fr);
  S('path', { d: `M${bx + bw * 0.62} ${by} L${bx + bw * 0.74} ${by} L${bx + bw * 0.42} ${by + bh} L${bx + bw * 0.3} ${by + bh} Z`, fill: '#ffffff', opacity: 0.1 }, g);
  const B = [];
  return { g,
    loch(cx, cy, rr) { loch.setAttribute('cx', cx.toFixed(1)); loch.setAttribute('cy', cy.toFixed(1)); loch.setAttribute('r', Math.max(0, rr).toFixed(1)); },
    bahn(x1, y1, x2, y2, w) { const l = Math.hypot(x2 - x1, y2 - y1); const e = S('path', { d: `M${x1} ${y1} L${x2} ${y2}`, 'stroke-width': w, 'stroke-dasharray': `${l} ${l + 10}`, 'stroke-dashoffset': l }, striche); B.push({ e, l }); return B.length - 1; },
    setBahn(i, k) { const b = B[i]; b.e.setAttribute('stroke-dashoffset', (b.l * (1 - clamp(k))).toFixed(1)); b.e.style.display = k <= 0.001 ? 'none' : ''; },
    deck(o) { g.setAttribute('opacity', clamp(o).toFixed(3)); g.style.display = o <= 0.002 ? 'none' : ''; } };
}

// Nacht-Kulisse (Welt = Bildschirm bei z = 1): Himmel, Sterne, Häuser mit Fenstern
function nacht(p, defs, id, { himmel, haus, licht = '#ffcf6b', seed = 3, boden = 1250 } = {}) {
  S('rect', { x: -800, y: -400, width: 2700, height: boden + 400, fill: verlauf(defs, 'hi-' + id, himmel) }, p);
  const r = mulberry32(seed);
  for (let i = 0; i < 60; i++) S('circle', { cx: (-300 + r() * 1700).toFixed(0), cy: (-100 + r() * 700).toFixed(0), r: (0.9 + r() * 1.6).toFixed(1), fill: '#fff', opacity: (0.2 + r() * 0.5).toFixed(2) }, p);
  for (let x = -500; x < 1700;) { const w = 120 + r() * 160, h = 180 + r() * 260, y = boden - 60 - h;
    S('rect', { x: x.toFixed(0), y: y.toFixed(0), width: w.toFixed(0), height: (h + 60).toFixed(0), fill: haus }, p);
    S('path', { d: `M${(x - 8).toFixed(0)} ${y.toFixed(0)} L${(x + w / 2).toFixed(0)} ${(y - 50 - r() * 30).toFixed(0)} L${(x + w + 8).toFixed(0)} ${y.toFixed(0)} Z`, fill: haus }, p);
    for (let fy = y + 30; fy < boden - 110; fy += 62) for (let fx = x + 22; fx < x + w - 40; fx += 52) if (r() < 0.42) S('rect', { x: fx.toFixed(0), y: fy.toFixed(0), width: 28, height: 34, rx: 3, fill: licht, opacity: (0.55 + r() * 0.4).toFixed(2) }, p);
    x += w + 10 + r() * 40; }
}

// Auto von vorn (Bildschirm-Maß bei z = 1). Windschutzscheibe mit Eis.
function autoVorn(p, defs, id, { farbe = '#ff5a3c', dunkel = '#c63b25', hell = '#ff8a6a', seed = 5 } = {}) {
  const g = S('g', {}, p);
  S('ellipse', { cx: 540, cy: 1292, rx: 470, ry: 30, fill: '#000', opacity: 0.3 }, g);
  for (const x of [150, 810]) S('rect', { x, y: 1205, width: 120, height: 92, rx: 22, fill: '#121520' }, g);
  S('path', { d: 'M282 700 L798 700 L912 985 L168 985 Z', fill: farbe }, g);
  S('path', { d: 'M300 712 Q300 668 344 664 L736 664 Q780 668 780 712 Z', fill: farbe }, g);
  S('path', { d: 'M296 676 Q320 640 420 646 Q470 628 560 640 Q650 626 720 646 Q786 650 784 684 Q700 668 540 670 Q380 668 296 676 Z', fill: '#f4f8fd' }, g);
  const WS = 'M318 716 L762 716 L862 968 L218 968 Z';
  S('path', { d: WS, fill: verlauf(defs, 'gl-' + id, [[0, '#24365a'], [1, '#0d1426']]) }, g);
  const ic = S('clipPath', { id: 'ic-' + id }, defs); S('path', { d: WS }, ic);
  const ig = S('g', { 'clip-path': `url(#ic-${id})` }, g);
  S('rect', { x: 330, y: 760, width: 120, height: 150, rx: 40, fill: '#0a0f1d' }, ig); S('rect', { x: 630, y: 760, width: 120, height: 150, rx: 40, fill: '#0a0f1d' }, ig);
  S('circle', { cx: 395, cy: 985, r: 105, fill: 'none', stroke: '#070b16', 'stroke-width': 26 }, ig);
  S('path', { d: 'M318 716 L470 716 L300 968 L218 968 Z', fill: '#ffffff', opacity: 0.06 }, ig);
  const E = eis(g, defs, id, WS, [210, 710, 660, 262], seed);
  S('path', { d: 'M310 712 L770 712 L760 726 L320 726 Z', fill: dunkel, opacity: 0.6 }, g);
  S('path', { d: 'M150 985 L930 985 L958 1092 L122 1092 Z', fill: hell }, g);
  S('path', { d: 'M150 985 L930 985 L936 1008 L144 1008 Z', fill: dunkel, opacity: 0.55 }, g);
  S('path', { d: 'M210 1000 Q380 990 470 1010 Q560 996 650 1012 Q760 994 870 1004 L880 1030 Q700 1022 540 1030 Q380 1020 200 1030 Z', fill: '#f4f8fd', opacity: 0.95 }, g);
  S('rect', { x: 104, y: 1082, width: 872, height: 132, rx: 44, fill: farbe }, g);
  S('rect', { x: 104, y: 1160, width: 872, height: 54, rx: 26, fill: dunkel }, g);
  const lg = [];
  for (const x of [232, 848]) { lg.push(S('ellipse', { cx: x, cy: 1124, rx: 130, ry: 70, fill: '#fff3c4', opacity: 0 }, g)); S('ellipse', { cx: x, cy: 1124, rx: 78, ry: 34, fill: '#fff3c4' }, g); S('ellipse', { cx: x - 14, cy: 1118, rx: 34, ry: 14, fill: '#ffffff', opacity: 0.8 }, g); }
  S('rect', { x: 378, y: 1104, width: 324, height: 64, rx: 22, fill: '#1a1e2b' }, g);
  for (let i = 0; i < 4; i++) S('rect', { x: 398, y: 1116 + i * 12, width: 284, height: 4, rx: 2, fill: '#2c3244' }, g);
  S('rect', { x: 92, y: 1196, width: 896, height: 50, rx: 24, fill: '#232838' }, g);
  S('rect', { x: 452, y: 1203, width: 176, height: 38, rx: 6, fill: '#f5f2e9' }, g);
  for (const [x, s] of [[150, -1], [930, 1]]) { S('path', { d: `M${x - 34 * s} 905 L${x + 26 * s} 880 L${x + 34 * s} 930 L${x - 26 * s} 948 Z`, fill: farbe }, g); S('path', { d: `M${x - 20 * s} 904 L${x + 20 * s} 888 L${x + 26 * s} 922 L${x - 16 * s} 934 Z`, fill: '#cfe2f1' }, g); }
  S('path', { d: 'M300 962 L520 948', stroke: '#111521', 'stroke-width': 8, 'stroke-linecap': 'round' }, g);
  S('path', { d: 'M560 962 L780 948', stroke: '#111521', 'stroke-width': 8, 'stroke-linecap': 'round' }, g);
  return { g, E, licht: (o) => lg.forEach((e) => e.setAttribute('opacity', (0.35 * o).toFixed(3))) };
}

// Eiskratzer: Griff + Klinge, Ursprung = Klingenmitte
function kratzer(p) {
  const g = S('g', {}, p);
  S('rect', { x: -15, y: 8, width: 30, height: 150, rx: 15, fill: F.gelb }, g); S('rect', { x: -15, y: 120, width: 30, height: 38, rx: 15, fill: '#e0b020' }, g);
  S('path', { d: 'M-62 -10 L62 -10 L44 18 L-44 18 Z', fill: '#3aa0ff', opacity: 0.92 }, g); S('rect', { x: -62, y: -14, width: 124, height: 7, rx: 3, fill: '#bfe3ff' }, g);
  return g;
}

// Strafzettel (ohne Schrift: nur Linien)
function zettel(p) {
  const g = S('g', {}, p);
  S('rect', { x: -62, y: -78, width: 124, height: 156, rx: 6, fill: '#fbfaf4' }, g); S('rect', { x: -62, y: -78, width: 124, height: 26, rx: 6, fill: F.rot }, g);
  for (let i = 0; i < 5; i++) S('rect', { x: -46, y: -38 + i * 20, width: i === 4 ? 50 : 92, height: 7, rx: 3, fill: '#c7c9cf' }, g);
  return g;
}

// Auto von oben (Front nach oben). Ursprung = Mitte. Fenster mit Eis-Ebenen, die einzeln freitauen.
function autoOben(p, defs, id, { farbe = '#ff5a3c', dunkel = '#c63b25' } = {}) {
  const g = S('g', {}, p);
  S('rect', { x: -176, y: -326, width: 352, height: 668, rx: 100, fill: '#000', opacity: 0.25 }, g);
  for (const [x, y] of [[-172, -210], [148, -210], [-172, 150], [148, 150]]) S('rect', { x, y, width: 24, height: 80, rx: 8, fill: '#121520' }, g);
  S('rect', { x: -160, y: -330, width: 320, height: 660, rx: 96, fill: farbe }, g);
  S('rect', { x: -132, y: -320, width: 264, height: 160, rx: 70, fill: '#ffffff', opacity: 0.08 }, g);
  const glas = '#1a2742';
  const F1 = 'M-130 -140 L130 -140 L150 -50 L-150 -50 Z', F2 = 'M-142 150 L142 150 L122 215 L-122 215 Z';
  const SL = 'M-156 -40 L-138 -40 L-138 140 L-156 130 Z', SR = 'M156 -40 L138 -40 L138 140 L156 130 Z';
  for (const d of [F1, F2, SL, SR]) S('path', { d, fill: glas }, g);
  S('rect', { x: -138, y: -50, width: 276, height: 200, rx: 18, fill: dunkel }, g);
  S('path', { d: 'M-110 -30 Q0 -52 110 -30 L104 -10 Q0 -30 -104 -10 Z', fill: '#f4f8fd', opacity: 0.85 }, g);
  const spiegel = [];
  for (const s of [-1, 1]) { const sg = S('g', { transform: `translate(${s * 186},-120)` }, g); S('ellipse', { rx: 30, ry: 17, fill: farbe }, sg); S('ellipse', { cx: 0, cy: 3, rx: 22, ry: 10, fill: glas }, sg); spiegel.push(sg); }
  const mk = (d, b, sd) => eis(g, defs, id + sd, d, b, sd * 7 + 3);
  const E = { front: mk(F1, [-152, -142, 304, 94], 1), heck: mk(F2, [-144, 148, 288, 70], 2), links: mk(SL, [-158, -42, 22, 184], 3), rechts: mk(SR, [136, -42, 22, 184], 4) };
  const es = spiegel.map((sg) => S('ellipse', { cx: 0, cy: 3, rx: 22, ry: 10, fill: '#e3eff8' }, sg));
  return { g, E, es };
}

// Fußgänger (Seitenansicht, Welt-Einheiten, Ursprung = Füße)
function fussgaenger(p) {
  const g = S('g', {}, p), beinL = S('line', { x1: 0, y1: -16, x2: 0, y2: 0, stroke: '#20263a', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, g), beinR = S('line', { x1: 0, y1: -16, x2: 0, y2: 0, stroke: '#2c3550', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, g);
  S('rect', { x: -6.5, y: -36, width: 13, height: 22, rx: 5, fill: F.gelb }, g); S('rect', { x: -6.5, y: -24, width: 13, height: 2.5, fill: '#cfd6de' }, g);
  const arm = S('line', { x1: 0, y1: -32, x2: 0, y2: -20, stroke: '#e0b020', 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
  S('circle', { cx: 0, cy: -42, r: 6, fill: '#f0c9a5' }, g); S('path', { d: 'M-6.5 -43 Q-6 -50.5 0 -50.5 Q6.5 -50.5 6.5 -43 Z', fill: '#c0392b' }, g);
  return { g, set(x, ph) { g.setAttribute('transform', `translate(${x.toFixed(2)},0)`); const a = Math.sin(ph) * 7;
    beinL.setAttribute('x2', a.toFixed(2)); beinR.setAttribute('x2', (-a).toFixed(2)); arm.setAttribute('x2', (-a * 0.8).toFixed(2)); } };
}

// Straße von der Seite (Welt-Einheiten): Himmel, Häuser, Tannen, Gehweg, Fahrbahn, Zebrastreifen
function strasse(p, defs, id, { himmel, haus, licht, zebra = null, seed = 4 }) {
  S('rect', { x: -2000, y: -900, width: 5000, height: 900, fill: verlauf(defs, 'sh-' + id, himmel) }, p);
  const r = mulberry32(seed);
  for (let i = 0; i < 50; i++) S('circle', { cx: (-400 + r() * 1400).toFixed(0), cy: (-250 + r() * 160).toFixed(0), r: (0.4 + r() * 0.6).toFixed(2), fill: '#fff', opacity: (0.2 + r() * 0.5).toFixed(2) }, p);
  for (let x = -600; x < 1600;) { const w = 50 + r() * 70, h = 60 + r() * 90, y = -34 - h;
    S('rect', { x: x.toFixed(1), y: y.toFixed(1), width: w.toFixed(1), height: h.toFixed(1), fill: haus }, p);
    S('path', { d: `M${(x - 3).toFixed(1)} ${y.toFixed(1)} L${(x + w / 2).toFixed(1)} ${(y - 18 - r() * 12).toFixed(1)} L${(x + w + 3).toFixed(1)} ${y.toFixed(1)} Z`, fill: haus }, p);
    for (let fy = y + 10; fy < -46; fy += 22) for (let fx = x + 8; fx < x + w - 14; fx += 18) if (r() < 0.4) S('rect', { x: fx.toFixed(1), y: fy.toFixed(1), width: 9, height: 11, rx: 1, fill: licht, opacity: (0.55 + r() * 0.4).toFixed(2) }, p);
    x += w + 4 + r() * 16; }
  tannen(p, { x0: -700, x1: 1700, y: -33, seed: seed + 3, farbe: '#14263a', kappe: '#dfe9f2', abstand: [60, 170], hoehe: [26, 50] });
  S('rect', { x: -2000, y: -34, width: 5000, height: 12, fill: '#d9e4f0' }, p);
  S('rect', { x: -2000, y: -22, width: 5000, height: 40, fill: '#3b4252' }, p);
  S('rect', { x: -2000, y: -22, width: 5000, height: 2.5, fill: '#8a93a6' }, p);
  if (zebra) for (let i = 0; i < 7; i++) S('rect', { x: zebra + i * 13, y: -18, width: 8, height: 34, fill: '#f3f6fa', opacity: 0.92 }, p);
  S('rect', { x: -2000, y: 18, width: 5000, height: 1200, fill: '#0e1322' }, p);
  for (let i = 0; i < 90; i++) S('rect', { x: (-900 + r() * 2600).toFixed(1), y: (26 + r() * r() * 200).toFixed(1), width: (8 + r() * 26).toFixed(1), height: 1.6, rx: 0.8, fill: '#fff', opacity: (0.05 + r() * 0.1).toFixed(3) }, p);
}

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
  return { g, update(t) { const u = t - tI;
    for (let i = 0; i < 12; i++) { const ph = (u * 0.42 + i / 12) % 1, q = i % 2; R[i].setAttribute('cx', ((q ? 799 : 700) + Math.sin(ph * 5 + i) * 18 + ph * 46).toFixed(1)); R[i].setAttribute('cy', ((q ? 800 : 740) - ph * 150).toFixed(1)); R[i].setAttribute('r', (14 + ph * 34).toFixed(1)); R[i].setAttribute('opacity', (Math.min(1, ph * 6) * (1 - ph) * 0.9).toFixed(3)); }
    KI.forEach((k, i) => k.setAttribute('transform', `translate(${(mod(i * 240 + u * 250 + 60, 1440) - 180).toFixed(1)},1150)`));
    RO.forEach((r, i) => r.setAttribute('transform', `translate(${45 + i * 90},1199) rotate(${((u * 250 * 57.3) / 16).toFixed(1)})`)); } };
}

// ---------- Bewegungen
const LOCH = [468, 835];                                           // Guckloch auf der Windschutzscheibe (Szene A)
const lochR = (tau) => 74 * eo3(pr(tau, tLoch, 0.75));
function kratzerA(tau) {
  const ruhe = { x: 640, y: 905, r: -18 };
  if (tau < tLoch - 0.25) { const k = eo3(pr(tau, -1.4, 1.2)); return { x: lerp(1010, ruhe.x, k), y: lerp(1010, ruhe.y, k), r: lerp(-40, ruhe.r, k) }; }
  if (tau < tLoch) { const k = eio(pr(tau, tLoch - 0.25, 0.25)); return { x: lerp(ruhe.x, LOCH[0] + 40, k), y: lerp(ruhe.y, LOCH[1], k), r: lerp(ruhe.r, -8, k) }; }
  if (tau < tLoch + 0.8) { const a = ((tau - tLoch) / 0.8) * Math.PI * 4, rr = 14 + 28 * pr(tau, tLoch, 0.6); return { x: LOCH[0] + Math.cos(a) * rr, y: LOCH[1] + Math.sin(a) * rr * 0.7, r: -8 + 10 * Math.sin(a) }; }
  const a = Math.PI * 4, rr = 42, x0 = LOCH[0] + Math.cos(a) * rr, y0 = LOCH[1] + Math.sin(a) * rr * 0.7, k = eo3(pr(tau, tLoch + 0.8, 0.5));
  return { x: lerp(x0, 760, k), y: lerp(y0, 1030, k), r: lerp(-8, 18, k) };
}
const ZEILEN = [750, 800, 850, 900, 948];
const randX = (y) => 318 - (y - 716) * (100 / 252);               // linke Kante der Windschutzscheibe
function kratzerG(t) {
  const t0 = tSchaffst + 0.05, d = 0.33;
  if (t < t0) { const k = eo3(pr(t, tG, 0.4)); return { x: lerp(980, randX(ZEILEN[0]), k), y: lerp(1050, ZEILEN[0], k), r: lerp(20, -12, k) }; }
  const i = Math.floor((t - t0) / d);
  if (i >= ZEILEN.length) { const k = eo3(pr(t, t0 + d * ZEILEN.length, 0.45)), x0 = 1080 - randX(ZEILEN[4]); return { x: lerp(x0, 800, k), y: lerp(ZEILEN[4], 1040, k), r: 16 * k }; }
  const k = eio((t - t0 - i * d) / d), links = i % 2 === 0, l = randX(ZEILEN[i]), rr = 1080 - l;
  return { x: links ? lerp(l, rr, k) : lerp(rr, l, k), y: ZEILEN[i] + 6 * Math.sin(k * Math.PI), r: links ? -12 : 12 };
}
// Szene D: Auto bremst vor dem Zebrastreifen, Fußgänger tritt auf die Straße
const ZEB = 380, VD = 200, TBD = 0.8, tBrD = tJem + 0.26, XSTOP = 372, DBD = (VD * TBD) / 2;
const autoD = (t) => { if (t < tBrD) return { x: XSTOP - DBD - VD * (tBrD - t), b: 0, nick: 0 };
  const k = clamp((t - tBrD) / TBD); return { x: XSTOP - DBD + DBD * (1 - (1 - k) * (1 - k)), b: 1, nick: 3.2 * sstep(0, 0.1, t - tBrD) * (1 - sstep(TBD - 0.05, TBD + 0.25, t - tBrD)) }; };
const fussD = (t) => { const k = eio(pr(t, tJem - 0.15, 0.7)); return { x: lerp(470, 424, k), ph: (t - tJem) * 11 * (k > 0 && k < 1 ? 1 : 0) }; };
// Szene E: Auffahrunfall
const XV = 610, VE = 150;
const autoE = (t) => (t < tKracht ? { x: XV - VE * (tKracht - t), b: 0 } : { x: XV - 5 * Math.sin(Math.PI * pr(t, tKracht, 0.25)), b: 1 });
const vorE = (t) => XV + 112 + 9 * eo3(pr(t, tKracht, 0.25));

async function build() {
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const { svg, defs } = buehne2d({});

  // Szene A/G: Auto von vorn bei Nacht
  const A = S('g', {}, svg);
  nacht(A, defs, 'a', { himmel: [[0, '#07122a'], [0.6, '#152f5c'], [1, '#2a4f85']], haus: '#0c1a33', seed: 3 });
  const lat = S('g', {}, A); S('rect', { x: 930, y: 380, width: 14, height: 880, fill: '#1a2238' }, lat); S('path', { d: 'M937 390 Q937 350 880 350 L850 350', stroke: '#1a2238', 'stroke-width': 12, fill: 'none' }, lat);
  S('circle', { cx: 846, cy: 368, r: 140, fill: '#ffd98a', opacity: 0.1 }, lat); S('circle', { cx: 846, cy: 368, r: 60, fill: '#ffd98a', opacity: 0.22 }, lat); S('ellipse', { cx: 846, cy: 362, rx: 34, ry: 14, fill: '#fff1c6' }, lat);
  S('rect', { x: -800, y: 1250, width: 2700, height: 900, fill: verlauf(defs, 'ba', [[0, '#c9d9ec'], [1, '#8fa8c8']]) }, A);
  S('ellipse', { cx: 846, cy: 1300, rx: 260, ry: 40, fill: '#fff1c6', opacity: 0.12 }, A);
  const VA = autoVorn(A, defs, 'va', { seed: 5 });
  const zt = zettel(A), kz = kratzer(A);
  const spA = S('g', {}, A), SPA = []; for (let i = 0; i < 26; i++) SPA.push(S('circle', { r: 3, fill: '#ffffff' }, spA));
  ZEILEN.forEach((y) => VA.E.bahn(150, y, 930, y, 64));

  // Szene B: Blick von innen
  const B = S('g', {}, svg);
  S('rect', { x: -500, y: -200, width: 2100, height: 2400, fill: '#070a14' }, B);
  const WSB = 'M40 620 L1040 620 L1140 1290 L-60 1290 Z';
  const bcl = S('clipPath', { id: 'bcl' }, defs); S('path', { d: WSB }, bcl);
  const bo = S('g', { 'clip-path': 'url(#bcl)' }, B);
  S('rect', { x: -100, y: 600, width: 1300, height: 700, fill: verlauf(defs, 'bh', [[0, '#0b1733'], [0.7, '#1d3a6b'], [1, '#2a4f85']]) }, bo);
  { const r = mulberry32(31); for (let x = -80; x < 1200;) { const w = 110 + r() * 120, h = 120 + r() * 170; S('rect', { x: x.toFixed(0), y: (1120 - h).toFixed(0), width: w.toFixed(0), height: (h + 30).toFixed(0), fill: '#0c1a33' }, bo);
      for (let fy = 1140 - h; fy < 1090; fy += 46) for (let fx = x + 16; fx < x + w - 30; fx += 40) if (r() < 0.45) S('rect', { x: fx.toFixed(0), y: fy.toFixed(0), width: 20, height: 26, rx: 2, fill: '#ffcf6b', opacity: 0.8 }, bo); x += w + 12; } }
  S('rect', { x: -100, y: 1150, width: 1300, height: 160, fill: '#c9d9ec' }, bo);
  S('circle', { cx: 400, cy: 800, r: 120, fill: '#ffd98a', opacity: 0.16 }, bo); S('circle', { cx: 400, cy: 800, r: 44, fill: '#fff1c6' }, bo); S('rect', { x: 394, y: 830, width: 12, height: 340, fill: '#1a2238' }, bo);
  const fgB = S('g', { transform: 'translate(790,1165) scale(5)' }, bo); fussgaenger(fgB).set(0, 0.5);
  const bsn = S('g', {}, bo), BSN = []; { const r = mulberry32(41); for (let i = 0; i < 50; i++) BSN.push({ c: S('circle', { r: (1.5 + 3 * r()).toFixed(1), fill: '#fff', opacity: 0.7 }, bsn), x: r() * 1100, y: r() * 700, v: 70 + 80 * r() }); }
  const EB = eis(B, defs, 'eb', WSB, [-70, 610, 1220, 690], 17);
  S('path', { d: 'M-100 1270 Q540 1180 1180 1270 L1180 2000 L-100 2000 Z', fill: '#121726' }, B);
  S('path', { d: 'M-100 1270 Q540 1180 1180 1270 L1180 1300 Q540 1214 -100 1300 Z', fill: '#1d2436' }, B);
  S('circle', { cx: 380, cy: 1620, r: 300, fill: 'none', stroke: '#080b14', 'stroke-width': 54 }, B);
  S('rect', { x: -100, y: 520, width: 1300, height: 110, fill: '#0d111d' }, B);
  S('rect', { x: 450, y: 616, width: 180, height: 58, rx: 18, fill: '#1a2032' }, B); S('rect', { x: 532, y: 590, width: 16, height: 30, fill: '#1a2032' }, B);
  S('rect', { x: 462, y: 626, width: 156, height: 38, rx: 12, fill: '#2a3550' }, B);
  const bSchatten = S('rect', { x: 0, y: 0, width: 1080, height: 760, fill: verlauf(defs, 'bs', [[0, '#070a14', 0.9], [0.55, '#070a14', 0.75], [1, '#070a14', 0]]) }, svg);

  // Szene C: Draufsicht
  const C = S('g', {}, svg);
  S('rect', { x: -900, y: -1400, width: 3400, height: 4800, fill: '#2b3446' }, C);
  { const r = mulberry32(51); for (let i = 0; i < 160; i++) S('circle', { cx: (-800 + r() * 2800).toFixed(0), cy: (r() * 2000).toFixed(0), r: (1 + r() * 3).toFixed(1), fill: '#3a4459', opacity: 0.8 }, C); }
  for (const x of [-500, 2060]) S('rect', { x: x - 300, y: -1400, width: 600, height: 4800, fill: '#dfe9f5' }, C);
  for (let y = -1100; y < 3100; y += 150) { S('rect', { x: 262, y, width: 14, height: 80, rx: 6, fill: '#e9e2c8', opacity: 0.8 }, C); S('rect', { x: 810, y, width: 14, height: 80, rx: 6, fill: '#e9e2c8', opacity: 0.8 }, C); S('rect', { x: 1402, y, width: 14, height: 80, rx: 6, fill: '#e9e2c8', opacity: 0.8 }, C); }
  const c1g = S('g', { transform: 'translate(540,930)' }, C), C1 = autoOben(c1g, defs, 'c1');
  const c2g = S('g', { transform: 'translate(1140,930)' }, C), C2 = autoOben(c2g, defs, 'c2', { farbe: '#8a94a6', dunkel: '#6a7386' });
  C2.E.front.loch(-20, -96, 26);

  // Szene D/E: Straße von der Seite (Welt-Einheiten)
  const D = S('g', {}, svg), Dw = S('g', {}, D);
  strasse(Dw, defs, 'd', { himmel: [[0, '#041a22'], [0.6, '#0b3a44'], [1, '#1f6f78']], haus: '#0b2a33', licht: '#ffcf6b', zebra: ZEB, seed: 4 });
  const schild = S('g', { transform: `translate(${ZEB - 14},-22)` }, Dw); S('rect', { x: -1.5, y: -70, width: 3, height: 70, fill: '#cfd6de' }, schild);
  S('rect', { x: -10, y: -90, width: 20, height: 20, rx: 2, fill: '#1f5fb0' }, schild); S('path', { d: 'M-7 -73 L0 -86 L7 -73 Z', fill: '#ffffff' }, schild);
  const spurD = S('rect', { x: 0, y: -2.5, width: 0, height: 4, rx: 2, fill: '#141821', opacity: 0.8 }, Dw);
  const FD = fussgaenger(Dw);
  const aD = auto(Dw, { farbe: '#ff5a3c', schatten: '#c63b25', glas: '#e3eff8' });
  const warn = S('g', {}, Dw); S('path', { d: 'M0 -15 L13 8 L-13 8 Z', fill: F.gelb, stroke: F.tinte, 'stroke-width': 1.6, 'stroke-linejoin': 'round' }, warn);
  S('text', { x: 0, y: 6, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 17, fill: F.tinte }, warn, '!');

  const E = S('g', {}, svg), Ew = S('g', {}, E);
  strasse(Ew, defs, 'e', { himmel: [[0, '#1b1530'], [0.5, '#4a2a52'], [0.85, '#b9584c'], [1, '#f6a04d']], haus: '#2a1f3d', licht: '#ffb45e', seed: 9 });
  const aV = auto(Ew, { farbe: '#aab4c0', schatten: '#7f8a98', glas: '#d8ecff', licht: false });
  const aE = auto(Ew, { farbe: '#ff5a3c', schatten: '#c63b25', glas: '#e3eff8' });
  const knall = S('g', {}, Ew); { let d = ''; for (let i = 0; i < 16; i++) { const a = (i * Math.PI) / 8, rr = i % 2 ? 9 : 22; d += (i ? 'L' : 'M') + (Math.cos(a) * rr).toFixed(1) + ' ' + (Math.sin(a) * rr).toFixed(1); } S('path', { d: d + 'Z', fill: F.gelb }, knall); S('circle', { r: 7, fill: '#ffffff' }, knall); }
  const splE = S('g', {}, Ew), SPE = []; for (let i = 0; i < 10; i++) SPE.push(S('rect', { width: 3, height: 3, fill: i % 2 ? '#e3eff8' : '#ff8a6a' }, splE));

  // Szene F: Wecker
  const Fz = S('g', {}, svg);
  S('rect', { x: -500, y: -200, width: 2100, height: 2400, fill: verlauf(defs, 'fh', [[0, '#1d1238'], [0.6, '#4a2350'], [1, '#7a3358']]) }, Fz);
  S('rect', { x: -500, y: -200, width: 2100, height: 2400, fill: 'url(#fl-punkte)' }, Fz);
  S('rect', { x: 110, y: 470, width: 260, height: 330, rx: 18, fill: '#120b26' }, Fz); S('rect', { x: 128, y: 488, width: 224, height: 294, rx: 10, fill: '#24305e' }, Fz);
  S('circle', { cx: 300, cy: 560, r: 30, fill: '#f3efd9' }, Fz); S('rect', { x: 236, y: 488, width: 8, height: 294, fill: '#120b26' }, Fz); S('rect', { x: 128, y: 632, width: 224, height: 8, fill: '#120b26' }, Fz);
  S('rect', { x: -500, y: 1230, width: 2100, height: 900, fill: '#3a1d3e' }, Fz); S('rect', { x: -500, y: 1230, width: 2100, height: 14, fill: '#5a2e58' }, Fz);
  const W = S('g', { transform: 'translate(540,1010)' }, Fz);
  S('ellipse', { cx: 0, cy: 228, rx: 230, ry: 22, fill: '#000', opacity: 0.3 }, W);
  for (const s of [-1, 1]) S('path', { d: `M${s * 110} 170 L${s * 160} 222`, stroke: '#9a2a1c', 'stroke-width': 18, 'stroke-linecap': 'round' }, W);
  const wellen = S('g', { fill: 'none', stroke: F.gelb, 'stroke-linecap': 'round' }, W), WL = [];
  for (let i = 0; i < 6; i++) WL.push(S('path', { 'stroke-width': 7 }, wellen));
  for (const s of [-1, 1]) { const gg = S('g', { transform: `translate(${s * 135},-190) rotate(${s * 28})` }, W); S('path', { d: 'M-78 22 Q-78 -70 0 -70 Q78 -70 78 22 Z', fill: '#ffb22e' }, gg); S('path', { d: 'M-78 22 Q-78 -70 0 -70 L0 22 Z', fill: '#ffffff', opacity: 0.12 }, gg); S('circle', { cy: -76, r: 10, fill: '#e09a1e' }, gg); }
  const hammer = S('g', { transform: 'translate(0,-222)' }, W); S('rect', { x: -4, y: -30, width: 8, height: 34, fill: '#c9d1d9' }, hammer); S('circle', { cy: -34, r: 11, fill: '#c9d1d9' }, hammer);
  S('circle', { r: 222, fill: '#ff5a3c' }, W); S('circle', { r: 222, fill: 'none', stroke: '#c63b25', 'stroke-width': 10 }, W); S('circle', { r: 186, fill: '#f5f2e9' }, W);
  for (let i = 0; i < 60; i++) { const a = (i * Math.PI) / 30, l = i % 5 ? 10 : 26, w = i % 5 ? 3 : 8; S('line', { x1: (Math.sin(a) * (172 - l)).toFixed(1), y1: (-Math.cos(a) * (172 - l)).toFixed(1), x2: (Math.sin(a) * 172).toFixed(1), y2: (-Math.cos(a) * 172).toFixed(1), stroke: '#2a2f3d', 'stroke-width': w, 'stroke-linecap': 'round' }, W); }
  const bogen = S('path', { fill: 'none', stroke: F.gelb, 'stroke-width': 14, 'stroke-linecap': 'round', opacity: 0.95 }, W), spitze = S('path', { d: 'M0 -16 L-18 8 L18 8 Z', fill: F.gelb }, W);
  const hz = S('line', { x1: 0, y1: 18, x2: 0, y2: -96, stroke: F.tinte, 'stroke-width': 16, 'stroke-linecap': 'round' }, W);
  const mz = S('line', { x1: 0, y1: 24, x2: 0, y2: -150, stroke: F.tinte, 'stroke-width': 10, 'stroke-linecap': 'round' }, W);
  const sz = S('line', { x1: 0, y1: 30, x2: 0, y2: -160, stroke: F.rot, 'stroke-width': 4, 'stroke-linecap': 'round' }, W);
  S('circle', { r: 16, fill: F.tinte }, W); S('circle', { r: 6, fill: F.rot }, W);

  // Szene H: Bitte (Marken-Blau) mit zwei Mini-Autos
  const H = S('g', {}, svg);
  S('rect', { x: -500, y: -200, width: 2100, height: 2400, fill: F.marke }, H); S('rect', { x: -500, y: -200, width: 2100, height: 2400, fill: 'url(#fl-punkte)' }, H);
  S('rect', { x: -500, y: 1240, width: 2100, height: 900, fill: '#123f7c' }, H);
  const ringH = [S('circle', { fill: 'none', stroke: F.gelb, 'stroke-width': 10 }, H), S('circle', { fill: 'none', stroke: F.gelb, 'stroke-width': 10 }, H)];
  const h1 = S('g', {}, H), h2 = S('g', {}, H);
  const HV1 = autoVorn(h1, defs, 'h1', { seed: 61 }), HV2 = autoVorn(h2, defs, 'h2', { seed: 62 });
  HV1.E.loch(468, 835, 74); HV2.E.deck(0);

  // Schneefall (Bildschirm-Ebene)
  const sn = S('g', {}, svg), FL = [], rs = mulberry32(55);
  for (let i = 0; i < 110; i++) { const d = 0.35 + 0.65 * rs(); FL.push({ c: S('circle', { r: (1.4 + 3.6 * d * rs()).toFixed(1), fill: '#fff', opacity: (0.3 + 0.6 * rs()).toFixed(2) }, sn), bx: rs() * 1280, by: rs() * 2000, d, vy: ((3 + Math.floor(rs() * 4)) * 2000) / DUR, wx: (1280 * Math.floor(1 + rs() * 2)) / DUR, ph: rs() * 6.3 }); }

  const fab = fabrik(svg), fl = flut(svg);

  // ---------- Text (HTML)
  const ov = new Overlay(DATA, { chip: 'Kleingedruckt', folge: 11 });
  const kopf = 'NUR EIN<br><span class="y">GUCKLOCH?</span>';
  ov.block({ html: kopf, top: 335, tIn: -1, tOut: tDas - 0.12 }); ov.block({ html: kopf, top: 335, tIn: tJ + 0.25, tOut: 99 });
  ov.block({ cls: 'ro', top: 345, tIn: tZehn, tOut: tB - 0.12, html: '<div class="l">DAS KOSTET DICH</div><div class="v"><span class="y">10 €</span></div><div class="z">BUSSGELD</div>' });
  ov.block({ cls: 'hl s', top: 350, tIn: tB + 0.2, tOut: tSo - 0.32, html: 'VOR DEM<br><span class="y">LOSFAHREN</span>' });
  ov.block({ cls: 'ro', top: 345, tIn: tSo, tOut: tC - 0.12, html: '<div class="l">STRASSENVERKEHRSORDNUNG</div><div class="v"><span class="y">§ 23</span></div><div class="z">FREIE SICHT VOR DER FAHRT</div>' });
  ov.block({ cls: 'hl s', top: 350, tIn: tNicht, tOut: tD - 0.12, html: 'NICHT NUR<br><span class="y">EIN LOCH</span>' });
  ov.block({ cls: 'hl s', top: 350, tIn: tD + 0.2, tOut: t35 - 0.32, html: 'GEFÄHRDEST<br><span class="y">DU JEMANDEN?</span>' });
  const b35 = ov.block({ cls: 'ro', top: 345, tIn: t35, tOut: tE - 0.12, html: '<div class="l">BUSSGELD</div><div class="v"><span class="y"><span class="n">10</span> €</span></div><div class="z">MIT GEFÄHRDUNG</div>' });
  ov.block({ cls: 'hl s', top: 350, tIn: tE + 0.2, tOut: tMit - 0.35, html: 'UND <span class="y">KRACHT</span><br>ES …' });
  ov.stamp({ text: 'MITHAFTUNG', kind: 'rot klein', top: 410, tIn: tMit, tOut: tF - 0.15 });
  ov.block({ cls: 'hl s', top: 350, tIn: tTrick, tOut: tG - 0.12, html: 'DER <span class="y">TRICK</span>:' });
  ov.block({ cls: 'hl s', top: 350, tIn: tG + 0.2, tOut: tGanz - 0.35, html: 'DIE GANZE<br><span class="y">SCHEIBE</span>' });
  ov.stamp({ text: 'FREIE SICHT', kind: 'gruen', top: 372, tIn: tGanz, tOut: tH - 0.15 });
  const bT = ov.block({ cls: 'tipp', top: 340, tIn: tH + 0.15, tOut: tI - 0.12, html: '<div class="l">CREW, SCHREIBT EHRLICH:</div><div class="row">' + [['1', 'GUCKLOCH'], ['2', 'GANZE SCHEIBE']].map(([a, b]) => `<div class="k"><b>${a}</b><span>${b}</span></div>`).join('') + '</div>' });
  ov.block({ top: 335, tIn: tI + 0.2, tOut: tJ - 0.1, html: 'MEHR <span class="y">FAKTEN</span>' });
  ov.block({ cls: 'hl xs', top: 478, tIn: tI + 0.34, tOut: tJ - 0.1, html: 'FRISCH AUS DER FABRIK' });
  const AN = {}, an = (n) => (AN[n] = anker2d(-500, -500));
  ov.tag({ html: 'ALLE SCHEIBEN', cls: 'yel', anchor: an('front'), off: [0, -150], tIn: tScheiben, tOut: tSpiegel - 0.1 });
  ov.tag({ html: 'BEIDE SPIEGEL', cls: 'yel', anchor: an('spiegel'), off: [150, -150], tIn: tSpiegel, tOut: tNicht - 0.1 });
  ov.tag({ html: 'NUR GUCKLOCH', cls: 'red', anchor: an('c2'), off: [-40, -140], tIn: tLochC, tOut: tD - 0.14 });
  ov.cross({ anchor: an('c2x'), tIn: tLochC, tOut: tD - 0.14, size: 90 });
  ov.ring({ anchor: an('c1r'), tIn: tLochC + 0.1, tOut: tD - 0.14, r0: 210, r1: 180, color: '#2fc27b' });
  ov.tag({ html: '5 MIN FRÜHER', cls: 'yel', anchor: an('uhr'), off: [-120, -230], tIn: tFuenf + 0.15, tOut: tG - 0.14 });
  const q = (b, s) => b.el.querySelector(s);
  const T = { n35: q(b35, '.n'), kacheln: [...bT.el.querySelectorAll('.k b')] };

  return { bSchatten, A, B, C, D, Dw, E, Ew, Fz, H, VA, zt, kz, SPA, EB, BSN, C1, FD, aD, spurD, warn, aV, aE, knall, SPE, WL, hammer, bogen, spitze, hz, mz, sz,
    h1, h2, ringH, sn, FL, fab, fl, ov, T, AN, sounds: SOUNDS };
}

function frame(t, c) {
  const s = szene(t), tau = t >= tJ ? t - DUR : t, A = c.AN;
  const vis = (g, on) => (g.style.display = on ? '' : 'none');
  vis(c.A, s === 'A' || s === 'G'); vis(c.B, s === 'B'); vis(c.bSchatten, s === 'B'); vis(c.C, s === 'C'); vis(c.D, s === 'D'); vis(c.E, s === 'E'); vis(c.Fz, s === 'F'); vis(c.H, s === 'H');
  vis(c.fab.g, s === 'I'); if (s === 'I') c.fab.update(t);

  if (s === 'A') {
    setze(c.A, atmen(kam(KA, tau), t));
    c.VA.E.loch(LOCH[0], LOCH[1], lochR(tau)); for (let i = 0; i < ZEILEN.length; i++) c.VA.E.setBahn(i, 0); c.VA.licht(0);
    const k = kratzerA(tau); c.kz.setAttribute('transform', `translate(${k.x.toFixed(1)},${k.y.toFixed(1)}) rotate(${k.r.toFixed(1)})`);
    c.SPA.forEach((e, i) => { const u = tau - (tLoch + (i / 26) * 0.8); if (u < 0 || u > 0.6) { e.style.display = 'none'; return; }
      e.style.display = ''; const a = i * 2.4; e.setAttribute('cx', (LOCH[0] + Math.cos(a) * (40 + 60 * u)).toFixed(1)); e.setAttribute('cy', (LOCH[1] + Math.sin(a) * 28 + 420 * u * u).toFixed(1)); e.setAttribute('r', (2 + (i % 3) * 1.4).toFixed(1)); e.setAttribute('opacity', (1 - u / 0.6).toFixed(2)); });
    if (tau < tZehn) c.zt.style.display = 'none'; else { const zk = back(pr(tau, tZehn, 0.4), 1.4); c.zt.style.display = ''; c.zt.setAttribute('transform', `translate(${lerp(820, 690, zk).toFixed(1)},${lerp(560, 905, eo3(pr(tau, tZehn, 0.4))).toFixed(1)}) rotate(${lerp(30, -9, zk).toFixed(1)})`); }
  }
  if (s === 'G') {
    setze(c.A, atmen(kam(KG, t), t));
    c.VA.E.loch(LOCH[0], LOCH[1], 0); c.zt.style.display = 'none'; c.SPA.forEach((e) => (e.style.display = 'none')); c.VA.licht(pr(t, tGanz, 0.3));
    const t0 = tSchaffst + 0.05; for (let i = 0; i < ZEILEN.length; i++) c.VA.E.setBahn(i, eio(pr(t, t0 + 0.33 * i, 0.33)));
    const k = kratzerG(t); c.kz.setAttribute('transform', `translate(${k.x.toFixed(1)},${k.y.toFixed(1)}) rotate(${k.r.toFixed(1)})`);
  }
  if (s === 'B') {
    setze(c.B, atmen(kam(KB, t), t));
    c.EB.loch(390, 905, 92);
    c.BSN.forEach((f) => { f.c.setAttribute('cx', (mod(f.x - 20 * t, 1100) - 20).toFixed(1)); f.c.setAttribute('cy', (610 + mod(f.y + f.v * t, 700)).toFixed(1)); });
  }
  if (s === 'C') {
    const K = atmen(kam(KC, t), t); setze(c.C, K);
    const E1 = c.C1.E, fade = (t0) => 1 - eo3(pr(t, t0, 0.4));
    E1.front.deck(fade(tAlle)); E1.links.deck(fade(tScheiben)); E1.rechts.deck(fade(tScheiben + 0.2)); E1.heck.deck(fade(tScheiben + 0.4));
    c.C1.es.forEach((e, i) => e.setAttribute('opacity', fade(tSpiegel + 0.15 * i).toFixed(3)));
    const set = (n, p) => { A[n].x = p[0]; A[n].y = p[1]; };
    set('front', schirm(K, 540, 835)); set('spiegel', schirm(K, 354, 810)); set('c2', schirm(K, 1120, 834)); set('c2x', schirm(K, 1120, 834)); set('c1r', schirm(K, 540, 900));
  }
  if (s === 'D') {
    setze(c.Dw, atmen(kam(KD, t), t));
    const a = autoD(t), f = fussD(t); c.aD.set({ x: a.x, weg: a.x, nick: a.nick, bremse: a.b }); c.FD.set(f.x, f.ph);
    c.spurD.setAttribute('x', (XSTOP - DBD - 20).toFixed(1)); c.spurD.setAttribute('width', (a.b ? Math.max(0, a.x - 20 - (XSTOP - DBD - 20)) : 0).toFixed(1));
    if (t < tBrD + 0.1) c.warn.style.display = 'none'; else { c.warn.style.display = ''; c.warn.setAttribute('transform', `translate(${f.x.toFixed(1)},-70) scale(${(back(pr(t, tBrD + 0.1, 0.3), 1.6) * 0.9).toFixed(3)})`); }
  }
  if (s === 'E') {
    setze(c.Ew, atmen(kam(KE, t), t));
    const a = autoE(t); c.aE.set({ x: a.x, weg: a.x, bremse: a.b }); c.aV.set({ x: vorE(t), weg: vorE(t) - XV, bremse: 1 });
    const kk = pr(t, tKracht, 0.5); if (t < tKracht || kk >= 1) c.knall.style.display = 'none'; else { c.knall.style.display = ''; c.knall.setAttribute('transform', `translate(${XV + 2},-24) scale(${(0.5 + 1.3 * eo3(kk)).toFixed(3)})`); c.knall.setAttribute('opacity', (1 - kk * kk).toFixed(3)); }
    c.SPE.forEach((e, i) => { const u = t - tKracht; if (u < 0 || u > 0.7) { e.style.display = 'none'; return; } e.style.display = ''; const vx = (i % 2 ? 1 : -1) * (20 + i * 6), vy = -40 - i * 5;
      e.setAttribute('x', (XV + vx * u).toFixed(1)); e.setAttribute('y', (-24 + vy * u + 160 * u * u).toFixed(1)); e.setAttribute('opacity', (1 - u / 0.7).toFixed(2)); });
  }
  if (s === 'F') {
    const K = atmen(kam(KF, t), t); setze(c.Fz, K);
    const zur = eio(pr(t, tFuenf, 0.5)), min = 40 - 5 * zur, ma = min * 6, ha = (6 + min / 60) * 30;
    c.mz.setAttribute('transform', `rotate(${ma.toFixed(2)})`); c.hz.setAttribute('transform', `rotate(${ha.toFixed(2)})`); c.sz.setAttribute('transform', `rotate(${((t * 360) / 6).toFixed(1)})`);
    const kl = t > tStell && t < tStell + 0.85; c.hammer.setAttribute('transform', `translate(0,-222) rotate(${kl ? (22 * Math.sin((t - tStell) * 60)).toFixed(1) : 0})`);
    c.WL.forEach((w, i) => { const s2 = i % 2 ? 1 : -1, u = t - tStell - Math.floor(i / 2) * 0.22; if (u < 0 || u > 0.7) { w.style.display = 'none'; return; } w.style.display = '';
      const r = 110 + 160 * u, cx = s2 * 150, cy = -210, a0 = s2 > 0 ? -1.3 : Math.PI - 0.1, a1 = a0 + 1.4;
      w.setAttribute('d', `M${(cx + Math.cos(a0) * r).toFixed(1)} ${(cy + Math.sin(a0) * r).toFixed(1)} A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${(cx + Math.cos(a1) * r).toFixed(1)} ${(cy + Math.sin(a1) * r).toFixed(1)}`); w.setAttribute('opacity', (1 - u / 0.7).toFixed(2)); });
    if (t < tFuenf) { c.bogen.style.display = 'none'; c.spitze.style.display = 'none'; } else { c.bogen.style.display = ''; c.spitze.style.display = '';
      const R = 250, a0 = (240 * Math.PI) / 180, a1 = a0 - ((30 * Math.PI) / 180) * eo3(pr(t, tFuenf, 0.5)), pt = (a) => [Math.sin(a) * R, -Math.cos(a) * R];
      const [x0, y0] = pt(a0), [x1, y1] = pt(a1); c.bogen.setAttribute('d', `M${x0.toFixed(1)} ${y0.toFixed(1)} A${R} ${R} 0 0 0 ${x1.toFixed(1)} ${y1.toFixed(1)}`);
      c.spitze.setAttribute('transform', `translate(${x1.toFixed(1)},${y1.toFixed(1)}) rotate(${((a1 * 180) / Math.PI - 90).toFixed(1)})`); }
    const m = (ma * Math.PI) / 180, p = schirm(K, 540 + Math.sin(m) * 140, 1010 - Math.cos(m) * 140); A.uhr.x = p[0]; A.uhr.y = p[1];
  }
  if (s === 'H') {
    const K = atmen(kam(KH, t), t), ein = (t0) => back(pr(t, t0, 0.4), 1.4);
    const p1 = puls(t, tG1, 0.45), p2 = puls(t, tG2, 0.45);
    const pos = (g, wx, p, e) => { const [x, y] = schirm(K, wx, 1010), sc = 0.4 * K.z * (1 + 0.1 * p) * e; g.setAttribute('transform', `translate(${(x - 540 * sc).toFixed(1)},${(y - 980 * sc).toFixed(1)}) scale(${Math.max(0.001, sc).toFixed(4)})`); };
    pos(c.h1, 300, p1, ein(tH + 0.15)); pos(c.h2, 780, p2, ein(tH + 0.3));
    [[300, p1, tG1], [780, p2, tG2]].forEach(([wx, p, t0], i) => { const r = c.ringH[i]; if (t < t0) { r.style.display = 'none'; return; } r.style.display = ''; const [x, y] = schirm(K, wx, 1000);
      r.setAttribute('cx', x.toFixed(1)); r.setAttribute('cy', y.toFixed(1)); r.setAttribute('r', (225 * K.z + 18 * p).toFixed(1)); r.setAttribute('opacity', (1 - 0.6 * pr(t, t0 + 0.4, 0.4)).toFixed(2)); });
    c.T.kacheln.forEach((k, i) => k.style.transform = `scale(${(1 + 0.12 * (i ? p2 : p1)).toFixed(4)})`);
  }

  // Schneefall
  const schnee = s === 'A' || s === 'G' || s === 'C' || s === 'D' || s === 'E';
  vis(c.sn, schnee);
  if (schnee) for (const f of c.FL) { f.c.setAttribute('cx', (mod(f.bx - f.wx * t + 14 * Math.sin(t * 1.1 + f.ph), 1280) - 100).toFixed(1)); f.c.setAttribute('cy', (mod(f.by + f.vy * t, 2000) - 40).toFixed(1)); }

  // Farbflut
  let fk = 0, ff = FLUTEN[0]; for (const f of FLUTEN) { const k = (t - (f[0] - 0.2)) / 0.4; if (k > 0 && k < 1) { fk = k; ff = f; } }
  c.fl(fk, ff[1], ff[2]);

  c.T.n35.textContent = String(Math.round(lerp(10, 35, eo3(pr(t, t35, 0.5)))));
  c.ov.update(t, null, KAM2D);
}

boot({ DUR, build, frame });
