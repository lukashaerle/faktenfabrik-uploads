// Auto, Geld, Versicherung für STIL FLACH (seit 20.12.2026, aus ep_20261220_1130). Alles hängt nur von t ab; im SVG nur Ziffern/€/%.
import { clamp, lerp, pr, eo3, back, mulberry32 } from '../stil3d/core/util.js';
import { S, F, auto } from './flach.js';
import { tf, op, zeig } from './objekte.js';

const ZI = { 'font-family': 'FF Inter Display', 'font-weight': 900, 'text-anchor': 'middle' };
// Großes Auto (flach.js/auto, skaliert) mit Schneehaube, Türgriff, Fahrer auf Wunsch. Ursprung = vordere Stoßstange am Boden, Blick nach rechts.
// set({ x, y, s, weg, nick, sink, bremse, dreh, licht }): sink = Einfedern in Welt-Einheiten des kleinen Autos (0–5)
export function wagen(p, { farbe = '#e2452f', schatten = '#a92c1c', schnee = true, fahrer = null } = {}) {
  const g = S('g', {}, p), a = auto(g, { farbe, schatten });
  if (fahrer) { const f = S('g', {}, a.body); S('circle', { cx: -52, cy: -37, r: 5.4, fill: '#e8b48c' }, f); S('path', { d: 'M-57.6 -37 Q-58 -43.5 -52 -43.5 Q-47 -43.5 -46.6 -39 Q-52 -40.5 -54.5 -36 Z', fill: fahrer }, f); }
  S('rect', { x: -103, y: -12, width: 94, height: 3, rx: 1.5, fill: '#15171c', opacity: 0.55 }, a.body);
  if (schnee) { S('path', { d: 'M-82 -47 Q-81 -55 -74 -54 Q-60 -58 -46 -54 Q-39 -54 -37 -46.5 Q-41 -48 -45 -47.6 Q-52 -46 -58 -48 Q-66 -46 -73 -48 Q-78 -46.5 -82 -47 Z', fill: '#f4f9ff' }, a.body); S('path', { d: 'M-20 -30 Q-14 -34.5 -4 -32.5 Q0 -31 -1 -28.5 Q-9 -30.5 -20 -30 Z', fill: '#f4f9ff' }, a.body); }
  return { g, body: a.body, auto: a, set({ x, y, s = 6, weg = 0, nick = 0, sink = 0, bremse = 0, dreh = 0, licht = true }) { zeig(g, true); tf(g, x, y, s, dreh); a.set({ x: 0, y: 0, weg, nick, bremse }); a.body.setAttribute('transform', `translate(0,${sink.toFixed(3)}) rotate(${nick.toFixed(3)} -56 -8)`); zeig(a.beam, licht); } };
}
// Regenschirm = Schutz. Ursprung = Griff unten, Höhe ca. 420, Breite ca. 520. auf(k) spannt ihn auf
export function schirm(p, { farbe = '#2fc27b', dunkel = '#1f9460' } = {}) {
  const g = S('g', {}, p); S('path', { d: 'M0 -360 L0 -30 Q0 10 -34 10 Q-64 10 -64 -20', fill: 'none', stroke: '#f5f2e9', 'stroke-width': 18, 'stroke-linecap': 'round' }, g); const d = S('g', {}, g);
  S('path', { d: 'M-270 -220 Q-250 -420 0 -430 Q250 -420 270 -220 Q226 -262 180 -220 Q136 -262 90 -220 Q45 -262 0 -220 Q-45 -262 -90 -220 Q-136 -262 -180 -220 Q-226 -262 -270 -220 Z', fill: farbe }, d);
  S('path', { d: 'M0 -430 Q250 -420 270 -220 Q226 -262 180 -220 Q170 -380 0 -430 Z M0 -430 Q-88 -360 -90 -220 Q-45 -262 0 -220 Z', fill: dunkel, opacity: 0.75 }, d); S('path', { d: 'M-214 -262 Q-190 -366 -84 -396', stroke: '#fff', 'stroke-width': 13, 'stroke-linecap': 'round', fill: 'none', opacity: 0.5 }, d); S('rect', { x: -8, y: -458, width: 16, height: 36, rx: 8, fill: '#f5f2e9' }, g);
  return { g, auf(k) { d.setAttribute('transform', `translate(0,-330) scale(${lerp(0.16, 1, k).toFixed(3)},${lerp(1.25, 1, k).toFixed(3)}) translate(0,330)`); } };
}
// Münze flach liegend (Scheibe von der Seite), Ursprung = Mitte unten
export function scheibe(p, w = 64, h = 21, rot = false) { const g = S('g', {}, p); S('rect', { x: -w / 2, y: -h, width: w, height: h, rx: h * 0.42, fill: rot ? '#b3261a' : '#c9971f' }, g); S('rect', { x: -w / 2, y: -h, width: w, height: h * 0.52, rx: h * 0.26, fill: rot ? '#ff6a52' : '#ffdf7a' }, g); for (let i = 1; i < 5; i++) S('rect', { x: -w / 2 + (i * w) / 5 - 1.5, y: -h * 0.46, width: 3, height: h * 0.36, fill: '#000', opacity: 0.2 }, g); return g; }
// Preisgeist: roter Pfeil mit Augen (die Erhöhung, die sich versteckt). Ursprung = Mitte, ca. 260 × 330. set({x, y, s, r, blick, zu, frech})
export function preisgeist(p) {
  const g = S('g', {}, p); const K = 'M0 -170 Q10 -170 18 -160 L128 -30 Q138 -14 118 -12 L74 -12 L74 140 Q74 160 54 160 L-54 160 Q-74 160 -74 140 L-74 -12 L-118 -12 Q-138 -14 -128 -30 L-18 -160 Q-10 -170 0 -170 Z';
  S('path', { d: K, fill: '#000', opacity: 0.28, transform: 'translate(10,12)' }, g); S('path', { d: K, fill: F.rot }, g); S('path', { d: 'M0 -170 Q10 -170 18 -160 L128 -30 Q138 -14 118 -12 L74 -12 L74 140 Q74 160 54 160 L20 160 Z', fill: '#000', opacity: 0.13 }, g); S('path', { d: 'M-12 -128 L-84 -42', stroke: '#fff', 'stroke-width': 11, 'stroke-linecap': 'round', opacity: 0.45 }, g);
  const au = [-32, 32].map((x) => { const q = S('g', { transform: `translate(${x},-8)` }, g); S('ellipse', { rx: 27, ry: 31, fill: '#fff' }, q); const pu = S('circle', { r: 13, fill: F.tinte }, q), li = S('rect', { x: -29, y: -33, width: 58, height: 66, rx: 26, fill: '#d93a25' }, q); return { pu, li }; });
  S('path', { d: 'M-62 -52 L-14 -34 M62 -52 L14 -34', stroke: '#6e130a', 'stroke-width': 13, 'stroke-linecap': 'round' }, g); const mu = S('path', { d: 'M-34 52 Q0 88 34 52 Q0 66 -34 52 Z', fill: '#6e130a', stroke: '#6e130a', 'stroke-width': 8, 'stroke-linejoin': 'round' }, g);
  return { g, set({ x, y, s = 1, r = 0, bx = 0, by = 0, zu = 0, frech = 1 }) { tf(g, x, y, s, r); for (const a of au) { a.pu.setAttribute('cx', (bx * 12).toFixed(1)); a.pu.setAttribute('cy', (by * 13).toFixed(1)); a.li.setAttribute('transform', `translate(0,-33) scale(1,${Math.max(0.001, zu).toFixed(3)}) translate(0,33)`); zeig(a.li, zu > 0.02); } mu.setAttribute('transform', `translate(0,56) scale(${frech.toFixed(3)}) translate(0,-56)`); } };
}
// Stoppuhr, Ursprung = Mitte, Radius 240. set(x, y, s, r) · zeiger(Grad, Farbe) · knopf(k) drückt den Knopf
export function stoppuhr(p) {
  const g = S('g', {}, p), kn = S('g', {}, g); S('rect', { x: -26, y: -318, width: 52, height: 64, fill: '#8d98aa' }, kn); S('rect', { x: -62, y: -356, width: 124, height: 56, rx: 16, fill: F.rot }, kn); S('rect', { x: -62, y: -322, width: 124, height: 22, rx: 11, fill: '#000', opacity: 0.18 }, kn);
  S('rect', { x: -20, y: -292, width: 40, height: 60, rx: 10, fill: '#8d98aa', transform: 'rotate(42)' }, g); S('circle', { cx: 10, cy: 14, r: 246, fill: '#000', opacity: 0.28 }, g); S('circle', { r: 246, fill: '#dfe6f0' }, g); S('path', { d: 'M0 -246 A246 246 0 0 1 0 246 A300 300 0 0 0 0 -246 Z', fill: '#000', opacity: 0.1 }, g); S('circle', { r: 206, fill: '#fbf8f0' }, g);
  const R = 176, bo = S('path', { fill: F.gruen, opacity: 0.9 }, g);
  for (let i = 0; i < 30; i++) S('rect', { x: i % 5 ? -4 : -7, y: -198, width: i % 5 ? 8 : 14, height: i % 5 ? 18 : 34, rx: 4, fill: '#1c2433', transform: `rotate(${i * 12})` }, g);
  const z = S('g', {}, g), zr = S('path', { d: 'M-11 34 L-6 -168 L6 -168 L11 34 Z', fill: F.rot }, z); S('circle', { r: 25, fill: '#1c2433' }, g); S('circle', { r: 9, fill: F.gelb }, g); S('path', { d: 'M-150 -120 Q-90 -186 -10 -190', stroke: '#fff', 'stroke-width': 16, 'stroke-linecap': 'round', fill: 'none', opacity: 0.6 }, g);
  return { g, set: (x, y, s = 1, r = 0) => tf(g, x, y, s, r), knopf(k) { kn.setAttribute('transform', `translate(0,${(26 * k).toFixed(1)})`); }, zeiger(w, voll = 0, farbe = F.gruen) { z.setAttribute('transform', `rotate(${w.toFixed(2)})`); const a = clamp(voll, 0, 0.999) * 6.2832; zeig(bo, a > 0.01); bo.setAttribute('fill', farbe); bo.setAttribute('d', `M0 0 L0 ${-R} A${R} ${R} 0 ${a > Math.PI ? 1 : 0} 1 ${(Math.sin(a) * R).toFixed(1)} ${(-Math.cos(a) * R).toFixed(1)} Z`); } };
}
// Beitragsbrief (Papier mit Auto-Zeichen und rotem Pfeil), Ursprung = Mitte, 360 × 470
export function autobrief(p) { const g = S('g', {}, p); S('rect', { x: -170, y: -222, width: 360, height: 470, rx: 12, fill: '#000', opacity: 0.28 }, g); S('rect', { x: -180, y: -235, width: 360, height: 470, rx: 12, fill: '#fbf7ea' }, g); S('path', { d: 'M110 -235 L180 -165 L110 -165 Z', fill: '#d9d0b8' }, g);
  const k = S('g', { transform: 'translate(-44,-150) scale(1.0)' }, g); const a = auto(k, { farbe: '#3b7be0', licht: false }); a.set({ x: 0 }); [[250], [290], [170], [0], [280], [230]].forEach(([w], i) => w && S('rect', { x: -146, y: -108 + i * 30, width: w, height: 12, rx: 6, fill: '#c9c3b0' }, g));
  S('rect', { x: -146, y: 88, width: 292, height: 110, rx: 14, fill: '#ffe3dc' }, g); S('path', { d: 'M-90 108 L-50 152 L-72 152 L-72 182 L-108 182 L-108 152 L-130 152 Z', fill: F.rot }, g); S('text', { ...ZI, x: 48, y: 172, 'font-size': 84, fill: F.rot }, g, '€'); return g; }
