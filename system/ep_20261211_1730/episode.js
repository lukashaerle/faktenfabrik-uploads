// EPISODE (STIL FLACH, Vorproduktion für 11.12.2026 17:30) – Mythos oder Fakt? #16: „Über Nacht laden killt deinen Akku.“ → HALB WAHR (Auflösung erst am Ende).
// Quellen: Battery University BU-808 „How to Prolong Lithium-based Batteries“: Ladegerät stoppt bei voll, über Nacht laden gilt als sicher;
//          Akku soll nicht lange an der Ladeschlussspannung bleiben; am schlimmsten ist voll geladen + erhöhte Temperatur.
//          Apple „Laufzeit und Lebensdauer der Batterie verlängern“: über 35 °C Umgebungstemperatur kann die Kapazität dauerhaft leiden;
//          Laden bei hohen Temperaturen kann sie noch weiter schädigen.
// PLAN (eine Handlung pro Absatz, Bewegung startet auf dem Wort):
//  1 Hook    · Schlafzimmer bei Nacht: Handy auf dem Nachttisch am Kabel, Akku-Anzeige lädt, Mond im Fenster; „Mythos“ → Fahrt aufs Handy.
//  2 Frage   · Türkis: Handy dreht sich, Kacheln MYTHOS? / FAKT?.
//  3 Weihn.  · Dunkelrot: Geschenk springt auf, Konfetti (Wow), Handy steigt heraus; „acht“: Uhr dreht 8 Stunden; „Kabel“: Stecker fährt ein, Funke.
//  4 Dafür   · Grün: großer Akku lädt 0 → 100 %, Zähler; „stoppt“: Blitz wird grau, Funken.
//  5 Dagegen · Orange: voller Akku, Hitzewellen + Glut steigen auf; „altert“: graue Verlust-Zone wächst; „Labortests“: Kolben blubbert.
//  6 35 Grad · Tiefrot: Thermometer steigt auf 35 °C; „dauerhaft“: Akku-Kapazität schrumpft (ohne Zahl).
//  7 Bitte   · Marken-Blau: Handy am Kabel, Kacheln MYTHOS / FAKT für die Kommentare.
//  8 Urteil  · Stempel HALB WAHR (whoosh+thud); „sicher“: grüner Haken am Kabel; „Hitze“: Thermometer + Flammen-Glut, rotes Kreuz.
//  9 Tipp    · Bett: Handy glüht unter der Decke; „Optimiertes“: Schalter springt auf Grün; „nicht“: Handy rutscht raus auf den Nachttisch.
// 10 Ende    · Fabrik-Abspann „Mehr Fakten frisch aus der Fabrik“, „Also“ → zurück ins Startbild (Loop).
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
const tMy1 = wt('Mythos'), tHandy = wt('Handy'), tAcht = wt('acht'), tKabel = wt('Kabel'), tHundert = wt('hundert'), tStoppt = wt('stoppt');
const tVoll = wt('Voll'), tWarm = wt('warm'), tAltert = wt('altert'), tLabor = wt('Labortests'), tFuenf = wt('fünfunddreißig'), tDauer = wt('dauerhaft');
const tApple = wt('Apple'), tMy2 = wt('Mythos', 1), tFakt2 = wt('Fakt', 1), tAnt = wt('Antwort'), tHalb = wt('Halb'), tSicher = wt('sicher');
const tLaden2 = wt('Laden', 1), tHitze = wt('Hitze'), tOpt = wt('Optimiertes'), tNicht = wt('nicht'), tBett = wt('Bettdecke');
const szene = (t) => (t < tB ? 'A' : t < tC ? 'B' : t < tD ? 'C' : t < tE ? 'D' : t < tF ? 'E' : t < tG ? 'F' : t < tH ? 'G' : t < tI ? 'H' : t < tJ ? 'I' : t < tA2 ? 'J' : 'A');
const FLUTEN = [[tB, '#1d6b74', F.gelb], [tC, '#7a1a2c', F.gelb], [tD, '#14583f', '#ffe9a8'], [tE, '#c2591f', F.gelb], [tF, '#7a1420', '#ffffff'],
  [tG, F.marke, F.gelb], [tH, '#3a2a08', F.gelb], [tI, '#2a1a5a', '#ffffff'], [tJ, F.gelb, F.tinte], [tA2, '#141a3a', F.gelb]];

// Schnitte (neue Einstellung)
const C_A0 = 1.25, C_A = tMy1 - 0.02, C_C1 = tAcht - 0.08, C_C2 = tKabel - 0.35, C_D1 = tHundert - 0.08, C_D2 = tStoppt - 0.05;
const C_E1 = tVoll - 0.05, C_E2 = tAltert - 0.05, C_E3 = tLabor - 0.1, C_F1 = tDauer - 0.08, C_F2 = tApple - 0.5;
const C_G = tMy2 - 0.05, C_H0 = tHalb - 0.3, C_H1 = tLaden2 - 0.05, C_H2 = tHitze - 0.05, C_I1 = tNicht - 0.05;
window.__ffSchnitte = [C_A0, C_A, tB, tC, C_C1, C_C2, tD, C_D1, C_D2, tE, C_E1, C_E2, C_E3, tF, C_F1, C_F2, tG, C_G, tH, C_H0, C_H1, C_H2, tI, C_I1, tJ, tA2];

