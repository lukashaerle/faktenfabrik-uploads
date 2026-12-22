// KULISSE der Liste – pro Folge neu zeichnen. Beispiel: Folge vom 23.12.2026 (nächtliche Straße, Feuerwerk, Polizei stoppt das Fahrzeug der Zeile).
// Platz für Bilder: oben y 0–230, unten y 1480–1900. Dazwischen steht die Liste, dort bleibt es dunkel und ruhig.
// Regel: Bei jeder Zeile passiert unten sichtbar etwas, das zu DIESER Zeile gehört; der Höhepunkt liegt auf ctx.tW[i] (die Folge springt auf).
// ctx: DUR, N, karte (stumm), tA[i] Zeile beginnt, tW[i] Folge springt auf, tEnde(i), aktiv(t) (-1 = keine), tH2 zweiter Satz, tZaehl, tKern, tQ Quelle, tFrage, tBitte, art(i),
//      extra[] (Zeitpunkte in langen Zeilen, an denen sich noch einmal etwas bewegen soll)
import { clamp, lerp, pr, eo3, mulberry32 } from '../stil3d/core/util.js';
import { S, F, auto } from '../flach/flach.js';
import { puls, zeig, tf, op } from '../flach/objekte.js';

// ---------- kleine Zeichnungen für die Straße unten (alles Kulisse, kein Text)
function feuerwerk(p, { x, y, farbe, n = 22, seed = 1, r = 150 }) {
  const g = S('g', { 'stroke-linecap': 'round' }, p), rk = S('line', { stroke: farbe, 'stroke-width': 6 }, g), gl = S('circle', { cx: x, cy: y, fill: farbe }, g), rnd = mulberry32(seed), P = [];
  for (let i = 0; i < n; i++) P.push({ e: S('line', { stroke: i % 3 ? farbe : '#fff8dc', 'stroke-width': (4 + 4 * rnd()).toFixed(1) }, g), a: (i / n) * 6.283 + rnd() * 0.2, v: r * (0.6 + 0.5 * rnd()) });
  g.style.display = 'none';
  return (t, t0, d = 1.25) => {
    const u = t - t0; zeig(g, u > -0.35 && u < d); if (u <= -0.35 || u >= d) return;
    zeig(rk, u < 0);
    if (u < 0) { const s = (u + 0.35) / 0.35, yy = lerp(y + 120, y, eo3(s)); rk.setAttribute('x1', x); rk.setAttribute('x2', x); rk.setAttribute('y1', yy.toFixed(1)); rk.setAttribute('y2', (yy + 50 * (1 - s) + 10).toFixed(1)); }
    op(gl, u < 0 ? 0 : 0.28 * (1 - clamp(u / 0.35))); gl.setAttribute('r', (30 + 150 * Math.max(0, u)).toFixed(1));
    const k = eo3(clamp(u / d)), k2 = eo3(clamp((u - 0.1) / d));
    for (const q of P) { zeig(q.e, u > 0); if (u <= 0) continue; const f = 28 * u * u, f2 = 28 * Math.max(0, u - 0.1) ** 2;
      q.e.setAttribute('x1', (x + Math.cos(q.a) * q.v * k).toFixed(1)); q.e.setAttribute('y1', (y + Math.sin(q.a) * q.v * k + f).toFixed(1));
      q.e.setAttribute('x2', (x + Math.cos(q.a) * q.v * k2).toFixed(1)); q.e.setAttribute('y2', (y + Math.sin(q.a) * q.v * k2 + f2).toFixed(1));
      q.e.setAttribute('opacity', (1 - Math.pow(u / d, 2.5)).toFixed(3)); }
  };
}
const rad = (p, cx, cy, r, felge = '#c9d1d9') => { const w = S('g', { transform: `translate(${cx},${cy})` }, p); S('circle', { r, fill: '#15171c' }, w); S('circle', { r: r * 0.62, fill: felge }, w);
  const sp = S('g', {}, w); S('rect', { x: -r * 0.62, y: -1.6, width: r * 1.24, height: 3.2, fill: '#7d8791' }, sp); S('rect', { x: -1.6, y: -r * 0.62, width: 3.2, height: r * 1.24, fill: '#7d8791' }, sp); S('circle', { r: r * 0.2, fill: '#15171c' }, w); return sp; };
