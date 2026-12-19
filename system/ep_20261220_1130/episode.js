// EPISODE (STIL FLACH) – Kleingedruckt #25: Kfz-Versicherung wird teurer? Du hast nur einen Monat.
// Fakten (gelesen 20.12.2026): Verbraucherzentrale NRW „Neues Jahr, neue Gesetze 2027“: Versicherungsbranche erwartet für 2027 rund 7 % mehr; die meisten Verträge bis 30.11. kündbar;
//   bei Beitragserhöhung Sonderkündigungsrecht. § 40 Abs. 1 VVG: Prämie steigt ohne entsprechend mehr Schutz -> Kündigung innerhalb eines Monats nach Zugang der Mitteilung, frühestens zum
//   Wirksamwerden der Erhöhung. Finanztip (30.11.2026): auch versteckte Erhöhung zählt (Beitrag gleich oder niedriger trotz besserer Schadenfreiheitsklasse).
// PLAN (ein Absatz = eine Handlung). Gerader Tag -> kein Kaltstart (K8).
//  1 Hook     A  Münzen prasseln aufs Autodach, das Auto geht in die Knie; „Monat“: 30 Tage fliegen im Sturm vom Kalender.
//  2 7 %      B  Straße kippt hoch, das Auto rast den Preisberg hinauf, Zähler bis 7 %.
//  3 30.11.   C  Sprint zur Tür, sie knallt auf „vorbei“ zu; Kalenderblatt 30 reißt ab.
//  4 Preis    D  links Münzturm wächst, rechts bleibt der Schirm gleich groß · E  zweite Tür fliegt auf, raus ins Grüne.
//  5 Frage    U  Stoppuhr rast.
//  6 Zugang   N  Neujahr: Feuerwerk, 1 wird durchgekreuzt · G  Brief fällt durch den Schlitz auf den Uhrenknopf: Monat läuft.
//  7 Versteck H  Preisgeist huscht hinter das grüne Rabatt-Schild, lugt hervor; Auto fährt unfallfrei vorbei.
//  8 Gleich   I  Zwei Münzstapel: Rabatt senkt den rechten, Geist drückt ihn wieder hoch.
//  9 Bitte    L  Marken-Blau: Freund hängt wörtlich an seinem fahrenden Auto, Papierflieger kommt an.
// 10 Loop     A  (tau = t − DUR).
import { boot } from '../stil3d/core/boot.js';
import { Overlay } from '../stil3d/core/overlay.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { clamp, lerp, pr, sstep, eo3, eio, back, mulberry32 } from '../stil3d/core/util.js';
import { S, F, buehne2d, KAM2D, anker2d, schnee, flut } from '../flach/flach.js';
import { mod, puls, zeig, tf, op, verlauf, mensch, reihe, funken, schneewolke } from '../flach/objekte.js';
import { tuer } from '../flach/advent.js';
import { kalenderblatt } from '../flach/handy.js';
import { wagen, schirm, scheibe, preisgeist, stoppuhr, autobrief, kuvert, rabattschild } from '../flach/kfz.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);
// ---------- Zeitplan
const tB = absatz(2) - 0.08, tC = absatz(3) - 0.08, tD = absatz(4) - 0.06, tU = absatz(5) - 0.08, tN = absatz(6) - 0.08, tH = absatz(7) - 0.08, tI = absatz(8) - 0.06, tL = absatz(9) - 0.08, tJ = absatz(10) - 0.06;
const tTeuer = wt('teurer'), tDu = wt('Du'), tNur = wt('nur'), tMon = wt('Monat');
const tRech = wt('rechnet'), tRund = wt('rund'), t7 = wt('7'), tProz = wt('Prozent'), tMehr = wt('mehr');
const tKt = wt('Kündigungstermin'), tVor = wt('vorbei'), t30 = wt('30'), tNov = wt('November');
const tPreis = wt('Preis'), tNicht = wt('nicht'), tSchutz = wt('Schutz'), tE = wt('darfst') - 0.06, tTrotz = wt('trotzdem'), tRaus = wt('raus');
const tWann = wt('wann'), tMon2 = wt('Monat', 1);
const tNeu = wt('Neujahr'), tG = wt('Sondern') - 0.08, tTag = wt('Tag'), tBr = wt('Brief'), tAn = wt('ankommt') + 0.1;
const tErh = wt('Erhöhung'), tVerst = wt('verstecken'), tHint = wt('hinter'), tRab = wt('Rabatt'), tUnf = wt('unfallfreie'), tFahr = wt('Fahren');
const tGleich = wt('gleich'), tObw = wt('obwohl'), tBill = wt('billiger'), tMuss = wt('müsste');
const tJem = wt('jemandem'), tAuto = wt('Auto'), tHaengt = wt('hängt');
const szene = (t) => (t < tB ? 'A' : t < tC ? 'B' : t < tD ? 'C' : t < tE ? 'D' : t < tU ? 'E' : t < tN ? 'U' : t < tG ? 'N' : t < tH ? 'G' : t < tI ? 'H' : t < tL ? 'I' : t < tJ ? 'L' : 'A');
const FLUTEN = [[tB, '#b5601a', F.gelb], [tC, '#16305e', F.rot], [tD, '#0f5f6e', F.gelb], [tE, '#1f7a52', F.gelb], [tU, '#5b2a86', F.gelb], [tN, '#0d1a40', '#ff5a3c'], [tG, '#7a3f16', F.gelb], [tH, '#8f1d2c', F.gelb], [tI, '#26407a', F.gelb], [tL, F.marke, F.gelb], [tJ, '#1c3d6b', F.gelb]];

// ---------- Kamera: Schlüssel [t, cx, cy, z, dauer] – Weltpunkt (cx, cy) liegt bei (540, 950)
function kam(keys, t) {
  let c = { cx: keys[0][1], cy: keys[0][2], z: keys[0][3] };
  for (let i = 1; i < keys.length; i++) { const [k0, cx, cy, z, d = 0.45] = keys[i], k = sstep(k0 - 0.04, k0 + d, t); if (k <= 0) break;
    c = { cx: lerp(c.cx, cx, k), cy: lerp(c.cy, cy, k), z: Math.exp(lerp(Math.log(c.z), Math.log(z), k)) }; }
  return c;
}
const KA = [[-9, 540, 960, 1.0], [tTeuer - 0.1, 520, 960, 1.1, 0.4], [tDu, 570, 935, 1.04, 0.35], [tMon - 0.05, 620, 920, 1.12, 0.3]];
const KC = [[0, 540, 960, 1.0], [tKt, 590, 950, 1.08], [tVor + 0.35, 640, 930, 1.0, 0.4], [tNov - 0.05, 560, 940, 1.1, 0.35]];
const KD = [[0, 540, 960, 1.0], [tPreis - 0.1, 515, 950, 1.05, 0.35], [tSchutz - 0.22, 590, 950, 1.06, 0.35]];
const KE = [[0, 540, 960, 1.0], [tTrotz, 600, 960, 1.1, 0.4]];
const KU = [[0, 540, 950, 0.96], [tMon2 - 0.1, 540, 930, 1.1]];
const KN = [[0, 540, 960, 1.0], [tNeu - 0.05, 540, 950, 1.1, 0.35]];
const KG = [[0, 540, 960, 0.98], [tTag, 540, 900, 1.05], [tBr, 540, 960, 1.08], [tAn + 0.12, 540, 990, 1.14, 0.35]];
const KH = [[0, 540, 950, 1.0], [tErh - 0.05, 470, 950, 1.1], [tVerst, 560, 950, 1.02], [tRab - 0.1, 600, 930, 1.12], [tUnf - 0.1, 540, 975, 0.98]];
const KI = [[0, 540, 960, 1.0], [tObw - 0.05, 600, 950, 1.05], [tMuss - 0.05, 560, 950, 1.0]];
const KL = [[0, 540, 960, 1.0], [tAuto - 0.2, 480, 960, 1.1]];
const atmen = (c, t) => ({ ...c, z: c.z * (1 + 0.006 * Math.sin(t * 0.8)) });
const setze = (g, c) => g.setAttribute('transform', `translate(${(540 - c.cx * c.z).toFixed(2)},${(950 - c.cy * c.z).toFixed(2)}) scale(${c.z.toFixed(5)})`);
const wurf = (a, b, hoch, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k) - hoch * 4 * k * (1 - k)];

