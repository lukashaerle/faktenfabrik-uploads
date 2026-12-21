// Büro, Feiertage, Urlaub für STIL FLACH (seit 22.12.2026, aus ep_20261222_1130). Alles hängt nur von t ab; im SVG nur Ziffern.
import { clamp, lerp, mulberry32 } from '../stil3d/core/util.js';
import { S, F } from './flach.js';
import { tf, op, zeig } from './objekte.js';

// Schreibtisch mit Laptop (Bildschirm flackert beim Tippen) und Tasse. Ursprung = Mitte Unterkante, ca. 560 breit, Platte bei y −300.
export function schreibtisch(p, { holz = '#8a5a34', hell = '#a8703f' } = {}) {
  const g = S('g', {}, p); S('ellipse', { cy: 6, rx: 300, ry: 16, fill: '#000', opacity: 0.28 }, g);
  for (const x of [-250, 220]) S('rect', { x, y: -290, width: 30, height: 290, rx: 6, fill: '#5e3c22' }, g);
  S('rect', { x: -40, y: -290, width: 250, height: 200, rx: 8, fill: '#6e4628' }, g); for (const y of [-260, -190]) S('rect', { x: 50, y, width: 70, height: 12, rx: 6, fill: F.gelb, opacity: 0.8 }, g);
  S('rect', { x: -280, y: -320, width: 560, height: 36, rx: 10, fill: holz }, g); S('rect', { x: -280, y: -320, width: 560, height: 12, rx: 6, fill: hell }, g);
  const lap = S('g', { transform: 'translate(-60,-320)' }, g); S('path', { d: 'M -130 0 L -100 -12 H 100 L 130 0 Z', fill: '#c9d1dc' }, lap);
  S('path', { d: 'M -96 -14 L -110 -170 Q -111 -178 -102 -178 H 102 Q 111 -178 110 -170 L 96 -14 Z', fill: '#39445a' }, lap);
  const schirm = S('path', { d: 'M -88 -26 L -99 -164 H 99 L 88 -26 Z', fill: '#7fc4f0' }, lap); const zeilen = [];
  for (let i = 0; i < 4; i++) zeilen.push(S('rect', { x: -74, y: -146 + i * 28, width: 0, height: 10, rx: 5, fill: '#1c4f8a' }, lap));
  const tasse = S('g', { transform: 'translate(170,-320)' }, g); S('rect', { x: -26, y: -62, width: 52, height: 62, rx: 10, fill: '#e0382c' }, tasse); S('path', { d: 'M 24 -48 Q 50 -46 48 -24 Q 46 -8 24 -12', fill: 'none', stroke: '#e0382c', 'stroke-width': 9 }, tasse);
  const dampf = [0, 1].map((i) => S('path', { d: 'M0 0 q -10 -16 0 -32 q 10 -16 0 -32', fill: 'none', stroke: '#fff', 'stroke-width': 6, 'stroke-linecap': 'round', opacity: 0.4, transform: `translate(${-8 + 16 * i},-70)` }, tasse));
  return { g, set(x, y, s = 1) { tf(g, x, y, s); },
    update(t, tipp = 1) { zeilen.forEach((z, i) => { const w = tipp ? (((t * 90 + i * 57) % 170) + 10) : 150 - i * 20; z.setAttribute('width', w.toFixed(1)); }); schirm.setAttribute('fill', tipp && Math.sin(t * 13) > 0.6 ? '#93d0f5' : '#7fc4f0');
      dampf.forEach((d, i) => { const u = (t * 0.6 + i * 0.5) % 1; d.setAttribute('opacity', (0.45 * Math.sin(Math.PI * u)).toFixed(3)); d.setAttribute('transform', `translate(${-8 + 16 * i},${(-70 - 24 * u).toFixed(1)})`); }); } };
}

