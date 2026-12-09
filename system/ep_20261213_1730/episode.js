// EPISODE (STIL FLACH, Vorproduktion für 13.12.2026 17:30) – Mythos oder Fakt? #18: „Der 21. Dezember hat deinen frühesten Abend.“ → MYTHOS (Auflösung erst am Ende).
// Quellen: TU Wien „Der kürzeste Tag des Jahres“: kürzester Tag 21.12., frühester Sonnenuntergang schon am 12.12., spätester Sonnenaufgang erst am 31.12.;
//          Grund: Sonnentag ≠ Sterntag, Achsneigung 23,5°, elliptische Bahn → Zeitgleichung.
//          heidelberg24 (2026): frühester Sonnenuntergang 12.12. 16:26 Uhr, spätester Sonnenaufgang 31.12. 8:21 Uhr, Wintersonnenwende 21.12.2026.
//          Kurve der Untergangszeiten im Bild: eigene NOAA-Näherung für 50° N (nur Form, keine Uhrzeiten im Bild).
// PLAN (eine Handlung pro Absatz, Bewegung startet auf dem Wort):
//  1 Hook    · Winterabend: Kalenderblatt „21“, Sonne sinkt hinter verschneite Hügel, Schnee fällt; „Mythos“ → Fahrt auf die Sonne.
//  2 Frage   · Türkis: Sonne mit Fragezeichen-Puls, Kacheln MYTHOS? / FAKT?.
//  3 Wende   · Nachtblau: flacher Sonnenbogen über dem Horizont, Sonne läuft den Bogen ab; „kürzeste“: Tageslicht-Balken schrumpft, Kalender blättert auf 21.
//  4 Dafür   · Grün: Sonne fällt hinter die Hügel, Fenster gehen an, Sterne kommen (Wow: Lichter + Schnee).
//  5 Dagegen · Orange: Uhr tickt gleichmäßig, daneben die Sonne, deren Mittags-Zeiger hin und her wandert; „TU“: Etikett.
//  6 Erdachse· Weltall: Erde mit schiefer Achse auf Ellipsenbahn um die Sonne (Wow: Sterne, Bahnspur); „schieben“: Tages-Sonnen rücken an der 12-Uhr-Linie nach rechts.
//  7 Bitte   · Marken-Blau: Kalender + Sonne, Kacheln MYTHOS / FAKT.
//  8 Urteil  · Stempel MYTHOS (whoosh+thud); dann Kurve der Untergangszeiten im Dezember, Tiefpunkt um den 12. leuchtet, 21. grau markiert.
//  9 Silvester· Morgen: Kalender 31, Sonne kriecht spät über die Hügel, Feuerwerk (Wow).
// 10 Ende    · Fabrik-Abspann „Mehr Fakten frisch aus der Fabrik“, „Also“ → zurück ins Startbild (Loop).
import { boot } from '../stil3d/core/boot.js';
import { Overlay } from '../stil3d/core/overlay.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { clamp, lerp, pr, sstep, eo3, eio, back, mulberry32 } from '../stil3d/core/util.js';
import { S, F, buehne2d, KAM2D, anker2d, flut, schnee, tannen, huegel } from '../flach/flach.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);

// ---------- Zeitplan
const tB = absatz(2) - 0.05, tC = absatz(3) - 0.07, tD = absatz(4) - 0.06, tE = absatz(5) - 0.05, tF = absatz(6) - 0.05, tG = absatz(7) - 0.05;
const tH = absatz(8) - 0.04, tI = absatz(9) - 0.05, tJ = absatz(10) - 0.05, tA2 = wt('Also', 1) - 0.05;
const tMy1 = wt('Mythos'), tWende = wt('Wintersonnenwende'), tKurz = wt('kürzeste'), tWeniger = wt('Weniger'), tFrueher = wt('früher'), tDunkel = wt('dunkel');
const tTickt = wt('tickt'), tUhr = wt('Uhr'), tTU = wt('TU'), tErd = wt('Erdachse'), tBahn = wt('Umlaufbahn'), tSchieb = wt('schieben'), tSpaet = wt('später');
const tMy2 = wt('Mythos', 1), tFakt2 = wt('Fakt', 1), tAnt = wt('Antwort'), tMy3 = wt('Mythos', 2), tFrueh2 = wt('frühesten', 1), tZwoelf = wt('12');
const tSpaeteste = wt('späteste'), tAuf = wt('Sonnenaufgang'), tErst = wt('erst'), tSilv = wt('Silvester');
const szene = (t) => (t < tB ? 'A' : t < tC ? 'B' : t < tD ? 'C' : t < tE ? 'D' : t < tF ? 'E' : t < tG ? 'F' : t < tH ? 'G' : t < tI ? 'H' : t < tJ ? 'I' : t < tA2 ? 'J' : 'A');
const FLUTEN = [[tB, '#1d6b74', F.gelb], [tC, '#1a2a6b', F.gelb], [tD, '#14583f', '#ffe9a8'], [tE, '#c2591f', F.gelb], [tF, '#120a3a', '#ffffff'],
  [tG, F.marke, F.gelb], [tH, '#7a1420', F.gelb], [tI, '#3a1a5a', '#ffffff'], [tJ, F.gelb, F.tinte], [tA2, '#141a3a', F.gelb]];

