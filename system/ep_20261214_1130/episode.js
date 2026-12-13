// EPISODE (STIL FLACH) – Kleingedruckt #19: Weihnachtspaket – nur bis 500 € abgesichert, Abgabe bis 21.12.
// Fakten (DHL Transportversicherung, dhl.de, Stand 12/2026; Deutsche Handwerks Zeitung 26.11.2026; inFranken 10.12.2026):
//   DHL haftet bei Paketen national bis 500 € (verschuldeter Schaden); Päckchen nicht versichert; liegt der Warenwert darüber,
//   kann die Haftung ganz entfallen (dhz). Transportversicherung bis 2.500 € +6,99 €, bis 25.000 € +19,99 € pro Paket.
//   Fristen Inland: DHL Paket 21.12., DPD/GLS 21.12. 12 Uhr, Hermes Paketshop 19.12. 12 Uhr.
// PLAN (ein Absatz = eine Handlung, Bewegung startet auf dem Wort):
//  1 Hook     – Weihnachtspaket groß, daneben Wert-Säule mit gelber 500-€-Linie; „500“: Füllung steigt an die Linie (Funken),
//               „abgesichert“: grünes Schild mit Haken ploppt aufs Paket. Schneefall.
//  2 DHL      – Förderband: Paket fährt ein (grünes Schild), „Päckchen“: kleines Päckchen fährt ein, „nicht“: rotes Kreuz.
//  3 Mehr     – Paket offen, Geschenke steigen heraus, Wert-Säule rast über 500 (rot), „entfallen“: Schild zerspringt (Splitter, Blitz).
//  4 Frist    – Abreißkalender: Blätter fliegen 14 → 21 („21.“), roter Ring, Pakete laufen unten aufs Band. Schnee.
//  5 Hermes   – Kalender 19 ploppt, Uhr dreht auf 12 („zwölf“).
//  6 Trick    – teures Paket mit Preisanhänger, goldenes Plus-Schild fällt aufs Paket („Transportversicherung“), Glitzer.
//  7 Preis    – Wert-Säule: Gold-Füllung steigt bis 2.500 (Zähler), Anhänger +6,99 € schwingt ein („sechs“).
//  8 Bitte    – Marken-Blau: Handy mit Teilen-Knopf, kleine Pakete fliegen zu drei Häusern („jemandem“).
//  9 Abspann  – gezeichnete Fabrik, „Mehr Fakten frisch aus der Fabrik.“
// 10 Loop     – zurück ins Startbild (Szene A mit tau = t − DUR).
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
const t500 = wt('500'), tAbg = wt('abgesichert');
const tDHL = wt('DHL'), tPaeck = wt('Päckchen'), tNicht = wt('nicht');
const tMehr = wt('mehr'), tDrin = wt('drin'), tHaft = wt('Haftung'), tEntf = wt('entfallen');
const tLaeuft = wt('läuft'), t21 = wt('21');
const tHermes = wt('Hermes'), t19 = wt('19'), t12 = wt('12');
const tTrick = wt('Trick'), tTeuer = wt('Teures'), tBuch = wt('Buch'), tTV = wt('Transportversicherung');
const t2500 = wt('2.500'), tKostet = wt('kostet'), t6 = wt('6', 0, { ab: absatz(7) }), tExtra = wt('extra');
const tJem = wt('jemandem'), tVerschickt = wt('verschickt'), tFakten = wt('Fakten');
const szene = (t) => (t < tB ? 'A' : t < tC ? 'B' : t < tD ? 'C' : t < tE ? 'D' : t < tF ? 'E' : t < tG ? 'F' : t < tH ? 'G' : t < tI ? 'H' : t < tJ ? 'I' : 'A');
const FLUTEN = [[tB, '#2d5d9a', F.gelb], [tC, '#5b2a86', F.gelb], [tD, '#1f7a52', '#ffffff'], [tE, '#1f8a7a', F.gelb],
  [tF, '#c4852a', F.tinte], [tG, '#7a2a3a', F.gelb], [tH, F.marke, F.gelb], [tI, F.gelb, F.tinte], [tJ, '#7a1e2e', F.gelb]];

// ---------- Kamera: Schlüssel [t, cx, cy, z] – Weltpunkt (cx, cy) liegt bei (540, 950)
function kam(keys, t) {
  let c = { cx: keys[0][1], cy: keys[0][2], z: keys[0][3] };
  for (let i = 1; i < keys.length; i++) { const [k0, cx, cy, z] = keys[i], k = sstep(k0 - 0.04, k0 + 0.45, t); if (k <= 0) break;
    c = { cx: lerp(c.cx, cx, k), cy: lerp(c.cy, cy, k), z: Math.exp(lerp(Math.log(c.z), Math.log(z), k)) }; }
  return c;
}
const KA = [[0, 560, 950, 1.0], [-1.7, 560, 955, 1.04], [t500, 620, 920, 1.08], [tAbg, 480, 990, 1.1]];
const KB = [[0, 540, 960, 1.0], [tDHL, 420, 980, 1.14], [tPaeck, 660, 1000, 1.14], [tNicht + 0.25, 560, 975, 1.04]];
const KC = [[0, 560, 950, 1.0], [tDrin, 470, 930, 1.1], [tHaft, 660, 900, 1.1], [tEntf, 570, 940, 1.03]];
const KD = [[0, 540, 960, 1.0], [tLaeuft, 540, 990, 1.1], [t21, 540, 1000, 1.16]];
const KE = [[0, 540, 960, 1.0], [t19, 440, 990, 1.1], [t12 - 0.5, 620, 990, 1.1]];
const KF = [[0, 540, 1000, 1.0], [tTeuer, 600, 1050, 1.12], [tTV, 540, 960, 1.04]];
const KG = [[0, 540, 950, 1.0], [tKostet, 560, 990, 1.05], [t6, 590, 1010, 1.09]];
const KH = [[0, 540, 980, 1.0], [tJem, 540, 980, 1.06], [tVerschickt, 560, 960, 1.12]];
const atmen = (c, t) => ({ ...c, z: c.z * (1 + 0.006 * Math.sin(t * 0.8)) });
const setze = (g, c) => g.setAttribute('transform', `translate(${(540 - c.cx * c.z).toFixed(2)},${(950 - c.cy * c.z).toFixed(2)}) scale(${c.z.toFixed(5)})`);
const schirm = (c, x, y) => [(x - c.cx) * c.z + 540, (y - c.cy) * c.z + 950];

