// EPISODE (STIL FLACH) – Kleingedruckt #13: Gehweg nicht geräumt – in Hamburg bis zu 50.000 € Bußgeld.
// Fakten: § 72 Abs. 1 Nr. 6, Abs. 2 Hamburgisches Wegegesetz – Ordnungswidrigkeit, Geldbuße bis zu 50.000 € (Höchstrahmen).
//         test.de (Stiftung Warentest, Winterdienst): Gehwege werktags meist ab 7 Uhr begehbar (sonn-/feiertags ab 9), Räumen erst
//         um 7 zu beginnen reicht nicht; bei Stürzen haften in der Regel die Eigentümer (Schadensersatz); Mieter nur, wenn Mietvertrag
//         oder Hausordnung als Vertragsbestandteil es regelt – ein Aushang im Hausflur genügt nicht.
// PLAN (ein Absatz = eine Handlung, Bewegung startet auf dem Wort):
//  1 Hook      – Blaue Morgenstunde, Hausfront, Gehweg unter Schnee, Schneefall. „geräumt?“: Zoom auf den verschneiten Gehweg, rotes
//                Warnlicht pulsiert. „50.000“: Blitz, Geldscheine wirbeln hoch (Wow-Moment 1), Anzeige „BIS ZU 50.000 €“.
//  2 Hamburg   – Hafen-Silhouette mit Kränen im Schnee, Münzstapel wachsen ab „Bußgeldrahmen“, Zähler 0 → 50.000 €; Obergrenze
//                gestrichelt; „Wegegesetz“: Gesetzbuch fällt ins Bild (Zoom).
//  3 Uhr       – große Wanduhr, „läuft“: Zeiger rasen; „sieben“: stehen auf 7:00, Ring + Ding.
//  4 Schaufel  – Seitenansicht Gehweg, Schaufel schiebt ab „anfangen“ eine Bahn frei, Schneegischt (Wow-Moment 2); „sicher“: Streugut
//                glitzert, Uhr zeigt 7:00, grüner Haken.
//  5 Sturz     – Fußgänger auf Glatteis, „Rutscht“: rutscht weg (Beine hoch, Schneewolke); „Eigentümer“: Haus mit Schlüssel ploppt auf;
//                Stempel SCHADENSERSATZ.
//  6 Vertrag   – Mietvertrag auf dem Tisch, „Mietvertrag“: Zoom, Klausel mit Schaufel-Symbol gelb markiert; „dran“: Pfeil.
//  7 Trick     – Hausflur, Pinnwand mit Zettel (Schneeflocke), Zettel flattert; „nicht“: rotes Kreuz über den Zettel.
//  8 Bitte     – Marken-Blau: Kacheln 1 MIETER / 2 VERMIETER, Schaufel + Haus.
//  9 Abspann   – gezeichnete Fabrik, „Mehr Fakten frisch aus der Fabrik.“
// 10 Loop      – zurück ins Startbild (Szene A mit tau = t − DUR).
import { boot } from '../stil3d/core/boot.js';
import { Overlay } from '../stil3d/core/overlay.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { clamp, lerp, pr, sstep, eo3, eio, back, mulberry32 } from '../stil3d/core/util.js';
import { S, F, buehne2d, KAM2D, anker2d, flut } from '../flach/flach.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);

// ---------- Zeitplan
const tB = absatz(2) - 0.06, tC = absatz(3) - 0.06, tD = absatz(4) - 0.06, tE = absatz(5) - 0.06, tF = absatz(6) - 0.06;
const tG = absatz(7) - 0.06, tH = absatz(8) - 0.06, tI = absatz(9) - 0.06, tJ = absatz(10) - 0.06;
const tGer = wt('geräumt'), t50 = wt('50');
const tRahmen = wt('Bußgeldrahmen'), tHH = wt('Hamburg'), tWege = wt('Wegegesetz');
const tLaeuft = wt('läuft'), tWerk = wt('Werktags'), tSieben = wt('sieben');
const tAnf = wt('anfangen'), tDann = wt('dann'), tSicher = wt('sicher');
const tRutscht = wt('Rutscht'), tHaftet = wt('haftet'), tEig = wt('Eigentümer'), tSchaden = wt('Schadensersatz');
const tAuf = wt('aufgepasst'), tVertrag = wt('Mietvertrag'), tDran = wt('dran');
const tTrick = wt('Trick'), tZettel = wt('Zettel'), tFlur = wt('Hausflur'), tNicht = wt('nicht', 0, { ab: 26 });
const tWer = wt('Wer', 0, { ab: 28 }), tMieter = wt('Mieter', 1), tVerm = wt('Vermieter'), tFakten = wt('Fakten');
const szene = (t) => (t < tB ? 'A' : t < tC ? 'B' : t < tD ? 'C' : t < tE ? 'D' : t < tF ? 'E' : t < tG ? 'F' : t < tH ? 'G' : t < tI ? 'H' : t < tJ ? 'I' : 'A');
const FLUTEN = [[tB, '#2d5d9a', F.gelb], [tC, '#1f8a8a', '#ffffff'], [tD, '#5b2a86', F.gelb], [tE, '#ff4b33', F.gelb], [tF, '#ff8a1e', F.tinte],
  [tG, '#1f8a8a', F.gelb], [tH, F.marke, F.gelb], [tI, F.gelb, F.tinte], [tJ, '#2d5d9a', F.gelb]];

// ---------- Kamera je Szene: Schlüssel [t, cx, cy, z] – Weltpunkt (cx, cy) liegt bei (540, 950); Übergang 0,45 s
function kam(keys, t) {
  let c = { cx: keys[0][1], cy: keys[0][2], z: keys[0][3] };
  for (let i = 1; i < keys.length; i++) { const [k0, cx, cy, z] = keys[i], k = sstep(k0 - 0.04, k0 + 0.45, t); if (k <= 0) break;
    c = { cx: lerp(c.cx, cx, k), cy: lerp(c.cy, cy, k), z: Math.exp(lerp(Math.log(c.z), Math.log(z), k)) }; }
  return c;
}
const KA = [[0, 540, 980, 1.0], [-1.4, 540, 960, 1.04], [tGer, 520, 1120, 1.5], [t50, 540, 960, 1.0]];
const KB = [[0, 540, 980, 1.0], [tRahmen, 540, 1010, 1.1], [tWege, 600, 1040, 1.3]];
const KC = [[0, 540, 990, 1.0], [tLaeuft, 540, 1000, 1.12], [tWerk, 540, 980, 1.02], [tSieben, 540, 1000, 1.22]];
const KD = [[0, 540, 1000, 1.0], [tAnf, 470, 1060, 1.3], [tDann, 560, 1020, 1.1], [tSicher, 600, 1080, 1.35]];
const KE = [[0, 540, 1000, 1.0], [tRutscht, 470, 1060, 1.3], [tHaftet, 540, 990, 1.02], [tEig, 640, 1000, 1.12]];
const KF = [[0, 540, 1000, 1.0], [tAuf, 540, 1010, 1.06], [tVertrag, 520, 1060, 1.25], [tDran, 570, 1050, 1.12]];
const KG = [[0, 540, 980, 1.0], [tZettel, 540, 1000, 1.18], [tFlur, 520, 960, 1.04], [tNicht, 540, 1000, 1.22]];
const KH = [[0, 540, 1000, 1.0], [tWer, 470, 1000, 1.06], [tVerm, 610, 1000, 1.06]];
const atmen = (c, t) => ({ ...c, z: c.z * (1 + 0.006 * Math.sin(t * 0.8)) });
const setze = (g, c) => g.setAttribute('transform', `translate(${(540 - c.cx * c.z).toFixed(2)},${(950 - c.cy * c.z).toFixed(2)}) scale(${c.z.toFixed(5)})`);
const schirm = (c, x, y) => [(x - c.cx) * c.z + 540, (y - c.cy) * c.z + 950];

