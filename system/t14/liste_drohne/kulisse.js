// KULISSE der Liste – Folge vom 25.12.2026 (Drohne geschenkt). MUSTER FÜR DEN AUFTAKT (README, Abschnitt 0).
// auftakt = Satz 1, eigene Szene über das ganze Bild: Die Drohne kracht in den Weihnachtsbaum, auf „50.000“ knallt der Bescheid drauf.
// bau/bild  = ab Satz 2: unten verschneite Gärten; die Drohne macht zu jeder Zeile etwas anderes, der Höhepunkt liegt auf ctx.tW[i].
import { clamp, lerp, pr, eo3, back, mulberry32 } from '../stil3d/core/util.js';
import { S, F } from '../flach/flach.js';
import { puls, zeig, tf, op, funken } from '../flach/objekte.js';

const HAUT = '#e8b48c';
// Drohne von vorn, Ursprung = Mitte des Körpers, rund 560 breit bei s = 1
function drohne(p) {
  const g = S('g', {}, p), R = [];
  for (const x of [-205, 205]) {
    S('path', { d: `M ${x * 0.3} -6 L ${x} -34`, stroke: '#aeb9c6', 'stroke-width': 26, 'stroke-linecap': 'round' }, g);
    S('rect', { x: x - 21, y: -78, width: 42, height: 66, rx: 12, fill: '#2b3140' }, g); S('rect', { x: x - 21, y: -30, width: 42, height: 12, fill: x < 0 ? '#ff4b33' : '#2fc27b' }, g);
    const r = S('g', { transform: `translate(${x},-86)` }, g), sch = S('ellipse', { rx: 132, ry: 13, fill: '#cfe3f7', opacity: 0.35 }, r), bl = S('rect', { x: -124, y: -6, width: 248, height: 12, rx: 6, fill: '#15171c' }, r); S('circle', { r: 11, fill: '#15171c' }, r); R.push({ r, sch, bl });
    S('path', { d: `M ${x * 0.62} 20 L ${x * 0.72} 98 L ${x * 0.5} 98`, stroke: '#2b3140', 'stroke-width': 13, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }, g);
  }
  S('rect', { x: -118, y: -56, width: 236, height: 98, rx: 44, fill: '#f3f6fa' }, g); S('path', { d: 'M -118 -4 L 118 -4 L 118 -2 A 44 44 0 0 1 74 42 L -74 42 A 44 44 0 0 1 -118 -2 Z', fill: '#cdd7e2' }, g);
  S('rect', { x: -78, y: -40, width: 60, height: 12, rx: 6, fill: '#fff' }, g);
  const kam = S('g', {}, g); S('rect', { x: -14, y: 40, width: 28, height: 20, fill: '#2b3140' }, kam); S('circle', { cy: 74, r: 33, fill: '#15171c' }, kam); S('circle', { cy: 74, r: 20, fill: '#2f6fd0' }, kam); S('circle', { cx: -7, cy: 67, r: 6, fill: '#dff0ff' }, kam);
  const auf = S('g', {}, g); S('rect', { x: 22, y: -46, width: 78, height: 62, rx: 8, fill: F.gelb }, auf); for (let i = 0; i < 4; i++) S('rect', { x: 32, y: -36 + i * 12, width: 58 - 12 * (i % 3), height: 6, fill: '#15171c' }, auf);
  const licht = S('circle', { cx: -92, cy: -18, r: 9, fill: '#ff4b33' }, g);
  return { g, set(x, y, s, rot, t, { an = true, klebt = 0 } = {}) { tf(g, x, y, s, rot); R.forEach((q, i) => { const k = an ? Math.abs(Math.cos(t * 41 + i)) : 0.95; q.bl.setAttribute('transform', `scale(${(0.12 + 0.88 * k).toFixed(3)},1)`); zeig(q.sch, an); }); op(licht, 0.35 + 0.65 * (Math.sin(t * 9) > 0 ? 1 : 0)); zeig(auf, klebt > 0.01); if (klebt > 0.01) auf.setAttribute('transform', `translate(${(61 * (1 - klebt)).toFixed(1)},0) scale(${klebt.toFixed(3)})`); } };
}
const KF = ['#ff4b33', '#ffd33d', '#4fb7ff', '#ff8ac2', '#ffffff'];
function weihnachtsbaum(p) {   // Ursprung = Boden unter dem Stamm, Höhe rund 780
  const g = S('g', {}, p), r = mulberry32(11), K = [];
  S('rect', { x: -34, y: -96, width: 68, height: 100, fill: '#6b4226' }, g); S('path', { d: 'M -96 -22 L 96 -22 L 74 34 L -74 34 Z', fill: '#b3261e' }, g); S('rect', { x: -104, y: -44, width: 208, height: 30, rx: 8, fill: '#d23a2e' }, g);
  [[-90, 300, 250], [-270, 240, 230], [-440, 176, 210], [-590, 112, 170]].forEach(([y, b, h], i) => { S('path', { d: `M 0 ${y - h} L ${b} ${y} Q ${b * 0.5} ${y + 34} 0 ${y + 18} Q ${-b * 0.5} ${y + 34} ${-b} ${y} Z`, fill: i % 2 ? '#1f7a4a' : '#1a6a40' }, g); S('path', { d: `M 0 ${y - h} L ${b} ${y} Q ${b * 0.5} ${y + 34} 0 ${y + 18} Z`, fill: '#13532f', opacity: 0.55 }, g); });
  for (let i = 0; i < 19; i++) { const v = i / 19, y = -110 - 600 * v, b = lerp(235, 50, v), x = (i % 2 ? 1 : -1) * b * (0.35 + 0.55 * r()); const e = S('g', {}, g); S('circle', { r: 24, fill: KF[i % 5] }, e); S('circle', { cx: -8, cy: -8, r: 7, fill: '#fff', opacity: 0.75 }, e); K.push({ e, x, y, vx: 260 + 520 * r(), vy: -380 - 520 * r(), dr: r() < 0.72, d: 0.12 * r() }); }
  const st = S('g', {}, g); S('path', { d: 'M 0 -62 L 17 -20 L 60 -18 L 26 9 L 38 52 L 0 28 L -38 52 L -26 9 L -60 -18 L -17 -20 Z', fill: F.gelb }, st);
  return { g, set(x, y, s, rot, t, t1) { tf(g, x, y, s, rot); const u0 = t - t1;
    for (const k of K) { const u = u0 - k.d; if (u <= 0 || !k.dr) { tf(k.e, k.x + (u0 > 0 ? 6 * Math.sin(u0 * 22 + k.x) * Math.exp(-3 * u0) : 0), k.y, 1); op(k.e, 1); continue; } tf(k.e, k.x + k.vx * u * (k.x < -60 ? -0.4 : 1), k.y + k.vy * u + 1500 * u * u, 1, 500 * u); op(k.e, 1 - pr(u, 1.1, 0.3)); }
    const u = Math.max(0, u0 - 0.05); tf(st, 330 * u, -792 - 420 * u + 1250 * u * u, 1, 420 * u); } };
}
function nadeln(p, n = 44) { const g = S('g', { 'stroke-linecap': 'round' }, p), r = mulberry32(5), P = []; for (let i = 0; i < n; i++) P.push({ e: S('line', { stroke: i % 3 ? '#2f9e63' : '#1a6a40', 'stroke-width': 7 }, g), a: -2.7 + 2.9 * r(), v: 340 + 720 * r(), l: 20 + 24 * r(), w: 6 * (r() - 0.5) });
  return (t, t0, x, y) => { const u = t - t0; zeig(g, u > 0 && u < 1.5); if (u <= 0 || u >= 1.5) return; const f = 1 - Math.exp(-3 * u); for (const q of P) { const px = x + Math.cos(q.a) * q.v * f, py = y + Math.sin(q.a) * q.v * f + 620 * u * u, a = q.a + q.w * u; A2(q.e, px, py, px + Math.cos(a) * q.l, py + Math.sin(a) * q.l); q.e.setAttribute('opacity', (1 - Math.pow(u / 1.5, 3)).toFixed(3)); } }; }
