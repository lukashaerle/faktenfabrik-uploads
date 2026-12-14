// EPISODE (STIL FLACH) – Kleingedruckt #20: Ab Januar kostet dein Paket im Laden 60 Cent extra.
// Fakten (DHL Group, Pressemitteilung 13.11.2026; Preisliste „Geplante Preisanpassungen Paket ab Januar 2027“; ÖKO-TEST/onlinemarktplatz 11/2026):
//   ab 1.1.2027 geplant, Genehmigung steht noch aus. Paket bis 2 kg: online 6,19 € (bleibt), Filiale 6,79 € (neu am Schalter).
//   Paket bis 5 kg: online 7,69 € (bleibt), Filiale 8,29 €. Direkt an die Packstation (online frankiert) bis 2 kg: 5,99 €.
// PLAN (ein Absatz = eine Handlung, Bewegung startet auf dem Wort):
//  1 Hook     – Postschalter: Paket auf dem Tresen, Kassen-Anzeige; „60“: Münzregen auf den Tresen, Anzeige springt 6,19 → 6,79.
//  2 Plan     – Abreißkalender 31 → 1 („Post“), „Netzagentur“: Sanduhr dreht sich, Sand rinnt.
//  3 2 kg     – Gewicht „2“ fällt, zwei Säulen wachsen: online (grün) 6,19, Schalter 6,79 mit rotem Aufschlag, Funken.
//  4 5 kg     – Gewicht „5“ fällt, Säulen 7,69 / 8,29, roter Aufschlag blitzt.
//  5 Gleich   – Förderband: zwei gleiche Pakete fahren denselben Weg, „Schalter“: Münzen fallen aufs rechte Paket, Stempel +60 CT.
//  6 Trick    – Handy: Paketmarke als Code baut sich auf („online“), „App“: grüner Haken, Glitzer.
//  7 Station  – Packstation: Fach öffnet sich, Paket fliegt hinein, Anzeige zählt 6,19 → 5,99.
//  8 Bitte    – Marken-Blau: Handy mit Merken-Knopf, Lesezeichen fliegt aufs Paket („speichert“).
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
const t60 = wt('60'), tExtra = wt('extra');
const tPost = wt('Post'), tNetz = wt('Netzagentur'), tZust = wt('zustimmen');
const tKilo2 = wt('Kilo'), tOn1 = wt('online'), tSch1 = wt('Schalter'), t79 = wt('79');
const tKilo5 = wt('Kilo', 1), tOn2 = wt('online', 1), t69 = wt('69'), tSch2 = wt('Schalter', 1), t29 = wt('29');
const tWeg = wt('Weg'), tSch3 = wt('Schalter', 2), tExtra2 = wt('extra', 1);
const tTrick = wt('Trick'), tFrank = wt('Frankier'), tOn3 = wt('online', 2), tApp = wt('App');
const tPS = wt('Packstation'), tKiloG = wt('Kilo', 2), t99 = wt('99');
const tSpeich = wt('speichert'), tNaechst = wt('nächstes'), tFakten = wt('Fakten');
const szene = (t) => (t < tB ? 'A' : t < tC ? 'B' : t < tD ? 'C' : t < tE ? 'D' : t < tF ? 'E' : t < tG ? 'F' : t < tH ? 'G' : t < tI ? 'H' : t < tJ ? 'I' : 'A');
const FLUTEN = [[tB, '#2d5d9a', F.gelb], [tC, '#1f7a52', F.gelb], [tD, '#c4852a', F.tinte], [tE, '#5b2a86', F.gelb],
  [tF, '#1f8a7a', F.gelb], [tG, '#7a2a3a', F.gelb], [tH, F.marke, F.gelb], [tI, F.gelb, F.tinte], [tJ, '#7a1e2e', F.gelb]];

// ---------- Kamera: Schlüssel [t, cx, cy, z] – Weltpunkt (cx, cy) liegt bei (540, 950)
function kam(keys, t) {
  let c = { cx: keys[0][1], cy: keys[0][2], z: keys[0][3] };
  for (let i = 1; i < keys.length; i++) { const [k0, cx, cy, z] = keys[i], k = sstep(k0 - 0.04, k0 + 0.45, t); if (k <= 0) break;
    c = { cx: lerp(c.cx, cx, k), cy: lerp(c.cy, cy, k), z: Math.exp(lerp(Math.log(c.z), Math.log(z), k)) }; }
  return c;
}
const KA = [[0, 560, 960, 1.0], [-1.7, 560, 965, 1.04], [t60, 620, 990, 1.1], [tExtra, 520, 975, 1.06]];
const KB = [[0, 540, 960, 1.0], [tPost, 420, 960, 1.1], [tNetz, 700, 950, 1.12], [tZust, 640, 950, 1.06]];
const KC = [[0, 540, 980, 1.0], [tOn1, 400, 960, 1.1], [tSch1, 680, 940, 1.1], [t79, 560, 950, 1.03]];
const KD = [[0, 540, 980, 1.0], [tOn2, 400, 930, 1.1], [tSch2, 680, 910, 1.1], [t29, 560, 930, 1.03]];
const KE = [[0, 540, 980, 1.0], [tWeg, 500, 1000, 1.08], [tSch3, 700, 1010, 1.14]];
const KF = [[0, 540, 960, 1.0], [tOn3, 540, 940, 1.1], [tApp, 540, 960, 1.04]];
const KG = [[0, 540, 960, 1.0], [tPS + 0.3, 600, 940, 1.06], [tKiloG, 560, 960, 1.12], [t99, 540, 960, 1.04]];
const KH = [[0, 540, 980, 1.0], [tSpeich, 540, 970, 1.06], [tNaechst, 560, 960, 1.12]];
const atmen = (c, t) => ({ ...c, z: c.z * (1 + 0.006 * Math.sin(t * 0.8)) });
const setze = (g, c) => g.setAttribute('transform', `translate(${(540 - c.cx * c.z).toFixed(2)},${(950 - c.cy * c.z).toFixed(2)}) scale(${c.z.toFixed(5)})`);
const schirm = (c, x, y) => [(x - c.cx) * c.z + 540, (y - c.cy) * c.z + 950];

