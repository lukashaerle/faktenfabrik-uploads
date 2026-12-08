// EPISODE (STIL FLACH, 08.12.2026 17:30) – Mythos oder Fakt? #10: „Eine Schneeflocke ist weiß.“ → MYTHOS.
// Quellen: Spektrum „Warum ist Schnee weiß?“ (Kristalle einzeln transparent; Streuung an vielen Flächen; Neuschnee bis zu 90 % Reflexion),
//          SLF Davos (Henning Löwe via dpa/web.de: Neuschnee zu 90 % Luft; SLF optical properties: Streuung, alle Farben ähnlich).
// PLAN (eine Handlung pro Absatz, Bewegung startet auf dem Wort):
//  1 Hook  · Nacht, Schneefall über Tannen, große weiße Flocke dreht sich; „Mythos“ → Kamera fährt nah an die Flocke.
//  2 Frage · Türkis-Welt, Flocke dreht sich, Kacheln MYTHOS? / FAKT? (Overlay).
//  3 Urteil· Stempel MYTHOS (whoosh+thud). „Einzeln“: Streifen erscheinen hinter der Flocke, die Flocke wird durchsichtig (Streifen
//            sichtbar, leicht versetzt = gebrochen). „Eiskristall“: Makro auf einen Arm. „Glas“: Glasscheibe fährt neben die Flocke.
//  4 Licht · Dunkel, fünf durchsichtige Flocken; „Licht“: Lichtkegel geht an, die Flocken werden weiß.
//  5 Luft  · Raster 10×10 baut sich auf: 10 Eis-Felder, 90 Luft-Felder; Zähler 0 → 90 %; „Luft“: Luftfelder leuchten.
//  6 Streu · Kristallfeld; ein Lichtstrahl prallt von Fläche zu Fläche; „Millionen“: Feld wird dichter; „kreuz und quer“: viele Strahlen.
//  7 Farben· Sieben Farbstrahlen kommen aus dem Feld, „gemischt“: laufen zusammen, „Weiß“: weißer Lichtpunkt.
//  8 Sonne · Tag, Sonne strahlt auf Neuschnee, Strahlen kommen zurück; Balken füllt sich bis 90 %.
//  9 Bitte · Marken-Blau, Flocke + Schneefall, Kacheln JA / NEIN.
// 10 Ende  · Fabrik-Abspann „Mehr Fakten frisch aus der Fabrik“, „Also“ → zurück ins Startbild (Loop).
import { boot } from '../stil3d/core/boot.js';
import { Overlay } from '../stil3d/core/overlay.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { clamp, lerp, pr, sstep, eo3, eio, back, mulberry32 } from '../stil3d/core/util.js';
import { S, F, buehne2d, KAM2D, anker2d, tannen, huegel, schnee, flut } from '../flach/flach.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);

// ---------- Zeitplan
const tB = absatz(2), tC = absatz(3) - 0.07, tD = absatz(4) - 0.06, tE = absatz(5) - 0.06, tF = absatz(6) - 0.05, tG = absatz(7) - 0.07;
const tH = absatz(8) - 0.02, tI = absatz(9) - 0.04, tJ = absatz(10) - 0.05, tA2 = wt('Also') - 0.05;
const tMy = wt('Mythos', 1), tEin = wt('Einzeln'), tKri = wt('Eiskristall'), tGlas = wt('Glas');
const tLicht = wt('Licht'), tNeun = wt('neunzig'), tLuft = wt('Luft'), tMio = wt('Millionen'), tKreuz = wt('kreuz');
const tFarben = wt('Farben'), tGem = wt('gemischt'), tWeiss = wt('Weiß', 2), tNeun2 = wt('neunzig', 1);
const tJa = wt('ja');
const szene = (t) => (t < tB ? 'A' : t < tC ? 'B' : t < tD ? 'C' : t < tE ? 'D' : t < tF ? 'E' : t < tG ? 'F' : t < tH ? 'G' : t < tI ? 'H' : t < tJ ? 'I' : t < tA2 ? 'J' : 'A');
const FLUTEN = [[tB, '#1d6b74', F.gelb], [tC, '#3a2a78', F.gelb], [tD, '#0f1830', '#ffe9a8'], [tE, '#155c55', F.gelb], [tF, '#123060', '#ffffff'],
  [tG, '#3a1d5a', F.gelb], [tH, '#3d8ad6', '#ffffff'], [tI, F.marke, F.gelb], [tJ, F.gelb, F.tinte], [tA2, '#10254a', F.gelb]];

// Schnitte (neue Einstellung): Szenenwechsel + Kamerawechsel innerhalb der Szenen
const C_A = 2.3, C_C1 = tEin - 0.02, C_C2 = 7.9, C_C3 = tGlas - 0.16, C_D = 11.35, C_E = 14.4, C_F1 = 17.85, C_F2 = tKreuz - 0.04, C_G1 = 22.0, C_G2 = tWeiss - 0.06;
const C_H1 = 26.15, C_H2 = 27.5, C_I = 30.7;
window.__ffSchnitte = [C_A, tB, tC, C_C1, C_C2, C_C3, tD, C_D, tE, C_E, tF, C_F1, C_F2, tG, C_G1, C_G2, tH, C_H1, C_H2, tI, C_I, tJ, tA2];

