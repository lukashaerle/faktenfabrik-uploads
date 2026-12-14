// EPISODE (STIL FLACH, Nachtlauf 14.12.2026 17:30) – Mythos oder Fakt? #19: „Heute Nacht siehst du Sterne fallen.“ → MYTHOS (Auflösung erst am Ende).
// Quellen: NASA „Geminids“ (Ursprung 3200 Phaethon, 35 km/s, bis ca. 150/h unter dunklem Himmel, Teilchen verglühen in der Atmosphäre);
//          Sonntagsblatt 5.12.2026 (Maximum 14.12.2026, 4.–20.12. aktiv, realistisch 60–100/h unter dunklem Landhimmel, Gestein und Metall);
//          DLR 9.3.2026 (Meteoroide verglühen in 110 bis 60 km Höhe; „kleinste Teilchen“), DLR_next („winzig kleine Staubkörnchen“).
// PLAN (eine Handlung pro Absatz, Bewegung startet auf dem Wort):
//  1 Hook     · Winternacht über Hügeln/Tannen, Sternschnuppen zischen über den Himmel; „Mythos“ → Fahrt hoch in den Himmel.
//  2 Frage    · Türkis: großer funkelnder Stern pulsiert, Kacheln MYTHOS? / FAKT?.
//  3 Geminiden· Nachtblau: Schauer aus einem Punkt (Radiant), „100“: Zähler läuft 0→100 pro Stunde (Wow: Meteorschauer).
//  4 Dafür    · Grün-Nacht: ein Lichtpunkt funkelt wie ein Stern („funkeln“), „stürzen“: er stürzt schräg mit Leuchtspur nach unten.
//  5 Dagegen  · Orange: winziger Stern-Punkt („echter“) wächst bei „riesige“ zur riesigen Sonne, daneben die winzige Erde.
//  6 NASA     · Weltall: Leuchtspur rast vorbei („rasen“), Tacho-Nadel schlägt aus, Zähler 0→35 km/s.
//  7 Bitte    · Marken-Blau: Stern + Schnuppe, Kacheln MYTHOS / FAKT pulsen auf die Wörter.
//  8 Urteil   · Stempel MYTHOS (whoosh+thud) auf rotem Grund mit durchgestrichenem Stern; „winzige“: Makro auf ein Körnchen aus Gestein mit Metall-Flecken.
//  9 Verglühen· Seitenschnitt der Lufthülle: Körnchen fällt, glüht ab 110 km auf (Funken, Plasma-Spur) und ist bei 60 km weg; Etiketten 110 KM / 60 KM / DLR.
// 10 Ende     · Fabrik-Abspann „Mehr Fakten frisch aus der Fabrik“, „Also“ → zurück ins Startbild (Loop).
import { boot } from '../stil3d/core/boot.js';
import { Overlay } from '../stil3d/core/overlay.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { clamp, lerp, pr, sstep, eo3, eio, back, mulberry32 } from '../stil3d/core/util.js';
import { S, F, buehne2d, KAM2D, anker2d, flut, schnee, tannen, huegel } from '../flach/flach.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);

// ---------- Zeitplan
const tB = absatz(2) - 0.05, tC = absatz(3) - 0.07, tD = absatz(4) - 0.06, tE = absatz(5) - 0.05, tF = absatz(6) - 0.05, tG = absatz(7) - 0.05;
const tH = absatz(8) - 0.04, tI = absatz(9) - 0.05, tJ = absatz(10) - 0.05, tA2 = wt('Also') - 0.05;
const tMy1 = wt('Mythos'), tGem = wt('Geminiden'), t100 = wt('100'), tStunde = wt('Stunde');
const tFunk = wt('funkeln'), tStuerz = wt('stürzen'), tEcht = wt('echter'), tRies = wt('riesige'), tSonne = wt('Sonne');
const tNasa = wt('NASA'), tRasen = wt('rasen'), t35 = wt('35'), tSek = wt('Sekunde');
const tKomm = wt('Kommentare'), tMy2 = wt('Mythos', 1), tFakt2 = wt('Fakt', 1), tAnt = wt('Antwort'), tMy3 = wt('Mythos', 2);
const tWinz = wt('winzige'), tGest = wt('Gestein'), tMet = wt('Metall'), tVergl = wt('verglühen'), t60 = wt('60'), t110 = wt('110'), tHoehe = wt('Höhe'), tDLR = wt('DLR');
const szene = (t) => (t < tB ? 'A' : t < tC ? 'B' : t < tD ? 'C' : t < tE ? 'D' : t < tF ? 'E' : t < tG ? 'F' : t < tH ? 'G' : t < tI ? 'H' : t < tJ ? 'I' : t < tA2 ? 'J' : 'A');
const FLUTEN = [[tB, '#1d6b74', F.gelb], [tC, '#1a2a6b', F.gelb], [tD, '#14583f', '#ffe9a8'], [tE, '#c2591f', F.gelb], [tF, '#120a3a', '#ffffff'],
  [tG, F.marke, F.gelb], [tH, '#7a1420', F.gelb], [tI, '#0b3a5a', '#ffffff'], [tJ, F.gelb, F.tinte], [tA2, '#141a3a', F.gelb]];

