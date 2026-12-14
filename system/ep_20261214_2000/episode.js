// EPISODE (STIL FLACH, 14.12.2026 20:00) – Mach den Test #18: Lichterketten-Test (Müller-Lyer-Täuschung).
// Quellen: Spektrum Lexikon der Neurowissenschaft „Müller-Lyer-Täuschung“ (stumpfe Winkel wirken wie eine entfernte Raumecke → größer);
//          M. Bach, „Müller-Lyer Illusion“, michaelbach.de/ot/sze-muelue (F. C. Müller-Lyer 1889).
// WICHTIG (Test muss echt sein): Beide Ketten haben EXAKT dieselbe Schaftlänge (L = 520 px, x 280–800), Zacken gleich lang (150 px, 45°).
//          Oben: Zacken nach außen gespreizt (wirkt länger). Unten: Zacken nach innen (Pfeilspitzen, wirkt kürzer).
//          Das rosa „Geister“-Stück in Szene R ist eine Darstellung des Eindrucks (Bild, keine Messung).
// PLAN (eine Handlung pro Absatz, Bewegung startet auf dem Wort):
//  1 Hook     · Zwei leuchtende Lichterketten vor Winternacht, Schnee, Bokeh; Kamera fährt heran, dann nah an die oberen Zacken.
//  2 Aufhängen· Farbflut rot → Hauswand mit Fenster; „Aufhängen“: Kette spannt sich über das Fenster, Birnen gehen nacheinander an; „Test“/„Augen“: Auge öffnet sich.
//  3 Test     · Zurück zu den Ketten; „oben“: obere Kette blitzt auf (nah), „unten“: untere (nah); „Drei“: Totale, Countdown 3-2-1 (Sprechpause).
//  4 Lösung   · „Auflösung“: gelbe Messlinien auf beiden Schäften; „exakt“: Zacken fliegen als Funkenregen weg (Wow); „gleich“: Endlinien; Stempel.
//  5 Lineal   · Zacken fliegen zurück; „Lineal“: Lineal gleitet zwischen die Ketten, Endmarken links/rechts (nah); „kein“: 0 mm.
//  6 Zacken   · Farbflut lila: beide Ketten; „Zacken“: Makro auf die gespreizten Zacken, „Enden“: auf die Pfeilspitzen.
//  7 Ecke     · Farbflut: Zimmerecke von innen, Lichterkette senkrecht in der Ecke; „Ecke“: Decken-/Bodenkanten leuchten gelb; „Kette“: rosa Geist wird länger.
//  8 1889     · Schreibtisch, Papierblatt: Feder zeichnet die klassische Figur; Anzeige MÜLLER-LYER · 1889.
//  9 Bitte    · Marken-Blau: kleine Ketten, Sprechblasen; Kacheln OBEN / UNTEN.
// 10 Ende     · Fabrik-Abspann „Mehr Fakten frisch aus der Fabrik“, „Also“ → zurück ins Startbild (Loop).
import { boot } from '../stil3d/core/boot.js';
import { Overlay } from '../stil3d/core/overlay.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { clamp, lerp, pr, sstep, eo3, eio, back, mulberry32 } from '../stil3d/core/util.js';
import { S, F, buehne2d, KAM2D, flut, schnee } from '../flach/flach.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);

// ---------- Zeitplan
const tB = absatz(2) - 0.06, tC = absatz(3) - 0.06, tD = absatz(4) - 0.06, tE = absatz(5) - 0.05, tF = absatz(6) - 0.05;
const tG = absatz(7) - 0.05, tH = absatz(8) - 0.05, tJ = absatz(9) - 0.05, tK = absatz(10) - 0.05, tA2 = wt('Also') - 0.05;
const tAuf = wt('Aufhängen'), tTest = wt('Test'), tAugen = wt('Augen');
const tOben = wt('oben'), tUnten = wt('unten'), tDrei = wt('Drei');
const tAufl = wt('Auflösung'), tT1 = tAufl - 0.22, tT0 = tT1 - 3.0;
const tBeide = wt('Beide'), tExakt = wt('exakt'), tGleich = wt('gleich'), tLang = wt('lang', 0, { ab: tD });
const tLineal = wt('Lineal'), tKein = wt('kein'), tUnter = wt('Unterschied');
const tZacken = wt('Zacken'), tEnden = wt('Enden');
const tGesp = wt('Gespreizte'), tFerne = wt('ferne'), tEcke = wt('Ecke'), tKette = wt('Kette', 0, { ab: tG }), tLaenger = wt('länger', 0, { ab: tG });
const tBeschr = wt('Beschrieben'), tFranz = wt('Franz'), tML = wt('Müller'), t1889 = wt('1889');
const tKom = wt('Kommentare'), tWelche2 = wt('Welche', 1), tEuch = wt('euch'), tLaenger3 = wt('länger', 0, { ab: tJ });
const szene = (t) => (t < tB ? 'A' : t < tC ? 'B' : t < tD ? 'C' : t < tE ? 'D' : t < tF ? 'E' : t < tG ? 'Fz' : t < tH ? 'R' : t < tJ ? 'P' : t < tK ? 'H' : t < tA2 ? 'K' : 'A');
const welt = (s) => (s === 'A' || s === 'C' || s === 'D' || s === 'E' ? 'T' : s === 'B' ? 'W' : s);
const FLUTEN = [[tB, '#7a1a22', F.gelb], [tC, '#0e2450', '#ffffff'], [tF, '#5a2a6a', F.gelb], [tG, '#3a2450', F.gelb], [tH, '#5a3a14', F.gelb], [tJ, F.marke, F.gelb], [tK, F.gelb, F.tinte], [tA2, '#0e2450', F.gelb]];

