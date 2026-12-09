// EPISODE (STIL FLACH, 09.12.2026 17:30) – Mythos oder Fakt? #11: „Zwei Kaffee machen dich schneller nüchtern.“ → MYTHOS (Auflösung erst am Ende).
// Quellen: ADAC Presse „Am Morgen danach nicht ans Steuer“ (06.02.2018): Abbau etwa 0,1 Promille pro Stunde; Kaffee, Schwitzen, Schlafen
//          lassen den Wert nicht schneller sinken; 1,5 Promille um Mitternacht → um 9 Uhr rechnerisch etwa 0,6 Promille.
//          ADAC „Restalkohol“: Abbau etwa 0,1 Promille pro Stunde (Orientierungswert). Grenze 0,5 Promille (§ 24a StVG).
// PLAN (eine Handlung pro Absatz, Bewegung startet auf dem Wort):
//  1 Hook   · Partytisch bei Nacht: zwei dampfende Tassen + Sanduhr mit Bernstein-Sand rinnt; „Mythos“ → Fahrt an Tassen und Sanduhr.
//  2 Frage  · Türkis: Sanduhr dreht sich um, Kacheln MYTHOS? / FAKT? (Overlay).
//  3 Feier  · Dunkelrot, Lichterkette blinkt, zwei Glühweingläser stoßen an (Funken); „Mitternacht“: Uhr springt auf 12; „eins Komma fünf“: Balken 0 → 1,5.
//  4 Kaffee · Orange: Kanne gießt in die Tasse, Spritzer + großer Dampf (Wow-Moment); „fitter“: Akku lädt voll.
//  5 Leber  · Grün: Alkohol-Tropfen fallen in die Leber, sie pulsiert bei jedem Tropfen, verarbeitete Bläschen ziehen ab.
//  6 Tempo  · Blau: große Sanduhr tropft gleichmäßig, Uhr läuft Stunde um Stunde; Block „rund 0,1 Promille pro Stunde · ADAC“.
//  7 Bitte  · Marken-Blau: Tasse + Sanduhr, Kacheln MYTHOS / FAKT für die Kommentare.
//  8 Urteil · Stempel MYTHOS (whoosh+thud); „Kaffee/Schlaf/Schwitzen“: drei Symbole ploppen auf, „helfen nicht“: rote Kreuze.
//  9 9 Uhr  · Sonnenaufgang, Uhr dreht auf 9, Balken sinkt 1,5 → 0,6; „über der Grenze“: Grenzlinie 0,5, Balken leuchtet rot.
// 10 Ende   · Fabrik-Abspann „Mehr Fakten frisch aus der Fabrik“, „Also“ → zurück ins Startbild (Loop).
import { boot } from '../stil3d/core/boot.js';
import { Overlay } from '../stil3d/core/overlay.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { clamp, lerp, pr, sstep, eo3, eio, back, mulberry32 } from '../stil3d/core/util.js';
import { S, F, buehne2d, KAM2D, anker2d, flut } from '../flach/flach.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);

// ---------- Zeitplan
const tB = absatz(2) - 0.05, tC = absatz(3) - 0.07, tD = absatz(4) - 0.06, tE = absatz(5) - 0.05, tF = absatz(6) - 0.05, tG = absatz(7) - 0.05;
const tH = absatz(8) - 0.04, tI = absatz(9) - 0.05, tJ = absatz(10) - 0.05, tA2 = wt('Also') - 0.05;
const tMy1 = wt('Mythos'), tWeih = wt('Weihnachtsfeier'), tMitt = wt('Mitternacht'), tEins = wt('eins'), tWach = wt('wach'), tFit = wt('fitter');
const tAlk = wt('Alkohol'), tLeber = wt('Leber'), tNull = wt('null'), tSagt = wt('sagt'), tMy2 = wt('Mythos', 1), tFakt2 = wt('Fakt', 1);
const tMy3 = wt('Mythos', 2), tKaf3 = wt('Kaffee', 2), tSchlaf = wt('Schlaf'), tSchw = wt('Schwitzen'), tHelf = wt('helfen'), tAnt = wt('Antwort');
const tNeun = wt('neun'), tEtwa = wt('etwa'), tUeber = wt('über');
const szene = (t) => (t < tB ? 'A' : t < tC ? 'B' : t < tD ? 'C' : t < tE ? 'D' : t < tF ? 'E' : t < tG ? 'F' : t < tH ? 'G' : t < tI ? 'H' : t < tJ ? 'I' : t < tA2 ? 'J' : 'A');
const FLUTEN = [[tB, '#1d6b74', F.gelb], [tC, '#7a1a2c', F.gelb], [tD, '#c2591f', '#ffe9a8'], [tE, '#14583f', F.gelb], [tF, '#183e7a', '#ffffff'],
  [tG, F.marke, F.gelb], [tH, '#5a1420', F.gelb], [tI, '#e07a3a', '#ffffff'], [tJ, F.gelb, F.tinte], [tA2, '#2a1440', F.gelb]];

// Schnitte (neue Einstellung): Szenenwechsel + Kamerawechsel innerhalb der Szenen
const C_A0 = 1.25, C_A = tMy1 - 0.02, C_C1 = tMitt - 0.08, C_C2 = tEins - 0.08, C_D1 = 10.45, C_D2 = tFit - 0.05, C_E = 13.6, C_F1 = 16.4, C_F2 = 17.7;
const C_G = tMy2 - 0.05, C_H0 = tMy3 - 0.3, C_H1 = tKaf3 - 0.04, C_H2 = tHelf - 0.05, C_I1 = 28.55, C_I2 = tUeber - 0.05;
window.__ffSchnitte = [C_A0, C_A, tB, tC, C_C1, C_C2, tD, C_D1, C_D2, tE, C_E, tF, C_F1, C_F2, tG, C_G, tH, C_H0, C_H1, C_H2, tI, C_I1, C_I2, tJ, tA2];

