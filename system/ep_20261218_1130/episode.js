// EPISODE (STIL FLACH) – Kleingedruckt #23: Strom ab Januar teurer? Du kommst trotzdem aus dem Vertrag.
// Fakten (Verbraucherzentrale „Preiserhöhungen bei Strom und Gas – was ist erlaubt?“, Stand 19.11.2025, gelesen 18.12.2026; § 41 Abs. 5 EnWG):
//   Preisänderung -> in der Regel Sonderkündigungsrecht bis zum Wirksamwerden; Beispiel 1.1. -> Kündigung bis 31.12. beim Unternehmen eingegangen;
//   Ankündigung bei Haushaltskunden mindestens 1 Monat vorher (Grundversorgung 6 Wochen); Beispiele: werbeähnliche Flyer, Erhöhung als Randnotiz.
// PLAN (ein Absatz = eine Handlung, Bewegung startet auf dem Wort). Gerader Tag -> kein Kaltstart (K8).
//  1 Hook      A  Wohnung bei Nacht: Stromkabel fesselt dich an den rasenden Zähler, Münzen wandern hinein; „Vertrag“: Stecker platzt ab, Funken, Kabel fällt.
//  2 Recht     B  Glühbirne und Gasflamme · M  Vertrag groß, Preistreppe steigt; „kündigen“: Vertrag reißt durch.
//  3 Werbung   C  Briefkasten speit Werbezettel · P  bunter Zettel dreht sich um: Preisbrief mit „!“.
//  4 Randnotiz D  Brief im Makro, Lupe gleitet zum Rand, winzige Zeile wird rot.
//  5 1 Monat   E  30 Tage als Kacheln, Umschlag springt sie ab, am Ende der rote Preispfeil.
//  6 Frage     U  Sanduhr dreht sich.
//  7 Stichtag  G  Abreißkalender: 1 -> zurück auf 31, Feuerwerk über der Stadt.
//  8 Achtung   H  Einwurf in den Briefkasten, rotes Kreuz · R  Umschlag rast durch den Schneesturm ins Postfach des Anbieters, Stempel ANGEKOMMEN.
//  9 Bitte     L  Marken-Blau: Handy schickt das Video zum Freund mit Brief, aus „?“ wird „!“.
// 10 Loop      A  (tau = t − DUR).
import { boot } from '../stil3d/core/boot.js';
import { Overlay } from '../stil3d/core/overlay.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { clamp, lerp, pr, sstep, eo3, eio, back, mulberry32 } from '../stil3d/core/util.js';
import { S, F, buehne2d, KAM2D, anker2d, schnee, flut } from '../flach/flach.js';
import { mod, puls, zeig, tf, op, verlauf, mensch, reihe, funken } from '../flach/objekte.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);
// ---------- Zeitplan
const tB = absatz(2) - 0.06, tC = absatz(3) - 0.06, tD = absatz(4) - 0.04, tE = absatz(5) - 0.06, tU = absatz(6) - 0.08, tG = absatz(7) - 0.06, tH = absatz(8) - 0.04, tL = absatz(9) - 0.06, tJ = absatz(10) - 0.05;
const tTeuer = wt('teurer'), tTrotz = wt('trotzdem'), tFrei = wt('Vertrag') + 0.02;
const tGas = wt('Gas'), tM = wt('Steigt') - 0.06, tPreis = wt('Preis'), tRegel = wt('Regel'), tRiss = wt('kündigen') + 0.05;
const tP = wt('Manche') - 0.08, tDreh = wt('aus', 1), tWerb = wt('Werbung');
const tErh = wt('Erhöhung'), tKlein = wt('kleine'), tRand = wt('Randnotiz');
const tAnb = wt('Anbieter'), tMind = wt('mindestens'), tMonat = wt('Monat'), tVor = wt('vorher');
const tReag = wt('reagieren');
const t1 = wt('1'), tZaehlt = wt('zählt'), t31 = wt('31'), tDez = wt('Dezember');
const tAb = wt('Abschicken'), tNicht = wt('nicht'), tR = wt('Bis', 1) - 0.06, tKue = wt('Kündigung'), tAn = wt('angekommen');
const tJem = wt('jemandem'), tBrief = wt('Brief', 1), tHat = wt('hat');
const szene = (t) => (t < tB ? 'A' : t < tM ? 'B' : t < tC ? 'M' : t < tP ? 'C' : t < tD ? 'P' : t < tE ? 'D' : t < tU ? 'E' : t < tG ? 'U' : t < tH ? 'G' : t < tR ? 'H' : t < tL ? 'R' : t < tJ ? 'L' : 'A');
const FLUTEN = [[tB, '#7a4a12', F.gelb], [tM, '#0f5f6e', F.gelb], [tC, '#b5341f', F.gelb], [tD, '#1f3f7a', F.gelb], [tE, '#1f7a52', F.gelb], [tU, '#5b2a86', F.gelb], [tG, '#0d1a40', '#ff5a3c'], [tH, '#2d5d9a', F.gelb], [tL, F.marke, F.gelb], [tJ, '#33206a', F.gelb]];

// ---------- Kamera: Schlüssel [t, cx, cy, z, dauer] – Weltpunkt (cx, cy) liegt bei (540, 950)
function kam(keys, t) {
  let c = { cx: keys[0][1], cy: keys[0][2], z: keys[0][3] };
  for (let i = 1; i < keys.length; i++) { const [k0, cx, cy, z, d = 0.45] = keys[i], k = sstep(k0 - 0.04, k0 + d, t); if (k <= 0) break;
    c = { cx: lerp(c.cx, cx, k), cy: lerp(c.cy, cy, k), z: Math.exp(lerp(Math.log(c.z), Math.log(z), k)) }; }
  return c;
}
const KA = [[-9, 560, 960, 1.0], [tTeuer, 660, 940, 1.14, 0.4], [tTrotz, 500, 975, 1.08, 0.5], [tFrei, 540, 960, 1.0, 0.3]];
const KB = [[0, 400, 950, 1.1], [tGas - 0.1, 680, 960, 1.1, 0.35]];
const KM = [[0, 540, 950, 1.0], [tPreis, 590, 930, 1.06], [tRegel - 0.1, 540, 945, 1.1, 0.3], [tRiss + 0.1, 540, 950, 1.0, 0.3]];
const KC = [[0, 540, 960, 1.0], [wt('warnt') - 0.1, 540, 910, 1.1]];
const KP = [[0, 540, 950, 0.96], [tDreh, 540, 950, 1.05, 0.5]];
const KD = [[0, 540, 950, 1.0], [tErh - 0.1, 600, 1000, 1.25, 0.7], [tKlein - 0.05, 655, 1045, 1.5, 0.6]];
const KE = [[0, 520, 950, 1.0], [tAnb, 520, 850, 1.08], [tMind, 540, 900, 1.02], [tVor - 0.15, 620, 930, 1.1]];
const KU = [[0, 540, 950, 0.95], [tReag - 0.1, 540, 940, 1.1]];
const KG = [[0, 540, 960, 1.0], [t1, 560, 960, 1.08], [tZaehlt, 540, 950, 1.14, 0.35], [tDez - 0.1, 540, 950, 0.96, 0.4]];
const KH = [[0, 480, 970, 1.0], [tAb, 600, 1000, 1.14], [tNicht - 0.05, 690, 1000, 1.2, 0.3]];
const KL = [[0, 540, 960, 1.0], [tJem, 620, 960, 1.05], [tBrief - 0.1, 700, 950, 1.15]];
const atmen = (c, t) => ({ ...c, z: c.z * (1 + 0.006 * Math.sin(t * 0.8)) });
const setze = (g, c) => g.setAttribute('transform', `translate(${(540 - c.cx * c.z).toFixed(2)},${(950 - c.cy * c.z).toFixed(2)}) scale(${c.z.toFixed(5)})`);

// ---------- Töne
const SOUNDS = [], ton = (t, art, g = 0.6) => SOUNDS.push([+Math.max(0, t).toFixed(3), art, g]);
for (let i = 0; i < 9; i++) ton(0.08 + 0.13 * i, 'tick', 0.3);
ton(tTeuer, 'hit', 0.5); ton(tTeuer + 0.12, 'pop', 0.5); ton(tTrotz, 'swipe', 0.4); ton(tFrei - 0.16, 'whoosh', 0.5); ton(tFrei, 'hit', 0.8); ton(tFrei + 0.3, 'ding', 0.45);
ton(tB - 0.12, 'whoosh', 0.6); ton(tB + 0.22, 'pop', 0.6); ton(tGas, 'whoosh', 0.4); ton(tGas + 0.06, 'pop', 0.55);
ton(tM - 0.12, 'whoosh', 0.55); for (let i = 0; i < 5; i++) ton(tPreis - 0.15 + 0.1 * i, 'tick', 0.45); ton(tRegel, 'swipe', 0.35); ton(tRiss, 'cut', 0.8); ton(tRiss + 0.06, 'hit', 0.5);
ton(tC - 0.12, 'whoosh', 0.6); for (let i = 0; i < 6; i++) ton(tC + 0.25 + 0.2 * i, 'pop', 0.32); ton(tP, 'swipe', 0.6); ton(tDreh, 'whoosh', 0.55); ton(tWerb, 'thud', 0.75);
ton(tD - 0.12, 'whoosh', 0.6); ton(tErh - 0.1, 'swipe', 0.4); ton(tKlein, 'swipe', 0.4); ton(tRand, 'ding', 0.6); ton(tRand + 0.02, 'hit', 0.4);
ton(tE - 0.12, 'whoosh', 0.6); for (let i = 0; i < 15; i++) ton(tE + 0.35 + (tMonat - tE - 0.35) * (i / 15), 'tick', 0.36); ton(tMonat + 0.1, 'pop', 0.5); ton(tVor, 'thud', 0.6);
ton(tU - 0.12, 'whoosh', 0.6); ton(tU + 0.2, 'swipe', 0.4); for (let i = 0; i < 4; i++) ton(tU + 0.55 + 0.3 * i, 'tick', 0.4);
ton(tG - 0.12, 'whoosh', 0.6); ton(t1, 'thud', 0.6); ton(tZaehlt, 'swipe', 0.6); ton(t31, 'thud', 0.75); ton(t31 + 0.3, 'swipe', 0.35); for (const d of [0, 0.28, 0.5, 0.74]) ton(tDez + d, 'hit', 0.45);
ton(tH - 0.12, 'whoosh', 0.6); ton(tH + 0.15, 'pop', 0.55); ton(tAb + 0.1, 'swipe', 0.5); ton(tAb + 0.5, 'pop', 0.4); ton(tNicht, 'cut', 0.6); ton(tNicht + 0.11, 'hit', 0.6);
ton(tR - 0.1, 'whoosh', 0.7); ton(tR + 0.6, 'swipe', 0.35); ton(tKue, 'swipe', 0.4); ton(tAn - 0.2, 'whoosh', 0.5); ton(tAn + 0.05, 'thud', 0.8); ton(tAn + 0.3, 'ding', 0.6);
ton(tL - 0.12, 'whoosh', 0.6); ton(tL + 0.3, 'swipe', 0.5); ton(tJem + 0.5, 'pop', 0.55); ton(tBrief, 'pop', 0.5); ton(tHat, 'ding', 0.5); ton(tJ - 0.12, 'whoosh', 0.6);
window.__ffSchnitte = [tTeuer, tTrotz, tFrei, tB, tGas, tM, tPreis, tRiss, tC, wt('warnt') - 0.1, tP, tDreh, tD, tErh, tKlein, tE, tAnb, tMind, tVor, tU, tReag, tG, t1, tZaehlt, tDez, tH, tAb, tNicht, tR, tKue, tAn, tL, tJem, tBrief, tJ];

