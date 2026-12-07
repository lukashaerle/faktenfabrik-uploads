// EPISODE (STIL FLACH – Test 07.12.2026): Bremsweg-Rätsel. Tempo 50: trocken rund 14 m, Schnee rund 4× (≈ 56 m), Eis mehr als 7× (≈ 100 m).
// Quellen: KÜS (H.-G. Marmit, 28.11.2012: Schnee „rund viermal“, Eis „mehr als siebenmal“, aus Tempo 50 „rund 14 Meter“);
//          ADAC (bei rutschiger Straße doppelter Abstand). Richtwerte – abhängig von Reifen und Fahrzeug.
// Welt: 8 Einheiten = 1 m. U = 112 Einheiten = 14 m = Bremsweg trocken (zugleich Länge des Auto-Piktogramms, bewusst nicht maßstäblich).
// Alle Autos fahren gleich schnell an (V) und bremsen gleichmäßig: Weg = d·(1−(1−k)²) – deshalb dauert das Rutschen 1×, 4×, 7,1× so lang.
import { boot } from '../stil3d/core/boot.js';
import { Overlay } from '../stil3d/core/overlay.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { clamp, lerp, pr, sstep, eo3, eio, back, mulberry32 } from '../stil3d/core/util.js';
import { S, F, buehne2d, KAM2D, anker2d, auto, tannen, huegel, berge, flut, schildchen } from '../flach/flach.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);
const V = 471, U = 112, BX = 80;                                  // Anfahrt (Einheiten/s), Einheit, Bremslinie
const YD = 160, YS = 370, YI = 580, BAND = [-160, 36];            // Radlinien der drei Spuren (trocken, Schnee, Eis); Streifen im Vergleichsbild
const STOPS = [BX + U, BX + 2 * U, BX + 4 * U, BX + 6 * U];       // Schilder 1–4: gleich weit, doppelt, viermal, sechsmal

// ---------- Zeitplan (alles aus der Aufnahme)
const tHalt = 3.25;                                               // blaues Auto erreicht die Bremslinie -> Pause („wie weit rutschst du?“)
const tFlutD = absatz(2) - 0.09, tBremsD = wt('Vollbremsung') + 0.12, TD = 2 * U / V;
const tFlutS = absatz(3) - 0.07;
const tOpt = [wt('Gleich'), wt('doppelt'), wt('viermal'), wt('sechsmal')];
const tWeit = wt('weit', 2), tTipp = absatz(4);
const tLos = absatz(5) - 0.45, TS = 2 * 4 * U / V, tStopS = tLos + TS;
const tBrett2 = absatz(6) - 0.07, tVier = wt('viermal', 1);
const tFlutI = absatz(7) - 0.07, TI = 2 * 800 / V, tStopI = wt('hundert'), tBremsI = tStopI - TI, tBrett3 = tStopI - 0.35;
const tFlutE = wt('mindestens') - 0.05, tDoppelt = wt('doppelter');
const tFlutF = absatz(9) - 0.05, tFlutA = absatz(10) - 0.05;
const TICKS = [13.21, 13.62, 14.43, 15.24, 15.9, 16.1, 16.3];     // Kamera fährt an Schild 1–4 vorbei, dann Countdown
const FLUTEN = [[tFlutD, '#f08a4b', F.gelb], [tFlutS, '#2d5d9a', F.gelb], [tFlutI, '#69d2e7', '#ffffff'], [tFlutE, '#2d5d9a', F.gelb], [tFlutF, F.gelb, F.tinte], [tFlutA, '#2d5d9a', F.gelb]];

// Szenen: A Hook (Schnee, bildfüllend) · B trocken · C Schnee-Rätsel (endet im Vergleich trocken/Schnee) · D Eis (endet im Vergleich aller drei)
//         E Abstand (zwei Autos im Schnee) · F Abspann Fabrik. Ab tFlutA läuft wieder A (tau = t − DUR), damit das Ende nahtlos in den Anfang übergeht.
const szene = (t) => (t < tFlutD ? 'A' : t < tFlutS ? 'B' : t < tFlutI ? 'C' : t < tFlutE ? 'D' : t < tFlutF ? 'E' : t < tFlutA ? 'F' : 'A');

// ---------- Autos
const rutsch = (t, t0, d, T) => { const k = clamp((t - t0) / T); return d * (1 - (1 - k) * (1 - k)); };
const rest = (t, t0, T) => clamp(1 - (t - t0) / T);                // Anteil der Geschwindigkeit, der beim Bremsen noch da ist
const nicken = (t, t0, T) => (t < t0 ? 0 : 3.4 * sstep(0, 0.1, t - t0) * (1 - sstep(T - 0.1, T + 0.22, t - t0)));
const bremst = (t, t0, d, T) => (t < t0 ? { x: BX - V * (t0 - t), weg: BX - V * (t0 - t), bremse: 0, nick: 0, v: 0, g: 0 }
  : { x: BX + rutsch(t, t0, d, T), weg: BX, bremse: 1, nick: nicken(t, t0, T), v: rest(t, t0, T), g: 1 });
const weiss = (t) => bremst(t, tBremsD, U, TD);
const rot = (t) => bremst(t, tBremsI, 800, TI);
const vorX = (t) => 2100 + 300 * (t - tFlutE);                    // Szene E: vordere Stoßstange des Vordermanns
const luecke = (t) => lerp(130, 260, eio(pr(t, tDoppelt, 0.5)));
function blau(t, tau, sz) {
  if (sz === 'E') { const x = vorX(t) - U - luecke(t); return { x, weg: x + 2 * (luecke(t) - 130), bremse: 0, nick: 0, v: 0, g: 0 }; }
  if (sz === 'A') return tau < tHalt ? { x: BX - V * (tHalt - tau), weg: BX - V * (tHalt - tau), bremse: sstep(tHalt - 0.3, tHalt - 0.08, tau), nick: 0, v: 0, g: 0 } : { x: BX, weg: BX, bremse: 1, nick: 0, v: 0, g: 0 };
  if (sz === 'B' || t < tLos) return { x: BX, weg: BX, bremse: 1, nick: 0, v: 0, g: 0 };
  return { x: BX + rutsch(t, tLos, 4 * U, TS), weg: BX, bremse: 1, nick: nicken(t, tLos, TS), v: rest(t, tLos, TS), g: 1 };
}

