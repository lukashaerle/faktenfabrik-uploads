// EPISODE (STIL FLACH, 15.12.2026 20:00) – Mach den Test #19: Prozent-Test „+20 %, dann −20 %“ am 100-€-Mantel.
// Rechnung (im Bild nachprüfbar): 100 × 1,2 = 120; 20 % von 120 = 24; 120 − 24 = 96 (= 100 × 1,2 × 0,8).
// Antwort-Kacheln: 1: 100 € · 2: 96 € (richtig) · 3: 104 € · 4: 120 €.
// Allgemein: (1 + p)(1 − p) = 1 − p² < 1 → gleiche Prozente rauf und runter enden immer unter dem Start (±10 % → 99, ±50 % → 75).
// Säulen-Bild maßstabsgetreu: 1 Schein-Scheibe = 4 € (100 € = 25, 120 € = 30, 24 € = 6, 96 € = 24 Scheiben).
// PLAN (eine Handlung pro Absatz, Bewegung startet auf dem Wort):
//  1 Hook     · Laden bei Nacht, Kleiderstange; Mantel groß mit Preisschild „100“; Kamera fährt aufs Schild.
//  2 Teurer   · Farbflut rot: Preisschild groß; „teurer“: Zähler 100 → 120 + roter Sticker; „Rabatt“: grüner Sticker, Schild dreht auf „?“.
//  3 Test     · Zurück in den Laden (Totale); „Eins…vier“: Kacheln 1–4 fallen ein; „Los!“: Countdown 3-2-1 (Sprechpause), Schild dreht sich.
//  4 Lösung   · „Auflösung“: Kachel 2 leuchtet grün; „zwei“: Schild klappt auf 96; „96“: Funkenregen (Wow) + Stempel 96 €.
//  5 +20 %    · Farbflut grün: Säule aus 25 Scheinen; „Plus“: 5 rote Scheine fallen oben drauf → 120 (Zähler).
//  6 Rabatt   · „120“: gelbe Klammer über die ganze Säule; „nicht“: gestrichelte 100-Klammer wird rot durchgestrichen.
//  7 −24      · „20 Prozent“: oberste 6 Scheine leuchten; „24“: sie fliegen als Scheine-Regen weg; „Bleiben“: 96 unter der Start-Linie.
//  8 Immer    · Farbflut lila: Kurven ±10/20/50 % – „rauf“ hoch, „runter“ runter, „unter“: alle Endpunkte unter der Start-Linie.
//  9 Bitte    · Marken-Blau: Fabrik mit Fließband, Sprechblasen; Kacheln 1 2 3 4.
// 10 Loop     · „Also“ → zurück ins Startbild (Laden, Mantel, 100).
// „Mehr Fakten frisch aus der Fabrik.“ wurde aus der Aufnahme geschnitten (Länge) und steht nur in der Caption (Fan-Ritual-Ausnahme).
import { boot } from '../stil3d/core/boot.js';
import { Overlay } from '../stil3d/core/overlay.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { clamp, lerp, pr, sstep, eo3, eio, back, mulberry32 } from '../stil3d/core/util.js';
import { S, F, buehne2d, KAM2D, flut, schnee } from '../flach/flach.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);

// ---------- Zeitplan
const tB = absatz(2) - 0.06, tC = absatz(3) - 0.06, tD = absatz(4) - 0.06, tE = absatz(5) - 0.05, tF = absatz(6) - 0.05;
const tG = absatz(7) - 0.05, tH = absatz(8) - 0.05, tJ = absatz(9) - 0.05, tA2 = wt('Also') - 0.05;
const tZw = wt('20'), tTeurer = wt('teurer'), tDann = wt('dann'), tRabatt = wt('Rabatt');
const tEins = wt('Eins'), tZwei = wt('zwei'), tDrei = wt('drei'), tVier = wt('vier'), tLos = wt('Los');
const tAufl = wt('Auflösung'), tT1 = tAufl - 0.22, tT0 = tT1 - 3.0;
const tNummer = wt('Nummer'), tZwei2 = wt('zwei', 1), t96 = wt('96');
const tPlus = wt('Plus'), t100e = wt('100', 0, { ab: tE }), t120e = wt('120', 0, { ab: tE });
const tAber = wt('Aber'), t120f = wt('120', 0, { ab: tF }), tNicht = wt('nicht');
const t20g = wt('20', 0, { ab: tG }), t24 = wt('24'), tBleiben = wt('Bleiben'), t96g = wt('96', 0, { ab: tG });
const tRauf = wt('rauf'), tRunter = wt('runter'), tUnter = wt('unter'), tStart = wt('Start');
const tErg = wt('Ergebnis'), tKom = wt('Kommentare');
const szene = (t) => (t < tB ? 'A' : t < tC ? 'B' : t < tD ? 'C' : t < tE ? 'D' : t < tF ? 'E' : t < tG ? 'Fr' : t < tH ? 'G' : t < tJ ? 'H' : t < tA2 ? 'J' : 'A');
const welt = (s) => (s === 'A' || s === 'C' || s === 'D' ? 'L' : s === 'E' || s === 'Fr' || s === 'G' ? 'S' : s === 'H' ? 'Z' : s);
const FLUTEN = [[tB, '#7a1a22', F.gelb], [tC, '#0e2450', '#ffffff'], [tE, '#0f4a34', F.gelb], [tH, '#4a2470', F.gelb], [tJ, F.marke, F.gelb], [tA2, '#0e2450', F.gelb]];

