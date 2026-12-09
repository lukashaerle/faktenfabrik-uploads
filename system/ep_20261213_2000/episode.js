// EPISODE (STIL FLACH, 13.12.2026 20:00) – Mach den Test #17: Zuckerstangen-Test (Zöllner-Täuschung).
// Quellen: J. K. F. Zöllner, „Ueber eine neue Art von Pseudoskopie …“, Annalen der Physik und Chemie 186 (1860), 500–525;
//          Encyclopaedia Britannica „Zöllner illusion“ (Querstriche stören die Wahrnehmung paralleler Linien).
// WICHTIG (Test muss echt sein): Die vier Zuckerstangen sind EXAKT parallel gezeichnet (gleicher Winkel −45°, gleicher Abstand).
//          Die Querstreifen wechseln von Stange zu Stange zwischen waagrecht und senkrecht (klassische Zöllner-Anordnung).
//          Die „Gehirn“-Umrisse in Szene F sind eine schematische Darstellung des Eindrucks (Bild, keine Messung).
// PLAN (eine Handlung pro Absatz, Bewegung startet auf dem Wort):
//  1 Hook     · Vier gestreifte Zuckerstangen schräg vor Winternacht, Schnee fällt; Kamera fährt heran.
//  2 Advent   · Farbflut → Adventskranz: auf „dritten“ gehen drei Kerzen an; „Augen“: großes Auge öffnet sich.
//  3 Test     · Zurück zu den Stangen; „Laufen“: Kamera nah an die Enden; „Drei“: Totale, Countdown 3-2-1 (Sprechpause), Bild ruhig.
//  4 Lösung   · „Auflösung“: gelbe Linien ziehen sich durch jede Stange; „parallel“: Streifen fliegen als Funken weg (Wow), Stempel.
//  5 Lineal   · Lineal legt sich quer und gleitet die Stangen entlang, Abstands-Punkte bleiben gleich; Anzeige 0 mm.
//  6 Streifen · Farbflut lila: zwei Stangen groß, Streifen springen zurück; „verbiegen“: pinke Geister kippen; „Gehirn“: Gehirn; gelbe Linie.
//  7 Zöllner  · Sternwarte bei Nacht, Fernrohr dreht, Sternschnuppe; „Zöllner“: Papierblatt mit dem Linienmuster zeichnet sich; Jahr 1860.
//  8 Bitte    · Marken-Blau: kleine Stangen, Sprechblasen; Kacheln JA / NEIN.
//  9 Ende     · Fabrik-Abspann „Mehr Fakten frisch aus der Fabrik“, „Also“ → zurück ins Startbild (Loop).
import { boot } from '../stil3d/core/boot.js';
import { Overlay } from '../stil3d/core/overlay.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { clamp, lerp, pr, sstep, eo3, eio, back, mulberry32 } from '../stil3d/core/util.js';
import { S, F, buehne2d, KAM2D, anker2d, flut, schnee } from '../flach/flach.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);

// ---------- Zeitplan
const tB = absatz(2) - 0.06, tC = absatz(3) - 0.06, tD = absatz(4) - 0.06, tE = absatz(5) - 0.05, tF = absatz(6) - 0.05;
const tG = absatz(7) - 0.05, tH = absatz(8) - 0.05, tJ = absatz(9) - 0.05, tA2 = wt('Also') - 0.05;
const tDritten = wt('dritten'), tAdvent = wt('Advent'), tTest = wt('Test'), tAugen = wt('Augen');
const tLaufen = wt('Laufen'), tAus = wt('auseinander'), tDrei = wt('Drei'), tLos = wt('los');
const tT1 = wt('Auflösung') - 0.13, tT0 = tT1 - 3.0;
const tAufl = wt('Auflösung'), tAlle = wt('Alle'), tExakt = wt('exakt'), tPar = wt('parallel');
const tLeg = wt('Leg'), tLineal = wt('Lineal'), tKein = wt('kein'), tMilli = wt('Millimeter'), tUnter = wt('Unterschied');
const tSchuld = wt('Schuld'), tStreif = wt('Streifen'), tVerb = wt('verbiegen'), tGehirn = wt('Gehirn'), tGanze = wt('ganze'), tStange = wt('Stange');
const tEnt = wt('Entdeckt'), tAstro = wt('Astrophysiker'), tZoell = wt('Zöllner'), t1860 = wt('1860');
const tCrew = wt('Crew'), tKom = wt('Kommentare'), tHabt = wt('Habt'), tSchief2 = wt('schief', 1), tGes = wt('gesehen');
const szene = (t) => (t < tB ? 'A' : t < tC ? 'B' : t < tD ? 'C' : t < tE ? 'D' : t < tF ? 'E' : t < tG ? 'Fz' : t < tH ? 'G' : t < tJ ? 'H' : t < tA2 ? 'J' : 'A');
const welt = (s) => (s === 'B' ? 'K' : s === 'A' || s === 'C' || s === 'D' || s === 'E' ? 'T' : s);
const FLUTEN = [[tB, '#7a1a22', F.gelb], [tC, '#0e2450', '#ffffff'], [tF, '#5a2a6a', F.gelb], [tG, '#1a1f4a', F.gelb], [tH, F.marke, F.gelb], [tJ, F.gelb, F.tinte], [tA2, '#0e2450', F.gelb]];