// ---------- Kamera: Weltpunkt (fx, fy) liegt am Bildschirmpunkt (sx, sy), Zoom z
const mix = (a, b, k) => (k <= 0 ? a : k >= 1 ? b : { fx: lerp(a.fx, b.fx, k), fy: lerp(a.fy, b.fy, k), sx: lerp(a.sx, b.sx, k), sy: lerp(a.sy, b.sy, k), z: Math.exp(lerp(Math.log(a.z), Math.log(b.z), k)) });
const W1 = { fx: 400, fy: YS, sx: 506, sy: 1200, z: 1.045 };      // Totale Schnee: Auto an der Linie + alle vier Schilder
const opt = (i) => ({ fx: STOPS[i] - 50, fy: YS, sx: 540, sy: 1180, z: 2.1 });
const BRETT2 = { fx: BX, fy: 203, sx: 90, sy: 950, z: 1.25 }, BRETT3 = { fx: 500, fy: 308, sx: 540, sy: 950, z: 1 };
function kamera(t, sz, tau) {
  if (sz === 'A') return mix({ fx: blau(t, tau, 'A').x, fy: YS, sx: 700, sy: 1180, z: lerp(3.1, 2.5, sstep(-1.3, 2.1, tau)) }, W1, sstep(2.15, 3.2, tau));
  if (sz === 'B') { let c = { fx: weiss(t).x, fy: YD, sx: 660, sy: 1180, z: 2.3 };
    c = mix(c, { fx: 150, fy: YD, sx: 540, sy: 1180, z: 2.0 }, sstep(4.9, 5.6, t));
    return mix(c, { fx: 136, fy: YD, sx: 470, sy: 1180, z: 2.5 }, sstep(6.3, 7.1, t)); }
  if (sz === 'C') { let c = W1;
    for (let i = 0; i < 4; i++) c = mix(c, opt(i), sstep(tOpt[i] - 0.06, tOpt[i] + 0.3, t));
    c = mix(c, W1, sstep(tWeit - 0.02, tWeit + 0.52, t));
    c = mix(c, { fx: lerp(140, 760, pr(t, 13.0, 2.25)), fy: YS, sx: 540, sy: 1180, z: 1.7 }, sstep(12.85, 13.25, t));
    c = mix(c, { fx: blau(t, tau, 'C').x, fy: YS, sx: lerp(620, 420, sstep(tLos + 0.15, tStopS, t)), sy: 1180, z: 2.0 }, sstep(15.3, 15.85, t));
    c = mix(c, BRETT2, sstep(tBrett2, tBrett2 + 0.6, t));
    return mix(c, { fx: BX, fy: 203, sx: 64, sy: 950, z: 1.36 }, sstep(21.15, 21.8, t)); }
  if (sz === 'D') return mix({ fx: rot(t).x, fy: YI, sx: lerp(560, 430, sstep(tBremsI, 25.0, t)), sy: 1180, z: lerp(2.0, 1.6, sstep(24.5, 25.1, t)) }, BRETT3, sstep(tBrett3, tBrett3 + 0.6, t));
  if (sz === 'E') return { fx: vorX(t) - 242, fy: YS, sx: 540, sy: 1180, z: 1.5 };
  return W1;
}
// Aufsummierte Kamerafahrt in Bildpunkten (für den Schneefall: er zieht bei Fahrt quer durchs Bild). Über tau gerechnet -> am Ende gleich wie am Anfang.
const FAHRT = (() => { const dt = 1 / 120, n = Math.ceil((tFlutA + 1.4) / dt) + 2, a = new Float64Array(n); let acc = 0, vor = null, vsz = null;
  for (let i = 0; i < n; i++) { const u = -1.4 + i * dt, t = u < 0 ? u + DUR : u, sz = szene(t), c = kamera(t, sz, u), fx = c.fx + (540 - c.sx) / c.z;
    if (vor !== null && sz === vsz) acc += (fx - vor) * c.z; a[i] = acc; vor = fx; vsz = sz; }
  return (t) => { const u = t >= tFlutA ? t - DUR : t, x = (u + 1.4) / dt, i = Math.min(n - 2, Math.max(0, Math.floor(x))); return lerp(a[i], a[i + 1], x - i); }; })();

// ---------- Töne
const SOUNDS = [], ton = (t, art, g = 0.6) => SOUNDS.push([+t.toFixed(3), art, g]);
ton(wt('wie') - 0.02, 'whoosh', 0.5); [0, 1, 2, 3].forEach((i) => ton(2.5 + 0.15 * i, 'pop', 0.45)); ton(tHalt, 'hit', 0.5);
ton(tFlutD - 0.12, 'whoosh', 0.6); ton(tBremsD, 'swipe', 0.6); ton(tBremsD + TD, 'thud', 0.4); ton(wt('vierzehn'), 'ding', 0.5);
ton(tFlutS - 0.12, 'whoosh', 0.6); tOpt.forEach((t) => ton(t, 'pop', 0.6)); ton(tWeit, 'whoosh', 0.4); TICKS.forEach((t) => ton(t, 'tick', 0.6));
ton(tLos, 'swipe', 0.6); ton(tLos + 0.25, 'cut', 0.5); ton(tLos + 0.56, 'cut', 0.5); ton(wt('drei'), 'thud', 0.8);
ton(tBrett2 + 0.02, 'whoosh', 0.45); [0, 1, 2, 3].forEach((i) => ton(tVier + 0.13 * i, 'tick', 0.6)); ton(wt('über'), 'pop', 0.5); ton(wt('fünfzig', 1), 'ding', 0.5);
ton(tFlutI - 0.12, 'whoosh', 0.6); ton(tBremsI, 'swipe', 0.6);
for (let k = 1; k <= 7; k++) ton(tBremsI + TI * (1 - Math.sqrt(1 - (k * U) / 800)), 'tick', 0.6);
ton(tStopI, 'ding', 0.55); ton(tBrett3 + 0.02, 'whoosh', 0.4); ton(tStopI + 0.7, 'pop', 0.5); ton(tStopI + 0.82, 'pop', 0.5);
ton(tFlutE - 0.12, 'whoosh', 0.6); ton(tDoppelt, 'swipe', 0.45); ton(wt('Abstand'), 'thud', 0.8);
ton(tFlutF - 0.12, 'whoosh', 0.6); ton(tFlutF + 0.34, 'pop', 0.5); ton(tFlutA - 0.12, 'whoosh', 0.6);
window.__ffSchnitte = [wt('wie'), tFlutD, 4.9, 6.3, tFlutS, ...tOpt.map((t) => t - 0.05), tWeit, 13.0, 15.3, tLos, tBrett2, 21.15, tFlutI, 24.5, tBrett3, tFlutE, tDoppelt, tFlutF, tFlutA];

