// Wetter-Gegenstände für STIL FLACH (seit 21.12.2026, aus ep_20261221_1730): regen (schräge Striche), kachel (Jahres-Kachel Regen/Schnee, dreht beim Umschlagen),
// schneemann (schmilzt, Möhre fällt), lineal (gelb, 1 Einheit = 150 px), haken, pfeil, warmPfeil (Warmluft), dachSchnee (passt auf haus()).
import { clamp, lerp, eo3, mulberry32 } from '../stil3d/core/util.js';
import { S, F } from './flach.js';
import { mod, zeig, tf, tropfen, kristall } from './objekte.js';

// Regen: schräge Striche. update(t, menge)
export function regen(p, { n = 70, x0 = -200, y0 = 300, w = 1500, h = 1100, seed = 3, farbe = '#a9cff5', v = [900, 1300], len = [34, 60] } = {}) {
  const r = mulberry32(seed), g = S('g', { stroke: farbe, 'stroke-linecap': 'round' }, p), P = [];
  for (let i = 0; i < n; i++) { const l = lerp(len[0], len[1], r()); P.push({ e: S('path', { d: `M 0 0 l ${(-l * 0.25).toFixed(1)} ${l.toFixed(1)}`, 'stroke-width': (3 + 3 * r()).toFixed(1) }, g), bx: r() * w, by: r() * h, v: lerp(v[0], v[1], r()), o: 0.4 + 0.5 * r() }); }
  return { g, update(t, menge = 1) { P.forEach((q, i) => { if (i >= menge * n) { q.e.style.display = 'none'; return; } q.e.style.display = ''; const y = y0 + mod(q.by + q.v * t, h), x = x0 + mod(q.bx - q.v * 0.25 * t, w); q.e.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})`); q.e.setAttribute('opacity', q.o.toFixed(2)); }); } };
}
// Jahres-Kachel: Regen- oder Schnee-Symbol. set(x, y, s, weiss 0..1) – dreht sich beim Umschlagen
export function kachel(p, a = 130) {
  const g = S('g', {}, p), d = S('g', {}, g); S('rect', { x: -a / 2 + 6, y: -a / 2 + 9, width: a, height: a, rx: a * 0.2, fill: '#000', opacity: 0.28 }, d);
  const bg = S('rect', { x: -a / 2, y: -a / 2, width: a, height: a, rx: a * 0.2 }, d);
  const rg = S('g', {}, d); const tr = tropfen(rg, '#5fb0ff'); tf(tr, 0, 6, a / 200);
  const sg = S('g', {}, d); const kr = kristall(sg, { w: 26, innen: '#7cc4f0', farbe: '#2b6cb0' }); kr.set(0, 0, a / 760);
  return { g, set(x, y, s, w) { tf(g, x, y, s); const q = clamp(w), fl = Math.max(0.03, Math.abs(Math.cos(Math.PI * q))); bg.setAttribute('fill', q > 0.5 ? '#f4f9ff' : '#2b3b5c'); d.setAttribute('transform', `scale(${fl.toFixed(3)},1)`); zeig(rg, q <= 0.5); zeig(sg, q > 0.5); } };
}
// Schneemann. set(x, y, s, schmelz 0..1, möhre fällt 0..1)
export function schneemann(p) {
  const g = S('g', {}, p), pf = S('ellipse', { cx: 0, cy: 4, rx: 90, ry: 16, fill: '#7fa6c8', opacity: 0.75 }, g), k = S('g', {}, g);
  S('circle', { cx: 0, cy: -120, r: 125, fill: '#eef4fa' }, k); S('circle', { cx: 0, cy: -320, r: 92, fill: '#f6f9fc' }, k); S('circle', { cx: 0, cy: -470, r: 66, fill: '#ffffff' }, k);
  S('path', { d: 'M 40 -200 A 125 125 0 0 1 -20 3 A 130 130 0 0 0 40 -200 Z', fill: '#c9d7e6', opacity: 0.7 }, k);
  for (const y of [-350, -300, -250]) S('circle', { cx: 0, cy: y, r: 10, fill: '#26304a' }, k); for (const x of [-22, 22]) S('circle', { cx: x, cy: -485, r: 9, fill: '#26304a' }, k);
  S('rect', { x: -70, y: -552, width: 140, height: 18, rx: 6, fill: '#26304a' }, k); S('rect', { x: -48, y: -640, width: 96, height: 96, rx: 8, fill: '#26304a' }, k); S('rect', { x: -48, y: -572, width: 96, height: 16, fill: F.rot }, k);
  const n = S('path', { d: 'M 0 -8 L 70 0 L 0 8 Z', fill: '#ff8a2e' }, g);
  return { g, set(x, y, s, m, nk = 0) { tf(g, x, y, s); const q = clamp(m); k.setAttribute('transform', `scale(${(1 + 0.45 * q).toFixed(3)},${(1 - 0.78 * q).toFixed(3)})`); pf.setAttribute('rx', (90 + 170 * q).toFixed(1)); pf.setAttribute('ry', (16 + 16 * q).toFixed(1));
    const ny = lerp(-470 * (1 - 0.78 * q), -10, eo3(clamp(nk))); n.setAttribute('transform', `translate(10,${ny.toFixed(1)}) rotate(${(70 * clamp(nk)).toFixed(1)})`); } };
}
// Lineal (gelb), 1 Einheit = 200 px, Ursprung = Fuß
export function lineal(p) { const g = S('g', {}, p); S('rect', { x: -52, y: -520, width: 104, height: 540, rx: 14, fill: '#000', opacity: 0.25, transform: 'translate(10,10)' }, g); S('rect', { x: -52, y: -520, width: 104, height: 540, rx: 14, fill: F.gelb }, g);
  for (let i = 0; i <= 33; i++) { const y = -i * 15; S('rect', { x: -52, y: y - 3, width: i % 10 === 0 ? 56 : i % 5 === 0 ? 38 : 22, height: 6, fill: F.tinte }, g); }
  for (const z of [1, 2, 3]) S('text', { x: 30, y: -z * 150 + 22, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 64, fill: F.tinte }, g, String(z)); return g; }
export const haken = (p) => { const g = S('g', {}, p); S('circle', { r: 56, fill: F.gruen }, g); S('path', { d: 'M -26 2 L -6 22 L 28 -20', fill: 'none', stroke: '#fff', 'stroke-width': 16, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g); return g; };
export const pfeil = (p, farbe = F.rot) => { const g = S('g', {}, p); S('path', { d: 'M -26 -90 L 26 -90 L 26 0 L 62 0 L 0 70 L -62 0 L -26 0 Z', fill: farbe }, g); return g; };
export const warmPfeil = (p) => { const g = S('g', {}, p); S('path', { d: 'M -120 -22 L 60 -22 L 60 -54 L 130 0 L 60 54 L 60 22 L -120 22 Z', fill: '#ff9a3d' }, g); S('path', { d: 'M -120 -22 L 60 -22 L 60 -54 L 80 -38 L 80 -8 L -120 -8 Z', fill: '#ffc27a' }, g); return g; };
export function dachSchnee(p) { return S('path', { d: 'M -448 -444 L -100 -712 L 248 -444 Q 230 -410 200 -432 L -100 -668 L -400 -432 Q -430 -410 -448 -444 Z', fill: '#ffffff' }, p); }