// Schnitte (neue Einstellung)
const C_A1 = 1.5, C_B1 = tAuf - 0.1, C_B2 = tTest - 0.1, C_C1 = tOben - 0.1, C_C2 = tUnten - 0.1, C_C3 = tDrei - 0.05, C_T1 = tT0 + 1.5;
const C_D1 = tBeide - 0.1, C_D2 = tExakt - 0.05, C_E1 = tLineal - 0.1, C_E2 = tKein - 0.1, C_F1 = tZacken - 0.1, C_F2 = tEnden - 0.1;
const C_G1 = tFerne - 0.1, C_G2 = tKette - 0.1, C_H1 = tFranz - 0.1, C_H2 = t1889 - 0.05, C_J1 = tKom - 0.1, C_J2 = tWelche2 - 0.1, C_K1 = tK + 1.1;
window.__ffSchnitte = [C_A1, tB, C_B1, C_B2, tC, C_C1, C_C2, C_C3, tT0, C_T1, tD, C_D1, C_D2, tE, C_E1, C_E2, tF, C_F1, C_F2, tG, C_G1, C_G2, tH, C_H1, C_H2, tJ, C_J1, C_J2, tK, C_K1, tA2].filter((x, i, a) => i === 0 || x > a[i - 1] + 0.3);

// ---------- Töne
const SOUNDS = [], ton = (t, art, g = 0.6) => SOUNDS.push([+t.toFixed(3), art, g]);
ton(0.25, 'pop', 0.4); ton(C_A1, 'swipe', 0.3);
FLUTEN.forEach(([t]) => ton(t - 0.12, 'whoosh', 0.55));
for (let i = 0; i < 6; i++) ton(tAuf + 0.1 + i * 0.12, 'tick', 0.35); ton(tAugen, 'ding', 0.4);
ton(tOben, 'pop', 0.45); ton(tUnten, 'pop', 0.45); ton(tDrei, 'swipe', 0.35);
ton(tT0, 'hit', 0.4); [0, 1, 2].forEach((i) => ton(tT0 + i, 'tick', 0.7)); ton(tT1, 'ding', 0.55);
ton(tAufl + 0.15, 'swipe', 0.35); ton(tAufl + 0.4, 'swipe', 0.35);
ton(tExakt - 0.05, 'whoosh', 0.45); ton(tExakt + 0.05, 'pop', 0.5); ton(tGleich, 'swipe', 0.35);
ton(tLang - 0.2, 'whoosh', 0.5); ton(tLang, 'thud', 0.9); ton(tLang + 0.15, 'ding', 0.45);
ton(tE + 0.1, 'swipe', 0.4); ton(tLineal, 'swipe', 0.45); for (let i = 0; i < 4; i++) ton(lerp(tLineal + 0.3, tKein, i / 3), 'tick', 0.4); ton(tKein, 'pop', 0.5); ton(tUnter, 'ding', 0.45);
ton(tZacken, 'pop', 0.5); ton(tEnden, 'pop', 0.5);
ton(tGesp, 'pop', 0.4); ton(tEcke, 'swipe', 0.45); ton(tKette, 'pop', 0.45); ton(tLaenger, 'ding', 0.4);
ton(tBeschr, 'swipe', 0.4); ton(tML, 'pop', 0.5); for (let i = 0; i < 5; i++) ton(t1889 + i * 0.12, 'tick', 0.35); ton(t1889 + 0.65, 'thud', 0.6);
ton(tJ + 0.3, 'pop', 0.5); ton(tKom, 'pop', 0.5); ton(tEuch, 'pop', 0.45); ton(tK + 0.34, 'pop', 0.5);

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