// ---------- Töne
const SOUNDS = [], ton = (t, art, g = 0.6) => SOUNDS.push([+t.toFixed(3), art, g]);
for (let i = 0; i < 4; i++) ton(t500 - 0.35 + 0.09 * i, 'tick', 0.4); ton(t500 + 0.05, 'ding', 0.5); ton(tAbg + 0.15, 'pop', 0.6);
ton(tB - 0.12, 'whoosh', 0.55); ton(tB + 0.05, 'swipe', 0.45); ton(tDHL + 0.3, 'pop', 0.55); ton(tPaeck - 0.25, 'swipe', 0.45); ton(tNicht, 'thud', 0.6);
ton(tC - 0.12, 'whoosh', 0.6); ton(tMehr, 'pop', 0.5); ton(tDrin, 'pop', 0.5); for (let i = 0; i < 8; i++) ton(tMehr + 0.15 + 0.12 * i, 'tick', 0.4);
ton(tHaft + 0.3, 'pop', 0.45); ton(tEntf - 0.15, 'whoosh', 0.45); ton(tEntf + 0.05, 'hit', 0.65);
ton(tD - 0.12, 'whoosh', 0.6); for (let i = 0; i < 7; i++) ton(tLaeuft + 0.16 + ((t21 - 0.26 - tLaeuft) / 7) * i, 'swipe', 0.3); ton(t21 - 0.15, 'whoosh', 0.4); ton(t21 + 0.05, 'thud', 0.7);
ton(tE - 0.12, 'whoosh', 0.6); ton(tHermes, 'pop', 0.45); ton(t19, 'pop', 0.6); for (let i = 0; i < 6; i++) ton(t12 - 0.6 + 0.1 * i, 'tick', 0.4); ton(t12 + 0.05, 'ding', 0.6);
ton(tF - 0.12, 'whoosh', 0.6); ton(tTrick, 'pop', 0.45); ton(tTeuer + 0.1, 'swipe', 0.45); ton(tTV - 0.1, 'whoosh', 0.45); ton(tTV + 0.28, 'thud', 0.65); ton(tTV + 0.45, 'ding', 0.5);
ton(tG - 0.12, 'whoosh', 0.6); for (let i = 0; i < 9; i++) ton(t2500 + 0.1 * i, 'tick', 0.45); ton(t2500 + 1.0, 'ding', 0.55); ton(t6, 'pop', 0.6);
ton(tH - 0.12, 'whoosh', 0.6); ton(tJem, 'pop', 0.6); ton(tJem + 0.15, 'pop', 0.5); ton(tJem + 0.3, 'pop', 0.5); ton(tVerschickt, 'ding', 0.5);
ton(tI - 0.12, 'whoosh', 0.6); ton(tI + 0.34, 'pop', 0.5); ton(tJ - 0.12, 'whoosh', 0.6);
window.__ffSchnitte = [t500, tAbg, tB, tDHL, tPaeck, tNicht + 0.25, tC, tDrin, tHaft, tEntf, tD, tLaeuft, t21, tE, t19, t12 - 0.5, tF, tTeuer, tTV,
  tG, tKostet, t6, tH, tJem, tVerschickt, tI, tFakten + 0.8, tJ, DUR - 1.2];

