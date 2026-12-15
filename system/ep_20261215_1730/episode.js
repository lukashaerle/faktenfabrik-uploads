// EPISODE (STIL FLACH, Nachtlauf 15.12.2026 17:30) – Mythos oder Fakt? #20: „Ein Blatt Weihnachtsstern tötet dich.“ → MYTHOS (Auflösung erst am Ende).
// Ersatzthema: geplanter Kernfakt (Wärme über den Kopf) lief schon als Mythos #3 (28.11.) – Originalitäts-Check.
// Quellen: Krenzelok, Jacobsen & Aronis, Am J Emerg Med 1996 (22.793 Weihnachtsstern-Fälle bei US-Giftnotrufzentralen, keine Todesfälle,
//          92 % ohne Symptome – laut University of Illinois Extension); NYBG 2019 (Mythos aus Hawaii, Fall 1919 in Fort Shafter);
//          University of Missouri Extension (Ohio-State-Versuch 1970er: Ratten, keine Wirkung; über 90 % ohne Beschwerden);
//          Informationszentrale gegen Vergiftungen Bonn: Zuchtformen „gering giftig“, Milchsaft kann reizen (zit. Berliner Kurier).
// PLAN (eine Handlung pro Absatz, Bewegung startet auf dem Wort):
//  1 Hook     · Fensterbank bei Nacht, großer Weihnachtsstern, ein rotes Blatt löst sich und schwebt herab; „Mythos“ → Fahrt aufs Blatt.
//  2 Frage    · Türkis: Pflanze dreht sich, Kacheln MYTHOS? / FAKT?.
//  3 Dezember · Häuserfront: Fenster leuchten nacheinander auf, in jedem ein Weihnachtsstern („überall“); „warnen“: Warndreiecke ploppen auf.
//  4 Dafür    · Sepia: Abreißkalender 1919, Bauklötze (Kleinkind), Blatt fällt bei „Blatt“ auf den Klotz-Turm.
//  5 Dagegen  · Labor: Ratte im Käfig, Blätter-Berg wächst auf „riesigen“, „Nichts“: Ratte schnuppert ruhig weiter.
//  6 Notruf   · Orange: Telefonhörer füllen das Bild (Wow), Zähler 0 → 23.000 Fälle.
//  7 Bitte    · Marken-Blau: Pflanze + Kacheln MYTHOS / FAKT pulsen auf die Wörter.
//  8 Urteil   · Stempel MYTHOS (whoosh+thud), Warndreieck wird durchgestrichen; „Kein einziger Todesfall“ → 0; „90“ → Ring füllt sich auf 90 %.
//  9 Bonn     · Makro: Blattstiel, weißer Milchsaft-Tropfen wächst und fällt, Spritzer (Wow); Etikett MILCHSAFT.
// 10 Ende     · Fabrik-Abspann „Mehr Fakten frisch aus der Fabrik“, „Also“ → zurück ins Startbild (Loop).
import { boot } from '../stil3d/core/boot.js';
import { Overlay } from '../stil3d/core/overlay.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { clamp, lerp, pr, sstep, eo3, eio, back, mulberry32 } from '../stil3d/core/util.js';
import { S, F, buehne2d, KAM2D, anker2d, flut, schnee } from '../flach/flach.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);

// ---------- Zeitplan
const tB = absatz(2) - 0.05, tC = absatz(3) - 0.07, tD = absatz(4) - 0.06, tE = absatz(5) - 0.05, tF = absatz(6) - 0.05, tG = absatz(7) - 0.05;
const tH = absatz(8) - 0.04, tI = absatz(9) - 0.05, tJ = absatz(10) - 0.05, tA2 = wt('Also') - 0.05;
const tTot = wt('tötet'), tMy1 = wt('Mythos');
const tUeb = wt('überall'), tWarn = wt('warnen'), tGift = wt('giftig');
const t1919 = wt('1919'), tKind = wt('Kleinkind'), tBlatt = wt('Blatt', 1), tGest = wt('gestorben');
const tForsch = wt('Forscher'), tRatten = wt('Ratten'), tRies = wt('riesigen'), tNichts = wt('Nichts');
const tNotruf = wt('Giftnotrufe'), t23 = wt('23'), tFaelle = wt('Fälle');
const tKomm = wt('Kommentare'), tMy2 = wt('Mythos', 1), tFakt2 = wt('Fakt', 1), tAnt = wt('Antwort'), tMy3 = wt('Mythos', 2);
const tKein = wt('Kein'), tTod = wt('Todesfall'), t90 = wt('90');
const tZentr = wt('Giftzentrale'), tBonn = wt('Bonn'), tGering = wt('gering'), tMilch = wt('Milchsaft'), tReiz = wt('reizen');
const szene = (t) => (t < tB ? 'A' : t < tC ? 'B' : t < tD ? 'C' : t < tE ? 'D' : t < tF ? 'E' : t < tG ? 'F' : t < tH ? 'G' : t < tI ? 'H' : t < tJ ? 'I' : t < tA2 ? 'J' : 'A');
const FLUTEN = [[tB, '#1d6b74', F.gelb], [tC, '#1a2a6b', F.gelb], [tD, '#6b4a22', '#ffe9a8'], [tE, '#3a1f6b', F.gelb], [tF, '#c2591f', F.gelb],
  [tG, F.marke, F.gelb], [tH, '#7a1420', F.gelb], [tI, '#0b3a5a', '#ffffff'], [tJ, F.gelb, F.tinte], [tA2, '#141a3a', F.gelb]];

