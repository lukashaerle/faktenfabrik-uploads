// Führerschein, Aktenvernichter mit Gesicht, E-Scooter, Stoppschild, Halteverbot, Vignette, Abschleppwagen, Geldkoffer, Schranke, Strafzettel (seit 02.01.2027, aus ep_20270102_1130).
// Alles hängt nur von t ab; im SVG nur Ziffern/€ (STOP ist als Pfad gezeichnet). Ursprung = Mitte unten, wenn nichts anderes dasteht.
import { clamp, lerp, mulberry32 } from '../stil3d/core/util.js';
import { S, F } from './flach.js';
import { zeig } from './objekte.js';
import { TR, R, P, C, n1, gesicht } from './tanken.js';
import { schein } from './advent.js';

const ZI = { 'font-family': 'FF Inter Display', 'font-weight': 900, 'text-anchor': 'middle' };
let NR = 0;

// Führerschein im Kartenformat (Fantasie-Karte ohne Wappen), Ursprung = Mitte, 600 × 378. jahr(z) setzt das Ausstellungsjahr. neu: true = frische Karte
export function fuehrerschein(p, { z = '2003', neu = false, haar = '#5a3420', kleid = '#1fb5a8' } = {}) {
  const g = S('g', {}, p), [a, b, c] = neu ? ['#a8f0d0', '#6fd8ae', '#2f9e78'] : ['#ffb9cc', '#f492ae', '#c2577a'];
  R(g, -292, -179, 600, 378, '#000', 34, { opacity: 0.28 }); R(g, -300, -189, 600, 378, a, 34); P(g, 'M -300 60 Q -150 -20 0 60 T 300 40 V 155 Q 300 189 266 189 H -266 Q -300 189 -300 155 Z', b, { opacity: 0.6 }); P(g, 'M -300 -155 Q -300 -189 -266 -189 H 266 Q 300 -189 300 -155 V -118 H -300 Z', c);
  R(g, -276, -176, 74, 46, '#2a4fb0', 8); for (let i = 0; i < 8; i++) C(g, -239 + 15 * Math.cos(i * 0.785), -153 + 15 * Math.sin(i * 0.785), 3.4, F.gelb); for (let i = 0; i < 3; i++) R(g, -170 + i * 120, -160, 100 - i * 14, 14, '#fff', 7, { opacity: 0.75 });
  R(g, -272, -92, 170, 220, '#fff', 14); R(g, -264, -84, 154, 204, neu ? '#d8f2ff' : '#e6d9e6', 10); P(g, 'M -250 120 Q -248 58 -187 54 Q -126 58 -124 120 Z', kleid); C(g, -187, 0, 46, '#efbf98'); P(g, 'M -234 -2 Q -242 -58 -186 -60 Q -132 -58 -140 -2 Q -146 -26 -166 -32 Q -200 -24 -226 -30 Z', haar); C(g, -203, 4, 5.5, F.tinte); C(g, -171, 4, 5.5, F.tinte); P(g, 'M -204 24 Q -187 34 -170 24', 'none', { stroke: '#8a3a30', 'stroke-width': 5, 'stroke-linecap': 'round' });
  const tx = S('text', { ...ZI, x: 92, y: 14, 'font-size': 128, fill: neu ? '#0f4a38' : '#5a1030' }, g, z); R(g, -70, 48, 320, 16, '#fff', 8, { opacity: 0.85 }); R(g, -70, 80, 250, 16, '#fff', 8, { opacity: 0.85 }); P(g, 'M -66 136 q 30 -34 50 -4 t 48 -6 t 46 4 t 60 -10', 'none', { stroke: '#2b3a6e', 'stroke-width': 8, 'stroke-linecap': 'round' });
  return { g, jahr(q) { if (tx.textContent !== q) tx.textContent = q; }, set(x, y, s = 1, r = 0, sx = 1) { TR(g, x, y, s * sx, s, r); } };
}
// Ein geschredderter Streifen (für fliegen() oder einzeln), Ursprung = Mitte
export const streifen = (i, e) => P(e, i % 2 ? 'M -7 -46 C 12 -20 -20 12 -6 46 H 8 C -6 12 26 -20 7 -46 Z' : 'M -7 -46 C -24 -18 16 16 -7 46 H 7 C 30 16 -10 -18 7 -46 Z', ['#ffb9cc', '#f492ae', '#ffffff', '#c2577a'][i % 4]);

