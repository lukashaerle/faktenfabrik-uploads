// Rentiere für STIL FLACH (seit 20.12.2026). Alles hängt nur von t ab; naturnah gezeichnet (braunes Fell, Fell auch auf der Nase), keine bekannte Figur.
// renKopf (von vorn, groß), renTier (ganzer Körper von der Seite, läuft), NATUR / WARM (Farbsätze: Tageslicht / Wärmebild), haarnadel (Äderchen-Schlinge mit Blutkörperchen), laufband, waermekamera.
import { clamp, lerp, eo3, mulberry32 } from '../stil3d/core/util.js';
import { S, F } from './flach.js';
import { mod, tf, op } from './objekte.js';

export const NATUR = { fell: '#80604a', dunkel: '#5f4536', hell: '#c8b196', maehne: '#efe5d6', maehne2: '#d3c3ad', geweih: '#c49a68', geweih2: '#9a7448', nase: '#71574a', loch: '#2b1d18', auge: '#1b1310', huf: '#241a18', ohr: '#a98b74', haar: '#a58a72' };
export const WARM = { fell: '#3d78e6', dunkel: '#2a54c4', hell: '#8fc0ff', maehne: '#2745ad', maehne2: '#1f3791', geweih: '#26379b', geweih2: '#1c2a7e', geweih3: '#141f63', nase: '#ff3b24', loch: '#a80f12', auge: '#ffffff', huf: '#1c2a7e', ohr: '#d9ebff', haar: '#5f96f0', warm: true };
let NR = 0;
const glut = (p) => { const id = 'ren-glut-' + NR++, d = S('defs', {}, p), g = S('radialGradient', { id }, d); for (const [o, c, a] of [[0, '#ff2a16', 1], [0.42, '#ff4a2c', 1], [0.62, '#ffd9cf', 0.95], [0.8, '#ffffff', 0.6], [1, '#ffffff', 0]]) S('stop', { offset: o, 'stop-color': c, 'stop-opacity': a }, g); return `url(#${id})`; };