const A2 = (e, a, b, c, d) => { e.setAttribute('x1', a.toFixed(1)); e.setAttribute('y1', b.toFixed(1)); e.setAttribute('x2', c.toFixed(1)); e.setAttribute('y2', d.toFixed(1)); };

const T1 = 0.72;   // Einschlag im Auftakt
const auftakt = {
  toene: (ctx) => [[0.02, 'whoosh', 0.75], [T1, 'thud', 1.0], [T1 + 0.05, 'hit', 0.8], [T1 + 0.24, 'ding', 0.5], [T1 + 0.52, 'pop', 0.5], [T1 + 0.74, 'thud', 0.6], [ctx.tKern - 0.1, 'whoosh', 0.6], [ctx.tKern + 0.05, 'thud', 1.0], [ctx.tKern + 0.2, 'hit', 0.6], [ctx.tKern + 0.45, 'swipe', 0.5], [ctx.tKern + 0.95, 'swipe', 0.45], [ctx.tKern + 1.4, 'swipe', 0.4], [ctx.tAuf - 0.12, 'whoosh', 0.6]],
  schnitte: (ctx) => [T1, ctx.tKern, ctx.tKern + 0.45, ctx.tKern + 1.3],
  texte: ({ ov, ctx, mitte }) => { const s = ov.stamp({ text: '50.000 €', kind: 'rot', top: 905, tIn: ctx.tKern + 0.02, tOut: ctx.tAuf - 0.1, rot: -7 }); s.el.style.left = '506px'; s.el.style.fontSize = '112px'; s.el.style.background = 'rgba(255,255,255,0.94)'; s.el.style.color = '#d81f14'; s.el.style.borderColor = '#d81f14'; },
  bau({ svg }) {
    const c = {}; S('rect', { width: 1080, height: 1920, fill: '#3a1c2b' }, svg); S('rect', { y: 0, width: 1080, height: 560, fill: '#2a1322' }, svg); for (let i = 0; i < 9; i++) S('rect', { x: i * 130, width: 64, height: 1290, fill: '#fff', opacity: 0.025 }, svg);
    const fe = S('g', {}, svg); S('rect', { x: 62, y: 560, width: 300, height: 380, rx: 10, fill: '#f0e4d2' }, fe); S('rect', { x: 84, y: 582, width: 256, height: 336, fill: '#12284a' }, fe); const r = mulberry32(3); c.fl = []; for (let i = 0; i < 16; i++) c.fl.push({ e: S('circle', { r: 4 + 4 * r(), fill: '#fff', opacity: 0.85 }, fe), x: 92 + 240 * r(), y: 336 * r(), v: 40 + 60 * r() }); S('rect', { x: 204, y: 582, width: 16, height: 336, fill: '#f0e4d2' }, fe); S('rect', { x: 84, y: 742, width: 256, height: 16, fill: '#f0e4d2' }, fe); S('rect', { x: 40, y: 936, width: 344, height: 26, rx: 8, fill: '#fff6e6' }, fe);
    S('rect', { y: 1270, width: 1080, height: 650, fill: '#7a4a2c' }, svg); S('rect', { y: 1262, width: 1080, height: 16, fill: '#5a3420' }, svg); for (let i = 0; i < 5; i++) S('rect', { y: 1390 + i * 118, width: 1080, height: 5, fill: '#5a3420', opacity: 0.6 }, svg);
    S('ellipse', { cx: 560, cy: 1330, rx: 470, ry: 52, fill: '#a63a33' }, svg); S('ellipse', { cx: 560, cy: 1330, rx: 420, ry: 40, fill: '#c24a40' }, svg);
    c.pk = [[930, 1330, 130, 100, '#2f6fd0', '#ffd33d'], [250, 1345, 150, 110, '#2fc27b', '#fff']].map(([x, y, w, h, f, b]) => { const g = S('g', {}, svg); S('rect', { x: -w / 2, y: -h, width: w, height: h, rx: 8, fill: f }, g); S('rect', { x: -11, y: -h, width: 22, height: h, fill: b }, g); S('path', { d: `M 0 ${-h} C -50 ${-h - 50} -60 ${-h + 4} 0 ${-h} C 60 ${-h + 4} 50 ${-h - 50} 0 ${-h}`, fill: b }, g); return { g, x, y }; });
    c.baum = weihnachtsbaum(svg); c.nd = nadeln(svg); c.dr = drohne(svg); c.fk = funken(svg, { n: 22, seed: 9 });
    c.bl = S('g', {}, svg); S('rect', { x: -262, y: -330, width: 524, height: 640, rx: 14, fill: '#000', opacity: 0.25, transform: 'translate(14,18)' }, c.bl); S('rect', { x: -262, y: -330, width: 524, height: 640, rx: 14, fill: '#fbfaf5' }, c.bl); S('rect', { x: -262, y: -330, width: 524, height: 66, rx: 14, fill: '#d9dde3' }, c.bl); S('circle', { cx: -206, cy: -297, r: 18, fill: '#8b95a3' }, c.bl);
    for (let i = 0; i < 8; i++) S('rect', { x: -206, y: -210 + i * 58, width: 412 - 130 * (i % 3 === 2), height: 15, rx: 7, fill: '#c9ced6' }, c.bl);
    c.geld = []; const rg = mulberry32(8); for (let i = 0; i < 13; i++) { const g = S('g', {}, svg), f = i % 3 === 0 ? '#e8a33d' : i % 3 === 1 ? '#5fb878' : '#5aa0d8'; S('rect', { x: -62, y: -33, width: 124, height: 66, rx: 6, fill: f }, g); S('rect', { x: -52, y: -23, width: 104, height: 46, rx: 4, fill: '#fff', opacity: 0.35 }, g); S('circle', { r: 17, fill: f }, g); c.geld.push({ g, x: 330 + 380 * rg(), vx: 700 * (rg() - 0.5), v: 620 + 460 * rg(), d: 0.085 * i, r: 500 * (rg() - 0.5) }); }
    // Fernbedienung in deinen Händen: Du bist der Pilot
    c.fb = S('g', {}, svg); for (const x of [-250, 250]) { S('path', { d: `M ${x * 1.75} 330 Q ${x * 1.5} 120 ${x * 0.98} 60`, stroke: '#2f6fd0', 'stroke-width': 150, 'stroke-linecap': 'round', fill: 'none' }, c.fb); }
    S('rect', { x: -262, y: -92, width: 524, height: 236, rx: 84, fill: '#2b3140' }, c.fb); S('rect', { x: -262, y: -92, width: 524, height: 190, rx: 84, fill: '#3a4256' }, c.fb); S('rect', { x: -58, y: -52, width: 116, height: 74, rx: 12, fill: '#0f1420' }, c.fb); c.led = S('circle', { cy: 62, r: 12, fill: '#2fc27b' }, c.fb);
    c.st = [-160, 160].map((x) => { const s = S('g', {}, c.fb); S('circle', { cx: x, cy: 4, r: 52, fill: '#1b2030' }, c.fb); c.fb.appendChild(s); S('circle', { r: 27, fill: '#8b95a3' }, s); S('path', { d: `M ${x < 0 ? -62 : 62} 92 Q ${x < 0 ? -34 : 34} 34 0 0`, stroke: HAUT, 'stroke-width': 54, 'stroke-linecap': 'round', fill: 'none' }, s); return { s, x }; });
    for (const x of [-1, 1]) for (let i = 0; i < 3; i++) S('circle', { cx: x * 268, cy: 14 + i * 46, r: 31, fill: HAUT }, c.fb);
    return c;
  },
  bild(t, c, ctx) {
    const u = t - T1, tk = ctx.tKern;
    for (const q of c.fl) { q.e.setAttribute('cx', (q.x + 8 * Math.sin(t * 2 + q.x)).toFixed(1)); q.e.setAttribute('cy', (586 + ((q.y + q.v * t) % 326)).toFixed(1)); }
    // Baum: kippt nach dem Einschlag, federt, fällt zur Seite
    const kipp = u <= 0 ? 0.6 * Math.sin(t * 3) : 9 * eo3(pr(u, 0, 0.16)) + 15 * Math.pow(pr(u, 0.16, 0.95), 1.8) + 1.6 * Math.sin(u * 13) * Math.exp(-2.4 * u); c.baum.set(742, 1318, 0.92, kipp, t, T1); c.nd(t, T1, 640, 830);
    // Drohne: rast nach rechts, prallt ab, trudelt auf den Teppich
    let x, y, rot, an = true; if (u <= 0) { const k = pr(t, -0.12, T1 + 0.12); x = lerp(322, 560, Math.pow(k, 1.7)); y = lerp(742, 850, k) + 12 * Math.sin(t * 16); rot = lerp(6, 19, k) + 2.5 * Math.sin(t * 23); }
    else { const f = pr(u, 0, 0.78); x = lerp(560, 372, eo3(f)); y = 850 - 190 * Math.sin(Math.PI * Math.min(1, f * 0.9)) * (1 - f) + 372 * f * f; rot = lerp(19, -372, eo3(f)) ; if (f >= 1) { rot = -372 + 4 * Math.sin(u * 30) * Math.exp(-5 * (u - 0.78)); an = u < 1.15; } }
    c.dr.set(x, y, 1.0, rot, t, { an }); c.fk.update(t, T1, 640, 830, 1.7, 0.62);
    c.pk.forEach((q, i) => tf(q.g, q.x, q.y - 26 * puls(t, T1 + 0.03 + 0.05 * i, 0.3) - 14 * puls(t, tk + 0.06, 0.24), 1, 3 * Math.sin(t * 40) * puls(t, T1, 0.3)));
    // Bescheid knallt auf das Wort, ein letzter Baumstern landet darauf
    const kb = pr(t, tk - 0.1, 0.2); zeig(c.bl, kb > 0); if (kb > 0) tf(c.bl, 506, lerp(420, 950, eo3(kb)), lerp(1.7, 1, eo3(kb)), lerp(-22, -4, eo3(kb)) + 0.6 * Math.sin((t - tk) * 5) * Math.exp(-1.5 * (t - tk)));
    c.geld.forEach((q) => { const w = t - tk - 0.42 - q.d, on = w > 0 && w < 1.7; zeig(q.g, on); if (!on) return; const f = Math.cos(w * 9 + q.d * 40); q.g.setAttribute('transform', `translate(${(q.x + q.vx * w).toFixed(1)},${(1240 - q.v * w - 120 * w * w).toFixed(1)}) rotate(${(q.r * w).toFixed(1)}) scale(1,${(0.35 + 0.65 * Math.abs(f)).toFixed(3)})`); });
    // Hände: Daumen drücken nach vorn, zucken beim Einschlag hoch
    const hoch = 34 * puls(t, T1, 0.5) + 22 * puls(t, tk, 0.4); tf(c.fb, 506, 1672 - hoch, 1.02, u > 0 ? 2.5 * Math.sin(u * 24) * Math.exp(-3.2 * u) : 0); const dk = u <= 0 ? 1 : 1 - eo3(pr(u, 0.05, 0.3)); c.st.forEach((q, i) => tf(q.s, q.x + 16 * Math.sin(t * 9 + i) * dk, 4 - 26 * dk + (u > 0 ? 10 * Math.sin(u * 31 + i) * Math.exp(-2.6 * u) : 0))); c.led.setAttribute('fill', u > 0 && Math.sin(t * 22) > 0 ? '#ff4b33' : '#2fc27b');
  },
};

