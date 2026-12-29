// Nachtschicht an Silvester: Stechuhr mit Gesicht, Berliner, Sektglas, Feuerwerk, Stempelkarte, Backofen, Maibaum (seit 31.12.2026, aus ep_20261231_1130).
// Alles hängt nur von t ab; im SVG nur Ziffern/€/%. Ursprung überall = Mitte unten, wenn nichts anderes dasteht.
import { clamp, lerp, pr, eo3, mulberry32 } from '../stil3d/core/util.js';
import { S, F } from './flach.js';
import { zeig, op } from './objekte.js';
import { TR, R, P, C, n1, gesicht } from './tanken.js';

const ZI = { 'font-family': 'FF Inter Display', 'font-weight': 900, 'text-anchor': 'middle' }, TAU = Math.PI * 2;
let NR = 0;

// Stechuhr mit Gesicht, 300 breit, 440 hoch. Der Mund (0, -150) ist der Kartenschlitz. set({ x, y, s, h, m, hebel 0..1, licht 0..1, muetze, sq, dreh, blick, braue, mund, auf, lid })
export function stechuhr(p, { farbe = '#ff8a24', dunkel = '#d2640e', kappe = '#2b3a6e' } = {}) {
  const g = S('g', {}, p); const sh = S('ellipse', { cy: 4, rx: 180, ry: 17, fill: '#000', opacity: 0.32 }, g); const k = S('g', {}, g);
  const hb = S('g', {}, k); R(hb, 0, -9, 74, 18, '#cfd6e6', 9); C(hb, 78, 0, 22, '#e0301e'); C(hb, 72, -7, 7, '#fff', { opacity: 0.6 });
  R(k, -150, -26, 300, 28, kappe, 8); P(k, 'M -132 -24 V -330 A 132 118 0 0 1 132 -330 V -24 Z', farbe); P(k, 'M 84 -422 A 132 118 0 0 1 132 -330 V -24 H 84 Z', dunkel); R(k, -118, -250, 14, 170, '#fff', 7, { opacity: 0.4 });
  const L = Array.from({ length: 9 }, (_, i) => { const a = Math.PI + (i / 8) * Math.PI; return C(k, Math.cos(a) * 118, -334 + Math.sin(a) * 104, 9, '#fff3c4'); });
  C(k, 0, -346, 82, kappe); C(k, 0, -346, 70, '#fbf7ea'); for (let i = 0; i < 12; i++) R(k, -3, -346 - 65, 6, i % 3 ? 10 : 17, '#1c2433', 3, { transform: `rotate(${i * 30} 0 -346)` });
  const hz = R(k, -5, -346 - 38, 10, 44, '#1c2433', 5), mz = R(k, -4, -346 - 56, 8, 62, '#e0301e', 4); C(k, 0, -346, 8, '#1c2433');
  R(k, -104, -84, 208, 40, kappe, 10); R(k, -92, -74, 184, 11, '#0e1430', 5);
  const f = gesicht(S('g', { transform: 'translate(0,-222)' }, k), { d: 48, r: 34, my: 82, mw: 62 });
  const mu = S('g', {}, k); P(mu, 'M -92 -408 Q -60 -520 40 -510 Q 96 -500 118 -430 Q 60 -470 92 -408 Z', '#e0301e'); R(mu, -104, -424, 208, 36, '#fff', 18); C(mu, 122, -424, 24, '#fff');
  return { g, k, set({ x = 0, y = 0, s = 1, h = 0, m = 0, hebel = 0, licht = 0, t = 0, muetze = false, sq = 0, dreh = 0, ...ge } = {}) {
    TR(g, x, y, s); k.setAttribute('transform', `rotate(${n1(dreh)}) scale(${(1 + sq).toFixed(4)},${(1 - sq).toFixed(4)})`); hb.setAttribute('transform', `translate(126,-190) rotate(${n1(lerp(-42, 34, hebel))})`); zeig(mu, muetze);
    hz.setAttribute('transform', `rotate(${n1(((h % 12) + m / 60) * 30)} 0 -346)`); mz.setAttribute('transform', `rotate(${n1(m * 6)} 0 -346)`);
    L.forEach((e, i) => e.setAttribute('fill', licht > 0.02 && Math.sin(t * 16 - i * 1.4) > 0 ? '#ffd33d' : licht > 0.02 ? '#fff8dc' : '#a9581a')); f.set(ge);
  } };
}

