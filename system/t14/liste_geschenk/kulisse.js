// KULISSE „Fließband“: Der Gegenstand der Zeile fährt ein, die Presse stempelt ihn genau auf ctx.tW[i], dann fährt er weiter.
// Oben hängen so viele Lampen, wie die Liste Zeilen hat; jede geht mit ihrer Folge an. Neu pro Folge: GEGENSTAENDE (und Farben der Wand).
import { clamp, lerp, pr, eo3, back, mulberry32 } from '../stil3d/core/util.js';
import { S, F } from '../flach/flach.js';
import { puls, zeig, tf } from '../flach/objekte.js';

const ART = { geld: '#ffd33d', rot: '#ff5a40', gruen: '#3fd68a', weiss: '#f5f2e9' }, Y = 1792, MITTE = 470;   // Y = Oberkante Band
const L = (p, d, farbe, w, mehr = {}) => S('path', { d, fill: 'none', stroke: farbe, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...mehr }, p);
const R = (p, x, y, w, h, fill, rx = 6, mehr = {}) => S('rect', { x, y, width: w, height: h, rx, fill, ...mehr }, p);

// ---------- die acht Gegenstände: Ursprung = Mitte unten auf dem Band, Breite bis 230, Höhe bis 210. Rückgabe optional: (t) => Bewegung.
const GEGENSTAENDE = [
  (g) => {   // 1 kaputter Roboter: Feder springt aus dem Kopf, ein Auge aus
    R(g, -62, -118, 124, 92, '#5aa9e6', 16); R(g, -48, -26, 30, 26, '#33475f', 6); R(g, 18, -26, 30, 26, '#33475f', 6); R(g, -40, -100, 80, 44, '#12324d', 8);
    L(g, 'M -28 -78 H -6 L 2 -90 L 12 -64 L 20 -78 H 30', '#ff8a5c', 5); const k = S('g', {}, g); R(k, -46, -196, 92, 64, '#7cc0f2', 14); S('circle', { cx: -20, cy: -164, r: 11, fill: '#fff3b0' }, k); L(k, 'M 12 -172 L 28 -156 M 28 -172 L 12 -156', '#12324d', 6);
    L(k, 'M -20 -144 Q 0 -152 20 -144', '#12324d', 5); L(g, 'M 0 -118 l -14 -5 l 28 -6 l -14 -4', '#c9d1d9', 5); L(g, 'M -62 -92 L -92 -58', '#33475f', 12); L(g, 'M 62 -92 L 84 -128', '#33475f', 12);
    return (t) => k.setAttribute('transform', `rotate(${(9 * Math.sin(t * 9)).toFixed(2)} 0 -120)`); },
  (g) => {   // 2 Reparieren: Zahnrad und Schraubenschlüssel
    const z = S('g', {}, g); for (let i = 0; i < 8; i++) R(z, -13, -78, 26, 156, '#c9d1d9', 5, { transform: `rotate(${i * 22.5})` }); S('circle', { r: 58, fill: '#c9d1d9' }, z); S('circle', { r: 24, fill: '#22386a' }, z);
    const w = S('g', {}, g); R(w, -13, -96, 26, 130, F.gelb, 10); S('path', { d: 'M -34 -128 A 38 38 0 1 0 34 -128 L 14 -112 V -92 H -14 V -112 Z', fill: F.gelb }, w);
    return (t) => { z.setAttribute('transform', `translate(-34,-80) rotate(${(t * 60).toFixed(1)})`); w.setAttribute('transform', `translate(62,-34) rotate(${(24 + 10 * Math.sin(t * 5)).toFixed(1)})`); }; },
  (g) => {   // 3 Beweis: Waage
    R(g, -52, -12, 104, 12, '#8a97a8', 6); R(g, -6, -172, 12, 164, '#c9d1d9', 4); const b = S('g', {}, g); R(b, -96, -6, 192, 11, F.gelb, 5); S('circle', { r: 12, fill: F.gelb }, b);
    const s = [-88, 88].map((x) => { const q = S('g', {}, g); L(q, 'M 0 0 L -30 62 M 0 0 L 30 62', '#c9d1d9', 4); S('path', { d: 'M -40 62 H 40 A 40 26 0 0 1 -40 62 Z', fill: x < 0 ? '#ff5a40' : '#3fd68a' }, q); return [x, q]; });
    return (t) => { const a = 0.17 * Math.sin(t * 2.6); b.setAttribute('transform', `translate(0,-168) rotate(${(a * 57.3).toFixed(2)})`); s.forEach(([x, q]) => q.setAttribute('transform', `translate(${(x * Math.cos(a)).toFixed(1)},${(-168 + x * Math.sin(a)).toFixed(1)})`)); }; },
  (g) => {   // 4 Kassenbon mit großem Fragezeichen
    const q = S('g', {}, g); S('path', { d: 'M -56 0 V -190 H 56 V 0 L 42 -12 L 28 0 L 14 -12 L 0 0 L -14 -12 L -28 0 L -42 -12 Z', fill: '#f5f2e9' }, q); for (let i = 0; i < 3; i++) { R(q, -40, -172 + i * 20, 46, 7, '#b9b4a4', 3); R(q, 18, -172 + i * 20, 22, 7, '#b9b4a4', 3); }
    L(q, 'M -20 -84 Q -20 -108 2 -108 Q 24 -108 24 -88 Q 24 -72 2 -64 V -50', '#ff5a40', 12); S('circle', { cx: 2, cy: -30, r: 7.5, fill: '#ff5a40' }, q);
    return (t) => q.setAttribute('transform', `rotate(${(4 * Math.sin(t * 4)).toFixed(2)})`); },
  (g) => {   // 5 offener, leerer Karton
    S('path', { d: 'M -92 -112 L -70 0 H 70 L 92 -112 Z', fill: '#c98f4e' }, g); S('path', { d: 'M -92 -112 H 92 L 70 -88 H -70 Z', fill: '#7d5429' }, g); const a = S('path', { fill: '#dba561' }, g), b = S('path', { fill: '#dba561' }, g); R(g, -13, -112, 26, 112, '#e8c48f', 0); R(g, 26, -48, 34, 28, '#f5f2e9', 3);
    return (t) => { const h = 26 + 9 * Math.sin(t * 5); a.setAttribute('d', `M -92 -112 L -136 ${(-112 - h).toFixed(1)} L -66 ${(-124 - h).toFixed(1)} L -20 -112 Z`); b.setAttribute('d', `M 92 -112 L 136 ${(-112 - h).toFixed(1)} L 66 ${(-124 - h).toFixed(1)} L 20 -112 Z`); }; },
  (g) => {   // 6 der Laden mit Markise
    R(g, -96, -138, 192, 138, '#e9dcc3', 6); R(g, -78, -92, 74, 60, '#9fd8f0', 5); R(g, 18, -96, 52, 96, '#7a4f2c', 4); S('circle', { cx: 60, cy: -48, r: 4.5, fill: F.gelb }, g); for (let i = 0; i < 6; i++) S('path', { d: `M ${-108 + i * 36} -172 h 36 v 34 a 18 18 0 0 1 -36 0 Z`, fill: i % 2 ? '#fff' : '#e0382c' }, g); R(g, -112, -182, 224, 14, '#b52a20', 4);
    const l = R(g, -78, -92, 74, 60, '#fff3b0', 5); return (t) => l.setAttribute('opacity', (0.35 + 0.35 * Math.sin(t * 6)).toFixed(2)); },
  (g) => {   // 7 online bestellt: Paket mit Rücksende-Pfeil
    R(g, -84, -128, 168, 128, '#c98f4e', 8); R(g, -14, -128, 28, 128, '#e8c48f', 0); R(g, -68, -44, 46, 30, '#f5f2e9', 3); const p = S('g', {}, g); S('circle', { r: 42, fill: '#1f5fb0' }, p); L(p, 'M 18 14 A 23 23 0 1 1 20 -12 M 22 -28 L 21 -10 L 3 -13', '#fff', 8);
    return (t) => p.setAttribute('transform', `translate(44,-116) rotate(${(-t * 80 % 360).toFixed(1)})`); },
  (g) => {   // 8 hässlicher Weihnachtspullover
    S('path', { d: 'M -56 -176 L -112 -110 L -84 -84 L -64 -104 V 0 H 64 V -104 L 84 -84 L 112 -110 L 56 -176 Q 0 -150 -56 -176 Z', fill: '#2f9e5b' }, g); L(g, 'M -30 -172 Q 0 -152 30 -172', '#1f6f3f', 9); for (let i = 0; i < 6; i++) L(g, `M ${-58 + i * 20} -22 l 10 -12 l 10 12`, '#ff5a40', 5);
    S('ellipse', { cx: 0, cy: -84, rx: 32, ry: 28, fill: '#8a5a34' }, g); L(g, 'M -20 -106 L -34 -132 M -28 -120 L -44 -122 M 20 -106 L 34 -132 M 28 -120 L 44 -122', '#5d3a1e', 6); for (const x of [-12, 12]) S('circle', { cx: x, cy: -92, r: 5, fill: '#15171c' }, g); const n = S('circle', { cx: 0, cy: -74, r: 11, fill: '#ff5a40' }, g);
    return (t) => n.setAttribute('r', (11 + 3 * Math.max(0, Math.sin(t * 8))).toFixed(1)); },
];

