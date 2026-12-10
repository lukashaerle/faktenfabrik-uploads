// EPISODE (STIL FLACH, 10.12.2026 17:30) – Mythos oder Fakt? #12: „Ab Oktober brauchst du Winterreifen.“ → MYTHOS (Auflösung erst am Ende).
// Quellen: ADAC Südbayern „Umstieg auf Winterreifen“: keine generelle Pflicht, situativ nach § 2 Abs. 3a StVO (Glatteis, Schneematsch …),
//          „Von O bis O“ nur Faustregel; seit 1.10.2024 nur Reifen mit Alpine-Symbol, M+S-Übergangsfrist am 30.09.2024 beendet;
//          Verstoß mindestens 60 € und 1 Punkt. ADAC Presse 21.11.2024 „Ohne Guckloch, aber mit Bergpiktogramm“ (dasselbe).
// PLAN (eine Handlung pro Absatz, Bewegung startet auf dem Wort):
//  1 Hook      · Winterstraße bei Nacht, Schneefall, Auto fährt; großes Kalenderblatt „01.10.“; „Mythos“ → Fahrt aufs Auto.
//  2 Frage     · Türkis: großer Reifen dreht sich, Kacheln MYTHOS? / FAKT? (Overlay).
//  3 Faustregel· Violett: zwei Kalenderblätter (10 = Oktober, 4 = Ostern) ploppen auf den beiden „O“ auf, Bogen-Pfeil zieht sich dazwischen.
//  4 Strafe    · Schnee-Nacht: Auto mit Sommerreifen rutscht quer, Schneegischt + Gestöber (Wow); „60“: Zähler 0 → 60 €; „Punkt“: Punkt-Münze.
//  5 Achtung   · Orange: zwei Reifen nebeneinander, Lupe fährt suchend über die Flanken.
//  6 Symbol    · Makro auf die Flanke: Licht streift, Bergpiktogramm mit Schneeflocke leuchtet auf (Glitzer); „2024“: Jahreszahl-Blatt;
//                „M plus S“: zweiter Reifen mit Prägung M+S, „reicht nicht“: rotes Kreuz (betrifft nur M+S, nicht das Urteil).
//  7 Bitte     · Marken-Blau: Reifen + Kacheln MYTHOS / FAKT für die Kommentare.
//  8 Urteil    · Stempel MYTHOS (whoosh + thud); „StVO“: Gesetzblatt; „kein Datum“: Kalenderblätter, Kreuz, fliegen weg.
//  9 Situativ  · Straße: „Glätte“ Eisglanz, „Schnee“ Schneefall, „Matsch“ Spritzer; „April“: Kalender 4 mit Schneeflocke.
// 10 Ende      · Fabrik-Abspann „Mehr Fakten frisch aus der Fabrik“, „Also“ → zurück ins Startbild (Loop).
import { boot } from '../stil3d/core/boot.js';
import { Overlay } from '../stil3d/core/overlay.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { clamp, lerp, pr, sstep, eo3, eio, back, mulberry32 } from '../stil3d/core/util.js';
import { S, F, buehne2d, KAM2D, anker2d, flut, auto, schnee, tannen, huegel, berge } from '../flach/flach.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);

// ---------- Zeitplan
const tB = absatz(2) - 0.05, tC = absatz(3) - 0.07, tD = absatz(4) - 0.06, tE = absatz(5) - 0.05, tF = absatz(6) - 0.05, tG = absatz(7) - 0.05;
const tH = absatz(8) - 0.04, tI = absatz(9) - 0.05, tJ = absatz(10) - 0.05, tA2 = wt('Also') - 0.05;
const tMy1 = wt('Mythos'), tFaust = wt('Faustregel'), tVon = wt('von');
const tO1 = wt('O', 0, { ab: absatz(3) }), tO2 = wt('O', 1, { ab: absatz(3) });
const tSchnee = wt('Schnee'), tSommer = wt('Sommerreifen'), tZahlt = wt('zahlt'), tSech = wt('60'), tPunkt = wt('Punkt');
const tAcht = wt('Achtung'), tNicht = wt('Nicht'), tZaehlt = wt('zählt');
const tSeit = wt('Seit'), tZw = wt('zwanzig'), tBerg = wt('Bergsymbol'), tM = wt('plus') - 0.28, tReicht = wt('reicht');
const tMy2 = wt('Mythos', 1), tFakt2 = wt('Fakt', 1);
const tAnt = wt('Antwort'), tMy3 = wt('Mythos', 2), tStvo = wt('StVO'), tKein = wt('kein'), tDatum = wt('Datum');
const tGl = wt('Glätte'), tSch2 = wt('Schnee', 1), tMat = wt('Matsch'), tApr = wt('April');
const szene = (t) => (t < tB ? 'A' : t < tC ? 'B' : t < tD ? 'C' : t < tE ? 'D' : t < tF ? 'E' : t < tG ? 'Fz' : t < tH ? 'G' : t < tI ? 'H' : t < tJ ? 'I' : t < tA2 ? 'J' : 'A');
const FLUTEN = [[tB, '#1d6b74', F.gelb], [tC, '#4a2a7a', F.gelb], [tD, '#183e7a', '#ffffff'], [tE, '#c2591f', '#ffe9a8'], [tF, '#2a3346', F.gelb],
  [tG, F.marke, F.gelb], [tH, '#5a1420', F.gelb], [tI, '#2d5d9a', '#ffffff'], [tJ, F.gelb, F.tinte], [tA2, '#141a2c', F.gelb]];

// Schnitte (neue Einstellung)
const C_A0 = 1.25, C_A = tMy1 - 0.02, C_B = tB + 0.9;
const C_C1 = tVon - 0.08, C_C2 = tO2 - 0.06;
const C_D1 = tZahlt - 0.05, C_D2 = tPunkt - 0.06;
const C_E1 = tNicht - 0.06;
const C_F1 = tZw - 0.05, C_F2 = tBerg - 0.05, C_F3 = tM - 0.06;
const C_G = tMy2 - 0.05;
const C_H0 = tMy3 - 0.3, C_H1 = tStvo - 0.05, C_H2 = tKein - 0.05;
const C_I1 = tSch2 - 0.05, C_I2 = tApr - 0.06;
window.__ffSchnitte = [C_A0, C_A, tB, C_B, tC, C_C1, C_C2, tD, C_D1, C_D2, tE, C_E1, tF, C_F1, C_F2, C_F3, tG, C_G, tH, C_H0, C_H1, C_H2, tI, C_I1, C_I2, tJ, tA2];

