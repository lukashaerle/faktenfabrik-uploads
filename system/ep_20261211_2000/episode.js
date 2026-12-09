// EPISODE (STIL FLACH, 11.12.2026 20:00) – Mach den Test #15: Plätzchen-Glas schätzen (Weisheit der Vielen, Galton 1907).
// Quellen: F. Galton, „Vox Populi“, Nature 75, 450–451 (1907): 787 gültige Schätzkarten zum Gewicht eines geschlachteten Ochsen
//          (Viehmarkt Plymouth), Gewicht 1.198 Pfund; F. Galton, „The Ballot-Box“, Nature 75, 509 (1907): Mittelwert 1.197 Pfund.
//          Wallis (2014), „Revisiting Francis Galton's Forecasting Competition“, Statistical Science 29(3) – Nachrechnung.
// WICHTIG (Test muss echt sein): Im Glas sind GENAU 63 Plätzchen gezeichnet (9 Reihen × 7), alle sichtbar, nichts liegt während
//          des Tests über dem Glas. Die Punkte auf dem Ochsen-Zahlenstrahl sind eine schematische Streuung (Bild, keine Messwerte);
//          die Zahlen im Text (1.198 / 1.197) stammen aus Galtons Briefen.
// PLAN (eine Handlung pro Absatz, Bewegung startet auf dem Wort):
//  1 Hook     · Glas voller Plätzchen nah auf dem Küchentisch, Lichterkette blinkt; Kamera fährt heran.
//  2 Glas     · „Ein Glas“: Kamera fährt zurück – Fenster mit Schneefall, Kerze; „Zeit“: Sanduhr-Kerze flackert, Kamera aufs Glas.
//  3 Test     · „Dein Test“: Glas frontal, „Fünf“: Countdown 5-4-3-2-1 mit Zeitleiste (Sprechpause), Bild steht ruhig.
//  4 Lösung   · „Auflösung“: Plätzchen werden eins nach dem anderen gelb markiert, Zähler läuft auf 63; Stempel 63 + Glitzer (Wow).
//  5 Daneben  · Farbflut; Zahlenstrahl 0–150, Fähnchen bei 63, Marker „DU“ springt daneben hin und her; „normal“: Haken.
//  6 1907     · Viehmarkt: Ochse auf der Waage, Menge davor; „achthundert“: Karten wirbeln in die Urne, Zähler bis 800.
//  7 Mittel   · Zahlenstrahl in Pfund: Karten fallen breit gestreut; „Durchschnitt“: Marker gleitet zur Mitte, trifft die Ochsen-Linie.
//  8 Galton   · Notizbuch, Feder schreibt Zeilen; Etikett NATURE 1907.
//  9 Bitte    · Marken-Blau: das Glas, Sprechblasen steigen auf; Kachel EURE ZAHL?
// 10 Ende     · Fabrik-Abspann „Mehr Fakten frisch aus der Fabrik“, „Also“ → zurück ins Startbild (Loop).
import { boot } from '../stil3d/core/boot.js';
import { Overlay } from '../stil3d/core/overlay.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { clamp, lerp, pr, sstep, eo3, eio, back, mulberry32 } from '../stil3d/core/util.js';
import { S, F, buehne2d, KAM2D, anker2d, flut, schnee } from '../flach/flach.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);

// ---------- Zeitplan
const tB = absatz(2) - 0.06, tC = absatz(3) - 0.06, tD = absatz(4) - 0.06, tE = absatz(5) - 0.05, tF = absatz(6) - 0.05, tG = absatz(7) - 0.05;
const tH = absatz(8) - 0.05, tI = absatz(9) - 0.05, tJ = absatz(10) - 0.05, tA2 = wt('Also') - 0.05;
const tGlas = wt('Glas', 1), tZeit = wt('Zeit'), tTest = wt('Test'), tPl2 = wt('Plätzchen', 1), tFuenf = wt('Fünf', 1), tLos = wt('los');
const tT1 = wt('Auflösung') - 0.13, tT0 = tT1 - 5.0;
const tAufl = wt('Auflösung'), tGenau = wt('genau'), t63 = wt('dreiundsechzig'), tCnt0 = tAufl + 0.1, tCnt1 = t63 - 0.03;
const tZahl = wt('Zahl'), tDaneben = wt('daneben'), tGanz = wt('Ganz'), tNormal = wt('normal');
const t1907 = wt('Neunzehnhundertsieben'), t800 = wt('achthundert'), tGew = wt('Gewicht'), tOchse = wt('Ochsen');
const tEinz = wt('Einzelne'), tWeit = wt('weit'), tDurch = wt('Durchschnitt'), tPfund = wt('Pfund'), tGenau2 = wt('genau', 1);
const tAuf = wt('Aufgeschrieben'), tForsch = wt('Forscher'), tGalton = wt('Galton');
const tKom = wt('Kommentare'), tZus = wt('zusammen'), tSchaetz = wt('Schätzung');
const szene = (t) => (t < tB ? 'A' : t < tC ? 'B' : t < tD ? 'C' : t < tE ? 'D' : t < tF ? 'E' : t < tG ? 'Fz' : t < tH ? 'G' : t < tI ? 'H' : t < tJ ? 'I' : t < tA2 ? 'J' : 'A');
const welt = (s) => (s === 'A' || s === 'B' || s === 'C' || s === 'D' ? 'T' : s);
const FLUTEN = [[tE, '#0f4a5a', F.gelb], [tF, '#7a4a1a', '#ffffff'], [tG, '#2a5a2a', F.gelb], [tH, '#5a2a6a', F.gelb], [tI, F.marke, F.gelb], [tJ, F.gelb, F.tinte], [tA2, '#3a1a10', F.gelb]];

