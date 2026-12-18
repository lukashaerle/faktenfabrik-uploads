// EPISODE (STIL FLACH) – Kleingedruckt #24: 15 Minuten weg: Dein Adventskranz kann Tausende kosten.
// Fakten (gelesen 19.12.2026): Hanseatisches OLG Hamburg, 5.5.1993, 5 U 231/92: Ehepaar besucht Nachbarn im selben Haus, zwei Adventskerzen brennen weiter, ca. 15 Min.,
//   Kranz fängt Feuer -> grob fahrlässig, Klage abgewiesen, Beschwer 50.744,98 DM (altes Recht: alles oder nichts). GDV/dieversicherer.de (1.12.2026): kurz zur Toilette noch nicht
//   grob fahrlässig, längeres Telefonat außerhalb des Zimmers schon (ebenso LG Hof 13 O 471/99). § 81 Abs. 2 VVG: Kürzung nach Schwere des Verschuldens. Finanztip 19.11.2026: Verzicht im Vertrag möglich.
// PLAN (ein Absatz = eine Handlung). Ungerader Tag -> KALTSTART (K8): 0–0,8 s Kranz in Flammen (aus Szene C).
//  1 Hook      A  Du gehst raus, Tür fällt zu, Uhr läuft auf 15; „Tausende“: Kranz fängt Feuer, Geldscheine fliegen brennend hoch.
//  2 Ehepaar   B  Paar zündet die Kerzen an · N  Haus im Schnitt: beide laufen zum Nachbarn.
//  3 Feuer     C  Kranz geht in Flammen auf · M  Stapel D-Mark wächst zum Zähler und verkohlt auf „Mark“.
//  4 Gericht   D  Hammer schlägt · T  Tresor knallt zu, Stempel KEIN PFENNIG.
//  5 Klo       E  Sprint zur Klotür, Tür zu.
//  6 Nicht gf  G  Messuhr pendelt, bleibt auf Grün.
//  7 Telefon   H  Wand geschnitten: rechts Plaudern und rasende Uhr, links wächst die Flamme; Stempel.
//  8 Kürzen    I  Schere schneidet den Geldschein · V  Vertrag, Lupe, Zeile leuchtet, Haken.
//  9 Bitte     L  Papierflieger zum Freund, der pustet die Kerzen aus.
// 10 Loop      A  (tau = t − DUR).
import { boot } from '../stil3d/core/boot.js';
import { Overlay } from '../stil3d/core/overlay.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { clamp, lerp, pr, sstep, eo3, eio, back, mulberry32 } from '../stil3d/core/util.js';
import { S, F, buehne2d, KAM2D, schnee, flut } from '../flach/flach.js';
import { mod, puls, zeig, tf, op, verlauf, mensch, funken } from '../flach/objekte.js';
import { feuer, dampf, wecker } from '../flach/kueche.js';
import { kranz, flamme, schein, tuer, hammer, tresor, messuhr, schere, klorolle } from '../flach/advent.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);
// ---------- Zeitplan
const tB = absatz(2) - 0.06, tC = absatz(3) - 0.06, tD = absatz(4) - 0.05, tE = absatz(5) - 0.08, tG = absatz(6) - 0.08, tH = absatz(7) - 0.08, tI = absatz(8) - 0.05, tL = absatz(9) - 0.06, tJ = absatz(10) - 0.05;
const tWeg = wt('weg'), tKranz = wt('Adventskranz'), tTaus = wt('Tausende'), tEhe = wt('Ehepaar'), tKe = wt('Kerzen'), tN = wt('rüber') - 0.08, tNach = wt('Nachbarn');
const tFeu = wt('Feuer'), tM = wt('Es') - 0.05 > tFeu ? wt('Es') - 0.05 : wt('Es', 1) - 0.05, t50 = wt('50.000'), tMark = wt('Mark');
const tGer = wt('Gericht'), tT = wt('von') - 0.06, tVers = wt('Versicherung'), tKein = wt('keinen'), tPf = wt('Pfennig');
const tSchn = wt('schnell'), tToi = wt('Toilette'), tMusst = wt('musst'), tLaut = wt('laut'), tNoch = wt('noch'), tNicht = wt('nicht'), tFahr = wt('fahrlässig');
const tTel = wt('telefonieren'), tNeb = wt('Nebenzimmer'), tDag = wt('dagegen'), tSchon = wt('schon');
const tVer2 = wt('Versicherung', 1), tHeu = wt('heute'), tKue = wt('kürzen'), tV = wt('Außer') - 0.08, tVtr = wt('Vertrag'), tVz = wt('verzichtet'), tDar = wt('darauf');
const tJem = wt('jemandem'), tKe2 = wt('Kerzen', 1), tBr = wt('brennen'), tLae = wt('lässt');
const GR = [['A', -9], ['B', tB], ['N', tN], ['C', tC], ['M', tM], ['D', tD], ['T', tT], ['E', tE], ['G', tG], ['H', tH], ['I', tI], ['V', tV], ['L', tL], ['A', tJ]];
const szene = (t) => { let s = 'A'; for (const [n, a] of GR) if (t >= a) s = n; return s; };
const FLUTEN = [[tB, '#1f6b3c', F.gelb], [tN, '#24408a', F.gelb], [tC, '#b5341f', F.gelb], [tD, '#5b2a86', F.gelb], [tE, '#0f7a86', F.gelb], [tG, '#1f7a52', F.gelb], [tH, '#8a2f62', F.gelb], [tI, '#24408a', F.gelb], [tL, F.marke, F.gelb], [tJ, '#0f4a5c', F.gelb]];

// ---------- Kamera: [t, cx, cy, z, dauer] – Weltpunkt (cx, cy) liegt bei (540, 950)
function kam(keys, t) { let c = { cx: keys[0][1], cy: keys[0][2], z: keys[0][3] };
  for (let i = 1; i < keys.length; i++) { const [k0, cx, cy, z, d = 0.45] = keys[i], k = sstep(k0 - 0.04, k0 + d, t); if (k <= 0) break; c = { cx: lerp(c.cx, cx, k), cy: lerp(c.cy, cy, k), z: Math.exp(lerp(Math.log(c.z), Math.log(z), k)) }; } return c; }
const K = {
  A: [[-9, 560, 955, 1.0], [tWeg - 0.05, 575, 950, 1.05, 0.35], [tKranz, 440, 930, 1.12, 0.4], [tTaus, 500, 950, 1.0, 0.3]],
  B: [[0, 540, 950, 1.0], [tEhe, 520, 950, 1.08], [tKe, 540, 945, 1.18, 0.4]],
  N: [[0, 420, 950, 1.0], [tNach - 0.15, 660, 950, 1.06, 0.5]],
  C: [[0, 540, 960, 1.16], [tFeu, 540, 945, 1.0, 0.25]],
  M: [[0, 540, 950, 1.0], [t50, 540, 930, 1.08, 0.5], [tMark, 540, 950, 1.0, 0.25]],
  D: [[0, 560, 950, 1.0], [tGer, 480, 980, 1.14, 0.3]],
  T: [[0, 540, 950, 0.92], [tVers, 540, 950, 1.02], [tKein, 540, 950, 1.1, 0.25]],
  E: [[0, 380, 960, 1.06], [tSchn, 560, 960, 1.0, 0.4], [tToi, 720, 930, 1.06, 0.4]],
  G: [[0, 540, 950, 1.0], [tLaut, 540, 930, 1.1], [tNicht, 480, 940, 1.14, 0.3], [tFahr, 540, 950, 1.0, 0.4]],
  H: [[0, 700, 950, 1.06], [tNeb - 0.1, 560, 955, 1.0], [tDag, 400, 950, 1.08, 0.35]],
  I: [[0, 540, 950, 1.0], [tVer2, 500, 940, 1.06], [tKue - 0.1, 600, 950, 1.12, 0.3]],
  V: [[0, 540, 950, 0.98], [tVtr, 540, 965, 1.08, 0.5], [tDar, 540, 950, 1.0, 0.35]],
  L: [[0, 540, 960, 1.0], [tJem + 0.2, 640, 960, 1.06], [tBr, 690, 965, 1.16, 0.4]] };
