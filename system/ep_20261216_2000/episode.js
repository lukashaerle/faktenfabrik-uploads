// EPISODE (STIL FLACH, 16.12.2026 20:00) – Mach den Test #20: Drei Pakete, ein Gewinn – bleiben oder wechseln? (Ziegenproblem)
// Regeln im Video: Du nimmst Paket 1; der Kran weiß, wo der Gewinn liegt, und öffnet immer ein anderes, leeres Paket (hier 3).
// Fakt: bleiben gewinnt in 1 von 3 Fällen, wechseln in 2 von 3 (Spektrum, 13.05.2022; Scientific American).
// PLAN (eine Handlung pro Absatz, Bewegung startet auf dem Wort):
//  1 Hook     · Weihnachtszimmer bei Nacht, 3 große Pakete; goldenes Licht springt unter den Deckeln von Paket zu Paket.
//  2 Wahl     · „Paket 1“: Auswahl-Rahmen schnappt um Paket 1; „Ich weiß“: Fabrik-Kran fährt ein, sein Scan-Licht streicht über die Pakete.
//  3 Öffnen   · Kran fährt zu 3, packt die Schleife, „leeres“: Deckel hoch – innen nur eine Motte, sie flattert davon.
//  4 Test     · Kacheln BLEIBEN / WECHSELN; Rahmen wandert von 1 zu 2; Countdown 3-2-1 in der Sprechpause.
//  5 Lösung   · „Wechseln!“: Deckel von 2 fliegt, Stern, Strahlen, Konfetti (Wow) + Stempel; „gewinnt“: Balken 1 von 3 gegen 2 von 3.
//  6 1 von 3  · Farbflut grün: 3 Sterne = 3 gleich wahrscheinliche Fälle; „einem“: ein Stern gehört zu Paket 1.
//  7 2 von 3  · Klammer um 2 + 3 mit zwei Sternen; „jetzt“: der Stern vom leeren Paket 3 fliegt zu Paket 2.
//  8 Gehirn   · Farbflut lila: Gehirn auf einer Waage mit Paket 1 und 2, „50 zu“ im Gleichgewicht; „50.“: durchgestrichen, Waage kippt (1 gegen 2 Sterne).
//  9 Bitte    · Marken-Blau: Fabrik, Pakete 1 und 2 auf dem Fließband, Sprechblasen.
// 10 Loop     · „Also“ → zurück ins Startbild.
import { boot } from '../stil3d/core/boot.js';
import { Overlay } from '../stil3d/core/overlay.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { clamp, lerp, pr, sstep, eo3, eio, back, mulberry32 } from '../stil3d/core/util.js';
import { S, F, buehne2d, KAM2D, anker2d, flut, schnee } from '../flach/flach.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);

// ---------- Zeitplan
const tB = absatz(2) - 0.06, tO = absatz(3) - 0.06, tC = absatz(4) - 0.06, tD = absatz(5) - 0.08, tE = absatz(6) - 0.05, tG = absatz(7) - 0.05;
const tH = absatz(8) - 0.05, tJ = absatz(9) - 0.05, tA2 = wt('Also') - 0.05;
const tGew = wt('Gewinn'), tFalsch = wt('falsch'), tPak1 = wt('1'), tIch = wt('Ich'), tOeff = wt('öffne'), tLeer = wt('leeres'), tNr3 = wt('3', 0);
const tBleib = wt('Bleibst'), tWe = wt('wechselst'), tZwei = wt('2'), tLos = wt('Los');
const tAufl = wt('Auflösung'), tT1 = tAufl - 0.26, tT0 = tT1 - 3.0;
const tW = wt('Wechseln', 0, { ab: tD }), tGw = wt('gewinnt'), tTrifft = wt('trifft'), tEinem = wt('einem'), t3F = wt('3', 0, { ab: tE });
const tAnd = wt('anderen'), tJetzt = wt('jetzt'), t2G = wt('2', 0, { ab: tG }), tSieht = wt('sieht'), t50 = wt('50'), t50b = wt('50', 1);
const tErg = wt('Ergebnis'), tKom = wt('Kommentare');
const welt = (t) => (t < tE ? 'A' : t < tH ? 'K' : t < tJ ? 'H' : t < tA2 ? 'J' : 'A');
const FLUTEN = [[tE, '#0f5a3c', F.gelb], [tH, '#4a2470', F.gelb], [tJ, F.marke, F.gelb], [tA2, '#5a1838', F.gelb]];

// Schnitte (neue Einstellung)
const C = { a1: 1.3, b1: tIch - 0.1, o1: tLeer - 0.75, o2: tNr3 - 0.15, c1: tWe - 0.1, c2: tT0 - 0.2, c3: tT0 + 1.5, d1: tW - 0.12, d2: tGw - 0.1,
  e1: tEinem - 0.15, g1: tJetzt - 0.15, g2: t2G - 0.12, h1: tSieht - 0.1, h2: t50b - 0.1, j1: tErg - 0.1 };
window.__ffSchnitte = [C.a1, tB, C.b1, tO, C.o1, C.o2, tC, C.c1, C.c2, C.c3, tD, C.d1, C.d2, tE, C.e1, tG, C.g1, C.g2, tH, C.h1, C.h2, tJ, C.j1, tA2].filter((x, i, a) => i === 0 || x > a[i - 1] + 0.3);

// ---------- Töne
const SOUNDS = [], ton = (t, art, g = 0.6) => SOUNDS.push([+t.toFixed(3), art, g]);
[0.3, 0.75, 1.2].forEach((t) => ton(t, 'pop', 0.35)); ton(tGew, 'ding', 0.35); ton(tFalsch, 'swipe', 0.3);
FLUTEN.forEach(([t]) => ton(t - 0.12, 'whoosh', 0.55));
ton(tPak1 - 0.05, 'hit', 0.45); ton(tIch - 0.1, 'whoosh', 0.4); [0.5, 0.95, 1.4].forEach((d) => ton(tIch + d, 'tick', 0.45));
ton(tOeff, 'swipe', 0.35); ton(tLeer - 0.22, 'hit', 0.35); ton(tLeer, 'pop', 0.55); ton(tNr3, 'pop', 0.45);
ton(tBleib, 'pop', 0.5); ton(tWe, 'swipe', 0.45); ton(tZwei, 'pop', 0.5);
ton(tT0, 'hit', 0.4); [0, 1, 2].forEach((i) => ton(tT0 + i, 'tick', 0.7)); ton(tT1, 'ding', 0.5);
ton(tW - 0.2, 'whoosh', 0.55); ton(tW, 'thud', 0.9); ton(tW + 0.25, 'ding', 0.5); ton(tGw, 'pop', 0.5); ton(tGw + 0.45, 'pop', 0.5);
[0, 1, 2].forEach((i) => ton(tE + 0.3 + i * 0.14, 'pop', 0.4)); ton(tEinem, 'ding', 0.45); ton(tAnd, 'swipe', 0.45); ton(tJetzt, 'whoosh', 0.4); ton(tJetzt + 0.62, 'ding', 0.5); ton(t2G, 'thud', 0.5);
ton(tH + 0.35, 'pop', 0.45); ton(tSieht + 0.2, 'pop', 0.45); ton(t50, 'hit', 0.35); ton(t50b - 0.05, 'swipe', 0.5); ton(t50b + 0.4, 'thud', 0.5);
ton(tJ + 0.3, 'pop', 0.5); ton(tErg, 'pop', 0.5); ton(tKom, 'pop', 0.45);