// ---------- Farben der drei Welten
const PAL = {
  D: { himmel: [[0, '#1b1530'], [0.5, '#4a2a52'], [0.82, '#b9584c'], [1, '#f6a04d']], berge: ['#2a1f3d', '#34264a'], kappe: null, bergH: [80, 150], huegel: ['#3d2c4e', '#49324f'], tanne: '#1f1a2e', tkappe: null,
    wall: '#2f2636', strasse: '#3b3f4b', kante: '#5a5f6d', strich: '#e9e2c8', rand: '#2a2433', vorn: '#120f1c', spur: '#14151b', balken: '#f5f2e9', gischt: '#d3d7de' },
  S: { himmel: [[0, '#081226'], [0.55, '#10254a'], [1, '#2a4f85']], berge: ['#1c335c', '#25406f'], kappe: '#b9cfe8', bergH: [140, 260], huegel: ['#5d7fad', '#7f9fca'], tanne: '#12303f', tkappe: '#dbe7f3',
    wall: '#cfdcec', strasse: '#e9f0f8', kante: '#ffffff', strich: '#b9c8dc', rand: '#f7fbff', vorn: '#0b1730', spur: '#aebfd6', balken: '#3b7be0', gischt: '#ffffff' },
  I: { himmel: [[0, '#041a22'], [0.55, '#0b3a44'], [1, '#1f6f78']], berge: ['#0f3340', '#164552'], kappe: '#a8e3ee', bergH: [130, 240], huegel: ['#4f9fb0', '#74c2d2'], tanne: '#0c2a33', tkappe: '#e6fbff',
    wall: '#bfe9f2', strasse: '#c9f1f8', kante: '#ffffff', strich: '#9fdbe8', rand: '#eafaff', vorn: '#052029', spur: '#ffffff', balken: '#ff4b33', gischt: '#eaffff' },
};

const CSS = `
.tipp .l { font: 600 30px/34px "FF Plex Mono"; letter-spacing: 5px; color: rgba(245,242,233,.88); text-shadow: 0 2px 10px rgba(0,0,0,.6); }
.tipp .row { margin-top: 16px; display: flex; justify-content: center; gap: 26px; }
.tipp .k b { display: block; width: 150px; height: 128px; border-radius: 22px; background: var(--yel); color: var(--ink); font: 900 100px/128px "FF Inter Display"; box-shadow: 0 8px 0 rgba(0,0,0,.35); }
.tipp .k span { display: block; margin-top: 16px; font: 600 28px/30px "FF Plex Mono"; letter-spacing: 2px; color: var(--paper); text-shadow: 0 2px 10px rgba(0,0,0,.6); }
.tipp .bar { margin-top: 18px; }
.ro .v.m { font-size: 112px; line-height: 126px; }
.ro .l, .ro .z { text-shadow: 0 2px 10px rgba(0,0,0,.6); }
`;

// ---------- Bausteine
const puls = (t, t0, d = 0.35) => (t < t0 || t > t0 + d ? 0 : Math.sin((Math.PI * (t - t0)) / d));
const mod = (a, n) => ((a % n) + n) % n;
function pfosten(p, x) { const g = S('g', { transform: `translate(${x},0)` }, p); S('rect', { x: -2.2, y: -47, width: 4.4, height: 27, rx: 1, fill: '#eef2f6' }, g); S('rect', { x: -2.2, y: -43, width: 4.4, height: 6, fill: '#15171c' }, g); S('rect', { x: -1.2, y: -41.5, width: 2.4, height: 3, fill: '#ffb22e' }, g); }
function wimpel(p, x, farbe) { const g = S('g', { transform: `translate(${x},0)` }, p); S('rect', { x: -1.3, y: -112, width: 2.6, height: 92, fill: '#d9dee6' }, g); S('path', { d: 'M 1.3 -112 L 34 -101 L 1.3 -90 Z', fill: farbe }, g); }