// Schnitte (neue Einstellung)
const C_A0 = 1.4, C_A = tMy1 - 0.02, C_C1 = t100 - 0.08, C_D1 = tFunk - 0.06, C_D2 = tStuerz - 0.08, C_E1 = tEcht - 0.06, C_E2 = tRies - 0.06;
const C_F1 = tRasen - 0.06, C_F2 = tSek - 0.08, C_G1 = tKomm - 0.06, C_G = tMy2 - 0.05, C_H0 = tMy3 - 0.25, C_H1 = tWinz - 0.08, C_H2 = tGest - 0.08;
const C_I1 = t60 - 0.08, C_I2 = tHoehe - 0.06, C_I3 = tDLR - 0.08;
window.__ffSchnitte = [C_A0, C_A, tB, tC, C_C1, tD, C_D1, C_D2, tE, C_E1, C_E2, tF, C_F1, C_F2, tG, C_G1, C_G, tH, C_H0, C_H1, C_H2, tI, C_I1, C_I2, C_I3, tJ, tA2];

// ---------- Töne
const SOUNDS = [], ton = (t, art, g = 0.6) => SOUNDS.push([+t.toFixed(3), art, g]);
ton(0.3, 'swipe', 0.35); ton(C_A0, 'swipe', 0.35); ton(C_A, 'whoosh', 0.4);
FLUTEN.forEach(([t]) => ton(t - 0.12, 'whoosh', 0.55));
ton(tB + 0.2, 'pop', 0.5); ton(tB + 0.35, 'pop', 0.5);
ton(tGem, 'swipe', 0.4); ton(tGem + 0.5, 'swipe', 0.35); for (let i = 0; i < 8; i++) ton(t100 + i * 0.12, 'tick', 0.4); ton(t100 + 1.0, 'ding', 0.5); ton(tStunde, 'pop', 0.4);
ton(tFunk, 'ding', 0.4); ton(tStuerz, 'swipe', 0.5); ton(tStuerz + 0.9, 'hit', 0.3);
ton(tEcht, 'pop', 0.45); ton(tRies, 'swipe', 0.45); ton(tSonne, 'hit', 0.35);
ton(tNasa, 'pop', 0.45); ton(tRasen, 'swipe', 0.55); for (let i = 0; i < 8; i++) ton(t35 + i * 0.12, 'tick', 0.45); ton(t35 + 1.0, 'ding', 0.55);
ton(tG + 0.3, 'pop', 0.5); ton(tMy2, 'pop', 0.55); ton(tFakt2, 'pop', 0.55);
ton(tAnt, 'tick', 0.4); ton(tMy3 - 0.2, 'whoosh', 0.55); ton(tMy3 + 0.1, 'thud', 0.9);
ton(tWinz, 'pop', 0.45); ton(tGest, 'pop', 0.45); ton(tMet, 'pop', 0.45);
ton(tVergl, 'swipe', 0.45); ton(t110, 'hit', 0.35); ton(t60, 'pop', 0.4); ton(tHoehe, 'pop', 0.4); ton(tDLR, 'pop', 0.45);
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
const sternPfad = (r1, r2, n = 5) => { let d = ''; for (let i = 0; i < n * 2; i++) { const a = -Math.PI / 2 + (i * Math.PI) / n, r = i % 2 ? r2 : r1; d += (i ? ' L ' : 'M ') + (Math.cos(a) * r).toFixed(1) + ' ' + (Math.sin(a) * r).toFixed(1); } return d + ' Z'; };