const CSS = `
.w2 .l, .duo .l { font: 600 30px/34px "FF Plex Mono"; letter-spacing: 5px; color: rgba(245,242,233,.94); text-shadow: 0 2px 10px rgba(0,0,0,.7); }
.w2 .g { margin: 22px auto 0; width: 760px; display: grid; grid-template-columns: 366px 366px; gap: 28px; }
.w2 .k { height: 150px; border-radius: 26px; background: #f5f2e9; color: var(--ink); display: flex; align-items: center; justify-content: center; gap: 14px; box-shadow: 0 8px 0 rgba(0,0,0,.35); }
.w2 .k i { font: normal 900 40px/66px "FF Inter Display"; width: 66px; height: 66px; border-radius: 33px; color: #fff; display: inline-block; }
.w2 .k b { font: 900 42px/150px "FF Inter Display"; letter-spacing: -1px; }
.w2 .k.ok { background: #3fd68a; }
.uhr .v { font: 900 130px/130px "FF Inter Display"; color: var(--yel); text-shadow: 0 6px 26px rgba(0,0,0,.7); }
.duo { }
.duo .z { margin: 16px auto 0; width: 740px; height: 92px; border-radius: 22px; background: rgba(8,10,16,.72); position: relative; overflow: hidden; }
.duo .z i { position: absolute; left: 0; top: 0; height: 92px; width: 100%; transform-origin: left center; border-radius: 22px 0 0 22px; }
.duo .z b { position: absolute; left: 26px; top: 0; font: 900 46px/92px "FF Inter Display"; color: #fff; text-shadow: 0 2px 8px rgba(0,0,0,.55); }
.duo .z u { text-decoration: none; position: absolute; right: 26px; top: 0; font: 900 46px/92px "FF Inter Display"; color: #fff; }
.ro .l, .ro .z { text-shadow: 0 2px 10px rgba(0,0,0,.6); }
.ff { position: relative; display: inline-block; }
`;

// ---------- Hilfen
const mod = (a, n) => ((a % n) + n) % n;
const puls = (t, t0, d = 0.35) => (t < t0 || t > t0 + d ? 0 : Math.sin((Math.PI * (t - t0)) / d));
const tr = (el, x, y, s = 1, r = 0) => el.setAttribute('transform', `translate(${x.toFixed(2)},${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`);
const op = (el, o) => { o = clamp(o); if (o <= 0.002) el.style.display = 'none'; else { el.style.display = ''; el.setAttribute('opacity', o.toFixed(3)); } };
function grad(defs, id, stops, vert = true) { const g = S('linearGradient', { id, x1: 0, y1: 0, x2: vert ? 0 : 1, y2: vert ? 1 : 0 }, defs); for (const [o, c, a = 1] of stops) S('stop', { offset: o, 'stop-color': c, 'stop-opacity': a }, g); return `url(#${id})`; }
function kam(keys) {
  return (t) => { let c = { cx: keys[0][1], cy: keys[0][2], z: keys[0][3] };
    for (let i = 1; i < keys.length; i++) { const k = sstep(0, 1, pr(t, keys[i][0], 0.45)); if (k <= 0) break;
      c = { cx: lerp(c.cx, keys[i][1], k), cy: lerp(c.cy, keys[i][2], k), z: Math.exp(lerp(Math.log(c.z), Math.log(keys[i][3]), k)) }; }
    c.z *= 1 + 0.01 * Math.sin(t * 0.7);
    return c; };
}
const setzK = (g, c) => g.setAttribute('transform', `translate(${(540 - c.cx * c.z).toFixed(2)},${(960 - c.cy * c.z).toFixed(2)}) scale(${c.z.toFixed(5)})`);

function glitzer(p, { n = 26, seed = 4, farben = [F.gelb, '#ffffff', '#3fd68a', '#7fd0ff'] } = {}) {
  const r = mulberry32(seed), g = S('g', {}, p), P = [];
  for (let i = 0; i < n; i++) P.push({ c: S('path', { d: 'M 0 -10 L 2.5 -2.5 L 10 0 L 2.5 2.5 L 0 10 L -2.5 2.5 L -10 0 L -2.5 -2.5 Z', fill: farben[i % farben.length] }, g), a: (i / n) * Math.PI * 2 + r() * 0.3, v: 160 + r() * 260, s: 1 + r() * 1.6, sp: r() * 400 });
  return { g, update(t, t0, x, y, s = 1, d = 1.2) {
    const k = (t - t0) / d; if (k <= 0 || k >= 1) { g.style.display = 'none'; return; } g.style.display = '';
    for (const q of P) { const e = eo3(k); tr(q.c, x + Math.cos(q.a) * q.v * e * s, y + Math.sin(q.a) * q.v * e * s + 80 * k * k * s, q.s * (1 - k * 0.7) * s, q.sp * k); q.c.setAttribute('opacity', (1 - k * k).toFixed(3)); } } };
}
function bokeh(p, { n = 16, seed = 3, x0 = -400, x1 = 1480, y0 = 0, y1 = 1500, farben = ['#ffd33d', '#ff9a2e', '#7fd0ff', '#ffffff'] } = {}) {
  const r = mulberry32(seed), g = S('g', {}, p), P = [];
  for (let i = 0; i < n; i++) P.push({ c: S('circle', { cx: lerp(x0, x1, r()), cy: lerp(y0, y1, r()), r: 30 + r() * 70, fill: farben[i % farben.length] }, g), ph: r() * 6.3 });
  return { update(t) { for (const q of P) q.c.setAttribute('opacity', (0.06 + 0.05 * Math.sin(t * 0.8 + q.ph)).toFixed(3)); } };
}
// ---------- Pakete (Ursprung = Mitte der Unterkante). Breite 270, Körper 320 hoch, Deckel und Schleife extra (beweglich).
const PAK = [{ n: 1, f: '#ff9f2e', d: '#d97a12', band: '#e0303c', bd: '#a81c2a' }, { n: 2, f: '#25b8a8', d: '#15897f', band: '#ffd33d', bd: '#d9a516' }, { n: 3, f: '#8c63f2', d: '#6740c8', band: '#ff7fb6', bd: '#d64f8c' }];
const BW = 270, BH = 320;
function paket(p, { n, f, d, band, bd }) {
  const g = S('g', {}, p), w = BW, h = BH;
  S('ellipse', { cx: 0, cy: 4, rx: w * 0.62, ry: 20, fill: '#000', opacity: 0.3 }, g);
  const innen = S('g', {}, g);
  S('path', { d: `M ${-w / 2} ${-h} L ${-w / 2 + 34} ${-h - 46} L ${w / 2 - 34} ${-h - 46} L ${w / 2} ${-h} Z`, fill: '#150c1e' }, innen);
  S('path', { d: `M ${-w / 2} ${-h} L ${-w / 2 + 34} ${-h - 46} L ${-w / 2 + 34} ${-h - 4} Z M ${w / 2} ${-h} L ${w / 2 - 34} ${-h - 46} L ${w / 2 - 34} ${-h - 4} Z`, fill: d, opacity: 0.75 }, innen);
  const raus = S('g', {}, g);                                    // was aus dem Paket kommt (zwischen Innenraum und Vorderseite)
  const koerper = S('g', {}, g);
  S('rect', { x: -w / 2, y: -h, width: w, height: h, rx: 10, fill: f }, koerper);
  S('path', { d: `M ${w * 0.2} ${-h} L ${w / 2 - 10} ${-h} Q ${w / 2} ${-h} ${w / 2} ${-h + 10} L ${w / 2} -10 Q ${w / 2} 0 ${w / 2 - 10} 0 L ${w * 0.2} 0 Z`, fill: d, opacity: 0.55 }, koerper);
  for (let i = 0; i < 9; i++) S('circle', { cx: [-104, -62, -104, 66, 106, 66, 106, -62, -104][i], cy: -[272, 232, 190, 250, 205, 60, 105, 46, 90][i], r: 9, fill: '#ffffff', opacity: 0.22 }, koerper);
  S('rect', { x: -27, y: -h, width: 54, height: h, fill: band }, koerper); S('rect', { x: 9, y: -h, width: 18, height: h, fill: bd, opacity: 0.6 }, koerper);
  S('circle', { cx: 4, cy: -h * 0.44 + 6, r: 76, fill: '#000', opacity: 0.22 }, koerper); S('circle', { cx: 0, cy: -h * 0.44, r: 76, fill: '#f5f2e9' }, koerper);
  S('text', { x: 0, y: -h * 0.44 + 38, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 108, fill: F.tinte }, koerper, String(n));
  const glut = S('ellipse', { cx: 0, cy: -h - 2, rx: w * 0.62, ry: 26, fill: '#ffe27a', opacity: 0 }, g);
  const deckel = S('g', {}, g), dl = S('g', {}, deckel);
  S('path', { d: 'M 0 -8 Q -40 -98 -100 -82 Q -128 -70 -104 -38 Q -70 -4 0 -8 Z', fill: band }, dl); S('path', { d: 'M 0 -8 Q 40 -98 100 -82 Q 128 -70 104 -38 Q 70 -4 0 -8 Z', fill: band }, dl);
  S('path', { d: 'M -14 -16 Q -50 -66 -88 -62 Q -92 -44 -62 -26 Q -40 -14 -14 -16 Z', fill: bd }, dl); S('path', { d: 'M 14 -16 Q 50 -66 88 -62 Q 92 -44 62 -26 Q 40 -14 14 -16 Z', fill: bd }, dl);
  S('rect', { x: -w / 2 - 16, y: 0, width: w + 32, height: 66, rx: 12, fill: f }, dl); S('rect', { x: -w / 2 - 16, y: 50, width: w + 32, height: 16, rx: 8, fill: d }, dl);
  S('rect', { x: -w / 2 - 16, y: 0, width: w + 32, height: 12, rx: 6, fill: '#ffffff', opacity: 0.25 }, dl);
  S('rect', { x: -31, y: 0, width: 62, height: 66, fill: band }, dl); S('rect', { x: 11, y: 0, width: 20, height: 66, fill: bd, opacity: 0.6 }, dl);
  S('rect', { x: -26, y: -32, width: 52, height: 38, rx: 13, fill: band }, dl); S('rect', { x: -26, y: -32, width: 52, height: 13, rx: 6.5, fill: '#ffffff', opacity: 0.25 }, dl);
  return { g, raus, deckel, glut, koerper, innen };
}
const DECK = -BH - 50;                                           // Lage des Deckels (Oberkante) im geschlossenen Zustand
const setzDeckel = (q, dx = 0, dy = 0, r = 0, o = 1) => { tr(q.deckel, dx, DECK + dy, 1, r); op(q.deckel, o); };