function spur(welt, defs, id, Y, P, seed, ohne = []) {
  const clip = S('clipPath', { id: 'kl-' + id, clipPathUnits: 'userSpaceOnUse' }, defs), cr = S('rect', { x: -9000, width: 18000, y: BAND[0], height: BAND[1] - BAND[0] }, clip);
  const g = S('g', { transform: `translate(0,${Y})`, 'clip-path': `url(#kl-${id})` }, welt);
  const gr = S('linearGradient', { id: 'hi-' + id, gradientUnits: 'userSpaceOnUse', x1: 0, y1: -620, x2: 0, y2: -20 }, defs);
  for (const [o, c] of P.himmel) S('stop', { offset: o, 'stop-color': c }, gr);
  S('rect', { x: -9000, y: -1500, width: 18000, height: 1490, fill: `url(#hi-${id})` }, g);
  const deko = S('g', {}, g), fern = S('g', {}, g), mitte = S('g', {}, g), nah = S('g', {}, g);
  berge(fern, { x0: -1900, x1: 2100, y: -22, seed: seed + 1, farben: P.berge, kappe: P.kappe, hoehe: P.bergH });
  huegel(mitte, { x0: -2100, x1: 2400, y: -20, seed: seed + 2, farbe: P.huegel[0], hoehe: [44, 76] });
  huegel(mitte, { x0: -2000, x1: 2400, y: -20, seed: seed + 3, farbe: P.huegel[1], hoehe: [22, 44], breite: [140, 280] });
  tannen(nah, { x0: -2600, x1: 3200, y: -22, seed: seed + 4, farbe: P.tanne, kappe: P.tkappe, abstand: [26, 120], hoehe: [30, 82] });
  const boden = S('g', {}, g);
  S('rect', { x: -9000, y: -31, width: 18000, height: 12, fill: P.wall }, boden);
  S('rect', { x: -9000, y: -22, width: 18000, height: 40, fill: P.strasse }, boden);
  S('rect', { x: -9000, y: -22, width: 18000, height: 2.5, fill: P.kante }, boden);
  const pm = S('pattern', { id: 'ms-' + id, width: 64, height: 8, patternUnits: 'userSpaceOnUse' }, defs); S('rect', { x: 0, y: 5, width: 30, height: 3, fill: P.strich }, pm);
  S('rect', { x: -9000, y: 5, width: 18000, height: 3, fill: `url(#ms-${id})` }, boden);
  S('rect', { x: -9000, y: 18, width: 18000, height: 19, fill: P.rand }, boden);
  const dinge = S('g', {}, g);
  for (let k = -28; k <= 34; k++) if (k !== 0 && !ohne.includes(k)) pfosten(dinge, BX + U * k);
  S('rect', { x: BX - 2, y: -22, width: 4, height: 40, fill: F.rot }, dinge); wimpel(dinge, BX, F.rot);
  const spuren = S('g', {}, g), autos = S('g', {}, g), vorn = S('g', {}, g);
  S('rect', { x: -9000, y: 36, width: 18000, height: 1500, fill: P.vorn }, vorn);
  const rnd = mulberry32(seed + 9);
  for (let i = 0; i < 150; i++) { const x = -3900 + rnd() * 8800, y = 50 + rnd() * rnd() * 520, w = 14 + rnd() * 46; S('rect', { x: x.toFixed(1), y: y.toFixed(1), width: w.toFixed(1), height: (2 + rnd() * 2.5).toFixed(1), rx: 1.5, fill: '#ffffff', opacity: (0.05 + rnd() * 0.11).toFixed(3) }, vorn); }
  // Bremsspur, Balken in Einheiten (je 14 m), Gischt
  const sp = S('rect', { x: BX - 100, y: -2.5, width: 0, height: 5, rx: 2, fill: P.spur, opacity: 0.75 }, spuren);
  const seg = []; for (let i = 0; i < 8; i++) seg.push(S('rect', { x: BX + U * i + 3, y: 21, width: 0, height: 13, rx: 4, fill: P.balken }, spuren));
  const gi = S('g', {}, autos), GP = []; for (let i = 0; i < 12; i++) GP.push(S('circle', { fill: P.gischt }, gi));
  const L = { id, Y, P, g, cr, deko, fern, mitte, nah, dinge, spuren, autos, vorn };
  // xf = Stoßstange vorn; st = Stärke der Gischt 0..1; rauch = true: Qualm hinter den Rädern (trocken) statt Schnee vor den Rädern
  L.fahrt = (xf, aktiv, st, t, hell = () => 0, rauch = false) => {
    sp.setAttribute('width', (aktiv ? Math.max(0, xf - 20 - (BX - 100)) : 0).toFixed(1));
    seg.forEach((r, i) => { const w = aktiv ? clamp(xf - (BX + U * i + 3), 0, U - 6) : 0, h = hell(i); r.setAttribute('width', w.toFixed(1)); r.setAttribute('y', (21 - 3.5 * h).toFixed(2)); r.setAttribute('height', (13 + 7 * h).toFixed(2)); });
    if (st <= 0.02) { gi.style.display = 'none'; return; } gi.style.display = '';
    for (let i = 0; i < 12; i++) { const ph = (t * 2.6 + i / 12 + (i % 3) * 0.11) % 1, rad = i % 2 ? -88 : -24, w = (16 + 30 * st) * ph + (i % 4) * 3;
      GP[i].setAttribute('cx', (xf + rad + (rauch ? -8 - w : 10 + w)).toFixed(1)); GP[i].setAttribute('cy', (-2.5 - Math.sin(ph * Math.PI) * (5 + 9 * st) * (0.5 + (i % 5) / 6) * (rauch ? 1 : 2.6) - (rauch ? ph * 12 : 0)).toFixed(1));
      GP[i].setAttribute('r', (2 + (rauch ? 7 : 4.4) * ph * st + (i % 3) * 0.6).toFixed(2)); GP[i].setAttribute('opacity', ((1 - ph) * (rauch ? 0.6 : 0.9) * st).toFixed(3)); } };
  return L;
}

function schild(p, x, nr) {
  const g = S('g', { transform: `translate(${x},0)` }, p);
  S('rect', { x: -2.5, y: -96, width: 5, height: 76, fill: '#33435e' }, g);
  const kopf = S('g', {}, g), ring = S('circle', { r: 42, fill: 'none', stroke: F.gruen, 'stroke-width': 5 }, kopf);
  const platte = S('rect', { x: -28, y: -28, width: 56, height: 56, rx: 11, fill: F.gelb }, kopf);
  const zahl = S('text', { x: 0, y: 14.5, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 41, fill: F.tinte }, kopf, String(nr));
  const kr = S('g', { stroke: F.rot, 'stroke-width': 8, 'stroke-linecap': 'round' }, kopf), k1 = S('line', {}, kr), k2 = S('line', {}, kr);
  const L = (l, x1, y1, x2, y2, o) => { l.setAttribute('x1', x1); l.setAttribute('y1', y1); l.setAttribute('x2', x2.toFixed(1)); l.setAttribute('y2', y2.toFixed(1)); l.setAttribute('opacity', o); };
  return ({ da = 1, p = 0, falsch = 0, richtig = 0 }) => {
    if (da <= 0.001) { g.style.display = 'none'; return; } g.style.display = '';
    kopf.setAttribute('transform', `translate(0,-122) scale(${(da * (1 + 0.2 * p + 0.14 * richtig)).toFixed(4)})`);
    platte.setAttribute('fill', richtig > 0.4 ? F.gruen : falsch > 0.4 ? '#6a7386' : F.gelb); zahl.setAttribute('fill', falsch > 0.4 ? '#2b3140' : F.tinte);
    const a = clamp(falsch * 2), b = clamp(falsch * 2 - 1);
    L(k1, -21, -21, -21 + 42 * a, -21 + 42 * a, a > 0 ? 1 : 0); L(k2, 21, -21, 21 - 42 * b, -21 + 42 * b, b > 0 ? 1 : 0);
    ring.setAttribute('opacity', (richtig * 0.95).toFixed(3)); ring.setAttribute('r', (36 + 8 * richtig).toFixed(1)); };
}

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
  const kg = S('g', {}, g), KI = []; for (let i = 0; i < 6; i++) { const k = S('g', {}, kg); S('rect', { x: -46, y: -92, width: 92, height: 92, rx: 16, fill: F.gelb }, k); S('rect', { x: -46, y: -22, width: 92, height: 22, rx: 0, fill: '#000', opacity: 0.12 }, k);
    S('text', { x: 0, y: -24, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 66, fill: F.tinte }, k, '!'); KI.push(k); }
  S('rect', { x: -30, y: 1150, width: 1140, height: 30, rx: 15, fill: '#07162e' }, g);
  const RO = []; for (let i = 0; i < 13; i++) { const r = S('g', {}, g); S('circle', { r: 16, fill: '#0b2247' }, r); S('rect', { x: -1.5, y: -12, width: 3, height: 24, fill: '#2a5ea8' }, r); RO.push(r); }
  return { g, update(t) { const u = t - tFlutF;
    for (let i = 0; i < 12; i++) { const ph = (u * 0.42 + i / 12) % 1, q = i % 2; R[i].setAttribute('cx', ((q ? 799 : 700) + Math.sin(ph * 5 + i) * 18 + ph * 46).toFixed(1)); R[i].setAttribute('cy', ((q ? 800 : 740) - ph * 150).toFixed(1)); R[i].setAttribute('r', (14 + ph * 34).toFixed(1)); R[i].setAttribute('opacity', (Math.min(1, ph * 6) * (1 - ph) * 0.9).toFixed(3)); }
    KI.forEach((k, i) => k.setAttribute('transform', `translate(${(mod(i * 240 + u * 250 + 60, 1440) - 180).toFixed(1)},1150)`));
    RO.forEach((r, i) => r.setAttribute('transform', `translate(${45 + i * 90},1199) rotate(${((u * 250 * 57.3) / 16).toFixed(1)})`)); } };
}

