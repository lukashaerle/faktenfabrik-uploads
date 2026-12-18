// Advent, Feuer und Versicherung für STIL FLACH (seit 19.12.2026, aus ep_20261219_1130). Alles hängt nur von t ab; im SVG nur Ziffern/€.
import { clamp, lerp, pr, eo3, mulberry32 } from '../stil3d/core/util.js';
import { S, F } from './flach.js';
import { tf, op, zeig } from './objekte.js';

const ZI = { 'font-family': 'FF Inter Display', 'font-weight': 900, 'text-anchor': 'middle' };
const FL = 'M0 6 C-26 -4 -24 -38 0 -84 C24 -38 26 -4 0 6 Z';

// Kerzenflamme, Ursprung = Docht. set(t, x, y, k, wind)
export function flamme(p, ph = 0) {
  const g = S('g', {}, p), gl = S('circle', { cy: -34, r: 92, fill: '#ffb53c', opacity: 0.16 }, g), g2 = S('circle', { cy: -34, r: 56, fill: '#ffd98a', opacity: 0.2 }, g), f = S('g', {}, g);
  S('path', { d: FL, fill: '#ff8a24' }, f); S('path', { d: FL, fill: '#ffd33d', transform: 'scale(0.72)' }, f); S('path', { d: FL, fill: '#fff6d0', transform: 'scale(0.4)' }, f);
  return { g, set(t, x, y, k = 1, wind = 0) { zeig(g, k > 0.01); if (k <= 0.01) return; g.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${k.toFixed(3)})`);
    gl.setAttribute('r', (92 + 8 * Math.sin(t * 7 + ph)).toFixed(1)); g2.setAttribute('r', (56 + 5 * Math.sin(t * 9 + ph * 2)).toFixed(1));
    f.setAttribute('transform', `skewX(${(-wind + 4 * Math.sin(t * 5.3 + ph)).toFixed(2)}) scale(${(1 + 0.05 * Math.sin(t * 11 + ph)).toFixed(3)},${(1 + 0.1 * Math.sin(t * 8.1 + ph * 1.7)).toFixed(3)})`); } };
}
// Adventskranz mit vier Kerzen, Ursprung = Mitte der Standfläche, ca. 600 breit. update(t, an[4], wind, hoehe[4]); docht(i, h)
export function kranz(p, { seed = 12, kerze = ['#e0382c', '#b3261c'] } = {}) {
  const g = S('g', {}, p), r = mulberry32(seed); S('ellipse', { cx: 6, cy: 4, rx: 300, ry: 34, fill: '#000', opacity: 0.3 }, g);
  const GR = ['#1f6b3c', '#2c8a4f', '#175230', '#3aa35f'];
  const zweig = (q, x, y, w, l) => { let d = ''; for (let i = -3; i <= 3; i++) { const a = ((w + i * 17) * Math.PI) / 180, k = l * (1 - 0.09 * Math.abs(i)); d += `M${x.toFixed(1)} ${y.toFixed(1)} l${(Math.sin(a) * k).toFixed(1)} ${(-Math.cos(a) * k).toFixed(1)} `; } S('path', { d, stroke: GR[Math.floor(r() * 4)], 'stroke-width': 9, 'stroke-linecap': 'round', fill: 'none' }, q); };
  const bogen = (a0, a1, n, dunkel) => { const q = S('g', {}, g); S('path', { d: `M${(Math.cos(a0) * 225).toFixed(1)} ${(-48 + Math.sin(a0) * 40).toFixed(1)} A225 40 0 0 1 ${(Math.cos(a1) * 225).toFixed(1)} ${(-48 + Math.sin(a1) * 40).toFixed(1)}`, fill: 'none', stroke: dunkel ? '#123f26' : '#175230', 'stroke-width': 74, 'stroke-linecap': 'round' }, q);
    for (let i = 0; i < n; i++) { const a = lerp(a0, a1, (i + 0.5) / n) + (r() - 0.5) * 0.1, x = Math.cos(a) * 228 + (r() - 0.5) * 30, y = -48 + Math.sin(a) * 40 + (r() - 0.5) * 44; zweig(q, x, y, Math.cos(a) * 70 + (r() - 0.5) * 120, 34 + 18 * r()); } return q; };
  bogen(Math.PI, 2 * Math.PI, 26, true);
  const K = [[-78, -74, 168], [88, -76, 186], [-170, -36, 176], [176, -38, 158]], KE = [];
  const kz = ([x, y, h], i) => { const q = S('g', { transform: `translate(${x},${y})` }, g), b = S('rect', { x: -33, width: 66, rx: 10, fill: kerze[0] }, q), c = S('rect', { x: 8, width: 25, rx: 10, fill: kerze[1] }, q), gl = S('rect', { x: -23, width: 9, rx: 4, fill: '#fff', opacity: 0.4 }, q), w = S('path', { d: 'M-33 10 Q-33 -8 0 -8 Q33 -8 33 10 Q26 30 18 12 Q8 4 0 20 Q-10 34 -18 12 Q-26 8 -33 10 Z', fill: '#ff8371' }, q), d = S('rect', { x: -3, width: 6, height: 20, rx: 3, fill: '#2a1a12' }, q);
    KE[i] = { x, y, h, set(k) { const H = h * k; b.setAttribute('y', -H); b.setAttribute('height', H + 12); c.setAttribute('y', -H); c.setAttribute('height', H + 12); gl.setAttribute('y', -H + 26); gl.setAttribute('height', Math.max(4, H * 0.5)); w.setAttribute('transform', `translate(0,${(-H + 2).toFixed(1)})`); d.setAttribute('y', (-H - 22).toFixed(1)); } }; };
  kz(K[0], 0); kz(K[1], 1); bogen(Math.PI * 0.97, Math.PI * 0.55, 9, false); kz(K[2], 2); kz(K[3], 3);
  bogen(Math.PI, 0, 40, false);
  for (const [x, y, q, f] of [[-236, -44, 22, '#ffd33d'], [-92, -16, 25, '#e0382c'], [10, -6, 22, '#ffd33d'], [104, -18, 25, '#e0382c'], [244, -42, 21, '#ffd33d']]) { S('circle', { cx: x, cy: y, r: q, fill: f }, g); S('circle', { cx: x + q * 0.2, cy: y + q * 0.2, r: q * 0.78, fill: '#000', opacity: 0.1 }, g); S('circle', { cx: x - q * 0.32, cy: y - q * 0.34, r: q * 0.26, fill: '#fff', opacity: 0.85 }, g); }
  const FF = [0, 1, 2, 3].map((i) => flamme(g, i * 1.9));
  return { g, K: KE, set: (x, y, s = 1, w = 0) => tf(g, x, y, s, w), docht: (i, h = 1) => [KE[i].x, KE[i].y - KE[i].h * h - 20],
    update(t, an = [1, 1, 1, 1], wind = 0, h = [1, 1, 1, 1]) { KE.forEach((k, i) => { k.set(h[i]); FF[i].set(t, k.x, k.y - k.h * h[i] - 20, an[i], wind); }); } };
}
// Geldschein (Fantasie), Ursprung = Mitte. z = Ziffer oder €
export function schein(p, { w = 220, h = 112, farbe = '#4fae7a', dunkel = '#2c7a52', hell = '#d9f2e2', z = '€' } = {}) {
  const g = S('g', {}, p); S('rect', { x: -w / 2 + 5, y: -h / 2 + 7, width: w, height: h, rx: h * 0.09, fill: '#000', opacity: 0.22 }, g); S('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: h * 0.09, fill: farbe }, g);
  S('rect', { x: -w / 2 + h * 0.09, y: -h / 2 + h * 0.09, width: w - h * 0.18, height: h * 0.82, rx: h * 0.05, fill: 'none', stroke: hell, 'stroke-width': h * 0.035 }, g);
  S('ellipse', { rx: h * 0.31, ry: h * 0.33, fill: hell }, g); S('text', { ...ZI, y: h * 0.15, 'font-size': h * (z.length > 1 ? 0.27 : 0.44), fill: dunkel }, g, z);
  for (const s of [-1, 1]) { S('rect', { x: s * w * 0.34 - h * 0.12, y: -h * 0.23, width: h * 0.24, height: h * 0.07, rx: 3, fill: hell, opacity: 0.8 }, g); S('rect', { x: s * w * 0.34 - h * 0.12, y: h * 0.15, width: h * 0.24, height: h * 0.07, rx: 3, fill: hell, opacity: 0.8 }, g); } return g;
}
// Tür mit Rahmen, Ursprung = Mitte Unterkante, 250 × 570, Angel rechts. auf(k): 0 zu, 1 offen. innen = Gruppe dahinter; vorn = Türblatt
export function tuer(p, { farbe = '#c97a3a', dunkel = '#9c5a26', rahmen = '#f5f2e9', licht = '#ffdf9a', herz = false } = {}) {
  const g = S('g', {}, p); S('rect', { x: -140, y: -590, width: 280, height: 590, rx: 10, fill: rahmen }, g); S('rect', { x: -120, y: -568, width: 240, height: 568, fill: licht }, g); const innen = S('g', {}, g), blatt = S('g', {}, g);
  S('rect', { x: -240, y: -568, width: 240, height: 568, rx: 4, fill: farbe }, blatt); if (herz) S('path', { d: 'M0 34 C-60 -8 -34 -52 0 -22 C34 -52 60 -8 0 34 Z', fill: licht, transform: 'translate(-120,-420) scale(1.25)' }, blatt); else { S('rect', { x: -206, y: -530, width: 172, height: 220, rx: 8, fill: dunkel }, blatt); }
  S('rect', { x: -206, y: -270, width: 172, height: 220, rx: 8, fill: dunkel }, blatt); S('circle', { cx: -212, cy: -290, r: 13, fill: F.gelb }, blatt);
  return { g, innen, blatt, auf(k) { blatt.setAttribute('transform', `translate(120,0) skewY(${(-9 * k).toFixed(2)}) scale(${lerp(1, 0.2, k).toFixed(3)},1)`); } };
}
// Richterhammer, Ursprung = Griffende; Kopf links. Drehen mit tf(g, x, y, s, Grad) – positiv = angehoben
export function hammer(p) { const g = S('g', {}, p); S('rect', { x: -380, y: -17, width: 400, height: 34, rx: 17, fill: '#8a4a1c' }, g); S('rect', { x: -380, y: -12, width: 380, height: 9, rx: 4, fill: '#c97a3a' }, g); S('rect', { x: -470, y: -120, width: 150, height: 240, rx: 22, fill: '#a35a25' }, g); S('rect', { x: -470, y: -120, width: 56, height: 240, rx: 22, fill: '#c97a3a' }, g); for (const y of [-96, 66]) S('rect', { x: -480, y, width: 170, height: 30, rx: 10, fill: F.gelb }, g); return g; }
// Tresor mit Münzstapeln, Ursprung = Mitte, 560 × 520. zu(k): 0 offen, 1 zu; rad(Grad)
export function tresor(p) {
  const g = S('g', {}, p); for (const x of [-210, 210]) S('rect', { x: x - 34, y: 250, width: 68, height: 40, rx: 8, fill: '#1c2230' }, g); S('rect', { x: -280, y: -260, width: 560, height: 520, rx: 34, fill: '#5d6f8c' }, g); S('path', { d: 'M100 -260 L246 -260 Q280 -260 280 -226 L280 226 Q280 260 246 260 L100 260 Z', fill: '#000', opacity: 0.14 }, g); S('rect', { x: -226, y: -206, width: 452, height: 412, rx: 16, fill: '#141a26' }, g); S('rect', { x: -226, y: -8, width: 452, height: 14, fill: '#3a4760' }, g);
  const st = (x, y, n) => { for (let i = 0; i < n; i++) { S('rect', { x: x - 44, y: y - 20 - i * 19, width: 88, height: 18, rx: 8, fill: i % 2 ? '#f2c94c' : '#ffdf7a' }, g); } }; [[-160, 206, 8], [-58, 206, 5], [46, 206, 9], [150, 206, 6], [-150, -8, 6], [-40, -8, 8], [140, -8, 7]].forEach((q) => st(...q));
  const d = S('g', {}, g); S('rect', { x: 0, y: -214, width: 468, height: 428, rx: 18, fill: '#8fa3c2' }, d); S('rect', { x: 26, y: -188, width: 416, height: 376, rx: 12, fill: '#768bac' }, d); const rd = S('g', {}, d); S('circle', { r: 92, fill: '#dfe6f0' }, rd); S('circle', { r: 66, fill: '#5d6f8c' }, rd); for (let i = 0; i < 4; i++) S('rect', { x: -9, y: -122, width: 18, height: 66, rx: 9, fill: '#dfe6f0', transform: `rotate(${i * 90})` }, rd); S('circle', { r: 24, fill: F.gelb }, rd);
  return { g, zu(k) { d.setAttribute('transform', `translate(-234,0) skewY(${(10 * (1 - k)).toFixed(2)}) scale(${lerp(-0.34, 1, k).toFixed(3)},1)`); }, rad(a) { rd.setAttribute('transform', `translate(234,0) rotate(${a.toFixed(1)})`); } };
}
// Messuhr grün–gelb–rot, Ursprung = Nabe, Radius R. zeiger(-1..1)
export function messuhr(p, R = 320) {
  const g = S('g', {}, p), P = (a, r) => `${(Math.sin(a) * r).toFixed(1)} ${(-Math.cos(a) * r).toFixed(1)}`, bo = (a, b, c, w) => S('path', { d: `M${P(a, R)} A${R} ${R} 0 0 1 ${P(b, R)}`, fill: 'none', stroke: c, 'stroke-width': w }, g);
  S('path', { d: `M${P(-1.57, R + 62)} A${R + 62} ${R + 62} 0 0 1 ${P(1.57, R + 62)} L${R + 62} 46 Q${R + 62} 70 ${R + 38} 70 L${-R - 38} 70 Q${-R - 62} 70 ${-R - 62} 46 Z`, fill: '#f5f2e9' }, g); bo(-1.5, -0.5, F.gruen, 84); bo(-0.46, 0.46, F.gelb, 84); bo(0.5, 1.5, F.rot, 84);
  for (let i = 0; i <= 12; i++) { const a = -1.5 + i * 0.25; S('path', { d: `M${P(a, R - 62)} L${P(a, R - (i % 4 ? 80 : 98))}`, stroke: '#15171c', 'stroke-width': i % 4 ? 6 : 11, 'stroke-linecap': 'round' }, g); }
  const z = S('g', {}, g); S('path', { d: `M-17 0 L-4 ${-R + 34} L4 ${-R + 34} L17 0 Z`, fill: '#15171c' }, z); S('circle', { r: 40, fill: '#15171c' }, g); S('circle', { r: 16, fill: F.gelb }, g);
  return { g, zeiger(v) { z.setAttribute('transform', `rotate(${(v * 80).toFixed(2)})`); } };
}
// Schere, Ursprung = Gelenk, Spitzen nach links. auf(Grad)
export function schere(p) { const g = S('g', {}, p), hf = (s) => { const q = S('g', {}, g); S('path', { d: `M20 ${-13 * s} L-330 ${-4 * s} Q-346 0 -330 ${8 * s} L20 ${17 * s} Z`, fill: s > 0 ? '#dfe6f0' : '#b9c4d6' }, q); S('path', { d: `M10 ${6 * s} Q70 ${20 * s} 108 ${52 * s}`, stroke: F.rot, 'stroke-width': 32, 'stroke-linecap': 'round', fill: 'none' }, q); S('ellipse', { cx: 168, cy: 82 * s, rx: 72, ry: 50, fill: 'none', stroke: F.rot, 'stroke-width': 28, transform: `rotate(${24 * s} 168 ${82 * s})` }, q); return q; }, a = hf(1), b = hf(-1); S('circle', { r: 15, fill: '#5d6f8c' }, g); return { g, auf(w) { a.setAttribute('transform', `rotate(${(w).toFixed(2)})`); b.setAttribute('transform', `rotate(${(-w).toFixed(2)})`); } }; }
// Toilettenpapier, Ursprung = Mitte der Rolle
export function klorolle(p) { const g = S('g', {}, p); S('path', { d: 'M70 0 L70 190 l-18 -12 l-18 12 l-18 -12 l-16 12 L0 0 Z', fill: '#e6ebf3' }, g); S('rect', { x: -70, y: -64, width: 140, height: 128, rx: 8, fill: '#ffffff' }, g); S('ellipse', { cx: -70, rx: 30, ry: 64, fill: '#dfe6f0' }, g); S('ellipse', { cx: -70, rx: 12, ry: 26, fill: '#a98a66' }, g); return g; }