// Münzen auf dem Dach: Landezeitpunkte (3 Spalten); vor dem Hook fallen schon ein paar (nahtlose Schleife)
const NM = 36, LZ = Array.from({ length: NM }, (_, i) => (i < 6 ? -0.55 + i * 0.16 : i < 15 ? 0.42 + (i - 6) * 0.12 : tTeuer + (i - 15) * 0.055));
// Kalender im Hook: 30 Tage, fliegen ab „nur“
const TX = (i) => (i % 6) * 52 - 130, TY = (i) => Math.floor(i / 6) * 52 - 78, TF = (i) => tNur + 0.05 + (29 - i) * ((tMon + 0.5 - tNur) / 30);

// ---------- Töne
const SOUNDS = [], ton = (t, art, g = 0.6) => SOUNDS.push([+Math.max(0, t).toFixed(3), art, g]);
LZ.forEach((l, i) => { if (l > 0 && i % 2 === 0) ton(l, 'tick', 0.42); }); ton(tTeuer, 'hit', 0.7); ton(tTeuer + 0.5, 'thud', 0.45); ton(tDu - 0.05, 'swipe', 0.45); ton(tDu + 0.1, 'pop', 0.5); for (let i = 0; i < 8; i++) ton(tNur + 0.08 + i * 0.14, 'swipe', 0.2); ton(tMon, 'whoosh', 0.5);
ton(tB - 0.12, 'whoosh', 0.6); ton(tRech, 'swipe', 0.4); for (let i = 0; i < 7; i++) ton(tRund - 0.15 + i * 0.09, 'tick', 0.5); ton(t7, 'whoosh', 0.5); ton(tProz, 'hit', 0.6); ton(tMehr, 'ding', 0.5);
ton(tC - 0.12, 'whoosh', 0.6); ton(tKt, 'swipe', 0.4); ton(tVor - 0.16, 'whoosh', 0.5); ton(tVor, 'thud', 0.9); ton(tVor + 0.03, 'hit', 0.5); ton(t30 - 0.1, 'pop', 0.55); ton(tNov, 'cut', 0.6); ton(tNov + 0.1, 'swipe', 0.5);
ton(tD - 0.12, 'whoosh', 0.6); for (let i = 0; i < 9; i++) ton(tPreis - 0.25 + i * 0.08, 'tick', 0.42); ton(tNicht, 'swipe', 0.4); ton(tSchutz, 'pop', 0.6);
ton(tE - 0.1, 'whoosh', 0.6); ton(tE + 0.22, 'hit', 0.65); ton(tTrotz, 'swipe', 0.4); ton(tRaus, 'ding', 0.6);
ton(tU - 0.12, 'whoosh', 0.6); for (let i = 0; i < 11; i++) ton(tU + 0.25 + i * 0.14, 'tick', 0.4);
ton(tN - 0.12, 'whoosh', 0.6); ton(tN + 0.15, 'pop', 0.4); ton(tN + 0.35, 'hit', 0.35); ton(tNeu + 0.05, 'swipe', 0.5); ton(tNeu + 0.17, 'thud', 0.65);
ton(tG - 0.1, 'whoosh', 0.6); ton(tTag, 'swipe', 0.4); ton(tBr, 'swipe', 0.5); ton(tAn, 'thud', 0.8); ton(tAn + 0.05, 'ding', 0.55); for (let i = 0; i < 3; i++) ton(tAn + 0.3 + i * 0.13, 'tick', 0.4);
ton(tH - 0.12, 'whoosh', 0.6); ton(tH + 0.2, 'hit', 0.6); ton(tErh, 'swipe', 0.4); ton(tVerst, 'whoosh', 0.55); ton(tVerst + 0.4, 'pop', 0.4); ton(tRab, 'ding', 0.45); ton(tUnf, 'swipe', 0.5); ton(tFahr + 0.2, 'pop', 0.35);
ton(tI - 0.12, 'whoosh', 0.6); ton(tI + 0.3, 'tick', 0.45); ton(tGleich, 'hit', 0.6); ton(tObw, 'swipe', 0.45); ton(tBill, 'pop', 0.6); ton(tMuss, 'ding', 0.5);
ton(tL - 0.12, 'whoosh', 0.6); ton(tL + 0.25, 'swipe', 0.5); ton(tJem + 0.45, 'pop', 0.55); ton(tAuto, 'whoosh', 0.5); ton(tHaengt, 'ding', 0.5); ton(tJ - 0.12, 'whoosh', 0.6);
window.__ffSchnitte = [tTeuer, tDu, tMon, tB, tRech, tRund, tProz, tC, tKt, tVor, tNov, tD, tPreis, tSchutz, tE, tTrotz, tU, tMon2, tN, tNeu, tG, tTag, tBr, tAn, tH, tErh, tVerst, tRab, tUnf, tI, tGleich, tObw, tMuss, tL, tAuto, tJ];

// ---------- Bausteine
const ZIFFER = { 'font-family': 'FF Inter Display', 'font-weight': 900, 'text-anchor': 'middle' };
const R0 = { x: -1400, width: 4200 };
function hinter(p, defs, id, stops, boden, bodenY = 1230) { S('rect', { ...R0, y: -900, height: 3600, fill: verlauf(defs, id, stops) }, p); S('rect', { ...R0, y: -900, height: 3600, fill: 'url(#fl-punkte)' }, p); if (boden) S('rect', { ...R0, y: bodenY, height: 1500, fill: boden }, p); }
function strahlen(p, n = 12, o = 0.05) { const g = S('g', {}, p); for (let i = 0; i < n; i++) S('path', { d: 'M0 0 L-80 -1600 L80 -1600 Z', fill: '#fff', opacity: o, transform: `rotate(${(i * 360) / n})` }, g); return g; }
function muenze(p, r = 30) { const g = S('g', {}, p); S('circle', { r, fill: '#c9971f' }, g); S('circle', { r: r * 0.84, fill: '#f2c94c' }, g); S('text', { ...ZIFFER, y: r * 0.42, 'font-size': r * 1.2, fill: '#8a6212' }, g, '€'); return g; }
function kreuz(p, b = 34) { const g = S('g', { stroke: F.rot, 'stroke-width': b, 'stroke-linecap': 'round' }, p), a = S('line', {}, g), c = S('line', {}, g); const L = (l, x1, y1, x2, y2) => { l.setAttribute('x1', x1.toFixed(1)); l.setAttribute('y1', y1.toFixed(1)); l.setAttribute('x2', x2.toFixed(1)); l.setAttribute('y2', y2.toFixed(1)); };
  return (t, t0, x, y, s) => { const k1 = eo3(pr(t, t0, 0.14)), k2 = eo3(pr(t, t0 + 0.11, 0.14)); zeig(a, k1 > 0); zeig(c, k2 > 0); L(a, x - s, y - s, x - s + 2 * s * k1, y - s + 2 * s * k1); L(c, x + s, y - s, x + s - 2 * s * k2, y - s + 2 * s * k2); }; }
