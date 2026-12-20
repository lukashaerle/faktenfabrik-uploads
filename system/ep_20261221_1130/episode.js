// EPISODE (STIL FLACH) – Kleingedruckt #26: Mehr als 25 Euro Trinkgeld? Dein DHL-Bote muss ablehnen.
// Fakten (gelesen 21.12.2026): Ökotest (17.12.2026): DHL/Deutsche Post – Trinkgelder und kleine Sachgeschenke bis 25 € erlaubt; Hermes keine einheitliche
//   Regelung (regionale Partnerfirmen); DPD bar und per App, 1/2/4 € oder frei bis höchstens 9,50 €. Paketda (13.10.2025): DHL-Trinkgeld darf nicht an
//   bevorzugte Behandlung geknüpft sein, Sonderabsprachen (z. B. individuelle Zustellzeiten) nur mit Zustimmung einer Führungskraft.
//   Händlerbund/Onlinehändler-News (13.12.2023): kein Gesetz verbietet Geschenke an Zusteller, Firmenrichtlinien können sie begrenzen.
// PLAN (ein Absatz = eine Handlung). Ungerader Tag -> KALTSTART (K8): 0–0,8 s der 50er bekommt das rote Kreuz, Bote hebt die Hand (aus Szene B).
//  1 Hook      A  Haustür im Schnee, Bote mit Paket; Hand fächert Scheine auf: 5, 10, 20 … und ein 50er.
//  2 Ablehnen  B  Nah: Bote hebt die Hand, der 50er bekommt ein rotes Kreuz, Stempel.
//  3 Ökotest   C  Gesetzbuch fällt ein und wird durchgestrichen · R  Regel-Zettel „25“ fliegt ein, Haken.
//  4 Hermes    D  Messuhr ohne feste Marke, Zeiger pendelt · W  drei Lieferwagen fahren ein, jeder mit eigenem „?“.
//  5 DPD       E  Handy mit Knöpfen 1 · 2 · 4, Regler läuft bis 9,50, Münzen fallen.
//  6 Aber      K  Schein an Wecker gekettet, Schere trennt die Kette.
//  7 Chef      G  Wecker + Schein, Chef tritt dazu, grünes Schild erst nach seinem Ok.
//  8 Kein Ges. H  Gesetzbuch zu, drei Regel-Zettel 25 / ? / 9,50 fächern auf.
//  9 Bitte     L  Papierflieger vom Handy zum Freund an der Tür.
// 10 Loop      A  (tau = t − DUR).
import { boot } from '../stil3d/core/boot.js';
import { Overlay } from '../stil3d/core/overlay.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { clamp, lerp, pr, sstep, eo3, eio, back } from '../stil3d/core/util.js';
import { S, F, buehne2d, KAM2D, schnee, flut } from '../flach/flach.js';
import { puls, zeig, tf, op, verlauf, mensch, funken } from '../flach/objekte.js';
import { wecker } from '../flach/kueche.js';
import { schein, tuer, messuhr, schere } from '../flach/advent.js';
import { handyVorn } from '../flach/handy.js';
import { scheibe } from '../flach/kfz.js';
import { paket, transporter, regelzettel, kette, gesetzbuch } from '../flach/paket.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);
// ---------- Zeitplan
const tB = absatz(2) - 0.06, tC = absatz(3) - 0.06, tD = absatz(4) - 0.06, tE = absatz(5) - 0.06, tK = absatz(6) - 0.06, tG = absatz(7) - 0.06, tH = absatz(8) - 0.06, tL = absatz(9) - 0.06, tJ = absatz(10) - 0.05;
const t25 = wt('25'), tTrink = wt('Trinkgeld'), tBote = wt('DHL'), tAbl = wt('ablehnen');
const tLaut = wt('Laut'), tGrenze = wt('Grenze'), tGes = wt('Gesetz'), tR = wt('sondern') - 0.08, tDHL = wt('DHL', 1);
const tHer = wt('Hermes'), tKeine = wt('keine'), tW = wt('Viele') - 0.08, tSub = wt('Subunternehmen'), tReg = wt('Regeln');
const tDPD = wt('DPD'), tApp = wt('App'), tHoe = wt('höchstens'), t50 = wt('50');
const tTr2 = wt('Trinkgeld', 2), tExtra = wt('Extrawünsche'), tKnue = wt('geknüpft');
const tFeste = wt('Feste'), tSchein = wt('Schein'), tChef = wt('Chef'), tErl = wt('erlauben');
const tGes2 = wt('Gesetz', 1), tNicht = wt('nicht', 2), tNur = wt('nur'), tFirma = wt('Firmenregeln');
const tJem = wt('jemandem'), tZu = wt('zustecken');
const GR = [['A', -9], ['B', tB], ['C', tC], ['R', tR], ['D', tD], ['W', tW], ['E', tE], ['K', tK], ['G', tG], ['H', tH], ['L', tL], ['A', tJ]];
const szene = (t) => { let s = 'A'; for (const [n, a] of GR) if (t >= a) s = n; return s; };
const FLUTEN = [[tB, '#8a2f2f', F.gelb], [tC, '#5b2a86', F.gelb], [tR, '#1f7a52', F.gelb], [tD, '#0f6a86', F.gelb], [tW, '#24408a', F.gelb], [tE, '#a8461f', F.gelb], [tK, '#6a2338', F.gelb], [tG, '#1f6b3c', F.gelb], [tH, '#3b1d63', F.gelb], [tL, F.marke, F.gelb], [tJ, '#0f4a5c', F.gelb]];