// Schnitte (neue Einstellung)
const C_A1 = 1.5, C_B1 = tTest - 0.1, C_C1 = tLaufen - 0.1, C_C2 = tDrei - 0.05, C_T1 = tT0 + 1.6, C_D1 = tAlle - 0.1, C_D2 = tPar - 0.05;
const C_E1 = tKein - 0.1, C_F1 = tStreif - 0.1, C_F2 = tVerb - 0.1, C_F3 = tGanze - 0.1, C_G1 = tAstro - 0.1, C_G2 = tZoell - 0.1;
const C_H1 = tKom - 0.1, C_H2 = tHabt - 0.1, C_J1 = tJ + 1.2;
window.__ffSchnitte = [C_A1, tB, C_B1, tC, C_C1, C_C2, tT0, C_T1, tD, C_D1, C_D2, tE, C_E1, tF, C_F1, C_F2, C_F3, tG, C_G1, C_G2, tH, C_H1, C_H2, tJ, C_J1, tA2];

// ---------- Töne
const SOUNDS = [], ton = (t, art, g = 0.6) => SOUNDS.push([+t.toFixed(3), art, g]);
ton(0.25, 'pop', 0.4); ton(C_A1, 'swipe', 0.3);
FLUTEN.forEach(([t]) => ton(t - 0.12, 'whoosh', 0.55));
[0, 1, 2].forEach((i) => ton(tDritten + i * 0.22, 'pop', 0.45)); ton(tAugen, 'ding', 0.4);
ton(tLaufen, 'swipe', 0.35); ton(tDrei, 'pop', 0.45);
ton(tT0, 'hit', 0.4); [0, 1, 2].forEach((i) => ton(tT0 + i, 'tick', 0.7)); ton(tT1, 'ding', 0.55);
[0, 1, 2, 3].forEach((i) => ton(tAufl + 0.15 + i * 0.22, 'swipe', 0.35));
ton(tPar - 0.2, 'whoosh', 0.5); ton(tPar, 'thud', 0.9); ton(tPar + 0.15, 'ding', 0.45);
ton(tLineal, 'swipe', 0.45); for (let i = 0; i < 4; i++) ton(lerp(tLineal + 0.3, tUnter, i / 3), 'tick', 0.4); ton(tKein, 'pop', 0.5); ton(tUnter, 'ding', 0.45);
ton(tStreif, 'pop', 0.5); ton(tVerb, 'swipe', 0.45); ton(tGehirn, 'pop', 0.5); ton(tStange, 'ding', 0.4);
ton(tEnt, 'pop', 0.4); ton(tAstro, 'whoosh', 0.4); ton(tZoell, 'pop', 0.5); for (let i = 0; i < 5; i++) ton(t1860 + i * 0.12, 'tick', 0.35); ton(t1860 + 0.65, 'thud', 0.6);
ton(tH + 0.3, 'pop', 0.5); ton(tKom, 'pop', 0.5); ton(tSchief2, 'pop', 0.45); ton(tJ + 0.34, 'pop', 0.5);

