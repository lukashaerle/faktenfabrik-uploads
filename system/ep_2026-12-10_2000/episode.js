// EPISODE (STIL FLACH, 10.12.2026 20:00) – Mach den Test #11: Blinder-Fleck-Test mit Weihnachtsstern.
// Quellen: Encyclopaedia Britannica „blind spot“ (Sehnervpapille ohne Stäbchen/Zapfen; blinder Fleck des rechten Auges liegt rechts
//          vom Blickpunkt; Gehirn „füllt“ die Lücke); Museo Galileo, Biografie Edme Mariotte (Entdeckung 1668).
// WICHTIG (Test muss echt sein): Linkes Auge zu, rechtes Auge schaut auf den Baum LINKS → der Stern RECHTS fällt auf den blinden
//          Fleck des rechten Auges (ca. 15° schläfenseitig, leicht unter der Blicklinie). Abstand Baum–Stern 670 px (auf einem
//          Handy ca. 4 cm → verschwindet bei rund 15 cm). Stern klein (Ø ca. 120 px ≈ 0,7 cm), damit er ganz in den Fleck passt;
//          um den Stern herum ruhiger, gleichmäßiger Grund (nichts bewegt sich dort), Kamera steht im Test exakt still.
// PLAN (eine Handlung pro Absatz, Bewegung startet auf dem Wort):
//  1 Hook    · Nachthimmel: Tannenbaum links, goldener Stern rechts (Testkarte = Startbild); Kamera schiebt sich an den Stern.
//  2 Auge    · Zwei große Augen; „linke“: das linke Lid fällt zu; „schau“: rechtes Auge blickt nach links unten auf einen Baum.
//  3 Test    · Testkarte wie Bild 0, Kamera steht; „Handy“: Etikett HIER HINSCHAUEN am Baum; „los!“: 5-s-Zeitleiste (Sprechpause).
//  4 Weg     · Testkarte bleibt (zum Weiterprobieren): „Und? WEG?“.
//  5 Fleck   · Testkarte bleibt: „DEIN BLINDER FLECK“, Ring um den Stern auf „Fleck“.
//  6 Sehnerv · Auge im Schnitt: Lichtstrahl vom Stern trifft die Netzhaut; „Sehnerv“: Nerv leuchtet; „null“: Makro auf die Papille,
//              Sinneszellen-Punkte fehlen dort, Zahl 0.
//  7 Flicken · Testkarte nah: am Stern klafft ein Loch, „flickt“: Flicken aus Nachthimmel fliegen ein + Glitzer (Wow).
//  8 Mariotte· Warmes Studio: Wand mit zwei Papierscheiben (Mariottes Versuch), Jahreszähler rast 2026 → 1668, Kalenderblätter wirbeln.
//  9 Bitte   · Marken-Blau: Lineal mit Stern, der darauf entlanggleitet; „CREW, IN DIE KOMMENTARE: BEI ? CM“.
// 10 Ende    · Fabrik-Abspann „Mehr Fakten frisch aus der Fabrik“, „Also“ → zurück ins Startbild (Loop).
import { boot } from '../stil3d/core/boot.js';
import { Overlay } from '../stil3d/core/overlay.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { clamp, lerp, pr, sstep, eo3, eio, back, mulberry32 } from '../stil3d/core/util.js';
import { S, F, buehne2d, KAM2D, anker2d, flut, tannen, huegel } from '../flach/flach.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);

// ---------- Zeitplan
const tB = absatz(2) - 0.06, tC = absatz(3) - 0.06, tD = absatz(4) - 0.06, tE = absatz(5) - 0.05, tF = absatz(6) - 0.05, tG = absatz(7) - 0.05;
const tH = absatz(8) - 0.05, tI = absatz(9) - 0.05, tJ = absatz(10) - 0.05, tA2 = wt('Also') - 0.05;
const tLinke = wt('linke'), tSchau = wt('schau'), tBaum = wt('Baum'), tHandy = wt('Handy'), tLos = wt('los'), tT0 = tLos + 0.05, tT1 = tT0 + 5.0;
const tFleck = wt('Fleck'), tSeh = wt('Sehnerv'), tNull = wt('null');
const tGeh = wt('Gehirn'), tFlickt = wt('flickt'), tHint = wt('Hintergrund');
const tEnt = wt('Entdeckt'), tFranz = wt('Franzose'), tMar = wt('Mariotte'), tUeber = wt('über'), tJahre = wt('Jahren');
const tKom = wt('Kommentare'), tAbst = wt('Abstand'), tFab = wt('Fabrik');
const szene = (t) => (t < tB ? 'A' : t < tC ? 'B' : t < tD ? 'C' : t < tE ? 'D' : t < tF ? 'E' : t < tG ? 'Fz' : t < tH ? 'G' : t < tI ? 'H' : t < tJ ? 'I' : t < tA2 ? 'J' : 'A');
const welt = (s) => (s === 'A' || s === 'C' || s === 'D' || s === 'E' || s === 'G' ? 'T' : s);
const FLUTEN = [[tB, '#3a1a6a', F.gelb], [tC, '#0b1a3a', F.gelb], [tF, '#0f5a5a', F.gelb], [tG, '#0b1a3a', '#ffffff'], [tH, '#a8521f', F.gelb], [tI, F.marke, F.gelb], [tJ, F.gelb, F.tinte], [tA2, '#0b1a3a', F.gelb]];