// ---------- Kamera: [t, cx, cy, z, dauer] – Weltpunkt (cx, cy) liegt bei (540, 950)
function kam(keys, t) { let c = { cx: keys[0][1], cy: keys[0][2], z: keys[0][3] };
  for (let i = 1; i < keys.length; i++) { const [k0, cx, cy, z, d = 0.45] = keys[i], k = sstep(k0 - 0.04, k0 + d, t); if (k <= 0) break; c = { cx: lerp(c.cx, cx, k), cy: lerp(c.cy, cy, k), z: Math.exp(lerp(Math.log(c.z), Math.log(z), k)) }; } return c; }
const K = {
  A: [[-9, 560, 940, 1.1], [t25, 560, 950, 1.15, 0.4], [tTrink, 540, 945, 1.2, 0.35]],
  B: [[0, 540, 950, 1.0], [tBote, 560, 930, 1.06], [tAbl, 540, 950, 1.12, 0.3]],
  C: [[0, 540, 950, 1.0], [tGrenze, 540, 940, 1.08], [tGes, 540, 950, 1.14, 0.3]],
  R: [[0, 540, 950, 0.96], [tDHL, 540, 950, 1.08, 0.35]],
  D: [[0, 540, 950, 1.0], [tKeine, 540, 980, 1.1, 0.4]],
  W: [[0, 440, 960, 1.0], [tSub, 540, 960, 1.0, 0.6], [tReg, 600, 980, 1.06, 0.5]],
  E: [[0, 540, 950, 1.0], [tApp, 540, 960, 1.04], [tHoe, 540, 990, 1.08, 0.35]],
  K: [[0, 540, 950, 0.96], [tExtra, 540, 950, 1.02], [tKnue, 540, 960, 1.06, 0.25]],
  G: [[0, 440, 950, 1.0], [tSchein, 500, 950, 1.06], [tChef, 640, 950, 1.0, 0.4], [tErl, 640, 950, 1.08, 0.4]],
  H: [[0, 540, 950, 1.0], [tNicht, 540, 950, 1.08, 0.3], [tFirma, 540, 960, 1.0, 0.4]],
  L: [[0, 540, 960, 1.0], [tJem + 0.2, 640, 960, 1.06], [tZu, 700, 965, 1.14, 0.4]] };
const setze = (g, c) => g.setAttribute('transform', `translate(${(540 - c.cx * c.z).toFixed(2)},${(950 - c.cy * c.z).toFixed(2)}) scale(${c.z.toFixed(5)})`);

// ---------- Töne
const SOUNDS = [], ton = (t, art, g = 0.6) => SOUNDS.push([+Math.max(0, t).toFixed(3), art, g]);
ton(0.16, 'swipe', 0.5); ton(0.5, 'hit', 0.5);                       // Kaltstart
for (let i = 0; i < 3; i++) ton(t25 - 0.1 + 0.28 * i, 'swipe', 0.35); ton(tTrink + 0.05, 'pop', 0.55); ton(tTrink + 0.2, 'ding', 0.45);
ton(tB - 0.12, 'whoosh', 0.6); ton(tBote, 'pop', 0.45); ton(tAbl - 0.1, 'whoosh', 0.6); ton(tAbl + 0.05, 'thud', 0.85); ton(tAbl + 0.2, 'hit', 0.5);
ton(tC - 0.12, 'whoosh', 0.6); ton(tLaut + 0.2, 'thud', 0.6); ton(tGrenze, 'swipe', 0.4); ton(tGes + 0.05, 'cut', 0.7); ton(tGes + 0.2, 'hit', 0.45);
ton(tR - 0.04, 'whoosh', 0.6); ton(tR + 0.35, 'pop', 0.5); ton(tDHL + 0.05, 'ding', 0.6); ton(tDHL + 0.15, 'pop', 0.45);
ton(tD - 0.12, 'whoosh', 0.6); ton(tHer, 'pop', 0.5); for (let i = 0; i < 6; i++) ton(tKeine + 0.15 * i, 'tick', 0.34); ton(tW - 0.04, 'whoosh', 0.6); for (let i = 0; i < 3; i++) ton(tW + 0.35 + 0.45 * i, 'swipe', 0.4); for (let i = 0; i < 3; i++) ton(tReg + 0.2 * i, 'pop', 0.45);
ton(tE - 0.12, 'whoosh', 0.6); ton(tDPD + 0.1, 'swipe', 0.4); for (let i = 0; i < 3; i++) ton(tApp + 0.1 + 0.18 * i, 'pop', 0.45); for (let i = 0; i < 10; i++) ton(tHoe + 0.1 + 0.1 * i, 'tick', 0.36); ton(t50 + 0.05, 'ding', 0.6); for (let i = 0; i < 4; i++) ton(t50 + 0.2 + 0.12 * i, 'pop', 0.32);
ton(tK - 0.12, 'whoosh', 0.6); ton(tTr2, 'swipe', 0.4); ton(tExtra, 'pop', 0.45); ton(tKnue + 0.1, 'cut', 0.9); ton(tKnue + 0.3, 'thud', 0.5);
ton(tG - 0.12, 'whoosh', 0.6); ton(tFeste + 0.15, 'pop', 0.5); for (let i = 0; i < 5; i++) ton(tFeste + 0.4 + 0.14 * i, 'tick', 0.32); ton(tSchein, 'swipe', 0.45); ton(tChef - 0.1, 'whoosh', 0.55); ton(tErl + 0.1, 'thud', 0.8); ton(tErl + 0.15, 'ding', 0.45);
ton(tH - 0.12, 'whoosh', 0.6); ton(tGes2 + 0.1, 'thud', 0.6); ton(tNicht + 0.05, 'cut', 0.7); for (let i = 0; i < 3; i++) ton(tNur + 0.05 + 0.18 * i, 'swipe', 0.4); ton(tFirma + 0.3, 'pop', 0.5);
ton(tL - 0.12, 'whoosh', 0.6); ton(tL + 0.3, 'swipe', 0.5); ton(tJem + 0.55, 'pop', 0.55); ton(tZu + 0.1, 'ding', 0.45); ton(tJ - 0.12, 'whoosh', 0.6);
const KALT = 0.8, KALT_AB = tAbl + 0.22;
window.__ffSchnitte = [KALT, t25, tTrink, tB, tBote, tAbl, tC, tGrenze, tGes, tR, tDHL, tD, tKeine, tW, tSub, tReg, tE, tApp, tHoe, tK, tExtra, tKnue, tG, tSchein, tChef, tH, tNicht, tFirma, tL, tJem + 0.2, tZu, tJ];