// Gewinn-Stern (Ursprung = Mitte, Radius ca. 70)
function stern(p, s = 1) {
  const g = S('g', {}, p), pts = (r, q) => Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? q : r; return `${(rr * Math.cos(a) * s).toFixed(1)},${(rr * Math.sin(a) * s).toFixed(1)}`; }).join(' ');
  S('circle', { r: 104 * s, fill: '#ffe27a', opacity: 0.16 }, g);
  S('polygon', { points: pts(76, 38), fill: '#ffd33d', stroke: '#ffd33d', 'stroke-width': 14 * s, 'stroke-linejoin': 'round' }, g);
  S('polygon', { points: pts(44, 22), fill: '#fff0a8', stroke: '#fff0a8', 'stroke-width': 8 * s, 'stroke-linejoin': 'round' }, g);
  return g;
}
function strahlen(p, farbe = '#ffe27a', n = 14, r = 1500) { const g = S('g', {}, p); for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, b = a + Math.PI / n * 0.9; S('path', { d: `M 0 0 L ${(r * Math.cos(a)).toFixed(0)} ${(r * Math.sin(a)).toFixed(0)} L ${(r * Math.cos(b)).toFixed(0)} ${(r * Math.sin(b)).toFixed(0)} Z`, fill: farbe }, g); } return g; }
// Auswahl-Rahmen (vier Ecken) um ein Paket
function rahmen(p) { const g = S('g', {}, p), x = 164, y0 = -478, y1 = 22, l = 62; for (const [a, b, sx, sy] of [[-x, y0, 1, 1], [x, y0, -1, 1], [-x, y1, 1, -1], [x, y1, -1, -1]]) S('path', { d: `M ${a} ${b + l * sy} L ${a} ${b} L ${a + l * sx} ${b}`, fill: 'none', stroke: F.gelb, 'stroke-width': 15, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g); return g; }
// Fabrik-Kran (Ursprung = Greifpunkt, also die Schleifen-Mitte)
function kran(p) {
  const g = S('g', {}, p);
  const licht = S('path', { d: 'M -34 -150 L 34 -150 L 190 620 L -190 620 Z', fill: '#ffe27a', opacity: 0.28 }, g);
  S('rect', { x: -9, y: -2400, width: 18, height: 2130, fill: '#8b97a8' }, g); S('rect', { x: -9, y: -2400, width: 6, height: 2130, fill: '#c9d1d9' }, g);
  S('rect', { x: -38, y: -300, width: 76, height: 34, rx: 8, fill: '#5c6878' }, g);
  S('rect', { x: -86, y: -272, width: 172, height: 128, rx: 24, fill: F.gelb }, g); S('rect', { x: -86, y: -178, width: 172, height: 34, rx: 10, fill: 'url(#fl-warn)' }, g);
  S('text', { x: 0, y: -190, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 84, fill: F.tinte }, g, '!');
  S('rect', { x: -48, y: -146, width: 96, height: 26, rx: 8, fill: '#5c6878' }, g);
  const fl = S('g', {}, g), fr = S('g', {}, g);
  S('path', { d: 'M 0 0 L -56 46 L -44 112', fill: 'none', stroke: '#c9d1d9', 'stroke-width': 18, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, fl);
  S('path', { d: 'M 0 0 L 56 46 L 44 112', fill: 'none', stroke: '#c9d1d9', 'stroke-width': 18, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, fr);
  S('circle', { cx: 0, cy: -122, r: 15, fill: '#39424f' }, g);
  return { g, licht, set(x, y, auf = 1, li = 0) { tr(g, x, y); tr(fl, -8, -122, 1, 22 * auf); tr(fr, 8, -122, 1, -22 * auf); op(licht, li * 0.3); } };
}
function motte(p) { const g = S('g', {}, p), a = S('g', {}, g), b = S('g', {}, g); S('path', { d: 'M 0 0 Q -46 -52 -62 -16 Q -60 22 0 6 Z', fill: '#d9cdb8' }, a); S('circle', { cx: -38, cy: -12, r: 7, fill: '#8a7a64' }, a);
  S('path', { d: 'M 0 0 Q 46 -52 62 -16 Q 60 22 0 6 Z', fill: '#d9cdb8' }, b); S('circle', { cx: 38, cy: -12, r: 7, fill: '#8a7a64' }, b); S('ellipse', { cx: 0, cy: 2, rx: 8, ry: 22, fill: '#6b5c48' }, g);
  S('path', { d: 'M -3 -18 Q -12 -36 -20 -38 M 3 -18 Q 12 -36 20 -38', stroke: '#6b5c48', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round' }, g);
  return { g, set(t, x, y, s) { tr(g, x, y, s, 14 * Math.sin(t * 5)); const k = 0.35 + 0.65 * Math.abs(Math.sin(t * 17)); a.setAttribute('transform', `scale(${k.toFixed(3)},1)`); b.setAttribute('transform', `scale(${k.toFixed(3)},1)`); } }; }
function konfetti(p, { n = 70, seed = 5 } = {}) { const r = mulberry32(seed), g = S('g', {}, p), P = [], fa = [F.gelb, '#ff7fb6', '#25b8a8', '#ff9f2e', '#ffffff', '#8c63f2'];
  for (let i = 0; i < n; i++) P.push({ c: S('rect', { x: -9, y: -14, width: 18, height: 28, rx: 3, fill: fa[i % 6] }, g), vx: (r() - 0.5) * 900, vy: -(700 + r() * 900), sp: (r() - 0.5) * 900, ph: r() * 6 });
  return { update(t, t0, x, y, d = 2.8) { const u = t - t0; if (u <= 0 || u >= d) { g.style.display = 'none'; return; } g.style.display = '';
    for (const q of P) { const br = 1 - Math.exp(-u * 1.6); q.c.setAttribute('transform', `translate(${(x + q.vx * br).toFixed(1)},${(y + q.vy * br * 0.75 + 330 * u * u * 0.6).toFixed(1)}) rotate(${(q.sp * u).toFixed(1)}) scale(1,${Math.cos(u * 7 + q.ph).toFixed(3)})`); q.c.setAttribute('opacity', clamp((d - u) / 0.5).toFixed(3)); } } }; }
function gehirn(p) { const g = S('g', {}, p);
  S('path', { d: 'M -20 118 Q 10 150 36 118 L 30 70 L -14 70 Z', fill: '#d8628c' }, g);
  S('path', { d: 'M -150 30 Q -190 -10 -158 -52 Q -160 -104 -104 -112 Q -76 -158 -22 -140 Q 26 -168 70 -134 Q 126 -136 138 -88 Q 182 -60 166 -12 Q 176 40 126 58 Q 104 96 54 84 Q 10 108 -30 86 Q -84 102 -108 66 Q -146 66 -150 30 Z', fill: '#ff8fb3' }, g);
  S('path', { d: 'M 70 -134 Q 126 -136 138 -88 Q 182 -60 166 -12 Q 176 40 126 58 Q 104 96 54 84 Q 96 40 88 -20 Q 100 -90 70 -134 Z', fill: '#f2719c', opacity: 0.6 }, g);
  S('path', { d: 'M -104 -60 Q -70 -90 -44 -58 Q -20 -30 14 -62 M -128 4 Q -92 -26 -66 6 Q -40 36 -6 6 M 8 -110 Q 44 -92 34 -54 M 44 -10 Q 74 -44 112 -24 Q 138 -8 128 18 M -60 56 Q -24 34 10 58 M 34 34 Q 60 16 88 38', fill: 'none', stroke: '#c94f7e', 'stroke-width': 11, 'stroke-linecap': 'round' }, g);
  return g; }

// Abspann-Fabrik (wie im Vorbild) – Hintergrund der Bitte
function fabrik(p, t0) {
  const g = S('g', {}, p);
  S('rect', { x: -300, y: -300, width: 1680, height: 2520, fill: F.marke }, g); S('rect', { x: -300, y: -300, width: 1680, height: 2520, fill: 'url(#fl-punkte)' }, g);
  S('rect', { x: -300, y: 1215, width: 1680, height: 1005, fill: '#123f7c' }, g);
  const rg = S('g', {}, g), RR = []; for (let i = 0; i < 12; i++) RR.push(S('circle', { fill: '#dbe8ff' }, rg));
  S('rect', { x: 668, y: 752, width: 64, height: 190, fill: '#0c2b57' }, g); S('rect', { x: 660, y: 740, width: 80, height: 22, rx: 4, fill: '#091f40' }, g);
  S('rect', { x: 772, y: 812, width: 54, height: 130, fill: '#0c2b57' }, g); S('rect', { x: 765, y: 800, width: 68, height: 20, rx: 4, fill: '#091f40' }, g);
  S('path', { d: 'M 150 1150 L 150 930 L 290 840 L 290 930 L 430 840 L 430 930 L 570 840 L 570 930 L 930 930 L 930 1150 Z', fill: '#0f3468' }, g);
  S('path', { d: 'M 290 840 L 290 930 L 150 930 Z M 430 840 L 430 930 L 290 930 Z M 570 840 L 570 930 L 430 930 Z', fill: '#16458a' }, g);
  for (let i = 0; i < 4; i++) S('rect', { x: 186 + i * 98, y: 968, width: 70, height: 78, rx: 8, fill: F.gelb, opacity: i % 2 ? 0.95 : 0.78 }, g);
  const lg = S('g', { transform: 'translate(752,1012)' }, g); S('rect', { x: -58, y: -58, width: 116, height: 116, rx: 22, fill: F.gelb }, lg);
  S('text', { x: 0, y: 38, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 104, fill: F.tinte }, lg, '!');
  const kg = S('g', {}, g), KS = []; for (let i = 0; i < 6; i++) { const k = S('g', {}, kg), q = paket(k, PAK[i % 2]); tr(q.g, 0, 0, 0.42); setzDeckel(q); KS.push(k); }
  S('rect', { x: -230, y: 1150, width: 1540, height: 30, rx: 15, fill: '#07162e' }, g);
  const RO = []; for (let i = 0; i < 15; i++) { const r = S('g', {}, g); S('circle', { r: 16, fill: '#0b2247' }, r); S('rect', { x: -1.5, y: -12, width: 3, height: 24, fill: '#2a5ea8' }, r); RO.push(r); }
  return { g, update(t) { const u = t - t0;
    for (let i = 0; i < 12; i++) { const ph = (u * 0.42 + i / 12) % 1, q = i % 2; RR[i].setAttribute('cx', ((q ? 799 : 700) + Math.sin(ph * 5 + i) * 18 + ph * 46).toFixed(1)); RR[i].setAttribute('cy', ((q ? 800 : 740) - ph * 150).toFixed(1)); RR[i].setAttribute('r', (14 + ph * 34).toFixed(1)); RR[i].setAttribute('opacity', (Math.min(1, ph * 6) * (1 - ph) * 0.9).toFixed(3)); }
    KS.forEach((k, i) => k.setAttribute('transform', `translate(${(mod(i * 240 + u * 250 + 60, 1440) - 180).toFixed(1)},1150)`));
    RO.forEach((r, i) => r.setAttribute('transform', `translate(${-55 + i * 90},1199) rotate(${((u * 250 * 57.3) / 16).toFixed(1)})`)); } };
}

// ---------- Lagen
const BX = [200, 540, 880], BY = 1262;                          // Pakete im Zimmer / auf der Chancen-Bühne
const GREIF = BY + DECK - 14;                                    // Höhe der Schleife
const STY = 690;                                                 // Sterne über den Paketen

// ---------- Kameras (Zeit, cx, cy, z)
const KA = kam([[-9, 540, 960, 1.0], [C.a1, 540, 985, 1.07], [tB, 330, 1010, 1.22], [C.b1, 540, 930, 0.96], [tO, 620, 900, 1.0], [C.o1, 800, 960, 1.3], [C.o2, 780, 1010, 1.42],
  [tC, 540, 900, 0.92], [C.c1, 590, 915, 0.97], [C.c2, 540, 890, 0.9], [C.c3, 540, 900, 0.93], [tD, 540, 920, 0.97], [C.d1, 540, 960, 1.24], [C.d2, 540, 900, 1.0]]);
const KK = kam([[tE, 540, 960, 0.98], [C.e1, 400, 975, 1.12], [tG, 600, 960, 1.0], [C.g1, 660, 965, 1.08], [C.g2, 560, 985, 1.16]]);
const KH = kam([[tH, 540, 940, 1.0], [C.h1, 540, 960, 1.08], [C.h2, 560, 960, 1.0]]);
const KJ = kam([[tJ, 540, 1000, 1.0], [C.j1, 540, 1020, 1.05]]);

async function build() {
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const { svg, defs } = buehne2d({});
  const Z = {};
  const neueWelt = (id, bg) => { const root = S('g', {}, svg); S('rect', { width: 1080, height: 1920, fill: bg }, root); const w = S('g', {}, root); Z[id] = { root, w }; return Z[id]; };

  // ===== A – Weihnachtszimmer bei Nacht
  const aw = neueWelt('A', '#3a1030').w;
  S('rect', { x: -900, y: -900, width: 2900, height: 2120, fill: grad(defs, 'hA', [[0, '#240a24'], [0.6, '#5a1838'], [1, '#8a2a45']]) }, aw);
  for (let x = -860; x < 2000; x += 120) S('rect', { x, y: -900, width: 50, height: 2050, fill: '#ffffff', opacity: 0.025 }, aw);
  // Fenster mit Schnee
  S('rect', { x: 96, y: 520, width: 500, height: 470, rx: 18, fill: '#2a0c1c' }, aw); const cp = S('clipPath', { id: 'fen' }, defs); S('rect', { x: 120, y: 544, width: 452, height: 422 }, cp);
  const fe = S('g', { 'clip-path': 'url(#fen)' }, aw); S('rect', { x: 120, y: 544, width: 452, height: 422, fill: grad(defs, 'hF', [[0, '#0d1c4a'], [1, '#3a5fa8']]) }, fe);
  S('circle', { cx: 480, cy: 690, r: 46, fill: '#fff3c4' }, fe); S('circle', { cx: 480, cy: 690, r: 78, fill: '#fff3c4', opacity: 0.14 }, fe);
  S('path', { d: 'M 100 900 Q 220 820 360 890 Q 480 830 600 900 L 600 1000 L 100 1000 Z', fill: '#dfe9ff' }, fe);
  const sn = schnee(fe, { n: 60, x0: 110, y0: 530, w: 470, h: 450, seed: 11, r: [3, 7] });
  S('rect', { x: 338, y: 540, width: 16, height: 430, fill: '#2a0c1c' }, aw); S('rect', { x: 116, y: 742, width: 460, height: 16, fill: '#2a0c1c' }, aw); S('rect', { x: 76, y: 982, width: 540, height: 26, rx: 8, fill: '#3d1428' }, aw);
  // Baum
  const ba = S('g', { transform: 'translate(838,1225)' }, aw); S('rect', { x: -26, y: -90, width: 52, height: 100, fill: '#5c3420' }, ba);
  for (const [y, b, h, f] of [[-70, 250, 270, '#125a41'], [-230, 205, 240, '#17704f'], [-380, 155, 210, '#1d875f']]) { S('path', { d: `M ${-b} ${y} Q 0 ${y + 34} ${b} ${y} L 0 ${y - h} Z`, fill: f }, ba); S('path', { d: `M ${b} ${y} Q ${b * 0.5} ${y + 24} 0 ${y + 17} L 0 ${y - h} Z`, fill: '#000', opacity: 0.13 }, ba); }
  const bs = stern(ba, 0.62); tr(bs, 0, -604);
  const KUG = []; { const r = mulberry32(8), fa = [F.gelb, '#ff5a6a', '#7fd0ff', '#ff9f2e', '#ffffff']; for (let i = 0; i < 24; i++) { const y = -90 - r() * 420, b = 200 * (1 - (-y - 60) / 600), c = S('circle', { cx: (r() * 2 - 1) * b, cy: y, r: 8 + r() * 8, fill: fa[i % 5] }, ba); KUG.push({ c, ph: r() * 6.3 }); } }
  // Lichterkette oben
  const LK = []; { let d = 'M -900 550'; for (let i = 0; i < 12; i++) d += ` q 120 120 240 0`; S('path', { d, fill: 'none', stroke: '#1a0818', 'stroke-width': 6 }, aw);
    const fa = [F.gelb, '#ff5a6a', '#3fd68a', '#7fd0ff']; for (let i = 0; i < 60; i++) { const x = -900 + i * 48 + 24, u = mod(x + 900, 240) / 240, y = 550 + 240 * u * (1 - u); const h = S('circle', { cx: x, cy: y + 14, r: 26, fill: fa[i % 4] }, aw); S('circle', { cx: x, cy: y + 14, r: 11, fill: fa[i % 4] }, aw); LK.push({ h, i }); } }
  // Boden + Teppich
  S('rect', { x: -900, y: 1190, width: 2900, height: 1500, fill: '#4a2233' }, aw); S('rect', { x: -900, y: 1190, width: 2900, height: 12, fill: '#6b3348' }, aw);
  for (let i = 0; i < 6; i++) S('rect', { x: -900, y: 1290 + i * 110, width: 2900, height: 5, fill: '#000', opacity: 0.14 }, aw);
  S('ellipse', { cx: 540, cy: 1300, rx: 690, ry: 110, fill: '#b23a52' }, aw); S('ellipse', { cx: 540, cy: 1300, rx: 640, ry: 94, fill: 'none', stroke: '#ffd9a0', 'stroke-width': 8, 'stroke-dasharray': '26 18' }, aw);
  const strA = S('g', {}, aw), st1 = strahlen(strA); tr(strA, BX[1], BY - 560);
  const dunkel = S('rect', { x: -900, y: -900, width: 2900, height: 3600, fill: '#0c0414', opacity: 0 }, aw);
  const PA = PAK.map((q, i) => { const e = paket(aw, q); tr(e.g, BX[i], BY); return e; });
  const stA = stern(PA[1].raus, 1.35), mo = motte(aw), ra = rahmen(aw), ra2 = rahmen(aw), kr = kran(aw);
  const glA = glitzer(aw, { seed: 9, n: 40 }), kf = konfetti(aw);

  // ===== K – Chancen-Bühne (grün)
  const kw = neueWelt('K', grad(defs, 'hK', [[0, '#05231a'], [1, '#0f5a3c']])).w;
  S('rect', { x: -700, y: -700, width: 2500, height: 3300, fill: 'url(#fl-punkte)' }, kw);
  const bkK = bokeh(kw, { seed: 25, farben: ['#3fd68a', '#ffd33d', '#ffffff', '#7fd0ff'] });
  const KEG = BX.map((x) => S('path', { d: `M ${x - 40} -300 L ${x + 40} -300 L ${x + 190} 1262 L ${x - 190} 1262 Z`, fill: '#ffe27a', opacity: 0 }, kw));
  S('rect', { x: -700, y: 1230, width: 2500, height: 1500, fill: '#083324' }, kw); S('rect', { x: -700, y: 1230, width: 2500, height: 10, fill: '#1c7a54' }, kw);
  const PK = PAK.map((q, i) => { const e = paket(kw, q); tr(e.g, BX[i], BY); return e; });
  const X3 = [S('line', {}, kw), S('line', {}, kw)].map((l) => A_(l, { stroke: '#ff4b33', 'stroke-width': 24, 'stroke-linecap': 'round' }));
  const raK = rahmen(kw);
  const kla = S('path', { d: `M ${BX[1] - 110} 612 L ${BX[1] - 110} 572 L ${BX[2] + 110} 572 L ${BX[2] + 110} 612`, fill: 'none', stroke: '#ffffff', 'stroke-width': 12, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-dasharray': 660 }, kw);
  const SK = BX.map(() => stern(kw, 0.95)), glK = glitzer(kw, { seed: 12, n: 34 });

  // ===== H – Gehirn auf der Waage (lila)
  const hw = neueWelt('H', grad(defs, 'hH', [[0, '#150a24'], [1, '#4a2470']])).w;
  S('rect', { x: -700, y: -700, width: 2500, height: 3300, fill: 'url(#fl-punkte)' }, hw);
  const bkH = bokeh(hw, { seed: 35, farben: ['#c08aff', '#ffd33d', '#ffffff', '#ff6fb5'] });
  S('rect', { x: -700, y: 1236, width: 2500, height: 1500, fill: '#1f0f36' }, hw); S('rect', { x: -700, y: 1236, width: 2500, height: 10, fill: '#6b3aa0' }, hw);
  S('path', { d: 'M 500 880 L 580 880 L 600 1220 L 480 1220 Z', fill: '#8b97a8' }, hw); S('path', { d: 'M 545 880 L 580 880 L 600 1220 L 545 1220 Z', fill: '#5c6878' }, hw); S('rect', { x: 390, y: 1204, width: 300, height: 36, rx: 12, fill: '#c9d1d9' }, hw);
  const bal = S('g', {}, hw); S('rect', { x: -350, y: -13, width: 700, height: 26, rx: 13, fill: '#c9d1d9' }, bal); S('rect', { x: -350, y: 3, width: 700, height: 10, rx: 5, fill: '#8b97a8' }, bal); S('circle', { r: 30, fill: F.gelb }, bal); S('circle', { r: 12, fill: F.tinte }, bal);
  const SA = [0, 1].map((i) => { const g = S('g', {}, hw); S('path', { d: 'M 0 0 L -128 236 M 0 0 L 128 236', stroke: '#c9d1d9', 'stroke-width': 7, fill: 'none' }, g);
    const inh = S('g', {}, g), q = paket(inh, PAK[i]); tr(q.g, 0, 236, 0.46); setzDeckel(q);
    const ss = (i ? [-52, 52] : [0]).map((x) => { const s = stern(g, 0.5); return { s, x }; });
    S('path', { d: 'M -150 234 L 150 234 Q 130 290 0 290 Q -130 290 -150 234 Z', fill: '#ffd33d' }, g); S('path', { d: 'M -150 234 L 150 234 L 146 248 L -146 248 Z', fill: '#fff0a8' }, g);
    return { g, inh, ss }; });
  const ge = S('g', {}, hw); gehirn(ge);

  // ===== J – Bitte: Fabrik (Marken-Blau)
  const J = neueWelt('J', F.marke), fab = fabrik(J.w, tJ), BL = [], blasen = S('g', {}, J.w);
  { const r = mulberry32(17); for (let i = 0; i < 8; i++) { const b = S('g', {}, blasen); S('rect', { x: -70, y: -46, width: 140, height: 92, rx: 30, fill: '#ffffff' }, b); S('path', { d: 'M -30 40 L -46 72 L 0 44 Z', fill: '#ffffff' }, b);
    S('text', { x: 0, y: 25, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 70, fill: [PAK[0].d, PAK[1].d][i % 2] }, b, String(i % 2 + 1)); BL.push({ b, x: [150, 930, 200, 880, 120, 960, 260, 820][i], d: i * 0.3 + r() * 0.1 }); } }

  const fl = flut(svg);

  // ---------- Text (HTML)
  const ov = new Overlay(DATA, { chip: 'Mach den Test', folge: 20 });
  const hook = '3 PAKETE,<br><span class="y">1 GEWINN</span>';
  ov.block({ cls: 'hl s', html: hook, top: 335, tIn: -1, tOut: tB - 0.1 });
  ov.block({ cls: 'hl s', html: hook, top: 335, tIn: tA2 + 0.2, tOut: 99 });
  ov.block({ cls: 'hl s', top: 335, tIn: tB + 0.1, tOut: C.b1 - 0.05, html: 'DEINE WAHL:<br><span class="y">DIE 1</span>' });
  ov.block({ cls: 'hl xs', top: 335, tIn: C.b1 + 0.15, tOut: tO - 0.1, html: 'DER KRAN KENNT<br><span class="y">DAS VERSTECK</span>' });
  ov.block({ cls: 'hl xs', top: 335, tIn: tO + 0.1, tOut: tLeer - 0.2, html: 'REGEL: ER ÖFFNET<br><span class="y">NIE DEN GEWINN</span>' });
  const aL = anker2d(), aDu = anker2d();
  ov.tag({ html: '<span style="font-size:46px;line-height:48px">LEER</span>', cls: 'red', anchor: aL, off: [0, -150], tIn: tNr3, tOut: tC - 0.1 });
  const bW = ov.block({ cls: 'w2', top: 345, tIn: tC + 0.1, tOut: tW - 0.2, html: '<div class="l">WAS TUST DU?</div><div class="g">' + [['1', 'BLEIBEN', PAK[0].d], ['2', 'WECHSELN', PAK[1].d]].map(([n, v, f]) => `<div class="k"><i style="background:${f}">${n}</i><b>${v}</b></div>`).join('') + '</div>' });
  const bT = ov.block({ cls: 'uhr', top: 575, tIn: tT0, tOut: tT1 + 0.1, html: '<div class="v n">3</div><div class="bar"><i></i></div>' });
  const stP = ov.stamp({ text: 'WECHSELN!', kind: 'gruen', top: 365, tIn: tW, tOut: tGw - 0.25, rot: -5 }); stP.el.style.fontSize = '104px'; stP.el.style.lineHeight = '108px';
  const bD = ov.block({ cls: 'duo', top: 335, tIn: tGw, tOut: tE - 0.1, html: '<div class="l">SO OFT GEWINNST DU</div>' + [['BLEIBEN', '1 VON 3', PAK[0].d], ['WECHSELN', '2 VON 3', '#1fa877']].map(([a, b, f]) => `<div class="z"><i style="background:${f}"></i><b>${a}</b><u>${b}</u></div>`).join('') });
  ov.block({ cls: 'ro', top: 325, tIn: tE + 0.15, tOut: tG - 0.1, html: '<div class="l">PAKET 1 GEWINNT</div><div class="v">1 VON 3</div>' });
  ov.block({ cls: 'ro', top: 325, tIn: tAnd - 0.05, tOut: C.g1 - 0.05, html: '<div class="l">GEWINN LIEGT WOANDERS</div><div class="v">2 VON 3</div>' });
  ov.block({ cls: 'ro', top: 325, tIn: C.g1 + 0.12, tOut: tH - 0.1, html: '<div class="l">PAKET 2 GEWINNT</div><div class="v y">2 VON 3</div>' });
  ov.block({ cls: 'hl xs', top: 345, tIn: tH + 0.15, tOut: t50 - 0.15, html: 'GLEICHE CHANCE?<br><span class="y">DENKFALLE!</span>' });
  const b5 = ov.block({ cls: 'ro', top: 325, tIn: t50, tOut: tJ - 0.1, html: '<div class="l">SO FÜHLT ES SICH AN</div><div class="v"><span class="ff">50 : 50<span class="strike"></span></span></div>' });
  const bI = ov.block({ cls: 'w2', top: 345, tIn: tJ + 0.1, tOut: tA2 - 0.08, html: '<div class="l">CREW: WAS WAR DEINE WAHL?</div><div class="g">' + [['1', 'BLEIBEN', PAK[0].d], ['2', 'WECHSELN', PAK[1].d]].map(([n, v, f]) => `<div class="k"><i style="background:${f}">${n}</i><b>${v}</b></div>`).join('') + '</div>' });
  const TX = { n: bT.el.querySelector('.n'), bar: bT.el.querySelector('.bar i'), kW: [...bW.el.querySelectorAll('.k')], kI: [...bI.el.querySelectorAll('.k')], zD: [...bD.el.querySelectorAll('.z i')], st: b5.el.querySelector('.strike') };
  return { Z, sn, KUG, LK, strA, st1, dunkel, PA, stA, mo, ra, ra2, kr, glA, kf, bkK, KEG, PK, X3, raK, kla, SK, glK, bkH, bal, SA, ge, fab, BL, fl, ov, aL, TX, sounds: SOUNDS };
}
function A_(el, a) { for (const k in a) el.setAttribute(k, a[k]); return el; }

function frame(t, c) {
  const w = welt(t), tau = t >= tA2 ? t - DUR : t;
  for (const k in c.Z) c.Z[k].root.style.display = k === w ? '' : 'none';

  if (w === 'A') { const u = tau, K = KA(u); setzK(c.Z.A.w, K); c.sn.update(u + 40);
    c.KUG.forEach((q) => q.c.setAttribute('opacity', (0.7 + 0.3 * Math.sin(u * 2.4 + q.ph)).toFixed(3)));
    c.LK.forEach((q) => q.h.setAttribute('opacity', (0.16 + 0.12 * Math.sin(u * 3 + q.i * 1.6)).toFixed(3)));
    // Licht unter den Deckeln springt: 1-2-3-2-1 …
    const hop = (i) => { let a = 0; for (const [z, j] of [[-0.15, 0], [0.3, 1], [0.75, 2], [tGew, 1], [tGew + 0.45, 0], [2.35, 1], [2.8, 2]]) if (j === i) a = Math.max(a, puls(u, z, 0.6)); if (u > tFalsch) a = Math.max(a, puls(u, tFalsch, 0.7)); return a; };
    const offen3 = eio(pr(u, tLeer - 0.02, 0.5)), auf2 = u > tW ? pr(u, tW, 0.9) : 0;
    c.PA.forEach((q, i) => { const h = u < tB ? hop(i) : 0; let s = 1, dy = -24 * h, dx = 0, r = 0, o = 1;
      if (i === 0) s += 0.05 * puls(u, tPak1 - 0.05, 0.4) + 0.05 * puls(u, tBleib + 0.1, 0.4);
      if (i === 1) s += 0.05 * puls(u, tZwei, 0.4);
      if (u > tT0 && u < tT1 && i < 2) s += 0.04 * Math.max(0, Math.sin((u - tT0) * Math.PI * 2 + (i ? Math.PI : 0)));   // Wahl pendelt 1 – 2
      let glow = 0.9 * h; if (i === 1 && u > tAufl) glow = Math.max(glow, clamp((u - tAufl) / 0.9) * (1 - clamp((u - tW) / 0.3)));
      if (i === 2) { dy = -(300 * offen3 + 1300 * eio(pr(u, tNr3 + 0.1, 0.8))); dx = 0; o = u > tNr3 + 0.95 ? 0 : 1; }
      if (i === 1 && auf2 > 0) { const e = eo3(auf2); dx = 420 * e; dy = -900 * e + 260 * auf2 * auf2; r = 150 * e; o = 1 - clamp((auf2 - 0.75) / 0.25); }
      tr(q.g, BX[i], BY, s); setzDeckel(q, dx, dy, r, o); op(q.glut, glow);
      q.g.style.filter = i === 2 && u > tC ? `brightness(${(1 - 0.45 * clamp((u - tC) / 0.4)).toFixed(3)})` : ''; });
    // Stern aus Paket 2 + Strahlen
    const sk = eo3(pr(u, tW + 0.05, 0.7)); op(c.stA, u > tW ? 1 : 0); tr(c.stA, 0, lerp(-BH + 60, -BH - 190, sk), lerp(0.4, 1, sk) * (1 + 0.04 * Math.sin(u * 5)), 8 * Math.sin(u * 2));
    op(c.strA, 0.2 * clamp((u - tW) / 0.25)); c.st1.setAttribute('transform', `rotate(${(u * 14).toFixed(2)})`);
    c.kf.update(u, tW, BX[1], BY - 420); c.glA.update(u, tW, BX[1], BY - 480, 1.5, 1.3);
    op(c.dunkel, (u > tT0 - 0.3 ? 0.36 * clamp((u - tT0 + 0.3) / 0.4) * (1 - clamp((u - tW) / 0.2)) : 0));
    // Auswahl-Rahmen
    const rk = back(pr(u, tPak1 - 0.12, 0.3)), we = eio(pr(u, tWe + 0.1, 0.6)), dz = u > tD ? eio(pr(u, tAufl, 0.5)) : 0;
    op(c.ra, u > tPak1 - 0.12 ? 1 - clamp((u - tAufl) / 0.4) : 0); tr(c.ra, BX[0], BY + 0, lerp(1.35, 1, rk));
    op(c.ra2, u > tWe ? 0.65 * clamp((u - tWe) / 0.2) + 0.35 * dz : 0); if (u > tGw - 0.2) op(c.ra2, 1 - clamp((u - tW) / 0.3)); else if (u > tW) op(c.ra2, 1 - clamp((u - tW) / 0.3)); tr(c.ra2, lerp(BX[0], BX[1], we), BY);
    // Kran: rein, Scan über 1-2-3, zu 3, greifen, Deckel hoch, weg
    const rein = eo3(pr(u, tIch - 0.15, 0.55)), sx = u < tIch + 0.3 ? BX[0] : lerp(BX[0], BX[2], eio(pr(u, tIch + 0.35, 1.35)));
    const ab = eio(pr(u, tLeer - 0.75, 0.48)), zu = eio(pr(u, tLeer - 0.3, 0.2)), hoch = 300 * offen3 + 1300 * eio(pr(u, tNr3 + 0.1, 0.8));
    const ky = lerp(lerp(-400, GREIF - 138, rein), GREIF, ab) - hoch;
    c.kr.g.style.display = u > tIch - 0.15 && u < tNr3 + 0.95 ? '' : 'none'; c.kr.set(sx, ky, 1 - zu, clamp((u - tIch - 0.2) / 0.25) * (1 - clamp((u - tO - 0.1) / 0.3)));
    // Motte
    const mk = pr(u, tLeer + 0.3, 2.1); c.mo.g.style.display = mk > 0 && mk < 1 ? '' : 'none'; c.mo.set(u, BX[2] - 60 * Math.sin(mk * 7) - 130 * mk, BY - BH - 20 - 420 * mk, 0.4 + 0.7 * clamp(mk * 3));
    const X = (x, y) => [540 + (x - K.cx) * K.z, 960 + (y - K.cy) * K.z]; [c.aL.x, c.aL.y] = X(BX[2] - 20, BY - BH - 16);
    c.TX.kW.forEach((k, i) => { const tk = [tBleib, tWe][i], e = back(pr(t, tk - 0.08, 0.32)); let o = t < tk - 0.08 ? 0 : 1;
      const p = t > tT0 && t < tT1 ? 0.05 * Math.max(0, Math.sin((t - tT0) * Math.PI * 2 + (i ? Math.PI : 0))) : 0;
      k.style.opacity = o; k.style.transform = `translateY(${((1 - e) * -50).toFixed(1)}px) scale(${(0.75 + 0.25 * e + p).toFixed(4)})`; });
    c.TX.zD.forEach((b, i) => { b.style.transform = `scaleX(${(((i + 1) / 3) * eio(pr(t, tGw + 0.05 + i * 0.22, 0.5))).toFixed(4)})`; });
  }

  if (w === 'K') { setzK(c.Z.K.w, KK(t)); c.bkK.update(t);
    const fl = eio(pr(t, tJetzt, 0.62));
    c.PK.forEach((q, i) => { let s = 1; if (i === 0) s += 0.06 * puls(t, tEinem, 0.45); if (i === 1) s += 0.05 * puls(t, tJetzt + 0.6, 0.4) + 0.07 * puls(t, t2G, 0.45); tr(q.g, BX[i], BY, s); setzDeckel(q, 0, 0, 0, i === 2 ? 0 : 1);
      op(q.glut, i === 1 ? 0.9 * clamp((t - tJetzt - 0.6) / 0.3) : i === 0 ? 0.45 * clamp((t - tEinem) / 0.3) : 0);
      q.g.style.filter = i === 2 ? `brightness(${(1 - 0.4 * clamp((t - tJetzt) / 0.4)).toFixed(3)})` : ''; });
    c.KEG.forEach((k, i) => op(k, i === 0 ? 0.16 * clamp((t - tTrifft) / 0.3) * (1 - 0.75 * clamp((t - tAnd) / 0.3)) : i === 1 ? 0.18 * clamp((t - tAnd) / 0.3) : 0.18 * clamp((t - tAnd) / 0.3) * (1 - clamp((t - tJetzt) / 0.4))));
    op(c.raK, 1); tr(c.raK, lerp(BX[0], BX[1], eio(pr(t, t2G - 0.45, 0.45))), BY);
    c.kla.setAttribute('stroke-dashoffset', (660 * (1 - eio(pr(t, tAnd - 0.05, 0.45)))).toFixed(1)); op(c.kla, t > tAnd - 0.05 ? 1 - clamp((t - tJetzt) / 0.3) : 0);
    const s1 = back(pr(t, tEinem, 0.35));
    c.SK.forEach((s, i) => { const e = eo3(pr(t, tE + 0.15 + i * 0.14, 0.45)); let x = BX[i], y = lerp(300, STY, e) + 8 * Math.sin(t * 2.4 + i), o = e, k = 1;
      if (i === 0) { k = 1 + 0.18 * puls(t, tEinem, 0.5); o *= 1 - 0.45 * clamp((t - tAnd) / 0.3); }
      else { o *= t < tAnd ? 1 - 0.6 * clamp((t - tEinem) / 0.3) : 0.4 + 0.6 * clamp((t - tAnd) / 0.3); k = 1 + 0.18 * puls(t, tAnd + i * 0.12, 0.45); }
      if (i === 1) x -= 78 * fl; if (i === 2) { x = lerp(BX[2], BX[1] + 78, fl); y -= 55 * Math.sin(Math.PI * fl); }
      if (i > 0) k *= 1 + 0.15 * puls(t, t2G, 0.45) - 0.12 * fl;
      tr(s, x, y, k, i === 2 ? 360 * fl : 0); op(s, o); });
    c.X3.forEach((l, i) => { const k = eo3(pr(t, tJetzt + 0.35 + i * 0.12, 0.16)), x = BX[2], y = BY - BH * 0.44, r = 88; A_(l, i ? { x1: x + r, y1: y - r, x2: x + r - 2 * r * k, y2: y - r + 2 * r * k } : { x1: x - r, y1: y - r, x2: x - r + 2 * r * k, y2: y - r + 2 * r * k }); op(l, k > 0 ? 1 : 0); });
    c.glK.update(t, t2G, BX[1], STY + 30, 1.1, 1.0); }

  if (w === 'H') { setzK(c.Z.H.w, KH(t)); c.bkH.update(t);
    const kipp = eio(pr(t, t50b + 0.12, 0.45)), a = 15 * kipp + 1.6 * Math.sin((t - tH) * 4) * Math.exp(-(t - tH) * 1.1), ar = (a * Math.PI) / 180;
    tr(c.bal, 540, 880, 1, a);
    c.SA.forEach((q, i) => { const d = i ? 1 : -1; tr(q.g, 540 + d * 335 * Math.cos(ar), 880 + d * 335 * Math.sin(ar)); const e = eo3(pr(t, tH + 0.2 + i * 0.15, 0.4)); tr(q.inh, 0, -160 * (1 - e), 1 + 0.06 * puls(t, tSieht + 0.1 + i * 0.2, 0.4)); op(q.inh, e);
      q.ss.forEach((s, j) => { const k = pr(t, t50b - 0.05 + j * 0.1, 0.3); tr(s.s, s.x, lerp(-190, 8, k * k), 1); op(s.s, k > 0 ? 1 : 0); }); });
    const gk = back(pr(t, tH + 0.1, 0.4)); tr(c.ge, 540, 726 + 5 * Math.sin(t * 3), (0.7 + 0.22 * gk) * (1 + 0.04 * puls(t, t50, 0.5)), a * 0.5);
    c.TX.st.style.transform = `scaleX(${eio(pr(t, t50b - 0.05, 0.28)).toFixed(4)})`; }

  if (w === 'J') { setzK(c.Z.J.w, KJ(t)); c.fab.update(t);
    c.BL.forEach((q) => { const k = ((t - tJ - q.d) / 2.4); if (k <= 0) { q.b.style.display = 'none'; return; } const kk = k % 1; q.b.style.display = '';
      tr(q.b, q.x, lerp(1100, 600, kk), 0.6 + 0.3 * eo3(clamp(kk * 4)), 4 * Math.sin(t * 2 + q.d)); q.b.setAttribute('opacity', (Math.min(1, kk * 6) * (1 - kk)).toFixed(3)); });
    c.TX.kI.forEach((b, i) => { b.style.transform = `scale(${(1 + 0.07 * puls(t, tErg + i * 0.22, 0.4)).toFixed(4)})`; }); }

  const rest = clamp(tT1 - t, 0, 3); c.TX.n.textContent = String(Math.max(1, Math.ceil(rest - 1e-6))); c.TX.bar.style.transform = `scaleX(${(rest / 3).toFixed(4)})`;
  let fk = 0, ff = FLUTEN[0]; for (const f of FLUTEN) { const k = (t - (f[0] - 0.2)) / 0.4; if (k > 0 && k < 1) { fk = k; ff = f; } }
  c.fl(fk, ff[1], ff[2]);
  c.ov.update(t, null, KAM2D);
}

boot({ DUR, build, frame });
