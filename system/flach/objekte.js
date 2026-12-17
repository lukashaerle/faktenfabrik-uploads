// Wiederverwendbare Gegenstände für STIL FLACH (seit 17.12.2026). Alle hängen nur von t ab; Text nie ins SVG außer Ziffern.
// mensch, reihe, haus, schneewolke, funken stammen aus ep_20261217_1130; fabrik (Abspann) aus ep_20261216_1730; Wolke, Kristall, Thermometer,
// Glas, Radar, Station, Kaktus, Antarktis-Karte aus ep_20261217_1730.
import { clamp, lerp, pr, eo3, mulberry32 } from '../stil3d/core/util.js';
import { S, F } from './flach.js';

export const mod = (a, n) => ((a % n) + n) % n;
export const puls = (t, t0, d = 0.35) => (t < t0 || t > t0 + d ? 0 : Math.sin((Math.PI * (t - t0)) / d));
export const zeig = (e, on) => (e.style.display = on ? '' : 'none');
export const tf = (e, x, y, s = 1, r = 0) => e.setAttribute('transform', `translate(${x.toFixed(2)},${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${Math.max(0.0001, s).toFixed(4)})`);
export const op = (el, o) => { o = clamp(o); if (o <= 0.002) el.style.display = 'none'; else { el.style.display = ''; el.setAttribute('opacity', o.toFixed(3)); } };
export function verlauf(defs, id, stops, vert = true) { const g = S('linearGradient', { id, x1: 0, y1: 0, x2: vert ? 0 : 1, y2: vert ? 1 : 0 }, defs); for (const [o, c, a = 1] of stops) S('stop', { offset: o, 'stop-color': c, 'stop-opacity': a }, g); return `url(#${id})`; }
const HX = 0, HY = -120, SCH = -264;
// hut: 'muetze' | 'foerster' | 'haar' (drinnen, ohne Mütze); schal: false und hand: '#e8b48c' für Szenen im Haus.
// Mensch (Wintermantel). Ursprung zwischen den Füßen, schaut nach rechts (blick -1: links). arm/arm2 = Handziel in eigenen Koordinaten.
export function mensch(p, { mantel = '#c8442f', akzent = F.gelb, haut = '#e8b48c', hut = 'muetze', bart = null, hose = ['#222838', '#2d3548'], schal = true, hand = null, haar = '#4a2c1c' } = {}) {
  const g = S('g', {}, p), i = S('g', {}, g);
  S('ellipse', { cx: 0, cy: 4, rx: 74, ry: 12, fill: '#0b1a30', opacity: 0.3 }, i);
  const arm = (dunkel) => { const a = S('g', {}, i); const l = S('path', { fill: 'none', stroke: mantel, 'stroke-width': 31, 'stroke-linecap': 'round' }, a), m = S('path', { fill: 'none', stroke: '#000', 'stroke-width': 31, 'stroke-linecap': 'round', opacity: dunkel }, a), h = S('circle', { r: 17, fill: hand || (dunkel > 0.2 ? '#3a4258' : '#4a546e') }, a); return { a, l, m, h }; };
  const a2 = arm(0.3);
  const bein = (c) => { const b = S('g', {}, i); S('rect', { x: -16, y: 0, width: 32, height: 116, rx: 12, fill: c }, b); S('path', { d: 'M-17 94 L19 94 Q44 100 44 120 L-17 120 Z', fill: '#14161e' }, b); return b; };
  const b1 = bein(hose[0]), b2 = bein(hose[1]);
  const o = S('g', {}, i);
  S('path', { d: 'M-54 -100 Q-58 -292 0 -298 Q58 -292 58 -100 Z', fill: mantel }, o); S('path', { d: 'M14 -100 L14 -296 Q58 -290 58 -100 Z', fill: '#000', opacity: 0.13 }, o);
  S('rect', { x: -56, y: -150, width: 114, height: 16, fill: '#000', opacity: 0.28 }, o); S('rect', { x: 10, y: -154, width: 24, height: 24, rx: 4, fill: F.gelb }, o);
  const k = S('g', {}, o);
  S('circle', { cx: 4, cy: -342, r: 48, fill: haut }, k);
  if (bart) S('path', { d: 'M-18 -330 Q-10 -282 26 -284 Q56 -290 52 -332 Q34 -318 14 -326 Q-4 -334 -18 -330 Z', fill: bart }, k);
  S('circle', { cx: 52, cy: -336, r: 9, fill: '#d99c74' }, k); S('circle', { cx: 30, cy: -346, r: 5.5, fill: F.tinte }, k); const braue = S('rect', { x: 20, y: -364, width: 24, height: 6, rx: 3, fill: '#5a3a22' }, k);
  if (hut === 'foerster') { S('path', { d: 'M-42 -366 Q-40 -424 6 -420 Q50 -424 50 -366 Z', fill: '#2f5d3a' }, k); S('rect', { x: -44, y: -382, width: 96, height: 14, fill: '#1c3a24' }, k); S('path', { d: 'M-72 -358 Q0 -384 84 -358 Q84 -370 50 -376 L-42 -376 Q-72 -370 -72 -358 Z', fill: '#274f31' }, k); S('path', { d: 'M-34 -384 Q-54 -440 -22 -456 Q-18 -420 -20 -384 Z', fill: '#e9e2d0' }, k); }
  else if (hut === 'haar') { S('path', { d: 'M-46 -318 Q-62 -404 2 -402 Q52 -404 54 -362 Q30 -380 6 -374 Q-10 -370 -14 -344 Q-24 -326 -28 -304 Q-42 -304 -46 -318 Z', fill: haar }, k); S('circle', { cx: -16, cy: -336, r: 10, fill: '#d99c74' }, k); }
  else { S('path', { d: 'M-46 -352 Q-48 -412 4 -412 Q56 -412 54 -352 Z', fill: akzent }, k); S('rect', { x: -50, y: -364, width: 110, height: 22, rx: 11, fill: '#f5f2e9' }, k); S('circle', { cx: 4, cy: -416, r: 15, fill: '#f5f2e9' }, k); }
  if (schal) S('rect', { x: -46, y: -308, width: 98, height: 31, rx: 15, fill: akzent }, o); if (schal) S('rect', { x: -44, y: -292, width: 27, height: 80, rx: 10, fill: akzent }, o);
  const a1 = arm(0.1);
  const setArm = (A, x, y, sx, sy) => { const ex = (sx + x) / 2 + 10, ey = Math.max(sy, y) * 0.55 + Math.min(sy, y) * 0.45 + 34, d = `M${sx.toFixed(1)} ${sy.toFixed(1)} Q${ex.toFixed(1)} ${ey.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`; A.l.setAttribute('d', d); A.m.setAttribute('d', d); A.h.setAttribute('cx', x.toFixed(1)); A.h.setAttribute('cy', y.toFixed(1)); };
  return { g, vorn: a1.a, set({ x, y = 1240, s = 1, blick = 1, ph = 0, gang = 0, lehne = 0, arm = null, arm2 = null, kopf = 0, kx = 0 }) {
    g.setAttribute('transform', `translate(${x.toFixed(1)},${(y - 5 * gang * Math.abs(Math.sin(ph))).toFixed(1)}) scale(${(s * blick).toFixed(4)},${s.toFixed(4)})`);
    b1.setAttribute('transform', `translate(-14,-122) rotate(${(28 * gang * Math.sin(ph) + lehne * 0.3).toFixed(1)})`); b2.setAttribute('transform', `translate(16,-122) rotate(${(-28 * gang * Math.sin(ph) - lehne * 0.5).toFixed(1)})`);
    o.setAttribute('transform', `rotate(${lehne.toFixed(2)} ${HX} ${HY})`); k.setAttribute('transform', `translate(${kx.toFixed(1)},0) rotate(${kopf.toFixed(1)} 4 -300)`);
    const w = (lehne * Math.PI) / 180, sx = -(SCH - HY) * Math.sin(w), sy = HY + (SCH - HY) * Math.cos(w), sw = 34 * gang * Math.sin(ph);
    const p1 = arm || [sx + 8 - sw * 1.3, sy + 122], p2 = arm2 || [sx + 8 + sw * 1.3, sy + 120]; setArm(a1, p1[0], p1[1], sx - 4, sy); setArm(a2, p2[0], p2[1], sx + 8, sy); } };
}
export function reihe(p, { x0 = -1100, x1 = 2300, y = 1240, h = [260, 420], farbe = '#15304f', kappe = '#6f8fb8', seed = 3, ab = [80, 170], op = 1 } = {}) {
  const g = S('g', { opacity: op }, p), r = mulberry32(seed);
  for (let x = x0; x < x1; x += lerp(ab[0], ab[1], r())) { const H = lerp(h[0], h[1], r()), b = H * 0.27; let d = '', k = '';
    for (let i = 0; i < 4; i++) { const yb = y - H * (0.1 + 0.22 * i), w = b * (1 - i * 0.21), yt = i === 3 ? y - H : yb - H * 0.38; d += `M${(x - w).toFixed(1)} ${yb.toFixed(1)} L${x.toFixed(1)} ${yt.toFixed(1)} L${(x + w).toFixed(1)} ${yb.toFixed(1)} Z `;
      k += `M${x.toFixed(1)} ${yt.toFixed(1)} L${(x - w * 0.55).toFixed(1)} ${lerp(yt, yb, 0.55).toFixed(1)} L${(x - w * 0.18).toFixed(1)} ${lerp(yt, yb, 0.44).toFixed(1)} L${(x + w * 0.3).toFixed(1)} ${lerp(yt, yb, 0.3).toFixed(1)} Z `; }
    S('rect', { x: x - 7, y: y - H * 0.12, width: 14, height: H * 0.12, fill: '#0a1524' }, g); S('path', { d, fill: farbe }, g); if (kappe) S('path', { d: k, fill: kappe, opacity: 0.7 }, g); }
  return g;
}
export function haus(p) { const g = S('g', {}, p); S('rect', { x: -360, y: -470, width: 520, height: 470, fill: '#a8553a' }, g); for (let j = 0; j < 9; j++) for (let i = 0; i < 6; i++) if ((i * 7 + j * 3) % 4 === 0) S('rect', { x: -350 + i * 86 + (j % 2) * 30, y: -460 + j * 50, width: 52, height: 18, rx: 3, fill: '#000', opacity: 0.1 }, g);
  S('path', { d: 'M-420 -450 L-100 -690 L220 -450 Z', fill: '#4a2a30' }, g); S('path', { d: 'M-440 -440 L-100 -700 L240 -440 L196 -440 L-100 -664 L-396 -440 Z', fill: '#f2f7fc' }, g);
  S('rect', { x: -320, y: -330, width: 150, height: 140, rx: 8, fill: '#f5f2e9' }, g); S('rect', { x: -308, y: -318, width: 126, height: 116, fill: '#ffd98a' }, g); S('rect', { x: -249, y: -318, width: 8, height: 116, fill: '#f5f2e9' }, g); S('rect', { x: -308, y: -264, width: 126, height: 8, fill: '#f5f2e9' }, g);
  S('rect', { x: -60, y: -300, width: 160, height: 300, rx: 8, fill: '#f5f2e9' }, g); S('rect', { x: -44, y: -284, width: 128, height: 284, fill: '#2f5d3a' }, g); S('circle', { cx: 62, cy: -140, r: 9, fill: F.gelb }, g); S('circle', { cx: 20, cy: -196, r: 34, fill: 'none', stroke: '#1d8a54', 'stroke-width': 16 }, g); S('circle', { cx: 20, cy: -164, r: 8, fill: F.rot }, g); S('rect', { x: -80, y: -14, width: 200, height: 18, fill: '#d9e3ee' }, g); return g; }