// Schnitte (neue Einstellung)
const C_A1 = 1.5, C_B1 = tZeit - 0.1, C_C1 = tPl2 - 0.1, C_C2 = tFuenf - 0.05, C_T1 = tT0 + 1.7, C_T2 = tT0 + 3.4, C_D1 = tGenau - 0.1, C_D2 = t63 + 0.6;
const C_E1 = tGanz - 0.1, C_F1 = t800 - 0.1, C_F2 = tOchse - 0.1, C_G1 = tDurch - 0.1, C_G2 = tPfund - 0.1, C_H1 = tForsch - 0.1;
const C_I1 = tKom - 0.1, C_I2 = tZus - 0.1, C_J1 = tJ + 1.3;
window.__ffSchnitte = [C_A1, tB, C_B1, tC, C_C1, C_C2, tT0, C_T1, C_T2, tD, C_D1, C_D2, tE, C_E1, tF, C_F1, C_F2, tG, C_G1, C_G2, tH, C_H1, tI, C_I1, C_I2, tJ, C_J1, tA2];

// ---------- Töne
const SOUNDS = [], ton = (t, art, g = 0.6) => SOUNDS.push([+t.toFixed(3), art, g]);
ton(0.25, 'pop', 0.4); ton(C_A1, 'swipe', 0.3);
ton(tB, 'whoosh', 0.45); ton(C_B1, 'pop', 0.4); ton(tC, 'whoosh', 0.45); ton(tPl2, 'pop', 0.45);
ton(tT0, 'hit', 0.4); [0, 1, 2, 3, 4].forEach((i) => ton(tT0 + i, 'tick', 0.7)); ton(tT1, 'ding', 0.55);
for (let i = 0; i < 9; i++) ton(lerp(tCnt0, tCnt1, i / 8), 'tick', 0.45);
ton(t63 - 0.2, 'whoosh', 0.5); ton(t63, 'thud', 0.9); ton(t63 + 0.15, 'ding', 0.45);
FLUTEN.forEach(([t]) => ton(t - 0.12, 'whoosh', 0.55));
ton(tZahl, 'pop', 0.5); ton(tDaneben, 'swipe', 0.45); ton(tNormal, 'ding', 0.45);
ton(t1907 + 0.1, 'pop', 0.5); ton(t800, 'swipe', 0.5); for (let i = 1; i < 6; i++) ton(t800 + i * 0.25, 'tick', 0.4); ton(tOchse, 'pop', 0.5);
ton(tEinz, 'pop', 0.4); ton(tWeit, 'swipe', 0.45); ton(tDurch, 'whoosh', 0.45); ton(tPfund - 0.15, 'whoosh', 0.45); ton(tPfund, 'thud', 0.85);
ton(tAuf, 'pop', 0.45); ton(tGalton, 'pop', 0.5);
ton(tI + 0.3, 'pop', 0.5); ton(tSchaetz, 'pop', 0.45); ton(tKom, 'pop', 0.5); ton(tZus, 'pop', 0.5); ton(tJ + 0.34, 'pop', 0.5);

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