// Schnitte (neue Einstellung)
const C_A0 = tTot - 0.04, C_A = tMy1 - 0.02, C_C1 = tUeb - 0.06, C_C2 = tWarn - 0.06, C_D1 = t1919 - 0.06, C_D2 = tKind - 0.06, C_D3 = tBlatt - 0.06;
const C_E1 = tRatten - 0.06, C_E2 = tNichts - 0.06, C_F1 = t23 - 0.08, C_G1 = tKomm - 0.06, C_G = tMy2 - 0.05;
const C_H0 = tMy3 - 0.25, C_H1 = tKein - 0.06, C_H2 = t90 - 0.08, C_I1 = tGering - 0.06, C_I2 = tMilch - 0.06;
window.__ffSchnitte = [C_A0, C_A, tB, tC, C_C1, C_C2, tD, C_D1, C_D2, C_D3, tE, C_E1, C_E2, tF, C_F1, tG, C_G1, C_G, tH, C_H0, C_H1, C_H2, tI, C_I1, C_I2, tJ, tA2];

// ---------- Töne
const SOUNDS = [], ton = (t, art, g = 0.6) => SOUNDS.push([+t.toFixed(3), art, g]);
ton(0.3, 'swipe', 0.3); ton(C_A0, 'swipe', 0.35); ton(C_A, 'whoosh', 0.4);
FLUTEN.forEach(([t]) => ton(t - 0.12, 'whoosh', 0.55));
ton(tB + 0.2, 'pop', 0.5); ton(tB + 0.35, 'pop', 0.5);
for (let i = 0; i < 6; i++) ton(tUeb + i * 0.11, 'pop', 0.32); for (let i = 0; i < 6; i++) ton(tWarn + i * 0.07, 'tick', 0.4); ton(tGift, 'hit', 0.35);
ton(t1919, 'pop', 0.45); ton(tKind, 'pop', 0.4); ton(tBlatt, 'swipe', 0.4); ton(tGest, 'hit', 0.3);
ton(tForsch, 'pop', 0.4); ton(tRatten, 'pop', 0.45); for (let i = 0; i < 6; i++) ton(tRies + i * 0.1, 'pop', 0.3); ton(tNichts, 'ding', 0.45);
ton(tNotruf, 'swipe', 0.4); for (let i = 0; i < 8; i++) ton(t23 + i * 0.12, 'tick', 0.45); ton(t23 + 1.0, 'ding', 0.5); ton(tFaelle, 'pop', 0.4);
ton(tG + 0.3, 'pop', 0.5); ton(tMy2, 'pop', 0.55); ton(tFakt2, 'pop', 0.55);
ton(tAnt, 'tick', 0.4); ton(tMy3 - 0.2, 'whoosh', 0.55); ton(tMy3 + 0.1, 'thud', 0.9);
ton(tKein, 'pop', 0.45); ton(tTod, 'hit', 0.3); for (let i = 0; i < 6; i++) ton(t90 + i * 0.12, 'tick', 0.4); ton(t90 + 0.85, 'ding', 0.5);
ton(tZentr, 'pop', 0.4); ton(tBonn, 'pop', 0.4); ton(tGering, 'pop', 0.45); ton(tMilch, 'swipe', 0.35); ton(tReiz, 'hit', 0.3);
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
const BLATT = (L, b) => `M 0 0 C ${(b * 0.9).toFixed(1)} ${(-L * 0.25).toFixed(1)} ${(b * 0.7).toFixed(1)} ${(-L * 0.7).toFixed(1)} 0 ${-L} C ${(-b * 0.7).toFixed(1)} ${(-L * 0.7).toFixed(1)} ${(-b * 0.9).toFixed(1)} ${(-L * 0.25).toFixed(1)} 0 0 Z`;