async function build() {
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const { svg, defs } = buehne2d({});
  const welt = S('g', { id: 'welt' }, svg);
  const LD = spur(welt, defs, 'D', YD, PAL.D, 3), LS = spur(welt, defs, 'S', YS, PAL.S, 7, [1, 2, 4, 6]), LI = spur(welt, defs, 'I', YI, PAL.I, 13);

  // Himmel-Schmuck in Bildschirm-Koordinaten (die Gruppe „deko“ wird pro Bild gegen die Kamera zurückgerechnet)
  const sterne = (L, seed) => { const r = mulberry32(seed); for (let i = 0; i < 46; i++) S('circle', { cx: (r() * 1080).toFixed(0), cy: (r() * 900).toFixed(0), r: (0.9 + r() * 1.5).toFixed(1), fill: '#fff', opacity: (0.2 + r() * 0.5).toFixed(2) }, L.deko); };
  sterne(LS, 21); sterne(LI, 22);
  const mond = S('g', {}, LS.deko); S('circle', { r: 92, fill: '#cfe0ff', opacity: 0.07 }, mond); S('circle', { r: 46, fill: '#f3efd9' }, mond); S('circle', { cx: -14, cy: -10, r: 9, fill: '#e2dcc0' }, mond); S('circle', { cx: 12, cy: 14, r: 6, fill: '#e2dcc0' }, mond);
  const sonne = S('g', {}, LD.deko); S('circle', { r: 150, fill: '#ffb45e', opacity: 0.16 }, sonne); S('circle', { r: 96, fill: '#ffc36e', opacity: 0.2 }, sonne); S('circle', { r: 62, fill: '#ffd98a' }, sonne);
  const licht = S('g', {}, LI.deko);
  S('path', { d: 'M -60 250 C 200 140 430 320 650 200 S 980 150 1140 220 L 1140 300 C 900 250 700 320 520 300 S 200 250 -60 330 Z', fill: '#5cf2b8', opacity: 0.17 }, licht);
  S('path', { d: 'M -60 330 C 250 250 500 400 760 300 S 1000 270 1140 320 L 1140 372 C 950 340 760 400 560 380 S 220 320 -60 400 Z', fill: '#7cf0ff', opacity: 0.12 }, licht);

  // trocken: weißes Auto
  const autoW = auto(LD.autos, { farbe: '#f2efe6', schatten: '#c9c4b6', glas: '#8fcdf2' });
  // Schnee: Schilder 1–4, Fragepfeil, Geisterautos (mögliche Endpunkte), blaues Auto, Pause-Zeichen, Szene E (Vordermann + Abstands-Klammer)
  const schilder = STOPS.map((x, i) => schild(LS.dinge, x + 6, i + 1));
  const pfeil = S('g', {}, LS.dinge), pl = S('line', { x1: 98, y1: -66, x2: 98, y2: -66, stroke: F.gelb, 'stroke-width': 4, 'stroke-dasharray': '13 9', 'stroke-linecap': 'round' }, pfeil), pk = S('g', {}, pfeil);
  S('path', { d: 'M -14 -9 L 2 0 L -14 9 Z', fill: F.gelb }, pk); S('circle', { cx: 26, r: 16, fill: F.gelb }, pk); S('text', { x: 26, y: 9.5, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 26, fill: F.tinte }, pk, '?');
  const kl = S('g', {}, LS.dinge), kl1 = S('rect', { y: -92, height: 13, rx: 4, fill: F.gelb }, kl), kl2 = S('rect', { y: -92, height: 13, rx: 4, fill: F.gruen }, kl), kls = [0, 1, 2].map(() => S('rect', { y: -100, width: 3, height: 46, rx: 1.5, fill: '#f5f2e9' }, kl));
  const klt = ['1×', '2×'].map((s, i) => S('text', { y: -102, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 26, fill: i ? F.gruen : F.gelb }, kl, s));
  const geister = STOPS.map(() => auto(LS.autos, { licht: false }));
  const autoV = auto(LS.autos, { farbe: '#aab4c0', schatten: '#7f8a98', glas: '#d8ecff', licht: false });
  const autoB = auto(LS.autos, {});
  const pz = S('g', {}, LS.autos); S('circle', { r: 17, fill: '#0b0d11', opacity: 0.9 }, pz); S('circle', { r: 17, fill: 'none', stroke: F.gelb, 'stroke-width': 2.5 }, pz);
  const pzP = S('g', {}, pz); S('rect', { x: -6.5, y: -8, width: 4.6, height: 16, rx: 1, fill: '#fff' }, pzP); S('rect', { x: 1.9, y: -8, width: 4.6, height: 16, rx: 1, fill: '#fff' }, pzP);
  const pzL = S('path', { d: 'M -5 -8.5 L 8.5 0 L -5 8.5 Z', fill: '#fff' }, pz);
  // Eis: Wimpel an den Endpunkten „trocken“ (weiß) und „Schnee“ (blau), Glanzstreifen, rotes Auto
  wimpel(LI.dinge, BX + U, '#f5f2e9'); wimpel(LI.dinge, BX + 4 * U, '#3b7be0');
  for (let i = 0; i < 26; i++) { const r = mulberry32(90 + i)(); S('rect', { x: (-900 + i * 86 + r * 40).toFixed(1), y: [-15, -9, 10, 14][i % 4], width: (24 + r * 46).toFixed(1), height: 1.6, rx: 0.8, fill: '#ffffff', opacity: 0.8 }, LI.dinge); }
  const autoR = auto(LI.autos, { farbe: '#ff4b33', schatten: '#c5361f', glas: '#ffe9df' });

  // Schneefall (Bildschirm-Ebene, auf die Schnee-Spur zugeschnitten)
  const sc = S('clipPath', { id: 'kl-schnee', clipPathUnits: 'userSpaceOnUse' }, defs), scr = S('rect', { x: 0, width: 1080, y: 0, height: 1920 }, sc);
  const sg = S('g', { 'clip-path': 'url(#kl-schnee)' }, svg), FL = [], rs = mulberry32(55);
  for (let i = 0; i < 120; i++) { const d = 0.35 + 0.65 * rs(); FL.push({ c: S('circle', { r: (1.4 + 3.4 * d * rs()).toFixed(1), fill: '#fff', opacity: (0.3 + 0.6 * rs()).toFixed(2) }, sg), bx: rs() * 1280, by: rs() * 2000, d, vy: ((3 + Math.floor(rs() * 5)) * 2000) / DUR, wx: ((1 + Math.floor(rs() * 2)) * 1280) / DUR, ph: rs() * 6.3 }); }

  // Vergleichsbild: Namen der Spuren + gemeinsame Startlinie
  const ui = S('g', {}, svg), startl = S('line', { stroke: F.gelb, 'stroke-width': 3, 'stroke-dasharray': '10 9', opacity: 0 }, ui);
  const chips = { D: schildchen(ui, 'TROCKEN', { punkt: '#f5f2e9' }), S: schildchen(ui, 'SCHNEE', { punkt: '#3b7be0' }), I: schildchen(ui, 'EIS', { punkt: '#ff4b33' }) };
  const fab = fabrik(svg), fl = flut(svg);

  // ---------- Text (HTML): Kopfzeile, Blöcke, Etiketten, Stempel
  const ov = new Overlay(DATA, { chip: 'mach den test', folge: 10 });
  const kopf = 'TEMPO <span class="y">50</span><br>AUF SCHNEE';
  ov.block({ html: kopf, top: 335, tIn: -1, tOut: 2.05 }); ov.block({ html: kopf, top: 335, tIn: tFlutA + 0.25, tOut: 99 });
  ov.block({ html: 'WIE WEIT<br><span class="y">RUTSCHST DU?</span>', cls: 'hl s', top: 345, tIn: wt('wie'), tOut: tFlutD - 0.1 });
  const bD = ov.block({ cls: 'ro', top: 345, tIn: tFlutD + 0.22, tOut: tFlutS - 0.1, html: '<div class="l">BREMSWEG · TROCKEN</div><div class="v"><span class="n">0</span> m</div><div class="z">TEMPO 50 · VOLLBREMSUNG</div>' });
  ov.block({ cls: 'hl s', top: 350, tIn: tFlutS + 0.2, tOut: tTipp - 0.12, html: 'UND AUF <span class="y">SCHNEE?</span>' });
  const bT = ov.block({ cls: 'tipp', top: 332, tIn: tTipp, tOut: tLos + 0.2, html: '<div class="l">DEIN TIPP IN DIE KOMMENTARE</div><div class="row">' + [['1', 'GLEICH'], ['2', '2×'], ['3', '4×'], ['4', '6×']].map(([a, b]) => `<div class="k"><b>${a}</b><span>${b}</span></div>`).join('') + '</div><div class="bar"><i></i></div>' });
  ov.block({ cls: 'hl s', top: 350, tIn: absatz(5) + 0.05, tOut: wt('Nummer') - 0.08, html: 'DIE <span class="y">LÖSUNG</span> …' });
  ov.stamp({ text: 'NUMMER 3', kind: 'gruen', top: 372, tIn: wt('drei'), tOut: tBrett2 + 0.2 });
  const b4 = ov.block({ cls: 'ro', top: 345, tIn: tVier - 0.04, tOut: tFlutI - 0.12, html: '<div class="l">SCHNEE STATT TROCKEN</div><div class="v m"><span class="y"><span class="n">1</span>×</span> SO WEIT</div><div class="z">ÜBER 50 METER STATT 14</div>' });
  const b7 = ov.block({ cls: 'ro', top: 345, tIn: tFlutI + 0.22, tOut: tFlutE - 0.12, html: '<div class="l">BREMSWEG AUF EIS</div><div class="v"><span class="r n">0,0×</span></div><div class="z">RUND 100 METER</div>' });
  ov.block({ cls: 'hl s', top: 350, tIn: tFlutE + 0.2, tOut: wt('Abstand') - 0.25, html: 'BEI <span class="y">GLÄTTE</span>:' });
  ov.stamp({ text: '2× ABSTAND', kind: 'gruen', top: 372, tIn: wt('Abstand'), tOut: tFlutF - 0.15 });
  ov.block({ top: 335, tIn: tFlutF + 0.2, tOut: tFlutA - 0.1, html: 'MEHR <span class="y">FAKTEN</span>' });
  ov.block({ cls: 'hl xs', top: 478, tIn: tFlutF + 0.34, tOut: tFlutA - 0.1, html: 'FRISCH AUS DER FABRIK' });
  const q = (b, s) => b.el.querySelector(s);
  const T = { dN: q(bD, '.n'), bar: q(bT, '.bar i'), kacheln: [...bT.el.querySelectorAll('.k b')], n4: q(b4, '.n'), z4: q(b4, '.z'), n7: q(b7, '.n'), z7: q(b7, '.z') };

  const AN = {}, an = (n) => (AN[n] = anker2d(-500, -500));
  ov.tag({ html: 'VOLLBREMSUNG', cls: 'red', anchor: an('br1'), off: [175, -85], tIn: tHalt, tOut: tFlutD - 0.14 });
  ov.tag({ html: 'VOLLBREMSUNG', cls: 'red', anchor: an('br2'), off: [-70, -95], tIn: tBremsD, tOut: tBremsD + 0.75 });
  ['GLEICH WEIT', 'DOPPELT SO WEIT', '4× SO WEIT', '6× SO WEIT'].forEach((s, i) => ov.tag({ html: s, cls: 'dark', anchor: an('o' + i), off: [0, -62], tIn: tOpt[i], tOut: (i < 3 ? tOpt[i + 1] : tWeit) - 0.08 }));
  ov.tag({ html: '14 m', cls: 'yel', anchor: an('m14a'), off: [250, -90], tIn: wt('vierzehn'), tOut: tFlutS - 0.14 });
  ov.tag({ html: '14 m', cls: 'yel', anchor: an('m14b'), off: [190, 25], tIn: wt('über'), tOut: tFlutI - 0.16 });
  ov.tag({ html: '56 m', cls: 'yel', anchor: an('m56b'), off: [205, 25], tIn: wt('fünfzig', 1), tOut: tFlutI - 0.16 });
  ov.tag({ html: '100 m', cls: 'yel', anchor: an('m100'), off: [-150, -40], tIn: tStopI, tOut: tFlutE - 0.16 });
  ov.tag({ html: '14 m', cls: 'yel', anchor: an('m14c'), off: [175, 22], tIn: tStopI + 0.7, tOut: tFlutE - 0.16 });
  ov.tag({ html: '56 m', cls: 'yel', anchor: an('m56c'), off: [185, 22], tIn: tStopI + 0.82, tOut: tFlutE - 0.16 });

  return { welt, LD, LS, LI, mond, sonne, licht, autoW, autoB, autoV, autoR, geister, schilder, pfeil, pl, pk, kl, kl1, kl2, kls, klt, pz, pzP, pzL, scr, sg, FL, startl, chips, fab, fl, ov, T, AN, sounds: SOUNDS };
}