// ---------- Töne
const SOUNDS = [], ton = (t, art, g = 0.6) => SOUNDS.push([+t.toFixed(3), art, g]);
ton(0.3, 'pop', 0.4); ton(C_A0, 'swipe', 0.35); ton(C_A, 'whoosh', 0.4);
FLUTEN.forEach(([t]) => ton(t - 0.12, 'whoosh', 0.55));
ton(tB + 0.12, 'swipe', 0.45); ton(tB + 0.2, 'pop', 0.5); ton(tB + 0.35, 'pop', 0.5);
ton(tWeih + 0.35, 'ding', 0.5); ton(C_C1 + 0.1, 'tick', 0.5); ton(C_C1 + 0.45, 'ding', 0.5);
for (let i = 0; i < 6; i++) ton(tEins + i * 0.15, 'tick', 0.45); ton(tEins + 0.95, 'pop', 0.5);
ton(tD + 0.15, 'swipe', 0.45); ton(tWach, 'pop', 0.5); for (let i = 0; i < 4; i++) ton(C_D1 + 0.3 + i * 0.25, 'tick', 0.45); ton(tFit + 0.1, 'ding', 0.55);
for (let i = 0; i < 5; i++) ton(tE + 0.55 + i * 0.5, 'pop', 0.35); ton(tLeber, 'hit', 0.35);
ton(tNull, 'pop', 0.5); for (let i = 0; i < 4; i++) ton(tF + 0.4 + i * 0.85, 'tick', 0.5); ton(tSagt, 'pop', 0.45);
ton(tG + 0.3, 'pop', 0.5); ton(tMy2, 'pop', 0.55); ton(tFakt2, 'pop', 0.55);
ton(tAnt, 'tick', 0.4); ton(tMy3 - 0.2, 'whoosh', 0.55); ton(tMy3 + 0.1, 'thud', 0.9);
ton(tKaf3, 'pop', 0.55); ton(tSchlaf, 'pop', 0.55); ton(tSchw, 'pop', 0.55); [0, 1, 2].forEach((i) => ton(tHelf + 0.12 * i, 'swipe', 0.5));
ton(tNeun, 'swipe', 0.45); for (let i = 0; i < 6; i++) ton(tNeun + 0.1 + i * 0.14, 'tick', 0.4); ton(tEtwa + 0.2, 'ding', 0.5); ton(tUeber, 'hit', 0.45);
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
let NR = 0;

