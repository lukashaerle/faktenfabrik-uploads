// EPISODE (STIL FLACH) – Kleingedruckt #14: Lichterkette am Balkon – zwei Urteile, keine Kündigung.
// Fakten: Deutscher Mieterbund (PM 23.11.2026): Lichterketten in Fenstern, Wohnung und auf dem Balkon grundsätzlich erlaubt; Bohren in die
//         Fassade nur mit Zustimmung; strahlt Beleuchtung in Schlafzimmer der Nachbarn, spätestens 22 Uhr ausschalten.
//         AG Eschweiler, 1.8.2014, 26 C 43/14: Lichterkette am Balkongeländer gehört zum vertragsgemäßen Gebrauch.
//         LG Berlin, 1.6.2010, 65 S 390/09: Lichterkette am Fenster/Balkon rechtfertigt keine Kündigung.
// PLAN (ein Absatz = eine Handlung, Bewegung startet auf dem Wort):
//  1 Hook      – Hausfassade bei Nacht, Schnee, ein Balkon mit leuchtender Lichterkette; Kündigungs-Brief fliegt heran („Lichterkette“),
//                auf „nicht“ zerreißt er in Fetzen (Wow-Moment 1), Kamera fährt zurück („Wohnung“).
//  2 Erlaubt   – Kamera auf Balkon oben links: Lichterkette geht Birne für Birne an („Lichterketten“), Fenster-Kette („Fenster“),
//                „erlaubt“: das ganze Haus leuchtet + grüner Haken.
//  3 Urteil 1  – Amtsgericht (Säulen), Hammer schlägt auf („Amtsgericht“, Druckwelle); Kamera fährt zum Häuschen mit Lichterkette („Das“).
//  4 Urteil 2  – Landgericht: Kündigungs-Brief kommt („Kündigen“), Lichterkette daneben („Lichterkette“), Hammer + Brief zerfetzt („Geht“), Stempel NEIN.
//  5 Fassade   – Ziegelwand, Bohrmaschine fährt ein („Bohren“), bohrt mit Staub („Fassade“), rotes Kreuz („nur“), Erlaubnis-Blatt mit Haken („Erlaubnis“).
//  6 Nachbarn  – Lichterkette blinkt, Lichtkegel ins Schlafzimmer gegenüber („Schlafzimmer“), Uhr 22:00 („22“), Lichter aus, Mond („aus“).
//  7 Trick     – Geländer groß: Kabelbinder schnappen zu („Kabelbinder“), gelbe Klemmen („Klemmen“), Bohrer mit rotem Kreuz („Bohrer“).
//  8 Bitte     – Marken-Blau: Handy mit Teilen-Pfeil, Pfeile fliegen zu drei Häusern („jedem“).
//  9 Abspann   – gezeichnete Fabrik, „Mehr Fakten frisch aus der Fabrik.“
// 10 Loop      – zurück ins Startbild (Szene A mit tau = t − DUR).
import { boot } from '../stil3d/core/boot.js';
import { Overlay } from '../stil3d/core/overlay.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { clamp, lerp, pr, sstep, eo3, eio, back, mulberry32 } from '../stil3d/core/util.js';
import { S, F, buehne2d, KAM2D, anker2d, flut, schnee } from '../flach/flach.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);

// ---------- Zeitplan
const tB = absatz(2) - 0.06, tC = absatz(3) - 0.06, tD = absatz(4) - 0.06, tE = absatz(5) - 0.06, tF = absatz(6) - 0.06;
const tG = absatz(7) - 0.06, tH = absatz(8) - 0.06, tI = absatz(9) - 0.06, tJ = absatz(10) - 0.06;
const tLK = wt('Lichterkette'), tNicht = wt('nicht'), tWohn = wt('Wohnung');
const tLKn = wt('Lichterketten', 0, { ab: absatz(2) }), tBalk = wt('Balkon'), tFen = wt('Fenster'), tErl = wt('erlaubt');
const tAG = wt('Amtsgericht'), tDas = wt('Das', 0, { ab: absatz(3) }), tNorm = wt('normalen');
const tLG = wt('Landgericht'), tKue = wt('Kündigen'), tLK2 = wt('Lichterkette', 0, { ab: absatz(4) }), tGeht = wt('Geht');
const tBohr = wt('Bohren'), tFas = wt('Fassade'), tNur = wt('nur', 0, { ab: absatz(5) }), tErlb = wt('Erlaubnis');
const tSchl = wt('Schlafzimmer'), t22 = wt('22'), tAus = wt('aus', 0, { ab: absatz(6) });
const tTrick = wt('Trick'), tKab = wt('Kabelbinder'), tKlem = wt('Klemmen'), tBohrer = wt('Bohrer');
const tJed = wt('jedem'), tVerm = wt('Vermieter'), tFakten = wt('Fakten');
const szene = (t) => (t < tB ? 'A' : t < tC ? 'B' : t < tD ? 'C' : t < tE ? 'D' : t < tF ? 'E' : t < tG ? 'F' : t < tH ? 'G' : t < tI ? 'H' : t < tJ ? 'I' : 'A');
const FLUTEN = [[tC, '#1f8a8a', '#ffffff'], [tD, '#5b2a86', F.gelb], [tE, '#c4552a', F.gelb], [tF, '#2d5d9a', F.gelb],
  [tG, '#ff8a1e', F.tinte], [tH, F.marke, F.gelb], [tI, F.gelb, F.tinte], [tJ, '#2d5d9a', F.gelb]];

