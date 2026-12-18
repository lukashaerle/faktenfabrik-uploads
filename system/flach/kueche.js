// Küchen-Gegenstände für STIL FLACH (seit 18.12.2026, aus ep_20261218_1730). Alles hängt nur von t ab; kein Text im SVG außer Ziffern.
import { clamp, lerp, pr, eo3, mulberry32 } from '../stil3d/core/util.js';
import { S, F } from './flach.js';
import { mod, tf, op, TROPFEN } from './objekte.js';

let NR = 0;
const clip = (p) => { const id = 'fk-clip-' + NR++; return [id, S('clipPath', { id }, p)]; };
export const ALK = '#ffc233', ALK2 = '#ffe6a0', WEIN = '#8c1236', WEIN2 = '#b3204c';

// Alkohol-Tropfen (gelb). augen: true = Figur mit Augen. blick(dx, dy, zu)
export function alk(p, { augen = false, farbe = ALK, hell = ALK2 } = {}) {
  const g = S('g', {}, p); S('path', { d: TROPFEN, fill: farbe }, g); S('path', { d: 'M -20 14 A 22 22 0 0 0 -4 36', fill: 'none', stroke: hell, 'stroke-width': 8, 'stroke-linecap': 'round' }, g);
  const P = []; if (augen) for (const x of [-13, 13]) { const a = S('g', { transform: `translate(${x},2)` }, g); S('ellipse', { rx: 10, ry: 12, fill: '#fff' }, a); P.push([a, x, S('circle', { r: 5.5, fill: F.tinte }, a)]); }
  return { g, set: (x, y, s = 1, r = 0) => tf(g, x, y, s, r), blick(dx, dy, zu = 0) { P.forEach(([a, x, q]) => { a.setAttribute('transform', `translate(${x},2) scale(1,${Math.max(0.08, 1 - zu).toFixed(3)})`); q.setAttribute('cx', (4 * dx).toFixed(1)); q.setAttribute('cy', (5 * dy).toFixed(1)); }); } };
}
// Dampf: Schwaden steigen von (x, y) auf. update(t, x, y, breite, menge, hoehe)
export function dampf(p, { n = 16, seed = 3, farbe = '#ffffff', deck = 0.3, r = [26, 74] } = {}) {
  const rnd = mulberry32(seed), g = S('g', {}, p), P = Array.from({ length: n }, () => ({ e: S('circle', { fill: farbe }, g), u: rnd() - 0.5, p: rnd(), v: 0.28 + 0.2 * rnd(), w: rnd() * 6.3, r: lerp(r[0], r[1], rnd()) }));
  return { g, update(t, x, y, b = 300, menge = 1, h = 380) { for (const q of P) { const k = mod(t * q.v + q.p, 1); q.e.setAttribute('cx', (x + q.u * b * (1 + 0.5 * k) + 26 * Math.sin(k * 5 + q.w)).toFixed(1)); q.e.setAttribute('cy', (y - h * k).toFixed(1)); q.e.setAttribute('r', (q.r * (0.45 + 0.75 * k)).toFixed(1)); op(q.e, deck * menge * Math.min(1, k * 5) * Math.pow(1 - k, 1.1)); } } };
}
// Kochtopf von außen, Ursprung = Mitte Unterkante. innen = Soßen-Fläche mit Blasen; deckel = {g} (Ursprung Mitte Rand)
export function topf(p, { b = 240, h = 260, farbe = '#2f9c95', dunkel = '#1f746f', rand = '#e9f4f2', sosse = WEIN, blase = WEIN2, deckel = false, seed = 4 } = {}) {
  const g = S('g', {}, p), ry = b * 0.17, rnd = mulberry32(seed);
  S('ellipse', { cx: 10, cy: 4, rx: b * 1.02, ry: 18, fill: '#000', opacity: 0.28 }, g);
  for (const s of [-1, 1]) S('path', { d: `M ${s * (b - 6)} ${-h * 0.72} q ${s * 74} -8 ${s * 70} 36 q ${s * -2} 32 ${s * -68} 26`, fill: 'none', stroke: dunkel, 'stroke-width': 24, 'stroke-linecap': 'round' }, g);
  const hi = S('g', {}, g); S('ellipse', { cy: -h, rx: b + 8, ry: ry + 8, fill: rand }, hi); S('ellipse', { cy: -h, rx: b - 8, ry: ry - 4, fill: '#12242a' }, hi); S('ellipse', { cy: -h + 7, rx: b - 18, ry: ry - 11, fill: sosse }, hi);
  S('path', { d: `M ${-b * 0.7} ${-h + 4} Q 0 ${-h - ry * 0.55} ${b * 0.62} ${-h - 2}`, fill: 'none', stroke: blase, 'stroke-width': 9, 'stroke-linecap': 'round', opacity: 0.8 }, hi);
  const B = Array.from({ length: 13 }, () => { const a = rnd() * 6.283, q = Math.sqrt(rnd()) * 0.82; return { e: S('ellipse', { fill: blase }, hi), l: S('ellipse', { fill: '#fff', opacity: 0.5 }, hi), x: Math.cos(a) * q * (b - 26), y: -h + 7 + Math.sin(a) * q * (ry - 16), p: rnd(), v: 0.8 + rnd() * 0.9, r: 9 + 15 * rnd() }; });
  const rein = S('g', {}, g);
  const vo = S('g', {}, g); S('path', { d: `M ${-b} ${-h} A ${b} ${ry} 0 0 0 ${b} ${-h} L ${b} -44 Q ${b} 0 ${b - 46} 0 L ${-b + 46} 0 Q ${-b} 0 ${-b} -44 Z`, fill: farbe }, vo);
  S('path', { d: `M ${b * 0.45} ${-h + ry * 0.9} L ${b} ${-h} L ${b} -44 Q ${b} 0 ${b - 46} 0 L ${b * 0.38} 0 Z`, fill: dunkel, opacity: 0.75 }, vo); S('rect', { x: -b + 34, y: -h + ry + 26, width: 20, height: h * 0.5, rx: 10, fill: '#fff', opacity: 0.45 }, vo);
  S('path', { d: `M ${-b - 8} ${-h} A ${b + 8} ${ry + 8} 0 0 0 ${b + 8} ${-h} L ${b - 8} ${-h} A ${b - 8} ${ry - 4} 0 0 1 ${-b + 8} ${-h} Z`, fill: rand }, vo);
  let d = null; if (deckel) { d = S('g', {}, g); S('ellipse', { cy: 0, rx: b + 12, ry: ry + 10, fill: rand }, d); S('path', { d: `M ${-b} -2 C ${-b * 0.9} ${-b * 0.44} ${b * 0.9} ${-b * 0.44} ${b} -2 A ${b} ${ry} 0 0 1 ${-b} -2 Z`, fill: farbe }, d); S('path', { d: `M ${b * 0.3} ${-b * 0.31} Q ${b * 0.86} ${-b * 0.24} ${b} -2 A ${b} ${ry} 0 0 1 ${b * 0.3} ${ry * 0.94} Z`, fill: dunkel, opacity: 0.6 }, d); S('path', { d: `M ${-b * 0.66} ${-b * 0.2} Q ${-b * 0.4} ${-b * 0.3} ${-b * 0.12} ${-b * 0.31}`, fill: 'none', stroke: '#fff', 'stroke-width': 12, 'stroke-linecap': 'round', opacity: 0.5 }, d); S('rect', { x: -15, y: -b * 0.33 - 30, width: 30, height: 34, fill: dunkel }, d); S('rect', { x: -48, y: -b * 0.33 - 54, width: 96, height: 34, rx: 17, fill: '#3a2a26' }, d); }
  return { g, rein, deckel: d, h, b, set: (x, y, s = 1) => tf(g, x, y, s), koch(t, st = 1) { for (const q of B) { const k = mod(t * q.v + q.p, 1), r = q.r * Math.sin(Math.min(1, k * 1.15) * Math.PI * 0.5) * st; const on = k < 0.87 && r > 0.5; for (const e of [q.e, q.l]) e.style.display = on ? '' : 'none'; if (!on) continue; q.e.setAttribute('cx', q.x.toFixed(1)); q.e.setAttribute('cy', (q.y - r * 0.35).toFixed(1)); q.e.setAttribute('rx', r.toFixed(1)); q.e.setAttribute('ry', (r * 0.62).toFixed(1)); q.l.setAttribute('cx', (q.x - r * 0.3).toFixed(1)); q.l.setAttribute('cy', (q.y - r * 0.6).toFixed(1)); q.l.setAttribute('rx', (r * 0.26).toFixed(1)); q.l.setAttribute('ry', (r * 0.16).toFixed(1)); } } };
}
// Aufgeschnittenes Gefäß mit genau 20 Alkohol-Tropfen (1 Tropfen = 5 %). Ursprung = Mitte Unterkante. pfanne: flach mit Stiel.
// update(t, weg): weg(rang) = Fortschritt 0..1, mit dem der Tropfen mit diesem Rang (0 = geht zuerst) entweicht
export function schnitt(p, { b = 290, h = 400, pfanne = false, spalten = 5, farbe = '#2f9c95', dunkel = '#1f746f', seed = 8, gr = 0.98 } = {}) {
  const g = S('g', {}, p), rnd = mulberry32(seed), w = 26; S('ellipse', { cx: 8, cy: 6, rx: b * 1.04, ry: 18, fill: '#000', opacity: 0.3 }, g);
  if (pfanne) { S('rect', { x: b - 10, y: -h * 0.86, width: 250, height: 40, rx: 20, fill: '#3a2a26' }, g); S('rect', { x: b - 10, y: -h * 0.86 - 4, width: 70, height: 48, rx: 10, fill: dunkel }, g); }
  else for (const s of [-1, 1]) S('path', { d: `M ${s * (b - 6)} ${-h * 0.76} q ${s * 78} -8 ${s * 74} 38 q ${s * -2} 34 ${s * -72} 28`, fill: 'none', stroke: dunkel, 'stroke-width': 24, 'stroke-linecap': 'round' }, g);
  const U = (i, o) => `M ${-b + i} ${-h + o} L ${-b + i} ${-60} Q ${-b + i} ${-i} ${-b + 60} ${-i} L ${b - 60} ${-i} Q ${b - i} ${-i} ${b - i} ${-60} L ${b - i} ${-h + o} Z`;
  S('path', { d: U(0, 0), fill: farbe }, g); S('path', { d: U(w, 0), fill: '#1b0a14' }, g); const ob = pfanne ? 34 : 62; S('path', { d: U(w, ob), fill: WEIN }, g); S('path', { d: `M ${-b + w} ${-h + ob} q ${(b - w) / 2} -16 ${b - w} 0 t ${b - w} 0 l 0 16 l ${-2 * (b - w)} 0 Z`, fill: WEIN2 }, g);
  for (const s of [-1, 1]) S('rect', { x: s < 0 ? -b - 12 : b - w - 12 + 12, y: -h - 10, width: w + 12, height: 24, rx: 12, fill: '#e9f4f2' }, g);
  const BL = Array.from({ length: 14 }, () => ({ e: S('circle', { fill: 'none', stroke: '#e05a84', 'stroke-width': 4 }, g), x: (rnd() - 0.5) * 2 * (b - 60), p: rnd(), v: 0.4 + rnd() * 0.5, r: 6 + 9 * rnd() }));
  const zei = Math.ceil(20 / spalten), N = []; for (let i = 0; i < 20; i++) { const c = i % spalten, r = Math.floor(i / spalten), dx = (2 * (b - w) - 50) / spalten, dy = (h - ob - w - 24) / zei; N.push({ a: alk(g), x: -(b - w) + 25 + dx * (c + 0.5) + (rnd() - 0.5) * dx * 0.22, y: -h + ob + 26 + dy * (r + 0.5) + (rnd() - 0.5) * dy * 0.14, ph: rnd() * 6.3, o: rnd() }); }
  [...N].sort((x, y) => x.o - y.o).forEach((q, i) => { q.rang = i; });
  return { g, set: (x, y, s = 1) => tf(g, x, y, s), N, update(t, weg, glueh = 0) {
    for (const q of BL) { const k = mod(t * q.v + q.p, 1); q.e.setAttribute('cx', (q.x + 8 * Math.sin(k * 9)).toFixed(1)); q.e.setAttribute('cy', lerp(-w - 12, -h + ob + 16, k).toFixed(1)); q.e.setAttribute('r', (q.r * (0.5 + 0.5 * k)).toFixed(1)); op(q.e, 0.8 * Math.min(1, k * 6) * Math.min(1, (1 - k) * 8)); }
    for (const q of N) { const k = clamp(weg(q.rang)), y = lerp(q.y + 7 * Math.sin(t * 2.1 + q.ph), -h - 300, k * k), x = q.x + 6 * Math.sin(t * 1.6 + q.ph * 2) + 34 * Math.sin(k * 6 + q.ph) * k; q.a.set(x, y, gr * (1 + (k > 0 ? 0 : 0.1 * glueh)), 8 * Math.sin(t * 1.9 + q.ph)); op(q.a.g, 1 - pr(k, 0.62, 0.38)); } } };
}
// Feuer aus Zungen, Ursprung = Mitte der Basis. update(t, breite, hoehe, kraft)
const ZUNGE = 'M 0 0 C -56 -6 -74 -84 -36 -146 C -22 -184 -14 -214 4 -262 C 14 -206 42 -178 50 -128 C 66 -66 50 -8 0 0 Z';
export function feuer(p, { n = 9, seed = 6, farben = ['#ff4a1f', '#ff8a24', '#ffc233', '#fff3c0'], blau = true, funkenN = 26 } = {}) {
  const g = S('g', {}, p), rnd = mulberry32(seed), L = farben.map((f, j) => { const q = S('g', {}, g); return Array.from({ length: Math.max(3, n - j * 2) }, (_, i) => ({ e: S('path', { d: ZUNGE, fill: f }, q), u: 0, i, ph: rnd() * 6.3, v: 5 + 4 * rnd(), j })); });
  const bl = blau ? S('ellipse', { fill: '#59a8ff', opacity: 0.75 }, g) : null, FU = Array.from({ length: funkenN }, () => ({ e: S('circle', { fill: rnd() > 0.4 ? '#ffd33d' : '#ff8a24' }, g), u: rnd() - 0.5, p: rnd(), v: 0.6 + 0.8 * rnd(), w: rnd() * 6.3, r: 4 + 6 * rnd() }));
  return { g, set: (x, y, s = 1) => tf(g, x, y, s), update(t, b, h, k) { if (k <= 0.004) { g.style.display = 'none'; return; } g.style.display = '';
    L.forEach((R, j) => R.forEach((q, i) => { const m = R.length, u = m > 1 ? i / (m - 1) * 2 - 1 : 0, f = [1, 0.8, 0.58, 0.34][j], mitte = 1 - 0.62 * u * u, fl = 0.84 + 0.16 * Math.sin(t * q.v + q.ph) + 0.08 * Math.sin(t * q.v * 2.3 + q.ph * 3); const sy = (h / 262) * f * mitte * fl * k, sx = (b / m / 52) * (1.28 - 0.1 * j); q.e.setAttribute('transform', `translate(${(u * b * 0.43 * (1 - 0.14 * j)).toFixed(1)},${(6 * j).toFixed(1)}) skewX(${(7 * Math.sin(t * 3.1 + q.ph + i) + 9 * u).toFixed(2)}) scale(${sx.toFixed(3)},${Math.max(0.001, sy).toFixed(3)})`); }));
    if (bl) { bl.setAttribute('rx', (b * 0.5).toFixed(1)); bl.setAttribute('ry', (20 * k).toFixed(1)); }
    for (const q of FU) { const z = mod(t * q.v + q.p, 1); q.e.setAttribute('cx', (q.u * b * (0.9 + 0.5 * z) + 24 * Math.sin(z * 7 + q.w)).toFixed(1)); q.e.setAttribute('cy', (-h * (0.3 + 0.85 * z) * k).toFixed(1)); q.e.setAttribute('r', (q.r * (1 - 0.6 * z)).toFixed(1)); op(q.e, k * Math.min(1, z * 5) * (1 - z)); } } };
}
// Pfanne von außen (Stiel rechts). Ursprung = Mitte Unterkante, Oberkante bei -h
export function pfanne(p, { b = 280, h = 110, farbe = '#39414f', dunkel = '#262c38' } = {}) {
  const g = S('g', {}, p), ry = b * 0.13; S('rect', { x: b - 14, y: -h + 8, width: 330, height: 42, rx: 21, fill: '#1c1f27' }, g); S('rect', { x: b + 70, y: -h + 16, width: 220, height: 8, rx: 4, fill: '#fff', opacity: 0.18 }, g);
  S('ellipse', { cy: -h, rx: b + 8, ry: ry + 8, fill: '#8f9bb0' }, g); S('ellipse', { cy: -h, rx: b - 8, ry: ry - 4, fill: '#14171f' }, g); S('ellipse', { cy: -h + 6, rx: b - 22, ry: ry - 12, fill: WEIN }, g); const rein = S('g', {}, g);
  S('path', { d: `M ${-b} ${-h} A ${b} ${ry} 0 0 0 ${b} ${-h} Q ${b * 0.9} 0 ${b * 0.7} 0 L ${-b * 0.7} 0 Q ${-b * 0.9} 0 ${-b} ${-h} Z`, fill: farbe }, g); S('path', { d: `M ${b * 0.4} ${-h + ry * 0.92} L ${b} ${-h} Q ${b * 0.9} 0 ${b * 0.7} 0 L ${b * 0.34} 0 Z`, fill: dunkel }, g);
  S('path', { d: `M ${-b - 8} ${-h} A ${b + 8} ${ry + 8} 0 0 0 ${b + 8} ${-h} L ${b - 8} ${-h} A ${b - 8} ${ry - 4} 0 0 1 ${-b + 8} ${-h} Z`, fill: '#8f9bb0' }, g); return { g, rein, set: (x, y, s = 1, r = 0) => tf(g, x, y, s, r) };
}
// Küchenwecker mit 60-Minuten-Scheibe. set(x, y, s); min(m) zeigt die abgelaufenen Minuten (roter Sektor, ab 60 neue Runde)
export function wecker(p, { R = 100, rahmen = '#f5f2e9', zeiger = F.rot } = {}) {
  const g = S('g', {}, p); S('circle', { cx: 8, cy: 12, r: R + 18, fill: '#000', opacity: 0.25 }, g); for (const s of [-1, 1]) { S('rect', { x: -14, y: -R - 44, width: 28, height: 40, rx: 8, fill: zeiger, transform: `rotate(${s * 32})` }, g); S('circle', { cy: -R - 34, r: 27, fill: rahmen, transform: `rotate(${s * 32})` }, g); }
  S('circle', { r: R + 18, fill: zeiger }, g); S('circle', { r: R, fill: rahmen }, g); const sek = S('path', { fill: zeiger, opacity: 0.35 }, g);
  for (let i = 0; i < 12; i++) S('rect', { x: -3.5, y: -R + 8, width: 7, height: i % 3 ? 12 : 20, rx: 3, fill: F.tinte, transform: `rotate(${i * 30})` }, g);
  [['15', 1, 0], ['30', 0, 1], ['45', -1, 0], ['0', 0, -1]].forEach(([z, x, y]) => S('text', { x: x * R * 0.56, y: y * R * 0.58 + R * 0.12, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': (R * 0.34).toFixed(0), fill: F.tinte }, g, z));
  const z = S('g', {}, g); S('path', { d: `M -7 14 L 0 ${-R * 0.86} L 7 14 Z`, fill: zeiger }, z); S('circle', { r: 13, fill: F.tinte }, g);
  return { g, set: (x, y, s = 1, r = 0) => tf(g, x, y, s, r), min(m) { const a = m * 6, q = m > 0 && m % 60 === 0 ? 359.9 : mod(a, 360), w = (q * Math.PI) / 180; z.setAttribute('transform', `rotate(${mod(a, 360).toFixed(2)})`); sek.setAttribute('d', `M 0 0 L 0 ${-R * 0.94} A ${R * 0.94} ${R * 0.94} 0 ${q > 180 ? 1 : 0} 1 ${(Math.sin(w) * R * 0.94).toFixed(1)} ${(-Math.cos(w) * R * 0.94).toFixed(1)} Z`); } };
}
// Gasherd-Flammenkranz unter einem Topf (blau). update(t, k)
export function gas(p, { b = 200, n = 11 } = {}) { const g = S('g', {}, p), P = []; S('rect', { x: -b - 20, y: 34, width: 2 * b + 40, height: 18, rx: 9, fill: '#14171f' }, g); for (let i = 0; i < n; i++) P.push([S('path', { d: ZUNGE, fill: '#3f8cff' }, g), S('path', { d: ZUNGE, fill: '#bfe2ff' }, g), -b + (2 * b * i) / (n - 1), i * 1.7]);
  return { g, update(t, k = 1) { for (const [a, c, x, q] of P) { const f = (0.85 + 0.2 * Math.sin(t * 13 + q)) * k + 0.001; a.setAttribute('transform', `translate(${x.toFixed(1)},36) scale(0.26,${(0.2 * f).toFixed(3)})`); c.setAttribute('transform', `translate(${x.toFixed(1)},36) scale(0.13,${(0.1 * f).toFixed(3)})`); } } }; }
// Erlenmeyerkolben, Ursprung = Mitte Unterkante, Höhe 330. kocht(t, k): Blasen
export function kolben(p, { farbe = ALK, hell = ALK2, seed = 2 } = {}) {
  const g = S('g', {}, p), rnd = mulberry32(seed), [id, cp] = clip(g), D = 'M -38 -330 L -38 -214 L -138 -40 Q -152 0 -112 0 L 112 0 Q 152 0 138 -40 L 38 -214 L 38 -330 Z'; S('path', { d: D }, cp); S('ellipse', { cx: 6, cy: 3, rx: 140, ry: 14, fill: '#000', opacity: 0.28 }, g); S('path', { d: D, fill: '#dff3ff', opacity: 0.16 }, g);
  const i = S('g', { 'clip-path': `url(#${id})` }, g); S('rect', { x: -160, y: -156, width: 320, height: 170, fill: farbe }, i); const o = S('path', { fill: hell }, i); const B = Array.from({ length: 22 }, () => ({ e: S('circle', { fill: '#fff' }, i), x: (rnd() - 0.5) * 210, p: rnd(), v: 0.8 + rnd(), r: 5 + 12 * rnd() }));
  S('path', { d: D, fill: 'none', stroke: '#eaf7ff', 'stroke-width': 11, 'stroke-linejoin': 'round' }, g); S('rect', { x: -52, y: -344, width: 104, height: 22, rx: 11, fill: '#eaf7ff' }, g); S('path', { d: 'M -100 -50 L -46 -146', stroke: '#fff', 'stroke-width': 13, 'stroke-linecap': 'round', opacity: 0.6 }, g);
  return { g, set: (x, y, s = 1) => tf(g, x, y, s), kocht(t, k) { const a = 3 + 11 * k; o.setAttribute('d', `M -160 -156 q 40 ${(-a * (1 + Math.sin(t * 11))).toFixed(1)} 80 0 t 80 0 t 80 0 t 80 0 l 0 14 l -320 0 Z`); B.forEach((q, j) => { const z = mod(t * q.v + q.p, 1); q.e.setAttribute('cx', (q.x * (1 - 0.4 * z)).toFixed(1)); q.e.setAttribute('cy', lerp(-6, -150, z).toFixed(1)); q.e.setAttribute('r', (q.r * (0.5 + 0.6 * z)).toFixed(1)); op(q.e, 0.75 * clamp(k * 22 - j) * Math.min(1, z * 6)); }); } };
}
// Rotweinflasche, Ursprung = Öffnung, zeigt nach oben (Körper darunter)
export function flasche(p) { const g = S('g', {}, p); S('path', { d: 'M -19 0 L 19 0 L 21 104 Q 58 128 58 178 L 58 388 Q 58 410 36 410 L -36 410 Q -58 410 -58 388 L -58 178 Q -58 128 -21 104 Z', fill: '#23472f' }, g); S('path', { d: 'M 8 104 L 21 104 Q 58 128 58 178 L 58 388 Q 58 410 36 410 L 22 410 Z', fill: '#17321f' }, g); S('rect', { x: -24, y: -4, width: 48, height: 20, rx: 8, fill: '#8c1236' }, g); S('rect', { x: -58, y: 206, width: 116, height: 128, fill: '#f5e9cf' }, g); S('path', { d: 'M -22 250 a 15 15 0 1 1 22 12 a 15 15 0 1 1 22 -12 M -14 284 a 15 15 0 1 0 28 0', fill: '#8c1236' }, g); S('rect', { x: -44, y: 168, width: 12, height: 30, rx: 6, fill: '#fff', opacity: 0.4 }, g); return g; }
// Kochmütze auf eine mensch()-Figur mit hut:'haar' setzen
export function kochmuetze(m) { const k = m.g.querySelector('circle[r="48"]').parentNode, h = S('g', { transform: 'translate(2,-378) rotate(-5)' }, k); for (const [x, y, r] of [[-34, -56, 34], [36, -56, 34], [0, -76, 42]]) S('circle', { cx: x, cy: y, r, fill: '#ffffff' }, h); S('rect', { x: -46, y: -58, width: 94, height: 60, rx: 8, fill: '#ffffff' }, h); S('rect', { x: -48, y: -18, width: 98, height: 24, rx: 8, fill: '#dfe3ea' }, h); return h; }