// ---------- Lichterkette: Kabel + Birnen entlang eines Stücks (lokal entlang +x)
const BF = ['#ffd33d', '#ff4b33', '#3fd68a', '#4aa8ff', '#ff9a2e', '#ff6fb5'];
function strang(p, len, { seed = 1, ab = 0, kabel = '#4f8a5c' } = {}) {
  const r = mulberry32(seed), B = [];
  S('line', { x1: 0, y1: 0, x2: len, y2: 0, stroke: '#0a120c', 'stroke-width': 13, 'stroke-linecap': 'round', opacity: 0.5 }, p);
  S('line', { x1: 0, y1: 0, x2: len, y2: 0, stroke: kabel, 'stroke-width': 8, 'stroke-linecap': 'round' }, p);
  const n = Math.max(1, Math.round((len - ab) / 43));
  for (let i = 0; i <= n; i++) { const x = lerp(ab, len, i / n), f = BF[Math.floor(r() * BF.length)], side = i % 2 ? 1 : -1;
    const g = S('g', { transform: `translate(${x.toFixed(1)},0)` }, p);
    const halo = S('circle', { cx: 0, cy: side * 14, r: 26, fill: f, opacity: 0.3 }, g);
    S('rect', { x: -5, y: side > 0 ? 2 : -10, width: 10, height: 8, rx: 2, fill: '#26352a' }, g);
    const b = S('ellipse', { cx: 0, cy: side * 17, rx: 9, ry: 12, fill: f }, g);
    S('circle', { cx: -3, cy: side * 17 - 4, r: 3.2, fill: '#fff', opacity: 0.8 }, g);
    B.push({ g, halo, b, ph: r() * 6.3, x }); }
  return B;
}
// Müller-Lyer-Figur als Lichterkette. typ 'aus' = Zacken gespreizt (>—<), 'ein' = Pfeilspitzen (<—>). Ursprung = Mitte des Schafts.
function figur(p, { L = 520, A = 150, typ = 'aus', seed = 1 } = {}) {
  const g = S('g', {}, p), sh = S('g', { transform: `translate(${-L / 2},0)` }, g);
  const B = strang(sh, L, { seed, ab: 0 });
  const winkel = typ === 'aus' ? [[-L / 2, 135], [-L / 2, 225], [L / 2, 45], [L / 2, -45]] : [[-L / 2, 45], [-L / 2, -45], [L / 2, 135], [L / 2, 225]];
  const Z = winkel.map(([x, a], i) => { const zg = S('g', {}, g); B.push(...strang(zg, A, { seed: seed * 10 + i, ab: 37 })); return { zg, x, a }; });
  return { g, B, Z, L, A, typ };
}
// Figur setzen: flug 0..1 (Zacken fliegen weg), hell (Puls)
function setzFigur(fg, t, { flug = 0, hell = 0, seed = 0 } = {}) {
  fg.Z.forEach((z, i) => { let x = z.x, y = 0, a = z.a, o = 1;
    if (flug > 0) { const r = mulberry32(seed * 31 + i * 7)(), ang = (z.x < 0 ? Math.PI : 0) + (i % 2 ? 0.7 : -0.7) + (r - 0.5) * 0.6, e = eo3(flug);
      x += Math.cos(ang) * (220 + 160 * r) * e; y += Math.sin(ang) * (220 + 160 * r) * e + 220 * flug * flug; a += 300 * (r - 0.5) * e; o = 1 - flug; }
    z.zg.setAttribute('transform', `translate(${x.toFixed(2)},${y.toFixed(2)}) rotate(${a.toFixed(2)})`); op(z.zg, o); });
  fg.B.forEach((b) => { const tw = 0.24 + 0.14 * Math.sin(t * 3.1 + b.ph) + 0.4 * hell; b.halo.setAttribute('opacity', clamp(tw).toFixed(3)); });
}
function glitzer(p, { n = 26, seed = 4, farben = [F.gelb, '#ffffff', '#ff8a8a', '#7fd0ff'] } = {}) {
  const r = mulberry32(seed), g = S('g', {}, p), P = [];
  for (let i = 0; i < n; i++) P.push({ c: S('path', { d: 'M 0 -10 L 2.5 -2.5 L 10 0 L 2.5 2.5 L 0 10 L -2.5 2.5 L -10 0 L -2.5 -2.5 Z', fill: farben[i % farben.length] }, g), a: (i / n) * Math.PI * 2 + r() * 0.3, v: 160 + r() * 260, s: 1 + r() * 1.6, sp: r() * 400 });
  return { g, update(t, t0, x, y, s = 1, d = 1.2) {
    const k = (t - t0) / d; if (k <= 0 || k >= 1) { g.style.display = 'none'; return; } g.style.display = '';
    for (const q of P) { const e = eo3(k); tr(q.c, x + Math.cos(q.a) * q.v * e * s, y + Math.sin(q.a) * q.v * e * s + 80 * k * k * s, q.s * (1 - k * 0.7) * s, q.sp * k); q.c.setAttribute('opacity', (1 - k * k).toFixed(3)); } } };
}
function bokeh(p, { n = 16, seed = 3, x0 = -200, x1 = 1280, y0 = 150, y1 = 1500 } = {}) {
  const r = mulberry32(seed), g = S('g', {}, p), P = [];
  for (let i = 0; i < n; i++) P.push({ c: S('circle', { cx: lerp(x0, x1, r()), cy: lerp(y0, y1, r()), r: 30 + r() * 70, fill: BF[i % BF.length] }, g), ph: r() * 6.3 });
  return { update(t) { for (const q of P) q.c.setAttribute('opacity', (0.06 + 0.05 * Math.sin(t * 0.8 + q.ph)).toFixed(3)); } };
}
function auge(p) {
  const g = S('g', {}, p);
  S('path', { d: 'M -230 0 Q 0 -170 230 0 Q 0 170 -230 0 Z', fill: '#f7f4ee' }, g);
  const iris = S('g', {}, g); S('circle', { r: 92, fill: '#2f8fd8' }, iris); S('circle', { r: 64, fill: '#1c5fa0' }, iris); S('circle', { r: 44, fill: '#0b0f1a' }, iris); S('circle', { cx: -26, cy: -30, r: 16, fill: '#fff', opacity: 0.85 }, iris);
  const lid = S('path', { fill: '#e0a07a' }, g), rand = S('path', { fill: 'none', stroke: '#3a1a10', 'stroke-width': 10, 'stroke-linecap': 'round' }, g);
  return { g, iris, setze(k) { const e = lerp(170, -170, k); lid.setAttribute('d', `M -230 0 Q 0 -170 230 0 Q 0 ${e.toFixed(1)} -230 0 Z`); rand.setAttribute('d', `M -230 0 Q 0 ${e.toFixed(1)} 230 0`); } };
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
  return { g, update(t) { const u = t - tK;
    for (let i = 0; i < 12; i++) { const ph = (u * 0.42 + i / 12) % 1, q = i % 2; RR[i].setAttribute('cx', ((q ? 799 : 700) + Math.sin(ph * 5 + i) * 18 + ph * 46).toFixed(1)); RR[i].setAttribute('cy', ((q ? 800 : 740) - ph * 150).toFixed(1)); RR[i].setAttribute('r', (14 + ph * 34).toFixed(1)); RR[i].setAttribute('opacity', (Math.min(1, ph * 6) * (1 - ph) * 0.9).toFixed(3)); }
    KS.forEach((k, i) => k.setAttribute('transform', `translate(${(mod(i * 240 + u * 250 + 60, 1440) - 180).toFixed(1)},1150)`));
    RO.forEach((r, i) => r.setAttribute('transform', `translate(${45 + i * 90},1199) rotate(${((u * 250 * 57.3) / 16).toFixed(1)})`)); } };
}

