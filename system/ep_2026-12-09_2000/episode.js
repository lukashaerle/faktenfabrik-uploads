// EPISODE (STIL FLACH, 09.12.2026 20:00) – Mach den Test #10: Christbaumkugel-Test (Schatten-Täuschung nach Adelson).
// Quellen: E. H. Adelson, MIT Perceptual Science Group „Checker Shadow Illusion“ (1995): Felder A und B haben denselben Grauton;
//          M. Bach (Uni Freiburg) zu Adelsons Täuschung: das Sehsystem schätzt die Beleuchtung und rechnet den Schatten heraus –
//          eine Fläche im Schatten wird heller gesehen, als ihr Licht es hergibt. Adelson, Science 262 (1993) zur Helligkeitswahrnehmung.
// WICHTIG (Test muss echt sein): Beide Kugeln haben exakt dieselben Farben (KUGEL_*), werden NACH Schatten und Licht gezeichnet und
//          nie von Schatten, Licht, Effekten oder Text überdeckt, solange getestet wird.
// PLAN (eine Handlung pro Absatz, Bewegung startet auf dem Wort):
//  1 Hook    · Christbaum nah: obere Kugel im warmen Licht, untere im Schatten eines Zweigs; Lichterketten blinken; Kamera fährt heran.
//  2 Baum    · „Gleicher Baum“: Kamera fährt zurück – Lampe oben links, Lichtkegel, Zweig wirft Schatten; „Schatten“: Etikett, Zweig wippt.
//  3 Test    · „Dein Test“: zurück auf die Kugeln, Etiketten OBEN/UNTEN; „los!“: 3-2-1 mit Zeitleiste (Sprechpause), Bild steht ruhig.
//  4 Lösung  · „exakt“: grauer Steg in derselben Farbe wächst von Kugel zu Kugel; „Grau“: Stempel GLEICHES GRAU + Glitzer (Wow).
//  5 Ohne    · „Ohne Baum“: Nadeln wirbeln davon, Schatten und Licht verschwinden – zwei gleiche Kugeln auf neutralem Grund.
//  6 Gehirn  · Violett: Gehirn + Kugel im Schatten; „Schatten“: Scan-Linie, „heraus“: Schatten hebt ab, Kugel wird „korrigiert“ heller.
//  7 Heller  · Zwei Kugeln nebeneinander, rechte im Schatten wird heller gesehen (Pfeil), Etikett WIRKT HELLER.
//  8 Adelson · Schachbrett mit Zylinder und Schatten fliegt ein, Felder A und B (gleiches Grau) markiert, Steg verbindet sie.
//  9 Bitte   · Marken-Blau: die zwei Kugeln, Kacheln OBEN / UNTEN für die Kommentare.
// 10 Ende    · Fabrik-Abspann „Mehr Fakten frisch aus der Fabrik“, „Also“ → zurück ins Startbild (Loop).
import { boot } from '../stil3d/core/boot.js';
import { Overlay } from '../stil3d/core/overlay.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { clamp, lerp, pr, sstep, eo3, eio, back, mulberry32 } from '../stil3d/core/util.js';
import { S, F, buehne2d, KAM2D, anker2d, flut } from '../flach/flach.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);

// ---------- Zeitplan
const tB = absatz(2) - 0.06, tC = absatz(3) - 0.06, tD = absatz(4) - 0.06, tE = absatz(5) - 0.05, tF = absatz(6) - 0.05, tG = absatz(7) - 0.05;
const tH = absatz(8) - 0.05, tI = absatz(9) - 0.05, tJ = absatz(10) - 0.05, tA2 = wt('Also') - 0.05;
const tSchat = wt('Schatten'), tOben = wt('oben'), tUnten = wt('unten'), tLos = wt('los'), tT0 = tLos + 0.05, tT1 = tT0 + 3.0;
const tExakt = wt('exakt'), tGrau = wt('Grau'), tOhne = wt('Ohne'), tSofort = wt('sofort');
const tGeh = wt('Gehirn'), tSch2 = wt('Schatten', 1), tHeraus = wt('heraus'), tSch3 = wt('Schatten', 2), tHeller2 = wt('heller', 1);
const tAdel = wt('Adelson'), tMIT = wt('MIT'), tBrett = wt('Schachbrett'), tKom = wt('Kommentare'), tOben2 = wt('oben', 1), tUnten2 = wt('unten', 1);
const szene = (t) => (t < tB ? 'A' : t < tC ? 'B' : t < tD ? 'C' : t < tE ? 'D' : t < tF ? 'E' : t < tG ? 'Fz' : t < tH ? 'G' : t < tI ? 'H' : t < tJ ? 'I' : t < tA2 ? 'J' : 'A');
const welt = (s) => (s === 'A' || s === 'B' || s === 'C' || s === 'D' || s === 'E' ? 'T' : s);
const FLUTEN = [[tF, '#3a1a6a', F.gelb], [tG, '#7a2a5a', '#ffffff'], [tH, '#0f5a5a', F.gelb], [tI, F.marke, F.gelb], [tJ, F.gelb, F.tinte], [tA2, '#14321f', F.gelb]];