// Sterne, update(t, k)
function sterne(p, { n = 40, seed = 5, x0 = -300, w = 1700, y0 = 150, h = 950 } = {}) {
  const r = mulberry32(seed), g = S('g', {}, p), ST = [];
  for (let i = 0; i < n; i++) ST.push({ c: S('circle', { cx: x0 + r() * w, cy: y0 + r() * h, r: 2 + r() * 3.5, fill: '#ffffff' }, g), ph: r() * 6 });
  return (t, k = 1) => ST.forEach((q) => op(q.c, k * (0.35 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.2 + q.ph)))));
}
// Sternschnuppe: Leuchtspur + Kopf. set(x, y, winkelGrad, laenge, opacity, s)
function schnuppe(p, { farbe = '#ffffff', kopf = '#fff6d0', breite = 10 } = {}) {
  const g = S('g', {}, p);
  const sw = S('rect', { x: -1, y: -breite / 2, width: 1, height: breite, rx: breite / 2, fill: 'url(#fl-schweif)' }, g);
  S('circle', { r: breite * 2.4, fill: farbe, opacity: 0.25 }, g); S('circle', { r: breite * 0.95, fill: kopf }, g);
  return { g, set(x, y, w, L, o = 1, s = 1) { tr(g, x, y, s, w); sw.setAttribute('x', (-L).toFixed(1)); sw.setAttribute('width', L.toFixed(1)); op(g, o); } };
}
// Schwarm aus Schnuppen, jede lebt dauer s. update(t, dichte 0..1)
function schwarm(p, { n = 14, seed = 9, radiant = null, x0 = -100, x1 = 1180, y0 = 120, y1 = 900, winkel = 35, dauer = 0.7, takt = 2.6 } = {}) {
  const r = mulberry32(seed), M = [];
  for (let i = 0; i < n; i++) M.push({ s: schnuppe(p, { breite: 6 + r() * 6 }), ph: r() * takt, x: lerp(x0, x1, r()), y: lerp(y0, y1, r()), w: winkel + (r() - 0.5) * 16, L: 220 + r() * 260, a: r() * Math.PI * 2, d: 260 + r() * 520 });
  return (t, dichte = 1) => M.forEach((m, i) => {
    const u = mod(t + m.ph, takt) / dauer, aktiv = i < M.length * dichte;
    if (u >= 1 || !aktiv) { op(m.s.g, 0); return; }
    const k = eo3(u), o = Math.sin(Math.PI * u);
    if (radiant) { const [rx, ry] = radiant, d0 = 60 + m.d * 0.25, d1 = d0 + m.d * k; const x = rx + Math.cos(m.a) * d1, y = ry + Math.sin(m.a) * d1;
      m.s.set(x, y, (m.a * 180) / Math.PI, Math.min(m.L, m.d * k + 40), o); }
    else { const rad = (m.w * Math.PI) / 180, dist = 520 * k; m.s.set(m.x + Math.cos(rad) * dist, m.y + Math.sin(rad) * dist, m.w, m.L * (0.3 + 0.7 * k), o); }
  });
}
// Funken (Stern-Burst). update(t, t0, x, y, s, d)
function funken(p, { n = 14, seed = 4, farben = [F.gelb, '#ffffff', '#ff9a2e'] } = {}) {
  const r = mulberry32(seed), g = S('g', {}, p), P = [];
  for (let i = 0; i < n; i++) P.push({ c: S('circle', { fill: farben[i % farben.length] }, g), a: (i / n) * Math.PI * 2 + r() * 0.3, v: 120 + r() * 160, rr: 4 + r() * 6 });
  return { g, update(t, t0, x, y, s = 1, d = 0.7) {
    const k = (t - t0) / d; if (k <= 0 || k >= 1) { g.style.display = 'none'; return; } g.style.display = '';
    for (const q of P) { const e = eo3(k); q.c.setAttribute('cx', (x + Math.cos(q.a) * q.v * e * s).toFixed(1)); q.c.setAttribute('cy', (y + Math.sin(q.a) * q.v * e * s + 60 * k * k * s).toFixed(1));
      q.c.setAttribute('r', (q.rr * (1 - k) * s).toFixed(1)); q.c.setAttribute('opacity', (1 - k).toFixed(3)); } } };
}
// Kreuz (rote Striche, zeichnen sich mit k)
function kreuz(p, r = 90) {
  const g = S('g', { stroke: F.rot, 'stroke-width': 22, 'stroke-linecap': 'round' }, p), a = S('line', {}, g), b = S('line', {}, g);
  const L = (l, x1, y1, x2, y2, o) => { l.setAttribute('x1', x1); l.setAttribute('y1', y1); l.setAttribute('x2', x2.toFixed(1)); l.setAttribute('y2', y2.toFixed(1)); l.setAttribute('opacity', o); };
  return (x, y, k) => { tr(g, x, y, 1, 0); const u = clamp(k * 2), v = clamp(k * 2 - 1); L(a, -r, -r, -r + 2 * r * u, -r + 2 * r * u, u > 0 ? 1 : 0); L(b, r, -r, r - 2 * r * v, -r + 2 * r * v, v > 0 ? 1 : 0); };
}
// Großer Stern (5 Zacken) mit Hof. set(x, y, s, rot, glanz)
function stern(p, { farbe = '#ffd56a', hell = '#fff1b8' } = {}) {
  const g = S('g', {}, p);
  const hof = S('circle', { r: 260, fill: hell, opacity: 0.12 }, g);
  S('path', { d: sternPfad(190, 82), fill: '#000', opacity: 0.2, transform: 'translate(10,14)' }, g);
  S('path', { d: sternPfad(190, 82), fill: farbe }, g); S('path', { d: sternPfad(110, 48), fill: hell, transform: 'translate(-10,-12)' }, g);
  return { g, set(x, y, s, rot = 0, gl = 0.5) { tr(g, x, y, s, rot); hof.setAttribute('r', (220 + 80 * gl).toFixed(1)); hof.setAttribute('opacity', (0.08 + 0.14 * gl).toFixed(3)); } };
}
// Funkel-Punkt (kleiner Stern mit Kreuzstrahlen). set(x, y, s, o, rot)
function funkel(p, farbe = '#ffffff') {
  const g = S('g', {}, p);
  S('circle', { r: 46, fill: farbe, opacity: 0.18 }, g);
  S('path', { d: 'M 0 -70 Q 6 -6 70 0 Q 6 6 0 70 Q -6 6 -70 0 Q -6 -6 0 -70 Z', fill: farbe }, g); S('circle', { r: 12, fill: '#ffffff' }, g);
  return { g, set(x, y, s, o = 1, r = 0) { tr(g, x, y, s, r); op(g, o); } };
}
// Sonne mit Strahlen-Kranz. set(x, y, s, glut, rot)
function sonne(p, defs, id) {
  const g = S('g', {}, p);
  const rg = S('radialGradient', { id: 'sh' + id }, defs); S('stop', { offset: 0, 'stop-color': '#ffd27a', 'stop-opacity': 0.55 }, rg); S('stop', { offset: 1, 'stop-color': '#ffd27a', 'stop-opacity': 0 }, rg);
  const hof = S('circle', { r: 230, fill: `url(#sh${id})` }, g);
  const kranz = S('g', {}, g); for (let i = 0; i < 12; i++) S('rect', { x: -9, y: -150, width: 18, height: 40, rx: 9, fill: '#ffcf4a', transform: `rotate(${i * 30})` }, kranz);
  S('circle', { r: 100, fill: '#ffb83d' }, g); S('circle', { cx: -22, cy: -22, r: 66, fill: '#ffd56a' }, g);
  for (const [x, y, r] of [[30, 34, 12], [-40, 40, 8], [48, -20, 7]]) S('circle', { cx: x, cy: y, r, fill: '#ff9a2e', opacity: 0.7 }, g);
  return { g, set(x, y, s, gl = 1, rot = 0) { tr(g, x, y, s, 0); kranz.setAttribute('transform', `rotate(${rot.toFixed(2)})`); op(hof, gl); } };
}
// Erde (klein). set(x, y, s)
function erde(p, defs) {
  const g = S('g', {}, p), cp = S('clipPath', { id: 'erdeK' }, defs); S('circle', { r: 70 }, cp);
  const kg = S('g', { 'clip-path': 'url(#erdeK)' }, g); S('circle', { r: 70, fill: '#2f7fd6' }, kg);
  for (const [x, y, rx, ry] of [[-30, -20, 30, 20], [20, 25, 26, 16], [50, -30, 18, 22], [-60, 30, 20, 14]]) S('ellipse', { cx: x, cy: y, rx, ry, fill: '#3fbf7a' }, kg);
  S('path', { d: 'M 0 -70 A 70 70 0 0 1 0 70 A 40 70 0 0 0 0 -70 Z', fill: '#000', opacity: 0.35 }, kg);
  return { g, set(x, y, s) { tr(g, x, y, Math.max(0.001, s), 0); } };
}
// Tacho mit Nadel. set(x, y, s, wert 0..1)
function tacho(p) {
  const g = S('g', {}, p), R = 230;
  S('path', { d: `M ${-R} 0 A ${R} ${R} 0 0 1 ${R} 0`, fill: 'none', stroke: '#0b0a26', 'stroke-width': 64, 'stroke-linecap': 'round' }, g);
  const bogen = S('path', { d: `M ${-R} 0 A ${R} ${R} 0 0 1 ${R} 0`, fill: 'none', stroke: F.gelb, 'stroke-width': 40, 'stroke-linecap': 'round', pathLength: 100, 'stroke-dasharray': 100 }, g);
  for (let i = 0; i <= 10; i++) S('rect', { x: -4, y: -R - 60, width: 8, height: i % 5 ? 18 : 32, rx: 4, fill: '#f5f2e9', opacity: 0.7, transform: `rotate(${-90 + i * 18})` }, g);
  const nadel = S('g', {}, g); S('path', { d: `M -12 0 L 0 ${-R + 26} L 12 0 Z`, fill: F.rot }, nadel); S('circle', { r: 26, fill: '#f5f2e9' }, g); S('circle', { r: 10, fill: F.rot }, g);
  return { g, set(x, y, s, v) { tr(g, x, y, s, 0); nadel.setAttribute('transform', `rotate(${(-90 + 180 * clamp(v)).toFixed(2)})`); bogen.setAttribute('stroke-dashoffset', (100 * (1 - clamp(v))).toFixed(2)); } };
}
// Körnchen aus Gestein mit Metall-Flecken (unregelmäßig). set(x, y, s, rot, glut 0..1)
function koernchen(p, seed = 6) {
  const r = mulberry32(seed), g = S('g', {}, p); let d = '';
  for (let i = 0; i < 11; i++) { const a = (i / 11) * Math.PI * 2, rr = 100 * (0.78 + 0.32 * r()); d += (i ? ' L ' : 'M ') + (Math.cos(a) * rr).toFixed(1) + ' ' + (Math.sin(a) * rr * 0.86).toFixed(1); } d += ' Z';
  const glut = S('path', { d, fill: '#ff9a2e', opacity: 0, transform: 'scale(1.35)' }, g);
  S('path', { d, fill: '#5d5147' }, g); S('path', { d, fill: '#8a7a6a', transform: 'translate(-14,-16) scale(0.72)' }, g);
  const fl = []; for (const [x, y, rr] of [[-30, 20, 14], [34, -26, 11], [10, 44, 9], [-48, -30, 8], [52, 22, 7]]) fl.push(S('ellipse', { cx: x, cy: y, rx: rr, ry: rr * 0.7, fill: '#c9d2dc' }, g));
  for (const [x, y, rr] of [[-6, -40, 6], [-60, 10, 5], [40, 50, 5]]) S('circle', { cx: x, cy: y, r: rr, fill: '#3e352d' }, g);
  const heiss = S('path', { d, fill: '#ffcf4a', opacity: 0 }, g);
  return { g, metall: fl, set(x, y, s, rot = 0, gl = 0) { tr(g, x, y, s, rot); glut.setAttribute('opacity', (0.55 * gl).toFixed(3)); heiss.setAttribute('opacity', (0.75 * gl).toFixed(3)); } };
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
// Winterlandschaft (Hügel, Tannen, Schneeboden)
function winterland(p, seed = 3, y = 1250) {
  const g = S('g', {}, p);
  huegel(g, { x0: -400, x1: 1500, y: y - 10, seed: seed + 1, farbe: '#1c2a4a', breite: [260, 420], hoehe: [50, 90] });
  tannen(g, { x0: -300, x1: 1400, y: y - 6, seed: seed + 2, farbe: '#123044', kappe: '#dfe9f2', abstand: [40, 110], hoehe: [70, 130] });
  S('rect', { x: -600, y, width: 2300, height: 900, fill: '#dfe9f2' }, g); S('rect', { x: -600, y, width: 2300, height: 22, fill: '#ffffff' }, g);
  S('rect', { x: -600, y: y + 60, width: 2300, height: 900, fill: '#5a6f96' }, g); S('rect', { x: -600, y: y + 200, width: 2300, height: 900, fill: '#3e5078' }, g);
  return g;
}

// ---------- Kameras
const KA = kam([[-3, 540, 1000, 1], [C_A0, 460, 960, 1.1], [C_A, 600, 820, 1.28]]);
const KB = kam([[tB, 540, 1060, 1.0]]);
const KC = kam([[tC, 540, 1000, 1.0], [C_C1, 540, 980, 1.12]]);
const KD = kam([[tD, 540, 1040, 1.0], [C_D1, 640, 860, 1.4], [C_D2, 560, 1000, 1.0]]);
const KE = kam([[tE, 540, 1060, 1.0], [C_E1, 380, 1060, 1.6], [C_E2, 560, 1080, 0.95]]);
const KF = kam([[tF, 540, 1060, 1.0], [C_F1, 540, 1040, 1.08], [C_F2, 540, 1100, 1.2]]);
const KG = kam([[tG, 540, 1060, 1.12], [C_G1, 540, 1040, 1.0], [C_G, 540, 1050, 1.06]]);
const KH = kam([[tH, 540, 1060, 1.0], [C_H0, 540, 1040, 1.1], [C_H1, 540, 1060, 1.0], [C_H2, 520, 1060, 1.2]]);
const KI = kam([[tI, 540, 1060, 1.0], [C_I1, 520, 1100, 1.1], [C_I2, 560, 1060, 1.0], [C_I3, 540, 1080, 1.08]]);

// Atmosphäre-Szene: y-Werte der Höhenlinien
const Y110 = 860, Y60 = 1180, YBODEN = 1330;
// Fallbahn des Körnchens in Szene I (Welt-Koordinaten), k 0..1
const fallI = (k) => [lerp(260, 820, k), lerp(560, 1230, k)];
const kEin = (Y110 - 560) / (1230 - 560), kAus = (Y60 - 560) / (1230 - 560);
const fT0 = tVergl - 0.1, fD = tDLR - tVergl - 0.2;
const zeitBei = (kk) => { let lo = 0, hi = 1; for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; if (eio(m) < kk) lo = m; else hi = m; } return fT0 + lo * fD; };
const tIn = zeitBei(kEin), tAus = zeitBei(kAus);