// ---------- Töne
const SOUNDS = [], ton = (t, art, g = 0.6) => SOUNDS.push([+t.toFixed(3), art, g]);
for (let i = 0; i < 8; i++) ton(t60 + 0.1 + 0.07 * i, 'tick', 0.42); ton(tExtra + 0.05, 'ding', 0.55);
ton(tB - 0.12, 'whoosh', 0.55); ton(tPost - 0.05, 'swipe', 0.45); ton(tPost + 0.25, 'pop', 0.55); ton(tNetz, 'pop', 0.5); for (let i = 0; i < 4; i++) ton(tNetz + 0.4 + 0.25 * i, 'tick', 0.3);
ton(tC - 0.12, 'whoosh', 0.6); ton(tKilo2 + 0.2, 'thud', 0.6); for (let i = 0; i < 6; i++) ton(tOn1 + 0.1 + 0.1 * i, 'tick', 0.4); ton(tOn1 + 0.8, 'pop', 0.5);
for (let i = 0; i < 6; i++) ton(tSch1 + 0.1 + 0.1 * i, 'tick', 0.4); ton(t79 + 0.05, 'hit', 0.55);
ton(tD - 0.12, 'whoosh', 0.6); ton(tKilo5 + 0.2, 'thud', 0.65); for (let i = 0; i < 6; i++) ton(tOn2 + 0.1 + 0.1 * i, 'tick', 0.4); ton(t69 + 0.3, 'pop', 0.5);
for (let i = 0; i < 6; i++) ton(tSch2 + 0.1 + 0.1 * i, 'tick', 0.4); ton(t29 + 0.05, 'hit', 0.55);
ton(tE - 0.12, 'whoosh', 0.6); ton(tWeg, 'pop', 0.45); for (let i = 0; i < 5; i++) ton(tSch3 + 0.15 + 0.07 * i, 'tick', 0.4); ton(tExtra2 - 0.25, 'whoosh', 0.5); ton(tExtra2 - 0.05, 'thud', 0.75);
ton(tF - 0.12, 'whoosh', 0.6); ton(tTrick, 'pop', 0.45); for (let i = 0; i < 6; i++) ton(tOn3 + 0.12 * i, 'tick', 0.35); ton(tApp + 0.1, 'ding', 0.6);
ton(tG - 0.12, 'whoosh', 0.6); ton(tPS + 0.3, 'swipe', 0.45); ton(tKiloG, 'pop', 0.55); for (let i = 0; i < 5; i++) ton(t99 - 0.4 + 0.08 * i, 'tick', 0.42); ton(t99 + 0.05, 'ding', 0.6);
ton(tH - 0.12, 'whoosh', 0.6); ton(tSpeich, 'pop', 0.6); ton(tSpeich + 0.45, 'thud', 0.45); ton(tNaechst, 'ding', 0.5);
ton(tI - 0.12, 'whoosh', 0.6); ton(tI + 0.34, 'pop', 0.5); ton(tJ - 0.12, 'whoosh', 0.6);
window.__ffSchnitte = [t60, tB, tNetz, tC, tOn1, tSch1, t79, tD, tOn2, tSch2, t29, tE, tWeg, tSch3, tF, tOn3, tApp, tG, tPS + 0.3, tKiloG, t99,
  tH, tSpeich, tNaechst, tI, tFakten + 0.8, tJ, DUR - 1.2];