// Zustand einer Spur setzen: st = {b: 0 bildfüllend … 1 Streifen, u: 0…1 aufgeklappt} oder null (aus). Liefert die Bildschirm-Kanten des Ausschnitts.
function spurBild(L, st, z, tx, ty, cfx) {
  if (!st) { L.g.style.display = 'none'; return null; }
  L.g.style.display = '';
  let y0 = lerp((-20 - ty) / z - L.Y, BAND[0], st.b), y1 = lerp((1940 - ty) / z - L.Y, BAND[1], st.b);
  if (st.u < 1) { const m = (BAND[0] + BAND[1]) / 2, h = ((BAND[1] - BAND[0]) / 2) * st.u; y0 = m - h; y1 = m + h; }
  L.cr.setAttribute('y', y0.toFixed(2)); L.cr.setAttribute('height', Math.max(0.01, y1 - y0).toFixed(2));
  // Tiefe: ferne Ebenen wandern langsamer mit (p) und wachsen beim Heranfahren weniger (e)
  const tief = (g, p, e) => g.setAttribute('transform', `translate(${cfx.toFixed(2)},-22) scale(${Math.pow(z, -e).toFixed(5)}) translate(${(-cfx * p).toFixed(2)},22)`);
  tief(L.fern, 0.2, 0.5); tief(L.mitte, 0.45, 0.3); tief(L.nah, 0.72, 0.12);
  L.vorn.setAttribute('transform', `translate(${(-0.3 * cfx).toFixed(2)},0)`);
  L.deko.setAttribute('transform', `translate(${(-tx / z).toFixed(3)},${(-ty / z - L.Y).toFixed(3)}) scale(${(1 / z).toFixed(6)})`);
  return [(y0 + L.Y) * z + ty, (y1 + L.Y) * z + ty];
}

