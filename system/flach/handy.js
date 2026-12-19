// Handy, Akku, Werkstatt und EU für STIL FLACH (seit 19.12.2026, aus ep_20261219_1730). Alles hängt nur von t ab; im SVG nur Ziffern und §.
import { clamp, lerp, pr, eo3, mulberry32 } from '../stil3d/core/util.js';
import { S, F } from './flach.js';
import { tf, op } from './objekte.js';

const ZI = { 'font-family': 'FF Inter Display', 'font-weight': 900, 'text-anchor': 'middle' };
const BOLT = 'M 10 -62 L -34 10 L -4 10 L -12 62 L 34 -14 L 4 -14 Z';

// Akku, Ursprung = Mitte, 200 × 300. augen: Figur mit Gesicht. stand(0..1) füllt ihn, blick(x, y, zu), max(k) = Kapazität (Rest wird grau)
export function akku(p, { farbe = '#2fc27b', dunkel = '#1f9460', augen = false, huelle = '#f5f2e9' } = {}) {
  const g = S('g', {}, p);
  S('rect', { x: -46, y: -172, width: 92, height: 34, rx: 10, fill: '#c9a24a' }, g); S('rect', { x: -46, y: -172, width: 30, height: 34, rx: 10, fill: '#ffe08a' }, g);
  S('rect', { x: -92, y: -142, width: 200, height: 300, rx: 30, fill: '#000', opacity: 0.22 }, g);
  S('rect', { x: -100, y: -150, width: 200, height: 300, rx: 30, fill: huelle }, g); S('rect', { x: -80, y: -130, width: 160, height: 260, rx: 18, fill: '#1c2433' }, g);
  const fi = S('rect', { x: -80, width: 160, rx: 18, fill: farbe }, g), sc = S('rect', { x: 34, width: 46, rx: 18, fill: dunkel }, g), gl = S('rect', { x: -64, width: 16, rx: 8, fill: '#fff', opacity: 0.5 }, g), gr = S('rect', { x: -80, y: -130, width: 160, rx: 18, fill: '#59606e' }, g);
  const bz = S('path', { d: BOLT, fill: '#fff' }, g); let aug = null;
  if (augen) { bz.style.display = 'none'; aug = [-36, 36].map((x) => { const q = S('g', { transform: `translate(${x},-36)` }, g); S('ellipse', { rx: 28, ry: 34, fill: '#fff' }, q); const pu = S('circle', { r: 15, fill: F.tinte }, q), hl = S('circle', { r: 5, fill: '#fff' }, q), li = S('rect', { x: -32, y: -38, width: 64, height: 76, rx: 28, fill: farbe }, q); return { pu, hl, li }; }); }
  const mund = augen ? S('path', { d: 'M -22 34 Q 0 58 22 34', fill: 'none', stroke: F.tinte, 'stroke-width': 10, 'stroke-linecap': 'round' }, g) : null;
  const o = { g, bz, mund, stand(k, cap = 1) { const h = 260 * clamp(k) * cap, y = 130 - h; for (const e of [fi, sc]) { e.setAttribute('y', y.toFixed(1)); e.setAttribute('height', Math.max(0, h).toFixed(1)); } gl.setAttribute('y', (y + 20).toFixed(1)); gl.setAttribute('height', Math.max(0, h * 0.5).toFixed(1)); gr.setAttribute('height', (260 * (1 - cap)).toFixed(1)); op(gr, cap < 0.995 ? 1 : 0); },
    blick(x, y, zu = 0) { aug.forEach((a) => { a.pu.setAttribute('cx', (12 * x).toFixed(1)); a.pu.setAttribute('cy', (14 * y).toFixed(1)); a.hl.setAttribute('cx', (12 * x - 5).toFixed(1)); a.hl.setAttribute('cy', (14 * y - 6).toFixed(1)); a.li.setAttribute('transform', `translate(0,${(-80 * (1 - clamp(zu))).toFixed(1)})`); op(a.li, zu > 0.05 ? 1 : 0); }); },
    set(x, y, s = 1, r = 0) { tf(g, x, y, s, r); } };
  o.stand(1); return o;
}
export function schraube(p) { const g = S('g', {}, p); S('circle', { r: 19, fill: '#8b96a8' }, g); S('circle', { r: 15, fill: '#dfe6f0' }, g); S('rect', { x: -12, y: -3.5, width: 24, height: 7, rx: 2, fill: '#4c5667' }, g); S('rect', { x: -3.5, y: -12, width: 7, height: 24, rx: 2, fill: '#4c5667' }, g); return g; }
export const SCHR = [[-132, -312], [132, -312], [-132, 312], [132, 312]];
// Handy von hinten, Ursprung = Mitte, 340 × 700. .deckel (Rückseite), .akku (Objekt akku), .schr[4]; zu() setzt alles auf geschlossen
export function handyRueck(p, { farbe = '#4f7df0', dunkel = '#3961cc', rahmen = '#dfe6f0', akkuO = {} } = {}) {
  const g = S('g', {}, p); S('rect', { x: -158, y: -336, width: 340, height: 700, rx: 58, fill: '#000', opacity: 0.25 }, g); S('rect', { x: -170, y: -350, width: 340, height: 700, rx: 58, fill: rahmen }, g); S('rect', { x: 164, y: -180, width: 12, height: 90, rx: 5, fill: '#a7b2c4' }, g);
  const inn = S('g', {}, g); S('rect', { x: -156, y: -336, width: 312, height: 672, rx: 46, fill: '#1a2130' }, inn); S('rect', { x: -136, y: -312, width: 272, height: 176, rx: 20, fill: '#1c6b4a' }, inn);
  S('path', { d: 'M -110 -180 H -40 V -230 H 20 M -110 -210 H -70 V -280 H 60 M 110 -170 H 60 V -260 M 110 -290 V -220', fill: 'none', stroke: '#6fd6a4', 'stroke-width': 6, 'stroke-linecap': 'round' }, inn); for (const [x, y, w, h] of [[-30, -262, 64, 52], [66, -216, 44, 44], [-112, -296, 40, 34]]) { S('rect', { x, y, width: w, height: h, rx: 6, fill: '#10151f' }, inn); S('rect', { x: x + 8, y: y + 8, width: w - 16, height: 8, rx: 3, fill: '#4c5667' }, inn); }
  S('rect', { x: -118, y: -112, width: 236, height: 346, rx: 22, fill: '#0e131d' }, inn); S('rect', { x: -84, y: 256, width: 168, height: 48, rx: 14, fill: '#39445a' }, inn); for (let i = 0; i < 7; i++) S('rect', { x: -66 + i * 20, y: 270, width: 10, height: 20, rx: 5, fill: '#0e131d' }, inn);
  const ak = akku(g, akkuO), d = S('g', {}, g);
  S('rect', { x: -162, y: -342, width: 324, height: 684, rx: 50, fill: farbe }, d); S('path', { d: 'M 60 -342 H 112 Q 162 -342 162 -292 V 292 Q 162 342 112 342 H -40 Z', fill: dunkel, opacity: 0.6 }, d);
  S('rect', { x: -128, y: -280, width: 132, height: 176, rx: 38, fill: '#1a2130' }, d); for (const y of [-236, -150]) { S('circle', { cx: -78, cy: y, r: 34, fill: '#39445a' }, d); S('circle', { cx: -78, cy: y, r: 22, fill: '#0b0f17' }, d); S('circle', { cx: -86, cy: y - 8, r: 7, fill: '#9fd4ff' }, d); } S('circle', { cx: -24, cy: -193, r: 12, fill: '#ffe9a0' }, d); S('rect', { x: -136, y: 60, width: 14, height: 180, rx: 7, fill: '#fff', opacity: 0.3 }, d);
  const schr = SCHR.map(([x, y]) => { const q = schraube(d); tf(q, x, y); return q; });
  ak.set(0, 62, 0.98); return { g, inn, akku: ak, deckel: d, schr, set(x, y, s = 1, r = 0) { tf(g, x, y, s, r); } };
}
// Handy von vorn, Ursprung = Mitte, 340 × 700. .schirm = Gruppe für Inhalt
export function handyVorn(p, { rahmen = '#dfe6f0', bild = '#233a8c', bild2 = '#4f7df0' } = {}) {
  const g = S('g', {}, p); S('rect', { x: -158, y: -336, width: 340, height: 700, rx: 58, fill: '#000', opacity: 0.25 }, g); S('rect', { x: -170, y: -350, width: 340, height: 700, rx: 58, fill: rahmen }, g); S('rect', { x: -156, y: -336, width: 312, height: 672, rx: 46, fill: '#0b0f17' }, g); S('rect', { x: -144, y: -324, width: 288, height: 648, rx: 38, fill: bild }, g);
  S('path', { d: 'M -144 110 Q -40 20 40 90 T 144 40 V 286 Q 144 324 106 324 H -106 Q -144 324 -144 286 Z', fill: bild2 }, g); const schirm = S('g', {}, g); S('rect', { x: -42, y: -308, width: 84, height: 24, rx: 12, fill: '#0b0f17' }, g); S('path', { d: 'M -124 -250 L -124 120', stroke: '#fff', 'stroke-width': 14, 'stroke-linecap': 'round', opacity: 0.22 }, g);
  return { g, schirm, set(x, y, s = 1, r = 0) { tf(g, x, y, s, r); } };
}
// Schraubendreher, Ursprung = Spitze, zeigt nach unten (Griff oben). dreh(a) = Drehung um die eigene Achse
export function schrauber(p, { farbe = '#ffd33d', dunkel = '#d9a514' } = {}) {
  const g = S('g', {}, p); S('path', { d: 'M -7 -14 L 0 0 L 7 -14 V -190 H -7 Z', fill: '#c9d3e0' }, g); S('rect', { x: 1, y: -190, width: 6, height: 176, fill: '#8b96a8' }, g); S('rect', { x: -26, y: -216, width: 52, height: 34, rx: 10, fill: '#1c2433' }, g); S('rect', { x: -38, y: -420, width: 76, height: 212, rx: 32, fill: farbe }, g); const r = [0, 1, 2, 3].map(() => S('rect', { y: -396, height: 160, rx: 5, fill: dunkel }, g)); S('ellipse', { cy: -414, rx: 26, ry: 10, fill: '#fff', opacity: 0.4 }, g);
  return { g, set(x, y, s = 1, w = 0) { tf(g, x, y, s, w); }, dreh(a) { r.forEach((e, i) => { const b = a + (i * Math.PI) / 2, c = Math.cos(b); const w = 4 + 9 * Math.max(0, c); e.setAttribute('x', (33 * Math.sin(b) - w / 2).toFixed(1)); e.setAttribute('width', w.toFixed(1)); op(e, c > 0 ? 1 : 0); }); } };
}
// Abreißkalender, Ursprung = Mitte, 460 × 520. set(zahl unten, zahl oben, k) – k = Blatt reißt ab
export function kalenderblatt(p, { kopf = '#e0382c' } = {}) {
  const g = S('g', {}, p); S('rect', { x: -218, y: -246, width: 460, height: 530, rx: 30, fill: '#000', opacity: 0.25 }, g);
  const bl = (q) => { S('rect', { x: -230, y: -150, width: 460, height: 410, rx: 26, fill: '#fbf8f0' }, q); S('path', { d: 'M 230 120 V 234 Q 230 260 204 260 H 60 Z', fill: '#e6dfcf' }, q); return S('text', { ...ZI, y: 168, 'font-size': 330, fill: '#1c2433', 'letter-spacing': -10 }, q, '18'); };
  const u = S('g', {}, g), tu = bl(u), o = S('g', {}, g), to = bl(o); S('rect', { x: -230, y: -260, width: 460, height: 130, rx: 30, fill: kopf }, g); S('rect', { x: -230, y: -170, width: 460, height: 40, fill: kopf }, g); for (const x of [-130, 130]) { S('circle', { cx: x, cy: -196, r: 24, fill: '#8f1c14' }, g); S('rect', { x: x - 11, y: -306, width: 22, height: 116, rx: 11, fill: '#dfe6f0' }, g); }
  return { g, set(x, y, s = 1, r = 0) { tf(g, x, y, s, r); }, blatt(unten, oben, k) { tu.textContent = unten; to.textContent = oben; tf(o, 240 * k * k, 900 * k * k, 1, 46 * k); op(o, 1 - pr(k, 0.45, 0.25)); } };
}
// Zeitung (ohne lesbaren Text), Ursprung = Mitte, 420 × 520. motiv: 'akku' | 'handy'
export function zeitung(p, motiv = 'akku', akz = F.rot) {
  const g = S('g', {}, p); S('rect', { x: -198, y: -246, width: 420, height: 520, rx: 6, fill: '#000', opacity: 0.22 }, g); S('rect', { x: -210, y: -260, width: 420, height: 520, rx: 6, fill: '#f7f2e4' }, g); S('rect', { x: -180, y: -232, width: 360, height: 46, rx: 4, fill: akz }, g); S('rect', { x: -180, y: -168, width: 360, height: 30, rx: 4, fill: '#1c2433' }, g); S('rect', { x: -180, y: -126, width: 250, height: 30, rx: 4, fill: '#1c2433' }, g); S('rect', { x: -180, y: -76, width: 200, height: 214, rx: 6, fill: '#cfd8e6' }, g);
  if (motiv === 'akku') { const a = akku(g); a.set(-80, 34, 0.58, -8); } else { const h = handyRueck(g); h.set(-80, 32, 0.27, 8); }
  for (let i = 0; i < 8; i++) S('rect', { x: 40, y: -74 + i * 28, width: i % 3 === 2 ? 96 : 140, height: 12, rx: 4, fill: '#b9b09a' }, g); for (let i = 0; i < 3; i++) S('rect', { x: -180, y: 160 + i * 28, width: 360 - i * 50, height: 12, rx: 4, fill: '#b9b09a' }, g); return g;
}
// Kreis aus zwölf Sternen. Radius R
const STERN = 'M 0 -1 L 0.2245 -0.309 L 0.951 -0.309 L 0.3633 0.118 L 0.5878 0.809 L 0 0.382 L -0.5878 0.809 L -0.3633 0.118 L -0.951 -0.309 L -0.2245 -0.309 Z';
export function sternenkreis(p, R = 300, r = 46, farbe = F.gelb) { const g = S('g', {}, p), K = []; for (let i = 0; i < 12; i++) { const q = S('g', {}, g); S('path', { d: STERN, fill: farbe }, q); K.push(q); } return { g, update(w = 0, k = 1) { K.forEach((q, i) => { const a = ((i * 30 + w - 90) * Math.PI) / 180, e = clamp(k * 1.9 - i * 0.075); tf(q, Math.cos(a) * R, Math.sin(a) * R, r * eo3(e) + 0.0001); }); } }; }
// Geräte mit herausspringendem Akku: 'laptop' | 'controller' | 'box'. Ursprung = Mitte Unterkante. raus(k)
export function geraet(p, art) {
  const g = S('g', {}, p); S('ellipse', { cy: 4, rx: 150, ry: 14, fill: '#000', opacity: 0.25 }, g); const a = akku(g, { farbe: '#2fc27b' }); let ay = -60, az = -250;
  if (art === 'laptop') { S('rect', { x: -130, y: -190, width: 260, height: 176, rx: 14, fill: '#39445a' }, g); S('rect', { x: -116, y: -176, width: 232, height: 148, rx: 6, fill: '#7fc4f0' }, g); S('path', { d: 'M -116 -60 Q -40 -120 20 -70 T 116 -90 V -28 H -116 Z', fill: '#3f8cff' }, g); S('path', { d: 'M -130 -16 H 130 L 160 0 Q 158 8 148 8 H -148 Q -158 8 -160 0 Z', fill: '#dfe6f0' }, g); az = -275; }
  if (art === 'controller') { S('path', { d: 'M -88 -130 H 88 Q 138 -130 146 -62 Q 156 6 112 8 Q 88 8 58 -34 H -58 Q -88 8 -112 8 Q -156 6 -146 -62 Q -138 -130 -88 -130 Z', fill: '#f5f2e9' }, g); S('path', { d: 'M 30 -130 H 88 Q 138 -130 146 -62 Q 156 6 112 8 Q 88 8 58 -34 H 30 Z', fill: '#d5d9e4' }, g); S('path', { d: 'M -84 -112 v 48 M -108 -88 h 48', stroke: '#1c2433', 'stroke-width': 18, 'stroke-linecap': 'round' }, g); for (const [x, y, f] of [[84, -112, F.rot], [84, -66, F.gruen], [62, -89, F.gelb], [106, -89, '#3f8cff']]) S('circle', { cx: x, cy: y, r: 11, fill: f }, g); az = -235; }
  if (art === 'box') { S('rect', { x: -120, y: -210, width: 240, height: 214, rx: 40, fill: '#e2583e' }, g); S('path', { d: 'M 40 -210 H 80 Q 120 -210 120 -170 V -36 Q 120 4 80 4 H 40 Z', fill: '#b23a26' }, g); S('circle', { cy: -104, r: 78, fill: '#1c2433' }, g); S('circle', { cy: -104, r: 50, fill: '#39445a' }, g); S('circle', { cy: -104, r: 20, fill: '#8b96a8' }, g); az = -300; }
  return { g, akku: a, set(x, y, s = 1, r = 0) { tf(g, x, y, s, r); }, raus(k, w = 0) { a.set(0, lerp(ay, az, k), 0.46, w); op(a.g, k > 0.01 ? 1 : 0); } };
}
// Dickes Regelbuch mit Handy auf dem Einband, Ursprung = Mitte Unterkante, 400 × 480
export function regelbuch(p, { farbe = '#8a2be0', dunkel = '#5f17a8' } = {}) { const g = S('g', {}, p); S('ellipse', { cx: 10, cy: 4, rx: 230, ry: 18, fill: '#000', opacity: 0.3 }, g); S('path', { d: 'M 170 -480 L 216 -452 V 0 H 170 Z', fill: '#e8dfc9' }, g); for (let i = 0; i < 4; i++) S('rect', { x: 180 + i * 9, y: -466 + i * 6, width: 3, height: 460 - i * 6, fill: '#b9b09a' }, g); S('rect', { x: -200, y: -480, width: 380, height: 480, rx: 18, fill: farbe }, g); S('rect', { x: -200, y: -480, width: 56, height: 480, rx: 18, fill: dunkel }, g); S('rect', { x: -118, y: -440, width: 262, height: 400, rx: 14, fill: 'none', stroke: F.gelb, 'stroke-width': 9 }, g); const h = handyRueck(g, { farbe: F.gelb, dunkel: '#e0ac1c' }); h.set(-42, -240, 0.36); S('text', { ...ZI, x: 82, y: -196, 'font-size': 130, fill: F.gelb }, g, '§'); return g; }
// Verwaltungsgebäude (frei erfunden) mit Fahne, Ursprung = Mitte Unterkante, ca. 720 × 600. fenster(k), fahne(t)
export function behoerde(p, seed = 4) {
  const g = S('g', {}, p), r = mulberry32(seed), W = []; S('path', { d: 'M -360 0 V -430 Q -180 -500 0 -500 Q 180 -500 360 -430 V 0 Z', fill: '#33457e' }, g); S('path', { d: 'M 120 0 V -494 Q 250 -478 360 -430 V 0 Z', fill: '#000', opacity: 0.16 }, g);
  for (let j = 0; j < 6; j++) { S('rect', { x: -360, y: -418 + j * 62, width: 720, height: 8, fill: '#22305c' }, g); for (let i = 0; i < 13; i++) W.push([S('rect', { x: -336 + i * 53, y: -402 + j * 62, width: 38, height: 40, rx: 4 }, g), r()]); } S('rect', { x: -90, y: -50, width: 180, height: 50, fill: '#ffe08a' }, g); S('rect', { x: -6, y: -50, width: 12, height: 50, fill: '#33457e' }, g); S('rect', { x: -130, y: -66, width: 260, height: 18, rx: 6, fill: '#dfe6f0' }, g);
  S('rect', { x: -5, y: -690, width: 10, height: 196, rx: 5, fill: '#dfe6f0' }, g); const fa = S('path', { fill: '#1f4fd0' }, g), st = sternenkreis(g, 34, 9);
  return { g, fenster(k) { W.forEach(([e, q]) => e.setAttribute('fill', q < k * 0.86 ? (q < 0.2 ? '#fff3c0' : '#ffd98a') : '#1d2a52')); }, fahne(t) { const y = (x) => 9 * Math.sin(t * 5 - x * 0.032) * (x / 180); let o = 'M 5 -684', u = ''; for (let x = 0; x <= 180; x += 20) { o += ` L ${5 + x} ${(-684 + y(x)).toFixed(1)}`; u = ` L ${5 + x} ${(-566 + y(x)).toFixed(1)}` + u; } fa.setAttribute('d', o + u + ' Z'); st.update(0, 1); tf(st.g, 95, -625 + y(90), 1, 0); } };
}
// Altes Tastenhandy, Ursprung = Mitte, 200 × 430. augen(k): 0 zu, 1 offen
export function tastenhandy(p, { farbe = '#4a6d8c', dunkel = '#34506a' } = {}) { const g = S('g', {}, p); S('rect', { x: 54, y: -268, width: 26, height: 80, rx: 12, fill: dunkel }, g); S('rect', { x: -90, y: -203, width: 200, height: 430, rx: 56, fill: '#000', opacity: 0.22 }, g); S('rect', { x: -100, y: -215, width: 200, height: 430, rx: 56, fill: farbe }, g); S('path', { d: 'M 40 -215 H 44 Q 100 -215 100 -159 V 159 Q 100 215 44 215 H 10 Z', fill: dunkel, opacity: 0.6 }, g); S('rect', { x: -72, y: -170, width: 144, height: 130, rx: 16, fill: '#16202c' }, g); S('rect', { x: -62, y: -160, width: 124, height: 110, rx: 10, fill: '#b7d48a' }, g);
  const zu = S('path', { d: 'M -42 -112 q 14 14 28 0 M 14 -112 q 14 14 28 0', fill: 'none', stroke: '#2b3a1c', 'stroke-width': 8, 'stroke-linecap': 'round' }, g), auf = S('g', {}, g); for (const x of [-28, 28]) S('circle', { cx: x, cy: -112, r: 12, fill: '#2b3a1c' }, auf); S('path', { d: 'M -14 -76 q 14 10 28 0', fill: 'none', stroke: '#2b3a1c', 'stroke-width': 7, 'stroke-linecap': 'round' }, g);
  S('rect', { x: -34, y: -20, width: 68, height: 32, rx: 14, fill: '#dfe6f0' }, g); for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) S('rect', { x: -68 + i * 48, y: 30 + j * 40, width: 40, height: 28, rx: 12, fill: '#dfe6f0' }, g); return { g, set(x, y, s = 1, r = 0) { tf(g, x, y, s, r); }, augen(k) { op(zu, k < 0.5 ? 1 : 0); op(auf, k >= 0.5 ? 1 : 0); } }; }
