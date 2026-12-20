// STIL FLACH – Paket, Zustellung, Firmenregeln (seit 21.12.2026, Vorbild system/ep_20261221_1130/episode.js)
import { S, F } from './flach.js';
import { tf } from './objekte.js';

const ZI = { 'font-family': 'FF Inter Display', 'font-weight': 900, 'text-anchor': 'middle' };

// Paketkarton, Ursprung = Mitte Unterkante, b × h
export function paket(p, { b = 220, h = 160, farbe = '#c98f4e', hell = '#e0a868', dunkel = '#9c6a32' } = {}) {
  const g = S('g', {}, p); S('ellipse', { cx: 6, cy: 4, rx: b * 0.56, ry: 10, fill: '#000', opacity: 0.25 }, g);
  S('rect', { x: -b / 2, y: -h, width: b, height: h, rx: 6, fill: farbe }, g); S('rect', { x: b * 0.18, y: -h, width: b * 0.32, height: h, fill: dunkel, opacity: 0.35 }, g);
  S('rect', { x: -b / 2, y: -h, width: b, height: 22, rx: 6, fill: hell }, g); S('rect', { x: -17, y: -h, width: 34, height: h, fill: '#f2dca8' }, g);
  S('rect', { x: -b * 0.42, y: -h * 0.6, width: b * 0.26, height: h * 0.3, rx: 4, fill: '#fbf7ea' }, g); for (let i = 0; i < 3; i++) S('rect', { x: -b * 0.39, y: -h * 0.55 + i * h * 0.08, width: b * 0.2 - i * 8, height: 5, rx: 2, fill: '#9aa3b2' }, g);
  return g;
}

// Lieferwagen von der Seite (frei erfunden, kein Firmenlogo), Ursprung = Mitte Unterkante, 520 × 320, fährt nach rechts.
// set(x, y, s, weg) dreht die Räder; schild = Gruppe auf der Seitenwand (für Ziffer/Fragezeichen)
export function transporter(p, { farbe = '#f5f2e9', dunkel = '#c9c3b0', streifen = '#2f9e8f', z = '?', zf = F.tinte, sf = F.gelb } = {}) {
  const g = S('g', {}, p); S('ellipse', { cx: 0, cy: 6, rx: 280, ry: 16, fill: '#000', opacity: 0.28 }, g);
  S('path', { d: 'M-260 -40 L-260 -300 Q-260 -320 -240 -320 L120 -320 Q150 -320 170 -300 L240 -200 Q260 -180 260 -150 L260 -40 Z', fill: farbe }, g);
  S('rect', { x: -260, y: -90, width: 520, height: 52, rx: 8, fill: dunkel }, g); S('path', { d: 'M140 -294 L222 -198 L140 -198 Z', fill: '#bfe6ff' }, g);
  S('rect', { x: -240, y: -196, width: 370, height: 26, rx: 6, fill: streifen }, g); S('rect', { x: 120, y: -190, width: 4, height: 140, fill: dunkel }, g); S('rect', { x: 236, y: -150, width: 18, height: 14, rx: 4, fill: '#fff3c4' }, g);
  const schild = S('g', { transform: 'translate(-70,-262)' }, g); S('circle', { r: 56, fill: sf }, schild); S('text', { ...ZI, y: 26, 'font-size': z.length > 2 ? 44 : 74, fill: zf }, schild, z);
  const rad = [-160, 150].map((x) => { const r = S('g', {}, g); S('circle', { r: 50, fill: '#1c2433' }, r); S('circle', { r: 22, fill: '#8d98aa' }, r); S('rect', { x: -4, y: -22, width: 8, height: 44, fill: '#5d6678' }, r); return [r, x]; });
  return { g, schild, set(x, y, s = 1, weg = 0) { tf(g, x, y, s); for (const [r, rx] of rad) r.setAttribute('transform', `translate(${rx},-44) rotate(${((weg / 50) * 57.3).toFixed(1)})`); } };
}

// Regel-Zettel (Hausregel einer Firma, ohne Logo), Ursprung = Mitte, 300 × 400. z = Ziffer/Zeichen im Kreis
export function regelzettel(p, { kopf = '#2f9e8f', z = '25', kreis = F.gelb, zf = F.tinte } = {}) {
  const g = S('g', {}, p); S('rect', { x: -140, y: -188, width: 300, height: 400, rx: 14, fill: '#000', opacity: 0.28 }, g); S('rect', { x: -150, y: -200, width: 300, height: 400, rx: 14, fill: '#fbf7ea' }, g);
  S('path', { d: 'M-150 -186 Q-150 -200 -136 -200 L136 -200 Q150 -200 150 -186 L150 -130 L-150 -130 Z', fill: kopf }, g); S('rect', { x: -110, y: -176, width: 150, height: 18, rx: 9, fill: '#fff', opacity: 0.8 }, g);
  for (let i = 0; i < 4; i++) S('rect', { x: -110, y: -104 + i * 30, width: [220, 190, 210, 140][i], height: 11, rx: 5, fill: '#c9c3b0' }, g);
  S('circle', { cx: 0, cy: 106, r: 78, fill: kreis }, g); S('text', { ...ZI, y: 106 + (z.length > 2 ? 18 : 28), 'font-size': z.length > 2 ? 54 : 82, fill: zf }, g, z);
  return g;
}

// Kette aus Gliedern zwischen zwei Punkten (zum Durchschneiden). set(x1, y1, x2, y2, riss) – riss 0..1 trennt in der Mitte
export function kette(p, { n = 9, farbe = '#dfe6f0' } = {}) {
  const g = S('g', {}, p), G = Array.from({ length: n }, (_, i) => S('rect', { x: -22, y: -11, width: 44, height: 22, rx: 11, fill: 'none', stroke: farbe, 'stroke-width': 8 }, g));
  return { g, set(x1, y1, x2, y2, riss = 0) { const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI; G.forEach((e, i) => { const k = (i + 0.5) / n, s = k < 0.5 ? -1 : 1, d = riss * 90 * s, fall = riss * riss * 260; tf(e, x1 + (x2 - x1) * k + d, y1 + (y2 - y1) * k + fall * Math.abs(k - 0.5) * 2, 1, a + (i % 2) * 90 + riss * 40 * s); }); } };
}

// Gesetzbuch mit §, Ursprung = Mitte Unterkante, ca. 420 × 480
export function gesetzbuch(p, { farbe = '#8a2be0', dunkel = '#5f17a8' } = {}) {
  const g = S('g', {}, p); S('ellipse', { cx: 10, cy: 4, rx: 230, ry: 18, fill: '#000', opacity: 0.3 }, g); S('path', { d: 'M 170 -480 L 216 -452 V 0 H 170 Z', fill: '#e8dfc9' }, g);
  for (let i = 0; i < 4; i++) S('rect', { x: 180 + i * 9, y: -466 + i * 6, width: 3, height: 460 - i * 6, fill: '#b9b09a' }, g);
  S('rect', { x: -200, y: -480, width: 380, height: 480, rx: 18, fill: farbe }, g); S('rect', { x: -200, y: -480, width: 56, height: 480, rx: 18, fill: dunkel }, g);
  S('rect', { x: -118, y: -440, width: 262, height: 400, rx: 14, fill: 'none', stroke: F.gelb, 'stroke-width': 9 }, g); S('text', { ...ZI, x: 13, y: -170, 'font-size': 230, fill: F.gelb }, g, '§'); return g;
}