// Kopf von vorn. Ursprung = Gesichtsmitte (zwischen Augen und Nase), Kopf ca. 225 × 440, Geweih bis y −420, Nase bei (0, 160).
// set({x, y, s, rot, blick:[-1..1, -1..1], lid 0..1, ohr Grad}); schnee(k) Schneehaube auf der Nase, fell(k) Haare auf der Nase wachsen.
export function renKopf(p, P = NATUR, { koerper = true, haube = false } = {}) {
  const g = S('g', {}, p), hg = S('g', {}, g);
  if (koerper) { S('path', { d: 'M -100 40 C -170 200 -300 330 -330 900 L -330 1500 L 330 1500 L 330 900 C 300 330 170 200 100 40 Z', fill: P.dunkel }, hg);
    S('path', { d: 'M -104 30 C -150 160 -190 260 -196 420 L -150 380 L -140 470 L -92 410 L -70 510 L -24 440 L 10 530 L 44 440 L 88 506 L 106 408 L 150 466 L 158 376 L 200 412 C 190 260 150 160 104 30 Z', fill: P.maehne2 }, hg);
    S('path', { d: 'M -96 30 C -136 150 -160 230 -164 330 L -122 300 L -108 380 L -66 326 L -44 412 L -4 350 L 30 424 L 58 340 L 98 390 L 112 300 L 160 330 C 160 230 136 150 96 30 Z', fill: P.maehne }, hg); }
  const k = S('g', {}, g), E = [];
  for (const s of [-1, 1]) { const q = S('g', { transform: `scale(${s},1)` }, k), G = (d, w) => { S('path', { d, fill: 'none', stroke: P.geweih2, 'stroke-width': w, 'stroke-linecap': 'round' }, q); S('path', { d, fill: 'none', stroke: P.geweih, 'stroke-width': w * 0.6, 'stroke-linecap': 'round', transform: 'translate(-3,-4)' }, q); };
    G('M 66 -188 C 66 -232 40 -250 44 -304', 20); G('M 148 -246 C 160 -290 140 -320 156 -374', 20); G('M 236 -262 C 290 -252 322 -272 344 -316', 20); G('M 52 -170 C 100 -262 224 -220 270 -308 C 290 -350 276 -384 250 -408', 28);
    const o = S('g', {}, q); S('path', { d: 'M 84 -150 C 130 -190 210 -186 250 -140 C 214 -96 140 -84 92 -108 Z', fill: P.dunkel }, o); S('path', { d: 'M 108 -144 C 144 -166 196 -164 226 -138 C 196 -112 146 -104 110 -120 Z', fill: P.ohr }, o); E.push(o); }
  S('path', { d: 'M 0 -190 C 60 -192 104 -160 112 -100 C 120 -40 104 20 92 70 C 86 100 110 130 110 172 C 110 228 60 250 0 250 C -60 250 -110 228 -110 172 C -110 130 -86 100 -92 70 C -104 20 -120 -40 -112 -100 C -104 -160 -60 -192 0 -190 Z', fill: P.fell }, k);
  S('path', { d: 'M 0 -190 C 34 -190 58 -170 56 -110 C 54 -40 40 20 44 92 L -44 92 C -40 20 -54 -40 -56 -110 C -58 -170 -34 -190 0 -190 Z', fill: P.dunkel, opacity: P.warm ? 0.5 : 0.75 }, k);
  S('path', { d: 'M -52 -196 L -40 -150 L -22 -176 L -8 -128 L 8 -172 L 24 -138 L 38 -176 L 54 -196 Q 0 -222 -52 -196 Z', fill: P.maehne2 }, k);
  S('path', { d: 'M -84 92 C -60 74 60 74 84 92 C 100 120 110 140 110 172 C 110 228 60 250 0 250 C -60 250 -110 228 -110 172 C -110 140 -100 120 -84 92 Z', fill: P.hell }, k);
  if (P.warm) { S('path', { d: 'M -70 60 Q 0 20 70 60 L 92 130 L -92 130 Z', fill: '#dcecff', opacity: 0.75 }, k); S('ellipse', { cx: 0, cy: 162, rx: 168, ry: 132, fill: glut(k) }, k); }
  S('path', { d: 'M -70 118 C -40 102 40 102 70 118 C 88 138 82 186 44 196 C 20 202 -20 202 -44 196 C -82 186 -88 138 -70 118 Z', fill: P.nase }, k);
  const haar = [], hh = S('g', { stroke: P.haar, 'stroke-linecap': 'round', fill: 'none' }, k), r = mulberry32(17);
  for (let i = 0; i < 120; i++) { const a = r() * 6.283, q = Math.sqrt(r()), x = Math.cos(a) * q * 74, y = 152 + Math.sin(a) * q * 44; if (Math.hypot((Math.abs(x) - 42) / 25, (y - 156) / 18) < 1) continue; const dx = x * 0.16, dy = 14 + 8 * r(); haar.push({ e: S('path', { 'stroke-width': (3 + 2 * r()).toFixed(1), stroke: i % 3 ? P.haar : i % 2 ? P.hell : P.dunkel }, hh), x, y, dx, dy, u: r() * 0.5, ph: r() * 6 }); }
  for (const s of [-1, 1]) { S('path', { d: `M ${s * 22} 156 C ${s * 28} 136 ${s * 60} 136 ${s * 62} 158 C ${s * 62} 176 ${s * 46} 168 ${s * 38} 172 C ${s * 28} 174 ${s * 20} 168 ${s * 22} 156 Z`, fill: P.loch }, k); }
  S('path', { d: 'M 0 198 L 0 214 M -52 216 Q -22 232 0 214 Q 22 232 52 216', fill: 'none', stroke: P.loch, 'stroke-width': 7, 'stroke-linecap': 'round', opacity: 0.8 }, k);
  S('path', { d: 'M 0 -190 C 60 -192 104 -160 112 -100 C 120 -40 104 20 92 70 C 86 100 110 130 110 172 C 110 228 60 250 0 250 Z', fill: '#000', opacity: P.warm ? 0.05 : 0.11 }, k);
  const A = [-1, 1].map((s) => { const q = S('g', { transform: `translate(${s * 80},-58)` }, k); S('ellipse', { rx: 36, ry: 34, fill: P.hell, opacity: 0.9 }, q); S('ellipse', { rx: 25, ry: 27, fill: P.auge }, q); const gl = S('g', {}, q); if (!P.warm) { S('circle', { cx: 0, cy: 0, r: 9.5, fill: '#fff' }, gl); S('circle', { cx: 9, cy: 14, r: 4.5, fill: '#fff', opacity: 0.7 }, gl); } const id = 'ren-lid-' + NR++, cp = S('clipPath', { id }, S('defs', {}, q)); S('ellipse', { rx: 31, ry: 32 }, cp); const l = S('path', { fill: P.ohr }, S('g', { 'clip-path': `url(#${id})` }, q)); return { q, gl, l }; });
  const sn = S('g', {}, k); for (const [x, y, q, c] of [[-74, 160, 40, '#c9dcf0'], [74, 160, 40, '#c9dcf0'], [0, 176, 62, '#c9dcf0'], [-62, 136, 46, '#fff'], [62, 138, 44, '#eef5fc'], [-24, 116, 52, '#fff'], [26, 118, 50, '#fff'], [0, 152, 62, '#fff'], [-46, 176, 36, '#eef5fc'], [44, 178, 36, '#dfeaf6']]) S('circle', { cx: x, cy: y, r: q, fill: c }, sn);
  if (haube) S('text', { x: 0, y: 192, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 132, fill: F.rot }, sn, '?');
  const o = { g, kopf: k, schneeG: sn, set({ x, y, s = 1, rot = 0, blick = [0, 0], lid = 0, ohr = 0 }) { tf(g, x, y, s, 0); k.setAttribute('transform', `rotate(${rot.toFixed(2)} 0 260)`); E.forEach((e) => e.setAttribute('transform', `rotate(${ohr.toFixed(2)} 90 -130)`));
      A.forEach((q) => { q.gl.setAttribute('transform', `translate(${(-6 + 11 * blick[0]).toFixed(1)},${(-9 + 9 * blick[1]).toFixed(1)})`); const h = -38 + 70 * clamp(lid); q.l.setAttribute('d', `M -38 -40 L 38 -40 L 36 ${(h - 2).toFixed(1)} Q 0 ${(h + 16).toFixed(1)} -36 ${(h - 2).toFixed(1)} Z`); op(q.l, lid > 0.02 ? 1 : 0); }); },
    schnee(k, fall = 0) { op(sn, k); tf(sn, 0, fall, 1, fall * 0.04); },
    fell(k, t = 0) { for (const h of haar) { const q = eo3(clamp(k * 1.5 - h.u)); if (q <= 0.01) { h.e.style.display = 'none'; continue; } h.e.style.display = ''; const w = 2.4 * Math.sin(t * 2.2 + h.ph); h.e.setAttribute('d', `M ${h.x.toFixed(1)} ${h.y.toFixed(1)} q ${(h.dx * 0.4 * q).toFixed(1)} ${(h.dy * 0.6 * q).toFixed(1)} ${((h.dx + w) * q).toFixed(1)} ${(h.dy * q).toFixed(1)}`); } } };
  o.fell(1); return o;
}