// Schnitte (neue Einstellung). Im Test (tC … tF) bleibt die Kamera stehen – neue Einstellung = neuer Text/Zeitleiste.
const C_A1 = 1.7, C_B1 = tSchau - 0.1, C_T = tT0 - 0.02, C_T2 = tT0 + 2.4, C_F1 = tNull - 0.1, C_G1 = tFlickt - 0.1;
const C_H1 = tMar - 0.1, C_H2 = tUeber - 0.1, C_I1 = tAbst - 0.1, C_J1 = tFab - 0.1;
window.__ffSchnitte = [C_A1, tB, C_B1, tC, C_T, C_T2, tD, tE, tF, C_F1, tG, C_G1, tH, C_H1, C_H2, tI, C_I1, tJ, C_J1, tA2];

// ---------- Töne
const SOUNDS = [], ton = (t, art, g = 0.6) => SOUNDS.push([+t.toFixed(3), art, g]);
ton(0.25, 'pop', 0.4); ton(C_A1, 'swipe', 0.3);
ton(tLinke, 'pop', 0.55); ton(tSchau, 'swipe', 0.45); ton(tBaum, 'pop', 0.45); ton(tHandy, 'pop', 0.45);
ton(tT0, 'hit', 0.4); [0, 1, 2, 3, 4].forEach((i) => ton(tT0 + i, 'tick', 0.6)); ton(tT1, 'ding', 0.55);
ton(tFleck, 'pop', 0.5);
FLUTEN.forEach(([t]) => ton(t - 0.12, 'whoosh', 0.55));
ton(tSeh, 'swipe', 0.5); ton(tNull - 0.2, 'whoosh', 0.45); ton(tNull, 'thud', 0.8); ton(tNull + 0.15, 'ding', 0.4);
ton(tGeh, 'pop', 0.5); ton(tFlickt, 'swipe', 0.5); [0, 1, 2, 3, 4, 5].forEach((i) => ton(tFlickt + 0.12 + i * 0.09, 'pop', 0.35)); ton(tHint, 'ding', 0.5);
ton(tEnt, 'swipe', 0.5); for (let i = 0; i < 10; i++) ton(tEnt + 0.1 + i * 0.1, 'tick', 0.35); ton(tFranz + 0.6, 'thud', 0.7);
ton(tMar, 'pop', 0.5); ton(tJahre - 0.2, 'whoosh', 0.45); ton(tJahre, 'thud', 0.85);
ton(tI + 0.3, 'pop', 0.5); ton(tKom, 'pop', 0.5); ton(tAbst, 'pop', 0.55); ton(tJ + 0.34, 'pop', 0.5);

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
function kam(keys, atmen = true) {
  return (t) => { let c = { cx: keys[0][1], cy: keys[0][2], z: keys[0][3] };
    for (let i = 1; i < keys.length; i++) { const k = sstep(0, 1, pr(t, keys[i][0], 0.45)); if (k <= 0) break;
      c = { cx: lerp(c.cx, keys[i][1], k), cy: lerp(c.cy, keys[i][2], k), z: Math.exp(lerp(Math.log(c.z), Math.log(keys[i][3]), k)) }; }
    if (atmen) c.z *= 1 + 0.01 * Math.sin(t * 0.7);
    return c; };
}
const setzK = (g, c) => g.setAttribute('transform', `translate(${(540 - c.cx * c.z).toFixed(2)},${(960 - c.cy * c.z).toFixed(2)}) scale(${c.z.toFixed(5)})`);
const schirm = (c, x, y) => [(x - c.cx) * c.z + 540, (y - c.cy) * c.z + 960];