// ---------- Töne
const SOUNDS = [], ton = (t, art, g = 0.6) => SOUNDS.push([+t.toFixed(3), art, g]);
ton(tGer, 'whoosh', 0.35); ton(tGer + 0.1, 'tick', 0.4); ton(t50 - 0.05, 'hit', 0.85); ton(t50 + 0.3, 'pop', 0.5);
ton(tB - 0.12, 'whoosh', 0.6); ton(tB + 0.3, 'pop', 0.45); for (let i = 0; i < 9; i++) ton(tRahmen + 0.1 * i, 'tick', 0.5); ton(tRahmen + 1.0, 'ding', 0.5); ton(tWege + 0.25, 'thud', 0.7);
ton(tC - 0.12, 'whoosh', 0.6); ton(tC + 0.3, 'pop', 0.45); for (let i = 0; i < 8; i++) ton(tLaeuft + 0.1 * i, 'tick', 0.45); ton(tWerk, 'pop', 0.5); ton(tSieben + 0.2, 'ding', 0.6);
ton(tD - 0.12, 'whoosh', 0.6); ton(tAnf, 'swipe', 0.55); ton(tAnf + 0.5, 'swipe', 0.45); ton(tDann + 0.1, 'ding', 0.5); ton(tSicher, 'pop', 0.45); ton(tSicher + 0.2, 'pop', 0.4);
ton(tE - 0.12, 'whoosh', 0.6); ton(tRutscht + 0.25, 'swipe', 0.5); ton(tRutscht + 0.7, 'hit', 0.65); ton(tEig, 'pop', 0.55); ton(tSchaden - 0.2, 'whoosh', 0.55); ton(tSchaden, 'thud', 0.85);
ton(tF - 0.12, 'whoosh', 0.6); ton(tAuf, 'pop', 0.5); ton(tVertrag, 'whoosh', 0.35); ton(tVertrag + 0.3, 'swipe', 0.5); ton(tDran, 'pop', 0.55);
ton(tG - 0.12, 'whoosh', 0.6); ton(tTrick, 'pop', 0.5); ton(tZettel, 'pop', 0.45); ton(tNicht, 'swipe', 0.6);
ton(tH - 0.12, 'whoosh', 0.6); ton(tWer, 'pop', 0.6); ton(tMieter, 'pop', 0.6); ton(tVerm, 'pop', 0.6);
ton(tI - 0.12, 'whoosh', 0.6); ton(tI + 0.34, 'pop', 0.5); ton(tJ - 0.12, 'whoosh', 0.6);
window.__ffSchnitte = [tGer, t50, tB, tRahmen, tWege, tC, tLaeuft, tWerk, tSieben, tD, tAnf, tDann, tSicher, tE, tRutscht, tHaftet, tEig,
  tF, tAuf, tVertrag, tDran, tG, tZettel, tFlur, tNicht, tH, tWer, tVerm, tI, tFakten + 0.8, tJ, DUR - 1.4];

const CSS = `
.tipp .l { font: 600 30px/34px "FF Plex Mono"; letter-spacing: 5px; color: rgba(245,242,233,.9); text-shadow: 0 2px 10px rgba(0,0,0,.6); }
.tipp .row { margin-top: 18px; display: flex; justify-content: center; gap: 60px; }
.tipp .k b { display: block; margin: 0 auto; width: 150px; height: 128px; border-radius: 22px; background: var(--yel); color: var(--ink); font: 900 100px/128px "FF Inter Display"; box-shadow: 0 8px 0 rgba(0,0,0,.35); }
.tipp .k span { display: block; margin-top: 16px; font: 600 28px/30px "FF Plex Mono"; letter-spacing: 2px; color: var(--paper); text-shadow: 0 2px 10px rgba(0,0,0,.6); }
.ro .l, .ro .z { text-shadow: 0 2px 10px rgba(0,0,0,.7); }
`;