// Berliner mit Gesicht (Puderzucker oben, Marmelade), rund 170 × 120. set({ x, y, s, rot, sq, ...Gesicht })
export function berliner(p, { gesichtAn = true, marmelade = '#d8203a' } = {}) {
  const g = S('g', {}, p), id = 'be' + NR++; const d = 'M -86 -56 Q -86 -118 0 -118 Q 86 -118 86 -56 Q 86 0 0 0 Q -86 0 -86 -56 Z'; P(S('clipPath', { id }, S('defs', {}, g)), d); P(g, d, '#c97a2e'); const c = S('g', { 'clip-path': `url(#${id})` }, g); P(c, 'M 40 -130 H 100 V 10 H 0 Q 80 -50 40 -130 Z', '#a85e1c', { opacity: 0.6 }); R(c, -100, -58, 200, 17, '#f3cf94');
  P(c, 'M -100 -76 Q -74 -66 -58 -80 Q -40 -64 -20 -78 Q 0 -62 22 -80 Q 40 -66 60 -80 Q 80 -66 100 -78 V -130 H -100 Z', '#ffffff'); S('ellipse', { cx: 58, cy: -92, rx: 14, ry: 9, fill: marmelade }, c); const f = gesichtAn ? gesicht(S('g', { transform: 'translate(-6,-52)' }, g), { d: 25, r: 17, my: 31, mw: 18, tinte: '#3a2418' }) : null;
  return { g, set({ x = 0, y = 0, s = 1, rot = 0, sq = 0, ...ge } = {}) { TR(g, x, y, s * (1 + sq), s * (1 - sq), rot); if (f) f.set(ge); } };
}

// Sektglas 62 × 124 mit Füllstand k 0..1, Perlen, Schaum ueber 0..1
export function sektglas(p, { farbe = '#ffd33d' } = {}) {
  const g = S('g', {}, p), id = 'sg' + NR++, d = 'M -26 -120 H 26 L 21 -52 Q 18 -34 0 -34 Q -18 -34 -21 -52 Z'; P(S('clipPath', { id }, S('defs', {}, g)), d); R(g, -3.5, -36, 7, 32, '#cfe0f5', 3); S('ellipse', { cy: -4, rx: 24, ry: 6, fill: '#cfe0f5' }, g); P(g, d, '#ffffff', { opacity: 0.16 }); const c = S('g', { 'clip-path': `url(#${id})` }, g), f = R(c, -40, -34, 80, 100, farbe), f2 = R(c, -40, -34, 80, 6, '#fff6cf'); const B = Array.from({ length: 6 }, (_, i) => ({ e: C(c, 0, 0, 3 + (i % 3), '#fff', { opacity: 0.8 }), x: -13 + ((i * 11) % 27), ph: i / 6 })); P(g, d, 'none', { stroke: '#dfe9f8', 'stroke-width': 4 }); const s = Array.from({ length: 5 }, (_, i) => C(g, -22 + i * 11, -122, 10, '#fff'));
  return { g, set(x, y, sc, r, k, t, ueber = 0) { TR(g, x, y, sc, sc, r); const h = 82 * k; zeig(f, k > 0.01); zeig(f2, k > 0.01); f.setAttribute('y', n1(-34 - h)); f2.setAttribute('y', n1(-34 - h)); B.forEach((b) => { const u = (t * 0.9 + b.ph) % 1; zeig(b.e, k > 0.1); b.e.setAttribute('cx', b.x); b.e.setAttribute('cy', n1(-36 - (h - 4) * u)); }); s.forEach((e, i) => { zeig(e, ueber > 0.02); if (ueber > 0.02) { e.setAttribute('r', n1((8 + 5 * Math.abs(Math.sin(i * 2 + t * 5))) * ueber)); e.setAttribute('cy', n1(-120 - 6 * ueber * Math.abs(Math.sin(t * 6 + i)))); } }); } };
}