function frame(t, c) {
  const sz = szene(t), tau = t >= tFlutA ? t - DUR : t;
  const K = kamera(t, sz, tau), z = K.z, tx = K.sx - K.fx * z, ty = K.sy - K.fy * z, cfx = (540 - tx) / z;
  const P = (L, x, y) => [x * z + tx, (y + L.Y) * z + ty];
  const { LD, LS, LI, T } = c;
  const F0 = sz === 'F';
  c.welt.style.display = F0 ? 'none' : ''; c.fab.g.style.display = F0 ? '' : 'none'; if (F0) c.fab.update(t);
  c.welt.setAttribute('transform', `translate(${tx.toFixed(2)},${ty.toFixed(2)}) scale(${z.toFixed(5)})`);

  // welche Spur ist wie zu sehen
  const Z = { D: null, S: null, I: null };
  if (sz === 'A' || sz === 'E') Z.S = { b: 0, u: 1 };
  if (sz === 'B') Z.D = { b: 0, u: 1 };
  if (sz === 'C') { Z.S = { b: eo3(pr(t, tBrett2, 0.55)), u: 1 }; if (t > tBrett2 + 0.12) Z.D = { b: 1, u: eo3(pr(t, tBrett2 + 0.12, 0.45)) }; }
  if (sz === 'D') { Z.I = { b: eo3(pr(t, tBrett3, 0.55)), u: 1 }; if (t > tBrett3 + 0.1) { Z.D = { b: 1, u: eo3(pr(t, tBrett3 + 0.1, 0.45)) }; Z.S = { b: 1, u: eo3(pr(t, tBrett3 + 0.18, 0.45)) }; } }
  const kD = spurBild(LD, Z.D, z, tx, ty, cfx), kS = spurBild(LS, Z.S, z, tx, ty, cfx), kI = spurBild(LI, Z.I, z, tx, ty, cfx);
  const hor = (L) => (L.Y - 22) * z + ty;

  const w = weiss(t), b = blau(t, tau, sz), r = rot(t);
  if (Z.D) {
    c.sonne.setAttribute('transform', `translate(${(300 - cfx * 0.03).toFixed(1)},${(hor(LD) - 150 * Math.sqrt(z)).toFixed(1)})`);
    c.autoW.set({ x: w.x, weg: w.weg, nick: w.nick, bremse: w.bremse });
    LD.fahrt(w.x, w.g, w.g ? w.v : 0, t, () => 0, true);
  }
  if (Z.S) {
    c.mond.setAttribute('transform', `translate(${(840 - cfx * 0.03).toFixed(1)},760) scale(${Math.pow(z, 0.2).toFixed(3)})`);
    const imC = sz === 'C' || sz === 'D';
    c.schilder.forEach((set, i) => { let p = 0; if (sz === 'C') { p = puls(t, tOpt[i], 0.4); TICKS.forEach((tk, j) => { if (j % 4 === i) p = Math.max(p, puls(t, tk, 0.3)); }); }
      set({ da: sz === 'A' ? (tau < 2.5 + 0.15 * i ? 0 : back(pr(tau, 2.5 + 0.15 * i, 0.3))) : 1, p,
        falsch: !imC ? 0 : i === 0 ? pr(t, tLos + 0.25, 0.3) : i === 1 ? pr(t, tLos + 0.56, 0.3) : i === 3 ? pr(t, tStopS + 0.1, 0.3) : 0, richtig: imC && i === 2 ? pr(t, tStopS, 0.25) : 0 }); });
    const aus = [tLos + 0.2, tLos + 0.5, tStopS - 0.55, tStopS + 0.1];
    c.geister.forEach((g, i) => g.set({ x: STOPS[i], weg: 0, sichtbar: sz === 'C' ? 0.4 * pr(t, tOpt[i], 0.14) * (1 - pr(t, aus[i], 0.22)) : 0 }));
    // Fragepfeil: wächst im Hook, steht zu Beginn des Rätsels noch
    const pa = sz === 'A' ? eo3(pr(tau, tHalt, 0.36)) : sz === 'C' ? 1 - pr(t, tOpt[0] - 0.12, 0.15) : 0, px = sz === 'A' ? lerp(98, 770, pa) : 770;
    if (pa <= 0.01) c.pfeil.style.display = 'none'; else { c.pfeil.style.display = ''; c.pfeil.setAttribute('opacity', sz === 'A' ? 1 : pa.toFixed(3)); c.pl.setAttribute('x2', px.toFixed(1)); c.pk.setAttribute('transform', `translate(${px.toFixed(1)},-66)`); }
    c.autoB.set({ x: b.x, weg: b.weg, nick: b.nick, bremse: b.bremse });
    const faehrt = (sz === 'A' && tau < tHalt - 0.05) || sz === 'E';
    LS.fahrt(b.x, imC && t >= tLos ? 1 : 0, b.g ? b.v : faehrt ? 0.55 : 0, t, (i) => puls(t, tVier + 0.13 * i, 0.3), faehrt);
    // Pause-Zeichen über dem wartenden Auto, beim Start kurz „weiter“
    const pzA = sz === 'A' ? (tau < tHalt ? 0 : back(pr(tau, tHalt, 0.25))) : sz === 'C' ? 1 - pr(t, tLos + 0.2, 0.15) : 0;
    if (pzA <= 0.01) c.pz.style.display = 'none'; else { c.pz.style.display = ''; c.pz.setAttribute('transform', `translate(${(b.x - 56).toFixed(1)},-82) scale(${(pzA * (1 + 0.25 * puls(t, tLos, 0.2))).toFixed(3)})`); const los = sz === 'C' && t >= tLos; c.pzP.style.display = los ? 'none' : ''; c.pzL.style.display = los ? '' : 'none'; }
    // Szene E: Vordermann und Abstands-Klammer
    if (sz === 'E') { const vx = vorX(t), h = vx - U, lu = luecke(t), k2 = pr(t, tDoppelt, 0.5);
      c.autoV.set({ x: vx, weg: vx }); c.kl.style.display = '';
      c.kl1.setAttribute('x', (h - 130 + 3).toFixed(1)); c.kl1.setAttribute('width', 124); c.kl2.setAttribute('x', (h - lu + 3).toFixed(1)); c.kl2.setAttribute('width', Math.max(0, lu - 130 - 6).toFixed(1));
      [h, h - 130, h - lu].forEach((x, i) => c.kls[i].setAttribute('x', (x - 1.5).toFixed(1))); c.kls[2].setAttribute('opacity', k2 > 0.05 ? 1 : 0);
      c.klt[0].setAttribute('x', (h - 65).toFixed(1)); c.klt[1].setAttribute('x', (h - 130 - (lu - 130) / 2).toFixed(1)); c.klt[1].setAttribute('opacity', eo3(pr(t, tDoppelt + 0.3, 0.2)).toFixed(3));
    } else { c.autoV.set({ sichtbar: 0 }); c.kl.style.display = 'none'; }
  }
  if (Z.I) {
    c.licht.setAttribute('transform', `translate(0,${(hor(LI) - 720 + 10 * Math.sin(t * 0.9)).toFixed(1)})`);
    c.autoR.set({ x: r.x, weg: r.weg, nick: r.nick, bremse: r.bremse });
    LI.fahrt(r.x, r.g, r.g ? r.v : 0, t);
  }

  // Schneefall
  if (kS && !F0) { c.sg.style.display = ''; const a = clamp(kS[0], 0, 1920), e = clamp(kS[1], 0, 1920); c.scr.setAttribute('y', a.toFixed(1)); c.scr.setAttribute('height', Math.max(0.01, e - a).toFixed(1));
    const fa = FAHRT(t); for (const f of c.FL) { f.c.setAttribute('cx', (mod(f.bx - fa * f.d * 0.7 - f.wx * t + 14 * Math.sin(t * 1.1 + f.ph), 1280) - 100).toFixed(1)); f.c.setAttribute('cy', (mod(f.by + f.vy * t, 2000) - 40).toFixed(1)); }
  } else c.sg.style.display = 'none';

  // Vergleichsbild: Namen + Startlinie
  let brett = 0, oben = 1e9, unten = -1e9;
  for (const [id, k] of [['D', kD], ['S', kS], ['I', kI]]) { const s = Z[id], a = s && k ? clamp((s.b - 0.6) * 2.5) * clamp((s.u - 0.6) * 2.5) : 0, ch = c.chips[id];
    if (a <= 0.01) ch.g.style.display = 'none'; else { ch.g.style.display = ''; ch.g.setAttribute('opacity', a.toFixed(3)); ch.g.setAttribute('transform', `translate(56,${(k[0] + 12).toFixed(1)})`); brett = Math.max(brett, a); oben = Math.min(oben, k[0]); unten = Math.max(unten, k[1]); } }
  if (brett > 0.01) { const x = BX * z + tx; c.startl.setAttribute('x1', x.toFixed(1)); c.startl.setAttribute('x2', x.toFixed(1)); c.startl.setAttribute('y1', (oben - 14).toFixed(1)); c.startl.setAttribute('y2', (unten + 14).toFixed(1)); c.startl.setAttribute('opacity', (0.85 * brett).toFixed(3)); } else c.startl.setAttribute('opacity', 0);

  // Farbflut
  let fk = 0, ff = FLUTEN[0]; for (const f of FLUTEN) { const k = (t - (f[0] - 0.2)) / 0.4; if (k > 0 && k < 1) { fk = k; ff = f; } }
  c.fl(fk, ff[1], ff[2]);

  // Zahlen und Anzeigen im Text
  T.dN.textContent = String(Math.round(((w.x - BX) / 8) * (w.g ? 1 : 0)));
  T.bar.style.transform = `scaleX(${(1 - pr(t, tTipp, tLos - tTipp)).toFixed(4)})`;
  T.kacheln.forEach((k, i) => { let p = 0; TICKS.forEach((tk, j) => { if (j % 4 === i) p = Math.max(p, puls(t, tk, 0.3)); }); k.style.transform = `scale(${(1 + 0.09 * p).toFixed(4)})`; });
  T.n4.textContent = String(1 + clamp(Math.floor((t - tVier) / 0.13), 0, 3)); T.z4.style.opacity = eo3(pr(t, wt('über'), 0.15)).toFixed(3);
  T.n7.textContent = (r.g ? (r.x - BX) / U : 0).toFixed(1).replace('.', ',') + '×'; T.z7.style.opacity = eo3(pr(t, wt('rund', 2), 0.15)).toFixed(3);

  // Anker der Etiketten
  const A = c.AN, set = (n, L, x, y) => { const p = P(L, x, y); A[n].x = p[0]; A[n].y = p[1]; };
  set('br1', LS, BX, -112); set('br2', LD, BX, -112); STOPS.forEach((x, i) => set('o' + i, LS, x + 6, -150));
  set('m14a', LD, w.x - 56, -50); set('m14b', LD, w.x - 56, -50); set('m14c', LD, w.x - 56, -50);
  set('m56b', LS, b.x - 56, -50); set('m56c', LS, b.x - 56, -50); set('m100', LI, r.x - 56, -50);
  c.ov.update(t, null, KAM2D);
}

boot({ DUR, build, frame });