// Ein Hochblatt (rot) mit Mittelrippe. set(x, y, s, rot, o)
function hochblatt(p, { farbe = '#d4142a', hell = '#f2394a', L = 150, b = 52 } = {}) {
  const g = S('g', {}, p);
  S('path', { d: BLATT(L, b), fill: farbe }, g); S('path', { d: BLATT(L * 0.9, b * 0.5), fill: hell, opacity: 0.55, transform: `translate(${(-b * 0.18).toFixed(1)},0)` }, g);
  S('path', { d: `M 0 -4 L 0 ${(-L * 0.92).toFixed(1)}`, stroke: '#8f0b1c', 'stroke-width': 3.5, 'stroke-linecap': 'round', fill: 'none' }, g);
  return { g, set(x, y, s, r = 0, o = 1) { tr(g, x, y, s, r); op(g, o); } };
}
// Weihnachtsstern im Topf. Mitte (Blütenstand) bei (0,0), Topf darunter. set(x, y, s, wind)
function weihnachtsstern(p, { topf = '#c8452e', topf2 = '#9b2f1f', seed = 3 } = {}) {
  const r = mulberry32(seed), g = S('g', {}, p);
  S('ellipse', { cx: 0, cy: 345, rx: 170, ry: 16, fill: '#000', opacity: 0.25 }, g);
  S('path', { d: 'M -150 150 L 150 150 L 118 340 L -118 340 Z', fill: topf }, g);
  S('path', { d: 'M 40 150 L 150 150 L 118 340 L 60 340 Z', fill: topf2, opacity: 0.6 }, g);
  S('rect', { x: -165, y: 132, width: 330, height: 42, rx: 12, fill: topf2 }, g);
  S('ellipse', { cx: 0, cy: 140, rx: 150, ry: 18, fill: '#3a2414' }, g);
  const gruen = S('g', {}, g), rot1 = S('g', {}, g), rot2 = S('g', {}, g);
  for (let i = 0; i < 8; i++) { const a = -180 + i * 25 + (r() - 0.5) * 10; S('path', { d: BLATT(230 + r() * 40, 70), fill: i % 2 ? '#1f6b3a' : '#2a8a4b', transform: `translate(0,40) rotate(${(a + 90).toFixed(1)})` }, gruen); }
  for (let i = 0; i < 9; i++) { const a = i * 40 + (r() - 0.5) * 8; const h = hochblatt(rot1, { L: 250 + r() * 30, b: 82, farbe: i % 2 ? '#c8102a' : '#d91a30' }); h.set(0, 0, 1, a, 1); }
  for (let i = 0; i < 7; i++) { const a = 20 + i * 51 + (r() - 0.5) * 8; const h = hochblatt(rot2, { L: 150 + r() * 20, b: 56, farbe: '#ec2a3c', hell: '#ff6a72' }); h.set(0, 0, 1, a, 1); }
  for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2, rr = i ? 26 : 0; S('circle', { cx: (Math.cos(a) * rr).toFixed(1), cy: (Math.sin(a) * rr).toFixed(1), r: 11, fill: i % 2 ? '#e8c43a' : '#9fc23a' }, g); }
  return { g, set(x, y, s, w = 0) { tr(g, x, y, s, 0); rot1.setAttribute('transform', `rotate(${(2.5 * Math.sin(w)).toFixed(2)})`); rot2.setAttribute('transform', `rotate(${(-3 * Math.sin(w * 1.3 + 1)).toFixed(2)})`); gruen.setAttribute('transform', `rotate(${(1.5 * Math.sin(w * 0.8 + 2)).toFixed(2)})`); } };
}
// Warndreieck mit Ausrufezeichen (gezeichnet). set(x, y, s, o)
function warn(p, farbe = F.gelb) {
  const g = S('g', {}, p);
  S('path', { d: 'M 0 -92 L 92 70 L -92 70 Z', fill: '#000', opacity: 0.25, transform: 'translate(6,8)', 'stroke-linejoin': 'round', stroke: '#000', 'stroke-width': 18 }, g);
  S('path', { d: 'M 0 -92 L 92 70 L -92 70 Z', fill: farbe, stroke: farbe, 'stroke-width': 18, 'stroke-linejoin': 'round' }, g);
  S('rect', { x: -9, y: -42, width: 18, height: 68, rx: 9, fill: F.tinte }, g); S('circle', { cx: 0, cy: 46, r: 11, fill: F.tinte }, g);
  return { g, set(x, y, s, o = 1) { tr(g, x, y, Math.max(0.001, s), 0); op(g, o); } };
}
// Kreuz (rote Striche, zeichnen sich mit k)
function kreuz(p, r = 90) {
  const g = S('g', { stroke: F.rot, 'stroke-width': 24, 'stroke-linecap': 'round' }, p), a = S('line', {}, g), b = S('line', {}, g);
  const L = (l, x1, y1, x2, y2, o) => { l.setAttribute('x1', x1); l.setAttribute('y1', y1); l.setAttribute('x2', x2.toFixed(1)); l.setAttribute('y2', y2.toFixed(1)); l.setAttribute('opacity', o); };
  return (x, y, k) => { tr(g, x, y, 1, 0); const u = clamp(k * 2), v = clamp(k * 2 - 1); L(a, -r, -r, -r + 2 * r * u, -r + 2 * r * u, u > 0 ? 1 : 0); L(b, r, -r, r - 2 * r * v, -r + 2 * r * v, v > 0 ? 1 : 0); };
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
// Ratte (Seitenansicht, schaut nach links). set(x, y, s, schnuppern, schwanz)
function ratte(p) {
  const g = S('g', {}, p);
  S('ellipse', { cx: 10, cy: 72, rx: 150, ry: 12, fill: '#000', opacity: 0.22 }, g);
  const schw = S('path', { fill: 'none', stroke: '#e8a0a8', 'stroke-width': 10, 'stroke-linecap': 'round' }, g);
  S('ellipse', { cx: 30, cy: 0, rx: 120, ry: 72, fill: '#9aa3ad' }, g); S('ellipse', { cx: 40, cy: 26, rx: 100, ry: 40, fill: '#c3cad1' }, g);
  const kopf = S('g', {}, g);
  S('path', { d: 'M -60 -40 Q -150 -30 -175 20 Q -150 40 -60 40 Z', fill: '#9aa3ad' }, kopf);
  S('circle', { cx: -176, cy: 18, r: 11, fill: '#f08a9a' }, kopf);
  S('circle', { cx: -60, cy: -48, r: 30, fill: '#9aa3ad' }, kopf); S('circle', { cx: -60, cy: -48, r: 18, fill: '#f0b5be' }, kopf);
  S('circle', { cx: -118, cy: -8, r: 8, fill: F.tinte }, kopf); S('circle', { cx: -115, cy: -11, r: 2.5, fill: '#fff' }, kopf);
  for (const dy of [-6, 4, 14]) S('line', { x1: -168, y1: 18, x2: -220, y2: 18 + dy * 1.6, stroke: '#e9eef2', 'stroke-width': 2.5, opacity: 0.8 }, kopf);
  S('ellipse', { cx: -40, cy: 66, rx: 22, ry: 9, fill: '#f0b5be' }, g); S('ellipse', { cx: 90, cy: 66, rx: 24, ry: 9, fill: '#f0b5be' }, g);
  return { g, set(x, y, s, sn = 0, sw = 0) { tr(g, x, y, s, 0); kopf.setAttribute('transform', `rotate(${(4 * sn).toFixed(2)} -60 0)`);
    schw.setAttribute('d', `M 145 10 C 220 ${(20 + 30 * sw).toFixed(1)} 260 ${(60 - 40 * sw).toFixed(1)} 330 ${(40 + 20 * sw).toFixed(1)}`); } };
}
// Telefonhörer. set(x, y, s, rot, o)
function hoerer(p, farbe) {
  const g = S('g', {}, p);
  S('path', { d: 'M -46 -18 Q -50 -40 -30 -42 L -18 -42 Q -8 -42 -8 -30 L -8 -16 Q -8 -8 -18 -6 Q -14 6 -6 14 Q 2 22 14 26 Q 16 16 24 16 L 38 16 Q 50 16 50 26 L 50 38 Q 48 56 28 52 Q -36 40 -46 -18 Z', fill: farbe }, g);
  return { g, set(x, y, s, r = 0, o = 1) { tr(g, x, y, Math.max(0.001, s), r); op(g, o); } };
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

// ---------- Kameras
const KA = kam([[-3, 540, 1000, 1], [C_A0, 520, 1000, 1.12], [C_A, 600, 1080, 1.4]]);
const KB = kam([[tB, 540, 1080, 1.0]]);
const KC = kam([[tC, 540, 1000, 0.92], [C_C1, 540, 980, 1.0], [C_C2, 540, 900, 1.1]]);
const KD = kam([[tD, 540, 1040, 1.0], [C_D1, 470, 940, 1.3], [C_D2, 560, 1120, 1.05], [C_D3, 620, 1160, 1.25]]);
const KE = kam([[tE, 540, 1080, 1.0], [C_E1, 460, 1120, 1.35], [C_E2, 560, 1080, 1.05]]);
const KF = kam([[tF, 540, 1060, 1.0], [C_F1, 540, 1080, 1.12]]);
const KG = kam([[tG, 540, 1080, 1.12], [C_G1, 540, 1060, 1.0], [C_G, 540, 1070, 1.06]]);
const KH = kam([[tH, 540, 1060, 1.0], [C_H0, 540, 1040, 1.1], [C_H1, 540, 1060, 1.0], [C_H2, 540, 1080, 1.08]]);
const KI = kam([[tI, 540, 1060, 1.0], [C_I1, 600, 1000, 1.25], [C_I2, 560, 1100, 1.1]]);

// Fenster der Häuserfront (Szene C)
const FENSTER = [[250, 820], [540, 820], [830, 820], [250, 1150], [540, 1150], [830, 1150]];
// Tropfen in Szene I: wächst ab tMilch, fällt nach 0,95 s, Aufprall
const tTropf = tMilch + 0.5, tAuf = tTropf + 0.42;

async function build() {
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const { svg, defs } = buehne2d({});
  const Z = {};
  const welt = (id, bg) => { const root = S('g', {}, svg); S('rect', { width: 1080, height: 1920, fill: bg }, root); const w = S('g', {}, root); Z[id] = { root, w }; return Z[id]; };

  // A – Fensterbank bei Nacht
  const A = welt('A', grad(defs, 'hA', [[0, '#0c0f2a'], [0.6, '#232052'], [1, '#2e2347']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, A.w);
  const fcp = S('clipPath', { id: 'fensterA' }, defs); S('rect', { x: 130, y: 260, width: 820, height: 1000, rx: 10 }, fcp);
  S('rect', { x: 110, y: 240, width: 860, height: 1040, rx: 18, fill: '#e9e2d0' }, A.w);
  const fin = S('g', { 'clip-path': 'url(#fensterA)' }, A.w);
  S('rect', { x: 130, y: 260, width: 820, height: 1000, fill: grad(defs, 'hAf', [[0, '#081236'], [1, '#26407a']]) }, fin);
  { const r = mulberry32(77); for (let i = 0; i < 40; i++) S('circle', { cx: (140 + r() * 800).toFixed(1), cy: (280 + r() * 500).toFixed(1), r: (2 + r() * 2.5).toFixed(1), fill: '#fff', opacity: 0.6 }, fin); }
  S('ellipse', { cx: 540, cy: 1300, rx: 700, ry: 200, fill: '#dfe9f2' }, fin);
  const scA = schnee(fin, { n: 50, x0: 130, y0: 200, w: 820, h: 1100, seed: 5, r: [3, 6] });
  S('rect', { x: 532, y: 260, width: 16, height: 1000, fill: '#e9e2d0' }, A.w); S('rect', { x: 130, y: 740, width: 820, height: 16, fill: '#e9e2d0' }, A.w);
  S('rect', { x: 40, y: 1270, width: 1000, height: 60, rx: 10, fill: '#b98a5a' }, A.w); S('rect', { x: 40, y: 1310, width: 1000, height: 20, fill: '#8c6440' }, A.w);
  S('rect', { x: 0, y: 1330, width: 1080, height: 700, fill: '#3a2a4a' }, A.w);
  S('rect', { x: 150, y: 1400, width: 780, height: 300, rx: 24, fill: '#e6e1d6' }, A.w);
  for (let i = 0; i < 13; i++) S('rect', { x: 178 + i * 58, y: 1420, width: 34, height: 260, rx: 14, fill: '#cfc8b8' }, A.w);
  S('circle', { cx: 960, cy: 1560, r: 30, fill: '#f5f2e9' }, A.w); S('rect', { x: 930, y: 1550, width: 30, height: 20, fill: '#cfc8b8' }, A.w);
  const pfA = weihnachtsstern(A.w, { seed: 3 });
  const blA = hochblatt(A.w, { L: 220, b: 76, farbe: '#d91a30' });

  // B – Frage
  const B = welt('B', grad(defs, 'hB', [[0, '#0b2a33'], [1, '#1d6b74']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, B.w);
  const ringB = S('circle', { cx: 540, cy: 1080, r: 400, fill: '#7ff0e6', opacity: 0.08 }, B.w);
  const pfB = weihnachtsstern(B.w, { seed: 9 });

  // C – Häuserfront
  const C = welt('C', grad(defs, 'hC', [[0, '#05081f'], [0.6, '#1a2a6b'], [1, '#2a2a6a']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, C.w);
  S('rect', { x: 60, y: 560, width: 960, height: 900, rx: 8, fill: '#3b2f5c' }, C.w);
  S('path', { d: 'M 30 580 L 540 360 L 1050 580 Z', fill: '#2a2147' }, C.w);
  const FW = FENSTER.map(([x, y], i) => { const g = S('g', {}, C.w);
    S('rect', { x: x - 110, y: y - 120, width: 220, height: 220, rx: 10, fill: '#1a1633' }, g);
    const licht = S('rect', { x: x - 100, y: y - 110, width: 200, height: 200, rx: 6, fill: '#ffcf7a' }, g);
    const pf = weihnachtsstern(g, { seed: 20 + i }); S('rect', { x: x - 3, y: y - 110, width: 6, height: 200, fill: '#3b2f5c' }, g);
    return { licht, pf, x, y }; });
  FW.forEach((w) => { w.w = warn(C.w); });
  S('rect', { x: -300, y: 1460, width: 1700, height: 700, fill: '#dfe9f2' }, C.w); S('rect', { x: -300, y: 1520, width: 1700, height: 700, fill: '#5a6f96' }, C.w);
  const scC = schnee(C.w, { n: 60, x0: -100, y0: 200, w: 1300, h: 1400, seed: 8, r: [2.5, 5.5] });

  // D – Sepia: Kalender 1919, Bauklötze, Blatt fällt
  const D = welt('D', grad(defs, 'hD', [[0, '#2a1a0a'], [1, '#6b4a22']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, D.w);
  S('rect', { x: -300, y: 1400, width: 1700, height: 700, fill: '#4a3018' }, D.w);
  const kal = S('g', {}, D.w);
  S('rect', { x: -150, y: -200, width: 300, height: 340, rx: 18, fill: '#f3e6c8' }, kal); S('rect', { x: -150, y: -200, width: 300, height: 80, rx: 18, fill: '#b5412b' }, kal);
  S('rect', { x: -150, y: -140, width: 300, height: 20, fill: '#b5412b' }, kal);
  for (const x of [-80, 80]) S('rect', { x: x - 8, y: -225, width: 16, height: 50, rx: 8, fill: '#5a3a1a' }, kal);
  S('text', { x: 0, y: 60, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 120, fill: '#3a2410' }, kal, '1919');
  const KL = [];
  for (const [x, y, c] of [[-110, 0, '#c8452e'], [0, 0, '#2f6fb0'], [110, 0, '#e0a82a'], [-55, -100, '#3a9a5a'], [55, -100, '#c8452e'], [0, -200, '#2f6fb0']]) {
    const k = S('g', {}, D.w); S('rect', { x: -50, y: -50, width: 100, height: 100, rx: 12, fill: c }, k); S('rect', { x: -50, y: 26, width: 100, height: 24, fill: '#000', opacity: 0.15 }, k);
    S('circle', { r: 22, fill: '#fff', opacity: 0.25 }, k); KL.push([k, x, y]); }
  const blD = hochblatt(D.w, { L: 200, b: 70, farbe: '#d91a30' });

  // E – Labor: Ratte + Blätter-Berg
  const E = welt('E', grad(defs, 'hE', [[0, '#1a0f33'], [1, '#3a1f6b']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, E.w);
  S('rect', { x: -300, y: 1300, width: 1700, height: 700, fill: '#e9eef5' }, E.w); S('rect', { x: -300, y: 1300, width: 1700, height: 18, fill: '#ffffff' }, E.w);
  S('rect', { x: 120, y: 760, width: 840, height: 540, rx: 16, fill: '#ffffff', opacity: 0.06 }, E.w);
  for (let x = 120; x <= 960; x += 42) S('rect', { x: x - 3, y: 760, width: 6, height: 540, fill: '#c9d2dc', opacity: 0.55 }, E.w);
  S('rect', { x: 110, y: 744, width: 860, height: 22, rx: 8, fill: '#c9d2dc' }, E.w);
  const BB = [];
  { const r = mulberry32(31); for (let i = 0; i < 26; i++) { const h = hochblatt(E.w, { L: 110 + r() * 40, b: 42, farbe: i % 3 ? '#c8102a' : '#e8283a' });
    const row = Math.floor(Math.sqrt(i)), x = 720 + (r() - 0.5) * (300 - row * 50), y = 1300 - row * 45 - r() * 20; BB.push([h, x, y, (r() - 0.5) * 160]); } }
  const raE = ratte(E.w);

  // F – Giftnotrufe: Telefone füllen das Bild
  const Fz = welt('F', grad(defs, 'hF', [[0, '#3a1406'], [1, '#c2591f']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, Fz.w);
  const TEL = []; { const r = mulberry32(55); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
    const x = 230 + i * 210 + (j % 2) * 30, y = 900 + j * 130; const h = hoerer(Fz.w, (i + j) % 3 ? '#ffe9a8' : F.gelb); TEL.push([h, x, y, r()]); } }

  // G – Bitte (Marken-Blau)
  const G = welt('G', F.marke);
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, G.w);
  S('rect', { x: -600, y: 1500, width: 2300, height: 900, fill: '#123f7c' }, G.w);
  const pfG = weihnachtsstern(G.w, { seed: 41 });

  // H – Urteil
  const H = welt('H', grad(defs, 'hH', [[0, '#1a0408'], [1, '#7a1420']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, H.w);
  const waH = warn(H.w), krH = kreuz(H.w, 170), fuH = funken(H.w, { seed: 13, n: 16 });
  const ringBg = S('circle', { cx: 540, cy: 1120, r: 230, fill: 'none', stroke: '#3a0a12', 'stroke-width': 70 }, H.w);
  const ring = S('circle', { cx: 540, cy: 1120, r: 230, fill: 'none', stroke: F.gelb, 'stroke-width': 70, pathLength: 100, 'stroke-dasharray': 100, transform: 'rotate(-90 540 1120)' }, H.w);
  const pfH = weihnachtsstern(H.w, { seed: 51 });

  // I – Makro: Blattstiel mit Milchsaft
  const I = welt('I', grad(defs, 'hI', [[0, '#04121f'], [1, '#0b3a5a']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, I.w);
  S('path', { d: BLATT(700, 240), fill: '#1f6b3a', transform: 'translate(60,1500) rotate(60)' }, I.w);
  S('path', { d: BLATT(620, 220), fill: '#c8102a', transform: 'translate(1000,860) rotate(-120)' }, I.w);
  S('path', { d: 'M 300 760 Q 500 960 560 1060', fill: 'none', stroke: '#2a8a4b', 'stroke-width': 44, 'stroke-linecap': 'round' }, I.w);
  S('ellipse', { cx: 560, cy: 1068, rx: 26, ry: 12, fill: '#7fc48a' }, I.w);
  S('rect', { x: -300, y: 1370, width: 1700, height: 700, fill: '#0a2a40' }, I.w);
  const lache = S('ellipse', { cx: 560, cy: 1372, rx: 0, ry: 0, fill: '#fbfaf3', opacity: 0.9 }, I.w);
  const tropf = S('path', { fill: '#fbfaf3' }, I.w), glanz = S('circle', { r: 6, fill: '#ffffff' }, I.w);
  const spr = funken(I.w, { seed: 71, n: 14, farben: ['#ffffff', '#fbfaf3', '#e9eef2'] });

  const fab = fabrik(svg), fl = flut(svg);

  // ---------- Text (HTML)
  const ov = new Overlay(DATA, { chip: 'Mythos oder Fakt?', folge: 20 });
  const hook = 'EIN BLATT<br>= <span class="y">TÖDLICH?</span>';
  ov.block({ html: hook, cls: 'hl s', top: 335, tIn: -1, tOut: tMy1 - 0.22 });
  ov.block({ html: hook, cls: 'hl s', top: 335, tIn: tA2 + 0.25, tOut: 99 });
  ov.block({ html: 'MYTHOS<br>ODER <span class="y">FAKT?</span>', cls: 'hl s', top: 335, tIn: tMy1, tOut: tB - 0.1 });
  ov.block({ cls: 'wahl', top: 345, tIn: tB + 0.1, tOut: tC - 0.08, html: '<div class="l">WAS GLAUBST DU?</div><div class="row"><b class="m">MYTHOS?</b><b class="f">FAKT?</b></div>' });
  ov.block({ cls: 'hl xs', top: 345, tIn: tC + 0.2, tOut: C_C2 - 0.15, html: 'IM DEZEMBER<br><span class="y">ÜBERALL</span>' });
  ov.block({ cls: 'hl xs', top: 345, tIn: C_C2 + 0.05, tOut: tD - 0.1, html: 'ALLE WARNEN:<br><span class="y">GIFTIG!</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tD + 0.15, tOut: C_D2 - 0.15, html: 'DAFÜR<br><span class="y">SPRICHT</span>' });
  ov.block({ cls: 'hl xs', top: 345, tIn: C_D2 + 0.05, tOut: tE - 0.1, html: 'KLEINKIND SOLL<br><span class="y">GESTORBEN</span> SEIN' });
  ov.block({ cls: 'hl s', top: 335, tIn: tE + 0.15, tOut: C_E1 - 0.15, html: '<span class="y">DAGEGEN</span>' });
  ov.block({ cls: 'hl xs', top: 345, tIn: C_E1 + 0.05, tOut: C_E2 - 0.12, html: 'RATTEN-<br><span class="y">VERSUCH</span>' });
  ov.block({ cls: 'hl xs', top: 345, tIn: C_E2 + 0.05, tOut: tF - 0.1, html: 'NICHTS<br><span class="y">PASSIERTE</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tF + 0.15, tOut: C_F1 - 0.15, html: '<span class="y">GIFT</span>NOTRUFE' });
  const bZ = ov.block({ cls: 'zahl', top: 330, tIn: C_F1 + 0.05, tOut: tG - 0.1, html: '<div class="u">FAST</div><div class="n">0</div><div class="u">FÄLLE GEZÄHLT</div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tG + 0.2, tOut: C_G - 0.25, html: 'WAS TIPPT<br>IHR, <span class="y">CREW?</span>' });
  const bG = ov.block({ cls: 'wahl', top: 345, tIn: C_G + 0.05, tOut: tH - 0.08, html: '<div class="l">CREW, IN DIE KOMMENTARE:</div><div class="row"><b class="m">MYTHOS</b><b class="f">FAKT</b></div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tH + 0.15, tOut: tMy3 - 0.2, html: 'DIE <span class="y">ANTWORT</span>' });
  ov.stamp({ text: 'MYTHOS', kind: 'rot', top: 400, tIn: tMy3 + 0.1, tOut: C_H1 - 0.1 });
  ov.block({ cls: 'zahl', top: 330, tIn: C_H1 + 0.05, tOut: C_H2 - 0.12, html: '<div class="n">0</div><div class="u">TODESFÄLLE</div>' });
  const bP = ov.block({ cls: 'zahl', top: 330, tIn: C_H2 + 0.05, tOut: tI - 0.1, html: '<div class="u">ÜBER</div><div class="n">0 %</div><div class="u">OHNE BESCHWERDEN</div>' });
  ov.block({ cls: 'hl xs', top: 345, tIn: tI + 0.15, tOut: C_I1 - 0.12, html: 'GIFTZENTRALE<br><span class="y">BONN</span>' });
  ov.block({ cls: 'hl xs', top: 345, tIn: C_I1 + 0.05, tOut: C_I2 - 0.12, html: 'NUR GERING<br><span class="y">GIFTIG</span>' });
  ov.block({ cls: 'hl xs', top: 345, tIn: C_I2 + 0.05, tOut: tJ - 0.1, html: 'MILCHSAFT<br>KANN <span class="y">REIZEN</span>' });
  ov.block({ top: 335, tIn: tJ + 0.2, tOut: tA2 - 0.1, html: 'MEHR <span class="y">FAKTEN</span>' });
  ov.block({ cls: 'hl xs', top: 478, tIn: tJ + 0.34, tOut: tA2 - 0.1, html: 'FRISCH AUS DER FABRIK' });
  const T = { kG: [...bG.el.querySelectorAll('b')], z: bZ.el.querySelector('.n'), p: bP.el.querySelector('.n') };

  const AN = {}, an = (n) => (AN[n] = anker2d(-500, -500));
  ov.tag({ html: 'HAWAII', cls: 'dark', anchor: an('hawaii'), off: [0, 230], tIn: t1919 + 0.3, tOut: C_D2 - 0.1 });
  ov.tag({ html: 'RIESIGE MENGEN', cls: 'yel', anchor: an('berg'), off: [0, 180], tIn: tRies, tOut: tF - 0.12 });
  ov.tag({ html: 'IN DEN USA', cls: 'dark', anchor: an('usa'), off: [0, 0], tIn: tNotruf + 0.2, tOut: C_F1 - 0.1 });
  ov.tag({ html: 'MILCHSAFT', cls: 'yel', anchor: an('milch'), off: [-230, 60], tIn: tMilch, tOut: tJ - 0.12 });

  return { Z, scA, pfA, blA, ringB, pfB, FW, scC, kal, KL, blD, BB, raE, TEL, pfG, waH, krH, fuH, ring, ringBg, pfH,
    tropf, glanz, lache, spr, fab, fl, ov, T, AN, sounds: SOUNDS };
}

function frame(t, c) {
  const sz = szene(t), tau = t >= tA2 ? t - DUR : t;
  for (const k in c.Z) c.Z[k].root.style.display = k === sz ? '' : 'none';
  c.fab.g.style.display = sz === 'J' ? '' : 'none';
  const A = c.AN, put = (n, K, x, y) => { const p = schirm(K, x, y); A[n].x = p[0]; A[n].y = p[1]; };

  if (sz === 'A') { const K = KA(tau); setzK(c.Z.A.w, K); const u = tau + 40;   // tau läuft am Ende negativ -> nahtloser Loop
    c.scA.update(u); c.pfA.set(540, 930, 1.05, u * 1.1);
    const hk = mod(tau + 1.2, 3.2) / 3.2, k = sstep(0, 1, hk);   // Blatt schwebt in Bögen von der Pflanze zur Fensterbank
    c.blA.set(lerp(720, 640, k) + 70 * Math.sin(hk * 7), lerp(960, 1250, k), 0.9, 60 + 140 * hk + 25 * Math.sin(hk * 7), Math.min(1, hk * 8) * Math.min(1, (1 - hk) * 8)); }
  if (sz === 'B') { const K = KB(t); setzK(c.Z.B.w, K);
    const f = eio(pr(t, tB + 0.05, 0.6)); c.pfB.set(540, 1000, lerp(0.92, 1.05, f) * (1 + 0.02 * Math.sin(t * 5)), t * 2.2); op(c.ringB, 0.6 + 0.4 * Math.sin(t * 4)); }
  if (sz === 'C') { const K = KC(t); setzK(c.Z.C.w, K); c.scC.update(t);
    c.FW.forEach((w, i) => { const an = pr(t, tUeb + i * 0.11 - 0.2, 0.25); op(w.licht, 0.15 + 0.85 * an);
      w.pf.set(w.x, w.y - 10, 0.25 * back(clamp(pr(t, tUeb + i * 0.11 - 0.2, 0.35))) + 0.0001, t * 1.5 + i); op(w.pf.g, an > 0 ? 1 : 0);
      const wk = pr(t, tWarn + i * 0.07, 0.3); w.w.set(w.x + 75, w.y - 140, 0.42 * back(wk) * (1 + 0.08 * puls(t, tGift, 0.4)), wk > 0 ? 1 : 0); }); }
  if (sz === 'D') { const K = KD(t); setzK(c.Z.D.w, K);
    const kk = back(clamp(pr(t, t1919 - 0.1, 0.4))); tr(c.kal, 400, 900, 0.8 + 0.2 * kk, -6 + 4 * Math.sin(t * 0.8));
    put('hawaii', K, 400, 900);
    c.KL.forEach(([k, x, y], i) => { const e = back(clamp(pr(t, tKind - 0.15 + i * 0.07, 0.3))); tr(k, 680 + x, 1350 + y - 60 * (1 - e), Math.max(0.001, e), 0); op(k, e > 0 ? 1 : 0); });
    const f = eio(pr(t, tBlatt - 0.3, 1.6)); c.blD.set(lerp(820, 690, f) + 60 * Math.sin(f * 6), lerp(640, 1105, f), 0.8, 30 + 120 * f, pr(t, tBlatt - 0.3, 0.15)); }
  if (sz === 'E') { const K = KE(t); setzK(c.Z.E.w, K);
    const sn = Math.sin(t * 9) * (0.5 + 0.5 * Math.sin(t * 1.3)), sw = Math.sin(t * 2.1);
    c.raE.set(370, 1230, 1.05, sn, sw);
    c.BB.forEach(([h, x, y, r], i) => { const e = back(clamp(pr(t, tRies - 0.1 + i * 0.035, 0.3))); h.set(x, y - 30 * (1 - e), 0.9 * e + 0.0001, r, e > 0 ? 1 : 0); });
    put('berg', K, 720, 1180); }
  if (sz === 'F') { const K = KF(t); setzK(c.Z.F.w, K);
    const n = c.TEL.length;
    c.TEL.forEach(([h, x, y, r], i) => { const t0 = tF + 0.1 + (i / n) * (t23 + 1.0 - tF - 0.1), e = back(clamp(pr(t, t0, 0.3)));
      h.set(x, y, 1.35 * e, 12 * Math.sin(t * 22 + r * 6) * Math.max(0, Math.sin(t * 3 + r * 6)) * (e >= 1 ? 1 : 0), e > 0 ? 1 : 0); });
    put('usa', K, 540, 1180);
    c.T.z.textContent = Math.round(23000 * eo3(pr(t, t23, 1.0))).toLocaleString('de-DE'); }
  if (sz === 'G') { const K = KG(t); setzK(c.Z.G.w, K);
    c.pfG.set(540, 1050, 1.0 * (1 + 0.02 * Math.sin(t * 5)), t * 1.7);
    c.T.kG.forEach((b, i) => { const p = puls(t, i ? tFakt2 : tMy2, 0.35); b.style.transform = `scale(${(1 + 0.1 * p).toFixed(4)})`; }); }
  if (sz === 'H') { const K = KH(t); setzK(c.Z.H.w, K);
    const teil1 = t < C_H1, teil3 = t >= C_H2;
    c.waH.set(540, 1110, 2.2 * (1 + 0.05 * puls(t, tMy3 + 0.1, 0.3)), teil1 ? 1 : 0);
    c.krH(540, 1120, teil1 ? pr(t, tMy3 + 0.15, 0.35) : 0);
    c.fuH.update(t, tMy3 + 0.1, 540, 1110, 1.6, 0.8);
    c.pfH.set(540, 1080, 0.8 * back(clamp(pr(t, C_H1, 0.4))) + 0.0001, t * 2); op(c.pfH.g, !teil1 && !teil3 ? 1 : 0);
    const v = 90 * eo3(pr(t, t90, 0.85)); op(c.ring, teil3 ? 1 : 0); op(c.ringBg, teil3 ? 1 : 0); c.ring.setAttribute('stroke-dashoffset', (100 - v).toFixed(2));
    c.T.p.textContent = Math.round(v) + ' %'; }
  if (sz === 'I') { const K = KI(t); setzK(c.Z.I.w, K);
    const g = eo3(pr(t, tMilch - 0.15, 0.6)), fall = clamp((t - tTropf) / 0.42), y0 = 1080 + 30 * g;
    const r = 8 + 32 * g, y = fall > 0 ? lerp(y0, 1350, fall * fall) : y0;
    if (fall < 1 && g > 0) { c.tropf.setAttribute('d', `M 560 ${(y - r * 1.9).toFixed(1)} Q ${(560 + r * 1.05).toFixed(1)} ${(y - r * 0.2).toFixed(1)} 560 ${(y + r).toFixed(1)} Q ${(560 - r * 1.05).toFixed(1)} ${(y - r * 0.2).toFixed(1)} 560 ${(y - r * 1.9).toFixed(1)} Z`); op(c.tropf, 1); c.glanz.setAttribute('cx', (552 - r * 0.3).toFixed(1)); c.glanz.setAttribute('cy', (y - r * 0.1).toFixed(1)); op(c.glanz, g > 0.2 ? 0.9 : 0); }
    else { op(c.tropf, 0); op(c.glanz, 0); }
    const l = eo3(pr(t, tAuf, 0.5)); c.lache.setAttribute('rx', (90 * l).toFixed(1)); c.lache.setAttribute('ry', (14 * l).toFixed(1));
    c.spr.update(t, tAuf, 560, 1360, 0.9, 0.7);
    put('milch', K, 560, y0); }
  if (sz === 'J') c.fab.update(t);

  let fk = 0, ff = FLUTEN[0]; for (const f of FLUTEN) { const k = (t - (f[0] - 0.2)) / 0.4; if (k > 0 && k < 1) { fk = k; ff = f; } }
  c.fl(fk, ff[1], ff[2]);
  c.ov.update(t, null, KAM2D);
}

boot({ DUR, build, frame });
