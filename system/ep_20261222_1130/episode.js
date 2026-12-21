// EPISODE (STIL FLACH) – Kleingedruckt #27: Am 24. Dezember musst du arbeiten – kein Feiertag.
// Fakten (gelesen 22.12.2026): IG Metall „Muss ich Heiligabend und Silvester arbeiten?“ (17.12.2025): 24.12. und 31.12. sind keine gesetzlichen
//   Feiertage, gesetzlich frei sind 25./26.12. und 1.1.; viele Tarifverträge geben Arbeitsbefreiung, teils einen halben Tag; Beispiel Metallindustrie NRW:
//   regelmäßige tarifliche Arbeitszeit endet am 24.12. um 13 Uhr; betriebliche Übung: wiederholte Freistellung ohne Einschränkung kann einen Anspruch
//   begründen; sonst frei nur mit Urlaub. Händlerbund (30.10.2025): Werktage, kein Rechtsanspruch auf einen „halben Feiertag“.
// PLAN (ein Absatz = eine Handlung). Gerader Tag -> KEIN Kaltstart (K8).
//  1 Hook      A  Büro am Abend: Fenster mit Schnee, Baum, Kalender „24“; Figur tippt am Laptop; auf „Feiertag“ rotes Kreuz über dem Kalender.
//  2 Wenn nicht B  Drei Regel-Zettel „?“ fächern auf (Tarif, Vertrag, Betrieb); auf „IG Metall“ fährt die Lupe drüber.
//  3 Werktage  C  Kalenderblätter 24 und 31 fallen ein, Aktentaschen springen darauf.
//  4 Gesetzl.  D  Drei rote Blätter 25 · 26 · 1, je ein grüner Haken, Feuerwerk auf „Neujahr“.
//  5 Tarif     E  Tarif-Zettel fliegt ein, Wanduhr füllt sich zur Hälfte („halben Tag“).
//  6 NRW       G  Wanduhr dreht auf 13 Uhr, Figur geht durch die Tür nach Hause.
//  7 Chef      H  Chef + Kacheln (Jahre) mit Haken, Stempel „ANSPRUCH MÖGLICH“.
//  8 Urlaub    I  Leerer Zettel, Lupe sucht; auf „Urlaub“ fällt der Koffer ein.
//  9 Bitte     L  Papierflieger vom Handy zum Freund.
// 10 Loop      A  (tau = t − DUR).
import { boot } from '../stil3d/core/boot.js';
import { Overlay } from '../stil3d/core/overlay.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { clamp, lerp, pr, sstep, eo3, eio, back, mulberry32 } from '../stil3d/core/util.js';
import { S, F, buehne2d, KAM2D, schnee, flut } from '../flach/flach.js';
import { puls, zeig, tf, op, verlauf, mensch, funken } from '../flach/objekte.js';
import { tuer } from '../flach/advent.js';
import { handyVorn, kalenderblatt } from '../flach/handy.js';
import { regelzettel } from '../flach/paket.js';
import { schreibtisch, baum, fenster, aktentasche, wanduhr, lupe, koffer } from '../flach/buero.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);
// ---------- Zeitplan
const tB = absatz(2) - 0.06, tC = absatz(3) - 0.06, tD = absatz(4) - 0.06, tE = absatz(5) - 0.06, tG = absatz(6) - 0.06, tH = absatz(7) - 0.06, tI = absatz(8) - 0.06, tL = absatz(9) - 0.06, tJ = absatz(10) - 0.05;
const tDez = wt('Dezember'), tArb = wt('arbeiten'), tFei = wt('Feiertag');
const tAnd = wt('anderes'), tSo = wt('So'), tIG = wt('IG');
const tSil = wt('Silvester'), tWerk = wt('Werktage');
const t25 = wt('25'), t26 = wt('26'), tNeu = wt('Neujahr');
const tTarif = wt('Tarifverträge'), tHalb = wt('halben');
const tNRW = wt('Nordrhein'), t13 = wt('13'), tUhr = wt('Uhr');
const tJahre = wt('jahrelang'), tVorb = wt('Vorbehalt'), tAnsp = wt('Anspruch');
const tNirg = wt('nirgends'), tDann = wt('Dann'), tUrl = wt('Urlaub');
const tJem = wt('jemandem'), tPlant = wt('plant');
const GR = [['A', -9], ['B', tB], ['C', tC], ['D', tD], ['E', tE], ['G', tG], ['H', tH], ['I', tI], ['L', tL], ['A', tJ]];
const szene = (t) => { let s = 'A'; for (const [n, a] of GR) if (t >= a) s = n; return s; };
const FLUTEN = [[tB, '#5b2a86', F.gelb], [tC, '#24408a', F.gelb], [tD, '#8a2f2f', F.gelb], [tE, '#1f7a52', F.gelb], [tG, '#0f6a86', F.gelb], [tH, '#6a2338', F.gelb], [tI, '#a8461f', F.gelb], [tL, F.marke, F.gelb], [tJ, '#0f4a5c', F.gelb]];