// ---------- Plätzchen und Glas
const KR = 24;                                   // Plätzchen-Radius
function keks(p, x, y, art, rot) {
  const g = S('g', { transform: `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(1)})` }, p);
  if (art === 1) {                               // Stern (Zimtstern)
    const pts = []; for (let i = 0; i < 10; i++) { const r = i % 2 ? KR * 0.5 : KR * 1.05, a = (i / 10) * Math.PI * 2 - Math.PI / 2; pts.push(`${(r * Math.cos(a)).toFixed(1)},${(r * Math.sin(a)).toFixed(1)}`); }
    S('polygon', { points: pts.join(' '), fill: '#c98a3e' }, g);
    S('polygon', { points: pts.join(' '), fill: '#fff3dc', transform: 'scale(0.72) translate(-1,-2)' }, g);
  } else if (art === 2) {                        // Schoko-Taler, halb glasiert
    S('circle', { r: KR, fill: '#e2b46a' }, g);
    S('path', { d: `M ${-KR} 0 A ${KR} ${KR} 0 0 1 ${KR} 0 Z`, fill: '#5a3420' }, g);
    S('circle', { cx: -7, cy: -10, r: 3, fill: '#7a4a30' }, g);
  } else {                                       // Butterplätzchen mit Streuseln
    S('circle', { r: KR, fill: '#e8b45c' }, g); S('circle', { r: KR * 0.78, fill: '#f2c878' }, g);
    [['#ff4b6a', -8, -6], ['#4ac0ff', 6, -9], ['#7be05a', 9, 6], ['#ffd33d', -5, 9]].forEach(([c, sx, sy]) => S('rect', { x: sx - 3, y: sy - 1.5, width: 6, height: 3, rx: 1.5, fill: c, transform: `rotate(${sx * 7} ${sx} ${sy})` }, g));
  }
  return g;
}
// Glas mit GENAU 63 Plätzchen (9 Reihen × 7). Ursprung = Bildschirmkoordinaten. Liefert Plätzchen-Liste in Zählreihenfolge.
function glas(p, defs, { ringe = true, idp = 'g' } = {}) {
  const g = S('g', {}, p);
  S('ellipse', { cx: 540, cy: 1312, rx: 250, ry: 22, fill: '#000', opacity: 0.35 }, g);
  S('rect', { x: 320, y: 770, width: 440, height: 540, rx: 56, fill: '#9fd3e8', opacity: 0.16 }, g);   // Rückwand
  S('rect', { x: 336, y: 1250, width: 408, height: 50, rx: 30, fill: '#000', opacity: 0.12 }, g);
  const kg = S('g', {}, g), K = [], rnd = mulberry32(63);
  for (let r = 0; r < 9; r++) for (let c = 0; c < 7; c++) {
    const x = 371 + c * 52 + (r % 2 ? 26 : 0) + (rnd() - 0.5) * 6, y = 1262 - r * 46 + (rnd() - 0.5) * 5;
    const art = (r * 7 + c * 3 + (r % 3)) % 3;
    K.push({ x, y, g: keks(kg, x, y, art, (rnd() - 0.5) * 70) });
  }
  const rg = S('g', {}, g), RI = ringe ? K.map((k) => S('circle', { cx: k.x, cy: k.y, r: KR + 3, fill: 'none', stroke: F.gelb, 'stroke-width': 5 }, rg)) : [];
  RI.forEach((r) => (r.style.display = 'none'));
  // Glas-Vorderseite: nur schmale Glanzstreifen (Plätzchen bleiben zählbar)
  S('rect', { x: 344, y: 820, width: 16, height: 420, rx: 8, fill: '#ffffff', opacity: 0.28 }, g);
  S('rect', { x: 718, y: 860, width: 9, height: 300, rx: 4.5, fill: '#ffffff', opacity: 0.18 }, g);
  // Hals, Deckel mit Karo-Stoff und Schleife
  S('rect', { x: 360, y: 740, width: 360, height: 44, rx: 14, fill: '#9fd3e8', opacity: 0.3 }, g);
  const pk = S('pattern', { id: idp + '-karo', width: 36, height: 36, patternUnits: 'userSpaceOnUse' }, defs);
  S('rect', { width: 36, height: 36, fill: '#c8322a' }, pk); S('rect', { width: 18, height: 18, fill: '#f5f2e9' }, pk); S('rect', { x: 18, y: 18, width: 18, height: 18, fill: '#f5f2e9' }, pk);
  S('path', { d: 'M 330 742 Q 540 650 750 742 L 772 800 Q 540 770 308 800 Z', fill: `url(#${idp}-karo)` }, g);
  S('rect', { x: 352, y: 744, width: 376, height: 20, rx: 10, fill: '#d9a43a' }, g);
  S('path', { d: 'M 540 752 C 500 710 470 730 490 760 C 505 780 530 760 540 752 C 550 760 575 780 590 760 C 610 730 580 710 540 752 Z', fill: '#e8c04a' }, g);
  S('circle', { cx: 540, cy: 754, r: 11, fill: '#b8862a' }, g);
  return { g, K, RI };
}
function lichter(p, pts, seed = 3) {
  const g = S('g', {}, p), FB = ['#ffcf4a', '#ff8a3d', '#fff2b0', '#ffd98a'], L = [];
  S('path', { d: 'M ' + pts.map((q) => q.join(' ')).join(' L '), stroke: '#2a1a10', 'stroke-width': 4, fill: 'none' }, g);
  pts.forEach(([x, y], i) => { const gl = S('circle', { cx: x, cy: y + 14, r: 26, fill: FB[i % 4], opacity: 0.3 }, g); const b = S('ellipse', { cx: x, cy: y + 14, rx: 8, ry: 12, fill: FB[i % 4] }, g); L.push({ gl, b, ph: i * 0.9 + seed }); });
  return { g, update(t) { for (const q of L) { const k = 0.55 + 0.45 * Math.sin(t * 2.6 + q.ph); op(q.gl, 0.15 + 0.3 * k); op(q.b, 0.7 + 0.3 * k); } } };
}
function glitzer(p, { n = 26, seed = 4, farben = [F.gelb, '#ffffff', '#ffe9a8'] } = {}) {
  const r = mulberry32(seed), g = S('g', {}, p), P = [];
  for (let i = 0; i < n; i++) P.push({ c: S('path', { d: 'M 0 -10 L 2.5 -2.5 L 10 0 L 2.5 2.5 L 0 10 L -2.5 2.5 L -10 0 L -2.5 -2.5 Z', fill: farben[i % farben.length] }, g), a: (i / n) * Math.PI * 2 + r() * 0.3, v: 220 + r() * 300, s: 1 + r() * 1.6, sp: r() * 400 });
  return { g, update(t, t0, x, y, s = 1, d = 1.2) {
    const k = (t - t0) / d; if (k <= 0 || k >= 1) { g.style.display = 'none'; return; } g.style.display = '';
    for (const q of P) { const e = eo3(k); tr(q.c, x + Math.cos(q.a) * q.v * e * s, y + Math.sin(q.a) * q.v * e * s + 80 * k * k * s, q.s * (1 - k * 0.7) * s, q.sp * k); q.c.setAttribute('opacity', (1 - k * k).toFixed(3)); } } };
}
// Zahlenstrahl (Bildschirm): x0..x1 auf y, Ziffern an den Teilstrichen
function strahl(p, { x0 = 120, x1 = 960, y = 1100, v0, v1, schritt, farbe = '#f5f2e9' }) {
  const g = S('g', {}, p), X = (v) => lerp(x0, x1, (v - v0) / (v1 - v0));
  S('rect', { x: x0 - 10, y: y - 5, width: x1 - x0 + 20, height: 10, rx: 5, fill: farbe, opacity: 0.85 }, g);
  for (let v = v0; v <= v1 + 1e-6; v += schritt) { S('rect', { x: X(v) - 3, y: y - 22, width: 6, height: 44, rx: 3, fill: farbe, opacity: 0.85 }, g);
    S('text', { x: X(v), y: y + 72, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 40, fill: farbe, opacity: 0.85 }, g, String(v)); }
  return { g, X };
}
function fahne(p, farbe) { const g = S('g', {}, p); S('rect', { x: -4, y: -170, width: 8, height: 170, fill: '#f5f2e9' }, g); S('path', { d: 'M 4 -170 L 90 -146 L 4 -122 Z', fill: farbe }, g); return g; }
function marker(p, farbe) { const g = S('g', {}, p); S('path', { d: 'M 0 0 L -34 -50 L 34 -50 Z', fill: farbe }, g); S('circle', { cx: 0, cy: -84, r: 46, fill: farbe }, g); return g; }
function ochse(p) {
  const g = S('g', {}, p);
  [[-150, 0], [-100, 0], [90, 0], [140, 0]].forEach(([x]) => S('rect', { x: x - 16, y: 40, width: 32, height: 120, rx: 12, fill: '#5a3420' }, g));
  S('rect', { x: -200, y: -110, width: 400, height: 190, rx: 90, fill: '#8a5a34' }, g);
  S('rect', { x: -200, y: 10, width: 400, height: 70, rx: 35, fill: '#6e4428' }, g);
  S('path', { d: 'M -60 -100 C -20 -60 40 -70 60 -100 C 40 -40 -40 -40 -60 -100 Z', fill: '#f5e6c8', opacity: 0.85 }, g);
  S('path', { d: 'M -205 -40 Q -250 -10 -240 40', stroke: '#5a3420', 'stroke-width': 12, fill: 'none', 'stroke-linecap': 'round' }, g);
  const k = S('g', { transform: 'translate(230,-80)' }, g);
  S('rect', { x: -60, y: -60, width: 130, height: 120, rx: 50, fill: '#8a5a34' }, k);
  S('rect', { x: 20, y: 0, width: 70, height: 60, rx: 28, fill: '#d9a07a' }, k);
  S('circle', { cx: 50, cy: 30, r: 7, fill: '#5a3420' }, k); S('circle', { cx: 74, cy: 30, r: 7, fill: '#5a3420' }, k);
  S('circle', { cx: 10, cy: -18, r: 9, fill: '#14171f' }, k);
  S('path', { d: 'M -30 -55 Q -60 -110 -10 -120', stroke: '#f5e6c8', 'stroke-width': 16, fill: 'none', 'stroke-linecap': 'round' }, k);
  S('path', { d: 'M 30 -55 Q 70 -110 30 -125', stroke: '#e8d4b0', 'stroke-width': 16, fill: 'none', 'stroke-linecap': 'round' }, k);
  return g;
}
function figur(p, x, y, farbe, kopf, s = 1) { const g = S('g', { transform: `translate(${x},${y}) scale(${s})` }, p); S('rect', { x: -32, y: -10, width: 64, height: 110, rx: 30, fill: farbe }, g); S('circle', { cx: 0, cy: -44, r: 30, fill: kopf }, g); S('rect', { x: -30, y: -80, width: 60, height: 18, rx: 9, fill: '#2a2a30' }, g); return g; }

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
const NAH = [540, 1010, 1.0];
const KT = kam([[-3, 540, 1040, 0.92], [C_A1, 540, 1030, 1.08], [tB, 420, 900, 0.66], [C_B1, 540, 1010, 0.86], [tC, ...NAH], [C_C1, 540, 1000, 1.04], [C_C2, ...NAH],
  [tT0, 540, 1010, 0.98], [C_T1, 540, 1005, 1.0], [C_T2, 540, 1010, 0.98], [tD, ...NAH], [C_D1, 540, 1000, 1.05], [C_D2, 540, 1000, 0.96]]);
