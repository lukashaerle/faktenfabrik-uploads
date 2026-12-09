// EPISODE (STIL FLACH, Vorproduktion für 12.12.2026 20:00) – Mach den Test #16: Merk-Test (Gedächtnisspanne, 7 ± 2).
// Quellen: G. A. Miller, „The magical number seven, plus or minus two“, Psychological Review 63(2), 1956 – Kurzzeitgedächtnis fasst
//          rund 7 ± 2 Einheiten; Chunking (Gruppen bilden) erhöht, was man behält. N. Cowan, „The magical number 4 in short-term
//          memory“, Behavioral and Brain Sciences 24(1), 2001 – eher rund 4 „Chunks“.
// TEST (muss echt sein): Die 9 Ziffern stehen genau im stillen Testfenster (ab „Los!“ 3 s) groß auf den Kacheln, vorher „?“.
// PLAN (eine Handlung pro Absatz, Bewegung startet auf dem Wort):
//  1 Hook    · Schneenacht, Geschenk-Tresor mit 9 Kacheln „?“; Schnee fällt, Kamera fährt heran. Hook-Text oben.
//  2 Anlauf  · „neun“: Kacheln leuchten der Reihe nach auf; „Sekunden“: Kamera fährt auf die Kacheln, Zeitleiste kündigt sich an.
//  3 Test    · „Präg“: Kacheln pulsieren; „Los!“: Kacheln klappen auf die Ziffern, 3-2-1 mit Zeitleiste (Sprechpause).
//  4 Weg     · „Weg!“: Kacheln klappen zu „?“, Schneegestöber explodiert aus dem Tresor (Wow); „Kopf“: Fragezeichen steigen auf.
//  5 7 ± 2   · Orange: 9 Plätze, Zähler füllt bis 7; „plus/minus“: Klammer 5–9; „zwei“: Stempel 7 ± 2.
//  6 Miller  · Violett: Fachblatt fliegt ein, große 7 wird eingekreist; „siebzig“: Jahreszähler 1956 → 2026.
//  7 Vier    · Grün: 9 Ziffern-Kügelchen schweben, „vier“: sie fallen in 4 Päckchen, Päckchen schließen sich.
//  8 Trick   · Türkis: 9 Kacheln ordnen sich in 3 Dreierblöcke, Schleifenband wickelt jeden Block (Päckchen).
//  9 Bitte   · Marken-Blau: Tresor, Kacheln 5–9 für die Kommentare.
// 10 Ende    · Fabrik-Abspann, „Also“ → zurück ins Startbild (Loop).
import { boot } from '../stil3d/core/boot.js';
import { Overlay } from '../stil3d/core/overlay.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { clamp, lerp, pr, sstep, eo3, eio, back, mulberry32 } from '../stil3d/core/util.js';
import { S, F, buehne2d, KAM2D, anker2d, flut, schnee, tannen, huegel } from '../flach/flach.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);

// ---------- Zeitplan
const tB = absatz(2) - 0.06, tC = absatz(3) - 0.06, tD = absatz(4) - 0.06, tE = absatz(5) - 0.05, tF = absatz(6) - 0.05, tG = absatz(7) - 0.05;
const tH = absatz(8) - 0.05, tI = absatz(9) - 0.05, tJ = absatz(10) - 0.05, tA2 = wt('Also') - 0.05;
const tNeun = wt('neun'), tSek = wt('Sekunden'), tPraeg = wt('Präg'), tMitzu = wt('mitzuschreiben'), tT0 = wt('Los', 0, { end: true }) + 0.02, tT1 = tT0 + 3.0;
const tWeg = wt('Weg'), tWie = wt('Wie'), tKopf = wt('Kopf'), tSieben = wt('sieben', 1), tPlus = wt('plus'), tZwei = wt('zwei');
const tMiller = wt('Miller'), tSiebzig = wt('siebzig'), tEher = wt('eher'), tVier = wt('vier'), tPaeck = wt('Päckchen');
const tTrick = wt('Trick'), tDrei = wt('Dreierblöcke'), tTel = wt('Telefonnummer'), tKom = wt('Kommentare'), tZiff3 = wt('Ziffern', 2), tFab = wt('Fabrik');
const szene = (t) => (t < tB ? 'A' : t < tC ? 'B' : t < tD ? 'C' : t < tE ? 'D' : t < tF ? 'E' : t < tG ? 'M' : t < tH ? 'P' : t < tI ? 'K' : t < tJ ? 'I' : t < tA2 ? 'J' : 'A');
const welt = (s) => (s === 'A' || s === 'B' || s === 'C' || s === 'D' ? 'T' : s);
const FLUTEN = [[tE, '#c2410c', F.gelb], [tF, '#3a1a6a', F.gelb], [tG, '#14532d', '#ffffff'], [tH, '#0f5a5a', F.gelb], [tI, F.marke, F.gelb], [tJ, F.gelb, F.tinte], [tA2, '#0b1830', F.gelb]];

