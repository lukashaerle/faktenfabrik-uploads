// Winter-Gegenstände für STIL FLACH (seit 22.12.2026, aus ep_20261222_1730): jacke (Daunenjacke für schneemann() aus wetter.js oder am Bügel),
// eierbecher, eiswuerfel, eierwaermer (Strickhaube mit Bommel), waermeTeilchen (warme Luftteilchen, die auf ein Ziel fliegen oder abprallen).
import { clamp, lerp, eo3, mulberry32 } from '../stil3d/core/util.js';
import { S, F } from './flach.js';
import { mod, tf, op } from './objekte.js';

// Daunenjacke. Als Kind von schneemann().g einsetzen (sitzt auf der mittleren Kugel); set(schmelz 0..1, drehung) staucht wie der Schneemann.
// buegel: true → leere Jacke mit Kleiderbügel (Ursprung = Bügelhaken oben).
export function jacke(p, { farbe = '#d8402f', dunkel = '#a92a1e', buegel = false } = {}) {
  const g = S('g', {}, p), k = S('g', {}, g);
  if (buegel) { S('path', { d: 'M 0 -430 Q 0 -470 26 -470 Q 46 -470 44 -448', fill: 'none', stroke: '#d9d4c8', 'stroke-width': 9, 'stroke-linecap': 'round' }, k); S('path', { d: 'M -118 -390 L 0 -430 L 118 -390', fill: 'none', stroke: '#8a5a34', 'stroke-width': 14, 'stroke-linecap': 'round' }, k); }
  for (const s of [-1, 1]) { const a = S('g', { transform: `translate(${s * 108},-330) rotate(${s * -28})` }, k); S('rect', { x: -32, y: 0, width: 64, height: 170, rx: 30, fill: dunkel }, a); for (let i = 1; i < 4; i++) S('rect', { x: -30, y: i * 42, width: 60, height: 6, rx: 3, fill: '#000', opacity: 0.16 }, a); }
  S('path', { d: 'M -100 -400 Q -128 -300 -122 -190 Q 0 -168 122 -190 Q 128 -300 100 -400 Q 0 -430 -100 -400 Z', fill: farbe }, k);
  for (let i = 0; i < 5; i++) { const y = -372 + i * 40; S('path', { d: `M ${-108 - i * 3} ${y} Q 0 ${y + 14} ${108 + i * 3} ${y}`, fill: 'none', stroke: dunkel, 'stroke-width': 7, 'stroke-linecap': 'round' }, k); }
  S('path', { d: 'M 18 -398 Q 128 -300 122 -190 Q 70 -176 18 -172 Z', fill: '#000', opacity: 0.12 }, k);
  S('path', { d: 'M -70 -414 Q 0 -440 70 -414 L 56 -386 Q 0 -404 -56 -386 Z', fill: dunkel }, k);
  S('rect', { x: -5, y: -408, width: 10, height: 232, rx: 5, fill: F.gelb }, k); S('rect', { x: -10, y: -404, width: 20, height: 26, rx: 5, fill: '#f5f2e9' }, k);
  return { g, set(m = 0, r = 0) { const q = clamp(m); k.setAttribute('transform', `rotate(${r.toFixed(2)} 0 -430) scale(${(1 + 0.45 * q).toFixed(3)},${(1 - 0.78 * q).toFixed(3)})`); } };
}
// Eierbecher, Ursprung = Mitte der Unterkante, Rand oben bei y = -120
export function eierbecher(p, { farbe = '#f5f2e9', schatten = '#cfc8b8' } = {}) {
  const g = S('g', {}, p); S('ellipse', { cx: 6, cy: 2, rx: 86, ry: 14, fill: '#000', opacity: 0.22 }, g);
  S('path', { d: 'M -70 0 Q -70 -20 -26 -30 L -22 -60 Q -84 -70 -84 -120 L 84 -120 Q 84 -70 22 -60 L 26 -30 Q 70 -20 70 0 Z', fill: farbe }, g);
  S('path', { d: 'M 30 -120 L 84 -120 Q 84 -70 22 -60 L 26 -30 Q 70 -20 70 0 L 30 0 Z', fill: schatten, opacity: 0.6 }, g);
  S('ellipse', { cx: 0, cy: -120, rx: 84, ry: 14, fill: '#e3dccb' }, g); return g;
}
// Eiswürfel, Ursprung = Unterkante Mitte
export function eiswuerfel(p) {
  const g = S('g', {}, p); S('rect', { x: -52, y: -104, width: 104, height: 104, rx: 18, fill: '#bfe6ff' }, g); S('path', { d: 'M -52 -86 Q -52 -104 -34 -104 L 34 -104 Q 52 -104 52 -86 L 52 -70 L -52 -70 Z', fill: '#e8f7ff' }, g);
  S('rect', { x: 18, y: -94, width: 22, height: 84, rx: 10, fill: '#8fcff5', opacity: 0.7 }, g); S('rect', { x: -36, y: -60, width: 14, height: 40, rx: 7, fill: '#fff', opacity: 0.8 }, g); return g;
}
// Eierwärmer (Strickhaube mit Bommel), Ursprung = Mitte der Unterkante
export function eierwaermer(p, { farbe = '#2fa8c9', streifen = '#f5f2e9' } = {}) {
  const g = S('g', {}, p), d = 'M -100 0 Q -112 -230 0 -236 Q 112 -230 100 0 Z'; S('path', { d, fill: farbe }, g);
  for (const y of [-50, -110]) S('path', { d: `M ${-104 + (y === -110 ? 6 : 0)} ${y} Q 0 ${y + 16} ${104 - (y === -110 ? 6 : 0)} ${y} L ${100 - (y === -110 ? 8 : 0)} ${y + 24} Q 0 ${y + 40} ${-100 + (y === -110 ? 8 : 0)} ${y + 24} Z`, fill: streifen }, g);
  for (let i = -4; i <= 4; i++) S('path', { d: `M ${i * 22} -6 l -7 -16 M ${i * 22} -6 l 7 -16`, stroke: '#000', 'stroke-width': 3, opacity: 0.14 }, g);
  S('path', { d: 'M 30 -232 Q 108 -226 100 0 L 40 0 Z', fill: '#000', opacity: 0.12 }, g); S('rect', { x: -106, y: -14, width: 212, height: 24, rx: 10, fill: farbe }, g); S('circle', { cx: 0, cy: -250, r: 34, fill: streifen }, g); return g;
}
// Warme Luftteilchen. update(t, { ziel:[x,y], ab:[x,y], menge }) → eine Hälfte fliegt ins Ziel (verschwindet dort), die andere prallt bei „ab“ zurück.
// update(t, { wand: y, menge }) → Teilchen fallen von oben und prallen bei y = wand zurück.
export function waermeTeilchen(p, { n = 30, seed = 7, gross = 1 } = {}) {
  const r = mulberry32(seed), g = S('g', {}, p), P = [];
  for (let i = 0; i < n; i++) { const e = S('g', {}, g); S('circle', { r: 26 * gross, fill: '#ff6a2a', opacity: 0.25 }, e); S('circle', { r: 13 * gross, fill: '#ff8a3d' }, e); S('circle', { cx: -4 * gross, cy: -4 * gross, r: 5 * gross, fill: '#ffd9a0' }, e); P.push({ e, a: r() * 6.283, d: 380 + r() * 380, v: 0.55 + r() * 0.5, ph: r(), x: r() }); }
  return { g, update(t, { ziel = null, ab = null, wand = null, menge = 1 } = {}) {
    P.forEach((q, i) => { if (i >= menge * n) { op(q.e, 0); return; } const f = mod(t * q.v + q.ph, 1); let x, y, o = 1;
      if (wand != null) { const x0 = -120 + q.x * 1320, top = 250; const k = f < 0.6 ? eo3(f / 0.6) : 1 - (f - 0.6) / 0.4; x = x0 + 40 * Math.sin(t * 2 + i); y = lerp(top, wand, k); o = Math.min(1, f * 8) * (f > 0.9 ? (1 - f) * 10 : 1); }
      else if (i % 2 === 0 && ziel) { const sx = ziel[0] + Math.cos(q.a) * q.d, sy = ziel[1] - Math.abs(Math.sin(q.a)) * q.d * 0.8; const k = eo3(f); x = lerp(sx, ziel[0], k); y = lerp(sy, ziel[1], k); o = Math.min(1, f * 6) * (1 - clamp((f - 0.82) / 0.18)); }
      else if (ab) { const sx = ab[0] + Math.cos(q.a) * q.d, sy = ab[1] - Math.abs(Math.sin(q.a)) * q.d * 0.8, bx = ab[0] + Math.cos(q.a) * 150, by = ab[1] - Math.abs(Math.sin(q.a)) * 130; if (f < 0.6) { const k = eo3(f / 0.6); x = lerp(sx, bx, k); y = lerp(sy, by, k); } else { const k = (f - 0.6) / 0.4; x = lerp(bx, sx, k * 0.7); y = lerp(by, sy, k * 0.7); } o = Math.min(1, f * 6) * (f > 0.85 ? (1 - f) / 0.15 : 1); }
      tf(q.e, x, y, 1, 0); op(q.e, o); }); } };
}