// ---------- Bausteine
const puls = (t, t0, d = 0.35) => (t < t0 || t > t0 + d ? 0 : Math.sin((Math.PI * (t - t0)) / d));
const mod = (a, n) => ((a % n) + n) % n;
const verlauf = (defs, id, stops, x2 = 0, y2 = 1) => { const g = S('linearGradient', { id, x1: 0, y1: 0, x2, y2 }, defs); for (const [o, c, op = 1] of stops) S('stop', { offset: o, 'stop-color': c, 'stop-opacity': op }, g); return `url(#${id})`; };
const zeig = (e, on) => (e.style.display = on ? '' : 'none');
const tf = (e, x, y, s = 1, r = 0) => e.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})${r ? ` rotate(${r.toFixed(2)})` : ''}${s !== 1 ? ` scale(${Math.max(0.0001, s).toFixed(4)})` : ''}`);
const HAKEN = 'M-40 2 L-12 30 L44 -30';
const euro = (v) => v.toFixed(2).replace('.', ',');
const ZIFFER = { 'font-family': 'FF Inter Display', 'font-weight': 900, 'text-anchor': 'middle' };
function hinter(p, defs, id, stops, boden, bodenY = 1240) {
  const g = S('g', {}, p);
  S('rect', { x: -800, y: -400, width: 2700, height: 2800, fill: verlauf(defs, id, stops) }, g);
  S('rect', { x: -800, y: -400, width: 2700, height: 2800, fill: 'url(#fl-punkte)' }, g);
  S('rect', { x: -800, y: bodenY, width: 2700, height: 900, fill: boden }, g);
  return g;
}

// Paket (Ursprung = Mitte unten), Karton mit Deckel- und Seitenfläche, Klebeband, Adress-Etikett (ohne Text/Logo)
function paket(p, { w = 340, h = 280, d = 70, karton = '#c98a4b', etikett = true } = {}) {
  const g = S('g', {}, p), dy = d * 0.55;
  S('ellipse', { cx: d * 0.3, cy: 6, rx: w / 2 + d * 0.6, ry: 18, fill: '#000', opacity: 0.32 }, g);
  S('path', { d: `M${w / 2} 0 L${w / 2 + d} ${-dy} L${w / 2 + d} ${-h - dy} L${w / 2} ${-h} Z`, fill: karton }, g);
  S('path', { d: `M${w / 2} 0 L${w / 2 + d} ${-dy} L${w / 2 + d} ${-h - dy} L${w / 2} ${-h} Z`, fill: '#000', opacity: 0.22 }, g);
  S('rect', { x: -w / 2, y: -h, width: w, height: h, fill: karton }, g);
  S('path', { d: `M${-w / 2} ${-h} L${-w / 2 + d} ${-h - dy} L${w / 2 + d} ${-h - dy} L${w / 2} ${-h} Z`, fill: karton }, g);
  S('path', { d: `M${-w / 2} ${-h} L${-w / 2 + d} ${-h - dy} L${w / 2 + d} ${-h - dy} L${w / 2} ${-h} Z`, fill: '#fff', opacity: 0.16 }, g);
  S('rect', { x: -w * 0.08, y: -h, width: w * 0.16, height: h * 0.38, fill: '#e9d3a8', opacity: 0.9 }, g);
  S('path', { d: `M${-w * 0.08 + d * 0.5} ${-h - dy * 0.5} L${w * 0.08 + d * 0.5} ${-h - dy * 0.5} L${w * 0.08} ${-h} L${-w * 0.08} ${-h} Z`, fill: '#e9d3a8', opacity: 0.9 }, g);
  if (etikett) { const e = S('g', { transform: `translate(${(-w * 0.3).toFixed(1)},${(-h * 0.48).toFixed(1)})` }, g);
    S('rect', { x: -w * 0.14, y: -h * 0.12, width: w * 0.36, height: h * 0.3, rx: 6, fill: '#f5f2e9' }, e);
    for (let i = 0; i < 3; i++) S('rect', { x: -w * 0.1, y: -h * 0.07 + i * h * 0.07, width: w * (0.24 - i * 0.05), height: h * 0.03, rx: 3, fill: '#9aa1ad' }, e);
    for (let i = 0; i < 9; i++) S('rect', { x: -w * 0.1 + i * w * 0.028, y: h * 0.1, width: i % 3 ? w * 0.01 : w * 0.018, height: h * 0.05, fill: '#2a2f3d' }, e); }
  S('rect', { x: -w / 2, y: -10, width: w, height: 10, fill: '#000', opacity: 0.1 }, g);
  return { g };
}
const SCHILD = 'M0 -1 L0.86 -0.68 L0.8 0.12 Q0.62 0.72 0 1 Q-0.62 0.72 -0.8 0.12 L-0.86 -0.68 Z';
function schild(p, r, farbe) {
  const g = S('g', {}, p), s = S('g', { transform: `scale(${r})` }, g);
  S('path', { d: SCHILD, fill: '#000', opacity: 0.25, transform: 'translate(0.06,0.08)' }, s);
  S('path', { d: SCHILD, fill: farbe, stroke: '#fff', 'stroke-width': 0.08 }, s);
  S('path', { d: 'M0 -1 L0.86 -0.68 L0.8 0.12 Q0.62 0.72 0 1 Z', fill: '#000', opacity: 0.12 }, s);
  const sym = S('g', { transform: `scale(${0.95 / 70})` }, s);
  S('path', { d: HAKEN, fill: 'none', stroke: '#fff', 'stroke-width': 18, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, sym);
  return g;
}
function funken(p, { n = 18, seed = 4, farben = [F.gelb, '#ffffff'] } = {}) {
  const g = S('g', {}, p), r = mulberry32(seed), P = [];
  for (let i = 0; i < n; i++) P.push({ e: S('circle', { r: (3 + 4 * r()).toFixed(1), fill: farben[i % farben.length] }, g), a: r() * 6.28, v: 180 + 320 * r() });
  return (t, t0, x, y, dauer = 0.7) => { const u = t - t0; if (u < 0 || u > dauer) { g.style.display = 'none'; return; } g.style.display = '';
    P.forEach((q) => { q.e.setAttribute('cx', (x + Math.cos(q.a) * q.v * u).toFixed(1)); q.e.setAttribute('cy', (y + Math.sin(q.a) * q.v * u + 500 * u * u).toFixed(1)); q.e.setAttribute('opacity', (1 - u / dauer).toFixed(2)); }); };
}
function glitzer(p, { n = 14, seed = 8 } = {}) {
  const g = S('g', {}, p), r = mulberry32(seed), P = [];
  for (let i = 0; i < n; i++) P.push({ e: S('path', { d: 'M0 -14 L3 -3 L14 0 L3 3 L0 14 L-3 3 L-14 0 L-3 -3 Z', fill: i % 2 ? F.gelb : '#fff7d6' }, g), a: r() * 6.28, d: 90 + 170 * r(), ph: r() });
  return (t, t0, x, y, dauer = 1.6) => { const u = t - t0; if (u < 0 || u > dauer) { g.style.display = 'none'; return; } g.style.display = '';
    P.forEach((q) => { const k = eo3(clamp((u / dauer) * 1.3)), s = Math.sin(Math.PI * clamp((u / dauer) * 1.15 - q.ph * 0.15)); tf(q.e, x + Math.cos(q.a) * q.d * k, y + Math.sin(q.a) * q.d * k, 0.4 + 0.9 * Math.max(0, s), u * 120); q.e.setAttribute('opacity', clamp(s).toFixed(2)); }); };
}
// Münze (seitlich gekippt, ohne Motiv), Ursprung Mitte
function muenze(p, gross = 1) {
  const g = S('g', {}, p), rx = 30 * gross, ry = 11 * gross;
  S('ellipse', { cx: 0, cy: 6 * gross, rx, ry, fill: '#9c6b12' }, g); S('rect', { x: -rx, y: 0, width: 2 * rx, height: 6 * gross, fill: '#9c6b12' }, g);
  S('ellipse', { cx: 0, cy: 0, rx, ry, fill: '#f2c94c' }, g); S('ellipse', { cx: 0, cy: 0, rx: rx * 0.72, ry: ry * 0.72, fill: 'none', stroke: '#c9971f', 'stroke-width': 2.5 * gross }, g);
  S('ellipse', { cx: -rx * 0.3, cy: -ry * 0.3, rx: rx * 0.25, ry: ry * 0.22, fill: '#fff6cf', opacity: 0.6 }, g);
  return g;
}
// Münzregen: Münzen fallen nacheinander auf einen Haufen bei (x, y)
function muenzregen(p, { n = 12, seed = 5, gross = 1 } = {}) {
  const r = mulberry32(seed), P = [];
  for (let i = 0; i < n; i++) { const lage = i < 5 ? [(i - 2) * 46, 0] : i < 9 ? [(i - 6.5) * 46, -14] : [(i - 10) * 44, -28];
    P.push({ e: muenze(p, gross), dx: lage[0] * gross + (r() - 0.5) * 10, dy: lage[1] * gross, x0: (r() - 0.5) * 300, w: (r() - 0.5) * 900 }); }
  return (t, t0, x, y) => { P.forEach((q, i) => { const u = (t - t0 - i * 0.06) / 0.45; zeig(q.e, u > 0);
    if (u <= 0) return; const k = Math.min(1, u), fall = k * k, hop = u > 1 ? Math.max(0, Math.sin(Math.PI * Math.min(1, (u - 1) * 2.2))) * 16 * Math.exp(-(u - 1) * 3) : 0;
    tf(q.e, x + lerp(q.x0, q.dx, k), lerp(y - 520, y + q.dy, fall) - hop, clamp(u * 3), u < 1 ? q.w * (1 - k) : 0); }); };
}
// Kassen-Anzeige (Ziffern, Ursprung Mitte unten)
function anzeige(p, { w = 300, h = 130 } = {}) {
  const g = S('g', {}, p);
  S('rect', { x: -26, y: -40, width: 52, height: 40, fill: '#2a2f3d' }, g);
  S('rect', { x: -w / 2 + 8, y: -40 - h + 10, width: w, height: h, rx: 18, fill: '#000', opacity: 0.3 }, g);
  S('rect', { x: -w / 2, y: -40 - h, width: w, height: h, rx: 18, fill: '#1a1d26' }, g);
  S('rect', { x: -w / 2 + 14, y: -40 - h + 14, width: w - 28, height: h - 28, rx: 10, fill: '#0e2a1c' }, g);
  const z = S('text', { ...ZIFFER, x: 0, y: -40 - 34, 'font-size': 84, fill: '#7dff8a' }, g, '6,19');
  return { g, z };
}
// Gewicht (Kettlebell) mit Ziffer, Ursprung Mitte unten
function gewicht(p, ziffer, s = 1) {
  const g = S('g', {}, p), i = S('g', { transform: `scale(${s})` }, g);
  S('ellipse', { cx: 10, cy: 4, rx: 110, ry: 14, fill: '#000', opacity: 0.3 }, i);
  S('path', { d: 'M-52 -170 Q-52 -230 0 -230 Q52 -230 52 -170', fill: 'none', stroke: '#2a2f3d', 'stroke-width': 26, 'stroke-linecap': 'round' }, i);
  S('path', { d: 'M-90 0 L-100 -90 Q-100 -170 0 -170 Q100 -170 100 -90 L90 0 Z', fill: '#2a2f3d' }, i);
  S('path', { d: 'M-90 0 L-100 -90 Q-100 -170 0 -170 L0 0 Z', fill: '#ffffff', opacity: 0.06 }, i);
  S('text', { ...ZIFFER, x: 0, y: -40, 'font-size': 110, fill: F.gelb }, i, ziffer);
  return g;
}
// Preis-Säule: Boden y0, k px pro Euro; set(v) füllt bis v
function saeule(p, { x0, x1, y0 = 1220, k = 80, farbe = F.gruen, max = 8.6 } = {}) {
  const g = S('g', {}, p), yv = (v) => y0 - v * k, top = yv(max);
  S('rect', { x: x0 - 14, y: top - 14, width: x1 - x0 + 28, height: y0 - top + 28, rx: 22, fill: '#0b0d12', opacity: 0.5 }, g);
  S('rect', { x: x0, y: top, width: x1 - x0, height: y0 - top, rx: 14, fill: '#1a1d26' }, g);
  const gr = S('rect', { x: x0, width: x1 - x0, rx: 10, fill: farbe }, g);
  S('rect', { x: x0 + 12, y: top + 16, width: 12, height: y0 - top - 32, rx: 6, fill: '#fff', opacity: 0.16 }, g);
  for (let v = 1; v < max; v += 1) S('rect', { x: x0 - 28, y: yv(v) - 2, width: 20, height: 4, fill: '#ffffff', opacity: 0.3 }, g);
  return { g, yv, set(v) { const yg = yv(v); gr.setAttribute('y', yg.toFixed(1)); gr.setAttribute('height', Math.max(0, y0 - yg).toFixed(1)); } };
}
function kalender(p, ziffer, { w = 300, h = 330, rot = F.rot } = {}) {
  const g = S('g', {}, p);
  S('rect', { x: -w / 2 + 8, y: -h / 2 + 12, width: w, height: h, rx: 22, fill: '#000', opacity: 0.25 }, g);
  S('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: '#f5f2e9' }, g);
  S('rect', { x: -w / 2, y: -h / 2, width: w, height: 78, rx: 22, fill: rot }, g); S('rect', { x: -w / 2, y: -h / 2 + 50, width: w, height: 28, fill: rot }, g);
  S('circle', { cx: -w / 4, cy: -h / 2 + 6, r: 12, fill: '#2a2f3d' }, g); S('circle', { cx: w / 4, cy: -h / 2 + 6, r: 12, fill: '#2a2f3d' }, g);
  const z = S('text', { ...ZIFFER, x: 0, y: h / 2 - 52, 'font-size': 190, fill: F.tinte }, g, ziffer);
  return { g, z };
}
// Sanduhr (Ursprung Mitte), set(k) = Anteil Sand unten
function sanduhr(p) {
  const g = S('g', {}, p), i = S('g', {}, g);
  S('rect', { x: -110, y: -200, width: 220, height: 30, rx: 10, fill: '#b07a44' }, i); S('rect', { x: -110, y: 170, width: 220, height: 30, rx: 10, fill: '#b07a44' }, i);
  S('rect', { x: -96, y: -170, width: 14, height: 340, fill: '#8a5a30' }, i); S('rect', { x: 82, y: -170, width: 14, height: 340, fill: '#8a5a30' }, i);
  S('path', { d: 'M-70 -170 L70 -170 Q70 -60 10 -8 L10 8 Q70 60 70 170 L-70 170 Q-70 60 -10 8 L-10 -8 Q-70 -60 -70 -170 Z', fill: '#cfe8ff', opacity: 0.28 }, i);
  const oben = S('path', { fill: F.gelb }, i), unten = S('path', { fill: F.gelb }, i), strahl = S('rect', { x: -3, y: -8, width: 6, height: 160, fill: F.gelb }, i);
  return { g, i, set(k) { const a = 1 - k, ho = 150 * Math.sqrt(a), hu = 150 * Math.sqrt(k);
    oben.setAttribute('d', `M${(-60 * Math.sqrt(a)).toFixed(1)} ${(-10 - ho).toFixed(1)} L${(60 * Math.sqrt(a)).toFixed(1)} ${(-10 - ho).toFixed(1)} L0 -10 Z`);
    unten.setAttribute('d', `M-64 166 L64 166 L${(64 - 50 * Math.min(1, k * 1.2)).toFixed(1)} ${(166 - hu).toFixed(1)} L${(-64 + 50 * Math.min(1, k * 1.2)).toFixed(1)} ${(166 - hu).toFixed(1)} Z`);
    strahl.setAttribute('height', Math.max(0, 174 - hu).toFixed(1)); zeig(strahl, k > 0.02 && k < 0.98); } };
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
// Handy (Ursprung Mitte)
function handy(p, { bild = '#1b2f5c' } = {}) {
  const g = S('g', {}, p);
  S('rect', { x: -170, y: -320, width: 340, height: 640, rx: 48, fill: '#0b0f1a' }, g); S('rect', { x: -150, y: -292, width: 300, height: 584, rx: 32, fill: bild }, g);
  S('rect', { x: -40, y: -304, width: 80, height: 14, rx: 7, fill: '#0b0f1a' }, g);
  return g;
}
// Paketmarken-Code (QR-artiges Muster, frei erfunden), set(k) baut ihn auf
function code(p, { n = 11, zelle = 20, seed = 21 } = {}) {
  const g = S('g', {}, p), r = mulberry32(seed), Z = [], o = (-n * zelle) / 2;
  S('rect', { x: o - 16, y: o - 16, width: n * zelle + 32, height: n * zelle + 32, rx: 12, fill: '#ffffff' }, g);
  const finder = (cx, cy) => { S('rect', { x: o + cx * zelle, y: o + cy * zelle, width: 3 * zelle, height: 3 * zelle, fill: F.tinte }, g); S('rect', { x: o + cx * zelle + zelle * 0.6, y: o + cy * zelle + zelle * 0.6, width: 1.8 * zelle, height: 1.8 * zelle, fill: '#fff' }, g); S('rect', { x: o + cx * zelle + zelle, y: o + cy * zelle + zelle, width: zelle, height: zelle, fill: F.tinte }, g); };
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const inF = (x < 4 && y < 4) || (x > n - 5 && y < 4) || (x < 4 && y > n - 5); if (inF || r() < 0.48) continue;
    Z.push({ e: S('rect', { x: o + x * zelle, y: o + y * zelle, width: zelle, height: zelle, fill: F.tinte }, g), k: (x + y) / (2 * n) + r() * 0.15 }); }
  finder(0, 0); finder(n - 3, 0); finder(0, n - 3);
  return { g, set(k) { Z.forEach((q) => zeig(q.e, q.k <= k * 1.15)); } };
}
// Packstation (Fächer, ohne Logo), Ursprung Mitte unten. Das Ziel-Fach (Spalte c, Reihe r) hat eine Tür, die aufschwingt.
function packstation(p, { sp = 4, re = 5, fw = 150, fh = 120, c = 1, r = 2 } = {}) {
  const g = S('g', {}, p), W = sp * fw + 60, H = re * fh + 80;
  S('ellipse', { cx: 20, cy: 6, rx: W / 2 + 60, ry: 20, fill: '#000', opacity: 0.3 }, g);
  S('rect', { x: -W / 2, y: -H, width: W, height: H, rx: 24, fill: '#2b3646' }, g);
  S('rect', { x: -W / 2, y: -H, width: W, height: 40, rx: 20, fill: '#3a4a60' }, g);
  let ziel = null;
  for (let j = 0; j < re; j++) for (let i = 0; i < sp; i++) { const x = -W / 2 + 30 + i * fw, y = -H + 50 + j * fh;
    if (i === c && j === r) { S('rect', { x: x + 4, y: y + 4, width: fw - 8, height: fh - 8, rx: 8, fill: '#0c0f15' }, g);
      ziel = { x: x + 4, y: y + 4, cx: x + fw / 2, cy: y + fh / 2 }; continue; }
    S('rect', { x: x + 4, y: y + 4, width: fw - 8, height: fh - 8, rx: 8, fill: (i + j) % 2 ? '#d9dde3' : '#c6ccd4' }, g);
    S('rect', { x: x + fw - 30, y: y + fh / 2 - 16, width: 10, height: 32, rx: 5, fill: '#8a93a1' }, g); }
  const paketIn = S('g', {}, g);
  const tuer = S('g', { transform: `translate(${ziel.x},${ziel.y})` }, g), ti = S('g', {}, tuer);
  S('rect', { x: 0, y: 0, width: fw - 8, height: fh - 8, rx: 8, fill: F.gelb }, ti); S('rect', { x: fw - 34, y: (fh - 8) / 2 - 16, width: 10, height: 32, rx: 5, fill: '#7a5a10' }, ti);
  ziel.tuer = tuer; ziel.ti = ti; ziel.paketIn = paketIn;
  paket(paketIn, { w: 96, h: 74, d: 18, etikett: false }).g.setAttribute('transform', `translate(${ziel.cx - 10},${ziel.y + fh - 14})`);
  return { g, ziel, H };
}
// Lesezeichen (Speichern-Symbol), Ursprung Mitte
function lesezeichen(p, farbe = F.gelb) { const g = S('g', {}, p); S('path', { d: 'M-50 -70 L50 -70 L50 70 L0 34 L-50 70 Z', fill: farbe }, g); S('path', { d: 'M-50 -70 L0 -70 L0 34 L-50 70 Z', fill: '#fff', opacity: 0.18 }, g); return g; }

// Lichterkette + Fabrik (Abspann, wie Kleingedruckt #19)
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
    if (i % 2) paket(k, { w: 92, h: 80, d: 20, etikett: false }); else { S('rect', { x: -46, y: -92, width: 92, height: 92, rx: 16, fill: F.gelb }, k); S('rect', { x: -46, y: -22, width: 92, height: 22, fill: '#000', opacity: 0.12 }, k);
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

// Vergleichs-Bühne (Absatz 3 und 4): Gewicht + zwei Säulen (online grün / Schalter gelb + roter Aufschlag)
function vergleich(p, defs, id, stops, boden, ziffer, seed) {
  const g = S('g', {}, p);
  hinter(g, defs, id, stops, boden, 1240);
  const gw = gewicht(g, ziffer, 0.9);
  const sOn = saeule(g, { x0: 250, x1: 380, y0: 1220, k: 60, farbe: F.gruen });
  const sSc = saeule(g, { x0: 640, x1: 770, y0: 1220, k: 60, farbe: F.gelb });
  const auf = S('rect', { x: 640, width: 130, rx: 10, fill: F.rot }, g);
  const pOn = paket(g, { w: 110, h: 90, d: 24, etikett: false }), pSc = paket(g, { w: 110, h: 90, d: 24, etikett: false });
  const fu = funken(g, { seed, farben: [F.rot, '#ffffff', F.gelb] });
  return { g, gw, sOn, sSc, pOn, pSc, auf, fu };
}
function vergleichFrame(c, t, tKilo, tOn, tSch, tZahl, vOn, vSc) {
  const gk = clamp(pr(t, tKilo - 0.15, 0.35)), hop = t > tKilo + 0.2 ? 10 * Math.max(0, Math.sin((t - tKilo - 0.2) * 14)) * Math.exp(-(t - tKilo - 0.2) * 6) : 0;
  tf(c.gw, 515, lerp(760, 1240, gk * gk) - hop, Math.max(0.001, clamp(gk * 4))); zeig(c.gw, t >= tKilo - 0.15);
  const von = lerp(0, vOn, eo3(pr(t, tOn + 0.1, 0.8))), vsc = lerp(0, vSc, eo3(pr(t, tSch + 0.1, 0.9)));
  c.sOn.set(von); c.sSc.set(Math.min(vsc, vOn));
  const yOn = c.sSc.yv(vOn), ySc = c.sSc.yv(vsc);
  c.auf.setAttribute('y', ySc.toFixed(1)); c.auf.setAttribute('height', Math.max(0, yOn - ySc).toFixed(1)); zeig(c.auf, vsc > vOn + 0.005);
  c.auf.setAttribute('opacity', (0.85 + 0.15 * Math.sin(t * 9) * clamp(pr(t, tZahl, 0.2))).toFixed(2));
  tf(c.pOn.g, 315, c.sOn.yv(von) - 14, 1, 0); zeig(c.pOn.g, t >= tOn + 0.1);
  tf(c.pSc.g, 705, c.sSc.yv(vsc) - 14, 1 + 0.08 * puls(t, tZahl, 0.35), 0); zeig(c.pSc.g, t >= tSch + 0.1);
  c.fu(t, tZahl + 0.05, 705, ySc, 0.8);
}

async function build() {
  const { svg, defs } = buehne2d({});

  // Szene A: Postschalter – Tresen, Glasscheibe, Paket, Kassen-Anzeige, Münzregen (Startbild/Loop)
  const As = S('g', {}, svg);
  hinter(As, defs, 'ah', [[0, '#1c0a14'], [0.55, '#4a1424'], [1, '#7a1e2e']], '#2a0a14', 1300);
  S('rect', { x: 560, y: 560, width: 520, height: 640, rx: 10, fill: '#cfe8ff', opacity: 0.1 }, As);
  S('rect', { x: 560, y: 560, width: 520, height: 640, rx: 10, fill: 'none', stroke: '#e9dfe6', 'stroke-opacity': 0.35, 'stroke-width': 10 }, As);
  S('path', { d: 'M620 600 L700 600 L620 760 Z', fill: '#ffffff', opacity: 0.08 }, As);
  S('rect', { x: -400, y: 1180, width: 1900, height: 36, fill: '#d9c7a6' }, As); S('rect', { x: -400, y: 1216, width: 1900, height: 300, fill: '#8a5a3a' }, As);
  for (let i = 0; i < 8; i++) S('rect', { x: -300 + i * 240, y: 1240, width: 200, height: 240, rx: 8, fill: '#000', opacity: 0.1 }, As);
  const pkA = paket(As, { w: 400, h: 330, d: 80 }); tf(pkA.g, 330, 1182);
  const azA = anzeige(As, { w: 300, h: 130 }); tf(azA.g, 820, 1182);
  const mrA = muenzregen(As, { n: 12, seed: 5 }); const fuA = funken(As, { seed: 6 });

  // Szene B: Kalender 31 -> 1, Sanduhr (Genehmigung steht aus)
  const Bs = S('g', {}, svg);
  hinter(Bs, defs, 'bh', [[0, '#081a33'], [0.6, '#16355f'], [1, '#2d5d9a']], '#0b2240', 1240);
  const snB = schnee(Bs, { n: 70, x0: -200, y0: 200, w: 1500, h: 1100, seed: 9, r: [2, 5] });
  const kalB = kalender(Bs, '31'), blattB = kalender(Bs, '31');
  const suB = sanduhr(Bs); const fuB = funken(Bs, { seed: 22 });

  // Szene C/D: Vergleich 2 kg und 5 kg
  const Cv = vergleich(svg, defs, 'ch', [[0, '#04170f'], [0.6, '#0d3b26'], [1, '#1f7a52']], '#062016', '2', 14);
  const Dv = vergleich(svg, defs, 'dh', [[0, '#2a1606'], [0.6, '#6a3c0c'], [1, '#c4852a']], '#3a2006', '5', 17);

  // Szene E: Förderband, zwei gleiche Pakete, Münzen aufs rechte
  const Es = S('g', {}, svg);
  hinter(Es, defs, 'eh', [[0, '#14062a'], [0.6, '#33125a'], [1, '#5b2a86']], '#1e0a36', 1240);
  const bdE = band(Es, { y: 1240 });
  const pE1 = paket(Es, { w: 260, h: 220, d: 60 }), pE2 = paket(Es, { w: 260, h: 220, d: 60 });
  const mrE = muenzregen(Es, { n: 9, seed: 11, gross: 0.8 }); const fuE = funken(Es, { seed: 19, farben: [F.rot, F.gelb] });

  // Szene F: Handy mit Paketmarken-Code, Haken
  const Fs = S('g', {}, svg);
  hinter(Fs, defs, 'fh', [[0, '#04201e'], [0.6, '#0e4c48'], [1, '#1f8a7a']], '#06302c', 1300);
  const hdF = handy(Fs); const cdF = code(Fs, {}); const pkF = paket(Fs, { w: 150, h: 120, d: 34 });
  const shF = schild(Fs, 70, F.gruen); const glF = glitzer(Fs, {});

  // Szene G: Packstation
  const Gs = S('g', {}, svg);
  hinter(Gs, defs, 'gh', [[0, '#1c0a1e'], [0.6, '#4a1430'], [1, '#7a2a3a']], '#2a0c1a', 1260);
  const psG = packstation(Gs, {}); tf(psG.g, 560, 1260);
  const pkG = paket(Gs, { w: 120, h: 90, d: 26 }); const glG = glitzer(Gs, { seed: 4 });

  // Szene H: Bitte (Marken-Blau) – Handy mit Merken-Knopf, Lesezeichen fliegt aufs Paket
  const Hs = S('g', {}, svg);
  S('rect', { x: -500, y: -200, width: 2100, height: 2400, fill: F.marke }, Hs); S('rect', { x: -500, y: -200, width: 2100, height: 2400, fill: 'url(#fl-punkte)' }, Hs);
  S('rect', { x: -500, y: 1240, width: 2100, height: 900, fill: '#123f7c' }, Hs);
  const hdH = handy(Hs, { bild: '#16458a' }); tf(hdH, 380, 960, 0.85);
  const pkH = paket(Hs, { w: 150, h: 120, d: 34 });
  const knH = S('g', {}, Hs); S('circle', { r: 62, fill: F.gelb }, knH); lesezeichen(knH, F.tinte).setAttribute('transform', 'scale(0.5)');
  const paH = paket(Hs, { w: 300, h: 240, d: 64 }); const lzH = lesezeichen(Hs, F.gelb);

  const fab = fabrik(svg), fl = flut(svg);
  const blitz = S('rect', { width: 1080, height: 1920, fill: '#fff8e0', opacity: 0 }, svg);

  // ---------- Text (HTML)
  const ov = new Overlay(DATA, { chip: 'Kleingedruckt', folge: 20 });
  const kopf = 'IM LADEN<br><span class="y">60 CENT EXTRA</span>';
  ov.block({ cls: 'hl s', html: kopf, top: 345, tIn: -1, tOut: tB - 0.12 }); ov.block({ cls: 'hl s', html: kopf, top: 345, tIn: tJ + 0.25, tOut: 99 });
  ov.block({ cls: 'hl s', top: 345, tIn: tB + 0.15, tOut: tNetz - 0.15, html: 'GEPLANT AB<br><span class="y">1. JANUAR</span>' });
  ov.block({ cls: 'hl xs', top: 345, tIn: tNetz, tOut: tC - 0.12, html: 'NETZAGENTUR MUSS<br><span class="y">NOCH ZUSTIMMEN</span>' });
  ov.block({ cls: 'hl s', top: 345, tIn: tC + 0.15, tOut: t79 - 0.15, html: 'PAKET<br><span class="y">BIS 2 KG</span>' });
  ov.block({ cls: 'ro', top: 345, tIn: t79 - 0.05, tOut: tD - 0.12, html: '<div class="l">BIS 2 KG · SCHALTER</div><div class="v"><span class="y">+60 CT</span></div><div class="z">MEHR ALS ONLINE</div>' });
  ov.block({ cls: 'hl s', top: 345, tIn: tD + 0.15, tOut: t29 - 0.15, html: 'PAKET<br><span class="y">BIS 5 KG</span>' });
  ov.block({ cls: 'ro', top: 345, tIn: t29 - 0.05, tOut: tE - 0.12, html: '<div class="l">BIS 5 KG · SCHALTER</div><div class="v"><span class="y">+60 CT</span></div><div class="z">MEHR ALS ONLINE</div>' });
  ov.block({ cls: 'hl xs', top: 345, tIn: tE + 0.15, tOut: tExtra2 - 0.3, html: 'GLEICHES PAKET,<br><span class="y">GLEICHER WEG</span>' });
  ov.stamp({ text: '+60 CT', kind: 'rot', top: 440, tIn: tExtra2 - 0.05, tOut: tF - 0.12 });
  ov.block({ cls: 'hl s', top: 345, tIn: tF + 0.15, tOut: tFrank - 0.1, html: 'DER <span class="y">TRICK</span>:' });
  ov.block({ cls: 'hl xs', top: 345, tIn: tFrank, tOut: tG - 0.12, html: 'VORHER <span class="y">ONLINE</span><br>FRANKIEREN' });
  const bG = ov.block({ cls: 'ro', top: 345, tIn: tG + 0.15, tOut: tH - 0.12, html: '<div class="l">AN DIE PACKSTATION</div><div class="v"><span class="y"><span class="n">6,19</span> €</span></div><div class="z">BIS 2 KG · ONLINE</div>' });
  ov.block({ cls: 'hl xs', top: 345, tIn: tH + 0.15, tOut: tI - 0.12, html: 'CREW, SPEICHERT<br><span class="y">DAS</span>' });
  ov.block({ top: 335, tIn: tI + 0.2, tOut: tJ - 0.1, html: 'MEHR <span class="y">FAKTEN</span>' });
  ov.block({ cls: 'hl xs', top: 478, tIn: tI + 0.34, tOut: tJ - 0.1, html: 'FRISCH AUS DER FABRIK' });
  const AN = {}, an = (n) => (AN[n] = anker2d(-500, -500));
  ov.tag({ html: 'AM SCHALTER', cls: 'dark', anchor: an('azA'), off: [0, 0], tIn: t60 + 0.2, tOut: tB - 0.1 });
  ov.tag({ html: 'ONLINE · 6,19 €', cls: 'dark', anchor: an('onC'), off: [0, 0], tIn: tOn1 + 0.6, tOut: tD - 0.1 });
  ov.tag({ html: 'SCHALTER · 6,79 €', cls: 'red', anchor: an('scC'), off: [0, 0], tIn: tSch1 + 0.7, tOut: tD - 0.1 });
  ov.tag({ html: 'ONLINE · 7,69 €', cls: 'dark', anchor: an('onD'), off: [0, 0], tIn: tOn2 + 0.6, tOut: tE - 0.1 });
  ov.tag({ html: 'SCHALTER · 8,29 €', cls: 'red', anchor: an('scD'), off: [0, 0], tIn: tSch2 + 0.7, tOut: tE - 0.1 });
  ov.tag({ html: 'ONLINE', cls: 'dark', anchor: an('e1'), off: [0, 0], tIn: tWeg - 0.1, tOut: tF - 0.1 });
  ov.tag({ html: 'SCHALTER', cls: 'red', anchor: an('e2'), off: [0, 0], tIn: tSch3, tOut: tF - 0.1 });
  ov.tag({ html: 'PER APP', cls: 'yel', anchor: an('app'), off: [0, 0], tIn: tApp + 0.15, tOut: tG - 0.1 });
  ov.tag({ html: '−20 CT', cls: 'yel', anchor: an('ps'), off: [0, 0], tIn: t99 + 0.1, tOut: tH - 0.1 });
  const T = { nG: bG.el.querySelector('.n') };

  return { As, pkA, azA, mrA, fuA, Bs, snB, kalB, blattB, suB, fuB, Cv, Dv, Es, bdE, pE1, pE2, mrE, fuE, Fs, hdF, cdF, pkF, shF, glF,
    Gs, psG, pkG, glG, Hs, hdH, pkH, knH, lzH, paH, fab, fl, blitz, ov, AN, T, sounds: SOUNDS };
}

function frame(t, c) {
  const s = szene(t), tau = t >= tJ ? t - DUR : t, A = c.AN;
  zeig(c.As, s === 'A'); zeig(c.Bs, s === 'B'); zeig(c.Cv.g, s === 'C'); zeig(c.Dv.g, s === 'D'); zeig(c.Es, s === 'E'); zeig(c.Fs, s === 'F'); zeig(c.Gs, s === 'G'); zeig(c.Hs, s === 'H');
  zeig(c.fab.g, s === 'I'); if (s === 'I') c.fab.update(t);
  let bl = 0;
  const set = (n, p) => { A[n].x = p[0]; A[n].y = p[1]; };

  if (s === 'A') {
    const K = atmen(kam(KA, tau), tau); setze(c.As, K);
    c.mrA(tau, t60 + 0.05, 600, 1172);
    const v = Math.round(lerp(6.19, 6.79, clamp(pr(tau, t60 + 0.1, 0.6))) * 100) / 100;
    c.azA.z.textContent = euro(v); c.azA.z.setAttribute('fill', v > 6.195 ? '#ff7a66' : '#7dff8a');
    tf(c.azA.g, 820, 1182, 1 + 0.06 * puls(tau, tExtra, 0.4));
    c.fuA(tau, tExtra + 0.05, 820, 1060, 0.8);
    tf(c.pkA.g, 330, 1182, 1, 0.5 * Math.sin(tau * 1.3));
    set('azA', schirm(K, 820, 960));
  }
  if (s === 'B') {
    const K = atmen(kam(KB, t), t); setze(c.Bs, K); c.snB.update(t);
    const kx = 330, ky = 980, flip = pr(t, tPost - 0.1, 0.55);
    c.kalB.z.textContent = t >= tPost - 0.1 ? '1' : '31';
    tf(c.kalB.g, kx, ky, 1 + 0.08 * puls(t, tPost + 0.3, 0.4));
    zeig(c.blattB.g, flip > 0 && flip < 1); tf(c.blattB.g, kx + 420 * eo3(flip), ky - 220 * Math.sin(flip * 2.6), 1 - 0.3 * flip, 70 * flip); c.blattB.g.setAttribute('opacity', (1 - flip).toFixed(2));
    c.fuB(t, tPost + 0.3, kx, ky - 170, 0.8);
    const sk = back(pr(t, tNetz - 0.1, 0.45), 1.5), dreh = 180 * eio(pr(t, tNetz + 0.1, 0.5));
    zeig(c.suB.g, t >= tNetz - 0.1); tf(c.suB.g, 760, 960, Math.max(0.001, sk)); c.suB.i.setAttribute('transform', `rotate(${dreh.toFixed(1)})`);
    c.suB.set(t < tNetz + 0.6 ? (dreh > 90 ? 0 : 0.85) : clamp((t - tNetz - 0.6) / 4));
  }
  if (s === 'C') { const K = atmen(kam(KC, t), t); setze(c.Cv.g, K);
    vergleichFrame(c.Cv, t, tKilo2, tOn1, tSch1, t79, 6.19, 6.79);
    set('onC', schirm(K, 315, c.Cv.sOn.yv(6.19) + 90)); set('scC', schirm(K, 705, c.Cv.sSc.yv(6.79) - 130));
    if (t >= t79 + 0.05) bl = 0.25 * (1 - pr(t, t79 + 0.05, 0.2)); }
  if (s === 'D') { const K = atmen(kam(KD, t), t); setze(c.Dv.g, K);
    vergleichFrame(c.Dv, t, tKilo5, tOn2, tSch2, t29, 7.69, 8.29);
    set('onD', schirm(K, 315, c.Dv.sOn.yv(7.69) + 90)); set('scD', schirm(K, 705, c.Dv.sSc.yv(8.29) - 105));
    if (t >= t29 + 0.05) bl = 0.25 * (1 - pr(t, t29 + 0.05, 0.2)); }
  if (s === 'E') {
    const K = atmen(kam(KE, t), t); setze(c.Es, K);
    const k = eo3(pr(t, tE + 0.02, 1.4)), weg = 900 * k;
    c.bdE.update(t * 120 + weg);
    const x1 = lerp(-400, 330, k), x2 = lerp(-40, 720, k);
    tf(c.pE1.g, x1, 1240); tf(c.pE2.g, x2, 1240 + 8 * puls(t, tExtra2 - 0.05, 0.3));
    c.mrE(t, tSch3 + 0.1, 720, 1240 - 250);
    c.fuE(t, tExtra2 - 0.05, 720, 1000, 0.8);
    if (t >= tExtra2 - 0.05) bl = 0.3 * (1 - pr(t, tExtra2 - 0.05, 0.22));
    set('e1', schirm(K, x1 + 20, 940)); set('e2', schirm(K, x2 + 20, 900));
  }
  if (s === 'F') {
    const K = atmen(kam(KF, t), t); setze(c.Fs, K);
    const hk = eo3(pr(t, tF + 0.02, 0.5)), hy = 960, hx = lerp(1500, 540, hk); tf(c.hdF, hx, hy, 1, lerp(8, 0, hk));
    tf(c.cdF.g, hx, hy - 60, 1); c.cdF.set(pr(t, tOn3 - 0.1, 0.8)); zeig(c.cdF.g, t >= tFrank - 0.1);
    tf(c.pkF.g, hx, hy + 250, 1);
    const sk = back(pr(t, tApp + 0.05, 0.4), 1.6); zeig(c.shF, t >= tApp + 0.05); tf(c.shF, hx + 150, hy - 230, Math.max(0.001, sk));
    c.glF(t, tApp + 0.1, 690, hy - 230, 1.5);
    set('app', schirm(K, 300, 760));
  }
  if (s === 'G') {
    const K = atmen(kam(KG, t), t); setze(c.Gs, K);
    const z = c.psG.ziel, ox = 560, oy = 1260;
    const auf = eio(pr(t, tPS + 0.3, 0.45)), zu = eio(pr(t, t99 + 0.15, 0.35)), offen = auf - zu;
    z.ti.setAttribute('transform', `scale(${(1 - 0.92 * offen).toFixed(3)},1)`);
    zeig(z.paketIn, t >= tKiloG + 0.55);
    const fk = pr(t, tKiloG - 0.1, 0.65), fx = lerp(1150, ox + z.cx - 10, eio(fk)), fy = lerp(1260, oy + z.y + 110, eio(fk)) - 300 * Math.sin(Math.PI * fk);
    zeig(c.pkG.g, t >= tKiloG - 0.1 && fk < 0.99); tf(c.pkG.g, fx, fy, lerp(1, 0.8, fk), 200 * fk);
    const v = lerp(6.19, 5.99, eio(pr(t, t99 - 0.45, 0.45))); c.T.nG.textContent = euro(v);
    c.glG(t, t99 + 0.05, ox + z.cx, oy + z.cy, 1.4);
    set('ps', schirm(K, ox + z.cx, oy + z.y - 60));
  }
  if (s === 'H') {
    const K = atmen(kam(KH, t), t); setze(c.Hs, K);
    tf(c.knH, 380, 1110, 1 + 0.14 * puls(t, tSpeich - 0.05, 0.4));
    tf(c.pkH.g, 380, 940, 1, 0);
    tf(c.paH.g, 790, 1240 + 8 * puls(t, tSpeich + 0.45, 0.3));
    const lk = pr(t, tSpeich + 0.05, 0.4); zeig(c.lzH, lk > 0); tf(c.lzH, lerp(380, 760, eio(lk)), lerp(1110, 1030, eio(lk)) - 220 * Math.sin(Math.PI * lk), 1 + 0.1 * puls(t, tNaechst, 0.4), 0);
  }

  c.blitz.setAttribute('opacity', bl.toFixed(3)); zeig(c.blitz, bl > 0.002);
  let fk = 0, ff = FLUTEN[0]; for (const f of FLUTEN) { const k = (t - (f[0] - 0.2)) / 0.4; if (k > 0 && k < 1) { fk = k; ff = f; } }
  c.fl(fk, ff[1], ff[2]);
  c.ov.update(t, null, KAM2D);
}

boot({ DUR, build, frame });