// Weihnachtsbaum mit Kugeln und blinkenden Lichtern, Ursprung = Mitte Unterkante, ca. 300 breit, 470 hoch. update(t)
export function baum(p, { seed = 9 } = {}) {
  const g = S('g', {}, p), r = mulberry32(seed); S('ellipse', { cy: 4, rx: 150, ry: 14, fill: '#000', opacity: 0.3 }, g);
  S('rect', { x: -60, y: -70, width: 120, height: 70, rx: 10, fill: '#c0392b' }, g); S('rect', { x: -60, y: -70, width: 120, height: 16, rx: 8, fill: '#e0573f' }, g);
  const lagen = [[-80, 150, 150], [-180, 120, 130], [-270, 90, 120]];
  for (const [y, b, h] of lagen) { S('path', { d: `M ${-b} ${y} L 0 ${y - h} L ${b} ${y} Z`, fill: '#1f7a45' }, g); S('path', { d: `M 0 ${y - h} L ${b} ${y} L ${b * 0.25} ${y} Z`, fill: '#000', opacity: 0.14 }, g); }
  const L = []; for (let i = 0; i < 16; i++) { const lg = lagen[i % 3], k = r(), x = lerp(-lg[1] * 0.8, lg[1] * 0.8, k) * (0.5 + 0.5 * r()), y = lg[0] - 10 - r() * 50; L.push({ e: S('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: i % 4 ? 9 : 14, fill: i % 4 ? '#ffe28a' : ['#e0382c', '#3f8cff', '#ffd33d'][i % 3] }, g), ph: r() * 6.3, licht: i % 4 !== 0 }); }
  const stern = S('path', { d: 'M0 -34 L9 -10 L34 -10 L14 5 L21 30 L0 15 L-21 30 L-14 5 L-34 -10 L-9 -10 Z', fill: F.gelb, transform: 'translate(0,-392)' }, g);
  return { g, set(x, y, s = 1) { tf(g, x, y, s); }, update(t) { for (const q of L) if (q.licht) q.e.setAttribute('opacity', (0.55 + 0.45 * Math.sin(t * 4 + q.ph)).toFixed(3)); stern.setAttribute('transform', `translate(0,-392) scale(${(1 + 0.06 * Math.sin(t * 3)).toFixed(3)})`); } };
}

// Fenster mit Nachthimmel (Schneefall von außen über schnee() in einer eigenen Gruppe). Ursprung = Mitte, b × h
export function fenster(p, { b = 360, h = 380, himmel = ['#0b1a3a', '#24407a'] } = {}) {
  const g = S('g', {}, p); S('rect', { x: -b / 2 - 18, y: -h / 2 - 18, width: b + 36, height: h + 36, rx: 12, fill: '#f5f2e9' }, g);
  S('rect', { x: -b / 2, y: -h / 2, width: b, height: h, fill: himmel[1] }, g); S('rect', { x: -b / 2, y: -h / 2, width: b, height: h * 0.55, fill: himmel[0] }, g);
  S('path', { d: `M ${-b / 2} ${h / 2} Q ${-b / 4} ${h / 2 - 50} 0 ${h / 2 - 30} T ${b / 2} ${h / 2 - 40} V ${h / 2} Z`, fill: '#dfe9f5' }, g);
  const innen = S('g', {}, g); S('rect', { x: -6, y: -h / 2, width: 12, height: h, fill: '#f5f2e9' }, g); S('rect', { x: -b / 2, y: -6, width: b, height: 12, fill: '#f5f2e9' }, g);
  S('rect', { x: -b / 2 - 30, y: h / 2 + 14, width: b + 60, height: 22, rx: 8, fill: '#dfe6f0' }, g); return { g, innen };
}

// Aktentasche, Ursprung = Mitte Unterkante, ca. 200 breit
export function aktentasche(p, { farbe = '#6e4628', hell = '#8a5a34' } = {}) {
  const g = S('g', {}, p); S('ellipse', { cy: 4, rx: 110, ry: 10, fill: '#000', opacity: 0.25 }, g);
  S('path', { d: 'M -40 -150 V -175 Q -40 -190 -25 -190 H 25 Q 40 -190 40 -175 V -150', fill: 'none', stroke: '#3a2614', 'stroke-width': 14 }, g);
  S('rect', { x: -100, y: -150, width: 200, height: 150, rx: 18, fill: farbe }, g); S('rect', { x: -100, y: -150, width: 200, height: 46, rx: 18, fill: hell }, g);
  S('rect', { x: -18, y: -116, width: 36, height: 26, rx: 6, fill: F.gelb }, g); return g;
}

// Wanduhr, Ursprung = Mitte, Radius R. zeit(h, m): Zeiger stellen. Ziffern 12 / 3 / 6 / 9.
export function wanduhr(p, R = 220) {
  const g = S('g', {}, p); S('circle', { cx: 10, cy: 14, r: R + 18, fill: '#000', opacity: 0.25 }, g); S('circle', { r: R + 18, fill: '#2a303c' }, g); S('circle', { r: R, fill: '#fbf7ea' }, g);
  for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; S('rect', { x: -5, y: -R + 14, width: 10, height: i % 3 ? 22 : 38, rx: 5, fill: '#1c2433', transform: `rotate(${i * 30})` }, g); }
  const ZI = { 'font-family': 'FF Inter Display', 'font-weight': 900, 'text-anchor': 'middle', fill: '#1c2433', 'font-size': R * 0.24 };
  for (const [z, a] of [['12', 0], ['3', 90], ['6', 180], ['9', 270]]) { const w = (a * Math.PI) / 180, rr = R * 0.66; S('text', { ...ZI, x: (Math.sin(w) * rr).toFixed(1), y: (-Math.cos(w) * rr + R * 0.085).toFixed(1) }, g, z); }
  const feld = S('path', { fill: F.gelb, opacity: 0.55 }, g);
  const hz = S('rect', { x: -12, y: -R * 0.5, width: 24, height: R * 0.58, rx: 12, fill: '#1c2433' }, g), mz = S('rect', { x: -8, y: -R * 0.78, width: 16, height: R * 0.86, rx: 8, fill: '#1c2433' }, g);
  S('circle', { r: 18, fill: F.rot }, g);
  return { g, set(x, y, s = 1, r = 0) { tf(g, x, y, s, r); },
    zeit(h, m) { hz.setAttribute('transform', `rotate(${(((h % 12) + m / 60) * 30).toFixed(2)})`); mz.setAttribute('transform', `rotate(${(m * 6).toFixed(2)})`); },
    // farbiges Tortenstück von Stunde a bis b (0 = 12 Uhr); k = 0..1 Anteil gezeichnet
    feld(a, b, k = 1) { if (k <= 0.001) { feld.setAttribute('d', ''); return; } const w0 = (a * Math.PI) / 6, w1 = w0 + ((b - a) * Math.PI / 6) * k, rr = R * 0.96, gross = (w1 - w0) > Math.PI ? 1 : 0;
      feld.setAttribute('d', `M0 0 L ${(Math.sin(w0) * rr).toFixed(1)} ${(-Math.cos(w0) * rr).toFixed(1)} A ${rr} ${rr} 0 ${gross} 1 ${(Math.sin(w1) * rr).toFixed(1)} ${(-Math.cos(w1) * rr).toFixed(1)} Z`); } };
}

// Lupe, Ursprung = Glasmitte, Radius r; Griff nach rechts unten
export function lupe(p, r = 110) {
  const g = S('g', {}, p); S('rect', { x: r * 0.72, y: -18, width: r * 1.5, height: 36, rx: 18, fill: '#5e3c22', transform: 'rotate(45)' }, g);
  S('circle', { r: r + 14, fill: '#dfe6f0' }, g); S('circle', { r, fill: '#bfe6ff', opacity: 0.35 }, g); S('path', { d: `M ${-r * 0.55} ${-r * 0.25} A ${r * 0.6} ${r * 0.6} 0 0 1 ${-r * 0.15} ${-r * 0.62}`, fill: 'none', stroke: '#fff', 'stroke-width': 12, 'stroke-linecap': 'round', opacity: 0.8 }, g); return g;
}

// Reisekoffer (Urlaub), Ursprung = Mitte Unterkante, ca. 260 × 340
export function koffer(p, { farbe = '#2fa8c9', dunkel = '#1f7f99' } = {}) {
  const g = S('g', {}, p); S('ellipse', { cy: 4, rx: 140, ry: 12, fill: '#000', opacity: 0.25 }, g);
  S('path', { d: 'M -40 -340 V -380 Q -40 -396 -24 -396 H 24 Q 40 -396 40 -380 V -340', fill: 'none', stroke: '#1c2433', 'stroke-width': 16 }, g);
  S('rect', { x: -130, y: -340, width: 260, height: 320, rx: 30, fill: farbe }, g); for (const x of [-70, 0, 70]) S('rect', { x: x - 8, y: -330, width: 16, height: 300, rx: 8, fill: dunkel }, g);
  for (const x of [-90, 90]) S('circle', { cx: x, cy: -8, r: 16, fill: '#1c2433' }, g);
  S('circle', { cx: -60, cy: -250, r: 34, fill: F.gelb }, g); S('path', { d: 'M -60 -250 m -52 0 h 104 M -60 -250 m 0 -52 v 104', stroke: F.gelb, 'stroke-width': 8, opacity: 0.6 }, g);
  S('rect', { x: 20, y: -140, width: 90, height: 56, rx: 10, fill: '#e0382c', transform: 'rotate(-12 65 -112)' }, g); return g;
}
