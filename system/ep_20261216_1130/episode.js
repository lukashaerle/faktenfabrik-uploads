// EPISODE (STIL FLACH) – Kleingedruckt #21: Dein Deutschlandticket kostet ab Januar 3,80 Euro mehr.
// Fakten: ab 1.1.2027 66,80 € statt 63 € (zdfheute 30.09.2026, regional.bahn.de, ADAC 01.10.2026) · 12 × 66,80 = 801,60 € (eigene Rechnung)
//   Verlauf 49 € (Mai 2023), 58 € (2025), 63 € (2026) · Preis per Kostenindex (Personal, Energie, allgemeine Kosten) statt Verhandlung
//   Kündigung spätestens zum 10. eines Monats für den Folgemonat (ADAC, Verbraucherzentrale, Bahn); DB-Sonderfall (Zustimmung) steht in der Caption.
// PLAN (ein Absatz = eine Handlung, Bewegung startet auf dem Wort):
//  1 Hook     – Bahnsteig im Schnee: Handy-Ticket groß, Zug rollt ein; „3“: Preis springt 63,00 → 66,80, Münzen schießen heraus.
//  2 Preis    – Fallblatt-Anzeige im Bahnhof: Klappen rattern von 63,00 auf 66,80, Reisende schauen hoch.
//  3 Jahr     – Münz-Zug mit 12 Wagen (= 12 Monate) rauscht vorbei, Zähler bis 801,60 · „Gestartet“: Lore fährt die Preis-Säulen 49/58/63/66,80 hoch.
//  4 Formel   – Preis-Maschine: Lohntüte und Blitz fallen in die Trichter, Zahnräder, Dampf, Ticket fährt am Mast nach oben.
//  5 Datum    – Lupe fährt über das Kleingedruckte, darunter springt die rote 10 hervor.
//  6 Später   – Bahnübergang: Schranke fällt vor der Person, Zug rast durch den Schnee, Stempel +1 MONAT.
//  7 Stichtag – Kalenderblatt 10 (Dezember) reißt ab und fliegt weg, neues Blatt 10 (Januar) fällt ins Licht, Bahnhofsuhr rast.
//  8 Bitte    – Marken-Blau: Ticket fliegt als Papierflieger von Handy zu Handy.
//  9 Abspann  – gezeichnete Fabrik.  10 Loop – zurück ins Startbild (Szene A mit tau = t − DUR).
import { boot } from '../stil3d/core/boot.js';
import { Overlay } from '../stil3d/core/overlay.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { clamp, lerp, pr, sstep, eo3, eio, back, mulberry32 } from '../stil3d/core/util.js';
import { S, F, buehne2d, KAM2D, anker2d, flut, schnee } from '../flach/flach.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);

// ---------- Zeitplan
const tB = absatz(2) - 0.06, tC = absatz(3) - 0.06, tD = absatz(4) - 0.06, tE = absatz(5) - 0.06, tF = absatz(6) - 0.06;
const tG = absatz(7) - 0.06, tH = absatz(8) - 0.06, tI = absatz(9) - 0.06, tJ = absatz(10) - 0.06;
const t3 = wt('3'), tMehr = wt('mehr');
const t66 = wt('66'), t63 = wt('63'), tMonat = wt('Monat');
const tJahr = wt('Jahr'), t800 = wt('800'), tK = wt('Gestartet') - 0.06, t49 = wt('49'), tMon2 = wt('Monat', 1);
const tFormel = wt('Formel'), tLohn = wt('Löhne'), tEn = wt('Energiekosten'), tSteigt = wt('steigt');
const tKlein = wt('Kleingedruckten'), tDatum = wt('Datum'), t10 = wt('10');
const tSpaet = wt('später'), tZahlst = wt('zahlst', 1), tMit = wt('mit', 0, { ab: tF });
const tFrist = wt('Frist'), tVorbei = wt('vorbei'), tNaechst = wt('Nächster'), t10b = wt('10', 1);
const tSchickt = wt('schickt'), tJem = wt('jemandem'), tDt2 = wt('Deutschlandticket', 1), tFakten = wt('Fakten');
const szene = (t) => (t < tB ? 'A' : t < tC ? 'B' : t < tK ? 'C' : t < tD ? 'K' : t < tE ? 'D' : t < tF ? 'E' : t < tG ? 'F' : t < tH ? 'G' : t < tI ? 'H' : t < tJ ? 'I' : 'A');
const FLUTEN = [[tB, '#8a5a12', F.gelb], [tC, '#0f6b62', F.gelb], [tK, '#5b2a86', F.gelb], [tD, '#a8411c', F.gelb], [tE, '#274a7c', F.gelb], [tF, '#7a1e2e', F.gelb],
  [tG, '#1f7a52', F.gelb], [tH, F.marke, F.gelb], [tI, F.gelb, F.tinte], [tJ, '#2c3f86', F.gelb]];

// ---------- Kamera: Schlüssel [t, cx, cy, z] – Weltpunkt (cx, cy) liegt bei (540, 950)
function kam(keys, t) {
  let c = { cx: keys[0][1], cy: keys[0][2], z: keys[0][3] };
  for (let i = 1; i < keys.length; i++) { const [k0, cx, cy, z] = keys[i], k = sstep(k0 - 0.04, k0 + 0.45, t); if (k <= 0) break;
    c = { cx: lerp(c.cx, cx, k), cy: lerp(c.cy, cy, k), z: Math.exp(lerp(Math.log(c.z), Math.log(z), k)) }; }
  return c;
}
const KA = [[0, 540, 950, 1.0], [1.2, 500, 945, 1.04], [t3, 470, 945, 1.07], [tMehr, 540, 955, 1.02]];
const KB = [[0, 540, 950, 1.0], [t66, 540, 930, 1.06], [t63, 560, 980, 1.0]];
const KC = [[0, 540, 960, 1.0], [tJahr, 540, 975, 1.06], [t800, 540, 955, 1.0]];
const KK = [[0, 540, 960, 1.0], [t49 - 0.1, 420, 975, 1.12], [t49 + 0.6, 540, 950, 1.0]];
const KD = [[0, 540, 960, 1.0], [tFormel, 470, 985, 1.12], [tLohn - 0.2, 500, 965, 1.04], [tSteigt - 0.1, 620, 950, 1.06]];
const KE = [[0, 540, 960, 1.0], [tKlein, 500, 960, 1.07], [tDatum, 540, 960, 1.0], [t10, 540, 945, 1.08]];
const KF = [[0, 540, 970, 1.0], [tSpaet, 560, 975, 1.08], [tZahlst, 540, 965, 1.0]];
const KG = [[0, 380, 960, 1.08], [tFrist, 360, 960, 1.14], [tNaechst, 650, 960, 1.04], [t10b, 700, 960, 1.14]];
const KH = [[0, 540, 970, 1.0], [tJem, 580, 965, 1.08], [tDt2, 540, 960, 1.06]];
const atmen = (c, t) => ({ ...c, z: c.z * (1 + 0.006 * Math.sin(t * 0.8)) });
const setze = (g, c) => g.setAttribute('transform', `translate(${(540 - c.cx * c.z).toFixed(2)},${(950 - c.cy * c.z).toFixed(2)}) scale(${c.z.toFixed(5)})`);
const schirm = (c, x, y) => [(x - c.cx) * c.z + 540, (y - c.cy) * c.z + 950];

// ---------- Töne
const SOUNDS = [], ton = (t, art, g = 0.6) => SOUNDS.push([+t.toFixed(3), art, g]);
ton(0.35, 'swipe', 0.4); for (let i = 0; i < 8; i++) ton(t3 + 0.05 + 0.08 * i, 'tick', 0.42); ton(t3 + 0.1, 'pop', 0.5); ton(tMehr, 'ding', 0.55);
ton(tB - 0.12, 'whoosh', 0.55); for (let i = 0; i < 14; i++) ton(t66 - 0.15 + 0.085 * i, 'tick', 0.45); ton(t66 + 1.12, 'hit', 0.5); ton(t63, 'pop', 0.45);
ton(tC - 0.12, 'whoosh', 0.6); for (let i = 0; i < 12; i++) ton(tC + 0.35 + 0.13 * i, 'tick', 0.4); ton(t800 + 0.35, 'hit', 0.6);
ton(tK - 0.12, 'whoosh', 0.55); ton(t49, 'pop', 0.55); for (let i = 0; i < 3; i++) ton(t49 + 0.4 + 0.22 * i, 'pop', 0.4);
ton(tD - 0.12, 'whoosh', 0.6); for (let i = 0; i < 4; i++) ton(tFormel + 0.15 * i, 'tick', 0.35); ton(tLohn + 0.3, 'thud', 0.5); ton(tEn + 0.3, 'thud', 0.5); ton(tSteigt, 'swipe', 0.5); ton(tSteigt + 0.55, 'ding', 0.5);
ton(tE - 0.12, 'whoosh', 0.6); ton(tKlein, 'swipe', 0.45); ton(tDatum, 'pop', 0.5); ton(t10 - 0.15, 'whoosh', 0.45); ton(t10 + 0.05, 'thud', 0.7);
ton(tF - 0.12, 'whoosh', 0.6); for (let i = 0; i < 6; i++) ton(tF + 0.2 + 0.3 * i, 'tick', 0.35); ton(tSpaet + 0.35, 'hit', 0.55); ton(tZahlst, 'whoosh', 0.6); ton(tMit, 'thud', 0.75);
ton(tG - 0.12, 'whoosh', 0.6); ton(tVorbei, 'swipe', 0.6); for (let i = 0; i < 6; i++) ton(tNaechst + 0.1 * i, 'tick', 0.35); ton(tNaechst + 0.42, 'thud', 0.5); ton(t10b, 'ding', 0.6);
ton(tH - 0.12, 'whoosh', 0.6); ton(tSchickt, 'swipe', 0.55); ton(tJem + 0.3, 'pop', 0.55); ton(tDt2 + 0.1, 'ding', 0.5);
ton(tI - 0.12, 'whoosh', 0.6); ton(tI + 0.34, 'pop', 0.5); ton(tJ - 0.12, 'whoosh', 0.6);
window.__ffSchnitte = [1.2, t3, tB, t66, t63, tC, tJahr, t800, tK, t49, tD, tFormel, tSteigt, tE, tDatum, t10, tF, tSpaet, tZahlst, tG, tFrist, tNaechst, t10b, tH, tJem, tI, tFakten + 0.9, tJ, DUR - 1.2];

