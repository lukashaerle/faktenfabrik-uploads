// EPISODE (STIL FLACH, Nachtlauf 16.12.2026 17:30) – Mythos oder Fakt? #21: „Eine Kanne heißes Wasser rettet deine Eisscheibe.“ → MYTHOS (Auflösung erst am Ende).
// Quellen: ADAC „Eiskratzen und Co.“ (heißes Wasser „auf keinen Fall“, starke Temperaturwechsel → Spannungsrisse; lauwarmes/kaltes Wasser friert wieder fest);
//          ZDFheute 10.01.2026 mit ADAC-Experte Fabian Fährmann (ideal etwa 40 °C, in Gummi-Wärmflasche oder Plastikbeutel, Bahn für Bahn);
//          AUTO BILD (Trick kursiert in sozialen Medien).
// PLAN (eine Handlung pro Absatz, Bewegung startet auf dem Wort):
//  1 Hook      · Morgenrot, Nahaufnahme Windschutzscheibe voller Eis; Kessel kippt, Wasserstrahl trifft, Dampf, Eis schmilzt. „rettet“ → Fahrt auf die Stelle.
//  2 Frage     · Türkis: Auto steckt in einem Eisblock, Kessel schwebt darüber; Kacheln MYTHOS? / FAKT?.
//  3 Frost     · Straße im Morgenrot, Schnee, verschneites Auto → „spät“: Uhrzeiger rasen → „Kratzer fehlt“: nur noch gestrichelter Umriss im Lichtkegel.
//  4 Dafür     · Kessel gießt auf Eiswürfel, er schrumpft, Pfütze wächst → „Netz“: Handy mit Herzen und Daumen.
//  5 Dagegen   · Glas im Querschnitt: innen eiskalt (Flocken) → „Hitzeschock“: von außen Hitzefront, Pfeile ziehen gegeneinander.
//  6 Wasser    · Rinnsale laufen die Scheibe hinab → „festfrieren“: erstarren zu Eiszapfen.
//  7 Bitte     · Marken-Blau: Kessel + Kacheln pulsen.
//  8 Urteil    · Stempel MYTHOS; „ADAC warnt“: Warndreieck; „reißen“: Risse schießen durch die Scheibe, Splitter (Wow).
//  9 Besser    · Wärmflasche füllt sich, Thermometer steigt auf 40 °C → „drüberstreichen“: Bahn für Bahn wird die Scheibe frei.
// 10 Ende      · Fabrik-Abspann, „Also“ → zurück ins Startbild (Loop).
import { boot } from '../stil3d/core/boot.js';
import { Overlay } from '../stil3d/core/overlay.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { clamp, lerp, pr, sstep, eo3, eio, back, mulberry32 } from '../stil3d/core/util.js';
import { S, F, buehne2d, KAM2D, anker2d, flut, schnee, auto, tannen, huegel } from '../flach/flach.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);

// ---------- Zeitplan
const tB = absatz(2) - 0.05, tC = absatz(3) - 0.06, tD = absatz(4) - 0.06, tE = absatz(5) - 0.05, tF = absatz(6) - 0.05, tG = absatz(7) - 0.05;
const tH = absatz(8) - 0.04, tI = absatz(9) - 0.05, tJ = absatz(10) - 0.05, tA2 = wt('Also') - 0.05;
const tRett = wt('rettet'), tWas = wt('Was'), tDu = wt('du', 1), tKratz = wt('Kratzer'), tFehlt = wt('fehlt');
const tHeiss = wt('Heißes', 1), tSchm = wt('schmilzt'), tNetz = wt('Das'), tFeiert = wt('feiert');
const tEisk = wt('eiskalt'), tDann = wt('dann'), tHitz = wt('Hitzeschock'), tLaeuft = wt('Läuft'), tFest = wt('festfrieren');
const tKomm = wt('Kommentare'), tMy2 = wt('Mythos', 1), tFakt2 = wt('Fakt', 1), tAnt = wt('Antwort'), tMy3 = wt('Mythos', 2);
const tAdac = wt('ADAC'), tWarnt = wt('warnt'), tDeine = wt('Deine', 1), tReis = wt('reißen'), t40 = wt('40'), tFla = wt('Wärmflasche'), tDamit = wt('damit'), tDrueb = wt('drüberstreichen');
const szene = (t) => (t < tB ? 'A' : t < tC ? 'B' : t < tD ? 'C' : t < tE ? 'D' : t < tF ? 'E' : t < tG ? 'F' : t < tH ? 'G' : t < tI ? 'H' : t < tJ ? 'I' : t < tA2 ? 'J' : 'A');
const FLUTEN = [[tB, '#1d6b74', F.gelb], [tC, '#c2597a', F.gelb], [tD, '#c2591f', F.gelb], [tE, '#3a1f6b', F.gelb], [tF, '#0b3a5a', '#ffffff'],
  [tG, F.marke, F.gelb], [tH, '#7a1420', F.gelb], [tI, '#14604a', F.gelb], [tJ, F.gelb, F.tinte], [tA2, '#6a3a78', F.gelb]];
const C_A = tRett - 0.05, C_B = tWas - 0.05, C_C1 = tDu - 0.05, C_C2 = tKratz - 0.12, C_D1 = tSchm - 0.06, C_D2 = tNetz - 0.06;
const C_E1 = tEisk - 0.06, C_E2 = tHitz - 0.12, C_F1 = tLaeuft - 0.06, C_F2 = tFest - 0.1, C_G = tMy2 - 0.05;
const C_H0 = tMy3 - 0.2, C_H1 = tAdac - 0.2, C_H2 = tDeine - 0.06, C_H3 = tReis - 0.06, C_I1 = tFla - 0.1, C_I2 = tDamit - 0.08;
window.__ffSchnitte = [C_A, tB, C_B, tC, C_C1, C_C2, tD, C_D1, C_D2, tE, C_E1, C_E2, tF, C_F1, C_F2, tG, C_G, tH, C_H0, C_H1, C_H2, C_H3, tI, C_I1, C_I2, tJ, tA2];

// ---------- Töne
const SOUNDS = [], ton = (t, art, g = 0.6) => SOUNDS.push([+t.toFixed(3), art, g]);
ton(0.12, 'swipe', 0.35); ton(0.75, 'pop', 0.3); ton(C_A, 'whoosh', 0.4);
FLUTEN.forEach(([t]) => ton(t - 0.12, 'whoosh', 0.55));
ton(tB + 0.2, 'pop', 0.5); ton(tB + 0.35, 'pop', 0.5); ton(C_B, 'swipe', 0.35);
for (let i = 0; i < 9; i++) ton(C_C1 + 0.05 + i * 0.12, 'tick', 0.45); ton(C_C2, 'swipe', 0.4); ton(tFehlt, 'hit', 0.35);
ton(tHeiss, 'swipe', 0.35); ton(tSchm, 'pop', 0.45); ton(C_D2, 'swipe', 0.4); for (let i = 0; i < 6; i++) ton(tFeiert + i * 0.12, 'pop', 0.32);
ton(tEisk, 'ding', 0.4); ton(tHitz - 0.1, 'whoosh', 0.5); ton(tHitz + 0.05, 'hit', 0.6);
ton(tLaeuft, 'swipe', 0.4); for (let i = 0; i < 6; i++) ton(tFest + i * 0.09, 'tick', 0.45); ton(tFest + 0.55, 'ding', 0.45);
ton(tG + 0.3, 'pop', 0.5); ton(tMy2, 'pop', 0.55); ton(tFakt2, 'pop', 0.55);
ton(tAnt, 'tick', 0.4); ton(tMy3 - 0.2, 'whoosh', 0.55); ton(tMy3 + 0.1, 'thud', 0.9);
ton(tAdac, 'pop', 0.45); ton(tWarnt, 'hit', 0.35); ton(tDeine, 'swipe', 0.35); ton(tReis - 0.03, 'hit', 0.85); for (let i = 0; i < 5; i++) ton(tReis + 0.06 + i * 0.07, 'tick', 0.5);
ton(tI + 0.2, 'pop', 0.45); for (let i = 0; i < 6; i++) ton(t40 + i * 0.1, 'tick', 0.4); ton(t40 + 0.65, 'ding', 0.5); ton(tFla, 'pop', 0.45);
for (let i = 0; i < 3; i++) ton(tDamit + 0.05 + i * 0.4, 'swipe', 0.45);
ton(tJ + 0.34, 'pop', 0.5);

