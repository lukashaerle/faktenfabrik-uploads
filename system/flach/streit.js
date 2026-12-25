// Figuren von vorn mit Mimik + Requisiten für „Wer hat recht?“ (seit 25.12.2026). Alles hängt nur von t ab; Text nie ins SVG außer Ziffern und §.
// figur(): Ursprung zwischen den Füßen, rund 690 hoch, schaut in die Kamera. Handziele aL/aR in eigenen Koordinaten (L = im Bild links).
import { clamp, lerp, pr, eo3, eio, mulberry32 } from '../stil3d/core/util.js';
import { S, F } from './flach.js';
import { tf, op, zeig } from './objekte.js';

export const rede = (t, a = .55) => a * (.35 + .65 * Math.abs(Math.sin(t * 11.3) * Math.cos(t * 4.1)));
export const zitter = (t, a, f = 40) => a * Math.sin(t * f);
let NR = 0;
const mixP = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];

export function figur(p, { haut = '#efbf98', schatten = '#d99c74', haar = '#3a2418', stil = 'bob', kleid = '#f0b429', kleid2 = '#d2951a', hose = '#2f3a52', schuh = '#181c26', brille = false, bart = null, krawatte = null,
  kapuze = false, muster = null, kette = false, breit = 1, rock = false, falten = false, ohrringe = false, haube = false, robe = false } = {}) {
  const g = S('g', {}, p), i = S('g', {}, g), id = 'fg' + NR++;
  const sha = S('ellipse', { cx: 0, cy: 4, rx: 120 * breit, ry: 17, fill: '#000', opacity: .26 }, i);
  const bein = (s) => { const b = S('g', {}, i); S('path', { d: 'M 0 0 L 0 205', stroke: hose, 'stroke-width': 58, 'stroke-linecap': 'round' }, b); S('path', { d: `M ${-30} 232 Q ${-34} 200 0 200 Q 30 200 ${s > 0 ? 58 : 34} 218 Q ${s > 0 ? 64 : 40} 234 ${s > 0 ? 58 : 34} 234 H -26 Z`, fill: schuh, transform: s > 0 ? '' : 'scale(-1,1)' }, b); return b; };
  const bl = bein(-1), br = bein(1);
  const o = S('g', {}, i), w = 88 * breit;
  const armB = S('g', {}, o), hh = S('g', {}, o);                                     // Haare hinten
  const leib = robe || rock ? `M ${-w} -455 Q ${-w + 6} -500 -40 -506 H 40 Q ${w - 6} -500 ${w} -455 L ${w + 46} ${robe ? -70 : -130} Q 0 ${robe ? -40 : -100} ${-w - 46} ${robe ? -70 : -130} Z` : `M ${-w} -450 Q ${-w + 4} -500 -40 -506 H 40 Q ${w - 4} -500 ${w} -450 L ${w - 4} -236 Q ${w - 4} -206 ${w - 34} -206 H ${-w + 34} Q ${-w + 4} -206 ${-w + 4} -236 Z`;
  const cp = S('clipPath', { id }, S('defs', {}, g)); S('path', { d: leib }, cp);
  const rumpf = S('g', {}, o); S('rect', { x: -26, y: -545, width: 52, height: 60, rx: 20, fill: schatten }, rumpf);
  S('path', { d: leib, fill: kleid }, rumpf); const mu = S('g', { 'clip-path': `url(#${id})` }, rumpf);
  S('path', { d: `M ${w * .35} -520 H 200 V 0 H ${w * .2} Z`, fill: '#000', opacity: .1 }, mu);
  if (muster === 'strick') { for (let y = 0; y < 7; y++) { let d = ''; for (let x = -7; x < 8; x++) d += `M ${x * 24 - 12} ${-470 + y * 42} l 12 15 l 12 -15 `; S('path', { d, stroke: y % 2 ? '#ffffff' : kleid2, 'stroke-width': 8, fill: 'none', 'stroke-linejoin': 'round', opacity: .85 }, mu); } }
  if (muster === 'punkte') for (let y = 0; y < 9; y++) for (let x = -5; x < 6; x++) S('circle', { cx: x * 40 + (y % 2) * 20, cy: -480 + y * 44, r: 7, fill: kleid2 }, mu);
  if (muster === 'karo') { for (let x = -5; x < 6; x++) S('rect', { x: x * 44 - 8, y: -520, width: 16, height: 420, fill: kleid2, opacity: .55 }, mu); for (let y = 0; y < 8; y++) S('rect', { x: -160, y: -490 + y * 44, width: 320, height: 14, fill: kleid2, opacity: .55 }, mu); }
  if (krawatte) { S('path', { d: 'M -40 -506 L 0 -430 L 40 -506 Z', fill: '#f5f2e9' }, rumpf); S('path', { d: 'M -12 -494 H 12 L 8 -474 L 20 -350 L 0 -322 L -20 -350 L -8 -474 Z', fill: krawatte }, rumpf); S('path', { d: 'M -42 -508 L -72 -440 L -18 -330 L 0 -322 L -26 -440 Z M 42 -508 L 72 -440 L 18 -330 L 0 -322 L 26 -440 Z', fill: kleid2 }, rumpf); }
  if (robe) { S('path', { d: 'M -34 -508 L -18 -400 H 18 L 34 -508 Z', fill: '#f5f2e9' }, rumpf); S('path', { d: `M -40 -508 L -72 -90 H -46 L -14 -508 Z M 40 -508 L 72 -90 H 46 L 14 -508 Z`, fill: kleid2 }, rumpf); }
  if (kapuze) { S('path', { d: 'M -62 -500 Q 0 -440 62 -500 Q 50 -470 0 -462 Q -50 -470 -62 -500 Z', fill: kleid2 }, rumpf); S('path', { d: 'M -18 -470 V -404 M 18 -470 V -418', stroke: '#f5f2e9', 'stroke-width': 7, 'stroke-linecap': 'round' }, rumpf); S('path', { d: 'M -50 -300 H 50 L 62 -238 H -62 Z', fill: kleid2, opacity: .7 }, rumpf); }
  if (kette) for (let q = -4; q <= 4; q++) S('circle', { cx: q * 13, cy: -486 + 22 * (1 - (q * q) / 16), r: 8, fill: '#f7f3ff' }, rumpf);
  const k = S('g', {}, o), kh = S('g', {}, k);
  // Haare hinten
  if (stil === 'bob') S('path', { d: 'M -98 -590 Q -104 -700 0 -702 Q 104 -700 98 -590 L 104 -506 Q 70 -492 60 -520 H -60 Q -70 -492 -104 -506 Z', fill: haar }, kh);
  if (stil === 'locken') { const r = mulberry32(5); for (let q = 0; q < 26; q++) { const a = Math.PI * (.82 + 1.36 * (q / 25)); S('circle', { cx: Math.cos(a) * 92, cy: -592 + Math.sin(a) * 92 + (Math.abs(Math.cos(a)) > .85 ? 40 : 0), r: 32 + 10 * r(), fill: haar }, kh); } for (const s of [-1, 1]) for (let q = 0; q < 4; q++) S('circle', { cx: s * (92 + 8 * (q % 2)), cy: -560 + q * 34, r: 32, fill: haar }, kh); }
  if (stil === 'dutt') { S('circle', { cx: 0, cy: -706, r: 44, fill: haar }, kh); S('circle', { cx: 10, cy: -700, r: 30, fill: '#000', opacity: .07 }, kh); S('ellipse', { cx: 0, cy: -606, rx: 98, ry: 92, fill: haar }, kh); }
  for (const s of [-1, 1]) { S('ellipse', { cx: s * 88, cy: -580, rx: 17, ry: 22, fill: haut }, k); S('ellipse', { cx: s * 88, cy: -580, rx: 9, ry: 12, fill: schatten }, k); }
  S('path', { d: 'M -88 -600 Q -90 -690 0 -690 Q 90 -690 88 -600 Q 90 -530 48 -502 Q 0 -478 -48 -502 Q -90 -530 -88 -600 Z', fill: haut }, k);
  const f = S('g', {}, k);                                                            // Gesicht (wandert beim Drehen)
  for (const s of [-1, 1]) S('ellipse', { cx: s * 56, cy: -552, rx: 17, ry: 11, fill: '#ff6a5a', opacity: .28 }, f);
  if (falten) S('path', { d: 'M -62 -574 q -8 8 -4 18 M 62 -574 q 8 8 4 18 M -40 -652 q 40 -10 80 0', stroke: schatten, 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round' }, f);
  const AU = [-1, 1].map((s) => { const a = S('g', {}, f), cid = id + (s < 0 ? 'a' : 'b'), c = S('clipPath', { id: cid }, S('defs', {}, a)), ce = S('ellipse', { rx: 21, ry: 25 }, c), e = S('ellipse', { rx: 21, ry: 25, fill: '#fff' }, a), q = S('g', { 'clip-path': `url(#${cid})` }, a), pu = S('g', {}, q); S('circle', { r: 12.5, fill: F.tinte }, pu); S('circle', { cx: -4, cy: -5, r: 4, fill: '#fff' }, pu);
    const li = S('path', { fill: 'none', stroke: schatten, 'stroke-width': 7, 'stroke-linecap': 'round' }, a); return { a, ce, e, pu, li, s }; });
  const BR = [-1, 1].map((s) => S('path', { d: 'M -25 3 Q 0 -9 25 3', fill: 'none', stroke: stil === 'glatze' && !bart ? '#5a4632' : haar === '#d9dde6' ? '#aab0bd' : haar, 'stroke-width': 11, 'stroke-linecap': 'round' }, f));
  S('path', { d: 'M -4 -588 Q 16 -566 6 -556 Q -4 -552 -12 -557', stroke: schatten, 'stroke-width': 8, fill: 'none', 'stroke-linecap': 'round' }, f);
  const mundF = S('path', { fill: '#6e1420' }, f), zahn = S('path', { fill: '#fff' }, f), mundL = S('path', { fill: 'none', stroke: '#8a3a30', 'stroke-width': 8, 'stroke-linecap': 'round' }, f);
  if (bart) S('path', { d: 'M -50 -538 Q -30 -564 0 -552 Q 30 -564 50 -538 Q 26 -532 0 -538 Q -26 -532 -50 -538 Z', fill: bart }, f);
  if (brille) { for (const s of [-1, 1]) S('circle', { cx: s * 35, cy: -596, r: 32, fill: '#dff1ff', 'fill-opacity': .22, stroke: '#1c2433', 'stroke-width': 7 }, f); S('path', { d: 'M -5 -598 Q 0 -604 5 -598 M -66 -600 L -86 -606 M 66 -600 L 86 -606', stroke: '#1c2433', 'stroke-width': 7, fill: 'none' }, f); }
  // Haare vorn
  const kv = S('g', {}, k);
  if (stil === 'bob') S('path', { d: 'M -96 -584 Q -100 -704 2 -704 Q 102 -704 96 -584 Q 86 -636 52 -650 Q -20 -632 -70 -650 Q -88 -620 -96 -584 Z', fill: haar }, kv);
  if (stil === 'locken') { const r = mulberry32(9); for (let q = 0; q < 9; q++) S('circle', { cx: -78 + q * 19.5, cy: -676 + 13 * Math.abs(q - 4) + 5 * r(), r: 26, fill: haar }, kv); }
  if (stil === 'dutt') S('path', { d: 'M -92 -590 Q -98 -700 0 -700 Q 98 -700 92 -590 Q 74 -656 0 -662 Q -74 -656 -92 -590 Z', fill: haar }, kv);
  if (stil === 'kurz') S('path', { d: 'M -92 -590 Q -110 -712 6 -716 Q 112 -716 92 -590 Q 88 -636 66 -652 Q 20 -636 -40 -660 Q -76 -648 -80 -622 Q -88 -612 -92 -590 Z', fill: haar }, kv);
  if (stil === 'gel') { S('path', { d: 'M -92 -596 Q -100 -704 -10 -716 Q 100 -722 92 -596 Q 84 -650 40 -664 Q -30 -676 -76 -650 Q -86 -630 -92 -596 Z', fill: haar }, kv); S('path', { d: 'M -60 -682 Q 0 -706 60 -684', stroke: '#fff', 'stroke-width': 7, opacity: .25, fill: 'none', 'stroke-linecap': 'round' }, kv); }
  if (stil === 'glatze') { for (const s of [-1, 1]) S('path', { d: `M ${s * 86} -640 Q ${s * 110} -600 ${s * 92} -556 Q ${s * 78} -580 ${s * 80} -624 Z`, fill: haar }, kv); S('ellipse', { cx: -26, cy: -668, rx: 26, ry: 10, fill: '#fff', opacity: .4, transform: 'rotate(-14 -26 -668)' }, kv); }
  if (haube) { S('path', { d: 'M -104 -622 Q -120 -740 0 -744 Q 120 -740 104 -622 Q 0 -664 -104 -622 Z', fill: '#7fd3ff' }, kv); S('path', { d: 'M -106 -622 q 18 -24 35 -12 q 18 -22 35 -10 q 18 -18 36 -2 q 18 -16 35 0 q 18 -12 35 12 q 18 -8 36 12', stroke: '#fff', 'stroke-width': 13, fill: 'none', 'stroke-linecap': 'round' }, kv); for (const [x, y] of [[-50, -690], [10, -716], [56, -680]]) S('circle', { cx: x, cy: y, r: 10, fill: '#fff', opacity: .8 }, kv); }
  const OR = ohrringe ? [-1, 1].map((s) => { const q = ohrring(k); q.s = s; return q; }) : [];
  const armM = (dunkel) => { const a = S('g', {}, o), l = S('path', { fill: 'none', stroke: kleid, 'stroke-width': 46, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, a), m = S('path', { fill: 'none', stroke: '#000', 'stroke-width': 46, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: dunkel }, a), h = S('g', {}, a); S('circle', { r: 25, fill: haut }, h); S('path', { d: 'M -8 -14 Q 4 -40 16 -20', stroke: haut, 'stroke-width': 15, 'stroke-linecap': 'round', fill: 'none' }, h); return { a, l, m, h }; };
  const A = [armM(.04), armM(.12)];
  const setArm = (q, s, ziel) => { const x0 = s * (w - 14), y0 = -456; let [x, y] = ziel; const L = 128, d0 = Math.hypot(x - x0, y - y0), r = Math.max(L, d0 / 2 + .1), dx = x - x0, dy = y - y0, d = Math.max(1, d0), h = Math.sqrt(Math.max(0, r * r - d * d / 4));
    let nx = -dy / d, ny = dx / d; const ax = x0 + dx / 2 + nx * h, bx = x0 + dx / 2 - nx * h, ay = y0 + dy / 2 + ny * h, by = y0 + dy / 2 - ny * h; const nimmA = (ay * 1 + ax * s * .6) > (by * 1 + bx * s * .6), ex = nimmA ? ax : bx, ey = nimmA ? ay : by;
    const t = `M ${x0.toFixed(1)} ${y0} L ${ex.toFixed(1)} ${ey.toFixed(1)} L ${lerp(ex, x, .88).toFixed(1)} ${lerp(ey, y, .88).toFixed(1)}`; q.l.setAttribute('d', t); q.m.setAttribute('d', t); q.h.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${(Math.atan2(y - ey, x - ex) * 57.3 + 90).toFixed(1)}) scale(${s},1)`); };
  return { g, kopf: k, vorn: A, hinten: armB, rumpf, ohr: OR,
    set({ x = 0, y = 0, s = 1, lehn = 0, kopf = 0, kx = 0, ky = 0, dreh = 0, blick = [0, 0], braue = 0, mund = .3, auf = 0, lid = 1, lidL = null, aL = [-118, -232], aR = [118, -232], gang = 0, ph = 0, sy = 1, rot = 0, glanz = 0, beine = true, boden = true } = {}) {
      zeig(bl, beine); zeig(br, beine); zeig(sha, beine && boden);
      g.setAttribute('transform', `translate(${x.toFixed(1)},${(y - 9 * gang * Math.abs(Math.sin(ph))).toFixed(1)}) rotate(${rot.toFixed(2)}) scale(${s.toFixed(4)},${(s * sy).toFixed(4)})`);
      bl.setAttribute('transform', `translate(-40,-232) rotate(${(20 * gang * Math.sin(ph)).toFixed(1)})`); br.setAttribute('transform', `translate(40,-232) rotate(${(-20 * gang * Math.sin(ph)).toFixed(1)})`);
      o.setAttribute('transform', `rotate(${lehn.toFixed(2)} 0 -220)`); k.setAttribute('transform', `translate(${kx.toFixed(1)},${ky.toFixed(1)}) rotate(${kopf.toFixed(2)} 0 -500)`);
      f.setAttribute('transform', `translate(${(dreh * 26).toFixed(1)},0) scale(${(1 - .1 * Math.abs(dreh)).toFixed(3)},1)`); kh.setAttribute('transform', `translate(${(-dreh * 10).toFixed(1)},0)`); kv.setAttribute('transform', `translate(${(dreh * 7).toFixed(1)},0)`);
      for (const q of AU) { const L = clamp(q.s < 0 && lidL != null ? lidL : lid, .04, 1.3), ry = 25 * L; q.a.setAttribute('transform', `translate(${q.s * 35},-596)`); q.e.setAttribute('ry', ry.toFixed(1)); q.ce.setAttribute('ry', ry.toFixed(1)); q.pu.setAttribute('transform', `translate(${(blick[0] * 10).toFixed(1)},${(blick[1] * 11).toFixed(1)})`); q.li.setAttribute('d', `M -22 ${(-ry * .45).toFixed(1)} Q 0 ${(-ry * 1.35).toFixed(1)} 22 ${(-ry * .45).toFixed(1)}`); q.pu.style.display = L < .15 ? 'none' : ''; }
      BR.forEach((e, j) => { const q = j ? 1 : -1; e.setAttribute('transform', `translate(${q * 37},${(-640 - 14 * Math.max(0, braue) + 10 * Math.max(0, -braue)).toFixed(1)}) rotate(${(braue < 0 ? q * braue * 22 : q * braue * 9).toFixed(1)})`); });
      const wm = 27 + 12 * Math.abs(mund) - 9 * auf * (mund < .2 ? 1 : 0), my = -528 - mund * 7, c1 = my + mund * 17, c2 = c1 + 12 + auf * 78;
      if (auf > .06) { zeig(mundF, true); zeig(zahn, true); zeig(mundL, false); mundF.setAttribute('d', `M ${-wm} ${my} Q 0 ${c1.toFixed(1)} ${wm} ${my} Q ${(wm * .8).toFixed(1)} ${c2.toFixed(1)} 0 ${c2.toFixed(1)} Q ${(-wm * .8).toFixed(1)} ${c2.toFixed(1)} ${-wm} ${my} Z`); zahn.setAttribute('d', `M ${-wm * .8} ${my + mund * 3} Q 0 ${c1.toFixed(1)} ${wm * .8} ${my + mund * 3} L ${wm * .7} ${(my + 9 + mund * 6).toFixed(1)} Q 0 ${(c1 + 9).toFixed(1)} ${-wm * .7} ${(my + 9 + mund * 6).toFixed(1)} Z`); }
      else { zeig(mundF, false); zeig(zahn, false); zeig(mundL, true); mundL.setAttribute('d', `M ${-wm} ${my} Q 0 ${(my + mund * 32).toFixed(1)} ${wm} ${my}`); }
      setArm(A[0], -1, aL); setArm(A[1], 1, aR);
      for (const q of OR) { q.set(q.s * 92 + dreh * 3, -562, .3, -kopf - lehn + 4 * Math.sin(glanz * 3 + q.s)); q.glanz(glanz + q.s); }
    } };
}
// Ohrring mit Tropfen-Diamant. Ursprung = Haken oben, rund 420 hoch bei s = 1. glanz(t) lässt Facetten und Sterne blitzen.
const TR = 'M 0 -70 C 40 -10 96 40 96 108 A 96 96 0 0 1 -96 108 C -96 40 -40 -10 0 -70 Z';
export function ohrring(p) {
  const g = S('g', {}, p), id = 'or' + NR++, cp = S('clipPath', { id }, S('defs', {}, g)); S('path', { d: TR }, cp);
  S('path', { d: 'M 0 40 V -8 Q 0 -44 28 -44 Q 56 -44 52 -4', fill: 'none', stroke: '#e0ac1c', 'stroke-width': 13, 'stroke-linecap': 'round' }, g);
  S('circle', { cy: 74, r: 42, fill: '#e0ac1c' }, g); S('circle', { cy: 74, r: 33, fill: '#d8f3ff' }, g); const k = S('path', { d: 'M -33 74 L 0 41 L 33 74 L 0 107 Z', fill: '#fff' }, g); S('path', { d: 'M -16 74 L 0 58 L 16 74 L 0 90 Z', fill: '#8fd6f7' }, g);
  const t = S('g', { transform: 'translate(0,194)' }, g); S('path', { d: TR, fill: '#e0ac1c', stroke: '#e0ac1c', 'stroke-width': 22 }, t); const c = S('g', { 'clip-path': `url(#${id})` }, t); S('rect', { x: -100, y: -80, width: 200, height: 300, fill: '#8fd6f7' }, c);
  const Z = [0, 96], R = [], P = []; for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283; P.push([Math.cos(a), Math.sin(a)]); }
  P.forEach((q, i) => { const n = P[(i + 1) % 12], f = (v, r) => `${(v[0] * r).toFixed(1)} ${(Z[1] + v[1] * r * (v[1] < 0 ? 1.75 : 1)).toFixed(1)}`; R.push(S('path', { d: `M ${f(q, 46)} L ${f(q, 125)} L ${f(n, 125)} L ${f(n, 46)} Z`, fill: i % 3 ? '#ffffff' : '#4fb7ea' }, c)); S('path', { d: `M 0 ${Z[1]} L ${f(q, 46)} L ${f(n, 46)} Z`, fill: i % 2 ? '#e9f9ff' : '#bfeafd' }, c); });
  const ST = [[-52, 180], [58, 262], [10, 60], [-30, 320]].map(([x, y]) => { const e = S('path', { d: 'M 0 -46 Q 5 -5 46 0 Q 5 5 0 46 Q -5 5 -46 0 Q -5 -5 0 -46 Z', fill: '#fff' }, g); return { e, x, y }; });
  return { g, set: (x, y, s = 1, r = 0) => tf(g, x, y, s, r), glanz(u) { R.forEach((e, i) => e.setAttribute('opacity', (.25 + .6 * (.5 + .5 * Math.sin(u * 5 + i * 1.9))).toFixed(3))); ST.forEach((q, i) => { const k = Math.pow(Math.max(0, Math.sin(u * 3.1 + i * 1.7)), 6); tf(q.e, q.x, q.y, .2 + 1.2 * k, u * 60); op(q.e, k); }); } };
}
// Große Hand mit Unterarm, greift von links nach rechts (für rechts spiegeln). Ursprung = Griffpunkt. finger: vor dem Gegenstand, arm: dahinter.
export function greifhand(hinten, vorn, { haut = '#efbf98', schatten = '#d99c74', aermel = '#3b5bd0', aermel2 = '#2c469f', nagel = '#ffd9c2' } = {}) {
  const a = S('g', {}, hinten), v = S('g', {}, vorn);
  S('path', { d: 'M -900 -74 H -190 V 96 H -900 Z', fill: aermel }, a); S('path', { d: 'M -900 40 H -190 V 96 H -900 Z', fill: aermel2 }, a); S('rect', { x: -218, y: -92, width: 58, height: 206, rx: 22, fill: aermel2 }, a);
  S('path', { d: 'M -176 -58 Q -80 -96 10 -84 Q 60 -70 56 10 Q 60 90 0 104 Q -90 110 -176 76 Z', fill: haut }, a);
  S('path', { d: 'M -130 60 Q -40 118 40 82 L 30 104 Q -50 124 -140 84 Z', fill: schatten }, a);
  [-70, -18, 34, 82].forEach((y, i) => { S('rect', { x: -66 + i * 5, y: y - 25, width: 122 - i * 9, height: 50, rx: 25, fill: schatten }, v); S('rect', { x: -66 + i * 5, y: y - 27, width: 118 - i * 9, height: 45, rx: 23, fill: haut }, v); S('rect', { x: 18 - i * 4, y: y - 18, width: 28, height: 24, rx: 12, fill: nagel }, v); });
  return { set(x, y, r = 0, s = 1, spiegel = 1) { const d = `translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${spiegel * s},${s}) rotate(${r.toFixed(2)})`; a.setAttribute('transform', d); v.setAttribute('transform', d); } };
}
// Samtkarte mit zwei Ohrringen. Ursprung = Mitte, 560 × 520.
export function schmuckkarte(p) {
  const g = S('g', {}, p); S('rect', { x: -270, y: -245, width: 560, height: 520, rx: 40, fill: '#000', opacity: .3 }, g); S('rect', { x: -280, y: -260, width: 560, height: 520, rx: 40, fill: '#e0ac1c' }, g); S('rect', { x: -264, y: -244, width: 528, height: 488, rx: 30, fill: '#4b1d78' }, g);
  S('path', { d: 'M -264 -150 Q 0 -60 264 -150 V -214 Q 264 -244 234 -244 H -234 Q -264 -244 -264 -214 Z', fill: '#5f2a94' }, g);
  const o = [ohrring(g), ohrring(g)]; return { g, set: (x, y, s = 1, r = 0) => tf(g, x, y, s, r), update(t, schwing = 6) { o.forEach((q, i) => { q.set(i ? 122 : -122, -190, .98, schwing * Math.sin(t * 7 + i)); q.glanz(t + i * .8); }); } };
}
export const HERZ = 'M 0 90 C -150 -10 -96 -132 0 -62 C 96 -132 150 -10 0 90 Z';
// Herz, das zerbricht. set(x, y, s, riss 0..1)
export function herz(p, farbe = '#ff4b6a') {
  const g = S('g', {}, p), h = [-1, 1].map((s) => { const id = 'hz' + NR++, c = S('clipPath', { id }, S('defs', {}, g)); S('path', { d: `M 0 -140 L ${18} -70 L -16 -30 L 20 20 L -10 60 L 0 130 L ${s * 260} 130 V -150 Z` }, c); const q = S('g', {}, g), i = S('g', { 'clip-path': `url(#${id})` }, q); S('path', { d: HERZ, fill: farbe }, i); S('path', { d: 'M -74 -40 Q -66 -76 -36 -74', stroke: '#fff', 'stroke-width': 14, 'stroke-linecap': 'round', fill: 'none', opacity: .6 }, i); return q; });
  return { g, set(x, y, s, r = 0) { tf(g, x, y, s, 0); h[0].setAttribute('transform', `translate(${-60 * r},${70 * r * r}) rotate(${-24 * r})`); h[1].setAttribute('transform', `translate(${60 * r},${70 * r * r}) rotate(${24 * r})`); } };
}
// Zimmer: Wand mit Streifen, Leiste, Boden. boden = y der Bodenkante
export function zimmer(p, { wand = '#3a4a7a', wand2 = '#43558a', boden = '#7a4a2c', boden2 = '#8a5634', leiste = '#f5f2e9', y = 1290, streifen = 120, x0 = -900, x1 = 1980 } = {}) {
  const g = S('g', {}, p); S('rect', { x: x0, y: -700, width: x1 - x0, height: 700 + y, fill: wand }, g); for (let x = x0; x < x1; x += streifen * 2) S('rect', { x, y: -700, width: streifen, height: 700 + y, fill: wand2 }, g);
  S('rect', { x: x0, y, width: x1 - x0, height: 1500, fill: boden }, g); for (let j = 0; j < 8; j++) S('rect', { x: x0, y: y + 70 + j * 90, width: x1 - x0, height: 8, fill: '#000', opacity: .13 }, g); for (let j = 0; j < 8; j++) for (let i = 0; i < 9; i++) S('rect', { x: x0 + i * 330 + (j % 2) * 160, y: y + (j ? 70 + (j - 1) * 90 : 0), width: 7, height: j ? 90 : 70, fill: '#000', opacity: .13 }, g);
  S('rect', { x: x0, y: y - 34, width: x1 - x0, height: 38, fill: leiste }, g); S('rect', { x: x0, y: y + 4, width: x1 - x0, height: 26, fill: '#000', opacity: .2 }, g); return g;
}
// Strahlenkranz hinter Gegenständen (dreht langsam)
export function strahlen(p, farbe, n = 14, R = 1500) { const g = S('g', {}, p); for (let i = 0; i < n; i++) { const a = (i / n) * 6.283, b = a + 3.1416 / n; S('path', { d: `M 0 0 L ${(Math.cos(a) * R).toFixed(0)} ${(Math.sin(a) * R).toFixed(0)} L ${(Math.cos(b) * R).toFixed(0)} ${(Math.sin(b) * R).toFixed(0)} Z`, fill: farbe }, g); } return { g, set: (x, y, w) => tf(g, x, y, 1, w) }; }
// Papier mit Zeilen (Blatt), Ursprung = Mitte
export function blatt(p, { w = 150, h = 200, kopf = null, zeilen = 6, farbe = '#ffffff' } = {}) { const g = S('g', {}, p); S('rect', { x: -w / 2 + 5, y: -h / 2 + 7, width: w, height: h, rx: 6, fill: '#000', opacity: .22 }, g); S('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 6, fill: farbe }, g); if (kopf) S('rect', { x: -w / 2, y: -h / 2, width: w, height: h * .17, rx: 6, fill: kopf }, g);
  for (let i = 0; i < zeilen; i++) S('rect', { x: -w * .38, y: -h * .24 + i * h * .105, width: w * (i % 3 === 2 ? .5 : .76), height: h * .035, rx: 2, fill: '#9aa3b2' }, g); return g; }
// Fliegende Teile (Papiere, Kleider, Konfetti). mach(i, gruppe) zeichnet ein Teil; update(t, t0, x, y)
export function fliegen(p, n, mach, { seed = 3, v = [500, 1100], breit = 1.5, g: gr = 1300, d = 2.2, auf = -1.1 } = {}) {
  const r = mulberry32(seed), G = S('g', {}, p), P = []; for (let i = 0; i < n; i++) { const e = S('g', {}, G); mach(i, e); const a = (r() - .5) * breit * 2 + auf * 0; P.push({ e, vx: a * lerp(v[0], v[1], r()) * .7, vy: auf * lerp(v[0], v[1], r()), w: (r() - .5) * 700, s: .7 + .6 * r(), f: r() * .15 }); }
  return { g: G, update(t, t0, x, y) { const u = t - t0; if (u <= 0 || u > d) { zeig(G, false); return; } zeig(G, true); for (const q of P) { const w = Math.max(0, u - q.f); tf(q.e, x + q.vx * w * (1 - .16 * w), y + q.vy * w + gr * w * w * .5, q.s * eo3(pr(u, q.f, .15)) + .0001, q.w * w); q.e.setAttribute('opacity', clamp((d - u) / .3).toFixed(2)); } } };
}
export function konfetti(p, n = 46, seed = 8) { const C = [F.gelb, F.rot, F.gruen, '#4fb7ea', '#ffffff', '#b06bff']; return fliegen(p, n, (i, e) => S('rect', { x: -11, y: -7, width: 22, height: 14, rx: 3, fill: C[i % 6] }, e), { seed, v: [600, 1500], breit: 1.3, g: 1500, d: 2.4 }); }
// Pfad aus Schlüsselbildern [t, a, b, …]; steht zwischen zwei Zeilen fast keine Zeit, ist es ein harter Schnitt
export function key(K, t, e = eio) { if (t <= K[0][0]) return K[0].slice(1); for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const k = e(clamp((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); return K[i].slice(1).map((v, j) => lerp(K[i - 1][j + 1], v, k)); } return K[K.length - 1].slice(1); }
// Hund von der Seite (schaut nach rechts), Ursprung = Mitte am Boden, rund 420 lang. set({x, y, s, wedel, zunge, ph, gang})
export function hund(p, { fell = '#c98a4a', dunkel = '#8a5a2c', bauch = '#f0d2a8' } = {}) {
  const g = S('g', {}, p); S('ellipse', { cx: 0, cy: 4, rx: 210, ry: 16, fill: '#000', opacity: .25 }, g);
  const sw = S('path', { d: 'M 0 0 Q -70 -30 -86 -120', stroke: fell, 'stroke-width': 34, 'stroke-linecap': 'round', fill: 'none' }, g);
  const B = [-120, -78, 88, 128].map((x, i) => { const q = S('g', {}, g); S('path', { d: 'M 0 0 V 104 h 18', stroke: i % 2 ? fell : dunkel, 'stroke-width': 40, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }, q); q.x = x; return q; });
  S('path', { d: 'M -160 -210 Q -170 -110 -110 -100 H 110 Q 170 -110 160 -230 Q 90 -250 0 -240 Q -110 -250 -160 -210 Z', fill: fell }, g); S('path', { d: 'M -100 -112 Q 0 -140 110 -112 Q 100 -98 0 -98 Q -90 -98 -100 -112 Z', fill: bauch }, g); S('ellipse', { cx: -40, cy: -200, rx: 56, ry: 34, fill: dunkel }, g);
  const k = S('g', {}, g); S('path', { d: 'M -10 40 L 40 40 L 70 -40 L -20 -50 Z', fill: fell }, k); S('circle', { cx: 40, cy: -80, r: 76, fill: fell }, k); S('ellipse', { cx: 104, cy: -54, rx: 60, ry: 40, fill: bauch }, k); S('ellipse', { cx: 150, cy: -72, rx: 20, ry: 15, fill: F.tinte }, k);
  const zu = S('path', { d: 'M 84 -26 Q 88 44 108 44 Q 130 44 126 -28 Z', fill: '#ff7a8a' }, k); S('path', { d: 'M 60 -34 Q 104 -10 150 -40', stroke: '#6e4420', 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round' }, k);
  S('circle', { cx: 64, cy: -98, r: 17, fill: '#fff' }, k); S('circle', { cx: 69, cy: -97, r: 10, fill: F.tinte }, k); S('path', { d: 'M -10 -140 Q -64 -130 -56 -30 Q -40 0 -14 -30 Q 4 -90 20 -140 Z', fill: dunkel }, k); S('rect', { x: -14, y: 6, width: 72, height: 22, rx: 11, fill: F.rot }, k); S('circle', { cx: 30, cy: 34, r: 12, fill: F.gelb }, k);
  return { g, set({ x, y, s = 1, blick = 1, t = 0, wedel = 1, zunge = 1, gang = 0, nick = 0, rot = 0 }) { g.setAttribute('transform', `translate(${x.toFixed(1)},${(y - 14 * gang * Math.abs(Math.sin(t * 14))).toFixed(1)}) rotate(${rot}) scale(${(s * blick).toFixed(4)},${s.toFixed(4)})`); sw.setAttribute('transform', `translate(-150,-196) rotate(${(24 * wedel * Math.sin(t * 17)).toFixed(1)})`); B.forEach((q, i) => q.setAttribute('transform', `translate(${q.x},-120) rotate(${(26 * gang * Math.sin(t * 14 + (i % 2) * 3.1 + (i > 1 ? 1.5 : 0))).toFixed(1)})`)); k.setAttribute('transform', `translate(150,-240) rotate(${(nick + 3 * Math.sin(t * 5)).toFixed(1)})`); zu.setAttribute('transform', `translate(0,${(6 * Math.sin(t * 12)).toFixed(1)})`); zeig(zu, zunge > 0); } };
}
// Wortzeit innerhalb eines Absatzes: pw(3, 'ab') = Beginn des Wortes „ab“ in Absatz 3 (genaues Wort, sonst Wortanfang)
export function absatzWort(DATA) { const n = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
  return (p, wort, nth = 0, ende = false) => { const a = DATA.paras[p - 1], b = p < DATA.paras.length ? DATA.paras[p] : DATA.words.length, L = DATA.words.slice(a, b), k = n(wort); for (const f of [(x) => x === k, (x) => x.startsWith(k)]) { const T = L.filter((q) => f(n(q.t))); if (T[nth]) return ende ? T[nth].e : T[nth].s; } throw new Error('Wort „' + wort + '“ nicht in Absatz ' + p); }; }
// Gästebett von vorn (rollbar). Ursprung = Mitte am Boden, 640 breit, Matratze oben bei y −230. Figuren dahinter zeichnen (hinten) oder darauf.
export function gaestebett(p, { decke = '#4f7df0', decke2 = '#3961cc' } = {}) {
  const g = S('g', {}, p); S('ellipse', { cy: 6, rx: 350, ry: 20, fill: '#000', opacity: .26 }, g); const R = [-270, 270].map((x) => { S('rect', { x: x - 12, y: -110, width: 24, height: 80, fill: '#8b96a8' }, g); const q = S('g', { transform: `translate(${x},-22)` }, g); S('circle', { r: 24, fill: '#1c2433' }, q); S('circle', { r: 10, fill: '#aab2c0' }, q); const w = S('g', {}, q); S('rect', { x: -3, y: -20, width: 6, height: 40, fill: '#5a6478' }, w); return w; });
  S('rect', { x: -330, y: -130, width: 660, height: 34, rx: 14, fill: '#aab2c0' }, g); S('rect', { x: -320, y: -235, width: 640, height: 112, rx: 40, fill: '#f5f2e9' }, g); for (let i = 0; i < 9; i++) S('rect', { x: -270 + i * 64, y: -235, width: 14, height: 112, fill: '#8fb4d9', opacity: .75 }, g);
  S('path', { d: 'M -60 -250 H 290 Q 334 -250 330 -200 L 322 -110 Q 200 -84 90 -112 Q 10 -86 -64 -112 Q -84 -190 -60 -250 Z', fill: decke }, g); S('path', { d: 'M -60 -250 H 290 Q 334 -250 332 -212 H -72 Q -72 -236 -60 -250 Z', fill: decke2 }, g); S('rect', { x: -318, y: -292, width: 200, height: 84, rx: 40, fill: '#ffffff' }, g); S('path', { d: 'M -290 -226 Q -220 -206 -150 -228', stroke: '#cfd8e6', 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round' }, g);
  return { g, set(x, y, s = 1, r = 0, weg = 0) { tf(g, x, y, s, r); R.forEach((w) => w.setAttribute('transform', `rotate(${(weg * 2.4).toFixed(1)})`)); } };
}
// Kleiderschrank mit zwei Türen, Ursprung = Mitte am Boden, 520 × 760. auf(k); innen = Gruppe hinter den Türen
export function schrank(p, { farbe = '#9c6238', dunkel = '#7a4a28', hell = '#b87a48' } = {}) {
  const g = S('g', {}, p); S('ellipse', { cy: 6, rx: 290, ry: 20, fill: '#000', opacity: .26 }, g); S('rect', { x: -260, y: -760, width: 520, height: 750, rx: 14, fill: dunkel }, g); S('rect', { x: -232, y: -724, width: 464, height: 680, fill: '#2a1a12' }, g); S('rect', { x: -232, y: -690, width: 464, height: 12, fill: '#aab2c0' }, g); for (const [x, c] of [[-190, '#c8342c'], [-140, '#4f7df0'], [150, '#2fc27b'], [198, '#ffb52e']]) S('path', { d: `M ${x} -686 L ${x - 34} -640 V -420 H ${x + 34} V -640 Z`, fill: c }, g);
  const innen = S('g', {}, g), T = [-1, 1].map((s) => { const q = S('g', {}, g); S('rect', { x: s < 0 ? 0 : -236, y: -734, width: 236, height: 700, rx: 8, fill: farbe }, q); S('rect', { x: s < 0 ? 30 : -206, y: -700, width: 176, height: 290, rx: 8, fill: hell, opacity: .55 }, q); S('rect', { x: s < 0 ? 30 : -206, y: -380, width: 176, height: 310, rx: 8, fill: hell, opacity: .55 }, q); S('circle', { cx: s < 0 ? 208 : -208, cy: -390, r: 13, fill: F.gelb }, q); return { q, s }; }); S('rect', { x: -276, y: -780, width: 552, height: 44, rx: 12, fill: hell }, g);
  return { g, innen, auf(k) { for (const { q, s } of T) q.setAttribute('transform', `translate(${s * 236},0) skewY(${(-s * 12 * k).toFixed(2)}) scale(${lerp(1, -.32, k).toFixed(3)},1)`); } };
}
export function lampenschirm(p) { const g = S('g', {}, p); S('path', { d: 'M -78 -150 H 78 L 142 40 H -142 Z', fill: '#ffd98a' }, g); S('path', { d: 'M 20 -150 H 78 L 142 40 H 50 Z', fill: '#f0b85a' }, g); S('rect', { x: -146, y: 28, width: 292, height: 22, rx: 11, fill: '#c98a2e' }, g); S('rect', { x: -82, y: -160, width: 164, height: 18, rx: 9, fill: '#c98a2e' }, g); for (let i = -4; i <= 4; i++) S('path', { d: `M ${i * 32} 50 v 26`, stroke: '#c98a2e', 'stroke-width': 7, 'stroke-linecap': 'round' }, g); return g; }
export function karton(p, { w = 220, h = 170 } = {}) { const g = S('g', {}, p); S('rect', { x: -w / 2, y: -h, width: w, height: h, rx: 6, fill: '#c98f4e' }, g); S('rect', { x: -w / 2, y: -h, width: w, height: h * .2, rx: 6, fill: '#e0a868' }, g); S('rect', { x: -16, y: -h, width: 32, height: h * .5, fill: '#f0d9a8' }, g); return g; }
export function kleidung(i, e) { const C = ['#ff7a8a', '#4f7df0', '#ffd33d', '#2fc27b', '#b06bff', '#ffffff'][i % 6]; if (i % 3 === 0) S('path', { d: 'M -40 -40 L -16 -48 Q 0 -34 16 -48 L 40 -40 L 58 -8 L 36 4 L 34 48 H -34 L -36 4 L -58 -8 Z', fill: C }, e); else if (i % 3 === 1) { S('path', { d: 'M -14 -44 H 14 V 10 Q 40 14 44 32 H -14 Z', fill: C }, e); S('rect', { x: -14, y: -44, width: 28, height: 12, fill: '#fff', opacity: .7 }, e); } else S('path', { d: 'M -34 -44 H 34 L 42 46 H 12 L 0 -8 L -12 46 H -42 Z', fill: C }, e); }