// Schnitte (neue Einstellung)
const C_A1 = 1.5, C_B1 = tZw - 0.1, C_B2 = tDann - 0.1, C_C1 = tEins - 0.1, C_C2 = tDrei - 0.1, C_C3 = tLos - 0.1, C_T1 = tT0 + 1.5;
const C_D1 = tNummer - 0.1, C_D2 = t96 - 0.1, C_E1 = t100e - 0.1, C_E2 = t120e - 0.1, C_F1 = t120f - 0.1, C_F2 = tNicht - 0.1;
const C_G1 = t24 - 0.1, C_G2 = tBleiben - 0.1, C_H1 = tRauf - 0.1, C_H2 = tUnter - 0.1, C_J1 = tErg - 0.1, C_L1 = tA2 + 1.2;
window.__ffSchnitte = [C_A1, tB, C_B1, C_B2, tC, C_C1, C_C2, C_C3, tT0, C_T1, tD, C_D1, C_D2, tE, C_E1, C_E2, tF, C_F1, C_F2, tG, C_G1, C_G2, tH, C_H1, C_H2, tJ, C_J1, tA2, C_L1].filter((x, i, a) => i === 0 || x > a[i - 1] + 0.3);

// ---------- Töne
const SOUNDS = [], ton = (t, art, g = 0.6) => SOUNDS.push([+t.toFixed(3), art, g]);
ton(0.25, 'pop', 0.4); ton(C_A1, 'swipe', 0.3);
FLUTEN.forEach(([t]) => ton(t - 0.12, 'whoosh', 0.55));
for (let i = 0; i < 5; i++) ton(tTeurer + 0.05 + i * 0.1, 'tick', 0.35); ton(tTeurer + 0.55, 'pop', 0.55); ton(tRabatt, 'pop', 0.55);
[tEins, tZwei, tDrei, tVier].forEach((t) => ton(t, 'pop', 0.5)); ton(tLos, 'swipe', 0.35);
ton(tT0, 'hit', 0.4); [0, 1, 2].forEach((i) => ton(tT0 + i, 'tick', 0.7)); ton(tT1, 'ding', 0.55);
ton(tZwei2, 'ding', 0.5); ton(t96 - 0.2, 'whoosh', 0.5); ton(t96, 'thud', 0.9); ton(t96 + 0.05, 'pop', 0.45);
{ const dt = (t120e - tPlus - 0.3) / 5; for (let i = 0; i < 5; i++) ton(tPlus + 0.2 + i * dt + 0.3, 'tick', 0.45); } ton(t120e + 0.3, 'ding', 0.45);
ton(t120f, 'swipe', 0.45); ton(tNicht + 0.2, 'swipe', 0.5);
ton(t20g, 'pop', 0.45); ton(t24 - 0.05, 'whoosh', 0.45); ton(t24 + 0.05, 'pop', 0.5); ton(tBleiben, 'pop', 0.45); ton(t96g, 'ding', 0.45);
ton(tRauf, 'swipe', 0.4); ton(tRunter, 'swipe', 0.4); ton(tUnter, 'pop', 0.5); ton(tStart, 'ding', 0.4);
ton(tJ + 0.3, 'pop', 0.5); ton(tErg, 'pop', 0.5); ton(tKom, 'pop', 0.45);