const KE = kam([[tE, 540, 1000, 1.0], [C_E1, 560, 1040, 1.1]]);
const KF = kam([[tF, 540, 1000, 0.95], [C_F1, 520, 1020, 1.04], [C_F2, 600, 960, 1.1]]);
const KG = kam([[tG, 540, 1000, 1.0], [C_G1, 540, 1020, 1.06], [C_G2, 560, 1000, 1.14]]);
const KH = kam([[tH, 540, 1000, 1.0], [C_H1, 560, 1020, 1.1]]);
const KI = kam([[tI, 540, 1000, 1.0], [C_I1, 540, 1020, 1.06], [C_I2, 540, 1000, 0.98]]);

async function build() {
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const { svg, defs } = buehne2d({});
  const Z = {};
  const neueWelt = (id, bg) => { const root = S('g', {}, svg); S('rect', { width: 1080, height: 1920, fill: bg }, root); const w = S('g', {}, root); Z[id] = { root, w }; return Z[id]; };

  // ===== T – Küche mit Plätzchenglas (Szenen A–D)
  const T = neueWelt('T', '#1a0f0a');
  const tw = T.w;
  S('rect', { x: -900, y: -800, width: 2900, height: 3600, fill: grad(defs, 'hT', [[0, '#3a2418'], [0.6, '#2a1810'], [1, '#160c08']]) }, tw);
  // Fenster mit Schnee
  const fen = S('g', {}, tw);
  S('rect', { x: -330, y: 300, width: 470, height: 560, rx: 20, fill: '#5a3a24' }, fen);
  S('rect', { x: -300, y: 330, width: 410, height: 500, rx: 10, fill: grad(defs, 'nacht', [[0, '#0e1a3a'], [1, '#2a3f6a']]) }, fen);
  const sn = schnee(fen, { n: 70, x0: -300, y0: 330, w: 410, h: 500, seed: 11, r: [2, 5] });
  S('ellipse', { cx: -95, cy: 830, rx: 230, ry: 40, fill: '#e8f0ff' }, fen);
  S('rect', { x: -95, y: 330, width: 12, height: 500, fill: '#5a3a24' }, fen); S('rect', { x: -300, y: 570, width: 410, height: 12, fill: '#5a3a24' }, fen);
  S('rect', { x: -350, y: 850, width: 510, height: 28, rx: 8, fill: '#6e4a2e' }, fen);
  const kette = lichter(tw, [[-500, 250], [-200, 280], [100, 300], [400, 300], [700, 290], [1000, 270], [1300, 250], [1600, 240]], 1);
  // Tisch, Kerze, Tannenzweig
  S('rect', { x: -900, y: 1300, width: 2900, height: 3000, fill: '#5a3420' }, tw); S('rect', { x: -900, y: 1300, width: 2900, height: 26, fill: '#7a4a2c' }, tw);
  const kerze = S('g', { transform: 'translate(930,1300)' }, tw);
  S('rect', { x: -40, y: -230, width: 80, height: 230, rx: 10, fill: '#c8322a' }, kerze); S('rect', { x: 10, y: -230, width: 30, height: 230, fill: '#000', opacity: 0.14 }, kerze);
  S('rect', { x: -3, y: -262, width: 6, height: 34, fill: '#2a1a10' }, kerze);
  const flamme = S('path', { d: 'M 0 -330 C 26 -290 22 -262 0 -258 C -22 -262 -26 -290 0 -330 Z', fill: '#ffd33d' }, kerze);
  const schein = S('circle', { cx: 0, cy: -290, r: 90, fill: '#ffd98a', opacity: 0.18 }, kerze);
  for (let i = 0; i < 7; i++) S('path', { d: `M ${-80 - i * 40} 1300 l -40 -70 l 30 6 l -30 -60 l 60 50 l -30 -4 l 50 78 Z`, fill: i % 2 ? '#2f6a3a' : '#3a7a44' }, tw);
  const GL = glas(tw, defs, { idp: 'gT' });
  const glT = glitzer(tw, { seed: 9 });

  // ===== E – deine Zahl: Zahlenstrahl 0–150
  const E = neueWelt('E', grad(defs, 'hE', [[0, '#04161c'], [1, '#0f4a5a']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, E.w);
  const stE = strahl(E.w, { v0: 0, v1: 150, schritt: 50, y: 1120 });
  const faE = fahne(E.w, F.gelb); tr(faE, stE.X(63), 1100);
  const duE = marker(E.w, '#ff5a7a');
  const hakE = S('path', { d: 'M -60 0 L -18 42 L 70 -50', stroke: '#3fd68a', 'stroke-width': 26, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, E.w);

  // ===== Fz – Viehmarkt 1907
  const Fz = neueWelt('Fz', grad(defs, 'hF', [[0, '#2a1a0a'], [1, '#7a4a1a']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, Fz.w);
  S('path', { d: 'M -200 1180 L 1300 1180 L 1300 2100 L -200 2100 Z', fill: '#4a2e14' }, Fz.w);
  for (let i = 0; i < 9; i++) S('rect', { x: -60 + i * 150, y: 960, width: 18, height: 230, fill: '#6e4a2a' }, Fz.w);
  S('rect', { x: -100, y: 1000, width: 1300, height: 16, fill: '#6e4a2a' }, Fz.w); S('rect', { x: -100, y: 1080, width: 1300, height: 16, fill: '#6e4a2a' }, Fz.w);
  const waage = S('g', {}, Fz.w);
  S('rect', { x: 230, y: 1140, width: 520, height: 40, rx: 10, fill: '#3a3f4a' }, waage); S('rect', { x: 230, y: 1170, width: 520, height: 14, fill: '#000', opacity: 0.2 }, waage);
  S('rect', { x: 808, y: 820, width: 22, height: 340, fill: '#3a3f4a' }, waage);
  S('circle', { cx: 819, cy: 800, r: 86, fill: '#f5f2e9' }, waage); S('circle', { cx: 819, cy: 800, r: 70, fill: '#e2dccb' }, waage);
  const nadel = S('rect', { x: -4, y: -62, width: 8, height: 66, rx: 4, fill: '#c8322a' }, waage);
  const oxF = ochse(Fz.w);
  const urne = S('g', {}, Fz.w); S('rect', { x: -90, y: -120, width: 180, height: 150, rx: 16, fill: '#2a4a8a' }, urne); S('rect', { x: -60, y: -126, width: 120, height: 14, rx: 7, fill: '#0c1a3a' }, urne);
  const menge = S('g', {}, Fz.w); { const r = mulberry32(5), FB = ['#3b7be0', '#c8322a', '#2fa06a', '#d9a43a', '#7a4ab0', '#e07a3b'], HK = ['#f0c8a0', '#d9a07a', '#a8704a', '#f5d6b8'];
    for (let row = 0; row < 3; row++) for (let i = 0; i < 9; i++) figur(menge, -40 + i * 130 + (row % 2) * 60 + r() * 20, 1560 + row * 120, FB[(i + row) % 6], HK[(i * 3 + row) % 4], 0.9 + row * 0.12); }
  const karten = S('g', {}, Fz.w), KA = []; { const r = mulberry32(8); for (let i = 0; i < 40; i++) KA.push({ c: S('rect', { x: -16, y: -11, width: 32, height: 22, rx: 3, fill: '#f5f2e9' }, karten), x0: r() * 1080, y0: 1300 + r() * 300, d: r() * 1.6, sp: (r() - 0.5) * 900 }); }

  // ===== G – Zahlenstrahl in Pfund
  const G = neueWelt('G', grad(defs, 'hG', [[0, '#0a1a0a'], [1, '#2a5a2a']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, G.w);
  const stG = strahl(G.w, { v0: 1000, v1: 1400, schritt: 100, y: 1040, x0: 180, x1: 900 });
  const linG = S('rect', { x: stG.X(1198) - 5, y: 790, width: 10, height: 250, fill: '#f5f2e9', opacity: 0.8 }, G.w);
  const oxG = S('g', {}, G.w); { const o = ochse(oxG); o.setAttribute('transform', 'translate(0,0) scale(0.42)'); }
  const punkte = S('g', {}, G.w), PU = []; { const r = mulberry32(21), FB = ['#ffd33d', '#f5f2e9', '#ff8a5a', '#8ad6ff'];
    // schematische Glockenkurve um 1.197 (Bild, keine Messwerte): Spalten zu 12 Pfund, Höhe nach Gauß, ein paar Ausreißer außen
    for (let v = 1017; v <= 1385; v += 12) { const d = (v - 1197) / 60, n = Math.max(Math.abs(d) > 2.6 ? (r() < 0.5 ? 1 : 0) : 0, Math.round(9 * Math.exp(-d * d / 2)));
      for (let h = 1; h <= n; h++) PU.push({ c: S('circle', { r: 11, fill: FB[(h + Math.round(v)) % 4] }, punkte), x: stG.X(v), d: r() * 1.2, h }); } }
  const mitG = marker(G.w, F.gelb);

  // ===== H – Notizbuch
  const H = neueWelt('H', grad(defs, 'hH', [[0, '#1a0a20'], [1, '#5a2a6a']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, H.w);
  const buch = S('g', {}, H.w);
  S('rect', { x: 120, y: 760, width: 840, height: 560, rx: 24, fill: '#3a1a14' }, buch);
  S('rect', { x: 140, y: 780, width: 390, height: 520, rx: 12, fill: '#f5ecd6' }, buch); S('rect', { x: 550, y: 780, width: 390, height: 520, rx: 12, fill: '#efe4c8' }, buch);
  S('rect', { x: 528, y: 780, width: 24, height: 520, fill: '#000', opacity: 0.12 }, buch);
  const ZE = []; for (let i = 0; i < 8; i++) { const y = 850 + i * 54, seite = i < 4 ? 0 : 1, yy = seite ? 850 + (i - 4) * 54 : y, x0 = seite ? 590 : 180;
    const d = `M ${x0} ${yy} c 20 -14 30 14 50 0 s 30 14 50 0 s 30 14 50 0 s 30 14 50 0 s 30 14 50 0 s 30 14 50 0`;
    const p = S('path', { d, stroke: '#2a3a6a', 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round', 'stroke-dasharray': '420', 'stroke-dashoffset': '420' }, buch); ZE.push(p); }
  // kleine Skizze: Ochse + Waage-Zahl im Buch (nur Ziffern)
  const sk = S('g', { transform: 'translate(745,1190) scale(0.28)' }, buch); ochse(sk);
  const feder = S('g', {}, H.w); S('path', { d: 'M 0 0 L 20 -30 C 60 -140 140 -200 200 -220 C 160 -150 110 -80 30 -20 Z', fill: '#f5f2e9' }, feder); S('path', { d: 'M 0 0 L 20 -30 L 30 -20 Z', fill: '#14171f' }, feder);

  // ===== I – Bitte (Marken-Blau)
  const I = neueWelt('I', F.marke);
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, I.w);
  const iw = S('g', { transform: 'translate(54,190) scale(0.9)' }, I.w); glas(iw, defs, { ringe: false, idp: 'gI' });
  const blasen = S('g', {}, I.w), BL = []; { const r = mulberry32(17); for (let i = 0; i < 9; i++) { const b = S('g', {}, blasen);
    S('rect', { x: -70, y: -46, width: 140, height: 92, rx: 30, fill: '#ffffff' }, b); S('path', { d: 'M -30 40 L -46 72 L 0 44 Z', fill: '#ffffff' }, b);
    [-34, 0, 34].forEach((dx) => S('circle', { cx: dx, cy: 0, r: 10, fill: F.marke }, b)); BL.push({ b, x: [130, 950, 180, 900, 120, 960, 220, 860, 540][i], d: i * 0.32 + r() * 0.1 }); } }

  const fab = fabrik(svg), fl = flut(svg);

  // ---------- Text (HTML)
  const ov = new Overlay(DATA, { chip: 'Mach den Test', folge: 15 });
  const hook = 'WIE VIELE<br><span class="y">PLÄTZCHEN?</span>';
  ov.block({ html: hook, top: 335, tIn: -1, tOut: tB - 0.1 });
  ov.block({ html: hook, top: 335, tIn: tA2 + 0.2, tOut: 99 });
  ov.block({ cls: 'hl s', top: 335, tIn: tB + 0.15, tOut: tC - 0.1, html: '1 GLAS<br><span class="y">5 SEKUNDEN</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tC + 0.15, tOut: tT0 - 0.1, html: 'DEIN <span class="y">TEST:</span><br>SCHÄTZ MAL!' });
  const bT = ov.block({ cls: 'uhr', top: 335, tIn: tT0, tOut: tT1 + 0.15, html: '<div class="l">WIE VIELE PLÄTZCHEN?</div><div class="v n">5</div><div class="bar"><i></i></div>' });
  const bD = ov.block({ cls: 'ro', top: 345, tIn: tT1 + 0.4, tOut: tE - 0.1, html: '<div class="l">IM GLAS</div><div class="v n">0</div><div class="z">PLÄTZCHEN</div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tE + 0.15, tOut: tF - 0.1, html: 'DANEBEN?<br><span class="y">GANZ NORMAL</span>' });
  const bF = ov.block({ cls: 'ro', top: 345, tIn: tF + 0.15, tOut: tG - 0.1, html: '<div class="l">VIEHMARKT · 1907</div><div class="v n">0</div><div class="z">SCHÄTZUNGEN ZUM OCHSEN</div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tG + 0.15, tOut: tPfund - 0.12, html: 'EINZELN <span class="y">DANEBEN</span>' });
  const stP = ov.stamp({ text: 'FAST EXAKT', kind: 'gelb', top: 360, tIn: tPfund, tOut: tH - 0.1, rot: -5 }); stP.el.style.fontSize = '96px'; stP.el.style.lineHeight = '96px';
  ov.block({ cls: 'ro', top: 345, tIn: tH + 0.15, tOut: tI - 0.1, html: '<div class="l">AUFGESCHRIEBEN VON</div><div class="v" style="font-size:118px;line-height:130px">GALTON</div><div class="z">NATURE · 1907</div>' });
  const bI = ov.block({ cls: 'wahl', top: 345, tIn: tI + 0.1, tOut: tJ - 0.08, html: '<div class="l">CREW, IN DIE KOMMENTARE:</div><div class="row"><b>EURE ZAHL?</b></div>' });
  ov.block({ top: 335, tIn: tJ + 0.2, tOut: tA2 - 0.1, html: 'MEHR <span class="y">FAKTEN</span>' });
  ov.block({ cls: 'hl xs', top: 478, tIn: tJ + 0.34, tOut: tA2 - 0.1, html: 'FRISCH AUS DER FABRIK' });
  const TX = { n: bT.el.querySelector('.n'), bar: bT.el.querySelector('.bar i'), nD: bD.el.querySelector('.n'), nF: bF.el.querySelector('.n'), kI: [...bI.el.querySelectorAll('b')] };

  const AN = {}, an = (n) => (AN[n] = anker2d(-500, -500));
  ov.tag({ html: '63', cls: 'yel', anchor: an('e63'), off: [0, -230], tIn: tE + 0.3, tOut: tF - 0.1 });
  ov.tag({ html: 'DU', cls: 'dark', anchor: an('du'), off: [0, -230], tIn: tZahl, tOut: tF - 0.1 });
  ov.tag({ html: 'OCHSE: 1.198 PFUND', cls: 'yel', anchor: an('ox'), off: [250, 10], tIn: tG + 0.3, tOut: tH - 0.1 });
  ov.tag({ html: 'Ø ALLER: 1.197', cls: 'dark', anchor: an('mit'), off: [-280, 0], tIn: tPfund + 0.1, tOut: tH - 0.1 });

  return { Z, kette, sn, flamme, schein, GL, glT, stE, faE, duE, hakE, nadel, oxF, urne, karten, KA, oxG, punkte, PU, mitG, stG, ZE, feder, BL,
    fab, fl, ov, TX, AN, sounds: SOUNDS };
}

function frame(t, c) {
  const sz = szene(t), w = welt(sz), tau = t >= tA2 ? t - DUR : t;
  for (const k in c.Z) c.Z[k].root.style.display = k === w ? '' : 'none';
  c.fab.g.style.display = sz === 'J' ? '' : 'none';
  const A = c.AN, put = (n, K, x, y) => { const p = schirm(K, x, y); A[n].x = p[0]; A[n].y = p[1]; };

  if (w === 'T') { const K = KT(tau); setzK(c.Z.T.w, K); const u = tau + 40;
    c.kette.update(u); c.sn.update(u);
    const fl = 1 + 0.06 * Math.sin(u * 9) + 0.04 * Math.sin(u * 13.7) + (sz === 'B' ? 0.15 * puls(t, tZeit, 0.5) : 0);
    c.flamme.setAttribute('transform', `scale(${(1 / fl).toFixed(3)},${fl.toFixed(3)})`); op(c.schein, 0.14 + 0.06 * Math.sin(u * 7));
    // Zählen: Plätzchen nacheinander markieren
    const n = sz === 'D' ? Math.round(clamp((t - tCnt0) / (tCnt1 - tCnt0)) * 63) : 0;
    c.GL.RI.forEach((r, i) => { if (i < n) { r.style.display = ''; const p = puls(t, t63, 0.4); r.setAttribute('stroke-width', (5 + 3 * p).toFixed(2)); } else r.style.display = 'none'; });
    c.glT.update(t, t63 + 0.03, 540, 1020, 1.1);
    c.TX.nD.textContent = String(n); }

  if (sz === 'E') { const K = KE(t); setzK(c.Z.E.w, K);
    const X = c.stE.X, ziel = t < tDaneben ? 118 : t < tGanz ? 28 : t < tNormal ? 104 : 38;
    const prev = t < tDaneben ? 140 : t < tGanz ? 118 : t < tNormal ? 28 : 104, t0 = t < tDaneben ? tZahl - 0.2 : t < tGanz ? tDaneben : t < tNormal ? tGanz : tNormal;
    const k = eio(pr(t, t0, 0.45)), v = lerp(prev, ziel, k), hop = 60 * Math.sin(Math.PI * k);
    tr(c.duE, X(v), 1090 - hop, eo3(pr(t, tZahl - 0.3, 0.3)) + 0.001, 0);
    tr(c.faE, X(63), 1100, back(pr(t, tE + 0.1, 0.4)) + 0.001, 3 * Math.sin(t * 3));
    tr(c.hakE, 860, 800, back(pr(t, tNormal, 0.4)) + 0.001, 0);
    put('e63', K, X(63), 1100); put('du', K, X(v), 1090 - hop); }

  if (sz === 'Fz') { const K = KF(t); setzK(c.Z.Fz.w, K);
    const ein = eio(pr(t, tF + 0.05, 0.8)), ox = lerp(-300, 470, ein);
    tr(c.oxF, ox, 975 + 4 * Math.sin(t * 6) * (1 - ein), 1, 0);
    const wn = eio(pr(t, tF + 0.6, 0.6)); c.nadel.setAttribute('transform', `translate(819,800) rotate(${lerp(-100, 70, wn) + 3 * Math.sin(t * 5) * wn})`);
    const ue = back(pr(t, t800 - 0.3, 0.4)); tr(c.urne, 150, 1180, ue + 0.001, 0);
    const kk = t - t800; c.karten.style.display = kk > 0 && kk < 3.2 ? '' : 'none';
    if (kk > 0) c.KA.forEach((q) => { const e = clamp((kk - q.d) / 1.0); if (e <= 0 || e >= 1) { q.c.style.display = 'none'; return; } q.c.style.display = '';
      const ex = eio(e); tr(q.c, lerp(q.x0, 150, ex) + 120 * Math.sin(e * 7 + q.d * 3) * (1 - e), lerp(q.y0 + 230, 1080, ex) - 260 * Math.sin(Math.PI * e), 1.4, q.sp * e); });
    const cnt = Math.round(800 * eio(clamp((t - t800) / 1.6))); c.TX.nF.textContent = String(cnt);
  }

  if (sz === 'G') { const K = KG(t); setzK(c.Z.G.w, K); const X = c.stG.X;
    tr(c.oxG, X(1198), 715, back(pr(t, tG + 0.05, 0.4)) * 1 + 0.001, 0);
    c.PU.forEach((q, i) => { const t0 = tEinz + q.d * 0.9 + (q.x < X(1120) || q.x > X(1280) ? 0.15 : 0), e = clamp((t - t0) / 0.45);
      if (e <= 0) { q.c.style.display = 'none'; return; } q.c.style.display = ''; const y = 1012 - (q.h - 1) * 24; tr(q.c, q.x, lerp(560, y, e * e), 1, 0); });
    const m = eio(pr(t, tDurch, Math.max(0.3, tPfund - tDurch))), mx = lerp(X(1020), X(1197), m);
    tr(c.mitG, mx, 1140, 0.8 * eo3(pr(t, tDurch - 0.2, 0.3)) + 0.001, 180);
    put('ox', K, X(1198), 715); put('mit', K, mx, 1207); }

  if (sz === 'H') { const K = KH(t); setzK(c.Z.H.w, K);
    let fx = 180, fy = 850;
    c.ZE.forEach((p, i) => { const t0 = tAuf + i * 0.33, e = clamp((t - t0) / 0.33); p.setAttribute('stroke-dashoffset', (420 * (1 - e)).toFixed(1)); if (e > 0 && e < 1) { const seite = i < 4 ? 0 : 1; fx = (seite ? 590 : 180) + 300 * e; fy = 850 + (i % 4) * 54; } else if (e >= 1) { const seite = i < 4 ? 0 : 1; fx = (seite ? 590 : 180) + 300; fy = 850 + (i % 4) * 54; } });
    tr(c.feder, fx, fy + 4 * Math.sin(t * 20), 1, 0); }

  if (sz === 'I') { const K = KI(t); setzK(c.Z.I.w, K);
    c.BL.forEach((q) => { const k = ((t - tI - q.d) / 2.6); if (k <= 0) { q.b.style.display = 'none'; return; } const kk = k % 1; q.b.style.display = '';
      tr(q.b, q.x, lerp(1250, 620, kk), 0.6 + 0.3 * eo3(clamp(kk * 4)), 4 * Math.sin(t * 2 + q.d)); q.b.setAttribute('opacity', (Math.min(1, kk * 6) * (1 - kk)).toFixed(3)); });
    c.TX.kI.forEach((b) => { const p = puls(t, tSchaetz, 0.35) + puls(t, tZus, 0.35); b.style.transform = `scale(${(1 + 0.1 * p).toFixed(4)})`; }); }

  if (sz === 'J') c.fab.update(t);

  const rest = clamp(tT1 - t, 0, 5); c.TX.n.textContent = String(Math.max(1, Math.ceil(rest - 1e-6)));
  c.TX.bar.style.transform = `scaleX(${(rest / 5).toFixed(4)})`;

  let fk = 0, ff = FLUTEN[0]; for (const f of FLUTEN) { const k = (t - (f[0] - 0.2)) / 0.4; if (k > 0 && k < 1) { fk = k; ff = f; } }
  c.fl(fk, ff[1], ff[2]);
  c.ov.update(t, null, KAM2D);
}

boot({ DUR, build, frame });