// Schnitte (neue Einstellung)
const C_A0 = 1.4, C_A = tMy1 - 0.02, C_C1 = tKurz - 0.08, C_D1 = tWeniger - 0.08, C_D2 = tDunkel - 0.3, C_E1 = tTickt - 0.06, C_E2 = tTU - 0.1;
const C_F1 = tSchieb - 0.06, C_F2 = wt('jeden') - 0.05, C_G = tMy2 - 0.05, C_H0 = tMy3 - 0.25, C_H1 = tFrueh2 - 0.1, C_H2 = tZwoelf - 0.1, C_I1 = tErst - 0.08;
window.__ffSchnitte = [C_A0, C_A, tB, tC, C_C1, tD, C_D1, C_D2, tE, C_E1, C_E2, tF, C_F1, C_F2, tG, C_G, tH, C_H0, C_H1, C_H2, tI, C_I1, tJ, tA2];

// ---------- Töne
const SOUNDS = [], ton = (t, art, g = 0.6) => SOUNDS.push([+t.toFixed(3), art, g]);
ton(0.3, 'pop', 0.4); ton(C_A0, 'swipe', 0.35); ton(C_A, 'whoosh', 0.4);
FLUTEN.forEach(([t]) => ton(t - 0.12, 'whoosh', 0.55));
ton(tB + 0.2, 'pop', 0.5); ton(tB + 0.35, 'pop', 0.5);
ton(tWende, 'ding', 0.45); ton(tKurz, 'swipe', 0.45); ton(tKurz + 0.5, 'pop', 0.45);
ton(tWeniger, 'pop', 0.45); ton(tDunkel, 'hit', 0.35); for (let i = 0; i < 5; i++) ton(tDunkel + 0.25 + i * 0.12, 'tick', 0.35);
for (let i = 0; i < 6; i++) ton(tTickt + i * 0.4, 'tick', 0.45); ton(tUhr, 'pop', 0.45); ton(tTU, 'pop', 0.45);
ton(tErd, 'pop', 0.45); ton(tBahn, 'swipe', 0.4); for (let i = 0; i < 5; i++) ton(tSchieb + 0.1 + i * 0.32, 'tick', 0.45); ton(tSpaet, 'ding', 0.5);
ton(tG + 0.3, 'pop', 0.5); ton(tMy2, 'pop', 0.55); ton(tFakt2, 'pop', 0.55);
ton(tAnt, 'tick', 0.4); ton(tMy3 - 0.2, 'whoosh', 0.55); ton(tMy3 + 0.1, 'thud', 0.9);
ton(C_H1 + 0.2, 'swipe', 0.45); ton(tZwoelf, 'ding', 0.55);
ton(tAuf, 'pop', 0.45); ton(tSilv, 'hit', 0.4); ton(tSilv + 0.35, 'pop', 0.5); ton(tSilv + 0.6, 'pop', 0.45);
ton(tJ + 0.34, 'pop', 0.5);

const CSS = `
.wahl .l { font: 600 30px/34px "FF Plex Mono"; letter-spacing: 5px; color: rgba(245,242,233,.9); text-shadow: 0 2px 10px rgba(0,0,0,.6); }
.wahl .row { margin-top: 18px; display: flex; justify-content: center; gap: 34px; }
.wahl b { display: block; padding: 0 34px; height: 128px; border-radius: 22px; font: 900 84px/128px "FF Inter Display"; box-shadow: 0 8px 0 rgba(0,0,0,.35); }
.wahl b.m { background: var(--red); color: #fff; } .wahl b.f { background: var(--green); color: var(--ink); }
`;

// Untergangszeiten Dezember (Minuten nach 16:00, NOAA-Näherung 50° N) – nur für die Form der Kurve
const SS = [27.21, 26.61, 26.06, 25.55, 25.1, 24.7, 24.34, 24.04, 23.78, 23.58, 23.43, 23.34, 23.29, 23.3, 23.36, 23.47, 23.64, 23.85, 24.12, 24.45, 24.82, 25.25, 25.72, 26.25, 26.83, 27.46, 28.13, 28.86, 29.63, 30.45, 31.31];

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