// Schnitte (neue Einstellung)
const C_A1 = 1.5, C_B1 = tSchat - 0.3, C_C1 = tOben - 0.1, C_C2 = wt('Drei') - 0.05, C_T = tT0 - 0.02, C_T2 = tT0 + 1.6, C_D1 = tExakt - 0.1;
const C_E1 = tSofort - 0.1, C_F1 = tSch2 - 0.1, C_G1 = tHeller2 - 0.25, C_H1 = tAdel - 0.1, C_H2 = tBrett - 0.1, C_I1 = tKom - 0.1, C_J1 = 36.1;
window.__ffSchnitte = [C_A1, tB, C_B1, tC, C_C1, C_C2, C_T, C_T2, tD, C_D1, tE, C_E1, tF, C_F1, tG, C_G1, tH, C_H1, C_H2, tI, C_I1, tJ, C_J1, tA2];

// ---------- Töne
const SOUNDS = [], ton = (t, art, g = 0.6) => SOUNDS.push([+t.toFixed(3), art, g]);
ton(0.25, 'pop', 0.4); ton(C_A1, 'swipe', 0.3);
ton(tB, 'whoosh', 0.45); ton(tSchat, 'pop', 0.5); ton(tC, 'whoosh', 0.45); ton(tOben, 'pop', 0.5); ton(tUnten, 'pop', 0.5);
ton(tT0, 'hit', 0.4); [0, 1, 2].forEach((i) => ton(tT0 + i, 'tick', 0.7)); ton(tT1, 'ding', 0.55);
ton(tD + 0.05, 'whoosh', 0.4); ton(tExakt, 'swipe', 0.5); ton(tGrau - 0.2, 'whoosh', 0.5); ton(tGrau, 'thud', 0.9); ton(tGrau + 0.15, 'ding', 0.4);
ton(tOhne, 'whoosh', 0.6); ton(tSofort, 'pop', 0.5);
FLUTEN.forEach(([t]) => ton(t - 0.12, 'whoosh', 0.55));
ton(tGeh, 'pop', 0.5); ton(tSch2, 'swipe', 0.5); ton(tHeraus, 'pop', 0.55); ton(tSch3, 'pop', 0.45); ton(tHeller2, 'ding', 0.5);
ton(tAdel, 'pop', 0.5); ton(tMIT, 'tick', 0.45); ton(tBrett, 'swipe', 0.5); ton(tBrett + 0.7, 'pop', 0.5); ton(tBrett + 0.85, 'pop', 0.5);
ton(tI + 0.3, 'pop', 0.5); ton(tOben2, 'pop', 0.55); ton(tUnten2, 'pop', 0.55); ton(tJ + 0.34, 'pop', 0.5);