// Umschlag mit Auto-Siegel, Ursprung = Mitte, 260 × 170
export function kuvert(p) { const g = S('g', {}, p); S('rect', { x: -122, y: -76, width: 260, height: 174, rx: 14, fill: '#000', opacity: 0.25 }, g); S('rect', { x: -130, y: -86, width: 260, height: 172, rx: 14, fill: '#fbf6e6' }, g); S('path', { d: 'M-128 78 L-20 -8 M128 78 L20 -8', stroke: '#d8cdb0', 'stroke-width': 7, fill: 'none' }, g); S('path', { d: 'M-130 -74 L0 22 L130 -74 Q130 -86 118 -86 L-118 -86 Q-130 -86 -130 -74 Z', fill: '#e8dcbb' }, g); S('circle', { cy: 12, r: 27, fill: F.rot }, g); S('path', { d: 'M0 -6 L15 10 L6 10 L6 28 L-6 28 L-6 10 L-15 10 Z', fill: '#fff' }, g); return g; }
// Rabatt-Schild (grüner Anhänger mit −%), Ursprung = Mitte, 430 × 430
export function rabattschild(p) { const g = S('g', {}, p), d = 'M-60 -250 Q0 -290 60 -250 L200 -130 Q216 -114 216 -92 L216 190 Q216 220 186 220 L-186 220 Q-216 220 -216 190 L-216 -92 Q-216 -114 -200 -130 Z'; S('path', { d, fill: '#000', opacity: 0.28, transform: 'translate(12,14)' }, g); S('path', { d, fill: '#2fc27b' }, g); S('path', { d: 'M20 -270 Q40 -266 60 -250 L200 -130 Q216 -114 216 -92 L216 190 Q216 220 186 220 L96 220 Z', fill: '#000', opacity: 0.1 }, g); S('circle', { cy: -188, r: 27, fill: '#0b3a26' }, g); S('rect', { x: -186, y: -108, width: 372, height: 298, rx: 20, fill: 'none', stroke: '#d8ffe9', 'stroke-width': 8, 'stroke-dasharray': '22 14' }, g); S('text', { ...ZI, y: 112, 'font-size': 220, fill: '#fff', 'letter-spacing': -10 }, g, '−%'); return g; }