// ---------- Testkarte: Baum (Blickpunkt) links, Stern rechts
const BX = 205, BY = 850, SX = 875, SY = 885, SR = 58;
const stern = (r, ri = r * 0.45) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? ri : r; d += (i ? ' L ' : 'M ') + (Math.cos(a) * rr).toFixed(1) + ' ' + (Math.sin(a) * rr).toFixed(1); } return d + ' Z'; };
function baumZeichnen(p, x, y, s = 1) {
  const g = S('g', { transform: `translate(${x},${y}) scale(${s})` }, p);
  S('rect', { x: -14, y: 92, width: 28, height: 40, rx: 4, fill: '#6b4424' }, g);
  S('path', { d: 'M -100 100 L 0 10 L 100 100 Z', fill: '#2f8a4a' }, g);
  S('path', { d: 'M -82 46 L 0 -40 L 82 46 Z', fill: '#38a056' }, g);
  S('path', { d: 'M -62 -6 L 0 -86 L 62 -6 Z', fill: '#44b462' }, g);
  S('path', { d: 'M 0 10 L 100 100 L 30 100 Z M 0 -40 L 82 46 L 24 46 Z M 0 -86 L 62 -6 L 18 -6 Z', fill: '#000', opacity: 0.14 }, g);
  for (const [cx, cy, c] of [[-46, 80, '#3b7be0'], [52, 72, '#ffd33d'], [-30, 26, '#ffd33d'], [36, 20, '#3b7be0'], [-14, -30, '#ff4b33']]) S('circle', { cx, cy, r: 8, fill: c }, g);
  S('circle', { cx: 0, cy: 0, r: 14, fill: '#ff4b33' }, g); S('circle', { cx: -4, cy: -4, r: 4, fill: '#fff', opacity: 0.7 }, g);
  return g;
}
function sternZeichnen(p, x, y) {
  const g = S('g', { transform: `translate(${x},${y})` }, p);
  const rg = S('radialGradient', { id: 'sglow' + x }, p); S('stop', { offset: 0, 'stop-color': '#ffd33d', 'stop-opacity': 0.35 }, rg); S('stop', { offset: 1, 'stop-color': '#ffd33d', 'stop-opacity': 0 }, rg);
  S('circle', { r: SR * 1.4, fill: `url(#sglow${x})` }, g);
  S('path', { d: stern(SR), fill: '#ffc21a' }, g);
  S('path', { d: stern(SR * 0.62), fill: '#ffe27a' }, g);
  return g;
}
function glitzer(p, { n = 22, seed = 4, farben = [F.gelb, '#ffffff', '#ffe9a8'] } = {}) {
  const r = mulberry32(seed), g = S('g', {}, p), P = [];
  for (let i = 0; i < n; i++) P.push({ c: S('path', { d: 'M 0 -10 L 2.5 -2.5 L 10 0 L 2.5 2.5 L 0 10 L -2.5 2.5 L -10 0 L -2.5 -2.5 Z', fill: farben[i % farben.length] }, g), a: (i / n) * Math.PI * 2 + r() * 0.3, v: 120 + r() * 200, s: 1 + r() * 1.6, sp: r() * 400 });
  return { g, update(t, t0, x, y, s = 1, d = 1.1) {
    const k = (t - t0) / d; if (k <= 0 || k >= 1) { g.style.display = 'none'; return; } g.style.display = '';
    for (const q of P) { const e = eo3(k); tr(q.c, x + Math.cos(q.a) * q.v * e * s, y + Math.sin(q.a) * q.v * e * s + 60 * k * k * s, q.s * (1 - k * 0.7) * s, q.sp * k); q.c.setAttribute('opacity', (1 - k * k).toFixed(3)); } } };
}
function gehirn(p) {
  const g = S('g', {}, p);
  S('path', { d: 'M -200 30 C -230 -60 -170 -150 -80 -160 C -40 -210 60 -205 100 -160 C 190 -160 240 -80 210 0 C 240 60 190 130 110 120 C 70 160 -20 160 -60 120 C -150 140 -220 100 -200 30 Z', fill: '#f09ab8' }, g);
  S('path', { d: 'M -200 30 C -190 90 -140 130 -60 120 C -20 160 70 160 110 120 C 190 130 240 60 210 0 C 160 60 80 90 0 90 C -80 90 -150 70 -200 30 Z', fill: '#d9739a' }, g);
  for (const d of ['M -120 -110 C -80 -80 -120 -40 -80 -10', 'M -10 -170 C -30 -120 20 -100 0 -50 C -20 0 30 20 10 70', 'M 100 -140 C 70 -100 130 -70 100 -30', 'M -170 20 C -120 10 -100 50 -60 40', 'M 60 30 C 100 10 140 40 180 20'])
    S('path', { d, stroke: '#b9557c', 'stroke-width': 9, 'stroke-linecap': 'round', fill: 'none' }, g);
  return g;
}
// großes Cartoon-Auge mit Lid (zu = 0 … 1)
function auge(p, x, y) {
  const g = S('g', { transform: `translate(${x},${y})` }, p);
  const clipId = 'aug' + x; const cp = S('clipPath', { id: clipId }, p); S('ellipse', { cx: 0, cy: 0, rx: 150, ry: 96 }, cp);
  S('ellipse', { cx: 0, cy: 6, rx: 160, ry: 106, fill: '#000', opacity: 0.25 }, g);
  S('ellipse', { cx: 0, cy: 0, rx: 150, ry: 96, fill: '#f5f2e9' }, g);
  const inn = S('g', { 'clip-path': `url(#${clipId})` }, g);
  const iris = S('g', {}, inn); S('circle', { r: 62, fill: '#3b7be0' }, iris); S('circle', { r: 62, fill: 'none', stroke: '#2a5cb0', 'stroke-width': 10 }, iris);
  S('circle', { r: 28, fill: '#111318' }, iris); S('circle', { cx: -18, cy: -20, r: 11, fill: '#fff', opacity: 0.9 }, iris);
  const lid = S('rect', { x: -170, y: -230, width: 340, height: 130, fill: '#d99a6c' }, inn);
  const kante = S('rect', { x: -170, y: -104, width: 340, height: 8, rx: 4, fill: '#7a4a2a' }, inn);
  S('ellipse', { cx: 0, cy: 0, rx: 150, ry: 96, fill: 'none', stroke: '#111318', 'stroke-width': 8 }, g);
  return { g, set(zu, bx = 0, by = 0) { const y0 = lerp(-100, 100, clamp(zu)); lid.setAttribute('height', (y0 + 230).toFixed(1)); kante.setAttribute('y', (y0 - 4).toFixed(1)); op(kante, zu > 0.02 ? 1 : 0); tr(iris, bx, by, 1, 0); } };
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
const ID = [540, 960, 1.0];
const KA = kam([[-3, ...ID], [C_A1, 760, 900, 1.22]]);          // Hook (und Loop: tau < 0 → Startbild)
const KTEST = () => ({ cx: 540, cy: 960, z: 1.0 });             // Test: steht exakt still
const KG = kam([[tG, 640, 920, 1.12], [C_G1, 700, 900, 1.3]]);
const KB = kam([[tB, 540, 900, 1.0], [C_B1, 500, 980, 0.96]]);
const KF = kam([[tF, 540, 960, 1.0], [C_F1, 700, 880, 1.5]]);
const KH = kam([[tH, 540, 980, 1.0], [C_H1, 540, 1000, 1.08], [C_H2, 520, 990, 1.0]]);
const KI = kam([[tI, 540, 1000, 1.0], [C_I1, 540, 1010, 1.08]]);

async function build() {
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const { svg, defs } = buehne2d({});
  const Z = {};
  const neueWelt = (id, bg) => { const root = S('g', {}, svg); S('rect', { width: 1080, height: 1920, fill: bg }, root); const w = S('g', {}, root); Z[id] = { root, w }; return Z[id]; };

  // ===== T – Testkarte (Szenen A, C, D, E, G)
  const NACHT = '#0b1a3a';
  const T = neueWelt('T', NACHT);
  const tw = T.w;
  S('rect', { x: -900, y: -800, width: 2900, height: 3600, fill: grad(defs, 'hT', [[0, '#050b1e'], [0.4, NACHT], [0.62, NACHT], [1, '#13244a']]) }, tw);
  // kleine Sterne nur oben (weit weg vom Teststern)
  { const r = mulberry32(5); for (let i = 0; i < 40; i++) S('circle', { cx: (r() * 1300 - 110).toFixed(0), cy: (r() * 380 + 80).toFixed(0), r: (1 + r() * 2).toFixed(1), fill: '#dfe9ff', opacity: (0.3 + r() * 0.5).toFixed(2) }, tw); }
  // Landschaft unten (deutlich unter dem Stern)
  huegel(tw, { x0: -300, x1: 1400, y: 1225, seed: 4, farbe: '#16284c', breite: [220, 380], hoehe: [20, 50] });
  tannen(tw, { x0: -200, x1: 1300, y: 1245, seed: 9, farbe: '#10203c', kappe: '#cfdcef', abstand: [40, 100], hoehe: [36, 70] });
  S('rect', { x: -900, y: 1240, width: 2900, height: 1200, fill: grad(defs, 'hS', [[0, '#2b4170'], [1, '#14223f']]) }, tw);
  S('rect', { x: -900, y: 1240, width: 2900, height: 12, fill: '#4a6496' }, tw);
  { const r = mulberry32(8); for (let i = 0; i < 70; i++) S('circle', { cx: (r() * 2000 - 460).toFixed(0), cy: (1270 + r() * 700).toFixed(0), r: (1.5 + r() * 2.5).toFixed(1), fill: '#cfdcef', opacity: (0.15 + r() * 0.3).toFixed(2) }, tw); }
  baumZeichnen(tw, BX, BY);
  const sternG = sternZeichnen(tw, SX, SY);
  // Loch + Flicken (Szene G)
  const loch = S('g', {}, tw); S('circle', { cx: SX, cy: SY, r: 92, fill: '#000000' }, loch); S('circle', { cx: SX, cy: SY, r: 92, fill: 'none', stroke: F.gelb, 'stroke-width': 6, 'stroke-dasharray': '18 12' }, loch);
  const FL = []; { const r = mulberry32(12); for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2, rr = i === 8 ? 0 : 52; const c = S('circle', { r: i === 8 ? 52 : 46, fill: NACHT, stroke: '#1b2c56', 'stroke-width': 3 }, tw);
    FL.push({ c, tx: SX + Math.cos(a) * rr, ty: SY + Math.sin(a) * rr, sx: SX + Math.cos(a) * 520 + (r() - 0.5) * 100, sy: SY + Math.sin(a) * 520, d: i * 0.07 }); } }
  const glT = glitzer(tw, { seed: 9 });
  const ringT = S('circle', { cx: SX, cy: SY, r: 96, fill: 'none', stroke: F.gelb, 'stroke-width': 8 }, tw);
  const gehT = gehirn(tw);

  // ===== B – die Augen
  const B = neueWelt('B', grad(defs, 'hB', [[0, '#120828'], [1, '#3a1a6a']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, B.w);
  S('ellipse', { cx: 540, cy: 760, rx: 520, ry: 230, fill: '#c9a8ff', opacity: 0.07 }, B.w);
  const augL = auge(B.w, 320, 760), augR = auge(B.w, 760, 760);
  const miniBaum = baumZeichnen(B.w, 330, 1120, 0.9);
  const blickB = S('path', { d: 'M 0 0 L 0 0', stroke: F.gelb, 'stroke-width': 8, 'stroke-dasharray': '16 14', 'stroke-linecap': 'round', fill: 'none' }, B.w);

  // ===== Fz – Auge im Schnitt
  const Fz = neueWelt('Fz', grad(defs, 'hF', [[0, '#062222'], [1, '#0f5a5a']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, Fz.w);
  const EX = 520, EY = 960, ER = 270;
  const nervD = `M ${EX + ER - 30} ${EY + 30} C ${EX + ER + 80} ${EY + 40} ${EX + ER + 160} ${EY + 70} ${EX + ER + 320} ${EY + 110} L ${EX + ER + 320} ${EY + 190} C ${EX + ER + 160} ${EY + 150} ${EX + ER + 80} ${EY + 120} ${EX + ER - 30} ${EY + 110} Z`;
  S('path', { d: nervD, fill: '#e8c27a' }, Fz.w);
  const nervGlow = S('path', { d: nervD, fill: F.gelb, opacity: 0 }, Fz.w);
  S('circle', { cx: EX, cy: EY, r: ER + 14, fill: '#f5f2e9' }, Fz.w);
  S('circle', { cx: EX, cy: EY, r: ER, fill: '#0a2a2e' }, Fz.w);
  // Netzhaut: Band an der Rückseite
  const bogen = (r, a0, a1) => `M ${EX + Math.cos(a0) * r} ${EY + Math.sin(a0) * r} A ${r} ${r} 0 0 1 ${EX + Math.cos(a1) * r} ${EY + Math.sin(a1) * r}`;
  S('path', { d: bogen(ER - 12, -1.9, 1.9), stroke: '#ff7a9c', 'stroke-width': 22, fill: 'none' }, Fz.w);
  const AP = 0.26; // Winkel der Papille (leicht unter der Mitte)
  const punkte = S('g', {}, Fz.w);
  for (let a = -1.85; a <= 1.85; a += 0.06) { if (Math.abs(a - AP) < 0.14) continue; S('circle', { cx: EX + Math.cos(a) * (ER - 34), cy: EY + Math.sin(a) * (ER - 34), r: 6, fill: '#ffd33d' }, punkte); }
  const PX = EX + Math.cos(AP) * (ER - 12), PY = EY + Math.sin(AP) * (ER - 12);
  S('circle', { cx: PX, cy: PY, r: 34, fill: '#e8c27a' }, Fz.w);
  // Linse und Hornhaut vorne (links)
  S('path', { d: `M ${EX - ER - 10} ${EY - 120} Q ${EX - ER - 70} ${EY} ${EX - ER - 10} ${EY + 120}`, stroke: '#9fe0ff', 'stroke-width': 10, fill: 'none', opacity: 0.8 }, Fz.w);
  S('ellipse', { cx: EX - ER + 50, cy: EY, rx: 34, ry: 92, fill: '#bfe6ff', opacity: 0.85 }, Fz.w);
  // Lichtstrahl vom (kleinen) Stern links → Papille
  const sternF = S('g', { transform: `translate(${EX - ER - 170},${EY - 70})` }, Fz.w); S('path', { d: stern(34), fill: '#ffc21a' }, sternF);
  const strahl = S('path', { d: `M ${EX - ER - 150} ${EY - 64} L ${EX - ER + 50} ${EY - 10} L ${PX} ${PY}`, stroke: F.gelb, 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none', 'stroke-dasharray': 1200, 'stroke-dashoffset': 1200 }, Fz.w);
  const nullRing = S('circle', { cx: PX, cy: PY, r: 58, fill: 'none', stroke: '#ff4b33', 'stroke-width': 7 }, Fz.w);

  // ===== H – Mariotte
  const H = neueWelt('H', grad(defs, 'hH', [[0, '#3a1608'], [1, '#a8521f']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, H.w);
  S('rect', { x: 80, y: 690, width: 920, height: 520, rx: 18, fill: '#1c120c' }, H.w);
  S('rect', { x: 80, y: 690, width: 920, height: 520, rx: 18, fill: 'none', stroke: '#6b4424', 'stroke-width': 14 }, H.w);
  S('circle', { cx: 300, cy: 950, r: 52, fill: '#f5f2e9' }, H.w); const scheibe2 = S('circle', { cx: 780, cy: 950, r: 52, fill: '#f5f2e9' }, H.w);
  const blaetter = S('g', {}, H.w), BL = []; { const r = mulberry32(21); for (let i = 0; i < 14; i++) { const b = S('g', {}, blaetter); S('rect', { x: -46, y: -56, width: 92, height: 112, rx: 8, fill: '#f5f2e9' }, b); S('rect', { x: -46, y: -56, width: 92, height: 26, rx: 8, fill: '#ff4b33' }, b);
    BL.push({ b, x: 140 + r() * 800, y: 700 + r() * 500, vx: (r() - 0.5) * 900, vy: -300 - r() * 500, sp: (r() - 0.5) * 900, d: r() * 0.6 }); } }

  // ===== I – Bitte (Marken-Blau): Lineal mit Stern
  const I = neueWelt('I', F.marke);
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, I.w);
  const lin = S('g', { transform: 'translate(90,960)' }, I.w);
  S('rect', { x: 0, y: 0, width: 900, height: 130, rx: 14, fill: '#ffd98a' }, lin); S('rect', { x: 0, y: 104, width: 900, height: 26, rx: 10, fill: '#e0b45a' }, lin);
  for (let i = 0; i <= 30; i++) { const x = 30 + i * 28; S('rect', { x: x - 2, y: 0, width: 4, height: i % 5 ? 30 : 56, fill: '#5a3a18' }, lin);
    if (i % 5 === 0) S('text', { x, y: 92, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 30, fill: '#5a3a18' }, lin, String(i)); }
  const sternI = S('g', {}, I.w); S('path', { d: stern(50), fill: '#ffc21a' }, sternI); S('path', { d: stern(31), fill: '#ffe27a' }, sternI);
  const augeI = S('g', { transform: 'translate(150,820)' }, I.w); S('ellipse', { rx: 70, ry: 44, fill: '#f5f2e9' }, augeI); S('circle', { cx: 18, r: 26, fill: '#3b7be0' }, augeI); S('circle', { cx: 22, r: 12, fill: '#111318' }, augeI); S('ellipse', { rx: 70, ry: 44, fill: 'none', stroke: '#111318', 'stroke-width': 6 }, augeI);

  const fab = fabrik(svg), fl = flut(svg);

  // ---------- Text (HTML)
  const ov = new Overlay(DATA, { chip: 'Mach den Test', folge: 11 });
  const hook = 'DIESER STERN<br><span class="y">VERSCHWINDET</span>';
  ov.block({ cls: 'hl s', html: hook, top: 335, tIn: -1, tOut: tB - 0.1 });
  ov.block({ cls: 'hl s', html: hook, top: 335, tIn: tA2 + 0.2, tOut: 99 });
  ov.block({ cls: 'hl s', top: 335, tIn: tB + 0.15, tOut: C_B1 - 0.05, html: 'LINKES<br>AUGE <span class="y">ZU</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: C_B1 + 0.1, tOut: tC - 0.1, html: 'NUR AUF DEN<br><span class="y">BAUM</span>' });
  ov.block({ cls: 'hl xs', top: 345, tIn: tC + 0.15, tOut: tT0 - 0.3, html: 'HANDY LANGSAM<br><span class="y">NÄHER RAN</span>' });
  const bT = ov.block({ cls: 'uhr', top: 335, tIn: tT0, tOut: tT1 + 0.1, html: '<div class="l">LINKES AUGE ZU · AUF DEN BAUM</div><div class="v n">5</div><div class="bar"><i></i></div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tT1 + 0.15, tOut: tE - 0.1, html: 'UND?<br><span class="y">WEG?</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tE + 0.12, tOut: tF - 0.1, html: 'DEIN <span class="y">BLINDER</span><br><span class="y">FLECK</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tF + 0.15, tOut: tNull - 0.12, html: 'HIER GEHT DER<br><span class="y">SEHNERV</span> RAUS' });
  ov.block({ cls: 'ro', top: 345, tIn: tNull, tOut: tG - 0.1, html: '<div class="l">AN DIESER STELLE</div><div class="v">0</div><div class="z">SINNESZELLEN FÜR LICHT</div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tG + 0.15, tOut: tH - 0.1, html: 'GEHIRN<br><span class="y">FLICKT</span> DAS LOCH' });
  const bH = ov.block({ cls: 'ro', top: 345, tIn: tH + 0.12, tOut: tI - 0.1, html: '<div class="l">ENTDECKT</div><div class="v n">2026</div><div class="z">EDME MARIOTTE · FRANKREICH</div>' });
  const stJ = ov.stamp({ text: '350+ JAHRE', kind: 'gelb', top: 740, tIn: tJahre, tOut: tI - 0.1, rot: -5 }); stJ.el.style.fontSize = '46px'; stJ.el.style.lineHeight = '46px';
  ov.block({ cls: 'wahl', top: 345, tIn: tI + 0.1, tOut: tJ - 0.08, html: '<div class="l">CREW, IN DIE KOMMENTARE:</div><div class="row"><b>BEI ? CM</b></div>' });
  ov.block({ cls: 'hl', top: 335, tIn: tJ + 0.2, tOut: tA2 - 0.1, html: 'MEHR <span class="y">FAKTEN</span>' });
  ov.block({ cls: 'hl xs', top: 478, tIn: tJ + 0.34, tOut: tA2 - 0.1, html: 'FRISCH AUS DER FABRIK' });
  const TX = { n: bT.el.querySelector('.n'), bar: bT.el.querySelector('.bar i'), jahr: bH.el.querySelector('.n') };

  const AN = {}, an = (n) => (AN[n] = anker2d(-500, -500));
  ov.tag({ html: 'LINKS', cls: 'yel', anchor: an('li'), off: [-60, 150], tIn: tLinke, tOut: tC - 0.1 });
  ov.tag({ html: 'HIER HINSCHAUEN', cls: 'yel', anchor: an('hin'), off: [-90, 170], tIn: tHandy, tOut: tT0 - 0.05 });
  ov.tag({ html: 'SEHNERV', cls: 'dark', anchor: an('nerv'), off: [-120, 120], tIn: tSeh, tOut: tNull - 0.12 });
  ov.tag({ html: 'NETZHAUT', cls: 'dark', anchor: an('netz'), off: [-80, -150], tIn: tF + 0.4, tOut: tNull - 0.12 });

  return { Z, sternG, loch, FL, glT, ringT, gehT, augL, augR, miniBaum, blickB, nervGlow, strahl, nullRing,
    scheibe2, BL, sternI, fab, fl, ov, TX, AN, sounds: SOUNDS };
}

function frame(t, c) {
  const sz = szene(t), w = welt(sz), tau = t >= tA2 ? t - DUR : t;
  for (const k in c.Z) c.Z[k].root.style.display = k === w ? '' : 'none';
  c.fab.g.style.display = sz === 'J' ? '' : 'none';
  const A = c.AN, put = (n, K, x, y) => { const p = schirm(K, x, y); A[n].x = p[0]; A[n].y = p[1]; };

  if (w === 'T') {
    const K = sz === 'A' ? KA(tau) : sz === 'G' ? KG(t) : KTEST(); setzK(c.Z.T.w, K);
    const istG = sz === 'G';
    const lochK = istG ? eo3(pr(t, tGeh - 0.2, 0.3)) : 0, flick = istG ? t - tFlickt : -1;
    op(c.sternG, istG ? 0 : 1);
    op(c.loch, istG ? lochK * (1 - eio(pr(t, tFlickt + 0.75, 0.25))) : 0);
    c.FL.forEach((q) => { const k = istG ? eio(clamp((flick - q.d) / 0.45)) : 0; tr(q.c, lerp(q.sx, q.tx, k), lerp(q.sy, q.ty, k), 1, 0); op(q.c, k > 0.001 ? 1 - eio(pr(t, tHint, 0.4)) : 0); });
    c.glT.update(t, tFlickt + 0.6, SX, SY, 1, 1.1);
    op(c.ringT, sz === 'E' ? eo3(pr(t, tFleck, 0.25)) : 0);
    op(c.gehT, istG ? eo3(pr(t, tGeh - 0.1, 0.3)) : 0); tr(c.gehT, 470, 1010, 0.35 * clamp(back(pr(t, tGeh - 0.1, 0.4)), 0, 1.2) + 0.001, 3 * Math.sin(t * 2));
    put('hin', K, BX, BY + 70);
  }

  if (sz === 'B') { const K = KB(t); setzK(c.Z.B.w, K);
    const zu = eio(pr(t, tLinke - 0.05, 0.35)), blick = eio(pr(t, tSchau, 0.4));
    c.augL.set(zu, 0, 0); c.augR.set(0, -38 * blick, 26 * blick);
    op(c.miniBaum, eo3(pr(t, tSchau - 0.05, 0.3)));
    const k = eio(pr(t, tSchau + 0.15, 0.45)); c.blickB.setAttribute('d', `M 720 820 L ${lerp(720, 420, k).toFixed(1)} ${lerp(820, 1060, k).toFixed(1)}`); op(c.blickB, k > 0.01 ? 1 : 0);
    put('li', K, 320, 760); }

  if (sz === 'Fz') { const K = KF(t); setzK(c.Z.Fz.w, K);
    c.strahl.setAttribute('stroke-dashoffset', (1200 * (1 - eio(pr(t, tF + 0.1, 0.7)))).toFixed(1));
    op(c.nervGlow, 0.85 * puls(t, tSeh, 0.9) + 0.35 * clamp((t - tSeh - 0.9) * 2));
    op(c.nullRing, eo3(pr(t, tNull, 0.25)));
    put('nerv', K, 990, 1080); put('netz', K, 720, 770); }

  if (sz === 'H') { const K = KH(t); setzK(c.Z.H.w, K);
    const k = eio(clamp((t - tEnt - 0.05) / Math.max(0.3, tFranz + 0.6 - tEnt)));
    c.TX.jahr.textContent = String(Math.round(lerp(2026, 1668, k)));
    const u = t - tEnt;
    c.BL.forEach((q) => { const e = clamp((u - q.d * 0.5) / 1.4); op(q.b, e > 0 && e < 1 ? 1 - e * e : 0); tr(q.b, q.x + q.vx * e, q.y + q.vy * e + 700 * e * e, 0.9, q.sp * e); });
    c.scheibe2.setAttribute('r', (52 * (1 + 0.12 * puls(t, tMar, 0.4))).toFixed(1)); }

  if (sz === 'I') { const K = KI(t); setzK(c.Z.I.w, K);
    const x = lerp(950, 300, eio(clamp((t - tI - 0.2) / 3.0))); tr(c.sternI, x, 905 + 6 * Math.sin(t * 4), 1, 0); }

  if (sz === 'J') c.fab.update(t);

  const rest = clamp(tT1 - t, 0, 5); c.TX.n.textContent = String(Math.max(1, Math.ceil(rest - 1e-6)));
  c.TX.bar.style.transform = `scaleX(${(rest / 5).toFixed(4)})`;

  let fk = 0, ff = FLUTEN[0]; for (const f of FLUTEN) { const k = (t - (f[0] - 0.2)) / 0.4; if (k > 0 && k < 1) { fk = k; ff = f; } }
  c.fl(fk, ff[1], ff[2]);
  c.ov.update(t, null, KAM2D);
}

boot({ DUR, build, frame });