const kopf = (p, x, y, haut = '#e8b48c', hut = F.gelb) => { const k = S('g', { transform: `translate(${x},${y})` }, p); S('circle', { r: 17, fill: haut }, k); S('circle', { cx: 8, cy: -2, r: 2.6, fill: F.tinte }, k);
  S('path', { d: 'M -15 -9 L 2 -52 L 15 -10 Z', fill: hut }, k); S('circle', { cx: 2, cy: -53, r: 5, fill: '#fff' }, k); S('path', { d: 'M -10 -22 L 10 -26 M -6 -34 L 7 -37', stroke: '#ff4b33', 'stroke-width': 4, fill: 'none' }, k); return k; };   // Partyhut
// E-Scooter mit Fahrer, fährt nach rechts. Ursprung = Boden unter der Mitte.
function scooter(p) {
  const g = S('g', {}, p); S('ellipse', { cx: 0, cy: 3, rx: 86, ry: 7, fill: '#000', opacity: 0.28 }, g);
  const w1 = rad(g, -56, -15, 15), w2 = rad(g, 60, -15, 15);
  S('path', { d: 'M -56 -15 L -40 -27 L 44 -27', fill: 'none', stroke: '#2b3140', 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
  S('rect', { x: -38, y: -33, width: 74, height: 8, rx: 4, fill: F.gelb }, g);
  S('path', { d: 'M 60 -15 L 46 -132', fill: 'none', stroke: '#2b3140', 'stroke-width': 8, 'stroke-linecap': 'round' }, g); S('path', { d: 'M 30 -134 L 58 -134', stroke: '#15171c', 'stroke-width': 9, 'stroke-linecap': 'round' }, g);
  const f = S('g', {}, g);
  S('path', { d: 'M -14 -34 L -8 -96 M 10 -34 L 0 -96', stroke: '#222838', 'stroke-width': 17, 'stroke-linecap': 'round', fill: 'none' }, f);
  S('path', { d: 'M -4 -92 L 8 -166', stroke: '#2f9e8f', 'stroke-width': 34, 'stroke-linecap': 'round', fill: 'none' }, f);
  S('path', { d: 'M 8 -158 L 42 -134', stroke: '#27877a', 'stroke-width': 15, 'stroke-linecap': 'round', fill: 'none' }, f);
  kopf(f, 14, -196);
  return { g, set(x, y, s, weg) { tf(g, x, y, s); const a = (weg / 15) * 57.3; w1.setAttribute('transform', `rotate(${a.toFixed(1)})`); w2.setAttribute('transform', `rotate(${a.toFixed(1)})`); f.setAttribute('transform', `rotate(${(1.5 * Math.sin(weg / 40)).toFixed(2)} 0 -30)`); } };
}
// Fahrrad mit Fahrer, fährt nach rechts. Ursprung = Boden unter dem Tretlager.
function fahrrad(p) {
  const g = S('g', {}, p); S('ellipse', { cx: 0, cy: 3, rx: 104, ry: 8, fill: '#000', opacity: 0.28 }, g);
  const R = 36, w1 = rad(g, -62, -R, R, '#3a4258'), w2 = rad(g, 62, -R, R, '#3a4258');
  S('path', { d: `M -62 ${-R} L -20 -92 L 0 ${-R} Z M 0 ${-R} L 46 -94 L -20 -92 M 46 -94 L 62 ${-R} M 46 -94 L 52 -112 L 66 -112 M -20 -92 L -24 -104`, fill: 'none', stroke: '#ff4b33', 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
  S('rect', { x: -40, y: -110, width: 32, height: 8, rx: 4, fill: '#15171c' }, g);
  const b1 = S('path', { stroke: '#1b2030', 'stroke-width': 16, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }, g);
  const kurbel = S('g', { transform: `translate(0,${-R})` }, g); S('rect', { x: -15, y: -2.5, width: 30, height: 5, rx: 2.5, fill: '#c9d1d9' }, kurbel);
  const b2 = S('path', { stroke: '#222838', 'stroke-width': 16, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }, g);
  S('path', { d: 'M -22 -112 L 14 -172', stroke: '#7a4fc0', 'stroke-width': 34, 'stroke-linecap': 'round', fill: 'none' }, g);
  S('path', { d: 'M 14 -166 L 58 -116', stroke: '#6a42ac', 'stroke-width': 15, 'stroke-linecap': 'round', fill: 'none' }, g);
  kopf(g, 24, -202, '#e8b48c', '#3f8cff');
  const bein = (el, ph) => { const fx = 15 * Math.cos(ph), fy = -R + 15 * Math.sin(ph), hx = -22, hy = -108, mx = (hx + fx) / 2 + 22, my = (hy + fy) / 2 - 6; el.setAttribute('d', `M ${hx} ${hy} L ${mx.toFixed(1)} ${my.toFixed(1)} L ${fx.toFixed(1)} ${fy.toFixed(1)}`); };
  return { g, set(x, y, s, weg) { tf(g, x, y, s); const a = (weg / R) * 57.3; w1.setAttribute('transform', `rotate(${a.toFixed(1)})`); w2.setAttribute('transform', `rotate(${a.toFixed(1)})`);
    const ph = weg / 46; kurbel.setAttribute('transform', `translate(0,${-R}) rotate(${(ph * 57.3).toFixed(1)})`); bein(b1, ph + Math.PI); bein(b2, ph); } };
}
// Streifenwagen: das Auto aus flach.js in Weiß mit blauem Streifen und Blaulicht.
function streife(p) {
  const g = S('g', {}, p), a = auto(g, { farbe: '#eef1f6', schatten: '#1f5fb0', glas: '#9fd0f0', licht: false });
  const lg = S('circle', { cx: -62, cy: -56, r: 20, fill: '#6fb0ff', opacity: 0 }, g), l = S('rect', { x: -70, y: -57, width: 16, height: 8, rx: 3, fill: '#3f8cff' }, g);
  return { g, set(x, y, s, weg, t, an) { tf(g, x, y, s); a.set({ x: 0, y: 0, weg }); const b = an ? (Math.sin(t * 22) > 0 ? 1 : 0.15) : 0; lg.setAttribute('opacity', (0.5 * b).toFixed(3)); l.setAttribute('fill', b > 0.5 ? '#9fd0ff' : '#3f8cff'); } };
}

const fzNr = (i) => (i < 6 ? 0 : i === 6 ? 1 : 2);        // Fahrzeug je Zeile: 0–5 Auto, 6 Scooter, 7 Fahrrad

export default {
  bau({ svg, ctx }) {
    const { karte, N, tA, tW, art, tKern, tFrage, tBitte } = ctx, c = {};
    const rnd = mulberry32(11); c.sterne = [];
    for (let i = 0; i < 46; i++) { const y = i < 26 ? 20 + 250 * rnd() : 1300 + 330 * rnd(); c.sterne.push({ e: S('circle', { cx: (30 + 1020 * rnd()).toFixed(1), cy: y.toFixed(1), r: (1.4 + 2.2 * rnd()).toFixed(1), fill: '#fff' }, svg), ph: rnd() * 6.3, v: 1 + 2 * rnd() }); }
    const FW = [[190, 105, F.gelb], [890, 95, '#7dffbd'], [530, 85, '#ff8a5c'], [330, 110, '#9fd0ff'], [740, 110, F.gelb], [130, 90, '#ff8a5c'], [950, 105, '#9fd0ff'], [620, 100, '#7dffbd']];
    c.fw = FW.map(([x, y, f], i) => feuerwerk(svg, { x, y, farbe: f, seed: 3 + i, r: 74 + 10 * (i % 3) }));
    c.plan = FW.map(() => []);
    if (karte) { [0.25, 2.4, 4.6, 6.6].forEach((x, i) => c.plan[i * 2].push(x)); [1.3, 3.5, 5.6, 7.4].forEach((x, i) => c.plan[i * 2 + 1].push(x)); }
    else { for (let i = 0; i < N; i++) if (art(i) !== 'rot') c.plan[i].push(tW[i] + 0.05); c.plan[1].push(0.35); c.plan[2].push(1.3); c.plan[5].push(tKern); c.plan[1].push(tFrage + 0.3); c.plan[7].push(tBitte + 0.2); c.plan[5].push(tBitte + 0.9); }
    const st = S('g', {}, svg), r2 = mulberry32(5);
    for (let x = -40; x < 1120;) { const w = 90 + 110 * r2(), h = 70 + 120 * r2(); S('rect', { x: x.toFixed(0), y: (1702 - h).toFixed(0), width: (w - 6).toFixed(0), height: h.toFixed(0), fill: '#0c1630' }, st);
      for (let k = 0; k < 3; k++) if (r2() > 0.45) S('rect', { x: (x + 14 + k * 30).toFixed(0), y: (1702 - h + 16 + 30 * Math.floor(r2() * 2)).toFixed(0), width: 14, height: 18, rx: 2, fill: '#ffdf9a', opacity: 0.75 }, st); x += w; }
    S('rect', { x: 0, y: 1700, width: 1080, height: 14, fill: '#dfe9f2' }, st); S('rect', { x: 0, y: 1714, width: 1080, height: 96, fill: '#1a1f2b' }, st);
    for (let i = 0; i < 9; i++) S('rect', { x: i * 150, y: 1758, width: 80, height: 7, rx: 3, fill: '#5d6677' }, st);
    S('rect', { x: 0, y: 1810, width: 1080, height: 110, fill: '#cfdbe8' }, st); S('rect', { x: 0, y: 1810, width: 1080, height: 10, fill: '#eef4fa' }, st);
    const fz = S('g', {}, svg); c.pol = streife(fz); c.wagenG = S('g', {}, fz); c.wagen = auto(c.wagenG, { farbe: '#e0382c', schatten: '#a8261c' }); c.sc = scooter(fz); c.rd = fahrrad(fz);
    return c;
  },
  bild(t, c, ctx) {
    const { karte, tA, tW, tEnde, aktiv, tH2, tQ, art } = ctx, a = aktiv(t);
    for (const s of c.sterne) s.e.setAttribute('opacity', (0.35 + 0.3 * Math.sin(t * s.v + s.ph)).toFixed(2));
    c.fw.forEach((f, i) => { let t0 = -99; for (const x of c.plan[i]) if (t - x > -0.35 && t - x < 1.25) t0 = x; f(t, t0); });
    const Y = 1800, SC = 2.6, P = [-9999, -9999, -9999]; let px = -9999, an = false;
    if (karte) { P[0] = 930 + 22 * t; P[1] = 520 + 22 * t; P[2] = 230 + 22 * t; }
    else {
      const zus = 70 * t + 130 * Math.max(0, t - (tH2 + 1.6)) ** 2;                                       // Einstieg: alle drei rollen langsam, dann fahren sie davon
      if (t < tA[0] + 2.2) { P[0] = 900 + zus; P[1] = 480 + zus; P[2] = 200 + zus; }
      if (t >= tQ) { const u = t - tQ; P[0] = -40 + 215 * u; P[1] = -470 + 215 * u; P[2] = -790 + 215 * u; }   // Schluss: Kolonne kommt noch einmal
      if (a >= 0) { const k = fzNr(a), t0 = tA[a], t1 = tW[a], t2 = tEnde(a), ein = eo3(pr(t, t0, Math.max(0.8, t1 - t0))), aus = Math.pow(pr(t, t2 - 0.7, 0.7), 2);
        P[k] = lerp(-320, 640, ein) + 900 * aus; px = lerp(-420, 250, eo3(pr(t, t1 - 1.0, 1.1))) + 900 * aus; an = t >= t1 - 1.0; }
    }
    const hop = (k) => (!karte && t < tA[0] ? 26 * puls(t, tH2 + 0.3 + 0.2 * (k - 1), 0.32) : 0);
    zeig(c.wagenG, P[0] > -400 && P[0] < 1500); tf(c.wagenG, P[0], Y, SC); c.wagen.set({ x: 0, y: 0, weg: P[0] / SC, bremse: !karte && a >= 0 && a < 6 && t > tW[a] - 0.8 && t < tEnde(a) - 0.7 ? 1 : 0 });
    zeig(c.sc.g, P[1] > -300 && P[1] < 1400); c.sc.set(P[1], Y - hop(1), 1.05, P[1]);
    zeig(c.rd.g, P[2] > -300 && P[2] < 1400); c.rd.set(P[2], Y - hop(2), 1.0, P[2]);
    zeig(c.pol.g, px > -400 && px < 1500); c.pol.set(px, Y, SC, px / SC, t, an);
  },
};