// ---------- Kamera: [t, cx, cy, z, dauer] – Weltpunkt (cx, cy) liegt bei (540, 950)
function kam(keys, t) { let c = { cx: keys[0][1], cy: keys[0][2], z: keys[0][3] };
  for (let i = 1; i < keys.length; i++) { const [k0, cx, cy, z, d = 0.45] = keys[i], k = sstep(k0 - 0.04, k0 + d, t); if (k <= 0) break; c = { cx: lerp(c.cx, cx, k), cy: lerp(c.cy, cy, k), z: Math.exp(lerp(Math.log(c.z), Math.log(z), k)) }; } return c; }
const K = {
  A: [[-9, 540, 950, 1.0], [tDez, 600, 900, 1.1, 0.4], [tArb, 520, 980, 1.14, 0.4], [tFei, 640, 900, 1.12, 0.35]],
  B: [[0, 540, 950, 1.0], [tAnd, 540, 960, 1.08, 0.4], [tSo, 540, 960, 1.0, 0.35], [tIG, 620, 960, 1.12, 0.4]],
  C: [[0, 540, 950, 1.0], [tSil, 540, 950, 1.06, 0.4], [tWerk, 540, 940, 1.12, 0.35]],
  D: [[0, 540, 950, 1.0], [t25, 420, 950, 1.06, 0.4], [t26, 540, 950, 1.03, 0.35], [tNeu, 540, 930, 1.05, 0.4]],
  E: [[0, 540, 950, 1.0], [tTarif, 460, 950, 1.06, 0.4], [tHalb, 640, 940, 1.1, 0.4]],
  G: [[0, 540, 950, 1.0], [tNRW, 540, 920, 1.08, 0.4], [t13, 540, 900, 1.14, 0.35], [tUhr + 0.35, 640, 970, 1.0, 0.5]],
  H: [[0, 540, 950, 1.0], [tJahre, 600, 960, 1.06, 0.4], [tVorb, 600, 960, 1.0, 0.4], [tAnsp, 560, 950, 1.1, 0.35]],
  I: [[0, 540, 950, 1.0], [tNirg, 520, 960, 1.08, 0.4], [tDann, 540, 950, 1.0, 0.35], [tUrl, 560, 960, 1.1, 0.35]],
  L: [[0, 540, 960, 1.0], [tJem + 0.2, 640, 960, 1.06], [tPlant, 700, 965, 1.14, 0.4]] };
const setze = (g, c) => g.setAttribute('transform', `translate(${(540 - c.cx * c.z).toFixed(2)},${(950 - c.cy * c.z).toFixed(2)}) scale(${c.z.toFixed(5)})`);