export function schneewolke(p, { n = 46, seed = 5 } = {}) { const g = S('g', {}, p), r = mulberry32(seed), P = []; for (let i = 0; i < n; i++) P.push({ e: S('circle', { fill: i % 3 ? '#ffffff' : '#d7e5f5' }, g), u: r(), v: 120 + 520 * r(), w: (r() - 0.5) * 420, r: 12 + 52 * r() * r(), k: i % 4 === 0 });
  return (t, t0, x0, x1, y, d = 1.5) => { const u = t - t0; zeig(g, u >= 0 && u < d); if (u < 0 || u >= d) return; P.forEach((q) => { const f = 1 - Math.exp(-3.2 * u), kl = q.k ? 0.28 : 1; q.e.setAttribute('cx', (lerp(x0, x1, q.u) + q.w * f).toFixed(1)); q.e.setAttribute('cy', (y - q.v * f * 0.75 + (q.k ? 900 : 190) * u * u).toFixed(1)); q.e.setAttribute('r', (q.r * kl * (0.5 + 1.1 * f)).toFixed(1)); q.e.setAttribute('opacity', (0.88 * Math.pow(1 - u / d, 1.2)).toFixed(3)); }); }; }
export function funken(p, { n = 14, seed = 4, farben = [F.gelb, '#ffffff', '#ff9a2e'] } = {}) {
  const r = mulberry32(seed), g = S('g', {}, p), P = [];
  for (let i = 0; i < n; i++) P.push({ c: S('circle', { fill: farben[i % farben.length] }, g), a: (i / n) * Math.PI * 2 + r() * 0.3, v: 120 + r() * 160, rr: 4 + r() * 6 });
  return { g, update(t, t0, x, y, s = 1, d = 0.7) {
    const k = (t - t0) / d; if (k <= 0 || k >= 1) { g.style.display = 'none'; return; } g.style.display = '';
    for (const q of P) { const e = eo3(k); q.c.setAttribute('cx', (x + Math.cos(q.a) * q.v * e * s).toFixed(1)); q.c.setAttribute('cy', (y + Math.sin(q.a) * q.v * e * s + 60 * k * k * s).toFixed(1));
      q.c.setAttribute('r', (q.rr * (1 - k) * s).toFixed(1)); q.c.setAttribute('opacity', (1 - k).toFixed(3)); } } };
}
export function fabrik(svg) {
  const g = S('g', {}, svg); g.style.display = 'none';
  S('rect', { width: 1080, height: 1920, fill: F.marke }, g); S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, g);
  S('rect', { y: 1215, width: 1080, height: 705, fill: '#123f7c' }, g);
  const rg = S('g', {}, g), R = []; for (let i = 0; i < 12; i++) R.push(S('circle', { fill: '#dbe8ff' }, rg));
  S('rect', { x: 668, y: 752, width: 64, height: 190, fill: '#0c2b57' }, g); S('rect', { x: 660, y: 740, width: 80, height: 22, rx: 4, fill: '#091f40' }, g);
  S('rect', { x: 772, y: 812, width: 54, height: 130, fill: '#0c2b57' }, g); S('rect', { x: 765, y: 800, width: 68, height: 20, rx: 4, fill: '#091f40' }, g);
  S('path', { d: 'M 150 1150 L 150 930 L 290 840 L 290 930 L 430 840 L 430 930 L 570 840 L 570 930 L 930 930 L 930 1150 Z', fill: '#0f3468' }, g);
  S('path', { d: 'M 290 840 L 290 930 L 150 930 Z M 430 840 L 430 930 L 290 930 Z M 570 840 L 570 930 L 430 930 Z', fill: '#16458a' }, g);
  for (let i = 0; i < 4; i++) S('rect', { x: 186 + i * 98, y: 968, width: 70, height: 78, rx: 8, fill: F.gelb, opacity: i % 2 ? 0.95 : 0.78 }, g);
  const lg = S('g', { transform: 'translate(752,1012)' }, g); S('rect', { x: -58, y: -58, width: 116, height: 116, rx: 22, fill: F.gelb }, lg);
  S('text', { x: 0, y: 38, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 104, fill: F.tinte }, lg, '!');
  const kg = S('g', {}, g), KS = []; for (let i = 0; i < 6; i++) { const k = S('g', {}, kg); S('rect', { x: -46, y: -92, width: 92, height: 92, rx: 16, fill: F.gelb }, k); S('rect', { x: -46, y: -22, width: 92, height: 22, fill: '#000', opacity: 0.12 }, k);
    S('text', { x: 0, y: -24, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 66, fill: F.tinte }, k, '!'); KS.push(k); }
  S('rect', { x: -30, y: 1150, width: 1140, height: 30, rx: 15, fill: '#07162e' }, g);
  const RO = []; for (let i = 0; i < 13; i++) { const r = S('g', {}, g); S('circle', { r: 16, fill: '#0b2247' }, r); S('rect', { x: -1.5, y: -12, width: 3, height: 24, fill: '#2a5ea8' }, r); RO.push(r); }
  return { g, update(t) { const u = t;
    for (let i = 0; i < 12; i++) { const ph = (u * 0.42 + i / 12) % 1, q = i % 2; R[i].setAttribute('cx', ((q ? 799 : 700) + Math.sin(ph * 5 + i) * 18 + ph * 46).toFixed(1)); R[i].setAttribute('cy', ((q ? 800 : 740) - ph * 150).toFixed(1)); R[i].setAttribute('r', (14 + ph * 34).toFixed(1)); R[i].setAttribute('opacity', (Math.min(1, ph * 6) * (1 - ph) * 0.9).toFixed(3)); }
    KS.forEach((k, i) => k.setAttribute('transform', `translate(${(mod(i * 240 + u * 250 + 60, 1440) - 180).toFixed(1)},1150)`));
    RO.forEach((r, i) => r.setAttribute('transform', `translate(${45 + i * 90},1199) rotate(${((u * 250 * 57.3) / 16).toFixed(1)})`)); } };
}