// ---------- Test-Anordnung (Bildschirm-Koordinaten)
const MX = 540, Y1 = 790, Y2 = 1140, L = 520, X0 = MX - L / 2, X1 = MX + L / 2;

// ---------- Kameras (cx, cy, z)
const TOT = [540, 965, 1.0];
const KT = kam([[-3, 540, 975, 0.93], [C_A1, 420, 800, 1.5], [tC, ...TOT], [C_C1, 540, 820, 1.32], [C_C2, 540, 1060, 1.18], [C_C3, ...TOT],
  [tT0, 540, 965, 1.0], [C_T1, 540, 963, 1.015], [tD, ...TOT], [C_D1, 540, 965, 1.07], [C_D2, 540, 965, 0.96], [tE, ...TOT], [C_E1, 330, 965, 1.45], [C_E2, 750, 965, 1.45]]);
const KW = kam([[tB, 540, 1000, 1.0], [C_B1, 540, 930, 1.1], [C_B2, 540, 900, 1.04]]);
const KF = kam([[tF, 540, 965, 1.0], [C_F1, 300, 800, 1.8], [C_F2, 760, 1130, 1.8]]);
const KR = kam([[tG, 540, 900, 0.96], [C_G1, 540, 880, 1.12], [C_G2, 540, 900, 1.0]]);
const KP = kam([[tH, 540, 1000, 1.0], [C_H1, 560, 980, 1.12], [C_H2, 540, 1000, 1.0]]);
const KH = kam([[tJ, 540, 1000, 1.0], [C_J1, 540, 1020, 1.06], [C_J2, 540, 1000, 0.98]]);