// ---------- Gegenstände (flach gezeichnet, zwei Töne pro Fläche, keine Umrisse)
// Tasse auf Untertasse, Ursprung = Mitte Unterkante Tasse. Höhe 170.
function tasse(p, { farbe = '#f5f2e9', schatten = '#cdc5b2', kaffee = '#4a2a17' } = {}) {
  const g = S('g', {}, p);
  S('ellipse', { cx: 6, cy: 10, rx: 160, ry: 22, fill: '#000', opacity: 0.25 }, g);
  S('ellipse', { cx: 0, cy: 4, rx: 150, ry: 20, fill: schatten }, g); S('ellipse', { cx: 0, cy: -2, rx: 140, ry: 16, fill: '#e4ddcc' }, g);
  S('path', { d: 'M 96 -140 C 168 -142 168 -58 86 -52 L 88 -76 C 132 -80 132 -116 98 -118 Z', fill: schatten }, g);
  S('path', { d: 'M -100 -170 L 100 -170 L 82 -22 Q 78 0 56 0 L -56 0 Q -78 0 -82 -22 Z', fill: farbe }, g);
  S('path', { d: 'M 38 -170 L 100 -170 L 82 -22 Q 78 0 56 0 L 26 0 Z', fill: schatten, opacity: 0.55 }, g);
  S('rect', { x: -78, y: -150, width: 12, height: 110, rx: 6, fill: '#ffffff', opacity: 0.5 }, g);
  S('ellipse', { cx: 0, cy: -170, rx: 100, ry: 15, fill: '#e9e3d4' }, g);
  S('ellipse', { cx: 0, cy: -167, rx: 88, ry: 11, fill: kaffee }, g);
  S('ellipse', { cx: -26, cy: -169, rx: 30, ry: 4, fill: '#8a5531', opacity: 0.8 }, g);
  return g;
}
// Dampf: Wölkchen steigen, wachsen, verblassen. update(t, x, y, s, k)
function dampf(p, { n = 14, seed = 1, farbe = '#ffffff', hoehe = 260 } = {}) {
  const r = mulberry32(seed), g = S('g', {}, p), P = [];
  for (let i = 0; i < n; i++) P.push({ c: S('circle', { fill: farbe }, g), ph: r(), sw: r() * 6.3, dx: (r() - 0.5) * 50, v: 0.32 + r() * 0.2 });
  return { g, update(t, x, y, s = 1, k = 1) {
    if (k <= 0.01) { g.style.display = 'none'; return; } g.style.display = '';
    for (const q of P) { const ph = mod(t * q.v + q.ph, 1);
      q.c.setAttribute('cx', (x + (q.dx * (0.4 + ph) + Math.sin(ph * 7 + q.sw) * 22) * s).toFixed(1)); q.c.setAttribute('cy', (y - ph * hoehe * s).toFixed(1));
      q.c.setAttribute('r', ((8 + ph * 40) * s).toFixed(1)); q.c.setAttribute('opacity', (Math.sin(ph * Math.PI) * 0.3 * k).toFixed(3)); } } };
}
// Sanduhr mit Bernstein-„Sand“ (steht für den Alkohol im Blut). Ursprung = Mitte (Engstelle). Höhe 660. set(x, y, s, rot, stand 0..1 oben, fluss, t)
const GLAS_O = 'M -150 -290 L 150 -290 C 150 -140 34 -46 12 0 L -12 0 C -34 -46 -150 -140 -150 -290 Z';
const GLAS_U = 'M -12 0 L 12 0 C 34 46 150 140 150 290 L -150 290 C -150 140 -34 46 -12 0 Z';
function sanduhr(p, defs, { holz = '#7a4a2a', holz2 = '#5a3420', sand = '#f2a33a', sand2 = '#ffc76a' } = {}) {
  const id = 'su' + NR++, g = S('g', {}, p);
  const co = S('clipPath', { id: id + 'o', clipPathUnits: 'userSpaceOnUse' }, defs); S('path', { d: GLAS_O }, co);
  const cu = S('clipPath', { id: id + 'u', clipPathUnits: 'userSpaceOnUse' }, defs); S('path', { d: GLAS_U }, cu);
  S('ellipse', { cx: 10, cy: 330, rx: 210, ry: 24, fill: '#000', opacity: 0.25 }, g);
  for (const sx of [-170, 156]) S('rect', { x: sx, y: -300, width: 14, height: 600, rx: 6, fill: holz2 }, g);
  S('path', { d: GLAS_O + ' ' + GLAS_U, fill: '#dff4ff', 'fill-opacity': 0.13 }, g);
  const go = S('g', { 'clip-path': `url(#${id}o)` }, g), gu = S('g', { 'clip-path': `url(#${id}u)` }, g);
  const oben = S('rect', { x: -160, width: 320, y: -290, height: 290, fill: sand }, go);
  const obenHi = S('ellipse', { cx: 0, rx: 150, ry: 12, fill: sand2 }, go);
  const unten = S('path', { fill: sand }, gu), untenHi = S('path', { fill: sand2, opacity: 0.6 }, gu);
  const strom = S('rect', { x: -4, y: 0, width: 8, height: 0, fill: sand2 }, g);
  const TR = []; for (let i = 0; i < 4; i++) TR.push(S('circle', { r: 6, fill: sand2 }, g));
  S('path', { d: 'M -118 -260 C -112 -170 -70 -100 -40 -60', stroke: '#ffffff', 'stroke-width': 9, 'stroke-linecap': 'round', fill: 'none', opacity: 0.35 }, g);
  S('path', { d: 'M -118 260 C -112 170 -70 100 -40 60', stroke: '#ffffff', 'stroke-width': 9, 'stroke-linecap': 'round', fill: 'none', opacity: 0.25 }, g);
  S('rect', { x: -195, y: -330, width: 390, height: 40, rx: 14, fill: holz }, g); S('rect', { x: -195, y: -300, width: 390, height: 10, fill: holz2 }, g);
  S('rect', { x: -195, y: 290, width: 390, height: 40, rx: 14, fill: holz }, g); S('rect', { x: -195, y: 290, width: 390, height: 10, fill: holz2 }, g);
  return { g, set(x, y, s, rot, stand, fluss, t) {
    tr(g, x, y, s, rot);
    const yo = lerp(-20, -270, clamp(stand)); oben.setAttribute('y', yo.toFixed(1)); oben.setAttribute('height', (2 - yo).toFixed(1)); obenHi.setAttribute('cy', yo.toFixed(1)); op(obenHi, stand > 0.03 ? 1 : 0);
    const h = lerp(20, 250, 1 - clamp(stand)), top = 290 - h;
    unten.setAttribute('d', `M -170 300 L -170 ${(290 - h * 0.45).toFixed(1)} Q 0 ${(top - h * 0.25).toFixed(1)} 170 ${(290 - h * 0.45).toFixed(1)} L 170 300 Z`);
    untenHi.setAttribute('d', `M -60 ${(top + h * 0.08).toFixed(1)} Q 0 ${(top - h * 0.12).toFixed(1)} 60 ${(top + h * 0.08).toFixed(1)} Q 0 ${(top + 2).toFixed(1)} -60 ${(top + h * 0.08).toFixed(1)} Z`);
    const f = clamp(fluss), len = Math.max(0, top - h * 0.1);
    strom.setAttribute('height', (len * f).toFixed(1)); op(strom, f);
    TR.forEach((c, i) => { const ph = mod(t * 1.6 + i / 4, 1); c.setAttribute('cx', '0'); c.setAttribute('cy', (ph * len).toFixed(1)); op(c, f * 0.9); });
  } };
}
// Wanduhr, Ursprung Mitte. set(x, y, s, stunden)
function uhr(p, r) {
  const g = S('g', {}, p);
  S('circle', { r: r + 16, fill: '#0d1018' }, g); S('circle', { r, fill: '#f5f2e9' }, g); S('circle', { r: r * 0.86, fill: '#ebe6d8' }, g);
  for (let i = 0; i < 12; i++) S('rect', { x: -4, y: -r + 10, width: 8, height: i % 3 ? 16 : 30, rx: 3, fill: '#1c212b', transform: `rotate(${i * 30})` }, g);
  const hz = S('rect', { x: -9, y: -r * 0.52, width: 18, height: r * 0.6, rx: 9, fill: '#1c212b' }, g);
  const mz = S('rect', { x: -6, y: -r * 0.8, width: 12, height: r * 0.9, rx: 6, fill: '#1c212b' }, g);
  S('circle', { r: 14, fill: F.rot }, g);
  return { g, set(x, y, s, h) { tr(g, x, y, s, 0); hz.setAttribute('transform', `rotate(${(h * 30).toFixed(2)})`); mz.setAttribute('transform', `rotate(${(mod(h, 1) * 360).toFixed(2)})`); } };
}
// Promille-Balken (waagrecht). Ursprung = linke Mitte. Länge L entspricht MAXP.
const MAXP = 1.7;
function balken(p, L = 740) {
  const g = S('g', {}, p);
  S('rect', { x: -10, y: -38, width: L + 20, height: 76, rx: 38, fill: '#07090d', opacity: 0.75 }, g);
  const glow = S('rect', { x: -6, y: -34, width: 0, height: 68, rx: 34, fill: F.rot, opacity: 0 }, g);
  const fill = S('rect', { x: 4, y: -24, width: 0, height: 48, rx: 24, fill: F.gelb }, g);
  for (const v of [0.5, 1, 1.5]) S('rect', { x: (v / MAXP) * L - 2, y: 28, width: 4, height: 18, rx: 2, fill: '#ffffff', opacity: 0.45 }, g);
  const grenze = S('g', {}, g); S('rect', { x: (0.5 / MAXP) * L - 4, y: -66, width: 8, height: 132, rx: 4, fill: '#ffffff' }, grenze);
  return { g, L, set(x, y, s, v, { rot = 0, gr = 0, pu = 0 } = {}) {
    tr(g, x, y, s, 0); const w = Math.max(0, clamp(v / MAXP) * L - 8);
    fill.setAttribute('width', w.toFixed(1)); fill.setAttribute('fill', rot > 0.5 ? F.rot : F.gelb);
    glow.setAttribute('width', (w + 20).toFixed(1)); op(glow, rot * (0.25 + 0.25 * pu)); op(grenze, gr); } };
}
// Glühweinbecher aus Glas, Ursprung Mitte Unterkante
function glas(p) {
  const g = S('g', {}, p);
  S('path', { d: 'M 52 -118 C 104 -118 104 -38 48 -36 L 50 -56 C 80 -58 80 -98 54 -98 Z', fill: '#dff4ff', 'fill-opacity': 0.35 }, g);
  S('path', { d: 'M -58 -150 L 58 -150 L 48 0 L -48 0 Z', fill: '#dff4ff', 'fill-opacity': 0.18 }, g);
  S('path', { d: 'M -54 -108 L 54 -108 L 48 -6 L -48 -6 Z', fill: '#c2332a' }, g);
  S('path', { d: 'M 20 -108 L 54 -108 L 48 -6 L 16 -6 Z', fill: '#8e1f1c', opacity: 0.6 }, g);
  S('ellipse', { cx: 0, cy: -108, rx: 54, ry: 7, fill: '#e04a3a' }, g);
  S('rect', { x: -44, y: -140, width: 9, height: 120, rx: 4, fill: '#ffffff', opacity: 0.45 }, g);
  S('rect', { x: -60, y: -154, width: 120, height: 8, rx: 4, fill: '#eefaff', opacity: 0.7 }, g);
  return g;
}
// Funken (Stern-Burst). update(t, t0, x, y, s)
function funken(p, { n = 14, seed = 4, farben = [F.gelb, '#ffffff', '#ff9a2e'] } = {}) {
  const r = mulberry32(seed), g = S('g', {}, p), P = [];
  for (let i = 0; i < n; i++) P.push({ c: S('circle', { fill: farben[i % farben.length] }, g), a: (i / n) * Math.PI * 2 + r() * 0.3, v: 120 + r() * 160, rr: 4 + r() * 6 });
  return { g, update(t, t0, x, y, s = 1, d = 0.7) {
    const k = (t - t0) / d; if (k <= 0 || k >= 1) { g.style.display = 'none'; return; } g.style.display = '';
    for (const q of P) { const e = eo3(k); q.c.setAttribute('cx', (x + Math.cos(q.a) * q.v * e * s).toFixed(1)); q.c.setAttribute('cy', (y + Math.sin(q.a) * q.v * e * s + 60 * k * k * s).toFixed(1));
      q.c.setAttribute('r', (q.rr * (1 - k) * s).toFixed(1)); q.c.setAttribute('opacity', (1 - k).toFixed(3)); } } };
}
// Lichterkette quer über die Bühne
function lichter(p, y, seed = 3) {
  const g = S('g', {}, p), FB = [F.rot, F.gelb, F.gruen, '#3b8bff'], L = [];
  S('path', { d: `M -200 ${y} Q 270 ${y + 90} 540 ${y + 20} T 1280 ${y + 30}`, stroke: '#0b0d12', 'stroke-width': 5, fill: 'none' }, g);
  for (let i = 0; i < 16; i++) { const x = -150 + i * 92, yy = y + 30 + 35 * Math.sin((i / 15) * Math.PI * 1.6) + 12; const gl = S('circle', { cx: x, cy: yy + 18, r: 28, fill: FB[i % 4], opacity: 0.25 }, g);
    S('rect', { x: x - 6, y: yy - 4, width: 12, height: 10, rx: 2, fill: '#2a303c' }, g); const b = S('ellipse', { cx: x, cy: yy + 18, rx: 10, ry: 15, fill: FB[i % 4] }, g); L.push({ gl, b, ph: i * 0.7 + seed }); }
  return { g, update(t) { for (const q of L) { const k = 0.55 + 0.45 * Math.sin(t * 3 + q.ph); op(q.gl, 0.12 + 0.3 * k); op(q.b, 0.6 + 0.4 * k); } } };
}
// Kaffeekanne, Ursprung = Boden-Mitte; Ausguss-Spitze lokal (128, -186)
function kanne(p) {
  const g = S('g', {}, p);
  S('path', { d: 'M -90 0 L -100 -150 Q -100 -200 -60 -210 L 70 -210 Q 100 -200 100 -150 L 90 0 Z', fill: '#2a303c' }, g);
  S('path', { d: 'M 30 0 L 40 -210 L 70 -210 Q 100 -200 100 -150 L 90 0 Z', fill: '#1c212b' }, g);
  S('path', { d: 'M 92 -170 L 128 -190 L 132 -180 L 100 -140 Z', fill: '#2a303c' }, g);
  S('path', { d: 'M -100 -170 C -170 -170 -170 -40 -94 -40 L -95 -66 C -138 -66 -138 -144 -100 -144 Z', fill: '#1c212b' }, g);
  S('rect', { x: -70, y: -238, width: 140, height: 30, rx: 12, fill: '#c2591f' }, g); S('rect', { x: -18, y: -258, width: 36, height: 24, rx: 10, fill: '#8a3a12' }, g);
  S('rect', { x: -72, y: -180, width: 12, height: 150, rx: 6, fill: '#ffffff', opacity: 0.18 }, g);
  return g;
}
// Akku-Symbol, Ursprung Mitte. set(x, y, s, voll 0..1)
function akku(p) {
  const g = S('g', {}, p);
  S('rect', { x: -150, y: -78, width: 300, height: 156, rx: 28, fill: '#0b0d12', opacity: 0.6 }, g);
  S('rect', { x: -150, y: -78, width: 300, height: 156, rx: 28, fill: 'none', stroke: '#f5f2e9', 'stroke-width': 12 }, g);
  S('rect', { x: 156, y: -30, width: 26, height: 60, rx: 8, fill: '#f5f2e9' }, g);
  const seg = [0, 1, 2, 3].map((i) => S('rect', { x: -126 + i * 64, y: -54, width: 52, height: 108, rx: 10, fill: F.gruen }, g));
  return { g, set(x, y, s, v) { tr(g, x, y, s, 0); seg.forEach((r, i) => { const k = clamp(v * 4 - i); op(r, k); r.setAttribute('fill', v > 0.99 ? '#3fe08f' : i === 0 && v < 0.3 ? F.rot : F.gruen); }); } };
}
// Leber (stilisiert), Ursprung Mitte, Breite ~520
function leber(p) {
  const g = S('g', {}, p);
  S('ellipse', { cx: 0, cy: 150, rx: 260, ry: 24, fill: '#000', opacity: 0.22 }, g);
  const k = S('g', {}, g);
  S('path', { d: 'M -260 -40 C -250 -150 -60 -170 80 -140 C 200 -115 272 -90 252 -30 C 230 30 120 60 40 110 C -40 160 -120 150 -170 100 C -230 50 -265 20 -260 -40 Z', fill: '#c0503f' }, k);
  S('path', { d: 'M -250 10 C -200 60 -120 110 -40 120 C 40 110 140 40 240 -20 C 230 30 120 60 40 110 C -40 160 -120 150 -170 100 C -220 60 -250 40 -250 10 Z', fill: '#943528' }, k);
  S('path', { d: 'M 10 -146 C 0 -80 20 -10 40 110', stroke: '#7d2a20', 'stroke-width': 7, fill: 'none', opacity: 0.6 }, k);
  S('ellipse', { cx: -130, cy: -80, rx: 70, ry: 22, fill: '#ffffff', opacity: 0.18, transform: 'rotate(-12 -130 -80)' }, k);
  return { g, k };
}
// Tropfen (Alkohol / Schweiß), Spitze oben, Ursprung Mitte
const TROPFEN = 'M 0 -34 C 14 -14 24 0 24 12 C 24 26 13 36 0 36 C -13 36 -24 26 -24 12 C -24 0 -14 -14 0 -34 Z';
// Bett mit Mond (Schlaf)
function bett(p) {
  const g = S('g', {}, p);
  S('rect', { x: -150, y: -70, width: 22, height: 120, rx: 8, fill: '#5a3420' }, g); S('rect', { x: 128, y: -20, width: 22, height: 70, rx: 8, fill: '#5a3420' }, g);
  S('rect', { x: -140, y: -10, width: 280, height: 40, rx: 12, fill: '#7a4a2a' }, g);
  S('rect', { x: -124, y: -46, width: 76, height: 40, rx: 16, fill: '#f5f2e9' }, g);
  S('path', { d: 'M -44 -40 Q 40 -60 132 -34 L 132 0 L -44 0 Z', fill: '#3b7be0' }, g);
  S('path', { d: 'M 52 -150 A 40 40 0 1 0 92 -96 A 32 32 0 1 1 52 -150 Z', fill: F.gelb }, g);
  return g;
}
// Kreuz (rote Striche, zeichnen sich mit k)
function kreuz(p, r = 90) {
  const g = S('g', { stroke: F.rot, 'stroke-width': 22, 'stroke-linecap': 'round' }, p), a = S('line', {}, g), b = S('line', {}, g);
  const L = (l, x1, y1, x2, y2, o) => { l.setAttribute('x1', x1); l.setAttribute('y1', y1); l.setAttribute('x2', x2.toFixed(1)); l.setAttribute('y2', y2.toFixed(1)); l.setAttribute('opacity', o); };
  return (x, y, k) => { tr(g, x, y, 1, 0); const u = clamp(k * 2), v = clamp(k * 2 - 1); L(a, -r, -r, -r + 2 * r * u, -r + 2 * r * u, u > 0 ? 1 : 0); L(b, r, -r, r - 2 * r * v, -r + 2 * r * v, v > 0 ? 1 : 0); };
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

// ---------- Kameras
const KA = kam([[-3, 540, 1000, 1], [C_A0, 600, 1010, 1.06], [C_A, 560, 1060, 1.22]]);
const KB = kam([[tB, 540, 1040, 1.0]]);
const KC = kam([[tC, 380, 1090, 1.3], [C_C1, 740, 930, 1.25], [C_C2, 540, 1040, 1.0]]);
const KD = kam([[tD, 470, 1030, 1.12], [C_D1, 600, 1060, 1.0], [C_D2, 760, 1010, 1.25]]);
const KE = kam([[tE, 540, 1000, 1.0], [C_E, 540, 1080, 1.3]]);
const KF = kam([[tF, 560, 1060, 1.0], [C_F1, 430, 950, 1.45], [C_F2, 560, 1040, 1.05]]);
const KG = kam([[tG, 540, 1060, 1.12], [C_G, 540, 1040, 1.0]]);
const KH = kam([[tH, 540, 1040, 1.0], [C_H0, 540, 1000, 1.12], [C_H1, 540, 1060, 1.0], [C_H2, 540, 1060, 1.12]]);
const KI2 = kam([[tI, 540, 1040, 1.0], [C_I1, 540, 1120, 1.12], [C_I2, 470, 1180, 1.3]]);

async function build() {
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const { svg, defs } = buehne2d({});
  const Z = {};
  const welt = (id, bg) => { const root = S('g', {}, svg); S('rect', { width: 1080, height: 1920, fill: bg }, root); const w = S('g', {}, root); Z[id] = { root, w }; return Z[id]; };
  const tisch = (w, farbe, kante) => { S('rect', { x: -600, y: 1250, width: 2300, height: 900, fill: farbe }, w); S('rect', { x: -600, y: 1250, width: 2300, height: 14, fill: kante }, w); };

  // A – Partytisch bei Nacht
  const A = welt('A', grad(defs, 'hA', [[0, '#120a26'], [0.6, '#2a1440'], [1, '#4a2050']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, A.w);
  const liA = lichter(A.w, 745, 1);
  tisch(A.w, '#3a1f2a', '#5a3040');
  const suA = sanduhr(A.w, defs);
  const taA = [tasse(A.w), tasse(A.w)], dpA = [dampf(A.w, { seed: 2 }), dampf(A.w, { seed: 3 })];

  // B – Frage
  const B = welt('B', grad(defs, 'hB', [[0, '#0b2a33'], [1, '#1d6b74']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, B.w);
  const ringB = S('circle', { cx: 540, cy: 1060, r: 360, fill: '#7ff0e6', opacity: 0.08 }, B.w);
  const suB = sanduhr(B.w, defs);

  // C – Weihnachtsfeier
  const C = welt('C', grad(defs, 'hC', [[0, '#1e0710'], [0.6, '#4a0f1e'], [1, '#7a1a2c']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, C.w);
  const liC = lichter(C.w, 800, 5);
  S('path', { d: 'M 120 1250 L 220 900 L 320 1250 Z', fill: '#0f3a2a' }, C.w); S('path', { d: 'M 150 1100 L 220 820 L 290 1100 Z', fill: '#155238' }, C.w);
  tisch(C.w, '#2a0c14', '#4a1a26');
  const glG = S('g', {}, C.w), glC = [glas(glG), glas(glG)], fuC = funken(C.w, { seed: 7 });
  const uhrC = uhr(C.w, 150), baC = balken(C.w);

  // D – Kaffee macht wach
  const D = welt('D', grad(defs, 'hD', [[0, '#2a1006'], [0.6, '#6b2a0e'], [1, '#c2591f']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, D.w);
  tisch(D.w, '#3a1a0a', '#5a2a12');
  const knD = kanne(D.w), taD = tasse(D.w), dpD = dampf(D.w, { n: 26, seed: 9, hoehe: 420 });
  const stromD = S('path', { fill: 'none', stroke: '#5a3017', 'stroke-width': 16, 'stroke-linecap': 'round' }, D.w);
  const spD = S('g', {}, D.w), SPR = []; { const r = mulberry32(14); for (let i = 0; i < 14; i++) SPR.push({ c: S('circle', { fill: '#6b3a1c' }, spD), a: r(), v: 0.6 + r() * 0.8, ph: r() }); }
  const akD = akku(D.w), fuD = funken(D.w, { seed: 11, farben: ['#3fe08f', '#ffffff', F.gelb] });

  // E – Leber
  const E = welt('E', grad(defs, 'hE', [[0, '#061a14'], [1, '#14583f']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, E.w);
  S('circle', { cx: 540, cy: 1080, r: 380, fill: '#5cf2b8', opacity: 0.06 }, E.w);
  const leE = leber(E.w), drE = [], blE = [];
  for (let i = 0; i < 6; i++) drE.push(S('path', { d: TROPFEN, fill: '#f2a33a' }, E.w));
  for (let i = 0; i < 10; i++) blE.push(S('circle', { fill: '#bff6e0' }, E.w));

  // F – Tempo 0,1 pro Stunde
  const Fz = welt('F', grad(defs, 'hF', [[0, '#081a3a'], [1, '#183e7a']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, Fz.w);
  const suF = sanduhr(Fz.w, defs), uhrF = uhr(Fz.w, 110);

  // G – Bitte (Marken-Blau)
  const G = welt('G', F.marke);
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, G.w);
  S('rect', { x: -600, y: 1250, width: 2300, height: 900, fill: '#123f7c' }, G.w);
  const suG = sanduhr(G.w, defs), taG = tasse(G.w), dpG = dampf(G.w, { seed: 5 });

  // H – Urteil
  const H = welt('H', grad(defs, 'hH', [[0, '#1a060b'], [1, '#5a1420']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, H.w);
  const suH = sanduhr(H.w, defs);
  const icH = S('g', {}, H.w);
  const plH = [0, 1, 2].map(() => S('circle', { r: 140, fill: '#ffffff', opacity: 0.07 }, icH));
  const ic1 = S('g', {}, icH), ic2 = S('g', {}, icH), ic3 = S('g', {}, icH);
  tasse(ic1); bett(ic2); S('path', { d: TROPFEN, fill: '#5ab8ff', transform: 'scale(3.2)' }, ic3); S('ellipse', { cx: -22, cy: 20, rx: 14, ry: 26, fill: '#ffffff', opacity: 0.35 }, ic3);
  const krH = [kreuz(H.w), kreuz(H.w), kreuz(H.w)];

  // I – 9 Uhr morgens
  const I = welt('I', grad(defs, 'hI', [[0, '#2a1440'], [0.55, '#8a3a52'], [1, '#f09a4a']]));
  const sonne = S('g', {}, I.w); S('circle', { r: 230, fill: '#ffd98a', opacity: 0.16 }, sonne); S('circle', { r: 150, fill: '#ffd98a', opacity: 0.25 }, sonne); S('circle', { r: 96, fill: '#ffe2a0' }, sonne);
  S('rect', { x: -600, y: 1300, width: 2300, height: 900, fill: '#3a1a30' }, I.w); S('rect', { x: -600, y: 1300, width: 2300, height: 12, fill: '#5a2a44' }, I.w);
  const uhrI = uhr(I.w, 150), baI = balken(I.w);

  const fab = fabrik(svg), fl = flut(svg);

  // ---------- Text (HTML)
  const ov = new Overlay(DATA, { chip: 'Mythos oder Fakt?', folge: 11 });
  const hook = 'MIT KAFFEE<br>SCHNELLER<br><span class="y">NÜCHTERN?</span>';
  ov.block({ html: hook, cls: 'hl s', top: 335, tIn: -1, tOut: tMy1 - 0.04 });
  ov.block({ html: hook, cls: 'hl s', top: 335, tIn: tA2 + 0.25, tOut: 99 });
  ov.block({ html: 'MYTHOS<br>ODER <span class="y">FAKT?</span>', cls: 'hl s', top: 335, tIn: tMy1, tOut: tB - 0.1 });
  ov.block({ cls: 'wahl', top: 345, tIn: tB + 0.1, tOut: tC - 0.08, html: '<div class="l">WAS GLAUBST DU?</div><div class="row"><b class="m">MYTHOS?</b><b class="f">FAKT?</b></div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tC + 0.2, tOut: C_C2 - 0.1, html: 'WEIHNACHTS-<br><span class="y">FEIER</span>' });
  const bC = ov.block({ cls: 'ro', top: 345, tIn: C_C2 + 0.05, tOut: tD - 0.1, html: '<div class="l">UM MITTERNACHT</div><div class="v"><span class="n">0,0</span></div><div class="z">PROMILLE</div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tD + 0.2, tOut: C_D1 - 0.08, html: 'KAFFEE<br>MACHT <span class="y">WACH</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: C_D1 + 0.1, tOut: tE - 0.1, html: 'DU FÜHLST<br>DICH <span class="y">FITTER</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tE + 0.2, tOut: tF - 0.1, html: 'ABBAUEN<br>MUSS DIE <span class="y">LEBER</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tF + 0.15, tOut: tNull - 0.12, html: 'IHR <span class="y">TEMPO?</span>' });
  const bF = ov.block({ cls: 'ro', top: 345, tIn: tNull - 0.05, tOut: tG - 0.1, html: '<div class="l">DEINE LEBER BAUT AB</div><div class="v m">RUND <span class="y">0,1</span></div><div class="z">PROMILLE PRO STUNDE · ADAC</div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tG + 0.2, tOut: C_G - 0.1, html: 'WAS TIPPT<br>IHR, <span class="y">CREW?</span>' });
  const bG = ov.block({ cls: 'wahl', top: 345, tIn: C_G + 0.05, tOut: tH - 0.08, html: '<div class="l">CREW, IN DIE KOMMENTARE:</div><div class="row"><b class="m">MYTHOS</b><b class="f">FAKT</b></div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tH + 0.15, tOut: tMy3 - 0.08, html: 'DIE <span class="y">ANTWORT</span>' });
  ov.stamp({ text: 'MYTHOS', kind: 'rot', top: 400, tIn: tMy3 + 0.1, tOut: tKaf3 - 0.12 });
  ov.block({ cls: 'hl xs', top: 345, tIn: tKaf3 + 0.05, tOut: tHelf - 0.1, html: 'KAFFEE · SCHLAF<br>· <span class="y">SCHWITZEN</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tHelf, tOut: tI - 0.1, html: 'HELFEN<br><span class="y">NICHT</span>' });
  const bI = ov.block({ cls: 'ro', top: 345, tIn: tI + 0.2, tOut: tJ - 0.1, html: '<div class="l">UM 9 UHR NOCH</div><div class="v m">ETWA <span class="y n">1,5</span></div><div class="z">PROMILLE · RECHNERISCH</div>' });
  ov.block({ top: 335, tIn: tJ + 0.2, tOut: tA2 - 0.1, html: 'MEHR <span class="y">FAKTEN</span>' });
  ov.block({ cls: 'hl xs', top: 478, tIn: tJ + 0.34, tOut: tA2 - 0.1, html: 'FRISCH AUS DER FABRIK' });
  const T = { nC: bC.el.querySelector('.n'), zF: bF.el.querySelector('.z'), kG: [...bG.el.querySelectorAll('b')], nI: bI.el.querySelector('.n') };

  const AN = {}, an = (n) => (AN[n] = anker2d(-500, -500));
  ov.tag({ html: 'ALKOHOL', cls: 'dark', anchor: an('alk'), off: [-210, 0], tIn: tAlk, tOut: tF - 0.12 });
  ov.tag({ html: 'GRENZE 0,5', cls: 'red', anchor: an('gr'), off: [0, -120], tIn: tUeber, tOut: tJ - 0.12 });

  return { Z, liA, suA, taA, dpA, ringB, suB, liC, glG, glC, fuC, uhrC, baC, knD, taD, dpD, stromD, SPR, akD, fuD, leE, drE, blE, suF, uhrF, suG, taG, dpG,
    suH, ic: [ic1, ic2, ic3], krH, plH, sonne, uhrI, baI, fab, fl, ov, T, AN, sounds: SOUNDS };
}

function frame(t, c) {
  const sz = szene(t), tau = t >= tA2 ? t - DUR : t;
  for (const k in c.Z) c.Z[k].root.style.display = k === sz ? '' : 'none';
  c.fab.g.style.display = sz === 'J' ? '' : 'none';
  const A = c.AN, put = (n, K, x, y) => { const p = schirm(K, x, y); A[n].x = p[0]; A[n].y = p[1]; };

  if (sz === 'A') { const K = KA(tau); setzK(c.Z.A.w, K); const u = tau + 40;   // tau läuft am Ende negativ -> nahtloser Loop
    c.liA.update(u);
    c.suA.set(790, 1000, 0.78, 0, 0.62 - 0.004 * tau, 1, u);
    [[310, 1250], [535, 1255]].forEach(([x, y], i) => { tr(c.taA[i], x, y, 0.92 - 0.06 * i, 0); c.dpA[i].update(u + i * 1.3, x, y - 175, 1, 1); }); }
  if (sz === 'B') { const K = KB(t); setzK(c.Z.B.w, K);
    const f = eio(pr(t, tB + 0.1, 0.7)); c.suB.set(540, 1060, 0.86, 180 * f, f < 0.5 ? 0.62 : 0.4, f < 0.05 || f > 0.95 ? 1 : 0, t); op(c.ringB, 0.6 + 0.4 * Math.sin(t * 4)); }
  if (sz === 'C') { const K = KC(t); setzK(c.Z.C.w, K); c.liC.update(t);
    const an = eio(pr(t, tWeih - 0.05, 0.4)), zu = sstep(0, 1, pr(t, tWeih + 0.3, 0.3));
    tr(c.glC[0], lerp(220, 318, an) - 8 * zu, 1250, 1.05, lerp(0, 14, an)); tr(c.glC[1], lerp(560, 452, an) + 8 * zu, 1250, 1.05, lerp(0, -14, an));
    op(c.glG, 1 - eo3(pr(t, C_C2, 0.35)));
    c.fuC.update(t, tWeih + 0.33, 385, 1080, 1);
    c.uhrC.set(770, 900, 1, 11.55 + 0.05 * clamp((t - tC) / 1.4) + 0.4 * eo3(pr(t, tMitt + 0.05, 0.45)));
    const v = 1.5 * eo3(pr(t, tEins, 1.0)); c.baC.set(170, 1170, 1, v, { pu: puls(t, tEins + 1.0, 0.4) }); op(c.baC.g, eo3(pr(t, C_C2 + 0.1, 0.3)));
    c.T.nC.textContent = v.toFixed(1).replace('.', ','); }
  if (sz === 'D') { const K = KD(t); setzK(c.Z.D.w, K);
    const gi = eio(pr(t, tD + 0.05, 0.45)) * (1 - eio(pr(t, C_D2, 0.5))), a = -42 * gi, kx = 330, ky = 980;
    tr(c.knD, kx, ky, 0.95, a);
    const rad = (a * Math.PI) / 180, sx = kx + 0.95 * (128 * Math.cos(rad) + 186 * Math.sin(rad)), sy = ky + 0.95 * (128 * Math.sin(rad) - 186 * Math.cos(rad));
    const cx = 560, cy = 1255 - 160; tr(c.taD, cx, 1255, 1, 0);
    const fl = clamp((gi - 0.7) / 0.3);
    if (fl > 0.02) { c.stromD.style.display = ''; c.stromD.setAttribute('d', `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${(sx + 60).toFixed(1)} ${(sy + 10).toFixed(1)} ${cx.toFixed(1)} ${cy.toFixed(1)}`); c.stromD.setAttribute('stroke-width', (16 * fl).toFixed(1)); } else c.stromD.style.display = 'none';
    c.SPR.forEach((q) => { const ph = mod(t * 2.2 * q.v + q.ph, 1), d = q.a < 0.5 ? -1 : 1; q.c.setAttribute('cx', (cx + d * (12 + ph * 90 * q.v)).toFixed(1)); q.c.setAttribute('cy', (cy - Math.sin(ph * Math.PI) * 70 * q.v).toFixed(1)); q.c.setAttribute('r', (6 * (1 - ph) + 1).toFixed(1)); op(q.c, fl * (1 - ph)); });
    c.dpD.update(t, cx, cy - 10, 1.5, 0.6 + 0.4 * eo3(pr(t, tWach, 0.4)));
    const ak = eo3(pr(t, C_D1 + 0.15, 0.25)); c.akD.set(800, 1010, 0.9 * clamp(back(ak), 0, 1.3) + 0.001, 0.15 + 0.85 * eio(pr(t, C_D1 + 0.3, tFit - C_D1 - 0.2))); op(c.akD.g, ak);
    c.fuD.update(t, tFit + 0.1, 800, 1010, 1.2); }
  if (sz === 'E') { const K = KE(t); setzK(c.Z.E.w, K);
    const lx = 540, ly = 1100, p = Math.max(...[0, 1, 2, 3, 4, 5].map((i) => puls(t, tE + 0.55 + i * 0.5, 0.25)));
    tr(c.leE.k, 0, 0, 1 + 0.05 * p + 0.05 * puls(t, tLeber, 0.4), 0); tr(c.leE.g, lx, ly, 1, 0);
    c.drE.forEach((d, i) => { const t0 = tE + 0.05 + i * 0.5, k = pr(t, t0, 0.5); tr(d, lx - 60 + (i % 3) * 50, lerp(640, ly - 120, k * k), 1.3, 0); op(d, t > t0 && k < 1 ? 1 : 0); });
    c.blE.forEach((b, i) => { const ph = mod(t * 0.7 + i / 10, 1), on = clamp((t - tE - 0.8) * 2); b.setAttribute('cx', (lx + 200 + ph * 320 + 10 * Math.sin(ph * 9 + i)).toFixed(1)); b.setAttribute('cy', (ly + 40 - ph * 260 + (i % 3) * 30).toFixed(1)); b.setAttribute('r', (5 + 8 * ph).toFixed(1)); op(b, on * (1 - ph) * 0.8); });
    put('alk', K, lx - 70, 820); }
  if (sz === 'F') { const K = KF(t); setzK(c.Z.F.w, K);
    c.suF.set(430, 1040, 0.95, 0, 0.55 - 0.012 * (t - tF), 1, t);
    c.uhrF.set(810, 860, 1, (t - tF) / 0.85);
    c.T.zF.style.opacity = eo3(pr(t, tSagt, 0.2)).toFixed(3); }
  if (sz === 'G') { const K = KG(t); setzK(c.Z.G.w, K);
    c.suG.set(720, 1000, 0.72, 6 * Math.sin(t * 0.8), 0.5, 1, t); tr(c.taG, 330, 1255, 0.95, 0); c.dpG.update(t, 330, 1080, 1, 1);
    c.T.kG.forEach((b, i) => { const p = puls(t, i ? tFakt2 : tMy2, 0.35); b.style.transform = `scale(${(1 + 0.1 * p).toFixed(4)})`; }); }
  if (sz === 'H') { const K = KH(t); setzK(c.Z.H.w, K);
    const weg = eio(pr(t, C_H1 - 0.05, 0.45));
    c.suH.set(540, lerp(1110, 800, weg), lerp(0.85, 0.42, weg) * (1 + 0.05 * puls(t, tMy3 + 0.1, 0.3)), 0, 0.45 - 0.01 * (t - tH), 1, t);
    const X = [250, 540, 830], TT = [tKaf3, tSchlaf, tSchw], SC = [0.72, 0.85, 1], DY = [80, 40, -10];
    c.ic.forEach((g, i) => { const a = back(pr(t, TT[i], 0.3)); tr(g, X[i], 1170 + DY[i], SC[i] * clamp(a, 0, 1.2) + 0.001, 0); op(g, a > 0.01 ? 1 : 0);
      tr(c.plH[i], X[i], 1170, 1 + 0.06 * Math.sin(t * 3 + i), 0); op(c.plH[i], a * 0.9); c.krH[i](X[i], 1150, pr(t, tHelf + 0.12 * i, 0.3)); }); }
  if (sz === 'I') { const K = KI2(t); setzK(c.Z.I.w, K);
    tr(c.sonne, 800, lerp(1360, 1130, eo3(pr(t, tI, 2.5))), 1, 0);
    const k = eio(pr(t, tNeun, 1.0)); c.uhrI.set(540, 960, 1, lerp(0, 9, k)); op(c.uhrI.g, 1 - eo3(pr(t, C_I2, 0.3)));
    const v = lerp(1.5, 0.6, k), ue = pr(t, tUeber, 0.2);
    c.baI.set(170, 1220, 1, v, { gr: eo3(ue), rot: ue, pu: Math.sin(t * 8) * 0.5 + 0.5 });
    c.T.nI.textContent = v.toFixed(1).replace('.', ',');
    put('gr', K, 170 + (0.5 / MAXP) * c.baI.L, 1160); }
  if (sz === 'J') c.fab.update(t);

  let fk = 0, ff = FLUTEN[0]; for (const f of FLUTEN) { const k = (t - (f[0] - 0.2)) / 0.4; if (k > 0 && k < 1) { fk = k; ff = f; } }
  c.fl(fk, ff[1], ff[2]);
  c.ov.update(t, null, KAM2D);
}

boot({ DUR, build, frame });