// Schnitte (neue Einstellung)
const C_A1 = 1.2, C_T2 = tT0 + 1.6;
window.__ffSchnitte = [C_A1, tB, tSek - 0.1, tC, tMitzu - 0.1, tT0 - 0.02, C_T2, tD, tWie - 0.1, tE, tPlus - 0.1, tF, tMiller - 0.1, tG, tEher - 0.1,
  tH, tDrei - 0.1, tTel - 0.1, tI, tKom - 0.1, tZiff3 - 0.1, tJ, tFab - 0.2, tA2];

// ---------- Töne
const SOUNDS = [], ton = (t, art, g = 0.6) => SOUNDS.push([+t.toFixed(3), art, g]);
ton(0.2, 'pop', 0.4); ton(C_A1, 'swipe', 0.3);
for (let i = 0; i < 9; i += 2) ton(tNeun + i * 0.07, 'tick', 0.35);
ton(tSek, 'swipe', 0.4); ton(tPraeg, 'pop', 0.45);
ton(tT0, 'hit', 0.4); [0, 1, 2].forEach((i) => ton(tT0 + i, 'tick', 0.7)); ton(tT1, 'ding', 0.55);
ton(tWeg - 0.15, 'whoosh', 0.6); ton(tWeg, 'hit', 0.45); ton(tKopf, 'pop', 0.5);
FLUTEN.forEach(([t]) => ton(t - 0.12, 'whoosh', 0.55));
for (let i = 0; i < 7; i++) ton(tE + 0.25 + i * ((tSieben - tE - 0.1) / 7), 'tick', 0.4);
ton(tPlus, 'swipe', 0.5); ton(tZwei - 0.2, 'whoosh', 0.5); ton(tZwei, 'thud', 0.9); ton(tZwei + 0.15, 'ding', 0.4);
ton(tF + 0.2, 'swipe', 0.5); ton(tMiller, 'pop', 0.5); ton(tSiebzig, 'tick', 0.5);
ton(tG + 0.3, 'pop', 0.4); ton(tVier, 'pop', 0.55); ton(tPaeck, 'ding', 0.5);
ton(tTrick, 'pop', 0.5); ton(tDrei, 'swipe', 0.55); ton(tDrei + 0.6, 'pop', 0.5); ton(tTel, 'ding', 0.5);
ton(tI + 0.3, 'pop', 0.5); ton(tKom, 'pop', 0.5); ton(tZiff3, 'pop', 0.5); ton(tJ + 0.34, 'pop', 0.5);