// ---------- Töne
const SOUNDS = [], ton = (t, art, g = 0.6) => SOUNDS.push([+t.toFixed(3), art, g]);
ton(0.35, 'pop', 0.4); ton(C_A, 'whoosh', 0.4);
FLUTEN.forEach(([t]) => ton(t - 0.12, 'whoosh', 0.55));
ton(tB + 0.15, 'pop', 0.5); ton(tB + 0.3, 'pop', 0.5);
ton(tMy - 0.2, 'whoosh', 0.5); ton(tMy + 0.1, 'thud', 0.85);
ton(tEin, 'swipe', 0.45); ton(tKri, 'pop', 0.5); ton(wt('durchsichtig'), 'ding', 0.45); ton(C_C3 + 0.1, 'swipe', 0.45); ton(tGlas + 0.1, 'pop', 0.5);
ton(tLicht, 'hit', 0.45);
for (let i = 0; i < 10; i++) ton(tE + 0.1 + i * 0.08, 'tick', 0.35);
for (let i = 0; i < 6; i++) ton(tNeun + i * 0.12, 'tick', 0.5);
ton(tNeun + 0.75, 'ding', 0.55); ton(tLuft, 'pop', 0.5);
ton(tF + 0.1, 'swipe', 0.45); ton(tMio, 'pop', 0.45); ton(tKreuz, 'swipe', 0.5); ton(tKreuz + 0.3, 'swipe', 0.4);
ton(tFarben, 'pop', 0.45); ton(tGem, 'swipe', 0.45); ton(tWeiss, 'ding', 0.6);
ton(tH + 0.15, 'swipe', 0.4);
for (let i = 0; i < 6; i++) ton(tNeun2 + i * 0.12, 'tick', 0.5);
ton(tNeun2 + 0.75, 'ding', 0.55);
ton(tI + 0.3, 'pop', 0.5); ton(tJa, 'pop', 0.55); ton(tJa + 0.35, 'pop', 0.55); ton(tJ + 0.34, 'pop', 0.5);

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

// Kamera einer Szene: Schlüssel [t, cx, cy, z]; ab t fährt sie in 0,45 s dorthin. Weltpunkt (cx, cy) liegt in der Bildmitte.
function kam(keys) {
  return (t) => { let c = { cx: keys[0][1], cy: keys[0][2], z: keys[0][3] };
    for (let i = 1; i < keys.length; i++) { const k = sstep(0, 1, pr(t, keys[i][0], 0.45)); if (k <= 0) break;
      c = { cx: lerp(c.cx, keys[i][1], k), cy: lerp(c.cy, keys[i][2], k), z: Math.exp(lerp(Math.log(c.z), Math.log(keys[i][3]), k)) }; }
    c.z *= 1 + 0.012 * Math.sin(t * 0.7);                     // atmen: ganz leichter Zug, kein Wackeln
    return c; };
}
const setzK = (g, c) => g.setAttribute('transform', `translate(${(540 - c.cx * c.z).toFixed(2)},${(960 - c.cy * c.z).toFixed(2)}) scale(${c.z.toFixed(5)})`);
const schirm = (c, x, y) => [(x - c.cx) * c.z + 540, (y - c.cy) * c.z + 960];