function stadt(p, y, farbe, licht, seed = 9, x0 = -1400, x1 = 2800) { const g = S('g', {}, p), r = mulberry32(seed); for (let x = x0; x < x1;) { const w = 90 + 130 * r(), h = 180 + 330 * r(); S('rect', { x, y: y - h, width: w, height: h, fill: farbe }, g); if (licht) for (let j = 0; j < Math.floor(h / 62) - 1; j++) for (let i = 0; i < Math.floor(w / 46); i++) if (r() < 0.4) S('rect', { x: x + 18 + i * 44, y: y - h + 26 + j * 58, width: 20, height: 28, rx: 3, fill: licht, opacity: (0.35 + 0.5 * r()).toFixed(2) }, g); x += w + 6; } return g; }
function laterne(p, x, y) { const g = S('g', { transform: `translate(${x},${y})` }, p); S('path', { d: 'M-190 20 L-40 -560 L40 -560 L190 20 Z', fill: '#ffe9a8', opacity: 0.1 }, g); S('rect', { x: -9, y: -560, width: 18, height: 580, fill: '#0b1428' }, g); S('path', { d: 'M-56 -560 Q0 -640 56 -560 Z', fill: '#0b1428' }, g); S('rect', { x: -40, y: -562, width: 80, height: 16, rx: 8, fill: '#ffe9a8' }, g); return g; }
function feuerwerk(p, { x, y, farbe, n = 26, seed = 1, r = 230 }) { const g = S('g', { 'stroke-linecap': 'round' }, p), gl = S('circle', { cx: x, cy: y, fill: farbe }, g), rnd = mulberry32(seed), P = []; for (let i = 0; i < n; i++) P.push({ e: S('line', { stroke: i % 3 ? farbe : '#fff8dc', 'stroke-width': (6 + 5 * rnd()).toFixed(1) }, g), a: (i / n) * 6.283 + rnd() * 0.2, v: r * (0.6 + 0.5 * rnd()) });
  return (t, t0, d = 1.2) => { const u = t - t0; zeig(g, u > 0 && u < d); if (u <= 0 || u >= d) return; op(gl, 0.35 * (1 - clamp(u / 0.35))); gl.setAttribute('r', (60 + 420 * u).toFixed(1)); const k = eo3(clamp(u / d)), k2 = eo3(clamp((u - 0.1) / d)); for (const q of P) { const f = 110 * u * u, f2 = 110 * Math.max(0, u - 0.1) ** 2; q.e.setAttribute('x1', (x + Math.cos(q.a) * q.v * k).toFixed(1)); q.e.setAttribute('y1', (y + Math.sin(q.a) * q.v * k + f).toFixed(1)); q.e.setAttribute('x2', (x + Math.cos(q.a) * q.v * k2).toFixed(1)); q.e.setAttribute('y2', (y + Math.sin(q.a) * q.v * k2 + f2).toFixed(1)); q.e.setAttribute('opacity', (1 - Math.pow(u / d, 2.5)).toFixed(3)); } }; }
const DRIN = { hut: 'haar', schal: false, hand: '#e8b48c' };
const BY = 1230;                                                    // Boden
// Straße des Preisbergs: Höhe an der Stelle x
const RX0 = 700, RS = 0.42, hoehe = (x) => { const u = Math.max(0, x - RX0); return u < 260 ? (RS * u * u) / 520 : RS * (u - 130); }, steig = (x) => (Math.atan(x < RX0 ? 0 : Math.min(RS, (RS * (x - RX0)) / 260)) * 180) / Math.PI;