// ---------- Bausteine
const puls = (t, t0, d = 0.35) => (t < t0 || t > t0 + d ? 0 : Math.sin((Math.PI * (t - t0)) / d));
const mod = (a, n) => ((a % n) + n) % n;
const verlauf = (defs, id, stops, x2 = 0, y2 = 1) => { const g = S('linearGradient', { id, x1: 0, y1: 0, x2, y2 }, defs); for (const [o, c, op = 1] of stops) S('stop', { offset: o, 'stop-color': c, 'stop-opacity': op }, g); return `url(#${id})`; };
const zeig = (e, on) => (e.style.display = on ? '' : 'none');
const tf = (e, x, y, s = 1, r = 0) => e.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})${r ? ` rotate(${r.toFixed(2)})` : ''}${s !== 1 ? ` scale(${Math.max(0.0001, s).toFixed(4)})` : ''}`);
const hinter = (p, defs, id, stops) => { S('rect', { x: -800, y: -400, width: 2700, height: 2800, fill: verlauf(defs, id, stops) }, p); S('rect', { x: -800, y: -400, width: 2700, height: 2800, fill: 'url(#fl-punkte)' }, p); };

// Schneefall (Weltkoordinaten), update(t)
function flocken(p, { n = 90, x0 = -200, y0 = 200, w = 1500, h = 1300, seed = 3, r = [2, 6], op = 0.85 } = {}) {
  const rnd = mulberry32(seed), g = S('g', {}, p), P = [];
  for (let i = 0; i < n; i++) { const rr = lerp(r[0], r[1], rnd()); P.push({ c: S('circle', { r: rr.toFixed(1), fill: '#fff', opacity: ((0.4 + 0.6 * rnd()) * op).toFixed(2) }, g), bx: rnd() * w, by: rnd() * h, v: 40 + 30 * rnd() + rr * 9, d: -10 - 20 * rnd(), ph: rnd() * 6.3 }); }
  return { g, update(t) { for (const q of P) { const x = mod(q.bx + q.d * t + 14 * Math.sin(t * 0.9 + q.ph), w), y = mod(q.by + q.v * t, h); q.c.setAttribute('cx', (x0 + x).toFixed(1)); q.c.setAttribute('cy', (y0 + y).toFixed(1)); } } };
}
// Schneedecke als Hügelband: von x0 bis x1, Unterkante y, Höhe h
function schneeband(p, x0, x1, y, h, seed = 2, farbe = '#eef4fb', schatten = '#c9d7ea') {
  const r = mulberry32(seed); let d = `M ${x0} ${y} L ${x0} ${y - h * 0.7}`;
  for (let x = x0; x < x1; x += 60) d += ` Q ${x + 30} ${(y - h - r() * h * 0.5).toFixed(1)} ${x + 60} ${(y - h * (0.6 + 0.3 * r())).toFixed(1)}`;
  d += ` L ${x1} ${y} Z`;
  S('path', { d, fill: farbe }, p); S('rect', { x: x0, y: y - h * 0.25, width: x1 - x0, height: h * 0.25, fill: schatten, opacity: 0.6 }, p);
}
// Geldschein (Ursprung Mitte)
function schein(p) { const g = S('g', {}, p); S('rect', { x: -48, y: -26, width: 96, height: 52, rx: 5, fill: '#5fbf86' }, g); S('rect', { x: -40, y: -18, width: 80, height: 36, rx: 4, fill: 'none', stroke: '#3c8a5c', 'stroke-width': 3 }, g); S('circle', { r: 11, fill: '#3c8a5c' }, g); return g; }
// Schneeschaufel (Ursprung = Blattunterkante Mitte), Stiel nach links oben
function schaufel(p) {
  const g = S('g', {}, p);
  S('rect', { x: -14, y: -330, width: 16, height: 300, rx: 8, fill: '#c98f4a', transform: 'rotate(-28)' }, g);
  S('rect', { x: -40, y: -340, width: 70, height: 22, rx: 11, fill: '#2a2f3d', transform: 'rotate(-28)' }, g);
  S('path', { d: 'M -70 0 L 70 0 L 60 -95 L -60 -95 Z', fill: F.gelb }, g); S('path', { d: 'M 10 0 L 70 0 L 60 -95 L 8 -95 Z', fill: '#d9a91f' }, g);
  S('rect', { x: -72, y: -8, width: 144, height: 10, rx: 4, fill: '#8a6a12' }, g);
  return g;
}
// Figur von der Seite (ohne Gesicht), Ursprung = Füße. set(x, y, kipp 0..1, schritt)
function figur(p, farbe = '#ff6b4a') {
  const g = S('g', {}, p), k = S('g', {}, g);
  const b1 = S('rect', { x: -12, y: -95, width: 14, height: 95, rx: 7, fill: '#2a2f45' }, k), b2 = S('rect', { x: 4, y: -95, width: 14, height: 95, rx: 7, fill: '#22263a' }, k);
  S('rect', { x: -34, y: -230, width: 68, height: 145, rx: 30, fill: farbe }, k); S('rect', { x: 8, y: -228, width: 26, height: 140, rx: 13, fill: '#000', opacity: 0.12 }, k);
  S('rect', { x: -30, y: -238, width: 62, height: 22, rx: 11, fill: F.gelb }, k);
  S('circle', { cx: 0, cy: -272, r: 34, fill: '#f0c9a6' }, k); S('path', { d: 'M -36 -276 Q -34 -318 4 -314 Q 38 -310 36 -276 Z', fill: '#2a4f9a' }, k); S('circle', { cx: 2, cy: -318, r: 9, fill: '#fff' }, k);
  const arm = S('rect', { x: -9, y: -215, width: 18, height: 100, rx: 9, fill: '#d9573a' }, k);
  return { g, set(x, y, kipp, schritt) {
    tf(g, x, y); k.setAttribute('transform', `rotate(${(-80 * eio(kipp)).toFixed(1)}) translate(0,${(-30 * Math.sin(Math.PI * kipp)).toFixed(1)})`);
    b1.setAttribute('transform', `rotate(${(18 * Math.sin(schritt) + 50 * kipp).toFixed(1)} -5 -95)`); b2.setAttribute('transform', `rotate(${(-18 * Math.sin(schritt) + 70 * kipp).toFixed(1)} 11 -95)`);
    arm.setAttribute('transform', `rotate(${(14 * Math.sin(schritt + 1) - 130 * kipp).toFixed(1)} 0 -210)`); } };
}
// Haus-Symbol (Ursprung Mitte unten)
function haus(p, farbe = '#e8edf5', dach = F.rot) {
  const g = S('g', {}, p);
  S('rect', { x: -120, y: -170, width: 240, height: 170, rx: 8, fill: farbe }, g); S('path', { d: 'M -150 -160 L 0 -290 L 150 -160 Z', fill: dach }, g);
  S('rect', { x: -32, y: -95, width: 64, height: 95, rx: 6, fill: '#3a4258' }, g); S('rect', { x: -95, y: -140, width: 50, height: 46, rx: 5, fill: F.gelb }, g); S('rect', { x: 45, y: -140, width: 50, height: 46, rx: 5, fill: F.gelb }, g);
  return g;
}
function schluessel(p) { const g = S('g', {}, p); S('circle', { r: 34, fill: 'none', stroke: F.gelb, 'stroke-width': 16 }, g); S('rect', { x: 26, y: -8, width: 110, height: 16, rx: 6, fill: F.gelb }, g); S('rect', { x: 100, y: 4, width: 14, height: 30, rx: 4, fill: F.gelb }, g); S('rect', { x: 124, y: 4, width: 12, height: 22, rx: 4, fill: F.gelb }, g); return g; }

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
  const sn = flocken(g, { n: 40, x0: 0, y0: 300, w: 1080, h: 950, seed: 77, r: [2, 4], op: 0.6 });
  return { g, update(t) { const u = t - tI; sn.update(t);
    for (let i = 0; i < 12; i++) { const ph = (u * 0.42 + i / 12) % 1, q = i % 2; R[i].setAttribute('cx', ((q ? 799 : 700) + Math.sin(ph * 5 + i) * 18 + ph * 46).toFixed(1)); R[i].setAttribute('cy', ((q ? 800 : 740) - ph * 150).toFixed(1)); R[i].setAttribute('r', (14 + ph * 34).toFixed(1)); R[i].setAttribute('opacity', (Math.min(1, ph * 6) * (1 - ph) * 0.9).toFixed(3)); }
    KI.forEach((k, i) => k.setAttribute('transform', `translate(${(mod(i * 240 + u * 250 + 60, 1440) - 180).toFixed(1)},1150)`));
    RO.forEach((r, i) => r.setAttribute('transform', `translate(${45 + i * 90},1199) rotate(${((u * 250 * 57.3) / 16).toFixed(1)})`)); } };
}

// Uhr (Ursprung Mitte, Radius R). set(minutenGesamt) – 0 = 12:00
function uhr(p, R = 300, { ring = '#f5f2e9', blatt = '#ffffff', ink = F.tinte, ziffern = true } = {}) {
  const g = S('g', {}, p);
  S('circle', { r: R + 34, fill: '#000', opacity: 0.25, cy: 16 }, g); S('circle', { r: R + 30, fill: ring }, g); S('circle', { r: R, fill: blatt }, g);
  for (let i = 0; i < 60; i++) { const a = (i / 60) * 360, l = (i % 5 ? 0.05 : 0.11) * R, w = (i % 5 ? 0.013 : 0.033) * R;
    S('rect', { x: -w / 2, y: -R + R * 0.05, width: w, height: l, rx: w / 2, fill: ink, transform: `rotate(${a.toFixed(2)})` }, g); }
  if (ziffern) [[12, 0], [3, 90], [6, 180], [9, 270]].forEach(([z, a]) => { const r = R * 0.72, x = Math.sin((a * Math.PI) / 180) * r, y = -Math.cos((a * Math.PI) / 180) * r;
    S('text', { x: x.toFixed(1), y: (y + R * 0.085).toFixed(1), 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': (R * 0.24).toFixed(0), fill: ink }, g, String(z)); });
  const hz = S('rect', { x: -R * 0.037, y: -R * 0.52, width: R * 0.074, height: R * 0.6, rx: R * 0.037, fill: ink }, g);
  const mz = S('rect', { x: -R * 0.023, y: -R * 0.8, width: R * 0.046, height: R * 0.9, rx: R * 0.023, fill: F.rot }, g);
  S('circle', { r: R * 0.067, fill: ink }, g); S('circle', { r: R * 0.027, fill: F.rot }, g);
  return { g, set(min) { mz.setAttribute('transform', `rotate(${((min % 60) * 6).toFixed(2)})`); hz.setAttribute('transform', `rotate(${(((min / 60) % 12) * 30).toFixed(2)})`); } };
}

async function build() {
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const { svg, defs } = buehne2d({});

  // Szene A: Hausfront in der blauen Morgenstunde, verschneiter Gehweg
  const As = S('g', {}, svg);
  hinter(As, defs, 'ah', [[0, '#081430'], [0.55, '#1f3a72'], [1, '#4a5fa6']]);
  { const r = mulberry32(5); for (let x = -500; x < 1700;) { const w = 140 + r() * 140, h = 260 + r() * 240, y = 1180 - h;
      S('rect', { x: x.toFixed(0), y: y.toFixed(0), width: w.toFixed(0), height: h.toFixed(0), fill: '#142650' }, As);
      S('rect', { x: (x - 6).toFixed(0), y: (y - 14).toFixed(0), width: (w + 12).toFixed(0), height: 18, rx: 8, fill: '#dbe6f5' }, As);
      for (let fy = y + 30; fy < 1120; fy += 64) for (let fx = x + 20; fx < x + w - 36; fx += 50) if (r() < 0.35) S('rect', { x: fx.toFixed(0), y: fy.toFixed(0), width: 26, height: 32, rx: 3, fill: '#ffcf6b', opacity: (0.5 + r() * 0.4).toFixed(2) }, As);
      x += w + 16 + r() * 30; } }
  S('rect', { x: 170, y: 640, width: 740, height: 560, fill: '#c4533e' }, As); S('rect', { x: 700, y: 640, width: 210, height: 560, fill: '#a3402f' }, As);
  S('rect', { x: 150, y: 612, width: 780, height: 40, rx: 14, fill: '#eef4fb' }, As);
  for (const [x, y] of [[230, 720], [420, 720], [610, 720], [230, 900], [610, 900]]) { S('rect', { x, y, width: 130, height: 130, rx: 8, fill: '#2a3150' }, As); S('rect', { x: x + 8, y: y + 8, width: 114, height: 114, rx: 5, fill: '#ffd98a', opacity: 0.85 }, As); S('rect', { x: x + 62, y: y + 8, width: 6, height: 114, fill: '#2a3150' }, As); S('rect', { x: x - 6, y: y + 126, width: 142, height: 14, rx: 6, fill: '#eef4fb' }, As); }
  S('rect', { x: 420, y: 920, width: 130, height: 280, rx: 10, fill: '#3a2a22' }, As); S('circle', { cx: 528, cy: 1070, r: 8, fill: F.gelb }, As);
  S('rect', { x: 400, y: 1188, width: 170, height: 18, rx: 4, fill: '#8a93a6' }, As);
  const lat = S('g', {}, As); S('rect', { x: 902, y: 760, width: 14, height: 450, fill: '#1a2238' }, lat); S('path', { d: 'M909 770 Q909 730 860 730 L840 730', stroke: '#1a2238', 'stroke-width': 12, fill: 'none' }, lat);
  S('circle', { cx: 836, cy: 748, r: 120, fill: '#ffd98a', opacity: 0.12 }, lat); S('circle', { cx: 836, cy: 748, r: 50, fill: '#ffd98a', opacity: 0.25 }, lat); S('ellipse', { cx: 836, cy: 742, rx: 34, ry: 14, fill: '#fff1c6' }, lat);
  S('rect', { x: -800, y: 1200, width: 2700, height: 160, fill: '#7d8799' }, As);
  S('rect', { x: -800, y: 1360, width: 2700, height: 24, fill: '#c9d1dc' }, As);
  S('rect', { x: -800, y: 1384, width: 2700, height: 800, fill: '#1c2236' }, As);
  for (let x = -700; x < 1800; x += 220) S('rect', { x, y: 1560, width: 120, height: 16, rx: 6, fill: '#e9edf3', opacity: 0.6 }, As);
  schneeband(As, -800, 1900, 1362, 70, 4);
  const warnA = S('rect', { x: -800, y: 1200, width: 2700, height: 165, fill: F.rot, opacity: 0 }, As);
  const sA = flocken(As, { n: 110, x0: -300, y0: 300, w: 1700, h: 1300, seed: 3 });
  const scheineA = S('g', {}, As), SA = []; { const r = mulberry32(31); for (let i = 0; i < 26; i++) SA.push({ g: schein(scheineA), a: -Math.PI / 2 + (r() - 0.5) * 2.4, v: 700 + 700 * r(), w: (r() - 0.5) * 800 }); }

  // Szene B: Hamburg – Hafen mit Kränen, Münzstapel, Gesetzbuch
  const Bs = S('g', {}, svg);
  hinter(Bs, defs, 'bh', [[0, '#0a1a3a'], [0.6, '#1d3d74'], [1, '#3a6aa8']]);
  { for (const [x, h, f] of [[60, 420, '#0f2a52'], [300, 520, '#12305c'], [620, 470, '#0f2a52'], [880, 560, '#12305c']]) { const g = S('g', { transform: `translate(${x},1180)` }, Bs);
      S('rect', { x: -10, y: -h, width: 20, height: h, fill: f }, g); S('rect', { x: -170, y: -h, width: 300, height: 20, fill: f }, g); S('rect', { x: -170, y: -h + 20, width: 6, height: 140, fill: f }, g); S('path', { d: `M -10 ${-h} L 0 ${-h - 60} L 10 ${-h} Z`, fill: f }, g); S('rect', { x: -176, y: -h + 160, width: 18, height: 14, fill: f }, g); }
    const r = mulberry32(8), CF = ['#c4533e', '#2f7fb0', '#d9a91f', '#3c8a5c', '#7a4ab0'];
    for (let i = 0; i < 26; i++) { const x = -200 + (i % 13) * 112, y = 1180 - 60 - Math.floor(i / 13) * 60; if (r() < 0.25) continue; S('rect', { x, y, width: 108, height: 56, rx: 3, fill: CF[i % 5] }, Bs); S('rect', { x, y: y - 6, width: 108, height: 10, rx: 4, fill: '#eef4fb' }, Bs); } }
  S('rect', { x: -800, y: 1180, width: 2700, height: 900, fill: '#0c2140' }, Bs);
  for (let i = 0; i < 9; i++) S('rect', { x: -800, y: 1200 + i * 34, width: 2700, height: 4, fill: '#3a6aa8', opacity: 0.3 }, Bs);
  const STAPEL = [[230, 0.55], [360, 0.8], [490, 1.0], [620, 0.85], [750, 0.6]].map(([x, f]) => {
    const g = S('g', {}, Bs); S('ellipse', { cx: 0, cy: 6, rx: 58, ry: 14, fill: '#000', opacity: 0.3 }, g);
    const body = S('rect', { x: -50, width: 100, fill: '#e3a923' }, g), lines = S('g', {}, g), top = S('ellipse', { cx: 0, rx: 50, ry: 14, fill: '#ffd34d' }, g), topI = S('ellipse', { cx: 0, rx: 34, ry: 8, fill: '#f0bb2a' }, g);
    g.setAttribute('transform', `translate(${x},1230)`); return { g, body, lines, top, topI, f, n: -1 }; });
  const maxL = S('line', { x1: 140, x2: 860, stroke: F.gelb, 'stroke-width': 7, 'stroke-dasharray': '26 16', 'stroke-linecap': 'round' }, Bs);
  const buch = S('g', {}, Bs); S('rect', { x: -150, y: -200, width: 300, height: 400, rx: 16, fill: '#7a1d2a' }, buch); S('rect', { x: 110, y: -200, width: 40, height: 400, rx: 10, fill: '#5a1220' }, buch);
  S('rect', { x: -150, y: -110, width: 260, height: 60, fill: F.gelb }, buch); S('rect', { x: -110, y: 40, width: 180, height: 16, rx: 8, fill: '#e8c46a', opacity: 0.7 }, buch); S('rect', { x: -110, y: 74, width: 130, height: 16, rx: 8, fill: '#e8c46a', opacity: 0.7 }, buch);
  S('rect', { x: -146, y: 186, width: 292, height: 18, rx: 6, fill: '#f5f2e9' }, buch);
  const sB = flocken(Bs, { n: 70, x0: -300, y0: 300, w: 1700, h: 1100, seed: 13, op: 0.7 });

  // Szene C: große Uhr
  const Cs = S('g', {}, svg);
  hinter(Cs, defs, 'ch', [[0, '#062b2e'], [0.6, '#0e4c50'], [1, '#1f7a78']]);
  const U = uhr(S('g', { transform: 'translate(540,1000)' }, Cs), 300);
  const ringC = S('circle', { cx: 540, cy: 1000, fill: 'none', stroke: F.gelb, 'stroke-width': 12 }, Cs);
  const sC = flocken(Cs, { n: 50, x0: -300, y0: 300, w: 1700, h: 1300, seed: 23, op: 0.45 });

  // Szene D: Seitenansicht Gehweg, Schaufel räumt
  const Ds = S('g', {}, svg);
  hinter(Ds, defs, 'dh', [[0, '#1a0d33'], [0.6, '#3b1f66'], [1, '#5b2a86']]);
  S('rect', { x: -800, y: 760, width: 2700, height: 440, fill: '#2a1a4a' }, Ds);
  for (let x = -600; x < 1800; x += 300) { S('rect', { x, y: 820, width: 150, height: 200, rx: 8, fill: '#1a0d33' }, Ds); S('rect', { x: x + 8, y: 828, width: 134, height: 184, rx: 5, fill: '#ffcf6b', opacity: 0.75 }, Ds); }
  S('rect', { x: -800, y: 1200, width: 2700, height: 160, fill: '#8a93a6' }, Ds);
  for (let x = -800; x < 1900; x += 120) S('rect', { x, y: 1200, width: 4, height: 160, fill: '#6a7386' }, Ds);
  S('rect', { x: -800, y: 1360, width: 2700, height: 30, fill: '#c9d1dc' }, Ds); S('rect', { x: -800, y: 1390, width: 2700, height: 700, fill: '#181c2c' }, Ds);
  const clipD = S('clipPath', { id: 'clipD', clipPathUnits: 'userSpaceOnUse' }, defs), clipR = S('rect', { x: -800, y: 1000, width: 2700, height: 400 }, clipD);
  const schneeD = S('g', { 'clip-path': 'url(#clipD)' }, Ds); schneeband(schneeD, -800, 1900, 1362, 90, 9);
  const hauf = S('ellipse', { cy: 1300, rx: 10, ry: 10, fill: '#eef4fb' }, Ds);
  const gelbS = S('g', {}, Ds), SALZ = []; { const r = mulberry32(51); for (let i = 0; i < 70; i++) SALZ.push({ c: S('circle', { r: (2 + 3 * r()).toFixed(1), fill: i % 3 ? '#ffffff' : F.gelb }, gelbS), x: -100 + r() * 1300, y: 1215 + r() * 130, ph: r() * 6.3, d: r() * 0.5 }); }
  const schD = S('g', {}, Ds); schaufel(schD);
  const gischt = S('g', {}, Ds), GI = []; { const r = mulberry32(61); for (let i = 0; i < 46; i++) GI.push({ c: S('circle', { r: (4 + 8 * r()).toFixed(1), fill: '#ffffff' }, gischt), ph: r(), a: -Math.PI / 2 + 0.2 + r() * 1.1, v: 260 + 300 * r(), life: 0.45 + 0.3 * r() }); }
  const U2g = S('g', {}, Ds), U2 = uhr(U2g, 120, { ziffern: false });
  const haken = S('g', {}, Ds); S('circle', { r: 70, fill: F.gruen }, haken); S('path', { d: 'M -32 2 L -8 28 L 36 -24', fill: 'none', stroke: '#fff', 'stroke-width': 16, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, haken);
  const sD = flocken(Ds, { n: 60, x0: -300, y0: 300, w: 1700, h: 1100, seed: 33, op: 0.6 });

  // Szene E: Glatteis, Sturz, Haus + Schlüssel
  const Es = S('g', {}, svg);
  hinter(Es, defs, 'eh', [[0, '#2a0812'], [0.6, '#5c1424'], [1, '#8a1f2f']]);
  { const r = mulberry32(12); for (let x = -500; x < 1700;) { const w = 160 + r() * 140, h = 300 + r() * 260; S('rect', { x: x.toFixed(0), y: (1200 - h).toFixed(0), width: w.toFixed(0), height: h.toFixed(0), fill: '#3a0c18' }, Es); x += w + 20; } }
  { const lg = S('linearGradient', { id: 'eisG', x1: 0, y1: 0, x2: 1, y2: 0.2 }, defs); [[0, '#ffffff', 0], [0.45, '#ffffff', 0.45], [0.55, '#ffffff', 0], [1, '#ffffff', 0.25]].forEach(([o, c, op]) => S('stop', { offset: o, 'stop-color': c, 'stop-opacity': op }, lg)); }
  S('rect', { x: -800, y: 1200, width: 2700, height: 160, fill: '#9fb4cc' }, Es);
  S('rect', { x: -800, y: 1200, width: 2700, height: 160, fill: 'url(#eisG)' }, Es);
  S('rect', { x: -800, y: 1360, width: 2700, height: 30, fill: '#c9d1dc' }, Es); S('rect', { x: -800, y: 1390, width: 2700, height: 700, fill: '#1c1218' }, Es);
  const hausE = S('g', {}, Es); haus(hausE); const keyE = S('g', {}, Es); schluessel(keyE);
  const FG = figur(Es);
  const wolke = S('g', {}, Es), WO = []; { const r = mulberry32(71); for (let i = 0; i < 22; i++) WO.push({ c: S('circle', { fill: '#ffffff' }, wolke), a: Math.PI + r() * Math.PI, v: 120 + 200 * r(), r: 14 + 22 * r() }); }
  const sterne = S('g', {}, Es), STE = []; for (let i = 0; i < 4; i++) { let d = ''; for (let j = 0; j < 10; j++) { const a = (j * Math.PI) / 5 - Math.PI / 2, rr = j % 2 ? 9 : 22; d += (j ? 'L' : 'M') + (Math.cos(a) * rr).toFixed(1) + ' ' + (Math.sin(a) * rr).toFixed(1); } STE.push(S('path', { d: d + 'Z', fill: F.gelb }, sterne)); }
  const sE = flocken(Es, { n: 50, x0: -300, y0: 300, w: 1700, h: 1100, seed: 43, op: 0.55 });

  // Szene F: Mietvertrag auf dem Tisch
  const Fs = S('g', {}, svg);
  hinter(Fs, defs, 'fh', [[0, '#3a1a06'], [0.6, '#7a3a0e'], [1, '#c4601e']]);
  S('rect', { x: -800, y: 1180, width: 2700, height: 900, fill: '#5a3418' }, Fs); { const r = mulberry32(14); for (let i = 0; i < 16; i++) S('rect', { x: -800, y: (1200 + i * 30 + r() * 8).toFixed(0), width: 2700, height: 2, fill: '#3e220e', opacity: 0.6 }, Fs); }
  const doc = S('g', { transform: 'translate(540,1040) rotate(-3) scale(0.75)' }, Fs);
  S('rect', { x: -282, y: -372, width: 580, height: 760, rx: 10, fill: '#000', opacity: 0.3 }, doc); S('rect', { x: -290, y: -380, width: 580, height: 760, rx: 10, fill: '#fbfaf4' }, doc);
  S('rect', { x: -230, y: -330, width: 300, height: 34, rx: 8, fill: F.tinte }, doc);
  for (let i = 0; i < 13; i++) { const y = -250 + i * 46; if (i === 7) continue; S('rect', { x: -230, y, width: i % 4 === 3 ? 300 : 460, height: 14, rx: 7, fill: '#c7c9cf' }, doc); }
  const mark = S('rect', { x: -244, y: 60, width: 10, height: 50, rx: 10, fill: F.gelb, opacity: 0.85 }, doc);
  const klausel = S('g', { transform: 'translate(-200,105) scale(0.32)' }, doc); schaufel(klausel);
  S('rect', { x: -150, y: 78, width: 330, height: 14, rx: 7, fill: '#8a8f99' }, doc);
  S('path', { d: 'M -230 330 Q -170 290 -120 330 Q -70 370 -20 320', fill: 'none', stroke: '#2a4f9a', 'stroke-width': 6, 'stroke-linecap': 'round' }, doc);
  const pfeil = S('g', {}, Fs); S('path', { d: 'M 0 0 L -60 -50 L -60 -22 L -170 -22 L -170 22 L -60 22 L -60 50 Z', fill: F.gelb, transform: 'scale(-1,1)' }, pfeil);

  // Szene G: Hausflur mit Pinnwand
  const Gs = S('g', {}, svg);
  hinter(Gs, defs, 'gh', [[0, '#062b2e'], [0.6, '#0f4a4a'], [1, '#1f6f68']]);
  S('rect', { x: -800, y: 1220, width: 2700, height: 900, fill: '#0b3332' }, Gs);
  S('rect', { x: 860, y: 700, width: 220, height: 520, rx: 10, fill: '#2a1d14' }, Gs); S('circle', { cx: 880, cy: 980, r: 8, fill: F.gelb }, Gs);
  for (let i = 0; i < 3; i++) { S('rect', { x: -160 + i * 80, y: 1000, width: 70, height: 90, rx: 8, fill: '#c9a020' }, Gs); S('rect', { x: -160 + i * 80, y: 1000, width: 70, height: 16, fill: '#8a6a12' }, Gs); }
  const brett = S('g', { transform: 'translate(500,930)' }, Gs);
  S('rect', { x: -300, y: -230, width: 600, height: 460, rx: 14, fill: '#6b4a2a' }, brett); S('rect', { x: -280, y: -210, width: 560, height: 420, rx: 8, fill: '#c9955a' }, brett);
  { const r = mulberry32(17); for (let i = 0; i < 80; i++) S('circle', { cx: (-270 + r() * 540).toFixed(0), cy: (-200 + r() * 400).toFixed(0), r: 2.5, fill: '#a87842', opacity: 0.7 }, brett); }
  S('rect', { x: -250, y: -180, width: 120, height: 110, rx: 4, fill: '#bfe6ff', transform: 'rotate(-6)' }, brett); S('rect', { x: 130, y: 60, width: 120, height: 120, rx: 4, fill: '#ffd0e0', transform: 'rotate(5)' }, brett);
  const zettel = S('g', {}, brett); S('rect', { x: -110, y: -150, width: 220, height: 290, rx: 4, fill: '#fbfaf4' }, zettel); S('circle', { cx: 0, cy: -138, r: 12, fill: F.rot }, zettel);
  { const flk = S('g', { transform: 'translate(0,-50)' }, zettel); for (let i = 0; i < 6; i++) S('rect', { x: -5, y: -52, width: 10, height: 104, rx: 5, fill: '#2f7fb0', transform: `rotate(${i * 30})` }, flk); }
  for (let i = 0; i < 4; i++) S('rect', { x: -80, y: 30 + i * 24, width: i === 3 ? 90 : 160, height: 10, rx: 5, fill: '#c7c9cf' }, zettel);

  // Szene H: Bitte (Marken-Blau)
  const Hs = S('g', {}, svg);
  S('rect', { x: -500, y: -200, width: 2100, height: 2400, fill: F.marke }, Hs); S('rect', { x: -500, y: -200, width: 2100, height: 2400, fill: 'url(#fl-punkte)' }, Hs);
  S('rect', { x: -500, y: 1240, width: 2100, height: 900, fill: '#123f7c' }, Hs); schneeband(Hs, -500, 1600, 1260, 50, 21, '#eef4fb', '#b7cbe6');
  const hS = S('g', {}, Hs); schaufel(hS); const hH = S('g', {}, Hs); haus(hH);
  const ringH = [S('circle', { fill: 'none', stroke: F.gelb, 'stroke-width': 10 }, Hs), S('circle', { fill: 'none', stroke: F.gelb, 'stroke-width': 10 }, Hs)];
  const sH = flocken(Hs, { n: 50, x0: -300, y0: 300, w: 1700, h: 1100, seed: 53, op: 0.5 });

  const fab = fabrik(svg), fl = flut(svg);
  const blitz = S('rect', { width: 1080, height: 1920, fill: '#fff8e0', opacity: 0 }, svg);

  // ---------- Text (HTML)
  const ov = new Overlay(DATA, { chip: 'Kleingedruckt', folge: 13 });
  const kopf = 'GEHWEG NICHT<br><span class="y">GERÄUMT?</span>';
  ov.block({ cls: 'hl s', html: kopf, top: 345, tIn: -1, tOut: t50 - 0.12 }); ov.block({ cls: 'hl s', html: kopf, top: 345, tIn: tJ + 0.25, tOut: 99 });
  ov.block({ cls: 'ro', top: 345, tIn: t50 + 0.12, tOut: tB - 0.12, html: '<div class="l">KANN DICH KOSTEN</div><div class="v"><span class="y">50.000 €</span></div><div class="z">BIS ZU</div>' });
  ov.block({ cls: 'hl s', top: 350, tIn: tB + 0.15, tOut: tRahmen - 0.25, html: 'SO HOCH<br><span class="y">IST DAS?</span>' });
  const b50 = ov.block({ cls: 'ro', top: 345, tIn: tRahmen, tOut: tC - 0.12, html: '<div class="l">BUSSGELD IN HAMBURG</div><div class="v"><span class="y"><span class="n">0</span> €</span></div><div class="z">BIS ZU · HÖCHSTRAHMEN</div>' });
  ov.block({ cls: 'hl s', top: 350, tIn: tC + 0.15, tOut: tWerk - 0.25, html: 'DIE UHR<br><span class="y">LÄUFT</span>' });
  ov.block({ cls: 'hl s', top: 350, tIn: tWerk, tOut: tD - 0.12, html: 'WERKTAGS<br><span class="y">MEIST 7 UHR</span>' });
  ov.block({ cls: 'hl s', top: 350, tIn: tD + 0.15, tOut: tDann - 0.25, html: 'NICHT ERST<br><span class="y">ANFANGEN</span>' });
  ov.block({ cls: 'hl s', top: 350, tIn: tDann, tOut: tE - 0.12, html: 'UM 7 SCHON<br><span class="y">SICHER</span>' });
  ov.block({ cls: 'hl s', top: 350, tIn: tE + 0.15, tOut: tHaftet - 0.25, html: 'JEMAND<br><span class="y">RUTSCHT AUS</span>' });
  ov.block({ cls: 'hl s', top: 350, tIn: tHaftet, tOut: tSchaden - 0.25, html: 'ES HAFTET MEIST<br><span class="y">DER EIGENTÜMER</span>' });
  ov.stamp({ text: 'HAFTUNG', kind: 'rot', top: 410, tIn: tSchaden, tOut: tF - 0.15 });
  ov.block({ cls: 'hl s', top: 350, tIn: tF + 0.15, tOut: tVertrag - 0.25, html: 'MIETER,<br><span class="y">AUFGEPASST</span>' });
  ov.block({ cls: 'hl s', top: 350, tIn: tVertrag, tOut: tG - 0.12, html: 'IM VERTRAG?<br><span class="y">DANN DU</span>' });
  ov.block({ cls: 'hl s', top: 350, tIn: tG + 0.15, tOut: tZettel - 0.25, html: 'DER <span class="y">TRICK</span>:' });
  ov.block({ cls: 'hl s', top: 350, tIn: tZettel, tOut: tH - 0.12, html: 'ZETTEL IM FLUR<br><span class="y">REICHT NICHT</span>' });
  const bT = ov.block({ cls: 'tipp', top: 340, tIn: tH + 0.15, tOut: tI - 0.12, html: '<div class="l">CREW, WER RÄUMT BEI EUCH?</div><div class="row">' + [['1', 'MIETER'], ['2', 'VERMIETER']].map(([a, b]) => `<div class="k"><b>${a}</b><span>${b}</span></div>`).join('') + '</div>' });
  ov.block({ top: 335, tIn: tI + 0.2, tOut: tJ - 0.1, html: 'MEHR <span class="y">FAKTEN</span>' });
  ov.block({ cls: 'hl xs', top: 478, tIn: tI + 0.34, tOut: tJ - 0.1, html: 'FRISCH AUS DER FABRIK' });
  const AN = {}, an = (n) => (AN[n] = anker2d(-500, -500));
  ov.tag({ html: 'OBERGRENZE', cls: 'yel', anchor: an('max'), off: [0, -90], tIn: tHH, tOut: tWege - 0.05 });
  ov.tag({ html: 'HAMBURGER WEGEGESETZ', cls: 'yel', anchor: an('buch'), off: [-120, -110], tIn: tWege + 0.25, tOut: tC - 0.14 });
  ov.tag({ html: 'AUSHANG', cls: 'red', anchor: an('zettel'), off: [0, -120], tIn: tFlur, tOut: tNicht - 0.1 });
  ov.cross({ anchor: an('kreuz'), tIn: tNicht, tOut: tH - 0.14, size: 150 });
  const T = { n50: b50.el.querySelector('.n'), kacheln: [...bT.el.querySelectorAll('.k b')] };

  return { As, warnA, sA, SA, Bs, STAPEL, maxL, buch, sB, Cs, U, ringC, sC, Ds, clipR, hauf, SALZ, schD, GI, U2g, U2, haken, sD,
    Es, FG, WO, STE, hausE, keyE, sE, Fs, mark, pfeil, Gs, zettel, Hs, hS, hH, ringH, sH, fab, fl, blitz, ov, T, AN, sounds: SOUNDS };
}

const fmt = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

function frame(t, c) {
  const s = szene(t), tau = t >= tJ ? t - DUR : t, A = c.AN;
  zeig(c.As, s === 'A'); zeig(c.Bs, s === 'B'); zeig(c.Cs, s === 'C'); zeig(c.Ds, s === 'D'); zeig(c.Es, s === 'E'); zeig(c.Fs, s === 'F'); zeig(c.Gs, s === 'G'); zeig(c.Hs, s === 'H');
  zeig(c.fab.g, s === 'I'); if (s === 'I') c.fab.update(t);
  let bl = 0;
  const set = (n, p) => { A[n].x = p[0]; A[n].y = p[1]; };

  if (s === 'A') {
    setze(c.As, atmen(kam(KA, tau), t)); c.sA.update(t);
    const wk = tau >= tGer && tau < t50 ? 0.3 * (0.5 + 0.5 * Math.sin((tau - tGer) * 12)) : 0; c.warnA.setAttribute('opacity', wk.toFixed(3));
    const tx = t50 - 0.04;
    c.SA.forEach((q) => { const u = tau - tx; if (u < 0 || u > 2.2) { q.g.style.display = 'none'; return; } q.g.style.display = '';
      tf(q.g, 540 + Math.cos(q.a) * q.v * u * 0.6, 1250 + Math.sin(q.a) * q.v * u + 520 * u * u, 1, q.w * u); q.g.setAttribute('opacity', clamp(1.6 - u).toFixed(2)); });
    bl = tau >= tx ? 0.8 * (1 - pr(tau, tx, 0.28)) : 0;
  }
  if (s === 'B') {
    const K = atmen(kam(KB, t), t); setze(c.Bs, K); c.sB.update(t);
    const g = eo3(pr(t, tRahmen, 0.95)), basis = 0.15 * eo3(pr(t, tB + 0.1, 0.5)); let topMax = 1230;
    c.STAPEL.forEach((st) => { const h = 16 + 380 * st.f * (basis + 0.85 * g), y = -h; st.body.setAttribute('y', y.toFixed(1)); st.body.setAttribute('height', h.toFixed(1));
      st.top.setAttribute('cy', y.toFixed(1)); st.topI.setAttribute('cy', y.toFixed(1));
      const n = Math.floor(h / 18); if (n !== st.n) { while (st.lines.firstChild) st.lines.removeChild(st.lines.firstChild); for (let i = 1; i < n; i++) S('rect', { x: -50, y: -i * 18, width: 100, height: 3, fill: '#c48a14', opacity: 0.7 }, st.lines); st.n = n; }
      topMax = Math.min(topMax, 1230 + y); });
    const mk = pr(t, tHH, 0.4); zeig(c.maxL, t >= tHH); c.maxL.setAttribute('y1', (topMax - 14).toFixed(1)); c.maxL.setAttribute('y2', (topMax - 14).toFixed(1)); c.maxL.setAttribute('x2', lerp(140, 860, Math.max(0.001, eo3(mk))).toFixed(1));
    set('max', schirm(K, 300, topMax - 14));
    const bk = pr(t, tWege, 0.3); zeig(c.buch, t >= tWege); tf(c.buch, 820, lerp(700, 1040, eo3(bk)) - 8 * puls(t, tWege + 0.3, 0.25), 0.62, lerp(-20, 6, eo3(bk)));
    set('buch', schirm(K, 790, 1040 - 124));
    c.T.n50.textContent = fmt(50000 * eo3(pr(t, tRahmen, 0.9)));
  }
  if (s === 'C') {
    setze(c.Cs, atmen(kam(KC, t), t)); c.sC.update(t);
    const m0 = 6 * 60 + 12, k = eio(pr(t, tLaeuft, tSieben + 0.15 - tLaeuft)); c.U.set(lerp(m0, 7 * 60, k));
    zeig(c.ringC, t >= tSieben + 0.15); c.ringC.setAttribute('r', (400 - 50 * eo3(pr(t, tSieben + 0.15, 0.35))).toFixed(1)); c.ringC.setAttribute('opacity', (1 - 0.5 * pr(t, tSieben + 0.6, 0.5)).toFixed(2));
  }
  if (s === 'D') {
    setze(c.Ds, atmen(kam(KD, t), t)); c.sD.update(t);
    const k = eio(pr(t, tAnf, tDann + 0.3 - tAnf)), x = lerp(-120, 1160, k), schiebt = t >= tAnf && k < 1;
    c.clipR.setAttribute('x', (x + 60).toFixed(1));
    tf(c.schD, x + 60, 1340 + (schiebt ? 3 * Math.sin(t * 20) : 0), 1, schiebt ? -4 : 0);
    const hr = 30 + 70 * k; c.hauf.setAttribute('cx', (x + 160 + hr * 0.6).toFixed(1)); c.hauf.setAttribute('rx', hr.toFixed(1)); c.hauf.setAttribute('ry', (hr * 0.55).toFixed(1)); c.hauf.setAttribute('cy', (1350 - hr * 0.4).toFixed(1));
    c.GI.forEach((q) => { if (!schiebt) { q.c.style.display = 'none'; return; } q.c.style.display = ''; const u = mod(t / q.life + q.ph, 1), age = u * q.life;
      q.c.setAttribute('cx', (x + 140 + Math.cos(q.a) * q.v * age).toFixed(1)); q.c.setAttribute('cy', (1260 + Math.sin(q.a) * q.v * age + 700 * age * age).toFixed(1)); q.c.setAttribute('opacity', (0.9 * (1 - u)).toFixed(2)); });
    c.SALZ.forEach((q) => { const on = t >= tSicher + q.d && q.x < x; q.c.style.display = on ? '' : 'none'; if (on) { q.c.setAttribute('cx', q.x.toFixed(1)); q.c.setAttribute('cy', q.y.toFixed(1)); q.c.setAttribute('opacity', (0.5 + 0.5 * Math.sin(t * 9 + q.ph)).toFixed(2)); } });
    tf(c.U2g, 800, 900, 0.9); c.U2.set(lerp(6 * 60 + 40, 7 * 60, eo3(pr(t, tD, tDann - tD))));
    const hk = back(pr(t, tDann + 0.15, 0.4), 1.6); zeig(c.haken, t >= tDann + 0.15); tf(c.haken, 900, 1000, Math.max(0.001, hk));
  }
  if (s === 'E') {
    const K = atmen(kam(KE, t), t); setze(c.Es, K); c.sE.update(t);
    const t0 = tRutscht + 0.15, kipp = eo3(pr(t, t0, 0.55)), x = lerp(260, 470, clamp((t - tE) / (t0 - tE))) + 60 * eo3(pr(t, t0, 0.6));
    c.FG.set(x, 1300 - 20 * kipp, kipp, (t - tE) * 7 * (1 - kipp));
    c.WO.forEach((w) => { const u = t - (t0 + 0.45); if (u < 0 || u > 1.2) { w.c.style.display = 'none'; return; } w.c.style.display = ''; const kk = eo3(clamp(u / 0.8));
      w.c.setAttribute('cx', (x - 60 + Math.cos(w.a) * w.v * kk).toFixed(1)); w.c.setAttribute('cy', (1300 + Math.sin(w.a) * w.v * 0.6 * kk).toFixed(1)); w.c.setAttribute('r', (w.r * (0.5 + kk)).toFixed(1)); w.c.setAttribute('opacity', (0.85 * (1 - u / 1.2)).toFixed(2)); });
    c.STE.forEach((p, i) => { const on = t > t0 + 0.6 && t < tHaftet + 0.4; zeig(p, on); if (on) { const a = t * 3 + (i * Math.PI) / 2; tf(p, x - 150 + Math.cos(a) * 70, 1150 + Math.sin(a) * 20, 1, t * 90); } });
    const hk = back(pr(t, tEig, 0.4), 1.5); zeig(c.hausE, t >= tEig); tf(c.hausE, 760, 1200, Math.max(0.001, hk));
    zeig(c.keyE, t >= tEig + 0.3); tf(c.keyE, 640, 820, Math.max(0.001, back(pr(t, tEig + 0.3, 0.4), 1.5)), -20 + 6 * Math.sin(t * 2));
  }
  if (s === 'F') {
    const K = atmen(kam(KF, t), t); setze(c.Fs, K);
    const mk = eo3(pr(t, tVertrag + 0.3, 0.45)); c.mark.setAttribute('width', lerp(10, 480, mk).toFixed(1));
    const pk = eo3(pr(t, tDran, 0.35)); zeig(c.pfeil, t >= tDran); tf(c.pfeil, lerp(1100, 790, pk) + 12 * Math.sin(t * 6), 1104, 1);
  }
  if (s === 'G') {
    const K = atmen(kam(KG, t), t); setze(c.Gs, K);
    const flat = t < tNicht ? 4 * Math.sin(t * 3.2) + 6 * puls(t, tZettel, 0.6) : 2 * Math.sin(t * 3.2);
    c.zettel.setAttribute('transform', `rotate(${flat.toFixed(2)} 0 -138)`);
    set('zettel', schirm(K, 500, 930 - 150)); set('kreuz', schirm(K, 500, 920));
  }
  if (s === 'H') {
    const K = atmen(kam(KH, t), t), ein = (t0) => Math.max(0.001, back(pr(t, t0, 0.4), 1.4)); setze(c.Hs, K); c.sH.update(t);
    const p1 = puls(t, tMieter, 0.45), p2 = puls(t, tVerm, 0.45);
    tf(c.hS, 330, 1200, (1 + 0.1 * p1) * ein(tH + 0.25), -8 + 4 * Math.sin(t * 2));
    tf(c.hH, 770, 1210, (1 + 0.1 * p2) * ein(tH + 0.4));
    [[300, 1060, p1, tMieter], [770, 1060, p2, tVerm]].forEach(([x, y, p, t0], i) => { const r = c.ringH[i]; if (t < t0) { r.style.display = 'none'; return; } r.style.display = '';
      r.setAttribute('cx', x); r.setAttribute('cy', y); r.setAttribute('r', (200 + 18 * p).toFixed(1)); r.setAttribute('opacity', (1 - 0.6 * pr(t, t0 + 0.4, 0.4)).toFixed(2)); });
    c.T.kacheln.forEach((k, i) => (k.style.transform = `scale(${(1 + 0.12 * (i ? p2 : p1)).toFixed(4)})`));
  }

  c.blitz.setAttribute('opacity', bl.toFixed(3)); zeig(c.blitz, bl > 0.002);
  let fk = 0, ff = FLUTEN[0]; for (const f of FLUTEN) { const k = (t - (f[0] - 0.2)) / 0.4; if (k > 0 && k < 1) { fk = k; ff = f; } }
  c.fl(fk, ff[1], ff[2]);
  c.ov.update(t, null, KAM2D);
}

boot({ DUR, build, frame });