// ---------- Bausteine
const ZIFFER = { 'font-family': 'FF Inter Display', 'font-weight': 900, 'text-anchor': 'middle' };
const HAKEN = 'M-40 2 L-12 30 L44 -30';
const BLITZ = 'M14 -60 L-34 10 L-6 10 L-16 60 L36 -14 L6 -14 Z';
const R0 = { x: -800, width: 2700 };
function hinter(p, defs, id, stops, boden, bodenY = 1240) {
  S('rect', { ...R0, y: -400, height: 2800, fill: verlauf(defs, id, stops) }, p); S('rect', { ...R0, y: -400, height: 2800, fill: 'url(#fl-punkte)' }, p);
  if (boden) S('rect', { ...R0, y: bodenY, height: 1000, fill: boden }, p);
}
function strahlen(p, n = 12, o = 0.05) { const g = S('g', {}, p); for (let i = 0; i < n; i++) S('path', { d: 'M0 0 L-80 -1600 L80 -1600 Z', fill: '#fff', opacity: o, transform: `rotate(${(i * 360) / n})` }, g); return g; }
function pfeilHoch(p, farbe = F.rot) { const g = S('g', {}, p); S('path', { d: 'M0 -110 L88 -8 L40 -8 L40 100 L-40 100 L-40 -8 L-88 -8 Z', fill: '#000', opacity: 0.25, transform: 'translate(9,11)' }, g); S('path', { d: 'M0 -110 L88 -8 L40 -8 L40 100 L-40 100 L-40 -8 L-88 -8 Z', fill: farbe, stroke: '#fff', 'stroke-width': 9, 'stroke-linejoin': 'round' }, g); S('path', { d: 'M0 -110 L88 -8 L40 -8 L40 100 L0 100 Z', fill: '#000', opacity: 0.12 }, g); return g; }
function umschlag(p, s = 1) { const o = S('g', {}, p), g = S('g', { transform: `scale(${s})` }, o); S('rect', { x: -92, y: -56, width: 192, height: 128, rx: 10, fill: '#000', opacity: 0.25 }, g); S('rect', { x: -96, y: -64, width: 192, height: 128, rx: 10, fill: '#fbf6e6' }, g); S('path', { d: 'M-96 60 L-14 -4 M96 60 L14 -4', stroke: '#d8cdb0', 'stroke-width': 6, fill: 'none' }, g); S('path', { d: 'M-96 -56 L0 18 L96 -56 Q96 -64 86 -64 L-86 -64 Q-96 -64 -96 -56 Z', fill: '#e8dcbb' }, g); S('circle', { cx: 0, cy: 12, r: 17, fill: F.rot }, g); return o; }
function schildH(p, r, farbe = F.gruen) { const g = S('g', {}, p); S('circle', { r: r * 1.1, cx: 6, cy: 8, fill: '#000', opacity: 0.25 }, g); S('circle', { r, fill: farbe, stroke: '#fff', 'stroke-width': r * 0.11 }, g); S('path', { d: HAKEN, fill: 'none', stroke: '#fff', 'stroke-width': 18, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', transform: `scale(${r / 72})` }, g); return g; }
function muenze(p, r = 26) { const g = S('g', {}, p); S('circle', { r, fill: '#c9971f' }, g); S('circle', { r: r * 0.84, fill: '#f2c94c' }, g); S('text', { ...ZIFFER, y: r * 0.42, 'font-size': r * 1.2, fill: '#8a6212' }, g, '€'); return g; }
function kreuz(p) { const g = S('g', { stroke: F.rot, 'stroke-width': 34, 'stroke-linecap': 'round' }, p), a = S('line', {}, g), b = S('line', {}, g); const L = (l, x1, y1, x2, y2) => { l.setAttribute('x1', x1.toFixed(1)); l.setAttribute('y1', y1.toFixed(1)); l.setAttribute('x2', x2.toFixed(1)); l.setAttribute('y2', y2.toFixed(1)); };
  return (t, t0, x, y, s) => { const k1 = eo3(pr(t, t0, 0.14)), k2 = eo3(pr(t, t0 + 0.11, 0.14)); zeig(a, k1 > 0); zeig(b, k2 > 0); L(a, x - s, y - s, x - s + 2 * s * k1, y - s + 2 * s * k1); L(b, x + s, y - s, x + s - 2 * s * k2, y - s + 2 * s * k2); }; }
// Stromzähler mit Rollenwerk (5 + 1 Stellen) und Drehscheibe. Ursprung = Mitte, 400 × 500
function zaehler(p, defs) {
  const g = S('g', {}, p); S('rect', { x: -188, y: -236, width: 400, height: 500, rx: 38, fill: '#000', opacity: 0.3 }, g); S('rect', { x: -200, y: -250, width: 400, height: 500, rx: 38, fill: '#dfe4ec' }, g); S('path', { d: 'M40 -250 L162 -250 Q200 -250 200 -212 L200 212 Q200 250 162 250 L40 250 Z', fill: '#000', opacity: 0.07 }, g);
  S('rect', { x: -168, y: -216, width: 336, height: 322, rx: 22, fill: '#1a2233' }, g); const rot = S('rect', { x: -168, y: -216, width: 336, height: 322, rx: 22, fill: '#ff2a1a', opacity: 0 }, g);
  const cp = S('clipPath', { id: 'zw' }, defs); S('rect', { x: -146, y: -176, width: 292, height: 92, rx: 8 }, cp); S('rect', { x: -146, y: -176, width: 292, height: 92, rx: 8, fill: '#05070c' }, g);
  const zg = S('g', { 'clip-path': 'url(#zw)' }, g), Z = []; for (let i = 0; i < 6; i++) { const x = -121 + i * 48.5; S('rect', { x: x - 21, y: -172, width: 43, height: 84, rx: 5, fill: i === 5 ? F.rot : '#262f42' }, zg); Z.push([0, 1].map(() => S('text', { ...ZIFFER, x, y: -106, 'font-size': 66, fill: '#fff' }, zg, '0'))); }
  S('path', { d: 'M-146 -134 L146 -134', stroke: '#fff', 'stroke-width': 2, opacity: 0.12 }, g);
  S('rect', { x: -130, y: -46, width: 260, height: 60, rx: 8, fill: '#05070c' }, g); S('ellipse', { cx: 0, cy: -14, rx: 122, ry: 15, fill: '#aab4c4' }, g); S('ellipse', { cx: 0, cy: -19, rx: 122, ry: 15, fill: '#d9e0ea' }, g); const m = S('rect', { y: -12, height: 12, rx: 3, fill: F.rot }, g);
  S('path', { d: BLITZ, fill: F.gelb, transform: 'translate(0,62) scale(0.5)' }, g); S('rect', { x: -110, y: 136, width: 220, height: 16, rx: 8, fill: '#aeb7c6' }, g); S('rect', { x: -80, y: 166, width: 160, height: 12, rx: 6, fill: '#c3cad6' }, g); for (const x of [-170, 170]) S('circle', { cx: x, cy: 220, r: 10, fill: '#8d98aa' }, g);
  S('path', { d: 'M-150 -206 L-60 -206 L-150 -60 Z', fill: '#fff', opacity: 0.1 }, g);
  return { g, set(v, dreh, alarm) { for (let i = 0; i < 6; i++) { const w = v / Math.pow(10, 5 - i), b = Math.floor(w), f = i === 5 ? w - b : Math.max(0, ((v % Math.pow(10, 5 - i)) / Math.pow(10, 5 - i) - 1 + Math.pow(10, i - 5)) * Math.pow(10, 5 - i)); Z[i][0].textContent = String(mod(b, 10)); Z[i][1].textContent = String(mod(b + 1, 10)); Z[i][0].setAttribute('y', (-106 - 88 * f).toFixed(1)); Z[i][1].setAttribute('y', (-18 - 88 * f).toFixed(1)); }
    const a = mod(dreh, 6.283), x = Math.sin(a), w = 30 * Math.abs(Math.cos(a)); zeig(m, Math.cos(a) > 0); m.setAttribute('x', (x * 112 - w / 2).toFixed(1)); m.setAttribute('width', w.toFixed(1)); rot.setAttribute('opacity', (alarm * 0.5).toFixed(3)); } };
}
function birne(p) { const g = S('g', {}, p), gl = S('circle', { cy: -60, r: 290, fill: '#ffd98a', opacity: 0.16 }, g), g2 = S('circle', { cy: -60, r: 205, fill: '#ffe9b0', opacity: 0.22 }, g); S('path', { d: 'M-72 92 Q-74 44 -112 8 A150 150 0 1 1 112 8 Q74 44 72 92 Z', fill: '#ffe07a' }, g); S('path', { d: 'M0 -210 A150 150 0 0 1 112 8 Q74 44 72 92 L30 92 Q120 -60 0 -210 Z', fill: '#f2b93c', opacity: 0.6 }, g);
  S('path', { d: 'M-40 88 L-46 -30 L-16 -64 L0 -24 L16 -64 L46 -30 L40 88', fill: 'none', stroke: '#b8640f', 'stroke-width': 9, 'stroke-linejoin': 'round' }, g); S('ellipse', { cx: -62, cy: -120, rx: 20, ry: 42, fill: '#fff', opacity: 0.75, transform: 'rotate(28 -62 -120)' }, g); for (let i = 0; i < 4; i++) S('rect', { x: -72 + i * 4, y: 92 + i * 26, width: 144 - i * 8, height: 22, rx: 9, fill: i % 2 ? '#8d98aa' : '#b9c2d0' }, g); S('path', { d: 'M-36 196 L36 196 L18 222 L-18 222 Z', fill: '#2a303c' }, g);
  return { g, set(t) { gl.setAttribute('r', (290 + 16 * Math.sin(t * 5)).toFixed(1)); g2.setAttribute('r', (205 + 10 * Math.sin(t * 5 + 1)).toFixed(1)); } }; }
// Gasbrenner mit Flammenkranz. Ursprung = Mitte Unterkante
function gas(p) { const g = S('g', {}, p), gl = S('ellipse', { cy: -190, rx: 250, ry: 210, fill: '#3aa0ff', opacity: 0.16 }, g), P = []; const fl = (x, w, h, ph) => P.push({ a: S('path', { fill: '#1f7dff' }, g), b: S('path', { fill: '#7fd4ff' }, g), c: S('path', { fill: '#ffb23c' }, g), x, w, h, ph });
  for (let i = 0; i < 7; i++) fl(-150 + i * 50, 30, 150 + 60 * Math.sin((i / 6) * Math.PI), i * 1.7); S('path', { d: 'M-190 -86 L190 -86 L160 -30 L-160 -30 Z', fill: '#3a4152' }, g); S('path', { d: 'M20 -86 L190 -86 L160 -30 L20 -30 Z', fill: '#000', opacity: 0.2 }, g); S('rect', { x: -230, y: -30, width: 460, height: 34, rx: 12, fill: '#14181f' }, g); for (let i = 0; i < 8; i++) S('circle', { cx: -154 + i * 44, cy: -64, r: 6, fill: '#9fdcff' }, g);
  const f = (x, w, h) => `M${(x - w).toFixed(1)} -84 Q${(x - w * 1.1).toFixed(1)} ${(-84 - h * 0.45).toFixed(1)} ${x.toFixed(1)} ${(-84 - h).toFixed(1)} Q${(x + w * 1.1).toFixed(1)} ${(-84 - h * 0.45).toFixed(1)} ${(x + w).toFixed(1)} -84 Z`;
  return { g, set(t, k) { gl.setAttribute('opacity', (0.2 * k).toFixed(3)); for (const q of P) { const h = q.h * k * (1 + 0.14 * Math.sin(t * 11 + q.ph) + 0.07 * Math.sin(t * 23 + q.ph * 2)), x = q.x + 5 * Math.sin(t * 7 + q.ph); q.a.setAttribute('d', f(x, q.w, h)); q.b.setAttribute('d', f(x, q.w * 0.62, h * 0.66)); q.c.setAttribute('d', f(x, q.w * 0.26, h * 0.34)); } } }; }
// Brief A4 (nur Linien). Ursprung = Mitte, 520 × 680. klein = Randnotiz-Zeile unten rechts
function brief(p, { kopf = '#2f6fd0', bild = true } = {}) { const g = S('g', {}, p); S('rect', { x: -246, y: -324, width: 520, height: 680, rx: 12, fill: '#000', opacity: 0.3 }, g); S('rect', { x: -260, y: -340, width: 520, height: 680, rx: 12, fill: '#fbf7ea' }, g);
  S('circle', { cx: -194, cy: -276, r: 34, fill: kopf }, g); S('path', { d: BLITZ, fill: '#fff', transform: 'translate(-194,-276) scale(0.42)' }, g); S('rect', { x: -140, y: -292, width: 180, height: 14, rx: 7, fill: kopf }, g); S('rect', { x: -140, y: -266, width: 120, height: 10, rx: 5, fill: '#c3bda9' }, g);
  const w = [430, 452, 300, 0, 440, 410, 450, 260, 0, 436, 452, 200]; w.forEach((b, i) => b && S('rect', { x: -226, y: -196 + i * 30, width: b, height: 12, rx: 6, fill: '#c9c3b0' }, g));
  if (bild) { S('rect', { x: -226, y: 186, width: 240, height: 120, rx: 10, fill: '#cfe6d4' }, g); S('path', { d: 'M-226 290 L-150 220 L-96 268 L-50 232 L14 290 L14 296 Q14 306 4 306 L-216 306 Q-226 306 -226 296 Z', fill: '#5fae7c' }, g); S('circle', { cx: -26, cy: 216, r: 15, fill: F.gelb }, g); } return g; }
// Bunter Werbezettel (Stern, %)
const ZF = [['#ff4b33', '#ffd33d'], ['#ffd33d', '#e0218a'], ['#2fc27b', '#fff3c4'], ['#3b7be0', '#ffd33d'], ['#e0218a', '#ffffff']];
const stern = (n, r1, r2) => 'M' + Array.from({ length: 2 * n }, (_, i) => { const r = i % 2 ? r2 : r1, a = (i * Math.PI) / n; return `${(Math.sin(a) * r).toFixed(1)} ${(-Math.cos(a) * r).toFixed(1)}`; }).join(' L ') + ' Z';
function zettel(p, i = 0) { const g = S('g', {}, p), [a, b] = ZF[i % 5]; S('rect', { x: -52, y: -70, width: 104, height: 140, rx: 8, fill: a }, g); S('path', { d: stern(9, 44, 31), fill: b, transform: 'translate(0,-18)' }, g); S('text', { ...ZIFFER, y: -1, 'font-size': 48, fill: a }, g, '%'); S('rect', { x: -36, y: 38, width: 72, height: 9, rx: 4, fill: b }, g); S('rect', { x: -24, y: 53, width: 48, height: 7, rx: 3, fill: '#fff', opacity: 0.8 }, g); return g; }
function kasten(p, farbe = '#3b6fb0', hell = '#5b90d4') { const g = S('g', {}, p); S('ellipse', { cx: 6, cy: 4, rx: 96, ry: 12, fill: '#000', opacity: 0.3 }, g); S('rect', { x: -15, y: -190, width: 30, height: 190, fill: '#5a3a22' }, g); const k = S('g', {}, g);
  S('path', { d: 'M-110 0 L-110 -110 Q-110 -170 -50 -170 L60 -170 Q110 -170 110 -110 L110 0 Z', fill: farbe }, k); S('path', { d: 'M20 0 L20 -170 L60 -170 Q110 -170 110 -110 L110 0 Z', fill: '#000', opacity: 0.15 }, k); S('rect', { x: -84, y: -118, width: 168, height: 20, rx: 9, fill: '#0c1428' }, k); const kl = S('rect', { x: -84, y: -124, width: 168, height: 24, rx: 8, fill: hell }, k); return { g, k, kl }; }
function handy(p) { const g = S('g', {}, p); S('rect', { x: -160, y: -306, width: 340, height: 640, rx: 48, fill: '#000', opacity: 0.25 }, g); S('rect', { x: -170, y: -320, width: 340, height: 640, rx: 48, fill: '#0b0f1a' }, g); S('rect', { x: -150, y: -292, width: 300, height: 584, rx: 32, fill: '#33206a' }, g); S('rect', { x: -40, y: -304, width: 80, height: 14, rx: 7, fill: '#0b0f1a' }, g); return g; }
// Feuerwerk: Rakete steigt, Kugel aus Funken mit Schweif
function feuerwerk(p, { x, y, farbe, n = 26, seed = 1, r = 230 }) { const g = S('g', { 'stroke-linecap': 'round' }, p), rk = S('line', { stroke: farbe, 'stroke-width': 8 }, g), gl = S('circle', { cx: x, cy: y, fill: farbe }, g), rnd = mulberry32(seed), P = []; for (let i = 0; i < n; i++) P.push({ e: S('line', { stroke: i % 3 ? farbe : '#fff8dc', 'stroke-width': (6 + 5 * rnd()).toFixed(1) }, g), a: (i / n) * 6.283 + rnd() * 0.2, v: r * (0.6 + 0.5 * rnd()) });
  return (t, t0, d = 1.2) => { const u = t - t0; zeig(g, u > -0.4 && u < d); if (u <= -0.4 || u >= d) return; zeig(rk, u < 0); const s = (u + 0.4) / 0.4; if (u < 0) { const yy = lerp(1230, y, eo3(s)); rk.setAttribute('x1', x); rk.setAttribute('x2', x); rk.setAttribute('y1', yy.toFixed(1)); rk.setAttribute('y2', (yy + 70 * (1 - s) + 12).toFixed(1)); }
    op(gl, u < 0 ? 0 : 0.35 * (1 - clamp(u / 0.35))); gl.setAttribute('r', (60 + 420 * Math.max(0, u)).toFixed(1)); const k = eo3(clamp(u / d)), k2 = eo3(clamp((u - 0.1) / d)); for (const q of P) { zeig(q.e, u > 0); if (u <= 0) continue; const f = 110 * u * u, f2 = 110 * Math.max(0, u - 0.1) ** 2; q.e.setAttribute('x1', (x + Math.cos(q.a) * q.v * k).toFixed(1)); q.e.setAttribute('y1', (y + Math.sin(q.a) * q.v * k + f).toFixed(1)); q.e.setAttribute('x2', (x + Math.cos(q.a) * q.v * k2).toFixed(1)); q.e.setAttribute('y2', (y + Math.sin(q.a) * q.v * k2 + f2).toFixed(1)); q.e.setAttribute('opacity', (1 - Math.pow(u / d, 2.5)).toFixed(3)); } }; }
const DRIN = { hut: 'haar', schal: false, hand: '#e8b48c' };
const RX = 300, RY = 1250;                                           // Figur im Startbild

async function build() {
  const { svg, defs } = buehne2d({});
  const Sz = {}; const neu = (n) => (Sz[n] = S('g', {}, svg));

  // A – Startbild: Kabel fesselt dich an den Zähler
  const A = neu('A'); hinter(A, defs, 'ah', [[0, '#140a30'], [0.5, '#2c1a5e'], [1, '#4b2f92']], '#1d1140', 1250);
  for (let i = 0; i < 26; i++) S('rect', { x: -800 + i * 108, y: -400, width: 50, height: 1650, fill: '#fff', opacity: 0.025 }, A); S('rect', { ...R0, y: 1224, height: 28, fill: '#6d4fc0' }, A);
  S('rect', { x: 70, y: 590, width: 300, height: 330, rx: 14, fill: '#efe9ff' }, A); const cw = S('clipPath', { id: 'fen' }, defs); S('rect', { x: 88, y: 608, width: 264, height: 294, rx: 6 }, cw); const fw = S('g', { 'clip-path': 'url(#fen)' }, A); S('rect', { x: 88, y: 608, width: 264, height: 294, fill: '#0c1a3c' }, fw); S('circle', { cx: 290, cy: 680, r: 34, fill: '#fff3c4' }, fw); S('path', { d: 'M88 860 Q160 820 230 856 T352 846 L352 902 L88 902 Z', fill: '#dbe7f5' }, fw); const snA = schnee(fw, { n: 34, x0: 88, y0: 600, w: 264, h: 310, seed: 4, r: [2, 5] });
  S('rect', { x: 214, y: 608, width: 12, height: 294, fill: '#efe9ff' }, A); S('rect', { x: 88, y: 748, width: 264, height: 12, fill: '#efe9ff' }, A); S('rect', { x: 54, y: 914, width: 332, height: 22, rx: 8, fill: '#cfc4f2' }, A);
  const zA = zaehler(A, defs), KF = '#ff8a1f';
  const kab = S('g', { fill: 'none', 'stroke-linecap': 'round' }, A), k1 = S('path', { stroke: '#8a3f05', 'stroke-width': 30 }, kab), k2 = S('path', { stroke: KF, 'stroke-width': 20 }, kab), kl1 = S('path', { stroke: '#8a3f05', 'stroke-width': 30 }, kab), kl2 = S('path', { stroke: KF, 'stroke-width': 20 }, kab);
  const muA = Array.from({ length: 6 }, () => muenze(A, 25)); const mA = mensch(A, { ...DRIN, mantel: '#2f9e8f' });
  const wick = S('g', { fill: 'none', 'stroke-linecap': 'round' }, A), W3 = [0, 1, 2].map(() => [S('path', { stroke: '#8a3f05', 'stroke-width': 34 }, wick), S('path', { stroke: KF, 'stroke-width': 23 }, wick)]);
  const buchse = S('g', {}, A); S('rect', { x: -6, y: -36, width: 92, height: 72, rx: 18, fill: '#f5f2e9' }, buchse); S('rect', { x: 44, y: -36, width: 42, height: 72, rx: 18, fill: '#c9c3b0' }, buchse); S('rect', { x: -10, y: -26, width: 12, height: 52, rx: 4, fill: '#15171c' }, buchse);
  const stecker = S('g', {}, A); S('rect', { x: -2, y: -24, width: 30, height: 10, rx: 4, fill: '#cfd6e0' }, stecker); S('rect', { x: -2, y: 14, width: 30, height: 10, rx: 4, fill: '#cfd6e0' }, stecker); S('rect', { x: -78, y: -36, width: 80, height: 72, rx: 18, fill: F.gelb }, stecker); S('rect', { x: -78, y: 8, width: 80, height: 28, rx: 14, fill: '#000', opacity: 0.14 }, stecker);
  const pfA = pfeilHoch(A), fuA = funken(A, { n: 40, seed: 6 }), fuA2 = funken(A, { n: 24, seed: 16, farben: ['#7fe3ff', '#ffffff', F.gelb] });

  // B – Strom oder Gas
  const B = neu('B'); hinter(B, defs, 'bh', [[0, '#1d1204'], [0.55, '#4a2e0a'], [1, '#8a5a18']], '#2a1a06', 1250); S('rect', { x: 530, y: -400, width: 1400, height: 2800, fill: '#071a3c', opacity: 0.82 }, B); S('rect', { x: 522, y: 600, width: 16, height: 650, fill: F.gelb }, B);
  S('rect', { x: 70, y: 1180, width: 390, height: 90, rx: 14, fill: '#5f3c10' }, B); S('rect', { x: 70, y: 1180, width: 390, height: 20, rx: 10, fill: '#8a5a1c' }, B); S('rect', { x: 620, y: 1180, width: 390, height: 90, rx: 14, fill: '#143468' }, B); S('rect', { x: 620, y: 1180, width: 390, height: 20, rx: 10, fill: '#24529a' }, B);
  const biB = birne(B), gaB = gas(B);

  // M – Vertrag groß, Preistreppe, Riss
  const M = neu('M'); hinter(M, defs, 'mh', [[0, '#03191f'], [0.55, '#0a3b47'], [1, '#14707f']], '#05262e', 1260); const stM = strahlen(M, 12, 0.04);
  const cT = S('clipPath', { id: 'tre' }, defs); S('rect', { x: -800, y: -400, width: 2700, height: 1660 }, cT); const trg = S('g', { 'clip-path': 'url(#tre)' }, M), tr = [0, 1, 2, 3, 4].map((i) => { const g = S('g', {}, trg); S('rect', { x: 700 + i * 72, y: 0, width: 64, height: 700, fill: i % 2 ? '#e8452f' : '#ff5a3c' }, g); S('rect', { x: 700 + i * 72, y: 0, width: 64, height: 12, fill: '#ffb3a3' }, g); return g; }), pfM = pfeilHoch(M);
  const zack = []; { const r = mulberry32(9); for (let i = 0; i <= 14; i++) zack.push([(r() - 0.5) * 56 + (i - 7) * 5, -350 + i * 50]); }
  const halb = [-1, 1].map((s) => { const id = 'riss' + (s > 0 ? 'r' : 'l'), c = S('clipPath', { id }, defs); S('path', { d: 'M' + zack.map((q) => `${(q[0] - s * 1.5).toFixed(1)} ${q[1]}`).join(' L ') + ` L ${s * 320} 360 L ${s * 320} -360 Z` }, c); const o = S('g', {}, M), g = S('g', { 'clip-path': `url(#${id})` }, o); brief(g, { kopf: '#14707f', bild: false });
    S('rect', { x: -226, y: 186, width: 190, height: 6, fill: '#8d98aa' }, g); S('path', { d: 'M-214 176 Q-186 110 -170 160 T-130 150 T-92 160 T-56 140', fill: 'none', stroke: '#1f4fb0', 'stroke-width': 7, 'stroke-linecap': 'round' }, g); S('rect', { x: 50, y: 186, width: 180, height: 6, fill: '#8d98aa' }, g); S('path', { d: 'M64 176 Q92 120 110 164 T160 150 T206 160', fill: 'none', stroke: '#1f4fb0', 'stroke-width': 7, 'stroke-linecap': 'round' }, g); S('circle', { cx: 196, cy: 268, r: 36, fill: '#14707f' }, g); S('path', { d: BLITZ, fill: '#fff', transform: 'translate(196,268) scale(0.45)' }, g); return o; });
  const sch = []; { const r = mulberry32(12); for (let i = 0; i < 26; i++) sch.push({ e: S('path', { d: `M0 0 L${(14 + 18 * r()).toFixed(0)} ${(4 - 10 * r()).toFixed(0)} L${(8 + 10 * r()).toFixed(0)} ${(12 + 14 * r()).toFixed(0)} Z`, fill: i % 4 ? '#fbf7ea' : '#d8cdb0' }, M), y: -330 + 660 * r(), vx: (r() - 0.5) * 900, vy: -200 - 420 * r(), w: (r() - 0.5) * 900 }); }

  // C – Briefkasten speit Werbung
  const C = neu('C'); hinter(C, defs, 'ch', [[0, '#2a0a06'], [0.5, '#7a2415'], [1, '#e0603a']], '#f3ece2', 1250); reihe(C, { y: 1252, h: [170, 330], farbe: '#5a1a12', kappe: '#f0b59a', seed: 31 }); S('rect', { ...R0, y: 1250, height: 1000, fill: '#f6efe6' }, C); S('rect', { ...R0, y: 1380, height: 1000, fill: '#e2cfc0' }, C);
  const zeC = Array.from({ length: 34 }, (_, i) => zettel(C, i)), kC = kasten(C); const rC = mulberry32(21), pC = zeC.map((e, i) => ({ e, a: (rC() - 0.5) * 2.1, v: 640 + 420 * rC(), w: (rC() - 0.5) * 500, s: 0.85 + 0.6 * rC(), o: i / 34 }));

  // P – Werbezettel dreht sich um
  const P = neu('P'); hinter(P, defs, 'ph', [[0, '#3a0a2a'], [0.55, '#8a1a5a'], [1, '#d83a86']], '#3a0a2a', 1262); const stP = strahlen(P, 14, 0.08), kG = S('g', {}, P), vor = S('g', {}, kG), hin = S('g', {}, kG);
  S('rect', { x: -246, y: -324, width: 520, height: 680, rx: 22, fill: '#000', opacity: 0.3 }, vor); S('rect', { x: -260, y: -340, width: 520, height: 680, rx: 22, fill: F.gelb }, vor); S('path', { d: 'M-260 120 L260 -20 L260 318 Q260 340 238 340 L-238 340 Q-260 340 -260 318 Z', fill: '#ff4b33' }, vor); const stV = S('g', {}, vor); S('path', { d: stern(14, 200, 160), fill: '#e0218a' }, stV); S('path', { d: stern(14, 172, 138), fill: '#ffffff' }, stV); S('text', { ...ZIFFER, y: 66, 'font-size': 190, fill: '#e0218a' }, stV, '%');
  for (let i = 0; i < 3; i++) S('rect', { x: -200, y: 210 + i * 34, width: [400, 330, 240][i], height: 18, rx: 9, fill: '#fff', opacity: 0.9 }, vor); for (const [x, y, q] of [[-206, -286, 26], [210, -290, 20], [214, 130, 24], [-210, 60, 18]]) S('path', { d: stern(5, q, q * 0.45), fill: '#fff', transform: `translate(${x},${y})` }, vor);
  brief(hin, { kopf: '#d83a86' }); S('rect', { x: 34, y: 186, width: 192, height: 120, rx: 12, fill: '#ffe1db' }, hin); S('path', { d: 'M74 270 L110 240 L136 256 L186 212 M186 212 L160 214 M186 212 L184 238', fill: 'none', stroke: F.rot, 'stroke-width': 13, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, hin);
  const aus = S('g', {}, P); S('circle', { cx: 7, cy: 9, r: 92, fill: '#000', opacity: 0.25 }, aus); S('circle', { r: 88, fill: F.rot, stroke: '#fff', 'stroke-width': 11 }, aus); S('text', { ...ZIFFER, y: 48, 'font-size': 136, fill: '#fff' }, aus, '!'); const fuP = funken(P, { n: 30, seed: 9 });

  // D – Randnotiz unter der Lupe
  const D = neu('D'); hinter(D, defs, 'dh', [[0, '#071129'], [0.55, '#12264f'], [1, '#2a4f96']], '#0a1836', 1400); const bD = S('g', { transform: 'translate(540,920) rotate(-3)' }, D); brief(bD); const rz = S('g', { transform: 'translate(62,250)' }, bD), rzl = [0, 1, 2].map((i) => S('rect', { x: 0, y: i * 13, width: [150, 158, 96][i], height: 5, rx: 2, fill: '#a9a390' }, rz)), rzK = S('rect', { x: -14, y: -14, width: 186, height: 58, rx: 10, fill: 'none', stroke: F.rot, 'stroke-width': 6, pathLength: 100 }, rz);
  const lu = S('g', {}, D); S('path', { d: 'M84 84 L208 208', stroke: '#000', 'stroke-width': 52, 'stroke-linecap': 'round', opacity: 0.25, transform: 'translate(8,12)' }, lu); S('path', { d: 'M84 84 L208 208', stroke: '#8a4a1c', 'stroke-width': 46, 'stroke-linecap': 'round' }, lu); S('path', { d: 'M92 80 L212 200', stroke: '#c97a3a', 'stroke-width': 12, 'stroke-linecap': 'round' }, lu); S('circle', { r: 128, fill: '#fffdf4' }, lu);
  const cl = S('clipPath', { id: 'lup' }, defs); S('circle', { r: 118 }, cl); const li = S('g', { 'clip-path': 'url(#lup)' }, lu), l0 = S('g', {}, li), lR = S('g', {}, li); for (let i = 0; i < 6; i++) S('rect', { x: -170 - (i % 2) * 30, y: -112 + i * 42, width: 330, height: 20, rx: 10, fill: '#c9c3b0' }, l0);
  S('rect', { x: -130, y: -130, width: 260, height: 260, fill: '#ffe1db' }, lR); const lP = S('g', {}, lR); const lpf = pfeilHoch(lP); tf(lpf, -42, 2, 0.72); S('text', { ...ZIFFER, x: 56, y: 44, 'font-size': 124, fill: F.rot }, lP, '€'); S('circle', { r: 124, fill: 'none', stroke: '#dfe6f0', 'stroke-width': 22 }, lu); S('path', { d: 'M-82 -50 A96 96 0 0 1 -20 -94', fill: 'none', stroke: '#fff', 'stroke-width': 12, 'stroke-linecap': 'round' }, lu);

  // E – 30 Tage vorher
  const E = neu('E'); hinter(E, defs, 'eh', [[0, '#04170f'], [0.55, '#0c3a28'], [1, '#1f7a52']], null); const KX = (i) => 218 + (i % 6) * 122, KY = (i) => 644 + Math.floor(i / 6) * 116, ti = []; S('rect', { x: 132, y: 566, width: 782, height: 620, rx: 34, fill: '#000', opacity: 0.28 }, E);
  for (let i = 0; i < 30; i++) { const g = S('g', {}, E), a = S('rect', { x: -54, y: -52, width: 108, height: 104, rx: 18, fill: '#15543a' }, g), b = S('rect', { x: -54, y: -52, width: 108, height: 104, rx: 18, fill: F.gelb }, g); S('rect', { x: -54, y: 28, width: 108, height: 24, rx: 12, fill: '#000', opacity: 0.12 }, g); const n = S('text', { ...ZIFFER, y: 20, 'font-size': 56, fill: '#8fd0b2' }, g, String(30 - i)); ti.push({ g, a, b, n }); }
  const pfE = pfeilHoch(E), umE = umschlag(E, 0.95), fuE = funken(E, { n: 28, seed: 31 });

  // U – Sanduhr
  const U = neu('U'); hinter(U, defs, 'uh', [[0, '#14062a'], [0.55, '#33125a'], [1, '#6a35a0']], '#1e0a36', 1270); const stU = strahlen(U, 12, 0.05), uh = S('g', {}, U); S('path', { d: 'M-128 -232 Q-128 -60 -14 0 Q-128 60 -128 232 L128 232 Q128 60 14 0 Q128 -60 128 -232 Z', fill: '#cfeafc', opacity: 0.22 }, uh);
  const cO = S('clipPath', { id: 'so' }, defs), cOr = S('rect', { x: -140, width: 280, y: -232, height: 232 }, cO), cU2 = S('clipPath', { id: 'su' }, defs), cUr = S('rect', { x: -140, width: 280, y: 0, height: 232 }, cU2); S('path', { d: 'M-114 -232 Q-114 -66 -8 -4 L8 -4 Q114 -66 114 -232 Z', fill: F.gelb, 'clip-path': 'url(#so)' }, uh); S('path', { d: 'M-8 4 Q-114 66 -114 232 L114 232 Q114 66 8 4 Z', fill: F.gelb, 'clip-path': 'url(#su)' }, uh);
  const str = S('rect', { x: -5, y: -8, width: 10, height: 240, fill: '#ffe89a' }, uh), kor = Array.from({ length: 16 }, () => S('circle', { r: 5, fill: '#fff1b8' }, uh)); S('path', { d: 'M-128 -232 Q-128 -60 -14 0 Q-128 60 -128 232 M128 232 Q128 60 14 0 Q128 -60 128 -232', fill: 'none', stroke: '#e6f5ff', 'stroke-width': 12 }, uh); S('path', { d: 'M-92 -196 Q-88 -110 -50 -66', fill: 'none', stroke: '#fff', 'stroke-width': 12, 'stroke-linecap': 'round', opacity: 0.7 }, uh);
  for (const y of [-272, 232]) { S('rect', { x: -176, y, width: 352, height: 42, rx: 16, fill: '#c98a4b' }, uh); S('rect', { x: -176, y: y + 24, width: 352, height: 18, rx: 9, fill: '#000', opacity: 0.2 }, uh); } for (const x of [-160, 142]) S('rect', { x, y: -240, width: 18, height: 480, rx: 8, fill: '#a56a33' }, uh);

  // G – Kalender, Feuerwerk
  const G = neu('G'); hinter(G, defs, 'gh', [[0, '#040a20'], [0.55, '#101f52'], [1, '#34408c']], null); const snG = schnee(G, { n: 50, x0: -200, y0: 400, w: 1500, h: 1300, seed: 14, r: [2, 5] });
  const FW = [[tDez - 0.02, { x: 190, y: 760, r: 190, farbe: '#ff5a3c', seed: 1 }], [tDez + 0.24, { x: 890, y: 740, r: 190, farbe: '#7fe3ff', seed: 2 }], [tDez + 0.48, { x: 170, y: 1010, farbe: F.gelb, seed: 3, r: 190 }], [tDez + 0.62, { x: 910, y: 960, farbe: '#ff7ad1', seed: 4, r: 210 }]].map(([q, o]) => [q, feuerwerk(G, o)]);
  { const r = mulberry32(5); let x = -500; while (x < 1600) { const w = 90 + 90 * r(), h = 90 + 190 * r(); S('rect', { x, y: 1250 - h, width: w, height: h + 10, fill: '#0a1233' }, G); S('rect', { x: x - 5, y: 1244 - h, width: w + 10, height: 12, rx: 6, fill: '#dbe7f5' }, G); for (let i = 0; i < 6; i++) if (r() > 0.45) S('rect', { x: x + 16 + (i % 2) * (w - 56), y: 1275 - h + Math.floor(i / 2) * 48, width: 24, height: 28, rx: 3, fill: '#ffd98a', opacity: 0.85 }, G); x += w + 8; } } S('rect', { ...R0, y: 1250, height: 1000, fill: '#c9d8ea' }, G); S('rect', { ...R0, y: 1380, height: 1000, fill: '#9fb6d2' }, G);
  const ka = S('g', {}, G); S('rect', { x: -224, y: -274, width: 480, height: 580, rx: 34, fill: '#000', opacity: 0.35 }, ka); S('rect', { x: -240, y: -290, width: 480, height: 580, rx: 34, fill: '#c9c3b0' }, ka); S('rect', { x: -240, y: -290, width: 480, height: 566, rx: 34, fill: '#f5f2e9' }, ka);
  const seite = (z, farbe) => { const g = S('g', {}, ka); S('path', { d: 'M-240 -150 L240 -150 L240 242 Q240 276 206 276 L-206 276 Q-240 276 -240 242 Z', fill: '#fffdf6' }, g); S('path', { d: 'M-240 62 L240 62 L240 242 Q240 276 206 276 L-206 276 Q-240 276 -240 242 Z', fill: '#000', opacity: 0.04 }, g); S('text', { ...ZIFFER, y: 194, 'font-size': 370, 'letter-spacing': -14, fill: farbe }, g, z); return g; };
  const s1 = seite('1', F.tinte), s31 = seite('31', F.rot); S('path', { d: 'M-240 -150 L-240 -256 Q-240 -290 -206 -290 L206 -290 Q240 -290 240 -256 L240 -150 Z', fill: F.rot }, ka); S('path', { d: 'M-240 -172 L240 -172 L240 -150 L-240 -150 Z', fill: '#000', opacity: 0.16 }, ka); for (const x of [-130, 130]) { S('circle', { cx: x, cy: -232, r: 22, fill: '#7a1a10' }, ka); S('rect', { x: x - 9, y: -330, width: 18, height: 104, rx: 9, fill: '#e6ebf2' }, ka); }
  const rg = S('ellipse', { cx: 0, cy: 66, rx: 224, ry: 176, fill: 'none', stroke: F.gelb, 'stroke-width': 20, 'stroke-linecap': 'round', pathLength: 100, transform: 'rotate(-8 0 66)' }, ka), pfG = pfeilHoch(G);

  // H – Einwurf
  const H = neu('H'); hinter(H, defs, 'hh', [[0, '#0a1f3c'], [0.55, '#1f4d86'], [1, '#6f9fd0']], '#eef4fb', 1250); reihe(H, { y: 1246, h: [200, 380], farbe: '#173a66', kappe: '#a9c8e8', seed: 44 }); S('rect', { ...R0, y: 1244, height: 1000, fill: '#eef4fb' }, H); S('rect', { ...R0, y: 1370, height: 1000, fill: '#c6d7ea' }, H);
  const kH = kasten(H, '#e8a51c', '#ffc94a'), umH = umschlag(H, 0.8), mH = mensch(H, { mantel: '#2f9e8f', akzent: F.rot }), krH = kreuz(H), snH = schnee(H, { n: 70, x0: -300, y0: 350, w: 1700, h: 1400, seed: 15, r: [2, 6] });

  // R – Rennen zum Anbieter
  const R = neu('R'); hinter(R, defs, 'rh', [[0, '#061026'], [0.55, '#14305f'], [1, '#3f6fae']], null); const r1 = S('g', {}, R), r2 = S('g', {}, R); reihe(r1, { x0: -600, x1: 3600, y: 1230, h: [240, 420], farbe: '#173563', kappe: '#5f86b8', seed: 51, ab: [70, 140] }); S('rect', { ...R0, y: 1226, height: 1000, fill: '#dce8f5' }, R); reihe(r2, { x0: -600, x1: 5200, y: 1300, h: [360, 520], farbe: '#0e2a45', kappe: '#9dbbd9', seed: 52, ab: [330, 620] }); S('rect', { ...R0, y: 1292, height: 1000, fill: '#b9cde4' }, R);
  const ge = S('g', {}, R); S('rect', { x: -250, y: -640, width: 560, height: 650, fill: '#27496f' }, ge); S('rect', { x: 60, y: -640, width: 250, height: 650, fill: '#000', opacity: 0.16 }, ge); S('rect', { x: -270, y: -664, width: 600, height: 34, rx: 10, fill: '#eef4fb' }, ge); for (let j = 0; j < 4; j++) for (let i = 0; i < 2; i++) S('rect', { x: 110 + i * 92, y: -560 + j * 120, width: 60, height: 74, rx: 6, fill: (i + j) % 3 ? '#ffd98a' : '#3d6a9c' }, ge);
  S('circle', { cx: -90, cy: -490, r: 112, fill: '#14263f' }, ge); S('circle', { cx: -90, cy: -490, r: 98, fill: '#f5f2e9' }, ge); for (let i = 0; i < 12; i++) S('rect', { x: -94, y: -580, width: 8, height: i % 3 ? 14 : 26, rx: 3, fill: '#14263f', transform: `rotate(${i * 30} -90 -490)` }, ge); const zh = S('rect', { x: -97, y: -550, width: 14, height: 66, rx: 7, fill: F.tinte }, ge), zm = S('rect', { x: -95, y: -570, width: 10, height: 86, rx: 5, fill: F.rot }, ge); S('circle', { cx: -90, cy: -490, r: 11, fill: F.tinte }, ge);
  S('rect', { x: -230, y: -330, width: 270, height: 190, rx: 20, fill: F.gelb }, ge); S('rect', { x: -230, y: -190, width: 270, height: 50, rx: 18, fill: '#000', opacity: 0.12 }, ge); S('rect', { x: -206, y: -290, width: 222, height: 34, rx: 12, fill: '#14181f' }, ge); const klR = S('rect', { x: -206, y: -296, width: 222, height: 38, rx: 10, fill: '#ffe48a' }, ge); S('path', { d: BLITZ, fill: F.tinte, transform: 'translate(-95,-200) scale(0.62)' }, ge);
  const sw = []; { const r = mulberry32(33); for (let i = 0; i < 46; i++) sw.push({ e: S('rect', { height: (3 + 5 * r()).toFixed(1), rx: 3, fill: '#fff', opacity: (0.25 + 0.55 * r()).toFixed(2) }, R), y: 560 + 900 * r(), x: r() * 1500, v: 1100 + 1300 * r(), l: 40 + 130 * r() }); } const umR = umschlag(R, 1.25), okR = schildH(R, 92), fuR = funken(R, { n: 34, seed: 41 });

  // L – Bitte
  const L = neu('L'); S('rect', { ...R0, y: -400, height: 2800, fill: F.marke }, L); S('rect', { ...R0, y: -400, height: 2800, fill: 'url(#fl-punkte)' }, L); S('rect', { ...R0, y: 1250, height: 1000, fill: '#123f7c' }, L);
  const hL = handy(L), hz = S('g', { transform: 'translate(0,40) scale(0.62)' }, hL); const zL = S('g', {}, hz); S('rect', { x: -200, y: -250, width: 400, height: 500, rx: 38, fill: '#dfe4ec' }, zL); S('rect', { x: -168, y: -216, width: 336, height: 322, rx: 22, fill: '#1a2233' }, zL); S('path', { d: BLITZ, fill: F.gelb, transform: 'translate(0,-118) scale(1.3)' }, zL); const play = S('g', {}, hL); S('circle', { r: 58, fill: F.gelb }, play); S('path', { d: 'M-18 -28 L32 0 L-18 28 Z', fill: F.tinte }, play);
  const bL = S('g', {}, L), mL = mensch(L, { ...DRIN, mantel: '#7a4fc0', haar: '#d98a3c' }); tf(brief(bL, { kopf: '#ff9a3c' }), 0, 0, 0.36); L.appendChild(mL.g); const fr = S('g', {}, L), zei = ['?', '!'].map((z, i) => { const g = S('g', {}, fr); S('path', { d: 'M-40 80 L-8 130 L14 84 Z', fill: '#f5f2e9' }, g); S('circle', { r: 92, fill: i ? F.gelb : '#f5f2e9' }, g); S('text', { ...ZIFFER, y: 54, 'font-size': 152, fill: i ? F.tinte : F.rot }, g, z); return g; });
  const flg = S('g', {}, L); S('path', { d: 'M-90 -10 L100 -46 L-34 30 Z', fill: '#fff' }, flg); S('path', { d: 'M-34 30 L100 -46 L-20 66 Z', fill: '#c9d6ea' }, flg); S('path', { d: 'M-34 30 L-20 66 L4 38 Z', fill: '#93a6c4' }, flg); const fuL = funken(L, { n: 24, seed: 14 });

  // Kopfschatten: Grundfarbe deckt die Zone der Überschrift, damit nichts hinter dem Text stört (Szenen C, D)
  const kopfS = { C: '#2f0c07', D: '#08122c' }, kS = {}; for (const n in kopfS) kS[n] = S('rect', { width: 1080, height: 680, fill: verlauf(defs, 'ks' + n, [[0, kopfS[n]], [0.8, kopfS[n]], [1, kopfS[n], 0]]) }, svg);
  const fl = flut(svg), blitz = S('rect', { width: 1080, height: 1920, fill: '#fff8e0', opacity: 0 }, svg);

  // ---------- Text (HTML)
  const st = document.createElement('style'); st.textContent = '.ro .v.m { font-size: 116px; line-height: 130px; } .ro .l, .ro .z { text-shadow: 0 2px 10px rgba(0,0,0,.6); }'; document.head.appendChild(st);
  const ov = new Overlay(DATA, { chip: 'Kleingedruckt', folge: 23 });
  const kopf = 'STROM TEURER?<br><span class="y">DU KOMMST RAUS</span>', hl = (html, tIn, tOut, cls = 'hl s') => ov.block({ cls, html, top: 335, tIn, tOut }), ro = (l, v, z, tIn, tOut) => ov.block({ cls: 'ro', top: 335, tIn, tOut, html: `<div class="l">${l}</div><div class="v m">${v}</div><div class="z">${z}</div>` });
  hl(kopf, -1, tB - 0.12); hl(kopf, tJ + 0.25, 99);
  hl('STROM<br><span class="y">ODER GAS?</span>', tB + 0.15, tM - 0.12);
  hl('PREIS STEIGT?', tM + 0.15, tRegel - 0.22); ro('IN DER REGEL', '<span class="y">KÜNDBAR</span>', '§ 41 ENERGIEWIRTSCHAFTSGESETZ', tRegel, tC - 0.12);
  hl('WARNUNG VOR<br><span class="y">DIESEN BRIEFEN</span>', tC + 0.15, tP - 0.2); hl('SIEHT AUS<br><span class="y">WIE WERBUNG</span>', tP + 0.05, tD - 0.12);
  hl('ERHÖHUNG<br><span class="y">GUT VERSTECKT</span>', tD + 0.15, tE - 0.12);
  ro('ANKÜNDIGUNG MINDESTENS', '<span class="y">1 MONAT</span>', 'VORHER', tE + 0.15, tU - 0.12);
  hl('BIS WANN<br><span class="y">KÜNDIGEN?</span>', tU + 0.15, tG - 0.12);
  hl('PREIS STEIGT AM<br><span class="r">1. JANUAR</span>', tG + 0.15, tZaehlt - 0.05); hl('STICHTAG<br><span class="y">31. DEZEMBER</span>', tZaehlt + 0.2, tH - 0.12);
  hl('ABSCHICKEN<br><span class="r">REICHT NICHT</span>', tH + 0.15, tR - 0.12);
  hl('MUSS BIS DAHIN<br><span class="y">BEIM ANBIETER SEIN</span>', tR + 0.15, tAn - 0.2).el.style.fontSize = '84px';
  ov.stamp({ text: 'ANGEKOMMEN', kind: 'gruen', top: 365, tIn: tAn + 0.03, tOut: tL - 0.12, rot: -6 }).el.style.fontSize = '100px';
  hl('SCHICK IHM<br><span class="y">DIESES VIDEO</span>', tL + 0.15, tJ - 0.12);

  return { Sz, snA, zA, k1, k2, kl1, kl2, muA, mA, W3, buchse, stecker, pfA, fuA, fuA2, biB, gaB, stM, tr, pfM, halb, sch, kC, pC, stP, kG, vor, hin, stV, aus, fuP, rzl, rzK, lu, l0, lR, lP, KX, KY, ti, pfE, umE, fuE, stU, uh, cOr, cUr, str, kor, snG, FW, ka, s1, s31, rg, pfG, kH, umH, mH, krH, snH, r1, r2, ge, zh, zm, klR, sw, umR, okR, fuR, hL, play, bL, mL, fr, zei, flg, fuL, kS, fl, blitz, ov, sounds: SOUNDS };
}

const wurf = (a, b, hoch, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k) - hoch * 4 * k * (1 - k)];
function frame(t, c) {
  const s = szene(t), tau = t >= tJ ? t - DUR : t; for (const n in c.Sz) zeig(c.Sz[n], n === s); for (const n in c.kS) zeig(c.kS[n], n === s);
  let blk = 0; const K0 = (K) => { const k = atmen(kam(K, s === 'A' ? tau : t), tau); setze(c.Sz[s], k); return k; };

  if (s === 'A') { K0(KA); c.snA.update(t);
    const alarm = tau < tTeuer ? 0 : 0.55 + 0.45 * Math.sin((tau - tTeuer) * 14), frei = eo3(pr(tau, tFrei, 0.35)), u = Math.max(0, tau - tFrei), zug = tau < tFrei ? (0.5 + 0.5 * Math.sin(tau * 7)) * (tau > tTrotz ? 1.5 : 0.7) : 0, zx = 775, zy = 860 + (tau > tTeuer && tau < tFrei ? 5 * Math.sin(tau * 60) * Math.exp(-(tau - tTeuer) * 3) : 0);
    const v = 2608 * 10 + (tau + 2) * 9 + (tau > tTeuer ? Math.min(tau, tFrei) - tTeuer : 0) * 26; tf(c.zA.g, zx, zy, 1, 0); c.zA.set(v, (tau + 2) * 5 + (tau > tTeuer ? (Math.min(tau, tFrei) - tTeuer) * 14 : 0), tau < tFrei ? alarm : 0);
    const lehne = -5 - 7 * zug + 12 * frei, px = RX - 12 * zug + 10 * frei, w = (lehne * Math.PI) / 180;
    c.mA.set({ x: px, y: RY, s: 1.12, lehne, kopf: -4 * zug, arm: frei > 0 ? [lerp(-30, -96, frei), lerp(-150, -410, frei)] : [-26, -150], arm2: frei > 0 ? [lerp(34, 112, frei), lerp(-150, -400, frei)] : [40, -152] });
    const kx = 545 - 10 * zug, ky = 1130, hx = px + 62 * 1.12, hy = RY - 190 * 1.12;                 // Kupplung; Kabel am Körper
    const bx = kx + 26 * frei, by = ky + 60 * frei * Math.min(1, u * 3); tf(c.buchse, bx, by, 1, 24 * frei); const sx = lerp(kx, 480, frei) - 40 * Math.sin(Math.min(1, u * 2) * 3.14), sy = u > 0 ? Math.min(1236, ky - 260 * u + 1500 * u * u) : ky; tf(c.stecker, sx, sy, 1, u > 0 ? -150 * Math.min(1, u * 2.4) : 0);
    const d1 = `M${zx - 60} ${(zy + 245).toFixed(1)} Q${zx - 70} ${(1230 + 10 * zug).toFixed(1)} ${(bx + 80).toFixed(1)} ${(by + (frei > 0 ? 30 : 0)).toFixed(1)}`; c.k1.setAttribute('d', d1); c.k2.setAttribute('d', d1);
    const fa = u > 0 ? Math.min(1, 2.6 * u * u + u) : 0, ly = lerp(hy, 1232, fa), d2 = `M${(sx - 70).toFixed(1)} ${sy.toFixed(1)} Q${lerp((sx + hx) / 2, 440, fa).toFixed(1)} ${lerp(sy + 40 - 50 * zug, 1260, fa).toFixed(1)} ${hx.toFixed(1)} ${ly.toFixed(1)}`; c.kl1.setAttribute('d', d2); c.kl2.setAttribute('d', d2);
    c.W3.forEach(([a, b], i) => { const h = 168 + i * 34, cx = px + Math.sin(-w) * -(h - 120) * 1.12, y = lerp(RY - h * 1.12, 1250 - i * 9, fa), br = lerp(66, 118 + i * 8, fa), tief = lerp(18, 20, fa), d = `M${(cx - br).toFixed(1)} ${(y - 9).toFixed(1)} Q${cx.toFixed(1)} ${(y + tief).toFixed(1)} ${(cx + br).toFixed(1)} ${(y - 3).toFixed(1)}` + (fa > 0.05 ? ` Q${cx.toFixed(1)} ${(y - 26 * fa).toFixed(1)} ${(cx - br).toFixed(1)} ${(y - 9).toFixed(1)}` : ''); a.setAttribute('d', d); b.setAttribute('d', d); });
    c.muA.forEach((m, i) => { const k = mod(tau * 0.62 + i / 6, 1), q = k < 0.5 ? [lerp(hx + 20, kx, k * 2), lerp(hy - 20, ky - 62, k * 2) - 60 * Math.sin(k * 6.283)] : [lerp(kx, zx - 190, (k - 0.5) * 2), lerp(ky - 62, zy + 30, (k - 0.5) * 2) - 50 * Math.sin((k - 0.5) * 6.283)]; zeig(m, u < 0.05); tf(m, q[0], q[1], clamp(k * 8) * clamp((1 - k) * 8) * 0.95 + 0.001, 16 * Math.sin(tau * 5 + i)); });
    zeig(c.pfA, tau > tTeuer && tau < tFrei + 0.2); tf(c.pfA, 486, 790 - 18 * Math.abs(Math.sin((tau - tTeuer) * 5)), 0.74 * Math.max(0.001, back(pr(tau, tTeuer, 0.28), 2) * (1 - pr(tau, tFrei, 0.2))), 0);
    c.fuA.update(tau, tFrei, kx + 10, ky, 1.7, 0.8); c.fuA2.update(tau, tFrei + 0.05, kx + 10, ky, 1.1, 0.6); if (tau >= tFrei) blk = 0.45 * (1 - pr(tau, tFrei, 0.22)); }
  if (s === 'B') { K0(KB); const a = back(pr(t, tB - 0.05, 0.4), 1.3), g = pr(t, tGas - 0.08, 0.25); tf(c.biB.g, 265, lerp(1500, 955, a), 1, 3 * Math.sin(t * 3)); c.biB.set(t); tf(c.gaB.g, 815, 1184, 0.94); c.gaB.set(t, 0.16 + 0.95 * back(g, 2.2)); }
  if (s === 'M') { K0(KM); tf(c.stM, 540, 950, 1, t * 12); const st = (i) => eo3(pr(t, tPreis - 0.2 + i * 0.1, 0.3)), weg = eo3(pr(t, tRegel - 0.2, 0.35)); c.tr.forEach((g, i) => { g.setAttribute('transform', `translate(${(420 * weg).toFixed(1)},${lerp(1300, 1100 - i * 96, st(i)).toFixed(1)})`); });
    const pk = back(pr(t, tPreis + 0.2, 0.3), 1.8); tf(c.pfM, 905 + 420 * weg, 610 - 12 * Math.sin(t * 6), Math.max(0.001, pk)); const ein = back(pr(t, tM - 0.05, 0.42), 1.1), x = lerp(370, 540, weg), y = lerp(1800, 935, ein), q = pr(t, tRiss, 0.9), e = eo3(q), zit = t < tRiss ? 4 * sstep(tRegel, tRiss, t) * Math.sin(t * 50) : 0;
    c.halb.forEach((h, i) => { const r = i ? 1 : -1; tf(h, x + r * 250 * e + zit, y + 190 * q * q, lerp(0.86, 1, weg), lerp(-3, 0, weg) + r * 24 * e); }); c.sch.forEach((p) => { const u = t - tRiss; zeig(p.e, u > 0); if (u > 0) { tf(p.e, 540 + p.vx * u, 935 + p.y + p.vy * u + 1300 * u * u, 1.3, p.w * u); } }); if (t >= tRiss) blk = 0.3 * (1 - pr(t, tRiss, 0.18)); }
  if (s === 'C') { K0(KC); const ru = Math.sin(t * 26) * 2.2; tf(c.kC.g, 540, 1256, 1.35); c.kC.k.setAttribute('transform', `translate(0,-190) rotate(${ru.toFixed(2)}) scale(${(1 + 0.03 * Math.sin(t * 26)).toFixed(3)},${(1 - 0.03 * Math.sin(t * 26)).toFixed(3)})`); c.kC.kl.setAttribute('y', (-140 - 10 * Math.abs(Math.sin(t * 13))).toFixed(1)); const u0 = t - tC + 0.1;
    for (const p of c.pC) { const u = mod(u0 * 0.62 - p.o, 1) * 1.6, an = u0 * 0.62 > p.o; zeig(p.e, an); if (!an) continue; tf(p.e, 540 + Math.sin(p.a) * p.v * u, 850 - Math.cos(p.a) * p.v * u * 0.72 + 620 * u * u, p.s * clamp(0.25 + u * 2.4), p.w * u); p.e.setAttribute('transform', p.e.getAttribute('transform') + ` scale(${(0.35 + 0.65 * Math.abs(Math.cos(u * 4 + p.o * 9))).toFixed(3)},1)`); } }
  if (s === 'P') { K0(KP); tf(c.stP, 540, 940, 1, t * 16); const a = back(pr(t, tP - 0.05, 0.4), 1.4), k = eio(pr(t, tDreh, 0.5)), co = Math.cos(k * Math.PI); zeig(c.vor, co > 0); zeig(c.hin, co <= 0); tf(c.stV, 0, -90, 1 + 0.06 * Math.sin(t * 9), t * 30);
    c.kG.setAttribute('transform', `translate(540,930) rotate(${(lerp(-40, 0, a) + 4 * Math.sin(t * 3)).toFixed(2)}) scale(${(Math.max(0.001, a) * Math.max(0.02, Math.abs(co))).toFixed(4)},${(Math.max(0.001, a) * (1 + 0.06 * Math.sin(k * Math.PI))).toFixed(4)})`); const r = back(pr(t, tWerb, 0.28), 2.2); zeig(c.aus, t >= tWerb); tf(c.aus, 760, 690, Math.max(0.001, r) * (1 + 0.04 * Math.sin(t * 10)), 10); c.fuP.update(t, tWerb, 760, 690, 1.4, 0.7); if (t >= tWerb) blk = 0.25 * (1 - pr(t, tWerb, 0.18)); }
  if (s === 'D') { K0(KD); const p = [[tD - 0.1, 1200, 700], [tD + 0.35, 400, 760], [tErh, 620, 880], [tKlein + 0.25, 690, 1168]]; let x = p[0][1], y = p[0][2]; for (let i = 1; i < p.length; i++) { const k = sstep(p[i - 1][0], p[i][0], t); x = lerp(x, p[i][1], k); y = lerp(y, p[i][2], k); } tf(c.lu, x, y, lerp(1.1, 0.72, sstep(tErh, tKlein + 0.2, t)) + 0.06 * puls(t, tRand, 0.4), 4 * Math.sin(t * 2)); c.l0.setAttribute('transform', `translate(${(-(x * 1.6) % 60).toFixed(1)},${(-(y * 1.4) % 84 + 42).toFixed(1)})`);
    const r = sstep(tKlein + 0.1, tKlein + 0.3, t); op(c.lR, r); tf(c.lP, 0, 0, Math.max(0.001, 0.6 + 0.4 * back(pr(t, tKlein + 0.15, 0.35), 2)) * (1 + 0.05 * Math.sin(t * 9)), 0); c.rzl.forEach((e) => e.setAttribute('fill', t > tKlein ? F.rot : '#a9a390')); zeig(c.rzK, t > tRand); c.rzK.setAttribute('stroke-dasharray', `${(100 * eo3(pr(t, tRand, 0.35))).toFixed(1)} 300`); }
  if (s === 'E') { K0(KE); const t0 = tE + 0.3, n = clamp((t - t0) / (tMonat + 0.1 - t0)) * 29, i = Math.min(28, Math.floor(n)), f = eio(n - i); c.ti.forEach((q, j) => { const a = eo3(pr(t, tE - 0.15 + j * 0.012, 0.3)), an = j < n + 0.35 && t > t0 - 0.05, p = an ? puls(n, j - 0.35, 2.4) : 0; tf(q.g, c.KX(j), c.KY(j), Math.max(0.001, a) * (1 + 0.1 * p), 0); zeig(q.b, an); q.n.setAttribute('fill', an ? F.tinte : '#8fd0b2'); });
    const zu = t >= tVor; let x = lerp(c.KX(i), c.KX(i + 1), f), y = lerp(c.KY(i), c.KY(i + 1), f) + 14 - 34 * Math.sin(Math.PI * f); const e = eo3(pr(t, tE, 0.35)); x = lerp(-200, x, e); op(c.umE, 1 - pr(t, tVor, 0.15)); tf(c.umE, x, y, 0.9, 9 * Math.sin(n * Math.PI)); zeig(c.pfE, zu); tf(c.pfE, c.KX(29), c.KY(29) - 12 - 8 * Math.abs(Math.sin(t * 5)), Math.max(0.001, 0.72 * back(pr(t, tVor, 0.3), 2))); c.fuE.update(t, tVor, c.KX(29), c.KY(29), 1, 0.7); }
  if (s === 'U') { K0(KU); tf(c.stU, 540, 920, 1, -t * 16); const k = eio(pr(t, tU + 0.02, 0.5)), v = clamp((t - tU - 0.4) / 2.1) * 0.8 + 0.1; tf(c.uh, 540, 925, 1.06, 180 * k - 180); c.cOr.setAttribute('y', (-232 + 225 * v).toFixed(1)); c.cUr.setAttribute('y', (232 - 200 * v).toFixed(1)); const fz = k > 0.95; zeig(c.str, fz); c.kor.forEach((q, i) => { zeig(q, fz); const u = mod(t * 1.9 + i / 16, 1); q.setAttribute('cy', (230 * u * u).toFixed(1)); q.setAttribute('cx', (Math.sin(i * 2.4) * (3 + 26 * u)).toFixed(1)); }); }
  if (s === 'G') { K0(KG); c.snG.update(t); for (const [q, f] of c.FW) f(t, q); const a = back(pr(t, tG - 0.05, 0.42), 1.2); tf(c.ka, 540, lerp(1900, 930, a) + 8 * puls(t, t31, 0.25), 1, lerp(8, 0, a) + 1.2 * Math.sin(t * 2)); const z = pr(t, tZaehlt, t31 - tZaehlt), e = z * z; zeig(c.s31, z > 0); c.s31.setAttribute('transform', `translate(0,-150) scale(1,${Math.max(0.001, e < 0.5 ? 0.001 : (e - 0.5) * 2).toFixed(3)}) translate(0,150)`); zeig(c.s1, z < 1);
    zeig(c.pfG, t >= t1 && z < 1); tf(c.pfG, 842, 830 - 14 * Math.abs(Math.sin(t * 5)), Math.max(0.001, back(pr(t, t1, 0.3), 2) * (1 - pr(t, tZaehlt, 0.2)))); zeig(c.rg, t > t31 + 0.22); c.rg.setAttribute('stroke-dasharray', `${(100 * eo3(pr(t, t31 + 0.22, 0.4))).toFixed(1)} 300`); if (t >= tDez) blk = 0.16 * (1 - pr(t, tDez, 0.2)); }
  if (s === 'H') { K0(KH); c.snH.update(t); tf(c.kH.g, 760, 1262, 1.35); const k = pr(t, tAb - 0.05, 0.5), hk = puls(t, tAb + 0.42, 0.35); c.kH.k.setAttribute('transform', `translate(0,-190) rotate(${(5 * hk * Math.sin(t * 40)).toFixed(1)})`); c.kH.kl.setAttribute('y', (-124 - 24 * puls(t, tAb + 0.2, 0.5)).toFixed(1));
    const g = eo3(pr(t, tH - 0.1, 0.75)), mx = lerp(40, 360, g), hd = [mx + 96, 1250 - 250 * 1.05]; c.mH.set({ x: mx, y: 1256, s: 1.05, ph: mx / 46, gang: g < 0.97 ? 1 : 0, lehne: 5 + 9 * puls(t, tAb - 0.1, 0.6), arm: [lerp(88, 128, sstep(0, 0.4, k)), -246] }); const q = wurf(hd, [760, 848], 60, eio(k)); zeig(c.umH, k < 1); tf(c.umH, q[0], q[1], 1 - 0.35 * k * k, 14 * k - 6); c.krH(t, tNicht, 760, 960, 120); if (t >= tNicht + 0.1) blk = 0.2 * (1 - pr(t, tNicht + 0.1, 0.18)); }
  if (s === 'R') { const u = t - tR, w = eo3(pr(t, tR, tAn - tR)), weg = 3000 * (1 - Math.pow(1 - clamp(u / (tAn - tR)), 1.7)), an = t >= tAn; setze(c.Sz.R, atmen(kam([[0, 540, 950, 0.94], [tKue, 560, 950, 1.0], [tAn, 620, 940, 1.1, 0.4]], t), t)); c.r1.setAttribute('transform', `translate(${(-weg * 0.45).toFixed(1)},0)`); c.r2.setAttribute('transform', `translate(${(-weg).toFixed(1)},0)`); tf(c.ge, 3760 - weg, 1290, 1, 0);
    const te = 1 - clamp(u / (tAn - tR)); for (const p of c.sw) { const v = p.v * (0.25 + te), x = 1300 - mod(p.x + p.v * Math.min(u, tAn - tR) * 0.9 + Math.max(0, u - tAn + tR) * 160, 1500); p.e.setAttribute('x', x.toFixed(1)); p.e.setAttribute('y', (p.y + 14 * Math.sin(t * 3 + p.x)).toFixed(1)); p.e.setAttribute('width', (6 + p.l * te * v / 900).toFixed(1)); }
    const sl = [665, 1017], k = pr(t, tAn - 0.28, 0.3), sch = [330 + 40 * Math.sin(t * 3), 900 + 46 * Math.sin(t * 4.2)], q = wurf(sch, sl, 60, eio(k)); zeig(c.umR, t < tAn + 0.02); tf(c.umR, q[0] - 700 * (1 - eo3(pr(t, tR - 0.1, 0.4))), q[1], 1 - 0.3 * k, -8 + 9 * Math.sin(t * 4.2 + 1) * (1 - k)); c.klR.setAttribute('y', (-296 - 34 * puls(t, tAn - 0.2, 0.4)).toFixed(1));
    const mi = lerp(-150, -3, clamp(u / (tAn - tR))); c.zm.setAttribute('transform', `rotate(${mi.toFixed(1)} -90 -490)`); c.zh.setAttribute('transform', `rotate(${(mi / 12).toFixed(1)} -90 -490)`); zeig(c.okR, an); tf(c.okR, 665, 1130, Math.max(0.001, back(pr(t, tAn + 0.1, 0.32), 2))); c.fuR.update(t, tAn + 0.02, 665, 1040, 1.5, 0.8); if (an) blk = 0.28 * (1 - pr(t, tAn, 0.2)); }
  if (s === 'L') { K0(KL); const hk = eo3(pr(t, tL - 0.1, 0.4)); tf(c.hL, lerp(-200, 285, hk), 930, 0.9, lerp(-14, -5, hk)); tf(c.play, 0, 110, 1 + 0.14 * puls(t, tL + 0.2, 0.35)); const tz = tJem + 0.5, fk = clamp((t - tL - 0.3) / (tz - tL - 0.3)), e = eio(fk), mk = eo3(pr(t, tL - 0.05, 0.45)), mx = lerp(1300, 805, mk), klar = t >= tz, j = klar ? eo3(pr(t, tz, 0.3)) : 0, hb = lerp(0, 70, sstep(tBrief - 0.1, tBrief + 0.15, t));
    c.mL.set({ x: mx, y: 1256, s: 1.06, blick: -1, ph: (1300 - mx) / 46, gang: mk < 0.97 ? 1 : 0, lehne: klar ? -2 : 5, kopf: klar ? -5 + 2 * Math.sin(t * 9) : 10, arm: [88, -205 - hb], arm2: [104, -190 - hb] }); tf(c.bL, mx - 128, 1256 - 225 - hb * 1.06, 1, -6 + 3 * Math.sin(t * 3)); tf(c.fr, mx + 40, 690 - 8 * Math.sin(t * 4), Math.max(0.001, back(pr(t, tL + 0.25, 0.3), 1.8)) * (1 + 0.15 * puls(t, tz, 0.3))); zeig(c.zei[0], !klar); zeig(c.zei[1], klar);
    zeig(c.flg, fk > 0 && fk < 1); tf(c.flg, lerp(330, mx - 10, e), lerp(900, 800, e) - 230 * Math.sin(Math.PI * e), 0.95, lerp(-30, 45, e)); c.fuL.update(t, tz, mx + 20, 760, 1.1, 0.7); }

  c.blitz.setAttribute('opacity', blk.toFixed(3)); zeig(c.blitz, blk > 0.002);
  let fk = 0, ff = FLUTEN[0]; for (const f of FLUTEN) { const k = (t - (f[0] - 0.2)) / 0.4; if (k > 0 && k < 1) { fk = k; ff = f; } }
  c.fl(fk, ff[1], ff[2]);
  c.ov.update(t, null, KAM2D);
}

boot({ DUR, build, frame });