const CSS = `
.wahl .l { font: 600 30px/34px "FF Plex Mono"; letter-spacing: 5px; color: rgba(245,242,233,.9); text-shadow: 0 2px 10px rgba(0,0,0,.6); }
.wahl .row { margin-top: 18px; display: flex; justify-content: center; gap: 16px; }
.wahl b { display: block; width: 118px; height: 128px; border-radius: 22px; font: 900 84px/128px "FF Inter Display"; box-shadow: 0 8px 0 rgba(0,0,0,.35); background: var(--yel); color: var(--ink); text-align: center; }
.uhr .l { font: 600 30px/34px "FF Plex Mono"; letter-spacing: 5px; color: rgba(245,242,233,.9); text-shadow: 0 2px 10px rgba(0,0,0,.6); }
.uhr .v { font: 900 150px/150px "FF Inter Display"; color: var(--yel); text-shadow: 0 6px 26px rgba(0,0,0,.6); }
.ro .l, .ro .z { text-shadow: 0 2px 10px rgba(0,0,0,.6); }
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
const schirm = (c, x, y) => [(x - c.cx) * c.z + 540, (y - c.cy) * c.z + 960];

// ---------- Kachel mit Ziffer (Klapp-Animation: k = 0 → „?“, k = 1 → Ziffer; dazwischen klappt sie über die Mitte)
const ZIFFERN = ['4', '8', '1', '7', '3', '9', '2', '6', '5'];
const KW = 120, KH = 140;
function kachel(p, z) {
  const g = S('g', {}, p), inner = S('g', {}, g);
  S('rect', { x: -KW / 2, y: -KH / 2 + 8, width: KW, height: KH, rx: 18, fill: '#000', opacity: 0.35 }, inner);
  const bg = S('rect', { x: -KW / 2, y: -KH / 2, width: KW, height: KH, rx: 18, fill: F.papier }, inner);
  S('rect', { x: -KW / 2, y: -1.5, width: KW, height: 3, fill: '#000', opacity: 0.12 }, inner);
  const glow = S('rect', { x: -KW / 2 - 10, y: -KH / 2 - 10, width: KW + 20, height: KH + 20, rx: 26, fill: 'none', stroke: F.gelb, 'stroke-width': 7 }, g);
  const fq = S('text', { y: 36, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 104, fill: '#9aa3b2' }, inner, '?');
  const fz = S('text', { y: 38, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 112, fill: F.tinte }, inner, z);
  return { g, inner, bg, glow, set(x, y, k, s = 1, leucht = 0) {
    tr(g, x, y, s, 0); const sy = Math.abs(Math.cos(Math.PI * clamp(k)));
    inner.setAttribute('transform', `scale(1,${Math.max(0.02, sy).toFixed(4)})`);
    const z1 = k >= 0.5; op(fz, z1 ? 1 : 0); op(fq, z1 ? 0 : 1);
    bg.setAttribute('fill', z1 ? F.gelb : F.papier); op(glow, leucht); } };
}
// Positionen 5 + 4 (Tresor) und 3 × 3 (Dreierblöcke)
const P54 = ZIFFERN.map((_, i) => (i < 5 ? [540 + (i - 2) * (KW + 16), 760] : [540 + (i - 6.5) * (KW + 16), 920]));
const P33 = ZIFFERN.map((_, i) => [540 + ((i % 3) - 1) * (KW + 12), 700 + Math.floor(i / 3) * 210]);

// Geschenk-Tresor (Welt-Koordinaten, Kacheln liegen im Fenster x 180–900, y 670–1000)
function tresor(p, { farbe = '#c8322a', dunkel = '#8e1f1c', band = '#e9b949', band2 = '#b98a1f' } = {}) {
  const g = S('g', {}, p);
  S('ellipse', { cx: 540, cy: 1312, rx: 470, ry: 26, fill: '#000', opacity: 0.35 }, g);
  S('rect', { x: 150, y: 620, width: 780, height: 690, rx: 26, fill: farbe }, g);
  S('rect', { x: 150, y: 1180, width: 780, height: 130, rx: 26, fill: dunkel }, g);
  S('rect', { x: 510, y: 1010, width: 60, height: 300, fill: band }, g); S('rect', { x: 552, y: 1010, width: 18, height: 300, fill: band2 }, g);
  S('rect', { x: 150, y: 1090, width: 780, height: 56, fill: band }, g); S('rect', { x: 150, y: 1132, width: 780, height: 14, fill: band2 }, g);
  S('rect', { x: 182, y: 662, width: 716, height: 346, rx: 22, fill: '#121722' }, g);
  S('rect', { x: 182, y: 662, width: 716, height: 20, rx: 10, fill: '#ffffff', opacity: 0.06 }, g);
  const schl = S('g', {}, g);
  S('path', { d: 'M 540 618 C 470 540 380 560 420 610 Z', fill: band }, schl); S('path', { d: 'M 540 618 C 610 540 700 560 660 610 Z', fill: band }, schl);
  S('circle', { cx: 540, cy: 612, r: 22, fill: band2 }, schl);
  const led = S('circle', { cx: 860, cy: 1048, r: 14, fill: '#ff4b33' }, g);
  return { g, schl, led };
}
function glitzer(p, { n = 22, seed = 4, farben = [F.gelb, '#ffffff', '#ffe9a8'] } = {}) {
  const r = mulberry32(seed), g = S('g', {}, p), P = [];
  for (let i = 0; i < n; i++) P.push({ c: S('path', { d: 'M 0 -10 L 2.5 -2.5 L 10 0 L 2.5 2.5 L 0 10 L -2.5 2.5 L -10 0 L -2.5 -2.5 Z', fill: farben[i % farben.length] }, g), a: (i / n) * Math.PI * 2 + r() * 0.3, v: 180 + r() * 260, s: 1 + r() * 1.6, sp: r() * 400 });
  return { g, update(t, t0, x, y, s = 1, d = 1.1) {
    const k = (t - t0) / d; if (k <= 0 || k >= 1) { g.style.display = 'none'; return; } g.style.display = '';
    for (const q of P) { const e = eo3(k); tr(q.c, x + Math.cos(q.a) * q.v * e * s, y + Math.sin(q.a) * q.v * e * s + 80 * k * k * s, q.s * (1 - k * 0.7) * s, q.sp * k); q.c.setAttribute('opacity', (1 - k * k).toFixed(3)); } } };
}
// Schneegestöber-Explosion (Wow beim „Weg!“)
function gestoeber(p, { n = 120, seed = 21 } = {}) {
  const r = mulberry32(seed), g = S('g', {}, p), P = [];
  for (let i = 0; i < n; i++) P.push({ c: S('circle', { r: (3 + r() * 9).toFixed(1), fill: '#ffffff', opacity: 0.9 }, g), x: 200 + r() * 680, y: 680 + r() * 320, a: r() * 6.283, v: 260 + r() * 900, d: 0.9 + r() * 0.8 });
  return { g, update(t, t0) { const u = t - t0; if (u <= 0 || u > 1.8) { g.style.display = 'none'; return; } g.style.display = '';
    for (const q of P) { const k = clamp(u / q.d), e = eo3(k); q.c.setAttribute('cx', (q.x + Math.cos(q.a) * q.v * e).toFixed(1)); q.c.setAttribute('cy', (q.y + Math.sin(q.a) * q.v * e * 0.8 + 260 * k * k).toFixed(1)); q.c.setAttribute('opacity', (0.95 * (1 - k)).toFixed(3)); } } };
}
function paeckchen(p, farbe, band) {
  const g = S('g', {}, p), deckel = S('g', {}, g);
  S('ellipse', { cx: 0, cy: 92, rx: 96, ry: 12, fill: '#000', opacity: 0.3 }, g);
  S('rect', { x: -80, y: -40, width: 160, height: 130, rx: 10, fill: farbe }, g);
  S('rect', { x: -12, y: -40, width: 24, height: 130, fill: band }, g);
  S('rect', { x: -90, y: -70, width: 180, height: 40, rx: 8, fill: farbe }, deckel);
  S('rect', { x: -90, y: -40, width: 180, height: 10, fill: '#000', opacity: 0.18 }, deckel);
  S('rect', { x: -12, y: -70, width: 24, height: 40, fill: band }, deckel);
  S('path', { d: 'M 0 -70 C -40 -120 -80 -100 -50 -72 Z M 0 -70 C 40 -120 80 -100 50 -72 Z', fill: band }, deckel);
  return { g, deckel };
}
function fabrik(svg) {
  const g = S('g', {}, svg); g.style.display = 'none';
  S('rect', { width: 1080, height: 1920, fill: F.marke }, g); S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, g);
  S('rect', { y: 1215, width: 1080, height: 705, fill: '#123f7c' }, g);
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
  S('rect', { x: -30, y: 1150, width: 1140, height: 30, rx: 15, fill: '#07162e' }, g);
  const RO = []; for (let i = 0; i < 13; i++) { const r = S('g', {}, g); S('circle', { r: 16, fill: '#0b2247' }, r); S('rect', { x: -1.5, y: -12, width: 3, height: 24, fill: '#2a5ea8' }, r); RO.push(r); }
  return { g, update(t) { const u = t - tJ;
    for (let i = 0; i < 12; i++) { const ph = (u * 0.42 + i / 12) % 1, q = i % 2; RR[i].setAttribute('cx', ((q ? 799 : 700) + Math.sin(ph * 5 + i) * 18 + ph * 46).toFixed(1)); RR[i].setAttribute('cy', ((q ? 800 : 740) - ph * 150).toFixed(1)); RR[i].setAttribute('r', (14 + ph * 34).toFixed(1)); RR[i].setAttribute('opacity', (Math.min(1, ph * 6) * (1 - ph) * 0.9).toFixed(3)); }
    KS.forEach((k, i) => k.setAttribute('transform', `translate(${(mod(i * 240 + u * 250 + 60, 1440) - 180).toFixed(1)},1150)`));
    RO.forEach((r, i) => r.setAttribute('transform', `translate(${45 + i * 90},1199) rotate(${((u * 250 * 57.3) / 16).toFixed(1)})`)); } };
}

// ---------- Kameras (cx, cy, z)
const KT = kam([[-3, 540, 900, 1.08], [C_A1, 540, 880, 1.02], [tB, 540, 960, 0.86], [tSek - 0.1, 540, 840, 1.08], [tC, 540, 860, 1.0], [tMitzu - 0.1, 540, 845, 1.12],
  [tT0 - 0.02, 540, 845, 1.1], [C_T2, 540, 845, 1.12], [tD, 540, 900, 0.95], [tWie - 0.1, 540, 950, 0.84]]);
const KE = kam([[tE, 540, 1000, 1.0], [tPlus - 0.1, 540, 1020, 1.08]]);
const KM = kam([[tF, 540, 1000, 1.0], [tMiller - 0.1, 560, 980, 1.1]]);
const KP = kam([[tG, 540, 1000, 1.0], [tEher - 0.1, 540, 1040, 1.08]]);
const KK = kam([[tH, 540, 960, 1.0], [tDrei - 0.1, 540, 920, 1.05], [tTel - 0.1, 540, 940, 0.98]]);
const KI = kam([[tI, 540, 960, 0.9], [tKom - 0.1, 540, 900, 0.98], [tZiff3 - 0.1, 540, 920, 0.94]]);

async function build() {
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const { svg, defs } = buehne2d({});
  const Z = {};
  const neueWelt = (id, bg) => { const root = S('g', {}, svg); S('rect', { width: 1080, height: 1920, fill: bg }, root); const w = S('g', {}, root); Z[id] = { root, w }; return Z[id]; };

  // ===== T – Schneenacht mit Geschenk-Tresor (Szenen A–D)
  const T = neueWelt('T', '#0b1830');
  const tw = T.w;
  S('rect', { x: -900, y: -800, width: 2900, height: 3600, fill: grad(defs, 'hT', [[0, '#0a1430'], [0.55, '#1b2f5c'], [1, '#2b4778']]) }, tw);
  const mond = S('circle', { cx: 150, cy: 600, r: 46, fill: '#fff4cf', opacity: 0.9 }, tw); S('circle', { cx: 150, cy: 600, r: 100, fill: '#fff4cf', opacity: 0.08 }, tw);
  const sterne = S('g', {}, tw), ST = []; { const r = mulberry32(5); for (let i = 0; i < 40; i++) ST.push({ c: S('circle', { cx: -300 + r() * 1700, cy: 120 + r() * 520, r: 1.5 + r() * 2.5, fill: '#fff' }, sterne), ph: r() * 6.3 }); }
  huegel(tw, { x0: -900, x1: 2000, y: 1250, seed: 3, farbe: '#20365f' });
  tannen(tw, { x0: -900, x1: 2000, y: 1270, seed: 8, farbe: '#123047', kappe: '#dfe9f2', abstand: [40, 110], hoehe: [90, 200] });
  S('rect', { x: -900, y: 1290, width: 2900, height: 1400, fill: '#dfe9f2' }, tw); S('rect', { x: -900, y: 1290, width: 2900, height: 18, fill: '#ffffff' }, tw);
  const TR = tresor(tw);
  const K = ZIFFERN.map((z) => kachel(tw, z));
  const gs = gestoeber(tw), glT = glitzer(tw, { seed: 9 });
  const fragen = S('g', {}, tw), FQ = []; for (let i = 0; i < 5; i++) { const q = S('text', { 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 90, fill: F.gelb }, fragen, '?'); FQ.push(q); }
  const sn = schnee(tw, { n: 90, x0: -300, y0: 0, w: 1700, h: 1500, seed: 4, r: [2, 6] });

  // ===== E – 7 ± 2 (orange)
  const E = neueWelt('E', grad(defs, 'hE', [[0, '#3a1204'], [1, '#c2410c']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, E.w);
  const PL = []; for (let i = 0; i < 9; i++) { const x = 540 + (i - 4) * 98, g = S('g', { transform: `translate(${x},1040)` }, E.w);
    S('circle', { r: 40, fill: '#000', opacity: 0.3 }, g); const f = S('circle', { r: 40, fill: F.gelb }, g); S('circle', { r: 40, fill: 'none', stroke: '#ffd9b0', 'stroke-width': 4, opacity: 0.6 }, g);
    S('text', { y: 14, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 40, fill: '#ffd9b0', opacity: 0.55 }, g, String(i + 1)); PL.push({ g, f, x }); }
  const klammer = S('path', { d: '', stroke: F.gelb, 'stroke-width': 10, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, E.w);
  const glE = glitzer(E.w, { seed: 12 });

  // ===== M – Miller 1956 (violett)
  const M = neueWelt('M', grad(defs, 'hM', [[0, '#120828'], [1, '#3a1a6a']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, M.w);
  const blatt = S('g', {}, M.w);
  S('rect', { x: -250, y: -330, width: 500, height: 660, rx: 10, fill: '#000', opacity: 0.35, transform: 'translate(14,18)' }, blatt);
  S('rect', { x: -250, y: -330, width: 500, height: 660, rx: 10, fill: F.papier }, blatt);
  S('rect', { x: -200, y: -280, width: 400, height: 26, rx: 4, fill: '#3a3f4a' }, blatt);
  for (let i = 0; i < 12; i++) S('rect', { x: -200, y: -210 + i * 30, width: i % 4 === 3 ? 240 : 400, height: 12, rx: 6, fill: '#c9c4b5' }, blatt);
  S('text', { x: 0, y: 270, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 190, fill: F.tinte }, blatt, '7');
  const kreis = S('ellipse', { cx: 0, cy: 205, rx: 110, ry: 120, fill: 'none', stroke: '#ff4b33', 'stroke-width': 12, 'stroke-dasharray': '760', 'stroke-dashoffset': '760', 'stroke-linecap': 'round' }, blatt);

  // ===== P – vier Päckchen (grün)
  const P = neueWelt('P', grad(defs, 'hP', [[0, '#04170c'], [1, '#14532d']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, P.w);
  S('rect', { x: -600, y: 1180, width: 2300, height: 900, fill: '#0b2b18' }, P.w); S('rect', { x: -600, y: 1180, width: 2300, height: 14, fill: '#1f6b3d' }, P.w);
  const PFARB = [['#c8322a', '#e9b949'], ['#3b7be0', '#ffffff'], ['#e9b949', '#c8322a'], ['#a855f7', '#ffd33d']];
  const PK = PFARB.map(([a, b]) => paeckchen(P.w, a, b));
  const KUG = []; { const r = mulberry32(17); for (let i = 0; i < 9; i++) { const g = S('g', {}, P.w); S('circle', { r: 34, fill: F.gelb }, g);
    S('text', { y: 14, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 42, fill: F.tinte }, g, ZIFFERN[i]); KUG.push({ g, x: 180 + r() * 720, y: 650 + r() * 300, ph: r() * 6.3 }); } }
  const snP = schnee(P.w, { n: 40, x0: 0, y0: 400, w: 1080, h: 900, seed: 8, r: [2, 4] });

  // ===== K – Dreierblöcke (türkis)
  const Kw = neueWelt('K', grad(defs, 'hK', [[0, '#062222'], [1, '#0f5a5a']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, Kw.w);
  const handy = S('g', {}, Kw.w); S('rect', { x: -190, y: -360, width: 380, height: 720, rx: 50, fill: '#1b2230' }, handy); S('rect', { x: -170, y: -320, width: 340, height: 620, rx: 30, fill: '#0d3b3b' }, handy);
  S('rect', { x: -40, y: -345, width: 80, height: 10, rx: 5, fill: '#3a4456' }, handy);
  const baender = [0, 1, 2].map((i) => { const g = S('g', {}, Kw.w); const y = P33[i * 3][1];
    S('rect', { x: 540 - 230, y: y - 92, width: 460, height: 184, rx: 26, fill: ['#c8322a', '#3b7be0', '#a855f7'][i], opacity: 0.9 }, g);
    S('rect', { x: 540 - 230, y: y - 8, width: 460, height: 16, fill: F.gelb }, g); return g; });
  const KK2 = ZIFFERN.map((z) => kachel(Kw.w, z));
  const glK = glitzer(Kw.w, { seed: 23 });

  // ===== I – Bitte (Marken-Blau)
  const I = neueWelt('I', F.marke);
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, I.w);
  const blur = S('filter', { id: 'weich', x: -0.2, y: -0.2, width: 1.4, height: 1.4 }, defs); S('feGaussianBlur', { stdDeviation: 16 }, blur);
  S('rect', { x: -200, y: 1240, width: 1500, height: 700, fill: '#000', opacity: 0.4, filter: 'url(#weich)' }, I.w);
  tresor(I.w, { farbe: '#e9b949', dunkel: '#b98a1f', band: '#c8322a', band2: '#8e1f1c' });
  const KI2 = ZIFFERN.map((z) => kachel(I.w, z));
  const snI = schnee(I.w, { n: 40, x0: 0, y0: 0, w: 1080, h: 1500, seed: 11, r: [2, 4] });

  const fab = fabrik(svg), fl = flut(svg);

  // ---------- Text (HTML)
  const ov = new Overlay(DATA, { chip: 'Mach den Test', folge: 16 });
  const hook = 'NUR <span class="y">7 ZAHLEN?</span>';
  ov.block({ html: hook, top: 335, tIn: -1, tOut: tB - 0.1 });
  ov.block({ html: hook, top: 335, tIn: tA2 + 0.2, tOut: 99 });
  ov.block({ cls: 'hl s', top: 335, tIn: tB + 0.15, tOut: tC - 0.1, html: '<span class="y">9 ZIFFERN</span><br>3 SEKUNDEN' });
  ov.block({ cls: 'hl s', top: 335, tIn: tC + 0.15, tOut: tT0 - 0.1, html: 'EINPRÄGEN –<br><span class="y">OHNE ZETTEL</span>' });
  const bT = ov.block({ cls: 'uhr', top: 335, tIn: tT0, tOut: tT1 + 0.15, html: '<div class="l">MERK DIR ALLE 9!</div><div class="v n">3</div><div class="bar"><i></i></div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tWeg + 0.1, tOut: tE - 0.1, html: 'WIE VIELE<br><span class="y">NOCH IM KOPF?</span>' });
  const bE = ov.block({ cls: 'uhr', top: 335, tIn: tE + 0.15, tOut: tZwei - 0.12, html: '<div class="l">DIE MEISTEN SCHAFFEN</div><div class="v n">0</div>' });
  const stE = ov.stamp({ text: '7 ± 2', kind: 'gelb', top: 420, tIn: tZwei, tOut: tF - 0.1, rot: -5 }); stE.el.style.fontSize = '96px'; stE.el.style.lineHeight = '96px';
  ov.block({ cls: 'ro', top: 345, tIn: tF + 0.15, tOut: tSiebzig - 0.1, html: '<div class="l">PSYCHOLOGE</div><div class="v" style="font-size:112px;line-height:124px">G. A. MILLER</div><div class="z">PSYCHOLOGICAL REVIEW</div>' });
  const bJ = ov.block({ cls: 'uhr', top: 335, tIn: tSiebzig, tOut: tG - 0.1, html: '<div class="l">SCHON SEIT</div><div class="v n">1956</div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tG + 0.15, tOut: tVier - 0.1, html: 'NEUERE<br><span class="y">FORSCHUNG</span>' });
  ov.block({ cls: 'ro', top: 345, tIn: tVier, tOut: tH - 0.1, html: '<div class="l">EHER NUR</div><div class="v" style="font-size:118px;line-height:130px">4 PÄCKCHEN</div><div class="z">COWAN · 2001</div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tH + 0.15, tOut: tTel - 0.1, html: 'DER <span class="y">TRICK:</span><br>DREIERBLÖCKE' });
  ov.block({ cls: 'hl s', top: 335, tIn: tTel, tOut: tI - 0.1, html: 'WIE EINE<br><span class="y">TELEFONNUMMER</span>' });
  const bI = ov.block({ cls: 'wahl', top: 345, tIn: tI + 0.1, tOut: tJ - 0.08, html: '<div class="l">CREW, WIE VIELE ZIFFERN?</div><div class="row"><b>5</b><b>6</b><b>7</b><b>8</b><b>9</b></div>' });
  ov.block({ top: 335, tIn: tJ + 0.2, tOut: tA2 - 0.1, html: 'MEHR <span class="y">FAKTEN</span>' });
  ov.block({ cls: 'hl xs', top: 478, tIn: tJ + 0.34, tOut: tA2 - 0.1, html: 'FRISCH AUS DER FABRIK' });
  const TX = { n: bT.el.querySelector('.n'), bar: bT.el.querySelector('.bar i'), nE: bE.el.querySelector('.n'), nJ: bJ.el.querySelector('.n'), kI: [...bI.el.querySelectorAll('b')] };

  return { Z, mond, ST, TR, K, gs, glT, fragen, FQ, sn, PL, klammer, glE, blatt, kreis, PK, KUG, snP, baender, KK2, handy, glK, KI2, snI,
    fab, fl, ov, TX, sounds: SOUNDS };
}

function frame(t, c) {
  const sz = szene(t), w = welt(sz), tau = t >= tA2 ? t - DUR : t;
  for (const k in c.Z) c.Z[k].root.style.display = k === w ? '' : 'none';
  c.fab.g.style.display = sz === 'J' ? '' : 'none';

  if (w === 'T') { const KC = KT(tau); setzK(c.Z.T.w, KC); const u = tau + 40;
    c.sn.update(u); c.ST.forEach((s) => s.c.setAttribute('opacity', (0.4 + 0.5 * (0.5 + 0.5 * Math.sin(u * 1.7 + s.ph))).toFixed(3)));
    const zu = t >= tWeg ? eio(pr(t, tWeg, 0.25)) : 0;
    c.K.forEach((k, i) => { const [x, y] = P54[i];
      let auf = sz === 'C' || sz === 'D' ? clamp((t - tT0 - i * 0.02) / 0.22) : 0; auf = Math.max(0, auf - zu);
      const an = sz === 'B' ? eo3(pr(t, tNeun + i * 0.07, 0.25)) * (1 - pr(t, tSek, 0.4)) : 0;
      const pu = sz === 'C' && t < tT0 ? puls(t, tPraeg + i * 0.05, 0.4) : 0;
      const sh = sz === 'D' ? 6 * Math.sin((t - tWeg) * 40) * (1 - pr(t, tWeg, 0.5)) : 0;
      k.set(x + sh, y, auf, 1 + 0.08 * pu, Math.max(an, 0.8 * pu)); });
    op(c.TR.led, 1); c.TR.led.setAttribute('fill', sz === 'C' && t >= tT0 && t < tT1 ? '#2fc27b' : '#ff4b33');
    tr(c.TR.schl, 0, -6 * puls(t, tWeg, 0.4), 1, 0);
    c.gs.update(t, tWeg);
    c.glT.update(t, tT0, 540, 840, 1.0, 0.9);
    if (sz === 'D' && t >= tKopf - 0.1) { c.fragen.style.display = ''; c.FQ.forEach((q, i) => { const k = pr(t, tKopf - 0.1 + i * 0.1, 1.2), x = 260 + i * 140;
      q.setAttribute('x', x); q.setAttribute('y', (640 - 120 * eo3(k)).toFixed(1)); q.setAttribute('opacity', (Math.sin(Math.PI * k)).toFixed(3)); }); }
    else c.fragen.style.display = 'none'; }

  if (sz === 'E') { setzK(c.Z.E.w, KE(t));
    const n = Math.min(7, Math.floor(clamp((t - tE - 0.25) / (tSieben - tE - 0.1)) * 7 + (t >= tSieben ? 1 : 0)));
    c.PL.forEach((p, i) => { const an = i < n; op(p.f, an ? 1 : 0); const bo = an ? puls(t, tE + 0.25 + i * ((tSieben - tE - 0.1) / 7), 0.3) : 0; tr(p.g, p.x, 1040, 1 + 0.18 * bo, 0); });
    c.TX.nE.textContent = String(n);
    const kk = eio(pr(t, tPlus, 0.6)), x0 = c.PL[4].x - 52, x1 = lerp(x0, c.PL[8].x + 52, kk);
    c.klammer.setAttribute('d', `M ${x0} 950 L ${x0} 925 L ${x1.toFixed(1)} 925 L ${x1.toFixed(1)} 950`); op(c.klammer, kk > 0.01 ? 1 : 0);
    c.glE.update(t, tZwei + 0.05, 540, 1040, 1.1); }

  if (sz === 'M') { setzK(c.Z.M.w, KM(t));
    const ein = eio(pr(t, tF + 0.1, 0.6)); tr(c.blatt, lerp(1300, 540, ein), lerp(1200, 1060, ein) + 6 * Math.sin(t * 1.3), 1, lerp(25, -4, ein) + 1.2 * Math.sin(t * 0.9));
    c.kreis.setAttribute('stroke-dashoffset', (760 * (1 - eio(pr(t, tMiller + 0.1, 0.6)))).toFixed(1));
    const j = Math.round(lerp(1956, 2026, eio(pr(t, tSiebzig + 0.25, 1.0)))); c.TX.nJ.textContent = String(j); }

  if (sz === 'P') { setzK(c.Z.P.w, KP(t)); c.snP.update(t);
    c.PK.forEach((p, i) => { const x = 540 + (i - 1.5) * 225, k = eo3(pr(t, tVier - 0.05 + i * 0.08, 0.45)), y = lerp(-300, 1090, k);
      tr(p.g, x, y + (k >= 1 ? 6 * puls(t, tVier + 0.4 + i * 0.08, 0.3) : 0), 1, 0); op(p.g, k > 0 ? 1 : 0);
      const zu = eio(pr(t, tPaeck + i * 0.06, 0.35)); tr(p.deckel, 0, lerp(-90, 0, zu), 1, lerp(-18, 0, zu)); });
    c.KUG.forEach((q, i) => { const pk = Math.floor(i / 2.25), tx = 540 + (Math.min(3, pk) - 1.5) * 225, ty = 1060;
      const f = eio(pr(t, tVier + 0.3 + i * 0.03, 0.5)), x = lerp(q.x + 20 * Math.sin(t * 1.2 + q.ph), tx, f), y = lerp(q.y + 18 * Math.cos(t * 1.4 + q.ph), ty, f);
      tr(q.g, x, y, 1 - 0.6 * f, 0); op(q.g, 1 - pr(t, tPaeck, 0.25)); }); }

  if (sz === 'K') { setzK(c.Z.K.w, KK(t));
    const m = eio(pr(t, tDrei, 0.6));
    c.KK2.forEach((k, i) => { const [ax, ay] = P54[i], [bx, by] = P33[i]; k.set(lerp(ax, bx, m), lerp(ay, by, m), 1, 1, 0); });
    c.baender.forEach((b, i) => { const k = eo3(pr(t, tDrei + 0.45 + i * 0.12, 0.35)); b.setAttribute('transform', `translate(540,${P33[i * 3][1]}) scale(${k.toFixed(3)},1) translate(-540,${-P33[i * 3][1]})`); op(b, k > 0.01 ? 1 : 0); });
    const hk = eo3(pr(t, tTel - 0.1, 0.5)); tr(c.handy, 540, 910, 0.85 + 0.15 * hk, 0); op(c.handy, hk);
    c.glK.update(t, tTel, 540, 910, 1.0); }

  if (sz === 'I') { setzK(c.Z.I.w, KI(t)); c.snI.update(t);
    c.KI2.forEach((k, i) => { const [x, y] = P54[i]; k.set(x, y, 0, 1, 0.5 + 0.5 * Math.sin(t * 3 + i)); });
    c.TX.kI.forEach((b, i) => { const p = puls(t, tKom + 0.1 + i * 0.12, 0.35) + puls(t, tZiff3 + i * 0.1, 0.35); b.style.transform = `scale(${(1 + 0.1 * p).toFixed(4)})`; }); }

  if (sz === 'J') c.fab.update(t);

  const rest = clamp(tT1 - t, 0, 3); c.TX.n.textContent = String(Math.max(1, Math.ceil(rest - 1e-6)));
  c.TX.bar.style.transform = `scaleX(${(rest / 3).toFixed(4)})`;

  let fk = 0, ff = FLUTEN[0]; for (const f of FLUTEN) { const k = (t - (f[0] - 0.2)) / 0.4; if (k > 0 && k < 1) { fk = k; ff = f; } }
  c.fl(fk, ff[1], ff[2]);
  c.ov.update(t, null, KAM2D);
}

boot({ DUR, build, frame });