// ---------- Töne
const SOUNDS = [], ton = (t, art, g = 0.6) => SOUNDS.push([+Math.max(0, t).toFixed(3), art, g]);
ton(0.05, 'pop', 0.45); ton(tDez, 'swipe', 0.4); for (let i = 0; i < 6; i++) ton(tArb + 0.1 * i, 'tick', 0.3); ton(tFei - 0.1, 'whoosh', 0.5); ton(tFei + 0.05, 'cut', 0.8); ton(tFei + 0.2, 'thud', 0.7);
ton(tB - 0.12, 'whoosh', 0.6); for (let i = 0; i < 3; i++) ton(tB + 0.3 + 0.2 * i, 'swipe', 0.4); ton(tAnd + 0.1, 'pop', 0.5); ton(tSo, 'whoosh', 0.45); ton(tIG + 0.1, 'ding', 0.55);
ton(tC - 0.12, 'whoosh', 0.6); ton(tC + 0.4, 'thud', 0.55); ton(tSil + 0.35, 'thud', 0.55); ton(tWerk, 'pop', 0.5); ton(tWerk + 0.18, 'pop', 0.5); ton(tWerk + 0.35, 'thud', 0.75);
ton(tD - 0.12, 'whoosh', 0.6); ton(t25 + 0.05, 'ding', 0.5); ton(t26 + 0.05, 'ding', 0.5); ton(tNeu - 0.3, 'swipe', 0.45); ton(tNeu + 0.1, 'hit', 0.6); ton(tNeu + 0.2, 'ding', 0.5);
ton(tE - 0.12, 'whoosh', 0.6); ton(tTarif + 0.05, 'swipe', 0.5); ton(tTarif + 0.45, 'pop', 0.5); for (let i = 0; i < 8; i++) ton(tHalb + 0.08 * i, 'tick', 0.3); ton(tHalb + 0.7, 'ding', 0.5);
ton(tG - 0.12, 'whoosh', 0.6); ton(tNRW, 'pop', 0.45); for (let i = 0; i < 10; i++) ton(t13 - 0.45 + 0.05 * i, 'tick', 0.3); ton(t13 + 0.1, 'ding', 0.6); ton(tUhr + 0.35, 'whoosh', 0.5);
ton(tH - 0.12, 'whoosh', 0.6); for (let i = 0; i < 5; i++) ton(tJahre + 0.12 * i, 'pop', 0.4); ton(tVorb + 0.1, 'swipe', 0.4); ton(tAnsp - 0.1, 'whoosh', 0.5); ton(tAnsp + 0.05, 'thud', 0.85);
ton(tI - 0.12, 'whoosh', 0.6); ton(tNirg, 'swipe', 0.4); ton(tDann, 'pop', 0.45); ton(tUrl + 0.05, 'thud', 0.7); ton(tUrl + 0.25, 'ding', 0.45);
ton(tL - 0.12, 'whoosh', 0.6); ton(tL + 0.3, 'swipe', 0.5); ton(tJem + 0.55, 'pop', 0.55); ton(tPlant + 0.1, 'ding', 0.45); ton(tJ - 0.12, 'whoosh', 0.6);
window.__ffSchnitte = [tDez, tArb, tFei, tB, tAnd, tSo, tIG, tC, tSil, tWerk, tD, t25, t26, tNeu, tE, tTarif, tHalb, tG, tNRW, t13, tUhr + 0.35, tH, tJahre, tVorb, tAnsp, tI, tNirg, tDann, tUrl, tL, tJem + 0.2, tPlant, tJ];