// ---------- Kamera je Szene: Schlüssel [t, cx, cy, z] – Weltpunkt (cx, cy) liegt bei (540, 950); Übergang 0,45 s
function kam(keys, t) {
  let c = { cx: keys[0][1], cy: keys[0][2], z: keys[0][3] };
  for (let i = 1; i < keys.length; i++) { const [k0, cx, cy, z] = keys[i], k = sstep(k0 - 0.04, k0 + 0.45, t); if (k <= 0) break;
    c = { cx: lerp(c.cx, cx, k), cy: lerp(c.cy, cy, k), z: Math.exp(lerp(Math.log(c.z), Math.log(z), k)) }; }
  return c;
}
// Haus: Balkone in zwei Spalten (x 345 / 735), Böden bei y 720 / 920 / 1120. Held = rechts Mitte.
const BX = [345, 735], BY = [720, 920, 1120], HX = 735, HY = 920;
const KA = [[0, 600, 880, 1.12], [-1.6, 600, 885, 1.16], [tLK, 700, 860, 1.5], [tWohn, 600, 880, 1.12]];
const KB = [[0, 600, 880, 1.12], [tB + 0.05, 380, 650, 1.65], [tFen, 345, 610, 1.9], [tErl, 540, 880, 0.98]];
const KC = [[0, 330, 940, 1.0], [tAG, 330, 900, 1.12], [tDas, 860, 960, 1.15], [tNorm, 860, 940, 1.38]];
const KD = [[0, 540, 960, 1.0], [tKue, 520, 970, 1.06], [tLK2, 600, 980, 1.12], [tGeht, 540, 960, 1.02]];
const KE = [[0, 540, 960, 1.0], [tBohr, 560, 960, 1.05], [tFas, 470, 930, 1.3], [tNur, 540, 960, 1.0]];
const KF = [[0, 470, 960, 0.94], [tSchl, 640, 900, 1.15], [t22, 540, 980, 1.08], [tAus, 470, 960, 0.94]];
const KG = [[0, 540, 960, 1.0], [tKab, 470, 900, 1.25], [tKlem, 640, 900, 1.25], [tBohrer, 540, 960, 1.02]];
const KH = [[0, 540, 980, 1.0], [tJed, 540, 980, 1.06], [tVerm, 560, 960, 1.12]];
const atmen = (c, t) => ({ ...c, z: c.z * (1 + 0.006 * Math.sin(t * 0.8)) });
const setze = (g, c) => g.setAttribute('transform', `translate(${(540 - c.cx * c.z).toFixed(2)},${(950 - c.cy * c.z).toFixed(2)}) scale(${c.z.toFixed(5)})`);
const schirm = (c, x, y) => [(x - c.cx) * c.z + 540, (y - c.cy) * c.z + 950];

// ---------- Töne
const SOUNDS = [], ton = (t, art, g = 0.6) => SOUNDS.push([+t.toFixed(3), art, g]);
ton(tLK, 'whoosh', 0.45); ton(tNicht - 0.05, 'hit', 0.8); ton(tNicht + 0.3, 'pop', 0.45); ton(tWohn + 0.2, 'ding', 0.4);
ton(tB - 0.12, 'whoosh', 0.5); for (let i = 0; i < 7; i++) ton(tLKn + 0.1 * i, 'tick', 0.4); ton(tFen, 'pop', 0.5); ton(tErl, 'ding', 0.6); ton(tErl + 0.2, 'pop', 0.4);
ton(tC - 0.12, 'whoosh', 0.6); ton(tAG + 0.15, 'thud', 0.85); ton(tDas, 'whoosh', 0.35); ton(tNorm, 'pop', 0.5); ton(tNorm + 0.3, 'ding', 0.5);
ton(tD - 0.12, 'whoosh', 0.6); ton(tLG, 'pop', 0.5); ton(tKue, 'swipe', 0.5); ton(tLK2, 'pop', 0.5); ton(tGeht - 0.15, 'whoosh', 0.55); ton(tGeht + 0.05, 'thud', 0.85); ton(tGeht + 0.2, 'hit', 0.5);
ton(tE - 0.12, 'whoosh', 0.6); ton(tBohr, 'swipe', 0.45); for (let i = 0; i < 6; i++) ton(tFas + 0.1 * i, 'tick', 0.45); ton(tNur, 'swipe', 0.6); ton(tErlb, 'ding', 0.55);
ton(tF - 0.12, 'whoosh', 0.6); ton(tSchl, 'swipe', 0.45); ton(t22, 'pop', 0.6); ton(t22 + 0.2, 'tick', 0.4); ton(tAus, 'thud', 0.55);
ton(tG - 0.12, 'whoosh', 0.6); ton(tTrick, 'pop', 0.45); for (let i = 0; i < 3; i++) ton(tKab + 0.18 * i, 'tick', 0.55); for (let i = 0; i < 3; i++) ton(tKlem + 0.15 * i, 'pop', 0.5); ton(tBohrer, 'swipe', 0.6);
ton(tH - 0.12, 'whoosh', 0.6); ton(tJed, 'pop', 0.6); ton(tJed + 0.15, 'pop', 0.5); ton(tJed + 0.3, 'pop', 0.5); ton(tVerm, 'ding', 0.5);
ton(tI - 0.12, 'whoosh', 0.6); ton(tI + 0.34, 'pop', 0.5); ton(tJ - 0.12, 'whoosh', 0.6);
window.__ffSchnitte = [tLK, tWohn, tB, tFen, tErl, tC, tAG, tDas, tNorm, tD, tKue, tLK2, tGeht, tE, tBohr, tFas, tNur, tF, tSchl, t22, tAus,
  tG, tKab, tKlem, tBohrer, tH, tJed, tVerm, tI, tFakten + 0.8, tJ, DUR - 1.6];

const CSS = `
.ro .l, .ro .z { text-shadow: 0 2px 10px rgba(0,0,0,.7); }
`;