// ---------- Töne
const SOUNDS = [], ton = (t, art, g = 0.6) => SOUNDS.push([+t.toFixed(3), art, g]);
ton(0.3, 'pop', 0.4); ton(C_A0, 'swipe', 0.35); ton(C_A, 'whoosh', 0.4);
FLUTEN.forEach(([t]) => ton(t - 0.12, 'whoosh', 0.55));
ton(tB + 0.12, 'swipe', 0.45); ton(tB + 0.2, 'pop', 0.5); ton(tB + 0.35, 'pop', 0.5); ton(C_B, 'tick', 0.4);
ton(tFaust, 'pop', 0.45); ton(tO1, 'pop', 0.55); ton(tO2, 'pop', 0.55); ton(tO2 + 0.25, 'swipe', 0.4);
ton(tSchnee, 'swipe', 0.5); ton(tSommer + 0.2, 'hit', 0.45);
for (let i = 0; i < 6; i++) ton(tSech + i * 0.12, 'tick', 0.45); ton(tSech + 0.75, 'ding', 0.5); ton(tPunkt + 0.08, 'thud', 0.5);
ton(tAcht, 'pop', 0.5); ton(tNicht, 'swipe', 0.4); ton(tZaehlt, 'tick', 0.45);
ton(tSeit, 'swipe', 0.4); ton(tZw, 'pop', 0.5); ton(tBerg + 0.1, 'ding', 0.6); ton(tM, 'pop', 0.5); ton(tReicht + 0.05, 'hit', 0.45);
ton(tG + 0.3, 'pop', 0.5); ton(tMy2, 'pop', 0.55); ton(tFakt2, 'pop', 0.55);
ton(tAnt, 'tick', 0.4); ton(tMy3 - 0.2, 'whoosh', 0.55); ton(tMy3 + 0.1, 'thud', 0.9);
ton(tStvo, 'swipe', 0.45); ton(tKein, 'pop', 0.5); ton(tDatum + 0.1, 'swipe', 0.5);
ton(tGl, 'ding', 0.45); ton(tSch2, 'swipe', 0.45); ton(tMat, 'hit', 0.45); ton(tApr, 'pop', 0.55);
ton(tJ + 0.34, 'pop', 0.5);

const CSS = `
.wahl .l { font: 600 30px/34px "FF Plex Mono"; letter-spacing: 5px; color: rgba(245,242,233,.9); text-shadow: 0 2px 10px rgba(0,0,0,.6); }
.wahl .row { margin-top: 18px; display: flex; justify-content: center; gap: 34px; }
.wahl b { display: block; padding: 0 34px; height: 128px; border-radius: 22px; font: 900 84px/128px "FF Inter Display"; box-shadow: 0 8px 0 rgba(0,0,0,.35); }
.wahl b.m { background: var(--red); color: #fff; } .wahl b.f { background: var(--green); color: var(--ink); }
.ro .v.m { font-size: 112px; line-height: 126px; }
.ro .l, .ro .z { text-shadow: 0 2px 10px rgba(0,0,0,.6); }
`;

// ---------- Hilfen
const mod = (a, n) => ((a % n) + n) % n;
const puls = (t, t0, d = 0.35) => (t < t0 || t > t0 + d ? 0 : Math.sin((Math.PI * (t - t0)) / d));
const tr = (el, x, y, s = 1, r = 0) => el.setAttribute('transform', `translate(${x.toFixed(2)},${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`);
const op = (el, o) => { o = clamp(o); if (o <= 0.002) el.style.display = 'none'; else { el.style.display = ''; el.setAttribute('opacity', o.toFixed(3)); } };
function grad(defs, id, stops, vert = true) { const g = S('linearGradient', { id, x1: 0, y1: 0, x2: vert ? 0 : 1, y2: vert ? 1 : 0 }, defs); for (const [o, c, a = 1] of stops) S('stop', { offset: o, 'stop-color': c, 'stop-opacity': a }, g); return `url(#${id})`; }
function kam(keys) {
  return (t) => { let c = { cx: keys[0][1], cy: keys[0][2], z: keys[0][3] };
    for (let i = 1; i < keys.length; i++) { const k = sstep(0, 1, pr(t, keys[i][0], 0.45)); if (k <= 0) break;
      c = { cx: lerp(c.cx, keys[i][1], k), cy: lerp(c.cy, keys[i][2], k), z: Math.exp(lerp(Math.log(c.z), Math.log(keys[i][3]), k)) }; }
    c.z *= 1 + 0.012 * Math.sin(t * 0.7);
    return c; };
}
const setzK = (g, c) => g.setAttribute('transform', `translate(${(540 - c.cx * c.z).toFixed(2)},${(960 - c.cy * c.z).toFixed(2)}) scale(${c.z.toFixed(5)})`);
const schirm = (c, x, y) => [(x - c.cx) * c.z + 540, (y - c.cy) * c.z + 960];