// Feuerwerk: eine Rakete steigt und zerplatzt. update(t, t0, x, y, R) – t0 = Zeitpunkt der Explosion, von = Starthöhe
export function feuerwerk(p, { farbe = F.gelb, farbe2 = '#fff', n = 18, seed = 3 } = {}) {
  const g = S('g', {}, p), r = mulberry32(seed), sp = P(g, '', 'none', { stroke: '#ffe9b0', 'stroke-width': 7, 'stroke-linecap': 'round' }), A = Array.from({ length: n }, (_, i) => ({ e: P(g, '', 'none', { stroke: i % 3 ? farbe : farbe2, 'stroke-width': 8, 'stroke-linecap': 'round' }), c: C(g, 0, 0, 7, i % 2 ? farbe2 : farbe), a: (i / n) * TAU + 0.1 * r(), l: 0.7 + 0.3 * r() }));
  return { g, update(t, t0, x, y, RR = 150, von = 260, d = 1.15) { const u = t - t0, v = clamp((u + 0.4) / 0.4); const an = u > -0.4 && u < d; zeig(g, an); if (!an) return; zeig(sp, u < 0); if (u < 0) { const yy = lerp(y + von, y, eo3(v)); sp.setAttribute('d', `M ${n1(x)} ${n1(yy)} v ${n1(70 * (1 - v) + 14)}`); } const k = eo3(clamp(u / (d * 0.7))), o = 1 - pr(u, d * 0.55, d * 0.45), fall = 60 * Math.pow(Math.max(0, u), 2) * (RR / 150);
    A.forEach((q) => { zeig(q.e, u > 0); zeig(q.c, u > 0); if (u <= 0) return; const a1 = RR * q.l * k, a0 = a1 * lerp(0.25, 0.75, k), cx = Math.cos(q.a), sy = Math.sin(q.a); q.e.setAttribute('d', `M ${n1(x + cx * a0)} ${n1(y + sy * a0 + fall * 0.6)} L ${n1(x + cx * a1)} ${n1(y + sy * a1 + fall)}`); q.c.setAttribute('cx', n1(x + cx * a1)); q.c.setAttribute('cy', n1(y + sy * a1 + fall)); op(q.e, o); op(q.c, o * (0.5 + 0.5 * Math.sin(t * 40 + q.a * 5))); }); } };
}