// ---------- Bausteine
const puls = (t, t0, d = 0.35) => (t < t0 || t > t0 + d ? 0 : Math.sin((Math.PI * (t - t0)) / d));
const mod = (a, n) => ((a % n) + n) % n;
const verlauf = (defs, id, stops, x2 = 0, y2 = 1) => { const g = S('linearGradient', { id, x1: 0, y1: 0, x2, y2 }, defs); for (const [o, c, op = 1] of stops) S('stop', { offset: o, 'stop-color': c, 'stop-opacity': op }, g); return `url(#${id})`; };
const zeig = (e, on) => (e.style.display = on ? '' : 'none');
const tf = (e, x, y, s = 1, r = 0) => e.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})${r ? ` rotate(${r.toFixed(2)})` : ''}${s !== 1 ? ` scale(${Math.max(0.0001, s).toFixed(4)})` : ''}`);
const HAKEN = 'M-40 2 L-12 30 L44 -30';
const euro = (v) => v.toFixed(2).replace('.', ',');
const ZIFFER = { 'font-family': 'FF Inter Display', 'font-weight': 900, 'text-anchor': 'middle' };
function hinter(p, defs, id, stops, boden, bodenY = 1240) {
  const g = S('g', {}, p);
  S('rect', { x: -800, y: -400, width: 2700, height: 2800, fill: verlauf(defs, id, stops) }, g);
  S('rect', { x: -800, y: -400, width: 2700, height: 2800, fill: 'url(#fl-punkte)' }, g);
  S('rect', { x: -800, y: bodenY, width: 2700, height: 900, fill: boden }, g);
  return g;
}

// Paket (Ursprung = Mitte unten), Karton mit Deckel- und Seitenfläche, Klebeband, Adress-Etikett (ohne Text/Logo)
function paket(p, { w = 340, h = 280, d = 70, karton = '#c98a4b', etikett = true } = {}) {
  const g = S('g', {}, p), dy = d * 0.55;
  S('ellipse', { cx: d * 0.3, cy: 6, rx: w / 2 + d * 0.6, ry: 18, fill: '#000', opacity: 0.32 }, g);
  S('path', { d: `M${w / 2} 0 L${w / 2 + d} ${-dy} L${w / 2 + d} ${-h - dy} L${w / 2} ${-h} Z`, fill: karton }, g);
  S('path', { d: `M${w / 2} 0 L${w / 2 + d} ${-dy} L${w / 2 + d} ${-h - dy} L${w / 2} ${-h} Z`, fill: '#000', opacity: 0.22 }, g);
  S('rect', { x: -w / 2, y: -h, width: w, height: h, fill: karton }, g);
  S('path', { d: `M${-w / 2} ${-h} L${-w / 2 + d} ${-h - dy} L${w / 2 + d} ${-h - dy} L${w / 2} ${-h} Z`, fill: karton }, g);
  S('path', { d: `M${-w / 2} ${-h} L${-w / 2 + d} ${-h - dy} L${w / 2 + d} ${-h - dy} L${w / 2} ${-h} Z`, fill: '#fff', opacity: 0.16 }, g);
  S('rect', { x: -w * 0.08, y: -h, width: w * 0.16, height: h * 0.38, fill: '#e9d3a8', opacity: 0.9 }, g);
  S('path', { d: `M${-w * 0.08 + d * 0.5} ${-h - dy * 0.5} L${w * 0.08 + d * 0.5} ${-h - dy * 0.5} L${w * 0.08} ${-h} L${-w * 0.08} ${-h} Z`, fill: '#e9d3a8', opacity: 0.9 }, g);
  if (etikett) { const e = S('g', { transform: `translate(${(-w * 0.3).toFixed(1)},${(-h * 0.48).toFixed(1)})` }, g);
    S('rect', { x: -w * 0.14, y: -h * 0.12, width: w * 0.36, height: h * 0.3, rx: 6, fill: '#f5f2e9' }, e);
    for (let i = 0; i < 3; i++) S('rect', { x: -w * 0.1, y: -h * 0.07 + i * h * 0.07, width: w * (0.24 - i * 0.05), height: h * 0.03, rx: 3, fill: '#9aa1ad' }, e);
    for (let i = 0; i < 9; i++) S('rect', { x: -w * 0.1 + i * w * 0.028, y: h * 0.1, width: i % 3 ? w * 0.01 : w * 0.018, height: h * 0.05, fill: '#2a2f3d' }, e); }
  S('rect', { x: -w / 2, y: -10, width: w, height: 10, fill: '#000', opacity: 0.1 }, g);
  return { g };
}
const SCHILD = 'M0 -1 L0.86 -0.68 L0.8 0.12 Q0.62 0.72 0 1 Q-0.62 0.72 -0.8 0.12 L-0.86 -0.68 Z';
function schild(p, r, farbe) {
  const g = S('g', {}, p), s = S('g', { transform: `scale(${r})` }, g);
  S('path', { d: SCHILD, fill: '#000', opacity: 0.25, transform: 'translate(0.06,0.08)' }, s);
  S('path', { d: SCHILD, fill: farbe, stroke: '#fff', 'stroke-width': 0.08 }, s);
  S('path', { d: 'M0 -1 L0.86 -0.68 L0.8 0.12 Q0.62 0.72 0 1 Z', fill: '#000', opacity: 0.12 }, s);
  const sym = S('g', { transform: `scale(${0.95 / 70})` }, s);
  S('path', { d: HAKEN, fill: 'none', stroke: '#fff', 'stroke-width': 18, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, sym);
  return g;
}
function funken(p, { n = 18, seed = 4, farben = [F.gelb, '#ffffff'] } = {}) {
  const g = S('g', {}, p), r = mulberry32(seed), P = [];
  for (let i = 0; i < n; i++) P.push({ e: S('circle', { r: (3 + 4 * r()).toFixed(1), fill: farben[i % farben.length] }, g), a: r() * 6.28, v: 180 + 320 * r() });
  return (t, t0, x, y, dauer = 0.7) => { const u = t - t0; if (u < 0 || u > dauer) { g.style.display = 'none'; return; } g.style.display = '';
    P.forEach((q) => { q.e.setAttribute('cx', (x + Math.cos(q.a) * q.v * u).toFixed(1)); q.e.setAttribute('cy', (y + Math.sin(q.a) * q.v * u + 500 * u * u).toFixed(1)); q.e.setAttribute('opacity', (1 - u / dauer).toFixed(2)); }); };
}
function glitzer(p, { n = 14, seed = 8 } = {}) {
  const g = S('g', {}, p), r = mulberry32(seed), P = [];
  for (let i = 0; i < n; i++) P.push({ e: S('path', { d: 'M0 -14 L3 -3 L14 0 L3 3 L0 14 L-3 3 L-14 0 L-3 -3 Z', fill: i % 2 ? F.gelb : '#fff7d6' }, g), a: r() * 6.28, d: 90 + 170 * r(), ph: r() });
  return (t, t0, x, y, dauer = 1.6) => { const u = t - t0; if (u < 0 || u > dauer) { g.style.display = 'none'; return; } g.style.display = '';
    P.forEach((q) => { const k = eo3(clamp((u / dauer) * 1.3)), s = Math.sin(Math.PI * clamp((u / dauer) * 1.15 - q.ph * 0.15)); tf(q.e, x + Math.cos(q.a) * q.d * k, y + Math.sin(q.a) * q.d * k, 0.4 + 0.9 * Math.max(0, s), u * 120); q.e.setAttribute('opacity', clamp(s).toFixed(2)); }); };
}
// Münze (seitlich gekippt, ohne Motiv), Ursprung Mitte
function muenze(p, gross = 1) {
  const g = S('g', {}, p), rx = 30 * gross, ry = 11 * gross;
  S('ellipse', { cx: 0, cy: 6 * gross, rx, ry, fill: '#9c6b12' }, g); S('rect', { x: -rx, y: 0, width: 2 * rx, height: 6 * gross, fill: '#9c6b12' }, g);
  S('ellipse', { cx: 0, cy: 0, rx, ry, fill: '#f2c94c' }, g); S('ellipse', { cx: 0, cy: 0, rx: rx * 0.72, ry: ry * 0.72, fill: 'none', stroke: '#c9971f', 'stroke-width': 2.5 * gross }, g);
  S('ellipse', { cx: -rx * 0.3, cy: -ry * 0.3, rx: rx * 0.25, ry: ry * 0.22, fill: '#fff6cf', opacity: 0.6 }, g);
  return g;
}
// Münzregen: Münzen fallen nacheinander auf einen Haufen bei (x, y)
function muenzregen(p, { n = 12, seed = 5, gross = 1 } = {}) {
  const r = mulberry32(seed), P = [];
  for (let i = 0; i < n; i++) { const lage = i < 5 ? [(i - 2) * 46, 0] : i < 9 ? [(i - 6.5) * 46, -14] : [(i - 10) * 44, -28];
    P.push({ e: muenze(p, gross), dx: lage[0] * gross + (r() - 0.5) * 10, dy: lage[1] * gross, x0: (r() - 0.5) * 300, w: (r() - 0.5) * 900 }); }
  return (t, t0, x, y) => { P.forEach((q, i) => { const u = (t - t0 - i * 0.06) / 0.45; zeig(q.e, u > 0);
    if (u <= 0) return; const k = Math.min(1, u), fall = k * k, hop = u > 1 ? Math.max(0, Math.sin(Math.PI * Math.min(1, (u - 1) * 2.2))) * 16 * Math.exp(-(u - 1) * 3) : 0;
    tf(q.e, x + lerp(q.x0, q.dx, k), lerp(y - 520, y + q.dy, fall) - hop, clamp(u * 3), u < 1 ? q.w * (1 - k) : 0); }); };
}
// Kassen-Anzeige (Ziffern, Ursprung Mitte unten)
function anzeige(p, { w = 300, h = 130 } = {}) {
  const g = S('g', {}, p);
  S('rect', { x: -26, y: -40, width: 52, height: 40, fill: '#2a2f3d' }, g);
  S('rect', { x: -w / 2 + 8, y: -40 - h + 10, width: w, height: h, rx: 18, fill: '#000', opacity: 0.3 }, g);
  S('rect', { x: -w / 2, y: -40 - h, width: w, height: h, rx: 18, fill: '#1a1d26' }, g);
  S('rect', { x: -w / 2 + 14, y: -40 - h + 14, width: w - 28, height: h - 28, rx: 10, fill: '#0e2a1c' }, g);
  const z = S('text', { ...ZIFFER, x: 0, y: -40 - 34, 'font-size': 84, fill: '#7dff8a' }, g, '6,19');
  return { g, z };
}
// Gewicht (Kettlebell) mit Ziffer, Ursprung Mitte unten
function gewicht(p, ziffer, s = 1) {
  const g = S('g', {}, p), i = S('g', { transform: `scale(${s})` }, g);
  S('ellipse', { cx: 10, cy: 4, rx: 110, ry: 14, fill: '#000', opacity: 0.3 }, i);
  S('path', { d: 'M-52 -170 Q-52 -230 0 -230 Q52 -230 52 -170', fill: 'none', stroke: '#2a2f3d', 'stroke-width': 26, 'stroke-linecap': 'round' }, i);
  S('path', { d: 'M-90 0 L-100 -90 Q-100 -170 0 -170 Q100 -170 100 -90 L90 0 Z', fill: '#2a2f3d' }, i);
  S('path', { d: 'M-90 0 L-100 -90 Q-100 -170 0 -170 L0 0 Z', fill: '#ffffff', opacity: 0.06 }, i);
  S('text', { ...ZIFFER, x: 0, y: -40, 'font-size': 110, fill: F.gelb }, i, ziffer);
  return g;
}
// Preis-Säule: Boden y0, k px pro Euro; set(v) füllt bis v
function saeule(p, { x0, x1, y0 = 1220, k = 80, farbe = F.gruen, max = 8.6 } = {}) {
  const g = S('g', {}, p), yv = (v) => y0 - v * k, top = yv(max);
  S('rect', { x: x0 - 14, y: top - 14, width: x1 - x0 + 28, height: y0 - top + 28, rx: 22, fill: '#0b0d12', opacity: 0.5 }, g);
  S('rect', { x: x0, y: top, width: x1 - x0, height: y0 - top, rx: 14, fill: '#1a1d26' }, g);
  const gr = S('rect', { x: x0, width: x1 - x0, rx: 10, fill: farbe }, g);
  S('rect', { x: x0 + 12, y: top + 16, width: 12, height: y0 - top - 32, rx: 6, fill: '#fff', opacity: 0.16 }, g);
  for (let v = 1; v < max; v += 1) S('rect', { x: x0 - 28, y: yv(v) - 2, width: 20, height: 4, fill: '#ffffff', opacity: 0.3 }, g);
  return { g, yv, set(v) { const yg = yv(v); gr.setAttribute('y', yg.toFixed(1)); gr.setAttribute('height', Math.max(0, y0 - yg).toFixed(1)); } };
}
function kalender(p, ziffer, { w = 300, h = 330, rot = F.rot } = {}) {
  const g = S('g', {}, p);
  S('rect', { x: -w / 2 + 8, y: -h / 2 + 12, width: w, height: h, rx: 22, fill: '#000', opacity: 0.25 }, g);
  S('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: '#f5f2e9' }, g);
  S('rect', { x: -w / 2, y: -h / 2, width: w, height: 78, rx: 22, fill: rot }, g); S('rect', { x: -w / 2, y: -h / 2 + 50, width: w, height: 28, fill: rot }, g);
  S('circle', { cx: -w / 4, cy: -h / 2 + 6, r: 12, fill: '#2a2f3d' }, g); S('circle', { cx: w / 4, cy: -h / 2 + 6, r: 12, fill: '#2a2f3d' }, g);
  const z = S('text', { ...ZIFFER, x: 0, y: h / 2 - 52, 'font-size': 190, fill: F.tinte }, g, ziffer);
  return { g, z };
}
// Sanduhr (Ursprung Mitte), set(k) = Anteil Sand unten
function sanduhr(p) {
  const g = S('g', {}, p), i = S('g', {}, g);
  S('rect', { x: -110, y: -200, width: 220, height: 30, rx: 10, fill: '#b07a44' }, i); S('rect', { x: -110, y: 170, width: 220, height: 30, rx: 10, fill: '#b07a44' }, i);
  S('rect', { x: -96, y: -170, width: 14, height: 340, fill: '#8a5a30' }, i); S('rect', { x: 82, y: -170, width: 14, height: 340, fill: '#8a5a30' }, i);
  S('path', { d: 'M-70 -170 L70 -170 Q70 -60 10 -8 L10 8 Q70 60 70 170 L-70 170 Q-70 60 -10 8 L-10 -8 Q-70 -60 -70 -170 Z', fill: '#cfe8ff', opacity: 0.28 }, i);
  const oben = S('path', { fill: F.gelb }, i), unten = S('path', { fill: F.gelb }, i), strahl = S('rect', { x: -3, y: -8, width: 6, height: 160, fill: F.gelb }, i);
  return { g, i, set(k) { const a = 1 - k, ho = 150 * Math.sqrt(a), hu = 150 * Math.sqrt(k);
    oben.setAttribute('d', `M${(-60 * Math.sqrt(a)).toFixed(1)} ${(-10 - ho).toFixed(1)} L${(60 * Math.sqrt(a)).toFixed(1)} ${(-10 - ho).toFixed(1)} L0 -10 Z`);
    unten.setAttribute('d', `M-64 166 L64 166 L${(64 - 50 * Math.min(1, k * 1.2)).toFixed(1)} ${(166 - hu).toFixed(1)} L${(-64 + 50 * Math.min(1, k * 1.2)).toFixed(1)} ${(166 - hu).toFixed(1)} Z`);
    strahl.setAttribute('height', Math.max(0, 174 - hu).toFixed(1)); zeig(strahl, k > 0.02 && k < 0.98); } };
}
// Förderband (Oberkante y); update(weg) bewegt Streifen und Rollen
function band(p, { x0 = -300, x1 = 1400, y = 1240 } = {}) {
  const g = S('g', {}, p);
  S('rect', { x: x0, y, width: x1 - x0, height: 46, fill: '#14161c' }, g);
  const st = S('g', {}, g);
  for (let x = x0; x < x1 + 120; x += 120) S('rect', { x, y: y + 4, width: 60, height: 8, fill: '#2a2e38' }, st);
  S('rect', { x: x0, y: y + 46, width: x1 - x0, height: 26, fill: 'url(#fl-warn)' }, g);
  const RO = []; for (let x = x0 + 40; x < x1; x += 110) { const r = S('g', {}, g); S('circle', { r: 18, fill: '#0c0e13' }, r); S('rect', { x: -2, y: -14, width: 4, height: 28, fill: '#3a3f4e' }, r); RO.push({ r, x }); }
  return { g, update(weg) { tf(st, -mod(weg, 120), 0); RO.forEach((q) => tf(q.r, q.x, y + 100, 1, (weg / 18) * 57.3)); } };
}
// Handy (Ursprung Mitte)
function handy(p, { bild = '#1b2f5c' } = {}) {
  const g = S('g', {}, p);
  S('rect', { x: -170, y: -320, width: 340, height: 640, rx: 48, fill: '#0b0f1a' }, g); S('rect', { x: -150, y: -292, width: 300, height: 584, rx: 32, fill: bild }, g);
  S('rect', { x: -40, y: -304, width: 80, height: 14, rx: 7, fill: '#0b0f1a' }, g);
  return g;
}
// Paketmarken-Code (QR-artiges Muster, frei erfunden), set(k) baut ihn auf
function code(p, { n = 11, zelle = 20, seed = 21 } = {}) {
  const g = S('g', {}, p), r = mulberry32(seed), Z = [], o = (-n * zelle) / 2;
  S('rect', { x: o - 16, y: o - 16, width: n * zelle + 32, height: n * zelle + 32, rx: 12, fill: '#ffffff' }, g);
  const finder = (cx, cy) => { S('rect', { x: o + cx * zelle, y: o + cy * zelle, width: 3 * zelle, height: 3 * zelle, fill: F.tinte }, g); S('rect', { x: o + cx * zelle + zelle * 0.6, y: o + cy * zelle + zelle * 0.6, width: 1.8 * zelle, height: 1.8 * zelle, fill: '#fff' }, g); S('rect', { x: o + cx * zelle + zelle, y: o + cy * zelle + zelle, width: zelle, height: zelle, fill: F.tinte }, g); };
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const inF = (x < 4 && y < 4) || (x > n - 5 && y < 4) || (x < 4 && y > n - 5); if (inF || r() < 0.48) continue;
    Z.push({ e: S('rect', { x: o + x * zelle, y: o + y * zelle, width: zelle, height: zelle, fill: F.tinte }, g), k: (x + y) / (2 * n) + r() * 0.15 }); }
  finder(0, 0); finder(n - 3, 0); finder(0, n - 3);
  return { g, set(k) { Z.forEach((q) => zeig(q.e, q.k <= k * 1.15)); } };
}
// Packstation (Fächer, ohne Logo), Ursprung Mitte unten. Das Ziel-Fach (Spalte c, Reihe r) hat eine Tür, die aufschwingt.
function packstation(p, { sp = 4, re = 5, fw = 150, fh = 120, c = 1, r = 2 } = {}) {
  const g = S('g', {}, p), W = sp * fw + 60, H = re * fh + 80;
  S('ellipse', { cx: 20, cy: 6, rx: W / 2 + 60, ry: 20, fill: '#000', opacity: 0.3 }, g);
  S('rect', { x: -W / 2, y: -H, width: W, height: H, rx: 24, fill: '#2b3646' }, g);
  S('rect', { x: -W / 2, y: -H, width: W, height: 40, rx: 20, fill: '#3a4a60' }, g);
  let ziel = null;
  for (let j = 0; j < re; j++) for (let i = 0; i < sp; i++) { const x = -W / 2 + 30 + i * fw, y = -H + 50 + j * fh;
    if (i === c && j === r) { S('rect', { x: x + 4, y: y + 4, width: fw - 8, height: fh - 8, rx: 8, fill: '#0c0f15' }, g);
      ziel = { x: x + 4, y: y + 4, cx: x + fw / 2, cy: y + fh / 2 }; continue; }
    S('rect', { x: x + 4, y: y + 4, width: fw - 8, height: fh - 8, rx: 8, fill: (i + j) % 2 ? '#d9dde3' : '#c6ccd4' }, g);
    S('rect', { x: x + fw - 30, y: y + fh / 2 - 16, width: 10, height: 32, rx: 5, fill: '#8a93a1' }, g); }
  const paketIn = S('g', {}, g);
  const tuer = S('g', { transform: `translate(${ziel.x},${ziel.y})` }, g), ti = S('g', {}, tuer);
  S('rect', { x: 0, y: 0, width: fw - 8, height: fh - 8, rx: 8, fill: F.gelb }, ti); S('rect', { x: fw - 34, y: (fh - 8) / 2 - 16, width: 10, height: 32, rx: 5, fill: '#7a5a10' }, ti);
  ziel.tuer = tuer; ziel.ti = ti; ziel.paketIn = paketIn;
  paket(paketIn, { w: 96, h: 74, d: 18, etikett: false }).g.setAttribute('transform', `translate(${ziel.cx - 10},${ziel.y + fh - 14})`);
  return { g, ziel, H };
}
// Lesezeichen (Speichern-Symbol), Ursprung Mitte
function lesezeichen(p, farbe = F.gelb) { const g = S('g', {}, p); S('path', { d: 'M-50 -70 L50 -70 L50 70 L0 34 L-50 70 Z', fill: farbe }, g); S('path', { d: 'M-50 -70 L0 -70 L0 34 L-50 70 Z', fill: '#fff', opacity: 0.18 }, g); return g; }

// Lichterkette + Fabrik (Abspann, wie Kleingedruckt #19)
const BIRNEN = ['#ffd33d', '#ff5a3c', '#7fe3ff', '#7dff8a', '#ff9ad5', '#fff1c6'];
function kette(p, pt, n, { r = 7, seed = 1 } = {}) {
  const g = S('g', {}, p); let d = '';
  for (let i = 0; i <= 40; i++) { const [x, y] = pt(i / 40); d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); }
  S('path', { d, fill: 'none', stroke: '#2a2f3d', 'stroke-width': 2.5 }, g);
  const rnd = mulberry32(seed), B = [];
  for (let i = 0; i < n; i++) { const [x, y] = pt((i + 0.5) / n), f = BIRNEN[i % BIRNEN.length];
    const gl = S('circle', { cx: x.toFixed(1), cy: (y + r).toFixed(1), r: r * 3.2, fill: f, opacity: 0 }, g);
    S('ellipse', { cx: x.toFixed(1), cy: (y + r).toFixed(1), rx: r * 0.75, ry: r, fill: f }, g); B.push({ gl, ph: rnd() * 6.28 }); }
  return { g, set(t) { B.forEach((q) => q.gl.setAttribute('opacity', (0.22 * (0.75 + 0.25 * Math.sin(t * 3 + q.ph))).toFixed(3))); } };
}
const durchhang = (x0, x1, y, sag) => (u) => [lerp(x0, x1, u), y + sag * 4 * u * (1 - u)];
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
  const kg = S('g', {}, g), KI = []; for (let i = 0; i < 6; i++) { const k = S('g', {}, kg);
    if (i % 2) paket(k, { w: 92, h: 80, d: 20, etikett: false }); else { S('rect', { x: -46, y: -92, width: 92, height: 92, rx: 16, fill: F.gelb }, k); S('rect', { x: -46, y: -22, width: 92, height: 22, fill: '#000', opacity: 0.12 }, k);
      S('text', { x: 0, y: -24, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 66, fill: F.tinte }, k, '!'); }
    KI.push(k); }
  S('rect', { x: -30, y: 1150, width: 1140, height: 30, rx: 15, fill: '#07162e' }, g);
  const RO = []; for (let i = 0; i < 13; i++) { const r = S('g', {}, g); S('circle', { r: 16, fill: '#0b2247' }, r); S('rect', { x: -1.5, y: -12, width: 3, height: 24, fill: '#2a5ea8' }, r); RO.push(r); }
  const lk = kette(g, durchhang(140, 940, 800, 40), 18, { seed: 77 });
  const sn = schnee(g, { n: 70, x0: 0, y0: 600, w: 1080, h: 640, seed: 12, r: [1.5, 4] });
  return { g, update(t) { const u = t - tI;
    for (let i = 0; i < 12; i++) { const ph = (u * 0.42 + i / 12) % 1, q = i % 2; R[i].setAttribute('cx', ((q ? 799 : 700) + Math.sin(ph * 5 + i) * 18 + ph * 46).toFixed(1)); R[i].setAttribute('cy', ((q ? 800 : 740) - ph * 150).toFixed(1)); R[i].setAttribute('r', (14 + ph * 34).toFixed(1)); R[i].setAttribute('opacity', (Math.min(1, ph * 6) * (1 - ph) * 0.9).toFixed(3)); }
    KI.forEach((k, i) => k.setAttribute('transform', `translate(${(mod(i * 240 + u * 250 + 60, 1440) - 180).toFixed(1)},1150)`));
    RO.forEach((r, i) => r.setAttribute('transform', `translate(${45 + i * 90},1199) rotate(${((u * 250 * 57.3) / 16).toFixed(1)})`));
    lk.set(t); sn.update(t); } };
}

// ---------- Neue Gegenstände dieser Folge
// Deutschlandticket auf dem Handy (Code frei erfunden, kein Logo). set(preis)
function ticketHandy(p, defs, id) {
  const g = handy(p, { bild: '#f5f2e9' });
  const cl = S('clipPath', { id }, defs); S('rect', { x: -150, y: -292, width: 300, height: 584, rx: 32 }, cl);
  const i = S('g', { 'clip-path': `url(#${id})` }, g);
  S('rect', { x: -150, y: -292, width: 300, height: 130, fill: F.marke }, i);
  S('path', { d: 'M-150 -162 L150 -162 L150 -186 L-150 -206 Z', fill: F.gelb }, i);
  const zg = S('g', { transform: 'translate(0,-228)' }, i);   // kleines Zug-Symbol
  S('rect', { x: -38, y: -30, width: 76, height: 50, rx: 12, fill: '#fff' }, zg); S('rect', { x: -28, y: -21, width: 56, height: 22, rx: 5, fill: F.marke }, zg);
  S('circle', { cx: -20, cy: 10, r: 5, fill: F.marke }, zg); S('circle', { cx: 20, cy: 10, r: 5, fill: F.marke }, zg);
  const c = code(i, { n: 11, zelle: 19, seed: 34 }); c.g.setAttribute('transform', 'translate(0,-28)'); c.set(1);
  const bal = S('rect', { x: -112, y: -140, width: 224, height: 6, fill: F.gruen, opacity: 0.8 }, i);
  const z = S('text', { ...ZIFFER, x: 0, y: 222, 'font-size': 92, fill: F.tinte }, i, '63,00');
  S('rect', { x: -96, y: 246, width: 192, height: 8, rx: 4, fill: '#c9c4b4' }, i);
  return { g, z, bal };
}
// Zug von der Seite (Ursprung: Nase unten, steht nach links, Wagen gehen nach rechts). Farbe frei, ohne Logo.
function zug(p, { n = 4, farbe = '#e0a21b', dunkel = '#a8740c', L = 620, h = 300 } = {}) {
  const g = S('g', {}, p), R = [];
  for (let i = 0; i < n; i++) { const x = i * (L + 14), w = S('g', { transform: `translate(${x},0)` }, g), kopf = i === 0;
    S('path', { d: kopf ? `M0 -50 Q10 ${-h * 0.62} 120 ${-h} L${L} ${-h} L${L} -40 L20 -40 Z` : `M0 ${-h} L${L} ${-h} L${L} -40 L0 -40 Z`, fill: farbe }, w);
    S('rect', { x: kopf ? 18 : 0, y: -82, width: L - (kopf ? 18 : 0), height: 42, fill: dunkel }, w);
    S('rect', { x: kopf ? 120 : 0, y: -h - 14, width: L - (kopf ? 140 : 0), height: 18, rx: 8, fill: '#3a3f4e' }, w);
    if (kopf) { S('path', { d: `M38 ${-h * 0.5} Q60 ${-h * 0.78} 128 ${-h * 0.88} L170 ${-h * 0.88} L170 ${-h * 0.5} Z`, fill: '#14202f' }, w); S('path', { d: `M70 ${-h * 0.55} L120 ${-h * 0.82} L140 ${-h * 0.82} L96 ${-h * 0.55} Z`, fill: '#fff', opacity: 0.14 }, w); S('circle', { cx: 34, cy: -100, r: 11, fill: '#fff6cf' }, w); }
    const xs = kopf ? [210, 310, 490] : [30, 130, 310, 410, 510];
    for (const q of xs) { S('rect', { x: q, y: -h * 0.84, width: 78, height: h * 0.36, rx: 10, fill: '#ffe9a8' }, w); S('path', { d: `M${q + 8} ${-h * 0.5} L${q + 40} ${-h * 0.82} L${q + 54} ${-h * 0.82} L${q + 22} ${-h * 0.5} Z`, fill: '#fff', opacity: 0.4 }, w); }
    const tx = kopf ? 402 : 222; S('rect', { x: tx, y: -h * 0.88, width: 76, height: h * 0.72, rx: 6, fill: dunkel }, w); S('rect', { x: tx + 36, y: -h * 0.88, width: 4, height: h * 0.72, fill: '#00000055' }, w); S('rect', { x: tx + 10, y: -h * 0.8, width: 22, height: h * 0.34, rx: 5, fill: '#ffe9a8' }, w); S('rect', { x: tx + 44, y: -h * 0.8, width: 22, height: h * 0.34, rx: 5, fill: '#ffe9a8' }, w);
    for (const q of [110, 190, L - 190, L - 110]) { const r = S('g', { transform: `translate(${q},-26)` }, w); S('circle', { r: 27, fill: '#14161c' }, r); S('circle', { r: 14, fill: '#8a93a1' }, r); const s = S('rect', { x: -2.5, y: -14, width: 5, height: 28, fill: '#4b5260' }, r); R.push(s); } }
  return { g, set(x, y) { tf(g, x, y); const a = ((x / 27) * 57.3) % 360; R.forEach((s) => s.setAttribute('transform', `rotate(${a.toFixed(1)})`)); } };
}
// Gleis mit Schwellen (Oberkante Schiene = y)
function gleis(p, y, { x0 = -600, x1 = 1700 } = {}) { const g = S('g', {}, p);
  for (let x = x0; x < x1; x += 74) S('rect', { x, y: y + 12, width: 44, height: 20, rx: 3, fill: '#4a3626' }, g);
  S('rect', { x: x0, y, width: x1 - x0, height: 12, fill: '#9aa3b2' }, g); S('rect', { x: x0, y: y + 8, width: x1 - x0, height: 4, fill: '#5d6675' }, g); return g; }