// ---------- Töne
const SOUNDS = [], ton = (t, art, g = 0.6) => SOUNDS.push([+t.toFixed(3), art, g]);
ton(0.3, 'pop', 0.4); ton(C_A0, 'swipe', 0.35); ton(C_A, 'whoosh', 0.4);
FLUTEN.forEach(([t]) => ton(t - 0.12, 'whoosh', 0.55));
ton(tB + 0.12, 'swipe', 0.45); ton(tB + 0.2, 'pop', 0.5); ton(tB + 0.35, 'pop', 0.5);
ton(tHandy, 'hit', 0.4); ton(tHandy + 0.1, 'ding', 0.5);
for (let i = 0; i < 8; i++) ton(tAcht + i * 0.13, 'tick', 0.45); ton(tAcht + 1.1, 'ding', 0.45);
ton(tKabel + 0.15, 'pop', 0.55);
ton(tD + 0.15, 'swipe', 0.45); for (let i = 0; i < 8; i++) ton(tD + 0.4 + i * 0.22, 'tick', 0.4); ton(tHundert + 0.3, 'ding', 0.55); ton(tStoppt, 'pop', 0.55);
ton(tVoll, 'pop', 0.5); ton(tWarm, 'whoosh', 0.35); ton(tAltert + 0.1, 'swipe', 0.45); ton(tLabor, 'pop', 0.5);
for (let i = 0; i < 6; i++) ton(tFuenf - 0.2 + i * 0.13, 'tick', 0.45); ton(tFuenf + 0.75, 'hit', 0.4); ton(tDauer + 0.1, 'swipe', 0.45); ton(tApple, 'pop', 0.45);
ton(tG + 0.3, 'pop', 0.5); ton(tMy2, 'pop', 0.55); ton(tFakt2, 'pop', 0.55);
ton(tAnt, 'tick', 0.4); ton(tHalb - 0.2, 'whoosh', 0.55); ton(tHalb + 0.1, 'thud', 0.9);
ton(tSicher, 'ding', 0.55); ton(tHitze, 'hit', 0.4); ton(tHitze + 0.4, 'swipe', 0.5);
ton(tOpt + 0.1, 'pop', 0.5); ton(tOpt + 0.75, 'ding', 0.5); ton(tNicht + 0.1, 'swipe', 0.5); ton(tBett + 0.3, 'pop', 0.45);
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
const BLITZ = 'M 14 -46 L -22 6 L 2 6 L -10 46 L 26 -8 L 2 -8 Z';
const levelFarbe = (v) => (v < 0.2 ? F.rot : v < 0.45 ? F.gelb : '#3fe08f');

// ---------- Gegenstände (flach gezeichnet, zwei Töne pro Fläche, keine Umrisse)
// Smartphone hochkant, Ursprung = Mitte. 240 × 470. set(x, y, s, rot, stand 0..1, laedt 0..1, glut 0..1)
function handy(p, defs, id) {
  const g = S('g', {}, p);
  S('ellipse', { cx: 8, cy: 250, rx: 130, ry: 16, fill: '#000', opacity: 0.25 }, g);
  const glut = S('rect', { x: -150, y: -265, width: 300, height: 530, rx: 70, fill: F.rot, opacity: 0 }, g);
  S('rect', { x: -120, y: -235, width: 240, height: 470, rx: 40, fill: '#1c212b' }, g);
  S('rect', { x: 40, y: -235, width: 80, height: 470, rx: 40, fill: '#151920' }, g);
  S('rect', { x: -106, y: -220, width: 212, height: 440, rx: 30, fill: grad(defs, 'hs' + id, [[0, '#2b3a6e'], [1, '#121a38']]) }, g);
  S('rect', { x: -26, y: -210, width: 52, height: 12, rx: 6, fill: '#0b0d12' }, g);
  // Akku-Anzeige auf dem Schirm
  S('rect', { x: -62, y: -70, width: 124, height: 60, rx: 12, fill: 'none', stroke: '#f5f2e9', 'stroke-width': 7 }, g);
  S('rect', { x: 64, y: -50, width: 10, height: 20, rx: 3, fill: '#f5f2e9' }, g);
  const fill = S('rect', { x: -54, y: -62, width: 0, height: 44, rx: 6, fill: '#3fe08f' }, g);
  const blitz = S('path', { d: BLITZ, fill: F.gelb, transform: 'translate(0,60) scale(0.9)' }, g);
  const zeile = []; for (let i = 0; i < 3; i++) zeile.push(S('rect', { x: -70, y: 120 + i * 26, width: 140 - i * 30, height: 10, rx: 5, fill: '#ffffff', opacity: 0.12 }, g));
  S('rect', { x: -92, y: -205, width: 12, height: 160, rx: 6, fill: '#ffffff', opacity: 0.08 }, g);
  return { g, set(x, y, s, rot, stand, laedt = 0, gl = 0) {
    tr(g, x, y, s, rot); fill.setAttribute('width', (108 * clamp(stand)).toFixed(1)); fill.setAttribute('fill', levelFarbe(stand));
    op(blitz, laedt); op(glut, gl * 0.55); } };
}
// Nachttisch, Ursprung = Mitte Oberkante
function nachttisch(p, farbe = '#5a3a28', farbe2 = '#3e2618') {
  const g = S('g', {}, p);
  S('rect', { x: -260, y: 0, width: 520, height: 34, rx: 10, fill: farbe }, g);
  S('rect', { x: -235, y: 34, width: 470, height: 380, fill: farbe2 }, g);
  S('rect', { x: -205, y: 80, width: 410, height: 120, rx: 10, fill: farbe }, g); S('rect', { x: -30, y: 128, width: 60, height: 16, rx: 8, fill: '#c9a46a' }, g);
  S('rect', { x: -205, y: 230, width: 410, height: 120, rx: 10, fill: farbe }, g); S('rect', { x: -30, y: 278, width: 60, height: 16, rx: 8, fill: '#c9a46a' }, g);
  return g;
}
// Steckdose, Ursprung Mitte
function dose(p) { const g = S('g', {}, p); S('rect', { x: -60, y: -60, width: 120, height: 120, rx: 22, fill: '#e9e3d4' }, g); S('circle', { r: 42, fill: '#cfc8b6' }, g);
  S('circle', { cx: -16, r: 7, fill: '#3a3f4a' }, g); S('circle', { cx: 16, r: 7, fill: '#3a3f4a' }, g); return g; }
// Kabel als Pfad zwischen zwei Punkten (durchhängend)
function kabel(p, farbe = '#f5f2e9') { const k = S('path', { fill: 'none', stroke: farbe, 'stroke-width': 12, 'stroke-linecap': 'round' }, p);
  return (x1, y1, x2, y2, durch = 120, o = 1) => { k.setAttribute('d', `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${x1.toFixed(1)} ${(y1 + durch).toFixed(1)} ${x2.toFixed(1)} ${(y2 + durch).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`); op(k, o); }; }