const CSS = `
.w4 .l { font: 600 30px/34px "FF Plex Mono"; letter-spacing: 5px; color: rgba(245,242,233,.92); text-shadow: 0 2px 10px rgba(0,0,0,.7); }
.w4 .g { margin: 22px auto 0; width: 724px; display: grid; grid-template-columns: 348px 348px; gap: 24px 28px; }
.w4 .k { height: 150px; border-radius: 26px; background: #f5f2e9; color: var(--ink); display: flex; align-items: center; justify-content: center; gap: 22px; box-shadow: 0 8px 0 rgba(0,0,0,.35); }
.w4 .k i { font: normal 900 50px/84px "FF Inter Display"; width: 84px; height: 84px; border-radius: 42px; background: var(--ink); color: var(--yel); display: inline-block; }
.w4 .k b { font: 900 84px/150px "FF Inter Display"; letter-spacing: -2px; }
.w4 .k.ok { background: #3fd68a; }
.uhr .v { font: 900 150px/150px "FF Inter Display"; color: var(--yel); text-shadow: 0 6px 26px rgba(0,0,0,.6); }
.wahl .l { font: 600 30px/34px "FF Plex Mono"; letter-spacing: 5px; color: rgba(245,242,233,.9); text-shadow: 0 2px 10px rgba(0,0,0,.6); }
.wahl .row { margin-top: 18px; display: flex; justify-content: center; gap: 26px; }
.wahl b { display: block; width: 128px; height: 128px; border-radius: 22px; font: 900 84px/128px "FF Inter Display"; box-shadow: 0 8px 0 rgba(0,0,0,.35); background: var(--yel); color: var(--ink); }
.wahl b.w { background: #f5f2e9; }
.ro .l, .ro .z { text-shadow: 0 2px 10px rgba(0,0,0,.6); }
.rot { color: #ff6a50; } .gr { color: #3fd68a; }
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

// ---------- Mantel am Bügel (Ursprung = Haken oben). Breite ca. 500, Höhe ca. 690.
function mantel(p, { farbe = '#c98a4b', schatten = '#a46a33', dunkel = '#7a4a22', futter = '#3a2418' } = {}) {
  const g = S('g', {}, p);
  S('path', { d: 'M 0 40 L 0 14 Q 0 -16 -22 -16 Q -40 -16 -40 2', stroke: '#c9d1d9', 'stroke-width': 8, fill: 'none', 'stroke-linecap': 'round' }, g);
  S('path', { d: 'M -152 112 L -214 146 L -252 540 L -186 552 L -150 280 Z', fill: schatten }, g);
  S('path', { d: 'M 152 112 L 214 146 L 252 540 L 186 552 L 150 280 Z', fill: schatten }, g);
  S('rect', { x: -256, y: 506, width: 72, height: 40, rx: 8, fill: dunkel, transform: 'rotate(6 -220 526)' }, g);
  S('rect', { x: 184, y: 506, width: 72, height: 40, rx: 8, fill: dunkel, transform: 'rotate(-6 220 526)' }, g);
  S('path', { d: 'M -152 104 Q 0 78 152 104 L 190 660 Q 0 690 -190 660 Z', fill: farbe }, g);
  S('path', { d: 'M 6 120 L 190 660 Q 100 676 6 680 Z', fill: schatten, opacity: 0.45 }, g);
  S('path', { d: 'M -74 96 Q 0 122 74 96 L 0 250 Z', fill: futter }, g);
  S('path', { d: 'M -74 96 L -8 250 L -62 280 L -124 116 Z', fill: dunkel }, g);
  S('path', { d: 'M 74 96 L 8 250 L 62 280 L 124 116 Z', fill: dunkel }, g);
  S('rect', { x: -186, y: 392, width: 372, height: 34, rx: 6, fill: dunkel }, g);
  S('rect', { x: -26, y: 386, width: 52, height: 46, rx: 8, fill: 'none', stroke: '#e8c27a', 'stroke-width': 7 }, g);
  for (const y of [310, 480, 570]) { S('circle', { cx: 34, cy: y, r: 12, fill: futter }, g); S('circle', { cx: 30, cy: y - 3, r: 4, fill: '#ffffff', opacity: 0.25 }, g); }
  S('rect', { x: -156, y: 500, width: 96, height: 16, rx: 5, fill: dunkel }, g); S('rect', { x: 64, y: 500, width: 96, height: 16, rx: 5, fill: dunkel }, g);
  S('path', { d: 'M -196 100 L 0 38 L 196 100', stroke: '#8a5a2b', 'stroke-width': 14, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
  return g;
}
// Preisschild: Ursprung = Aufhängepunkt. Zeigt nur Ziffern (oder „?“).
function schild(p) {
  const g = S('g', {}, p), body = S('g', {}, g);
  S('line', { x1: 0, y1: 0, x2: 0, y2: 70, stroke: '#e8e0d0', 'stroke-width': 4 }, g);
  const form = 'M -78 92 L -40 62 L 40 62 L 78 92 L 78 260 Q 78 272 66 272 L -66 272 Q -78 272 -78 260 Z';
  S('path', { d: form, fill: '#000', opacity: 0.25, transform: 'translate(8,10)' }, body);
  S('path', { d: form, fill: '#f5f2e9' }, body);
  S('rect', { x: -78, y: 228, width: 156, height: 44, fill: '#ff4b33' }, body);
  S('circle', { cx: 0, cy: 84, r: 9, fill: '#1c212b' }, body);
  const txt = S('text', { x: 0, y: 186, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 66, 'letter-spacing': -2, fill: F.tinte }, body, '100');
  const st1 = S('g', {}, body), st2 = S('g', {}, body);
  const stern = (gg, f) => { const pts = []; for (let i = 0; i < 24; i++) { const r = i % 2 ? 30 : 40, a = (i / 24) * Math.PI * 2; pts.push(`${(r * Math.cos(a)).toFixed(1)},${(r * Math.sin(a)).toFixed(1)}`); } S('polygon', { points: pts.join(' '), fill: f }, gg); S('circle', { r: 20, fill: '#ffffff', opacity: 0.25 }, gg); };
  stern(st1, '#ff4b33'); stern(st2, '#2fc27b');
  return { g, body, txt, st1, st2 };
}
function setzSchild(sc, t, { x, y, s = 1, wert = '100', dreh = 0, st1 = 0, st2 = 0 }) {
  tr(sc.g, x, y, s, 3 * Math.sin(t * 1.6));
  sc.body.setAttribute('transform', `scale(${Math.max(0.04, Math.abs(Math.cos(dreh))).toFixed(4)},1)`);
  if (sc.txt.textContent !== wert) sc.txt.textContent = wert;
  sc.txt.setAttribute('font-size', wert.length > 2 ? 66 : 84);
  op(sc.st1, st1); tr(sc.st1, 70, 92, Math.max(0.001, st1), -12); op(sc.st2, st2); tr(sc.st2, -68, 214, Math.max(0.001, st2), 10);
}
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
  const kg = S('g', {}, g), KS = []; for (let i = 0; i < 6; i++) { const k = S('g', {}, kg); S('rect', { x: -46, y: -92, width: 92, height: 92, rx: 16, fill: F.gelb }, k); S('rect', { x: -46, y: -22, width: 92, height: 22, fill: '#000', opacity: 0.12 }, k);
    S('text', { x: 0, y: -24, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 66, fill: F.tinte }, k, '!'); KS.push(k); }
  S('rect', { x: -230, y: 1150, width: 1540, height: 30, rx: 15, fill: '#07162e' }, g);
  const RO = []; for (let i = 0; i < 15; i++) { const r = S('g', {}, g); S('circle', { r: 16, fill: '#0b2247' }, r); S('rect', { x: -1.5, y: -12, width: 3, height: 24, fill: '#2a5ea8' }, r); RO.push(r); }
  return { g, update(t) { const u = t - t0;
    for (let i = 0; i < 12; i++) { const ph = (u * 0.42 + i / 12) % 1, q = i % 2; RR[i].setAttribute('cx', ((q ? 799 : 700) + Math.sin(ph * 5 + i) * 18 + ph * 46).toFixed(1)); RR[i].setAttribute('cy', ((q ? 800 : 740) - ph * 150).toFixed(1)); RR[i].setAttribute('r', (14 + ph * 34).toFixed(1)); RR[i].setAttribute('opacity', (Math.min(1, ph * 6) * (1 - ph) * 0.9).toFixed(3)); }
    KS.forEach((k, i) => k.setAttribute('transform', `translate(${(mod(i * 240 + u * 250 + 60, 1440) - 180).toFixed(1)},1150)`));
    RO.forEach((r, i) => r.setAttribute('transform', `translate(${-55 + i * 90},1199) rotate(${((u * 250 * 57.3) / 16).toFixed(1)})`)); } };
}

// ---------- Laden-Welt: Mantel-Lage (Welt-Koordinaten)
const MX = 540, MY = 560, MS = 1.25;                 // Haken des Mantels
const SX = MX + 152 * MS, SY = MY + 300 * MS;         // Aufhängepunkt Preisschild (rechter Ärmel)
// Säulen-Welt
const BASE = 1200, PITCH = 19, SH = 15, SW = 300, CX = 540;
const yN = (n) => BASE - n * PITCH;                  // Oberkante nach n Scheiben

// ---------- Kameras (Zeit, cx, cy, z)
const KL = kam([[-3, 540, 905, 1.0], [C_A1, SX + 10, SY + 210, 1.55], [tC - 0.2, 540, 610, 0.8], [C_C1, 550, 620, 0.82], [C_C2, 530, 610, 0.8], [C_C3, 540, 600, 0.78],
  [tT0, 540, 610, 0.8], [C_T1, 545, 615, 0.81], [tD, 540, 610, 0.8], [C_D1, 580, 700, 0.9], [C_D2, SX, SY + 220, 1.4], [tA2 - 1, 540, 905, 1.0], [C_L1, 540, 905, 1.0]]);
const KB = kam([[tB, 540, 1000, 1.0], [C_B1, 540, 960, 1.12], [C_B2, 520, 990, 1.05]]);
const KS_ = kam([[tE, 540, 900, 1.0], [C_E1, 540, 940, 1.04], [C_E2, 540, 880, 1.08], [tF, 540, 920, 1.0], [C_F1, 560, 900, 1.06], [C_F2, 520, 900, 1.06],
  [tG, 540, 860, 1.12], [C_G1, 540, 900, 1.0], [C_G2, 540, 880, 1.08]]);
const KZ = kam([[tH, 540, 940, 1.0], [C_H1, 540, 920, 1.05], [C_H2, 600, 980, 1.12]]);
const KJ = kam([[tJ, 540, 1000, 1.0], [C_J1, 540, 1020, 1.05]]);

async function build() {
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const { svg, defs } = buehne2d({});
  const Z = {};
  const neueWelt = (id, bg) => { const root = S('g', {}, svg); S('rect', { width: 1080, height: 1920, fill: bg }, root); const w = S('g', {}, root); Z[id] = { root, w }; return Z[id]; };

  // ===== L – Laden bei Nacht: Schaufenster, Kleiderstange, Mantel
  const L = neueWelt('L', '#0b1430'), lw = L.w;
  S('rect', { x: -1200, y: -1200, width: 3500, height: 4400, fill: grad(defs, 'hL', [[0, '#081028'], [0.6, '#12285a'], [1, '#1d3a6e']]) }, lw);
  S('rect', { x: -1200, y: -1200, width: 3500, height: 4400, fill: 'url(#fl-punkte)' }, lw);
  S('rect', { x: -900, y: -300, width: 2900, height: 900, fill: '#0a1838' }, lw);
  const snL = schnee(lw, { n: 110, x0: -900, y0: -300, w: 2900, h: 900, seed: 11, r: [2, 5], farbe: '#dfe9ff' });
  for (const x of [-620, -120, 380, 880, 1380, 1880]) S('rect', { x: x - 10, y: -300, width: 20, height: 900, fill: '#050b1c' }, lw);
  S('rect', { x: -900, y: 590, width: 2900, height: 26, fill: '#050b1c' }, lw);
  const bkL = bokeh(lw, { seed: 5, y0: -250, y1: 560 });
  S('path', { d: 'M 380 -400 L 700 -400 L 1050 1670 L 30 1670 Z', fill: '#ffd98a', opacity: 0.07 }, lw);
  S('rect', { x: -1200, y: 1660, width: 3500, height: 1400, fill: '#2a2040' }, lw);
  S('rect', { x: -1200, y: 1660, width: 3500, height: 18, fill: '#3a2e58' }, lw);
  S('rect', { x: -1000, y: MY - 8, width: 3200, height: 16, rx: 8, fill: '#c9d1d9' }, lw);
  S('rect', { x: -1000, y: MY + 2, width: 3200, height: 6, rx: 3, fill: '#8a97a6' }, lw);
  for (const [x, f, s2] of [[-80, '#3b6ea8', '#2b5288'], [1160, '#7a3a6a', '#5a2a4e'], [-560, '#2f7a5a', '#225a42'], [1640, '#a8743b', '#86582a']]) {
    const m = S('g', { transform: `translate(${x},${MY}) scale(${MS})`, opacity: 0.5 }, lw); mantel(m, { farbe: f, schatten: s2, dunkel: s2 }); }
  const mg = S('g', { transform: `translate(${MX},${MY}) scale(${MS})` }, lw); mantel(mg);
  const SCL = schild(lw);
  const glL = glitzer(lw, { seed: 9, n: 34 });

  // ===== B – Preisschild groß (rot)
  const B = neueWelt('B', grad(defs, 'hB', [[0, '#2a0a10'], [1, '#7a1a22']]));
  S('rect', { x: -400, y: -400, width: 1880, height: 2700, fill: 'url(#fl-punkte)' }, B.w);
  const bkB = bokeh(B.w, { seed: 15, farben: ['#ff4b33', '#ffd33d', '#ff9a2e', '#ffffff'] });
  const armB = S('g', { transform: 'translate(150,380) scale(1.9)', opacity: 0.9 }, B.w); mantel(armB);
  const SCB = schild(B.w);
  const pfeil = S('g', {}, B.w); S('path', { d: 'M -40 60 L -40 -10 L -80 -10 L 0 -100 L 80 -10 L 40 -10 L 40 60 Z', fill: '#ff4b33' }, pfeil);

  // ===== S – Säule aus Scheinen (grün)
  const Sw = neueWelt('S', grad(defs, 'hS', [[0, '#06180f'], [1, '#0f4a34']]));
  S('rect', { x: -400, y: -400, width: 1880, height: 2700, fill: 'url(#fl-punkte)' }, Sw.w);
  const bkS = bokeh(Sw.w, { seed: 25, farben: ['#3fd68a', '#ffd33d', '#ffffff', '#7fd0ff'] });
  S('rect', { x: -400, y: BASE, width: 1880, height: 900, fill: '#0a2a1e' }, Sw.w); S('rect', { x: -400, y: BASE, width: 1880, height: 10, fill: '#165a40' }, Sw.w);
  S('ellipse', { cx: CX, cy: BASE + 6, rx: 210, ry: 14, fill: '#000', opacity: 0.3 }, Sw.w);
  const schein = (parent, rot = false) => { const g = S('g', {}, parent);
    S('rect', { x: -SW / 2, y: -SH, width: SW, height: SH, rx: 4, fill: rot ? '#e8604a' : '#7cc48e' }, g);
    S('rect', { x: -SW / 2, y: -SH, width: SW, height: 5, rx: 2.5, fill: '#ffffff', opacity: 0.28 }, g);
    S('rect', { x: -SW / 2 + 28, y: -SH + 6, width: 26, height: 7, rx: 3.5, fill: rot ? '#b83a28' : '#4f9a64' }, g);
    S('rect', { x: SW / 2 - 54, y: -SH + 6, width: 26, height: 7, rx: 3.5, fill: rot ? '#b83a28' : '#4f9a64' }, g);
    return g; };
  const SC = []; for (let i = 0; i < 30; i++) SC.push(schein(Sw.w, i >= 25));
  const hl6 = S('rect', { x: CX - SW / 2 - 14, y: yN(30) - 6, width: SW + 28, height: 6 * PITCH + 12, rx: 10, fill: 'none', stroke: F.gelb, 'stroke-width': 8 }, Sw.w);
  const startL = S('line', { x1: 160, y1: yN(25), x2: 920, y2: yN(25), stroke: F.gelb, 'stroke-width': 6, 'stroke-dasharray': '22 14' }, Sw.w);
  const luecke = S('rect', { x: CX - SW / 2, y: yN(25), width: SW, height: PITCH, fill: '#ff4b33', opacity: 0.55 }, Sw.w);
  const kl120 = S('path', { d: `M ${CX + 190} ${yN(30)} L ${CX + 220} ${yN(30)} L ${CX + 220} ${BASE} L ${CX + 190} ${BASE}`, fill: 'none', stroke: F.gelb, 'stroke-width': 10, 'stroke-linejoin': 'round', 'stroke-dasharray': '1600', 'stroke-dashoffset': '1600' }, Sw.w);
  const kl100 = S('path', { d: `M ${CX - 190} ${yN(25)} L ${CX - 220} ${yN(25)} L ${CX - 220} ${BASE} L ${CX - 190} ${BASE}`, fill: 'none', stroke: '#ffffff', 'stroke-width': 8, 'stroke-dasharray': '18 14' }, Sw.w);
  const kreuz = S('g', {}, Sw.w); const KR = [S('line', { x1: CX - 270, y1: 900, x2: CX - 170, y2: 1000, stroke: '#ff4b33', 'stroke-width': 16, 'stroke-linecap': 'round' }, kreuz), S('line', { x1: CX - 170, y1: 900, x2: CX - 270, y2: 1000, stroke: '#ff4b33', 'stroke-width': 16, 'stroke-linecap': 'round' }, kreuz)];
  const glS = glitzer(Sw.w, { seed: 21, n: 30, farben: ['#7cc48e', F.gelb, '#ffffff', '#e8604a'] });

  // ===== Z – Kurven rauf/runter (lila)
  const Zw = neueWelt('Z', grad(defs, 'hZ', [[0, '#150a24'], [1, '#4a2470']]));
  S('rect', { x: -400, y: -400, width: 1880, height: 2700, fill: 'url(#fl-punkte)' }, Zw.w);
  const bkZ = bokeh(Zw.w, { seed: 35, farben: ['#c08aff', '#ffd33d', '#ffffff', '#ff6fb5'] });
  const Y0 = 900, KX0 = 200, KX1 = 500, KX2 = 800, VS = 6;
  S('rect', { x: 150, y: 560, width: 780, height: 640, rx: 24, fill: '#000', opacity: 0.18 }, Zw.w);
  const startZ = S('line', { x1: 170, y1: Y0, x2: 910, y2: Y0, stroke: F.gelb, 'stroke-width': 6, 'stroke-dasharray': '22 14' }, Zw.w);
  const KUR = [[10, '#7fd0ff'], [20, F.gelb], [50, '#ff6fb5']].map(([p, f]) => { const hoch = Y0 - p * VS, ende = Y0 + (100 - 100 * (1 + p / 100) * (1 - p / 100)) * VS;
    const a = S('line', { x1: KX0, y1: Y0, x2: KX1, y2: hoch, stroke: f, 'stroke-width': 12, 'stroke-linecap': 'round' }, Zw.w);
    const b = S('line', { x1: KX1, y1: hoch, x2: KX2, y2: ende, stroke: f, 'stroke-width': 12, 'stroke-linecap': 'round' }, Zw.w);
    const d = S('circle', { cx: KX2, cy: ende, r: 16, fill: f, stroke: '#150a24', 'stroke-width': 5 }, Zw.w);
    return { p, a, b, d, hoch, ende, la: Math.hypot(KX1 - KX0, hoch - Y0), lb: Math.hypot(KX2 - KX1, ende - hoch) }; });
  S('circle', { cx: KX0, cy: Y0, r: 20, fill: '#ffffff', stroke: '#150a24', 'stroke-width': 5 }, Zw.w);
  const gapZ = S('rect', { x: KX2 + 34, y: Y0, width: 24, height: KUR[2].ende - Y0, rx: 8, fill: '#ff4b33' }, Zw.w);

  // ===== J – Bitte: Fabrik (Marken-Blau) + Sprechblasen
  const J = neueWelt('J', F.marke);
  const fab = fabrik(J.w, tJ);
  const blasen = S('g', {}, J.w), BL = []; { const r = mulberry32(17); for (let i = 0; i < 8; i++) { const b = S('g', {}, blasen);
    S('rect', { x: -70, y: -46, width: 140, height: 92, rx: 30, fill: '#ffffff' }, b); S('path', { d: 'M -30 40 L -46 72 L 0 44 Z', fill: '#ffffff' }, b);
    [-34, 0, 34].forEach((dx) => S('circle', { cx: dx, cy: 0, r: 10, fill: F.marke }, b)); BL.push({ b, x: [150, 930, 200, 880, 120, 960, 260, 820][i], d: i * 0.3 + r() * 0.1 }); } }

  const fl = flut(svg);

  // ---------- Text (HTML)
  const ov = new Overlay(DATA, { chip: 'Mach den Test', folge: 19 });
  const hook = 'WETTEN, DU<br><span class="y">IRRST DICH?</span>';
  ov.block({ cls: 'hl s', html: hook, top: 335, tIn: -1, tOut: tB - 0.1 });
  ov.block({ cls: 'hl s', html: hook, top: 335, tIn: tA2 + 0.2, tOut: 99 });
  ov.block({ cls: 'hl s', top: 335, tIn: tB + 0.15, tOut: tTeurer - 0.1, html: 'ERST <span class="y">+20 %</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tTeurer, tOut: tC - 0.1, html: '<span class="rot">+20 %</span> TEURER' });
  ov.block({ cls: 'hl s', top: 455, tIn: tRabatt, tOut: tC - 0.1, html: '<span class="gr">−20 %</span> RABATT' });
  const bW = ov.block({ cls: 'w4', top: 345, tIn: tC + 0.15, tOut: tNummer + 0.6, html: '<div class="l">WAS KOSTET ER JETZT?</div><div class="g">' + [['1', '100 €'], ['2', '96 €'], ['3', '104 €'], ['4', '120 €']].map(([n, v]) => `<div class="k"><i>${n}</i><b>${v}</b></div>`).join('') + '</div>' });
  const bT = ov.block({ cls: 'uhr', top: 770, tIn: tT0, tOut: tT1 + 0.15, html: '<div class="v n">3</div><div class="bar"><i></i></div>' });
  const stP = ov.stamp({ text: '96 €', kind: 'gruen', top: 380, tIn: t96, tOut: tE - 0.1, rot: -5 }); stP.el.style.fontSize = '120px'; stP.el.style.lineHeight = '124px';
  const bE = ov.block({ cls: 'ro', top: 335, tIn: tE + 0.15, tOut: tF - 0.1, html: '<div class="l">ERST +20 %</div><div class="v n">100 €</div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tF + 0.15, tOut: tG - 0.1, html: 'RABATT<br>VON <span class="y">120 €</span>' });
  ov.block({ cls: 'hl xs', top: 550, tIn: tNicht, tOut: tG - 0.1, html: '<span class="rot">NICHT VON 100 €</span>' });
  const bG = ov.block({ cls: 'ro', top: 335, tIn: tG + 0.15, tOut: tBleiben - 0.1, html: '<div class="l">20 % VON 120 €</div><div class="v n">?</div>' });
  ov.block({ cls: 'ro', top: 335, tIn: tBleiben, tOut: tH - 0.1, html: '<div class="l">BLEIBEN</div><div class="v">96 €</div><div class="z">4 € UNTER DEM START</div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tH + 0.15, tOut: tUnter - 0.1, html: 'GLEICH RAUF<br>UND <span class="y">RUNTER</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tUnter, tOut: tJ - 0.1, html: 'IMMER <span class="y">UNTER</span><br>DEM START' });
  const bI = ov.block({ cls: 'wahl', top: 345, tIn: tJ + 0.1, tOut: tA2 - 0.08, html: '<div class="l">CREW: EUER ERGEBNIS?</div><div class="row"><b>1</b><b class="w">2</b><b>3</b><b class="w">4</b></div>' });
  const TX = { n: bT.el.querySelector('.n'), bar: bT.el.querySelector('.bar i'), kW: [...bW.el.querySelectorAll('.k')], nE: bE.el.querySelector('.n'), nG: bG.el.querySelector('.n'), kI: [...bI.el.querySelectorAll('b')] };

  return { Z, snL, bkL, SCL, glL, bkB, SCB, pfeil, bkS, SC, hl6, startL, luecke, kl120, kl100, KR, glS, bkZ, startZ, KUR, gapZ, fab, BL, fl, ov, TX, sounds: SOUNDS };
}

function frame(t, c) {
  const sz = szene(t), w = welt(sz), tau = t >= tA2 ? t - DUR : t;
  for (const k in c.Z) c.Z[k].root.style.display = k === w ? '' : 'none';

  if (w === 'L') { const K = KL(t); setzK(c.Z.L.w, K); c.snL.update(tau + 40); c.bkL.update(tau);
    let wert = '100', dreh = 0;
    if (sz === 'C') { wert = '?'; dreh = t > tLos ? (t - tLos) * 3.0 : 0; }
    if (sz === 'D') { if (t < tZwei2) { wert = '?'; dreh = (t - tLos) * 3.0; } else { wert = '96'; dreh = Math.PI * 0.5 * (1 - eio(clamp((t - tZwei2) / 0.35))); } }
    setzSchild(c.SCL, t, { x: SX, y: SY, s: MS, wert, dreh });
    c.glL.update(t, t96 - 0.05, SX, SY + 200 * MS, 1.3, 1.3);
    c.TX.kW.forEach((k, i) => { const tk = [tEins, tZwei, tDrei, tVier][i], e = back(pr(t, tk - 0.08, 0.32));
      let o = t < tk - 0.08 ? 0 : 1; if (sz === 'D' && t > tAufl) o = i === 1 ? 1 : 1 - 0.65 * clamp((t - tAufl) / 0.3);
      k.style.opacity = o.toFixed(3); k.style.transform = `translateY(${((1 - e) * -60).toFixed(1)}px) scale(${(0.7 + 0.3 * e + (i === 1 ? 0.08 * puls(t, tZwei2, 0.45) : 0)).toFixed(4)})`;
      k.classList.toggle('ok', i === 1 && t > tZwei2 - 0.05 && t < tE); });
  }

  if (w === 'B') { const K = KB(t); setzK(c.Z.B.w, K); c.bkB.update(t);
    const k = eio(clamp((t - tTeurer - 0.05) / 0.5)), v = Math.round(lerp(100, 120, k));
    const dr = Math.PI * 2 * eio(clamp((t - tRabatt) / 0.7)), wert = t > tRabatt + 0.18 ? '?' : String(v);
    setzSchild(c.SCB, t, { x: 560, y: 520, s: 2.4, wert, dreh: dr, st1: back(pr(t, tTeurer + 0.5, 0.3)), st2: back(pr(t, tRabatt + 0.35, 0.3)) });
    const pk = eio(pr(t, tTeurer, 0.4)); tr(c.pfeil, 880, lerp(1180, 980, pk), 0.9, 0); op(c.pfeil, pk * (1 - clamp((t - tRabatt) / 0.3))); }

  if (w === 'S') { const K = KS_(t); setzK(c.Z.S.w, K); c.bkS.update(t);
    const dt = (t120e - tPlus - 0.3) / 5;
    c.SC.forEach((s, i) => { let y = yN(i), x = CX, r = 0, o = 1;
      if (i >= 25) { const t0 = tPlus + 0.2 + (i - 25) * dt, k = clamp((t - t0) / 0.3); y = lerp(yN(i) - 110, yN(i), k * k); o = clamp(k * 2.5); }
      if (i >= 24 && sz === 'G') { const rr = mulberry32(i * 13)(), k = clamp((t - t24 - (i - 24) * 0.04) / 0.9), e = eo3(k);
        x += (i % 2 ? 1 : -1) * (260 + 200 * rr) * e; y += -50 * e + 700 * k * k; r = (rr - 0.5) * 300 * e; o = 1 - k; }
      tr(s, x, y, 1, r); op(s, o); });
    op(c.hl6, sz === 'G' ? clamp((t - t20g) / 0.25) * (1 - clamp((t - t24) / 0.2)) : 0);
    op(c.startL, sz === 'E' ? 0.9 : sz === 'Fr' ? 0.5 : clamp((t - tBleiben) / 0.3)); op(c.luecke, sz === 'G' ? clamp((t - tBleiben - 0.3) / 0.3) * (0.45 + 0.25 * Math.sin(t * 6)) : 0);
    const k1 = sz === 'Fr' ? eio(clamp((t - t120f + 0.1) / 0.5)) : 0; c.kl120.setAttribute('stroke-dashoffset', (1600 * (1 - k1)).toFixed(1)); op(c.kl120, k1 > 0 ? 1 : 0);
    op(c.kl100, sz === 'Fr' ? clamp((t - tAber) / 0.3) : 0);
    c.KR.forEach((l, i) => { const k = sz === 'Fr' ? eio(clamp((t - tNicht - 0.15 - i * 0.15) / 0.2)) : 0; l.setAttribute('stroke-dasharray', '160'); l.setAttribute('stroke-dashoffset', (160 * (1 - k)).toFixed(1)); op(l, k > 0 ? 1 : 0); });
    c.glS.update(t, t24, CX, yN(27), 1.2, 1.2);
    if (sz === 'E') { const n = 25 + clamp(Math.floor((t - tPlus - 0.5) / dt) + 1, 0, 5); c.TX.nE.textContent = (n * 4) + ' €'; }
    c.TX.nG.textContent = t < t24 ? '?' : '24 €'; }

  if (w === 'Z') { const K = KZ(t); setzK(c.Z.Z.w, K); c.bkZ.update(t);
    c.KUR.forEach((q, i) => { const ka = eio(clamp((t - tRauf + 0.15 - i * 0.12) / 0.45)), kb = eio(clamp((t - tRunter - i * 0.12) / 0.45));
      q.a.setAttribute('stroke-dasharray', q.la.toFixed(1)); q.a.setAttribute('stroke-dashoffset', (q.la * (1 - ka)).toFixed(1)); op(q.a, ka > 0 ? 1 : 0);
      q.b.setAttribute('stroke-dasharray', q.lb.toFixed(1)); q.b.setAttribute('stroke-dashoffset', (q.lb * (1 - kb)).toFixed(1)); op(q.b, kb > 0 ? 1 : 0);
      op(q.d, kb >= 1 ? 1 : 0); q.d.setAttribute('r', (16 + 8 * puls(t, tUnter + i * 0.1, 0.4)).toFixed(1)); });
    c.startZ.setAttribute('stroke-width', (6 + 4 * puls(t, tStart, 0.5)).toFixed(1));
    op(c.gapZ, clamp((t - tUnter - 0.2) / 0.3)); }

  if (w === 'J') { const K = KJ(t); setzK(c.Z.J.w, K); c.fab.update(t);
    c.BL.forEach((q) => { const k = ((t - tJ - q.d) / 2.4); if (k <= 0) { q.b.style.display = 'none'; return; } const kk = k % 1; q.b.style.display = '';
      tr(q.b, q.x, lerp(1100, 560, kk), 0.6 + 0.3 * eo3(clamp(kk * 4)), 4 * Math.sin(t * 2 + q.d)); q.b.setAttribute('opacity', (Math.min(1, kk * 6) * (1 - kk)).toFixed(3)); });
    c.TX.kI.forEach((b, i) => { const p = puls(t, tErg + i * 0.18, 0.35); b.style.transform = `scale(${(1 + 0.1 * p).toFixed(4)})`; }); }

  const rest = clamp(tT1 - t, 0, 3); c.TX.n.textContent = String(Math.max(1, Math.ceil(rest - 1e-6)));
  c.TX.bar.style.transform = `scaleX(${(rest / 3).toFixed(4)})`;

  let fk = 0, ff = FLUTEN[0]; for (const f of FLUTEN) { const k = (t - (f[0] - 0.2)) / 0.4; if (k > 0 && k < 1) { fk = k; ff = f; } }
  c.fl(fk, ff[1], ff[2]);
  c.ov.update(t, null, KAM2D);
}

boot({ DUR, build, frame });