async function build() {
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const { svg, defs } = buehne2d({});
  const Z = {};
  const neueWelt = (id, bg) => { const root = S('g', {}, svg); S('rect', { width: 1080, height: 1920, fill: bg }, root); const w = S('g', {}, root); Z[id] = { root, w }; return Z[id]; };

  // ===== T – Winternacht mit zwei Lichterketten (Szenen A, C, D, E)
  const T = neueWelt('T', '#0b1430'), tw = T.w;
  S('rect', { x: -900, y: -800, width: 2900, height: 3600, fill: grad(defs, 'hT', [[0, '#060b1e'], [0.55, '#0e2450'], [1, '#1d3a6e']]) }, tw);
  S('rect', { x: -900, y: -800, width: 2900, height: 3600, fill: 'url(#fl-punkte)' }, tw);
  const bkT = bokeh(tw, { seed: 5 });
  const snT = schnee(tw, { n: 90, x0: -200, y0: 0, w: 1480, h: 1920, seed: 11, r: [2, 5], farbe: '#dfe9ff' });
  S('path', { d: 'M -900 1500 Q 100 1420 540 1470 T 2000 1450 L 2000 2800 L -900 2800 Z', fill: '#6f8fbf' }, tw);
  S('path', { d: 'M -900 1570 Q 300 1510 700 1560 T 2000 1530 L 2000 2800 L -900 2800 Z', fill: '#8eaad3' }, tw);
  const hilf = S('g', {}, tw), HL = [Y1, Y2].map((y) => S('line', { x1: X0, y1: y, x2: X1, y2: y, stroke: F.gelb, 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-dasharray': `${L}`, 'stroke-dashoffset': `${L}` }, hilf));
  const EL = [X0, X1].map((x) => S('line', { x1: x, y1: Y1 - 150, x2: x, y2: Y2 + 120, stroke: F.gelb, 'stroke-width': 5, 'stroke-dasharray': '16 12', opacity: 0.9 }, hilf));
  const lin = lineal(tw); lin.style.display = 'none';
  const FO = figur(tw, { typ: 'aus', seed: 3 }), FU = figur(tw, { typ: 'ein', seed: 8 });
  tr(FO.g, MX, Y1); tr(FU.g, MX, Y2);
  const glT = glitzer(tw, { seed: 9, n: 30 }), glT2 = glitzer(tw, { seed: 13, n: 30 });
  const pkt = S('g', {}, tw), PK = [[X0, Y1], [X1, Y1], [X0, Y2], [X1, Y2]].map(([x, y]) => S('circle', { cx: x, cy: y, r: 14, fill: F.gelb, stroke: '#0b1430', 'stroke-width': 4 }, pkt));

  // ===== W – Hauswand mit Fenster (Aufhängen + Auge)
  const W = neueWelt('W', grad(defs, 'hW', [[0, '#2a0a10'], [1, '#7a1a22']]));
  { const r = mulberry32(21); for (let row = 0; row < 30; row++) for (let c = 0; c < 9; c++) S('rect', { x: -160 + c * 160 + (row % 2) * 80, y: 120 + row * 54, width: 150, height: 46, rx: 4, fill: r() < 0.5 ? '#5a1c1c' : '#6a2420', opacity: 0.55 }, W.w); }
  S('rect', { x: 250, y: 720, width: 580, height: 560, rx: 10, fill: '#2a1608' }, W.w);
  S('rect', { x: 275, y: 745, width: 530, height: 510, fill: grad(defs, 'hFen', [[0, '#ffcf7a'], [1, '#e8913a']]) }, W.w);
  S('rect', { x: 532, y: 745, width: 16, height: 510, fill: '#2a1608' }, W.w); S('rect', { x: 275, y: 990, width: 530, height: 16, fill: '#2a1608' }, W.w);
  S('rect', { x: 220, y: 1270, width: 640, height: 30, rx: 6, fill: '#e6eef8' }, W.w);
  const kw = S('g', {}, W.w), KWB = strang(kw, 640, { seed: 4, ab: 0 });
  const AU = auge(W.w);
  const snW = schnee(W.w, { n: 50, x0: -100, y0: 0, w: 1280, h: 1920, seed: 7, r: [2, 4], farbe: '#ffffff' });

  // ===== Fz – Zacken (lila), beide Figuren
  const Fz = neueWelt('Fz', grad(defs, 'hF', [[0, '#1a0a20'], [1, '#5a2a6a']]));
  S('rect', { x: -400, y: -400, width: 1880, height: 2700, fill: 'url(#fl-punkte)' }, Fz.w);
  const bkF = bokeh(Fz.w, { seed: 15 });
  const FO2 = figur(Fz.w, { typ: 'aus', seed: 3 }), FU2 = figur(Fz.w, { typ: 'ein', seed: 8 }); tr(FO2.g, MX, Y1); tr(FU2.g, MX, Y2);
  const ring = S('g', {}, Fz.w), RG = [0, 1].map(() => S('circle', { r: 150, fill: 'none', stroke: F.gelb, 'stroke-width': 8, 'stroke-dasharray': '20 14' }, ring));

  // ===== R – Zimmerecke von innen
  const R = neueWelt('R', '#2a1a3a');
  const sl = 0.615, yL = (y0, x, s) => y0 + (x - 540) * s;
  S('polygon', { points: `-10,${yL(620, -10, sl)} 540,620 1090,${yL(620, 1090, -sl)} 1090,-50 -10,-50`, fill: '#3a2450' }, R.w);
  S('polygon', { points: `-10,${yL(620, -10, sl)} 540,620 540,1140 -10,${yL(1140, -10, -sl)}`, fill: '#5a3a6e' }, R.w);
  S('polygon', { points: `1090,${yL(620, 1090, -sl)} 540,620 540,1140 1090,${yL(1140, 1090, sl)}`, fill: '#6e4a82' }, R.w);
  S('polygon', { points: `-10,${yL(1140, -10, -sl)} 540,1140 1090,${yL(1140, 1090, sl)} 1090,2000 -10,2000`, fill: '#2a1a3a' }, R.w);
  for (let i = 1; i < 7; i++) { const x = i * i * 18; S('line', { x1: 540, y1: 1140, x2: 540 + x + 300, y2: 2000, stroke: '#1e1230', 'stroke-width': 4 }, R.w); S('line', { x1: 540, y1: 1140, x2: 540 - x - 300, y2: 2000, stroke: '#1e1230', 'stroke-width': 4 }, R.w); }
  S('polygon', { points: '700,780 860,680 860,900 700,980', fill: '#ffcf7a', opacity: 0.85 }, R.w);
  S('line', { x1: 780, y1: 730, x2: 780, y2: 940, stroke: '#6e4a82', 'stroke-width': 8 }, R.w);
  const kanten = S('g', {}, R.w), KAN = [[[540, 620], [130, yL(620, 130, sl)]], [[540, 620], [950, yL(620, 950, -sl)]], [[540, 1140], [130, yL(1140, 130, -sl)]], [[540, 1140], [950, yL(1140, 950, sl)]]].map(([a, b]) => S('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: F.gelb, 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-dasharray': '500', 'stroke-dashoffset': '500' }, kanten));
  const geist = S('line', { x1: 540, y1: 560, x2: 540, y2: 1200, stroke: '#ff8fb0', 'stroke-width': 30, 'stroke-linecap': 'round', 'stroke-dasharray': '22 16', fill: 'none' }, R.w);
  const kr = S('g', { transform: 'translate(540,620) rotate(90)' }, R.w), KRB = strang(kr, 520, { seed: 6 });

  // ===== P – Schreibtisch 1889
  const P = neueWelt('P', grad(defs, 'hP', [[0, '#2a1808'], [1, '#5a3a14']]));
  { const r = mulberry32(5); for (let i = 0; i < 22; i++) S('rect', { x: -100, y: 200 + i * 80, width: 1300, height: 4, fill: '#000', opacity: 0.08 + r() * 0.06 }, P.w); }
  const lampe = S('circle', { cx: 900, cy: 650, r: 260, fill: '#ffd98a', opacity: 0.12 }, P.w);
  const blatt = S('g', {}, P.w);
  S('rect', { x: -280, y: -260, width: 560, height: 520, rx: 12, fill: '#000', opacity: 0.3, transform: 'translate(10,12)' }, blatt);
  S('rect', { x: -280, y: -260, width: 560, height: 520, rx: 12, fill: '#efe2c4' }, blatt);
  const ML = [];
  const zug = (pts) => { const d = 'M ' + pts.map((q) => q.join(' ')).join(' L '); let len = 0; for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    ML.push({ el: S('path', { d, stroke: '#2a2018', 'stroke-width': 8, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-dasharray': len.toFixed(0), 'stroke-dashoffset': len.toFixed(0) }, blatt), len }); };
  const za = 60, h2 = 160;
  zug([[-h2 - za, -100 - za], [-h2, -100], [-h2 - za, -100 + za]]); zug([[-h2, -100], [h2, -100]]); zug([[h2 + za, -100 - za], [h2, -100], [h2 + za, -100 + za]]);
  zug([[-h2 + za, 120 - za], [-h2, 120], [-h2 + za, 120 + za]]); zug([[-h2, 120], [h2, 120]]); zug([[h2 - za, 120 - za], [h2, 120], [h2 - za, 120 + za]]);
  const feder = S('g', {}, P.w); S('path', { d: 'M 0 0 L 16 -30 L 150 -170 L 168 -152 L 34 -14 Z', fill: '#e8e0d0' }, feder); S('path', { d: 'M 0 0 L 16 -30 L 34 -14 Z', fill: '#2a2018' }, feder);

  // ===== H – Bitte (Marken-Blau)
  const H = neueWelt('H', F.marke);
  S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, H.w);
  const hg = S('g', { transform: `translate(${(540 - 540 * 0.72).toFixed(1)},${(1080 - 965 * 0.72).toFixed(1)}) scale(0.72)` }, H.w);
  const FO3 = figur(hg, { typ: 'aus', seed: 3 }), FU3 = figur(hg, { typ: 'ein', seed: 8 }); tr(FO3.g, MX, Y1); tr(FU3.g, MX, Y2);
  const blasen = S('g', {}, H.w), BL = []; { const r = mulberry32(17); for (let i = 0; i < 9; i++) { const b = S('g', {}, blasen);
    S('rect', { x: -70, y: -46, width: 140, height: 92, rx: 30, fill: '#ffffff' }, b); S('path', { d: 'M -30 40 L -46 72 L 0 44 Z', fill: '#ffffff' }, b);
    [-34, 0, 34].forEach((dx) => S('circle', { cx: dx, cy: 0, r: 10, fill: F.marke }, b)); BL.push({ b, x: [130, 950, 180, 900, 120, 960, 220, 860, 540][i], d: i * 0.32 + r() * 0.1 }); } }

  const fab = fabrik(svg), fl = flut(svg);

  // ---------- Text (HTML)
  const ov = new Overlay(DATA, { chip: 'Mach den Test', folge: 18 });
  const hook = 'WELCHE IST<br><span class="y">LÄNGER?</span>';
  ov.block({ html: hook, top: 335, tIn: -1, tOut: tB - 0.1 });
  ov.block({ html: hook, top: 335, tIn: tA2 + 0.2, tOut: 99 });
  ov.block({ cls: 'hl s', top: 335, tIn: tB + 0.15, tOut: tC - 0.1, html: 'ADVENTS-<br><span class="y">AUGEN-TEST</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tC + 0.15, tOut: tT0 - 0.22, html: 'OBEN ODER<br><span class="y">UNTEN?</span>' });
  const bT = ov.block({ cls: 'uhr', top: 335, tIn: tT0, tOut: tT1 + 0.15, html: '<div class="l">WELCHE KETTE IST LÄNGER?</div><div class="v n">3</div><div class="bar"><i></i></div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tT1 + 0.3, tOut: tLang - 0.12, html: 'DIE <span class="y">AUFLÖSUNG</span>' });
  const stP = ov.stamp({ text: 'GLEICH LANG', kind: 'gelb', top: 360, tIn: tLang, tOut: tE - 0.1, rot: -5 }); stP.el.style.fontSize = '96px'; stP.el.style.lineHeight = '100px';
  ov.block({ cls: 'hl s', top: 335, tIn: tE + 0.15, tOut: tKein - 0.1, html: 'LINEAL <span class="y">DRAN</span>' });
  ov.block({ cls: 'ro', top: 345, tIn: tKein, tOut: tF - 0.1, html: '<div class="l">LÄNGEN-UNTERSCHIED</div><div class="v">0 mm</div>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tF + 0.15, tOut: tG - 0.1, html: 'SCHULD SIND<br><span class="y">DIE ZACKEN</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tG + 0.15, tOut: tKette - 0.1, html: 'WIE EINE<br><span class="y">FERNE ECKE</span>' });
  ov.block({ cls: 'hl s', top: 335, tIn: tKette, tOut: tH - 0.1, html: 'WIRKT<br><span class="y">LÄNGER</span>' });
  const bG = ov.block({ cls: 'ro', top: 330, tIn: tH + 0.15, tOut: tJ - 0.1, html: '<div class="l">BESCHRIEBEN VON</div><div class="v" style="font-size:104px;line-height:118px">MÜLLER-LYER</div><div class="z">FRANZ CARL<span class="n"></span></div>' });
  const bI = ov.block({ cls: 'wahl', top: 345, tIn: tJ + 0.1, tOut: tK - 0.08, html: '<div class="l">CREW: WELCHE WAR LÄNGER?</div><div class="row"><b>OBEN</b><b class="w">UNTEN</b></div>' });
  ov.block({ top: 335, tIn: tK + 0.2, tOut: tA2 - 0.1, html: 'MEHR <span class="y">FAKTEN</span>' });
  ov.block({ cls: 'hl xs', top: 478, tIn: tK + 0.34, tOut: tA2 - 0.1, html: 'FRISCH AUS DER FABRIK' });
  const TX = { n: bT.el.querySelector('.n'), bar: bT.el.querySelector('.bar i'), nG: bG.el.querySelector('.n'), kI: [...bI.el.querySelectorAll('b')] };

  return { Z, bkT, snT, HL, EL, lin, FO, FU, glT, glT2, PK, kw, KWB, AU, snW, bkF, FO2, FU2, RG, KAN, geist, KRB, lampe, blatt, ML, feder, FO3, FU3, BL, fab, fl, ov, TX, sounds: SOUNDS };
}

function frame(t, c) {
  const sz = szene(t), w = welt(sz), tau = t >= tA2 ? t - DUR : t;
  for (const k in c.Z) c.Z[k].root.style.display = k === w ? '' : 'none';
  c.fab.g.style.display = sz === 'K' ? '' : 'none';

  if (w === 'T') { const K = KT(tau); setzK(c.Z.T.w, K); c.snT.update(tau + 40); c.bkT.update(tau);
    c.HL.forEach((l, i) => { const k = sz === 'D' ? eio(clamp((t - tAufl - 0.15 - i * 0.25) / 0.5)) : sz === 'E' ? 1 : 0;
      l.setAttribute('stroke-dashoffset', (L * (1 - k)).toFixed(1)); l.style.display = k > 0 ? '' : 'none'; l.setAttribute('opacity', sz === 'E' ? '0.45' : '0.8'); });
    const ek = sz === 'D' ? eio(clamp((t - tGleich) / 0.4)) : sz === 'E' ? 1 : 0;
    c.EL.forEach((l) => op(l, ek * 0.9));
    let flug = 0; if (sz === 'D') flug = clamp((t - tExakt) / 0.9); else if (sz === 'E') flug = 1 - eio(clamp((t - tE - 0.05) / 0.5));
    const hO = sz === 'C' ? puls(t, tOben, 0.6) : 0, hU = sz === 'C' ? puls(t, tUnten, 0.6) : 0;
    setzFigur(c.FO, tau, { flug, hell: hO, seed: 1 }); setzFigur(c.FU, tau, { flug, hell: hU, seed: 2 });
    c.glT.update(t, tExakt, X0, (Y1 + Y2) / 2, 1.1); c.glT2.update(t, tExakt + 0.05, X1, (Y1 + Y2) / 2, 1.1);
    if (sz === 'E') { c.lin.style.display = '';
      const k = eio(pr(t, tLineal - 0.1, 0.5)), ein = back(pr(t, tLineal - 0.1, 0.4));
      c.lin.setAttribute('transform', `translate(${lerp(-400, 540, k).toFixed(2)},965) scale(${(0.62 * (0.4 + 0.6 * ein)).toFixed(3)})`);
      c.PK.forEach((p) => { p.style.display = t > tLineal + 0.2 ? '' : 'none'; p.setAttribute('r', (14 + 6 * puls(t, tKein, 0.35)).toFixed(1)); });
    } else { c.lin.style.display = 'none'; c.PK.forEach((p) => (p.style.display = 'none')); }
  }

  if (w === 'W') { const K = KW(t); setzK(c.Z.W.w, K); c.snW.update(t + 20);
    const kk = eio(pr(t, tAuf - 0.15, 0.6)); c.kw.setAttribute('transform', `translate(${lerp(-700, 220, kk).toFixed(1)},712)`);
    c.KWB.forEach((b, i) => { const an = clamp((t - tAuf - 0.1 - i * 0.05) / 0.12); b.halo.setAttribute('opacity', (an * (0.3 + 0.12 * Math.sin(t * 3 + b.ph))).toFixed(3)); b.b.setAttribute('opacity', (0.35 + 0.65 * an).toFixed(3)); });
    const ae = eio(pr(t, tTest - 0.1, 0.35)); tr(c.AU.g, 540, 1000, 0.2 + 0.8 * ae, 0); op(c.AU.g, ae);
    c.AU.setze(eio(pr(t, tAugen - 0.15, 0.35)));
    tr(c.AU.iris, 40 * Math.sin((t - tAugen) * 2.2) * clamp((t - tAugen) / 0.3), 0, 1, 0); }

  if (sz === 'Fz') { const K = KF(t); setzK(c.Z.Fz.w, K); c.bkF.update(t);
    setzFigur(c.FO2, t, { hell: puls(t, tZacken, 0.7) }); setzFigur(c.FU2, t, { hell: puls(t, tEnden, 0.7) });
    const r1 = back(pr(t, tZacken, 0.35)), r2 = back(pr(t, tEnden, 0.35));
    tr(c.RG[0], X0 - 55, Y1, Math.max(0.001, r1), t * 20); op(c.RG[0], t < tEnden - 0.1 ? r1 : 0);
    tr(c.RG[1], X1 - 55, Y2, Math.max(0.001, r2), -t * 20); op(c.RG[1], r2); }

  if (sz === 'R') { const K = KR(t); setzK(c.Z.R.w, K);
    c.KAN.forEach((l, i) => { const k = eio(clamp((t - tEcke + 0.15 - (i % 2) * 0.1) / 0.45)); l.setAttribute('stroke-dashoffset', (500 * (1 - k)).toFixed(1)); l.style.display = k > 0 ? '' : 'none'; });
    const gk = eio(pr(t, tKette, 0.6)); c.geist.setAttribute('y1', (620 - 90 * gk).toFixed(1)); c.geist.setAttribute('y2', (1140 + 90 * gk).toFixed(1)); op(c.geist, gk * 0.85);
    c.KRB.forEach((b) => b.halo.setAttribute('opacity', (0.28 + 0.14 * Math.sin(t * 3.1 + b.ph)).toFixed(3))); }

  if (sz === 'P') { const K = KP(t); setzK(c.Z.P.w, K);
    op(c.lampe, 0.1 + 0.03 * Math.sin(t * 2));
    const bk = eio(pr(t, tH, 0.5)), by = lerp(1700, 1010, bk); tr(c.blatt, 540, by, 1, lerp(8, 0, bk));
    const d0 = tBeschr + 0.25, dd = Math.max(0.3, (t1889 - d0) / 6); let tip = null;
    c.ML.forEach((m, i) => { const k = clamp((t - d0 - i * dd) / dd); m.el.setAttribute('stroke-dashoffset', (m.len * (1 - k)).toFixed(1)); if (k > 0 && k < 1) tip = [i, k]; });
    if (tip) { const [i, k] = tip, pt = c.ML[i].el.getPointAtLength(c.ML[i].len * k); tr(c.feder, 540 + pt.x, by + pt.y, 1, 0); c.feder.style.display = ''; }
    else { c.feder.style.display = t > tBeschr ? '' : 'none'; if (t > tBeschr) tr(c.feder, 540 + 200, by + 160, 1, 0); }
    c.TX.nG.textContent = t < t1889 ? '' : ' · ' + String(Math.round(lerp(1879, 1889, eio(clamp((t - t1889) / 0.6))))); }

  if (sz === 'H') { const K = KH(t); setzK(c.Z.H.w, K);
    setzFigur(c.FO3, t, {}); setzFigur(c.FU3, t, {});
    c.BL.forEach((q) => { const k = ((t - tJ - q.d) / 2.6); if (k <= 0) { q.b.style.display = 'none'; return; } const kk = k % 1; q.b.style.display = '';
      tr(q.b, q.x, lerp(1250, 620, kk), 0.6 + 0.3 * eo3(clamp(kk * 4)), 4 * Math.sin(t * 2 + q.d)); q.b.setAttribute('opacity', (Math.min(1, kk * 6) * (1 - kk)).toFixed(3)); });
    c.TX.kI.forEach((b, i) => { const p = puls(t, i ? tLaenger3 : tEuch, 0.35); b.style.transform = `scale(${(1 + 0.1 * p).toFixed(4)})`; }); }

  if (sz === 'K') c.fab.update(t);

  const rest = clamp(tT1 - t, 0, 3); c.TX.n.textContent = String(Math.max(1, Math.ceil(rest - 1e-6)));
  c.TX.bar.style.transform = `scaleX(${(rest / 3).toFixed(4)})`;

  let fk = 0, ff = FLUTEN[0]; for (const f of FLUTEN) { const k = (t - (f[0] - 0.2)) / 0.4; if (k > 0 && k < 1) { fk = k; ff = f; } }
  c.fl(fk, ff[1], ff[2]);
  c.ov.update(t, null, KAM2D);
}

boot({ DUR, build, frame });