// ---------- Bausteine
const puls = (t, t0, d = 0.35) => (t < t0 || t > t0 + d ? 0 : Math.sin((Math.PI * (t - t0)) / d));
const mod = (a, n) => ((a % n) + n) % n;
const verlauf = (defs, id, stops, x2 = 0, y2 = 1) => { const g = S('linearGradient', { id, x1: 0, y1: 0, x2, y2 }, defs); for (const [o, c, op = 1] of stops) S('stop', { offset: o, 'stop-color': c, 'stop-opacity': op }, g); return `url(#${id})`; };
const zeig = (e, on) => (e.style.display = on ? '' : 'none');
const tf = (e, x, y, s = 1, r = 0) => e.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})${r ? ` rotate(${r.toFixed(2)})` : ''}${s !== 1 ? ` scale(${Math.max(0.0001, s).toFixed(4)})` : ''}`);
const BIRNEN = ['#ffd33d', '#ff5a3c', '#7fe3ff', '#7dff8a', '#ff9ad5', '#fff1c6'];
const HAKEN = 'M-40 2 L-12 30 L44 -30';

// Lichterkette entlang einer Kurve (Punkte-Funktion pt(u) -> [x, y]). set(an, t, blink): an = Anteil eingeschalteter Birnen 0..1
function kette(p, pt, n, { warm = false, r = 7, seed = 1 } = {}) {
  const g = S('g', {}, p); let d = '';
  for (let i = 0; i <= 40; i++) { const [x, y] = pt(i / 40); d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); }
  S('path', { d, fill: 'none', stroke: '#2a2f3d', 'stroke-width': 2.5 }, g);
  const rnd = mulberry32(seed), B = [];
  for (let i = 0; i < n; i++) { const [x, y] = pt((i + 0.5) / n), f = warm ? '#ffd98a' : BIRNEN[i % BIRNEN.length];
    const gl = S('circle', { cx: x.toFixed(1), cy: (y + r).toFixed(1), r: r * 3.2, fill: f, opacity: 0 }, g);
    const b = S('ellipse', { cx: x.toFixed(1), cy: (y + r).toFixed(1), rx: r * 0.75, ry: r, fill: '#3a3f4e' }, g);
    B.push({ gl, b, f, ph: rnd() * 6.28 }); }
  return { g, set(an, t, blink = 0) { B.forEach((q, i) => { const on = (i + 0.5) / n <= an; const w = 1 - blink * (0.5 + 0.5 * Math.sin(t * 9 + q.ph * 3)) ;
    q.b.setAttribute('fill', on ? q.f : '#3a3f4e'); q.gl.setAttribute('opacity', on ? (0.22 * (0.75 + 0.25 * Math.sin(t * 3 + q.ph)) * w).toFixed(3) : 0); if (on && blink) q.b.setAttribute('opacity', (0.35 + 0.65 * w).toFixed(2)); else q.b.removeAttribute('opacity'); }); } };
}
const durchhang = (x0, x1, y, sag) => (u) => [lerp(x0, x1, u), y + sag * 4 * u * (1 - u)];

// Hammer (Richterhammer) – Ursprung = Kopfmitte; set(winkel)
function hammer(p) {
  const g = S('g', {}, p), arm = S('g', {}, g);
  S('rect', { x: -12, y: 0, width: 24, height: 230, rx: 10, fill: '#8a5a2b' }, arm); S('rect', { x: 2, y: 0, width: 10, height: 230, fill: '#6a421c', opacity: 0.6 }, arm);
  S('rect', { x: -95, y: -48, width: 190, height: 96, rx: 22, fill: '#a86b34' }, arm); S('rect', { x: -95, y: 12, width: 190, height: 36, rx: 14, fill: '#7a4a20' }, arm);
  S('rect', { x: -110, y: -52, width: 26, height: 104, rx: 8, fill: '#d9a441' }, arm); S('rect', { x: 84, y: -52, width: 26, height: 104, rx: 8, fill: '#d9a441' }, arm);
  return { g, set(x, y, r) { tf(g, x, y, 1, r); } };
}
// Schlagklotz unter dem Hammer
function klotz(p, x, y) { const g = S('g', { transform: `translate(${x},${y})` }, p); S('ellipse', { cx: 0, cy: 22, rx: 130, ry: 20, fill: '#000', opacity: 0.3 }, g); S('rect', { x: -110, y: -20, width: 220, height: 40, rx: 18, fill: '#7a4a20' }, g); S('rect', { x: -110, y: -20, width: 220, height: 14, rx: 7, fill: '#a86b34' }, g); return g; }
// Druckwelle (Ringe) – update(t, t0, x, y)
function welle(p, farbe = F.gelb) { const R = [0, 1, 2].map(() => S('circle', { fill: 'none', stroke: farbe, 'stroke-width': 8 }, p));
  return (t, t0, x, y) => R.forEach((c, i) => { const u = t - t0 - 0.08 * i; if (u < 0 || u > 0.7) { c.style.display = 'none'; return; } c.style.display = '';
    c.setAttribute('cx', x); c.setAttribute('cy', y); c.setAttribute('r', (40 + 420 * eo3(u / 0.7)).toFixed(1)); c.setAttribute('opacity', (0.8 * (1 - u / 0.7)).toFixed(2)); }); }
// Brief (Kündigung): Blatt mit Zeilen und rotem Siegel. Ursprung = Mitte. Liefert {g, fetzen: update(t, t0)}
function brief(p, s = 1) {
  const g = S('g', {}, p), ganz = S('g', {}, g);
  S('rect', { x: -110 * s, y: -150 * s, width: 220 * s, height: 300 * s, rx: 10, fill: '#f5f2e9' }, ganz);
  S('rect', { x: -84 * s, y: -120 * s, width: 120 * s, height: 16 * s, rx: 6, fill: F.rot }, ganz);
  for (let i = 0; i < 7; i++) S('rect', { x: -84 * s, y: (-80 + i * 26) * s, width: (i === 6 ? 90 : 168) * s, height: 9 * s, rx: 4, fill: '#c7c9cf' }, ganz);
  S('circle', { cx: 52 * s, cy: 112 * s, r: 24 * s, fill: F.rot }, ganz);
  const fz = S('g', {}, g), FZ = [], r = mulberry32(31);
  for (let i = 0; i < 24; i++) { const e = S('rect', { x: -14 * s, y: -18 * s, width: (16 + 14 * r()) * s, height: (18 + 20 * r()) * s, rx: 2, fill: i % 5 ? '#f5f2e9' : F.rot }, fz);
    FZ.push({ e, x0: (-80 + 160 * r()) * s, y0: (-120 + 240 * r()) * s, a: r() * 6.28, v: (300 + 500 * r()) * s, w: (r() - 0.5) * 900 }); }
  return { g, update(t, t0) { const u = t - t0; zeig(ganz, u < 0); zeig(fz, u >= 0 && u < 1.6); if (u < 0 || u >= 1.6) return;
    FZ.forEach((f) => { tf(f.e, f.x0 + Math.cos(f.a) * f.v * u * 0.7, f.y0 + Math.sin(f.a) * f.v * u * 0.6 + 600 * u * u, 1, f.w * u); f.e.setAttribute('opacity', (1 - u / 1.6).toFixed(2)); }); } };
}
// Bohrmaschine (Ursprung = Bohrerspitze, zeigt nach links). set(x, y, dreh)
function bohrer(p) {
  const g = S('g', {}, p), bit = S('g', {}, g);
  S('rect', { x: 0, y: -9, width: 120, height: 18, rx: 4, fill: '#c9d1d9' }, bit);
  const ril = []; for (let i = 0; i < 6; i++) ril.push(S('rect', { x: 10 + i * 18, y: -9, width: 6, height: 18, fill: '#7d8791' }, bit));
  S('rect', { x: 110, y: -26, width: 50, height: 52, rx: 10, fill: '#2a2f3d' }, g);
  S('rect', { x: 150, y: -70, width: 230, height: 120, rx: 34, fill: '#ff8a1e' }, g); S('rect', { x: 150, y: 10, width: 230, height: 40, rx: 20, fill: '#c46310' }, g);
  S('path', { d: 'M300 40 L340 40 L370 210 Q372 230 352 230 L300 230 Q285 230 288 212 Z', fill: '#2a2f3d' }, g);
  S('rect', { x: 270, y: 40, width: 22, height: 50, rx: 8, fill: F.gelb }, g);
  return { g, set(x, y, dreh, s = 1) { tf(g, x, y, s); ril.forEach((r, i) => r.setAttribute('x', (10 + mod(i * 18 + dreh * 40, 108)).toFixed(1))); } };
}
// rotes Kreuz (Ursprung Mitte)
function kreuz(p, r = 120) { const g = S('g', {}, p); S('path', { d: `M${-r} ${-r} L${r} ${r} M${r} ${-r} L${-r} ${r}`, stroke: F.rot, 'stroke-width': r * 0.24, 'stroke-linecap': 'round' }, g); return g; }
function haken(p, r = 1, farbe = F.gruen) { const g = S('g', {}, p); S('circle', { r: 70, fill: farbe }, g); S('path', { d: HAKEN, fill: 'none', stroke: '#fff', 'stroke-width': 18, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g); g.setAttribute('data-r', r); return g; }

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
  const kg = S('g', {}, g), KI = []; for (let i = 0; i < 6; i++) { const k = S('g', {}, kg); S('rect', { x: -46, y: -92, width: 92, height: 92, rx: 16, fill: F.gelb }, k); S('rect', { x: -46, y: -22, width: 92, height: 22, rx: 0, fill: '#000', opacity: 0.12 }, k);
    S('text', { x: 0, y: -24, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 66, fill: F.tinte }, k, '!'); KI.push(k); }
  S('rect', { x: -30, y: 1150, width: 1140, height: 30, rx: 15, fill: '#07162e' }, g);
  const RO = []; for (let i = 0; i < 13; i++) { const r = S('g', {}, g); S('circle', { r: 16, fill: '#0b2247' }, r); S('rect', { x: -1.5, y: -12, width: 3, height: 24, fill: '#2a5ea8' }, r); RO.push(r); }
  const lk = kette(g, durchhang(140, 940, 800, 40), 18, { seed: 77 });
  return { g, update(t) { const u = t - tI;
    for (let i = 0; i < 12; i++) { const ph = (u * 0.42 + i / 12) % 1, q = i % 2; R[i].setAttribute('cx', ((q ? 799 : 700) + Math.sin(ph * 5 + i) * 18 + ph * 46).toFixed(1)); R[i].setAttribute('cy', ((q ? 800 : 740) - ph * 150).toFixed(1)); R[i].setAttribute('r', (14 + ph * 34).toFixed(1)); R[i].setAttribute('opacity', (Math.min(1, ph * 6) * (1 - ph) * 0.9).toFixed(3)); }
    KI.forEach((k, i) => k.setAttribute('transform', `translate(${(mod(i * 240 + u * 250 + 60, 1440) - 180).toFixed(1)},1150)`));
    RO.forEach((r, i) => r.setAttribute('transform', `translate(${45 + i * 90},1199) rotate(${((u * 250 * 57.3) / 16).toFixed(1)})`));
    lk.set(1, t); } };
}

// Nachthimmel mit Sternen
function himmel(p, defs, id, stops, seed = 3) {
  S('rect', { x: -800, y: -400, width: 2700, height: 2800, fill: verlauf(defs, 'hi-' + id, stops) }, p);
  const r = mulberry32(seed); for (let i = 0; i < 70; i++) S('circle', { cx: (-300 + r() * 1700).toFixed(0), cy: (-100 + r() * 900).toFixed(0), r: (0.9 + r() * 1.6).toFixed(1), fill: '#fff', opacity: (0.2 + r() * 0.5).toFixed(2) }, p);
}

async function build() {
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const { svg, defs } = buehne2d({});

  // Szene A/B: Haus bei Nacht
  const As = S('g', {}, svg);
  himmel(As, defs, 'a', [[0, '#07122a'], [0.6, '#1b2f5c'], [1, '#3a3f78']], 3);
  { const r = mulberry32(5); for (let x = -700; x < 1800; x += 180) { if (x > 60 && x < 1020) continue; const h = 300 + r() * 300; S('rect', { x, y: 1250 - h, width: 160, height: h, fill: '#0c1a33' }, As); } }
  S('rect', { x: 130, y: 470, width: 820, height: 800, fill: '#3a2f4f' }, As); S('rect', { x: 130, y: 470, width: 820, height: 30, fill: '#2a2238' }, As);
  S('rect', { x: 540, y: 470, width: 410, height: 800, fill: '#000', opacity: 0.12 }, As);
  const BAL = [], FEN = [];
  BY.forEach((y, ri) => BX.forEach((x, ci) => {
    const fen = S('rect', { x: x - 90, y: y - 190, width: 180, height: 160, rx: 6, fill: '#1a1530' }, As);
    S('rect', { x: x - 6, y: y - 190, width: 12, height: 160, fill: '#2a2238' }, As);
    S('rect', { x: x - 165, y: y - 6, width: 330, height: 22, rx: 4, fill: '#5a4d6e' }, As);
    for (let bx = x - 155; bx <= x + 155; bx += 22) S('rect', { x: bx, y: y - 86, width: 5, height: 82, fill: '#8f86a3' }, As);
    S('rect', { x: x - 162, y: y - 92, width: 324, height: 10, rx: 5, fill: '#b4abc6' }, As);
    const k = kette(As, durchhang(x - 155, x + 155, y - 84, 20), 11, { seed: 10 + ri * 2 + ci, warm: ri === 0 && ci === 1 });
    const fk = kette(As, (u) => { const P = [[x - 90, y - 190], [x + 90, y - 190]]; return [lerp(x - 92, x + 92, u), y - 196 + 10 * Math.sin(u * Math.PI)]; }, 8, { seed: 30 + ri * 2 + ci, r: 6 });
    BAL.push({ k, fen, x, y, held: x === HX && y === HY, ri, ci }); FEN.push(fk);
  }));
  const snA = schnee(As, { n: 110, x0: -200, y0: 150, w: 1500, h: 1150, seed: 4, r: [1.2, 3.2] });
  S('rect', { x: -800, y: 1250, width: 2700, height: 900, fill: verlauf(defs, 'boA', [[0, '#6f7c99'], [0.25, '#3a4460'], [1, '#1c2234']]) }, As);
  const briefA = brief(As, 0.55);
  const hakA = haken(As);

  // Szene C: Amtsgericht + Häuschen
  const Cs = S('g', {}, svg);
  S('rect', { x: -500, y: -200, width: 2400, height: 2400, fill: verlauf(defs, 'ch', [[0, '#062b2e'], [0.6, '#0e4c50'], [1, '#1f7a78']]) }, Cs);
  S('rect', { x: -500, y: -200, width: 2400, height: 2400, fill: 'url(#fl-punkte)' }, Cs);
  S('rect', { x: -500, y: 1180, width: 2400, height: 900, fill: '#0a3336' }, Cs);
  { const g = S('g', { transform: 'translate(330,1180)' }, Cs);
    S('path', { d: 'M-260 -400 L0 -540 L260 -400 Z', fill: '#e9e4d6' }, g); S('path', { d: 'M0 -540 L260 -400 L0 -400 Z', fill: '#000', opacity: 0.1 }, g);
    S('rect', { x: -260, y: -400, width: 520, height: 34, fill: '#d6cfbd' }, g);
    for (let i = 0; i < 5; i++) { S('rect', { x: -220 + i * 105, y: -366, width: 50, height: 300, fill: '#f5f2e9' }, g); S('rect', { x: -195 + i * 105, y: -366, width: 25, height: 300, fill: '#000', opacity: 0.08 }, g); }
    for (let i = 0; i < 3; i++) S('rect', { x: -270 - i * 18, y: -66 + i * 22, width: 540 + i * 36, height: 22, fill: i % 2 ? '#c9c2b0' : '#d6cfbd' }, g); }
  const klC = klotz(Cs, 330, 1236), hamC = hammer(Cs), welC = welle(Cs);
  { const g = S('g', { transform: 'translate(860,1180)' }, Cs);
    S('rect', { x: -170, y: -300, width: 340, height: 300, fill: '#e2b46e' }, g); S('path', { d: 'M-200 -300 L0 -440 L200 -300 Z', fill: F.rot }, g);
    S('rect', { x: -120, y: -240, width: 100, height: 100, rx: 6, fill: '#ffd98a' }, g); S('rect', { x: 30, y: -240, width: 100, height: 100, rx: 6, fill: '#ffd98a' }, g);
    S('rect', { x: -40, y: -120, width: 80, height: 120, rx: 6, fill: '#7a4a20' }, g); }
  const kC = kette(Cs, durchhang(660, 1060, 870, 26), 13, { seed: 51 });
  const hakC = haken(Cs);

  // Szene D: Landgericht – Schreibtisch mit Brief
  const Ds = S('g', {}, svg);
  S('rect', { x: -500, y: -200, width: 2100, height: 2400, fill: verlauf(defs, 'dh', [[0, '#1a0b33'], [0.6, '#3b1a66'], [1, '#5b2a86']]) }, Ds);
  S('rect', { x: -500, y: -200, width: 2100, height: 2400, fill: 'url(#fl-punkte)' }, Ds);
  S('rect', { x: -500, y: 1150, width: 2100, height: 900, fill: '#5a3418' }, Ds); S('rect', { x: -500, y: 1150, width: 2100, height: 16, fill: '#7a4a24' }, Ds);
  { const r = mulberry32(12); for (let i = 0; i < 14; i++) S('rect', { x: -500, y: (1180 + i * 26 + r() * 8).toFixed(1), width: 2100, height: 2, fill: '#3e220e', opacity: 0.6 }, Ds); }
  const briefD = brief(Ds, 1.25), bDg = briefD.g;
  const kDg = S('g', {}, Ds); const kD = kette(kDg, (u) => [lerp(-140, 140, u), 40 * Math.sin(u * Math.PI * 3)], 12, { seed: 61, r: 9 });
  const klD = klotz(Ds, 780, 1130), hamD = hammer(Ds), welD = welle(Ds);

  // Szene E: Ziegelwand + Bohrer
  const Es = S('g', {}, svg);
  S('rect', { x: -500, y: -200, width: 2100, height: 2400, fill: '#7a3424' }, Es);
  for (let y = -200, row = 0; y < 2200; y += 70, row++) for (let x = -500 + (row % 2) * 80; x < 1600; x += 160) S('rect', { x: x + 4, y: y + 4, width: 152, height: 62, rx: 6, fill: row % 3 ? '#a8492f' : '#b5563a' }, Es);
  const lochE = S('circle', { cx: 400, cy: 900, r: 0, fill: '#2a120c' }, Es);
  const staubE = S('g', {}, Es), STB = []; { const r = mulberry32(71); for (let i = 0; i < 40; i++) STB.push({ c: S('circle', { r: (3 + 6 * r()).toFixed(1), fill: i % 2 ? '#e8c9a8' : '#d9a382' }, staubE), a: -Math.PI / 2 + (r() - 0.2) * 2.2, v: 160 + 260 * r(), ph: r() }); }
  const bE = bohrer(Es), xE = kreuz(Es, 150);
  const blattE = S('g', {}, Es); S('rect', { x: -130, y: -170, width: 260, height: 340, rx: 12, fill: '#f5f2e9' }, blattE);
  for (let i = 0; i < 6; i++) S('rect', { x: -96, y: -130 + i * 30, width: i === 5 ? 100 : 192, height: 10, rx: 5, fill: '#c7c9cf' }, blattE);
  S('path', { d: 'M-90 110 Q-60 70 -30 110 T30 105', fill: 'none', stroke: '#1f5fb0', 'stroke-width': 6 }, blattE);
  const hE = S('g', { transform: 'translate(90,120) scale(0.6)' }, blattE); S('circle', { r: 70, fill: F.gruen }, hE); S('path', { d: HAKEN, fill: 'none', stroke: '#fff', 'stroke-width': 18, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, hE);

  // Szene F: unser Balkon links, Schlafzimmer gegenüber rechts
  const Fs = S('g', {}, svg);
  himmel(Fs, defs, 'f', [[0, '#050a1c'], [0.6, '#122148'], [1, '#2d3f78']], 9);
  const mondF = S('g', {}, Fs); S('circle', { cx: 470, cy: 610, r: 50, fill: '#fff4d0' }, mondF); S('circle', { cx: 491, cy: 597, r: 45, fill: '#122148' }, mondF);
  S('rect', { x: -400, y: 640, width: 640, height: 1400, fill: '#3a2f4f' }, Fs);
  S('rect', { x: 0, y: 1000, width: 230, height: 22, fill: '#5a4d6e' }, Fs); for (let bx = 10; bx <= 220; bx += 22) S('rect', { x: bx, y: 916, width: 5, height: 84, fill: '#8f86a3' }, Fs);
  S('rect', { x: 0, y: 910, width: 230, height: 10, rx: 5, fill: '#b4abc6' }, Fs);
  const kF = kette(Fs, durchhang(10, 225, 918, 18), 9, { seed: 81, r: 9 });
  const strahl = S('path', { d: 'M150 940 L760 790 L760 1010 Z', fill: '#fff1c6', opacity: 0 }, Fs);
  S('rect', { x: 620, y: 640, width: 900, height: 1400, fill: '#2f3a5a' }, Fs);
  const zimmer = S('rect', { x: 660, y: 780, width: 300, height: 240, rx: 8, fill: '#151a2e' }, Fs);
  S('rect', { x: 690, y: 920, width: 240, height: 60, rx: 14, fill: '#d6dbe3' }, Fs); S('rect', { x: 690, y: 900, width: 70, height: 40, rx: 14, fill: '#f5f2e9' }, Fs);
  S('rect', { x: 760, y: 905, width: 170, height: 50, rx: 18, fill: '#6a8cd6' }, Fs); S('circle', { cx: 730, cy: 905, r: 24, fill: '#e7b48a' }, Fs);
  S('rect', { x: 805, y: 780, width: 10, height: 240, fill: '#2f3a5a' }, Fs); S('rect', { x: 650, y: 1016, width: 320, height: 16, fill: '#4a5678' }, Fs);
  const uhrF = S('g', {}, Fs); S('rect', { x: -150, y: -70, width: 300, height: 140, rx: 22, fill: '#0b0f1a' }, uhrF); S('rect', { x: -150, y: -70, width: 300, height: 140, rx: 22, fill: 'none', stroke: F.gelb, 'stroke-width': 6 }, uhrF);
  S('text', { x: 0, y: 36, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 104, fill: F.gelb }, uhrF, '22:00');
  const snF = schnee(Fs, { n: 70, x0: -100, y0: 200, w: 1300, h: 1000, seed: 8, r: [1, 2.6] });

  // Szene G: Geländer groß mit Kabelbindern und Klemmen
  const Gs = S('g', {}, svg);
  S('rect', { x: -500, y: -200, width: 2100, height: 2400, fill: verlauf(defs, 'gh', [[0, '#2b1036'], [0.6, '#6a2440'], [1, '#c4552a']]) }, Gs);
  S('rect', { x: -500, y: -200, width: 2100, height: 2400, fill: 'url(#fl-punkte)' }, Gs);
  for (let bx = 100; bx <= 1000; bx += 110) { S('rect', { x: bx - 12, y: 820, width: 24, height: 520, fill: '#8f86a3' }, Gs); S('rect', { x: bx + 2, y: 820, width: 10, height: 520, fill: '#6f6683' }, Gs); }
  S('rect', { x: -100, y: 790, width: 1300, height: 44, rx: 20, fill: '#b4abc6' }, Gs); S('rect', { x: -100, y: 816, width: 1300, height: 18, rx: 9, fill: '#8f86a3' }, Gs);
  const kG = kette(Gs, durchhang(40, 1040, 834, 60), 14, { seed: 91, r: 13 });
  const KABEL = [210, 540, 870].map((x) => { const g = S('g', {}, Gs); S('rect', { x: -26, y: -34, width: 52, height: 68, rx: 22, fill: 'none', stroke: '#15171c', 'stroke-width': 12 }, g); S('rect', { x: 18, y: -10, width: 26, height: 20, rx: 4, fill: '#15171c' }, g); return { g, x }; });
  const KLEM = [375, 705].map((x) => { const g = S('g', {}, Gs); S('path', { d: 'M-40 -40 L40 -40 L40 30 Q40 50 20 50 L20 0 L-20 0 L-20 50 Q-40 50 -40 30 Z', fill: F.gelb }, g); S('rect', { x: -40, y: -40, width: 80, height: 16, fill: '#c9a020' }, g); return { g, x }; });
  const bG = bohrer(Gs), xG = kreuz(Gs, 110);

  // Szene H: Bitte (Marken-Blau)
  const Hs = S('g', {}, svg);
  S('rect', { x: -500, y: -200, width: 2100, height: 2400, fill: F.marke }, Hs); S('rect', { x: -500, y: -200, width: 2100, height: 2400, fill: 'url(#fl-punkte)' }, Hs);
  S('rect', { x: -500, y: 1240, width: 2100, height: 900, fill: '#123f7c' }, Hs);
  const handy = S('g', { transform: 'translate(300,960)' }, Hs);
  S('rect', { x: -140, y: -260, width: 280, height: 520, rx: 40, fill: '#0b0f1a' }, handy); S('rect', { x: -122, y: -232, width: 244, height: 464, rx: 26, fill: '#1b2f5c' }, handy);
  kette(handy, durchhang(-110, 110, -40, 30), 7, { seed: 99, r: 8 }).set(1, 0);
  S('rect', { x: -110, y: -20, width: 220, height: 14, rx: 7, fill: '#b4abc6' }, handy);
  const teil = S('g', { transform: 'translate(0,150)' }, handy); S('circle', { r: 52, fill: F.gelb }, teil); S('path', { d: 'M-20 18 L-20 -6 Q-20 -18 -8 -18 L18 -18 M6 -32 L22 -18 L6 -4', fill: 'none', stroke: F.tinte, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, teil);
  const HAUS = [[760, 760], [820, 1010], [740, 1220]].map(([x, y], i) => { const g = S('g', {}, Hs); S('rect', { x: -70, y: -60, width: 140, height: 110, fill: '#f5f2e9' }, g); S('path', { d: 'M-88 -60 L0 -120 L88 -60 Z', fill: F.gelb }, g);
    S('rect', { x: -20, y: -10, width: 40, height: 60, fill: '#1f5fb0' }, g); return { g, x, y }; });
  const PFEIL = HAUS.map(() => S('circle', { r: 16, fill: F.gelb }, Hs));

  const fab = fabrik(svg), fl = flut(svg);
  const blitz = S('rect', { width: 1080, height: 1920, fill: '#fff8e0', opacity: 0 }, svg);

  // ---------- Text (HTML)
  const ov = new Overlay(DATA, { chip: 'Kleingedruckt', folge: 14 });
  const kopf = 'ZWEI URTEILE ZUR<br><span class="y">LICHTERKETTE</span>';
  ov.block({ cls: 'hl s', html: kopf, top: 345, tIn: -1, tOut: tNicht - 0.1 }); ov.block({ cls: 'hl s', html: kopf, top: 345, tIn: tJ + 0.25, tOut: 99 });
  ov.block({ cls: 'hl s', top: 345, tIn: tNicht + 0.05, tOut: tB - 0.12, html: 'KOSTET DICH NICHT<br><span class="y">DIE WOHNUNG</span>' });
  ov.block({ cls: 'hl s', top: 345, tIn: tB + 0.2, tOut: tErl - 0.25, html: 'BALKON +<br><span class="y">FENSTER</span>' });
  ov.block({ cls: 'hl s', top: 345, tIn: tErl, tOut: tC - 0.12, html: 'GRUNDSÄTZLICH<br><span class="y">ERLAUBT</span>' });
  ov.block({ cls: 'ro', top: 345, tIn: tC + 0.2, tOut: tDas - 0.25, html: '<div class="l">URTEIL</div><div class="v"><span class="y">1</span></div><div class="z">AMTSGERICHT</div>' });
  ov.block({ cls: 'hl s', top: 345, tIn: tDas, tOut: tD - 0.12, html: 'GEHÖRT ZUM<br><span class="y">NORMALEN WOHNEN</span>' });
  ov.block({ cls: 'ro', top: 345, tIn: tD + 0.2, tOut: tKue - 0.25, html: '<div class="l">URTEIL</div><div class="v"><span class="y">2</span></div><div class="z">LANDGERICHT BERLIN</div>' });
  ov.block({ cls: 'hl s', top: 345, tIn: tKue, tOut: tGeht - 0.1, html: 'KÜNDIGUNG WEGEN<br><span class="y">LICHTERKETTE?</span>' });
  ov.stamp({ text: 'NEIN', kind: 'gruen', top: 400, tIn: tGeht + 0.1, tOut: tE - 0.15 });
  ov.block({ cls: 'hl s', top: 345, tIn: tE + 0.15, tOut: tNur - 0.25, html: 'BOHREN IN<br><span class="y">DIE FASSADE?</span>' });
  ov.block({ cls: 'hl s', top: 345, tIn: tNur, tOut: tF - 0.12, html: 'NUR MIT<br><span class="y">ERLAUBNIS</span>' });
  ov.block({ cls: 'hl s', top: 345, tIn: tF + 0.15, tOut: t22 - 0.25, html: 'STRAHLT INS<br><span class="y">SCHLAFZIMMER?</span>' });
  ov.block({ cls: 'hl s', top: 345, tIn: t22, tOut: tG - 0.12, html: 'SPÄTESTENS<br><span class="y">22 UHR AUS</span>' });
  ov.block({ cls: 'hl s', top: 345, tIn: tG + 0.15, tOut: tKab - 0.25, html: 'DER <span class="y">TRICK</span>:' });
  ov.block({ cls: 'hl s', top: 345, tIn: tKab, tOut: tBohrer - 0.2, html: 'KABELBINDER<br><span class="y">ODER KLEMMEN</span>' });
  ov.block({ cls: 'hl s', top: 345, tIn: tBohrer, tOut: tH - 0.12, html: 'STATT<br><span class="y">BOHRER</span>' });
  ov.block({ cls: 'hl s', top: 345, tIn: tH + 0.15, tOut: tI - 0.12, html: 'CREW, SCHICKT DAS<br><span class="y">WEITER</span>' });
  ov.block({ top: 335, tIn: tI + 0.2, tOut: tJ - 0.1, html: 'MEHR <span class="y">FAKTEN</span>' });
  ov.block({ cls: 'hl xs', top: 478, tIn: tI + 0.34, tOut: tJ - 0.1, html: 'FRISCH AUS DER FABRIK' });
  const AN = {}, an = (n) => (AN[n] = anker2d(-500, -500));
  ov.tag({ html: 'AG ESCHWEILER', cls: 'yel', anchor: an('ag'), off: [250, 60], tIn: tAG + 0.25, tOut: tDas - 0.1 });
  ov.tag({ html: 'LG BERLIN', cls: 'yel', anchor: an('lg'), off: [-60, -170], tIn: tLG + 0.2, tOut: tKue - 0.1 });
an('brief');
  ov.tag({ html: 'NACHBARN', cls: 'dark', anchor: an('nach'), off: [0, -300], tIn: tSchl + 0.2, tOut: t22 - 0.05 });

  return { As, BAL, FEN, snA, briefA, hakA, Cs, hamC, welC, kC, hakC, Ds, briefD, bDg, kDg, kD, hamD, welD, Es, lochE, STB, staubE, bE, xE, blattE,
    Fs, kF, strahl, zimmer, uhrF, mondF, snF, Gs, kG, KABEL, KLEM, bG, xG, Hs, handy, teil, HAUS, PFEIL, fab, fl, blitz, ov, AN, sounds: SOUNDS };
}

function frame(t, c) {
  const s = szene(t), tau = t >= tJ ? t - DUR : t, A = c.AN;
  zeig(c.As, s === 'A' || s === 'B'); zeig(c.Cs, s === 'C'); zeig(c.Ds, s === 'D'); zeig(c.Es, s === 'E'); zeig(c.Fs, s === 'F'); zeig(c.Gs, s === 'G'); zeig(c.Hs, s === 'H');
  zeig(c.fab.g, s === 'I'); if (s === 'I') c.fab.update(t);
  let bl = 0;
  const set = (n, p) => { A[n].x = p[0]; A[n].y = p[1]; };

  if (s === 'A' || s === 'B') {
    const u = s === 'A' ? tau : t;                       // Zeit für den Zustand (Loop: tau < 0 = Anfangszustand)
    const K = atmen(s === 'A' ? kam(KA, tau) : kam(KB, t), t); setze(c.As, K);
    c.snA.update(t);
    c.BAL.forEach((b, i) => { let an = 0;
      if (b.held) an = 1;
      else if (b.ri === 0 && b.ci === 0) an = pr(u, tLKn, 0.75);
      else an = pr(u, tErl + 0.06 * i, 0.35);
      b.k.set(an, t); b.fen.setAttribute('fill', an > 0.5 ? '#3a2e5a' : '#1a1530'); });
    c.FEN.forEach((f, i) => f.set(i === 0 ? pr(u, tFen, 0.5) : c.BAL[i].held ? 1 : pr(u, tErl + 0.06 * i, 0.35), t));
    // Brief fliegt zum Helden-Balkon und zerreißt auf „nicht“
    const bk = eo3(pr(u, tLK - 0.2, 0.9)), bx = lerp(1150, HX - 10, bk), by = lerp(560, HY - 230, bk);
    zeig(c.briefA.g, u > tLK - 0.2 && u < tNicht + 1.6); tf(c.briefA.g, bx, by, 1, lerp(30, -6, bk)); c.briefA.update(u, tNicht);
    bl = u >= tNicht ? 0.5 * (1 - pr(u, tNicht, 0.22)) : 0;
    const hk = back(pr(u, tErl + 0.1, 0.4), 1.6); zeig(c.hakA, s === 'B' && u >= tErl + 0.1); tf(c.hakA, 540, 1140, Math.max(0.001, hk));
  }
  if (s === 'C') {
    const K = atmen(kam(KC, t), t); setze(c.Cs, K);
    const sw = pr(t, tAG - 0.15, 0.3), up = t < tAG + 0.15 ? sw : 1 - 0.3 * pr(t, tAG + 0.3, 0.5);
    c.hamC.set(380, lerp(900, 1140, eo3(Math.min(1, sw * 1.0))) - 60 * (t > tAG + 0.3 ? pr(t, tAG + 0.3, 0.5) : 0), lerp(-35, 0, sw));
    c.welC(t, tAG + 0.15, 330, 1230);
    c.kC.set(pr(t, tDas, 0.6), t);
    const hk = back(pr(t, tNorm + 0.2, 0.4), 1.6); zeig(c.hakC, t >= tNorm + 0.2); tf(c.hakC, 860, 1000, Math.max(0.001, hk) * 0.9);
    set('ag', schirm(K, 330, 640));
  }
  if (s === 'D') {
    const K = atmen(kam(KD, t), t); setze(c.Ds, K);
    const bk = eo3(pr(t, tKue, 0.5)); zeig(c.bDg, t >= tKue); tf(c.bDg, lerp(-300, 470, bk), 930, 1, lerp(-20, -4, bk)); c.briefD.update(t, tGeht + 0.05);
    const kk = back(pr(t, tLK2, 0.45), 1.5); zeig(c.kDg, t >= tLK2); tf(c.kDg, 470, 1110, Math.max(0.001, kk)); c.kD.set(1, t);
    const sw = pr(t, tGeht - 0.2, 0.25); c.hamD.set(800, lerp(800, 1040, eo3(sw)) - 50 * pr(t, tGeht + 0.3, 0.5), lerp(-30, 0, sw));
    c.welD(t, tGeht + 0.05, 780, 1130);
    bl = t >= tGeht + 0.05 ? 0.45 * (1 - pr(t, tGeht + 0.05, 0.22)) : 0;
    set('lg', schirm(K, 780, 1000)); set('brief', schirm(K, 470, 780));
  }
  if (s === 'E') {
    const K = atmen(kam(KE, t), t); setze(c.Es, K);
    const ein = eo3(pr(t, tBohr, 0.5)), bohrt = t >= tFas && t < tNur, tief = 30 * pr(t, tFas, 0.7), weg = eo3(pr(t, tErlb, 0.4));
    c.bE.set(lerp(1200, 400 + 6, ein) - tief + 700 * weg, 900 + (bohrt ? 2 * Math.sin(t * 60) : 0), t * (bohrt ? 30 : 0), 1.6);
    c.lochE.setAttribute('r', (16 * pr(t, tFas, 0.5)).toFixed(1));
    zeig(c.staubE, bohrt); if (bohrt) c.STB.forEach((q) => { const uu = mod((t - tFas) / 0.6 + q.ph, 1); q.c.setAttribute('cx', (400 + Math.cos(q.a) * q.v * uu * 0.6 + 30).toFixed(1)); q.c.setAttribute('cy', (900 + Math.sin(q.a) * q.v * uu * 0.5 + 300 * uu * uu).toFixed(1)); q.c.setAttribute('opacity', (1 - uu).toFixed(2)); });
    const xk = back(pr(t, tNur, 0.35), 1.6); zeig(c.xE, t >= tNur && t < tErlb + 0.2); tf(c.xE, 560, 900, Math.max(0.001, xk));
    const bk = back(pr(t, tErlb, 0.45), 1.4); zeig(c.blattE, t >= tErlb); tf(c.blattE, 540, 930, 1.7 * Math.max(0.001, bk), -4);
  }
  if (s === 'F') {
    const K = atmen(kam(KF, t), t); setze(c.Fs, K);
    c.snF.update(t);
    const aus = t >= tAus + 0.05, blink = t >= tSchl ? 1 : 0.4;
    c.kF.set(aus ? 0 : 1, t, aus ? 0 : blink);
    c.strahl.setAttribute('opacity', aus ? 0 : (pr(t, tSchl, 0.3) * (0.18 + 0.12 * Math.sin(t * 9))).toFixed(3));
    c.zimmer.setAttribute('fill', aus ? '#0d1122' : t >= tSchl ? '#5a4f3a' : '#151a2e');
    const uk = back(pr(t, t22, 0.4), 1.6); zeig(c.uhrF, t >= t22); tf(c.uhrF, 560, 1180, Math.max(0.001, uk));
    c.mondF.setAttribute('opacity', (0.35 + 0.65 * pr(t, tAus, 0.5)).toFixed(2));
    set('nach', schirm(K, 810, 1030));
  }
  if (s === 'G') {
    const K = atmen(kam(KG, t), t); setze(c.Gs, K);
    c.kG.set(1, t);
    c.KABEL.forEach((k, i) => { const kk = back(pr(t, tKab + 0.18 * i, 0.3), 1.6); zeig(k.g, t >= tKab + 0.18 * i); tf(k.g, k.x, 812, Math.max(0.001, kk)); });
    c.KLEM.forEach((k, i) => { const kk = eo3(pr(t, tKlem + 0.15 * i, 0.3)); zeig(k.g, t >= tKlem + 0.15 * i); tf(k.g, k.x, lerp(600, 812, kk)); });
    const bk = back(pr(t, tBohrer, 0.4), 1.4); zeig(c.bG.g, t >= tBohrer); c.bG.set(lerp(1150, 400, eo3(pr(t, tBohrer, 0.4))), 1150, 0, 0.9);
    zeig(c.xG, t >= tBohrer + 0.15); tf(c.xG, 560, 1160, Math.max(0.001, back(pr(t, tBohrer + 0.15, 0.35), 1.6)));
  }
  if (s === 'H') {
    const K = atmen(kam(KH, t), t); setze(c.Hs, K);
    tf(c.teil, 0, 150, 1 + 0.12 * puls(t, tJed - 0.1, 0.4));
    c.HAUS.forEach((h, i) => { const kk = back(pr(t, tJed + 0.15 * i + 0.25, 0.35), 1.5); zeig(h.g, t >= tJed + 0.15 * i + 0.25); tf(h.g, h.x, h.y, 1.4 * Math.max(0.001, kk) * (1 + 0.06 * puls(t, tVerm, 0.4))); });
    c.PFEIL.forEach((p, i) => { const u = pr(t, tJed + 0.15 * i - 0.1, 0.35); zeig(p, u > 0 && u < 1); const [x0, y0] = [300, 1110], h = c.HAUS[i]; p.setAttribute('cx', lerp(x0, h.x, eio(u)).toFixed(1)); p.setAttribute('cy', (lerp(y0, h.y, eio(u)) - 120 * Math.sin(Math.PI * u)).toFixed(1)); });
  }

  c.blitz.setAttribute('opacity', bl.toFixed(3)); zeig(c.blitz, bl > 0.002);
  let fk = 0, ff = FLUTEN[0]; for (const f of FLUTEN) { const k = (t - (f[0] - 0.2)) / 0.4; if (k > 0 && k < 1) { fk = k; ff = f; } }
  c.fl(fk, ff[1], ff[2]);
  c.ov.update(t, null, KAM2D);
}

boot({ DUR, build, frame });