const setze = (g, c) => g.setAttribute('transform', `translate(${(540 - c.cx * c.z).toFixed(2)},${(950 - c.cy * c.z).toFixed(2)}) scale(${c.z.toFixed(5)})`);

// ---------- Töne
const SOUNDS = [], ton = (t, art, g = 0.6) => SOUNDS.push([+Math.max(0, t).toFixed(3), art, g]);
ton(0.16, 'swipe', 0.5); ton(0.5, 'hit', 0.5);                       // Kaltstart
ton(tWeg + 0.2, 'thud', 0.6); for (let i = 0; i < 6; i++) ton(tWeg + 0.35 + 0.11 * i, 'tick', 0.36); ton(tTaus - 0.1, 'whoosh', 0.6); ton(tTaus + 0.02, 'hit', 0.6); for (let i = 0; i < 4; i++) ton(tTaus + 0.2 + 0.16 * i, 'swipe', 0.26);
ton(tB - 0.12, 'whoosh', 0.6); ton(tEhe, 'swipe', 0.35); for (let i = 0; i < 2; i++) ton(tKe - 0.1 + 0.5 * i, 'pop', 0.55); ton(tN - 0.12, 'whoosh', 0.55); for (let i = 0; i < 5; i++) ton(tN + 0.2 + 0.2 * i, 'tick', 0.36); ton(tNach + 0.15, 'pop', 0.5);
ton(tC - 0.12, 'whoosh', 0.6); ton(tFeu - 0.12, 'whoosh', 0.7); ton(tFeu + 0.02, 'hit', 0.75); ton(tM, 'cut', 0.5); for (let i = 0; i < 14; i++) ton(tM + 0.12 + (t50 + 0.7 - tM) * (i / 14), 'tick', 0.4); ton(t50 + 0.72, 'ding', 0.5); ton(tMark + 0.1, 'whoosh', 0.55); ton(tMark + 0.2, 'hit', 0.4);
ton(tD - 0.12, 'whoosh', 0.55); ton(tGer + 0.12, 'thud', 0.9); ton(tT, 'cut', 0.5); ton(tVers, 'swipe', 0.4); ton(tKein - 0.15, 'whoosh', 0.5); ton(tKein + 0.05, 'thud', 0.9); ton(tPf, 'hit', 0.55); ton(tPf + 0.1, 'tick', 0.4);
ton(tE - 0.12, 'whoosh', 0.6); for (let i = 0; i < 7; i++) ton(tE + 0.2 + 0.14 * i, 'tick', 0.36); ton(tMusst + 0.08, 'thud', 0.65); ton(tMusst + 0.22, 'pop', 0.4);
ton(tG - 0.12, 'whoosh', 0.6); ton(tG + 0.25, 'swipe', 0.4); ton(tLaut + 0.1, 'swipe', 0.35); ton(tNoch, 'swipe', 0.5); ton(tNicht + 0.1, 'ding', 0.65); ton(tFahr, 'pop', 0.5);
ton(tH - 0.12, 'whoosh', 0.6); ton(tTel - 0.1, 'pop', 0.45); ton(tTel + 0.25, 'pop', 0.45); ton(tTel + 0.6, 'pop', 0.45); for (let i = 0; i < 8; i++) ton(tTel + 0.1 + 0.14 * i, 'tick', 0.32); ton(tDag - 0.1, 'whoosh', 0.6); ton(tDag + 0.05, 'hit', 0.5); ton(tSchon, 'thud', 0.8);
ton(tI - 0.12, 'whoosh', 0.6); ton(tVer2, 'swipe', 0.4); ton(tHeu, 'swipe', 0.35); ton(tKue + 0.05, 'cut', 0.9); ton(tKue + 0.4, 'thud', 0.5);
ton(tV - 0.02, 'swipe', 0.6); ton(tVtr, 'swipe', 0.4); ton(tVz, 'ding', 0.5); ton(tDar, 'pop', 0.6);
ton(tL - 0.12, 'whoosh', 0.6); ton(tL + 0.3, 'swipe', 0.5); ton(tJem + 0.55, 'pop', 0.55); ton(tBr + 0.05, 'swipe', 0.7); for (let i = 0; i < 4; i++) ton(tBr + 0.15 + 0.07 * i, 'pop', 0.32); ton(tLae + 0.1, 'ding', 0.45); ton(tJ - 0.12, 'whoosh', 0.6);
const KALT = 0.8, KALT_AB = tFeu + 0.2;
window.__ffSchnitte = [KALT, tKranz, tTaus, tB, tEhe, tKe, tN, tNach, tC, tFeu, tM, t50, tMark, tD, tT, tKein, tE, tSchn, tToi, tG, tLaut, tNicht, tFahr, tH, tNeb, tDag, tI, tVer2, tKue, tV, tVtr, tDar, tL, tJem + 0.2, tBr, tJ];