// ---------- Bausteine
const HAKEN = 'M-40 2 L-12 30 L44 -30', R0 = { x: -800, width: 2700 };
function hinter(p, defs, id, stops, boden, bodenY = 1240) { S('rect', { ...R0, y: -400, height: 2800, fill: verlauf(defs, id, stops) }, p); S('rect', { ...R0, y: -400, height: 2800, fill: 'url(#fl-punkte)' }, p); if (boden) S('rect', { ...R0, y: bodenY, height: 1000, fill: boden }, p); }
function strahlen(p, n = 12, o = 0.05) { const g = S('g', {}, p); for (let i = 0; i < n; i++) S('path', { d: 'M0 0 L-80 -1600 L80 -1600 Z', fill: '#fff', opacity: o, transform: `rotate(${(i * 360) / n})` }, g); return g; }
function schildH(p, r, farbe = F.gruen) { const g = S('g', {}, p); S('circle', { r: r * 1.1, cx: 6, cy: 8, fill: '#000', opacity: 0.25 }, g); S('circle', { r, fill: farbe, stroke: '#fff', 'stroke-width': r * 0.11 }, g); S('path', { d: HAKEN, fill: 'none', stroke: '#fff', 'stroke-width': 18, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', transform: `scale(${r / 72})` }, g); return g; }
function kreuz(p) { const g = S('g', { stroke: F.rot, 'stroke-width': 34, 'stroke-linecap': 'round' }, p), a = S('line', {}, g), b = S('line', {}, g), L = (l, x1, y1, x2, y2) => { l.setAttribute('x1', x1); l.setAttribute('y1', y1); l.setAttribute('x2', x2); l.setAttribute('y2', y2); };
  return (t, t0, x, y, s) => { const k1 = eo3(pr(t, t0, 0.14)), k2 = eo3(pr(t, t0 + 0.11, 0.14)); zeig(a, k1 > 0); zeig(b, k2 > 0); L(a, x - s, y - s, x - s + 2 * s * k1, y - s + 2 * s * k1); L(b, x + s, y - s, x + s - 2 * s * k2, y - s + 2 * s * k2); }; }
function feuerwerk(p, { x, y, farbe, n = 26, seed = 1, r = 230 }) { const g = S('g', { 'stroke-linecap': 'round' }, p), rk = S('line', { stroke: farbe, 'stroke-width': 8 }, g), gl = S('circle', { cx: x, cy: y, fill: farbe }, g), rnd = mulberry32(seed), P = []; for (let i = 0; i < n; i++) P.push({ e: S('line', { stroke: i % 3 ? farbe : '#fff8dc', 'stroke-width': (6 + 5 * rnd()).toFixed(1) }, g), a: (i / n) * 6.283 + rnd() * 0.2, v: r * (0.6 + 0.5 * rnd()) });
  return (t, t0, d = 1.2) => { const u = t - t0; zeig(g, u > -0.4 && u < d); if (u <= -0.4 || u >= d) return; zeig(rk, u < 0); const s = (u + 0.4) / 0.4; if (u < 0) { const yy = lerp(1230, y, eo3(s)); rk.setAttribute('x1', x); rk.setAttribute('x2', x); rk.setAttribute('y1', yy.toFixed(1)); rk.setAttribute('y2', (yy + 70 * (1 - s) + 12).toFixed(1)); }
    op(gl, u < 0 ? 0 : 0.35 * (1 - clamp(u / 0.35))); gl.setAttribute('r', (60 + 420 * Math.max(0, u)).toFixed(1)); const k = eo3(clamp(u / d)), k2 = eo3(clamp((u - 0.1) / d)); for (const q of P) { zeig(q.e, u > 0); if (u <= 0) continue; const f = 110 * u * u, f2 = 110 * Math.max(0, u - 0.1) ** 2; q.e.setAttribute('x1', (x + Math.cos(q.a) * q.v * k).toFixed(1)); q.e.setAttribute('y1', (y + Math.sin(q.a) * q.v * k + f).toFixed(1)); q.e.setAttribute('x2', (x + Math.cos(q.a) * q.v * k2).toFixed(1)); q.e.setAttribute('y2', (y + Math.sin(q.a) * q.v * k2 + f2).toFixed(1)); q.e.setAttribute('opacity', (1 - Math.pow(u / d, 2.5)).toFixed(3)); } }; }
function buero(p, defs, id) { hinter(p, defs, id, [[0, '#0a1424'], [0.55, '#1b2d4f'], [1, '#2c4a78']], '#5a3a28', 1262); for (let i = 0; i < 16; i++) S('rect', { x: -600 + i * 160, y: 1262, width: 150, height: 600, fill: i % 2 ? '#6a4630' : '#5e3e2a' }, p); S('rect', { x: -800, y: 1250, width: 2700, height: 16, fill: '#3a2618' }, p); }
// kleine Jahres-Kachel ohne Text (Kalender-Symbol), Ursprung = Mitte
function kachel(p, kopf = '#e0382c') { const g = S('g', {}, p); S('rect', { x: -56, y: -56, width: 120, height: 124, rx: 16, fill: '#000', opacity: 0.25 }, g); S('rect', { x: -60, y: -60, width: 120, height: 120, rx: 16, fill: '#fbf8f0' }, g); S('path', { d: 'M-60 -44 Q-60 -60 -44 -60 L44 -60 Q60 -60 60 -44 L60 -26 L-60 -26 Z', fill: kopf }, g); for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) S('rect', { x: -40 + i * 30, y: -10 + j * 28, width: 20, height: 18, rx: 4, fill: '#c9c3b0' }, g); return g; }
const DRIN = { hut: 'haar', schal: false, hand: '#e8b48c' };
const ICH = { ...DRIN, mantel: '#2f6fd0', haar: '#4a2c1c' };

async function build() {
  const { svg, defs } = buehne2d({});
  const Sz = {}, c = { Sz }, neu = (n) => (Sz[n] = S('g', {}, svg));

  // A – Startbild: Büro am Heiligabend
  const A = neu('A'); buero(A, defs, 'ah'); c.feA = fenster(A, { b: 380, h: 400 }); tf(c.feA.g, 260, 820); c.snA = schnee(c.feA.innen, { n: 40, x0: -190, y0: -200, w: 380, h: 400, seed: 4, r: [3, 7] });
  c.kaA = kalenderblatt(A, { kopf: '#e0382c' }); c.kaA.blatt('24', '24', 0); c.krA = kreuz(A);
  c.baA = baum(A); c.mA = mensch(A, ICH); c.tiA = schreibtisch(A); c.fuA = funken(A, { n: 30, seed: 6, farben: [F.rot, '#ffffff', F.gelb] });

  // B – Was gilt für dich? drei Regel-Zettel
  const B = neu('B'); hinter(B, defs, 'bh', [[0, '#12061f'], [0.55, '#35195c'], [1, '#6a3fa0']], '#241040', 1236); c.stB = strahlen(B, 12, 0.045);
  c.zeB = [['#2f9e8f', '?'], ['#e0382c', '?'], ['#3f8cff', '?']].map(([k, z]) => regelzettel(B, { kopf: k, z })); c.luB = lupe(B, 120); c.fuB = funken(B, { n: 26, seed: 3 });

  // C – Heiligabend und Silvester: Werktage
  const C = neu('C'); hinter(C, defs, 'ch', [[0, '#050b22'], [0.6, '#14265c'], [1, '#3a59a8']], '#1a2a50', 1236); c.stC = strahlen(C, 12, 0.04);
  c.kaC = [kalenderblatt(C, { kopf: '#6a7a94' }), kalenderblatt(C, { kopf: '#6a7a94' })]; c.kaC[0].blatt('24', '24', 0); c.kaC[1].blatt('31', '31', 0); c.taC = [aktentasche(C), aktentasche(C)]; c.fuC = funken(C, { n: 26, seed: 9 });

  // D – gesetzlich frei: 25, 26, 1
  const D = neu('D'); hinter(D, defs, 'dh', [[0, '#1d0707'], [0.55, '#5a1a1a'], [1, '#a83a2a']], '#3a0f0f', 1236); c.stD = strahlen(D, 14, 0.045);
  c.kaD = ['25', '26', '1'].map((z) => { const k = kalenderblatt(D, { kopf: '#e0382c' }); k.blatt(z, z, 0); return k; }); c.okD = [0, 1, 2].map(() => schildH(D, 60));
  c.fwD = [feuerwerk(D, { x: 780, y: 760, farbe: F.gelb, seed: 3, r: 180 }), feuerwerk(D, { x: 300, y: 780, farbe: '#7dffbd', seed: 5, r: 150 })];

  // E – Tarifvertrag: oft halber Tag frei
  const E = neu('E'); hinter(E, defs, 'eh', [[0, '#04170f'], [0.55, '#0c3f2b'], [1, '#1f7a52']], '#072a1c', 1236); c.stE = strahlen(E, 12, 0.045);
  c.zeE = regelzettel(E, { kopf: '#2f9e8f', z: '½' }); c.uhE = wanduhr(E, 190); c.fuE = funken(E, { n: 30, seed: 41, farben: ['#7dffbd', '#ffffff', F.gelb] });

  // G – Metall NRW: Schluss um 13 Uhr
  const G = neu('G'); buero(G, defs, 'gh'); c.uhG = wanduhr(G, 230); c.tuG = tuer(G, { farbe: '#24408a', dunkel: '#1a2f66', licht: '#ffdf9a' }); tf(c.tuG.g, 860, 1262, 1.0);
  c.mG = mensch(G, ICH); c.fuG = funken(G, { n: 30, seed: 12 });

  // H – Chef gab jahrelang frei
  const H = neu('H'); hinter(H, defs, 'hh', [[0, '#0a0a14'], [0.55, '#2a1430'], [1, '#6a2338']], '#2a0f1c', 1236); c.stH = strahlen(H, 14, 0.04);
  c.chH = mensch(H, { ...DRIN, mantel: '#3b3f4f', haar: '#8d98aa' }); c.kcH = [0, 1, 2, 3, 4].map(() => kachel(H)); c.okH = [0, 1, 2, 3, 4].map(() => schildH(H, 30)); c.fuH = funken(H, { n: 30, seed: 22 });

  // I – nichts geregelt: nur Urlaub
  const I = neu('I'); hinter(I, defs, 'ih', [[0, '#1d0a05'], [0.55, '#5c2410'], [1, '#b0521f']], '#3a1608', 1236); c.stI = strahlen(I, 14, 0.045);
  c.zeI = regelzettel(I, { kopf: '#8d98aa', z: '?' }); c.luI = lupe(I, 110); c.koI = koffer(I); c.fuI = funken(I, { n: 30, seed: 17 });

  // L – Bitte
  const L = neu('L'); S('rect', { ...R0, y: -400, height: 2800, fill: F.marke }, L); S('rect', { ...R0, y: -400, height: 2800, fill: 'url(#fl-punkte)' }, L); S('rect', { ...R0, y: 1250, height: 1000, fill: '#123f7c' }, L);
  c.haL = handyVorn(L, { bild: '#4d140e', bild2: '#7a2a1c' }); c.plL = S('g', {}, c.haL.schirm); S('circle', { r: 58, fill: F.gelb }, c.plL); S('path', { d: 'M-18 -28 L32 0 L-18 28 Z', fill: F.tinte }, c.plL);
  c.mL = mensch(L, { ...DRIN, mantel: '#7a4fc0', haar: '#d98a3c' }); c.baL = baum(L, { seed: 4 });
  c.flg = S('g', {}, L); S('path', { d: 'M-90 -10 L100 -46 L-34 30 Z', fill: '#fff' }, c.flg); S('path', { d: 'M-34 30 L100 -46 L-20 66 Z', fill: '#c9d6ea' }, c.flg); S('path', { d: 'M-34 30 L-20 66 L4 38 Z', fill: '#93a6c4' }, c.flg); c.fuL = funken(L, { n: 24, seed: 14 });

  c.fl = flut(svg); c.blitz = S('rect', { width: 1080, height: 1920, fill: '#fff8e0', opacity: 0 }, svg);

  // ---------- Text (HTML)
  const st = document.createElement('style'); st.textContent = '.ro .l { margin-bottom: 18px; } .ro .v.m { font-size: 116px; line-height: 130px; } .ro .l, .ro .z { text-shadow: 0 2px 10px rgba(0,0,0,.6); }'; document.head.appendChild(st);
  const ov = (c.ov = new Overlay(DATA, { chip: 'Kleingedruckt', folge: 27 }));
  const kopf = 'AM 24. DEZEMBER<br><span class="y">ARBEITEN?</span>', hl = (html, tIn, tOut, px = 0) => { const b = ov.block({ cls: 'hl s', html, top: 335, tIn, tOut }); if (px) b.el.style.fontSize = px + 'px'; return b; }, ro = (l, v, z, tIn, tOut) => ov.block({ cls: 'ro', top: 335, tIn, tOut, html: `<div class="l">${l}</div><div class="v m">${v}</div><div class="z">${z}</div>` });
  const stp = (text, kind, tIn, tOut, px, rot = -6, top = 365) => { ov.stamp({ text, kind, top, tIn, tOut, rot }).el.style.fontSize = px + 'px'; };
  hl(kopf, -1, tB - 0.12); hl(kopf, tJ + 0.25, 99); stp('KEIN FEIERTAG', 'rot', tFei + 0.1, tB - 0.12, 76, -5, 990);
  hl('WENN NICHTS<br><span class="y">ANDERES GILT</span>', tB + 0.15, tSo - 0.05); hl('LAUT<br><span class="y">IG METALL</span>', tSo + 0.1, tC - 0.12);
  hl('HEILIGABEND<br><span class="y">UND SILVESTER</span>', tC + 0.15, tWerk + 0.2, 92); stp('NORMALE WERKTAGE', 'gelb', tWerk + 0.35, tD - 0.12, 70, -4, 420);
  hl('GESETZLICH FREI:<br><span class="y">25. · 26. · 1. JANUAR</span>', tD + 0.15, tE - 0.12, 84);
  hl('ABER: VIELE<br><span class="y">TARIFVERTRÄGE</span>', tE + 0.15, tHalb - 0.05, 92); hl('OFT EIN<br><span class="y">HALBER TAG FREI</span>', tHalb + 0.05, tG - 0.12, 92);
  ro('METALLINDUSTRIE NRW', '<span class="y">BIS 13 UHR</span>', 'AM 24. DEZEMBER', tG + 0.15, tH - 0.12);
  hl('JAHRELANG FREI<br><span class="y">OHNE VORBEHALT?</span>', tH + 0.15, tAnsp - 0.05, 88); stp('ANSPRUCH MÖGLICH', 'gruen', tAnsp + 0.1, tI - 0.12, 72, -5, 420);
  hl('NICHTS<br><span class="y">GEREGELT?</span>', tI + 0.15, tDann - 0.05); hl('DANN NUR<br><span class="y">MIT URLAUB</span>', tDann + 0.05, tL - 0.12);
  hl('SCHICK DAS<br><span class="y">WEITER</span>', tL + 0.15, tJ - 0.12);
  c.sounds = SOUNDS; return c;
}

function frame(t, c) {
  const s = szene(t), tau = t >= tJ ? t - DUR : t; for (const n in c.Sz) zeig(c.Sz[n], n === s);
  let blk = 0; { const k = kam(K[s], s === 'A' ? tau : t); setze(c.Sz[s], { ...k, z: k.z * (1 + 0.006 * Math.sin(t * 0.8)) }); }

  if (s === 'A') { c.snA.update(t); c.baA.update(t); tf(c.baA.g, 900, 1262, 1.05); c.kaA.set(700, 760, 0.62, 3 * Math.sin(t * 1.3));
    c.mA.set({ x: 500, y: 1262, s: 1.25, blick: 1, kopf: 4 * Math.sin(t * 2.3), arm: [110 + 8 * Math.sin(t * 17), -215], arm2: [60, -212 + 6 * Math.sin(t * 15)] }); c.tiA.set(560, 1262, 0.85); c.tiA.update(t, 1);
    c.krA(tau, tFei, 712, 800, 120); if (t >= tFei && t < tB) blk = 0.22 * (1 - pr(t, tFei, 0.18)); c.fuA.update(tau, tFei + 0.05, 712, 800, 1.5, 0.8); }
  if (s === 'B') { tf(c.stB, 540, 950, 1, t * 10);
    c.zeB.forEach((z, i) => { const k = back(pr(t, tB + 0.25 + 0.2 * i, 0.45), 1.2); zeig(z, k > 0); tf(z, lerp(540, 230 + 310 * i, eo3(clamp(k))), 980 - 30 * puls(t, tAnd + 0.1 + 0.15 * i, 0.4) + (i === 1 ? -30 : 20), Math.max(0.001, k) * 0.9, (i - 1) * 9 + 2 * Math.sin(t * 2 + i)); });
    const lk = eio(pr(t, tIG - 0.2, 1.4)); zeig(c.luB, t > tIG - 0.3); tf(c.luB, lerp(150, 950, lk), 1060 + 40 * Math.sin(lk * 6.3), 1, -10); c.fuB.update(t, tIG + 0.1, 540, 900, 1.6, 0.8); }
  if (s === 'C') { tf(c.stC, 540, 950, 1, t * 8);
    [tC, tSil].forEach((t0, i) => { const k = clamp(pr(t, t0 - 0.05, 0.4)), y = lerp(-300, 1000, k * k), auf = t > t0 + 0.35 ? 10 * Math.sin((t - t0 - 0.35) * 18) * Math.exp(-(t - t0 - 0.35) * 6) : 0; c.kaC[i].set(300 + 480 * i, Math.min(1000, y) - auf, 0.8, (i ? 5 : -5)); });
    c.taC.forEach((g, i) => { const k = back(pr(t, tWerk + 0.18 * i, 0.35), 1.6); zeig(g, k > 0); tf(g, 300 + 480 * i, 820, Math.max(0.001, k) * 0.8, 0); }); c.fuC.update(t, tWerk + 0.35, 540, 900, 2, 0.8); if (t >= tWerk + 0.35) blk = 0.18 * (1 - pr(t, tWerk + 0.35, 0.18)); }
  if (s === 'D') { tf(c.stD, 540, 950, 1, t * 10);
    c.kaD.forEach((k, i) => { const e = back(pr(t, tD + 0.1 + 0.15 * i, 0.45), 1.2); k.set(lerp(540, 220 + 320 * i, eo3(clamp(e))), 1010 - 40 * puls(t, [t25, t26, tNeu][i], 0.4), Math.max(0.001, e) * 0.62, (i - 1) * 6); });
    c.okD.forEach((o, i) => { const tt = [t25, t26, tNeu][i] + 0.05, k = back(pr(t, tt, 0.3), 2); zeig(o, k > 0); tf(o, 300 + 320 * i, 880, Math.max(0.001, k)); });
    c.fwD[0](t, tNeu + 0.1, 1.3); c.fwD[1](t, tNeu + 0.35, 1.3); }
  if (s === 'E') { tf(c.stE, 540, 950, 1, -t * 10); const e = back(pr(t, tTarif - 0.1, 0.45), 1.1); tf(c.zeE, lerp(-400, 300, e), 1030, 1.2, lerp(-20, -6, e) + 2 * Math.sin(t * 2));
    const u = back(pr(t, tTarif + 0.4, 0.4), 1.4); zeig(c.uhE.g, u > 0); c.uhE.set(760, 930, Math.max(0.001, u) * 1.0); const h = eio(pr(t, tHalb, 0.7)); c.uhE.feld(0, 6, h); c.uhE.zeit(6 * h, (360 * h) % 60); c.fuE.update(t, tHalb + 0.7, 760, 930, 1.6, 0.8); }
  if (s === 'G') { const zk = eio(pr(t, t13 - 0.45, 0.55)), hh = lerp(8, 13, zk); c.uhG.set(540, 840, 0.85 + 0.05 * puls(t, t13 + 0.1, 0.4)); c.uhG.zeit(hh, (hh % 1) * 60); c.uhG.feld(0, 1, eo3(pr(t, t13 + 0.05, 0.3)));
    const gk = eio(pr(t, tUhr + 0.35, 1.3)), x = lerp(300, 880, gk); c.tuG.auf(eo3(pr(t, tUhr + 0.2, 0.4)) * 0.9); c.mG.set({ x, y: 1262, s: 1.0, blick: 1, ph: x / 40, gang: gk > 0 && gk < 1 ? 1 : 0, kopf: 3 * Math.sin(t * 2), arm: gk > 0 ? null : [60, -330 + 20 * Math.sin(t * 3)] }); op(c.mG.g, 1 - pr(gk, 0.85, 0.15));
    c.fuG.update(t, t13 + 0.1, 540, 840, 1.5, 0.8); }
  if (s === 'H') { tf(c.stH, 540, 950, 1, t * 10); const ein = eo3(pr(t, tH - 0.05, 0.45)); c.chH.set({ x: lerp(-100, 190, ein), y: 1262, s: 1.1, blick: 1, kopf: 3 * Math.sin(t * 2), arm: t > tJahre ? [80, -370] : [50, -180], arm2: [60, -170] });
    c.kcH.forEach((g, i) => { const t0 = tJahre + 0.12 * i, k = back(pr(t, t0, 0.35), 1.6); zeig(g, k > 0); const x = 400 + 150 * (i % 3) + (i > 2 ? 75 : 0), y = i > 2 ? 1060 : 900; tf(g, x, y - 20 * puls(t, tVorb + 0.1 * i, 0.4), Math.max(0.001, k), (i - 2) * 4);
      const o = back(pr(t, t0 + 0.25, 0.25), 2); zeig(c.okH[i], o > 0); tf(c.okH[i], x + 46, y + 44, Math.max(0.001, o)); }); c.fuH.update(t, tAnsp + 0.05, 600, 980, 2, 0.8); if (t >= tAnsp) blk = 0.22 * (1 - pr(t, tAnsp, 0.18)); }
  if (s === 'I') { tf(c.stI, 540, 950, 1, t * 10); const e = back(pr(t, tI - 0.05, 0.4), 1.1), weg = eio(pr(t, tUrl - 0.1, 0.4)); tf(c.zeI, lerp(540, 240, weg), 1040, lerp(1.4, 0.95, weg) * Math.max(0.001, e), -4 + 2 * Math.sin(t * 2));
    const lk = t - tNirg; zeig(c.luI, lk > -0.2 && weg < 0.5); tf(c.luI, 540 + 160 * Math.sin(lk * 3.2), 1000 + 90 * Math.sin(lk * 4.7), 1, -12);
    const kf = clamp(pr(t, tUrl - 0.05, 0.35)), ky = lerp(-300, 1236, kf * kf), au = t > tUrl + 0.3 ? 12 * Math.sin((t - tUrl - 0.3) * 18) * Math.exp(-(t - tUrl - 0.3) * 6) : 0; zeig(c.koI, kf > 0); tf(c.koI, 700, Math.min(1236, ky) - au, 1.05, 3); c.fuI.update(t, tUrl + 0.3, 700, 1236, 2, 0.8); }
  if (s === 'L') { const hk = eo3(pr(t, tL - 0.1, 0.4)); c.haL.set(lerp(-220, 300, hk), 900, 0.74, lerp(-14, -5, hk)); tf(c.plL, 0, 0, 1 + 0.14 * puls(t, tL + 0.2, 0.35)); c.baL.update(t); tf(c.baL.g, 920, 1252, 0.8);
    const tz = tJem + 0.5, fk = clamp((t - tL - 0.3) / (tz - tL - 0.3)), e = eio(fk); c.mL.set({ x: 720, y: 1256, s: 1.0, blick: 1, kopf: 6 * puls(t, tz, 0.5), arm: [70, -170 - 60 * sstep(tPlant - 0.2, tPlant + 0.2, t)], arm2: [60, -160] });
    zeig(c.flg, fk > 0 && fk < 1); tf(c.flg, lerp(320, 740, e), lerp(820, 780, e) - 230 * Math.sin(Math.PI * e), 0.95, lerp(-30, 45, e)); c.fuL.update(t, tz, 740, 780, 1.1, 0.7); }

  c.blitz.setAttribute('opacity', blk.toFixed(3)); zeig(c.blitz, blk > 0.002);
  let fk = 0, ff = FLUTEN[0]; for (const f of FLUTEN) { const k = (t - (f[0] - 0.2)) / 0.4; if (k > 0 && k < 1) { fk = k; ff = f; } }
  c.fl(fk, ff[1], ff[2]); c.ov.update(t, null, KAM2D);
}

boot({ DUR, build, frame });