// ---------- Kulisse unter der Liste
const mensch = (p, x, farbe, haar = '#4a2c1c') => { const g = S('g', { transform: `translate(${x},0)` }, p); S('path', { d: 'M -34 170 L -34 -6 Q -34 -44 0 -44 Q 34 -44 34 -6 L 34 170 Z', fill: farbe }, g); S('circle', { cy: -72, r: 29, fill: HAUT }, g); for (const q of [-10, 10]) S('circle', { cx: q, cy: -70, r: 3.6, fill: '#15171c' }, g); S('ellipse', { cy: -55, rx: 6, ry: 5, fill: '#6b2a22' }, g); S('path', { d: 'M -31 -74 A 31 31 0 0 1 31 -74 L 24 -84 Q 0 -96 -24 -84 Z', fill: haar }, g); return g; };
export default {
  auftakt,
  bau({ svg }) {
    const c = {}, r = mulberry32(21); c.sn = []; for (let i = 0; i < 26; i++) c.sn.push({ e: S('circle', { r: (3 + 4 * r()).toFixed(1), fill: '#fff', opacity: 0.55 }, svg), x: 1080 * r(), y: r(), v: 0.05 + 0.07 * r() });
    c.lim = S('g', {}, svg); for (let i = 0; i < 12; i++) S('rect', { x: 20 + i * 90, y: 104, width: 58, height: 10, rx: 5, fill: '#ff4b33' }, c.lim);
    S('path', { d: 'M 0 1740 Q 200 1690 430 1730 T 860 1716 T 1080 1734 L 1080 1920 L 0 1920 Z', fill: '#9fb9d3' }, svg);
    c.haus = S('g', {}, svg); S('rect', { x: 40, y: 1590, width: 230, height: 190, fill: '#a8553a' }, c.haus); S('path', { d: 'M 14 1600 L 155 1492 L 296 1600 Z', fill: '#5d2f24' }, c.haus); S('path', { d: 'M 8 1600 L 155 1484 L 302 1600 L 282 1604 L 155 1506 L 28 1604 Z', fill: '#eef4fa' }, c.haus); c.fen = [78, 172].map((x) => S('rect', { x, y: 1640, width: 58, height: 58, rx: 4, fill: '#ffdf9a' }, c.haus));
    S('path', { d: 'M 0 1782 Q 270 1752 540 1778 T 1080 1770 L 1080 1920 L 0 1920 Z', fill: '#dfe9f3' }, svg);
    c.zaun = S('g', {}, svg); for (let i = 0; i < 7; i++) S('path', { d: `M ${700 + i * 46} 1800 L ${700 + i * 46} 1716 L ${715 + i * 46} 1698 L ${730 + i * 46} 1716 L ${730 + i * 46} 1800 Z`, fill: '#c98f5a' }, c.zaun); S('rect', { x: 690, y: 1738, width: 330, height: 13, fill: '#a8733f' }, c.zaun);
    // Zeile 7: Menschenmenge · Zeile 8: Nachbar im Zuber · Zeile 6: Ausguck
    c.menge = S('g', {}, svg); const FA = ['#d23a2e', '#2f6fd0', '#2f9e8f', '#7b4fc9', '#e08a2e']; for (let i = 0; i < 13; i++) mensch(S('g', { transform: `translate(${40 + i * 84},${1800 + 26 * (i % 2)}) scale(1.05)` }, c.menge), 0, FA[i % 5], i % 3 ? '#4a2c1c' : '#c79a4b');
    c.nb = S('g', {}, svg); c.arm = S('g', {}, c.nb); S('path', { d: 'M 0 0 L 46 -92', stroke: HAUT, 'stroke-width': 27, 'stroke-linecap': 'round' }, c.arm); S('circle', { cx: 48, cy: -100, r: 22, fill: HAUT }, c.arm); c.ball = S('circle', { r: 19, fill: '#fff' }, svg);
    S('path', { d: 'M -52 40 L -52 -14 Q -52 -58 0 -58 Q 52 -58 52 -14 L 52 40 Z', fill: HAUT }, c.nb); S('circle', { cy: -92, r: 40, fill: HAUT }, c.nb); S('path', { d: 'M -40 -100 A 41 41 0 0 1 40 -100 Q 0 -128 -40 -100 Z', fill: '#7d8791' }, c.nb); S('path', { d: 'M -22 -98 L -4 -90 M 22 -98 L 4 -90', stroke: '#3a2a20', 'stroke-width': 7, 'stroke-linecap': 'round' }, c.nb); S('ellipse', { cy: -68, rx: 11, ry: 9, fill: '#6b2a22' }, c.nb);
    S('path', { d: 'M -150 14 L 150 14 L 134 118 L -134 118 Z', fill: '#8a5a34' }, c.nb); S('rect', { x: -156, y: 4, width: 312, height: 22, rx: 11, fill: '#b98253' }, c.nb); S('rect', { x: -146, y: 60, width: 292, height: 12, fill: '#6d4526' }, c.nb); c.dampf = [0, 1, 2, 3].map((i) => S('circle', { fill: '#fff' }, c.nb));
    c.guck = mensch(svg, 0, '#2f6fd0'); c.fern = S('g', {}, c.guck); for (const x of [-15, 15]) { S('rect', { x: x - 12, y: -90, width: 24, height: 38, rx: 7, fill: '#15171c' }, c.fern); S('circle', { cx: x, cy: -90, r: 13, fill: '#8fd0f5' }, c.fern); }
    c.dr = drohne(svg);
    c.form = S('g', {}, svg); S('rect', { x: -78, y: -104, width: 156, height: 208, rx: 10, fill: '#fbfaf5' }, c.form); for (let i = 0; i < 5; i++) S('rect', { x: -56, y: -78 + i * 28, width: i % 2 ? 76 : 112, height: 10, rx: 5, fill: '#b9c1cc' }, c.form); c.siegel = S('g', {}, c.form); S('circle', { cx: 30, cy: 62, r: 34, fill: 'none', stroke: '#2fa866', 'stroke-width': 8 }, c.siegel); S('path', { d: 'M 14 62 L 26 75 L 48 48', stroke: '#2fa866', 'stroke-width': 10, fill: 'none', 'stroke-linecap': 'round' }, c.siegel);
    c.stp = S('g', {}, svg); S('rect', { x: -46, y: -26, width: 92, height: 26, rx: 5, fill: '#2b3140' }, c.stp); S('rect', { x: -15, y: -84, width: 30, height: 60, rx: 12, fill: '#8a5a34' }, c.stp); S('circle', { cy: -92, r: 25, fill: '#a8733f' }, c.stp);
    c.kleb = S('g', {}, svg); S('rect', { x: -52, y: -42, width: 104, height: 84, rx: 10, fill: F.gelb }, c.kleb); for (let i = 0; i < 4; i++) S('rect', { x: -38, y: -28 + i * 16, width: 76 - 16 * (i % 3), height: 8, fill: '#15171c' }, c.kleb);
    c.fs = S('g', {}, svg); S('rect', { x: -116, y: -74, width: 232, height: 148, rx: 16, fill: '#f6c9d6' }, c.fs); S('rect', { x: -96, y: -40, width: 68, height: 86, rx: 6, fill: '#fff' }, c.fs); S('circle', { cx: -62, cy: -10, r: 18, fill: HAUT }, c.fs); S('path', { d: 'M -92 46 Q -62 6 -32 46 Z', fill: '#2f6fd0' }, c.fs); for (let i = 0; i < 4; i++) S('rect', { x: -8, y: -36 + i * 24, width: 104 - 26 * (i % 2), height: 10, rx: 5, fill: '#b06b84' }, c.fs);
    c.mz = [0, 1, 2, 3, 4].map(() => { const g = S('g', {}, svg); S('circle', { r: 22, fill: '#d9a92e' }, g); S('circle', { r: 16, fill: F.gelb }, g); return g; });
    c.schirm = S('g', {}, svg); S('path', { d: 'M 0 -150 L 0 20', stroke: '#8b95a3', 'stroke-width': 10 }, c.schirm); S('path', { d: 'M -190 -96 Q 0 -300 190 -96 Q 158 -126 126 -96 Q 95 -126 63 -96 Q 32 -126 0 -96 Q -32 -126 -63 -96 Q -95 -126 -126 -96 Q -158 -126 -190 -96 Z', fill: '#2fc27b' }, c.schirm); S('path', { d: 'M 0 -198 Q 128 -190 190 -96 Q 158 -126 126 -96 Q 95 -126 63 -96 Q 32 -126 0 -96 Z', fill: '#1f9a5e' }, c.schirm);
    c.hagel = []; for (let i = 0; i < 16; i++) c.hagel.push({ e: S('circle', { r: 10, fill: '#cfe8ff' }, svg), x: (i / 15) * 380 - 190, ph: r() });
    c.verb = S('g', {}, svg); S('circle', { r: 118, fill: '#fff', opacity: 0.9 }, c.verb); S('circle', { r: 104, fill: 'none', stroke: '#e3281e', 'stroke-width': 30 }, c.verb); c.verb2 = S('path', { d: 'M -74 -74 L 74 74', stroke: '#e3281e', 'stroke-width': 30 }, svg); c.fk = funken(svg, { n: 16, seed: 2 });
    return c;
  },
  bild(t, c, ctx) {
    const { karte, tA, tW, tEnde, aktiv, tH2, tQ, tFrage, DUR } = ctx, a = aktiv(t), BY = 1640, S0 = 0.62;
    for (const q of c.sn) { q.e.setAttribute('cx', (q.x + 24 * Math.sin(t + q.y * 9)).toFixed(1)); const y = (q.y + q.v * t) % 1; q.e.setAttribute('cy', (y < 0.32 ? y * 700 : 1480 + (y - 0.32) * 560).toFixed(1)); }
    c.fen.forEach((f, i) => f.setAttribute('opacity', (0.86 + 0.14 * Math.sin(t * 3 + i * 2)).toFixed(3)));
    const da = (i) => (karte ? 0 : eo3(pr(t, tA[i] - 0.1, 0.4)) * (1 - pr(t, tEnde(i) - 0.25, 0.3))), kl = (i, d = 0.25) => (karte ? 0 : pr(t, tW[i], d));
    // Drohne: schwebt, jede Zeile hat ihren Weg
    let x = 560 + 60 * Math.sin(t * 0.9), y = BY + 14 * Math.sin(t * 2.6), rot = 3 * Math.sin(t * 1.7), s = S0, sicht = true;
    if (karte) { x = 600 + 150 * Math.sin(t * 0.75); rot = 7 * Math.cos(t * 0.75); }
    else if (t < tA[0]) { const k = eo3(pr(t, tH2 + 0.1, 0.9)); x = lerp(-300, 520, k); rot = lerp(16, 0, k); }
    else if (a === 4) { const h = eo3(pr(t, tA[4] + 0.35, Math.max(0.4, tW[4] - tA[4] - 0.35))), z = pr(t, tEnde(4) - 0.6, 0.6); const ab = puls(t, tW[4], 0.5); y = lerp(BY, 190, h) + 46 * ab + (BY - 190) * z * z; x = 560; rot = 10 * ab * Math.sin(t * 40); if (y > 262 && y < 1462) sicht = false; }
    else if (a === 5) { const w = tA[5], k = pr(t, tW[5] + 0.7, 0.9); x = lerp(620, 150, k * k * (3 - 2 * k)); y = BY - 10 + 6 * Math.sin(t * 3); s = lerp(S0, 0.42, k); if (t > tEnde(5) - 0.5) { x = lerp(150, 520, pr(t, tEnde(5) - 0.5, 0.5)); s = lerp(0.42, S0, pr(t, tEnde(5) - 0.5, 0.5)); } void w; }
    else if (a === 7) { const k = eo3(pr(t, tA[7], 0.9)), f = pr(t, tW[7] + 0.02, 0.8); x = lerp(480, 610, k) - 560 * f * f; y = BY - 44 - 60 * Math.sin(Math.PI * f); rot = -340 * eo3(f); if (f >= 1) { const z = pr(t, tW[7] + 1.2, 0.8); x = lerp(-320, 330, eo3(z)); y = BY - 20 + 10 * Math.sin(t * 4); rot = 10 * (1 - z); } }
    const klebt = karte || a > 1 || t > tQ ? 1 : a === 1 ? back(pr(t, tW[1] + 0.02, 0.22), 2) : 0;
    // hinter dem Haus: Reihenfolge im Bild tauschen
    const hinten = a === 5 && t > tW[5] + 0.85 && t < tEnde(5) - 0.35; if (hinten !== c.h) { c.h = hinten; if (hinten) c.haus.parentNode.insertBefore(c.dr.g, c.haus); else c.haus.parentNode.insertBefore(c.dr.g, c.form); }
    zeig(c.dr.g, sicht); c.dr.set(x, y, s, rot, t, { klebt });
    // 1 Anmelden: Formular, Stempel
    { const k = da(0); zeig(c.form, k > 0.01); zeig(c.stp, k > 0.01); if (k > 0.01) { const fx = 812, d = tW[0]; tf(c.form, fx, lerp(2050, 1668, k), 1, -5); zeig(c.siegel, t >= d); const st = t < d ? 1 - Math.pow(pr(t, d - 0.22, 0.22), 2) : eo3(pr(t, d + 0.1, 0.35)); tf(c.stp, fx + 34, lerp(1728, 1560, st) + (1 - k) * 400, 1, 8 * st); } }
    // 2 Nummer klebt auf die Drohne
    { const on = !karte && a === 1 && t < tW[1] + 0.08; zeig(c.kleb, on); if (on) { const k = Math.pow(pr(t, tW[1] - 0.45, 0.5), 2), h = eo3(pr(t, tA[1] + 0.5, 0.5)); tf(c.kleb, lerp(lerp(1220, 880, h), x + 38, k), lerp(1600, y - 10, k) + 10 * Math.sin(t * 6), lerp(1.25, 0.72, k), lerp(14, rot, k) + 6 * Math.sin(t * 5) * (1 - k)); } }
    // 3 Führerschein und 25 Euro
    { const k = da(2); zeig(c.fs, k > 0.01); if (k > 0.01) tf(c.fs, 862, lerp(2060, 1660, k), 1 + 0.12 * puls(t, tW[2], 0.35), 4 + 2 * Math.sin(t * 3)); c.mz.forEach((m, i) => { const u = t - tW[2] - 0.05 * i; const on = !karte && a === 2 && u > 0 && u < 1.5; zeig(m, on); if (on) tf(m, 862 + (i - 2) * 150 * u, 1600 - 560 * u + 760 * u * u, 1, 360 * u); }); }
    // 4 Schirm gegen Hagel
    { const k = karte ? 0 : a === 3 ? back(pr(t, tW[3] - 0.02, 0.3), 1.9) * (1 - pr(t, tEnde(3) - 0.2, 0.2)) : 0; zeig(c.schirm, k > 0.01); if (k > 0.01) { c.schirm.setAttribute('transform', `translate(${x.toFixed(1)},${(y - 14).toFixed(1)}) scale(${(1.05 * k).toFixed(3)},${(0.72 + 0.28 * k).toFixed(3)})`); } const reg = !karte && a === 3 && t > tA[3] + 0.3; c.hagel.forEach((q) => { zeig(q.e, reg); if (!reg) return; const v = (t * 2.1 + q.ph) % 1, stop = k > 0.5 && Math.abs(q.x) < 185 ? 0.42 : 0.72; const yy = 1484 + 300 * Math.min(v, stop) - (v > stop ? 150 * Math.sin((v - stop) * 5) : 0); q.e.setAttribute('cx', (x + q.x + (v > stop ? (q.x > 0 ? 90 : -90) * (v - stop) : 0)).toFixed(1)); q.e.setAttribute('cy', yy.toFixed(1)); q.e.setAttribute('opacity', (1 - pr(v, stop, 0.26)).toFixed(2)); }); }
    // 5 Grenze 120 Meter
    { const k = karte ? 0.0 : a === 4 ? eo3(pr(t, tA[4] + 0.2, 0.3)) * (1 - pr(t, tEnde(4) - 0.4, 0.3)) : 0; op(c.lim, k * (0.65 + 0.35 * Math.sin(t * 12))); }
    // 6 Ausguck mit Fernglas
    { const k = da(5); zeig(c.guck, k > 0.01); if (k > 0.01) { const w = t > tW[5] + 1.5 ? 1 : 0; c.guck.setAttribute('transform', `translate(850,${lerp(2080, 1790, k).toFixed(1)}) scale(1.35) rotate(${(w ? 9 * Math.sin(t * 5) : -5).toFixed(2)})`); c.fern.setAttribute('transform', `translate(0,${(-4 * puls(t, tW[5], 0.4)).toFixed(1)}) scale(${(1 + 0.25 * puls(t, tW[5], 0.4)).toFixed(3)})`); } }
    // 7 Menschenmenge und Verbot
    { const k = da(6); zeig(c.menge, k > 0.01); if (k > 0.01) c.menge.setAttribute('transform', `translate(0,${(lerp(330, 0, k) - 12 * Math.abs(Math.sin(t * 5))).toFixed(1)})`); const v = karte ? 0 : a === 6 ? 1 - pr(t, tEnde(6) - 0.25, 0.25) : 0, z = kl(6, 0.18), on = v > 0 && z > 0; zeig(c.verb, false); zeig(c.verb2, false); if (on) { for (const e of [c.verb, c.verb2]) { zeig(e, true); tf(e, x, y - 6, lerp(2.1, 1.02, eo3(z)) * v, 0); } } if (!karte) c.fk.update(t, a === 7 ? tW[7] : tW[6], x, y, 1.3, 0.6); }
    // 8 Nachbar im Zuber wirft einen Schneeball
    { const k = karte ? 1 : Math.max(da(7), eo3(pr(t, tQ, 0.4))); zeig(c.nb, k > 0.01); zeig(c.zaun, true); if (k > 0.01) { tf(c.nb, 868, lerp(2080, 1716, k), 1, 0); const w = karte ? Math.sin(t * 6) * 16 : a === 7 ? lerp(-50, 34, eo3(pr(t, tW[7] - 0.28, 0.2))) : 14 * Math.sin(t * 7); tf(c.arm, -46, -30, 1, w - 46); c.dampf.forEach((e, i) => { const v = (t * 0.4 + i / 4) % 1; e.setAttribute('cx', (-90 + i * 60 + 14 * Math.sin(t * 2 + i)).toFixed(1)); e.setAttribute('cy', (-10 - 130 * v).toFixed(1)); e.setAttribute('r', (12 + 24 * v).toFixed(1)); e.setAttribute('opacity', (0.42 * Math.sin(Math.PI * v)).toFixed(3)); }); }
      const u = karte ? -1 : t - (tW[7] - 0.18); const on = u > 0 && u < 0.2; zeig(c.ball, on); if (on) { c.ball.setAttribute('cx', lerp(800, x + 30, u / 0.2).toFixed(1)); c.ball.setAttribute('cy', lerp(1590, y, u / 0.2).toFixed(1)); } }
    void clamp; void tFrage; void DUR;
  },
};
