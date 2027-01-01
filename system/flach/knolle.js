// Strafzettel mit Gesicht („Knolle“), Parkuhr, Parkautomat, Garagenhaus, Ladesäule, Rollstuhl-Schild, Löschwagen, Feuerwehrtor, Bäckerei, Brötchen/Toast, Rollator (seit 03.01.2027, aus ep_20270103_1130).
// Alles hängt nur von t ab; im SVG nur Ziffern, € und P. Ursprung = Mitte unten, wenn nichts anderes dasteht.
import { clamp, lerp } from '../stil3d/core/util.js';
import { S, F } from './flach.js';
import { zeig } from './objekte.js';
import { TR, R, P, C, n1, gesicht } from './tanken.js';
import { figur } from './streit.js';

const ZI = { 'font-family': 'FF Inter Display', 'font-weight': 900, 'text-anchor': 'middle' };
const txt = (e, z) => { if (e.textContent !== z) e.textContent = z; };
let NR = 0;

// Strafzettel mit Gesicht, Armen und Beinen, 220 breit, 320 hoch. z = Zahl auf dem Bauch (fällt `null` weg, bleibt der Bauch leer)
export function knolle(p, { kopf = '#e0382c', dunkel = '#a8231a', papier = '#fffbe8', beine = true } = {}) {
  const g = S('g', {}, p), sh = S('ellipse', { cy: 2, rx: 96, ry: 11, fill: '#000', opacity: 0.3 }, g); const B = [-1, 1].map((s) => { const b = S('g', {}, g); P(b, 'M 0 0 V 46', 'none', { stroke: dunkel, 'stroke-width': 17, 'stroke-linecap': 'round' }); S('ellipse', { cx: 9 * s, cy: 50, rx: 25, ry: 13, fill: '#1c2433' }, b); b.s = s; zeig(b, beine); return b; }); zeig(sh, beine);
  const k = S('g', {}, g), A = [-1, 1].map((s) => ({ s, a: P(k, '', 'none', { stroke: dunkel, 'stroke-width': 19, 'stroke-linecap': 'round' }), h: C(k, 0, 0, 20, kopf) })); const Z = (dx, dy) => `M ${-110 + dx} ${-320 + dy} H ${110 + dx} V ${-52 + dy} ` + Array.from({ length: 5 }, (_, i) => `L ${88 - i * 44 + dx} ${-34 + dy} L ${66 - i * 44 + dx} ${-52 + dy}`).join(' ') + ' Z';
  P(k, Z(9, 7), '#000', { opacity: 0.24 }); P(k, Z(0, 0), papier); P(k, 'M -110 -320 H 110 V -176 H -110 Z', kopf); P(k, 'M 64 -320 H 110 V -176 H 64 Z', dunkel, { opacity: 0.45 }); P(k, 'M 64 -176 H 110 V -52 L 88 -34 L 66 -52 Z', '#000', { opacity: 0.06 }); for (const x of [-60, 60]) R(k, x - 7, -338, 14, 34, '#c3ccda', 7);
  const f = gesicht(S('g', { transform: 'translate(-6,-262)' }, k), { d: 42, r: 29, my: 50, mw: 40 }), n = S('text', { ...ZI, y: -78, 'font-size': 88, fill: F.tinte }, k, '');
  return { g, k, zahl: n, set({ x = 0, y = 0, s = 1, sy = 1, sx = 1, rot = 0, t = 0, z = '', gang = 0, aL = [-146, -150], aR = [146, -150], ...ge }) {
    TR(g, x, y, s * sx, s * sy, rot); B.forEach((b) => b.setAttribute('transform', `translate(${46 * b.s},-58) rotate(${n1(30 * gang * Math.sin(t * 19 + (b.s > 0 ? 3.14 : 0)))})`)); k.setAttribute('transform', `translate(0,${n1(-9 * gang * Math.abs(Math.sin(t * 19)))})`); txt(n, z); n.setAttribute('font-size', z.length > 3 ? 74 : z.length > 2 ? 90 : 100);
    A.forEach(({ s: q, a, h }) => { const [u, v] = q < 0 ? aL : aR; a.setAttribute('d', `M ${104 * q} -168 Q ${n1((104 * q + u) / 2 + 20 * q)} ${n1((v - 168) / 2 + 26)} ${n1(u)} ${n1(v)}`); h.setAttribute('cx', n1(u)); h.setAttribute('cy', n1(v)); }); f.set(ge); } };
}
// Parkuhr: schläft grau, wacht rot auf und zeigt die Zahl. Ursprung = Mitte des Kopfs, Stange geht nach unten (L lang)
export function parkuhr(p, z, L = 110) {
  const g = S('g', {}, p); R(g, -6, 30, 12, L, '#8b96a8'); const a = S('g', {}, g), b = S('g', {}, g); for (const [q, f, d] of [[a, '#5a6790', '#434e72'], [b, '#ff4b33', '#b8281a']]) { P(q, 'M -42 34 V -8 Q -42 -52 0 -52 Q 42 -52 42 -8 V 34 Q 42 44 32 44 H -32 Q -42 44 -42 34 Z', f); P(q, 'M 20 -44 Q 42 -34 42 -8 V 34 Q 42 44 32 44 H 20 Z', d, { opacity: 0.6 }); }
  P(a, 'M -26 -6 Q -16 4 -6 -6 M 6 -6 Q 16 4 26 -6', 'none', { stroke: '#dfe6f0', 'stroke-width': 6, 'stroke-linecap': 'round' }); R(a, -10, 18, 20, 6, '#dfe6f0', 3); R(b, -35, -26, 70, 52, '#fffbe8', 10); S('text', { ...ZI, y: z.length > 2 ? 13 : 16, 'font-size': z.length > 2 ? 36 : 46, fill: F.tinte }, b, z); return { g, a, b };
}
// Parkscheinautomat mit Gesicht, 130 × 330
export function automat(p) {
  const g = S('g', {}, p); S('ellipse', { cy: 2, rx: 80, ry: 10, fill: '#000', opacity: 0.3 }, g); const k = S('g', {}, g); R(k, -62, -262, 124, 262, '#3f6fe0', 16); R(k, 30, -262, 32, 262, '#2a4fb0', 16); R(k, -44, -344, 88, 88, '#e9edf2', 14); R(k, -38, -338, 76, 76, '#2059c8', 10); S('text', { ...ZI, y: -276, 'font-size': 66, fill: '#fff' }, k, 'P'); R(k, -44, -96, 88, 15, '#101a38', 7); R(k, -44, -62, 50, 36, '#101a38', 8);
  const f = gesicht(S('g', { transform: 'translate(-4,-196)' }, k), { d: 27, r: 20, my: 42, mw: 26 }); return { g, set({ x, y, s = 1, sq = 1, rot = 0, ...ge }) { TR(g, x, y, s, s); k.setAttribute('transform', `rotate(${n1(rot)}) scale(${(2 - sq).toFixed(3)},${sq.toFixed(3)})`); f.set(ge); } };
}
// Haus mit Garage: Tor 330 × 270 mit Mitte bei x 0, Haus links daneben. auf(k) fährt das Tor hoch, .hinten = Platz im Tor (beschnitten)
export function garagenhaus(p, { wand = '#f0b45a', wand2 = '#d8953a', dach = '#a8432e', tor = '#e9edf2', tuer = '#2f7a9c', licht = '#ffe08a' } = {}) {
  const g = S('g', {}, p), id = 'gh' + NR++; R(g, -620, -330, 420, 332, wand); P(g, 'M -660 -318 L -410 -500 L -160 -318 Z', dach); R(g, -200, -318, 400, 320, wand2); R(g, -216, -336, 432, 30, dach, 8); R(g, -560, -270, 110, 110, '#fff', 6); R(g, -552, -262, 94, 94, licht); R(g, -509, -262, 8, 94, '#fff'); R(g, -380, -190, 96, 192, tuer, 8); C(g, -304, -92, 7, F.gelb);
  R(g, -165, -270, 330, 272, '#1c2338'); const cp = S('clipPath', { id }, S('defs', {}, g)); R(cp, -165, -270, 330, 290, '#000'); const q = S('g', { 'clip-path': `url(#${id})` }, g), hinten = S('g', {}, q), to = S('g', {}, q); R(to, -165, -270, 330, 272, tor); for (let i = 1; i < 6; i++) R(to, -165, -270 + i * 45, 330, 6, '#b9c2cf'); R(to, -22, -44, 44, 12, '#6a7488', 6);
  return { g, hinten, auf(k) { to.setAttribute('transform', `translate(0,${n1(-262 * k)})`); } };
}
// Ladesäule mit Gesicht, Blitz und Kabel, 120 × 320
export function ladesaeule(p) {
  const g = S('g', {}, p); S('ellipse', { cy: 2, rx: 84, ry: 10, fill: '#000', opacity: 0.3 }, g); const k = S('g', {}, g); P(k, 'M 54 -190 Q 120 -170 104 -80 Q 92 -10 66 -46', 'none', { stroke: '#1c2433', 'stroke-width': 12, 'stroke-linecap': 'round' }); R(k, -58, -320, 116, 320, '#f2f6fb', 22); R(k, 26, -320, 32, 320, '#c9d4e2', 20); R(k, -58, -96, 116, 96, '#2fc27b', 14); P(k, 'M 8 -88 L -22 -42 H -2 L -10 -10 L 22 -56 H 2 Z', '#fff'); const li = R(k, -34, -308, 68, 12, '#2fe08a', 6);
  const f = gesicht(S('g', { transform: 'translate(-4,-240)' }, k), { d: 27, r: 21, my: 46, mw: 28 }); return { g, set({ x, y, s = 1, rot = 0, alarm = 0, ...ge }) { TR(g, x, y, s, s, rot); li.setAttribute('fill', alarm ? '#ff4b33' : '#2fe08a'); f.set(ge); } };
}
// Schild mit Rollstuhl-Zeichen am Mast (440 hoch). .kopf bewegt sich einzeln (Ursprung Mitte)
export function rollischild(p) {
  const g = S('g', {}, p); S('ellipse', { cy: 2, rx: 40, ry: 7, fill: '#000', opacity: 0.3 }, g); R(g, -8, -330, 16, 332, '#8b96a8'); const k = S('g', { transform: 'translate(0,-370)' }, g); R(k, -84, -84, 168, 168, '#fff', 18); R(k, -76, -76, 152, 152, '#2059c8', 13); const o = { stroke: '#fff', 'stroke-width': 13, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
  C(k, -12, -50, 13, '#fff'); P(k, 'M -10 -26 V 12 H 26 L 40 46 H 52 M -8 -8 H 24', 'none', o); P(k, 'M -26 -6 A 34 34 0 1 0 24 36', 'none', o); return { g, kopf: k };
}
// Löschwagen (fährt nach rechts), 680 lang, 330 hoch. Fahrer in .fig
export function loeschwagen(p, person = {}) {
  const g = S('g', {}, p); S('ellipse', { cy: 6, rx: 350, ry: 19, fill: '#000', opacity: 0.3 }, g); const k = S('g', {}, g); R(k, -340, -270, 460, 222, '#e0281c', 14); R(k, -340, -120, 460, 24, '#fff'); R(k, -340, -84, 680, 36, '#a81a12', 10); for (let i = 0; i < 3; i++) { R(k, -316 + i * 142, -246, 122, 108, '#c9d4e2', 8); for (let j = 0; j < 4; j++) R(k, -316 + i * 142, -222 + j * 24, 122, 5, '#96a3b8'); }
  R(k, -330, -306, 420, 12, '#dfe6f0', 5); R(k, -330, -282, 420, 10, '#dfe6f0', 5); for (let i = 0; i < 11; i++) R(k, -322 + i * 39, -304, 9, 26, '#dfe6f0'); P(k, 'M 130 -48 V -262 Q 130 -286 154 -286 H 276 Q 298 -286 308 -262 L 340 -160 V -48 Z', '#e0281c'); R(k, 130, -120, 210, 24, '#fff'); const GL = 'M 152 -262 H 268 Q 282 -262 288 -248 L 314 -164 H 152 Z', id = 'lw' + NR++; P(k, GL, '#1b2538'); P(S('clipPath', { id }, S('defs', {}, g)), GL); const fig = figur(S('g', { 'clip-path': `url(#${id})` }, k), person); R(k, 322, -150, 24, 34, '#fff3c4', 9);
  const BL = [196, 250].map((x) => ({ h: C(k, x, -300, 92, '#3f8bff', { opacity: 0 }), b: P(k, `M ${x - 24} -286 V -302 Q ${x - 24} -322 ${x} -322 Q ${x + 24} -322 ${x + 24} -302 V -286 Z`, '#1f56c8') })); const w = [-220, -96, 226].map((x) => { C(g, x, -50, 54, '#15171c'); C(g, x, -50, 27, '#c9d1d9'); const q = R(g, -4, -27, 8, 54, '#6a7488'); q.x0 = x; return q; });
  return { g, fig, set({ x, y, s = 1, weg = null, nick = 0, t = 0, blau = 1, f = {} }) { TR(g, x, y, s); k.setAttribute('transform', `rotate(${nick.toFixed(2)} 0 -60)`); const a = (((weg == null ? x / s : weg) / 54) * 57.3) % 360; w.forEach((e) => e.setAttribute('transform', `translate(${e.x0},-50) rotate(${n1(a)})`)); BL.forEach(({ h, b }, i) => { const on = blau && Math.sin(t * 17 + i * 3.14) > 0; h.setAttribute('opacity', on ? '0.45' : '0'); b.setAttribute('fill', on ? '#bfe0ff' : '#1f56c8'); }); fig.set({ x: 214, y: 36, s: 0.44, beine: false, dreh: 0.5, blick: [0.8, 0], ...f }); } };
}
// Feuerwehrhelm auf einen figur()-Kopf, Kochmütze ebenso
export function loeschhelm(fig) { const k = S('g', {}, fig.kopf); P(k, 'M -110 -636 Q -116 -770 0 -774 Q 116 -770 110 -636 Z', '#f2c21a'); P(k, 'M -14 -774 H 14 V -640 H -14 Z', '#fff4b8'); P(k, 'M -128 -634 Q 0 -684 128 -634 Q 128 -612 104 -616 Q 0 -652 -104 -616 Q -128 -612 -128 -634 Z', '#d09a0c'); return k; }
export function baeckermuetze(fig) { const k = S('g', {}, fig.kopf); for (const [x, y, r] of [[-62, -742, 50], [0, -768, 62], [62, -742, 50]]) C(k, x, y, r, '#fff'); R(k, -88, -728, 176, 76, '#fff', 10); R(k, -88, -672, 176, 20, '#d9e2ee', 8); return k; }
// Feuerwehrzufahrt: Halle mit rotem Tor (360 breit), davor Sperrfläche, daneben ein Flammen-Schild
export function feuerwehrtor(p) {
  const g = S('g', {}, p); R(g, -260, -400, 520, 402, '#b9c2cf'); R(g, -280, -420, 560, 40, '#8b96a8', 8); R(g, -180, -320, 360, 322, '#e0281c'); for (let i = 1; i < 6; i++) R(g, -180, -320 + i * 54, 360, 7, '#a81a12'); for (let i = 0; i < 4; i++) R(g, -160 + i * 84, -256, 66, 40, '#ffd98a', 6);
  const s = S('g', { transform: 'translate(226,-210)' }, g); R(s, -6, 40, 12, 172, '#6a7488'); R(s, -56, -62, 112, 112, '#e0281c', 12); R(s, -47, -53, 94, 94, '#fff', 8); P(s, 'M 0 -46 C 8 -22 34 -8 26 18 C 20 36 -20 36 -26 18 C -32 2 -16 -6 -14 -22 C -6 -16 -2 -30 0 -46 Z', '#ff4b1f'); P(s, 'M 0 -10 C 6 2 14 8 10 18 C 6 28 -8 28 -11 18 C -14 8 -4 4 0 -10 Z', F.gelb); return { g, schild: s };
}
// Bäckerei mit Markise und Brezel, 560 breit, 430 hoch. Schaufenster rechts (−10…230), Tür links
export function baeckerei(p) {
  const g = S('g', {}, p); R(g, 130, -520, 62, 110, '#8a4a34', 4); R(g, 122, -532, 78, 22, '#f5f2e9', 6); R(g, -270, -430, 540, 432, '#f7d9a0'); R(g, 180, -430, 90, 432, '#000', 0, { opacity: 0.08 }); R(g, -286, -446, 572, 34, '#a8562a', 8); R(g, -220, -250, 150, 252, '#8a4a22', 8); R(g, -204, -234, 118, 140, '#ffe7b0', 6); C(g, -88, -70, 8, F.gelb); R(g, -32, -250, 270, 176, '#8a4a22', 8); const innen = R(g, -20, -238, 246, 152, '#ffe7b0', 4);
  for (let i = 0; i < 5; i++) { const q = S('g', { transform: `translate(${8 + i * 48},-94) scale(0.34)` }, g); broetchen(q); } for (let i = 0; i < 9; i++) P(g, `M ${-270 + i * 60} -326 h 60 v 46 q -30 26 -60 0 Z`, i % 2 ? '#fff' : '#e0603a'); P(g, 'M -270 -326 L -246 -362 H 246 L 270 -326 Z', '#c44a28');
  const b = S('g', { transform: 'translate(-60,-392) scale(0.62)' }, g); P(b, 'M -8 34 C -70 10 -96 -46 -52 -54 C -14 -58 0 -10 34 24 M 8 34 C 70 10 96 -46 52 -54 C 14 -58 0 -10 -34 24 M -60 10 Q 0 62 60 10', 'none', { stroke: '#b8702a', 'stroke-width': 17, 'stroke-linecap': 'round' }); return { g, innen };
}
// Brötchen (Ursprung Mitte, 130 breit) und Toast (1 = schwarz)
export function broetchen(p) { const g = S('g', {}, p); S('ellipse', { cy: 6, rx: 66, ry: 40, fill: '#b87430' }, g); S('ellipse', { rx: 66, ry: 38, fill: '#e0a050' }, g); P(g, 'M -46 -10 Q 0 -34 46 -10 Q 0 -6 -46 -10 Z', '#f7d9a0'); return g; }
export function toast(p, k = 1) { const g = S('g', {}, p); P(g, 'M -46 52 V -14 Q -66 -22 -60 -44 Q -52 -60 0 -60 Q 52 -60 60 -44 Q 66 -22 46 -14 V 52 Z', k ? '#1a120e' : '#b87430'); P(g, 'M -36 42 V -18 Q -50 -26 -46 -40 Q -38 -50 0 -50 Q 38 -50 46 -40 Q 50 -26 36 -18 V 42 Z', k ? '#3a2820' : '#f0c27a'); if (k) P(g, 'M -18 -24 l 12 14 M -6 -24 l -12 14 M 8 -24 l 12 14 M 20 -24 l -12 14 M -16 20 Q 2 4 20 20', 'none', { stroke: '#e9a070', 'stroke-width': 6, 'stroke-linecap': 'round' }); return g; }
// Rollator von der Seite, 130 × 200, Griffe bei (−50, −205)
export function rollator(p) { const g = S('g', {}, p); S('ellipse', { cy: 2, rx: 84, ry: 8, fill: '#000', opacity: 0.28 }, g); P(g, 'M -56 -22 L -20 -205 H -56 M 56 -22 L -12 -165 M -46 -76 H 30', 'none', { stroke: '#c9d1d9', 'stroke-width': 13, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); R(g, -34, -120, 74, 48, '#ff5a8a', 8); for (const x of [-56, 56]) { C(g, x, -20, 20, '#15171c'); C(g, x, -20, 8, '#c9d1d9'); } return g; }
// Denkblase, Ursprung = Spitze unten links
export function denkblase(p) { const g = S('g', {}, p); C(g, 8, -8, 9, '#fff'); C(g, 30, -36, 15, '#fff'); for (const [x, y, r] of [[80, -96, 52], [140, -120, 62], [206, -100, 54], [150, -70, 52], [96, -66, 40], [200, -72, 42]]) C(g, x, y, r, '#fff'); const i = S('g', { transform: 'translate(144,-94)' }, g); return { g, innen: i }; }