// ---------- Gegenstände (flach gezeichnet, zwei Töne pro Fläche, keine Umrisse)
// Bergpiktogramm (drei Gipfel) mit Schneeflocke, Ursprung Mitte, Breite ~120
function bergsymbol(p, farbe = '#cfd5de') {
  const g = S('g', {}, p);
  S('path', { d: 'M -62 34 L -30 -14 L -16 4 L 6 -40 L 30 -6 L 40 -18 L 62 34 Z', fill: 'none', stroke: farbe, 'stroke-width': 7, 'stroke-linejoin': 'round' }, g);
  const fl = S('g', { transform: 'translate(4,14)', stroke: farbe, 'stroke-width': 4.5, 'stroke-linecap': 'round', fill: 'none' }, g);
  for (let i = 0; i < 3; i++) { const a = i * 60; S('line', { x1: 0, y1: -15, x2: 0, y2: 15, transform: `rotate(${a})` }, fl);
    S('path', { d: 'M -5 -11 L 0 -6 L 5 -11 M -5 11 L 0 6 L 5 11', transform: `rotate(${a})` }, fl); }
  return g;
}
// Reifen von der Seite. Ursprung Mitte, Radius 300. praegung: 'berg' | 'ms' | null
function reifen(p, { praegung = 'berg', felge = '#c9d1d9', felge2 = '#8f99a4' } = {}) {
  const g = S('g', {}, p);
  S('ellipse', { cx: 10, cy: 318, rx: 260, ry: 22, fill: '#000', opacity: 0.28 }, g);
  const dreh = S('g', {}, g);
  S('circle', { r: 300, fill: '#16181d' }, dreh);
  for (let i = 0; i < 40; i++) { const b = S('g', { transform: `rotate(${i * 9})` }, dreh);
    S('rect', { x: -14, y: -300, width: 28, height: 26, rx: 4, fill: '#2a2e36' }, b); S('rect', { x: -2, y: -298, width: 3, height: 20, fill: '#111317' }, b); }
  S('circle', { r: 268, fill: '#22252c' }, dreh);
  S('circle', { r: 252, fill: 'none', stroke: '#2c3038', 'stroke-width': 4 }, dreh);
  for (let i = 0; i < 24; i++) S('rect', { x: -2, y: -262, width: 4, height: 14, rx: 2, fill: '#2f333c', transform: `rotate(${i * 15 + 7})` }, dreh);
  if (praegung === 'berg') { const sym = S('g', { transform: 'translate(0,-212)' }, dreh); bergsymbol(sym, '#3d424d'); }
  if (praegung === 'ms') { const sym = S('g', { transform: 'translate(0,-212)' }, dreh); S('rect', { x: -66, y: -26, width: 132, height: 52, rx: 12, fill: '#2c3038' }, sym); }
  S('circle', { r: 176, fill: felge2 }, dreh); S('circle', { r: 164, fill: felge }, dreh);
  for (let i = 0; i < 5; i++) S('path', { d: 'M -26 -150 L 26 -150 L 14 -40 L -14 -40 Z', fill: '#5f6873', transform: `rotate(${i * 72})` }, dreh);
  S('circle', { r: 48, fill: felge2 }, dreh); for (let i = 0; i < 5; i++) S('circle', { cx: 0, cy: -26, r: 6, fill: '#3a414a', transform: `rotate(${i * 72})` }, dreh);
  S('path', { d: 'M -230 -150 A 276 276 0 0 1 -60 -270', stroke: '#ffffff', 'stroke-width': 10, fill: 'none', opacity: 0.08, 'stroke-linecap': 'round' }, g);
  return { g, dreh, set(x, y, s, r) { tr(g, x, y, s, 0); dreh.setAttribute('transform', `rotate(${r.toFixed(2)})`); } };
}
// Kalenderblatt. Ursprung = Mitte oben (Ringe). Breite 300, Höhe 340. zahl: nur Ziffern
function kalender(p, zahl, { kopf = F.rot, groesse = 150 } = {}) {
  const g = S('g', {}, p);
  S('rect', { x: -140, y: 12, width: 300, height: 340, rx: 26, fill: '#000', opacity: 0.25 }, g);
  S('rect', { x: -150, y: 0, width: 300, height: 340, rx: 26, fill: '#f5f2e9' }, g);
  S('rect', { x: -150, y: 250, width: 300, height: 90, rx: 26, fill: '#e3dccb' }, g); S('rect', { x: -150, y: 250, width: 300, height: 40, fill: '#e3dccb' }, g);
  S('path', { d: 'M -150 26 Q -150 0 -124 0 L 124 0 Q 150 0 150 26 L 150 80 L -150 80 Z', fill: kopf }, g);
  for (const x of [-80, 80]) S('rect', { x: x - 9, y: -22, width: 18, height: 50, rx: 9, fill: '#2a303c' }, g);
  S('text', { x: 0, y: 80 + groesse * 0.36 + 85, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': groesse, fill: '#14171f' }, g, zahl);
  return { g };
}
// Schneeflocke
function flocke(p, r = 40, farbe = '#ffffff') {
  const g = S('g', { stroke: farbe, 'stroke-width': r * 0.16, 'stroke-linecap': 'round', fill: 'none' }, p);
  for (let i = 0; i < 3; i++) { const a = i * 60; S('line', { x1: 0, y1: -r, x2: 0, y2: r, transform: `rotate(${a})` }, g);
    S('path', { d: `M ${-r * 0.3} ${-r * 0.72} L 0 ${-r * 0.42} L ${r * 0.3} ${-r * 0.72} M ${-r * 0.3} ${r * 0.72} L 0 ${r * 0.42} L ${r * 0.3} ${r * 0.72}`, transform: `rotate(${a})` }, g); }
  return g;
}
// Funken (Stern-Burst)
function funken(p, { n = 14, seed = 4, farben = [F.gelb, '#ffffff', '#ff9a2e'] } = {}) {
  const r = mulberry32(seed), g = S('g', {}, p), P = [];
  for (let i = 0; i < n; i++) P.push({ c: S('circle', { fill: farben[i % farben.length] }, g), a: (i / n) * Math.PI * 2 + r() * 0.3, v: 120 + r() * 160, rr: 4 + r() * 6 });
  return { g, update(t, t0, x, y, s = 1, d = 0.7) {
    const k = (t - t0) / d; if (k <= 0 || k >= 1) { g.style.display = 'none'; return; } g.style.display = '';
    for (const q of P) { const e = eo3(k); q.c.setAttribute('cx', (x + Math.cos(q.a) * q.v * e * s).toFixed(1)); q.c.setAttribute('cy', (y + Math.sin(q.a) * q.v * e * s + 60 * k * k * s).toFixed(1));
      q.c.setAttribute('r', (q.rr * (1 - k) * s).toFixed(1)); q.c.setAttribute('opacity', (1 - k).toFixed(3)); } } };
}
// Glitzer-Sterne um einen Punkt
function glitzer(p, { n = 12, seed = 21, rad = 170 } = {}) {
  const r = mulberry32(seed), g = S('g', {}, p), P = [];
  for (let i = 0; i < n; i++) { const e = S('path', { d: 'M 0 -16 L 4 -4 L 16 0 L 4 4 L 0 16 L -4 4 L -16 0 L -4 -4 Z', fill: i % 3 ? '#ffffff' : F.gelb }, g);
    P.push({ e, a: r() * 6.28, d: rad * (0.5 + 0.6 * r()), ph: r() * 6.28, s: 0.6 + r() * 0.9 }); }
  return { update(t, k, x, y, s = 1) { if (k <= 0.01) { g.style.display = 'none'; return; } g.style.display = '';
    for (const q of P) { const f = 0.5 + 0.5 * Math.sin(t * 6 + q.ph); tr(q.e, x + Math.cos(q.a) * q.d * s, y + Math.sin(q.a) * q.d * 0.7 * s, q.s * s * (0.4 + 0.8 * f) * k + 0.001, 20 * t); q.e.setAttribute('opacity', (k * (0.35 + 0.65 * f)).toFixed(3)); } } };
}
// Gischt/Schneewolke: Teilchen fliegen von einem Punkt nach hinten oben
function gischt(p, { n = 28, seed = 9, farbe = '#ffffff' } = {}) {
  const r = mulberry32(seed), g = S('g', {}, p), P = [];
  for (let i = 0; i < n; i++) P.push({ c: S('circle', { fill: farbe }, g), ph: r(), v: 0.9 + r() * 1.2, a: r(), rr: 3 + r() * 7 });
  return { update(t, x, y, st) { if (st <= 0.01) { g.style.display = 'none'; return; } g.style.display = '';
    for (const q of P) { const ph = mod(t * 1.8 * q.v + q.ph, 1);
      q.c.setAttribute('cx', (x - ph * (120 + 220 * q.a)).toFixed(1)); q.c.setAttribute('cy', (y - Math.sin(ph * Math.PI) * (50 + 110 * q.a) + ph * 10).toFixed(1));
      q.c.setAttribute('r', (q.rr * (0.8 + 1.4 * ph)).toFixed(1)); q.c.setAttribute('opacity', (st * (1 - ph) * 0.85).toFixed(3)); } } };
}
// Lupe, Ursprung = Mitte der Linse
function lupe(p) {
  const g = S('g', {}, p);
  S('rect', { x: 70, y: 52, width: 150, height: 40, rx: 20, fill: '#5a3420', transform: 'rotate(40 70 52)' }, g);
  S('circle', { r: 98, fill: '#2a303c' }, g); S('circle', { r: 84, fill: '#dff4ff', 'fill-opacity': 0.22 }, g);
  S('path', { d: 'M -56 -30 A 64 64 0 0 1 -20 -62', stroke: '#ffffff', 'stroke-width': 10, fill: 'none', opacity: 0.6, 'stroke-linecap': 'round' }, g);
  return g;
}
// Gesetzblatt (A4, nur Linien), Ursprung Mitte
function gesetz(p) {
  const g = S('g', {}, p);
  S('rect', { x: -188, y: -256, width: 400, height: 540, rx: 18, fill: '#000', opacity: 0.25 }, g);
  S('rect', { x: -200, y: -270, width: 400, height: 540, rx: 18, fill: '#f5f2e9' }, g);
  S('rect', { x: -150, y: -220, width: 300, height: 30, rx: 8, fill: '#1c212b' }, g);
  for (let i = 0; i < 11; i++) S('rect', { x: -150, y: -160 + i * 36, width: i % 4 === 3 ? 180 : 300, height: 12, rx: 6, fill: '#c9c1ae' }, g);
  return g;
}
// Kreuz (rote Striche, zeichnen sich mit k)
function kreuz(p, r = 90) {
  const g = S('g', { stroke: F.rot, 'stroke-width': 22, 'stroke-linecap': 'round' }, p), a = S('line', {}, g), b = S('line', {}, g);
  const L = (l, x1, y1, x2, y2, o) => { l.setAttribute('x1', x1); l.setAttribute('y1', y1); l.setAttribute('x2', x2.toFixed(1)); l.setAttribute('y2', y2.toFixed(1)); l.setAttribute('opacity', o); };
  return (x, y, k, s = 1) => { tr(g, x, y, s, 0); const u = clamp(k * 2), v = clamp(k * 2 - 1); L(a, -r, -r, -r + 2 * r * u, -r + 2 * r * u, u > 0 ? 1 : 0); L(b, r, -r, r - 2 * r * v, -r + 2 * r * v, v > 0 ? 1 : 0); };
}
// Winter-Landschaft hinter einer Straße, Straßen-Oberkante y
function winterland(p, y, seed = 3, nacht = true) {
  berge(p, { x0: -500, x1: 1700, y: y - 40, seed: seed + 1, farben: nacht ? ['#1c335c', '#25406f'] : ['#5a7fb0', '#6b8fc0'], kappe: '#dfe9f2', hoehe: [220, 380], breite: [380, 600] });
  huegel(p, { x0: -600, x1: 1800, y: y - 30, seed: seed + 2, farbe: nacht ? '#2a4470' : '#86a6cf', hoehe: [50, 90], breite: [260, 420] });
  tannen(p, { x0: -600, x1: 1900, y: y - 26, seed: seed + 3, farbe: nacht ? '#16324a' : '#2d5d6a', kappe: '#eef4fa', abstand: [50, 150], hoehe: [70, 150] });
  S('rect', { x: -600, y: y - 30, width: 2400, height: 34, fill: '#eef4fa' }, p);
  S('rect', { x: -600, y, width: 2400, height: 900, fill: '#3b3f4b' }, p);
  S('rect', { x: -600, y, width: 2400, height: 10, fill: '#5a5f6d' }, p);
  for (let i = -6; i < 24; i++) S('rect', { x: i * 120, y: y + 120, width: 64, height: 12, rx: 6, fill: '#e9e2c8', opacity: 0.8 }, p);
  S('rect', { x: -600, y: y + 250, width: 2400, height: 900, fill: '#e9f0f8' }, p);
}

// Abspann-Fabrik (wie im Vorbild)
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
  const kg = S('g', {}, g), KS = []; for (let i = 0; i < 6; i++) { const k = S('g', {}, kg); S('rect', { x: -46, y: -92, width: 92, height: 92, rx: 16, fill: F.gelb }, k); S('rect', { x: -46, y: -22, width: 92, height: 22, fill: '#000', opacity: 0.12 }, k);
    S('text', { x: 0, y: -24, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 66, fill: F.tinte }, k, '!'); KS.push(k); }
  S('rect', { x: -30, y: 1150, width: 1140, height: 30, rx: 15, fill: '#07162e' }, g);
  const RO = []; for (let i = 0; i < 13; i++) { const r = S('g', {}, g); S('circle', { r: 16, fill: '#0b2247' }, r); S('rect', { x: -1.5, y: -12, width: 3, height: 24, fill: '#2a5ea8' }, r); RO.push(r); }
  return { g, update(t) { const u = t - tJ;
    for (let i = 0; i < 12; i++) { const ph = (u * 0.42 + i / 12) % 1, q = i % 2; R[i].setAttribute('cx', ((q ? 799 : 700) + Math.sin(ph * 5 + i) * 18 + ph * 46).toFixed(1)); R[i].setAttribute('cy', ((q ? 800 : 740) - ph * 150).toFixed(1)); R[i].setAttribute('r', (14 + ph * 34).toFixed(1)); R[i].setAttribute('opacity', (Math.min(1, ph * 6) * (1 - ph) * 0.9).toFixed(3)); }
    KS.forEach((k, i) => k.setAttribute('transform', `translate(${(mod(i * 240 + u * 250 + 60, 1440) - 180).toFixed(1)},1150)`));
    RO.forEach((r, i) => r.setAttribute('transform', `translate(${45 + i * 90},1199) rotate(${((u * 250 * 57.3) / 16).toFixed(1)})`)); } };
}

// ---------- Kameras (Weltpunkt in Bildmitte, Zoom)
const KA = kam([[-3, 540, 1000, 1], [C_A0, 560, 1020, 1.08], [C_A, 500, 1080, 1.2]]);
const KB = kam([[tB, 540, 1020, 1.0], [C_B, 540, 1060, 1.12]]);
const KC = kam([[tC, 540, 1000, 1.15], [C_C1, 400, 980, 1.2], [C_C2, 540, 1000, 1.0]]);
const KD = kam([[tD, 540, 1040, 1.0], [C_D1, 640, 1040, 1.15], [C_D2, 560, 1000, 1.03]]);
const KE = kam([[tE, 540, 1020, 1.0], [C_E1, 540, 1040, 1.12]]);
const KF = kam([[tF, 540, 1060, 1.0], [C_F1, 540, 940, 1.5], [C_F2, 540, 880, 2.1], [C_F3, 540, 1040, 1.0]]);
const KG = kam([[tG, 540, 1060, 1.12], [C_G, 540, 1040, 1.0]]);
const KH = kam([[tH, 540, 1040, 1.0], [C_H0, 540, 1000, 1.12], [C_H1, 540, 1060, 1.0], [C_H2, 540, 1040, 1.1]]);
const KI2 = kam([[tI, 540, 1040, 1.0], [C_I1, 600, 1060, 1.1], [C_I2, 540, 1000, 1.0]]);

async function build() {
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const { svg, defs } = buehne2d({});
  const Z = {};
  const welt = (id, bg) => { const root = S('g', {}, svg); S('rect', { width: 1080, height: 1920, fill: bg }, root); const w = S('g', {}, root); Z[id] = { root, w }; return Z[id]; };

  // A – Winterstraße bei Nacht
  const A = welt('A', grad(defs, 'hA', [[0, '#0a1024'], [0.6, '#141a2c'], [1, '#22304a']]));
  S('circle', { cx: 860, cy: 640, r: 70, fill: '#f1f4ff', opacity: 0.9 }, A.w); S('circle', { cx: 860, cy: 640, r: 130, fill: '#f1f4ff', opacity: 0.08 }, A.w);
  winterland(A.w, 1180, 3, true);
  const auA = S('g', {}, A.w), autoA = auto(auA, { farbe: '#3b7be0', schatten: '#2a5cb0', glas: '#bfe6ff' });
  const giA = gischt(A.w, { seed: 3 });
  const kaA = kalender(A.w, '01.10.', { groesse: 92 });
  const snA = schnee(A.w, { n: 90, x0: -200, y0: 260, w: 1500, h: 1100, seed: 4, r: [2, 6] });

  // B – Frage
  const B = welt('B', grad(defs, 'hB', [[0, '#0b2a33'], [1, '#1d6b74']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, B.w);
  const ringB = S('circle', { cx: 540, cy: 1040, r: 380, fill: '#7ff0e6', opacity: 0.08 }, B.w);
  const reB = reifen(B.w, { praegung: null });

  // C – Faustregel O bis O
  const C = welt('C', grad(defs, 'hC', [[0, '#150a2a'], [1, '#4a2a7a']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, C.w);
  const reC = reifen(C.w, { praegung: 'berg' });
  const kC1 = kalender(C.w, '10', { kopf: '#c2591f' }), kC2 = kalender(C.w, '4', { kopf: F.gruen });
  const bogC = S('path', { stroke: F.gelb, 'stroke-width': 14, fill: 'none', 'stroke-linecap': 'round', 'stroke-dasharray': '30 22' }, C.w);
  const spitzeC = S('path', { d: 'M 14 0 L -20 -20 L -20 20 Z', fill: F.gelb }, C.w);

  // D – Sommerreifen im Schnee: 60 € + Punkt
  const D = welt('D', grad(defs, 'hD', [[0, '#081a3a'], [1, '#183e7a']]));
  winterland(D.w, 1180, 7, true);
  S('rect', { x: -600, y: 1180, width: 2400, height: 90, fill: '#eef4fa', opacity: 0.85 }, D.w);
  const auD = S('g', {}, D.w), autoD = auto(auD, { farbe: '#ff4b33', schatten: '#c5361f', glas: '#ffe9df' });
  const giD = gischt(D.w, { n: 40, seed: 12 });
  const snD = schnee(D.w, { n: 150, x0: -200, y0: 240, w: 1500, h: 1100, seed: 8, r: [2, 7] });
  const puD = S('g', {}, D.w); S('circle', { r: 92, fill: '#c98a1e' }, puD); S('circle', { r: 78, fill: F.gelb }, puD);
  S('text', { x: 0, y: 36, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 100, fill: F.tinte }, puD, '1');
  const fuD = funken(D.w, { seed: 13 });

  // E – Achtung: zwei Reifen, Lupe
  const E = welt('E', grad(defs, 'hE', [[0, '#2a1006'], [0.6, '#6b2a0e'], [1, '#c2591f']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, E.w);
  const reE1 = reifen(E.w, { praegung: 'berg' }), reE2 = reifen(E.w, { praegung: 'ms' });
  const luE = lupe(E.w);

  // F – Symbol im Makro
  const Fz = welt('Fz', grad(defs, 'hF', [[0, '#0e121c'], [1, '#2a3346']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, Fz.w);
  const reF = reifen(Fz.w, { praegung: 'berg' }), reF2 = reifen(Fz.w, { praegung: 'ms' });
  const lichtF = S('rect', { x: -60, y: -200, width: 120, height: 2400, fill: '#ffffff', opacity: 0.1 }, Fz.w);
  const symF = S('g', {}, Fz.w); const symGlow = S('circle', { r: 90, fill: F.gelb, opacity: 0.25 }, symF); bergsymbol(symF, '#f5f2e9');
  const glF = glitzer(Fz.w, {});
  const jaF = kalender(Fz.w, '2024', { kopf: F.gelb, groesse: 92 });
  const krF = kreuz(Fz.w, 80);

  // G – Bitte (Marken-Blau)
  const G = welt('G', F.marke);
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, G.w);
  S('rect', { x: -600, y: 1300, width: 2300, height: 900, fill: '#123f7c' }, G.w);
  const reG = reifen(G.w, { praegung: 'berg' });

  // H – Urteil
  const H = welt('H', grad(defs, 'hH', [[0, '#1a060b'], [1, '#5a1420']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, H.w);
  const reH = reifen(H.w, { praegung: 'berg' });
  const geH = gesetz(H.w);
  const kH = [kalender(H.w, '10', { kopf: '#c2591f', groesse: 120 }), kalender(H.w, '4', { kopf: F.gruen, groesse: 120 })];
  const krH = kreuz(H.w, 110);

  // I – Pflicht nur bei Glätte / Schnee / Matsch
  const I = welt('I', grad(defs, 'hI', [[0, '#0f2240'], [1, '#2d5d9a']]));
  winterland(I.w, 1200, 11, false);
  const eisI = S('g', {}, I.w); S('rect', { x: -600, y: 1200, width: 2400, height: 250, fill: '#bfe9f2', opacity: 0.75 }, eisI);
  for (let i = 0; i < 9; i++) S('path', { d: `M ${i * 160 - 40} 1240 L ${i * 160 + 40} 1222 L ${i * 160 + 60} 1232 L ${i * 160 - 20} 1250 Z`, fill: '#ffffff', opacity: 0.7 }, eisI);
  const snI = schnee(I.w, { n: 110, x0: -200, y0: 240, w: 1500, h: 1100, seed: 15, r: [2, 6] });
  const auI = S('g', {}, I.w), autoI = auto(auI, { farbe: '#2fc27b', schatten: '#1f8f58', glas: '#d8ffe9' });
  const maI = gischt(I.w, { n: 30, seed: 17, farbe: '#7a6a55' });
  const kaI = kalender(I.w, '4', { kopf: F.gruen, groesse: 140 }); const flI = flocke(kaI.g, 30, '#3b7be0'); flI.setAttribute('transform', 'translate(105,200)');

  const fab = fabrik(svg), fl = flut(svg);

  // ---------- Text (HTML)
  const ov = new Overlay(DATA, { chip: 'Mythos oder Fakt?', folge: 12 });
  const hook = 'AB OKTOBER<br><span class="y">WINTERREIFEN?</span>';
  ov.block({ html: hook, cls: 'hl s', top: 335, tIn: -1, tOut: tMy1 - 0.04 });
  ov.block({ html: hook, cls: 'hl s', top: 335, tIn: tA2 + 0.25, tOut: 99 });
  ov.block({ html: 'MYTHOS<br>ODER <span class="y">FAKT?</span>', cls: 'hl s', top: 335, tIn: tMy1, tOut: tB - 0.1 });
  ov.block({ cls: 'wahl', top: 345, tIn: tB + 0.1, tOut: tC - 0.08, html: '<div class="l">WAS GLAUBST DU?</div><div class="row"><b class="m">MYTHOS?</b><b class="f">FAKT?</b></div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tC + 0.15, tOut: tD - 0.1, html: 'VON <span class="y">O</span> BIS <span class="y">O</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tD + 0.15, tOut: C_D1 - 0.08, html: 'SOMMERREIFEN<br>IM <span class="y">SCHNEE</span>' });
  const bD = ov.block({ cls: 'ro', top: 345, tIn: C_D1 + 0.05, tOut: tE - 0.1, html: '<div class="l">BUSSGELD MINDESTENS</div><div class="v m"><span class="y n">0</span> €</div><div class="z">+ 1 PUNKT · ADAC</div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tE + 0.15, tOut: C_E1 - 0.08, html: 'ABER <span class="y">ACHTUNG</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: C_E1 + 0.05, tOut: tF - 0.1, html: 'NICHT JEDER<br><span class="y">ZÄHLT</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tF + 0.15, tOut: C_F2 - 0.08, html: 'SEIT <span class="y">OKTOBER 2024</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: C_F2 + 0.05, tOut: C_F3 - 0.08, html: 'NUR MIT<br><span class="y">BERGSYMBOL</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: C_F3 + 0.05, tOut: tG - 0.1, html: 'M+S ALLEIN<br><span class="y">REICHT NICHT</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tG + 0.2, tOut: C_G - 0.45, html: 'WAS TIPPT<br>IHR, <span class="y">CREW?</span>' });
  const bG = ov.block({ cls: 'wahl', top: 345, tIn: C_G + 0.05, tOut: tH - 0.08, html: '<div class="l">CREW, IN DIE KOMMENTARE:</div><div class="row"><b class="m">MYTHOS</b><b class="f">FAKT</b></div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tH + 0.15, tOut: tMy3 - 0.08, html: 'DIE <span class="y">ANTWORT</span>' });
  ov.stamp({ text: 'MYTHOS', kind: 'rot', top: 400, tIn: tMy3 + 0.1, tOut: C_H1 - 0.1 });
  ov.block({ cls: 'hl s', top: 335, tIn: C_H1 + 0.05, tOut: tI - 0.1, html: 'IN DER STVO:<br><span class="y">KEIN DATUM</span>' });
  ov.block({ cls: 'hl xs', top: 345, tIn: tI + 0.15, tOut: tJ - 0.1, html: 'PFLICHT NUR BEI<br><span class="y">GLÄTTE · SCHNEE · MATSCH</span>' });
  ov.block({ top: 335, tIn: tJ + 0.2, tOut: tA2 - 0.1, html: 'MEHR <span class="y">FAKTEN</span>' });
  ov.block({ cls: 'hl xs', top: 478, tIn: tJ + 0.34, tOut: tA2 - 0.1, html: 'FRISCH AUS DER FABRIK' });
  const T = { nD: bD.el.querySelector('.n'), kG: [...bG.el.querySelectorAll('b')] };

  const AN = {}, an = (n) => (AN[n] = anker2d(-500, -500));
  ov.tag({ html: 'OKTOBER', cls: 'dark', anchor: an('okt'), off: [0, 250], tIn: tO1, tOut: tD - 0.12 });
  ov.tag({ html: 'OSTERN', cls: 'dark', anchor: an('ost'), off: [0, 250], tIn: tO2, tOut: tD - 0.12 });
  ov.tag({ html: 'M+S', cls: 'red', anchor: an('ms'), off: [0, -150], tIn: tM, tOut: tG - 0.12 });
  ov.tag({ html: 'APRIL', cls: 'yel', anchor: an('apr'), off: [0, 230], tIn: tApr + 0.05, tOut: tJ - 0.12 });

  return { Z, autoA, auA, kaA, snA, giA, ringB, reB, kC1, kC2, bogC, spitzeC, reC, autoD, auD, giD, snD, puD, fuD, reE1, reE2, luE,
    reF, reF2, lichtF, symF, symGlow, glF, jaF, krF, reG, geH, kH, krH, reH, eisI, snI, autoI, auI, maI, kaI,
    fab, fl, ov, T, AN, sounds: SOUNDS };
}

function frame(t, c) {
  const sz = szene(t), tau = t >= tA2 ? t - DUR : t;
  for (const k in c.Z) c.Z[k].root.style.display = k === sz ? '' : 'none';
  c.fab.g.style.display = sz === 'J' ? '' : 'none';
  const A = c.AN, put = (n, K, x, y) => { const p = schirm(K, x, y); A[n].x = p[0]; A[n].y = p[1]; };
  for (const n in A) { A[n].x = -500; A[n].y = -500; }

  if (sz === 'A') { const K = KA(tau); setzK(c.Z.A.w, K); const u = tau + 40;   // tau läuft am Ende negativ -> nahtloser Loop
    const x = 600 + 40 * tau;
    tr(c.auA, x, 1185, 3.4, 0); c.autoA.set({ x: 0, y: 0, weg: u * 160, sichtbar: 1 });
    c.giA.update(u, x - 3.4 * 88, 1178, 0.7);
    tr(c.kaA.g, 250, 790, 0.8, -6 + 2 * Math.sin(u * 0.8));
    c.snA.update(u); }
  if (sz === 'B') { const K = KB(t); setzK(c.Z.B.w, K);
    c.reB.set(540, 1040, 0.95, (t - tB) * 140); op(c.ringB, 0.6 + 0.4 * Math.sin(t * 4)); }
  if (sz === 'C') { const K = KC(t); setzK(c.Z.C.w, K);
    const a1 = back(pr(t, tO1, 0.35)), a2 = back(pr(t, tO2, 0.35));
    tr(c.kC1.g, 300, 700, 0.8 * clamp(a1, 0, 1.2) + 0.001, -5); op(c.kC1.g, a1 > 0.01 ? 1 : 0);
    tr(c.kC2.g, 780, 700, 0.8 * clamp(a2, 0, 1.2) + 0.001, 5); op(c.kC2.g, a2 > 0.01 ? 1 : 0);
    const bk = eio(pr(t, tO2 + 0.15, 0.55)), ex = lerp(330, 750, bk), ey = 660 - 120 * Math.sin(Math.PI * bk);
    c.bogC.setAttribute('d', `M 330 660 Q ${((330 + ex) / 2).toFixed(1)} ${(660 - 240 * bk).toFixed(1)} ${ex.toFixed(1)} ${lerp(660, 660, bk).toFixed(1)}`);
    c.bogC.setAttribute('stroke-dashoffset', (-t * 80).toFixed(1)); op(c.bogC, bk > 0.02 ? 1 : 0);
    tr(c.spitzeC, ex, 660, 1.2, lerp(-60, 40, bk)); op(c.spitzeC, bk > 0.02 ? 1 : 0);
    const ein = eo3(pr(t, tC, 0.8)), ab = eio(pr(t, tO1 - 0.15, 0.45)), raus = pr(t, tO1, tD - tO1);
    const rx = lerp(-260, 540, ein) + 800 * raus * ab; c.reC.set(rx, lerp(1000, 1150, ab), lerp(0.75, 0.45, ab), rx * 0.5);
    put('okt', K, 300, 700); put('ost', K, 780, 700); if (t < tO1) A.okt.x = -500; if (t < tO2) A.ost.x = -500; }
  if (sz === 'D') { const K = KD(t); setzK(c.Z.D.w, K);
    const ein = eo3(pr(t, tD, 0.9)), ru = eio(pr(t, tSommer, 1.3));
    const x = lerp(-300, 470, ein) + 300 * ru, rot = 14 * Math.sin(ru * Math.PI);
    tr(c.auD, x, 1190, 3.2, rot); c.autoD.set({ x: 0, y: 0, weg: x * 0.6, bremse: ru > 0 && ru < 1 ? 1 : 0, nick: 0, sichtbar: 1 });
    c.giD.update(t, x - 3.2 * 20, 1180, ein * (0.35 + 0.9 * Math.sin(Math.PI * ru)));
    c.snD.update(t * 1.6);
    const n = Math.round(60 * eo3(pr(t, tSech, 0.75))); c.T.nD.textContent = String(n);
    const pa = back(pr(t, tPunkt, 0.35)); tr(c.puD, 800, 860, clamp(pa, 0, 1.2) * 0.95 + 0.001, -8 + 8 * Math.sin(t * 2)); op(c.puD, pa > 0.01 ? 1 : 0);
    c.fuD.update(t, tPunkt + 0.05, 800, 860, 1.1); }
  if (sz === 'E') { const K = KE(t); setzK(c.Z.E.w, K);
    const ein = eo3(pr(t, tE, 0.5));
    c.reE1.set(lerp(-200, 290, ein), 1040, 0.62, (t - tE) * 30); c.reE2.set(lerp(1280, 790, ein), 1040, 0.62, -(t - tE) * 30);
    const lk = eio(pr(t, tNicht - 0.1, tF - tNicht)); tr(c.luE, lerp(290, 790, lk) + 20 * Math.sin(t * 3), 900 + 30 * Math.sin(t * 2.2), 0.9, 0); op(c.luE, eo3(pr(t, tAcht, 0.3))); }
  if (sz === 'Fz') { const K = KF(t); setzK(c.Z.Fz.w, K);
    const weg = eio(pr(t, C_F3, 0.5)), rot = 4 * Math.sin(t * 0.6);
    const s1 = lerp(0.85, 0.6, weg), x1 = lerp(540, 290, weg);
    c.reF.set(x1, 1040, s1, rot);
    const ra = (rot * Math.PI) / 180, sx = x1 + Math.sin(ra) * s1 * 212, sy = 1040 - Math.cos(ra) * s1 * 212;
    const sb = eo3(pr(t, tBerg, 0.35)), sweep = pr(t, C_F2 - 0.1, 0.9);
    tr(c.symF, sx, sy, s1 * (1 + 0.15 * puls(t, tBerg, 0.4)), rot); op(c.symF, sb); op(c.symGlow, sb * (0.18 + 0.12 * Math.sin(t * 5)));
    c.lichtF.setAttribute('transform', `translate(${lerp(-200, 1300, sweep).toFixed(1)},0) rotate(20)`); op(c.lichtF, sweep > 0 && sweep < 1 ? 0.12 : 0);
    c.glF.update(t, sb * (1 - weg * 0.5), sx, sy, lerp(1, 0.7, weg));
    const ja = back(pr(t, tZw, 0.35)) * (1 - eo3(pr(t, C_F2, 0.3))); tr(c.jaF.g, 740, 700, 0.6 * clamp(ja, 0, 1.2) + 0.001, 6); op(c.jaF.g, ja > 0.01 ? 1 : 0);
    c.reF2.set(lerp(1400, 790, weg), 1040, 0.6, -rot); op(c.reF2.g, weg);
    c.krF(790, 1040 - 0.6 * 212, pr(t, tReicht + 0.05, 0.3), 0.8);
    put('ms', K, 790, 1040 - 0.6 * 212); if (t < tM) A.ms.x = -500; }
  if (sz === 'G') { const K = KG(t); setzK(c.Z.G.w, K);
    c.reG.set(540, 1060, 0.82, (t - tG) * 40);
    c.T.kG.forEach((b, i) => { const p = puls(t, i ? tFakt2 : tMy2, 0.35); b.style.transform = `scale(${(1 + 0.1 * p).toFixed(4)})`; }); }
  if (sz === 'H') { const K = KH(t); setzK(c.Z.H.w, K);
    const ge = eo3(pr(t, tStvo, 0.4));
    c.reH.set(540, lerp(1060, 1600, ge), 0.8 * (1 + 0.05 * puls(t, tMy3 + 0.1, 0.3)), (t - tH) * 20); op(c.reH.g, 1 - ge);
    tr(c.geH, 540, lerp(1800, 1010, ge), 0.95, -3); op(c.geH, ge);
    const ka = back(pr(t, tKein, 0.35)), fly = eio(pr(t, tDatum + 0.35, 0.6));
    c.kH.forEach((k, i) => { tr(k.g, (i ? 720 : 360) + (i ? 600 : -600) * fly, 760 - 200 * fly, 0.6 * clamp(ka, 0, 1.2) + 0.001, (i ? 8 : -8) + (i ? 40 : -40) * fly); op(k.g, ka > 0.01 ? 1 : 0); });
    c.krH(540, 870, pr(t, tDatum, 0.3) * (1 - fly), 1); }
  if (sz === 'I') { const K = KI2(t); setzK(c.Z.I.w, K);
    op(c.eisI, eo3(pr(t, tGl, 0.3)) * (1 - eo3(pr(t, tSch2, 0.3)) * 0.5));
    const sn = eo3(pr(t, tSch2, 0.3)); c.snI.update(t); c.snI.g.style.display = sn > 0.01 ? '' : 'none'; c.snI.g.setAttribute('opacity', sn.toFixed(3));
    const x = lerp(-200, 1250, clamp((t - tI) / (tJ - tI)));
    tr(c.auI, x, 1205, 3.0, 0); c.autoI.set({ x: 0, y: 0, weg: x * 0.5, sichtbar: 1 });
    c.maI.update(t, x - 3.0 * 25, 1200, eo3(pr(t, tMat, 0.2)));
    const ka = back(pr(t, tApr, 0.35)); tr(c.kaI.g, 540, 560, 0.75 * clamp(ka, 0, 1.2) + 0.001, -4); op(c.kaI.g, ka > 0.01 ? 1 : 0);
    put('apr', K, 540, 560 + 0.75 * 170); if (t < tApr) A.apr.x = -500; }
  if (sz === 'J') c.fab.update(t);

  let fk = 0, ff = FLUTEN[0]; for (const f of FLUTEN) { const k = (t - (f[0] - 0.2)) / 0.4; if (k > 0 && k < 1) { fk = k; ff = f; } }
  c.fl(fk, ff[1], ff[2]);
  c.ov.update(t, null, KAM2D);
}

boot({ DUR, build, frame });