const CSS = `
.wahl .l { font: 600 30px/34px "FF Plex Mono"; letter-spacing: 5px; color: rgba(245,242,233,.9); text-shadow: 0 2px 10px rgba(0,0,0,.6); }
.wahl .row { margin-top: 18px; display: flex; justify-content: center; gap: 34px; }
.wahl b { display: block; padding: 0 34px; height: 128px; border-radius: 22px; font: 900 84px/128px "FF Inter Display"; box-shadow: 0 8px 0 rgba(0,0,0,.35); }
.wahl b.m { background: var(--red); color: #fff; } .wahl b.f { background: var(--green); color: var(--ink); }
.zahl .n { font: 900 170px/170px "FF Inter Display"; color: #ffd33d; text-shadow: 0 6px 24px rgba(0,0,0,.55); }
.zahl .u { font: 600 32px/40px "FF Plex Mono"; letter-spacing: 5px; color: rgba(245,242,233,.92); text-shadow: 0 2px 10px rgba(0,0,0,.6); }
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
    c.z *= 1 + 0.012 * Math.sin(t * 0.7);
    return c; };
}
const setzK = (g, c) => g.setAttribute('transform', `translate(${(540 - c.cx * c.z).toFixed(2)},${(960 - c.cy * c.z).toFixed(2)}) scale(${c.z.toFixed(5)})`);
const schirm = (c, x, y) => [(x - c.cx) * c.z + 540, (y - c.cy) * c.z + 960];

// Eis auf einer Scheibe: Form d, Rahmen [x, y, w, h]. Loch (Kreis), Bahnen (frei gekratzt), Deckkraft.
function eis(p, defs, id, d, [bx, by, bw, bh], seed) {
  const cl = S('clipPath', { id: 'ec-' + id }, defs); S('path', { d }, cl);
  const m = S('mask', { id: 'em-' + id, maskUnits: 'userSpaceOnUse', x: bx - 20, y: by - 20, width: bw + 40, height: bh + 40 }, defs);
  S('rect', { x: bx - 20, y: by - 20, width: bw + 40, height: bh + 40, fill: '#fff' }, m);
  const loch = S('circle', { cx: 0, cy: 0, r: 0, fill: '#000' }, m);
  const striche = S('g', { stroke: '#000', 'stroke-linecap': 'round', fill: 'none' }, m);
  const g = S('g', { 'clip-path': `url(#ec-${id})` }, p), fr = S('g', { mask: `url(#em-${id})` }, g);
  S('rect', { x: bx, y: by, width: bw, height: bh, fill: grad(defs, 'eg-' + id, [[0, '#eef6fc'], [0.6, '#cfe2f1'], [1, '#b7d2e8']]), opacity: 0.96 }, fr);
  const r = mulberry32(seed), kr = S('g', { stroke: '#ffffff', 'stroke-linecap': 'round', fill: 'none' }, fr);
  const n = Math.max(2, Math.round((bw * bh) / 2600)), sk = Math.min(1, Math.sqrt(Math.min(bw, bh) / 200));
  for (let i = 0; i < n; i++) { const x = bx + r() * bw, y = by + r() * bh, L = (10 + r() * 34) * sk, k = 5 + Math.floor(r() * 2), a0 = r() * 6.28; let dd = '';
    for (let j = 0; j < k; j++) { const a = a0 + (j * 6.283) / k, ex = x + Math.cos(a) * L, ey = y + Math.sin(a) * L, mx = x + Math.cos(a) * L * 0.55, my = y + Math.sin(a) * L * 0.55;
      dd += `M${x.toFixed(1)} ${y.toFixed(1)}L${ex.toFixed(1)} ${ey.toFixed(1)}`;
      for (const s of [-0.7, 0.7]) dd += `M${mx.toFixed(1)} ${my.toFixed(1)}L${(mx + Math.cos(a + s) * L * 0.3).toFixed(1)} ${(my + Math.sin(a + s) * L * 0.3).toFixed(1)}`; }
    S('path', { d: dd, 'stroke-width': ((1 + r() * 1.6) * sk).toFixed(1), opacity: (0.35 + r() * 0.5).toFixed(2) }, kr); }
  for (let i = 0; i < n * 2; i++) S('circle', { cx: (bx + r() * bw).toFixed(1), cy: (by + r() * bh).toFixed(1), r: ((0.8 + r() * 2.2) * sk).toFixed(1), fill: '#ffffff', opacity: (0.3 + r() * 0.5).toFixed(2) }, fr);
  S('path', { d: `M${bx + bw * 0.62} ${by} L${bx + bw * 0.74} ${by} L${bx + bw * 0.42} ${by + bh} L${bx + bw * 0.3} ${by + bh} Z`, fill: '#ffffff', opacity: 0.1 }, g);
  const B = [], FL = [];
  return { g,
    fleck(x, y) { const c = S('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: 0, fill: '#000' }, m); FL.push(c); return c; },
    loch(cx, cy, rr) { loch.setAttribute('cx', cx.toFixed(1)); loch.setAttribute('cy', cy.toFixed(1)); loch.setAttribute('r', Math.max(0, rr).toFixed(1)); },
    bahn(x1, y1, x2, y2, w) { const l = Math.hypot(x2 - x1, y2 - y1); const e = S('path', { d: `M${x1} ${y1} L${x2} ${y2}`, 'stroke-width': w, 'stroke-dasharray': `${l} ${l + 10}`, 'stroke-dashoffset': l }, striche); B.push({ e, l }); return B.length - 1; },
    setBahn(i, k) { const b = B[i]; b.e.setAttribute('stroke-dashoffset', (b.l * (1 - clamp(k))).toFixed(1)); b.e.style.display = k <= 0.001 ? 'none' : ''; },
    deck(o) { g.setAttribute('opacity', clamp(o).toFixed(3)); g.style.display = o <= 0.002 ? 'none' : ''; } };
}

// Funken. update(t, t0, x, y, s, d)
function funken(p, { n = 14, seed = 4, farben = [F.gelb, '#ffffff', '#ff9a2e'] } = {}) {
  const r = mulberry32(seed), g = S('g', {}, p), P = [];
  for (let i = 0; i < n; i++) P.push({ c: S('circle', { fill: farben[i % farben.length] }, g), a: (i / n) * Math.PI * 2 + r() * 0.3, v: 120 + r() * 160, rr: 4 + r() * 6 });
  return { g, update(t, t0, x, y, s = 1, d = 0.7) {
    const k = (t - t0) / d; if (k <= 0 || k >= 1) { g.style.display = 'none'; return; } g.style.display = '';
    for (const q of P) { const e = eo3(k); q.c.setAttribute('cx', (x + Math.cos(q.a) * q.v * e * s).toFixed(1)); q.c.setAttribute('cy', (y + Math.sin(q.a) * q.v * e * s + 60 * k * k * s).toFixed(1));
      q.c.setAttribute('r', (q.rr * (1 - k) * s).toFixed(1)); q.c.setAttribute('opacity', (1 - k).toFixed(3)); } } };
}
// Abspann-Fabrik (wie im Vorbild)
function fabrik(svg) {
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
  return { g, update(t) { const u = t - tJ;
    for (let i = 0; i < 12; i++) { const ph = (u * 0.42 + i / 12) % 1, q = i % 2; R[i].setAttribute('cx', ((q ? 799 : 700) + Math.sin(ph * 5 + i) * 18 + ph * 46).toFixed(1)); R[i].setAttribute('cy', ((q ? 800 : 740) - ph * 150).toFixed(1)); R[i].setAttribute('r', (14 + ph * 34).toFixed(1)); R[i].setAttribute('opacity', (Math.min(1, ph * 6) * (1 - ph) * 0.9).toFixed(3)); }
    KS.forEach((k, i) => k.setAttribute('transform', `translate(${(mod(i * 240 + u * 250 + 60, 1440) - 180).toFixed(1)},1150)`));
    RO.forEach((r, i) => r.setAttribute('transform', `translate(${45 + i * 90},1199) rotate(${((u * 250 * 57.3) / 16).toFixed(1)})`)); } };
}

// Teekessel (Emaille, gelb). Ursprung = Bauchmitte, Tülle zeigt nach links. spitze() = Tüllenspitze in Welt-Koordinaten.
function kessel(p, { farbe = '#ffb52e', dunkel = '#dd8a12', hell = '#ffd877' } = {}) {
  const g = S('g', {}, p);
  S('path', { d: 'M -118 -70 C -130 -250 130 -250 118 -70', fill: 'none', stroke: '#2a2f3d', 'stroke-width': 26, 'stroke-linecap': 'round' }, g);
  S('path', { d: 'M -62 -193 Q 0 -216 62 -193', fill: 'none', stroke: '#8c4a2a', 'stroke-width': 38, 'stroke-linecap': 'round' }, g);
  S('path', { d: 'M -120 50 C -190 40 -180 -60 -232 -92 L -196 -112 C -130 -84 -150 -30 -90 -40 Z', fill: dunkel }, g);
  S('ellipse', { cx: -214, cy: -102, rx: 24, ry: 9, fill: '#2a2f3d', transform: 'rotate(-28 -214 -102)' }, g);
  S('path', { d: 'M -100 -78 Q 0 -100 100 -78 C 190 -20 190 90 130 120 Q 0 140 -130 120 C -190 90 -190 -20 -100 -78 Z', fill: farbe }, g);
  S('path', { d: 'M 100 -78 C 190 -20 190 90 130 120 Q 60 131 0 132 C 110 90 130 -10 60 -86 Z', fill: dunkel, opacity: 0.55 }, g);
  S('path', { d: 'M -118 -40 C -158 0 -150 60 -128 84 C -126 40 -120 0 -90 -42 Z', fill: hell, opacity: 0.9 }, g);
  S('path', { d: 'M -98 -78 Q 0 -134 98 -78 Q 0 -56 -98 -78 Z', fill: dunkel }, g); S('circle', { cx: 0, cy: -118, r: 19, fill: '#2a2f3d' }, g);
  S('rect', { x: -132, y: 112, width: 264, height: 20, rx: 10, fill: '#2a2f3d' }, g);
  let L = [0, 0, 1, 0];
  return { g, set(x, y, s, r = 0) { L = [x, y, s, r]; tr(g, x, y, Math.max(0.001, s), r); },
    spitze() { const a = (L[3] * Math.PI) / 180, px = -222 * L[2], py = -98 * L[2]; return [L[0] + px * Math.cos(a) - py * Math.sin(a), L[1] + px * Math.sin(a) + py * Math.cos(a)]; } };
}
// Wasserstrahl von (x0,y0) nach (x1,y1), k = 0..1 (wie weit er schon ist). Glanzstreifen laufen mit.
function strahl(p, { farbe = '#8fd8ff', w = 40 } = {}) {
  const g = S('g', { fill: 'none', 'stroke-linecap': 'round' }, p), a = S('path', { stroke: farbe, 'stroke-width': w, opacity: 0.92, pathLength: 100 }, g);
  const b = S('path', { stroke: '#d9f4ff', 'stroke-width': w * 0.36, pathLength: 100 }, g), c = S('path', { stroke: '#ffffff', 'stroke-width': w * 0.16, pathLength: 100, opacity: 0.9 }, g);
  return (t, x0, y0, x1, y1, k) => { if (k <= 0.01) { g.style.display = 'none'; return; } g.style.display = '';
    const d = `M ${x0.toFixed(1)} ${y0.toFixed(1)} Q ${lerp(x0, x1, 0.8).toFixed(1)} ${(y0 + 0.16 * (y1 - y0)).toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`;
    for (const e of [a, b, c]) e.setAttribute('d', d);
    a.setAttribute('stroke-dasharray', `${(100 * k).toFixed(1)} 300`); b.setAttribute('stroke-dasharray', k < 1 ? `${(90 * k).toFixed(1)} 300` : '26 9'); b.setAttribute('stroke-dashoffset', (-mod(t * 190, 35)).toFixed(1));
    c.setAttribute('stroke-dasharray', k < 1 ? '0 300' : '10 22'); c.setAttribute('stroke-dashoffset', (-mod(t * 260, 32)).toFixed(1)); };
}
// Dampf: weiche Wolken, die aufsteigen. update(t, x, y, breite, staerke)
function dampf(p, { n = 16, seed = 6, farbe = '#ffffff', hoch = 420 } = {}) {
  const r = mulberry32(seed), g = S('g', {}, p), P = [];
  for (let i = 0; i < n; i++) P.push({ c: S('circle', { fill: farbe }, g), ph: i / n, dx: r() * 2 - 1, v: 0.34 + r() * 0.16, rr: 34 + r() * 40, w: r() * 6.3 });
  return (t, x, y, b, st) => { if (st <= 0.01) { g.style.display = 'none'; return; } g.style.display = '';
    for (const q of P) { const k = mod(t * q.v + q.ph, 1); q.c.setAttribute('cx', (x + q.dx * b * (0.5 + 0.8 * k) + 26 * Math.sin(t * 1.4 + q.w)).toFixed(1)); q.c.setAttribute('cy', (y - hoch * k).toFixed(1));
      q.c.setAttribute('r', (q.rr * (0.5 + 1.1 * k)).toFixed(1)); q.c.setAttribute('opacity', (0.3 * st * Math.min(1, k * 5) * (1 - k)).toFixed(3)); } };
}
// Tropfen-Spritzer an einer Stelle (dauerhaft, solange der Strahl läuft)
function spritzer(p, { n = 14, seed = 8, farbe = '#d9f4ff' } = {}) {
  const r = mulberry32(seed), g = S('g', {}, p), P = [];
  for (let i = 0; i < n; i++) P.push({ c: S('circle', { fill: farbe }, g), ph: r(), a: -Math.PI * (0.08 + 0.84 * r()), v: 90 + r() * 130, rr: 5 + r() * 8 });
  return (t, x, y, st, s = 1) => { if (st <= 0.01) { g.style.display = 'none'; return; } g.style.display = '';
    for (const q of P) { const k = mod(t * 1.7 + q.ph, 1); q.c.setAttribute('cx', (x + Math.cos(q.a) * q.v * k * s).toFixed(1)); q.c.setAttribute('cy', (y + (Math.sin(q.a) * q.v * k + 190 * k * k) * s).toFixed(1)); q.c.setAttribute('r', (q.rr * (1 - 0.7 * k) * s).toFixed(1)); q.c.setAttribute('opacity', (st * (1 - k)).toFixed(3)); } };
}
// Windschutzscheibe ganz nah (Autofront füllt das Bild). Eis-Ebene E, Risse riss(k).
const WS = 'M 206 668 Q 540 634 874 668 L 1004 1146 Q 540 1186 76 1146 Z';
function scheibe(p, defs, id, { farbe = '#19a7a0', dunkel = '#0d7874', hell = '#3fcfc4', seed = 5, vereist = true } = {}) {
  const g = S('g', {}, p);
  S('path', { d: 'M 150 676 Q 170 566 300 556 Q 540 530 780 556 Q 910 566 930 676 L 1090 1190 L -10 1190 Z', fill: farbe }, g);
  S('path', { d: 'M 196 620 Q 250 548 350 560 Q 440 532 540 548 Q 650 528 740 556 Q 850 552 890 622 Q 700 586 540 590 Q 380 586 196 620 Z', fill: '#f4f8fd' }, g);
  S('path', { d: 'M 182 650 Q 540 612 898 650 L 1030 1166 L 50 1166 Z', fill: dunkel }, g);
  S('path', { d: WS, fill: grad(defs, 'ws-' + id, [[0, '#2b4068'], [1, '#0d1426']]) }, g);
  const ic = S('clipPath', { id: 'wc-' + id }, defs); S('path', { d: WS }, ic);
  const ig = S('g', { 'clip-path': `url(#wc-${id})` }, g);
  for (const x of [250, 650]) { S('rect', { x, y: 800, width: 180, height: 330, rx: 56, fill: '#0a0f1d' }, ig); S('rect', { x: x + 45, y: 742, width: 90, height: 84, rx: 30, fill: '#0a0f1d' }, ig); }
  S('circle', { cx: 340, cy: 1200, r: 170, fill: 'none', stroke: '#05080f', 'stroke-width': 34 }, ig); S('rect', { x: 486, y: 650, width: 108, height: 44, rx: 18, fill: '#05080f' }, ig);
  S('path', { d: 'M 260 630 L 450 630 L 250 1180 L 60 1180 Z M 520 630 L 570 630 L 380 1180 L 330 1180 Z', fill: '#ffffff', opacity: 0.07 }, ig);
  const E = vereist ? eis(g, defs, id, WS, [70, 636, 940, 546], seed) : null;
  const oben = S('g', { 'clip-path': `url(#wc-${id})` }, g);      // Wasser, Risse (auf der Scheibe)
  S('path', { d: 'M -60 1160 Q 540 1206 1140 1160 L 1180 1560 L -100 1560 Z', fill: hell }, g); S('path', { d: 'M -60 1160 Q 540 1206 1140 1160 L 1144 1190 Q 540 1236 -64 1190 Z', fill: dunkel }, g);
  S('path', { d: 'M 230 1226 Q 540 1256 850 1226 L 900 1540 L 180 1540 Z', fill: '#ffffff', opacity: 0.1 }, g);
  S('rect', { x: -100, y: 1536, width: 1280, height: 420, fill: farbe }, g); S('rect', { x: 300, y: 1620, width: 480, height: 130, rx: 40, fill: '#10141f' }, g);
  for (const x of [90, 990]) { S('ellipse', { cx: x, cy: 1660, rx: 150, ry: 74, fill: '#fff3c4' }, g); S('ellipse', { cx: x - 20, cy: 1648, rx: 70, ry: 30, fill: '#fff' }, g); }
  S('path', { d: 'M 220 1172 L 560 1112 M 590 1176 L 900 1118', stroke: '#0b0e17', 'stroke-width': 13, 'stroke-linecap': 'round' }, g);
  return { g, E, oben };
}
// Risse: Strahlen + Ringstücke ab (cx, cy), k = 0..1
function risse(p, cx, cy, seed = 9) {
  const r = mulberry32(seed), g = S('g', { fill: 'none', 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, p), L = [];
  const N = 13, ast = [];
  for (let i = 0; i < N; i++) { const a0 = (i / N) * 6.283 + r() * 0.3; let x = cx, y = cy, a = a0, d = `M ${cx} ${cy}`; const pts = [[x, y]];
    for (let j = 0; j < 9; j++) { const l = 45 + r() * 70; a += (r() - 0.5) * 0.62; a = lerp(a, a0, 0.35); x += Math.cos(a) * l; y += Math.sin(a) * l; pts.push([x, y]); d += ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
      if (r() < 0.42) { const b = a + (r() < 0.5 ? -1 : 1) * (0.6 + r() * 0.5), m = 50 + r() * 110; L.push({ d: `M ${x.toFixed(1)} ${y.toFixed(1)} l ${(Math.cos(b) * m * 0.5).toFixed(1)} ${(Math.sin(b) * m * 0.5).toFixed(1)} l ${(Math.cos(b + 0.4) * m * 0.5).toFixed(1)} ${(Math.sin(b + 0.4) * m * 0.5).toFixed(1)}`, t0: 0.12 + j * 0.08, w: 3.5 }); } }
    L.push({ d, t0: 0, w: 7, lang: 1 }); ast.push(pts); }
  for (const ring of [1, 2, 4]) for (let i = 0; i < N; i++) { if (r() < 0.25) continue; const a = ast[i][ring], b = ast[(i + 1) % N][ring]; L.push({ d: `M ${a[0].toFixed(1)} ${a[1].toFixed(1)} L ${b[0].toFixed(1)} ${b[1].toFixed(1)}`, t0: 0.08 + ring * 0.09, w: 4 }); }
  const loch = S('circle', { cx, cy, r: 0, fill: '#ffffff', opacity: 0.9 }, g);
  for (const l of L) { l.s = S('path', { d: l.d, stroke: '#04070f', 'stroke-width': l.w + 5, opacity: 0.55, pathLength: 100, transform: 'translate(4,5)' }, g); l.e = S('path', { d: l.d, stroke: '#ffffff', 'stroke-width': l.w, pathLength: 100 }, g); }
  return (k) => { g.style.display = k <= 0 ? 'none' : ''; loch.setAttribute('r', (16 * Math.min(1, k * 6)).toFixed(1));
    for (const l of L) { const q = eo3(clamp((k - l.t0) / (l.lang ? 0.75 : 0.25))); for (const e of [l.e, l.s]) { e.style.display = q <= 0.001 ? 'none' : ''; e.setAttribute('stroke-dasharray', `${(100 * q).toFixed(1)} 300`); } } };
}
// Rinnsale unter einer Stelle
function rinnsale(p, x0, y0, n = 7, seed = 14) { const r = mulberry32(seed), L = []; for (let i = 0; i < n; i++) { const x = x0 + (i - (n - 1) / 2) * 22;
  L.push(S('path', { d: `M ${x} ${y0} q ${(r() * 30 - 18).toFixed(0)} 60 ${(r() * 20 - 16).toFixed(0)} 130 t ${(r() * 20 - 16).toFixed(0)} 150`, fill: 'none', stroke: '#a9e2ff', 'stroke-width': 11 + r() * 10, 'stroke-linecap': 'round', opacity: 0.75, pathLength: 100 }, p)); } return L; }
// Glassplitter, die nach vorn wegfliegen
function splitter(p, n = 26, seed = 21) {
  const r = mulberry32(seed), g = S('g', {}, p), P = [];
  for (let i = 0; i < n; i++) { const s = 16 + r() * 34; P.push({ e: S('path', { d: `M 0 ${-s} L ${(s * 0.8).toFixed(1)} ${(s * 0.5).toFixed(1)} L ${(-s * 0.6).toFixed(1)} ${(s * 0.7).toFixed(1)} Z`, fill: ['#ffffff', '#bfe3ff', '#8fc4ea'][i % 3] }, g), a: r() * 6.283, v: 260 + r() * 520, w: (r() - 0.5) * 900 }); }
  return (t, t0, x, y, d = 1.1) => { const k = (t - t0) / d; if (k <= 0 || k >= 1) { g.style.display = 'none'; return; } g.style.display = '';
    for (const q of P) { tr(q.e, x + Math.cos(q.a) * q.v * eo3(k), y + Math.sin(q.a) * q.v * eo3(k) + 420 * k * k, 1 + 0.5 * k, q.w * k); q.e.setAttribute('opacity', (Math.min(1, (1 - k) * 2.2)).toFixed(3)); } };
}
// Schneekristall (Linien)
function flocke(p, farbe = '#ffffff', w = 5) {
  const g = S('g', { stroke: farbe, 'stroke-width': w, 'stroke-linecap': 'round' }, p); let d = '';
  for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3, c = Math.cos(a), s = Math.sin(a); d += `M 0 0 L ${(50 * c).toFixed(1)} ${(50 * s).toFixed(1)} `;
    for (const q of [-0.7, 0.7]) d += `M ${(30 * c).toFixed(1)} ${(30 * s).toFixed(1)} L ${(30 * c + 17 * Math.cos(a + q)).toFixed(1)} ${(30 * s + 17 * Math.sin(a + q)).toFixed(1)} `; }
  S('path', { d, fill: 'none' }, g); return { g, set(x, y, s, r = 0, o = 1) { tr(g, x, y, Math.max(0.001, s), r); op(g, o); } };
}
// Eisblock (Quader, halbdurchsichtig), Ursprung = Mitte der Unterkante, Breite 2b, Höhe h
function eisblock(p, b, h, inhalt = null) {
  const g = S('g', {}, p), t = 70;
  S('path', { d: `M ${-b} 0 L ${-b} ${-h} L ${-b + t} ${-h - t} L ${b + t} ${-h - t} L ${b + t} ${-t} L ${b} 0 Z`, fill: '#9fd4f2', opacity: 0.35 }, g);
  if (inhalt) inhalt(g);
  S('rect', { x: -b, y: -h, width: 2 * b, height: h, rx: 16, fill: '#d8f0fd', opacity: 0.5 }, g);
  S('path', { d: `M ${-b} ${-h + 10} L ${-b + t} ${-h - t} L ${b + t} ${-h - t} L ${b} ${-h + 10} Z`, fill: '#ffffff', opacity: 0.75 }, g);
  S('path', { d: `M ${b - 4} ${-h + 10} L ${b + t} ${-h - t} L ${b + t} ${-t} L ${b - 4} 0 Z`, fill: '#7fbde4', opacity: 0.65 }, g);
  S('path', { d: `M ${-b + 36} ${-h + 46} L ${-b + 36} ${-h * 0.45} M ${-b + 64} ${-h + 46} L ${-b + 64} ${-h * 0.72}`, stroke: '#fff', 'stroke-width': 14, 'stroke-linecap': 'round', opacity: 0.85 }, g);
  return g;
}
// Wärmflasche (Gummi). Ursprung = Mitte. fuell(k) = Wasserstand
function waermflasche(p, defs, id) {
  const g = S('g', {}, p), K = 'M -70 -190 Q -150 -190 -160 -110 L -172 150 Q -172 220 -100 224 L 100 224 Q 172 220 172 150 L 160 -110 Q 150 -190 70 -190 Q 48 -196 46 -230 L -46 -230 Q -48 -196 -70 -190 Z';
  S('path', { d: K, fill: '#000', opacity: 0.22, transform: 'translate(12,16)' }, g);
  S('rect', { x: -40, y: -292, width: 80, height: 44, rx: 12, fill: '#2a2f3d' }, g); S('rect', { x: -60, y: -256, width: 120, height: 34, rx: 14, fill: '#b52d22' }, g);
  S('path', { d: K, fill: '#e8483a' }, g);
  const cl = S('clipPath', { id: 'wf-' + id }, defs); S('path', { d: K }, cl); const ig = S('g', { 'clip-path': `url(#wf-${id})` }, g);
  const w = S('path', { fill: '#ff9a5a' }, ig);
  for (let i = 0; i < 7; i++) S('rect', { x: -126 + i * 39, y: -130, width: 18, height: 300, rx: 9, fill: '#b52d22', opacity: 0.5 }, ig);
  S('path', { d: 'M -138 -100 L -148 130', stroke: '#ff9c8e', 'stroke-width': 13, 'stroke-linecap': 'round', opacity: 0.85 }, ig);
  return { g, set(x, y, s, r = 0, o = 1) { tr(g, x, y, Math.max(0.001, s), r); op(g, o); },
    fuell(t, k) { const y = lerp(250, -150, k); let d = `M -200 260 L -200 ${y.toFixed(1)}`; for (let i = 0; i <= 10; i++) d += ` L ${-200 + i * 40} ${(y + 9 * Math.sin(i * 0.9 + t * 5)).toFixed(1)}`; w.setAttribute('d', d + ' L 200 260 Z'); } };
}
// Thermometer (senkrecht). Ursprung = Kugel. set(x,y,s), stand(k, farbe)
function thermo(p, hoehe = 420) {
  const g = S('g', {}, p);
  S('rect', { x: -42, y: -hoehe - 30, width: 84, height: hoehe + 50, rx: 42, fill: '#f5f2e9' }, g); S('circle', { r: 72, fill: '#f5f2e9' }, g);
  S('rect', { x: -18, y: -hoehe, width: 36, height: hoehe, rx: 18, fill: '#cfd6de' }, g);
  const b = S('rect', { x: -18, width: 36, rx: 18 }, g), k1 = S('circle', { r: 50 }, g);
  for (let i = 0; i <= 5; i++) S('rect', { x: 46, y: -hoehe + 20 + i * (hoehe - 110) / 5, width: i % 5 ? 22 : 34, height: 7, rx: 3, fill: '#f5f2e9' }, g);
  return { g, set(x, y, s) { tr(g, x, y, Math.max(0.001, s), 0); }, stand(k, farbe) { const h = 40 + k * (hoehe - 50); b.setAttribute('y', (-h).toFixed(1)); b.setAttribute('height', h.toFixed(1)); b.setAttribute('fill', farbe); k1.setAttribute('fill', farbe); } };
}
function herz(p, farbe) { const g = S('g', {}, p); S('path', { d: 'M 0 34 C -60 -8 -40 -52 -12 -44 Q -3 -41 0 -28 Q 3 -41 12 -44 C 40 -52 60 -8 0 34 Z', fill: farbe }, g); return g; }
function daumen(p, farbe) { const g = S('g', {}, p); S('path', { d: 'M -14 36 L -14 -6 L 6 -44 Q 20 -44 18 -28 L 14 -8 L 38 -8 Q 46 -6 44 4 L 36 30 Q 34 36 26 36 Z', fill: farbe }, g); S('rect', { x: -38, y: -8, width: 18, height: 46, rx: 5, fill: farbe }, g); return g; }
function pfeil(p, farbe) { const g = S('g', {}, p); S('path', { d: 'M -60 -14 L 10 -14 L 10 -42 L 62 0 L 10 42 L 10 14 L -60 14 Z', fill: farbe, 'stroke-linejoin': 'round' }, g); return g; }
function warn(p) { const g = S('g', {}, p); S('path', { d: 'M 0 -92 L 92 70 L -92 70 Z', fill: F.gelb, stroke: F.gelb, 'stroke-width': 22, 'stroke-linejoin': 'round' }, g); S('rect', { x: -10, y: -44, width: 20, height: 70, rx: 10, fill: F.tinte }, g); S('circle', { cy: 47, r: 12, fill: F.tinte }, g); return g; }

// ---------- Kameras
const KA = kam([[-3, 540, 955, 1.0], [C_A, 480, 870, 1.28]]);
const KB = kam([[tB, 540, 1020, 1.0], [C_B, 555, 1000, 1.1]]);
const KC1 = kam([[tC, 540, 1010, 1.06]]), KC2 = kam([[C_C1, 540, 1000, 1.0]]), KC3 = kam([[C_C2 - 0.5, 540, 960, 0.9], [C_C2, 540, 1000, 1.06]]);
const KD = kam([[tD, 540, 985, 1.0], [C_D1, 520, 940, 1.12]]), KD2 = kam([[C_D2 - 0.4, 540, 960, 0.9], [C_D2, 540, 990, 1.06]]);
const KE = kam([[tE, 540, 1000, 0.94], [C_E1, 480, 965, 1.12], [C_E2, 560, 980, 1.02]]);
const KF = kam([[tF, 540, 930, 1.12], [C_F1, 540, 985, 1.0], [C_F2, 540, 990, 1.08]]);
const KG = kam([[tG, 540, 1010, 1.1], [C_G, 540, 1010, 0.98]]);
const KH = kam([[tH, 540, 938, 1.0], [C_H0, 540, 910, 1.12], [C_H1, 540, 938, 1.0], [C_H2, 510, 905, 1.14], [C_H3, 540, 935, 1.02]]);
const KI = kam([[tI, 540, 1000, 1.0], [C_I1, 490, 1000, 1.1]]), KI2 = kam([[C_I2 - 0.5, 540, 960, 0.9], [C_I2, 540, 938, 1.02]]);
const ZIEL = [390, 935];                                           // hier trifft der Strahl die Scheibe

async function build() {
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const { svg, defs } = buehne2d({});
  const Z = {};
  const welt = (id, bg, n = 1) => { const root = S('g', {}, svg); S('rect', { width: 1080, height: 1920, fill: bg }, root); S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, root); const w = S('g', {}, root); Z[id] = { root, w }; for (let i = 2; i <= n; i++) Z[id]['w' + i] = S('g', {}, root); return Z[id]; };
  const c = { Z };

  // A – Hook: Scheibe im Morgenrot
  const A = welt('A', grad(defs, 'hA', [[0, '#2a1f52'], [0.28, '#7a3f7c'], [0.5, '#ff8f6b'], [1, '#ffc27a']]));
  S('circle', { cx: 880, cy: 560, r: 120, fill: '#ffe2a0', opacity: 0.9 }, A.w); S('circle', { cx: 880, cy: 560, r: 190, fill: '#ffe2a0', opacity: 0.22 }, A.w);
  tannen(A.w, { x0: -200, x1: 1300, y: 760, farbe: '#4b2c5e', kappe: '#e9cfe0', abstand: [70, 150], hoehe: [150, 300], seed: 4 });
  c.scA = schnee(A.w, { n: 40, x0: -100, y0: 100, w: 1300, h: 700, seed: 5, r: [3, 6] });
  c.A = scheibe(A.w, defs, 'A', { seed: 5 });
  c.flA = []; { const r = mulberry32(12); for (let i = 0; i < 15; i++) { const y = i * 24; c.flA.push([c.A.E.fleck(ZIEL[0] + (r() - 0.5) * (40 + y * 0.35) - y * 0.1, ZIEL[1] + y), i, 42 + r() * 46]); } }
  c.rinA = rinnsale(c.A.oben, ZIEL[0], ZIEL[1] + 10);
  c.stA = strahl(A.w); c.spA = spritzer(A.w); c.daA = dampf(A.w, { n: 20 }); c.keA = kessel(A.w); c.daA2 = dampf(A.w, { n: 8, seed: 31, hoch: 260 });

  // B – Auto im Eisblock
  const B = welt('B', grad(defs, 'hB', [[0, '#0b2a33'], [1, '#1d6b74']]));
  c.riB = S('circle', { cx: 540, cy: 1000, r: 420, fill: '#7ff0e6', opacity: 0.08 }, B.w); S('ellipse', { cx: 560, cy: 1292, rx: 440, ry: 30, fill: '#000', opacity: 0.25 }, B.w);
  const bl = S('g', { transform: 'translate(510,1290)' }, B.w);
  eisblock(bl, 350, 330, (g) => { const h = S('g', { transform: 'translate(285,-70) scale(5)' }, g); const a = auto(h, { farbe: '#19a7a0', schatten: '#0d7874', licht: false }); a.set({ x: 0 }); });
  c.keB = kessel(B.w); c.trB = S('path', { fill: '#8fd8ff' }, B.w); c.daB = dampf(B.w, { n: 12, seed: 41, hoch: 240 });

  // C – Frostmorgen: Straße / Uhr / fehlender Kratzer
  const C = welt('C', grad(defs, 'hC', [[0, '#3a2560'], [0.45, '#c2597a'], [0.7, '#ffb07a'], [1, '#ffd9a0']]), 3);
  S('circle', { cx: 300, cy: 980, r: 150, fill: '#fff0c0' }, C.w); huegel(C.w, { x0: -300, x1: 1500, y: 1140, farbe: '#8a4a78', hoehe: [90, 200], breite: [400, 700] });
  tannen(C.w, { x0: -200, x1: 1300, y: 1140, farbe: '#4b2c5e', kappe: '#f3dfe8', abstand: [80, 170], hoehe: [160, 330], seed: 9 });
  S('rect', { x: -300, y: 1130, width: 1700, height: 1100, fill: '#f3e6ee' }, C.w); S('rect', { x: -300, y: 1300, width: 1700, height: 900, fill: '#5c4a78' }, C.w); S('rect', { x: -300, y: 1300, width: 1700, height: 14, fill: '#ffffff' }, C.w);
  const ca = S('g', { transform: 'translate(910,1300) scale(6.4)' }, C.w); auto(ca, { farbe: '#19a7a0', schatten: '#0d7874', glas: '#e6f3fb', licht: false }).set({ x: 0 });
  S('path', { d: 'M -80 -49 Q -80 -57 -70 -56 Q -58 -60 -48 -55 Q -40 -55 -39 -48 Q -60 -52 -80 -49 Z M -20 -30 Q -14 -36 -8 -32 L -3 -29 Q -12 -30 -20 -28 Z M -108 -30 Q -102 -36 -94 -31 Z', fill: '#ffffff' }, ca);
  c.scC = schnee(C.w, { n: 70, x0: -100, y0: 200, w: 1300, h: 1500, seed: 8, r: [4, 8] });
  S('rect', { x: -400, y: -400, width: 1900, height: 2800, fill: grad(defs, 'hC2', [[0, '#1c1240'], [1, '#5a2a6a']]) }, C.w2);
  const uhr = S('g', { transform: 'translate(540,960)' }, C.w2); S('circle', { r: 330, fill: '#2a1747' }, uhr); S('circle', { r: 305, fill: '#f5f2e9' }, uhr);
  for (let i = 0; i < 12; i++) S('rect', { x: -8, y: -282, width: 16, height: i % 3 ? 34 : 60, rx: 8, fill: F.tinte, transform: `rotate(${i * 30})` }, uhr);
  c.uSek = S('path', { d: 'M 0 0 L 0 -270 A 270 270 0 0 1 0 -270 Z', fill: F.rot, opacity: 0.35 }, uhr);
  c.uS = S('rect', { x: -13, y: -170, width: 26, height: 190, rx: 13, fill: F.tinte }, uhr); c.uM = S('rect', { x: -9, y: -252, width: 18, height: 280, rx: 9, fill: F.rot }, uhr); S('circle', { r: 24, fill: F.tinte }, uhr);
  S('rect', { x: -400, y: -400, width: 1900, height: 2800, fill: '#0f1226' }, C.w3);
  S('rect', { x: 170, y: 640, width: 740, height: 640, rx: 34, fill: '#232a48' }, C.w3); S('rect', { x: 200, y: 670, width: 680, height: 580, rx: 22, fill: '#161b33' }, C.w3);
  c.licht = S('circle', { r: 250, fill: '#ffe9a8', opacity: 0.18 }, C.w3); c.licht2 = S('circle', { r: 170, fill: '#ffe9a8', opacity: 0.16 }, C.w3);
  const kr = S('g', { transform: 'translate(540,960) rotate(28) scale(2.3)' }, C.w3); c.kr = kr;
  S('path', { d: 'M -62 -90 L 62 -90 L 44 -58 L 15 -58 L 15 92 Q 15 107 0 107 Q -15 107 -15 92 L -15 -58 L -44 -58 Z', fill: '#ffffff', 'fill-opacity': 0.06, stroke: F.gelb, 'stroke-width': 4, 'stroke-dasharray': '11 8', 'stroke-linejoin': 'round' }, kr);

  // D – Eiswürfel schmilzt / Handy
  const D = welt('D', grad(defs, 'hD', [[0, '#3a1406'], [1, '#c2591f']]), 2);
  S('rect', { x: -400, y: 1280, width: 1900, height: 1000, fill: '#7a3410' }, D.w); S('rect', { x: -400, y: 1280, width: 1900, height: 16, fill: '#e08a4a' }, D.w);
  c.pf = S('ellipse', { cx: 430, cy: 1290, rx: 0, ry: 0, fill: '#8fd8ff', opacity: 0.85 }, D.w); c.pf2 = S('ellipse', { cx: 400, cy: 1286, rx: 0, ry: 0, fill: '#d9f4ff', opacity: 0.8 }, D.w);
  c.wue = S('g', {}, D.w); eisblock(c.wue, 190, 360); c.stD = strahl(D.w, { w: 44 }); c.spD = spritzer(D.w, { seed: 18, n: 18 }); c.daD = dampf(D.w, { n: 22, seed: 17 }); c.keD = kessel(D.w);
  S('rect', { x: -400, y: -400, width: 1900, height: 2800, fill: grad(defs, 'hD2', [[0, '#3a0f3c'], [1, '#b8336a']]) }, D.w2);
  const ha = S('g', { transform: 'translate(540,960)' }, D.w2); c.ha = ha;
  S('rect', { x: -210, y: -360, width: 420, height: 740, rx: 56, fill: '#0f1226' }, ha); S('rect', { x: -186, y: -336, width: 372, height: 692, rx: 36, fill: grad(defs, 'hPh', [[0, '#1d6b74'], [1, '#0b2a33']]) }, ha);
  S('rect', { x: -56, y: -322, width: 112, height: 24, rx: 12, fill: '#0f1226' }, ha);
  const mini = S('g', { transform: 'translate(0,150) scale(0.62)' }, ha); eisblock(mini, 160, 190); c.stM = strahl(ha, { w: 20 }); c.keM = kessel(ha);
  S('rect', { x: -150, y: 260, width: 300, height: 12, rx: 6, fill: '#ffffff', opacity: 0.3 }, ha); c.bal = S('rect', { x: -150, y: 260, width: 10, height: 12, rx: 6, fill: F.gelb }, ha);
  c.HE = []; { const r = mulberry32(66); for (let i = 0; i < 22; i++) c.HE.push([i % 3 === 1 ? daumen(D.w2, F.gelb) : herz(D.w2, i % 2 ? '#ff4b6e' : '#ff8fa8'), r(), r(), 1.0 + r() * 1.1]); }

  // E – Glas im Querschnitt
  const E = welt('E', grad(defs, 'hE', [[0, '#1a0f33'], [1, '#3a1f6b']]));
  S('rect', { x: -500, y: -700, width: 970, height: 3600, fill: '#1c4f86', opacity: 0.55 }, E.w);
  c.hitz = S('rect', { x: 610, y: -700, width: 1000, height: 3600, fill: grad(defs, 'hHz', [[0, '#ff4b33', 0.95], [1, '#ff9a2e', 0.5]], false) }, E.w);
  c.wel = []; for (let i = 0; i < 5; i++) c.wel.push(S('path', { fill: 'none', stroke: '#ffd08a', 'stroke-width': 16, 'stroke-linecap': 'round' }, E.w));
  S('rect', { x: 470, y: 645, width: 140, height: 645, rx: 14, fill: '#cfeaf8' }, E.w); c.gk = S('rect', { x: 470, y: 645, width: 140, height: 645, rx: 14, fill: grad(defs, 'hGk', [[0, '#3aa0ff', 0.9], [1, '#3aa0ff', 0.1]], false) }, E.w);
  c.gh = S('rect', { x: 470, y: 645, width: 140, height: 645, rx: 14, fill: grad(defs, 'hGh', [[0, '#ff4b33', 0], [0.45, '#ff4b33', 0.15], [1, '#ff4b33', 1]], false) }, E.w);
  S('rect', { x: 484, y: 665, width: 14, height: 595, rx: 7, fill: '#fff', opacity: 0.7 }, E.w); S('rect', { x: 400, y: 1282, width: 280, height: 46, rx: 12, fill: '#0f1226' }, E.w); S('rect', { x: 400, y: 612, width: 280, height: 40, rx: 12, fill: '#0f1226' }, E.w);
  c.FE = [[300, 720], [180, 860], [340, 980], [200, 1130], [350, 1220], [120, 1000]].map(([x, y], i) => [flocke(E.w), x, y, i]);
  c.PF = []; for (let i = 0; i < 4; i++) { c.PF.push([pfeil(E.w, '#7fd0ff'), 0, 740 + i * 145]); c.PF.push([pfeil(E.w, '#fff3c4'), 1, 740 + i * 145]); }
  c.fuE = funken(E.w, { seed: 23, n: 18 });

  // F – Wasser läuft hinab und friert fest
  const Fz = welt('F', grad(defs, 'hF', [[0, '#04121f'], [1, '#0b3a5a']]));
  S('rect', { x: -300, y: -700, width: 1700, height: 1790, fill: '#164a70', opacity: 0.7 }, Fz.w); S('path', { d: 'M 420 -700 L 650 -700 L 60 1090 L -170 1090 Z M 740 -700 L 800 -700 L 210 1090 L 150 1090 Z', fill: '#fff', opacity: 0.06 }, Fz.w);
  c.RN = []; { const r = mulberry32(88); for (let i = 0; i < 11; i++) { const x = 70 + i * 94 + (r() - 0.5) * 30, w = 22 + r() * 26; const ya = 635 + r() * 90, hh = (1074 - ya) / 2, d = `M ${x.toFixed(0)} ${ya.toFixed(0)} q ${(r() * 60 - 30).toFixed(0)} ${(hh / 2).toFixed(0)} 0 ${hh.toFixed(0)} t 0 ${hh.toFixed(0)}`;
    const a = S('path', { d, fill: 'none', stroke: '#6cc7f5', 'stroke-width': w, 'stroke-linecap': 'round', pathLength: 100 }, Fz.w), b = S('path', { d, fill: 'none', stroke: '#eef8fe', 'stroke-width': w + 5, 'stroke-linecap': 'round', pathLength: 100 }, Fz.w);
    const z = S('path', { fill: i % 2 ? '#dff2fc' : '#c2e4f6' }, Fz.w), zh = S('path', { fill: '#ffffff', opacity: 0.7 }, Fz.w), tp = S('circle', { r: 11, fill: '#8fd8ff' }, Fz.w); c.RN.push({ a, b, z, zh, tp, x, w: w * 0.95, L: 110 + r() * 110, q: r() }); } }
  S('rect', { x: -300, y: 1070, width: 1700, height: 40, rx: 10, fill: '#0b0e17' }, Fz.w); S('rect', { x: -300, y: 1070, width: 1700, height: 10, fill: '#33405c' }, Fz.w);
  c.FF = [[200, 760], [470, 900], [760, 790], [900, 960], [330, 1000], [620, 1000]].map(([x, y]) => [flocke(Fz.w, '#4aa8e0', 8), x, y]);

  // G – Bitte
  const G = welt('G', F.marke); S('rect', { x: -600, y: 1290, width: 2300, height: 1100, fill: '#123f7c' }, G.w); S('ellipse', { cx: 540, cy: 1296, rx: 330, ry: 24, fill: '#000', opacity: 0.25 }, G.w);
  c.daG = dampf(G.w, { n: 14, seed: 51, hoch: 330 }); c.keG = kessel(G.w);

  // H – Urteil: Scheibe reißt
  const H = welt('H', grad(defs, 'hH', [[0, '#1a0408'], [1, '#7a1420']]));
  c.H = scheibe(H.w, defs, 'H', { seed: 15 }); c.flH = []; { const r = mulberry32(19); for (let i = 0; i < 24; i++) { const a = r() * 6.283, q = Math.sqrt(r()); const e = c.H.E.fleck(470 + Math.cos(a) * 190 * q, 900 + Math.sin(a) * 110 * q + (i > 12 ? 130 : 0)); e.setAttribute('r', (78 + r() * 52).toFixed(0)); } } rinnsale(c.H.oben, 470, 900, 9, 33); c.daH = dampf(c.H.oben, { n: 12, seed: 91, hoch: 260 });
  c.ri = risse(c.H.oben, 470, 890, 9); c.spH = splitter(H.w); c.fuH = funken(H.w, { seed: 13, n: 16 }); c.wa = warn(H.w); c.blitz = S('rect', { x: -400, y: -400, width: 1900, height: 2800, fill: '#fff' }, H.w);

  // I – Wärmflasche
  const I = welt('I', grad(defs, 'hI', [[0, '#06251f'], [1, '#14604a']]), 2);
  S('circle', { cx: 440, cy: 980, r: 360, fill: '#ffb46b', opacity: 0.12 }, I.w); c.daI = dampf(I.w, { n: 10, seed: 61, hoch: 110 }); c.wf = waermflasche(I.w, defs, 'a'); c.th = thermo(I.w);
  S('rect', { x: -400, y: -400, width: 1900, height: 2800, fill: grad(defs, 'hI2', [[0, '#2a1f52'], [0.35, '#ff8f6b'], [1, '#ffc27a']]) }, I.w2);
  c.I = scheibe(I.w2, defs, 'I', { seed: 25 }); c.bI = [[240, 620, 130, 1200], [470, 620, 430, 1200], [710, 620, 750, 1200], [900, 620, 1000, 1200]].map((b) => [c.I.E.bahn(...b, 340), b]); c.daI2 = dampf(I.w2, { n: 12, seed: 71, hoch: 240 }); c.wf2 = waermflasche(I.w2, defs, 'b');

  c.fab = fabrik(svg); c.fl = flut(svg);

  // ---------- Text (HTML)
  const ov = new Overlay(DATA, { chip: 'Mythos oder Fakt?', folge: 21 }); c.ov = ov;
  const hook = 'HEISSES WASSER<br>AUFS <span class="y">EIS?</span>';
  ov.block({ html: hook, cls: 'hl s', top: 335, tIn: -1, tOut: tB - 0.1 });
  ov.block({ html: hook, cls: 'hl s', top: 335, tIn: tA2 + 0.25, tOut: 99 });
  ov.block({ cls: 'wahl', top: 345, tIn: tB + 0.1, tOut: tC - 0.08, html: '<div class="l">WAS GLAUBST DU?</div><div class="row"><b class="m">MYTHOS?</b><b class="f">FAKT?</b></div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tC + 0.15, tOut: C_C1 - 0.1, html: '<span class="y">FROST</span>MORGEN' });
  ov.block({ cls: 'hl s', top: 335, tIn: C_C1 + 0.05, tOut: C_C2 - 0.12, html: 'DU BIST<br><span class="y">SPÄT DRAN</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: C_C2 + 0.08, tOut: tD - 0.1, html: 'WO IST DER<br><span class="y">KRATZER?</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tD + 0.15, tOut: C_D2 - 0.12, html: '<span class="y">DAFÜR</span><br>SPRICHT' });
  ov.block({ cls: 'hl s', top: 335, tIn: C_D2 + 0.08, tOut: tE - 0.1, html: 'VIRALER<br><span class="y">TRICK</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tE + 0.15, tOut: C_E1 - 0.12, html: '<span class="y">DAGEGEN</span><br>SPRICHT' });
  ov.block({ cls: 'hl s', top: 335, tIn: C_E1 + 0.05, tOut: C_E2 - 0.12, html: 'GLAS:<br><span class="y">EISKALT</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: C_E2 + 0.08, tOut: tF - 0.1, html: '<span class="y">HITZE</span>-<br>SCHOCK' });
  ov.block({ cls: 'hl s', top: 335, tIn: tF + 0.15, tOut: C_F2 - 0.12, html: 'WOHIN MIT<br>DEM <span class="y">WASSER?</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: C_F2 + 0.05, tOut: tG - 0.1, html: 'ES FRIERT<br><span class="y">WIEDER FEST</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tG + 0.2, tOut: C_G - 0.22, html: 'WAS TIPPT<br>IHR, <span class="y">CREW?</span>' });
  const bG = ov.block({ cls: 'wahl', top: 345, tIn: C_G + 0.02, tOut: tH - 0.08, html: '<div class="l">CREW, IN DIE KOMMENTARE:</div><div class="row"><b class="m">MYTHOS</b><b class="f">FAKT</b></div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tH + 0.15, tOut: tMy3 - 0.12, html: 'DIE <span class="y">ANTWORT</span>' });
  ov.stamp({ text: 'MYTHOS', kind: 'rot', top: 350, tIn: tMy3 + 0.1, tOut: C_H1 - 0.02 });
  ov.block({ cls: 'hl s', top: 335, tIn: C_H1 + 0.12, tOut: C_H2 - 0.12, html: 'DER ADAC<br><span class="y">WARNT</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: C_H2 + 0.05, tOut: tI - 0.1, html: 'SCHEIBE<br>KANN <span class="y">REISSEN</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tI + 0.12, tOut: t40 - 0.22, html: '<span class="y">BESSER</span>' });
  const bI = ov.block({ cls: 'zahl', top: 325, tIn: t40 - 0.05, tOut: C_I2 - 0.12, html: '<div class="u">WARMES WASSER</div><div class="n">0 °C</div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: C_I2 + 0.05, tOut: tJ - 0.1, html: 'BAHN<br>FÜR <span class="y">BAHN</span>' });
  ov.block({ top: 335, tIn: tJ + 0.2, tOut: tA2 - 0.1, html: 'MEHR <span class="y">FAKTEN</span>' });
  ov.block({ cls: 'hl xs', top: 478, tIn: tJ + 0.34, tOut: tA2 - 0.1, html: 'FRISCH AUS DER FABRIK' });
  c.T = { kG: [...bG.el.querySelectorAll('b')], n: bI.el.querySelector('.n') };

  const AN = c.AN = {}, an = (n) => (AN[n] = anker2d(-500, -500));
  ov.tag({ html: 'INNEN', cls: 'dark', anchor: an('innen'), off: [-150, 130], tIn: tE + 0.3, tOut: C_E2 - 0.1 });
  ov.tag({ html: 'HEISSES WASSER', cls: 'yel', anchor: an('aussen'), off: [60, 120], tIn: tHitz + 0.15, tOut: tF - 0.12 });
  c.sounds = SOUNDS;
  return c;
}

function frame(t, c) {
  const sz = szene(t), tau = t >= tA2 ? t - DUR : t;
  for (const k in c.Z) c.Z[k].root.style.display = k === sz ? '' : 'none';
  c.fab.g.style.display = sz === 'J' ? '' : 'none';
  const put = (n, K, x, y) => { const p = schirm(K, x, y); c.AN[n].x = p[0]; c.AN[n].y = p[1]; };
  const zeige = (w, an) => { w.style.display = an ? '' : 'none'; };

  if (sz === 'A') { const K = KA(tau), u = tau + 40; setzK(c.Z.A.w, K); c.scA.update(u);          // tau läuft am Ende negativ -> nahtloser Loop
    const ki = sstep(-1.15, -0.35, tau), ke = -8 - 27 * ki; c.keA.set(760 + 8 * Math.sin(u * 1.3), 770 + 8 * Math.sin(u * 1.1), 1.02, ke);
    const [sx, sy] = c.keA.spitze(), k = pr(tau, -0.4, 0.35), st = pr(tau, -0.1, 0.3); c.stA(u, sx, sy, ZIEL[0], ZIEL[1], k); c.spA(u, ZIEL[0], ZIEL[1], st); c.daA(u, ZIEL[0], ZIEL[1] + 90, 190, 0.35 + 0.95 * st); c.daA2(u, sx, sy - 10, 40, 0.7);
    c.flA.forEach(([e, i, r]) => e.setAttribute('r', (r * 1.25 * eo3(clamp((tau + 0.12 - i * 0.07) / 1.5)) * (1 + 0.16 * Math.max(0, tau))).toFixed(1)));
    c.rinA.forEach((e, i) => { const q = eo3(clamp((tau - 0.1 - i * 0.05) / 1.1)); e.style.display = q <= 0.005 ? 'none' : ''; e.setAttribute('stroke-dasharray', `${(100 * q).toFixed(1)} 300`); }); }
  if (sz === 'B') { const K = KB(t); setzK(c.Z.B.w, K); op(c.riB, 0.6 + 0.4 * Math.sin(t * 4));
    c.keB.set(690, 800 + 8 * Math.sin(t * 2), 0.62, -10 - 6 * Math.sin(t * 2.2)); const [sx, sy] = c.keB.spitze(); c.daB(t, sx, sy, 60, 1);
    const f = mod(t * 1.25, 1), y = lerp(sy, 890, f * f), r = 15 * Math.min(1, f * 5); c.trB.setAttribute('d', `M ${sx.toFixed(1)} ${(y - r * 1.9).toFixed(1)} q ${(r * 1.5).toFixed(1)} ${(r * 1.9).toFixed(1)} 0 ${(r * 2.9).toFixed(1)} q ${(-r * 1.5).toFixed(1)} ${(-r).toFixed(1)} 0 ${(-r * 2.9).toFixed(1)} Z`); }
  if (sz === 'C') { const s = t < C_C1 ? 1 : t < C_C2 ? 2 : 3, Z = c.Z.C; zeige(Z.w, s === 1); zeige(Z.w2, s === 2); zeige(Z.w3, s === 3);
    if (s === 1) { const K = KC1(t); K.cx += 40 * (t - tC); setzK(Z.w, K); c.scC.update(t); }
    if (s === 2) { setzK(Z.w2, KC2(t)); const k = eio(pr(t, C_C1 + 0.05, 1.15)), m = lerp(150, 354, k); c.uM.setAttribute('transform', `rotate(${m.toFixed(2)})`); c.uS.setAttribute('transform', `rotate(${(210 + m / 12).toFixed(2)})`);
      const a0 = (150 * Math.PI) / 180, a1 = (m * Math.PI) / 180; c.uSek.setAttribute('d', `M 0 0 L ${(262 * Math.sin(a0)).toFixed(1)} ${(-262 * Math.cos(a0)).toFixed(1)} A 262 262 0 ${m - 150 > 180 ? 1 : 0} 1 ${(262 * Math.sin(a1)).toFixed(1)} ${(-262 * Math.cos(a1)).toFixed(1)} Z`); }
    if (s === 3) { setzK(Z.w3, KC3(t)); const x = 540 + 190 * Math.sin((t - C_C2) * 3.4 + 1.6) * (1 - 0.8 * pr(t, tFehlt, 0.4)), y = 950 + 90 * Math.sin((t - C_C2) * 2.3); for (const l of [c.licht, c.licht2]) { l.setAttribute('cx', x.toFixed(1)); l.setAttribute('cy', y.toFixed(1)); }
      c.kr.setAttribute('transform', `translate(540,960) rotate(28) scale(${(2.3 * (1 + 0.07 * puls(t, tFehlt, 0.4))).toFixed(3)})`); op(c.kr, 0.45 + 0.55 * pr(t, tFehlt - 0.1, 0.2)); } }
  if (sz === 'D') { const Z = c.Z.D, s2 = t >= C_D2; zeige(Z.w, !s2); zeige(Z.w2, s2);
    if (!s2) { setzK(Z.w, KD(t)); const ki = sstep(0, 1, pr(t, tD + 0.25, 0.6)), m = eio(pr(t, tHeiss - 0.1, 2.3));
      c.keD.set(740, 790 + 6 * Math.sin(t * 2), 0.92, -8 - 27 * ki); const [sx, sy] = c.keD.spitze(), h = 430 * (1 - 0.86 * m), k = pr(t, tD + 0.7, 0.35), st = pr(t, tD + 1.0, 0.3);
      c.wue.setAttribute('transform', `translate(400,1288) scale(${(1 - 0.5 * m).toFixed(4)},${(1 - 0.86 * m).toFixed(4)})`);
      const ty = 1288 - h + 30; c.stD(t, sx, sy, 420, ty, k); c.spD(t, 420, ty, st, 1.2); c.daD(t, 420, ty + 60, 220, 0.3 + st);
      c.pf.setAttribute('rx', (60 + 420 * m).toFixed(1)); c.pf.setAttribute('ry', (6 + 34 * m).toFixed(1)); c.pf2.setAttribute('rx', (250 * m).toFixed(1)); c.pf2.setAttribute('ry', (13 * m).toFixed(1)); }
    else { setzK(Z.w2, KD2(t)); const e = back(clamp(pr(t, C_D2, 0.4))); c.ha.setAttribute('transform', `translate(540,${(960 + 300 * (1 - e)).toFixed(1)}) rotate(${(-4 + 3 * Math.sin(t * 1.5)).toFixed(2)})`);
      c.keM.set(80, -130, 0.5, -34 + 2 * Math.sin(t * 3)); const [sx, sy] = c.keM.spitze(); c.stM(t, sx, sy, -50, 10, 1); c.bal.setAttribute('width', (300 * pr(t, C_D2, tE - C_D2)).toFixed(1));
      c.HE.forEach(([h, a, b, s], i) => { const t0 = tFeiert - 0.35 + i * 0.05, k = mod((t - t0) * 0.55, 1), an = t > t0; const side = i % 2 ? 1 : -1; tr(h, 540 + side * (255 + 170 * a) + 24 * Math.sin(t * 3 + i), 1290 - 700 * k * (0.7 + 0.3 * b), s * Math.min(1, k * 7), 12 * Math.sin(t * 2 + i)); op(h, an ? Math.min(1, (1 - k) * 2.5) : 0); }); } }
  if (sz === 'E') { const K = KE(t); setzK(c.Z.E.w, K); const h = eo3(pr(t, tHitz - 0.1, 0.35)), kalt = pr(t, tEisk - 0.1, 0.4);
    op(c.hitz, 0.95 * h); op(c.gh, h); op(c.gk, 0.35 + 0.65 * kalt);
    c.FE.forEach(([f, x, y, i]) => f.set(x + 10 * Math.sin(t * 1.2 + i), y + 12 * Math.sin(t * 0.9 + i * 2), (0.75 + 0.5 * back(clamp(pr(t, tEisk - 0.1 + i * 0.05, 0.35)))) * 0.95, t * 18 + i * 20, (0.75 + 0.25 * kalt) * (1 - 0.55 * h)));
    c.wel.forEach((w, i) => { const q = mod((t - tHitz) * 1.1 + i / 5, 1), x = lerp(1120, 640, q); let d = `M ${x.toFixed(1)} 670`; for (let y = 670; y <= 1240; y += 30) d += ` L ${(x + 20 * Math.sin(y / 60 + t * 6)).toFixed(1)} ${y}`; w.setAttribute('d', d); op(w, h * 0.75 * Math.sin(Math.PI * q)); });
    c.PF.forEach(([p, s, y], i) => { const e = back(clamp(pr(t, tHitz + 0.1 + (i >> 1) * 0.06, 0.3))), m = 14 * Math.sin(t * 9); tr(p, s ? 745 - 8 - m : 335 + 8 + m, y, e * 0.95 + 0.0001, s ? 180 : 0); op(p, e > 0 && t > tHitz ? 1 : 0); });
    c.fuE.update(t, tHitz + 0.02, 610, 940, 1.7, 0.8); put('innen', K, 430, 1000); put('aussen', K, 800, 1120); }
  if (sz === 'F') { const K = KF(t); setzK(c.Z.F.w, K); const fr = pr(t, tFest - 0.05, 0.65);
    c.RN.forEach((r, i) => { const k = eio(pr(t, tF - 0.15 + r.q * 0.4, 1.1)), f = eo3(clamp(fr * 1.3 - i * 0.025)); r.a.style.display = k <= 0.003 ? 'none' : ''; r.a.setAttribute('stroke-dasharray', `${(100 * k).toFixed(1)} 300`);
      op(r.b, f); const L = r.L * 1.15 * f, y0 = 1100, w = r.w; const zp = (w2, l) => `M ${(r.x - w2).toFixed(1)} ${y0} L ${(r.x + w2).toFixed(1)} ${y0} Q ${(r.x + w2 * 0.5).toFixed(1)} ${(y0 + l * 0.5).toFixed(1)} ${r.x.toFixed(1)} ${(y0 + l).toFixed(1)} Q ${(r.x - w2 * 0.5).toFixed(1)} ${(y0 + l * 0.5).toFixed(1)} ${(r.x - w2).toFixed(1)} ${y0} Z`;
      op(r.z, f > 0.01 ? 1 : 0); r.z.setAttribute('d', zp(w, L)); op(r.zh, f > 0.01 ? 0.7 : 0); r.zh.setAttribute('d', zp(w * 0.3, L * 0.7));
      const q = mod((t - tF) * 1.5 + r.q, 1); r.tp.setAttribute('cx', r.x.toFixed(1)); r.tp.setAttribute('cy', (1110 + 190 * q * q).toFixed(1)); op(r.tp, k > 0.95 && fr <= 0 ? 1 - q : 0); });
    c.FF.forEach(([f, x, y], i) => { const e = back(clamp(pr(t, tFest + i * 0.08, 0.35))); f.set(x, y, 1.5 * e, 30 * e + t * 8, t > tFest + i * 0.08 ? 0.95 : 0); }); }
  if (sz === 'G') { setzK(c.Z.G.w, KG(t)); c.keG.set(560, 1110, 1.28 * (1 + 0.015 * Math.sin(t * 5)), 3 * Math.sin(t * 3)); const [sx, sy] = c.keG.spitze(); c.daG(t, sx, sy, 50, 1.3);
    c.T.kG.forEach((b, i) => { const p = puls(t, i ? tFakt2 : tMy2, 0.35); b.style.transform = `scale(${(1 + 0.1 * p).toFixed(4)})`; }); }
  if (sz === 'H') { const K = KH(t); setzK(c.Z.H.w, K); const k = pr(t, tReis - 0.03, 0.75); c.ri(k); c.daH(t, 470, 960, 150, 0.8); c.spH(t, tReis, 470, 890, 1.0); c.fuH.update(t, tMy3 + 0.1, 540, 900, 1.8, 0.8);
    const w = back(clamp(pr(t, C_H1 + 0.02, 0.35))), wo = 1 - pr(t, C_H2 - 0.1, 0.15); tr(c.wa, 540, 900, 1.75 * w * (1 + 0.1 * puls(t, tWarnt, 0.4)) + 0.0001, 0); op(c.wa, t > C_H1 ? wo : 0);
    op(c.blitz, 0.75 * (t >= tReis - 0.03 ? 1 - pr(t, tReis - 0.03, 0.22) : 0)); }
  if (sz === 'I') { const Z = c.Z.I, s2 = t >= C_I2; zeige(Z.w, !s2); zeige(Z.w2, s2); const k = eio(pr(t, t40 - 0.1, 0.8));
    c.T.n.textContent = Math.round(lerp(10, 40, k)) + ' °C';
    if (!s2) { setzK(Z.w, KI(t)); const e = back(clamp(pr(t, tI + 0.05, 0.4))); c.wf.set(400, 1020, 1.08 * e * (1 + 0.04 * puls(t, tFla, 0.4)), -6 + 3 * Math.sin(t * 1.8)); c.wf.fuell(t, 0.1 + 0.9 * eio(pr(t, t40 - 0.1, 1.7))); c.th.set(800, 1190, 1.02 * e); c.th.stand(0.62 * k, k > 0.5 ? '#ff7a3c' : '#3aa0ff'); c.daI(t, 400, 730, 70, 0.8 * k); }
    else { setzK(Z.w2, KI2(t)); const u = clamp((t - C_I2 - 0.04) / (tJ - 0.22 - C_I2)) * 4, i = Math.min(3, Math.floor(u)), q = u - i; c.bI.forEach(([n], j) => c.I.E.setBahn(n, j < i ? 1 : j === i ? (q > 0.85 ? 1 : q / 0.85) : 0));
      const b = c.bI[i][1], v = Math.min(1, q / 0.85), nx = c.bI[Math.min(3, i + 1)][1], z = q > 0.85 && i < 3 ? (q - 0.85) / 0.15 : 0; const x = lerp(lerp(b[0], b[2], v), nx[0], z), y = lerp(lerp(720, 1080, v), 720, z); c.wf2.set(x, y, 0.6, 8 * Math.sin(u * 3)); c.wf2.fuell(t, 1); c.daI2(t, x, y - 40, 120, 0.9); } }
  if (sz === 'J') c.fab.update(t);

  let fk = 0, ff = FLUTEN[0]; for (const f of FLUTEN) { const k = (t - (f[0] - 0.2)) / 0.4; if (k > 0 && k < 1) { fk = k; ff = f; } }
  c.fl(fk, ff[1], ff[2]);
  c.ov.update(t, null, KAM2D);
}

boot({ DUR, build, frame });