// Schneeflocke als EIN Pfad (Hauptarme, Seitenäste, Mittel-Sechseck), Radius r, Ursprung in der Mitte.
function flockeD(r) {
  const P = [];
  const arm = (bx, by, a, len, w) => { const c = Math.cos(a), s = Math.sin(a), q = [[0, -w / 2], [len, -w / 2], [len + w * 0.45, 0], [len, w / 2], [0, w / 2]];
    P.push('M ' + q.map(([x, y]) => `${(bx + x * c - y * s).toFixed(1)} ${(by + x * s + y * c).toFixed(1)}`).join(' L ') + ' Z'); };
  for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3 - Math.PI / 2; arm(0, 0, a, r, r * 0.11);
    for (const [d, len, w] of [[0.4, 0.34, 0.085], [0.66, 0.22, 0.075], [0.86, 0.1, 0.06]]) for (const sg of [-1, 1]) arm(d * r * Math.cos(a), d * r * Math.sin(a), a + sg * Math.PI / 3, len * r, w * r); }
  const h = []; for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3; h.push(`${(r * 0.22 * Math.cos(a)).toFixed(1)} ${(r * 0.22 * Math.sin(a)).toFixed(1)}`); }
  P.push('M ' + h.join(' L ') + ' Z');
  return P.join(' ');
}
const FD = flockeD(100);
// Flocke mit fester (weiß) und gläserner Fassung: set(x, y, s, rot, weiss 0..1, glas 0..1)
let FL_NR = 0;
function flocke(parent, defs, { schatten = '#7ea6d6', streifen = null } = {}) {
  const id = 'fk' + FL_NR++, g = S('g', {}, parent);
  const cp = S('clipPath', { id, clipPathUnits: 'userSpaceOnUse' }, defs); S('path', { d: FD }, cp);
  const glanz = S('circle', { r: 150, fill: '#cfe8ff', opacity: 0.1 }, g);
  const sh = S('path', { d: FD, fill: schatten }, g);
  let br = null, brR = null; if (streifen) { br = S('g', { 'clip-path': `url(#${id})` }, g); brR = S('rect', { x: -3000, y: -3000, width: 7000, height: 8000, fill: streifen }, br); }
  const gl = S('path', { d: FD, fill: '#dff4ff', 'fill-opacity': 0.14, stroke: '#f2fbff', 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, g);
  const ws = S('path', { d: FD, fill: '#ffffff' }, g);
  const hi = S('path', { d: 'M -60 -10 L -10 -60', stroke: '#ffffff', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: 0.5 }, g);
  return { g, set(x, y, s, rot, weiss = 1, glas = 0) {
    tr(g, x, y, s / 100, rot);
    sh.setAttribute('transform', `translate(${(5 * weiss).toFixed(1)},${(7 * weiss).toFixed(1)})`); op(sh, weiss);
    op(ws, weiss); op(gl, glas); op(hi, glas * 0.8); op(glanz, 0.07 + 0.05 * weiss);
    // Streifen im Kristall: Welt-Streifen, leicht versetzt (Brechung)
    if (br) { op(br, glas); brR.setAttribute('transform', `scale(${(100 / s).toFixed(5)}) rotate(${(-rot).toFixed(2)}) translate(${(-x + 22).toFixed(2)},${(-y + 14).toFixed(2)})`); }
  } };
}

// Sechseck-Plättchen (Kristallfläche), durchsichtig
function plaett(parent, r, farbe = '#dff4ff') {
  const g = S('g', {}, parent), p = []; for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3; p.push([r * Math.cos(a), r * Math.sin(a)]); }
  S('polygon', { points: p.map((q) => q.map((v) => v.toFixed(1)).join(',')).join(' '), fill: farbe, 'fill-opacity': 0.16, stroke: '#eefaff', 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, g);
  S('polygon', { points: p.map((q) => q.map((v) => (v * 0.55).toFixed(1)).join(',')).join(' '), fill: 'none', stroke: '#eefaff', 'stroke-width': 1.5, opacity: 0.45 }, g);
  return g;
}

// Strahl als Polylinie, die sich mit k (0..1) aufbaut
function strahl(parent, pts, { farbe = '#fff6c8', breite = 6 } = {}) {
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const d = 'M ' + pts.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join(' L ');
  const glow = S('path', { d, fill: 'none', stroke: farbe, 'stroke-width': breite * 3.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-dasharray': `${L.toFixed(1)} ${L.toFixed(1)}` }, parent);
  const ln = S('path', { d, fill: 'none', stroke: farbe, 'stroke-width': breite, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-dasharray': `${L.toFixed(1)} ${L.toFixed(1)}` }, parent);
  return (k, o = 1) => { k = clamp(k); glow.setAttribute('stroke-dashoffset', (L * (1 - k)).toFixed(1)); ln.setAttribute('stroke-dashoffset', (L * (1 - k)).toFixed(1));
    op(glow, k > 0.001 ? 0.18 * o : 0); op(ln, k > 0.001 ? o : 0); };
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
  const kg = S('g', {}, g), KI = []; for (let i = 0; i < 6; i++) { const k = S('g', {}, kg); S('rect', { x: -46, y: -92, width: 92, height: 92, rx: 16, fill: F.gelb }, k); S('rect', { x: -46, y: -22, width: 92, height: 22, fill: '#000', opacity: 0.12 }, k);
    S('text', { x: 0, y: -24, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 66, fill: F.tinte }, k, '!'); KI.push(k); }
  S('rect', { x: -30, y: 1150, width: 1140, height: 30, rx: 15, fill: '#07162e' }, g);
  const RO = []; for (let i = 0; i < 13; i++) { const r = S('g', {}, g); S('circle', { r: 16, fill: '#0b2247' }, r); S('rect', { x: -1.5, y: -12, width: 3, height: 24, fill: '#2a5ea8' }, r); RO.push(r); }
  return { g, update(t) { const u = t - tJ;
    for (let i = 0; i < 12; i++) { const ph = (u * 0.42 + i / 12) % 1, q = i % 2; R[i].setAttribute('cx', ((q ? 799 : 700) + Math.sin(ph * 5 + i) * 18 + ph * 46).toFixed(1)); R[i].setAttribute('cy', ((q ? 800 : 740) - ph * 150).toFixed(1)); R[i].setAttribute('r', (14 + ph * 34).toFixed(1)); R[i].setAttribute('opacity', (Math.min(1, ph * 6) * (1 - ph) * 0.9).toFixed(3)); }
    KI.forEach((k, i) => k.setAttribute('transform', `translate(${(mod(i * 240 + u * 250 + 60, 1440) - 180).toFixed(1)},1150)`));
    RO.forEach((r, i) => r.setAttribute('transform', `translate(${45 + i * 90},1199) rotate(${((u * 250 * 57.3) / 16).toFixed(1)})`)); } };
}

// ---------- Kameras
const KA = kam([[-3, 540, 960, 1], [C_A, 540, 900, 1.32]]);                // Startbild + Fahrt an die Flocke
const KB = kam([[tB, 540, 1000, 1.05]]);
const KC = kam([[tC, 540, 960, 1], [C_C2, 610, 800, 1.9], [C_C3, 640, 960, 0.95]]);
const KD = kam([[tD, 540, 960, 1], [C_D, 560, 1010, 1.22]]);
const KE = kam([[tE, 540, 960, 1], [C_E, 520, 960, 1.1]]);
const KF = kam([[tF, 480, 1060, 1.25], [C_F1, 540, 960, 1], [C_F2, 540, 960, 0.86]]);
const KG = kam([[tG, 540, 960, 1], [C_G1, 600, 900, 1.12], [C_G2, 700, 840, 1.3]]);
const KH = kam([[tH, 540, 960, 1], [C_H1, 480, 1040, 1.22], [C_H2, 540, 960, 1.05]]);
const KI = kam([[tI, 540, 960, 1], [C_I, 540, 1010, 1.2]]);
const DPOS = [[560, 1000, 150, 8], [370, 1190, 95, -14], [770, 1210, 110, 22], [400, 830, 72, 30], [760, 820, 82, -6]];
const KRIST = (() => { const r = mulberry32(77), k = []; for (let i = 0; i < 16; i++) { const x = 170 + (i % 4) * 245 + (r() - 0.5) * 90, y = 780 + Math.floor(i / 4) * 165 + (r() - 0.5) * 60, rr = 46 + r() * 26, rot = r() * 60; k.push([x, y, rr, rot]); } return k; })();

async function build() {
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const { svg, defs } = buehne2d({});
  const Z = {};                                                  // Szenen-Gruppen (Welt) und ihre Bühnen
  const welt = (id, bg) => { const root = S('g', {}, svg); S('rect', { width: 1080, height: 1920, fill: bg }, root); const w = S('g', {}, root); Z[id] = { root, w }; return Z[id]; };

  // A – Nacht, Schneefall, Flocke
  const A = welt('A', grad(defs, 'hA', [[0, '#071026'], [0.55, '#10254a'], [1, '#2b558f']]));
  const mondA = S('g', { transform: 'translate(830,650)' }, A.w); S('circle', { r: 120, fill: '#cfe0ff', opacity: 0.07 }, mondA); S('circle', { r: 54, fill: '#f3efd9' }, mondA); S('circle', { cx: -16, cy: -12, r: 10, fill: '#e2dcc0' }, mondA);
  const rs = mulberry32(5); for (let i = 0; i < 50; i++) S('circle', { cx: (rs() * 1080).toFixed(0), cy: (rs() * 1000).toFixed(0), r: (0.9 + rs() * 1.6).toFixed(1), fill: '#fff', opacity: (0.2 + rs() * 0.5).toFixed(2) }, A.w);
  huegel(A.w, { x0: -400, x1: 1500, y: 1500, seed: 3, farbe: '#5d7fad', hoehe: [70, 120], breite: [260, 420] });
  tannen(A.w, { x0: -300, x1: 1400, y: 1520, seed: 9, farbe: '#12303f', kappe: '#dbe7f3', abstand: [40, 120], hoehe: [90, 190] });
  S('rect', { x: -500, y: 1515, width: 2100, height: 900, fill: '#e9f0f8' }, A.w); S('rect', { x: -500, y: 1515, width: 2100, height: 6, fill: '#ffffff' }, A.w);
  const flA = flocke(A.w, defs);
  const snA = schnee(A.root, { n: 110, x0: 0, y0: 0, w: 1080, h: 1920, seed: 4, r: [1.6, 5.0] });

  // B – Frage
  const B = welt('B', grad(defs, 'hB', [[0, '#0b2a33'], [1, '#1d6b74']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, B.w);
  const ringB = S('circle', { cx: 540, cy: 1050, r: 330, fill: '#7ff0e6', opacity: 0.08 }, B.w);
  const flB = flocke(B.w, defs, { schatten: '#3b8f99' });
  const snB = schnee(B.root, { n: 60, x0: 0, y0: 0, w: 1080, h: 1920, seed: 8, r: [1.2, 3.6] });

  // C – Urteil + durchsichtig + Glas
  const stp = S('pattern', { id: 'stC', width: 300, height: 300, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(28)' }, defs);
  [['#ff4b33', 0], [F.gelb, 75], ['#2fc2b5', 150], ['#8a5cff', 225]].forEach(([c, x]) => S('rect', { x, width: 75, height: 300, fill: c }, stp));
  const C = welt('C', '#241a52');
  const strC = S('rect', { x: -1500, y: -1500, width: 4000, height: 5000, fill: 'url(#stC)' }, C.w);
  const strCdunkel = S('rect', { x: -1500, y: -1500, width: 4000, height: 5000, fill: '#120c2c', opacity: 0.35 }, C.w);
  const flC = flocke(C.w, defs, { schatten: '#5b4fa8', streifen: 'url(#stC)' });
  const glas = S('g', {}, C.w);
  S('rect', { x: -150, y: -210, width: 300, height: 420, rx: 18, fill: '#dff4ff', 'fill-opacity': 0.16, stroke: '#f2fbff', 'stroke-width': 6 }, glas);
  S('path', { d: 'M -110 120 L 60 -170 M -60 170 L 110 -110', stroke: '#ffffff', 'stroke-width': 14, 'stroke-linecap': 'round', opacity: 0.35 }, glas);
  S('rect', { x: -164, y: 206, width: 328, height: 18, rx: 9, fill: '#c9d3e6' }, glas);

  // D – Licht macht weiß
  const D = welt('D', '#0c1328');
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, D.w);
  const keg = S('polygon', { points: '60,330 230,270 1000,1320 330,1440', fill: grad(defs, 'kD', [[0, '#fff3c4', 0.7], [1, '#fff3c4', 0.05]]) }, D.w);
  const lampe = S('g', { transform: 'translate(130,300) rotate(-36)' }, D.w); S('rect', { x: -90, y: -50, width: 180, height: 90, rx: 22, fill: '#39435c' }, lampe); S('rect', { x: -80, y: 30, width: 160, height: 22, rx: 11, fill: '#fff3c4' }, lampe);
  const lampeGlow = S('circle', { cx: 160, cy: 340, r: 120, fill: '#fff3c4', opacity: 0 }, D.w);
  const flD = DPOS.map(() => flocke(D.w, defs, { schatten: '#8a96b8' }));

  // E – 90 % Luft
  const E = welt('E', grad(defs, 'hE', [[0, '#0a2422'], [1, '#155c55']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, E.w);
  const box = S('g', {}, E.w); S('rect', { x: 226, y: 626, width: 628, height: 628, rx: 26, fill: '#06201e', stroke: '#9ff2e6', 'stroke-width': 4, 'stroke-opacity': 0.4 }, box);
  const rE = mulberry32(31), EIS = new Set(); while (EIS.size < 10) EIS.add(Math.floor(rE() * 100));
  const ZELLEN = [], fkMini = flockeD(20);
  for (let i = 0; i < 100; i++) { const cx = 268 + (i % 10) * 60, cy = 668 + Math.floor(i / 10) * 60, eis = EIS.has(i), z = S('g', { transform: `translate(${cx},${cy})` }, box);
    const f = S('rect', { x: -26, y: -26, width: 52, height: 52, rx: 9, fill: eis ? '#eaf7ff' : '#1d6f8a', 'fill-opacity': eis ? 1 : 0.32 }, z);
    if (eis) S('path', { d: fkMini, fill: '#7ea6d6' }, z); else S('circle', { r: 9, fill: 'none', stroke: '#bff6ff', 'stroke-width': 2, opacity: 0.5 }, z);
    ZELLEN.push({ z, f, eis, cx, cy }); }

  // F – Streuung
  const Fz = welt('F', grad(defs, 'hF', [[0, '#081428'], [1, '#123060']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, Fz.w);
  const rF = mulberry32(78), kristDicht = S('g', {}, Fz.w), kristG = S('g', {}, Fz.w);
  for (let i = 0; i < 170; i++) { const x = -300 + rF() * 1680, y = 640 + rF() * 900, r = 9 + rF() * 16; tr(plaett(kristDicht, r), x, y, 1, rF() * 60); }
  for (const [x, y, r, rot] of KRIST) tr(plaett(kristG, r), x, y, 1, rot);
  const pfad = (seq, start) => [start, ...seq.map((i) => KRIST[i].slice(0, 2))];
  const strF = [strahl(Fz.w, pfad([0, 5, 2, 7, 10, 13, 8, 14, 11], [-80, 650]), { farbe: '#fff6c8', breite: 7 })];
  [[[1, 4, 9, 6, 3, 12, 15], [1160, 720]], [[13, 9, 2, 11, 6, 0, 8], [300, 1700]], [[3, 6, 10, 5, 12, 1, 15], [-100, 1150]], [[14, 7, 4, 13, 2, 9], [1180, 1400]]]
    .forEach(([s, a]) => strF.push(strahl(Fz.w, pfad(s, a), { farbe: '#ffffff', breite: 4 })));

  // G – Farben mischen sich zu Weiß
  const G = welt('G', grad(defs, 'hG', [[0, '#120a26'], [1, '#3a1d5a']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, G.w);
  const kG = S('g', {}, G.w), rG = mulberry32(12);
  for (let i = 0; i < 26; i++) tr(plaett(kG, 22 + rG() * 26), 140 + rG() * 330, 1040 + rG() * 260, 1, rG() * 60);
  const FARB = ['#ff4b33', '#ff9a2e', F.gelb, '#2fc27b', '#2fc2e0', '#3b6bff', '#a05cff'];
  const farbL = FARB.map((c) => ({ glow: S('path', { fill: 'none', stroke: c, 'stroke-width': 26, 'stroke-linecap': 'round' }, G.w), ln: S('path', { fill: 'none', stroke: c, 'stroke-width': 9, 'stroke-linecap': 'round' }, G.w) }));
  const weissG = S('g', {}, G.w); S('circle', { r: 160, fill: '#ffffff', opacity: 0.12 }, weissG); S('circle', { r: 95, fill: '#ffffff', opacity: 0.25 }, weissG); S('circle', { r: 58, fill: '#ffffff' }, weissG);

  // H – Sonne auf Neuschnee
  const H = welt('H', grad(defs, 'hH', [[0, '#1b4f9a'], [0.7, '#5aa7e8'], [1, '#bfe2ff']]));
  const sonne = S('g', {}, H.w); S('circle', { r: 170, fill: '#ffe28a', opacity: 0.18 }, sonne); S('circle', { r: 110, fill: '#ffe28a', opacity: 0.28 }, sonne); S('circle', { r: 70, fill: '#ffe28a' }, sonne);
  huegel(H.w, { x0: -300, x1: 1400, y: 1110, seed: 21, farbe: '#d6e6f7', hoehe: [50, 90], breite: [300, 460] });
  S('rect', { x: -400, y: 1100, width: 1900, height: 900, fill: '#f4f9ff' }, H.w);
  const strH = [260, 400, 540, 680].map((x) => [strahl(H.w, [[790, 800], [x, 1110]], { farbe: '#ffc94a', breite: 6 }), strahl(H.w, [[x, 1110], [x - 200 + (x - 470) * 0.2, 720]], { farbe: '#ffffff', breite: 6 })]);
  const barH = S('g', { transform: 'translate(200,1190)' }, H.w); S('rect', { width: 680, height: 34, rx: 17, fill: '#ffffff', stroke: '#9fbfe0', 'stroke-width': 3 }, barH);
  const barHi = S('rect', { x: 3, y: 3, width: 0, height: 28, rx: 14, fill: '#3b7be0' }, barH);

  // I – Bitte (Marken-Blau)
  const I = welt('I', F.marke);
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, I.w);
  S('rect', { y: 1400, width: 1080, height: 520, fill: '#123f7c' }, I.w);
  const flI = flocke(I.w, defs, { schatten: '#123f7c' });
  const snI = schnee(I.root, { n: 70, x0: 0, y0: 0, w: 1080, h: 1920, seed: 6, r: [1.2, 3.8] });

  const fab = fabrik(svg), fl = flut(svg);

  // ---------- Text (HTML)
  const ov = new Overlay(DATA, { chip: 'Mythos oder Fakt?', folge: 10 });
  const hook = 'SCHNEEFLOCKE<br>IST <span class="y">WEISS?</span>';
  ov.block({ html: hook, cls: 'hl s', top: 335, tIn: -1, tOut: wt('Mythos') - 0.04 });
  ov.block({ html: hook, cls: 'hl s', top: 335, tIn: tA2 + 0.25, tOut: 99 });
  ov.block({ html: 'MYTHOS<br>ODER <span class="y">FAKT?</span>', cls: 'hl s', top: 335, tIn: wt('Mythos'), tOut: tB - 0.1 });
  ov.block({ cls: 'wahl', top: 345, tIn: tB + 0.1, tOut: tC - 0.08, html: '<div class="l">WAS GLAUBST DU?</div><div class="row"><b class="m">MYTHOS?</b><b class="f">FAKT?</b></div>' });
  ov.stamp({ text: 'MYTHOS', kind: 'rot', top: 400, tIn: tMy + 0.1, tOut: tEin - 0.12 });
  ov.block({ cls: 'hl s', top: 335, tIn: tEin + 0.05, tOut: C_C3 - 0.08, html: 'EINZELN:<br><span class="y">DURCHSICHTIG</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: C_C3 + 0.1, tOut: tD - 0.1, html: 'WIE <span class="y">GLAS</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tD + 0.2, tOut: tE - 0.1, html: 'WEISS DURCH<br><span class="y">LICHT</span>' });
  const bE = ov.block({ cls: 'ro', top: 345, tIn: tE + 0.2, tOut: tF - 0.1, html: '<div class="l">NEUSCHNEE BESTEHT AUS</div><div class="v m"><span class="n">0</span> % <span class="y">LUFT</span></div><div class="z">SAGEN SCHNEEFORSCHER</div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tF + 0.2, tOut: C_F2 - 0.1, html: 'LICHT<br><span class="y">PRALLT AB</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: C_F2 + 0.1, tOut: tG - 0.1, html: 'KREUZ<br><span class="y">UND QUER</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tG + 0.2, tOut: C_G2 - 0.08, html: 'ALLE <span class="y">FARBEN</span><br>GEMISCHT' });
  ov.block({ cls: 'hl s', top: 335, tIn: C_G2 + 0.1, tOut: tH - 0.1, html: '= <span class="y">WEISS</span>' });
  const bH = ov.block({ cls: 'ro', top: 345, tIn: tH + 0.2, tOut: tI - 0.1, html: '<div class="l">NEUSCHNEE WIRFT ZURÜCK</div><div class="v m">BIS <span class="y"><span class="n">0</span> %</span></div><div class="z">DES SONNENLICHTS</div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tI + 0.2, tOut: tJa - 0.12, html: 'HÄTTET IHR\'S<br><span class="y">GEWUSST?</span>' });
  ov.block({ cls: 'wahl', top: 345, tIn: tJa, tOut: tJ - 0.08, html: '<div class="l">CREW, IN DIE KOMMENTARE:</div><div class="row"><b class="f">JA</b><b class="m">NEIN</b></div>' });
  ov.block({ top: 335, tIn: tJ + 0.2, tOut: tA2 - 0.1, html: 'MEHR <span class="y">FAKTEN</span>' });
  ov.block({ cls: 'hl xs', top: 478, tIn: tJ + 0.34, tOut: tA2 - 0.1, html: 'FRISCH AUS DER FABRIK' });
  const T = { nE: bE.el.querySelector('.n'), zE: bE.el.querySelector('.z'), nH: bH.el.querySelector('.n') };

  const AN = {}, an = (n) => (AN[n] = anker2d(-500, -500));
  ov.tag({ html: 'EISKRISTALL', cls: 'dark', anchor: an('kri'), off: [-60, 130], tIn: tKri, tOut: C_C3 - 0.1 });
  ov.tag({ html: 'EIS', cls: 'dark', anchor: an('eis'), off: [0, 165], tIn: tGlas + 0.12, tOut: tD - 0.12 });
  ov.tag({ html: 'GLAS', cls: 'dark', anchor: an('glas'), off: [0, 165], tIn: tGlas + 0.12, tOut: tD - 0.12 });
  ov.tag({ html: 'EIS', cls: 'dark', anchor: an('zeis'), off: [-150, 0], tIn: tNeun + 0.2, tOut: tF - 0.12 });
  ov.tag({ html: 'LUFT', cls: 'yel', anchor: an('zluft'), off: [190, 0], tIn: tLuft, tOut: tF - 0.12 });
  ov.tag({ html: 'KRISTALLFLÄCHE', cls: 'dark', anchor: an('flae'), off: [0, 230], tIn: wt('Kristallflächen'), tOut: C_F2 - 0.1 });

  return { Z, flA, snA, flB, ringB, snB, strC, strCdunkel, flC, glas, keg, lampeGlow, flD, ZELLEN, kristDicht, strF, farbL, weissG, sonne, strH, barHi, flI, snI, fab, fl, ov, T, AN, sounds: SOUNDS };
}

function frame(t, c) {
  const sz = szene(t), tau = t >= tA2 ? t - DUR : t;
  for (const k in c.Z) c.Z[k].root.style.display = k === sz ? '' : 'none';
  c.fab.g.style.display = sz === 'J' ? '' : 'none';
  const A = c.AN, put = (n, K, x, y) => { const p = schirm(K, x, y); A[n].x = p[0]; A[n].y = p[1]; };

  if (sz === 'A') { const K = KA(tau); setzK(c.Z.A.w, K);           // Startbild: tau läuft am Ende negativ weiter -> nahtloser Loop
    c.flA.set(540, 1010, lerp(250, 285, sstep(-3, 4, tau)), 12 * Math.sin(tau * 0.5) + tau * 6, 1, 0); c.snA.update(tau + 40); }
  if (sz === 'B') { const K = KB(t); setzK(c.Z.B.w, K);
    c.flB.set(540, 1060, 250 * (1 + 0.04 * Math.sin(t * 3)), (t - tB) * 40 + 20, 1, 0); op(c.ringB, 0.6 + 0.4 * Math.sin(t * 4)); c.snB.update(t); }
  if (sz === 'C') { const K = KC(t); setzK(c.Z.C.w, K);
    const g = eio(pr(t, tEin, 0.7)), x = lerp(540, 400, eio(pr(t, C_C3, 0.5))), s = 270 * (1 + 0.15 * puls(t, tMy + 0.1, 0.3)), rot = 8 + (t - tC) * 4;
    op(c.strC, g); op(c.strCdunkel, 0.35 * g); c.flC.set(x, 1010, s, rot, 1 - g, g);
    const gx = lerp(1300, 850, eo3(pr(t, C_C3 + 0.05, 0.5))); c.glas.setAttribute('transform', `translate(${gx.toFixed(1)},1010)`); op(c.glas, t > C_C3 ? 1 : 0);
    put('kri', K, x + 0.55 * s * Math.sin(rot * Math.PI / 180), 1010 - 0.55 * s * Math.cos(rot * Math.PI / 180)); put('eis', K, x, 1010); put('glas', K, gx, 1010); }
  if (sz === 'D') { const K = KD(t); setzK(c.Z.D.w, K);
    const l = eo3(pr(t, tLicht - 0.05, 0.4)); op(c.keg, l); op(c.lampeGlow, 0.5 * l * (1 + 0.2 * Math.sin(t * 9)));
    c.flD.forEach((f, i) => { const [x, y, s, r] = DPOS[i], w = eo3(pr(t, tLicht + 0.06 * i, 0.35)); f.set(x, y + 10 * Math.sin(t * 1.2 + i), s, r + (t - tD) * (8 + i * 3), w, 1 - w); }); }
  if (sz === 'E') { const K = KE(t); setzK(c.Z.E.w, K);
    c.ZELLEN.forEach((z, i) => { const a = back(pr(t, tE + 0.1 + Math.floor(i / 10) * 0.08 + (i % 10) * 0.01, 0.3)); z.z.setAttribute('transform', `translate(${z.cx},${z.cy}) scale(${clamp(a, 0, 1.2).toFixed(3)})`);
      if (!z.eis) { const h = eo3(pr(t, tLuft + (i % 10) * 0.015, 0.3)); z.f.setAttribute('fill-opacity', (0.32 + 0.4 * h).toFixed(3)); z.f.setAttribute('fill', h > 0.5 ? '#2fb7d6' : '#1d6f8a'); } });
    const ei = c.ZELLEN.find((z) => z.eis && z.cy > 800 && z.cx < 480) || c.ZELLEN.find((z) => z.eis); put('zeis', K, ei.cx - 26, ei.cy);
    const lu = c.ZELLEN.find((z, i) => !z.eis && i >= 57) || c.ZELLEN[59]; put('zluft', K, lu.cx + 26, lu.cy);
    c.T.nE.textContent = String(Math.round(90 * eo3(pr(t, tNeun, 0.72)))); c.T.zE.style.opacity = eo3(pr(t, wt('sagen'), 0.2)).toFixed(3); }
  if (sz === 'F') { const K = KF(t); setzK(c.Z.F.w, K);
    op(c.kristDicht, eo3(pr(t, tMio, 0.5)));
    c.strF[0](pr(t, tF + 0.08, 2.2)); for (let i = 1; i < c.strF.length; i++) c.strF[i](pr(t, tKreuz + 0.12 * i, 1.1), 0.9);
    put('flae', K, KRIST[5][0], KRIST[5][1] + KRIST[5][2]); }
  if (sz === 'G') { const K = KG(t); setzK(c.Z.G.w, K);
    const m = eio(pr(t, tGem, 0.9)), w = eo3(pr(t, tWeiss, 0.35)), aus = eo3(pr(t, tFarben - 0.2, 0.7)), sx = 330, sy = 1140, wx = 760, wy = 780;
    c.farbL.forEach((L, i) => { const a = ((-62 + i * 12) * Math.PI) / 180, ex = lerp(sx + Math.cos(a) * 900, wx, m), ey = lerp(sy + Math.sin(a) * 900, wy, m);
      const mx = lerp(sx + Math.cos(a) * 420, (sx + wx) / 2 + (i - 3) * 50, m), my = lerp(sy + Math.sin(a) * 420, (sy + wy) / 2 + (i - 3) * 40, m);
      const ux = lerp(sx, ex, aus), uy = lerp(sy, ey, aus), qx = lerp(sx, mx, aus), qy = lerp(sy, my, aus);
      const d = `M ${sx} ${sy} Q ${qx.toFixed(1)} ${qy.toFixed(1)} ${ux.toFixed(1)} ${uy.toFixed(1)}`; L.glow.setAttribute('d', d); L.ln.setAttribute('d', d); op(L.ln, aus * (1 - 0.5 * w)); op(L.glow, 0.16 * aus); });
    tr(c.weissG, wx, wy, 0.05 + 0.95 * back(w) * (1 + 0.04 * Math.sin(t * 5))); op(c.weissG, w); }
  if (sz === 'H') { const K = KH(t); setzK(c.Z.H.w, K);
    tr(c.sonne, 790, 800, 1 + 0.03 * Math.sin(t * 2), t * 4);
    c.strH.forEach(([ein, aus], i) => { ein(pr(t, tH + 0.1 + i * 0.12, 0.5)); aus(pr(t, wt('wirft') + i * 0.12, 0.5)); });
    const v = eo3(pr(t, tNeun2, 0.72)); c.barHi.setAttribute('width', (674 * 0.9 * v).toFixed(1)); c.T.nH.textContent = String(Math.round(90 * v)); }
  if (sz === 'I') { const K = KI(t); setzK(c.Z.I.w, K);
    c.flI.set(540, 1060, 250 * (1 + 0.06 * puls(t, tJa, 0.4) + 0.06 * puls(t, tJa + 0.35, 0.4)), (t - tI) * 25, 1, 0); c.snI.update(t); }
  if (sz === 'J') c.fab.update(t);

  let fk = 0, ff = FLUTEN[0]; for (const f of FLUTEN) { const k = (t - (f[0] - 0.2)) / 0.4; if (k > 0 && k < 1) { fk = k; ff = f; } }
  c.fl(fk, ff[1], ff[2]);
  c.ov.update(t, null, KAM2D);
}

boot({ DUR, build, frame });