// Aktenvernichter: Kopf mit Schlitz (Oberkante y −430), Gesicht, unten ein durchsichtiger Korb. fuell 0..1 = Streifen im Korb, an = rattert, t treibt Zittern und fallende Streifen.
export const SCHLITZ = -430;
export function schredder(p, { farbe = '#4b5877', dunkel = '#343f5a', hell = '#6a7aa0' } = {}) {
  const g = S('g', {}, p), r = mulberry32(8), id = 'sd' + NR++; S('ellipse', { cy: 2, rx: 190, ry: 15, fill: '#000', opacity: 0.32 }, g); for (const x of [-130, 130]) C(g, x, -8, 16, '#15171c');
  P(g, 'M -166 -240 H 166 L 150 -30 Q 148 -12 130 -12 H -130 Q -148 -12 -150 -30 Z', '#0d1a30'); const cp = P(S('clipPath', { id }, S('defs', {}, g)), 'M -160 -240 H 160 L 145 -32 Q 143 -18 128 -18 H -128 Q -143 -18 -145 -32 Z'); void cp;
  const q = S('g', { 'clip-path': `url(#${id})` }, g), fa = Array.from({ length: 9 }, (_, i) => { const e = S('g', {}, q); streifen(i, e); return { e, x: -120 + i * 30, v: 0.8 + 0.5 * r(), p: r() }; }), hau = S('g', {}, q); for (let i = 0; i < 46; i++) { const e = S('g', { transform: `translate(${n1(-140 + 280 * r())},${n1(-10 - 130 * r() + 60)}) rotate(${n1(360 * r())}) scale(0.9)` }, hau); streifen(i, e); }
  P(g, 'M -166 -240 H 166 L 150 -30 Q 148 -12 130 -12 H -130 Q -148 -12 -150 -30 Z', '#bfe0ff', { opacity: 0.1 }); P(g, 'M -140 -224 L -128 -50', 'none', { stroke: '#fff', 'stroke-width': 12, opacity: 0.35, 'stroke-linecap': 'round' });
  const k = S('g', {}, g), arme = [-1, 1].map((s) => { const a = P(k, '', 'none', { stroke: dunkel, 'stroke-width': 30, 'stroke-linecap': 'round' }), h = C(k, 0, 0, 24, hell); return { a, h, s }; }); R(k, -200, -430, 400, 206, farbe, 34); P(k, 'M -200 -290 H 200 V -258 Q 200 -224 166 -224 H -166 Q -200 -224 -200 -258 Z', dunkel); R(k, -200, -430, 400, 40, hell, 20); R(k, -160, -424, 320, 17, '#0a0f1a', 8); const li = C(k, 166, -368, 10, '#2fe08a');
  const f = gesicht(S('g', { transform: 'translate(0,-362)' }, k), { d: 58, r: 32, my: 50, mw: 60 }); P(k, '', 'none');
  return { g, k, set({ x, y, s = 1, sy = 1, rot = 0, t = 0, an = 0, fuell = 0.2, aL = null, aR = null, ...ge }) {
    TR(g, x, y, s, s * sy, rot); k.setAttribute('transform', `translate(${n1(5 * an * Math.sin(t * 71))},${n1(4 * an * Math.sin(t * 93))})`); li.setAttribute('fill', an > 0.05 && Math.sin(t * 30) > 0 ? '#ff4b33' : '#2fe08a'); hau.setAttribute('transform', `translate(0,${n1(lerp(170, 0, clamp(fuell)))})`);
    fa.forEach((e) => { const u = (t * e.v * 1.9 + e.p) % 1, on = an > 0.05; zeig(e.e, on); if (on) TR(e.e, e.x + 8 * Math.sin(t * 9 + e.x), -262 + 220 * u, 1, 1, 26 * Math.sin(t * 6 + e.x)); });
    arme.forEach(({ a, h, s: q2 }, i) => { const z = i ? aR : aL; zeig(a, !!z); zeig(h, !!z); if (!z) return; a.setAttribute('d', `M ${q2 * 190} -320 Q ${n1((q2 * 190 + z[0]) / 2 + q2 * 40)} ${n1((-320 + z[1]) / 2 + 40)} ${n1(z[0])} ${n1(z[1])}`); h.setAttribute('cx', n1(z[0])); h.setAttribute('cy', n1(z[1])); });
    f.set(ge); } };
}
// E-Scooter von der Seite (fährt nach rechts), Trittbrett bei y −52, Lenker bei (112, −352). Fahrer kommen in .hinten
export function roller(p, { farbe = '#2fe08a', dunkel = '#1f9e62' } = {}) {
  const g = S('g', {}, p); S('ellipse', { cy: 3, rx: 170, ry: 12, fill: '#000', opacity: 0.3 }, g); P(g, 'M 104 -30 L 122 -360', 'none', { stroke: '#2b3350', 'stroke-width': 17, 'stroke-linecap': 'round' }); const hinten = S('g', {}, g); R(g, -124, -62, 226, 22, farbe, 11); R(g, -124, -50, 226, 10, dunkel, 5); P(g, 'M 92 -50 L 112 -150', 'none', { stroke: farbe, 'stroke-width': 15, 'stroke-linecap': 'round' }); P(g, 'M 90 -362 H 150', 'none', { stroke: '#15171c', 'stroke-width': 19, 'stroke-linecap': 'round' }); C(g, 134, -326, 13, '#fff3c4');
  const w = [-116, 112].map((x) => { C(g, x, -30, 31, '#15171c'); C(g, x, -30, 15, '#c9d1d9'); const q = R(g, -2.5, -15, 5, 30, '#6a7488'); q.x0 = x; return q; }); return { g, hinten, set(x, y, s = 1, r = 0, weg = 0) { TR(g, x, y, s, s, r); w.forEach((e) => e.setAttribute('transform', `translate(${e.x0},-30) rotate(${n1((weg * 1.9) % 360)})`)); } };
}
// Schilder am Mast (420 hoch). .kopf dreht/fliegt einzeln
export function stoppschild(p, { mast = true } = {}) {
  const g = S('g', {}, p); if (mast) { S('ellipse', { cy: 2, rx: 38, ry: 7, fill: '#000', opacity: 0.3 }, g); R(g, -8, -330, 16, 332, '#8b96a8'); } const k = S('g', { transform: mast ? 'translate(0,-370)' : '' }, g), okt = (r) => 'M ' + Array.from({ length: 8 }, (_, i) => `${n1(r * Math.cos((i + 0.5) * 0.7854))} ${n1(r * Math.sin((i + 0.5) * 0.7854))}`).join(' L ') + ' Z';
  P(k, okt(112), '#fff'); P(k, okt(101), '#d8281c'); const o = { stroke: '#fff', 'stroke-width': 11, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
  P(k, 'M -49 -19 Q -53 -27 -62 -27 Q -75 -27 -75 -14 Q -75 -3 -62 0 Q -48 3 -48 14 Q -48 27 -62 27 Q -72 27 -76 18 M -36 -27 H -6 M -21 -27 V 27 M 52 27 V -27 H 64 Q 77 -27 77 -12 Q 77 2 64 2 H 52', 'none', o); S('ellipse', { cx: 23, cy: 0, rx: 14, ry: 27, fill: 'none', ...o }, k); return { g, kopf: k };
}
export function halteverbot(p, { mast = true } = {}) { const g = S('g', {}, p); if (mast) { S('ellipse', { cy: 2, rx: 38, ry: 7, fill: '#000', opacity: 0.3 }, g); R(g, -8, -330, 16, 332, '#8b96a8'); } const k = S('g', { transform: mast ? 'translate(0,-370)' : '' }, g); C(k, 0, 0, 104, '#fff'); C(k, 0, 0, 97, '#d8281c'); C(k, 0, 0, 74, '#2059c8'); P(k, 'M -56 -56 L 56 56 M 56 -56 L -56 56', 'none', { stroke: '#d8281c', 'stroke-width': 23 }); return { g, kopf: k }; }
// Klebevignette (letzte: 2026, feuerrot), Ursprung = Mitte, 120 × 150. ab(k) rollt die Ecke auf
export function vignette(p, z = '26') { const g = S('g', {}, p); P(g, 'M -60 -75 H 60 V 55 L 40 75 H -60 Z', '#fff'); P(g, 'M -51 -66 H 51 V 50 L 35 66 H -51 Z', '#ff3a1e'); P(g, 'M -51 20 L -20 -14 L 2 12 L 22 -8 L 51 26 V 50 L 35 66 H -51 Z', '#b81f0c'); S('text', { ...ZI, y: -20, 'font-size': 52, fill: '#fff' }, g, z); const e = P(g, '', '#f0d6cf'); return { g, ab(k) { zeig(e, k > 0.02); e.setAttribute('d', `M 60 ${n1(75 - 80 * k)} L ${n1(60 - 80 * k)} 75 L ${n1(60 - 66 * k)} ${n1(75 - 66 * k)} Z`); } }; }
// Strafzettel mit Betrag, Ursprung = Mitte, 130 × 170
export function strafzettel(p, z, kopf = '#e0382c') { const g = S('g', {}, p); R(g, -60, -78, 130, 170, '#000', 9, { opacity: 0.25 }); R(g, -65, -85, 130, 170, '#fffbe8', 9); R(g, -65, -85, 130, 34, kopf, 9); S('text', { ...ZI, y: 26, 'font-size': z.length > 2 ? 46 : 78, fill: F.tinte }, g, z); R(g, -44, 48, 88, 9, '#b8bfcc', 4); R(g, -44, 64, 58, 9, '#b8bfcc', 4); return g; }
// Abschleppwagen (fährt nach rechts), Ursprung = Mitte am Boden, 520 breit. Haken bei HAKEN
export const HAKEN = [-262, -150];
export function abschlepper(p) {
  const g = S('g', {}, p); S('ellipse', { cy: 5, rx: 270, ry: 15, fill: '#000', opacity: 0.3 }, g); P(g, 'M -90 -120 L -262 -262', 'none', { stroke: '#c9d1d9', 'stroke-width': 24, 'stroke-linecap': 'round' }); P(g, 'M -30 -120 L -200 -210', 'none', { stroke: '#8b96a8', 'stroke-width': 14 }); P(g, `M -262 -262 V ${HAKEN[1] - 14}`, 'none', { stroke: '#15171c', 'stroke-width': 7 }); P(g, `M -262 ${HAKEN[1] - 16} v 22 q 0 22 -22 18`, 'none', { stroke: '#15171c', 'stroke-width': 10, 'stroke-linecap': 'round' });
  R(g, -240, -128, 300, 70, '#e0a81c', 10); for (let i = 0; i < 6; i++) P(g, `M ${-232 + i * 48} -84 h 24 l -16 24 h -24 Z`, '#15171c'); P(g, 'M 48 -58 V -262 Q 48 -282 68 -282 H 160 Q 180 -282 190 -262 L 226 -174 Q 256 -168 258 -140 V -58 Z', '#ffc93a'); P(g, 'M 88 -254 H 154 L 190 -170 H 88 Z', '#1b2538'); R(g, 48, -92, 210, 34, '#e0a81c', 6); R(g, 238, -150, 22, 30, '#fff3c4', 8); const bl = R(g, 96, -306, 50, 26, '#ff8a1e', 10), gl = C(g, 121, -300, 70, '#ffb52e', { opacity: 0 });
  const w = [-150, 160].map((x) => { C(g, x, -46, 48, '#15171c'); C(g, x, -46, 23, '#c9d1d9'); const q = R(g, -4, -23, 8, 46, '#6a7488'); q.x0 = x; return q; }); return { g, set(x, y, s, t, weg = 0) { TR(g, x, y, s); const a = Math.sin(t * 14) > 0 ? 1 : 0; gl.setAttribute('opacity', (0.45 * a).toFixed(2)); bl.setAttribute('fill', a ? '#ffe28a' : '#ff8a1e'); w.forEach((e) => e.setAttribute('transform', `translate(${e.x0},-46) rotate(${n1((weg * 1.2) % 360)})`)); } };
}
// Geldkoffer, Ursprung = Mitte unten, 260 × 180. auf(k) klappt den Deckel auf, darin Scheine
export function geldkoffer(p, { farbe = '#8a5a34', dunkel = '#6a4224' } = {}) { const g = S('g', {}, p); S('ellipse', { cy: 3, rx: 150, ry: 11, fill: '#000', opacity: 0.28 }, g); const d = S('g', {}, g), bg = S('g', {}, g); for (let i = 0; i < 9; i++) { const e = schein(bg, { w: 104, h: 56 }); TR(e, -88 + (i % 5) * 44, -98 - (i > 4 ? 26 : 0) - (i % 2) * 8, 1, 1, (i % 3 - 1) * 9); }
  const v = S('g', {}, g); P(v, 'M -30 -176 V -196 Q -30 -210 -16 -210 H 16 Q 30 -210 30 -196 V -176', 'none', { stroke: dunkel, 'stroke-width': 13 }); const u = R(g, -130, -88, 260, 88, farbe, 14); void u; R(g, -130, -22, 260, 22, dunkel, 11); for (const x of [-76, 76]) R(g, x - 14, -96, 28, 34, F.gelb, 6); R(d, -130, -88, 260, 90, dunkel, 14); R(d, -118, -78, 236, 74, '#c98f4e', 10); const zu = R(v, -130, -178, 260, 100, farbe, 14); void zu;
  return { g, set(x, y, s = 1, r = 0, k = 0) { TR(g, x, y, s, s, r); zeig(v, k < 0.5); zeig(d, k >= 0.5); zeig(bg, k >= 0.5); d.setAttribute('transform', `translate(0,-84) scale(1,${(0.2 + 1.1 * clamp(k * 2 - 1)).toFixed(3)})`); bg.setAttribute('transform', `translate(0,${n1(60 * (1 - clamp(k * 2 - 1)))})`); } }; }
// Schranke, Ursprung = Fuß des Pfostens, Baum zeigt nach links. zu(k): 1 = waagerecht
export function schranke(p, L = 420) { const g = S('g', {}, p); S('ellipse', { cy: 3, rx: 60, ry: 9, fill: '#000', opacity: 0.3 }, g); const b = S('g', {}, g); R(b, -L, -14, L + 60, 28, '#fff', 14); for (let i = 0; i < L / 60; i++) P(b, `M ${-L + 16 + i * 60} -14 h 30 l -12 28 h -30 Z`, '#e0382c'); R(b, 34, -30, 52, 60, '#5a6478', 8); R(g, -26, -190, 52, 192, '#e9edf2', 8); R(g, 4, -190, 22, 192, '#b9c2cf', 6); C(g, 0, -160, 17, '#e0382c'); return { g, zu(k) { b.setAttribute('transform', `translate(0,-160) rotate(${n1(78 * (1 - k))})`); } }; }
// Autoschlüssel, Ursprung = Mitte
export function schluessel(p) { const g = S('g', {}, p); C(g, 0, -58, 26, 'none', { stroke: '#c9d1d9', 'stroke-width': 9 }); R(g, -30, -36, 60, 82, '#1c2230', 18); C(g, 0, -10, 10, '#2fe08a'); C(g, 0, 20, 10, '#ff5a40'); P(g, 'M -9 44 H 9 V 110 L 0 122 L -9 110 Z', '#dfe6f0'); return g; }