// ---------- Gegenstände (flach gezeichnet, zwei Töne pro Fläche, keine Umrisse)
// Kalenderblatt, Ursprung Mitte. set(x, y, s, rot, zahl, blaettern 0..1)
function kalender(p) {
  const g = S('g', {}, p);
  S('rect', { x: -150, y: -165, width: 300, height: 340, rx: 26, fill: '#000', opacity: 0.25, transform: 'translate(10,14)' }, g);
  S('rect', { x: -150, y: -170, width: 300, height: 340, rx: 26, fill: '#f5f2e9' }, g);
  S('rect', { x: 20, y: -170, width: 130, height: 340, rx: 26, fill: '#e6e0cf' }, g);
  S('path', { d: 'M -150 -84 L -150 -144 Q -150 -170 -124 -170 L 124 -170 Q 150 -170 150 -144 L 150 -84 Z', fill: F.rot }, g);
  for (const x of [-80, 80]) { S('rect', { x: x - 10, y: -196, width: 20, height: 52, rx: 10, fill: '#2a303c' }, g); }
  const zahl = S('text', { x: 0, y: 105, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 190, fill: F.tinte }, g, '21');
  const blatt = S('g', {}, g);
  S('rect', { x: -150, y: -84, width: 300, height: 254, rx: 22, fill: '#ebe6d8' }, blatt);
  const zahl2 = S('text', { x: 0, y: 105, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 190, fill: F.tinte }, blatt, '20');
  return { g, set(x, y, s, rot, z, alt = null, bl = 1) {
    tr(g, x, y, s, rot); zahl.textContent = String(z);
    if (alt == null || bl >= 1) { blatt.style.display = 'none'; return; } blatt.style.display = '';
    zahl2.textContent = String(alt); const k = eio(clamp(bl));
    blatt.setAttribute('transform', `translate(0,${(-84 - 300 * k).toFixed(1)}) scale(1,${Math.max(0.02, 1 - k).toFixed(3)}) translate(0,84)`); blatt.setAttribute('opacity', (1 - k * 0.6).toFixed(3)); } };
}
// Sonne mit Strahlen-Kranz, Ursprung Mitte. set(x, y, s, glut 0..1, farbe)
function sonne(p, defs, id) {
  const g = S('g', {}, p);
  const hof = S('circle', { r: 230, fill: S('radialGradient', { id: 'sh' + id }, defs) && `url(#sh${id})` }, g);
  const rg = defs.querySelector('#sh' + id); S('stop', { offset: 0, 'stop-color': '#ffd27a', 'stop-opacity': 0.55 }, rg); S('stop', { offset: 1, 'stop-color': '#ffd27a', 'stop-opacity': 0 }, rg);
  const kranz = S('g', {}, g); for (let i = 0; i < 12; i++) S('rect', { x: -9, y: -150, width: 18, height: 40, rx: 9, fill: '#ffcf4a', transform: `rotate(${i * 30})` }, kranz);
  const k1 = S('circle', { r: 100, fill: '#ffb83d' }, g); S('circle', { cx: -22, cy: -22, r: 66, fill: '#ffd56a' }, g);
  return { g, kranz, set(x, y, s, gl = 1, rot = 0) { tr(g, x, y, s, 0); kranz.setAttribute('transform', `rotate(${rot.toFixed(2)})`); op(hof, gl); } };
}
// Kleines Haus mit Fenstern, Ursprung Mitte Unterkante. licht(k)
function haus(p, x, y, w, h, farbe, dach) {
  const g = S('g', {}, p); tr(g, x, y, 1, 0);
  S('rect', { x: -w / 2, y: -h, width: w, height: h, fill: farbe }, g);
  S('path', { d: `M ${-w / 2 - 14} ${-h} L 0 ${-h - w * 0.45} L ${w / 2 + 14} ${-h} Z`, fill: dach }, g);
  S('path', { d: `M ${-w / 2 - 14} ${-h} L 0 ${-h - w * 0.45} L ${-w / 2 + 10} ${-h} Z`, fill: '#e9f1fa', opacity: 0.85 }, g);
  const fe = []; const n = Math.max(1, Math.round(w / 70));
  for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) fe.push(S('rect', { x: -w / 2 + (i + 0.5) * (w / n) - 16, y: -h + 26 + j * (h * 0.42), width: 32, height: 38, rx: 4, fill: '#ffd56a' }, g));
  return (k) => fe.forEach((f, i) => op(f, clamp(k * 1.4 - (i % 3) * 0.2) * 0.95 + 0.001));
}
// Winterlandschaft (Himmel kommt von der Welt): Hügel, Tannen, Häuser, Schneeboden. Liefert {g, licht(k)}
function winterland(p, seed = 3, y = 1250) {
  const g = S('g', {}, p);
  huegel(g, { x0: -400, x1: 1500, y: y - 10, seed: seed + 1, farbe: '#1c2a4a', breite: [260, 420], hoehe: [50, 90] });
  tannen(g, { x0: -300, x1: 1400, y: y - 6, seed: seed + 2, farbe: '#123044', kappe: '#dfe9f2', abstand: [40, 110], hoehe: [70, 130] });
  const L = [haus(g, 140, y + 10, 170, 150, '#2b3c66', '#1a2648'), haus(g, 930, y + 10, 200, 170, '#33406e', '#1f2a52'), haus(g, -120, y + 10, 160, 130, '#26355c', '#182340')];
  S('rect', { x: -600, y, width: 2300, height: 900, fill: '#dfe9f2' }, g); S('rect', { x: -600, y, width: 2300, height: 22, fill: '#ffffff' }, g);
  S('rect', { x: -600, y: y + 60, width: 2300, height: 900, fill: '#5a6f96' }, g); S('rect', { x: -600, y: y + 200, width: 2300, height: 900, fill: '#3e5078' }, g);
  return { g, licht: (k) => L.forEach((f) => f(k)) };
}
// Sterne, update(t, k)
function sterne(p, { n = 40, seed = 5, x0 = -300, w = 1700, y0 = 150, h = 950 } = {}) {
  const r = mulberry32(seed), g = S('g', {}, p), ST = [];
  for (let i = 0; i < n; i++) ST.push({ c: S('circle', { cx: x0 + r() * w, cy: y0 + r() * h, r: 2 + r() * 3.5, fill: '#ffffff' }, g), ph: r() * 6 });
  return (t, k = 1) => ST.forEach((q) => op(q.c, k * (0.35 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.2 + q.ph)))));
}
// Erde mit schiefer Achse, Ursprung Mitte. set(x, y, s, dreh)
function erde(p, defs) {
  const g = S('g', {}, p), cp = S('clipPath', { id: 'erdeK' }, defs); S('circle', { r: 70 }, cp);
  const kg = S('g', { 'clip-path': 'url(#erdeK)' }, g); S('circle', { r: 70, fill: '#2f7fd6' }, kg);
  const land = S('g', {}, kg); for (const [x, y, rx, ry] of [[-30, -20, 30, 20], [20, 25, 26, 16], [50, -30, 18, 22], [-60, 30, 20, 14], [90, 10, 22, 18], [130, -20, 26, 20]]) S('ellipse', { cx: x, cy: y, rx, ry, fill: '#3fbf7a' }, land);
  S('path', { d: 'M 0 -70 A 70 70 0 0 1 0 70 A 40 70 0 0 0 0 -70 Z', fill: '#000', opacity: 0.35 }, kg);
  S('line', { x1: 0, y1: -110, x2: 0, y2: 110, stroke: '#f5f2e9', 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-dasharray': '16 10' }, g);
  return { g, set(x, y, s, dreh) { g.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(23.5) scale(${s.toFixed(3)})`); land.setAttribute('transform', `translate(${(-(mod(dreh, 1)) * 160).toFixed(1)},0)`); } };
}
// Kurve der Untergangszeiten. Bereich x 120..960, y oben..unten. Liefert {g, punkt(i)}
function kurve(p) {
  const g = S('g', {}, p), X0 = 140, X1 = 940, YT = 820, YB = 1180, mn = 23, mx = 31.5;
  const px = (i) => X0 + (X1 - X0) * i / 30, py = (v) => YB - (YB - YT) * (v - mn) / (mx - mn);
  S('rect', { x: X0 - 40, y: YT - 60, width: X1 - X0 + 80, height: YB - YT + 120, rx: 28, fill: '#000', opacity: 0.28 }, g);
  S('line', { x1: X0, y1: YB + 30, x2: X1, y2: YB + 30, stroke: '#f5f2e9', 'stroke-width': 5, opacity: 0.5 }, g);
  for (let i = 0; i < 31; i += 1) S('rect', { x: px(i) - 2, y: YB + 22, width: 4, height: i % 5 === 4 ? 22 : 14, fill: '#f5f2e9', opacity: 0.5 }, g);
  let d = ''; SS.forEach((v, i) => { d += (i ? ' L ' : 'M ') + px(i).toFixed(1) + ' ' + py(v).toFixed(1); });
  const linie = S('path', { d, fill: 'none', stroke: F.gelb, 'stroke-width': 12, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
  const len = 1000; linie.setAttribute('pathLength', len); linie.setAttribute('stroke-dasharray', len);
  const m21 = S('g', {}, g); S('line', { x1: px(20), y1: YT - 20, x2: px(20), y2: YB + 30, stroke: '#b9c0cc', 'stroke-width': 6, 'stroke-dasharray': '14 10' }, m21); S('circle', { cx: px(20), cy: py(SS[20]), r: 18, fill: '#b9c0cc' }, m21);
  const m12 = S('g', {}, g); const glow = S('circle', { cx: px(11), cy: py(SS[11]), r: 60, fill: F.gelb, opacity: 0.3 }, m12); S('circle', { cx: px(11), cy: py(SS[11]), r: 26, fill: F.gelb }, m12); S('circle', { cx: px(11), cy: py(SS[11]), r: 11, fill: F.tinte }, m12);
  return { g, px, py, set(zeich, k21, k12, t) { linie.setAttribute('stroke-dashoffset', (len * (1 - clamp(zeich))).toFixed(1)); op(m21, k21); op(m12, k12); glow.setAttribute('r', (50 + 14 * Math.sin(t * 5)).toFixed(1)); } };
}
// Mittags-Marken: Reihe kleiner Sonnen, die an einer 12-Uhr-Linie nach rechts rücken. set(k 0..1 je Tag, n)
function mittag(p) {
  const g = S('g', {}, p), X = 540, Y0 = 820;
  S('line', { x1: X, y1: Y0 - 70, x2: X, y2: Y0 + 5 * 92 - 20, stroke: '#f5f2e9', 'stroke-width': 6, 'stroke-dasharray': '18 12', opacity: 0.8 }, g);
  const R = []; for (let i = 0; i < 5; i++) { const s = S('g', {}, g); S('circle', { r: 34, fill: '#ffb83d' }, s); S('circle', { cx: -8, cy: -8, r: 20, fill: '#ffd56a' }, s); R.push(s); }
  return { g, set(t, t0) { R.forEach((s, i) => { const k = eo3(pr(t, t0 + i * 0.32, 0.35)); tr(s, X - 20 + i * 52 * k + i * 6, Y0 + i * 92, Math.max(0.001, back(clamp(k * 1.3))), 0); op(s, k > 0.01 ? 1 : 0); }); } };
}

// ---------- Kameras
const KA = kam([[-3, 540, 1000, 1], [C_A0, 420, 1020, 1.12], [C_A, 700, 1060, 1.3]]);
const KB = kam([[tB, 540, 1060, 1.0]]);
const KC = kam([[tC, 540, 1040, 1.0], [C_C1, 540, 1060, 1.12]]);
const KD = kam([[tD, 540, 1060, 1.0], [C_D1, 640, 1100, 1.2], [C_D2, 540, 1060, 1.05]]);
const KE = kam([[tE, 540, 1060, 1.0], [C_E1, 330, 1060, 1.25], [C_E2, 640, 1060, 1.12]]);
const KF = kam([[tF, 540, 1060, 1.0], [tBahn, 600, 1080, 1.12], [C_F1, 540, 1040, 1.0], [C_F2, 560, 1020, 1.12]]);
const KG = kam([[tG, 540, 1060, 1.12], [C_G, 540, 1040, 1.0]]);
const KH = kam([[tH, 540, 1060, 1.0], [C_H0, 540, 1040, 1.1], [C_H1, 540, 1000, 1.0], [C_H2, 480, 1000, 1.1]]);
const KI = kam([[tI, 540, 1060, 1.0], [C_I1, 640, 1100, 1.22]]);

async function build() {
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const { svg, defs } = buehne2d({});
  const Z = {};
  const welt = (id, bg) => { const root = S('g', {}, svg); S('rect', { width: 1080, height: 1920, fill: bg }, root); const w = S('g', {}, root); Z[id] = { root, w }; return Z[id]; };

  // A – Winterabend
  const A = welt('A', grad(defs, 'hA', [[0, '#141a4a'], [0.45, '#4a2a6a'], [0.62, '#c2591f'], [0.68, '#ffb35a']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, A.w);
  const stA = sterne(A.w, { seed: 4, y0: 150, h: 600 });
  const soA = sonne(A.w, defs, 'A');
  const laA = winterland(A.w, 3);
  const kaA = kalender(A.w), scA = schnee(A.w, { n: 70, x0: -200, y0: 0, w: 1500, h: 1500, seed: 3, r: [3, 7] });

  // B – Frage
  const B = welt('B', grad(defs, 'hB', [[0, '#0b2a33'], [1, '#1d6b74']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, B.w);
  const ringB = S('circle', { cx: 540, cy: 1060, r: 360, fill: '#7ff0e6', opacity: 0.08 }, B.w);
  const soB = sonne(B.w, defs, 'B');

  // C – Wintersonnenwende
  const C = welt('C', grad(defs, 'hC', [[0, '#0b1240'], [0.55, '#1a2a6b'], [0.66, '#5a5aa0']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, C.w);
  const bogenC = S('path', { d: 'M 60 1240 Q 540 760 1020 1240', fill: 'none', stroke: '#ffd56a', 'stroke-width': 8, 'stroke-dasharray': '20 16', opacity: 0.7 }, C.w);
  const soC = sonne(C.w, defs, 'C');
  const laC = winterland(C.w, 8);
  const balkC = S('g', {}, C.w); S('rect', { x: 140, y: 1330, width: 800, height: 46, rx: 23, fill: '#0b1240', opacity: 0.6 }, balkC);
  const balkFill = S('rect', { x: 140, y: 1330, width: 800, height: 46, rx: 23, fill: F.gelb }, balkC);
  const kaC = kalender(C.w), scC = schnee(C.w, { n: 60, x0: -200, y0: 0, w: 1500, h: 1500, seed: 8, r: [3, 6] });

  // D – Dafür
  const D = welt('D', grad(defs, 'hD', [[0, '#061a14'], [0.55, '#14583f'], [0.66, '#7fbf6a']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, D.w);
  const nachtD = S('rect', { x: -600, y: -200, width: 2300, height: 2400, fill: '#050a18', opacity: 0 }, D.w);
  const stD = sterne(D.w, { seed: 9, y0: 200, h: 700 });
  const soD = sonne(D.w, defs, 'D');
  const laD = winterland(D.w, 12), scD = schnee(D.w, { n: 50, x0: -200, y0: 0, w: 1500, h: 1500, seed: 12, r: [3, 6] });

  // E – Dagegen: Uhr gegen Sonne
  const E = welt('E', grad(defs, 'hE', [[0, '#2a1006'], [0.6, '#6b2a0e'], [1, '#c2591f']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, E.w);
  const uhE = uhr(E.w, 170), soE = sonne(E.w, defs, 'E');
  const zeigE = S('g', {}, E.w); S('line', { x1: 0, y1: 0, x2: 0, y2: -250, stroke: '#f5f2e9', 'stroke-width': 10, 'stroke-linecap': 'round' }, zeigE); S('circle', { r: 16, fill: '#f5f2e9' }, zeigE);
  const linE = S('line', { x1: 760, y1: 820, x2: 760, y2: 1300, stroke: '#f5f2e9', 'stroke-width': 5, 'stroke-dasharray': '14 10', opacity: 0.55 }, E.w);

  // F – Weltall: Erdachse + Umlaufbahn, dann Mittags-Sonnen
  const Fz = welt('F', grad(defs, 'hF', [[0, '#05041a'], [1, '#120a3a']]));
  const stF = sterne(Fz.w, { n: 70, seed: 21, y0: 100, h: 1700 });
  S('ellipse', { cx: 540, cy: 1060, rx: 400, ry: 230, fill: 'none', stroke: '#7f9cff', 'stroke-width': 5, 'stroke-dasharray': '16 12', opacity: 0.55 }, Fz.w);
  const spurF = S('path', { fill: 'none', stroke: '#9fd0ff', 'stroke-width': 14, 'stroke-linecap': 'round', opacity: 0.45 }, Fz.w);
  const soF = sonne(Fz.w, defs, 'F'), erF = erde(Fz.w, defs);
  const miF = mittag(Fz.w);

  // G – Bitte (Marken-Blau)
  const G = welt('G', F.marke);
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, G.w);
  S('rect', { x: -600, y: 1500, width: 2300, height: 900, fill: '#123f7c' }, G.w);
  const soG = sonne(G.w, defs, 'G'), kaG = kalender(G.w);

  // H – Urteil
  const H = welt('H', grad(defs, 'hH', [[0, '#1a0408'], [1, '#7a1420']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, H.w);
  const soH = sonne(H.w, defs, 'H'), kaH = kalender(H.w), krH = kreuz(H.w, 100), kuH = kurve(H.w), fuH = funken(H.w, { seed: 13, n: 16 });

  // I – Silvester-Morgen
  const I = welt('I', grad(defs, 'hI', [[0, '#120a30'], [0.55, '#3a1a5a'], [0.66, '#c2689a']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, I.w);
  const stI = sterne(I.w, { seed: 31, y0: 150, h: 700 });
  const soI = sonne(I.w, defs, 'I'), laI = winterland(I.w, 17), kaI = kalender(I.w);
  const fwI = [funken(I.w, { seed: 41, n: 22, farben: [F.gelb, '#ffffff', '#ff6ab0'] }), funken(I.w, { seed: 42, n: 22, farben: ['#5ab8ff', '#ffffff', F.gelb] }), funken(I.w, { seed: 43, n: 22, farben: ['#3fe08f', '#ffffff', '#ff9a2e'] })];

  const fab = fabrik(svg), fl = flut(svg);

  // ---------- Text (HTML)
  const ov = new Overlay(DATA, { chip: 'Mythos oder Fakt?', folge: 18 });
  const hook = '21. DEZEMBER:<br>DEIN FRÜHESTER<br><span class="y">ABEND?</span>';
  ov.block({ html: hook, cls: 'hl s', top: 335, tIn: -1, tOut: tMy1 - 0.22 });
  ov.block({ html: hook, cls: 'hl s', top: 335, tIn: tA2 + 0.25, tOut: 99 });
  ov.block({ html: 'MYTHOS<br>ODER <span class="y">FAKT?</span>', cls: 'hl s', top: 335, tIn: tMy1, tOut: tB - 0.1 });
  ov.block({ cls: 'wahl', top: 345, tIn: tB + 0.1, tOut: tC - 0.08, html: '<div class="l">WAS GLAUBST DU?</div><div class="row"><b class="m">MYTHOS?</b><b class="f">FAKT?</b></div>' });
  ov.block({ cls: 'hl xs', top: 345, tIn: tC + 0.2, tOut: C_C1 - 0.2, html: 'WINTER-<br><span class="y">SONNENWENDE</span>' });
  ov.block({ cls: 'hl xs', top: 345, tIn: C_C1 + 0.05, tOut: tD - 0.1, html: 'KÜRZESTER TAG<br>DES <span class="y">JAHRES</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tD + 0.15, tOut: C_D1 - 0.2, html: 'DAFÜR<br><span class="y">SPRICHT</span>' });
  ov.block({ cls: 'hl xs', top: 345, tIn: C_D1 + 0.05, tOut: tE - 0.1, html: 'WENIGER TAG =<br>FRÜHER <span class="y">DUNKEL?</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tE + 0.15, tOut: C_E1 - 0.2, html: '<span class="y">DAGEGEN</span>' });
  ov.block({ cls: 'hl xs', top: 345, tIn: C_E1 + 0.05, tOut: tF - 0.1, html: 'DIE SONNE IST<br>KEINE <span class="y">UHR</span>' });
  ov.block({ cls: 'hl xs', top: 345, tIn: tF + 0.15, tOut: C_F1 - 0.2, html: 'SCHIEFE ACHSE,<br><span class="y">OVALE BAHN</span>' });
  ov.block({ cls: 'hl xs', top: 345, tIn: C_F1 + 0.05, tOut: tG - 0.1, html: 'SONNEN-MITTAG<br>RÜCKT <span class="y">SPÄTER</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tG + 0.2, tOut: C_G - 0.25, html: 'WAS TIPPT<br>IHR, <span class="y">CREW?</span>' });
  const bG = ov.block({ cls: 'wahl', top: 345, tIn: C_G + 0.05, tOut: tH - 0.08, html: '<div class="l">CREW, IN DIE KOMMENTARE:</div><div class="row"><b class="m">MYTHOS</b><b class="f">FAKT</b></div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tH + 0.15, tOut: tMy3 - 0.2, html: 'DIE <span class="y">ANTWORT</span>' });
  ov.stamp({ text: 'MYTHOS', kind: 'rot', top: 400, tIn: tMy3 + 0.1, tOut: C_H1 - 0.1 });
  ov.block({ cls: 'hl xs', top: 345, tIn: C_H1 + 0.05, tOut: tI - 0.1, html: 'FRÜHESTER ABEND:<br>UM DEN <span class="y">12. DEZ.</span>' });
  ov.block({ cls: 'hl xs', top: 345, tIn: tI + 0.15, tOut: C_I1 - 0.2, html: 'SPÄTESTER<br><span class="y">SONNENAUFGANG</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: C_I1 + 0.05, tOut: tJ - 0.1, html: 'ERST AN<br><span class="y">SILVESTER</span>' });
  ov.block({ top: 335, tIn: tJ + 0.2, tOut: tA2 - 0.1, html: 'MEHR <span class="y">FAKTEN</span>' });
  ov.block({ cls: 'hl xs', top: 478, tIn: tJ + 0.34, tOut: tA2 - 0.1, html: 'FRISCH AUS DER FABRIK' });
  const T = { kG: [...bG.el.querySelectorAll('b')] };

  const AN = {}, an = (n) => (AN[n] = anker2d(-500, -500));
  ov.tag({ html: 'TU WIEN', cls: 'dark', anchor: an('tu'), off: [0, 230], tIn: tTU, tOut: tF - 0.12 });
  ov.tag({ html: '23,5°', cls: 'dark', anchor: an('achse'), off: [0, -170], tIn: tErd + 0.1, tOut: C_F1 - 0.1 });
  ov.tag({ html: '21.12.', cls: 'dark', anchor: an('k21'), off: [60, -170], tIn: C_H2 + 0.3, tOut: tI - 0.12 });
  ov.tag({ html: '12.12.', cls: 'dark', anchor: an('k12'), off: [-30, -150], tIn: tZwoelf, tOut: tI - 0.12 });

  return { Z, stA, soA, laA, kaA, scA, ringB, soB, bogenC, soC, laC, balkFill, kaC, scC, nachtD, stD, soD, laD, scD, uhE, soE, zeigE, linE,
    stF, spurF, soF, erF, miF, soG, kaG, soH, kaH, krH, kuH, fuH, stI, soI, laI, kaI, fwI, fab, fl, ov, T, AN, sounds: SOUNDS };
}

const bahn = (a) => [540 + 400 * Math.cos(a), 1060 + 230 * Math.sin(a)];

function frame(t, c) {
  const sz = szene(t), tau = t >= tA2 ? t - DUR : t;
  for (const k in c.Z) c.Z[k].root.style.display = k === sz ? '' : 'none';
  c.fab.g.style.display = sz === 'J' ? '' : 'none';
  const A = c.AN, put = (n, K, x, y) => { const p = schirm(K, x, y); A[n].x = p[0]; A[n].y = p[1]; };

  if (sz === 'A') { const K = KA(tau); setzK(c.Z.A.w, K); const u = tau + 40;   // tau läuft am Ende negativ -> nahtloser Loop
    c.stA(u, 0.7); c.soA.set(720, 1150 + 9 * (tau + 3), 1.05, 0.9, u * 4); c.laA.licht(0.7 + 0.3 * Math.sin(u * 1.3));
    c.kaA.set(300, 1000, 0.95, -6 + 1.5 * Math.sin(u * 0.8), 21); c.scA.update(u); }
  if (sz === 'B') { const K = KB(t); setzK(c.Z.B.w, K);
    const f = eio(pr(t, tB + 0.1, 0.7)); c.soB.set(540, 1080, lerp(0.9, 1.25, f) * (1 + 0.03 * Math.sin(t * 6)), 1, t * 30); op(c.ringB, 0.6 + 0.4 * Math.sin(t * 4)); }
  if (sz === 'C') { const K = KC(t); setzK(c.Z.C.w, K);
    const k = eio(pr(t, tWende, tKurz - tWende + 0.4)), x = lerp(60, 1020, k), y = (1 - k) * (1 - k) * 1240 + 2 * (1 - k) * k * 760 + k * k * 1240;
    c.soC.set(x, y, 0.6, 0.9, t * 20);
    c.balkFill.setAttribute('width', (800 * lerp(1, 0.38, eio(pr(t, tKurz, 0.9)))).toFixed(1));
    c.kaC.set(860, 760, 0.6, 6, 21, 20, pr(t, tKurz + 0.5, 0.45)); c.scC.update(t + 10); }
  if (sz === 'D') { const K = KD(t); setzK(c.Z.D.w, K);
    const dn = eio(pr(t, tFrueher, 1.0)); c.soD.set(560, lerp(1060, 1330, dn), 0.95, 1 - dn * 0.7, t * 15);
    op(c.nachtD, 0.75 * eio(pr(t, tDunkel - 0.1, 0.6))); c.stD(t, eio(pr(t, tDunkel, 0.6))); c.laD.licht(eio(pr(t, tDunkel + 0.1, 0.6))); c.scD.update(t + 20); }
  if (sz === 'E') { const K = KE(t); setzK(c.Z.E.w, K);
    const sek = Math.floor(Math.max(0, t - tTickt) / 0.4); c.uhE.set(330, 1060, 1, 11.5 + sek * 0.05 + 0.05 * eo3(pr(t, tTickt + sek * 0.4, 0.12)));
    c.soE.set(760, 1060, 0.75, 0.8, t * 12);
    const w = Math.sin((t - tE) * 2.6) * 26 * eo3(pr(t, tTickt + 0.3, 0.6)); c.zeigE.setAttribute('transform', `translate(760,1060) rotate(${w.toFixed(2)})`);
    put('tu', K, 760, 1060); }
  if (sz === 'F') { const K = KF(t); setzK(c.Z.F.w, K); c.stF(t, 1);
    const umlauf = t >= C_F1 ? 0 : 1; c.soF.set(540, 1060, 0.55, 0.9, t * 10); op(c.soF.g, umlauf);
    const a = 0.6 + (t - tF) * 0.9; const [ex, ey] = bahn(a);
    c.erF.set(ex, ey, umlauf, t * 0.8); op(c.erF.g, umlauf);
    let d = ''; for (let i = 0; i <= 14; i++) { const [x, y] = bahn(a - 0.06 * i - 0.25); d += (i ? ' L ' : 'M ') + x.toFixed(1) + ' ' + y.toFixed(1); } c.spurF.setAttribute('d', d); op(c.spurF, umlauf * 0.45 * eo3(pr(t, tBahn, 0.4)));
    put('achse', K, ex, ey);
    c.miF.set(t, tSchieb + 0.1); op(c.miF.g, t >= C_F1 ? 1 : 0); }
  if (sz === 'G') { const K = KG(t); setzK(c.Z.G.w, K);
    c.soG.set(700, 1080, 0.85 * (1 + 0.03 * Math.sin(t * 5)), 1, t * 20); c.kaG.set(360, 1110, 0.95, -5 + 2 * Math.sin(t), 21);
    c.T.kG.forEach((b, i) => { const p = puls(t, i ? tFakt2 : tMy2, 0.35); b.style.transform = `scale(${(1 + 0.1 * p).toFixed(4)})`; }); }
  if (sz === 'H') { const K = KH(t); setzK(c.Z.H.w, K);
    const teil = t >= C_H1 ? 1 : 0;
    c.kaH.set(360, 1110, 0.95 * (1 + 0.05 * puls(t, tMy3 + 0.1, 0.3)), -5, 21); op(c.kaH.g, 1 - teil);
    c.soH.set(740, 1080, 0.8, 1, t * 20); op(c.soH.g, 1 - teil);
    c.krH(360, 1110, (1 - teil) * pr(t, tMy3 + 0.15, 0.35));
    c.kuH.set(eio(pr(t, C_H1 + 0.1, 1.0)), pr(t, C_H1 + 0.9, 0.3), pr(t, tZwoelf, 0.3), t); op(c.kuH.g, teil);
    c.fuH.update(t, tZwoelf, c.kuH.px(11), c.kuH.py(SS[11]), 1.2, 0.8);
    put('k21', K, c.kuH.px(20), c.kuH.py(SS[20])); put('k12', K, c.kuH.px(11), c.kuH.py(SS[11])); }
  if (sz === 'I') { const K = KI(t); setzK(c.Z.I.w, K); c.stI(t, 1 - 0.6 * eo3(pr(t, tAuf, 1.5)));
    c.soI.set(640, lerp(1330, 1210, eio(pr(t, tAuf, 2.2))), 0.95, 0.9, t * 15); c.laI.licht(0.8);
    c.kaI.set(280, 900, 0.75, -6, 31, 30, pr(t, tSpaeteste, 0.45));
    c.fwI[0].update(t, tSilv, 760, 640, 2.2, 1.1); c.fwI[1].update(t, tSilv + 0.35, 420, 560, 2.0, 1.1); c.fwI[2].update(t, tSilv + 0.6, 880, 820, 1.8, 1.1); }
  if (sz === 'J') c.fab.update(t);

  let fk = 0, ff = FLUTEN[0]; for (const f of FLUTEN) { const k = (t - (f[0] - 0.2)) / 0.4; if (k > 0 && k < 1) { fk = k; ff = f; } }
  c.fl(fk, ff[1], ff[2]);
  c.ov.update(t, null, KAM2D);
}

boot({ DUR, build, frame });