// Ganzes Tier von der Seite, schaut nach rechts. Ursprung = Boden unter der Körpermitte; Rücken bei −420, Kopf ca. (280, −480).
// set({x, y, s, blick ±1, ph, gang 0..1, kopf:[dx, dy], nick Grad, lid}); nase(x, y) steht in .N (lokale Koordinaten der Nasenspitze, nach set()).
export function renTier(p, P = NATUR, { geweih = true } = {}) {
  const g = S('g', {}, p), i = S('g', {}, g); if (!P.warm) S('ellipse', { cx: 0, cy: 4, rx: 240, ry: 17, fill: '#0b1a30', opacity: 0.28 }, g); g.appendChild(i);
  const bein = (hinten, fern) => { const b = S('g', {}, i), o = S('path', { d: hinten ? 'M -56 -50 Q 0 -86 52 -46 Q 46 40 22 136 L -16 136 Q -44 50 -56 -50 Z' : 'M -44 -40 Q 0 -70 42 -40 Q 36 50 18 132 L -16 132 Q -36 46 -44 -40 Z', fill: fern ? P.dunkel : P.fell }, b), u = S('g', {}, b);
    S('path', { d: 'M -18 -10 Q 0 -22 20 -10 L 13 104 L -13 104 Z', fill: P.warm && hinten ? '#ff7a5c' : fern ? P.dunkel : P.fell }, u); S('path', { d: 'M -14 66 L 14 66 L 15 108 L -15 108 Z', fill: P.warm ? (hinten ? '#ff3b24' : '#8fc0ff') : P.maehne2 }, u); S('path', { d: 'M -17 104 L 16 104 Q 34 118 34 134 L -20 134 Z', fill: P.huf }, u); return { b, u }; };
  const L = [bein(true, true), bein(false, true)], HK = S('g', {}, i);
  const k1 = S('g', {}, i); S('path', { d: 'M -228 -350 Q -262 -352 -262 -310 Q -252 -286 -224 -304 Z', fill: P.maehne }, k1);
  S('path', { d: 'M -236 -330 Q -240 -414 -150 -416 Q -10 -402 80 -430 Q 196 -436 206 -330 Q 204 -236 120 -226 Q -20 -196 -140 -232 Q -230 -250 -236 -330 Z', fill: P.fell }, k1);
  S('path', { d: 'M -226 -282 Q -120 -230 0 -232 Q 130 -232 204 -304 Q 194 -234 120 -226 Q -20 -196 -140 -232 Q -206 -246 -226 -282 Z', fill: P.maehne2 }, k1); S('path', { d: 'M -232 -356 Q -226 -414 -150 -416 Q -10 -402 80 -430 Q 120 -434 150 -424 Q 60 -390 -60 -380 Q -170 -372 -232 -356 Z', fill: P.dunkel, opacity: 0.8 }, k1);
  const L2 = [bein(true, false), bein(false, false)]; HK.remove(); i.appendChild(HK);
  const hals = S('path', { fill: P.fell }, HK), mae = S('path', { fill: P.maehne2 }, HK), mae2 = S('path', { fill: P.maehne }, HK), K = S('g', {}, HK);
  const G = (q, d, w, fern) => { S('path', { d, fill: 'none', stroke: fern ? P.geweih3 || '#7a5a38' : P.geweih2, 'stroke-width': w, 'stroke-linecap': 'round' }, q); if (!fern) S('path', { d, fill: 'none', stroke: P.geweih, 'stroke-width': w * 0.58, 'stroke-linecap': 'round', transform: 'translate(3,-3)' }, q); };
  const gw = (tr, o) => { const q = S('g', { transform: tr }, K); G(q, 'M -38 -170 C -70 -190 -96 -186 -124 -214', 15, o); G(q, 'M -20 -250 C -50 -268 -62 -290 -62 -326', 15, o); G(q, 'M 4 -82 C 44 -92 74 -112 92 -152', 16, o); G(q, 'M 60 -110 C 86 -108 104 -112 122 -130', 12, o); G(q, 'M 2 -50 C -44 -120 -62 -200 10 -276 C 30 -296 44 -316 46 -346', 22, o); };
  if (geweih) gw('translate(40,14) rotate(9 0 -50) scale(0.94)', true);
  S('path', { d: 'M -14 -44 C -50 -62 -92 -50 -108 -22 C -82 -4 -40 -8 -10 -22 Z', fill: P.dunkel }, K); S('path', { d: 'M -24 -38 C -50 -48 -76 -42 -92 -24 C -70 -14 -44 -16 -22 -24 Z', fill: P.ohr }, K);
  S('path', { d: 'M -34 -34 Q 6 -66 58 -46 L 146 -4 Q 186 10 184 40 Q 180 72 142 70 L 92 66 Q 44 76 4 62 Q -46 36 -34 -34 Z', fill: P.fell }, K); S('path', { d: 'M -20 -46 Q 10 -64 58 -46 L 146 -4 Q 100 -4 50 -18 Q 10 -30 -20 -46 Z', fill: P.dunkel, opacity: 0.8 }, K);
  S('path', { d: 'M 132 -10 Q 186 6 184 40 Q 180 72 142 70 L 112 67 Q 102 22 132 -10 Z', fill: P.hell }, K);
  if (P.warm) { S('ellipse', { cx: 158, cy: 26, rx: 108, ry: 92, fill: glut(K) }, K); }
  S('path', { d: 'M 150 -2 Q 186 8 184 34 Q 168 44 152 32 Q 142 14 150 -2 Z', fill: P.nase }, K); S('ellipse', { cx: 167, cy: 18, rx: 9, ry: 6, fill: P.loch, transform: 'rotate(34 167 18)' }, K); S('path', { d: 'M 180 50 Q 156 58 132 48', fill: 'none', stroke: P.loch, 'stroke-width': 5, 'stroke-linecap': 'round', opacity: 0.7 }, K);
  S('ellipse', { cx: 46, cy: -12, rx: 18, ry: 16, fill: P.hell, opacity: 0.9 }, K); S('ellipse', { cx: 47, cy: -12, rx: 12, ry: 12.5, fill: P.auge }, K); if (!P.warm) S('circle', { cx: 51, cy: -17, r: 4.4, fill: '#fff' }, K); const lid = S('rect', { x: 28, y: -30, width: 38, height: 34, rx: 14, fill: P.fell }, K);
  if (geweih) gw('', false);
  const oben = S('g', {}, K);       // Zusatz auf dem Kopf (Schnee auf der Nase, Adern …), Koordinaten: Nase bei (168, 18)
  const o = { g, K, oben, N: [0, 0], set({ x, y = 1240, s = 1, blick = 1, ph = 0, gang = 0, kopf = [0, 0], nick = 0, lid: l = 0 }) {
    const hb = 9 * gang * Math.abs(Math.sin(ph)); g.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${(s * blick).toFixed(4)},${s.toFixed(4)})`); i.setAttribute('transform', `translate(0,${(-hb).toFixed(1)})`);
    const B = (q, hx, hy, f) => { const a = 30 * gang * Math.sin(f), c = gang * (14 + 46 * Math.max(0, Math.cos(f))); q.b.setAttribute('transform', `translate(${hx},${hy}) rotate(${(-a).toFixed(2)})`); q.u.setAttribute('transform', `translate(1,134) rotate(${c.toFixed(2)})`); };
    B(L[0], -150, -270, ph + Math.PI); B(L[1], 138, -266, ph); B(L2[0], -184, -270, ph); B(L2[1], 100, -266, ph + Math.PI);
    const kx = 262 + kopf[0], ky = -470 + kopf[1] + 5 * gang * Math.sin(2 * ph); K.setAttribute('transform', `translate(${kx.toFixed(1)},${ky.toFixed(1)}) rotate(${nick.toFixed(2)})`);
    hals.setAttribute('d', `M 70 -426 Q ${(lerp(70, kx, 0.55)).toFixed(1)} ${(lerp(-426, ky, 0.45) - 8).toFixed(1)} ${(kx - 26).toFixed(1)} ${(ky - 36).toFixed(1)} L ${(kx + 44).toFixed(1)} ${(ky + 62).toFixed(1)} Q ${(kx - 20).toFixed(1)} ${(ky + 150).toFixed(1)} 198 -280 Z`);
    const m = (w) => `M ${(kx + 46).toFixed(1)} ${(ky + 52).toFixed(1)} Q ${(kx - 6).toFixed(1)} ${(ky + 130).toFixed(1)} 206 ${-300 + w} L 206 ${-214 + w} L 184 ${-250 + w} L 168 ${-196 + w} L 150 ${-244 + w} L 126 ${-210 + w} L 122 ${-290 + w} Q ${(lerp(122, kx, 0.5)).toFixed(1)} ${(lerp(-330, ky + 40, 0.5)).toFixed(1)} ${(kx - 4).toFixed(1)} ${(ky + 50).toFixed(1)} Z`; mae.setAttribute('d', m(10)); mae2.setAttribute('d', m(-16));
    lid.setAttribute('transform', `translate(47,-30) scale(1,${clamp(l).toFixed(3)}) translate(-47,30)`); op(lid, l > 0.03 ? 1 : 0);
    const a = (nick * Math.PI) / 180; o.N = [x + s * blick * (kx + 172 * Math.cos(a) - 22 * Math.sin(a)), y + s * (ky - hb + 172 * Math.sin(a) + 22 * Math.cos(a))]; } };
  return o;
}

// Haarnadel-Äderchen (Schlinge) mit fließenden Blutkörperchen. Ursprung = unten Mitte, ca. 46 × 120. set(x, y, s, k wächst 0..1, t)
export function haarnadel(p, { ader = '#ff5340', zelle = '#ffd7cc', seed = 1 } = {}) {
  const g = S('g', {}, p), d = 'M -15 0 C -20 -40 -26 -108 0 -112 C 26 -108 20 -40 15 0'; S('path', { d, fill: 'none', stroke: '#7c0f18', 'stroke-width': 21, 'stroke-linecap': 'round', opacity: 0.55 }, g);
  const a = S('path', { d, fill: 'none', stroke: ader, 'stroke-width': 14, 'stroke-linecap': 'round', pathLength: 100 }, g), z = S('path', { d, fill: 'none', stroke: zelle, 'stroke-width': 6.5, 'stroke-linecap': 'round', pathLength: 100, 'stroke-dasharray': '1 13.2857' }, g);
  return { g, set(x, y, s, k, t) { tf(g, x, y, s * (0.5 + 0.5 * k), 0); op(g, k > 0.01 ? Math.min(1, k * 3) : 0); a.setAttribute('stroke-dasharray', `${(100 * k).toFixed(1)} 300`); z.setAttribute('stroke-dashoffset', (-mod(t * 26 + seed * 3.7, 14.2857)).toFixed(2)); op(z, k > 0.9 ? 1 : 0); } };
}

// Laufband fürs Tier. Ursprung = Mitte der Lauffläche (Oberkante), ca. 760 breit. update(weg)
export function laufband(p, { b = 400 } = {}) {
  const g = S('g', {}, p); S('path', { d: `M ${b - 30} 10 L ${b + 40} -330 L ${b - 70} -350`, fill: 'none', stroke: '#dfe7f2', 'stroke-width': 22, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, g); S('rect', { x: b - 120, y: -386, width: 92, height: 62, rx: 12, fill: F.gelb }, g); S('path', { d: `M ${b - 104} -352 l 14 0 l 8 -18 l 12 32 l 8 -14 l 14 0`, fill: 'none', stroke: F.tinte, 'stroke-width': 6, 'stroke-linejoin': 'round' }, g);
  S('rect', { x: -b - 30, y: 0, width: 2 * b + 60, height: 86, rx: 43, fill: '#1a2030' }, g); const st = S('path', { fill: 'none', stroke: '#4a566f', 'stroke-width': 12 }, g); S('rect', { x: -b, y: 26, width: 2 * b, height: 34, rx: 17, fill: '#3a465f' }, g); const R = [-b + 12, -b / 3, b / 3, b - 12].map((x) => { const r = S('g', {}, g); S('circle', { r: 23, fill: '#c9d3e2' }, r); S('rect', { x: -3, y: -20, width: 6, height: 40, fill: '#3a465f' }, r); return [r, x]; });
  return { g, update(w) { let d = ''; for (let i = 0; i < 12; i++) { const x = -b + mod(i * (2 * b / 12) - w, 2 * b); d += `M ${x.toFixed(1)} 4 l 0 16 M ${(-x).toFixed(1)} 66 l 0 16 `; } st.setAttribute('d', d); R.forEach(([r, x]) => r.setAttribute('transform', `translate(${x},43) rotate(${(-w * 2.4).toFixed(1)})`)); } };
}
// Wärmekamera auf Stativ, schaut nach links. Ursprung = Boden. Höhe ca. 420.
export function waermekamera(p) { const g = S('g', {}, p); S('path', { d: 'M 0 -300 L -86 0 M 0 -300 L 86 0 M 0 -300 L 8 0', stroke: '#26304a', 'stroke-width': 17, 'stroke-linecap': 'round' }, g); S('rect', { x: -72, y: -410, width: 160, height: 108, rx: 20, fill: '#f5f2e9' }, g); S('rect', { x: -72, y: -340, width: 160, height: 38, rx: 18, fill: '#000', opacity: 0.12 }, g); S('rect', { x: -112, y: -392, width: 56, height: 72, rx: 12, fill: '#26304a' }, g); S('circle', { cx: -112, cy: -356, r: 22, fill: F.rot }, g); S('circle', { cx: -118, cy: -362, r: 7, fill: '#fff', opacity: 0.8 }, g); S('rect', { x: 8, y: -394, width: 60, height: 40, rx: 8, fill: F.gelb }, g); return g; }