// Stempelkarte 150 × 220 (Ursprung Mitte) mit Ziffer; stempel(k) drückt einen roten Kreis auf
export function stempelkarte(p, z = '31', gr = 84) { const g = S('g', {}, p); R(g, -69, -103, 150, 220, '#000', 12, { opacity: 0.28 }); R(g, -75, -110, 150, 220, '#fbf3dc', 12); P(g, 'M -75 -70 V -98 Q -75 -110 -63 -110 H 63 Q 75 -110 75 -98 V -70 Z', '#4f7df0'); const tx = S('text', { ...ZI, y: gr > 70 ? 6 : -4, 'font-size': gr, fill: F.tinte, 'letter-spacing': -3 }, g, z); for (let i = 0; i < 3; i++) { R(g, -56, 28 + i * 24, 70, 11, '#d6cbb0', 5); R(g, 28, 28 + i * 24, 28, 11, '#d6cbb0', 5); } const st = S('g', {}, g); C(st, 0, 0, 40, 'none', { stroke: '#e0301e', 'stroke-width': 10 }); P(st, 'M -18 2 L -4 16 L 20 -14', 'none', { stroke: '#e0301e', 'stroke-width': 11, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  return { g, set(x, y, s = 1, r = 0) { TR(g, x, y, s, s, r); }, zahl(v) { if (tx.textContent !== v) tx.textContent = v; }, stempel(k) { zeig(st, k > 0.01); st.setAttribute('transform', `translate(18,52) rotate(-14) scale(${n1(lerp(2.2, 1, clamp(k)) * 10) / 10})`); op(st, clamp(k * 2)); } }; }

// Backofen mit Glut im Fenster (250 × 330). glut 0..1
export function ofen(p) { const g = S('g', {}, p); R(g, -125, -330, 250, 330, '#8d98aa', 14); R(g, 70, -330, 55, 330, '#6f7b90', 14); R(g, -108, -312, 216, 44, '#39445a', 8); for (let i = 0; i < 4; i++) C(g, -78 + i * 44, -290, 12, i ? '#cfd6e6' : '#e0301e'); R(g, -100, -246, 200, 190, '#39445a', 10); const f = R(g, -84, -230, 168, 158, '#ff9a2e', 6); for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) S('ellipse', { cx: -52 + j * 52, cy: -168 + i * 76, rx: 23, ry: 15, fill: '#a8541a' }, g); for (let i = 0; i < 2; i++) R(g, -84, -154 + i * 76, 168, 6, '#39445a'); R(g, -92, -44, 184, 15, '#cfd6e6', 7); return { g, set(x, y, s = 1) { TR(g, x, y, s); }, update(t) { f.setAttribute('fill', Math.sin(t * 7) > 0 ? '#ffb347' : '#ff9a2e'); } }; }

// Maibaum mit Kranz und Bändern, 460 hoch. update(t)
export function maibaum(p) { const g = S('g', {}, p); S('ellipse', { cy: 4, rx: 60, ry: 9, fill: '#000', opacity: 0.3 }, g); for (let i = 0; i < 12; i++) P(g, `M -11 ${-i * 36} L 11 ${-i * 36 - 18} V ${-i * 36 - 36} L -11 ${-i * 36 - 18} Z`, i % 2 ? '#4f7df0' : '#ffffff'); P(g, 'M 0 -470 L 40 -400 H -40 Z M 0 -436 L 50 -360 H -50 Z', '#2f9c55'); const B = ['#e0301e', '#ffd33d', '#4f7df0', '#ff7ab0', '#2fc27b', '#fff'].map((c) => P(g, '', 'none', { stroke: c, 'stroke-width': 11, 'stroke-linecap': 'round' })); S('ellipse', { cy: -326, rx: 86, ry: 20, fill: 'none', stroke: '#2f9c55', 'stroke-width': 24 }, g); return { g, set(x, y, s = 1, r = 0) { TR(g, x, y, s, s, r); }, update(t) { B.forEach((e, i) => { const x = -80 + i * 32, w = 26 * Math.sin(t * 4 + i); e.setAttribute('d', `M ${x} -318 Q ${n1(x * 1.3 + w)} -250 ${n1(x * 1.5 - w * 0.6)} -170`); }); } }; }

// Sektflasche 74 × 240, Korken fliegt mit korken 0..1 (Ursprung Mitte unten)
export function sektflasche(p) { const g = S('g', {}, p), ko = S('g', {}, g); P(ko, 'M -13 0 H 13 L 17 -18 Q 0 -34 -17 -18 Z', '#d9a45e'); P(g, 'M -37 0 V -118 Q -36 -150 -15 -174 V -232 H 15 V -174 Q 36 -150 37 -118 V 0 Z', '#1f7a45'); P(g, 'M 16 0 V -130 Q 14 -160 4 -176 V -232 H 15 V -174 Q 36 -150 37 -118 V 0 Z', '#155a32'); P(g, 'M -17 -170 V -236 H 17 V -170 Q 0 -156 -17 -170 Z', '#ffd33d'); R(g, -37, -104, 74, 62, '#fbf3dc', 3); C(g, 0, -73, 18, '#e0301e'); return { g, set(x, y, s = 1, r = 0, k = 0) { TR(g, x, y, s, s, r); ko.setAttribute('transform', `translate(${n1(120 * k)},${n1(-232 - 900 * k + 420 * k * k)}) rotate(${n1(900 * k)})`); zeig(ko, k < 1); } }; }