const CSS = `
.wahl .l { font: 600 30px/34px "FF Plex Mono"; letter-spacing: 5px; color: rgba(245,242,233,.9); text-shadow: 0 2px 10px rgba(0,0,0,.6); }
.wahl .row { margin-top: 18px; display: flex; justify-content: center; gap: 34px; }
.wahl b { display: block; padding: 0 34px; height: 128px; border-radius: 22px; font: 900 84px/128px "FF Inter Display"; box-shadow: 0 8px 0 rgba(0,0,0,.35); background: var(--yel); color: var(--ink); }
.uhr .l { font: 600 30px/34px "FF Plex Mono"; letter-spacing: 5px; color: rgba(245,242,233,.9); text-shadow: 0 2px 10px rgba(0,0,0,.6); }
.uhr .v { font: 900 150px/150px "FF Inter Display"; color: var(--yel); text-shadow: 0 6px 26px rgba(0,0,0,.6); }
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
    c.z *= 1 + 0.01 * Math.sin(t * 0.7);
    return c; };
}
const setzK = (g, c) => g.setAttribute('transform', `translate(${(540 - c.cx * c.z).toFixed(2)},${(960 - c.cy * c.z).toFixed(2)}) scale(${c.z.toFixed(5)})`);
const schirm = (c, x, y) => [(x - c.cx) * c.z + 540, (y - c.cy) * c.z + 960];

// ---------- Kugel (silbern, flach). Körper, Sichel und Glanz in festen Farben – beide Testkugeln sind farbgleich.
const KUGEL = '#8d9299', KUGEL_SICHEL = '#6f747b', KUGEL_GLANZ = '#b9bec5', R = 118;
const YO = 720, YU = 1160, XK = 540;
function aufhaengung(p, x, y, len, { kappe = '#c9a54a', kappe2 = '#a8862f', faden = '#d8c79a' } = {}) {
  const g = S('g', {}, p);
  S('rect', { x: x - 1.5, y: y - R - len, width: 3, height: len, fill: faden }, g);
  S('rect', { x: x - 26, y: y - R - 24, width: 52, height: 30, rx: 6, fill: kappe }, g);
  S('rect', { x: x - 26, y: y - R - 4, width: 52, height: 10, rx: 4, fill: kappe2 }, g);
  S('path', { d: `M ${x - 10} ${y - R - 24} Q ${x} ${y - R - 46} ${x + 10} ${y - R - 24}`, stroke: kappe2, 'stroke-width': 5, fill: 'none' }, g);
  return g;
}
function koerper(p, x, y, r = R) {
  const g = S('g', { transform: `translate(${x},${y})` }, p);
  S('circle', { r, fill: KUGEL }, g);
  S('path', { d: `M ${r * 0.34} ${-r * 0.94} A ${r} ${r} 0 0 1 ${r * 0.34} ${r * 0.94} A ${r * 1.08} ${r * 1.08} 0 0 0 ${r * 0.34} ${-r * 0.94} Z`, fill: KUGEL_SICHEL }, g);
  S('ellipse', { cx: -r * 0.38, cy: -r * 0.4, rx: r * 0.2, ry: r * 0.12, fill: KUGEL_GLANZ, transform: `rotate(-35 ${-r * 0.38} ${-r * 0.4})` }, g);
  return g;
}
// Tannenzweig-Lage (Nadelbüschel als spitze Fächer)
function lage(p, x0, x1, y, seed, c1, c2, h = 120) {
  const r = mulberry32(seed), g = S('g', {}, p);
  for (let x = x0; x < x1; x += 46 + r() * 30) { const hh = h * (0.7 + 0.5 * r()), w = 60 + r() * 40, dy = r() * 30;
    S('path', { d: `M ${x - w} ${y + dy} L ${x} ${y + dy - hh * 0.25} L ${x + w} ${y + dy} L ${x + w * 0.3} ${y + dy + hh * 0.75} L ${x} ${y + dy + hh} L ${x - w * 0.3} ${y + dy + hh * 0.75} Z`, fill: r() < 0.5 ? c1 : c2 }, g);
    S('path', { d: `M ${x} ${y + dy - hh * 0.25} L ${x + w * 0.3} ${y + dy + hh * 0.75} L ${x} ${y + dy + hh} Z`, fill: '#000', opacity: 0.12 }, g); }
  return g;
}
function lichter(p, pts, seed = 3) {
  const g = S('g', {}, p), FB = ['#ffcf4a', '#ff8a3d', '#fff2b0', '#ffd98a'], L = [];
  S('path', { d: 'M ' + pts.map((q) => q.join(' ')).join(' L '), stroke: '#10251a', 'stroke-width': 4, fill: 'none' }, g);
  pts.forEach(([x, y], i) => { const gl = S('circle', { cx: x, cy: y + 14, r: 26, fill: FB[i % 4], opacity: 0.3 }, g); const b = S('ellipse', { cx: x, cy: y + 14, rx: 8, ry: 12, fill: FB[i % 4] }, g); L.push({ gl, b, ph: i * 0.9 + seed }); });
  return { g, update(t) { for (const q of L) { const k = 0.55 + 0.45 * Math.sin(t * 2.6 + q.ph); op(q.gl, 0.15 + 0.3 * k); op(q.b, 0.7 + 0.3 * k); } } };
}
function deko(p, x, y, r, c1, c2) { const g = S('g', {}, p); S('circle', { cx: x, cy: y, r, fill: c1 }, g); S('circle', { cx: x + r * 0.3, cy: y + r * 0.3, r: r * 0.7, fill: c2, opacity: 0.6 }, g); S('circle', { cx: x - r * 0.35, cy: y - r * 0.35, r: r * 0.2, fill: '#fff', opacity: 0.5 }, g); return g; }
function glitzer(p, { n = 22, seed = 4, farben = [F.gelb, '#ffffff', '#ffe9a8'] } = {}) {
  const r = mulberry32(seed), g = S('g', {}, p), P = [];
  for (let i = 0; i < n; i++) P.push({ c: S('path', { d: 'M 0 -10 L 2.5 -2.5 L 10 0 L 2.5 2.5 L 0 10 L -2.5 2.5 L -10 0 L -2.5 -2.5 Z', fill: farben[i % farben.length] }, g), a: (i / n) * Math.PI * 2 + r() * 0.3, v: 180 + r() * 260, s: 1 + r() * 1.6, sp: r() * 400 });
  return { g, update(t, t0, x, y, s = 1, d = 1.1) {
    const k = (t - t0) / d; if (k <= 0 || k >= 1) { g.style.display = 'none'; return; } g.style.display = '';
    for (const q of P) { const e = eo3(k); tr(q.c, x + Math.cos(q.a) * q.v * e * s, y + Math.sin(q.a) * q.v * e * s + 80 * k * k * s, q.s * (1 - k * 0.7) * s, q.sp * k); q.c.setAttribute('opacity', (1 - k * k).toFixed(3)); } } };
}
function gehirn(p) {
  const g = S('g', {}, p);
  S('path', { d: 'M -200 30 C -230 -60 -170 -150 -80 -160 C -40 -210 60 -205 100 -160 C 190 -160 240 -80 210 0 C 240 60 190 130 110 120 C 70 160 -20 160 -60 120 C -150 140 -220 100 -200 30 Z', fill: '#f09ab8' }, g);
  S('path', { d: 'M -200 30 C -190 90 -140 130 -60 120 C -20 160 70 160 110 120 C 190 130 240 60 210 0 C 160 60 80 90 0 90 C -80 90 -150 70 -200 30 Z', fill: '#d9739a' }, g);
  for (const d of ['M -120 -110 C -80 -80 -120 -40 -80 -10', 'M -10 -170 C -30 -120 20 -100 0 -50 C -20 0 30 20 10 70', 'M 100 -140 C 70 -100 130 -70 100 -30', 'M -170 20 C -120 10 -100 50 -60 40', 'M 60 30 C 100 10 140 40 180 20'])
    S('path', { d, stroke: '#b9557c', 'stroke-width': 9, 'stroke-linecap': 'round', fill: 'none' }, g);
  S('rect', { x: -30, y: 110, width: 60, height: 70, rx: 22, fill: '#d9739a' }, g);
  return g;
}

// Abspann-Fabrik (wie im Vorbild)
function fabrik(svg) {
  const g = S('g', {}, svg); g.style.display = 'none';
  S('rect', { width: 1080, height: 1920, fill: F.marke }, g); S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, g);
  S('rect', { y: 1215, width: 1080, height: 705, fill: '#123f7c' }, g);
  const rg = S('g', {}, g), RR = []; for (let i = 0; i < 12; i++) RR.push(S('circle', { fill: '#dbe8ff' }, rg));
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
    for (let i = 0; i < 12; i++) { const ph = (u * 0.42 + i / 12) % 1, q = i % 2; RR[i].setAttribute('cx', ((q ? 799 : 700) + Math.sin(ph * 5 + i) * 18 + ph * 46).toFixed(1)); RR[i].setAttribute('cy', ((q ? 800 : 740) - ph * 150).toFixed(1)); RR[i].setAttribute('r', (14 + ph * 34).toFixed(1)); RR[i].setAttribute('opacity', (Math.min(1, ph * 6) * (1 - ph) * 0.9).toFixed(3)); }
    KS.forEach((k, i) => k.setAttribute('transform', `translate(${(mod(i * 240 + u * 250 + 60, 1440) - 180).toFixed(1)},1150)`));
    RO.forEach((r, i) => r.setAttribute('transform', `translate(${45 + i * 90},1199) rotate(${((u * 250 * 57.3) / 16).toFixed(1)})`)); } };
}

// ---------- Kameras (cx, cy, z)
const NAH = [540, 950, 1.0];
const KT = kam([[-3, 540, 960, 1.04], [C_A1, ...NAH], [tB, 330, 760, 0.62], [C_B1, 470, 1020, 0.82], [tC, ...NAH], [C_C1, 540, 940, 1.03], [C_C2, ...NAH],
  [C_T, 540, 945, 1.0], [C_T2, 540, 950, 1.02], [tD, 540, 940, 1.0], [C_D1, 540, 950, 1.06], [tE, 540, 950, 1.0], [C_E1, 540, 950, 0.94]]);
const KF = kam([[tF, 540, 1000, 1.0], [C_F1, 560, 1060, 1.15]]);
const KG = kam([[tG, 540, 1000, 1.0], [C_G1, 620, 1000, 1.08]]);
const KH = kam([[tH, 540, 1000, 1.0], [C_H1, 540, 1040, 1.08], [C_H2, 540, 1010, 1.0]]);
const KI = kam([[tI, 540, 1000, 1.0], [C_I1, 540, 1020, 1.08]]);

async function build() {
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const { svg, defs } = buehne2d({});
  const Z = {};
  const neueWelt = (id, bg) => { const root = S('g', {}, svg); S('rect', { width: 1080, height: 1920, fill: bg }, root); const w = S('g', {}, root); Z[id] = { root, w }; return Z[id]; };

  // ===== T – Christbaum (Szenen A–E)
  const T = neueWelt('T', '#0a1410');
  const tw = T.w;
  S('rect', { x: -900, y: -800, width: 2900, height: 3600, fill: grad(defs, 'hT', [[0, '#1d1a14'], [0.45, '#14201a'], [1, '#08110c']]) }, tw);
  const baum = S('g', {}, tw);
  const rows = []; for (let i = 0; i < 20; i++) rows.push([-560 + i * 140, i % 2 ? '#5f9e4a' : '#679f4c', i % 2 ? '#7cba5c' : '#74b257']);
  rows.forEach(([y, a, b], i) => lage(baum, -1200, 2200, y, 10 + i, a, b, 150));
  [[200, 520, 34, '#c8322a', '#8e1f1c'], [880, 600, 30, '#d9a43a', '#a87a1f'], [180, 1010, 30, '#d9a43a', '#a87a1f'], [900, 1080, 36, '#c8322a', '#8e1f1c'],
    [300, 1350, 32, '#3b7be0', '#2a5cb0'], [820, 1420, 30, '#c8322a', '#8e1f1c'], [120, 760, 26, '#3b7be0', '#2a5cb0']].forEach(([x, y, r, a, b]) => deko(baum, x, y, r, a, b));
  const kette = lichter(baum, [[-200, 470], [60, 500], [300, 520], [700, 520], [960, 490], [1250, 460]], 1);
  const kette2 = lichter(baum, [[-200, 1300], [100, 1330], [380, 1345], [720, 1345], [980, 1320], [1260, 1290]], 4);
  const lampe = S('g', {}, baum);
  S('rect', { x: -268, y: -640, width: 8, height: 300, fill: '#2a2620' }, lampe);
  S('path', { d: 'M -340 -340 L -190 -340 L -220 -270 L -310 -270 Z', fill: '#e8b04a' }, lampe);
  S('circle', { cx: -265, cy: -262, r: 40, fill: '#fff2c4' }, lampe);
  S('circle', { cx: -265, cy: -262, r: 120, fill: '#ffd98a', opacity: 0.25 }, lampe);
  S('path', { d: 'M -300 -260 L -230 -260 L 2400 1400 L 2400 3000 L -1200 3000 L -1200 600 Z', fill: grad(defs, 'kegel', [[0, '#fff0c0', 0.5], [1, '#ffe2a0', 0.22]], false) }, baum);
  const blur = S('filter', { id: 'weich', x: -0.2, y: -0.2, width: 1.4, height: 1.4 }, defs); S('feGaussianBlur', { stdDeviation: 16 }, blur);
  const schatten = S('path', { d: 'M -900 905 C -300 900 300 935 1000 960 L 2000 990 L 2000 2800 L -900 2800 Z', fill: '#010302', opacity: 0.8, filter: 'url(#weich)' }, baum);
  aufhaengung(baum, XK, YU, 60, { kappe: '#6b5726', kappe2: '#4d3e1b', faden: '#6e6650' });
  aufhaengung(baum, XK, YO, 220);
  const zweig = S('g', {}, baum);
  S('path', { d: 'M -500 905 C -200 880 200 880 760 915', stroke: '#4a2e18', 'stroke-width': 16, 'stroke-linecap': 'round', fill: 'none' }, zweig);
  lage(zweig, -480, 760, 860, 77, '#4f9a45', '#69b455', 70);
  const neutral = S('rect', { x: -900, y: -800, width: 2900, height: 3600, fill: '#3a4250' }, tw);
  // die beiden Testkugeln (ZULETZT in der Baum-Welt, nichts liegt darüber)
  koerper(tw, XK, YO); koerper(tw, XK, YU);
  const steg = S('rect', { x: XK - 34, y: YO, width: 68, height: 0, fill: KUGEL }, tw);
  const glT = glitzer(tw, { seed: 9 });
  const nadeln = S('g', {}, tw), NA = []; { const r = mulberry32(31); for (let i = 0; i < 90; i++) NA.push({ c: S('path', { d: 'M -14 -3 L 14 0 L -14 3 Z', fill: r() < 0.5 ? '#2a7040' : '#3a9454' }, nadeln), x: r() * 1080, y: 250 + r() * 1350, a: r() * 6.3, v: 500 + r() * 900, sp: (r() - 0.5) * 1400 }); }

  // ===== Fz – Gehirn rechnet den Schatten heraus
  const Fz = neueWelt('Fz', grad(defs, 'hF', [[0, '#120828'], [1, '#3a1a6a']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, Fz.w);
  const ringF = S('circle', { r: 260, fill: '#c9a8ff', opacity: 0.08 }, Fz.w), geF = gehirn(Fz.w);
  const kF = koerper(Fz.w, 0, 0), kF2 = S('circle', { r: R, fill: '#c9ced6' }, Fz.w);
  const scF = S('rect', { x: -170, y: -170, width: 340, height: 340, rx: 40, fill: '#000', opacity: 0.6 }, Fz.w);
  const scanF = S('rect', { width: 380, height: 10, rx: 5, fill: F.gelb }, Fz.w);
  const pfF = S('path', { d: 'M -14 -40 L 14 -40 L 14 10 L 34 10 L 0 50 L -34 10 L -14 10 Z', fill: F.gelb }, Fz.w);

  // ===== G – im Schatten wirkt es heller
  const G = neueWelt('G', grad(defs, 'hG', [[0, '#2a0a20'], [1, '#7a2a5a']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, G.w);
  S('rect', { x: -600, y: 1240, width: 2300, height: 900, fill: '#3a1030' }, G.w);
  S('rect', { x: 120, y: 760, width: 400, height: 480, rx: 30, fill: '#ffd98a', opacity: 0.22 }, G.w);
  const schG = S('rect', { x: 560, y: 760, width: 400, height: 480, rx: 30, fill: '#000', opacity: 0.55 }, G.w);
  koerper(G.w, 320, 1000); koerper(G.w, 760, 1000);
  const hiG = S('circle', { cx: 760, cy: 1000, r: R, fill: '#d8dde4', opacity: 0 }, G.w);
  const pfG = S('path', { d: 'M -14 40 L 14 40 L 14 -10 L 34 -10 L 0 -50 L -34 -10 L -14 -10 Z', fill: F.gelb }, G.w);

  // ===== H – Adelsons Schachbrett
  const H = neueWelt('H', grad(defs, 'hH', [[0, '#062222'], [1, '#0f5a5a']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, H.w);
  const brett = S('g', {}, H.w);
  const N = 5, Q = 92, ISO = (i, j) => [(i - j) * Q * 0.95, (i + j) * Q * 0.55 - 250];
  const HELL = '#c9ccd2', DUNKEL = '#5b6068', FELD = '#7b8088';
  const istSchatten = (i, j) => i >= 2 && j <= 2 && i - j >= 1;
  const feldA = [1, 3], feldB = [3, 1];
  const raute = ([i, j]) => { const [x, y] = ISO(i, j); return `M ${x} ${y} L ${x + Q * 0.95} ${y + Q * 0.55} L ${x} ${y + Q * 1.1} L ${x - Q * 0.95} ${y + Q * 0.55} Z`; };
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    const hell = (i + j) % 2 === 0; let f = hell ? HELL : DUNKEL; if (istSchatten(i, j)) f = hell ? FELD : '#33373d';
    if ((i === feldA[0] && j === feldA[1]) || (i === feldB[0] && j === feldB[1])) f = FELD;
    S('path', { d: raute([i, j]), fill: f }, brett); }
  const zp = ISO(4, 0), zyl = S('g', { transform: `translate(${zp[0] + 60},${zp[1] + 40})` }, brett);
  S('rect', { x: -70, y: -230, width: 140, height: 250, fill: '#2fa06a' }, zyl); S('rect', { x: 20, y: -230, width: 50, height: 250, fill: '#1f7a4e' }, zyl);
  S('ellipse', { cx: 0, cy: 20, rx: 70, ry: 30, fill: '#1f7a4e' }, zyl); S('ellipse', { cx: 0, cy: -230, rx: 70, ry: 30, fill: '#5cd69a' }, zyl);
  S('path', { d: raute(feldA), fill: 'none', stroke: F.gelb, 'stroke-width': 7 }, brett); S('path', { d: raute(feldB), fill: 'none', stroke: F.gelb, 'stroke-width': 7 }, brett);
  const ca = ISO(feldA[0], feldA[1]), cb = ISO(feldB[0], feldB[1]);
  const stegH = S('line', { x1: ca[0], y1: ca[1] + Q * 0.55, x2: ca[0], y2: ca[1] + Q * 0.55, stroke: FELD, 'stroke-width': 30, 'stroke-linecap': 'round' }, brett);

  // ===== I – Bitte (Marken-Blau)
  const I = neueWelt('I', F.marke);
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, I.w);
  S('rect', { x: -200, y: 1060, width: 1500, height: 900, fill: '#000', opacity: 0.45, filter: 'url(#weich)' }, I.w);
  aufhaengung(I.w, 540, 760, 120); aufhaengung(I.w, 540, 1180, 60, { kappe: '#6b5726', kappe2: '#4d3e1b', faden: '#6e6650' });
  koerper(I.w, 540, 760); koerper(I.w, 540, 1180);

  const fab = fabrik(svg), fl = flut(svg);

  // ---------- Text (HTML)
  const ov = new Overlay(DATA, { chip: 'Mach den Test', folge: 10 });
  const hook = 'WELCHE IST<br><span class="y">HELLER?</span>';
  ov.block({ html: hook, top: 335, tIn: -1, tOut: tB - 0.1 });
  ov.block({ html: hook, top: 335, tIn: tA2 + 0.2, tOut: 99 });
  ov.block({ cls: 'hl s', top: 335, tIn: tB + 0.15, tOut: tC - 0.1, html: 'GLEICHER<br><span class="y">BAUM</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tC + 0.15, tOut: tT0 - 0.1, html: 'DEIN <span class="y">TEST:</span><br>OBEN ODER UNTEN?' });
  const bT = ov.block({ cls: 'uhr', top: 335, tIn: tT0, tOut: tT1 + 0.15, html: '<div class="l">WELCHE IST HELLER?</div><div class="v n">3</div><div class="bar"><i></i></div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tD + 0.15, tOut: tGrau - 0.12, html: 'DIE <span class="y">AUFLÖSUNG</span>' });
  const stG = ov.stamp({ text: 'GLEICHES GRAU', kind: 'gelb', top: 430, tIn: tGrau, tOut: tE - 0.1, rot: -5 }); stG.el.style.fontSize = '84px'; stG.el.style.lineHeight = '84px';
  ov.block({ cls: 'hl s', top: 335, tIn: tE + 0.15, tOut: tF - 0.1, html: 'OHNE BAUM:<br><span class="y">IDENTISCH</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tF + 0.15, tOut: tG - 0.1, html: 'DEIN GEHIRN<br>RECHNET <span class="y">MIT</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tG + 0.15, tOut: tH - 0.1, html: 'IM SCHATTEN<br>= <span class="y">HELLER</span>' });
  ov.block({ cls: 'ro', top: 345, tIn: tH + 0.15, tOut: tI - 0.1, html: '<div class="l">BERÜHMT GEMACHT VON</div><div class="v" style="font-size:118px;line-height:130px">ADELSON</div><div class="z">MIT · SCHACHBRETT-TÄUSCHUNG</div>' });
  const bI = ov.block({ cls: 'wahl', top: 345, tIn: tI + 0.1, tOut: tJ - 0.08, html: '<div class="l">CREW, IN DIE KOMMENTARE:</div><div class="row"><b>OBEN</b><b>UNTEN</b></div>' });
  ov.block({ top: 335, tIn: tJ + 0.2, tOut: tA2 - 0.1, html: 'MEHR <span class="y">FAKTEN</span>' });
  ov.block({ cls: 'hl xs', top: 478, tIn: tJ + 0.34, tOut: tA2 - 0.1, html: 'FRISCH AUS DER FABRIK' });
  const TX = { n: bT.el.querySelector('.n'), bar: bT.el.querySelector('.bar i'), kI: [...bI.el.querySelectorAll('b')] };

  const AN = {}, an = (n) => (AN[n] = anker2d(-500, -500));
  ov.tag({ html: 'SCHATTEN', cls: 'dark', anchor: an('sch'), off: [-230, 60], tIn: tSchat, tOut: tC - 0.1 });
  ov.tag({ html: 'OBEN', cls: 'yel', anchor: an('ob'), off: [-250, 0], tIn: tOben, tOut: tD - 0.1 });
  ov.tag({ html: 'UNTEN', cls: 'yel', anchor: an('un'), off: [-250, 0], tIn: tUnten, tOut: tD - 0.1 });
  ov.tag({ html: 'SCHATTEN', cls: 'dark', anchor: an('schF'), off: [250, -60], tIn: tSch2, tOut: tHeraus + 0.15 });
  ov.tag({ html: 'WIRKT HELLER', cls: 'yel', anchor: an('hel'), off: [-60, 200], tIn: tHeller2, tOut: tH - 0.12 });
  ov.tag({ html: 'A', cls: 'yel', anchor: an('fA'), off: [-170, -40], tIn: tBrett + 0.7, tOut: tI - 0.12 });
  ov.tag({ html: 'B', cls: 'yel', anchor: an('fB'), off: [150, 80], tIn: tBrett + 0.85, tOut: tI - 0.12 });

  return { Z, baum, kette, kette2, lampe, schatten, zweig, steg, glT, nadeln, NA, neutral,
    geF, ringF, kF, kF2, scF, scanF, pfF, schG, hiG, pfG, brett, stegH, ca, cb, Q,
    fab, fl, ov, TX, AN, sounds: SOUNDS };
}

function frame(t, c) {
  const sz = szene(t), w = welt(sz), tau = t >= tA2 ? t - DUR : t;
  for (const k in c.Z) c.Z[k].root.style.display = k === w ? '' : 'none';
  c.fab.g.style.display = sz === 'J' ? '' : 'none';
  const A = c.AN, put = (n, K, x, y) => { const p = schirm(K, x, y); A[n].x = p[0]; A[n].y = p[1]; };

  if (w === 'T') { const K = KT(tau); setzK(c.Z.T.w, K); const u = tau + 40;
    c.kette.update(u); c.kette2.update(u + 1);
    const wipp = sz === 'B' ? 6 * puls(t, tSchat, 0.6) : 0;
    tr(c.zweig, 0, wipp, 1, 0); tr(c.schatten, 0, wipp * 1.5, 1, 0);
    op(c.lampe, sz === 'B' ? 1 : 0);
    const weg = sz === 'E' ? eio(pr(t, tOhne - 0.05, 0.7)) : 0;
    op(c.baum, 1 - weg); op(c.neutral, weg);
    if (sz === 'E' && t < tOhne + 1.4) { c.nadeln.style.display = ''; const k = clamp((t - tOhne + 0.05) / 1.4);
      c.NA.forEach((q) => { const e = eo3(k); tr(q.c, q.x + Math.cos(q.a) * q.v * e, q.y + Math.sin(q.a) * q.v * e - 200 * e, 1.6, q.sp * k); q.c.setAttribute('opacity', (1 - k).toFixed(3)); }); }
    else c.nadeln.style.display = 'none';
    const sk = sz === 'D' ? eio(pr(t, tExakt, 0.6)) : sz === 'E' ? 1 : 0;
    c.steg.setAttribute('height', ((YU - YO) * sk).toFixed(1)); op(c.steg, sk > 0.01 ? 1 : 0);
    c.glT.update(t, tGrau + 0.05, XK, (YO + YU) / 2, 1.1);
    put('sch', K, XK - 60, YU - 40); put('ob', K, XK - R, YO); put('un', K, XK - R, YU); }

  if (sz === 'Fz') { const K = KF(t); setzK(c.Z.Fz.w, K);
    const gx = 540, gy = 820, ki = back(pr(t, tGeh - 0.1, 0.4));
    tr(c.geF, gx, gy, 0.75 * clamp(ki, 0, 1.2) + 0.001, 4 * Math.sin(t * 2)); tr(c.ringF, gx, gy, 1 + 0.05 * Math.sin(t * 3), 0);
    const bx = 540, by = 1200; tr(c.kF, bx, by, 1, 0); tr(c.kF2, bx, by, 1, 0);
    const lift = eio(pr(t, tHeraus, 0.6)), scan = pr(t, tSch2, 0.7);
    tr(c.scF, bx, by - 420 * lift, 1, 0); op(c.scF, 0.6 * (1 - lift));
    op(c.kF2, lift);
    tr(c.scanF, bx - 190, lerp(by - 175, by + 165, scan), 1, 0); op(c.scanF, scan > 0 && scan < 1 ? 1 : 0);
    tr(c.pfF, gx, gy + 190 + 8 * Math.sin(t * 5), 1, 0); op(c.pfF, eo3(pr(t, tGeh + 0.3, 0.3)));
    put('schF', K, bx + 120, by - 120 - 420 * lift); }

  if (sz === 'G') { const K = KG(t); setzK(c.Z.G.w, K);
    const k = eio(pr(t, tHeller2 - 0.1, 0.5));
    op(c.hiG, 0.85 * k); tr(c.pfG, 760, 760 - 30 * k + 6 * Math.sin(t * 6), 1, 0); op(c.pfG, eo3(pr(t, tSch3, 0.3)));
    op(c.schG, 0.55 + 0.05 * Math.sin(t * 2));
    put('hel', K, 760, 1000); }

  if (sz === 'H') { const K = KH(t); setzK(c.Z.H.w, K);
    const fx = 540, ein = eio(pr(t, tBrett - 0.15, 0.6)), s0 = 0.6 + 0.4 * ein, ry = lerp(1180, 1000, ein), rot = lerp(-12, 0, ein);
    tr(c.brett, fx, ry, s0, rot); op(c.brett, 0.35 + 0.65 * eo3(pr(t, tH, 0.5)));
    const sk = eio(pr(t, tBrett + 1.0, 0.6)), y1 = c.ca[1] + c.Q * 0.55, y2 = c.cb[1] + c.Q * 0.55;
    c.stegH.setAttribute('x2', lerp(c.ca[0], c.cb[0], sk).toFixed(1)); c.stegH.setAttribute('y2', lerp(y1, y2, sk).toFixed(1)); op(c.stegH, sk > 0.01 ? 1 : 0);
    const r = (rot * Math.PI) / 180, sc = (x, y) => schirm(K, fx + s0 * (x * Math.cos(r) - y * Math.sin(r)), ry + s0 * (x * Math.sin(r) + y * Math.cos(r)));
    const pa = sc(c.ca[0], y1), pb = sc(c.cb[0], y2); A.fA.x = pa[0]; A.fA.y = pa[1]; A.fB.x = pb[0]; A.fB.y = pb[1]; }

  if (sz === 'I') { const K = KI(t); setzK(c.Z.I.w, K);
    c.TX.kI.forEach((b, i) => { const p = puls(t, i ? tUnten2 : tOben2, 0.35); b.style.transform = `scale(${(1 + 0.1 * p).toFixed(4)})`; }); }

  if (sz === 'J') c.fab.update(t);

  const rest = clamp(tT1 - t, 0, 3); c.TX.n.textContent = String(Math.max(1, Math.ceil(rest - 1e-6)));
  c.TX.bar.style.transform = `scaleX(${(rest / 3).toFixed(4)})`;

  let fk = 0, ff = FLUTEN[0]; for (const f of FLUTEN) { const k = (t - (f[0] - 0.2)) / 0.4; if (k > 0 && k < 1) { fk = k; ff = f; } }
  c.fl(fk, ff[1], ff[2]);
  c.ov.update(t, null, KAM2D);
}

boot({ DUR, build, frame });