export default {
  toene: (ctx) => ctx.tW.map((w) => [+(w - 0.12).toFixed(3), 'swipe', 0.35]),
  bau({ svg, defs, ctx }) {
    const { N } = ctx, c = {}, rnd = mulberry32(3);
    // Lampen oben (eine je Zeile)
    L(svg, 'M 0 40 Q 270 96 540 74 T 1080 40', '#2b3a5e', 7); c.lampen = Array.from({ length: N }, (_, i) => { const x = 86 + i * (908 / (N - 1)), y = 92 + 14 * Math.sin(i * 1.7), g = S('g', { transform: `translate(${x.toFixed(1)},${y.toFixed(1)})` }, svg); const s = S('circle', { cy: 38, r: 54, fill: '#fff', opacity: 0 }, g); R(g, -10, -18, 20, 26, '#2b3a5e', 4); const k = S('circle', { cy: 32, r: 25, fill: '#24314f' }, g); return { s, k }; });
    // Fabrikwand unten
    const w = S('g', {}, svg); R(w, 0, 1500, 1080, 420, '#101a33', 0); for (let i = 0; i < 7; i++) { const x = 24 + i * 156; R(w, x, 1530, 112, 84, '#1a2747', 8); R(w, x + 8, 1538, 44, 32, i % 3 ? '#22345f' : '#ffdf9a', 3, { opacity: i % 3 ? 1 : 0.55 }); R(w, x + 60, 1538, 44, 32, '#22345f', 3); }
    for (let i = 0; i < 22; i++) S('circle', { cx: (1080 * rnd()).toFixed(0), cy: (1640 + 120 * rnd()).toFixed(0), r: (1.5 + 2 * rnd()).toFixed(1), fill: '#3a4c7d' }, w);
    // Band, Rollen
    R(svg, -20, Y, 1120, 30, '#2a3040', 8); c.noppen = S('g', {}, svg); for (let i = -1; i < 16; i++) R(c.noppen, i * 80, Y + 8, 40, 9, '#454e64', 4); R(svg, -20, Y + 30, 1120, 98, '#1a2030', 0);
    c.rollen = Array.from({ length: 8 }, (_, i) => { const g = S('g', {}, svg); S('circle', { r: 27, fill: '#454e64' }, g); S('circle', { r: 9, fill: '#1a2030' }, g); R(g, -25, -3, 50, 6, '#1a2030', 2); g._x = 70 + i * 135; return g; });
    // Gegenstände mit Stempelmarke
    c.dinge = Array.from({ length: N }, (_, i) => { const g = S('g', {}, svg), m = S('g', {}, g), set = GEGENSTAENDE[i](m) || (() => {}), st = S('g', {}, g), f = ART[ctx.art(i)]; S('circle', { r: 40, fill: '#0b1430', opacity: 0.72 }, st); S('circle', { r: 40, fill: 'none', stroke: f, 'stroke-width': 9 }, st);
      L(st, ctx.art(i) === 'rot' ? 'M -15 -15 L 15 15 M 15 -15 L -15 15' : 'M -18 1 L -5 15 L 19 -13', f, 10); return { g, m, set, st }; });
    // Presse
    const cp = S('clipPath', { id: 'presse' }, defs); S('rect', { x: 0, y: 1496, width: 1080, height: 424 }, cp); const ph = S('g', { 'clip-path': 'url(#presse)' }, svg);
    c.presse = S('g', {}, ph); R(c.presse, -17, -560, 34, 470, '#8a97a8', 4); R(c.presse, -92, -96, 184, 62, F.gelb, 12); for (let i = 0; i < 5; i++) S('path', { d: `M ${-84 + i * 38} -34 l 20 -62 h 18 l -20 62 Z`, fill: '#111318' }, c.presse); R(c.presse, -74, -36, 148, 22, '#c9d1d9', 5);
    R(svg, MITTE - 120, 1470, 240, 44, '#33415f', 12); R(svg, MITTE - 34, 1500, 68, 22, '#24314f', 5); for (const x of [-96, 96]) S('circle', { cx: MITTE + x, cy: 1492, r: 7, fill: '#8a97a8' }, svg);   // Maschinenkasten über der Presse
    c.staub = Array.from({ length: 10 }, (_, i) => S('circle', { r: 9 + 5 * (i % 3), fill: '#cfdbe8' }, svg)); return c;
  },
  bild(t, c, ctx) {
    const { N, karte, tA, tW, tEnde, aktiv, tFrage, tKern, art } = ctx, a = aktiv(t);
    c.lampen.forEach((l, i) => { const an = karte || t >= tW[i] ? 1 : 0, p = puls(t, tKern + 0.05 * i, 0.3), f = an ? ART[art(i)] : p > 0.05 ? '#ffe28a' : '#24314f'; l.k.setAttribute('fill', f); l.s.setAttribute('fill', f); l.s.setAttribute('opacity', (an ? 0.2 + 0.05 * Math.sin(t * 5 + i) + 0.35 * puls(t, tW[i], 0.4) : 0.25 * p).toFixed(3)); });
    const v = karte || t < tA[0] || t >= tFrage ? 1 : 0; let weg = 0, stoss = -1;
    c.dinge.forEach((d, i) => {
      let x = -9999, gest = karte || t >= tW[i], q = 0;
      if (karte) { const r = 300 * N; x = (((150 + i * 300 + 120 * t) % r) + r) % r - 160; }
      else if (t < tA[0]) { x = 120 + i * 330 + 95 * t; gest = false; if (i === 0 && t > tA[0] - 0.5) x += 0; }
      else if (t >= tFrage) { const r = 300 * N; x = (((-140 - i * 300 + 330 * (t - tFrage)) % r) + r) % r - 160; }
      else { const ein = eo3(pr(t, tA[i], Math.max(0.7, tW[i] - tA[i] - 0.35))), aus = Math.pow(pr(t, tEnde(i) - 0.55, 0.75), 2);
        if (t >= tA[i] - 0.05 && t < tEnde(i) + 0.25) { x = lerp(-190, MITTE, ein) + 900 * aus; weg = x; }
        q = t >= tW[i] - 0.02 ? 0.34 * (1 - back(pr(t, tW[i], 0.34), 2.2)) : 0; if (i === a) stoss = i; }
      zeig(d.g, x > -260 && x < 1340); if (x <= -260 || x >= 1340) return;
      const h = ctx.extra.reduce((m, e) => m + 46 * puls(t, e, 0.45), 0); tf(d.g, x, Y - (i === a ? h : 0), 1); d.m.setAttribute('transform', `scale(${(1 + 0.35 * q).toFixed(3)},${(1 - q).toFixed(3)})`); d.set(t);
      zeig(d.st, gest); d.st.setAttribute('transform', `translate(0,-86) rotate(-12) scale(${(karte || t >= tFrage ? 1 : 0.6 + 0.4 * back(pr(t, tW[i] + 0.04, 0.26), 2.6)).toFixed(3)})`);
    });
    if (v) weg = 95 * t; const nw = ((weg % 80) + 80) % 80; c.noppen.setAttribute('transform', `translate(${nw.toFixed(1)},0)`); c.rollen.forEach((g) => g.setAttribute('transform', `translate(${g._x},${Y + 70}) rotate(${(weg / 27 * 57.3).toFixed(1)})`));
    let hoch = 1; if (stoss >= 0) { const w = tW[stoss]; hoch = t < w ? 1 - Math.pow(pr(t, w - 0.2, 0.2), 3) : eo3(pr(t, w + 0.1, 0.55)); }
    tf(c.presse, MITTE, lerp(Y - 176, 1520, hoch), 1); zeig(c.presse, !karte && t >= tA[0] - 0.3 && t < tFrage);
    const w = stoss >= 0 ? tW[stoss] : -9, u = clamp((t - w) / 0.6); c.staub.forEach((s, i) => { zeig(s, t >= w && u < 1); const r = i % 2 ? 1 : -1; s.setAttribute('cx', (MITTE + r * (80 + (90 + 22 * i) * eo3(u))).toFixed(1)); s.setAttribute('cy', (Y - 10 - 34 * eo3(u) * ((i % 4) / 3)).toFixed(1)); s.setAttribute('opacity', (0.5 * (1 - u)).toFixed(2)); });
  },
};