// ---------- Bausteine
const HAKEN = 'M-40 2 L-12 30 L44 -30', R0 = { x: -800, width: 2700 }, ZI = { 'font-family': 'FF Inter Display', 'font-weight': 900, 'text-anchor': 'middle' };
function hinter(p, defs, id, stops, boden, bodenY = 1240) { S('rect', { ...R0, y: -400, height: 2800, fill: verlauf(defs, id, stops) }, p); S('rect', { ...R0, y: -400, height: 2800, fill: 'url(#fl-punkte)' }, p); if (boden) S('rect', { ...R0, y: bodenY, height: 1000, fill: boden }, p); }
function strahlen(p, n = 12, o = 0.05) { const g = S('g', {}, p); for (let i = 0; i < n; i++) S('path', { d: 'M0 0 L-80 -1600 L80 -1600 Z', fill: '#fff', opacity: o, transform: `rotate(${(i * 360) / n})` }, g); return g; }
function schildH(p, r, farbe = F.gruen) { const g = S('g', {}, p); S('circle', { r: r * 1.1, cx: 6, cy: 8, fill: '#000', opacity: 0.25 }, g); S('circle', { r, fill: farbe, stroke: '#fff', 'stroke-width': r * 0.11 }, g); S('path', { d: HAKEN, fill: 'none', stroke: '#fff', 'stroke-width': 18, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', transform: `scale(${r / 72})` }, g); return g; }
function kreuz(p) { const g = S('g', { stroke: F.rot, 'stroke-width': 34, 'stroke-linecap': 'round' }, p), a = S('line', {}, g), b = S('line', {}, g), L = (l, x1, y1, x2, y2) => { l.setAttribute('x1', x1); l.setAttribute('y1', y1); l.setAttribute('x2', x2); l.setAttribute('y2', y2); };
  return (t, t0, x, y, s) => { const k1 = eo3(pr(t, t0, 0.14)), k2 = eo3(pr(t, t0 + 0.11, 0.14)); zeig(a, k1 > 0); zeig(b, k2 > 0); L(a, x - s, y - s, x - s + 2 * s * k1, y - s + 2 * s * k1); L(b, x + s, y - s, x + s - 2 * s * k2, y - s + 2 * s * k2); }; }
function hauswand(p, defs, id) { hinter(p, defs, id, [[0, '#04161f'], [0.5, '#0d3c4d'], [1, '#1b6577']], '#dfe9f5', 1262); S('rect', { x: -400, y: 560, width: 1900, height: 700, fill: '#a8553a' }, p); for (let j = 0; j < 12; j++) for (let i = 0; i < 14; i++) S('rect', { x: -400 + i * 140 + (j % 2) * 70, y: 566 + j * 58, width: 132, height: 50, rx: 4, fill: '#b8613f', opacity: 0.55 }, p); S('rect', { x: -400, y: 1236, width: 1900, height: 30, fill: '#8d98aa' }, p); }
const SCHEINE = [['5', '#c9b38a', '#8f7650', '#f3ead8'], ['10', '#e07a6a', '#a8473a', '#fbe3dd'], ['20', '#6a9be0', '#3a63a8', '#dde9fb'], ['50', '#e0a92e', '#a8741c', '#fbefd2']];
const BOTE = { mantel: '#2f9e8f', akzent: '#f5f2e9', schal: false };
const DRIN = { hut: 'haar', schal: false, hand: '#e8b48c' };

async function build() {
  const { svg, defs } = buehne2d({});
  const Sz = {}, c = { Sz }, neu = (n) => (Sz[n] = S('g', {}, svg));

  // A – Startbild: Haustür, Bote mit Paket, Hand fächert Scheine auf
  const A = neu('A'); hauswand(A, defs, 'ah'); c.snA = schnee(A, { n: 50, x0: -300, y0: 200, w: 1700, h: 1100, seed: 4, r: [3, 7] });
  c.tuA = tuer(A, { farbe: '#24408a', dunkel: '#1a2f66', licht: '#ffdf9a' }); tf(c.tuA.g, 330, 1262, 1.12); c.tuA.auf(0.92);
  c.boA = mensch(A, BOTE); c.paA = paket(A, { b: 230, h: 170 });
  c.arA = S('g', {}, A); S('path', { d: 'M0 0 L700 60', stroke: '#c8442f', 'stroke-width': 70, 'stroke-linecap': 'round' }, c.arA); S('circle', { r: 46, fill: '#e8b48c' }, c.arA);
  c.scA = SCHEINE.map(([z, f, d, h]) => schein(c.arA, { w: 230, h: 116, z, farbe: f, dunkel: d, hell: h })); c.fuA = funken(A, { n: 30, seed: 6 });

  // B – Nah: Bote hebt die Hand, Kreuz über dem 50er
  const B = neu('B'); hinter(B, defs, 'bh', [[0, '#1d0707'], [0.55, '#5a1a1a'], [1, '#a83a2a']], null); c.stB = strahlen(B, 14, 0.045);
  c.boB = mensch(B, BOTE); c.paB = paket(B, { b: 260, h: 190 }); c.scB = schein(B, { w: 380, h: 190, z: '50', farbe: '#e0a92e', dunkel: '#a8741c', hell: '#fbefd2' }); c.krB = kreuz(B); c.fuB = funken(B, { n: 30, seed: 8, farben: [F.rot, '#ffffff', F.gelb] });

  // C – Gesetzbuch fällt ein, wird durchgestrichen
  const C = neu('C'); hinter(C, defs, 'ch', [[0, '#12061f'], [0.55, '#35195c'], [1, '#6a3fa0']], '#241040', 1236); c.stC = strahlen(C, 12, 0.04); c.buC = gesetzbuch(C); c.krC = kreuz(C); c.fuC = funken(C, { n: 24, seed: 3 });

  // R – Regel-Zettel der Firma
  const R = neu('R'); hinter(R, defs, 'rh', [[0, '#04170f'], [0.55, '#0c3f2b'], [1, '#1f7a52']], '#072a1c', 1236); c.stR = strahlen(R, 12, 0.045); c.zeR = regelzettel(R, { kopf: '#2f9e8f', z: '25' }); c.okR = schildH(R, 80); c.fuR = funken(R, { n: 34, seed: 41, farben: ['#7dffbd', '#ffffff', F.gelb] });

  // D – Messuhr ohne feste Marke
  const D = neu('D'); hinter(D, defs, 'dh', [[0, '#03191f'], [0.5, '#0a4d57'], [1, '#22909c']], '#0b3a42', 1236); c.stD = strahlen(D, 12, 0.04); c.muD = messuhr(D, 300); c.paD = paket(D, { b: 200, h: 150 }); c.fraD = S('g', {}, D); S('circle', { r: 70, fill: F.gelb }, c.fraD); S('text', { ...ZI, y: 36, 'font-size': 104, fill: F.tinte }, c.fraD, '?');

  // W – drei Lieferwagen, jeder mit eigener Regel
  const W = neu('W'); hinter(W, defs, 'wh', [[0, '#050b22'], [0.6, '#14265c'], [1, '#3a59a8']], '#2a3550', 1250); c.snW = schnee(W, { n: 50, x0: -400, y0: 300, w: 2000, h: 950, seed: 14, r: [2, 6] }); S('rect', { x: -800, y: 1250, width: 2700, height: 14, fill: '#dfe9f5' }, W); for (let i = 0; i < 12; i++) S('rect', { x: -700 + i * 220, y: 1330, width: 120, height: 14, rx: 7, fill: '#f5f2e9', opacity: 0.6 }, W);
  c.trW = [['#f5f2e9', '#c9c3b0', '#e0382c', F.gelb], ['#ffd8a8', '#d9a87a', '#2f9e8f', '#7dffbd'], ['#cfe2ff', '#9ab4dc', '#8a2be0', '#ff8a5c']].map(([f, d, s, sf]) => transporter(W, { farbe: f, dunkel: d, streifen: s, sf }));

  // E – Handy mit Trinkgeld-Knöpfen
  const E = neu('E'); hinter(E, defs, 'eh', [[0, '#1d0a05'], [0.55, '#5c2410'], [1, '#b0521f']], null); c.stE = strahlen(E, 14, 0.045); c.haE = handyVorn(E, { bild: '#1c2433', bild2: '#26304a' });
  c.knE = [1, 2, 4].map((z, i) => { const g = S('g', {}, c.haE.schirm), b = S('rect', { x: -40, y: -40, width: 80, height: 80, rx: 20, fill: '#f5f2e9' }, g); S('text', { ...ZI, y: 22, 'font-size': 60, fill: F.tinte }, g, String(z)); tf(g, -90 + 90 * i, 150); return { g, b }; });
  S('rect', { x: -110, y: 240, width: 220, height: 14, rx: 7, fill: '#3a4258' }, c.haE.schirm); c.rbE = S('rect', { x: -110, y: 240, height: 14, rx: 7, fill: F.gelb }, c.haE.schirm); c.rkE = S('circle', { r: 20, cy: 247, fill: '#fff' }, c.haE.schirm);
  c.paE = paket(c.haE.schirm, { b: 150, h: 110 }); tf(c.paE, 0, 40); c.muE = Array.from({ length: 9 }, () => scheibe(E, 80, 26)); c.fuE = funken(E, { n: 30, seed: 17 });

  // K – Schein an Wecker gekettet, Schere trennt
  const Kz = neu('K'); hinter(Kz, defs, 'kh', [[0, '#0a0a14'], [0.55, '#2a1430'], [1, '#6a2338']], null); c.stK = strahlen(Kz, 14, 0.04); c.keK = kette(Kz); c.scK = schein(Kz, { w: 300, h: 150, z: '20', farbe: '#6a9be0', dunkel: '#3a63a8', hell: '#dde9fb' }); c.weK = wecker(Kz, { R: 110 }); c.srK = schere(Kz); c.fuK = funken(Kz, { n: 30, seed: 22 });

  // G – Feste Lieferzeit gegen Schein? Chef entscheidet
  const G = neu('G'); hauswand(G, defs, 'gh'); c.weG = wecker(G, { R: 90 }); c.scG = schein(G, { w: 200, h: 100, z: '10', farbe: '#e07a6a', dunkel: '#a8473a', hell: '#fbe3dd' });
  c.boG = mensch(G, BOTE); c.chG = mensch(G, { ...DRIN, mantel: '#3b3f4f', haar: '#8d98aa' }); c.okG = schildH(G, 78); c.waG = schildH(G, 78, '#e0a92e'); c.fuG = funken(G, { n: 30, seed: 41, farben: ['#7dffbd', '#ffffff', F.gelb] });

  // H – Kein Gesetz, nur Firmenregeln
  const H = neu('H'); hinter(H, defs, 'hh', [[0, '#12061f'], [0.55, '#3b1d63'], [1, '#7548b0']], '#241040', 1236); c.stH = strahlen(H, 12, 0.05); c.buH = gesetzbuch(H); c.krH = kreuz(c.buH);
  c.zeH = [['#2f9e8f', '25'], ['#e0382c', '?'], ['#8a2be0', '9,50']].map(([k, z]) => regelzettel(H, { kopf: k, z })); c.fuH = funken(H, { n: 30, seed: 13 });

  // L – Bitte
  const L = neu('L'); S('rect', { ...R0, y: -400, height: 2800, fill: F.marke }, L); S('rect', { ...R0, y: -400, height: 2800, fill: 'url(#fl-punkte)' }, L); S('rect', { ...R0, y: 1250, height: 1000, fill: '#123f7c' }, L);
  c.haL = handyVorn(L, { bild: '#4d140e', bild2: '#7a2a1c' }); c.plL = S('g', {}, c.haL.schirm); S('circle', { r: 58, fill: F.gelb }, c.plL); S('path', { d: 'M-18 -28 L32 0 L-18 28 Z', fill: F.tinte }, c.plL);
  c.tuL = tuer(L, { farbe: '#c97a3a', dunkel: '#9c5a26' }); tf(c.tuL.g, 860, 1252, 0.95); c.tuL.auf(0.9); c.mL = mensch(L, { ...DRIN, mantel: '#7a4fc0', haar: '#d98a3c' }); c.boL = mensch(L, BOTE); c.paL = paket(L, { b: 150, h: 110 });
  c.flg = S('g', {}, L); S('path', { d: 'M-90 -10 L100 -46 L-34 30 Z', fill: '#fff' }, c.flg); S('path', { d: 'M-34 30 L100 -46 L-20 66 Z', fill: '#c9d6ea' }, c.flg); S('path', { d: 'M-34 30 L-20 66 L4 38 Z', fill: '#93a6c4' }, c.flg); c.fuL = funken(L, { n: 24, seed: 14 });

  c.fl = flut(svg); c.blitz = S('rect', { width: 1080, height: 1920, fill: '#fff8e0', opacity: 0 }, svg);

  // ---------- Text (HTML)
  const st = document.createElement('style'); st.textContent = '.ro .l { margin-bottom: 18px; } .ro .v.m { font-size: 116px; line-height: 130px; } .ro .v.k { font-size: 92px; line-height: 108px; letter-spacing: -1px; } .ro .l, .ro .z { text-shadow: 0 2px 10px rgba(0,0,0,.6); }'; document.head.appendChild(st);
  const ov = (c.ov = new Overlay(DATA, { chip: 'Kleingedruckt', folge: 26 }));
  const kopf = 'MEHR ALS 25 €<br><span class="y">TRINKGELD?</span>', hl = (html, tIn, tOut, px = 0) => { const b = ov.block({ cls: 'hl s', html, top: 335, tIn, tOut }); if (px) b.el.style.fontSize = px + 'px'; return b; }, ro = (l, v, z, tIn, tOut, k = 'm') => ov.block({ cls: 'ro', top: 335, tIn, tOut, html: `<div class="l">${l}</div><div class="v ${k}">${v}</div><div class="z">${z}</div>` });
  const stp = (text, kind, tIn, tOut, px, rot = -6, top = 365) => { ov.stamp({ text, kind, top, tIn, tOut, rot }).el.style.fontSize = px + 'px'; };
  hl(kopf, -1, tB - 0.12); hl(kopf, tJ + 0.25, 99);
  hl('DEIN<br><span class="y">PAKETBOTE</span>', tB + 0.15, tAbl + 0.1); stp('ÜBER 25 €: NEIN', 'rot', tAbl + 0.2, tC - 0.12, 80, -4, 420);
  hl('LAUT ÖKOTEST:<br><span class="r">NICHT IM GESETZ</span>', tC + 0.15, tR - 0.1, 88);
  ro('FIRMENREGEL DHL', '<span class="y">BIS 25 €</span>', 'TRINKGELD UND KLEINE GESCHENKE', tR + 0.1, tD - 0.12);
  hl('UND BEI<br><span class="y">HERMES?</span>', tD + 0.15, tKeine - 0.05); hl('KEINE<br><span class="y">EINHEITLICHE GRENZE</span>', tKeine + 0.1, tW - 0.1, 84);
  hl('SUBUNTERNEHMEN:<br><span class="y">EIGENE REGELN</span>', tW + 0.15, tE - 0.12, 84);
  hl('DPD:<br><span class="y">TRINKGELD PER APP</span>', tE + 0.15, tHoe - 0.05, 88); const z = ro('HÖCHSTENS', '<span class="y" id="zae">0,00 €</span>', 'ODER BAR', tHoe + 0.06, tK - 0.12); c.zae = z.el.querySelector('#zae');
  hl('KEIN TRINKGELD<br><span class="r">FÜR EXTRAWÜNSCHE</span>', tK + 0.15, tG - 0.12, 84);
  hl('FESTE LIEFERZEIT<br><span class="y">GEGEN SCHEIN?</span>', tG + 0.15, tChef - 0.12, 88); stp('NUR MIT OK VOM CHEF', 'gelb', tErl + 0.1, tH - 0.12, 72);
  hl('KEIN GESETZ –<br><span class="y">NUR FIRMENREGELN</span>', tH + 0.15, tL - 0.12, 88);
  hl('SCHICK DAS<br><span class="y">WEITER</span>', tL + 0.15, tJ - 0.12);
  c.sounds = SOUNDS; return c;
}

function frameSzene(t, c, tEcht) {
  const s = szene(t), tau = t >= tJ ? t - DUR : t; for (const n in c.Sz) zeig(c.Sz[n], n === s);
  let blk = 0; { const k = kam(K[s], s === 'A' ? tau : t); setze(c.Sz[s], { ...k, z: k.z * (1 + 0.006 * Math.sin(tau * 0.8)) }); }

  if (s === 'A') { c.snA.update(t); const ein = eo3(clamp((tau + 1.2) / 1.0)); c.boA.set({ x: 360, y: 1262, s: 1.25, blick: 1, kopf: 3 * Math.sin(tau * 2), arm: [80, -230], arm2: [100, -220] }); tf(c.paA, 470, 1262 - 150, 1.0, -3);
    const hx = lerp(1300, 760, ein); tf(c.arA, hx, 860 + 8 * Math.sin(tau * 3), 1, 8);
    c.scA.forEach((e, i) => { const t0 = i < 3 ? t25 - 0.1 + 0.28 * i : tTrink, k = eo3(pr(tau, t0, 0.35)), w = [-36, -14, 8, 30][i]; zeig(e, i === 0 || k > 0); const kk = i === 0 ? 1 : k; tf(e, -70 - 20 * i * kk, -60 - 10 * i * kk, 1 + (i === 3 ? 0.25 * puls(tau, tTrink + 0.1, 0.4) : 0), lerp(-36, w, kk)); });
    c.fuA.update(tau, tTrink + 0.05, hx - 140, 760, 1.6, 0.8); }
  if (s === 'B') { tf(c.stB, 540, 900, 1, t * 10); const hb = eo3(pr(t, tAbl - 0.15, 0.25)), sh = t > tAbl ? Math.sin((t - tAbl) * 9) * Math.exp(-(t - tAbl) * 3) : 0;
    c.boB.set({ x: 770, y: 1330, s: 1.55, blick: -1, kopf: 10 * sh, arm: [lerp(60, 130, hb), lerp(-190, -400, hb)], arm2: [50, -180] }); tf(c.paB, 830, 1330 - 140, 1, 4);
    const e = eo3(pr(t, tB - 0.05, 0.4)); tf(c.scB, lerp(-200, 320, e), 880, 1, lerp(-20, -8, e)); c.krB(t, tAbl + 0.02, 320, 880, 150); c.fuB.update(t, tAbl + 0.05, 320, 880, 2, 0.8); if (t >= tAbl) blk = 0.3 * (1 - pr(t, tAbl, 0.2)); }
  if (s === 'C') { tf(c.stC, 540, 950, 1, t * 10); const k = clamp(pr(t, tC, 0.4)), y = lerp(-200, 1236, k * k), aufp = t > tC + 0.4 ? 10 * Math.sin((t - tC - 0.4) * 18) * Math.exp(-(t - tC - 0.4) * 6) : 0; tf(c.buC, 520, Math.min(1236, y) - aufp, 1.15, 0);
    c.krC(t, tGes + 0.04, 520, 960, 230); c.fuC.update(t, tC + 0.4, 540, 1236, 2, 0.7); if (t >= tGes) blk = 0.22 * (1 - pr(t, tGes, 0.18)); }
  if (s === 'R') { tf(c.stR, 540, 950, 1, -t * 10); const e = back(pr(t, tR, 0.45), 1.1); tf(c.zeR, lerp(1500, 540, e), 990, 1.45, lerp(20, -4, e) + 2 * Math.sin(t * 2)); const o = back(pr(t, tDHL + 0.05, 0.3), 2); zeig(c.okR, o > 0); tf(c.okR, 760, 760, Math.max(0.001, o)); c.fuR.update(t, tDHL + 0.05, 760, 760, 1.5, 0.8); }
  if (s === 'D') { tf(c.stD, 540, 1000, 1, t * 8); const e = back(pr(t, tD - 0.05, 0.4), 1.2); tf(c.muD.g, 540, 1130, Math.max(0.001, e)); const w = t < tKeine ? 0.2 * Math.sin((t - tD) * 3) : 0.85 * Math.sin((t - tKeine) * 4.3) * (0.6 + 0.4 * Math.sin((t - tKeine) * 1.7)); c.muD.zeiger(w);
    const p = back(pr(t, tHer, 0.3), 2); zeig(c.fraD, p > 0); tf(c.fraD, 540, 980 - 40 * puls(t, tKeine, 0.5), Math.max(0.001, p) * (1 + 0.1 * Math.sin(t * 6))); tf(c.paD, 900, 1236, 0.9, 0); }
  if (s === 'W') { c.snW.update(t); c.trW.forEach((v, i) => { const t0 = tW + 0.3 + 0.45 * i, k = eo3(pr(t, t0, 0.9)), x = lerp(-700, 220 + 330 * i, k); v.set(x, 1262 - 6 * i, 0.58, x); tf(v.schild, -70, -262 - 30 * puls(t, tReg + 0.2 * i, 0.4), 1 + 0.25 * puls(t, tReg + 0.2 * i, 0.4)); }); }
  if (s === 'E') { tf(c.stE, 540, 940, 1, t * 10); const e = back(pr(t, tE - 0.05, 0.45), 1.1); c.haE.set(540, lerp(1900, 990, e), 0.9, lerp(8, -2, e));
    c.knE.forEach((q, i) => { const p = puls(t, tApp + 0.1 + 0.18 * i, 0.25); tf(q.g, -90 + 90 * i, 150 + 6 * p, 1 - 0.1 * p); q.b.setAttribute('fill', p > 0.2 ? F.gelb : '#f5f2e9'); });
    const sl = eio(pr(t, tHoe + 0.05, t50 - tHoe + 0.1)); c.rbE.setAttribute('width', (220 * sl).toFixed(1)); c.rkE.setAttribute('cx', (-110 + 220 * sl).toFixed(1)); if (c.zae) c.zae.textContent = (9.5 * sl).toFixed(2).replace('.', ',') + ' €';
    c.muE.forEach((m, i) => { const u = t - t50 - 0.05 * i; zeig(m, u > 0); if (u > 0) tf(m, 220 + 80 * i, 700 + 900 * u * u + 300 * u, 1, 30 * u * (i % 2 ? 1 : -1)); }); c.fuE.update(t, t50 + 0.05, 540, 1180, 1.6, 0.8); }
  if (s === 'K') { tf(c.stK, 540, 950, 1, t * 10); const e = eo3(pr(t, tK - 0.05, 0.45)), x1 = lerp(-200, 250, e), x2 = lerp(1300, 830, e), r = eo3(pr(t, tKnue + 0.1, 0.5)), fall = r * r * 400; tf(c.scK, x1 - 20 * r, 980 + fall * 0.3, 1, -8 - 14 * r); c.weK.set(x2 + 20 * r, 980 + fall * 0.3, 1, 6 + 10 * r); c.weK.min(0.01 + 30 * sstep(tK, tKnue, t));
    c.keK.set(x1 + 150, 980, x2 - 130, 980, r); const sx = t < tKnue + 0.1 ? lerp(1400, 700, eo3(pr(t, tExtra - 0.1, 0.5))) : lerp(700, 1500, eio(pr(t, tKnue + 0.3, 0.6))), auf = t < tKnue ? 18 + 8 * Math.sin(t * 12) : 18 * (1 - pr(t, tKnue, 0.12)); tf(c.srK.g, sx, 1000, 0.7, 0); c.srK.auf(Math.max(1, auf)); c.fuK.update(t, tKnue + 0.1, 540, 980, 1.6, 0.8); if (t >= tKnue + 0.1) blk = 0.22 * (1 - pr(t, tKnue + 0.1, 0.18)); }
  if (s === 'G') { const ein = eo3(pr(t, tG - 0.05, 0.4)); c.boG.set({ x: 250, y: 1262, s: 1.1, kopf: 3 * Math.sin(t * 2), arm: [60, -200], arm2: [80, -190] });
    c.weG.set(lerp(-100, 460, ein), 780, 0.9 * (1 + 0.08 * puls(t, tFeste + 0.15, 0.3)), 5 * Math.sin(t * 5)); c.weG.min(0.01 + 25 * sstep(tFeste + 0.4, tSchein, t)); const sc = eo3(pr(t, tSchein - 0.1, 0.35)); zeig(c.scG, sc > 0); tf(c.scG, lerp(1200, 470, sc), 980, 1, -6);
    const ch = eo3(pr(t, tChef - 0.15, 0.5)), cx = lerp(1300, 830, ch); c.chG.set({ x: cx, y: 1262, s: 1.1, blick: -1, ph: cx / 40, gang: ch < 0.98 ? 1 : 0, kopf: -4, arm: t > tErl ? [70, -360] : [40, -180], arm2: [60, -170] });
    const w = back(pr(t, tChef + 0.1, 0.3), 1.8) * (1 - pr(t, tErl, 0.12)), o = back(pr(t, tErl + 0.05, 0.3), 2); zeig(c.waG, w > 0.01); tf(c.waG, 650, 860, Math.max(0.001, w)); zeig(c.okG, o > 0); tf(c.okG, 650, 860, Math.max(0.001, o)); c.fuG.update(t, tErl + 0.05, 650, 860, 1.4, 0.8); }
  if (s === 'H') { tf(c.stH, 540, 950, 1, t * 10); const e = back(pr(t, tH - 0.05, 0.4), 1.1), weg = eio(pr(t, tNur, 0.4)), by = lerp(1900, 1236, e) + 500 * weg * weg; tf(c.buH, 520, by, 0.9, 0); op(c.buH, 1 - 0.6 * weg); c.krH(t, tNicht + 0.02, 10, -240, 190);
    c.zeH.forEach((z, i) => { const k = back(pr(t, tNur + 0.05 + 0.18 * i, 0.45), 1.2); zeig(z, k > 0); tf(z, lerp(540, 230 + 310 * i, eo3(clamp(k))), 960 + (i === 1 ? -40 : 30), Math.max(0.001, k) * 0.9, (i - 1) * 9 + 2 * Math.sin(t * 2 + i)); }); c.fuH.update(t, tFirma + 0.3, 540, 960, 2, 0.8); }
  if (s === 'L') { const hk = eo3(pr(t, tL - 0.1, 0.4)); c.haL.set(lerp(-220, 300, hk), 900, 0.74, lerp(-14, -5, hk)); tf(c.plL, 0, 0, 1 + 0.14 * puls(t, tL + 0.2, 0.35));
    const tz = tJem + 0.5, fk = clamp((t - tL - 0.3) / (tz - tL - 0.3)), e = eio(fk); c.mL.set({ x: 700, y: 1256, s: 1.0, blick: 1, kopf: 6 * puls(t, tz, 0.5), arm: [70, -170 - 60 * sstep(tZu - 0.2, tZu + 0.2, t)], arm2: [60, -160] }); c.boL.set({ x: 900, y: 1252, s: 0.95, blick: -1, arm: [70, -190], arm2: [80, -180] }); tf(c.paL, 860, 1252 - 175, 1, 3);
    zeig(c.flg, fk > 0 && fk < 1); tf(c.flg, lerp(320, 720, e), lerp(820, 780, e) - 230 * Math.sin(Math.PI * e), 0.95, lerp(-30, 45, e)); c.fuL.update(t, tz, 720, 780, 1.1, 0.7); }

  c.blitz.setAttribute('opacity', blk.toFixed(3)); zeig(c.blitz, blk > 0.002);
  let fk = 0, ff = FLUTEN[0]; for (const f of FLUTEN) { const k = (t - (f[0] - 0.2)) / 0.4; if (k > 0 && k < 1) { fk = k; ff = f; } }
  c.fl(fk, ff[1], ff[2]); c.ov.update(tEcht, null, KAM2D);
}
// KALTSTART (K8, ungerader Tag): 0,8 s der 50er bekommt das Kreuz, Titel und Untertitel in echter Zeit, dann Blitz und Startbild.
function frame(t, c) { frameSzene(t < KALT ? KALT_AB + t * 0.55 : t, c, t); if (t >= KALT && t < KALT + 0.2) op(c.blitz, 0.75 * (1 - (t - KALT) / 0.2)); }

boot({ DUR, build, frame });