// Wolke, Ursprung = Mitte, ca. 560 × 300. zapfen(k) lässt Eiszapfen wachsen. set(x, y, sx, sy, r)
export function wolke(p, { farbe = '#f3f7fc', schatten = '#c3d3e6', dunkel = '#9db3cd', eis = true } = {}) {
  const g = S('g', {}, p), zg = S('g', {}, g), Z = [], r = mulberry32(7);
  if (eis) for (let i = 0; i < 11; i++) { const x = -215 + i * 43, w = 11 + r() * 9, l = 46 + r() * 92; const q = S('g', { transform: `translate(${x},92)` }, zg), e = S('g', {}, q); S('path', { d: `M ${-w} -20 L ${w} -20 Q ${w * 0.5} ${l * 0.5} 0 ${l} Q ${-w * 0.5} ${l * 0.5} ${-w} -20 Z`, fill: i % 2 ? '#bfe3f7' : '#dff3fd' }, e); S('path', { d: `M ${-w * 0.5} -20 L 0 -20 L ${-w * 0.15} ${l * 0.6} Z`, fill: '#fff', opacity: 0.8 }, e); Z.push(e); }
  const K = [[-190, 30, 92], [-95, -50, 118], [40, -84, 140], [165, -20, 112], [225, 46, 74], [0, 40, 120], [-110, 50, 90], [110, 52, 92]];
  for (const [x, y, q] of K) S('circle', { cx: x, cy: y + 12, r: q, fill: dunkel }, g);
  S('rect', { x: -282, y: 30, width: 580, height: 100, rx: 50, fill: dunkel }, g);
  for (const [x, y, q] of K) S('circle', { cx: x, cy: y, r: q, fill: schatten }, g); S('rect', { x: -282, y: 16, width: 580, height: 98, rx: 49, fill: schatten }, g);
  for (const [x, y, q] of K.slice(0, 5)) S('circle', { cx: x - 12, cy: y - 16, r: q * 0.84, fill: farbe }, g); S('rect', { x: -250, y: -6, width: 470, height: 60, rx: 30, fill: farbe }, g);
  S('ellipse', { cx: 2, cy: -150, rx: 58, ry: 22, fill: '#fff', opacity: 0.9, transform: 'rotate(-14 2 -150)' }, g);
  return { g, set(x, y, sx = 1, sy = sx, rot = 0) { g.setAttribute('transform', `translate(${x.toFixed(2)},${y.toFixed(2)}) rotate(${rot.toFixed(2)}) scale(${sx.toFixed(4)},${sy.toFixed(4)})`); },
    zapfen(k) { Z.forEach((e, i) => e.setAttribute('transform', `scale(1,${Math.max(0.001, eo3(clamp(k * 1.5 - i * 0.045))).toFixed(3)})`)); } };
}
// Schneekristall (sechs Arme mit Zweigen), Armlänge 300. wachs(k) = Wachstum 0..1
export function kristall(p, { farbe = '#ffffff', innen = '#8fd0f5', w = 18 } = {}) {
  const g = S('g', { 'stroke-linecap': 'round', fill: 'none' }, p), L = [];
  const lay = [[farbe, 1], [innen, 0.34]];
  for (const [f, m] of lay) for (let i = 0; i < 6; i++) { const ag = S('g', { transform: `rotate(${i * 60})`, stroke: f }, g);
    const add = (d, b, t0, t1) => L.push({ e: S('path', { d, 'stroke-width': (b * m).toFixed(1), pathLength: 100 }, ag), t0, t1 });
    add('M 0 0 L 0 -300', w, 0, 1);
    [[0.3, 92], [0.48, 120], [0.66, 96], [0.82, 56]].forEach(([u, l]) => { for (const s of [-1, 1]) { const y = -300 * u, dx = s * l * 0.866, dy = -l * 0.5; add(`M 0 ${y} L ${dx.toFixed(1)} ${(y + dy).toFixed(1)}`, w * 0.78, u, Math.min(1, u + 0.3));
      if (l > 90) add(`M ${(dx * 0.55).toFixed(1)} ${(y + dy * 0.55).toFixed(1)} l 0 -30`, w * 0.55, u + 0.16, Math.min(1, u + 0.34)); } }); }
  const hx = (r) => 'M ' + Array.from({ length: 6 }, (_, i) => `${(r * Math.sin(i * Math.PI / 3)).toFixed(1)} ${(-r * Math.cos(i * Math.PI / 3)).toFixed(1)}`).join(' L ') + ' Z';
  S('path', { d: hx(62), fill: farbe, stroke: farbe, 'stroke-width': 8 }, g); S('path', { d: hx(40), fill: innen, opacity: 0.75 }, g); S('path', { d: hx(20), fill: farbe }, g);
  const o = { g, set(x, y, s, r = 0) { tf(g, x, y, s, r); }, wachs(k) { for (const l of L) { const q = clamp((k - l.t0) / Math.max(0.01, l.t1 - l.t0)); l.e.style.display = q <= 0.004 ? 'none' : ''; l.e.setAttribute('stroke-dasharray', `${(100 * q).toFixed(1)} 300`); } } };
  o.wachs(1); return o;
}
// Kleine Kristalle als Schneefall (viele, leicht). menge 0..1 blendet Flocken nach und nach ein.
export function flocken(p, { n = 60, x0 = -100, y0 = 450, w = 1280, h = 900, seed = 3, r = [8, 20], v = [120, 260], farbe = '#ffffff' } = {}) {
  const rnd = mulberry32(seed), g = S('g', { stroke: farbe, 'stroke-linecap': 'round', fill: 'none' }, p), P = [];
  for (let i = 0; i < n; i++) { const q = lerp(r[0], r[1], rnd()); let d = ''; if (q > 11) for (let a = 0; a < 3; a++) { const c = Math.cos(a * Math.PI / 3) * q, s = Math.sin(a * Math.PI / 3) * q; d += `M${(-c).toFixed(1)} ${(-s).toFixed(1)}L${c.toFixed(1)} ${s.toFixed(1)}`; }
    const e = d ? S('path', { d, 'stroke-width': (q * 0.26).toFixed(1) }, g) : S('circle', { r: (q * 0.6).toFixed(1), fill: farbe, stroke: 'none' }, g); P.push({ e, bx: rnd() * w, by: rnd() * h, v: lerp(v[0], v[1], rnd()), ph: rnd() * 6.3, w: (rnd() - 0.5) * 120, o: 0.6 + 0.4 * rnd() }); }
  return { g, update(t, menge = 1, boden = 1e9) { P.forEach((q, i) => { const o = clamp(menge * n - i); if (o <= 0) { q.e.style.display = 'none'; return; } const y = y0 + mod(q.by + q.v * t, h); if (y > boden) { q.e.style.display = 'none'; return; } q.e.style.display = ''; const x = x0 + mod(q.bx - 22 * t + 22 * Math.sin(t * 1.1 + q.ph), w); tf(q.e, x, y, 1, q.w * t); q.e.setAttribute('opacity', (o * q.o * Math.min(1, (y - y0) / 80)).toFixed(3)); }); } };
}
// Großes Thermometer mit Skala (Ziffern). Ursprung = Kugelmitte, y(v) = Höhe zum Wert v. stand(v)
export function thermometer(p, { h = 560, vmax = 10, vmin = -60, ziffern = [0, -30, -60], rahmen = '#f5f2e9' } = {}) {
  const g = S('g', {}, p), y = (v) => -(105 + ((v - vmin) / (vmax - vmin)) * (h - 130));
  S('rect', { x: -58, y: -h - 10, width: 132, height: h + 40, rx: 60, fill: '#000', opacity: 0.22 }, g); S('circle', { cx: 8, cy: 10, r: 94, fill: '#000', opacity: 0.22 }, g);
  S('rect', { x: -64, y: -h - 20, width: 128, height: h + 40, rx: 64, fill: rahmen }, g); S('circle', { r: 94, fill: rahmen }, g);
  S('rect', { x: -26, y: -h + 16, width: 52, height: h, rx: 26, fill: '#26304a' }, g); S('circle', { r: 66, fill: '#26304a' }, g);
  const b = S('rect', { x: -17, width: 34, rx: 8 }, g), k = S('circle', { r: 54 }, g); S('circle', { cx: -18, cy: -18, r: 13, fill: '#fff', opacity: 0.55 }, g);
  for (let v = vmax; v >= vmin; v -= 10) { const gr = ziffern.includes(v); S('rect', { x: 72, y: y(v) - 4, width: gr ? 44 : 24, height: 8, rx: 4, fill: rahmen }, g); if (gr) S('text', { x: 128, y: y(v) + 20, 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 56, fill: rahmen }, g, String(v).replace('-', '−')); }
  const mix = (a, c, q) => `rgb(${a.map((x, i) => Math.round(lerp(x, c[i], q))).join(',')})`;
  return { g, y, stand(v) { const q = clamp((2 - v) / 28), f = mix([255, 75, 51], [70, 175, 255], q); b.setAttribute('y', y(v).toFixed(1)); b.setAttribute('height', (-y(v)).toFixed(1)); b.setAttribute('fill', f); k.setAttribute('fill', f); } };
}
export const TROPFEN = 'M 0 -52 C 12 -24 36 -6 36 18 A 36 36 0 0 1 -36 18 C -36 -6 -12 -24 0 -52 Z';
export function tropfen(p, farbe = '#58bdf5') { const g = S('g', {}, p); S('path', { d: TROPFEN, fill: farbe }, g); S('path', { d: 'M -20 14 A 22 22 0 0 0 -4 36', fill: 'none', stroke: '#fff', 'stroke-width': 8, 'stroke-linecap': 'round', opacity: 0.85 }, g); return g; }
// Einmachglas, Ursprung = Mitte der Unterkante. Inhalt in .innen (hinter dem Glas)
export function glas(p, b, h, deckel = '#ffd33d') {
  const g = S('g', {}, p); S('ellipse', { cx: 8, cy: 4, rx: b * 1.05, ry: 20, fill: '#000', opacity: 0.28 }, g);
  S('rect', { x: -b, y: -h, width: 2 * b, height: h, rx: 54, fill: '#cfeafc', opacity: 0.16 }, g); const innen = S('g', {}, g);
  S('rect', { x: -b, y: -h, width: 2 * b, height: h, rx: 54, fill: 'none', stroke: '#e6f5ff', 'stroke-width': 12, opacity: 0.9 }, g); S('rect', { x: -b + 30, y: -h + 70, width: 18, height: h * 0.5, rx: 9, fill: '#fff', opacity: 0.6 }, g);
  S('rect', { x: -b + 14, y: -h - 46, width: 2 * b - 28, height: 58, rx: 14, fill: deckel }, g); S('rect', { x: -b + 14, y: -h - 10, width: 2 * b - 28, height: 22, rx: 10, fill: '#000', opacity: 0.16 }, g); return { g, innen };
}
// Wetterradar: Ringe, Zeiger, Echos. update(u)
export function radar(p, R = 290, seed = 5) {
  const g = S('g', {}, p), r = mulberry32(seed), E = []; S('circle', { r: R + 34, fill: '#0a1426' }, g); S('circle', { r: R + 20, fill: 'none', stroke: '#f5f2e9', 'stroke-width': 14 }, g); S('circle', { r: R, fill: '#0c3b3a' }, g);
  for (let i = 0; i < 34; i++) { const a = r() * 6.283, q = R * (0.15 + 0.7 * Math.sqrt(r())); E.push({ e: S('circle', { cx: (Math.cos(a) * q).toFixed(1), cy: (Math.sin(a) * q).toFixed(1), r: (9 + r() * 20).toFixed(1), fill: i % 3 ? '#c9f3ff' : '#ffffff' }, g), a }); }
  for (const q of [0.33, 0.66, 1]) S('circle', { r: R * q, fill: 'none', stroke: '#2fc27b', 'stroke-width': 4, opacity: 0.6 }, g); S('path', { d: `M ${-R} 0 L ${R} 0 M 0 ${-R} L 0 ${R}`, stroke: '#2fc27b', 'stroke-width': 4, opacity: 0.4 }, g);
  const z = S('g', {}, g); for (let i = 0; i < 12; i++) { const a = -i * 5 * Math.PI / 180, b = a - 5.3 * Math.PI / 180; S('path', { d: `M 0 0 L ${(R * Math.cos(a)).toFixed(1)} ${(R * Math.sin(a)).toFixed(1)} L ${(R * Math.cos(b)).toFixed(1)} ${(R * Math.sin(b)).toFixed(1)} Z`, fill: '#5dffab', opacity: (0.5 * (1 - i / 12)).toFixed(2) }, z); } S('path', { d: `M 0 0 L ${R} 0`, stroke: '#d8ffe9', 'stroke-width': 8, 'stroke-linecap': 'round' }, z); S('circle', { r: 16, fill: '#d8ffe9' }, g);
  return { g, update(u) { const w = u * 3.6; z.setAttribute('transform', `rotate(${((w * 57.2958) % 360).toFixed(1)})`); for (const q of E) { const d = mod(w - q.a, 6.283) / 6.283; q.e.setAttribute('opacity', (0.18 + 0.82 * Math.pow(1 - d, 1.6)).toFixed(3)); } } };
}
// Forschungsstation auf Stelzen (Fantasie, ohne Flagge), Ursprung = Mitte am Boden, ca. 620 × 330
export function station(p) {
  const g = S('g', {}, p); S('ellipse', { cx: 0, cy: 6, rx: 350, ry: 20, fill: '#5f86ad', opacity: 0.4 }, g);
  for (const x of [-230, -80, 80, 230]) { S('path', { d: `M ${x - 34} 0 L ${x} -120 L ${x + 34} 0`, fill: 'none', stroke: '#3a4a66', 'stroke-width': 13, 'stroke-linejoin': 'round' }, g); S('rect', { x: x - 48, y: -8, width: 96, height: 14, rx: 7, fill: '#2a3650' }, g); }
  S('rect', { x: -310, y: -262, width: 620, height: 150, rx: 44, fill: '#e2452f' }, g); S('rect', { x: -310, y: -170, width: 620, height: 58, rx: 29, fill: '#b12f20' }, g); S('rect', { x: -296, y: -276, width: 592, height: 34, rx: 17, fill: '#fff' }, g);
  for (let i = 0; i < 6; i++) S('rect', { x: -252 + i * 88, y: -222, width: 58, height: 46, rx: 14, fill: '#ffe08a' }, g); S('rect', { x: 130, y: -350, width: 110, height: 84, rx: 18, fill: '#b12f20' }, g); S('rect', { x: 122, y: -360, width: 126, height: 22, rx: 11, fill: '#fff' }, g);
  S('rect', { x: -200, y: -420, width: 9, height: 150, fill: '#3a4a66' }, g); S('path', { d: 'M -246 -400 A 52 52 0 0 0 -160 -356 Z', fill: '#dfe9f3' }, g); return g;
}
export function kaktus(p) { const g = S('g', { 'stroke-linecap': 'round', fill: 'none' }, p); S('ellipse', { cx: 0, cy: 4, rx: 110, ry: 14, fill: '#1d3f66', opacity: 0.4 }, g);
  for (const [c, dx, w] of [['#2d7d6d', 0, 84], ['#43a18b', -10, 54]]) { S('path', { d: `M ${dx} -6 L ${dx} -330`, stroke: c, 'stroke-width': w }, g); S('path', { d: `M ${dx} -120 L ${dx - 120} -120 L ${dx - 120} -230`, stroke: c, 'stroke-width': w * 0.66, 'stroke-linejoin': 'round' }, g); S('path', { d: `M ${dx} -170 L ${dx + 116} -170 L ${dx + 116} -280`, stroke: c, 'stroke-width': w * 0.66, 'stroke-linejoin': 'round' }, g); }
  S('path', { d: 'M -34 -346 Q 0 -396 34 -346 Q 20 -330 0 -336 Q -20 -330 -34 -346 Z M -150 -240 Q -120 -276 -92 -240 Q -120 -228 -150 -240 Z M 88 -290 Q 116 -326 146 -290 Q 116 -278 88 -290 Z', fill: '#fff' }, g); for (let i = 0; i < 6; i++) S('path', { d: `M ${i % 2 ? 22 : -26} ${-70 - i * 42} l ${i % 2 ? 22 : -22} -10`, stroke: '#eafff6', 'stroke-width': 5 }, g); return g; }