// Werkzeugwand (Lochwand mit Werkzeug), x0..x1, y0..y1
export function werkzeugwand(p, x0, y0, x1, y1) { const g = S('g', {}, p); S('rect', { x: x0, y: y0, width: x1 - x0, height: y1 - y0, rx: 18, fill: '#c98f4e' }, g); let d = ''; for (let x = x0 + 30; x < x1 - 10; x += 44) for (let y = y0 + 30; y < y1 - 10; y += 44) d += `M ${x} ${y} h 0.1 `; S('path', { d, stroke: '#8f5f2c', 'stroke-width': 11, 'stroke-linecap': 'round' }, g);
  [0, 1, 2].forEach((i) => { const s = schrauber(g, { farbe: ['#ffd33d', '#ff4b33', '#3f8cff'][i], dunkel: ['#d9a514', '#b3261a', '#2a5cb0'][i] }); s.dreh(0.4 + i); s.set(x0 + 70 + i * 74, y0 + 300 - i * 22, 0.62 - i * 0.05, 0); });
  const z = S('g', { transform: `translate(${x1 - 90},${y0 + 60})` }, g); S('path', { d: 'M -14 100 Q -60 190 -44 250 M 14 100 Q 60 190 44 250', fill: 'none', stroke: '#e0382c', 'stroke-width': 24, 'stroke-linecap': 'round' }, z); S('path', { d: 'M -8 0 Q -38 50 -14 112 L 0 88 L 14 112 Q 38 50 8 0 Z', fill: '#8b96a8' }, z); const m = S('g', { transform: `translate(${x1 - 215},${y0 + 60})` }, g); S('rect', { x: -16, y: 50, width: 32, height: 210, rx: 14, fill: '#8b96a8' }, m); S('path', { d: 'M -46 -10 Q -62 60 0 74 Q 62 60 46 -10 L 20 -10 V 26 H -20 V -10 Z', fill: '#c9d3e0' }, m); return g; }