async function build() {
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const { svg, defs } = buehne2d({});
  const sg = S('linearGradient', { id: 'fl-schweif', x1: 0, y1: 0, x2: 1, y2: 0 }, defs);
  S('stop', { offset: 0, 'stop-color': '#ffffff', 'stop-opacity': 0 }, sg); S('stop', { offset: 1, 'stop-color': '#fff6d0', 'stop-opacity': 0.95 }, sg);
  const Z = {};
  const welt = (id, bg) => { const root = S('g', {}, svg); S('rect', { width: 1080, height: 1920, fill: bg }, root); const w = S('g', {}, root); Z[id] = { root, w }; return Z[id]; };

  // A – Winternacht mit Sternschnuppen
  const A = welt('A', grad(defs, 'hA', [[0, '#070a24'], [0.5, '#1a1a5a'], [0.66, '#3a2a7a']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, A.w);
  const stA = sterne(A.w, { n: 60, seed: 4, y0: 80, h: 1050 });
  const swA = schwarm(A.w, { n: 7, seed: 11, x0: -80, x1: 900, y0: 200, y1: 900, winkel: 32, dauer: 0.9, takt: 2.2 });
  const heldA = schnuppe(A.w, { breite: 16 });
  winterland(A.w, 3);
  const scA = schnee(A.w, { n: 40, x0: -200, y0: 0, w: 1500, h: 1500, seed: 3, r: [3, 6] });

  // B – Frage
  const B = welt('B', grad(defs, 'hB', [[0, '#0b2a33'], [1, '#1d6b74']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, B.w);
  const ringB = S('circle', { cx: 540, cy: 1060, r: 360, fill: '#7ff0e6', opacity: 0.08 }, B.w);
  const stB = stern(B.w);

  // C – Geminiden-Schauer
  const C = welt('C', grad(defs, 'hC', [[0, '#05081f'], [0.6, '#1a2a6b'], [0.75, '#3a3a8a']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, C.w);
  const stC = sterne(C.w, { n: 70, seed: 7, y0: 60, h: 1150 });
  const swC = schwarm(C.w, { n: 22, seed: 23, radiant: [560, 860], dauer: 0.75, takt: 1.6 });
  const radC = funkel(C.w, '#bfe0ff');
  winterland(C.w, 8, 1330);

  // D – Funkelt wie ein Stern, stürzt
  const D = welt('D', grad(defs, 'hD', [[0, '#04140f'], [0.6, '#0f3a2c'], [0.78, '#14583f']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, D.w);
  const stD = sterne(D.w, { n: 55, seed: 9, y0: 100, h: 1100 });
  const schD = schnuppe(D.w, { breite: 18 }), fuD = funkel(D.w, '#fff1b8');
  huegel(D.w, { x0: -400, x1: 1500, y: 1320, seed: 31, farbe: '#0b2a20', breite: [260, 420], hoehe: [60, 100] });
  tannen(D.w, { x0: -300, x1: 1400, y: 1330, seed: 32, farbe: '#08201a', kappe: '#cfe6dc', abstand: [40, 100], hoehe: [80, 150] });
  S('rect', { x: -600, y: 1326, width: 2300, height: 900, fill: '#cfe6dc' }, D.w); S('rect', { x: -600, y: 1386, width: 2300, height: 900, fill: '#2f5a4c' }, D.w);

  // E – Stern = riesige Sonne
  const E = welt('E', grad(defs, 'hE', [[0, '#2a1006'], [0.6, '#6b2a0e'], [1, '#c2591f']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, E.w);
  const stE = sterne(E.w, { n: 30, seed: 13, y0: 400, h: 1100 });
  const fuE = funkel(E.w), soE = sonne(E.w, defs, 'E'), erE = erde(E.w, defs);

  // F – NASA: Leuchtspur rast, Tacho
  const Fz = welt('F', grad(defs, 'hF', [[0, '#05041a'], [1, '#120a3a']]));
  const stF = sterne(Fz.w, { n: 80, seed: 21, y0: 100, h: 1700 });
  const raseF = schnuppe(Fz.w, { breite: 22 }), taF = tacho(Fz.w);

  // G – Bitte (Marken-Blau)
  const G = welt('G', F.marke);
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, G.w);
  S('rect', { x: -600, y: 1500, width: 2300, height: 900, fill: '#123f7c' }, G.w);
  const stG = stern(G.w), schG = schnuppe(G.w, { breite: 14 });

  // H – Urteil + Körnchen
  const H = welt('H', grad(defs, 'hH', [[0, '#1a0408'], [1, '#7a1420']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, H.w);
  const stH2 = sterne(H.w, { n: 40, seed: 41, y0: 700, h: 800 });
  const stH = stern(H.w), krH = kreuz(H.w, 150), koH = koernchen(H.w, 6), fuH = funken(H.w, { seed: 13, n: 16 });

  // I – Lufthülle im Schnitt
  const I = welt('I', grad(defs, 'hI', [[0, '#030818'], [0.35, '#0b2a5a'], [0.62, '#1f6fa8'], [0.7, '#5ab8e6']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, I.w);
  const stI = sterne(I.w, { n: 40, seed: 51, y0: 100, h: 600 });
  const band = S('rect', { x: -600, y: Y110, width: 2300, height: Y60 - Y110, fill: '#7fd0ff', opacity: 0.12 }, I.w);
  S('line', { x1: -600, y1: Y110, x2: 1700, y2: Y110, stroke: '#f5f2e9', 'stroke-width': 6, 'stroke-dasharray': '22 14', opacity: 0.7 }, I.w);
  S('line', { x1: -600, y1: Y60, x2: 1700, y2: Y60, stroke: '#f5f2e9', 'stroke-width': 6, 'stroke-dasharray': '22 14', opacity: 0.7 }, I.w);
  S('ellipse', { cx: 540, cy: YBODEN + 1500, rx: 2600, ry: 1500, fill: '#2f7fd6' }, I.w);
  S('ellipse', { cx: 540, cy: YBODEN + 1530, rx: 2600, ry: 1500, fill: '#3fbf7a' }, I.w);
  tannen(I.w, { x0: -300, x1: 1400, y: YBODEN + 40, seed: 52, farbe: '#1c5a3a', kappe: '#dfe9f2', abstand: [50, 120], hoehe: [40, 80] });
  const spurI = S('path', { fill: 'none', stroke: '#ffcf4a', 'stroke-width': 26, 'stroke-linecap': 'round', opacity: 0 }, I.w);
  const spurI2 = S('path', { fill: 'none', stroke: '#ffffff', 'stroke-width': 9, 'stroke-linecap': 'round', opacity: 0 }, I.w);
  const koI = koernchen(I.w, 8), fuI = [funken(I.w, { seed: 61, n: 14 }), funken(I.w, { seed: 62, n: 14 }), funken(I.w, { seed: 63, n: 18 })];

  const fab = fabrik(svg), fl = flut(svg);

  // ---------- Text (HTML)
  const ov = new Overlay(DATA, { chip: 'Mythos oder Fakt?', folge: 19 });
  const hook = 'HEUTE NACHT<br>FALLEN <span class="y">STERNE?</span>';
  ov.block({ html: hook, cls: 'hl s', top: 335, tIn: -1, tOut: tMy1 - 0.22 });
  ov.block({ html: hook, cls: 'hl s', top: 335, tIn: tA2 + 0.25, tOut: 99 });
  ov.block({ html: 'MYTHOS<br>ODER <span class="y">FAKT?</span>', cls: 'hl s', top: 335, tIn: tMy1, tOut: tB - 0.1 });
  ov.block({ cls: 'wahl', top: 345, tIn: tB + 0.1, tOut: tC - 0.08, html: '<div class="l">WAS GLAUBST DU?</div><div class="row"><b class="m">MYTHOS?</b><b class="f">FAKT?</b></div>' });
  ov.block({ cls: 'hl xs', top: 345, tIn: tC + 0.2, tOut: C_C1 - 0.2, html: 'HEUTE:<br>DIE <span class="y">GEMINIDEN</span>' });
  const bZ = ov.block({ cls: 'zahl', top: 330, tIn: C_C1 + 0.05, tOut: tD - 0.1, html: '<div class="u">BIS ZU</div><div class="n">0</div><div class="u">LICHTSPUREN PRO STUNDE</div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tD + 0.15, tOut: C_D1 - 0.2, html: 'DAFÜR<br><span class="y">SPRICHT</span>' });
  ov.block({ cls: 'hl xs', top: 345, tIn: C_D1 + 0.05, tOut: C_D2 - 0.15, html: 'FUNKELT<br>WIE EIN <span class="y">STERN</span>' });
  ov.block({ cls: 'hl xs', top: 345, tIn: C_D2 + 0.05, tOut: tE - 0.1, html: 'UND STÜRZT<br>NACH <span class="y">UNTEN</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tE + 0.15, tOut: C_E2 - 0.2, html: '<span class="y">DAGEGEN</span>' });
  ov.block({ cls: 'hl xs', top: 345, tIn: C_E2 + 0.05, tOut: tF - 0.1, html: 'EIN STERN IST<br>EINE <span class="y">SONNE</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tF + 0.15, tOut: t35 - 0.3, html: 'TEMPO-<br><span class="y">MESSUNG</span>' });
  const bK = ov.block({ cls: 'zahl', top: 330, tIn: t35 - 0.15, tOut: tG - 0.1, html: '<div class="n">0</div><div class="u">KILOMETER PRO SEKUNDE</div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tG + 0.2, tOut: C_G - 0.25, html: 'WAS TIPPT<br>IHR, <span class="y">CREW?</span>' });
  const bG = ov.block({ cls: 'wahl', top: 345, tIn: C_G + 0.05, tOut: tH - 0.08, html: '<div class="l">CREW, IN DIE KOMMENTARE:</div><div class="row"><b class="m">MYTHOS</b><b class="f">FAKT</b></div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tH + 0.15, tOut: tMy3 - 0.2, html: 'DIE <span class="y">ANTWORT</span>' });
  ov.stamp({ text: 'MYTHOS', kind: 'rot', top: 400, tIn: tMy3 + 0.1, tOut: C_H1 - 0.1 });
  ov.block({ cls: 'hl xs', top: 345, tIn: C_H1 + 0.05, tOut: tI - 0.1, html: 'WINZIGE<br><span class="y">KÖRNCHEN</span>' });
  ov.block({ cls: 'hl xs', top: 345, tIn: tI + 0.15, tOut: C_I3 - 0.15, html: 'VERGLÜHT IN<br>DER <span class="y">LUFT</span>' });
  ov.block({ cls: 'hl xs', top: 345, tIn: C_I3 + 0.05, tOut: tJ - 0.1, html: '60 BIS 110 KM<br><span class="y">HÖHE</span>' });
  ov.block({ top: 335, tIn: tJ + 0.2, tOut: tA2 - 0.1, html: 'MEHR <span class="y">FAKTEN</span>' });
  ov.block({ cls: 'hl xs', top: 478, tIn: tJ + 0.34, tOut: tA2 - 0.1, html: 'FRISCH AUS DER FABRIK' });
  const T = { kG: [...bG.el.querySelectorAll('b')], z: bZ.el.querySelector('.n'), k: bK.el.querySelector('.n') };

  const AN = {}, an = (n) => (AN[n] = anker2d(-500, -500));
  ov.tag({ html: 'STERN', cls: 'dark', anchor: an('stern'), off: [0, 170], tIn: tEcht + 0.1, tOut: C_E2 - 0.1 });
  ov.tag({ html: 'ERDE', cls: 'dark', anchor: an('erde'), off: [0, 130], tIn: tRies + 0.4, tOut: tF - 0.12 });
  ov.tag({ html: 'NASA', cls: 'dark', anchor: an('nasa'), off: [0, -390], tIn: tNasa, tOut: t35 - 0.1 });
  ov.tag({ html: 'GESTEIN', cls: 'dark', anchor: an('gest'), off: [-210, 210], tIn: tGest, tOut: tI - 0.12 });
  ov.tag({ html: 'METALL', cls: 'yel', anchor: an('met'), off: [210, -170], tIn: tMet, tOut: tI - 0.12 });
  ov.tag({ html: '110 KM', cls: 'dark', anchor: an('h110'), off: [0, -70], tIn: t110, tOut: C_I3 - 0.1 });
  ov.tag({ html: '60 KM', cls: 'dark', anchor: an('h60'), off: [0, 70], tIn: t60, tOut: C_I3 - 0.1 });
  ov.tag({ html: 'DLR', cls: 'yel', anchor: an('dlr'), off: [-220, 120], tIn: tDLR, tOut: tJ - 0.12 });

  return { Z, stA, swA, heldA, scA, ringB, stB, stC, swC, radC, stD, fuD, schD, stE, fuE, soE, erE, stF, raseF, taF, stG, schG,
    stH, krH, koH, fuH, stH2, stI, band, spurI, spurI2, koI, fuI, fab, fl, ov, T, AN, sounds: SOUNDS };
}

function frame(t, c) {
  const sz = szene(t), tau = t >= tA2 ? t - DUR : t;
  for (const k in c.Z) c.Z[k].root.style.display = k === sz ? '' : 'none';
  c.fab.g.style.display = sz === 'J' ? '' : 'none';
  const A = c.AN, put = (n, K, x, y) => { const p = schirm(K, x, y); A[n].x = p[0]; A[n].y = p[1]; };

  if (sz === 'A') { const K = KA(tau); setzK(c.Z.A.w, K); const u = tau + 40;   // tau läuft am Ende negativ -> nahtloser Loop
    c.stA(u, 0.9); c.swA(u, 1); c.scA.update(u);
    const hk = mod(tau + 0.8, 2.4) / 1.6; // Held-Schnuppe: bei t = 0 mitten im Flug
    if (hk < 1) { const k = eo3(hk); c.heldA.set(lerp(160, 860, k), lerp(520, 900, k), 28, 520 * (0.4 + 0.6 * k), Math.sin(Math.PI * clamp(hk * 0.9 + 0.1))); } else op(c.heldA.g, 0); }
  if (sz === 'B') { const K = KB(t); setzK(c.Z.B.w, K);
    const f = eio(pr(t, tB + 0.1, 0.7)); c.stB.set(540, 1080, lerp(0.9, 1.15, f) * (1 + 0.04 * Math.sin(t * 6)), 6 * Math.sin(t * 1.5), 0.5 + 0.5 * Math.sin(t * 5)); op(c.ringB, 0.6 + 0.4 * Math.sin(t * 4)); }
  if (sz === 'C') { const K = KC(t); setzK(c.Z.C.w, K); c.stC(t, 1);
    c.swC(t, lerp(0.35, 1, eio(pr(t, tGem, 2.4))));
    c.radC.set(560, 860, 0.7 + 0.15 * Math.sin(t * 6), 1, t * 20);
    c.T.z.textContent = String(Math.round(100 * eo3(pr(t, t100, 1.0)))); }
  if (sz === 'D') { const K = KD(t); setzK(c.Z.D.w, K); c.stD(t, 1);
    const fall = eio(pr(t, tStuerz, 1.1)), x = lerp(640, 300, fall), y = lerp(860, 1290, fall);
    const fk = 1 + 0.35 * Math.max(puls(t, tFunk, 0.5), puls(t, tFunk + 0.55, 0.5)) + 0.08 * Math.sin(t * 9);
    c.fuD.set(x, y, 0.9 * fk * (1 - 0.4 * fall), fall > 0.97 ? 0 : 1, t * 25);
    if (fall > 0 && fall < 0.99) c.schD.set(x, y, 128, 560 * Math.min(1, fall * 3), 1 - fall * 0.3); else op(c.schD.g, 0); }
  if (sz === 'E') { const K = KE(t); setzK(c.Z.E.w, K); c.stE(t, 1);
    const g = eio(pr(t, tRies, 0.9));
    c.fuE.set(380, 1060, (0.8 + 0.1 * Math.sin(t * 8)) * (1 + 0.4 * puls(t, tEcht, 0.4)), 1 - g, t * 30);
    c.soE.set(lerp(380, 620, g), 1060, Math.max(0.001, lerp(0.05, 2.5, g)), g, t * 12); op(c.soE.g, g > 0.01 ? 1 : 0);
    c.erE.set(170, 1190, 0.32 * back(clamp(pr(t, tRies + 0.3, 0.4)))); op(c.erE.g, pr(t, tRies + 0.3, 0.1));
    put('stern', K, 380, 1060); put('erde', K, 170, 1190); }
  if (sz === 'F') { const K = KF(t); setzK(c.Z.F.w, K); c.stF(t, 1);
    const r = (t - tRasen + 0.6) >= 0 ? mod(t - tRasen, 1.3) / 0.55 : 2;
    if (r < 1) { const k = eo3(r), x = lerp(-150, 1250, k), y = lerp(620, 900, k); c.raseF.set(x, y, 11, 700, Math.sin(Math.PI * clamp(r))); } else op(c.raseF.g, 0);
    c.taF.set(540, 1220, 1.15, 0.03 + 0.85 * eo3(pr(t, t35, 1.0)) + 0.01 * Math.sin(t * 30) * pr(t, t35, 1));
    put('nasa', K, 540, 1220);
    c.T.k.textContent = String(Math.round(35 * eo3(pr(t, t35, 1.0)))); }
  if (sz === 'G') { const K = KG(t); setzK(c.Z.G.w, K);
    c.stG.set(540, 1120, 0.95 * (1 + 0.03 * Math.sin(t * 5)), 4 * Math.sin(t * 1.3), 0.6);
    const r = mod(t - tG, 1.8) / 0.8; if (r < 1) { const k = eo3(r); c.schG.set(lerp(100, 980, k), lerp(760, 900, k), 9, 380, Math.sin(Math.PI * r)); } else op(c.schG.g, 0);
    c.T.kG.forEach((b, i) => { const p = puls(t, i ? tFakt2 : tMy2, 0.35); b.style.transform = `scale(${(1 + 0.1 * p).toFixed(4)})`; }); }
  if (sz === 'H') { const K = KH(t); setzK(c.Z.H.w, K);
    const teil = t >= C_H1 ? 1 : 0;
    c.stH.set(540, 1120, 0.95 * (1 + 0.05 * puls(t, tMy3 + 0.1, 0.3)), 0, 0.4); op(c.stH.g, 1 - teil);
    c.krH(540, 1120, (1 - teil) * pr(t, tMy3 + 0.15, 0.35));
    c.stH2(t, teil);
    const kk = back(clamp(pr(t, C_H1 + 0.05, 0.5)));
    c.koH.set(540, 1100, Math.max(0.001, 2.1 * kk), t * 14, 0); op(c.koH.g, teil);
    c.koH.metall.forEach((m, i) => op(m, 0.55 + 0.45 * puls(t, tMet + i * 0.08, 0.5)));
    c.fuH.update(t, tMet, 540, 1100, 1.4, 0.8);
    put('gest', K, 540, 1100); put('met', K, 540, 1100); }
  if (sz === 'I') { const K = KI(t); setzK(c.Z.I.w, K); c.stI(t, 1);
    const k = eio(pr(t, fT0, fD)); const [x, y] = fallI(k);
    const glut = clamp((k - kEin) / 0.06) * (1 - clamp((k - (kAus - 0.04)) / 0.05)), da = k < kAus + 0.01 ? 1 : 0;
    const sGr = lerp(0.5, 0.18, clamp((k - kEin) / (kAus - kEin)));
    c.koI.set(x, y, sGr, t * 60, glut); op(c.koI.g, da);
    let d = ''; const k0 = Math.max(kEin, k - 0.25); for (let i = 0; i <= 12; i++) { const [px, py] = fallI(lerp(k0, Math.min(k, kAus), i / 12)); d += (i ? ' L ' : 'M ') + px.toFixed(1) + ' ' + py.toFixed(1); }
    c.spurI.setAttribute('d', d); c.spurI2.setAttribute('d', d);
    const so = k > kEin ? (k < kAus + 0.02 ? 1 : 1 - clamp((k - kAus - 0.02) / 0.1)) : 0; op(c.spurI, 0.8 * so); op(c.spurI2, 0.9 * so);
    const [xi, yi] = fallI(kEin), [xa, ya] = fallI(kAus), [xm, ym] = fallI((kEin + kAus) / 2);
    c.fuI[0].update(t, tIn, xi, yi, 1.0, 0.7); c.fuI[1].update(t, (tIn + tAus) / 2, xm, ym, 0.9, 0.7); c.fuI[2].update(t, tAus, xa, ya, 1.3, 0.8);
    op(c.band, 0.08 + 0.12 * glut);
    put('h110', K, 860, Y110); put('h60', K, 860, Y60); put('dlr', K, xa, ya); }
  if (sz === 'J') c.fab.update(t);

  let fk = 0, ff = FLUTEN[0]; for (const f of FLUTEN) { const k = (t - (f[0] - 0.2)) / 0.4; if (k > 0 && k < 1) { fk = k; ff = f; } }
  c.fl(fk, ff[1], ff[2]);
  c.ov.update(t, null, KAM2D);
}

boot({ DUR, build, frame });