// Fenster mit Mond und Sternen
function fenster(p, x, y, w, h, seed = 2) {
  const g = S('g', {}, p);
  S('rect', { x: x - 18, y: y - 18, width: w + 36, height: h + 36, rx: 10, fill: '#2a1e3e' }, g);
  S('rect', { x, y, width: w, height: h, fill: '#0b1230' }, g);
  S('circle', { cx: x + w * 0.68, cy: y + h * 0.3, r: 70, fill: '#ffe9a8', opacity: 0.12 }, g);
  S('path', { d: `M ${x + w * 0.68 - 10} ${y + h * 0.3 - 46} A 46 46 0 1 0 ${x + w * 0.68 + 36} ${y + h * 0.3 + 18} A 38 38 0 1 1 ${x + w * 0.68 - 10} ${y + h * 0.3 - 46} Z`, fill: '#ffe9a8' }, g);
  const r = mulberry32(seed), ST = []; for (let i = 0; i < 9; i++) ST.push({ c: S('circle', { cx: x + 20 + r() * (w - 40), cy: y + 20 + r() * (h - 40), r: 3 + r() * 3, fill: '#ffffff' }, g), ph: r() * 6 });
  S('rect', { x: x + w / 2 - 6, y, width: 12, height: h, fill: '#2a1e3e' }, g); S('rect', { x, y: y + h / 2 - 6, width: w, height: 12, fill: '#2a1e3e' }, g);
  return { g, update(t) { ST.forEach((q) => op(q.c, 0.4 + 0.5 * (0.5 + 0.5 * Math.sin(t * 2.4 + q.ph)))); } };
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
// Großer Akku, Ursprung Mitte, 460 × 230. set(x, y, s, stand 0..1, verlust 0..1)
function akkuGross(p, defs, id) {
  const g = S('g', {}, p), L = 400;
  S('ellipse', { cx: 10, cy: 160, rx: 250, ry: 22, fill: '#000', opacity: 0.22 }, g);
  S('rect', { x: -230, y: -115, width: 460, height: 230, rx: 36, fill: '#0b0d12', opacity: 0.65 }, g);
  S('rect', { x: -230, y: -115, width: 460, height: 230, rx: 36, fill: 'none', stroke: '#f5f2e9', 'stroke-width': 16 }, g);
  S('rect', { x: 236, y: -44, width: 34, height: 88, rx: 10, fill: '#f5f2e9' }, g);
  const fill = S('rect', { x: -200, y: -85, width: 0, height: 170, rx: 20, fill: '#3fe08f' }, g);
  const glanz = S('rect', { x: -200, y: -85, width: 0, height: 40, rx: 20, fill: '#ffffff', opacity: 0.18 }, g);
  const pat = S('pattern', { id: 'ver' + id, width: 30, height: 30, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, defs);
  S('rect', { width: 30, height: 30, fill: '#3a3f4a' }, pat); S('rect', { width: 12, height: 30, fill: '#5a2a2a' }, pat);
  const ver = S('rect', { y: -85, height: 170, rx: 20, fill: `url(#ver${id})` }, g);
  return { g, set(x, y, s, stand, verlust = 0) {
    tr(g, x, y, s, 0); const cap = 1 - 0.32 * clamp(verlust), w = L * clamp(stand) * cap;
    fill.setAttribute('width', w.toFixed(1)); glanz.setAttribute('width', w.toFixed(1)); fill.setAttribute('fill', levelFarbe(stand));
    const vx = -200 + L * cap; ver.setAttribute('x', vx.toFixed(1)); ver.setAttribute('width', (L * (1 - cap)).toFixed(1)); op(ver, verlust > 0.01 ? 1 : 0); } };
}
// Großer Blitz (Ladesymbol), Ursprung Mitte
function blitzGross(p) { const g = S('g', {}, p); const glow = S('circle', { r: 120, fill: F.gelb, opacity: 0.18 }, g); const b = S('path', { d: BLITZ, fill: F.gelb, transform: 'scale(2.4)' }, g);
  return { g, set(x, y, s, an) { tr(g, x, y, s, 0); b.setAttribute('fill', an > 0.5 ? F.gelb : '#6b7180'); op(glow, an * (0.6 + 0.4 * Math.sin(x + y))); } }; }
// Thermometer, Ursprung = Mitte der Kugel. Höhe ~620. set(x, y, s, wert 0..1)
function thermo(p) {
  const g = S('g', {}, p);
  S('rect', { x: -56, y: -600, width: 112, height: 620, rx: 56, fill: '#e9e3d4' }, g); S('circle', { r: 96, fill: '#e9e3d4' }, g);
  S('rect', { x: -32, y: -576, width: 64, height: 590, rx: 32, fill: '#cfc8b6' }, g);
  for (let i = 0; i < 9; i++) S('rect', { x: 18, y: -520 + i * 58, width: i % 2 ? 22 : 36, height: 8, rx: 4, fill: '#8a8270' }, g);
  const saeule = S('rect', { x: -22, width: 44, rx: 22, fill: F.rot }, g); S('circle', { r: 72, fill: F.rot }, g);
  S('rect', { x: -44, y: -560, width: 12, height: 520, rx: 6, fill: '#ffffff', opacity: 0.4 }, g);
  return { g, set(x, y, s, v) { tr(g, x, y, s, 0); const h = lerp(60, 560, clamp(v)); saeule.setAttribute('y', (-h).toFixed(1)); saeule.setAttribute('height', (h + 10).toFixed(1)); } };
}
// Hitzewellen + aufsteigende Glut. update(t, x, y, s, k)
function hitze(p, { seed = 5, breite = 420, hoehe = 520 } = {}) {
  const r = mulberry32(seed), g = S('g', {}, p), W = [], G = [];
  for (let i = 0; i < 4; i++) W.push({ el: S('path', { fill: 'none', stroke: '#ffb36b', 'stroke-width': 10, 'stroke-linecap': 'round' }, g), dx: (i - 1.5) * breite / 4, ph: r() * 6 });
  for (let i = 0; i < 22; i++) G.push({ c: S('circle', { fill: i % 3 ? '#ff8a2e' : F.gelb }, g), dx: (r() - 0.5) * breite, ph: r(), v: 0.35 + r() * 0.35, rr: 4 + r() * 7 });
  return { g, update(t, x, y, s = 1, k = 1) {
    if (k <= 0.01) { g.style.display = 'none'; return; } g.style.display = '';
    W.forEach((w, i) => { const ph = mod(t * 0.6 + i * 0.25, 1), y0 = y - ph * hoehe * 0.5 * s; let d = '';
      for (let j = 0; j <= 8; j++) { const yy = y0 - j * 22 * s, xx = x + w.dx * s + Math.sin(j * 0.9 + t * 4 + w.ph) * 16 * s; d += (j ? ' L ' : 'M ') + xx.toFixed(1) + ' ' + yy.toFixed(1); }
      w.el.setAttribute('d', d); op(w.el, k * Math.sin(ph * Math.PI) * 0.7); });
    G.forEach((q) => { const ph = mod(t * q.v + q.ph, 1); q.c.setAttribute('cx', (x + q.dx * s + Math.sin(ph * 8 + q.ph * 6) * 14 * s).toFixed(1)); q.c.setAttribute('cy', (y - ph * hoehe * s).toFixed(1));
      q.c.setAttribute('r', (q.rr * (1 - ph * 0.6) * s).toFixed(1)); op(q.c, k * Math.sin(ph * Math.PI)); }); } };
}
// Geschenk, Ursprung = Mitte Unterkante. set(x, y, s, auf 0..1)
function geschenk(p) {
  const g = S('g', {}, p);
  S('ellipse', { cx: 6, cy: 6, rx: 190, ry: 20, fill: '#000', opacity: 0.25 }, g);
  S('rect', { x: -160, y: -250, width: 320, height: 250, rx: 10, fill: '#2fa86a' }, g); S('rect', { x: 40, y: -250, width: 120, height: 250, fill: '#23854f' }, g);
  S('rect', { x: -26, y: -250, width: 52, height: 250, fill: F.gelb }, g);
  const deckel = S('g', {}, g);
  S('rect', { x: -180, y: -60, width: 360, height: 70, rx: 12, fill: '#36bb77' }, deckel); S('rect', { x: -30, y: -60, width: 60, height: 70, fill: F.gelb }, deckel);
  S('path', { d: 'M 0 -60 C -60 -150 -150 -110 -90 -60 Z', fill: F.gelb }, deckel); S('path', { d: 'M 0 -60 C 60 -150 150 -110 90 -60 Z', fill: '#e8b820' }, deckel);
  return { g, set(x, y, s, auf) { tr(g, x, y, s, 0); const a = eo3(clamp(auf)); deckel.setAttribute('transform', `translate(${(140 * a).toFixed(1)},${(-250 - 260 * a + 200 * a * a).toFixed(1)}) rotate(${(38 * a).toFixed(1)})`); } };
}
// Konfetti-Burst. update(t, t0, x, y, s)
function konfetti(p, { n = 30, seed = 8 } = {}) {
  const r = mulberry32(seed), g = S('g', {}, p), FB = [F.gelb, F.rot, '#3fe08f', '#5ab8ff', '#ffffff'], P = [];
  for (let i = 0; i < n; i++) P.push({ e: S('rect', { x: -7, y: -12, width: 14, height: 24, rx: 3, fill: FB[i % 5] }, g), a: -Math.PI / 2 + (r() - 0.5) * 2.4, v: 380 + r() * 420, w: r() * 720 });
  return { g, update(t, t0, x, y, s = 1, d = 1.5) {
    const k = (t - t0) / d; if (k <= 0 || k >= 1) { g.style.display = 'none'; return; } g.style.display = '';
    for (const q of P) { const e = eo3(Math.min(1, k * 1.6)); const px = x + Math.cos(q.a) * q.v * e * s, py = y + Math.sin(q.a) * q.v * e * s + 520 * k * k * s;
      q.e.setAttribute('transform', `translate(${px.toFixed(1)},${py.toFixed(1)}) rotate(${(q.w * k).toFixed(1)}) scale(${s.toFixed(3)})`); q.e.setAttribute('opacity', (1 - k * k).toFixed(3)); } } };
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
// Laborkolben mit Blasen, Ursprung = Mitte Unterkante
function kolben(p) {
  const g = S('g', {}, p);
  S('ellipse', { cx: 4, cy: 4, rx: 120, ry: 14, fill: '#000', opacity: 0.25 }, g);
  S('path', { d: 'M -34 -260 L 34 -260 L 34 -170 L 120 -10 Q 126 0 112 0 L -112 0 Q -126 0 -120 -10 L -34 -170 Z', fill: '#dff4ff', 'fill-opacity': 0.25 }, g);
  S('path', { d: 'M -78 -80 L 78 -80 L 120 -10 Q 126 0 112 0 L -112 0 Q -126 0 -120 -10 Z', fill: '#5ab8ff' }, g);
  S('path', { d: 'M 20 -80 L 78 -80 L 120 -10 Q 126 0 112 0 L 30 0 Z', fill: '#3a8ad8', opacity: 0.6 }, g);
  S('rect', { x: -44, y: -276, width: 88, height: 22, rx: 8, fill: '#dff4ff', opacity: 0.6 }, g);
  const B = []; for (let i = 0; i < 8; i++) B.push(S('circle', { fill: '#dff4ff' }, g));
  return { g, update(t) { B.forEach((b, i) => { const ph = mod(t * 0.9 + i / 8, 1); b.setAttribute('cx', (-60 + (i * 37) % 120 + Math.sin(ph * 7 + i) * 6).toFixed(1)); b.setAttribute('cy', (-10 - ph * 240).toFixed(1));
    b.setAttribute('r', (5 + ph * 8).toFixed(1)); op(b, (ph < 0.3 ? 1 : 1 - (ph - 0.3) / 0.7) * 0.85); }); } };
}
// Kreuz (rote Striche, zeichnen sich mit k)
function kreuz(p, r = 90) {
  const g = S('g', { stroke: F.rot, 'stroke-width': 22, 'stroke-linecap': 'round' }, p), a = S('line', {}, g), b = S('line', {}, g);
  const L = (l, x1, y1, x2, y2, o) => { l.setAttribute('x1', x1); l.setAttribute('y1', y1); l.setAttribute('x2', x2.toFixed(1)); l.setAttribute('y2', y2.toFixed(1)); l.setAttribute('opacity', o); };
  return (x, y, k) => { tr(g, x, y, 1, 0); const u = clamp(k * 2), v = clamp(k * 2 - 1); L(a, -r, -r, -r + 2 * r * u, -r + 2 * r * u, u > 0 ? 1 : 0); L(b, r, -r, r - 2 * r * v, -r + 2 * r * v, v > 0 ? 1 : 0); };
}
// Haken (grün, zeichnet sich mit k)
function haken(p, r = 110) {
  const g = S('g', {}, p), bg = S('circle', { r: r * 1.25, fill: F.gruen }, g), l = S('path', { d: `M ${-r * 0.55} 0 L ${-r * 0.12} ${r * 0.45} L ${r * 0.6} ${-r * 0.4}`, fill: 'none', stroke: '#ffffff', 'stroke-width': 26, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
  const len = r * 1.95; l.setAttribute('stroke-dasharray', len.toFixed(1));
  return (x, y, k) => { const a = back(clamp(k * 1.6)); tr(g, x, y, Math.max(0.001, clamp(a, 0, 1.2)), 0); op(g, k > 0.01 ? 1 : 0); l.setAttribute('stroke-dashoffset', (len * (1 - clamp(k * 1.6 - 0.4))).toFixed(1)); };
}
// Schalter, Ursprung Mitte. set(x, y, s, an 0..1)
function schalter(p) {
  const g = S('g', {}, p), bahn = S('rect', { x: -130, y: -62, width: 260, height: 124, rx: 62, fill: '#3a3f4a' }, g), knopf = S('circle', { r: 50, fill: '#f5f2e9' }, g);
  return { g, set(x, y, s, an) { tr(g, x, y, s, 0); const k = eio(clamp(an)); knopf.setAttribute('cx', lerp(-66, 66, k).toFixed(1)); bahn.setAttribute('fill', k > 0.5 ? F.gruen : '#3a3f4a'); } };
}
// Bett mit Decke, Ursprung = Mitte Matratze oben
function bett(p) {
  const g = S('g', {}, p);
  S('rect', { x: -380, y: -230, width: 40, height: 400, rx: 14, fill: '#5a3420' }, g); S('rect', { x: 340, y: -60, width: 40, height: 230, rx: 14, fill: '#5a3420' }, g);
  S('rect', { x: -350, y: 0, width: 700, height: 90, rx: 18, fill: '#7a4a2a' }, g); S('rect', { x: -350, y: -30, width: 700, height: 40, rx: 14, fill: '#e9e3d4' }, g);
  S('rect', { x: -320, y: -100, width: 170, height: 80, rx: 30, fill: '#f5f2e9' }, g);
  return g;
}
function decke(p) { const g = S('g', {}, p);
  S('path', { d: 'M -130 -20 C -120 -90 -20 -140 60 -150 C 150 -160 250 -120 340 -60 L 350 40 L -140 40 Z', fill: '#3b6be0' }, g);
  S('path', { d: 'M 60 -150 C 150 -160 250 -120 340 -60 L 350 40 L 120 40 Z', fill: '#2f57b8' }, g); return g; }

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
const KA = kam([[-3, 540, 1000, 1], [C_A0, 580, 1010, 1.07], [C_A, 560, 1010, 1.28]]);
const KB = kam([[tB, 540, 1060, 1.0]]);
const KC = kam([[tC, 320, 1060, 1.15], [C_C1, 780, 960, 1.3], [C_C2, 470, 1060, 1.05]]);
const KD = kam([[tD, 540, 1060, 1.0], [C_D1, 540, 1080, 1.2], [C_D2, 540, 960, 1.15]]);
const KE = kam([[tE, 540, 1060, 1.0], [C_E1, 600, 1100, 1.25], [C_E2, 540, 1080, 1.05], [C_E3, 700, 1100, 1.25]]);
const KF = kam([[tF, 330, 1000, 1.25], [C_F1, 760, 1080, 1.3], [C_F2, 540, 1060, 1.0]]);
const KG = kam([[tG, 540, 1060, 1.12], [C_G, 540, 1040, 1.0]]);
const KH = kam([[tH, 540, 1060, 1.0], [C_H0, 540, 1040, 1.1], [C_H1, 540, 1060, 1.0], [C_H2, 540, 1060, 1.1]]);
const KI = kam([[tI, 420, 1080, 1.1], [C_I1, 600, 1080, 1.0]]);

async function build() {
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const { svg, defs } = buehne2d({});
  const Z = {};
  const welt = (id, bg) => { const root = S('g', {}, svg); S('rect', { width: 1080, height: 1920, fill: bg }, root); const w = S('g', {}, root); Z[id] = { root, w }; return Z[id]; };
  const boden = (w, farbe, kante, y = 1250) => { S('rect', { x: -600, y, width: 2300, height: 900, fill: farbe }, w); S('rect', { x: -600, y, width: 2300, height: 14, fill: kante }, w); };

  // A – Schlafzimmer bei Nacht
  const A = welt('A', grad(defs, 'hA', [[0, '#0d0f2a'], [0.6, '#1e1a48'], [1, '#2e2058']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, A.w);
  const feA = fenster(A.w, 90, 760, 250, 300, 3);
  boden(A.w, '#1a1430', '#2a2048', 1500);
  const ntA = nachttisch(A.w); tr(ntA, 560, 1270, 1, 0);
  const doA = dose(A.w); tr(doA, 900, 1150, 0.8, 0);
  const kaA = kabel(A.w), haA = handy(A.w, defs, 'A');
  S('circle', { cx: 560, cy: 1050, r: 330, fill: '#7f9cff', opacity: 0.06 }, A.w);

  // B – Frage
  const B = welt('B', grad(defs, 'hB', [[0, '#0b2a33'], [1, '#1d6b74']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, B.w);
  const ringB = S('circle', { cx: 540, cy: 1080, r: 360, fill: '#7ff0e6', opacity: 0.08 }, B.w);
  const haB = handy(B.w, defs, 'B');

  // C – Weihnachten
  const C = welt('C', grad(defs, 'hC', [[0, '#1e0710'], [0.6, '#4a0f1e'], [1, '#7a1a2c']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, C.w);
  S('path', { d: 'M 880 1250 L 990 860 L 1100 1250 Z', fill: '#0f3a2a' }, C.w); S('path', { d: 'M 910 1080 L 990 780 L 1070 1080 Z', fill: '#155238' }, C.w);
  boden(C.w, '#2a0c14', '#4a1a26');
  const doC = dose(C.w); tr(doC, 560, 1190, 0.8, 0);
  const kaC = kabel(C.w);
  const geC = geschenk(C.w), haC = handy(C.w, defs, 'C'), koC = konfetti(C.w, { seed: 9 });
  const uhC = uhr(C.w, 150), fuC = funken(C.w, { seed: 7 });

  // D – Dafür: bei 100 % stoppt die Ladung
  const D = welt('D', grad(defs, 'hD', [[0, '#061a14'], [1, '#14583f']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, D.w);
  S('circle', { cx: 540, cy: 1080, r: 380, fill: '#5cf2b8', opacity: 0.06 }, D.w);
  const akD = akkuGross(D.w, defs, 'D'), blD = blitzGross(D.w), fuD = funken(D.w, { seed: 11, farben: ['#3fe08f', '#ffffff', F.gelb], n: 18 });

  // E – Dagegen: voll + warm
  const E = welt('E', grad(defs, 'hE', [[0, '#2a1006'], [0.6, '#6b2a0e'], [1, '#c2591f']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, E.w);
  boden(E.w, '#3a1a0a', '#5a2a12', 1300);
  const hiE = hitze(E.w, { seed: 6, breite: 520, hoehe: 640 }), akE = akkuGross(E.w, defs, 'E'), koE = kolben(E.w);

  // F – 35 Grad
  const Fz = welt('F', grad(defs, 'hF', [[0, '#1a0408'], [1, '#7a1420']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, Fz.w);
  const hiF = hitze(Fz.w, { seed: 9, breite: 900, hoehe: 900 }), thF = thermo(Fz.w), akF = akkuGross(Fz.w, defs, 'F');

  // G – Bitte (Marken-Blau)
  const G = welt('G', F.marke);
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, G.w);
  S('rect', { x: -600, y: 1500, width: 2300, height: 900, fill: '#123f7c' }, G.w);
  const ntG = nachttisch(G.w, '#2a5ea8', '#184a8a'); tr(ntG, 540, 1300, 1, 0);
  const kaG = kabel(G.w), haG = handy(G.w, defs, 'G'), doG = dose(G.w); tr(doG, 900, 1180, 0.8, 0);

  // H – Urteil
  const H = welt('H', grad(defs, 'hH', [[0, '#1a1204'], [1, '#4a3608']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, H.w);
  const hiH = hitze(H.w, { seed: 12, breite: 360, hoehe: 520 });
  const haH = handy(H.w, defs, 'H'), kaH = kabel(H.w), doH = dose(H.w), thH = thermo(H.w), hkH = haken(H.w), krH = kreuz(H.w, 80);

  // I – Tipp: Bett
  const I = welt('I', grad(defs, 'hI', [[0, '#0d0f2a'], [1, '#2a1a5a']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, I.w);
  boden(I.w, '#1a1430', '#2a2048', 1420);
  const beI = bett(I.w); tr(beI, 380, 1220, 1, 0);
  const ntI = nachttisch(I.w); tr(ntI, 930, 1240, 0.62, 0);
  const haI = handy(I.w, defs, 'I'), deI = decke(I.w); tr(deI, 380, 1190, 1, 0);
  const hiI = hitze(I.w, { seed: 3, breite: 220, hoehe: 320 });
  const scI = schalter(I.w), krI = kreuz(I.w, 70);

  const fab = fabrik(svg), fl = flut(svg);

  // ---------- Text (HTML)
  const ov = new Overlay(DATA, { chip: 'Mythos oder Fakt?', folge: 16 });
  const hook = 'ÜBER NACHT<br>LADEN KILLT<br>DEN <span class="y">AKKU?</span>';
  ov.block({ html: hook, cls: 'hl s', top: 335, tIn: -1, tOut: tMy1 - 0.04 });
  ov.block({ html: hook, cls: 'hl s', top: 335, tIn: tA2 + 0.25, tOut: 99 });
  ov.block({ html: 'MYTHOS<br>ODER <span class="y">FAKT?</span>', cls: 'hl s', top: 335, tIn: tMy1, tOut: tB - 0.1 });
  ov.block({ cls: 'wahl', top: 345, tIn: tB + 0.1, tOut: tC - 0.08, html: '<div class="l">WAS GLAUBST DU?</div><div class="row"><b class="m">MYTHOS?</b><b class="f">FAKT?</b></div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tC + 0.2, tOut: C_C1 - 0.22, html: 'NEUES<br><span class="y">HANDY</span>' });
  const bC = ov.block({ cls: 'ro', top: 345, tIn: C_C1 + 0.05, tOut: tD - 0.1, html: '<div class="l">JEDE NACHT</div><div class="v"><span class="n">0</span> STD.</div><div class="z">AM KABEL</div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tD + 0.15, tOut: C_D1 - 0.22, html: 'DAFÜR<br><span class="y">SPRICHT</span>' });
  const bD = ov.block({ cls: 'ro', top: 345, tIn: C_D1 + 0.02, tOut: tE - 0.1, html: '<div class="l">LADESTAND</div><div class="v"><span class="n">0</span> %</div><div class="z">DANN STOPPT DIE LADUNG</div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tE + 0.15, tOut: C_E1 - 0.25, html: '<span class="y">DAGEGEN</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: C_E1 + 0.05, tOut: C_E2 - 0.25, html: 'VOLL<br>+ <span class="y">WARM</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: C_E2 + 0.05, tOut: tF - 0.1, html: 'ALTERT<br><span class="y">SCHNELLER</span>' });
  const bF = ov.block({ cls: 'ro', top: 345, tIn: tF + 0.15, tOut: tG - 0.1, html: '<div class="l">AB</div><div class="v"><span class="n">20</span> °C</div><div class="z">KAPAZITÄT KANN DAUERHAFT LEIDEN</div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tG + 0.2, tOut: C_G - 0.25, html: 'WAS TIPPT<br>IHR, <span class="y">CREW?</span>' });
  const bG = ov.block({ cls: 'wahl', top: 345, tIn: C_G + 0.05, tOut: tH - 0.08, html: '<div class="l">CREW, IN DIE KOMMENTARE:</div><div class="row"><b class="m">MYTHOS</b><b class="f">FAKT</b></div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tH + 0.15, tOut: tHalb - 0.2, html: 'DIE <span class="y">ANTWORT</span>' });
  ov.stamp({ text: 'HALB WAHR', kind: 'gelb', top: 400, tIn: tHalb + 0.1, tOut: C_H1 - 0.1 });
  ov.block({ cls: 'hl s', top: 335, tIn: C_H1 + 0.05, tOut: C_H2 - 0.25, html: 'NACHTS LADEN:<br><span class="y">SICHER</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: C_H2 + 0.05, tOut: tI - 0.1, html: '<span class="y">HITZE</span><br>STRESST' });
  ov.block({ cls: 'hl s', top: 335, tIn: tI + 0.15, tOut: tOpt - 0.22, html: 'DER <span class="y">TIPP</span>' });
  ov.block({ cls: 'hl xs', top: 345, tIn: tOpt, tOut: C_I1 - 0.25, html: 'OPTIMIERTES<br>LADEN <span class="y">AN</span>' });
  ov.block({ cls: 'hl xs', top: 345, tIn: C_I1 + 0.05, tOut: tJ - 0.1, html: 'NICHT UNTER<br>DIE <span class="y">DECKE</span>' });
  ov.block({ top: 335, tIn: tJ + 0.2, tOut: tA2 - 0.1, html: 'MEHR <span class="y">FAKTEN</span>' });
  ov.block({ cls: 'hl xs', top: 478, tIn: tJ + 0.34, tOut: tA2 - 0.1, html: 'FRISCH AUS DER FABRIK' });
  const T = { nC: bC.el.querySelector('.n'), nD: bD.el.querySelector('.n'), zD: bD.el.querySelector('.z'), nF: bF.el.querySelector('.n'), zF: bF.el.querySelector('.z'), kG: [...bG.el.querySelectorAll('b')] };

  const AN = {}, an = (n) => (AN[n] = anker2d(-500, -500));
  ov.tag({ html: 'LABORTESTS', cls: 'dark', anchor: an('lab'), off: [-20, -330], tIn: tLabor, tOut: tF - 0.12 });
  ov.tag({ html: 'APPLE', cls: 'dark', anchor: an('apple'), off: [0, 170], tIn: tApple, tOut: tG - 0.12 });

  return { Z, feA, ntA, kaA, haA, ringB, haB, kaC, geC, haC, koC, uhC, fuC, akD, blD, fuD, hiE, akE, koE, hiF, thF, akF, kaG, haG,
    hiH, haH, kaH, doH, thH, hkH, krH, haI, deI, hiI, scI, krI, fab, fl, ov, T, AN, sounds: SOUNDS };
}

function frame(t, c) {
  const sz = szene(t), tau = t >= tA2 ? t - DUR : t;
  for (const k in c.Z) c.Z[k].root.style.display = k === sz ? '' : 'none';
  c.fab.g.style.display = sz === 'J' ? '' : 'none';
  const A = c.AN, put = (n, K, x, y) => { const p = schirm(K, x, y); A[n].x = p[0]; A[n].y = p[1]; };

  if (sz === 'A') { const K = KA(tau); setzK(c.Z.A.w, K); const u = tau + 40;   // tau läuft am Ende negativ -> nahtloser Loop
    c.feA.update(u);
    c.haA.set(560, 1035, 1, -4, 0.62 + 0.008 * tau, 0.65 + 0.35 * Math.sin(u * 3));
    c.kaA(548, 1268, 900, 1180, 150); }
  if (sz === 'B') { const K = KB(t); setzK(c.Z.B.w, K);
    const f = eio(pr(t, tB + 0.1, 0.7)); c.haB.set(540, 1110, 1.15, lerp(-4, 8, f) + 2 * Math.sin(t * 2), 0.66, 1); op(c.ringB, 0.6 + 0.4 * Math.sin(t * 4)); }
  if (sz === 'C') { const K = KC(t); setzK(c.Z.C.w, K);
    const auf = pr(t, tHandy - 0.05, 0.45); c.geC.set(320, 1250, 0.95, auf);
    const hoch = eo3(pr(t, tHandy + 0.05, 0.7)), y = lerp(1180, 950, hoch);
    c.haC.set(320, y, lerp(0.3, 0.8, hoch), lerp(0, -6, hoch), 0.2 + 0.5 * eo3(pr(t, tKabel + 0.2, 0.8)), pr(t, tKabel + 0.15, 0.1));
    op(c.haC.g, hoch > 0.01 ? 1 : 0);
    c.koC.update(t, tHandy, 320, 1010, 1);
    const h = lerp(22, 30, eio(pr(t, tAcht, 1.1))); c.uhC.set(780, 930, 1, h);
    c.T.nC.textContent = String(Math.round(lerp(0, 8, eio(pr(t, tAcht, 1.1)))));
    const ka = eo3(pr(t, C_C2 + 0.05, tKabel + 0.15 - C_C2 - 0.05)); c.kaC(lerp(560, 320, ka), lerp(1190, 950 + 0.8 * 235, ka), 560, 1190, 90, eo3(pr(t, C_C2, 0.2)));
    c.fuC.update(t, tKabel + 0.15, 320, 950 + 0.8 * 235, 1); }
  if (sz === 'D') { const K = KD(t); setzK(c.Z.D.w, K);
    const v = eio(pr(t, tD + 0.3, tHundert + 0.3 - tD - 0.3)); c.akD.set(540, 1120, 1.35 * (1 + 0.04 * puls(t, tHundert + 0.3, 0.35)), v, 0);
    c.blD.set(540, 860, 1 + 0.12 * puls(t, tStoppt, 0.3), t < tStoppt ? 1 : 0);
    c.fuD.update(t, tStoppt, 540, 860, 1.3, 0.8);
    c.T.nD.textContent = String(Math.round(100 * v)); c.T.zD.style.opacity = eo3(pr(t, tStoppt, 0.2)).toFixed(3); }
  if (sz === 'E') { const K = KE(t); setzK(c.Z.E.w, K);
    const w = 0.35 + 0.65 * eo3(pr(t, tWarm, 0.5)); c.hiE.update(t, 480, 1180, 1, w);
    const ver = eio(pr(t, tAltert + 0.1, 1.3)); c.akE.set(480, 1060, 1.05 * (1 + 0.04 * puls(t, tVoll, 0.3)), 1, ver);
    const ko = back(pr(t, tLabor - 0.05, 0.35)); c.koE.update(t); tr(c.koE.g, 860, 1300, Math.max(0.001, clamp(ko, 0, 1.2)) * 0.9, 0); op(c.koE.g, ko > 0.01 ? 1 : 0);
    put('lab', K, 860, 1300); }
  if (sz === 'F') { const K = KF(t); setzK(c.Z.F.w, K);
    const v = eio(pr(t, tFuenf - 0.2, 0.95)), grad35 = lerp(20, 35, v);
    c.thF.set(330, 1290, 0.95, lerp(0.3, 0.75, v)); c.hiF.update(t, 540, 1450, 1, 0.3 + 0.7 * v);
    c.akF.set(760, 1080, 0.85, 1, eio(pr(t, tDauer + 0.1, 1.2)));
    c.T.nF.textContent = String(Math.round(grad35)); c.T.zF.style.opacity = eo3(pr(t, tDauer, 0.25)).toFixed(3);
    put('apple', K, 760, 1080); }
  if (sz === 'G') { const K = KG(t); setzK(c.Z.G.w, K);
    c.haG.set(540, 1065, 1, 3 * Math.sin(t * 0.8), 0.7, 0.65 + 0.35 * Math.sin(t * 3)); c.kaG(528, 1298, 900, 1210, 150);
    c.T.kG.forEach((b, i) => { const p = puls(t, i ? tFakt2 : tMy2, 0.35); b.style.transform = `scale(${(1 + 0.1 * p).toFixed(4)})`; }); }
  if (sz === 'H') { const K = KH(t); setzK(c.Z.H.w, K);
    const teil = t >= C_H1 ? eio(pr(t, C_H1, 0.45)) : 0, hz = t >= C_H2 ? eio(pr(t, C_H2, 0.45)) : 0;
    const hx = lerp(540, lerp(380, 330, hz), teil), hs = lerp(1.05, 0.8, teil) * (1 + 0.05 * puls(t, tHalb + 0.1, 0.3));
    c.haH.set(hx, 1080, hs, 0, 1, teil > 0.01 ? 1 : 0.6, 0.6 * hz);
    tr(c.doH, lerp(1300, 820, teil), 1260, 0.8, 0); c.kaH(hx - 10, 1080 + 235 * hs, lerp(1300, 820, teil), 1260, 120, teil);
    c.hkH(700, 860, pr(t, tSicher, 0.5) * (1 - hz)); if (hz > 0.98) c.hkH(700, 860, 0);
    c.thH.set(lerp(1300, 760, hz), 1330, 0.75, 0.3 + 0.4 * eo3(pr(t, tHitze, 0.6)));
    c.hiH.update(t, lerp(1300, 600, hz), 1250, 1, hz);
    c.krH(330, 1080, 0); }
  if (sz === 'I') { const K = KI(t); setzK(c.Z.I.w, K);
    const raus = eio(pr(t, tNicht + 0.05, 0.8));
    const px = lerp(420, 930, raus), py = lerp(1150, 1240 - 0.55 * 235, raus) - Math.sin(raus * Math.PI) * 140, ps = lerp(0.5, 0.55, raus);
    c.haI.set(px, py, ps, lerp(80, 0, raus), 0.8, 1, 1 - raus);
    c.hiI.update(t, 420, 1120, 1, (1 - raus) * 0.9);
    c.scI.set(560, 820, 1 * clamp(back(pr(t, tOpt, 0.35)), 0, 1.2) + 0.001, pr(t, tOpt + 0.7, 0.25)); op(c.scI.g, t > tOpt ? 1 : 0);
    c.krI(420, 1120, pr(t, tBett, 0.35) * (1 - raus * 0) * (raus < 0.98 ? 1 : 1));
  }
  if (sz === 'J') c.fab.update(t);

  let fk = 0, ff = FLUTEN[0]; for (const f of FLUTEN) { const k = (t - (f[0] - 0.2)) / 0.4; if (k > 0 && k < 1) { fk = k; ff = f; } }
  c.fl(fk, ff[1], ff[2]);
  c.ov.update(t, null, KAM2D);
}

boot({ DUR, build, frame });