// Offener Wagen voller Münzen mit Ziffer (Monat 1–12), Ursprung Mitte unten
function muenzwagen(p, nr, seed) {
  const g = S('g', {}, p), r = mulberry32(seed);
  for (let i = 0; i < 11; i++) { const m = muenze(g, 0.9), z = i < 5 ? 0 : i < 9 ? 1 : 2; tf(m, (i < 5 ? (i - 2) * 46 : i < 9 ? (i - 6.5) * 46 : (i - 9.5) * 46) + (r() - 0.5) * 12, -232 - z * 20, 1, (r() - 0.5) * 24); }
  S('path', { d: 'M-128 -232 L128 -232 L112 -56 L-112 -56 Z', fill: '#c8543a' }, g); S('path', { d: 'M-128 -232 L128 -232 L126 -206 L-126 -206 Z', fill: '#8e3322' }, g); S('path', { d: 'M0 -206 L126 -206 L112 -56 L0 -56 Z', fill: '#000', opacity: 0.1 }, g);
  S('text', { ...ZIFFER, x: 0, y: -84, 'font-size': 110, fill: '#fff3d6' }, g, String(nr));
  S('rect', { x: 112, y: -82, width: 50, height: 12, fill: '#2a2f3d' }, g); const R = [];
  for (const q of [-66, 66]) { const w = S('g', { transform: `translate(${q},-28)` }, g); S('circle', { r: 28, fill: '#14161c' }, w); S('circle', { r: 14, fill: '#8a93a1' }, w); R.push(S('rect', { x: -2.5, y: -14, width: 5, height: 28, fill: '#4b5260' }, w)); }
  return { g, set(x, y) { tf(g, x, y); R.forEach((s) => s.setAttribute('transform', `rotate(${((x / 28) * 57.3) % 360})`)); } };
}
// Fallblatt-Anzeige: n Klappen; zeige(i, zeichen, k) k = Lage der Klappe (0 = ruhig)
function fallblatt(p, n, { w = 150, h = 230, gap = 16, komma = 2 } = {}) {
  const g = S('g', {}, p), kw = 46, W = n * w + (n - 1) * gap + kw, F_ = []; let x = -W / 2;
  S('rect', { x: -W / 2 - 40 + 10, y: -h / 2 - 44 + 14, width: W + 80, height: h + 88, rx: 26, fill: '#000', opacity: 0.35 }, g);
  S('rect', { x: -W / 2 - 40, y: -h / 2 - 44, width: W + 80, height: h + 88, rx: 26, fill: '#232834' }, g); S('rect', { x: -W / 2 - 22, y: -h / 2 - 26, width: W + 44, height: h + 52, rx: 16, fill: '#0c0f15' }, g);
  for (let i = 0; i < n; i++) { if (i === komma) { S('circle', { cx: x + 14, cy: h / 2 - 40, r: 13, fill: F.gelb }, g); S('path', { d: `M${x + 25} ${h / 2 - 38} Q${x + 26} ${h / 2 - 14} ${x + 6} ${h / 2 - 8} L${x + 12} ${h / 2 - 30} Z`, fill: F.gelb }, g); x += kw; }
    const c = S('g', { transform: `translate(${x + w / 2},0)` }, g); S('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 12, fill: '#1c212b' }, c); S('rect', { x: -w / 2, y: 0, width: w, height: h / 2, rx: 12, fill: '#262c39' }, c);
    const z = S('text', { ...ZIFFER, x: 0, y: 70, 'font-size': 196, fill: F.gelb }, c, '0');
    const kl = S('rect', { x: -w / 2, y: -h / 2, width: w, height: h / 2, rx: 12, fill: '#323a4b' }, c);
    S('rect', { x: -w / 2, y: -3, width: w, height: 6, fill: '#0c0f15' }, c); S('rect', { x: -w / 2 - 5, y: -16, width: 10, height: 32, rx: 4, fill: '#8a93a1' }, c); S('rect', { x: w / 2 - 5, y: -16, width: 10, height: 32, rx: 4, fill: '#8a93a1' }, c);
    F_.push({ z, kl }); x += w + gap; }
  return { g, zeige(i, zei, k) { const f = F_[i]; f.z.textContent = zei; zeig(f.kl, k > 0); if (k > 0) { const s = Math.cos(Math.PI * k), hh = (h / 2) * Math.abs(s); f.kl.setAttribute('y', (s > 0 ? -hh : 0).toFixed(1)); f.kl.setAttribute('height', hh.toFixed(1)); } } };
}
// Mensch (Wintermantel, Schal, Mütze; kein Gesicht-Vorbild). Ursprung zwischen den Füßen, schaut nach rechts. set(phase, geht)
function mensch(p, { mantel = '#3b7be0', schal = F.gelb, haut = '#e8b48c', koffer = false, rueck = false } = {}) {
  const g = S('g', {}, p);
  S('ellipse', { cx: 0, cy: 4, rx: 70, ry: 11, fill: '#000', opacity: 0.28 }, g);
  const bein = (c) => { const b = S('g', {}, g); S('rect', { x: -15, y: 0, width: 30, height: 116, rx: 12, fill: c }, b); S('path', { d: 'M-16 98 L18 98 Q40 102 40 120 L-16 120 Z', fill: '#1b1e27' }, b); return b; };
  const b1 = bein('#222838'), b2 = bein('#2d3548');
  S('path', { d: 'M-50 -110 Q-54 -292 0 -296 Q54 -292 54 -110 Z', fill: mantel }, g); S('path', { d: 'M10 -110 L12 -294 Q54 -288 54 -110 Z', fill: '#000', opacity: 0.12 }, g);
  const arm = S('g', { transform: 'translate(-4,-256)' }, g), ai = S('g', {}, arm); S('rect', { x: -15, y: 0, width: 30, height: 124, rx: 15, fill: mantel }, ai); S('rect', { x: -15, y: 0, width: 30, height: 124, rx: 15, fill: '#000', opacity: 0.2 }, ai); S('circle', { cx: 0, cy: 126, r: 15, fill: haut }, ai);
  if (koffer) { const k = S('g', { transform: 'translate(0,136)' }, ai); S('rect', { x: -5, y: -8, width: 10, height: 20, fill: '#2a2f3d' }, k); S('rect', { x: -46, y: 8, width: 92, height: 68, rx: 10, fill: '#b3542e' }, k); S('rect', { x: -46, y: 30, width: 92, height: 8, fill: '#7a3519' }, k); }
  S('circle', { cx: 4, cy: -338, r: 46, fill: haut }, g);
  S('path', { d: 'M-44 -346 Q-46 -404 4 -404 Q52 -404 52 -346 Z', fill: schal }, g); S('rect', { x: -48, y: -356, width: 104, height: 20, rx: 10, fill: '#fff', opacity: 0.85 }, g); S('circle', { cx: 4, cy: -410, r: 14, fill: '#fff' }, g);
  if (!rueck) { S('circle', { cx: 30, cy: -324, r: 5, fill: F.tinte }, g); S('circle', { cx: 47, cy: -318, r: 7, fill: '#d99c74' }, g); }
  S('rect', { x: -44, y: -304, width: 92, height: 30, rx: 15, fill: schal }, g); S('rect', { x: -40, y: -290, width: 26, height: 84, rx: 10, fill: schal }, g);
  return { g, set(ph, a = 1) { b1.setAttribute('transform', `translate(-14,-122) rotate(${(26 * a * Math.sin(ph)).toFixed(1)})`); b2.setAttribute('transform', `translate(16,-122) rotate(${(-26 * a * Math.sin(ph)).toFixed(1)})`); ai.setAttribute('transform', `rotate(${(koffer ? 5 : 22) * a * Math.sin(ph + 0.4)})`); } };
}
function zahnrad(p, r, n, farbe, kern = '#14161c') { const g = S('g', {}, p), i = S('g', {}, g);
  for (let k = 0; k < n; k++) S('rect', { x: -r * 0.13, y: -r * 1.2, width: r * 0.26, height: r * 0.4, rx: r * 0.05, fill: farbe, transform: `rotate(${(360 / n) * k})` }, i);
  S('circle', { r, fill: farbe }, i); S('circle', { r: r * 0.68, fill: '#000', opacity: 0.16 }, i); for (let k = 0; k < 4; k++) S('rect', { x: -r * 0.08, y: -r * 0.66, width: r * 0.16, height: r * 1.32, fill: farbe, transform: `rotate(${45 * k})` }, i); S('circle', { r: r * 0.24, fill: kern }, i);
  return (x, y, a) => g.setAttribute('transform', `translate(${x},${y}) rotate(${a.toFixed(1)})`); }
function dampf(p, { n = 12, farbe = '#ffffff' } = {}) { const g = S('g', {}, p), P = []; for (let i = 0; i < n; i++) P.push(S('circle', { fill: farbe }, g));
  return (t, x, y, staerke = 1) => P.forEach((e, i) => { const ph = mod(t * 0.7 + i / n, 1); e.setAttribute('cx', (x + Math.sin(ph * 5 + i * 2) * 22 + ph * 40).toFixed(1)); e.setAttribute('cy', (y - ph * 190).toFixed(1)); e.setAttribute('r', (12 + ph * 40).toFixed(1)); e.setAttribute('opacity', (staerke * 0.5 * Math.min(1, ph * 6) * (1 - ph)).toFixed(3)); }); }
// Ticketkarte (kleines Deutschlandticket ohne Text), Ursprung Mitte
function karte(p, s = 1) { const g = S('g', {}, p), i = S('g', { transform: `scale(${s})` }, g); S('rect', { x: -104, y: -62, width: 220, height: 136, rx: 18, fill: '#000', opacity: 0.3 }, i); S('rect', { x: -110, y: -70, width: 220, height: 140, rx: 18, fill: '#f5f2e9' }, i); S('path', { d: 'M-110 -52 Q-110 -70 -92 -70 L92 -70 Q110 -70 110 -52 L110 -26 L-110 -14 Z', fill: F.marke }, i); S('path', { d: 'M-110 -14 L110 -26 L110 -14 L-110 -2 Z', fill: F.gelb }, i);
  const c = code(i, { n: 11, zelle: 19, seed: 34 }); c.g.setAttribute('transform', 'translate(66,30) scale(0.27)'); c.set(1); for (let k = 0; k < 3; k++) S('rect', { x: -92, y: 12 + k * 18, width: 100 - k * 24, height: 9, rx: 4, fill: '#b9b4a4' }, i); return g; }
// Bahnhofsuhr, Ursprung Mitte
function uhr(p, r = 120) { const g = S('g', {}, p); S('circle', { cx: 6, cy: 8, r: r + 12, fill: '#000', opacity: 0.3 }, g); S('circle', { r: r + 12, fill: '#2a2f3d' }, g); S('circle', { r, fill: '#f5f2e9' }, g);
  for (let k = 0; k < 12; k++) S('rect', { x: -4, y: -r * 0.93, width: 8, height: k % 3 ? r * 0.14 : r * 0.26, fill: F.tinte, transform: `rotate(${30 * k})` }, g);
  const h = S('rect', { x: -6, y: -r * 0.55, width: 12, height: r * 0.68, rx: 5, fill: F.tinte }, g), m = S('rect', { x: -4, y: -r * 0.82, width: 8, height: r * 0.96, rx: 4, fill: F.tinte }, g); const s = S('g', {}, g); S('rect', { x: -2.5, y: -r * 0.7, width: 5, height: r * 0.9, fill: F.rot }, s); S('circle', { cy: -r * 0.66, r: r * 0.09, fill: F.rot }, s); S('circle', { r: 7, fill: F.rot }, g);
  return { g, set(std, t) { h.setAttribute('transform', `rotate(${(30 * std).toFixed(1)})`); m.setAttribute('transform', `rotate(${((360 * std) % 360).toFixed(1)})`); s.setAttribute('transform', `rotate(${((t * 60) % 360).toFixed(1)})`); } }; }
// Schnee-Wirbel (Fahrtwind): Streifen und Flocken rasen nach links
function wirbel(p, { n = 60, seed = 3 } = {}) { const g = S('g', {}, p), r = mulberry32(seed), P = []; for (let i = 0; i < n; i++) P.push({ e: S('rect', { height: (4 + 6 * r()).toFixed(1), rx: 4, fill: '#fff' }, g), y: r(), v: 1400 + 1500 * r(), x: r() * 1600, l: 20 + 90 * r(), o: 0.3 + 0.5 * r(), ph: r() * 6.28 });
  return (t, y0, y1, k) => { zeig(g, k > 0.01); if (k <= 0.01) return; P.forEach((q) => { q.e.setAttribute('x', (1300 - mod(q.x + q.v * t, 1600)).toFixed(1)); q.e.setAttribute('y', (lerp(y0, y1, q.y) + 26 * Math.sin(t * 7 + q.ph)).toFixed(1)); q.e.setAttribute('width', (q.l * (0.3 + 0.7 * k)).toFixed(1)); q.e.setAttribute('opacity', (q.o * k).toFixed(2)); }); }; }
function flieger(p) { const g = S('g', {}, p); S('path', { d: 'M-90 -10 L100 -46 L-34 30 Z', fill: '#ffffff' }, g); S('path', { d: 'M-34 30 L100 -46 L-20 66 Z', fill: '#c9d6ea' }, g); S('path', { d: 'M-34 30 L-20 66 L4 38 Z', fill: '#93a6c4' }, g); return g; }

const PREISE = [[49, '49', '2023'], [58, '58', '2025'], [63, '63', '2026'], [66.8, '66,80', '2027']], KX = [190, 400, 610, 815], KTOP = PREISE.map((q) => 1240 - q[0] * 8);
const kurve = (u) => { const v = clamp(u) * 3, i = Math.min(2, Math.floor(v)), f = v - i, k = sstep(0.2, 0.8, f); return [lerp(KX[i], KX[i + 1], f), lerp(KTOP[i], KTOP[i + 1], k)]; };

async function build() {
  const { svg, defs } = buehne2d({});

  // Szene A: Bahnsteig im Schnee – Zug rollt ein, Handy-Ticket groß in der Hand (Startbild/Loop)
  const As = S('g', {}, svg);
  hinter(As, defs, 'ah', [[0, '#0a1030'], [0.55, '#1d2a66'], [1, '#3a4f9e']], '#141a3c', 1120);
  const mondA = S('circle', { cx: 850, cy: 690, r: 54, fill: '#fff3c4', opacity: 0.9 }, As); S('circle', { cx: 850, cy: 690, r: 92, fill: '#fff3c4', opacity: 0.1 }, As);
  for (let i = 0; i < 9; i++) { const h = 120 + ((i * 67) % 150); S('rect', { x: -260 + i * 190, y: 1120 - h, width: 170, height: h, fill: '#131b45' }, As); for (let k = 0; k < 4; k++) S('rect', { x: -236 + i * 190 + (k % 2) * 70, y: 1120 - h + 26 + Math.floor(k / 2) * 52, width: 34, height: 28, rx: 3, fill: '#ffd98a', opacity: (i + k) % 3 ? 0.65 : 0.12 }, As); }
  gleis(As, 1130); const zgA = zug(As, { n: 3 }); const snA1 = schnee(As, { n: 60, x0: -200, y0: 520, w: 1500, h: 720, seed: 4, r: [2, 5] });
  S('rect', { x: -700, y: 1178, width: 2500, height: 900, fill: '#59617a' }, As); S('rect', { x: -700, y: 1178, width: 2500, height: 22, fill: '#eef3fb' }, As); S('rect', { x: -700, y: 1216, width: 2500, height: 22, fill: 'url(#fl-warn)' }, As);
  for (let i = 0; i < 12; i++) S('path', { d: `M${-600 + i * 190} 1262 L${-700 + i * 210} 1900`, stroke: '#474e66', 'stroke-width': 5 }, As);
  const handA = S('g', {}, As); S('path', { d: 'M-150 1300 L-120 300 Q-120 180 0 180 Q140 180 150 300 L190 1300 Z', fill: '#c8543a' }, handA); S('rect', { x: -150, y: 372, width: 320, height: 60, rx: 26, fill: '#f5f2e9' }, handA);
  const hA = ticketHandy(As, defs, 'cpA'); const daumA = S('path', { d: 'M-40 70 Q-46 -10 -8 -70 Q14 -100 34 -78 Q44 -60 30 -26 Q12 20 14 120 L-10 170 Z', fill: '#d9664a' }, As);
  const mrA = muenzregen(As, { n: 12, seed: 5, gross: 1.15 }), fuA = funken(As, { n: 26, seed: 6 }), snA2 = schnee(As, { n: 26, x0: -100, y0: 560, w: 1300, h: 1400, seed: 14, r: [4, 8] });

  // Szene B: Bahnhofshalle mit Fallblatt-Anzeige
  const Bs = S('g', {}, svg);
  hinter(Bs, defs, 'bh', [[0, '#1d1204'], [0.55, '#5a3a0a'], [1, '#a8741c']], '#3a2608', 1240);
  for (let i = 0; i < 5; i++) { const x = -190 + i * 310; S('path', { d: `M${x} 1240 L${x} 760 Q${x + 125} 590 ${x + 250} 760 L${x + 250} 1240 Z`, fill: '#ffd98a', opacity: 0.13 }, Bs); S('rect', { x: x + 120, y: 680, width: 10, height: 560, fill: '#3a2608', opacity: 0.6 }, Bs); }
  for (let i = 0; i < 10; i++) S('path', { d: `M${540 + (i - 4.5) * 120} 1240 L${540 + (i - 4.5) * 330} 1920`, stroke: '#000', 'stroke-opacity': 0.16, 'stroke-width': 6 }, Bs);
  S('rect', { x: 250, y: 300, width: 12, height: 400, fill: '#1b1206' }, Bs); S('rect', { x: 818, y: 300, width: 12, height: 400, fill: '#1b1206' }, Bs);
  const fbB = fallblatt(Bs, 4); fbB.g.setAttribute('transform', 'translate(540,800)');
  const mB = [mensch(Bs, { mantel: '#2f9c8c', schal: F.rot, rueck: true }), mensch(Bs, { mantel: '#7a4fc0', schal: F.gelb, koffer: true, rueck: true }), mensch(Bs, { mantel: '#3b7be0', schal: '#f5f2e9', rueck: true })];
  const fuB = funken(Bs, { n: 30, seed: 22 });

  // Szene C: Münz-Zug – 12 Wagen = 12 Monate
  const Cs = S('g', {}, svg);
  hinter(Cs, defs, 'ch', [[0, '#03201f'], [0.6, '#0a4a45'], [1, '#14897c']], '#06302c', 1240);
  const mond = S('circle', { cx: 820, cy: 780, r: 120, fill: '#9ff0dd', opacity: 0.12 }, Cs); const beC = S('g', {}, Cs);
  for (let i = 0; i < 14; i++) { const x = -300 + i * 190, h = 160 + ((i * 83) % 170); S('path', { d: `M${x - 150} 1180 L${x} ${1180 - h} L${x + 160} 1180 Z`, fill: i % 2 ? '#0b3f3b' : '#0f524c' }, beC); S('path', { d: `M${x - 42} ${1180 - h * 0.73} L${x} ${1180 - h} L${x + 44} ${1180 - h * 0.73} L${x + 12} ${1180 - h * 0.78} L${x - 10} ${1180 - h * 0.7} Z`, fill: '#d9f5ef' }, beC); }
  const taC = S('g', {}, Cs); for (let i = 0; i < 46; i++) { const x = -400 + i * 120 + ((i * 37) % 50), h = 110 + ((i * 53) % 70); S('path', { d: `M${x - h * 0.34} 1190 L${x} ${1190 - h} L${x + h * 0.34} 1190 Z`, fill: '#062b28' }, taC); S('path', { d: `M${x - h * 0.15} ${1190 - h * 0.56} L${x} ${1190 - h} L${x + h * 0.15} ${1190 - h * 0.56} Z`, fill: '#cfe9e4' }, taC); }
  gleis(Cs, 1222); const lokC = zug(Cs, { n: 1, farbe: '#2b3f8f', dunkel: '#1a2860', L: 440, h: 270 }); const wC = []; for (let i = 1; i <= 12; i++) wC.push(muenzwagen(Cs, i, 30 + i));
  const wiC = wirbel(Cs, { n: 34, seed: 9 }), fuC = funken(Cs, { n: 34, seed: 17 });

  // Szene K: Preis-Säulen 49 / 58 / 63 / 66,80 mit Lore auf der Schiene
  const Ks = S('g', {}, svg);
  hinter(Ks, defs, 'kh', [[0, '#12062a'], [0.6, '#33125a'], [1, '#6a35a0']], '#1e0a36', 1240);
  const snK = schnee(Ks, { n: 50, x0: -100, y0: 560, w: 1300, h: 700, seed: 31, r: [2, 4] });
  const FK = ['#8f6be0', '#b061d6', '#e0579a', F.rot], saeK = PREISE.map((q, i) => { const g = S('g', {}, Ks), h = q[0] * 8; S('rect', { x: -78, y: 0, width: 156, height: h + 200, rx: 14, fill: FK[i] }, g); S('rect', { x: 18, y: 0, width: 60, height: h + 200, rx: 14, fill: '#000', opacity: 0.12 }, g); S('rect', { x: -86, y: -8, width: 172, height: 22, rx: 8, fill: '#f5f2e9' }, g);
    S('text', { ...ZIFFER, x: 0, y: 104, 'font-size': q[1].length > 3 ? 54 : 78, fill: '#fff' }, g, q[1]); S('rect', { x: -56, y: h - 84, width: 112, height: 52, rx: 10, fill: '#00000055' }, g); S('text', { ...ZIFFER, x: 0, y: h - 45, 'font-size': 38, fill: '#fff3d6' }, g, q[2]); return g; });
  const bodK = S('rect', { x: -800, y: 1240, width: 2700, height: 900, fill: '#1e0a36' }, Ks);
  const loreK = S('g', {}, Ks), li = muenzwagen(loreK, '', 55); li.g.setAttribute('transform', 'scale(0.5)'); const fuK = funken(Ks, { n: 24, seed: 41 });

  // Szene D: Preis-Maschine
  const Ds = S('g', {}, svg);
  hinter(Ds, defs, 'dh', [[0, '#240a04'], [0.6, '#6a260f'], [1, '#b04a20']], '#3a1408', 1240);
  for (let i = 0; i < 7; i++) S('rect', { x: -300 + i * 260, y: 560, width: 20, height: 680, fill: '#000', opacity: 0.12 }, Ds);
  const maD = S('rect', { x: 826, y: 620, width: 28, height: 620, rx: 8, fill: '#2a2f3d' }, Ds); for (let i = 0; i < 12; i++) S('rect', { x: 826, y: 640 + i * 48, width: 28, height: 8, fill: '#59617a' }, Ds);
  const daD = dampf(Ds, { n: 14 }); S('rect', { x: 590, y: 760, width: 56, height: 130, fill: '#2a2f3d' }, Ds); S('rect', { x: 580, y: 744, width: 76, height: 24, rx: 6, fill: '#4b5260' }, Ds);
  const itD = S('g', {}, Ds);   // fallende Teile hinter den Trichtern
  const lohnD = S('g', {}, itD); S('path', { d: 'M-62 70 Q-84 -10 -26 -44 L26 -44 Q84 -10 62 70 Z', fill: '#c9a56a' }, lohnD); S('path', { d: 'M-30 -44 L-42 -80 L42 -80 L30 -44 Z', fill: '#b08c52' }, lohnD); S('rect', { x: -36, y: -52, width: 72, height: 14, rx: 7, fill: '#7a5a2c' }, lohnD); S('circle', { cy: 18, r: 32, fill: F.gelb }, lohnD); S('circle', { cy: 18, r: 22, fill: 'none', stroke: '#c9971f', 'stroke-width': 5 }, lohnD);
  const enD = S('g', {}, itD); S('circle', { r: 74, fill: F.gelb, opacity: 0.22 }, enD); S('path', { d: 'M14 -84 L-46 12 L-6 12 L-18 84 L48 -18 L6 -18 Z', fill: F.gelb }, enD); S('path', { d: 'M14 -84 L6 -18 L48 -18 L-18 84 L-6 12 L8 -10 Z', fill: '#fff', opacity: 0.25 }, enD);
  for (const x of [250, 470]) { S('path', { d: `M${x - 100} 760 L${x + 100} 760 L${x + 44} 880 L${x - 44} 880 Z`, fill: '#8a93a1' }, Ds); S('path', { d: `M${x + 10} 760 L${x + 100} 760 L${x + 44} 880 L${x + 4} 880 Z`, fill: '#000', opacity: 0.16 }, Ds); S('rect', { x: x - 108, y: 748, width: 216, height: 22, rx: 9, fill: '#c6ccd4' }, Ds); }
  S('rect', { x: 132, y: 876, width: 560, height: 376, rx: 30, fill: '#000', opacity: 0.25 }, Ds); S('rect', { x: 120, y: 866, width: 560, height: 376, rx: 30, fill: '#2b3646' }, Ds); S('rect', { x: 120, y: 866, width: 560, height: 46, rx: 22, fill: '#3d4c62' }, Ds); S('rect', { x: 120, y: 1204, width: 560, height: 38, fill: 'url(#fl-warn)' }, Ds);
  S('circle', { cx: 280, cy: 1058, r: 126, fill: '#121722' }, Ds); const zr = [zahnrad(Ds, 58, 10, '#e0a21b'), zahnrad(Ds, 40, 8, '#c8543a'), zahnrad(Ds, 34, 7, '#8a93a1')]; S('circle', { cx: 280, cy: 1058, r: 126, fill: 'none', stroke: '#8a93a1', 'stroke-width': 12 }, Ds);
  S('path', { d: 'M440 1120 A 100 100 0 0 1 640 1120 Z', fill: '#f5f2e9' }, Ds); S('path', { d: 'M448 1112 A 92 92 0 0 1 494 1040 L508 1064 A 64 64 0 0 0 476 1112 Z', fill: F.gruen }, Ds); S('path', { d: 'M586 1040 A 92 92 0 0 1 632 1112 L604 1112 A 64 64 0 0 0 572 1064 Z', fill: F.rot }, Ds); S('path', { d: 'M500 1036 A 92 92 0 0 1 580 1036 L568 1062 A 64 64 0 0 0 512 1062 Z', fill: F.gelb }, Ds);
  const zeD = S('path', { d: 'M-7 0 L0 -82 L7 0 Z', fill: F.tinte }, Ds); S('circle', { cx: 540, cy: 1116, r: 13, fill: F.tinte }, Ds);
  const laD = [0, 1, 2].map((i) => S('circle', { cx: 480 + i * 60, cy: 1166, r: 14, fill: F.gelb }, Ds));
  const kaD = S('g', {}, Ds); S('rect', { x: -52, y: -24, width: 104, height: 48, rx: 10, fill: '#59617a' }, kaD); karte(kaD, 0.92); const pfD = S('path', { d: 'M0 -70 L62 0 L24 0 L24 70 L-24 70 L-24 0 L-62 0 Z', fill: F.rot }, Ds); const fuD = funken(Ds, { n: 26, seed: 19 }), fuD2 = funken(Ds, { n: 14, seed: 29 });

  // Szene E: Kleingedrucktes unter der Lupe
  const Es = S('g', {}, svg);
  hinter(Es, defs, 'eh', [[0, '#081426'], [0.6, '#16305a'], [1, '#2d5590']], '#0b1c38', 1280);
  const blE = S('g', { transform: 'translate(540,960) rotate(-3)' }, Es); S('rect', { x: -330, y: -340, width: 690, height: 900, rx: 14, fill: '#000', opacity: 0.3 }, blE); S('rect', { x: -345, y: -356, width: 690, height: 900, rx: 14, fill: '#f5f2e9' }, blE); S('rect', { x: -345, y: -356, width: 690, height: 70, rx: 14, fill: F.marke }, blE); S('rect', { x: -345, y: -304, width: 690, height: 18, fill: F.gelb }, blE);
  const rE = mulberry32(77), zeilen = (p, n, x, y0, dy, h, w) => { for (let i = 0; i < n; i++) { let q = x; while (q < x + w - 60) { const l = h * (2 + 7 * rE()); S('rect', { x: q.toFixed(1), y: y0 + i * dy, width: Math.min(l, x + w - q).toFixed(1), height: h, rx: h / 2, fill: '#8d8a80' }, p); q += l + h * 1.1; } } };
  zeilen(blE, 34, -300, -256, 22, 8, 600);
  const luE = S('g', {}, Es), clE = S('clipPath', { id: 'cpE' }, defs); S('circle', { r: 196 }, clE);
  S('path', { d: 'M150 150 L330 330', stroke: '#000', 'stroke-opacity': 0.25, 'stroke-width': 62, 'stroke-linecap': 'round', transform: 'translate(10,14)' }, luE); S('path', { d: 'M150 150 L330 330', stroke: '#7a3a1c', 'stroke-width': 56, 'stroke-linecap': 'round' }, luE); S('path', { d: 'M150 150 L196 196', stroke: '#c9971f', 'stroke-width': 62 }, luE);
  const liE = S('g', { 'clip-path': 'url(#cpE)' }, luE); S('circle', { r: 196, fill: '#fffdf4' }, liE); const grE = S('g', {}, liE); zeilen(grE, 16, -900, -520, 64, 24, 1900);
  const kaE = kalender(liE, '10', { w: 250, h: 280 }); S('circle', { r: 196, fill: 'none', stroke: '#000', 'stroke-opacity': 0.16, 'stroke-width': 26 }, liE); S('path', { d: 'M-150 -70 Q-110 -150 -30 -164', fill: 'none', stroke: '#fff', 'stroke-width': 16, 'stroke-linecap': 'round', opacity: 0.85 }, liE);
  S('circle', { r: 206, fill: 'none', stroke: '#c9971f', 'stroke-width': 26 }, luE); S('circle', { r: 214, fill: 'none', stroke: '#fff3c4', 'stroke-width': 4, opacity: 0.5 }, luE); const fuE = funken(Es, { n: 30, seed: 51, farben: [F.rot, F.gelb] });

  // Szene F: Bahnübergang – Schranke fällt, Zug rast durch
  const Fs = S('g', {}, svg);
  hinter(Fs, defs, 'fh', [[0, '#1c060c'], [0.6, '#5a1420'], [1, '#a03040']], '#2a0a12', 1120);
  const taF = S('g', {}, Fs); for (let i = 0; i < 18; i++) { const x = -300 + i * 100 + ((i * 41) % 40), h = 150 + ((i * 67) % 130); S('path', { d: `M${x - h * 0.34} 1120 L${x} ${1120 - h} L${x + h * 0.34} 1120 Z`, fill: '#3a0c16' }, taF); S('path', { d: `M${x - h * 0.14} ${1120 - h * 0.6} L${x} ${1120 - h} L${x + h * 0.14} ${1120 - h * 0.6} Z`, fill: '#f0d5d9' }, taF); }
  gleis(Fs, 1120); const zgF = zug(Fs, { n: 4, farbe: '#2b3f8f', dunkel: '#1a2860', h: 320, L: 640 }); const wiF = wirbel(Fs, { n: 90, seed: 13 });
  S('path', { d: 'M-700 1168 L1800 1168 L1800 2000 L-700 2000 Z', fill: '#e9e2e6' }, Fs); S('path', { d: 'M300 1168 L760 1168 L980 2000 L-60 2000 Z', fill: '#4b4656' }, Fs); for (let i = 0; i < 4; i++) S('rect', { x: 512, y: 1190 + i * 150, width: 24 + i * 6, height: 80, rx: 5, fill: '#f5f2e9', opacity: 0.8 }, Fs);
  const meF = mensch(Fs, { mantel: '#3b7be0', koffer: true });
  const poF = S('g', { transform: 'translate(846,1250)' }, Fs); S('rect', { x: -17, y: -470, width: 34, height: 470, fill: '#d9dde3' }, poF); for (let i = 0; i < 4; i++) S('rect', { x: -17, y: -440 + i * 118, width: 34, height: 56, fill: F.rot }, poF); S('rect', { x: -44, y: -176, width: 88, height: 176, rx: 12, fill: '#2a2f3d' }, poF);
  S('rect', { x: -78, y: -600, width: 156, height: 140, rx: 22, fill: '#14161c' }, poF); const l1 = S('circle', { cx: -36, cy: -530, r: 27, fill: F.rot }, poF), l2 = S('circle', { cx: 36, cy: -530, r: 27, fill: F.rot }, poF), g1 = S('circle', { cx: -36, cy: -530, r: 70, fill: F.rot, opacity: 0.3 }, poF), g2 = S('circle', { cx: 36, cy: -530, r: 70, fill: F.rot, opacity: 0.3 }, poF);
  const baF = S('g', {}, Fs); S('rect', { x: -640, y: -19, width: 700, height: 38, rx: 12, fill: '#f5f2e9' }, baF); for (let i = 0; i < 6; i++) S('rect', { x: -630 + i * 116, y: -19, width: 58, height: 38, fill: F.rot }, baF); S('rect', { x: 30, y: -36, width: 70, height: 72, rx: 10, fill: '#2a2f3d' }, baF); S('circle', { r: 20, fill: '#8a93a1' }, baF);
  Fs.appendChild(meF.g);
  const fuF = funken(Fs, { n: 24, seed: 61, farben: [F.rot, '#fff', F.gelb] });

  // Szene G: Kalender Dezember (Blatt reißt ab) und Januar (neues Blatt)
  const Gs = S('g', {}, svg);
  hinter(Gs, defs, 'gh', [[0, '#04170f'], [0.6, '#0d3b26'], [1, '#1f7a52']], '#062016', 1200);
  const liG = S('path', { d: 'M720 620 L800 620 L1000 1230 L520 1230 Z', fill: '#fff3c4', opacity: 0 }, Gs); const snG = schnee(Gs, { n: 46, x0: -200, y0: 560, w: 1500, h: 700, seed: 25, r: [2, 5] });
  for (const x of [310, 760]) { S('ellipse', { cx: x, cy: 1204, rx: 190, ry: 20, fill: '#000', opacity: 0.35 }, Gs); S('path', { d: `M${x - 120} 1200 L${x - 70} 900 L${x + 70} 900 L${x + 120} 1200 Z`, fill: '#0a2a1b' }, Gs); }
  const leG = S('g', { transform: 'translate(310,960)' }, Gs); S('rect', { x: -170, y: -190, width: 340, height: 380, rx: 24, fill: '#7d8791' }, leG); S('rect', { x: -170, y: -190, width: 340, height: 88, rx: 24, fill: '#4b5260' }, leG); S('path', { d: 'M-170 -102 L-120 -92 L-70 -106 L-20 -90 L40 -108 L90 -92 L140 -106 L170 -98 L170 -126 L-170 -126 Z', fill: '#f5f2e9' }, leG); const kreG = S('path', { d: 'M-60 -20 L60 100 M60 -20 L-60 100', stroke: '#4b5260', 'stroke-width': 30, 'stroke-linecap': 'round', fill: 'none' }, leG);
  const neG = kalender(Gs, '10', { w: 340, h: 380, rot: F.gruen }), k1G = kalender(Gs, '10', { w: 340, h: 380 }); const uhG = uhr(Gs, 76), glG = glitzer(Gs, { n: 20, seed: 4 }), fuG = funken(Gs, { n: 24, seed: 71 });

  // Szene H: Bitte (Marken-Blau) – Papierflieger von Handy zu Handy
  const Hs = S('g', {}, svg);
  S('rect', { x: -500, y: -200, width: 2100, height: 2400, fill: F.marke }, Hs); S('rect', { x: -500, y: -200, width: 2100, height: 2400, fill: 'url(#fl-punkte)' }, Hs); S('rect', { x: -500, y: 1240, width: 2100, height: 900, fill: '#123f7c' }, Hs);
  const spH = []; for (let i = 0; i < 16; i++) spH.push(S('circle', { r: 6, fill: '#fff' }, Hs));
  const h1H = ticketHandy(Hs, defs, 'cpH'), h2H = handy(Hs, { bild: '#16458a' }), knH = S('g', {}, Hs); S('circle', { r: 58, fill: F.gelb }, knH); S('path', { d: 'M-26 14 L26 -18 M26 -18 L-2 -22 M26 -18 L14 8', stroke: F.tinte, 'stroke-width': 11, 'stroke-linecap': 'round', fill: 'none' }, knH);
  const kaH = karte(Hs, 1.0), flH = flieger(Hs), shH = schild(Hs, 64, F.gruen), glH = glitzer(Hs, { n: 18, seed: 12 });

  const fab = fabrik(svg), fl = flut(svg);
  const blitz = S('rect', { width: 1080, height: 1920, fill: '#fff8e0', opacity: 0 }, svg);

  // ---------- Text (HTML)
  const ov = new Overlay(DATA, { chip: 'Kleingedruckt', folge: 21 });
  const kopf = '<span style="font-size:72px">DEUTSCHLANDTICKET</span><br><span class="y">3,80 € TEURER</span>';
  ov.block({ cls: 'hl s', html: kopf, top: 345, tIn: -1, tOut: tB - 0.12 }); ov.block({ cls: 'hl s', html: kopf, top: 345, tIn: tJ + 0.25, tOut: 99 });
  ov.block({ cls: 'hl s', top: 345, tIn: tB + 0.15, tOut: tC - 0.12, html: 'AB 1. JANUAR<br><span class="y">PRO MONAT</span>' });
  const bC = ov.block({ cls: 'ro', top: 345, tIn: tC + 0.15, tOut: tK - 0.12, html: '<div class="l">12 MONATE</div><div class="v"><span class="y"><span class="n">0,00</span> €</span></div><div class="z">IM GANZEN JAHR 2027</div>' });
  ov.block({ cls: 'hl s', top: 345, tIn: tK + 0.15, tOut: tD - 0.12, html: 'GESTARTET<br><span class="y">MIT 49 €</span>' });
  ov.block({ cls: 'hl xs', top: 345, tIn: tD + 0.15, tOut: tSteigt - 0.15, html: 'DEN PREIS MACHT<br><span class="y">EINE FORMEL</span>' });
  ov.block({ cls: 'hl xs', top: 345, tIn: tSteigt, tOut: tE - 0.12, html: 'KOSTEN RAUF,<br><span class="y">TICKET RAUF</span>' });
  ov.block({ cls: 'hl xs', top: 345, tIn: tE + 0.15, tOut: t10 - 0.2, html: 'IM KLEIN-<br>GEDRUCKTEN:' });
  ov.block({ cls: 'hl s', top: 345, tIn: t10 - 0.05, tOut: tF - 0.12, html: 'KÜNDIGEN<br><span class="y">BIS ZUM 10.</span>' });
  ov.block({ cls: 'hl s', top: 345, tIn: tF + 0.15, tOut: tMit - 0.3, html: 'NACH DEM 10.<br><span class="r">GEKÜNDIGT?</span>' });
  ov.stamp({ text: '+1 MONAT', kind: 'rot', top: 370, tIn: tMit, tOut: tG - 0.12 });
  ov.block({ cls: 'hl s', top: 345, tIn: tG + 0.15, tOut: tNaechst - 0.15, html: 'FÜR JANUAR<br><span class="r">VORBEI</span>' });
  ov.block({ cls: 'hl s', top: 345, tIn: tNaechst + 0.05, tOut: tH - 0.12, html: 'STICHTAG:<br><span class="y">10. JANUAR</span>' });
  ov.block({ cls: 'hl s', top: 345, tIn: tH + 0.15, tOut: tI - 0.12, html: 'CREW, SCHICKT<br><span class="y">DAS WEITER</span>' });
  ov.block({ top: 335, tIn: tI + 0.2, tOut: tJ - 0.1, html: 'MEHR <span class="y">FAKTEN</span>' });
  ov.block({ cls: 'hl xs', top: 478, tIn: tI + 0.34, tOut: tJ - 0.1, html: 'FRISCH AUS DER FABRIK' });
  const AN = {}, an = (n) => (AN[n] = anker2d(-500, -500));
  ov.tag({ html: '+3,80 €', cls: 'yel', anchor: an('a'), off: [210, -70], tIn: t3 + 0.5, tOut: tB - 0.12 });
  ov.tag({ html: 'BISHER 63 €', cls: 'dark', anchor: an('b'), off: [0, 0], tIn: t63 - 0.05, tOut: tC - 0.12 });
  ov.tag({ html: 'LÖHNE', cls: 'dark', anchor: an('l'), off: [0, 0], tIn: tLohn, tOut: tE - 0.1 });
  ov.tag({ html: 'ENERGIE', cls: 'dark', anchor: an('e'), off: [0, 0], tIn: tEn, tOut: tE - 0.1 });
  ov.tag({ html: 'DEZEMBER', cls: 'dark', anchor: an('d'), off: [0, 0], tIn: tG + 0.2, tOut: tH - 0.1 });
  ov.tag({ html: 'JANUAR', cls: 'yel', anchor: an('j'), off: [0, 0], tIn: tNaechst + 0.45, tOut: tH - 0.1 });
  const T = { nC: bC.el.querySelector('.n') };

  return { As, zgA, snA1, snA2, handA, hA, daumA, mrA, fuA, Bs, fbB, mB, fuB, Cs, beC, taC, lokC, wC, wiC, fuC, Ks, snK, saeK, loreK, fuK, Ds, daD, lohnD, enD, zr, zeD, laD, kaD, pfD, fuD, fuD2,
    Es, luE, grE, kaE, fuE, Fs, zgF, wiF, meF, l1, l2, g1, g2, baF, fuF, Gs, liG, snG, neG, k1G, kreG, uhG, glG, fuG, Hs, spH, h1H, h2H, knH, kaH, flH, shH, glH, fab, fl, blitz, ov, AN, T, sounds: SOUNDS };
}

function frame(t, c) {
  const s = szene(t), tau = t >= tJ ? t - DUR : t, A = c.AN;
  for (const n of ['A', 'B', 'C', 'K', 'D', 'E', 'F', 'G', 'H']) zeig(c[n + 's'], s === n);
  zeig(c.fab.g, s === 'I'); if (s === 'I') c.fab.update(t);
  let bl = 0; const knall = (t0, k = 0.3) => { if (t >= t0) bl = Math.max(bl, k * (1 - pr(t, t0, 0.22))); };
  const set = (n, p) => { A[n].x = p[0]; A[n].y = p[1]; };

  if (s === 'A') {
    const K = atmen(kam(KA, tau), tau); setze(c.As, K); const u = tau + 10;
    c.zgA.set(560 - 95 * tau, 1130); c.snA1.update(u); c.snA2.update(u);
    const hx = 330, hy = 935, r = -4 + 1.2 * Math.sin(tau * 1.1); tf(c.handA, hx + 10, hy, 1, r); tf(c.hA.g, hx, hy, 1, r); tf(c.daumA, hx - 154, hy + 130, 1, r);
    c.hA.bal.setAttribute('y', (-136 + 102 * (1 + Math.sin(tau * 2.4))).toFixed(1));
    const v = lerp(63, 66.8, eio(pr(tau, t3 + 0.05, 0.75))); c.hA.z.textContent = euro(v); c.hA.z.setAttribute('fill', v > 63.01 ? '#e0341f' : F.tinte);
    c.mrA(tau, t3 + 0.1, 760, 1226); c.fuA(tau, t3 + 0.8, hx, hy + 190, 0.9); if (s === 'A' && tau > 0) knall(t3 + 0.8, 0.2);
    set('a', schirm(K, hx + 130, hy + 170));
  }
  if (s === 'B') {
    const K = atmen(kam(KB, t), t); setze(c.Bs, K); const ALT = '6300', NEU = '6680', t0 = t66 - 0.2, rnd = '4719305826';
    for (let i = 0; i < 4; i++) { const st = t0 + i * 0.06, en = t0 + 0.75 + i * 0.16; if (t < st) c.fbB.zeige(i, ALT[i], 0); else if (t >= en) c.fbB.zeige(i, NEU[i], 0); else { const q = (t - st) / 0.085, n = Math.floor(q); c.fbB.zeige(i, n === Math.floor((en - st) / 0.085) ? NEU[i] : rnd[(n * 3 + i * 2) % 10], q - n || 0.001); } }
    const x = [[190, 0.98, 0], [330, 1.04, 1.6], [870, 0.96, 3.1]]; c.mB.forEach((m, i) => { const k = eo3(pr(t, tB + 0.05 + i * 0.1, 1.1)); tf(m.g, x[i][0] + (1 - k) * (i === 2 ? 320 : -320), 1250 + i * 8, x[i][1] * 0.72); m.set(t * 9 + x[i][2], 1 - sstep(0.8, 1, k)); });
    c.fuB(t, t66 + 1.12, 540, 800, 0.9); knall(t66 + 1.12, 0.28); set('b', schirm(K, 600, 1030));
  }
  if (s === 'C') {
    const K = atmen(kam(KC, t), t); setze(c.Cs, K); const u = t - tC, weg = 3830 * sstep(-0.35, 1, clamp(u / 2.75)) - 700;
    c.lokC.set(640 - weg - 440, 1222); c.wC.forEach((w, i) => w.set(800 - weg + i * 268, 1222)); tf(c.taC, -weg * 0.35, 0); tf(c.beC, -weg * 0.08, 0); c.wiC(t, 640, 1180, 0.7);
    const v = 66.8 * 12 * eio(pr(t, tC + 0.3, t800 + 0.35 - tC - 0.3)); c.T.nC.textContent = euro(v); c.fuC(t, t800 + 0.35, 540, 800, 0.95); knall(t800 + 0.35, 0.3);
  }
  if (s === 'K') {
    const K = atmen(kam(KK, t), t); setze(c.Ks, K); c.snK.update(t);
    c.saeK.forEach((g, i) => { const k = i === 0 ? eo3(pr(t, tK + 0.1, 0.5)) : eo3(pr(t, t49 + 0.2 + i * 0.2, 0.45)); zeig(g, k > 0); tf(g, KX[i], lerp(1300, KTOP[i], k)); });
    const uu = pr(t, t49 + 0.35, 0.95), f = eio(uu), [x, y] = kurve(f), [x2, y2] = kurve(Math.min(1, f + 0.02)), [x1, y1] = kurve(Math.max(0, f - 0.02)); zeig(c.loreK, t > tK + 0.3);
    tf(c.loreK, x, y - 6 - 260 * (1 - eo3(pr(t, tK + 0.3, 0.45))), 1, (Math.atan2(y2 - y1, x2 - x1) * 57.3) * (f > 0 && f < 1 ? 1 : 0)); c.fuK(t, t49 + 1.25, KX[3], KTOP[3] - 60, 0.8);
  }
  if (s === 'D') {
    const K = atmen(kam(KD, t), t); setze(c.Ds, K); const an = Math.max(0, t - tFormel), a = 60 * Math.max(0, t - tD) * 0.4 + 170 * an;
    c.zr[0](244, 1078, a); c.zr[1](338, 1022, -a * 1.45 + 12); c.zr[2](330, 1112, -a * 1.7 + 5);
    c.daD(t, 618, 740, clamp(pr(t, tFormel, 0.5)) * 1.1); c.laD.forEach((l, i) => l.setAttribute('opacity', t > tFormel && Math.floor(t * 5) % 3 === i ? 1 : 0.22));
    const fall = (g, x, t0) => { const k = pr(t, t0 - 0.35, 0.65); zeig(g, t > t0 - 0.35 && k < 1); tf(g, x, lerp(650, 850, k * k), 0.9 * eo3(clamp(k * 4)) - 0.3 * sstep(0.75, 1, k), 14 * Math.sin(k * 5)); }; fall(c.lohnD, 250, tLohn); fall(c.enD, 470, tEn);
    const z = -70 + 60 * eo3(pr(t, tLohn + 0.3, 0.4)) + 72 * eo3(pr(t, tEn + 0.3, 0.5)) + 2 * Math.sin(t * 20); tf(c.zeD, 540, 1116, 1, z);
    c.fuD2(t, tLohn + 0.3, 250, 770, 0.6); c.fuD(t, tEn + 0.3, 470, 770, 0.7);
    const st = lerp(0, 1, eio(pr(t, tSteigt, 0.7))), ky = lerp(1130, 780, st) - 30 * eo3(pr(t, tLohn + 0.3, 0.4)) * (1 - st) - 30 * eo3(pr(t, tEn + 0.3, 0.4)) * (1 - st); tf(c.kaD, 840, ky); zeig(c.pfD, t > tSteigt + 0.15); tf(c.pfD, 840, ky + 190, Math.max(0.001, back(pr(t, tSteigt + 0.15, 0.35), 1.5)));
    set('l', schirm(K, 250, 822)); set('e', schirm(K, 470, 822));
  }
  if (s === 'E') {
    const K = atmen(kam(KE, t), t); setze(c.Es, K); const k1 = eio(pr(t, tE + 0.05, 0.95)), k2 = eio(pr(t, tDatum - 0.45, 0.8));
    const lx = lerp(lerp(1300, 330, k1), 500, k2) + 16 * Math.sin(t * 1.5), ly = lerp(lerp(1500, 830, k1), 930, k2) + 60 * Math.sin(Math.PI * pr(t, tKlein, 1.2)); tf(c.luE, lx, ly, 1.12);
    tf(c.grE, -(lx - 540) * 1.6, -(ly - 900) * 1.2 + 30, 1, -3); const kk = eo3(pr(t, tDatum - 0.1, 0.6)); zeig(c.kaE.g, t > tDatum - 0.1); tf(c.kaE.g, 0, 8, lerp(0.15, 0.94, kk) + 0.16 * puls(t, t10 - 0.02, 0.4) , lerp(-30, 0, kk)); c.grE.setAttribute('opacity', (1 - 0.75 * kk).toFixed(2));
    c.kaE.z.setAttribute('fill', t > t10 - 0.02 ? '#e0341f' : F.tinte); c.fuE(t, t10 + 0.05, lx, ly, 0.9); knall(t10 + 0.05, 0.32);
  }
  if (s === 'F') {
    const K = atmen(kam(KF, t), t); setze(c.Fs, K); const kn = t >= tSpaet - 0.2, b = Math.floor(t * 3.4) % 2; c.l1.setAttribute('fill', b ? '#ff4b33' : '#4a1410'); c.l2.setAttribute('fill', b ? '#4a1410' : '#ff4b33'); c.g1.setAttribute('opacity', b ? 0.35 : 0); c.g2.setAttribute('opacity', b ? 0 : 0.35);
    const k = pr(t, tSpaet - 0.1, 0.45), hop = k >= 1 ? 2.5 * Math.sin((t - tSpaet - 0.35) * 22) * Math.exp(-(t - tSpaet - 0.35) * 6) : 0; tf(c.baF, 846, 1130, 1, lerp(52, 0, k * k) + hop);
    const g = pr(t, tF - 0.1, tSpaet + 0.35 - tF), x = lerp(-60, 300, g); tf(c.meF.g, x - 22 * eo3(pr(t, tSpaet + 0.4, 0.3)), 1262, 0.9, -5 * eo3(pr(t, tSpaet + 0.4, 0.25))); c.meF.set(t * 10, 1 - sstep(0.92, 1, g));
    const z = pr(t, tZahlst - 0.15, 1.75); c.zgF.set(lerp(1500, -2300, z), 1120); c.wiF(t, 760, 1160, clamp(pr(t, tZahlst - 0.1, 0.2)) * (0.35 + 0.65 * (1 - pr(t, tMit + 0.1, 0.5)))); c.fuF(t, tSpaet + 0.35, 420, 1130, 0.6); knall(tMit, 0.3); void kn;
  }
  if (s === 'G') {
    const K = atmen(kam(KG, t), t); setze(c.Gs, K); c.snG.update(t); const k = pr(t, tVorbei - 0.02, 0.95), e = k * k * (3 - 2 * k), fall = pr(t, tNaechst - 0.02, 0.45), hop = t > tNaechst + 0.43 ? 12 * Math.max(0, Math.sin((t - tNaechst - 0.43) * 15)) * Math.exp(-(t - tNaechst - 0.43) * 7) : 0;
    zeig(c.k1G.g, k < 1); tf(c.k1G.g, 310 - 560 * e, 960 - 40 * Math.sin(Math.PI * k) + 90 * e, 1, -8 * Math.sin(pr(t, tFrist, 0.3) * Math.PI) * 0.3 - 80 * e);
    tf(c.neG.g, lerp(1400, 760, eo3(fall)), 960 - hop, 1 + 0.07 * puls(t, t10b, 0.4), 14 * (1 - eo3(fall))); zeig(c.neG.g, fall > 0.08); c.liG.setAttribute('opacity', (0.17 * pr(t, tNaechst + 0.3, 0.3)).toFixed(3));
    const std = 9 + 0.4 * (t - tG) + 26 * eio(pr(t, tVorbei, 1.3)); tf(c.uhG.g, 535, 722, 1); c.uhG.set(std, t); c.fuG(t, tNaechst + 0.44, 760, 1180, 0.7); c.glG(t, t10b, 760, 960, 1.4); knall(t10b, 0.18);
    set('d', schirm(K, 310, 1190)); set('j', schirm(K, 760, 1190));
  }
  if (s === 'H') {
    const K = atmen(kam(KH, t), t); setze(c.Hs, K); const X1 = 250, X2 = 800, Y = 950; c.h1H.z.textContent = '66,80'; tf(c.h1H.g, X1, Y, 0.84, -5 + Math.sin(t * 1.6)); tf(c.h2H, X2, Y + lerp(400, 0, eo3(pr(t, tH, 0.5))), 0.84 + 0.04 * puls(t, tJem + 0.3, 0.35), 5 - Math.sin(t * 1.6)); 
    tf(c.knH, X1 + 160, Y + 262, 0.85 + 0.2 * puls(t, tSchickt - 0.1, 0.35)); const p = (k) => [lerp(X1 + 70, X2, k), lerp(Y - 20, Y - 60, k) - 250 * Math.sin(Math.PI * k) + 0], f = eio(pr(t, tSchickt, tJem + 0.3 - tSchickt)), [x, y] = p(f), [xa, ya] = p(Math.min(1, f + 0.02)), [xb, yb] = p(Math.max(0, f - 0.02));
    zeig(c.flH, f > 0 && f < 1); tf(c.flH, x, y, 0.95 - 0.35 * sstep(0.85, 1, f), Math.atan2(ya - yb, xa - xb) * 57.3 + 14); c.spH.forEach((e, i) => { const kk = (i + 1) / 17, [px, py] = p(kk); e.setAttribute('cx', px.toFixed(1)); e.setAttribute('cy', (py + 10).toFixed(1)); e.setAttribute('opacity', (kk < f - 0.06 ? 0.55 : 0).toFixed(2)); });
    const kz = back(pr(t, tJem + 0.3, 0.4), 1.5); zeig(c.kaH, t > tJem + 0.3); tf(c.kaH, X2, Y - 50, Math.max(0.001, kz), 5 - Math.sin(t * 1.6)); const sk = back(pr(t, tDt2 + 0.1, 0.4), 1.6); zeig(c.shH, t > tDt2 + 0.1); tf(c.shH, X2, Y + 130, Math.max(0.001, sk)); c.glH(t, tJem + 0.35, X2, Y - 50, 1.5);
  }

  c.blitz.setAttribute('opacity', bl.toFixed(3)); zeig(c.blitz, bl > 0.002);
  let fk = 0, ff = FLUTEN[0]; for (const f of FLUTEN) { const k = (t - (f[0] - 0.2)) / 0.4; if (k > 0 && k < 1) { fk = k; ff = f; } }
  c.fl(fk, ff[1], ff[2]);
  c.ov.update(t, null, KAM2D);
}

boot({ DUR, build, frame });