// ---------- Bausteine
const puls = (t, t0, d = 0.35) => (t < t0 || t > t0 + d ? 0 : Math.sin((Math.PI * (t - t0)) / d));
const mod = (a, n) => ((a % n) + n) % n;
const verlauf = (defs, id, stops, x2 = 0, y2 = 1) => { const g = S('linearGradient', { id, x1: 0, y1: 0, x2, y2 }, defs); for (const [o, c, op = 1] of stops) S('stop', { offset: o, 'stop-color': c, 'stop-opacity': op }, g); return `url(#${id})`; };
const zeig = (e, on) => (e.style.display = on ? '' : 'none');
const tf = (e, x, y, s = 1, r = 0) => e.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})${r ? ` rotate(${r.toFixed(2)})` : ''}${s !== 1 ? ` scale(${Math.max(0.0001, s).toFixed(4)})` : ''}`);
const HAKEN = 'M-40 2 L-12 30 L44 -30';
const fmt = (v) => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
function hinter(p, defs, id, stops, boden, bodenY = 1240) {
  const g = S('g', {}, p);
  S('rect', { x: -800, y: -400, width: 2700, height: 2800, fill: verlauf(defs, id, stops) }, g);
  S('rect', { x: -800, y: -400, width: 2700, height: 2800, fill: 'url(#fl-punkte)' }, g);
  S('rect', { x: -800, y: bodenY, width: 2700, height: 900, fill: boden }, g);
  return g;
}

// Weihnachtspaket (Ursprung = Mitte unten). Karton mit Deckelfläche, Seitenfläche, Klebeband und Schleife.
function paket(p, { w = 340, h = 280, d = 70, karton = '#c98a4b', band = '#e0322b', schleife = true, klebe = true } = {}) {
  const g = S('g', {}, p), dy = d * 0.55;
  S('ellipse', { cx: d * 0.3, cy: 6, rx: w / 2 + d * 0.6, ry: 18, fill: '#000', opacity: 0.32 }, g);
  S('path', { d: `M${w / 2} 0 L${w / 2 + d} ${-dy} L${w / 2 + d} ${-h - dy} L${w / 2} ${-h} Z`, fill: karton }, g);
  S('path', { d: `M${w / 2} 0 L${w / 2 + d} ${-dy} L${w / 2 + d} ${-h - dy} L${w / 2} ${-h} Z`, fill: '#000', opacity: 0.22 }, g);
  const front = S('rect', { x: -w / 2, y: -h, width: w, height: h, fill: karton }, g);
  const deckel = S('g', {}, g);
  S('path', { d: `M${-w / 2} ${-h} L${-w / 2 + d} ${-h - dy} L${w / 2 + d} ${-h - dy} L${w / 2} ${-h} Z`, fill: karton }, deckel);
  S('path', { d: `M${-w / 2} ${-h} L${-w / 2 + d} ${-h - dy} L${w / 2 + d} ${-h - dy} L${w / 2} ${-h} Z`, fill: '#fff', opacity: 0.16 }, deckel);
  if (klebe) { S('rect', { x: -w * 0.08, y: -h, width: w * 0.16, height: h * 0.35, fill: '#e9d3a8', opacity: 0.85 }, g);
    S('path', { d: `M${-w * 0.08 + d * 0.5} ${-h - dy * 0.5} L${w * 0.08 + d * 0.5} ${-h - dy * 0.5} L${w * 0.08} ${-h} L${-w * 0.08} ${-h} Z`, fill: '#e9d3a8', opacity: 0.85 }, deckel); }
  if (band) {
    S('rect', { x: -w * 0.3 - 13, y: -h, width: 26, height: h, fill: band }, g);
    S('rect', { x: -w / 2, y: -h * 0.62 - 13, width: w, height: 26, fill: band }, g);
    S('path', { d: `M${w / 2} ${-h * 0.62 - 13} L${w / 2 + d} ${-h * 0.62 - 13 - dy} L${w / 2 + d} ${-h * 0.62 + 13 - dy} L${w / 2} ${-h * 0.62 + 13} Z`, fill: band, opacity: 0.8 }, g);
    S('path', { d: `M${-w * 0.3 - 13} ${-h} L${-w * 0.3 - 13 + d} ${-h - dy} L${-w * 0.3 + 13 + d} ${-h - dy} L${-w * 0.3 + 13} ${-h} Z`, fill: band }, deckel);
    if (schleife) { const bx = -w * 0.3 + d * 0.5, by = -h - dy * 0.5, s = S('g', { transform: `translate(${bx},${by})` }, deckel);
      S('ellipse', { cx: -34, cy: -18, rx: 38, ry: 22, fill: band, transform: 'rotate(-20 -34 -18)' }, s); S('ellipse', { cx: 34, cy: -18, rx: 38, ry: 22, fill: band, transform: 'rotate(20 34 -18)' }, s);
      S('ellipse', { cx: -30, cy: -18, rx: 18, ry: 9, fill: '#000', opacity: 0.18, transform: 'rotate(-20 -30 -18)' }, s); S('ellipse', { cx: 30, cy: -18, rx: 18, ry: 9, fill: '#000', opacity: 0.18, transform: 'rotate(20 30 -18)' }, s);
      S('circle', { cx: 0, cy: -10, r: 16, fill: '#b8221d' }, s); }
  }
  S('rect', { x: -w / 2, y: -10, width: w, height: 10, fill: '#000', opacity: 0.1 }, g);
  return { g, deckel, front };
}
// Schild (Ursprung Mitte, Radius r): art = 'haken' | 'kreuz' | 'plus' | 'leer'
const SCHILD = 'M0 -1 L0.86 -0.68 L0.8 0.12 Q0.62 0.72 0 1 Q-0.62 0.72 -0.8 0.12 L-0.86 -0.68 Z';
function schild(p, r, farbe, art = 'haken', rand = '#ffffff') {
  const g = S('g', {}, p), s = S('g', { transform: `scale(${r})` }, g);
  if (art !== 'leer') S('path', { d: SCHILD, fill: '#000', opacity: 0.25, transform: 'translate(0.06,0.08)' }, s);
  S('path', { d: SCHILD, fill: art === 'leer' ? '#000' : farbe, 'fill-opacity': art === 'leer' ? 0.18 : 1, stroke: rand, 'stroke-width': 0.08, 'stroke-dasharray': art === 'leer' ? '0.16 0.12' : 'none' }, s);
  if (art !== 'leer') S('path', { d: 'M0 -1 L0.86 -0.68 L0.8 0.12 Q0.62 0.72 0 1 Z', fill: '#000', opacity: 0.12 }, s);
  const sym = S('g', { transform: `scale(${0.95 / 70})` }, s);
  if (art === 'haken') S('path', { d: HAKEN, fill: 'none', stroke: '#fff', 'stroke-width': 18, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, sym);
  if (art === 'kreuz') S('path', { d: 'M-30 -30 L30 30 M30 -30 L-30 30', fill: 'none', stroke: '#fff', 'stroke-width': 18, 'stroke-linecap': 'round' }, sym);
  if (art === 'plus') { S('rect', { x: -10, y: -36, width: 20, height: 72, rx: 6, fill: F.tinte }, sym); S('rect', { x: -36, y: -10, width: 72, height: 20, rx: 6, fill: F.tinte }, sym); }
  return g;
}
// Wert-Säule (Röhre) x0..x1, Boden y0, Wert -> y über k (px pro Euro). set(v) färbt bis zur Grenze grün, darüber rot.
function saeule(p, { x0 = 720, x1 = 830, y0 = 1220, k = 0.72, grenze = 500, max = 900, farbe = F.gruen, ueber = F.rot, schritt = 100 } = {}) {
  const g = S('g', {}, p), yv = (v) => y0 - v * k, top = yv(max);
  S('rect', { x: x0 - 16, y: top - 16, width: x1 - x0 + 32, height: y0 - top + 32, rx: (x1 - x0 + 32) / 2, fill: '#0b0d12', opacity: 0.55 }, g);
  S('rect', { x: x0, y: top, width: x1 - x0, height: y0 - top, rx: (x1 - x0) / 2, fill: '#1a1d26' }, g);
  const gr = S('rect', { x: x0, width: x1 - x0, fill: farbe }, g), ro = S('rect', { x: x0, width: x1 - x0, fill: ueber }, g);
  S('rect', { x: x0 + 14, y: top + 20, width: 14, height: y0 - top - 40, rx: 7, fill: '#fff', opacity: 0.18 }, g);
  for (let v = schritt; v < max; v += schritt) S('rect', { x: x0 - 30, y: yv(v) - 2, width: 22, height: 4, fill: '#ffffff', opacity: 0.35 }, g);
  const linie = S('g', {}, g); S('rect', { x: x0 - 90, y: yv(grenze) - 6, width: x1 - x0 + 180, height: 12, rx: 6, fill: F.gelb }, linie);
  for (let i = 0; i < 6; i++) S('rect', { x: x0 - 80 + i * ((x1 - x0 + 160) / 6), y: yv(grenze) - 6, width: 12, height: 12, fill: F.tinte, opacity: 0.85 }, linie);
  return { g, yv, linie, set(v) { const vg = Math.min(v, grenze), yg = yv(vg); gr.setAttribute('y', yg.toFixed(1)); gr.setAttribute('height', Math.max(0, y0 - yg).toFixed(1));
    const yr = yv(Math.max(v, grenze)); ro.setAttribute('y', yr.toFixed(1)); ro.setAttribute('height', Math.max(0, yv(grenze) - yr).toFixed(1)); zeig(ro, v > grenze + 0.5); } };
}
function funken(p, { n = 18, seed = 4, farben = [F.gelb, '#ffffff'] } = {}) {
  const g = S('g', {}, p), r = mulberry32(seed), P = [];
  for (let i = 0; i < n; i++) P.push({ e: S('circle', { r: (3 + 4 * r()).toFixed(1), fill: farben[i % farben.length] }, g), a: r() * 6.28, v: 180 + 320 * r() });
  return (t, t0, x, y, dauer = 0.7) => { const u = t - t0; if (u < 0 || u > dauer) { g.style.display = 'none'; return; } g.style.display = '';
    P.forEach((q) => { q.e.setAttribute('cx', (x + Math.cos(q.a) * q.v * u).toFixed(1)); q.e.setAttribute('cy', (y + Math.sin(q.a) * q.v * u + 500 * u * u).toFixed(1)); q.e.setAttribute('opacity', (1 - u / dauer).toFixed(2)); }); };
}
// Splitter: Schild-Bruchstücke fliegen auseinander (Wow-Moment)
function splitter(p, { n = 16, seed = 31, farbe = F.gruen } = {}) {
  const g = S('g', {}, p), r = mulberry32(seed), P = [];
  for (let i = 0; i < n; i++) { const a0 = (i / n) * 6.283, a1 = ((i + 1) / n) * 6.283, rr = 60 + 30 * r();
    const e = S('path', { d: `M0 0 L${(Math.cos(a0) * rr).toFixed(1)} ${(Math.sin(a0) * rr).toFixed(1)} L${(Math.cos(a1) * rr).toFixed(1)} ${(Math.sin(a1) * rr).toFixed(1)} Z`, fill: i % 3 === 0 ? '#ffffff' : farbe }, g);
    P.push({ e, a: (a0 + a1) / 2 + (r() - 0.5) * 0.5, v: 260 + 380 * r(), w: (r() - 0.5) * 720 }); }
  return (t, t0, x, y, dauer = 1.1) => { const u = t - t0; if (u < 0 || u > dauer) { g.style.display = 'none'; return; } g.style.display = '';
    P.forEach((q) => { tf(q.e, x + Math.cos(q.a) * q.v * u, y + Math.sin(q.a) * q.v * u + 700 * u * u, 1 - 0.4 * u, q.w * u); q.e.setAttribute('opacity', clamp(1.4 - (u / dauer) * 1.4).toFixed(2)); }); };
}
// Glitzer (Sterne) um einen Punkt
function glitzer(p, { n = 14, seed = 8 } = {}) {
  const g = S('g', {}, p), r = mulberry32(seed), P = [];
  for (let i = 0; i < n; i++) P.push({ e: S('path', { d: 'M0 -14 L3 -3 L14 0 L3 3 L0 14 L-3 3 L-14 0 L-3 -3 Z', fill: i % 2 ? F.gelb : '#fff7d6' }, g), a: r() * 6.28, d: 90 + 170 * r(), ph: r() });
  return (t, t0, x, y, dauer = 1.6) => { const u = t - t0; if (u < 0 || u > dauer) { g.style.display = 'none'; return; } g.style.display = '';
    P.forEach((q) => { const k = eo3(clamp((u / dauer) * 1.3)), s = Math.sin(Math.PI * clamp((u / dauer) * 1.15 - q.ph * 0.15)); tf(q.e, x + Math.cos(q.a) * q.d * k, y + Math.sin(q.a) * q.d * k, 0.4 + 0.9 * Math.max(0, s), u * 120); q.e.setAttribute('opacity', clamp(s).toFixed(2)); }); };
}
// Kalenderblatt mit Ziffer (Ursprung Mitte) – Ziffer änderbar über .z
function kalender(p, ziffer, { w = 300, h = 330, rot = F.rot } = {}) {
  const g = S('g', {}, p);
  S('rect', { x: -w / 2 + 8, y: -h / 2 + 12, width: w, height: h, rx: 22, fill: '#000', opacity: 0.25 }, g);
  S('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: '#f5f2e9' }, g);
  S('rect', { x: -w / 2, y: -h / 2, width: w, height: 78, rx: 22, fill: rot }, g); S('rect', { x: -w / 2, y: -h / 2 + 50, width: w, height: 28, fill: rot }, g);
  S('circle', { cx: -w / 4, cy: -h / 2 + 6, r: 12, fill: '#2a2f3d' }, g); S('circle', { cx: w / 4, cy: -h / 2 + 6, r: 12, fill: '#2a2f3d' }, g);
  const z = S('text', { x: 0, y: h / 2 - 52, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 190, fill: F.tinte }, g, ziffer);
  return { g, z };
}
function uhr(p, r = 150) {
  const g = S('g', {}, p);
  S('circle', { cx: 8, cy: 12, r: r + 14, fill: '#000', opacity: 0.25 }, g);
  S('circle', { r: r + 14, fill: '#2a2f3d' }, g); S('circle', { r, fill: '#f5f2e9' }, g);
  for (let i = 0; i < 12; i++) S('rect', { x: -5, y: -r + 10, width: 10, height: i % 3 ? 18 : 34, rx: 4, fill: '#2a2f3d', transform: `rotate(${i * 30})` }, g);
  const hs = S('rect', { x: -9, y: -r * 0.52, width: 18, height: r * 0.6, rx: 9, fill: F.tinte }, g);
  const ms = S('rect', { x: -6, y: -r * 0.82, width: 12, height: r * 0.9, rx: 6, fill: F.rot }, g);
  S('circle', { r: 14, fill: F.tinte }, g);
  return { g, set(h, m) { hs.setAttribute('transform', `rotate(${(h * 30 + m * 0.5).toFixed(2)})`); ms.setAttribute('transform', `rotate(${(m * 6).toFixed(2)})`); } };
}
// Förderband (Oberkante y); update(weg) bewegt Streifen und Rollen
function band(p, { x0 = -300, x1 = 1400, y = 1240 } = {}) {
  const g = S('g', {}, p);
  S('rect', { x: x0, y, width: x1 - x0, height: 46, fill: '#14161c' }, g);
  const st = S('g', {}, g);
  for (let x = x0; x < x1 + 120; x += 120) S('rect', { x, y: y + 4, width: 60, height: 8, fill: '#2a2e38' }, st);
  S('rect', { x: x0, y: y + 46, width: x1 - x0, height: 26, fill: 'url(#fl-warn)' }, g);
  const RO = []; for (let x = x0 + 40; x < x1; x += 110) { const r = S('g', {}, g); S('circle', { r: 18, fill: '#0c0e13' }, r); S('rect', { x: -2, y: -14, width: 4, height: 28, fill: '#3a3f4e' }, r); RO.push({ r, x }); }
  return { g, update(weg) { tf(st, -mod(weg, 120), 0); RO.forEach((q) => tf(q.r, q.x, y + 100, 1, (weg / 18) * 57.3)); } };
}
function handyG(p) {
  const g = S('g', {}, p);
  S('rect', { x: -140, y: -260, width: 280, height: 520, rx: 40, fill: '#0b0f1a' }, g); S('rect', { x: -122, y: -232, width: 244, height: 464, rx: 26, fill: '#1b2f5c' }, g);
  const pk = paket(g, { w: 120, h: 100, d: 26 }); tf(pk.g, -10, 40);
  const teil = S('g', { transform: 'translate(0,170)' }, g); S('circle', { r: 52, fill: F.gelb }, teil);
  S('path', { d: 'M-20 18 L-20 -6 Q-20 -18 -8 -18 L18 -18 M6 -32 L22 -18 L6 -4', fill: 'none', stroke: F.tinte, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, teil);
  return { g, teil };
}
// Geschenk-Gegenstände (ohne Marken): Tablet, Kopfhörer, Schachtel
function tablet(p) { const g = S('g', {}, p); S('rect', { x: -110, y: -80, width: 220, height: 160, rx: 18, fill: '#22252e' }, g); S('rect', { x: -96, y: -66, width: 192, height: 132, rx: 8, fill: '#3a7be0' }, g);
  S('path', { d: 'M-96 30 L-30 -20 L20 20 L60 -10 L96 20 L96 66 L-96 66 Z', fill: '#7fd0ff', opacity: 0.6 }, g); return g; }
function hoerer(p) { const g = S('g', {}, p); S('path', { d: 'M-70 10 Q-70 -80 0 -80 Q70 -80 70 10', fill: 'none', stroke: '#2a2f3d', 'stroke-width': 18, 'stroke-linecap': 'round' }, g);
  S('rect', { x: -92, y: -10, width: 44, height: 70, rx: 18, fill: '#ff5a7a' }, g); S('rect', { x: 48, y: -10, width: 44, height: 70, rx: 18, fill: '#ff5a7a' }, g); return g; }
function schachtel(p) { const g = S('g', {}, p); S('rect', { x: -60, y: -60, width: 120, height: 120, rx: 14, fill: '#2fc27b' }, g); S('rect', { x: -60, y: -60, width: 120, height: 34, rx: 14, fill: '#26a266' }, g);
  S('rect', { x: -10, y: -60, width: 20, height: 120, fill: F.gelb }, g); return g; }
function anhaenger(p) { const g = S('g', {}, p);
  S('line', { x1: 0, y1: -60, x2: 0, y2: 0, stroke: '#e9d3a8', 'stroke-width': 4 }, g);
  S('path', { d: 'M-70 0 L50 0 L90 40 L50 80 L-70 80 Q-80 80 -80 70 L-80 10 Q-80 0 -70 0 Z', fill: F.gelb }, g); S('circle', { cx: 52, cy: 40, r: 9, fill: '#7a5a10' }, g); return g; }

// Lichterkette + Fabrik (Abspann, wie Kleingedruckt #18)
const BIRNEN = ['#ffd33d', '#ff5a3c', '#7fe3ff', '#7dff8a', '#ff9ad5', '#fff1c6'];
function kette(p, pt, n, { r = 7, seed = 1 } = {}) {
  const g = S('g', {}, p); let d = '';
  for (let i = 0; i <= 40; i++) { const [x, y] = pt(i / 40); d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); }
  S('path', { d, fill: 'none', stroke: '#2a2f3d', 'stroke-width': 2.5 }, g);
  const rnd = mulberry32(seed), B = [];
  for (let i = 0; i < n; i++) { const [x, y] = pt((i + 0.5) / n), f = BIRNEN[i % BIRNEN.length];
    const gl = S('circle', { cx: x.toFixed(1), cy: (y + r).toFixed(1), r: r * 3.2, fill: f, opacity: 0 }, g);
    S('ellipse', { cx: x.toFixed(1), cy: (y + r).toFixed(1), rx: r * 0.75, ry: r, fill: f }, g); B.push({ gl, ph: rnd() * 6.28 }); }
  return { g, set(t) { B.forEach((q) => q.gl.setAttribute('opacity', (0.22 * (0.75 + 0.25 * Math.sin(t * 3 + q.ph))).toFixed(3))); } };
}
const durchhang = (x0, x1, y, sag) => (u) => [lerp(x0, x1, u), y + sag * 4 * u * (1 - u)];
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
  const kg = S('g', {}, g), KI = []; for (let i = 0; i < 6; i++) { const k = S('g', {}, kg);
    if (i % 2) paket(k, { w: 92, h: 80, d: 20 }); else { S('rect', { x: -46, y: -92, width: 92, height: 92, rx: 16, fill: F.gelb }, k); S('rect', { x: -46, y: -22, width: 92, height: 22, fill: '#000', opacity: 0.12 }, k);
      S('text', { x: 0, y: -24, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 66, fill: F.tinte }, k, '!'); }
    KI.push(k); }
  S('rect', { x: -30, y: 1150, width: 1140, height: 30, rx: 15, fill: '#07162e' }, g);
  const RO = []; for (let i = 0; i < 13; i++) { const r = S('g', {}, g); S('circle', { r: 16, fill: '#0b2247' }, r); S('rect', { x: -1.5, y: -12, width: 3, height: 24, fill: '#2a5ea8' }, r); RO.push(r); }
  const lk = kette(g, durchhang(140, 940, 800, 40), 18, { seed: 77 });
  const sn = schnee(g, { n: 70, x0: 0, y0: 600, w: 1080, h: 640, seed: 12, r: [1.5, 4] });
  return { g, update(t) { const u = t - tI;
    for (let i = 0; i < 12; i++) { const ph = (u * 0.42 + i / 12) % 1, q = i % 2; R[i].setAttribute('cx', ((q ? 799 : 700) + Math.sin(ph * 5 + i) * 18 + ph * 46).toFixed(1)); R[i].setAttribute('cy', ((q ? 800 : 740) - ph * 150).toFixed(1)); R[i].setAttribute('r', (14 + ph * 34).toFixed(1)); R[i].setAttribute('opacity', (Math.min(1, ph * 6) * (1 - ph) * 0.9).toFixed(3)); }
    KI.forEach((k, i) => k.setAttribute('transform', `translate(${(mod(i * 240 + u * 250 + 60, 1440) - 180).toFixed(1)},1150)`));
    RO.forEach((r, i) => r.setAttribute('transform', `translate(${45 + i * 90},1199) rotate(${((u * 250 * 57.3) / 16).toFixed(1)})`));
    lk.set(t); sn.update(t); } };
}

async function build() {
  const { svg, defs } = buehne2d({});

  // Szene A: Paket + Wert-Säule (Startbild/Loop)
  const As = S('g', {}, svg);
  hinter(As, defs, 'ah', [[0, '#1c0a14'], [0.55, '#4a1424'], [1, '#7a1e2e']], '#2a0a14', 1240);
  const snA = schnee(As, { n: 80, x0: -200, y0: 200, w: 1500, h: 1100, seed: 3, r: [2, 5.5] });
  const pkA = paket(As, { w: 400, h: 330, d: 80 }); tf(pkA.g, 360, 1240);
  const sA = saeule(As, { x0: 730, x1: 830, y0: 1220, k: 0.72, max: 820 });
  const shA = schild(As, 92, F.gruen, 'haken'); const fuA = funken(As, { seed: 6 });

  // Szene B: Förderband mit Paket (geschützt) und Päckchen (nicht versichert)
  const Bs = S('g', {}, svg);
  hinter(Bs, defs, 'bh', [[0, '#081a33'], [0.6, '#16355f'], [1, '#2d5d9a']], '#0b2240', 1240);
  const bdB = band(Bs, { y: 1240 });
  const pkB = paket(Bs, { w: 330, h: 270, d: 70 }); const shB = schild(Bs, 78, F.gruen, 'haken');
  const pcB = paket(Bs, { w: 250, h: 120, d: 50, karton: '#d8b27a', band: null }); const shB2 = schild(Bs, 64, F.rot, 'leer', '#ffffff');

  // Szene C: offenes Paket, Geschenke steigen, Säule über 500, Schild zerspringt
  const Cs = S('g', {}, svg);
  hinter(Cs, defs, 'ch', [[0, '#14062a'], [0.6, '#33125a'], [1, '#5b2a86']], '#1e0a36', 1240);
  const gC = [tablet(Cs), hoerer(Cs), schachtel(Cs)];
  const pkC = paket(Cs, { w: 360, h: 290, d: 76 }); tf(pkC.g, 390, 1240);
  const sC = saeule(Cs, { x0: 760, x1: 860, y0: 1220, k: 0.72, max: 820 });
  const shC = schild(Cs, 86, F.gruen, 'haken'); const spC = splitter(Cs, {}); const fuC = funken(Cs, { seed: 14, farben: [F.rot, '#ffffff'] });

  // Szene D: Abreißkalender 14 -> 21, Pakete auf dem Band, Schnee
  const Ds = S('g', {}, svg);
  hinter(Ds, defs, 'dh', [[0, '#04170f'], [0.6, '#0d3b26'], [1, '#1f7a52']], '#062016', 1240);
  const snD = schnee(Ds, { n: 90, x0: -200, y0: 200, w: 1500, h: 1100, seed: 9, r: [2, 6] });
  const bdD = band(Ds, { y: 1240 }); const PD = [0, 1, 2, 3].map((i) => paket(Ds, { w: 150, h: 120, d: 34, band: i % 2 ? F.gelb : '#e0322b' }).g);
  const kalD = kalender(Ds, '14'), blattD = kalender(Ds, '14');
  const ringD = S('circle', { r: 230, fill: 'none', stroke: F.rot, 'stroke-width': 16, 'stroke-dasharray': '1450', 'stroke-dashoffset': 1450 }, Ds);
  const fuD = funken(Ds, { seed: 22 });

  // Szene E: Hermes – Kalender 19 + Uhr auf 12
  const Es = S('g', {}, svg);
  hinter(Es, defs, 'eh', [[0, '#04201e'], [0.6, '#0e4c48'], [1, '#1f8a7a']], '#06302c', 1240);
  const kalE = kalender(Es, '19', { w: 270, h: 300 }); const uhE = uhr(Es, 140); const fuE = funken(Es, { seed: 17 });

  // Szene F: Trick – Plus-Schild fällt aufs teure Paket
  const Fs = S('g', {}, svg);
  hinter(Fs, defs, 'fh', [[0, '#2a1606'], [0.6, '#6a3c0c'], [1, '#c4852a']], '#3a2006', 1260);
  const pkF = paket(Fs, { w: 420, h: 320, d: 84, karton: '#b9783e' }); tf(pkF.g, 500, 1260);
  const ahF = anhaenger(Fs); const shF = schild(Fs, 100, F.gelb, 'plus', '#ffffff'); const glF = glitzer(Fs, {});

  // Szene G: Gold-Säule bis 2.500 + Anhänger
  const Gs = S('g', {}, svg);
  hinter(Gs, defs, 'gh', [[0, '#1c0a1e'], [0.6, '#4a1430'], [1, '#7a2a3a']], '#2a0c1a', 1240);
  const sG = saeule(Gs, { x0: 200, x1: 310, y0: 1220, k: 0.22, grenze: 500, max: 2650, farbe: F.gruen, ueber: F.gelb, schritt: 250 });
  const pkG = paket(Gs, { w: 330, h: 270, d: 70 }); tf(pkG.g, 650, 1240);
  const shG = schild(Gs, 80, F.gelb, 'plus');
  const ahG = anhaenger(Gs); const fuG = funken(Gs, { seed: 27 }); const glG = glitzer(Gs, { seed: 4 });

  // Szene H: Bitte (Marken-Blau)
  const Hs = S('g', {}, svg);
  S('rect', { x: -500, y: -200, width: 2100, height: 2400, fill: F.marke }, Hs); S('rect', { x: -500, y: -200, width: 2100, height: 2400, fill: 'url(#fl-punkte)' }, Hs);
  S('rect', { x: -500, y: 1240, width: 2100, height: 900, fill: '#123f7c' }, Hs);
  const hd = handyG(Hs); tf(hd.g, 300, 960);
  const HAUS = [[760, 760], [820, 1010], [740, 1220]].map(([x, y]) => { const g = S('g', {}, Hs); S('rect', { x: -70, y: -60, width: 140, height: 110, fill: '#f5f2e9' }, g); S('path', { d: 'M-88 -60 L0 -120 L88 -60 Z', fill: F.gelb }, g);
    S('rect', { x: -20, y: -10, width: 40, height: 60, fill: '#1f5fb0' }, g); return { g, x, y }; });
  const FLIEG = HAUS.map(() => paket(Hs, { w: 60, h: 50, d: 14 }).g);

  const fab = fabrik(svg), fl = flut(svg);
  const blitz = S('rect', { width: 1080, height: 1920, fill: '#fff8e0', opacity: 0 }, svg);

  // ---------- Text (HTML)
  const ov = new Overlay(DATA, { chip: 'Kleingedruckt', folge: 19 });
  const kopf = 'NUR BIS <span class="y">500 €</span><br>ABGESICHERT';
  ov.block({ cls: 'hl s', html: kopf, top: 345, tIn: -1, tOut: tB - 0.12 }); ov.block({ cls: 'hl s', html: kopf, top: 345, tIn: tJ + 0.25, tOut: 99 });
  ov.block({ cls: 'hl s', top: 345, tIn: tB + 0.15, tOut: tPaeck - 0.15, html: 'SO STEHT ES<br><span class="y">BEI DHL</span>' });
  ov.block({ cls: 'hl s', top: 345, tIn: tPaeck, tOut: tC - 0.12, html: 'PÄCKCHEN:<br><span class="y">NICHT VERSICHERT</span>' });
  ov.block({ cls: 'hl s', top: 345, tIn: tC + 0.15, tOut: tHaft - 0.15, html: 'MEHR ALS<br><span class="y">500 € DRIN?</span>' });
  ov.block({ cls: 'hl s', top: 345, tIn: tHaft, tOut: tD - 0.12, html: 'HAFTUNG KANN<br><span class="y">GANZ ENTFALLEN</span>' });
  ov.block({ cls: 'hl s', top: 345, tIn: tD + 0.15, tOut: t21 - 0.2, html: 'DIE ZEIT<br><span class="y">LÄUFT</span>' });
  ov.block({ cls: 'ro', top: 345, tIn: t21 - 0.05, tOut: tE - 0.12, html: '<div class="l">PAKET AUFGEBEN BIS</div><div class="v"><span class="y">21.12.</span></div><div class="z">MONTAG · DHL, DPD, GLS</div>' });
  ov.block({ cls: 'ro', top: 345, tIn: tE + 0.15, tOut: tF - 0.12, html: '<div class="l">HERMES · PAKETSHOP</div><div class="v"><span class="y">19.12.</span></div><div class="z">SAMSTAG · BIS 12 UHR</div>' });
  ov.block({ cls: 'hl s', top: 345, tIn: tF + 0.15, tOut: tBuch - 0.15, html: 'DER <span class="y">TRICK</span>:' });
  ov.block({ cls: 'hl xs', top: 345, tIn: tBuch, tOut: tG - 0.12, html: 'TRANSPORT-<br><span class="y">VERSICHERUNG</span>' });
  const bG = ov.block({ cls: 'ro', top: 345, tIn: tG + 0.15, tOut: tH - 0.12, html: '<div class="l">VERSICHERT BIS</div><div class="v"><span class="y"><span class="n">500</span> €</span></div><div class="z">DHL · PRO PAKET</div>' });
  ov.block({ cls: 'hl s', top: 345, tIn: tH + 0.15, tOut: tI - 0.12, html: 'CREW, SCHICKT DAS<br><span class="y">WEITER</span>' });
  ov.block({ top: 335, tIn: tI + 0.2, tOut: tJ - 0.1, html: 'MEHR <span class="y">FAKTEN</span>' });
  ov.block({ cls: 'hl xs', top: 478, tIn: tI + 0.34, tOut: tJ - 0.1, html: 'FRISCH AUS DER FABRIK' });
  const AN = {}, an = (n) => (AN[n] = anker2d(-500, -500));
  ov.tag({ html: 'WARENWERT', cls: 'dark', anchor: an('wertA'), off: [0, 0], tIn: tAbg + 0.2, tOut: tB - 0.1 });
  ov.tag({ html: 'BIS 500 €', cls: 'yel', anchor: an('pkB'), off: [0, 0], tIn: tDHL + 0.4, tOut: tC - 0.1 });
  ov.tag({ html: 'PÄCKCHEN · 0 €', cls: 'red', anchor: an('pcB'), off: [0, 0], tIn: tNicht + 0.1, tOut: tC - 0.1 });
  ov.cross({ anchor: an('xB'), tIn: tNicht, tOut: tC - 0.1 });
  ov.tag({ html: 'ÜBER 500 €', cls: 'red', anchor: an('ueberC'), off: [0, 0], tIn: tHaft + 0.1, tOut: tD - 0.1 });
  ov.tag({ html: 'TEURES GESCHENK', cls: 'dark', anchor: an('ahF'), off: [0, 0], tIn: tTeuer + 0.3, tOut: tG - 0.1 });
  ov.tag({ html: '+6,99 €', cls: 'yel', anchor: an('ahG'), off: [0, 0], tIn: t6 + 0.1, tOut: tH - 0.1 });
  const T = { nG: bG.el.querySelector('.n') };

  return { As, snA, pkA, sA, shA, fuA, Bs, bdB, pkB, shB, pcB, shB2, Cs, gC, pkC, sC, shC, spC, fuC, Ds, snD, bdD, PD, kalD, blattD, ringD, fuD,
    Es, kalE, uhE, fuE, Fs, pkF, ahF, shF, glF, Gs, sG, pkG, shG, ahG, fuG, glG, Hs, hd, HAUS, FLIEG, fab, fl, blitz, ov, AN, T, sounds: SOUNDS };
}

function frame(t, c) {
  const s = szene(t), tau = t >= tJ ? t - DUR : t, A = c.AN;
  zeig(c.As, s === 'A'); zeig(c.Bs, s === 'B'); zeig(c.Cs, s === 'C'); zeig(c.Ds, s === 'D'); zeig(c.Es, s === 'E'); zeig(c.Fs, s === 'F'); zeig(c.Gs, s === 'G'); zeig(c.Hs, s === 'H');
  zeig(c.fab.g, s === 'I'); if (s === 'I') c.fab.update(t);
  let bl = 0;
  const set = (n, p) => { A[n].x = p[0]; A[n].y = p[1]; };

  if (s === 'A') {
    const K = atmen(kam(KA, tau), tau); setze(c.As, K); c.snA.update(t);
    const v = lerp(380, 500, eo3(pr(tau, t500 - 0.4, 0.5))) + 6 * Math.sin(tau * 2.2) * (1 - clamp(pr(tau, t500 - 0.4, 0.3)));
    c.sA.set(v); c.fuA(tau, t500 + 0.05, 780, c.sA.yv(500), 0.8);
    c.sA.linie.setAttribute('opacity', (0.75 + 0.25 * puls(tau, t500, 0.4)).toFixed(2));
    const hk = back(pr(tau, tAbg + 0.1, 0.4), 1.6); zeig(c.shA, tau >= tAbg + 0.1); tf(c.shA, 330, 1060, Math.max(0.001, hk) * (1 + 0.04 * Math.sin(tau * 3)));
    tf(c.pkA.g, 360, 1240, 1, 0.6 * Math.sin(tau * 1.3));
    set('wertA', schirm(K, 600, 700));
  }
  if (s === 'B') {
    const K = atmen(kam(KB, t), t); setze(c.Bs, K);
    const kp = eo3(pr(t, tB + 0.05, 0.8)), kc = eo3(pr(t, tPaeck - 0.3, 0.7));
    const xp = lerp(-300, 330, kp), xc = lerp(-260, 750, kc);
    c.bdB.update(t * 140 + 640 * (kp + kc));
    tf(c.pkB.g, xp, 1240); zeig(c.pcB.g, t >= tPaeck - 0.3); tf(c.pcB.g, xc, 1240);
    const hk = back(pr(t, tDHL + 0.3, 0.4), 1.6); zeig(c.shB, t >= tDHL + 0.3); tf(c.shB, xp - 30, 1080, Math.max(0.001, hk));
    zeig(c.shB2, t >= tPaeck + 0.3); tf(c.shB2, xc + 10, 1010, Math.max(0.001, back(pr(t, tPaeck + 0.3, 0.4), 1.5)));
    set('pkB', schirm(K, xp + 20, 840)); set('pcB', schirm(K, xc + 10, 890)); set('xB', schirm(K, xc + 10, 1010));
  }
  if (s === 'C') {
    const K = atmen(kam(KC, t), t); setze(c.Cs, K);
    const off = eo3(pr(t, tC + 0.05, 0.4)); tf(c.pkC.deckel, 0, -120 * off); zeig(c.pkC.deckel, off < 0.99); c.pkC.deckel.setAttribute('opacity', (1 - off).toFixed(2));
    const T0 = [tMehr - 0.05, tDrin - 0.05, tDrin + 0.3], ZX = [310, 520, 400], ZY = [780, 830, 650];
    c.gC.forEach((g, i) => { const k = eo3(pr(t, T0[i], 0.55)); zeig(g, k > 0); tf(g, lerp(390, ZX[i], k), lerp(1100, ZY[i], k) + 8 * Math.sin(t * 2 + i), lerp(0.4, 1, k), 6 * Math.sin(t * 1.5 + i * 2)); });
    const v = lerp(500, 790, eo3(pr(t, tMehr, 1.4))); c.sC.set(v);
    const gl = clamp(pr(t, tDrin, 0.3)) * (0.5 + 0.5 * Math.sin(t * 9));
    c.sC.linie.setAttribute('opacity', (0.7 + 0.3 * gl).toFixed(2));
    const brk = t >= tEntf + 0.05; zeig(c.shC, !brk); tf(c.shC, 810, c.sC.yv(500) - 130, 1 + 0.08 * Math.sin(t * 14) * clamp(pr(t, tHaft, 0.3)), 4 * Math.sin(t * 20) * clamp(pr(t, tHaft + 0.3, 0.3)));
    c.spC(t, tEntf + 0.05, 810, c.sC.yv(500) - 130, 1.1); c.fuC(t, tEntf + 0.05, 810, c.sC.yv(500) - 130, 0.9);
    if (brk) bl = 0.45 * (1 - pr(t, tEntf + 0.05, 0.25));
    set('ueberC', schirm(K, 810, 690));
  }
  if (s === 'D') {
    const K = atmen(kam(KD, t), t); setze(c.Ds, K); c.snD.update(t);
    c.bdD.update(t * 160); c.PD.forEach((g, i) => tf(g, mod(i * 380 + (t - tD) * 160, 1520) - 260, 1240, 1));
    const t0 = tLaeuft + 0.16, t1 = t21 - 0.1, n = 7, dt = (t1 - t0) / n;
    const idx = clamp(Math.floor((t - t0) / dt) + 1, 0, n); c.kalD.z.textContent = String(14 + (t < t0 ? 0 : idx));
    const kalY = 960, kalS = 1 + 0.1 * puls(t, t21, 0.4) + 0.06 * eo3(pr(t, t21, 0.3));
    tf(c.kalD.g, 540, kalY, kalS);
    const u = (t - t0) / dt, j = Math.floor(u), f = u - j;
    if (t >= t0 && j < n && f < 0.95) { zeig(c.blattD.g, true); c.blattD.z.textContent = String(14 + j); tf(c.blattD.g, 540 + 520 * eo3(f), kalY - 200 * Math.sin(f * 2.6), 1 - 0.3 * f, 60 * f); c.blattD.g.setAttribute('opacity', (1 - f).toFixed(2)); }
    else zeig(c.blattD.g, false);
    const rk = eo3(pr(t, t21 + 0.05, 0.45)); zeig(c.ringD, t >= t21); tf(c.ringD, 540, kalY, kalS); c.ringD.setAttribute('stroke-dashoffset', (1450 * (1 - rk)).toFixed(1));
    c.fuD(t, t21 + 0.05, 540, kalY - 170, 0.8);
  }
  if (s === 'E') {
    const K = atmen(kam(KE, t), t); setze(c.Es, K);
    const kk = back(pr(t, t19 - 0.15, 0.4), 1.6); tf(c.kalE.g, 330, 980, Math.max(0.001, lerp(0.85, 1, kk)) * (1 + 0.08 * puls(t, t19, 0.4)), -4);
    const ku = eio(pr(t, tE, t12 - tE)), stunden = lerp(8.0, 12.0, ku); c.uhE.set(Math.floor(stunden), (stunden % 1) * 60);
    tf(c.uhE.g, 760, 1000, 1 + 0.07 * puls(t, t12, 0.4));
    c.fuE(t, t12 + 0.05, 760, 860, 0.8);
  }
  if (s === 'F') {
    const K = atmen(kam(KF, t), t); setze(c.Fs, K);
    const ak = eo3(pr(t, tTeuer, 0.5)), sw = 14 * Math.sin((t - tTeuer) * 5) * Math.exp(-(t - tTeuer) * 1.6) * (t > tTeuer ? 1 : 0);
    zeig(c.ahF, t >= tTeuer); tf(c.ahF, 760, lerp(820, 1000, ak), 1, sw);
    const fk = eo3(pr(t, tTV - 0.05, 0.35)); zeig(c.shF, t >= tTV - 0.05); tf(c.shF, 450, lerp(720, 1080, fk), Math.max(0.001, lerp(0.3, 1, fk)) * (1 + 0.12 * puls(t, tTV + 0.3, 0.35))); c.shF.setAttribute('opacity', clamp(fk * 3).toFixed(2));
    if (t >= tTV + 0.3) bl = 0.3 * (1 - pr(t, tTV + 0.3, 0.2));
    c.glF(t, tTV + 0.3, 450, 1080, 1.6);
    tf(c.pkF.g, 500, 1260 + 10 * puls(t, tTV + 0.25, 0.3));
    set('ahF', schirm(K, 640, 1160));
  }
  if (s === 'G') {
    const K = atmen(kam(KG, t), t); setze(c.Gs, K);
    const v = lerp(500, 2500, eo3(pr(t, t2500, 1.0))); c.sG.set(v);
    c.T.nG.textContent = fmt(v);
    c.fuG(t, t2500 + 1.0, 255, c.sG.yv(2500), 0.8);
    const ak = eo3(pr(t, t6 - 0.05, 0.45)), sw = 12 * Math.sin((t - t6) * 5) * Math.exp(-(t - t6) * 1.6) * (t > t6 ? 1 : 0);
    zeig(c.ahG, t >= t6 - 0.05); tf(c.ahG, 790, lerp(820, 1000, ak), 1, sw);
    c.glG(t, tExtra, 640, 1080, 1.4);
    tf(c.shG, 640, 1080, 1 + 0.03 * Math.sin(t * 3));
    set('ahG', schirm(K, 795, 1040));
  }
  if (s === 'H') {
    const K = atmen(kam(KH, t), t); setze(c.Hs, K);
    tf(c.hd.teil, 0, 170, 1 + 0.12 * puls(t, tJem - 0.1, 0.4));
    c.HAUS.forEach((h, i) => { const kk = back(pr(t, tJem + 0.15 * i + 0.25, 0.35), 1.5); zeig(h.g, t >= tJem + 0.15 * i + 0.25); tf(h.g, h.x, h.y, 1.4 * Math.max(0.001, kk) * (1 + 0.06 * puls(t, tVerschickt, 0.4))); });
    c.FLIEG.forEach((p, i) => { const u = pr(t, tJem + 0.15 * i - 0.1, 0.4); zeig(p, u > 0 && u < 1); const [x0, y0] = [300, 1130], h = c.HAUS[i]; tf(p, lerp(x0, h.x, eio(u)), lerp(y0, h.y + 30, eio(u)) - 140 * Math.sin(Math.PI * u), 1, 360 * u); });
  }

  c.blitz.setAttribute('opacity', bl.toFixed(3)); zeig(c.blitz, bl > 0.002);
  let fk = 0, ff = FLUTEN[0]; for (const f of FLUTEN) { const k = (t - (f[0] - 0.2)) / 0.4; if (k > 0 && k < 1) { fk = k; ff = f; } }
  c.fl(fk, ff[1], ff[2]);
  c.ov.update(t, null, KAM2D);
}

boot({ DUR, build, frame });