async function build() {
  const { svg, defs } = buehne2d({});
  const Sz = {}; const neu = (n) => (Sz[n] = S('g', {}, svg));

  // A – Startbild: Münzen prasseln aufs Auto, Monat fliegt davon
  const A = neu('A'); hinter(A, defs, 'ah', [[0, '#071226'], [0.5, '#17386a'], [1, '#3a6ea8']], '#a9c2de', BY - 16); stadt(A, BY - 14, '#102a52', '#ffd98a', 9); reihe(A, { y: BY - 10, h: [150, 260], farbe: '#0c2244', kappe: '#7f9fc6', seed: 5, ab: [150, 330] }); laterne(A, 132, BY); S('rect', { ...R0, y: BY + 14, height: 70, fill: '#d7e5f4' }, A);
  const snA = schnee(A, { n: 80, x0: -100, y0: 480, w: 1300, h: 800, seed: 4, r: [3, 8] });
  const wA = wagen(A), mzA = LZ.map(() => scheibe(A, 66, 21)), rgA = Array.from({ length: 12 }, () => muenze(A, 32));
  const tafel = S('g', {}, A); S('rect', { x: -166, y: -172, width: 350, height: 336, rx: 26, fill: '#000', opacity: 0.28 }, tafel); S('rect', { x: -175, y: -184, width: 350, height: 336, rx: 26, fill: '#f5f2e9' }, tafel); S('path', { d: 'M-175 -158 Q-175 -184 -149 -184 L149 -184 Q175 -184 175 -158 L175 -118 L-175 -118 Z', fill: F.rot }, tafel); for (const x of [-95, 95]) S('rect', { x: x - 9, y: -208, width: 18, height: 56, rx: 9, fill: '#8d98aa' }, tafel);
  const tage = Array.from({ length: 30 }, (_, i) => { S('rect', { x: TX(i) - 22, y: TY(i) - 22, width: 44, height: 44, rx: 8, fill: '#ddd6c4' }, tafel); return i; }).map((i) => { const g = S('g', {}, tafel); S('rect', { x: -22, y: -22, width: 44, height: 44, rx: 8, fill: F.gelb }, g); S('text', { ...ZIFFER, y: 10, 'font-size': 27, fill: F.tinte }, g, String(i + 1)); return g; });
  const fuA = funken(A, { n: 34, seed: 6 });

  // B – Preisberg
  const B = neu('B'); hinter(B, defs, 'bh', [[0, '#2a0f06'], [0.5, '#8a3d12'], [1, '#f0a03a']]); const soB = S('circle', { cx: 860, cy: 640, r: 130, fill: '#ffe08a', opacity: 0.9 }, B); const ferB = S('g', {}, B); stadt(ferB, 1290, '#5c2810', '#ffcf7a', 21); const wB = S('g', {}, B);
  { let d = `M-1600 2600 L-1600 ${BY}`; for (let x = -1600; x <= 5200; x += 40) d += ` L${x} ${(BY - hoehe(x)).toFixed(1)}`; d += ' L5200 2600 Z'; S('path', { d, fill: '#3a1a0c' }, wB); let e = ''; for (let x = -1600; x <= 5200; x += 40) e += `${e ? 'L' : 'M'}${x} ${(BY - hoehe(x) + 8).toFixed(1)} `; S('path', { d: e, fill: 'none', stroke: '#f5f2e9', 'stroke-width': 16 }, wB); S('path', { d: e, fill: 'none', stroke: F.gelb, 'stroke-width': 9, 'stroke-dasharray': '70 46', transform: 'translate(0,62)' }, wB); }
  const saeB = []; for (let i = 0; i < 40; i++) { const x = 560 + i * 130, g = S('g', { transform: `translate(${x + 45},${(BY - hoehe(x) + 118).toFixed(1)})`, opacity: 0.42 }, wB); for (let j = 0; j < 40; j++) S('rect', { x: -44, y: 26 * j, width: 88, height: 22, rx: 9, fill: j % 2 ? '#c9971f' : '#f2c94c' }, g); saeB.push(g); }
  const autoB = wagen(wB, { schnee: false, fahrer: '#4a2c1c' }), rauB = Array.from({ length: 10 }, () => S('circle', { fill: '#fff3dc' }, wB)), mzB = Array.from({ length: 10 }, () => muenze(wB, 30));

  // C – Tür fällt zu, Blatt 30 reißt ab
  const C = neu('C'); hinter(C, defs, 'ch', [[0, '#081226'], [0.55, '#16305e'], [1, '#27508c']], '#0c1c3a'); for (let i = 0; i < 24; i++) S('rect', { x: -900 + i * 120, y: -600, width: 54, height: 1830, fill: '#fff', opacity: 0.022 }, C); S('rect', { ...R0, y: BY - 26, height: 28, fill: '#3b6bb0' }, C);
  const tC1 = tuer(C, { farbe: '#c8442f', dunkel: '#8f2a1b', licht: '#ffe9b0' }); tf(tC1.g, 800, BY, 1.12); const mC = mensch(C, { mantel: '#2f9e8f', akzent: '#ff8a3c' }); const stC = schneewolke(C, { n: 30, seed: 8 }); const kaC = kalenderblatt(C), krC = kreuz(C, 30), fuC = funken(C, { n: 30, seed: 12 });

  // D – Preis steigt, Schutz bleibt
  const D = neu('D'); hinter(D, defs, 'dh', [[0, '#03191f'], [0.55, '#0a3b47'], [1, '#14707f']], '#05262e'); S('rect', { x: 60, y: BY - 26, width: 420, height: 60, rx: 14, fill: '#0f5f6e' }, D); S('rect', { x: 600, y: BY - 26, width: 420, height: 60, rx: 14, fill: '#0f5f6e' }, D);
  const mzD = []; for (let i = 0; i < 3 * 22; i++) mzD.push(scheibe(D, 104, 27, i >= 3 * 8)); const schD = schirm(D), wD = wagen(D, { farbe: '#3b7be0', schatten: '#2a5cb0', schnee: false }), dgD = Array.from({ length: 16 }, () => S('path', { d: 'M0 -20 C6 -8 12 -4 12 5 A12 12 0 0 1 -12 5 C-12 -4 -6 -8 0 -20 Z', fill: '#9fe4ff' }, D));

  // E – zweite Tür fliegt auf
  const E = neu('E'); hinter(E, defs, 'eh', [[0, '#04170f'], [0.55, '#0d3a28'], [1, '#176046']], '#0a2a1e'); for (let i = 0; i < 24; i++) S('rect', { x: -900 + i * 120, y: -600, width: 54, height: 1830, fill: '#fff', opacity: 0.022 }, E); S('rect', { ...R0, y: BY - 26, height: 28, fill: '#2f8a60' }, E);
  const zuE = tuer(E, { farbe: '#7d3326', dunkel: '#5a2219', rahmen: '#b9b3a2', licht: '#222' }); tf(zuE.g, 130, BY, 0.9); zuE.auf(0); kreuz(E, 22)(99, 0, 130, 970, 70); const lichtE = S('path', { fill: '#e9ffd0', opacity: 0.28 }, E), tE2 = tuer(E, { farbe: '#2fc27b', dunkel: '#1f9460', licht: '#bff0ff' }); tf(tE2.g, 700, BY, 1.06);
  S('rect', { x: -120, y: -568, width: 240, height: 568, fill: '#8fdcff' }, tE2.innen); S('circle', { cx: 50, cy: -450, r: 46, fill: '#ffe36b' }, tE2.innen); S('path', { d: 'M-120 -190 Q-40 -260 40 -200 T120 -210 L120 0 L-120 0 Z', fill: '#4fc06a' }, tE2.innen); S('path', { d: 'M-120 -90 Q0 -150 120 -100 L120 0 L-120 0 Z', fill: '#36a454' }, tE2.innen); S('path', { d: 'M-20 0 Q10 -80 -10 -130 L6 -130 Q50 -70 50 0 Z', fill: '#f3e2b0' }, tE2.innen);
  const mE = mensch(E, { mantel: '#2f9e8f', akzent: '#ff8a3c' }), fuE = funken(E, { n: 40, seed: 22, farben: [F.gelb, '#ffffff', '#7dffb4'] });

  // U – Stoppuhr rast
  const U = neu('U'); hinter(U, defs, 'uh', [[0, '#170a2c'], [0.55, '#3b1a66'], [1, '#6a35a8']]); const stU = strahlen(U, 14, 0.05), uhU = stoppuhr(U), frU = [-1, 1].map((s) => { const g = S('g', {}, U); S('text', { ...ZIFFER, y: 70, 'font-size': 200, fill: F.gelb }, g, '?'); return { g, s }; });

  // N – Neujahr, durchgekreuzt
  const N = neu('N'); hinter(N, defs, 'nh', [[0, '#050a1e'], [0.6, '#0f2150'], [1, '#2b4a8e']], '#c9d8ec'); stadt(N, BY, '#0a1738', '#ffd98a', 31); const FW = [[0.1, 190, 660, '#ff5a3c', 1], [0.35, 900, 700, '#ffd33d', 2], [0.65, 170, 930, '#5dd6ff', 3], [0.85, 930, 960, '#7dffb4', 4]].map(([d, x, y, f, s]) => [tN + d, feuerwerk(N, { x, y, farbe: f, seed: s, r: 210 })]); const kaN = kalenderblatt(N), krN = kreuz(N, 40);

  // G – Brief landet auf dem Knopf
  const G = neu('G'); hinter(G, defs, 'gh', [[0, '#1f0d04'], [0.55, '#59300f'], [1, '#a8642a']], '#33190a', 1330); for (let i = 0; i < 18; i++) S('rect', { x: -900 + i * 160, y: -600, width: 80, height: 1930, fill: '#000', opacity: 0.06 }, G); S('rect', { x: 300, y: 560, width: 480, height: 132, rx: 22, fill: '#5d6f8c' }, G); S('rect', { x: 300, y: 560, width: 480, height: 40, rx: 20, fill: '#8fa3c2' }, G); const schl = S('rect', { x: 350, y: 620, width: 380, height: 34, rx: 12, fill: '#0c1428' }, G); const cpG = S('clipPath', { id: 'schlitz' }, defs); S('rect', { x: -400, y: 637, width: 2000, height: 1500 }, cpG); const uhG = stoppuhr(G), kuG = kuvert(S('g', { 'clip-path': 'url(#schlitz)' }, G)), klG = S('g', {}, G); S('rect', { x: 340, y: 600, width: 400, height: 46, rx: 14, fill: '#a9bad4' }, klG); const fuG = funken(G, { n: 36, seed: 41, farben: [F.gelb, '#ffffff', '#7dffb4'] });

  // H – Preisgeist versteckt sich hinter dem Rabatt
  const H = neu('H'); hinter(H, defs, 'hh', [[0, '#25060c'], [0.55, '#6b1626'], [1, '#b03a3a']], '#31080f'); const stH = strahlen(H, 14, 0.04), geH = preisgeist(H), raH = rabattschild(H), augH = S('g', {}, H), wH = wagen(H, { farbe: '#f5f2e9', schatten: '#c9c3b0', schnee: false, fahrer: '#d98a3c' }); const glH = Array.from({ length: 10 }, () => S('path', { d: 'M0 -26 L6 -6 L26 0 L6 6 L0 26 L-6 6 L-26 0 L-6 -6 Z', fill: '#fff8dc' }, H));

  // I – zwei Stapel
  const I = neu('I'); hinter(I, defs, 'ih', [[0, '#060d22'], [0.55, '#17305f'], [1, '#2f5ca8']], '#0a1735'); S('rect', { x: 110, y: BY - 20, width: 360, height: 56, rx: 14, fill: '#26508f' }, I); S('rect', { x: 560, y: BY - 20, width: 360, height: 56, rx: 14, fill: '#26508f' }, I);
  const NI = 13, stI = [0, 1].map((q) => Array.from({ length: NI }, (_, j) => scheibe(I, 190, 31, q === 1 && j >= NI - 4))); const geI = preisgeist(I), liI = S('path', { stroke: '#5dffab', 'stroke-width': 9, 'stroke-dasharray': '26 18', fill: 'none' }, I), liG = S('path', { stroke: F.gelb, 'stroke-width': 9, 'stroke-dasharray': '26 18', fill: 'none' }, I), rbI = S('g', {}, I); tf(rabattschild(rbI), 0, 0, 0.36);

  // L – Bitte: er hängt an seinem Auto
  const L = neu('L'); S('rect', { ...R0, y: -900, height: 3600, fill: F.marke }, L); S('rect', { ...R0, y: -900, height: 3600, fill: 'url(#fl-punkte)' }, L); const l1 = S('g', {}, L); stadt(l1, BY, '#174a8e', '#8fc0ff', 51, -1400, 5600); S('rect', { ...R0, y: BY - 4, height: 1500, fill: '#123f7c' }, L); const strL = Array.from({ length: 12 }, () => S('rect', { y: BY + 46, width: 130, height: 14, rx: 7, fill: F.gelb }, L)); const wiL = Array.from({ length: 14 }, (_, i) => S('rect', { height: 7, rx: 3, fill: '#fff', opacity: 0.35 }, L));
  const wL = wagen(L, { schnee: false }), mL = mensch(L, { mantel: '#7a4fc0', akzent: F.gelb }), flg = S('g', {}, L); S('path', { d: 'M-90 -10 L100 -46 L-34 30 Z', fill: '#fff' }, flg); S('path', { d: 'M-34 30 L100 -46 L-20 66 Z', fill: '#c9d6ea' }, flg); S('path', { d: 'M-34 30 L-20 66 L4 38 Z', fill: '#93a6c4' }, flg); const abL = autobrief(L), fuL = funken(L, { n: 24, seed: 14 });

  const fl = flut(svg), blitz = S('rect', { width: 1080, height: 1920, fill: '#fff8e0', opacity: 0 }, svg);

  // ---------- Text (HTML)
  const st = document.createElement('style'); st.textContent = '.ro .v.m { font-size: 116px; line-height: 130px; } .ro .l, .ro .z { text-shadow: 0 2px 10px rgba(0,0,0,.6); } .k1 { font-size: 78px; line-height: 88px; }'; document.head.appendChild(st);
  const ov = new Overlay(DATA, { chip: 'Kleingedruckt', folge: 25 });
  const hl = (html, tIn, tOut, cls = 'hl s') => ov.block({ cls, html, top: 335, tIn, tOut }), ro = (l, v, z, tIn, tOut) => ov.block({ cls: 'ro', top: 335, tIn, tOut, html: `<div class="l">${l}</div><div class="v m">${v}</div><div class="z">${z}</div>` });
  const kopf = '<span class="k1">KFZ-VERSICHERUNG</span><br><span class="y">TEURER?</span>';
  hl(kopf, -1, tNur - 0.1); hl('DU HAST NUR<br><span class="y">1 MONAT</span>', tNur + 0.02, tB - 0.12); hl(kopf, tJ + 0.25, 99);
  hl('PROGNOSE<br><span class="y">FÜR 2027</span>', tB + 0.15, tRund - 0.2); const zB = ro('ERWARTET DIE BRANCHE', '<span class="y">+<span id="zb">0</span> %</span>', 'JE NACH SCHUTZ', tRund - 0.12, tC - 0.12);
  hl('KÜNDIGEN ZUM<br><span class="y">JAHRESENDE?</span>', tC + 0.15, tVor - 0.16); ov.stamp({ text: 'VORBEI', kind: 'rot', top: 350, tIn: tVor, tOut: t30 - 0.2, rot: -6 }).el.style.fontSize = '112px'; hl('STICHTAG WAR<br><span class="r">30. NOVEMBER</span>', t30 - 0.05, tD - 0.12);
  hl('PREIS STEIGT,<br><span class="y">SCHUTZ GLEICH?</span>', tD + 0.15, tE - 0.14); ro('§ 40 VERSICHERUNGSVERTRAGSGESETZ', '<span class="y">ZWEITE TÜR</span>', 'SONDERKÜNDIGUNG', tE + 0.15, tU - 0.12).el.querySelector('.l').style.cssText = 'font-size:26px;letter-spacing:3px';
  hl('AB WANN LÄUFT<br><span class="y">DEIN MONAT?</span>', tU + 0.15, tN - 0.12);
  hl('NICHT AB<br><span class="r">NEUJAHR</span>', tN + 0.15, tG - 0.12); hl('SONDERN WENN DER<br><span class="y">BRIEF ANKOMMT</span>', tG + 0.15, tAn - 0.02).el.style.fontSize = '86px'; ov.stamp({ text: 'MONAT LÄUFT', kind: 'gruen', top: 365, tIn: tAn + 0.05, tOut: tH - 0.12, rot: -5 }).el.style.fontSize = '98px';
  hl('VERSTECKTE<br><span class="r">ERHÖHUNG</span>', tH + 0.15, tRab - 0.15); hl('HINTER DEINEM<br><span class="g">RABATT</span>', tRab, tI - 0.12);
  hl('BEITRAG<br><span class="y">BLEIBT GLEICH?</span>', tI + 0.15, tObw - 0.08); hl('MÜSSTE<br><span class="g">BILLIGER SEIN</span>', tObw + 0.05, tL - 0.12);
  const aI = [anker2d(290, 1180), anker2d(740, 1180)]; ov.tag({ html: 'LETZTES JAHR', cls: 'dark', anchor: aI[0], off: [0, 60], tIn: tI + 0.2, tOut: tL - 0.15 }); ov.tag({ html: 'DIESES JAHR', cls: 'dark', anchor: aI[1], off: [0, 60], tIn: tI + 0.35, tOut: tL - 0.15 });
  hl('SCHICK IHM<br><span class="y">DIESES VIDEO</span>', tL + 0.15, tJ - 0.12);
  st.textContent += ' .g { color: #5dffab; }';

  return { Sz, snA, wA, mzA, rgA, tafel, tage, fuA, soB, ferB, wB, autoB, rauB, mzB, tC1, mC, stC, krC, kaC, fuC, mzD, schD, wD, dgD, lichtE, tE2, mE, fuE, stU, uhU, frU, FW, kaN, krN, schl, uhG, kuG, klG, fuG, stH, geH, raH, wH, glH, stI, geI, liI, liG, rbI, NI, aI, l1, strL, wiL, wL, mL, flg, abL, fuL, fl, blitz, ov, zb: document.getElementById('zb'), sounds: SOUNDS };
}