// ---------- Bausteine
const ZIFFER = { 'font-family': 'FF Inter Display', 'font-weight': 900, 'text-anchor': 'middle' }, HAKEN = 'M-40 2 L-12 30 L44 -30', R0 = { x: -800, width: 2700 };
function hinter(p, defs, id, stops, boden, bodenY = 1240) { S('rect', { ...R0, y: -400, height: 2800, fill: verlauf(defs, id, stops) }, p); S('rect', { ...R0, y: -400, height: 2800, fill: 'url(#fl-punkte)' }, p); if (boden) S('rect', { ...R0, y: bodenY, height: 1000, fill: boden }, p); }
function strahlen(p, n = 12, o = 0.05) { const g = S('g', {}, p); for (let i = 0; i < n; i++) S('path', { d: 'M0 0 L-80 -1600 L80 -1600 Z', fill: '#fff', opacity: o, transform: `rotate(${(i * 360) / n})` }, g); return g; }
function tisch(p, y, hell = '#c27a41', mitte = '#8f4f26', tief = '#4a2412') { S('rect', { ...R0, y, height: 1000, fill: tief }, p); S('rect', { ...R0, y, height: 92, fill: mitte }, p); S('rect', { ...R0, y, height: 16, fill: hell }, p); for (let i = 0; i < 9; i++) S('rect', { x: -500 + i * 260, y: y + 34 + (i % 3) * 18, width: 150, height: 6, rx: 3, fill: '#000', opacity: 0.14 }, p); }
function streifen(p, o = 0.03) { for (let i = 0; i < 26; i++) S('rect', { x: -800 + i * 108, y: -400, width: 50, height: 1700, fill: '#fff', opacity: o }, p); }
function fenster(p, defs, id, x, y, w, h, seed) { const g = S('g', {}, p); S('rect', { x: x - 16, y: y - 16, width: w + 32, height: h + 32, rx: 12, fill: '#f5f2e9' }, g); const c = S('clipPath', { id }, defs); S('rect', { x, y, width: w, height: h, rx: 4 }, c); const i = S('g', { 'clip-path': `url(#${id})` }, g); S('rect', { x, y, width: w, height: h, fill: '#0c1a3c' }, i); S('circle', { cx: x + w * 0.74, cy: y + h * 0.26, r: 26, fill: '#fff3c4' }, i); S('path', { d: `M${x} ${y + h * 0.86} Q${x + w * 0.3} ${y + h * 0.7} ${x + w * 0.6} ${y + h * 0.84} T${x + w} ${y + h * 0.78} L${x + w} ${y + h} L${x} ${y + h} Z`, fill: '#dbe7f5' }, i); const s = schnee(i, { n: 26, x0: x, y0: y, w, h, seed, r: [2, 5] }); S('rect', { x: x + w / 2 - 6, y, width: 12, height: h, fill: '#f5f2e9' }, g); S('rect', { x, y: y + h / 2 - 6, width: w, height: 12, fill: '#f5f2e9' }, g); S('rect', { x: x - 30, y: y + h + 12, width: w + 60, height: 20, rx: 8, fill: '#d9d2bf' }, g); return s; }
function schildH(p, r, farbe = F.gruen) { const g = S('g', {}, p); S('circle', { r: r * 1.1, cx: 6, cy: 8, fill: '#000', opacity: 0.25 }, g); S('circle', { r, fill: farbe, stroke: '#fff', 'stroke-width': r * 0.11 }, g); S('path', { d: HAKEN, fill: 'none', stroke: '#fff', 'stroke-width': 18, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', transform: `scale(${r / 72})` }, g); return g; }
function kreuz(p) { const g = S('g', { stroke: F.rot, 'stroke-width': 34, 'stroke-linecap': 'round' }, p), a = S('line', {}, g), b = S('line', {}, g), L = (l, x1, y1, x2, y2) => { l.setAttribute('x1', x1); l.setAttribute('y1', y1); l.setAttribute('x2', x2); l.setAttribute('y2', y2); };
  return (t, t0, x, y, s) => { const k1 = eo3(pr(t, t0, 0.14)), k2 = eo3(pr(t, t0 + 0.11, 0.14)); zeig(a, k1 > 0); zeig(b, k2 > 0); L(a, x - s, y - s, x - s + 2 * s * k1, y - s + 2 * s * k1); L(b, x + s, y - s, x + s - 2 * s * k2, y - s + 2 * s * k2); }; }
const AN2 = [0, 0, 1, 1], DRIN = { hut: 'haar', schal: false, hand: '#e8b48c' }, AN = [1, 1, 1, 1];
const SAULE = (p, x, y, h) => { S('rect', { x: x - 44, y: y - h, width: 88, height: h, fill: '#8f6fc4' }, p); for (let i = 0; i < 3; i++) S('rect', { x: x - 30 + i * 24, y: y - h + 20, width: 10, height: h - 40, fill: '#000', opacity: 0.14 }, p); S('rect', { x: x - 62, y: y - h - 30, width: 124, height: 34, rx: 8, fill: '#b79be6' }, p); S('rect', { x: x - 62, y: y - 24, width: 124, height: 34, rx: 8, fill: '#b79be6' }, p); };

async function build() {
  const { svg, defs } = buehne2d({});
  const Sz = {}, c = { Sz }, neu = (n) => (Sz[n] = S('g', {}, svg));

  // A – Startbild: Tür fällt zu, Kranz bleibt allein
  const A = neu('A'); hinter(A, defs, 'ah', [[0, '#04161f'], [0.5, '#0d3c4d'], [1, '#1b6577']], null); streifen(A);
  c.snA = fenster(A, defs, 'fA', 90, 610, 190, 230, 4); c.uhA = wecker(A, { R: 92 }); c.tuA = tuer(A, {}); tf(c.tuA.g, 850, 1200, 1.04); c.mA = mensch(c.tuA.innen, { ...DRIN, mantel: '#e0a92e' });
  c.tuA.g.insertBefore(c.mA.g, c.tuA.innen); // Figur wird unten je nach Lage umgehängt
  A.appendChild(c.mA.g); const bA = S('g', {}, A); tisch(bA, 1172); c.raA = dampf(A, { n: 18, farbe: '#1a1f2a', deck: 0.5, r: [40, 100] }); c.fiA = feuer(A, { n: 10, seed: 3, blau: false }); c.krA = kranz(A); c.fiA2 = feuer(A, { n: 10, seed: 23, blau: false, funkenN: 14 }); c.geA = Array.from({ length: 12 }, (_, i) => schein(A, { w: 150, h: 78 })); c.fuA = funken(A, { n: 40, seed: 6 });
  c.bA = bA;

  // B – Paar zündet Kerzen an
  const B = neu('B'); hinter(B, defs, 'bh', [[0, '#04170f'], [0.5, '#0f4a30'], [1, '#2a8a5a']], null); streifen(B); c.snB = fenster(B, defs, 'fB', 440, 660, 200, 190, 9);
  c.mB1 = mensch(B, { ...DRIN, mantel: '#c8442f' }); c.mB2 = mensch(B, { ...DRIN, mantel: '#3b7be0', haar: '#d98a3c' }); tisch(B, 1172); c.krB = kranz(B); c.sz = S('g', {}, B); S('rect', { x: -5, y: 0, width: 10, height: 96, rx: 4, fill: '#e8c48a' }, c.sz); c.szF = flamme(B, 2); c.fuB = [0, 1].map((i) => funken(B, { n: 12, seed: 20 + i }));

  // N – Haus im Schnitt
  const N = neu('N'); hinter(N, defs, 'nh', [[0, '#050b22'], [0.6, '#14265c'], [1, '#3a59a8']], '#dfe9f5', 1262); c.snN = schnee(N, { n: 60, x0: -300, y0: 400, w: 1700, h: 900, seed: 14, r: [2, 6] });
  S('path', { d: 'M-40 650 L560 596 L1160 650 Z', fill: '#6b2f2a' }, N); S('path', { d: 'M-70 656 L560 588 L1190 656 L1150 668 L560 610 L-30 668 Z', fill: '#f2f7fc' }, N); S('rect', { x: -10, y: 640, width: 1140, height: 640, fill: '#a8553a' }, N);
  const zi = (x, w, f, b) => { S('rect', { x, y: 680, width: w, height: 570, fill: f }, N); S('rect', { x, y: 1210, width: w, height: 40, fill: b }, N); }; zi(24, 400, '#ffb35c', '#8f4f26'); zi(448, 216, '#e9dfc8', '#8d98aa'); zi(688, 418, '#7fc6a4', '#5a3a22');
  for (const x of [424, 664]) S('rect', { x: x - 1, y: 680, width: 26, height: 190, fill: '#a8553a' }, N); S('rect', { x: 423, y: 870, width: 26, height: 12, fill: '#f5f2e9' }, N); S('rect', { x: 663, y: 870, width: 26, height: 12, fill: '#f5f2e9' }, N);
  S('rect', { x: 60, y: 1080, width: 210, height: 18, rx: 8, fill: '#8f4f26' }, N); for (const x of [80, 236]) S('rect', { x, y: 1096, width: 14, height: 116, fill: '#6b3a1a' }, N); c.krN = kranz(N); c.krN.set(165, 1082, 0.34); for (let i = 0; i < 4; i++) S('rect', { x: 720 + i * 78, y: 730 + (i % 2) * 40, width: 58, height: 72, rx: 6, fill: ['#f5f2e9', '#ffd33d', '#ff8a5c', '#f5f2e9'][i], opacity: 0.9 }, N);
  c.mN3 = mensch(N, { ...DRIN, mantel: '#7a4fc0', haar: '#8d98aa' }); c.mN2 = mensch(N, { ...DRIN, mantel: '#3b7be0', haar: '#d98a3c' }); c.mN1 = mensch(N, { ...DRIN, mantel: '#c8442f' });

  // C – Kranz in Flammen
  const C = neu('C'); hinter(C, defs, 'ch', [[0, '#1a0608'], [0.5, '#4d140e'], [1, '#b03a1c']], null); c.glC = S('circle', { cx: 540, cy: 930, r: 520, fill: '#ff8a24', opacity: 0 }, C); c.raC = dampf(C, { n: 24, farbe: '#140a0c', deck: 0.55, r: [60, 140], seed: 8 }); tisch(C, 1172, '#e08a44', '#7a3416', '#2a0f08'); c.fiC = feuer(C, { n: 12, seed: 6, blau: false, funkenN: 44 }); c.krC = kranz(C); c.krC.set(540, 1222, 1.1); c.fiC2 = feuer(C, { n: 11, seed: 26, blau: false, funkenN: 20 }); c.fuC = funken(C, { n: 46, seed: 11 });

  // M – D-Mark-Stapel
  const M = neu('M'); hinter(M, defs, 'mh', [[0, '#0a0a14'], [0.55, '#2a1430'], [1, '#6a2338']], null); c.stM = strahlen(M, 14, 0.04); c.raM = dampf(M, { n: 20, farbe: '#0b0710', deck: 0.5, r: [50, 120], seed: 18 }); tisch(M, 1200, '#e08a44', '#7a3416', '#2a0f08'); c.buM = []; { const r = mulberry32(5); for (let i = 0; i < 22; i++) { const s = i % 2 ? 1 : -1, l = Math.floor(i / 2), g = S('g', {}, M); S('rect', { x: -150, y: -42, width: 300, height: 42, rx: 6, fill: '#4f8fd0' }, g); S('rect', { x: -150, y: -14, width: 300, height: 14, rx: 5, fill: '#2c5f9c' }, g); for (const y of [-34, -26]) S('rect', { x: -150, y, width: 300, height: 2, fill: '#1f4776', opacity: 0.5 }, g); S('rect', { x: -34, y: -42, width: 68, height: 42, fill: '#f5f2e9' }, g); const k = S('rect', { x: -150, y: -42, width: 300, height: 42, rx: 6, fill: '#15121a', opacity: 0 }, g); c.buM.push({ g, k, x: 540 + s * 162 + (r() - 0.5) * 22, y: 1206 - l * 42, w: (r() - 0.5) * 4, t: i }); } }
  c.fiM = feuer(M, { n: 12, seed: 9, blau: false, funkenN: 40 }); c.asM = []; { const r = mulberry32(17); for (let i = 0; i < 34; i++) c.asM.push({ e: S('path', { d: `M0 0 l${(10 + 18 * r()).toFixed(0)} ${(-8 + 8 * r()).toFixed(0)} l${(4 + 8 * r()).toFixed(0)} ${(10 + 12 * r()).toFixed(0)} l-16 6 Z`, fill: i % 4 ? '#15121a' : '#ff8a24' }, M), x: 240 + 600 * r(), y: 760 + 420 * r(), vx: (r() - 0.5) * 260, v: 160 + 320 * r(), w: (r() - 0.5) * 500 }); }

  // D – Richterhammer
  const D = neu('D'); hinter(D, defs, 'dh', [[0, '#12061f'], [0.55, '#35195c'], [1, '#6a3fa0']], null); for (const x of [60, 330, 750, 1020]) SAULE(D, x, 1180, 470); S('rect', { ...R0, y: 644, height: 40, fill: '#b79be6' }, D); tisch(D, 1172, '#c27a41', '#8a4a1c', '#3a1c0c'); S('ellipse', { cx: 330, cy: 1178, rx: 210, ry: 26, fill: '#5a2c12' }, D); S('rect', { x: 150, y: 1118, width: 360, height: 62, rx: 20, fill: '#a35a25' }, D); S('rect', { x: 150, y: 1118, width: 360, height: 20, rx: 10, fill: '#c97a3a' }, D); c.haD = hammer(D); c.wD = [0, 1, 2].map(() => S('ellipse', { cx: 330, cy: 1120, fill: 'none', stroke: F.gelb, 'stroke-width': 12 }, D)); c.fuD = funken(D, { n: 26, seed: 3 });

  // T – Tresor
  const T = neu('T'); hinter(T, defs, 'th', [[0, '#12061f'], [0.55, '#3b1d63'], [1, '#7548b0']], '#241040', 1230); c.stT = strahlen(T, 12, 0.05); c.trT = tresor(T); tf(c.trT.g, 540, 935, 1.0); c.mz = S('g', {}, T); S('circle', { cx: 6, cy: 8, r: 78, fill: '#000', opacity: 0.3 }, c.mz); S('circle', { r: 76, fill: '#a8602c' }, c.mz); S('circle', { r: 64, fill: '#d98a4b' }, c.mz); S('text', { ...ZIFFER, y: 34, 'font-size': 100, fill: '#7a3f18' }, c.mz, '1'); c.krT = kreuz(T); c.fuT = funken(T, { n: 26, seed: 13 });

  // E – Sprint zum Klo
  const E = neu('E'); hinter(E, defs, 'eh', [[0, '#03191f'], [0.5, '#0a4d57'], [1, '#22909c']], '#0b3a42', 1230); streifen(E); S('rect', { ...R0, y: 1206, height: 26, fill: '#bfe6ea' }, E); S('rect', { x: -60, y: 1040, width: 330, height: 22, rx: 8, fill: '#8f4f26' }, E); for (const x of [-30, 220]) S('rect', { x, y: 1060, width: 18, height: 172, fill: '#6b3a1a' }, E); c.krE = kranz(E); c.krE.set(105, 1044, 0.5);
  c.tuE = tuer(E, { farbe: '#f2c94c', dunkel: '#d9a92e', licht: '#eafaff', herz: true }); tf(c.tuE.g, 860, 1232, 1.06); { const k = S('g', { transform: 'translate(20,-6)' }, c.tuE.innen); S('rect', { x: 20, y: -250, width: 80, height: 120, rx: 10, fill: '#dfe6f0' }, k); S('path', { d: 'M-70 -130 L90 -130 Q90 -40 30 -34 L36 0 L-26 0 L-20 -34 Q-70 -50 -70 -130 Z', fill: '#ffffff' }, k); S('rect', { x: -80, y: -146, width: 176, height: 20, rx: 10, fill: '#b9c4d6' }, k); }
  c.mE = mensch(E, { ...DRIN, mantel: '#e0a92e' }); c.trE = Array.from({ length: 5 }, () => S('path', { d: 'M0 -14 C4 -6 9 0 9 5 A9 9 0 0 1 -9 5 C-9 0 -4 -6 0 -14 Z', fill: '#bfe9ff' }, E)); c.staub = [0, 1, 2, 3, 4].map(() => S('circle', { fill: '#dff4f6' }, E)); c.kipp = S('g', {}, E); S('rect', { x: -44, y: -20, width: 88, height: 40, rx: 20, fill: '#f5f2e9' }, c.kipp); c.kippP = S('circle', { r: 15 }, c.kipp);

  // G – Messuhr
  const G = neu('G'); hinter(G, defs, 'gh', [[0, '#04170f'], [0.55, '#0c3f2b'], [1, '#1f7a52']], '#072a1c', 1236); c.stG = strahlen(G, 12, 0.04); c.muG = messuhr(G, 310); c.roG = klorolle(G); c.uhG = wecker(G, { R: 82, zeiger: F.gruen }); c.okG = schildH(G, 92); c.fuG = funken(G, { n: 34, seed: 41, farben: ['#7dffbd', '#ffffff', F.gelb] });

  // H – Telefon im Nebenzimmer
  const H = neu('H'); S('rect', { ...R0, y: -400, height: 2800, fill: verlauf(defs, 'hh1', [[0, '#1d0716'], [0.55, '#5a1c3f'], [1, '#a03a6a']]) }, H); S('rect', { x: 470, y: -400, width: 1500, height: 2800, fill: verlauf(defs, 'hh2', [[0, '#0a1233'], [0.55, '#25398c'], [1, '#5b7fd8']]) }, H); streifen(H); S('rect', { ...R0, y: 1216, height: 1000, fill: '#2a0f20' }, H);
  c.raH = dampf(H, { n: 18, farbe: '#12060e', deck: 0.55, r: [40, 100], seed: 28 }); S('rect', { x: 20, y: 1060, width: 380, height: 24, rx: 8, fill: '#c27a41' }, H); for (const x of [52, 344]) S('rect', { x, y: 1082, width: 20, height: 140, fill: '#8f4f26' }, H); c.krH = kranz(H); c.krH.set(210, 1064, 0.58); c.fiH = feuer(H, { n: 9, seed: 16, blau: false }); S('rect', { x: 452, y: 640, width: 46, height: 600, fill: '#f5f2e9' }, H); S('rect', { x: 440, y: 622, width: 70, height: 26, rx: 8, fill: '#ffffff' }, H); S('rect', { x: 484, y: 648, width: 14, height: 600, fill: '#c9c3b0' }, H);
  c.uhH = wecker(H, { R: 84 }); c.mH = mensch(H, { ...DRIN, mantel: '#2f9e8f' }); c.haH = S('rect', { x: -16, y: -44, width: 32, height: 84, rx: 9, fill: '#0b0f1a' }, H); c.blH = [0, 1, 2].map((i) => { const g = S('g', {}, H), w = [130, 170, 120][i]; S('path', { d: `M-10 34 L-34 70 L24 38 Z`, fill: '#fff' }, g); S('rect', { x: -w / 2, y: -42, width: w, height: 84, rx: 40, fill: '#fff' }, g); for (let j = 0; j < 3; j++) S('circle', { cx: (j - 1) * w * 0.24, cy: 0, r: 10, fill: '#25398c' }, g); return g; }); c.fuH = funken(H, { n: 30, seed: 19 });

  // I – Schere kürzt
  const I = neu('I'); hinter(I, defs, 'ih', [[0, '#060d28'], [0.55, '#16296a'], [1, '#3a59b8']], '#0b1640', 1262); c.stI = strahlen(I, 12, 0.045); const zack = []; { const r = mulberry32(9); for (let i = 0; i <= 10; i++) zack.push([112 + (r() - 0.5) * 26, -230 + i * 46]); }
  c.haI = [0, 1].map((s) => { const id = 'cut' + s, cp = S('clipPath', { id }, defs); S('path', { d: 'M' + zack.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join(' L ') + (s ? ' L 460 230 L 460 -230 Z' : ' L -460 230 L -460 -230 Z') }, cp); const o = S('g', {}, I), g = S('g', { 'clip-path': `url(#${id})` }, o); schein(g, { w: 720, h: 370 }); return o; }); c.scI = schere(I); c.fuI = funken(I, { n: 24, seed: 33, farben: ['#d9f2e2', '#4fae7a', '#ffffff'] });

  // V – Vertrag mit Lupe
  const V = neu('V'); hinter(V, defs, 'vh', [[0, '#060d28'], [0.55, '#16296a'], [1, '#3a59b8']], null); c.stV = strahlen(V, 12, 0.045); c.paV = S('g', {}, V); { const g = c.paV; S('rect', { x: -256, y: -324, width: 540, height: 690, rx: 14, fill: '#000', opacity: 0.3 }, g); S('rect', { x: -270, y: -340, width: 540, height: 690, rx: 14, fill: '#fbf7ea' }, g); S('path', { d: 'M-212 -312 L-160 -294 L-160 -250 Q-164 -216 -212 -196 Q-260 -216 -264 -250 L-264 -294 Z', fill: '#24408a', transform: 'translate(20,6)' }, g); S('rect', { x: -110, y: -290, width: 240, height: 20, rx: 10, fill: '#24408a' }, g); S('rect', { x: -110, y: -254, width: 160, height: 12, rx: 6, fill: '#c3bda9' }, g);
    for (let i = 0; i < 14; i++) if (i !== 8 && i !== 9) S('rect', { x: -230, y: -170 + i * 34, width: [450, 430, 460, 260, 440, 455, 420, 210][i % 8], height: 12, rx: 6, fill: '#c9c3b0' }, g); c.mkV = S('rect', { x: -246, y: 92, height: 72, rx: 12, fill: '#ffd33d' }, g); for (const i of [8, 9]) S('rect', { x: -230, y: -170 + i * 34, width: i === 8 ? 450 : 330, height: 14, rx: 7, fill: '#24408a' }, g); }
  c.luV = S('g', {}, V); S('path', { d: 'M84 84 L214 214', stroke: '#8a4a1c', 'stroke-width': 46, 'stroke-linecap': 'round' }, c.luV); S('path', { d: 'M92 80 L216 204', stroke: '#c97a3a', 'stroke-width': 12, 'stroke-linecap': 'round' }, c.luV); S('circle', { r: 118, fill: '#fff', opacity: 0.22 }, c.luV); S('circle', { r: 122, fill: 'none', stroke: '#dfe6f0', 'stroke-width': 22 }, c.luV); S('path', { d: 'M-82 -50 A96 96 0 0 1 -20 -94', fill: 'none', stroke: '#fff', 'stroke-width': 12, 'stroke-linecap': 'round' }, c.luV); c.okV = schildH(V, 92); c.fuV = funken(V, { n: 34, seed: 43, farben: ['#7dffbd', '#ffffff', F.gelb] });

  // L – Bitte
  const L = neu('L'); S('rect', { ...R0, y: -400, height: 2800, fill: F.marke }, L); S('rect', { ...R0, y: -400, height: 2800, fill: 'url(#fl-punkte)' }, L); S('rect', { ...R0, y: 1250, height: 1000, fill: '#123f7c' }, L);
  const h = (c.hL = S('g', {}, L)); S('rect', { x: -160, y: -306, width: 340, height: 640, rx: 48, fill: '#000', opacity: 0.25 }, h); S('rect', { x: -170, y: -320, width: 340, height: 640, rx: 48, fill: '#0b0f1a' }, h); S('rect', { x: -150, y: -292, width: 300, height: 584, rx: 32, fill: '#4d140e' }, h); S('rect', { x: -40, y: -304, width: 80, height: 14, rx: 7, fill: '#0b0f1a' }, h); c.krL2 = kranz(h); c.krL2.set(0, 20, 0.44); c.fiL = feuer(h, { n: 8, seed: 5, blau: false, funkenN: 10 }); c.plL = S('g', {}, h); S('circle', { r: 58, fill: F.gelb }, c.plL); S('path', { d: 'M-18 -28 L32 0 L-18 28 Z', fill: F.tinte }, c.plL);
  c.mL = mensch(L, { ...DRIN, mantel: '#7a4fc0', haar: '#d98a3c' }); S('rect', { x: 470, y: 1096, width: 330, height: 22, rx: 8, fill: '#c27a41' }, L); for (const x of [498, 752]) S('rect', { x, y: 1116, width: 18, height: 138, fill: '#8f4f26' }, L); c.krL = kranz(L); c.krL.set(635, 1100, 0.52); c.puL = [0, 1, 2].map((i) => S('path', { d: `M0 ${(i - 1) * 24} Q-60 ${(i - 1) * 34 - 10} -130 ${(i - 1) * 46}`, fill: 'none', stroke: '#fff', 'stroke-width': 9, 'stroke-linecap': 'round', pathLength: 100 }, L)); c.raL = dampf(L, { n: 14, farbe: '#ffffff', deck: 0.5, r: [16, 40], seed: 38 });
  c.flg = S('g', {}, L); S('path', { d: 'M-90 -10 L100 -46 L-34 30 Z', fill: '#fff' }, c.flg); S('path', { d: 'M-34 30 L100 -46 L-20 66 Z', fill: '#c9d6ea' }, c.flg); S('path', { d: 'M-34 30 L-20 66 L4 38 Z', fill: '#93a6c4' }, c.flg); c.fuL = funken(L, { n: 24, seed: 14 });

  c.fl = flut(svg); c.blitz = S('rect', { width: 1080, height: 1920, fill: '#fff8e0', opacity: 0 }, svg);

  // ---------- Text (HTML)
  const st = document.createElement('style'); st.textContent = '.ro .l { margin-bottom: 18px; } .ro .v.m { font-size: 116px; line-height: 130px; } .ro .v.k { font-size: 92px; line-height: 108px; letter-spacing: -1px; } .ro .l, .ro .z { text-shadow: 0 2px 10px rgba(0,0,0,.6); }'; document.head.appendChild(st);
  const ov = (c.ov = new Overlay(DATA, { chip: 'Kleingedruckt', folge: 24 }));
  const kopf = 'KRANZ BRENNT:<br><span class="y">WER ZAHLT?</span>', hl = (html, tIn, tOut, px = 0) => { const b = ov.block({ cls: 'hl s', html, top: 335, tIn, tOut }); if (px) b.el.style.fontSize = px + 'px'; return b; }, ro = (l, v, z, tIn, tOut, k = 'm') => ov.block({ cls: 'ro', top: 335, tIn, tOut, html: `<div class="l">${l}</div><div class="v ${k}">${v}</div><div class="z">${z}</div>` });
  const stp = (text, kind, tIn, tOut, px, rot = -6) => { ov.stamp({ text, kind, top: 365, tIn, tOut, rot }).el.style.fontSize = px + 'px'; };
  hl(kopf, -1, tB - 0.12); hl(kopf, tJ + 0.25, 99);
  hl('EIN EHEPAAR,<br><span class="y">ZWEI KERZEN</span>', tB + 0.15, tN - 0.12); hl('NUR KURZ<br><span class="y">ZUM NACHBARN</span>', tN + 0.15, tC - 0.12);
  hl('UND DANN<br><span class="r">BRENNT ES</span>', tC + 0.15, tM - 0.1);
  const z = ro('ES GING UM RUND', '<span class="y" id="zae">0 DM</span>', 'SUMME VOR GERICHT', tM + 0.06, tD - 0.12); c.zae = z.el.querySelector('#zae');
  hl('URTEIL<br><span class="y">VON 1993</span>', tD + 0.15, tT - 0.1); ro('OBERLANDESGERICHT HAMBURG', '<span class="r">GROB FAHRLÄSSIG</span>', 'AKTENZEICHEN 5 U 231/92', tT + 0.06, tKein - 0.2, 'k');
  stp('KEIN PFENNIG', 'rot', tKein + 0.12, tE - 0.12, 96);
  hl('UND NUR KURZ<br><span class="y">AUFS KLO?</span>', tE + 0.15, tG - 0.12);
  hl('GROB<br>FAHRLÄSSIG?', tG + 0.15, tNoch - 0.1); hl('NOCH NICHT<br><span class="g">GROB FAHRLÄSSIG</span>', tNoch + 0.12, tH - 0.12, 88);
  hl('LANGE AM<br><span class="y">TELEFON?</span>', tH + 0.15, tDag - 0.02); stp('GROB FAHRLÄSSIG', 'rot', tDag + 0.22, tI - 0.12, 78);
  ro('HEUTE · § 81 VVG', '<span class="y">DARF KÜRZEN</span>', 'JE NACH SCHWERE DER SCHULD', tI + 0.15, tV - 0.1);
  hl('AUSSER: VERTRAG<br><span class="g">VERZICHTET</span>', tV + 0.1, tL - 0.12, 92);
  hl('SCHICK IHM<br><span class="y">DIESES VIDEO</span>', tL + 0.15, tJ - 0.12);
  c.sounds = SOUNDS; return c;
}

const tausend = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
function frameSzene(t, c, tEcht) {
  const s = szene(t), tau = t >= tJ ? t - DUR : t; for (const n in c.Sz) zeig(c.Sz[n], n === s);
  let blk = 0; { const k = kam(K[s], s === 'A' ? tau : t); setze(c.Sz[s], { ...k, z: k.z * (1 + 0.006 * Math.sin(tau * 0.8)) }); }

  if (s === 'A') { c.snA.update(t); const g = clamp((tau + 1.3) / 2.45), zu = eo3(pr(tau, tWeg - 0.05, 0.28)), mx = lerp(560, 850, g);
    c.tuA.auf(1 - zu); zeig(c.mA.g, zu < 0.6); const drin = mx > 770; if (drin && c.mA.g.parentNode !== c.tuA.innen) c.tuA.innen.appendChild(c.mA.g); if (!drin && c.mA.g.parentNode !== c.Sz.A) c.Sz.A.insertBefore(c.mA.g, c.bA);
    c.mA.set(drin ? { x: (mx - 850) / 1.04, y: 0, s: 1.08, ph: mx / 44, gang: 1, lehne: 5 } : { x: mx, y: 1200, s: 1.12, ph: mx / 44, gang: 1, lehne: 5 });
    c.uhA.set(455, 765, 0.94 + 0.08 * puls(tau, tWeg + 1.0, 0.3)); c.uhA.min(Math.max(0.01, 15 * eio(pr(tau, tWeg + 0.28, 0.75)))); const br = eo3(pr(tau, tTaus - 0.08, 0.5)); c.krA.set(390, 1232, 0.98);
    c.krA.update(t, AN, 22 * sstep(tKranz, tTaus, tau) * Math.sin(tau * 6)); c.fiA.set(390, 1200); c.fiA.update(t, 620 * Math.max(0.3, br), 500, br); c.fiA2.set(390, 1232); c.fiA2.update(t, 500 * Math.max(0.3, br), 220, br); c.raA.update(t, 390, 900, 320, br, 420); c.fuA.update(tau, tTaus, 390, 1030, 1.9, 0.9);
    c.geA.forEach((e, i) => { const u = tau - tTaus - 0.05 * i, d = 1.25; zeig(e, u > 0); if (u <= 0) return; const k = mod(u, d) / d, a = ((i * 0.618) % 1 - 0.5) * 2; tf(e, 390 + a * 420 * eo3(k) + 260 * k, 1080 - 520 * eo3(k) + 90 * k * k, (0.4 + 0.7 * eo3(k)) * (1 - 0.35 * k), a * 60 + 160 * k * a); op(e, Math.min(1, k * 8) * (1 - Math.pow(k, 4))); }); if (tau >= tTaus) blk = 0.35 * (1 - pr(tau, tTaus, 0.2)); }
  if (s === 'B') { c.snB.update(t); const t0 = tKe - 0.12, i = clamp((t - t0) / 0.5), an = [0, 0, back(pr(t, t0, 0.22), 2), back(pr(t, t0 + 0.5, 0.22), 2)]; c.krB.set(540, 1232, 0.98); c.krB.update(t, an); const d = (j) => { const q = c.krB.docht(j + 2); return [540 + q[0] * 0.98, 1232 + q[1] * 0.98 - 26]; };
    let p; if (t < t0) { const k = sstep(tB + 0.2, t0, t), q = d(0); p = [lerp(330, q[0] - 10, k), lerp(900, q[1], k)]; } else { const k = eio(i), a = d(0), b = d(1); p = [lerp(a[0], b[0], k), lerp(a[1], b[1], k) - 70 * Math.sin(k * 3.14)]; }
    tf(c.sz, p[0], p[1], 1, 28); c.szF.set(t, p[0], p[1] + 2, 0.55, 6); c.fuB.forEach((f, j) => f.update(t, t0 + 0.5 * j, d(j)[0], d(j)[1], 0.5, 0.45)); const ex = eo3(pr(t, tB - 0.1, 0.5)), hx = p[0] - 46, hy = p[1] + 92, x1 = lerp(-200, 230, ex), x2 = lerp(1280, 860, ex), y = 1250, sk = 1.2;
    c.mB1.set({ x: x1, y, s: sk, lehne: 6, kopf: 4, arm: [(hx - x1) / sk, (hy - y) / sk] }); c.mB2.set({ x: x2, y, s: sk, blick: -1, lehne: 3 + 2 * Math.sin(t * 3), kopf: 6 + 3 * Math.sin(t * 5), arm: [70, -190], arm2: [84, -176] }); }
  if (s === 'N') { c.snN.update(t); c.krN.update(t, AN2); const k = sstep(tN - 0.05, tNach + 0.35, t), x = lerp(250, 800, k), g = k < 0.98 ? 1 : 0; c.mN1.set({ x, y: 1214, s: 0.88, ph: x / 34, gang: g, lehne: 6 * g }); c.mN2.set({ x: x - 120, y: 1214, s: 0.84, ph: x / 34 + 1.4, gang: g, lehne: 6 * g }); const w = 14 * Math.sin(t * 14); c.mN3.set({ x: 1000, y: 1214, s: 0.88, blick: -1, arm: [70 + w, -390], arm2: [40, -160] }); }
  if (s === 'C') { const f = eo3(pr(t, tFeu - 0.06, 0.32)), v = 0.16 * sstep(tC, tFeu, t), kk = Math.max(v, f); c.krC.update(t, AN2, 30 * Math.sin(t * 7) * sstep(tC, tFeu, t)); c.fiC.set(540, 1190); c.fiC.update(t, 740, 650, f); c.fiC2.set(540, 1222); c.fiC2.update(t, lerp(200, 600, f), lerp(330, 270, f), kk); c.raC.update(t, 540, 860, 560, f, 520); op(c.glC, (0.2 + 0.05 * Math.sin(t * 13)) * kk); c.fuC.update(t, tFeu, 540, 980, 2.4, 0.9); if (t >= tFeu) blk = 0.4 * (1 - pr(t, tFeu, 0.2)); }
  if (s === 'M') { const tz = t50 + 0.75, n = eio(pr(t, tM + 0.08, tz - tM - 0.08)), b = sstep(tMark, tMark + 0.45, t); tf(c.stM, 540, 900, 1, t * 10); c.zae.textContent = tausend(n >= 1 ? 50000 : Math.round(n * 500) * 100) + ' DM'; c.buM.forEach((q) => { const k = eo3(pr(n * 22, q.t, 1.6)); zeig(q.g, k > 0); tf(q.g, q.x, q.y - 160 * (1 - k) + 8 * b, 1, q.w); op(q.k, 0.88 * b); });
    c.fiM.set(540, 1216); c.fiM.update(t, 760, 620, b); c.raM.update(t, 540, 900, 560, 0.3 + 0.7 * b, 460); for (const q of c.asM) { const u = t - tMark - 0.05; zeig(q.e, u > 0); if (u > 0) tf(q.e, q.x + q.vx * u, q.y - q.v * u, 1.5, q.w * u); } if (t >= tMark) blk = 0.22 * (1 - pr(t, tMark, 0.2)); }
  if (s === 'D') { const t1 = tGer + 0.12, hb = 46 * eo3(pr(t, tD - 0.1, 0.4)), k = pr(t, t1 - 0.16, 0.16), r = t < t1 ? hb * (1 - k * k) : 13 * Math.sin(Math.min(3.14, (t - t1) * 9)) * Math.exp(-(t - t1) * 2); tf(c.haD, 730, 998, 1.02, r); c.wD.forEach((w, i) => { const q = pr(t, t1 + 0.06 * i, 0.5); zeig(w, q > 0 && q < 1); w.setAttribute('rx', (190 + 330 * eo3(q)).toFixed(1)); w.setAttribute('ry', (26 + 60 * eo3(q)).toFixed(1)); w.setAttribute('opacity', (1 - q).toFixed(3)); }); c.fuD.update(t, t1, 330, 1100, 1.6, 0.7); if (t >= t1) blk = 0.3 * (1 - pr(t, t1, 0.18)); }
  if (s === 'T') { tf(c.stT, 540, 935, 1, t * 12); const tz = tKein + 0.05, k = pr(t, tKein - 0.16, 0.21), z = k * k, wk = t > tz ? 7 * Math.sin((t - tz) * 60) * Math.exp(-(t - tz) * 9) : 0, w = t < tKein - 0.16 ? 0.05 * Math.sin(t * 4) : 0; tf(c.trT.g, 540 + wk, 950, 1); c.trT.zu(z + w); c.trT.rad(t > tz ? 420 * eo3(pr(t, tz, 0.8)) : 0); c.fuT.update(t, tz, 540, 950, 2, 0.7); const p = back(pr(t, tPf - 0.05, 0.25), 2); zeig(c.mz, p > 0); tf(c.mz, 800, 1140, Math.max(0.001, p), 10); c.krT(t, tPf + 0.12, 800, 1140, 84); if (t >= tz) blk = 0.22 * (1 - pr(t, tz, 0.18)); }
  if (s === 'E') { c.krE.update(t, AN); const k = sstep(tE - 0.25, tToi + 0.2, t), x = lerp(170, 850, k), dr = x > 770, zu = eo3(pr(t, tMusst - 0.1, 0.22)), ph = t * 17, gg = k < 0.98 ? 1 : 0; c.tuE.auf(1 - zu); if (dr && c.mE.g.parentNode !== c.tuE.innen) c.tuE.innen.appendChild(c.mE.g); if (!dr && c.mE.g.parentNode !== c.Sz.E) c.Sz.E.appendChild(c.mE.g); const a = { ph, gang: 1.25 * gg, lehne: 16 * gg, kopf: -6, arm: [44, -128], arm2: [30, -122] }; c.mE.set(dr ? { ...a, x: (x - 860) / 1.06, y: 0, s: 1.0 } : { ...a, x, y: 1232, s: 1.06 }); zeig(c.mE.g, zu < 0.7);
    c.trE.forEach((e, i) => { const u = mod(t * 1.9 + i / 5, 1); zeig(e, !dr && u < 0.9); tf(e, x - 30 - 130 * u, 830 - 50 * Math.sin(u * 3.1) - i * 9, 1.6 * (1 - u * 0.5), 60); }); c.staub.forEach((e, i) => { const u = mod(t * 2.4 + i / 5, 1); zeig(e, gg > 0 && !dr); e.setAttribute('cx', (x - 50 - 170 * u).toFixed(1)); e.setAttribute('cy', (1222 - 34 * u).toFixed(1)); e.setAttribute('r', (8 + 22 * u).toFixed(1)); e.setAttribute('opacity', (0.5 * (1 - u)).toFixed(3)); });
    tf(c.kipp, 860, 596); const r = pr(t, tMusst + 0.18, 0.15); c.kippP.setAttribute('cx', lerp(-22, 22, r).toFixed(1)); c.kippP.setAttribute('fill', r > 0.5 ? F.rot : F.gruen); }
  if (s === 'G') { tf(c.stG, 540, 1000, 1, t * 10); const e = back(pr(t, tG - 0.05, 0.4), 1.2); tf(c.muG.g, 540, 1085, Math.max(0.001, e)); const z = lerp(0.42 * Math.sin((t - tG) * 4.2) + 0.1, -0.72, eio(pr(t, tNoch - 0.1, 0.42))) + 0.012 * Math.sin(t * 22); c.muG.zeiger(z); tf(c.roG, 290, 1125, Math.max(0.001, back(pr(t, tG + 0.2, 0.3), 1.8)) * 0.85, -8 + 3 * Math.sin(t * 4)); c.uhG.set(790, 1150, Math.max(0.001, back(pr(t, tLaut, 0.3), 1.8)), 5 * Math.sin(t * 5)); c.uhG.min(0.01 + 3 * eio(pr(t, tLaut + 0.1, 1.0)));
    const o = back(pr(t, tNicht + 0.1, 0.3), 2); zeig(c.okG, o > 0); tf(c.okG, 540, 1085, Math.max(0.001, o) * (1 + 0.08 * puls(t, tFahr, 0.4))); c.fuG.update(t, tNicht + 0.12, 540, 1085, 1.9, 0.9); }
  if (s === 'H') { const u = t - tH, f = eo3(pr(t, tDag - 0.06, 0.35)), v = 0.35 * sstep(tTel, tDag, t); c.krH.update(t, AN, 24 * Math.sin(t * 8) * sstep(tTel, tDag, t)); c.fiH.set(210, 1046); c.fiH.update(t, lerp(150, 400, f), lerp(230, 390, f), Math.max(v, f)); c.raH.update(t, 210, 800, 300, f, 420); c.uhH.set(905, 730, 1, 0); c.uhH.min(0.01 + 44 * sstep(tH + 0.2, tSchon, t)); const re = Math.sin(t * 10), hb = [52, -330 + 4 * re], mx = 660; c.mH.set({ x: mx, y: 1222, s: 1.12, lehne: -3 + 2 * Math.sin(t * 2.5), kopf: 4 * re, arm: hb, arm2: [86 + 20 * Math.sin(t * 6), -230 + 26 * re] }); tf(c.haH, mx + 58, 1222 - 338 * 1.12, 1, 12);
    c.blH.forEach((g, i) => { const k = mod(t - tTel + 0.15 - i * 0.36, 1.1), an = t > tTel - 0.15 + i * 0.36; zeig(g, an); tf(g, 850 + [0, 70, -10][i], 1030 - [0, 100, 170][i] - 24 * k, Math.max(0.001, back(clamp(k / 0.25), 1.8)) * (1 - 0.9 * clamp((k - 0.9) / 0.2)), 0); }); c.fuH.update(t, tDag, 210, 950, 1.6, 0.8); if (t >= tDag) blk = 0.22 * (1 - pr(t, tDag, 0.2)); }
  if (s === 'I') { tf(c.stI, 540, 940, 1, t * 12); const e = back(pr(t, tI - 0.06, 0.42), 1.1), ts = tKue + 0.06, q = Math.max(0, t - ts), k = eo3(pr(t, ts, 0.5)); tf(c.haI[0], lerp(-500, 500, e) - 26 * k, 930, 1, lerp(-14, -3, e) - 2 * k); tf(c.haI[1], lerp(-500, 500, e) + 70 * k + 120 * q, 930 + 60 * q + 1500 * q * q, 1, lerp(-14, -3, e) + 120 * q);
    const sx = t < ts ? lerp(1500, 940, eo3(pr(t, tVer2, 0.5))) - 130 * pr(t, ts - 0.12, 0.12) : lerp(810, 1400, eio(pr(t, ts + 0.25, 0.5))), auf = t < ts - 0.12 ? 15 + 9 * Math.sin(t * 13) : 24 * (1 - pr(t, ts - 0.12, 0.12)); tf(c.scI.g, 640 + (sx - 810) * 0.55, 1240 + (sx - 810) * 0.5, 1.05, 80); c.scI.auf(Math.max(1, auf)); c.fuI.update(t, ts, 612, 930, 1.6, 0.8); if (t >= ts) blk = 0.22 * (1 - pr(t, ts, 0.18)); }
  if (s === 'V') { tf(c.stV, 540, 950, 1, -t * 12); const e = back(pr(t, tV - 0.06, 0.4), 1.1); tf(c.paV, 540, lerp(1900, 945, e), 0.86, lerp(10, -2, e)); const k = eio(pr(t, tVtr - 0.1, tVz - tVtr + 0.1)); c.mkV.setAttribute('width', (500 * eo3(pr(t, tVz, 0.4))).toFixed(1)); tf(c.luV, lerp(1150, lerp(380, 640, sstep(tVz, tVz + 0.6, t)), eo3(pr(t, tV + 0.1, 0.5))), lerp(760, 1050, k), 0.95, 3 * Math.sin(t * 3)); const o = back(pr(t, tDar, 0.3), 2); zeig(c.okV, o > 0); tf(c.okV, 775, 740, Math.max(0.001, o)); c.fuV.update(t, tDar, 775, 740, 1.5, 0.8); }
  if (s === 'L') { const hk = eo3(pr(t, tL - 0.1, 0.4)); tf(c.hL, lerp(-220, 235, hk), 930, 0.86, lerp(-14, -5, hk)); c.krL2.update(t, AN); c.fiL.set(0, 10); c.fiL.update(t, 220, 230, 1); tf(c.plL, 0, 140, 1 + 0.14 * puls(t, tL + 0.2, 0.35)); const tz = tJem + 0.5, fk = clamp((t - tL - 0.3) / (tz - tL - 0.3)), e = eio(fk), bl = sstep(tBr - 0.12, tBr + 0.1, t) * (1 - sstep(tLae + 0.05, tLae + 0.25, t)), ho = sstep(tKe2 - 0.15, tBr - 0.1, t); c.mL.set({ x: 890, y: 1256, s: 1.06, blick: -1, lehne: 8 * bl + 4 - 8 * ho * (1 - bl), kopf: 6 + 6 * bl, arm: [60, -170], arm2: [70, -160] });
    const an = [3, 1, 0, 2].map((r) => 1 - pr(t, tBr + 0.08 + 0.07 * [0, 1, 2, 3][r], 0.12)); c.krL.update(t, [an[2], an[1], an[3], an[0]], 60 * bl); c.puL.forEach((p, i) => { zeig(p, bl > 0.05); p.setAttribute('transform', 'translate(810,915)'); p.setAttribute('stroke-dasharray', '30 100'); p.setAttribute('stroke-dashoffset', (-mod(t * 260 + i * 30, 100)).toFixed(1)); }); c.raL.update(t, 635, 970, 200, sstep(tBr + 0.15, tBr + 0.4, t), 260);
    zeig(c.flg, fk > 0 && fk < 1); tf(c.flg, lerp(280, 850, e), lerp(900, 830, e) - 230 * Math.sin(Math.PI * e), 0.95, lerp(-30, 45, e)); c.fuL.update(t, tz, 860, 800, 1.1, 0.7); }

  c.blitz.setAttribute('opacity', blk.toFixed(3)); zeig(c.blitz, blk > 0.002);
  let fk = 0, ff = FLUTEN[0]; for (const f of FLUTEN) { const k = (t - (f[0] - 0.2)) / 0.4; if (k > 0 && k < 1) { fk = k; ff = f; } }
  c.fl(fk, ff[1], ff[2]); c.ov.update(tEcht, null, KAM2D);
}
// KALTSTART (K8, ungerader Tag): 0,8 s Kranz in Flammen, Titel und Untertitel in echter Zeit, dann Blitz und Startbild.
function frame(t, c) { frameSzene(t < KALT ? KALT_AB + t * 0.55 : t, c, t); if (t >= KALT && t < KALT + 0.2) op(c.blitz, 0.75 * (1 - (t - KALT) / 0.2)); }

boot({ DUR, build, frame });