// Antarktis von oben (Polkarte, Küste grob nach Längen-/Breitengraden). R = Pixel pro Breitengrad
export function antarktis(p, R = 13) {
  const C = [[-57, -63.3], [-62, -66], [-67, -69], [-75, -73], [-88, -73], [-100, -73], [-113, -74.5], [-130, -75], [-148, -77], [-160, -78.5], [-178, -78.3], [165, -77.5], [170, -72], [158, -69.5], [145, -67], [130, -66.2], [112, -66], [98, -66.5], [85, -67], [74, -70], [68, -68], [55, -66.5], [42, -68.5], [28, -70], [10, -70.3], [-8, -71], [-20, -74], [-32, -78], [-50, -78.5], [-61, -75], [-61, -70], [-58, -65]];
  const q = C.map(([l, b]) => [(90 + b) * R * Math.sin(l * Math.PI / 180), -(90 + b) * R * Math.cos(l * Math.PI / 180)]), d = 'M ' + q.map((x) => x.map((v) => v.toFixed(1)).join(' ')).join(' L ') + ' Z';
  const g = S('g', {}, p); S('path', { d, fill: '#0a3a66', transform: 'translate(14,18)', opacity: 0.6 }, g); S('path', { d, fill: '#ffffff', stroke: '#ffffff', 'stroke-width': 14, 'stroke-linejoin': 'round' }, g); S('path', { d, fill: '#cfe3f4', transform: 'scale(0.8) translate(18,-14)' }, g); S('path', { d, fill: '#e9f3fb', transform: 'scale(0.55) translate(34,-26)' }, g); return g;
}