function frame(t, c) {
  const s = szene(t), tau = t >= tJ ? t - DUR : t; for (const n in c.Sz) zeig(c.Sz[n], n === s);
  let blk = 0, kk = null; const K0 = (K) => { const k = atmen(kam(K, s === 'A' ? tau : t), tau); setze(c.Sz[s], k); kk = k; return k; };
  const schirmP = (x, y) => [540 + (x - kk.cx) * kk.z, 950 + (y - kk.cy) * kk.z];

  if (s === 'A') { K0(KA); c.snA.update(tau + 60); const n = LZ.filter((l) => tau >= l).length, last = Math.max(...LZ.filter((l) => tau >= l), -9), sink = 4.6 * eo3(clamp(n / NM)) + 0.9 * puls(tau, last, 0.16) + (tau > tTeuer ? 0.6 * Math.sin((tau - tTeuer) * 22) * Math.exp(-(tau - tTeuer) * 2.2) : 0), CX = 900, CS = 6.3, dach = BY + (-53.5 + sink) * CS;
    c.wA.set({ x: CX, y: BY, s: CS, sink, nick: -0.7 * clamp(n / NM) + 0.25 * Math.sin(tau * 9) * (n / NM) });
    c.mzA.forEach((m, i) => { const sp = i % 3, st = Math.floor(i / 3), zx = CX - 60 * CS + (sp - 1) * 70 + 5 * Math.sin(i * 2.7), zy = dach - st * 20, u = LZ[i] - tau, on = u < 0.42; zeig(m, on); if (!on) return; const f = Math.max(0, u) / 0.42; tf(m, zx + 60 * f * Math.sin(i * 5), zy - 760 * f, 1, 70 * f * Math.sin(i * 3) + (u <= 0 ? 1.5 * Math.sin(tau * 8 + st) * st * 0.12 : 0)); op(m, u <= 0 ? 1 : pr(zy - 760 * f, 560, 70)); });
    c.rgA.forEach((m, i) => { const st = tTeuer - 0.2 + i * 0.09, u = tau - st, on = u > 0 && u < 1.1; zeig(m, on); if (on) { const dir = i % 2 ? 1 : -1, x0 = CX - 60 * CS + dir * 60; tf(m, x0 + dir * (120 + 30 * (i % 5)) * u * 1.9, dach - 240 - 260 * u + 1150 * u * u, 1, u * 400 * dir); if (dach - 240 - 260 * u + 1150 * u * u > BY - 20) zeig(m, false); } });
    const tk = back(pr(tau, tDu - 0.12, 0.35), 1.6); zeig(c.tafel, tau > tDu - 0.12); tf(c.tafel, 805, 838, Math.max(0.001, tk), 3 * Math.sin(tau * 5) * (tau > tNur ? 1.6 : 0.6)); c.tage.forEach((g, i) => { const u = tau - TF(i); if (u <= 0) { tf(g, TX(i), TY(i), 1, 0); op(g, 1); return; } zeig(g, u < 1.2); tf(g, TX(i) - 330 * u - 620 * u * u, TY(i) + 60 * Math.sin(u * 5 + i) - 210 * u, 1 + 0.5 * u, -500 * u * (0.6 + (i % 3) * 0.3)); op(g, 1 - pr(u, 0.75, 0.35)); });
    c.fuA.update(tau, tTeuer, CX - 60 * CS, dach - 40, 1.6, 0.8); if (tau >= tTeuer) blk = 0.3 * (1 - pr(tau, tTeuer, 0.2)); }

  if (s === 'B') { const u = t - tB, weg = 300 + 640 * u + (t > tRund ? 560 * (t - tRund) ** 1.25 : 0), x = weg + 560, y = BY - hoehe(x - 340), z = lerp(1, 0.86, sstep(tRund - 0.2, tProz, t)), dr = steig(x - 340) * 0.97;
    c.wB.setAttribute('transform', `translate(${(540 - (x - 330) * z).toFixed(1)},${(1080 - y * z).toFixed(1)}) scale(${z.toFixed(4)})`); c.ferB.setAttribute('transform', `translate(${(-weg * 0.14).toFixed(1)},${(0.16 * (BY - y)).toFixed(1)})`); c.soB.setAttribute('cy', (640 + 0.1 * (BY - y)).toFixed(1)); c.soB.setAttribute('r', (130 + 5 * Math.sin(t * 3)).toFixed(1));
    const rd = (dr * Math.PI) / 180, vx = x - 340 + 340 * Math.cos(rd), vy = y - 340 * Math.sin(rd); c.autoB.set({ x: vx, y: vy, s: 6, weg: weg / 6, nick: -1.2 + 0.5 * Math.sin(t * 17), sink: 0.5 * Math.sin(t * 23), dreh: -dr });
    c.rauB.forEach((e, i) => { const k = mod(t * 2.2 + i / 10, 1); e.setAttribute('cx', (x - 690 - 190 * k).toFixed(1)); e.setAttribute('cy', (y + 320 * Math.sin(rd) * 1.02 - 30 - 80 * k).toFixed(1)); e.setAttribute('r', (12 + 34 * k).toFixed(1)); op(e, 0.5 * (1 - k)); });
    c.mzB.forEach((m, i) => { const k = mod(t * 0.9 + i / 10, 1), on = t > tRund - 0.1; zeig(m, on); if (on) tf(m, x - 380 - 520 * k, y - 250 - 200 * Math.sin(k * 3.1) + 330 * k * k, 1, 500 * k); });
    c.zb.textContent = String(Math.round(7 * eo3(pr(t, tRund - 0.1, t7 + 0.12 - tRund + 0.1)))); if (t >= tProz) blk = 0.22 * (1 - pr(t, tProz, 0.2)); }

  if (s === 'C') { K0(KC); const lz = tVor, g = pr(t, tC - 0.1, lz - 0.28 - tC), mx = lerp(-60, 500, 1 - Math.pow(1 - g, 1.4)), zu = t < lz - 0.22 ? 1 - 0.25 * sstep(tKt, lz - 0.22, t) : 0.75 * (1 - pr(t, lz - 0.22, 0.22) ** 2); const bb = t > lz ? 7 * Math.exp(-(t - lz) * 7) * Math.sin((t - lz) * 60) : 0; tf(c.tC1.g, 800 + bb, BY, 1.12); c.tC1.auf(Math.max(0, zu));
    const an = t > lz - 0.28, fa = eo3(pr(t, lz, 0.3)); c.mC.set({ x: mx - 60 * fa, y: BY + 4, s: 1.04, ph: mx / 36, gang: an ? 0 : 1.2, lehne: an ? lerp(14, -13, fa) + 9 * sstep(lz + 0.4, lz + 0.9, t) : 12, kopf: an ? -6 * fa : 4, arm: an ? [lerp(112, 70, fa), lerp(-240, -330, fa)] : [118, -250], arm2: an ? [lerp(100, 88, fa), lerp(-200, -350, fa)] : null }); c.stC(t, lz, 660, 930, BY, 0.9);
    const k3 = back(pr(t, t30 - 0.1, 0.35), 1.6); zeig(c.kaC.g, t > t30 - 0.1); c.kaC.set(800, 930, Math.max(0.001, 0.84 * k3), 2.5 * Math.sin(t * 4)); c.kaC.blatt('1', '30', clamp((t - tNov - 0.22) / 0.75)); c.krC(t, tNov - 0.05, 800, 968, t < tNov + 0.22 ? 112 : 0.01); if (t > tNov + 0.22) c.krC(-9, 0, 0, 0, 0);
    c.fuC.update(t, tNov + 0.1, 800, 950, 1.5, 0.7); if (t >= lz) blk = 0.35 * (1 - pr(t, lz, 0.2)); }

  if (s === 'D') { K0(KD); const gr = 8 * eo3(pr(t, tD, 0.4)) + 14 * eio(pr(t, tPreis - 0.3, 0.95)); c.mzD.forEach((m, i) => { const sp = i % 3, st = Math.floor(i / 3), k = clamp(gr - st - sp * 0.18); zeig(m, k > 0); if (k > 0) tf(m, 270 + (sp - 1) * 112 + 4 * Math.sin(i * 3), BY - 26 - st * 25 - 260 * (1 - eo3(k)), 1, 2 * Math.sin(t * 5 + st * 0.5) * st * 0.04); });
    const w = 1 + 0.07 * puls(t, tSchutz, 0.35); c.schD.auf(back(pr(t, tD - 0.05, 0.4), 1.3)); tf(c.schD.g, 810, BY - 130, 0.98 * w, 2.4 * Math.sin(t * 3)); c.wD.set({ x: 985, y: BY - 26, s: 3.15, licht: false }); c.dgD.forEach((e, i) => { const k = mod(t * 1.5 + i * 0.37, 1), x = 570 + ((i * 97) % 480), dx = (x - 810) / 265, r = BY - 130 - 405 * Math.sqrt(Math.max(0, 1 - dx * dx * 0.82)), ab = Math.abs(dx) < 1 ? r : BY - 40, y = lerp(565, ab, k); tf(e, x, y, 1.1, 0); op(e, 0.85 * clamp((1 - k) * 8) * clamp(k * 5)); }); }

  if (s === 'E') { K0(KE); const a = t < tE + 0.18 ? 0 : 1.0 * back(pr(t, tE + 0.18, 0.32), 1.5), off = clamp(a, 0, 1.12); c.tE2.auf(Math.max(0, off)); op(c.lichtE, 0.3 * clamp(off)); c.lichtE.setAttribute('d', `M${560} ${BY} L${842} ${BY} L${842 + 110} ${BY + 1000} L${-170} ${BY + 1000} Z`); const g = pr(t, tE + 0.3, tRaus + 0.15 - tE), mx = lerp(250, 700, g * g * 0.35 + g * 0.65), sc = lerp(1.04, 0.8, sstep(0.6, 1, g)); c.mE.set({ x: mx, y: BY + 10 - 14 * sstep(0.7, 1, g), s: sc, ph: mx / 34, gang: t > tE + 0.3 && g < 1 ? 1 : 0, lehne: t > tE + 0.3 ? 8 : -4, kopf: -4, arm: t > tTrotz ? [60, -400 + 12 * Math.sin(t * 14)] : null, arm2: t > tTrotz ? [-40, -410 - 12 * Math.sin(t * 14)] : null }); c.fuE.update(t, tE + 0.24, 700, 900, 2.1, 0.9); if (t >= tE + 0.2) blk = 0.35 * (1 - pr(t, tE + 0.2, 0.22)); }

  if (s === 'U') { K0(KU); tf(c.stU, 540, 950, 1, t * 22); const e = back(pr(t, tU - 0.05, 0.4), 1.3); c.uhU.set(540, 965, Math.max(0.001, 1.04 * e), 3 * Math.sin(t * 9)); c.uhU.knopf(0); c.uhU.zeiger((t - tU) * 560, 0); c.frU.forEach(({ g, s: q }) => tf(g, 540 + q * 350, 800 - 22 * Math.sin(t * 5 + q), Math.max(0.001, back(pr(t, tWann + (q > 0 ? 0.15 : 0), 0.3), 2)), q * 14 + 5 * Math.sin(t * 6))); }

  if (s === 'N') { K0(KN); for (const [q, f] of c.FW) f(t, q, 1.0); const e = back(pr(t, tN - 0.05, 0.35), 1.3); c.kaN.set(540, lerp(1700, 940, e), 1.0, 2 * Math.sin(t * 3) + 7 * puls(t, tNeu + 0.15, 0.25)); c.kaN.blatt('1', '1', 0); c.krN(t, tNeu + 0.05, 540, 985, 165); if (t >= tNeu + 0.16) blk = 0.25 * (1 - pr(t, tNeu + 0.16, 0.2)); }

  if (s === 'G') { K0(KG); const land = t >= tAn, k = pr(t, tBr - 0.12, tAn - tBr + 0.12), raus = pr(t, tTag - 0.1, tBr - tTag); const uy = 1130, kn = uy - 356 * 0.72, dk = land ? Math.max(0, 1 - (t - tAn) * 0.4) : 0, hit = puls(t, tAn, 0.3); c.uhG.set(540, uy, 0.72, 2.6 * hit * Math.sin(t * 50)); c.uhG.knopf(land ? 0.9 : 0); const u = Math.max(0, t - tAn); c.uhG.zeiger(u * 150, (u * 150) / 360, F.gruen);
    const y = t < tBr - 0.12 ? lerp(560, 690, raus) : lerp(690, kn - 52, k * k), r = t < tBr - 0.12 ? 0 : 9 * Math.sin(k * 9) * (1 - k); tf(c.kuG, 540 + 34 * Math.sin(k * 7) * (1 - k), y + (land ? 24 : 0), 1, r); op(c.kuG, raus > 0.02 ? 1 : 0); c.kuG.style.clipPath = ''; c.klG.setAttribute('transform', `translate(0,${(-34 * Math.sin(Math.PI * clamp(raus * 0.8))).toFixed(1)})`); zeig(c.klG, true); c.fuG.update(t, tAn + 0.02, 540, kn - 10, 1.8, 0.8); if (land) blk = 0.35 * (1 - pr(t, tAn, 0.2)); }

  if (s === 'H') { K0(KH); tf(c.stH, 540, 950, 1, t * 10); const ein = back(pr(t, tH, 0.35), 1.4), gz = t > tErh - 0.1 ? sstep(tErh - 0.1, tErh + 0.35, t) : 0, hid = eio(pr(t, tVerst - 0.02, 0.42)), lug = 0.5 + 0.5 * Math.sin((t - tHint) * 4.4 - 1.5), p2 = t > tHint ? lug * sstep(tHint, tHint + 0.3, t) : 0;
    const rx = lerp(1500, 650, eo3(pr(t, tErh - 0.15, 0.45))); tf(c.raH, rx, 960, 1.02 + 0.05 * puls(t, tRab, 0.35), 2 * Math.sin(t * 2.4));
    const gx = lerp(lerp(540, 270, gz), 650, hid), gy = lerp(950, 930, hid) - 120 * Math.sin(Math.PI * hid); const px = gx - 275 * p2, kopfw = -24 * p2; c.geH.set({ x: px, y: gy - 10 * p2, s: Math.max(0.001, 1.35 * ein * lerp(1, 0.86, hid)), r: kopfw + (hid < 0.02 ? 4 * Math.sin(t * 13) * (t < tErh ? 1 : 0.4) : 0), bx: hid > 0.5 ? -0.9 : gz > 0.5 ? 0.9 : 0, by: 0, zu: puls(t, tH + 0.42, 0.14) + puls(t, tRab + 0.62, 0.16), frech: 1 + 0.25 * Math.sin(t * 6) });
    const f = pr(t, tUnf - 0.15, 1.35), ax = lerp(-40, 1560, f); zeig(c.wH.g, f > 0); if (f > 0) c.wH.set({ x: ax, y: BY + 46, s: 4.3, weg: ax / 4.3, nick: -0.8, sink: 0.3 * Math.sin(t * 20), licht: true }); c.glH.forEach((e, i) => { const q = t - tUnf - i * 0.09, o = q > 0 && q < 0.6; zeig(e, o && f > 0); if (o) tf(e, lerp(-40, 1560, clamp((i * 0.09 + 0.15) / 1.35)) - 240 + 60 * Math.sin(i * 4), BY - 130 - 70 * Math.sin(i * 2.3) - 50 * q, Math.sin((q / 0.6) * Math.PI) * 1.1 + 0.001, q * 120); }); if (t > tH && t < tH + 0.4) blk = 0.2 * (1 - pr(t, tH + 0.15, 0.2)); }

  if (s === 'I') { K0(KI); const H = 30, N = c.NI, auf = (q, j) => eo3(pr(t, tI - 0.1 + q * 0.1 + j * 0.018, 0.28)); const weg = eio(pr(t, tBill - 0.12, 0.4)); // rote Scheiben fliegen mit dem Geist hoch = so niedrig müsste es sein
    for (const q of [0, 1]) c.stI[q].forEach((m, j) => { const a = auf(q, j), rot = q === 1 && j >= N - 4, hb = rot ? 50 * weg : 0; zeig(m, a > 0); tf(m, (q ? 740 : 290) + 5 * Math.sin(j * 2.3 + q), BY - 20 - j * H - 500 * (1 - a) - hb, 1, rot ? 3 * Math.sin(t * 9) * weg : 0); });
    const top = BY - 20 - N * H, e = back(pr(t, tI + 0.45, 0.4), 1.5); c.geI.set({ x: 740, y: lerp(top - 900, top - 102, clamp(e, 0, 1.2)) - 50 * weg, s: 0.6, r: 4 * Math.sin(t * 8), bx: -0.8 * (1 - weg), by: 0.8 * weg, zu: puls(t, tObw + 0.1, 0.16), frech: 1.1 });
    const lk = eo3(pr(t, tGleich - 0.05, 0.35)) * (1 - sstep(tObw, tObw + 0.2, t)); zeig(c.liG, lk > 0.01); c.liG.setAttribute('d', `M170 ${top - 12} L${(170 + 700 * lk).toFixed(1)} ${top - 12}`); const mk = eo3(pr(t, tBill, 0.35)), my = BY - 20 - (N - 4) * H - 12; zeig(c.liI, mk > 0.01); c.liI.setAttribute('d', `M900 ${my} L${(900 - 480 * mk).toFixed(1)} ${my}`); const rb = back(pr(t, tBill + 0.05, 0.3), 2); zeig(c.rbI, rb > 0 && t > tBill); tf(c.rbI, 515, my - 108, Math.max(0.001, rb), -7 + 4 * Math.sin(t * 4));
    for (const q of [0, 1]) { const [x, y] = schirmP(q ? 740 : 290, 1150); c.aI[q].x = x; c.aI[q].y = y; } if (t >= tBill) blk = 0.16 * (1 - pr(t, tBill, 0.2)); }

  if (s === 'L') { K0(KL); const u = t - tL, v = 620, weg = v * u; c.l1.setAttribute('transform', `translate(${(-weg * 0.35).toFixed(1)},0)`); c.strL.forEach((e, i) => e.setAttribute('x', (mod(i * 260 - weg * 1.7, 3120) - 900).toFixed(1))); c.wiL.forEach((e, i) => { e.setAttribute('x', (mod(i * 377 - weg * 2.4, 2000) - 500).toFixed(1)); e.setAttribute('y', (620 + ((i * 83) % 560)).toFixed(1)); e.setAttribute('width', (60 + (i % 5) * 34).toFixed(0)); });
    const ax = lerp(-100, 960, eo3(pr(t, tL - 0.1, 0.55))), hb = 0.5 * Math.sin(t * 21); c.wL.set({ x: ax, y: BY, s: 4.9, weg: (weg * 1.7 + ax) / 4.9, nick: -1.4, sink: hb });
    const fx = ax - 112 * 4.9 - 8, fy = BY - 24 * 4.9, wed = 6 * Math.sin(t * 15), W = 78 + wed, sc = 0.86, rad = (W * Math.PI) / 180; // Figur waagerecht: Hände an der Stoßstange, Beine wehen
    const hx = 30, hy = -420, rx = hx * Math.cos(rad) - hy * Math.sin(rad), ry = hx * Math.sin(rad) + hy * Math.cos(rad); c.mL.set({ x: 0, y: 0, s: sc, ph: t * 13, gang: 0.7, lehne: 0, kopf: -22, arm: [30, -420], arm2: [52, -410] }); const m = c.mL.g.getAttribute('transform'); c.mL.g.setAttribute('transform', `translate(${(fx - rx * sc).toFixed(1)},${(fy - ry * sc).toFixed(1)}) rotate(${W.toFixed(2)}) ` + m.replace(/^translate\([^)]*\)/, ''));
    const tz = tJem + 0.45, k = clamp((t - tL - 0.15) / (tz - tL - 0.15)), e = eio(k), q = wurf([-60, 700], [ax - 250, 900], 110, e), an = t >= tz; zeig(c.flg, k > 0 && !an); tf(c.flg, q[0], q[1], 1.05, lerp(-24, 36, e)); zeig(c.abL, an); tf(c.abL, ax - 285, 800 - 12 * Math.sin(t * 5), Math.max(0.001, 0.52 * back(pr(t, tz, 0.3), 1.9)), -5 + 3 * Math.sin(t * 7)); c.fuL.update(t, tz, ax - 270, 840, 1.2, 0.7); }

  c.blitz.setAttribute('opacity', blk.toFixed(3)); zeig(c.blitz, blk > 0.002);
  let fk = 0, ff = FLUTEN[0]; for (const f of FLUTEN) { const k = (t - (f[0] - 0.2)) / 0.4; if (k > 0 && k < 1) { fk = k; ff = f; } }
  c.fl(fk, ff[1], ff[2]);
  c.ov.update(t, null, KAM2D);
}

boot({ DUR, build, frame });