const CSS = `
.wahl .l { font: 600 30px/34px "FF Plex Mono"; letter-spacing: 5px; color: rgba(245,242,233,.9); text-shadow: 0 2px 10px rgba(0,0,0,.6); }
.wahl .row { margin-top: 18px; display: flex; justify-content: center; gap: 34px; }
.wahl b { display: block; padding: 0 40px; height: 128px; border-radius: 22px; font: 900 84px/128px "FF Inter Display"; box-shadow: 0 8px 0 rgba(0,0,0,.35); background: var(--yel); color: var(--ink); }
.wahl b.w { background: #f5f2e9; }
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

// ---------- Zuckerstange (gerade Stange + Haken am oberen Ende). Ursprung = Mitte der Stange, Winkel in Grad (−45 = nach rechts oben).
// quer: 0 = Streifen waagrecht, 90 = Streifen senkrecht (Bildschirm-Richtung, unabhängig vom Stangen-Winkel).
const ROT = '#e0262f';
function stange(p, { L = 580, w = 30, quer = 0, haken = true } = {}) {
  const g = S('g', {}, p), half = L / 2;
  const inner = S('g', {}, g);                          // gedreht: Stange liegt entlang +x
  S('rect', { x: -half + 4, y: -w / 2 + 7, width: L, height: w, rx: w / 2, fill: '#000', opacity: 0.28 }, inner);
  S('rect', { x: -half, y: -w / 2, width: L, height: w, rx: w / 2, fill: '#f7f4ee' }, inner);
  S('rect', { x: -half, y: 2, width: L, height: w / 2 - 2, rx: w / 4, fill: '#d9d3c8', opacity: 0.55 }, inner);
  const R = 34;
  let hk = null;
  if (haken) { hk = S('g', {}, inner);
    const d = `M ${half - 2} 0 A ${R} ${R} 0 0 1 ${half - 2} ${2 * R} L ${half - 2 - R * 0.6} ${2 * R}`;
    S('path', { d, stroke: '#f7f4ee', 'stroke-width': w, fill: 'none', 'stroke-linecap': 'round' }, hk);
    S('path', { d, stroke: ROT, 'stroke-width': w * 0.62, fill: 'none', 'stroke-dasharray': '11 13' }, hk); }
  const sg = S('g', {}, g), ST = [];
  for (let s = -half + 20; s <= half - 14; s += 30) ST.push({ s, el: S('rect', { x: -37, y: -5, width: 74, height: 10, rx: 4, fill: ROT }, sg) });
  return { g, inner, sg, ST, L, half, quer, hk };
}
// Stange setzen: Mitte (x, y), Winkel a (Grad). Streifen behalten ihre Bildschirm-Richtung. flug: 0..1 Streifen fliegen weg.
function setzStange(st, x, y, a, { streifen = 1, flug = 0, seed = 0 } = {}) {
  st.inner.setAttribute('transform', `translate(${x.toFixed(2)},${y.toFixed(2)}) rotate(${a.toFixed(3)})`);
  const ux = Math.cos((a * Math.PI) / 180), uy = Math.sin((a * Math.PI) / 180);
  st.ST.forEach((q, i) => {
    const k = clamp(streifen * 1.25 - (i / st.ST.length) * 0.25);
    if (k <= 0.01 || flug >= 1) { q.el.style.display = 'none'; return; } q.el.style.display = '';
    let px = x + ux * q.s, py = y + uy * q.s, rr = st.quer, sc = k;
    if (flug > 0) { const r = mulberry32(seed * 97 + i)(), ang = r * Math.PI * 2, e = eo3(flug);
      px += Math.cos(ang) * (160 + 260 * r) * e; py += Math.sin(ang) * (160 + 260 * r) * e + 300 * flug * flug; rr += 360 * (r - 0.5) * e; sc *= 1 - flug * 0.6; }
    q.el.setAttribute('transform', `translate(${px.toFixed(2)},${py.toFixed(2)}) rotate(${rr.toFixed(2)}) scale(${sc.toFixed(3)},1)`);
    q.el.setAttribute('opacity', (1 - flug).toFixed(3)); });
}
function glitzer(p, { n = 26, seed = 4, farben = [F.gelb, '#ffffff', '#ff8a8a'] } = {}) {
  const r = mulberry32(seed), g = S('g', {}, p), P = [];
  for (let i = 0; i < n; i++) P.push({ c: S('path', { d: 'M 0 -10 L 2.5 -2.5 L 10 0 L 2.5 2.5 L 0 10 L -2.5 2.5 L -10 0 L -2.5 -2.5 Z', fill: farben[i % farben.length] }, g), a: (i / n) * Math.PI * 2 + r() * 0.3, v: 220 + r() * 300, s: 1 + r() * 1.6, sp: r() * 400 });
  return { g, update(t, t0, x, y, s = 1, d = 1.2) {
    const k = (t - t0) / d; if (k <= 0 || k >= 1) { g.style.display = 'none'; return; } g.style.display = '';
    for (const q of P) { const e = eo3(k); tr(q.c, x + Math.cos(q.a) * q.v * e * s, y + Math.sin(q.a) * q.v * e * s + 80 * k * k * s, q.s * (1 - k * 0.7) * s, q.sp * k); q.c.setAttribute('opacity', (1 - k * k).toFixed(3)); } } };
}
function kerze(p, x, y) {
  const g = S('g', { transform: `translate(${x},${y})` }, p);
  S('rect', { x: -26, y: -150, width: 52, height: 150, rx: 8, fill: '#c8322a' }, g); S('rect', { x: 8, y: -150, width: 18, height: 150, fill: '#000', opacity: 0.14 }, g);
  S('rect', { x: -2.5, y: -172, width: 5, height: 24, fill: '#2a1a10' }, g);
  const sch = S('circle', { cx: 0, cy: -200, r: 70, fill: '#ffd98a', opacity: 0.2 }, g);
  const fl = S('path', { d: 'M 0 -250 C 20 -218 17 -196 0 -192 C -17 -196 -20 -218 0 -250 Z', fill: '#ffd33d' }, g);
  return { g, fl, sch };
}
function auge(p) {
  const g = S('g', {}, p);
  const weiss = S('path', { d: 'M -230 0 Q 0 -170 230 0 Q 0 170 -230 0 Z', fill: '#f7f4ee' }, g);
  const iris = S('g', {}, g); S('circle', { r: 92, fill: '#2f8fd8' }, iris); S('circle', { r: 64, fill: '#1c5fa0' }, iris); S('circle', { r: 44, fill: '#0b0f1a' }, iris); S('circle', { cx: -26, cy: -30, r: 16, fill: '#fff', opacity: 0.85 }, iris);
  const lid = S('path', { fill: '#e0a07a' }, g), rand = S('path', { fill: 'none', stroke: '#3a1a10', 'stroke-width': 10, 'stroke-linecap': 'round' }, g);
  return { g, iris, setze(k) { const e = lerp(170, -170, k); lid.setAttribute('d', `M -230 0 Q 0 -170 230 0 Q 0 ${e.toFixed(1)} -230 0 Z`); rand.setAttribute('d', `M -230 0 Q 0 ${e.toFixed(1)} 230 0`); } };
}
function gehirn(p) {
  const g = S('g', {}, p);
  S('path', { d: 'M -90 20 C -120 -40 -70 -100 -20 -90 C 0 -120 70 -115 85 -70 C 130 -60 130 10 100 30 C 110 70 60 95 20 80 C -10 100 -70 95 -75 60 C -105 55 -110 35 -90 20 Z', fill: '#ff8fb0' }, g);
  ['M -60 -40 C -40 -60 -20 -30 0 -50', 'M 10 -70 C 30 -50 50 -70 70 -50', 'M -70 20 C -40 0 -20 30 10 10', 'M 20 0 C 40 30 70 10 90 20', 'M -30 60 C -10 40 20 70 40 50', 'M 0 -50 L 0 70'].forEach((d) => S('path', { d, stroke: '#d9557e', 'stroke-width': 9, fill: 'none', 'stroke-linecap': 'round' }, g));
  return g;
}
function lineal(p) {
  const g = S('g', {}, p);
  S('rect', { x: -470, y: -40, width: 940, height: 80, rx: 12, fill: '#000', opacity: 0.25, transform: 'translate(6,8)' }, g);
  S('rect', { x: -470, y: -40, width: 940, height: 80, rx: 12, fill: '#ffd98a' }, g); S('rect', { x: -470, y: 14, width: 940, height: 26, rx: 10, fill: '#e8b85a' }, g);
  for (let i = 0; i <= 92; i++) S('rect', { x: -460 + i * 10 - 1.5, y: -40, width: 3, height: i % 10 === 0 ? 34 : i % 5 === 0 ? 24 : 14, fill: '#5a3a14' }, g);
  return g;
}
// Abspann-Fabrik (wie im Vorbild)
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

// ---------- Test-Anordnung (Bildschirm-Koordinaten): 4 Stangen, Winkel −45°, Abstand 150 quer zur Stange
const WIN = -45, UX = Math.SQRT1_2, UY = -Math.SQRT1_2, NX = Math.SQRT1_2, NY = Math.SQRT1_2, ABST = 150, MX = 540, MY = 975;
const MITTE = [0, 1, 2, 3].map((i) => [MX + (i - 1.5) * ABST * NX, MY + (i - 1.5) * ABST * NY]);

// ---------- Kameras (cx, cy, z)
const TOT = [540, 960, 1.0];
const KT = kam([[-3, 540, 970, 0.94], [C_A1, 560, 940, 1.06], [tC, ...TOT], [C_C1, 700, 800, 1.45], [C_C2, ...TOT],
  [tT0, 540, 960, 1.0], [C_T1, 540, 958, 1.01], [tD, ...TOT], [C_D1, 540, 950, 1.06], [C_D2, 540, 960, 0.97], [tE, 540, 960, 1.0], [C_E1, 520, 990, 1.08]]);
const KK = kam([[tB, 540, 1000, 1.0], [C_B1, 540, 900, 1.08]]);
const KF = kam([[tF, 540, 960, 1.0], [C_F1, 520, 980, 1.06], [C_F2, 560, 950, 1.0], [C_F3, 540, 960, 1.08]]);
const KG = kam([[tG, 540, 1000, 1.0], [C_G1, 600, 900, 1.12], [C_G2, 540, 1000, 1.0]]);
const KH = kam([[tH, 540, 1000, 1.0], [C_H1, 540, 1020, 1.06], [C_H2, 540, 1000, 0.98]]);

async function build() {
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const { svg, defs } = buehne2d({});
  const Z = {};
  const neueWelt = (id, bg) => { const root = S('g', {}, svg); S('rect', { width: 1080, height: 1920, fill: bg }, root); const w = S('g', {}, root); Z[id] = { root, w }; return Z[id]; };

  // ===== T – Winternacht mit vier Zuckerstangen (Szenen A, C, D, E)
  const T = neueWelt('T', '#0b1430');
  const tw = T.w;
  S('rect', { x: -900, y: -800, width: 2900, height: 3600, fill: grad(defs, 'hT', [[0, '#060b1e'], [0.55, '#0e2450'], [1, '#1d3a6e']]) }, tw);
  S('rect', { x: -900, y: -800, width: 2900, height: 3600, fill: 'url(#fl-punkte)' }, tw);
  const snT = schnee(tw, { n: 90, x0: -200, y0: 0, w: 1480, h: 1920, seed: 11, r: [2, 5], farbe: '#dfe9ff' });
  S('path', { d: 'M -900 1500 Q 100 1400 540 1460 T 2000 1440 L 2000 2800 L -900 2800 Z', fill: '#6f8fbf' }, tw);
  S('path', { d: 'M -900 1560 Q 300 1500 700 1550 T 2000 1520 L 2000 2800 L -900 2800 Z', fill: '#8eaad3' }, tw);
  const hilf = S('g', {}, tw), HL = MITTE.map(([x, y]) => S('line', { x1: x - UX * 470, y1: y - UY * 470, x2: x + UX * 470, y2: y + UY * 470, stroke: F.gelb, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-dasharray': '940', 'stroke-dashoffset': '940' }, hilf));
  const ST = MITTE.map((_, i) => stange(tw, { quer: i % 2 ? 90 : 0 }));
  const glT = glitzer(tw, { seed: 9, n: 34 });
  const lin = lineal(tw); lin.style.display = 'none';
  const pkt = S('g', {}, tw), PK = MITTE.map(() => S('circle', { r: 13, fill: F.gelb, stroke: '#0b1430', 'stroke-width': 4 }, pkt));

  // ===== K – Adventskranz
  const K = neueWelt('K', grad(defs, 'hK', [[0, '#2a0a10'], [1, '#7a1a22']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, K.w);
  S('rect', { x: -400, y: 1330, width: 1900, height: 900, fill: '#3a1a10' }, K.w); S('rect', { x: -400, y: 1330, width: 1900, height: 22, fill: '#5a2e18' }, K.w);
  S('ellipse', { cx: 540, cy: 1300, rx: 380, ry: 92, fill: '#000', opacity: 0.3 }, K.w);
  { const r = mulberry32(31); for (let i = 0; i < 90; i++) { const a = (i / 90) * Math.PI * 2, rr = 300 + (r() - 0.5) * 70; S('ellipse', { cx: 540 + Math.cos(a) * rr, cy: 1270 + Math.sin(a) * rr * 0.24, rx: 34, ry: 15, fill: r() < 0.5 ? '#2f6a3a' : '#3f8a4c', transform: `rotate(${(r() * 180).toFixed(0)} ${(540 + Math.cos(a) * rr).toFixed(0)} ${(1270 + Math.sin(a) * rr * 0.24).toFixed(0)})` }, K.w); }
    for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2 + 0.3; S('circle', { cx: 540 + Math.cos(a) * 300, cy: 1270 + Math.sin(a) * 72, r: 16, fill: i % 2 ? '#e0262f' : F.gelb }, K.w); } }
  const KZ = [[300, 1265], [470, 1215], [640, 1215], [800, 1265]].map(([x, y]) => kerze(K.w, x, y));
  const AU = auge(K.w);

  // ===== Fz – Warum: zwei Stangen groß, Geister
  const Fz = neueWelt('Fz', grad(defs, 'hF', [[0, '#1a0a20'], [1, '#5a2a6a']]));
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, Fz.w);
  const FM = [[540 - 95 * NX, 950 - 95 * NY], [540 + 95 * NX, 950 + 95 * NY]];
  const GE = FM.map(() => S('g', {}, Fz.w));
  GE.forEach((g) => { S('rect', { x: -330, y: -17, width: 660, height: 34, rx: 17, fill: 'none', stroke: '#ff8fb0', 'stroke-width': 6, 'stroke-dasharray': '18 12' }, g); });
  const FL = FM.map(([x, y]) => S('line', { x1: x - UX * 420, y1: y - UY * 420, x2: x + UX * 420, y2: y + UY * 420, stroke: F.gelb, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-dasharray': '840', 'stroke-dashoffset': '840' }, Fz.w));
  const SF = FM.map((_, i) => stange(Fz.w, { L: 640, quer: i ? 90 : 0 }));
  const hirn = gehirn(Fz.w);

  // ===== G – Sternwarte 1860
  const G = neueWelt('G', grad(defs, 'hG', [[0, '#05061a'], [1, '#2a1a4a']]));
  const sterne = S('g', {}, G.w), SN = []; { const r = mulberry32(44); for (let i = 0; i < 80; i++) SN.push({ c: S('circle', { cx: r() * 1080, cy: 150 + r() * 1100, r: 1.5 + r() * 3, fill: '#fff' }, sterne), ph: r() * 6.3 }); }
  const schnuppe = S('g', {}, G.w); S('line', { x1: 0, y1: 0, x2: -220, y2: -90, stroke: '#fff', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: 0.8 }, schnuppe); S('circle', { r: 8, fill: '#fff' }, schnuppe);
  S('path', { d: 'M -200 1500 Q 540 1380 1300 1500 L 1300 2200 L -200 2200 Z', fill: '#140c26' }, G.w);
  const rohr = S('g', {}, G.w); S('rect', { x: -30, y: -210, width: 60, height: 220, rx: 10, fill: '#8a93a8' }, rohr); S('rect', { x: -36, y: -224, width: 72, height: 26, rx: 8, fill: '#c9d0de' }, rohr);
  S('path', { d: 'M 300 1440 L 300 1260 A 240 240 0 0 1 780 1260 L 780 1440 Z', fill: '#3a3f5a' }, G.w);
  S('path', { d: 'M 520 1032 L 560 1032 L 560 1260 L 520 1260 Z', fill: '#0b0d1c' }, G.w);
  S('rect', { x: 280, y: 1430, width: 520, height: 40, rx: 8, fill: '#2a2e44' }, G.w);
  for (let i = 0; i < 3; i++) S('rect', { x: 360 + i * 140, y: 1330, width: 60, height: 70, rx: 30, fill: F.gelb, opacity: 0.85 }, G.w);
  const blatt = S('g', {}, G.w);
  S('rect', { x: -270, y: -300, width: 540, height: 600, rx: 14, fill: '#000', opacity: 0.3, transform: 'translate(10,12)' }, blatt);
  S('rect', { x: -270, y: -300, width: 540, height: 600, rx: 14, fill: '#efe2c4' }, blatt);
  const BLL = [], BLS = [];
  for (let i = 0; i < 4; i++) { const ox = -150 + i * 100; BLL.push(S('line', { x1: ox - 150, y1: 210, x2: ox + 150 + 60, y2: -210 + 0, stroke: '#2a2018', 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-dasharray': '520', 'stroke-dashoffset': '520' }, blatt));
    for (let k = 1; k < 11; k++) { const f = k / 11, x = lerp(ox - 150, ox + 210, f), y = lerp(210, -210, f); BLS.push({ i, k, el: S('rect', { x: x - 18, y: y - 2.5, width: 36, height: 5, fill: '#2a2018', transform: i % 2 ? `rotate(90 ${x.toFixed(1)} ${y.toFixed(1)})` : '' }, blatt) }); } }

  // ===== H – Bitte (Marken-Blau)
  const H = neueWelt('H', F.marke);
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, H.w);
  const hg = S('g', { transform: `translate(${(540 - 540 * 0.72).toFixed(1)},${(1010 - 975 * 0.72).toFixed(1)}) scale(0.72)` }, H.w), SH = MITTE.map((_, i) => stange(hg, { quer: i % 2 ? 90 : 0 }));
  const blasen = S('g', {}, H.w), BL = []; { const r = mulberry32(17); for (let i = 0; i < 9; i++) { const b = S('g', {}, blasen);
    S('rect', { x: -70, y: -46, width: 140, height: 92, rx: 30, fill: '#ffffff' }, b); S('path', { d: 'M -30 40 L -46 72 L 0 44 Z', fill: '#ffffff' }, b);
    [-34, 0, 34].forEach((dx) => S('circle', { cx: dx, cy: 0, r: 10, fill: F.marke }, b)); BL.push({ b, x: [130, 950, 180, 900, 120, 960, 220, 860, 540][i], d: i * 0.32 + r() * 0.1 }); } }

  const fab = fabrik(svg), fl = flut(svg);

  // ---------- Text (HTML)
  const ov = new Overlay(DATA, { chip: 'Mach den Test', folge: 17 });
  const hook = 'SIND SIE<br><span class="y">SCHIEF?</span>';
  ov.block({ html: hook, top: 335, tIn: -1, tOut: tB - 0.1 });
  ov.block({ html: hook, top: 335, tIn: tA2 + 0.2, tOut: 99 });
  ov.block({ cls: 'hl s', top: 335, tIn: tB + 0.15, tOut: tC - 0.1, html: '3. ADVENT<br><span class="y">AUGEN-TEST</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tC + 0.15, tOut: tT0 - 0.22, html: 'LAUFEN SIE<br><span class="y">AUSEINANDER?</span>' });
  const bT = ov.block({ cls: 'uhr', top: 335, tIn: tT0, tOut: tT1 + 0.15, html: '<div class="l">SCHIEF ODER PARALLEL?</div><div class="v n">3</div><div class="bar"><i></i></div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tT1 + 0.3, tOut: tPar - 0.12, html: 'DIE <span class="y">AUFLÖSUNG</span>' });
  const stP = ov.stamp({ text: 'PARALLEL', kind: 'gelb', top: 360, tIn: tPar, tOut: tE - 0.1, rot: -5 }); stP.el.style.fontSize = '104px'; stP.el.style.lineHeight = '104px';
  ov.block({ cls: 'hl s', top: 335, tIn: tE + 0.15, tOut: tKein - 0.1, html: 'LINEAL <span class="y">DRAN</span>' });
  ov.block({ cls: 'ro', top: 345, tIn: tKein, tOut: tF - 0.1, html: '<div class="l">ABSTAND-UNTERSCHIED</div><div class="v">0 mm</div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tF + 0.15, tOut: tVerb - 0.1, html: 'SCHULD SIND<br><span class="y">DIE STREIFEN</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tVerb + 0.12, tOut: tG - 0.1, html: 'DEIN GEHIRN<br><span class="y">KIPPT SIE</span>' });
  const bG = ov.block({ cls: 'ro', top: 345, tIn: tG + 0.15, tOut: tH - 0.1, html: '<div class="l">ENTDECKT VON</div><div class="v" style="font-size:118px;line-height:130px">ZÖLLNER</div><div class="z">ASTROPHYSIKER<span class="n"></span></div>' });
  const bI = ov.block({ cls: 'wahl', top: 345, tIn: tH + 0.1, tOut: tJ - 0.08, html: '<div class="l">CREW: SCHIEF GESEHEN?</div><div class="row"><b>JA</b><b class="w">NEIN</b></div>' });
  ov.block({ top: 335, tIn: tJ + 0.2, tOut: tA2 - 0.1, html: 'MEHR <span class="y">FAKTEN</span>' });
  ov.block({ cls: 'hl xs', top: 478, tIn: tJ + 0.34, tOut: tA2 - 0.1, html: 'FRISCH AUS DER FABRIK' });
  const TX = { n: bT.el.querySelector('.n'), bar: bT.el.querySelector('.bar i'), nG: bG.el.querySelector('.n'), kI: [...bI.el.querySelectorAll('b')] };

  const AN = {}, an = (n) => (AN[n] = anker2d(-500, -500));
  ov.tag({ html: 'DEIN EINDRUCK', cls: 'dark', anchor: an('geist'), off: [0, 0], tIn: tVerb + 0.3, tOut: tG - 0.1 });
  ov.tag({ html: 'IN ECHT: GERADE', cls: 'yel', anchor: an('echt'), off: [0, 0], tIn: tStange, tOut: tG - 0.1 });

  return { Z, snT, HL, ST, glT, lin, PK, KZ, AU, GE, FL, SF, hirn, SN, schnuppe, rohr, blatt, BLL, BLS, SH, BL, fab, fl, ov, TX, AN, sounds: SOUNDS };
}

function frame(t, c) {
  const sz = szene(t), w = welt(sz), tau = t >= tA2 ? t - DUR : t;
  for (const k in c.Z) c.Z[k].root.style.display = k === w ? '' : 'none';
  c.fab.g.style.display = sz === 'J' ? '' : 'none';
  const A = c.AN, put = (n, K, x, y) => { const p = schirm(K, x, y); A[n].x = p[0]; A[n].y = p[1]; };

  if (w === 'T') { const K = KT(tau); setzK(c.Z.T.w, K); c.snT.update(tau + 40);
    c.HL.forEach((l, i) => { const k = sz === 'D' ? eio(clamp((t - tAufl - 0.15 - i * 0.22) / 0.5)) : sz === 'E' ? 1 : 0;
      l.setAttribute('stroke-dashoffset', (940 * (1 - k)).toFixed(1)); l.style.display = k > 0 ? '' : 'none'; l.setAttribute('opacity', sz === 'E' ? '0.55' : '1'); });
    const flug = sz === 'D' ? clamp((t - tPar) / 0.9) : sz === 'E' ? 1 : 0;
        c.ST.forEach((s, i) => { const [x, y] = MITTE[i]; s.g.style.display = ''; setzStange(s, x, y, WIN, { streifen: 1, flug, seed: i + 1 }); });
    c.glT.update(t, tPar + 0.02, 540, 955, 1.2);
    // Lineal: quer zu den Stangen, gleitet entlang der Stangen
    if (sz === 'E') { c.lin.style.display = '';
      const k = eio(clamp((t - tLineal) / Math.max(0.5, tUnter + 0.4 - tLineal))), s = lerp(-240, 10, k), ein2 = back(pr(t, tLeg, 0.4));
      const lx = MX + UX * s, ly = MY + UY * s;
      c.lin.setAttribute('transform', `translate(${lx.toFixed(2)},${ly.toFixed(2)}) rotate(45) scale(${(0.78 * (0.2 + 0.8 * ein2)).toFixed(3)})`);
      c.PK.forEach((p, i) => { const [x, y] = MITTE[i]; p.style.display = t > tLineal ? '' : 'none'; p.setAttribute('cx', (x + UX * s).toFixed(1)); p.setAttribute('cy', (y + UY * s).toFixed(1)); p.setAttribute('r', (13 + 5 * puls(t, tKein, 0.35)).toFixed(1)); });
    } else { c.lin.style.display = 'none'; c.PK.forEach((p) => (p.style.display = 'none')); }
  }

  if (w === 'K') { const K = KK(t); setzK(c.Z.K.w, K);
    c.KZ.forEach((kz, i) => { const an = i < 3 ? back(pr(t, tDritten + i * 0.22, 0.3)) : 0; const f = 1 + 0.07 * Math.sin(t * 9 + i) + 0.04 * Math.sin(t * 13.7 + i * 2);
      if (an <= 0.01) { kz.fl.style.display = 'none'; kz.sch.style.display = 'none'; } else { kz.fl.style.display = ''; kz.sch.style.display = '';
        kz.fl.setAttribute('transform', `translate(0,-192) scale(${(an / f).toFixed(3)},${(an * f).toFixed(3)}) translate(0,192)`); op(kz.sch, 0.2 * an); } });
    const ae = eio(pr(t, tTest - 0.1, 0.35)); tr(c.AU.g, 540, 700, 0.2 + 0.8 * ae, 0); op(c.AU.g, ae);
    c.AU.setze(eio(pr(t, tAugen - 0.15, 0.35)));
    tr(c.AU.iris, 40 * Math.sin((t - tAugen) * 2.2) * clamp((t - tAugen) / 0.3), 0, 1, 0); }

  if (sz === 'Fz') { const K = KF(t); setzK(c.Z.Fz.w, K);
    const sk = clamp((t - tStreif) / 0.6);
    const FM = [[540 - 95 * NX, 950 - 95 * NY], [540 + 95 * NX, 950 + 95 * NY]];
    c.SF.forEach((s, i) => setzStange(s, FM[i][0], FM[i][1], WIN, { streifen: sk }));
    const gk = eio(pr(t, tVerb, 0.6));
    c.GE.forEach((g, i) => { const da = (i === 0 ? -1 : 1) * 5 * gk; g.setAttribute('transform', `translate(${FM[i][0].toFixed(1)},${FM[i][1].toFixed(1)}) rotate(${(WIN + da).toFixed(2)})`); op(g, gk * 0.95); });
    c.FL.forEach((l) => { const k = eio(pr(t, tStange - 0.05, 0.5)); l.setAttribute('stroke-dashoffset', (840 * (1 - k)).toFixed(1)); l.style.display = k > 0 ? '' : 'none'; });
    const hk = back(pr(t, tGehirn - 0.05, 0.4)); tr(c.hirn, 850, 1210, hk * (1 + 0.05 * Math.sin(t * 4)) + 0.001, 0);
    put('geist', K, FM[0][0] - 300 * UX + 40, FM[0][1] - 300 * UY - 250 * 0 + 60); put('echt', K, FM[1][0] + 130 * UX + 150, FM[1][1] + 130 * UY + 40); }

  if (sz === 'G') { const K = KG(t); setzK(c.Z.G.w, K);
    c.SN.forEach((s) => op(s.c, 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * 3 + s.ph))));
    const sk = clamp((t - tAstro) / 0.9); if (sk > 0 && sk < 1) { c.schnuppe.style.display = ''; tr(c.schnuppe, lerp(200, 900, eo3(sk)), lerp(380, 640, eo3(sk)), 1, 0); op(c.schnuppe, 1 - sk * sk); } else c.schnuppe.style.display = 'none';
    tr(c.rohr, 540, 1080, 1, lerp(-35, 25, eio(clamp((t - tG) / 2.2))));
    const bk = eio(pr(t, tZoell - 0.1, 0.5)); tr(c.blatt, 540, lerp(1900, 960, bk), 0.95, lerp(8, -3, bk)); c.blatt.style.display = bk > 0 ? '' : 'none';
    c.BLL.forEach((l, i) => { const k = clamp((t - tZoell - 0.2 - i * 0.18) / 0.4); l.setAttribute('stroke-dashoffset', (520 * (1 - k)).toFixed(1)); });
    c.BLS.forEach((q) => { const k = clamp((t - tZoell - 0.45 - q.i * 0.18 - q.k * 0.04) / 0.15); q.el.style.display = k > 0 ? '' : 'none'; });
    c.TX.nG.textContent = t < t1860 ? '' : ' · ' + String(Math.round(lerp(1850, 1860, eio(clamp((t - t1860) / 0.6))))); }

  if (sz === 'H') { const K = KH(t); setzK(c.Z.H.w, K);
    c.SH.forEach((s, i) => { const [x, y] = MITTE[i]; setzStange(s, x, y, WIN, {}); });
    c.BL.forEach((q) => { const k = ((t - tH - q.d) / 2.6); if (k <= 0) { q.b.style.display = 'none'; return; } const kk = k % 1; q.b.style.display = '';
      tr(q.b, q.x, lerp(1250, 620, kk), 0.6 + 0.3 * eo3(clamp(kk * 4)), 4 * Math.sin(t * 2 + q.d)); q.b.setAttribute('opacity', (Math.min(1, kk * 6) * (1 - kk)).toFixed(3)); });
    c.TX.kI.forEach((b, i) => { const p = puls(t, i ? tGes : tSchief2, 0.35); b.style.transform = `scale(${(1 + 0.1 * p).toFixed(4)})`; }); }

  if (sz === 'J') c.fab.update(t);

  const rest = clamp(tT1 - t, 0, 3); c.TX.n.textContent = String(Math.max(1, Math.ceil(rest - 1e-6)));
  c.TX.bar.style.transform = `scaleX(${(rest / 3).toFixed(4)})`;

  let fk = 0, ff = FLUTEN[0]; for (const f of FLUTEN) { const k = (t - (f[0] - 0.2)) / 0.4; if (k > 0 && k < 1) { fk = k; ff = f; } }
  c.fl(fk, ff[1], ff[2]);
  c.ov.update(t, null, KAM2D);
}

boot({ DUR, build, frame });
