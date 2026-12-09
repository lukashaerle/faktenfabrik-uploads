// EPISODE (STIL FLACH) – Kleingedruckt #17: Online bestellt – nur zurücksenden reicht nicht, Widerruf 14 Tage ab Lieferung.
// Fakten: § 355 Abs. 1/2 BGB (14 Tage, Erklärung gegenüber dem Unternehmer, keine Begründung, rechtzeitige Absendung genügt),
//         § 356 Abs. 2 BGB (Frist beginnt beim Warenkauf mit Erhalt der Ware). Verbraucherzentrale: „Es reicht nicht aus,
//         die Ware kommentarlos zurückzuschicken.“ Beispiel: Lieferung Mi 23.12.2026 → Fristende Mi 6.1.2027 (Tag 1 = 24.12.).
// PLAN (ein Absatz = eine Handlung, Bewegung startet auf dem Wort):
//  1 Hook      – Paket rutscht auf „zurücksenden“ zum Lieferwagen, auf „nicht“ knallt eine rote Schranke runter, Paket prallt zurück;
//                auf „vierzehn“ fächern 14 Kalenderblätter auf.
//  2 Online    – Handy: 4 Produkt-Kacheln ploppen auf „alles“, fliegen auf „bestellst“ in den Karton; Stempel OHNE GRUND.
//  3 Lieferung – Winterhaus bei Nacht, Schneegestöber (Wow 1), Auto fährt vor, Paket landet auf „Paket“ vor der Tür, Stoppuhr startet.
//  4 Kalender  – 21.12.–10.1.: 23 gelb, dann zählen 14 Tage hoch (Zähler), 6.1. grün + Konfetti (Wow 2).
//  5 Falle     – Paket fährt auf dem Band zum Postschalter, Brief-Umriss fehlt („?“), Warnlicht dreht, Stempel ZÄHLT NICHT.
//  6 Erklären  – Handy-Mail: eine Zeile tippt sich auf „Satz“, Papierflieger fliegt auf „Mail“ raus, Haken auf „reicht“.
//  7 Trick     – Fristbalken mit 14 Feldern, Mail-Symbol landet vor der Zielflagge („vor“), Beleg druckt sich aus („Versandbeleg“).
//  8 Bitte     – Marken-Blau: Tanne mit Geschenken, Lesezeichen fällt auf „speichert“, Lichter funkeln auf „Weihnachten“.
//  9 Abspann   – Fabrik, „Mehr Fakten frisch aus der Fabrik.“
// 10 Loop      – zurück ins Startbild (Szene A mit tau = t − DUR).
import { boot } from '../stil3d/core/boot.js';
import { Overlay } from '../stil3d/core/overlay.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { clamp, lerp, pr, sstep, eo3, eio, back, mulberry32 } from '../stil3d/core/util.js';
import { S, F, buehne2d, KAM2D, anker2d, flut, auto, schnee } from '../flach/flach.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);

// ---------- Zeitplan
const tB = absatz(2) - 0.06, tC = absatz(3) - 0.06, tD = absatz(4) - 0.06, tE = absatz(5) - 0.06, tF = absatz(6) - 0.06;
const tG = absatz(7) - 0.06, tH = absatz(8) - 0.06, tI = absatz(9) - 0.06, tJ = absatz(10) - 0.06;
const tZur = wt('zurücksenden'), tNicht = wt('nicht'), tWid = wt('Widerruf'), tVier = wt('vierzehn');
const tAlles = wt('alles'), tOnline = wt('online'), tBest = wt('bestellst'), tOhne = wt('Ohne');
const tFrist = wt('Frist'), tErst = wt('erst'), tPaket = wt('Paket'), tAn = wt('ankommt');
const t23 = wt('dreiundzwanzigsten'), tDez = wt('Dezember'), tBis = wt('bis'), t6 = wt('sechsten');
const tFalle = wt('Falle'), tPaket2 = wt('Paket', 1), tErkl = wt('Erklärung'), tZurueck = wt('zurück', 1), tKein = wt('Kein');
const tKlar = wt('klar'), tSatz = wt('Satz'), tMail = wt('Mail'), tReicht = wt('reicht', 1);
const tTrick = wt('Trick'), tMail2 = wt('Mail', 1), tVor = wt('vor'), tFende = wt('Fristende'), tBeleg = wt('Versandbeleg'), tAuf = wt('aufheben');
const tCrew = wt('Crew'), tSpeich = wt('speichert'), tRueck = wt('Rücksende'), tWeih = wt('Weihnachten'), tFakten = wt('Fakten');
const szene = (t) => (t < tB ? 'A' : t < tC ? 'B' : t < tD ? 'C' : t < tE ? 'D' : t < tF ? 'E' : t < tG ? 'F' : t < tH ? 'G' : t < tI ? 'H' : t < tJ ? 'I' : 'A');
const FLUTEN = [[tB, '#7a3cff', F.gelb], [tC, '#1d4f8f', '#ffffff'], [tD, '#1f8a8a', F.gelb], [tE, '#ff4b33', F.gelb], [tF, '#2d5d9a', F.gelb],
  [tG, '#ff8a1e', F.tinte], [tH, F.marke, F.gelb], [tI, F.gelb, F.tinte], [tJ, '#2d5d9a', F.gelb]];
// Tage im Kalender: Tag k (1..14) leuchtet zwischen „Dezember“ und kurz vor „sechsten“ auf
const tagZeit = (k) => lerp(tDez + 0.1, t6 - 0.12, (k - 1) / 13);

// ---------- Kamera je Szene: Schlüssel [t, cx, cy, z] – Weltpunkt (cx, cy) liegt bei (540, 950)
function kam(keys, t) {
  let c = { cx: keys[0][1], cy: keys[0][2], z: keys[0][3] };
  for (let i = 1; i < keys.length; i++) { const [k0, cx, cy, z] = keys[i], k = sstep(k0 - 0.04, k0 + 0.45, t); if (k <= 0) break;
    c = { cx: lerp(c.cx, cx, k), cy: lerp(c.cy, cy, k), z: Math.exp(lerp(Math.log(c.z), Math.log(z), k)) }; }
  return c;
}
const KA = [[0, 540, 985, 1.0], [-1.4, 540, 975, 1.05], [tZur, 610, 1000, 1.14], [tNicht, 560, 985, 1.04], [tVier, 470, 960, 1.12]];
const KB = [[0, 540, 960, 1.0], [tOnline, 430, 960, 1.14], [tBest, 560, 1000, 1.04], [tOhne, 540, 970, 1.0]];
const KC = [[0, 540, 940, 1.0], [tFrist, 470, 960, 1.08], [tPaket, 560, 1060, 1.3], [tAn, 600, 1000, 1.18]];
const KD = [[0, 540, 920, 0.98], [t23, 520, 910, 1.06], [tDez, 540, 930, 1.0], [t6, 540, 960, 1.06]];
const KE = [[0, 540, 980, 1.0], [tPaket2, 470, 1000, 1.1], [tErkl, 560, 900, 1.2], [tKein, 540, 980, 1.02]];
const KF = [[0, 540, 980, 1.0], [tKlar, 500, 950, 1.06], [tSatz, 470, 930, 1.12], [tMail, 600, 940, 1.02]];
const KG = [[0, 540, 940, 0.98], [tMail2, 530, 920, 1.03], [tFende, 550, 910, 1.04], [tBeleg, 540, 1020, 1.08]];
const KH = [[0, 540, 1000, 1.0], [tSpeich, 610, 980, 1.1], [tWeih, 420, 1000, 1.08]];
const atmen = (c, t) => ({ ...c, z: c.z * (1 + 0.006 * Math.sin(t * 0.8)) });
const setze = (g, c) => g.setAttribute('transform', `translate(${(540 - c.cx * c.z).toFixed(2)},${(950 - c.cy * c.z).toFixed(2)}) scale(${c.z.toFixed(5)})`);
const schirm = (c, x, y) => [(x - c.cx) * c.z + 540, (y - c.cy) * c.z + 950];

// ---------- Töne
const SOUNDS = [], ton = (t, art, g = 0.6) => SOUNDS.push([+t.toFixed(3), art, g]);
ton(tZur, 'whoosh', 0.45); ton(tNicht, 'thud', 0.85); ton(tNicht + 0.12, 'hit', 0.45); ton(tVier, 'swipe', 0.5); for (let i = 0; i < 4; i++) ton(tVier + 0.1 + 0.09 * i, 'tick', 0.35);
ton(tB - 0.12, 'whoosh', 0.6); for (let i = 0; i < 4; i++) ton(tAlles + 0.12 * i, 'pop', 0.45); ton(tBest, 'swipe', 0.5); ton(tBest + 0.55, 'thud', 0.45); ton(tOhne + 0.3, 'whoosh', 0.4); ton(tOhne + 0.42, 'thud', 0.8);
ton(tC - 0.12, 'whoosh', 0.6); ton(tFrist, 'swipe', 0.4); ton(tPaket, 'whoosh', 0.4); ton(tPaket + 0.42, 'thud', 0.55); ton(tAn, 'ding', 0.55);
ton(tD - 0.12, 'whoosh', 0.6); for (let i = 0; i < 6; i++) ton(tD + 0.1 + 0.07 * i, 'tick', 0.35); ton(t23, 'pop', 0.6); for (let k = 1; k <= 14; k++) ton(tagZeit(k), 'tick', 0.5); ton(t6, 'ding', 0.6); ton(t6 + 0.05, 'hit', 0.35);
ton(tE - 0.12, 'whoosh', 0.6); ton(tPaket2, 'swipe', 0.45); ton(tErkl, 'pop', 0.55); ton(tKein - 0.2, 'whoosh', 0.55); ton(tKein, 'thud', 0.85);
ton(tF - 0.12, 'whoosh', 0.6); ton(tKlar, 'pop', 0.45); for (let i = 0; i < 5; i++) ton(tSatz + 0.08 * i, 'tick', 0.35); ton(tMail, 'whoosh', 0.55); ton(tReicht, 'ding', 0.55);
ton(tG - 0.12, 'whoosh', 0.6); ton(tTrick, 'pop', 0.5); ton(tMail2, 'swipe', 0.5); ton(tVor + 0.25, 'ding', 0.5); ton(tFende, 'pop', 0.45); for (let i = 0; i < 6; i++) ton(tBeleg + 0.08 * i, 'tick', 0.4); ton(tAuf, 'pop', 0.5);
ton(tH - 0.12, 'whoosh', 0.6); ton(tSpeich, 'thud', 0.6); ton(tWeih, 'ding', 0.45);
ton(tI - 0.12, 'whoosh', 0.6); ton(tI + 0.34, 'pop', 0.5); ton(tJ - 0.12, 'whoosh', 0.6);
window.__ffSchnitte = [tZur, tNicht, tVier, tB, tOnline, tBest, tOhne, tC, tFrist, tPaket, tAn, tD, t23, tDez, t6, tE, tPaket2, tErkl, tKein,
  tF, tKlar, tSatz, tMail, tG, tMail2, tFende, tBeleg, tH, tSpeich, tWeih, tI, tFakten + 0.8, tJ, DUR - 1.4];

const CSS = `
.ro .l, .ro .z { text-shadow: 0 2px 10px rgba(0,0,0,.7); }
`;

// ---------- Bausteine
const puls = (t, t0, d = 0.35) => (t < t0 || t > t0 + d ? 0 : Math.sin((Math.PI * (t - t0)) / d));
const mod = (a, n) => ((a % n) + n) % n;
const verlauf = (defs, id, stops, x2 = 0, y2 = 1) => { const g = S('linearGradient', { id, x1: 0, y1: 0, x2, y2 }, defs); for (const [o, c, op = 1] of stops) S('stop', { offset: o, 'stop-color': c, 'stop-opacity': op }, g); return `url(#${id})`; };
const zeig = (e, on) => (e.style.display = on ? '' : 'none');
const tf = (e, x, y, s = 1, r = 0) => e.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})${r ? ` rotate(${r.toFixed(2)})` : ''}${s !== 1 ? ` scale(${Math.max(0.0001, s).toFixed(4)})` : ''}`);
const setA = (el, attrs) => { for (const k in attrs) el.setAttribute(k, attrs[k]); return el; };
const FARBEN = ['#ffd33d', '#ff5a3c', '#ffffff', '#2fc27b', '#7fe3ff', '#ff6bd5'];
const hg = (p, defs, id, stops, boden, bodenFarbe) => { S('rect', { x: -600, y: -300, width: 2300, height: 2600, fill: verlauf(defs, id, stops) }, p); S('rect', { x: -600, y: -300, width: 2300, height: 2600, fill: 'url(#fl-punkte)' }, p);
  if (boden) { S('rect', { x: -600, y: boden, width: 2300, height: 1000, fill: bodenFarbe }, p); S('rect', { x: -600, y: boden, width: 2300, height: 12, fill: '#000', opacity: 0.18 }, p); } };

// Paket (Ursprung = Boden-Mitte, 260 × 200)
function paket(p, { offen = false } = {}) {
  const g = S('g', {}, p);
  S('ellipse', { cx: 0, cy: 4, rx: 150, ry: 16, fill: '#000', opacity: 0.3 }, g);
  S('rect', { x: -130, y: -200, width: 260, height: 200, rx: 8, fill: '#c98a4b' }, g);
  S('rect', { x: 50, y: -200, width: 80, height: 200, rx: 8, fill: '#a86f36', opacity: 0.7 }, g);
  S('rect', { x: -130, y: -200, width: 260, height: 34, fill: '#b47a3e' }, g);
  if (!offen) S('rect', { x: -22, y: -200, width: 44, height: 200, fill: '#e6c08a', opacity: 0.85 }, g);
  S('rect', { x: -110, y: -120, width: 92, height: 64, rx: 6, fill: '#fbfaf4' }, g);
  for (let i = 0; i < 3; i++) S('rect', { x: -100, y: -108 + i * 16, width: i === 2 ? 44 : 70, height: 7, rx: 3, fill: '#b9bcc4' }, g);
  S('path', { d: 'M60 -70 l14 -18 l14 18 m-14 -18 v34', stroke: '#6b4520', 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round' }, g);
  return g;
}
// Brief (Ursprung = Mitte, 150 × 100)
function brief(p, { farbe = '#f5f2e9', strich = '#c9c4b6', gestrichelt = false } = {}) {
  const g = S('g', {}, p);
  if (gestrichelt) { S('rect', { x: -75, y: -50, width: 150, height: 100, rx: 10, fill: '#fff', 'fill-opacity': 0.08, stroke: '#ffffff', 'stroke-width': 5, 'stroke-dasharray': '14 10' }, g);
    S('path', { d: 'M-75 -50 L0 10 L75 -50', fill: 'none', stroke: '#ffffff', 'stroke-width': 5, 'stroke-dasharray': '14 10' }, g); return g; }
  S('rect', { x: -75, y: -50, width: 150, height: 100, rx: 10, fill: farbe }, g);
  S('path', { d: 'M-75 -50 L0 10 L75 -50', fill: 'none', stroke: strich, 'stroke-width': 6, 'stroke-linejoin': 'round' }, g);
  return g;
}
// Handy (Ursprung = Mitte, 380 × 720), liefert {g, screen}
function handy(p, bildschirm = '#f5f2e9') {
  const g = S('g', {}, p);
  const body = g; S('rect', { x: -200, y: -370, width: 400, height: 740, rx: 52, fill: '#0e1118' }, body);
  S('rect', { x: -186, y: -356, width: 372, height: 712, rx: 42, fill: '#262c38' }, body);
  const screen = S('rect', { x: -174, y: -344, width: 348, height: 688, rx: 34, fill: bildschirm }, body);
  S('rect', { x: -50, y: -334, width: 100, height: 22, rx: 11, fill: '#0e1118' }, body);
  return { g, screen };
}
// Kalender-Kachel
function kachel(p, zahl, { w = 124, h = 112, fill = '#e9e4d6', ink = F.tinte, size = 54 } = {}) {
  const g = S('g', {}, p), bg = S('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 16, fill }, g);
  const tx = S('text', { x: 0, y: size * 0.36, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': size, fill: ink }, g, String(zahl));
  return { g, bg, tx };
}
// Konfetti / Funken-Explosion
function knall(p, { n = 70, seed = 4, R = 320, farben = FARBEN, schwer = 260, dauer = 1.6, gr = 1 } = {}) {
  const g = S('g', {}, p), rnd = mulberry32(seed), P = [];
  const fl = S('circle', { fill: '#fff6d6' }, g);
  for (let i = 0; i < n; i++) P.push({ c: S('rect', { width: (8 + 8 * rnd()) * gr, height: (5 + 6 * rnd()) * gr, rx: 2, fill: farben[i % farben.length] }, g), a: (i / n) * 6.283 + rnd() * 0.2, v: 0.5 + 0.5 * rnd(), w: (rnd() - 0.5) * 1400 });
  return { g, update(t, t0, x, y) { const u = t - t0; if (u < 0 || u > dauer) { g.style.display = 'none'; return; } g.style.display = '';
    const k = 1 - Math.exp(-u * 4.2);
    for (const q of P) { const rr = R * q.v * k; tf(q.c, x + Math.cos(q.a) * rr, y + Math.sin(q.a) * rr + schwer * u * u, 1, q.w * u); q.c.setAttribute('opacity', clamp(1.3 - u / dauer).toFixed(2)); }
    const fu = pr(u, 0, 0.22); setA(fl, { cx: x.toFixed(1), cy: y.toFixed(1), r: (R * 0.4 * eo3(fu)).toFixed(1), opacity: (0.8 * (1 - fu)).toFixed(3) }); } };
}
// Produkt-Symbole (Ursprung = Mitte, ca. 120 groß)
function produkt(p, art) {
  const g = S('g', {}, p);
  if (art === 0) { S('path', { d: 'M-58 20 L-58 -18 Q-40 -26 -24 -12 L10 -6 Q48 2 58 20 Z', fill: '#ff5a3c' }, g); S('rect', { x: -62, y: 18, width: 124, height: 16, rx: 8, fill: '#f5f2e9' }, g); S('path', { d: 'M-34 -12 l10 14 m4 -12 l10 14', stroke: '#fff', 'stroke-width': 5 }, g); }
  if (art === 1) { S('circle', { cx: -30, cy: -42, r: 18, fill: '#b9763d' }, g); S('circle', { cx: 30, cy: -42, r: 18, fill: '#b9763d' }, g); S('circle', { cy: -14, r: 40, fill: '#c98a4b' }, g); S('ellipse', { cy: 44, rx: 46, ry: 40, fill: '#c98a4b' }, g); S('circle', { cx: -14, cy: -20, r: 5, fill: F.tinte }, g); S('circle', { cx: 14, cy: -20, r: 5, fill: F.tinte }, g); S('ellipse', { cy: -2, rx: 14, ry: 10, fill: '#ead2b0' }, g); }
  if (art === 2) { S('path', { d: 'M-48 20 L-48 -6 Q-48 -56 0 -56 Q48 -56 48 -6 L48 20', fill: 'none', stroke: '#2a2f3d', 'stroke-width': 14 }, g); S('rect', { x: -66, y: -8, width: 34, height: 56, rx: 14, fill: '#3b7be0' }, g); S('rect', { x: 32, y: -8, width: 34, height: 56, rx: 14, fill: '#3b7be0' }, g); }
  if (art === 3) { S('path', { d: 'M-30 -50 L-62 -30 L-50 2 L-36 -4 L-36 52 L36 52 L36 -4 L50 2 L62 -30 L30 -50 Q0 -30 -30 -50 Z', fill: '#2fc27b' }, g); S('rect', { x: -36, y: 10, width: 72, height: 10, fill: '#fff', opacity: 0.5 }, g); }
  return g;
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
  return { g, update(t) { const u = t - tI;
    for (let i = 0; i < 12; i++) { const ph = (u * 0.42 + i / 12) % 1, q = i % 2; R[i].setAttribute('cx', ((q ? 799 : 700) + Math.sin(ph * 5 + i) * 18 + ph * 46).toFixed(1)); R[i].setAttribute('cy', ((q ? 800 : 740) - ph * 150).toFixed(1)); R[i].setAttribute('r', (14 + ph * 34).toFixed(1)); R[i].setAttribute('opacity', (Math.min(1, ph * 6) * (1 - ph) * 0.9).toFixed(3)); }
    KI.forEach((k, i) => k.setAttribute('transform', `translate(${(mod(i * 240 + u * 250 + 60, 1440) - 180).toFixed(1)},1150)`));
    RO.forEach((r, i) => r.setAttribute('transform', `translate(${45 + i * 90},1199) rotate(${((u * 250 * 57.3) / 16).toFixed(1)})`)); } };
}

// ---------- Kalender (Mo–So): Zeile 1 = 21.–27.12., Zeile 2 = 28.12.–3.1., Zeile 3 = 4.–10.1.
const GX = 84, GY = 760, CW = 130, CH = 124;
const zelle = (i) => [GX + (i % 7) * CW + CW / 2, GY + Math.floor(i / 7) * CH + CH / 2];
const TAGE = [...Array(11)].map((_, i) => ({ d: 21 + i, jan: false })).concat([...Array(10)].map((_, i) => ({ d: 1 + i, jan: true })));
const I23 = 2, I6 = 16;   // 23.12. ist Feld 2, 6.1. ist Feld 16 (Tag 1 = Feld 3)

async function build() {
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const { svg, defs } = buehne2d({});

  // Szene A: Hausflur – Paket, Lieferwagen, Schranke
  const As = S('g', {}, svg);
  hg(As, defs, 'ah', [[0, '#121a33'], [0.6, '#22305c'], [1, '#33427a']], 1240, '#1a2240');
  for (let i = 0; i < 9; i++) S('rect', { x: -200 + i * 170, y: 1252, width: 150, height: 600, fill: i % 2 ? '#1e2850' : '#18213f' }, As);
  const vanA = S('g', { transform: 'translate(1000,1240)' }, As);
  S('rect', { x: -60, y: -420, width: 420, height: 380, rx: 30, fill: '#e9e4d6' }, vanA); S('rect', { x: -60, y: -420, width: 420, height: 60, rx: 30, fill: '#d6cfbd' }, vanA);
  S('rect', { x: -36, y: -350, width: 120, height: 290, rx: 10, fill: '#0e1324' }, vanA); S('rect', { x: -36, y: -350, width: 120, height: 290, rx: 10, fill: '#ffd98a', opacity: 0.12 }, vanA);
  S('rect', { x: -60, y: -150, width: 420, height: 26, fill: F.gelb }, vanA);
  for (const x of [40, 280]) { S('circle', { cx: x, cy: -34, r: 46, fill: '#15171c' }, vanA); S('circle', { cx: x, cy: -34, r: 20, fill: '#c9d1d9' }, vanA); }
  const schr = S('g', { transform: 'translate(800,1240)' }, As);
  S('rect', { x: -18, y: -330, width: 36, height: 330, rx: 8, fill: '#3a4258' }, schr); S('circle', { cy: -340, r: 26, fill: '#ff4b33' }, schr);
  const lampe = S('circle', { cy: -340, r: 60, fill: '#ff4b33', opacity: 0 }, schr);
  const arm = S('g', { transform: 'translate(0,-300)' }, schr); S('rect', { x: -330, y: -18, width: 340, height: 36, rx: 18, fill: '#f5f2e9' }, arm);
  for (let i = 0; i < 4; i++) S('rect', { x: -310 + i * 82, y: -18, width: 40, height: 36, fill: F.rot }, arm);
  const pA = S('g', {}, As); paket(pA);
  const blaetter = S('g', {}, As), BL = []; for (let i = 0; i < 14; i++) { const g = S('g', {}, blaetter); S('rect', { x: -34, y: -40, width: 68, height: 80, rx: 8, fill: '#f5f2e9' }, g); S('rect', { x: -34, y: -40, width: 68, height: 18, rx: 8, fill: F.rot }, g); S('rect', { x: -20, y: -6, width: 40, height: 30, rx: 4, fill: '#d6d0bf' }, g); BL.push(g); }
  const ringA = S('circle', { fill: 'none', stroke: F.rot, 'stroke-width': 12 }, As);

  // Szene B: Handy-Shop + Karton
  const Bs = S('g', {}, svg);
  hg(Bs, defs, 'bh', [[0, '#1d0f3a'], [0.6, '#3c1f74'], [1, '#6a35b8']], 1290, '#2a1650');
  const hB = handy(S('g', { transform: 'translate(360,920)' }, Bs), '#f5f2e9');
  S('rect', { x: -174, y: -290, width: 348, height: 70, fill: '#7a3cff' }, hB.g);
  const KACH = [[-82, -110], [82, -110], [-82, 90], [82, 90]].map(([x, y], i) => { const g = S('g', {}, hB.g); S('rect', { x: -74, y: -86, width: 148, height: 172, rx: 18, fill: '#e6e0f5' }, g);
    const pr_ = S('g', {}, g); produkt(pr_, i); tf(pr_, 0, -14, 0.8); S('rect', { x: -50, y: 54, width: 100, height: 14, rx: 7, fill: '#b9b0d6' }, g); return { g, x, y }; });
  const flieg = [0, 1, 2, 3].map((i) => { const g = S('g', {}, Bs); produkt(g, i); return g; });
  const pB = S('g', { transform: 'translate(790,1290)' }, Bs); paket(pB, { offen: true });
  const klappe = S('path', { d: 'M-130 -200 L-170 -260 L-10 -260 L0 -200 Z', fill: '#d79a5a' }, pB); S('path', { d: 'M130 -200 L170 -260 L10 -260 L0 -200 Z', fill: '#b47a3e' }, pB);

  // Szene C: Winterhaus mit Schneegestöber
  const Cs = S('g', {}, svg);
  hg(Cs, defs, 'chh', [[0, '#061428'], [0.6, '#12305c'], [1, '#2a5590']], 1250, '#dfe9f4');
  { const r = mulberry32(5); for (let i = 0; i < 60; i++) S('circle', { cx: (-200 + r() * 1500).toFixed(0), cy: (-100 + r() * 700).toFixed(0), r: (1 + r() * 1.6).toFixed(1), fill: '#fff', opacity: (0.2 + r() * 0.5).toFixed(2) }, Cs); }
  S('circle', { cx: 880, cy: 380, r: 60, fill: '#f3efd9' }, Cs); S('circle', { cx: 880, cy: 380, r: 130, fill: '#cfe0ff', opacity: 0.07 }, Cs);
  S('rect', { x: 180, y: 640, width: 720, height: 610, fill: '#7a3b2e' }, Cs); S('rect', { x: 680, y: 640, width: 220, height: 610, fill: '#5e2c22' }, Cs);
  S('path', { d: 'M140 650 L540 400 L940 650 Z', fill: '#3a2230' }, Cs); S('path', { d: 'M140 650 L540 400 L600 438 L230 660 Z', fill: '#f5f8fc' }, Cs);
  for (const [x, y] of [[250, 720], [700, 720]]) { S('rect', { x, y, width: 130, height: 120, rx: 8, fill: '#ffd98a' }, Cs); S('rect', { x: x + 62, y, width: 6, height: 120, fill: '#5e2c22' }, Cs); }
  S('rect', { x: 440, y: 900, width: 200, height: 350, rx: 10, fill: '#2a1a14' }, Cs); S('rect', { x: 452, y: 912, width: 176, height: 338, rx: 8, fill: '#3b7be0' }, Cs); S('circle', { cx: 600, cy: 1080, r: 9, fill: F.gelb }, Cs);
  S('circle', { cx: 540, cy: 990, r: 46, fill: 'none', stroke: '#2fc27b', 'stroke-width': 16 }, Cs);
  const lichter = S('g', {}, Cs), LI = []; for (let i = 0; i < 16; i++) { const x = 160 + i * 50, y = 640 + Math.sin(i * 0.9) * 10 + 14; LI.push(S('circle', { cx: x, cy: y, r: 9, fill: FARBEN[i % 5] }, lichter)); }
  S('rect', { x: -600, y: 1250, width: 2300, height: 20, fill: '#ffffff' }, Cs); S('rect', { x: -600, y: 1330, width: 2300, height: 300, fill: '#3b4a63' }, Cs);
  const matte = S('rect', { x: 460, y: 1238, width: 160, height: 18, rx: 6, fill: '#4a3b2e' }, Cs);
  const carC = S('g', {}, Cs), autoC = auto(carC, { farbe: F.gelb, schatten: '#c9a020', glas: '#bfe6ff' });
  const pC = S('g', {}, Cs); paket(pC);
  const uhrC = S('g', {}, Cs); S('circle', { r: 86, fill: '#f5f2e9' }, uhrC); S('circle', { r: 86, fill: 'none', stroke: F.tinte, 'stroke-width': 10 }, uhrC); S('rect', { x: -14, y: -112, width: 28, height: 22, rx: 6, fill: F.tinte }, uhrC);
  const uhrSeg = S('path', { fill: '#2fc27b' }, uhrC), uhrZ = S('rect', { x: -4, y: -70, width: 8, height: 72, rx: 4, fill: F.tinte }, uhrC);
  const snow = schnee(Cs, { n: 150, x0: -300, y0: 200, w: 1700, h: 1100, seed: 8, r: [2, 6] });

  // Szene D: Kalender
  const Ds = S('g', {}, svg);
  hg(Ds, defs, 'dh', [[0, '#062b2e'], [0.6, '#0e4c50'], [1, '#1f7a78']]);
  S('rect', { x: 66, y: 646, width: 948, height: 520, rx: 28, fill: '#000', opacity: 0.25 }, Ds);
  S('rect', { x: 54, y: 628, width: 972, height: 520, rx: 28, fill: '#f5f2e9' }, Ds);
  S('path', { d: 'M54 656 Q54 628 82 628 L998 628 Q1026 628 1026 656 L1026 734 L54 734 Z', fill: F.rot }, Ds);
  for (const x of [230, 850]) S('rect', { x: x - 11, y: 596, width: 22, height: 62, rx: 11, fill: '#3a3f4e' }, Ds);
  const ZC = TAGE.map((T, i) => { const [x, y] = zelle(i), k = kachel(S('g', {}, Ds), T.d, { fill: T.jan ? '#d8e6f5' : '#e9e4d6', ink: T.jan ? '#3a5a85' : F.tinte }); return { ...k, x, y, ...T, i }; });
  const paketMini = S('g', {}, Ds); paket(paketMini);
  const ringD = S('circle', { fill: 'none', stroke: '#2fc27b', 'stroke-width': 10 }, Ds);
  const konf = knall(Ds, { n: 90, seed: 11, R: 420, schwer: 420, dauer: 1.3, gr: 1.4 });

  // Szene E: Postschalter, Förderband, Warnlicht
  const Es = S('g', {}, svg);
  hg(Es, defs, 'eh', [[0, '#2a0812'], [0.6, '#5c1424'], [1, '#8a1f2f']], 1190, '#3a0c18');
  const beam = S('g', { transform: 'translate(800,650)' }, Es); for (let i = 0; i < 2; i++) S('path', { d: 'M0 0 L900 -160 L900 160 Z', fill: '#ff4b33', opacity: 0.16, transform: `rotate(${i * 180})` }, beam);
  S('rect', { x: 770, y: 640, width: 60, height: 40, rx: 12, fill: '#ff4b33' }, Es);
  S('rect', { x: 640, y: 700, width: 440, height: 490, fill: '#e9e4d6' }, Es); S('rect', { x: 640, y: 700, width: 440, height: 70, fill: F.gelb }, Es);
  S('rect', { x: 700, y: 820, width: 200, height: 210, rx: 10, fill: '#1c2433' }, Es); S('rect', { x: 700, y: 820, width: 200, height: 210, rx: 10, fill: '#ffd98a', opacity: 0.1 }, Es);
  S('rect', { x: -600, y: 1150, width: 1260, height: 40, fill: '#1b1f2a' }, Es); S('rect', { x: -600, y: 1160, width: 2300, height: 1000, fill: 'url(#fl-warn)', opacity: 0.14 }, Es);
  const ROL = []; for (let i = 0; i < 14; i++) { const r = S('g', {}, Es); S('circle', { r: 18, fill: '#2a3040' }, r); S('rect', { x: -2, y: -14, width: 4, height: 28, fill: '#6a7386' }, r); ROL.push(r); }
  const pE = S('g', {}, Es); paket(pE);
  const fehlt = S('g', {}, Es); brief(fehlt, { gestrichelt: true }); S('circle', { cx: 0, cy: -2, r: 30, fill: F.gelb }, fehlt);
  S('text', { x: 0, y: 14, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 46, fill: F.tinte }, fehlt, '?');
  const xE = S('g', {}, Es); for (const r of [45, -45]) S('rect', { x: -110, y: -22, width: 220, height: 44, rx: 22, fill: F.rot, transform: `rotate(${r})` }, xE);

  // Szene F: Mail schreiben
  const Fs = S('g', {}, svg);
  hg(Fs, defs, 'fh', [[0, '#0b1730'], [0.6, '#1d3d72'], [1, '#2d5d9a']], 1300, '#14284d');
  const hF = handy(S('g', { transform: 'translate(430,900) scale(0.92)' }, Fs), '#f5f2e9');
  S('rect', { x: -174, y: -290, width: 348, height: 70, fill: '#2d5d9a' }, hF.g);
  const kopfMail = S('g', {}, hF.g); brief(kopfMail, { farbe: '#ffffff', strich: '#2d5d9a' }); tf(kopfMail, 0, -150, 0.7);
  for (let i = 0; i < 2; i++) S('rect', { x: -140, y: -70 + i * 34, width: i ? 160 : 230, height: 14, rx: 7, fill: '#d6dbe3' }, hF.g);
  const zeile = S('rect', { x: -140, y: 30, width: 0, height: 22, rx: 8, fill: F.tinte }, hF.g), cursor = S('rect', { x: -140, y: 24, width: 6, height: 34, fill: '#2d5d9a' }, hF.g);
  const sende = S('g', { transform: 'translate(0,230)' }, hF.g); S('rect', { x: -110, y: -40, width: 220, height: 80, rx: 40, fill: '#2d5d9a' }, sende); S('path', { d: 'M-30 -18 L36 0 L-30 18 L-18 0 Z', fill: '#fff' }, sende);
  const flieger = S('g', {}, Fs); S('path', { d: 'M-70 10 L80 -40 L-20 40 L-30 18 Z', fill: '#ffffff' }, flieger); S('path', { d: 'M-30 18 L80 -40 L-10 50 Z', fill: '#c9d6ea' }, flieger);
  const spur = S('path', { fill: 'none', stroke: '#ffffff', 'stroke-width': 6, 'stroke-dasharray': '16 14', opacity: 0.7 }, Fs);
  const hakenF = S('g', {}, Fs); S('circle', { r: 70, fill: '#2fc27b' }, hakenF); S('path', { d: 'M-32 2 L-8 26 L36 -24', stroke: '#fff', 'stroke-width': 16, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, hakenF);

  // Szene G: Fristbalken + Beleg
  const Gs = S('g', {}, svg);
  hg(Gs, defs, 'gh', [[0, '#2b1036'], [0.6, '#6a2440'], [1, '#c4552a']], 1280, '#3a1a22');
  const BX0 = 110, BW = 860, SEG = BW / 14, BY = 820;
  S('rect', { x: BX0 - 14, y: BY - 50, width: BW + 28, height: 100, rx: 50, fill: '#000', opacity: 0.3 }, Gs);
  const SG = []; for (let k = 0; k < 14; k++) SG.push(S('rect', { x: BX0 + k * SEG + 3, y: BY - 34, width: SEG - 6, height: 68, rx: 12, fill: '#f5f2e9' }, Gs));
  const flagge = S('g', { transform: `translate(${BX0 + BW + 6},${BY + 40})` }, Gs); S('rect', { x: -4, y: -170, width: 8, height: 170, fill: '#e9e4d6' }, flagge);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) S('rect', { x: 4 + i * 20, y: -170 + j * 20, width: 20, height: 20, fill: (i + j) % 2 ? F.tinte : '#ffffff' }, flagge);
  const mailG = S('g', {}, Gs); brief(mailG, { farbe: F.gelb, strich: '#b38f10' });
  const hakenG = S('g', {}, Gs); S('circle', { r: 34, fill: '#2fc27b' }, hakenG); S('path', { d: 'M-15 1 L-4 13 L17 -11', stroke: '#fff', 'stroke-width': 9, fill: 'none', 'stroke-linecap': 'round' }, hakenG);
  const drucker = S('g', { transform: 'translate(540,1070)' }, Gs); S('rect', { x: -200, y: -60, width: 400, height: 120, rx: 26, fill: '#2a2f3d' }, drucker); S('rect', { x: -150, y: -10, width: 300, height: 16, rx: 8, fill: '#0e1118' }, drucker); S('circle', { cx: 150, cy: -30, r: 10, fill: '#2fc27b' }, drucker);
  const belegClip = S('clipPath', { id: 'belegClip' }, defs); S('rect', { x: -600, y: 1072, width: 2300, height: 900 }, belegClip);
  const belegG = S('g', { 'clip-path': 'url(#belegClip)' }, Gs), beleg = S('g', {}, belegG);
  S('path', { d: 'M-120 0 L120 0 L120 260 L100 276 L80 260 L60 276 L40 260 L20 276 L0 260 L-20 276 L-40 260 L-60 276 L-80 260 L-100 276 L-120 260 Z', fill: '#fbfaf4' }, beleg);
  for (let i = 0; i < 6; i++) S('rect', { x: -96, y: 30 + i * 32, width: i % 3 === 2 ? 110 : 190, height: 12, rx: 6, fill: '#b9bcc4' }, beleg);
  S('rect', { x: -96, y: 226, width: 120, height: 22, rx: 4, fill: F.tinte }, beleg);
  const ringG = S('circle', { fill: 'none', stroke: F.gelb, 'stroke-width': 10 }, Gs);

  // Szene H: Bitte (Marken-Blau) – Tanne, Geschenke, Lesezeichen
  const Hs = S('g', {}, svg);
  S('rect', { x: -500, y: -200, width: 2100, height: 2400, fill: F.marke }, Hs); S('rect', { x: -500, y: -200, width: 2100, height: 2400, fill: 'url(#fl-punkte)' }, Hs);
  S('rect', { x: -500, y: 1240, width: 2100, height: 900, fill: '#123f7c' }, Hs);
  const tanne = S('g', { transform: 'translate(320,1240)' }, Hs);
  S('rect', { x: -24, y: -70, width: 48, height: 70, fill: '#6b4520' }, tanne);
  for (const [w, y, h] of [[260, -70, 200], [210, -200, 180], [150, -320, 160]]) S('path', { d: `M${-w} ${y} L0 ${y - h} L${w} ${y} Z`, fill: '#1f7a4d' }, tanne);
  S('path', { d: 'M0 -520 l14 30 l32 4 l-24 22 l7 32 l-29 -16 l-29 16 l7 -32 l-24 -22 l32 -4 Z', fill: F.gelb }, tanne);
  const KUG = [[-120, -110], [90, -150], [-60, -240], [70, -280], [-150, -90], [150, -95], [0, -380], [-40, -150]].map(([x, y], i) => S('circle', { cx: x, cy: y, r: 16, fill: FARBEN[i % 6] }, tanne));
  for (const [x, w, h, f] of [[-170, 120, 100, F.rot], [-20, 150, 80, F.gelb], [150, 110, 120, '#2fc27b']]) { const g = S('g', { transform: `translate(${x},0)` }, tanne); S('rect', { x: -w / 2, y: -h, width: w, height: h, rx: 8, fill: f }, g); S('rect', { x: -9, y: -h, width: 18, height: h, fill: '#fff', opacity: 0.7 }, g); }
  const lz = S('g', {}, Hs); S('path', { d: 'M-110 -170 L110 -170 L110 170 L0 90 L-110 170 Z', fill: F.gelb }, lz); S('path', { d: 'M-110 -170 L-60 -170 L-60 130 L-110 170 Z', fill: '#e0b51e' }, lz);
  S('path', { d: 'M-40 -40 L-10 -10 L50 -80', stroke: F.tinte, 'stroke-width': 18, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, lz);
  const ringH = S('circle', { fill: 'none', stroke: F.gelb, 'stroke-width': 10 }, Hs);
  const funkH = knall(Hs, { n: 50, seed: 21, R: 300, schwer: 160, dauer: 1.2, farben: [F.gelb, '#ffffff', '#7fe3ff'], gr: 1 });

  const fab = fabrik(svg), fl = flut(svg);
  const blitz = S('rect', { width: 1080, height: 1920, fill: '#fff1ea', opacity: 0 }, svg);

  // ---------- Text (HTML)
  const ov = new Overlay(DATA, { chip: 'Kleingedruckt', folge: 17 });
  const kopf = 'NUR ZURÜCKSENDEN<br><span class="y">REICHT NICHT</span>';
  ov.block({ html: kopf, cls: 'hl xs', top: 345, tIn: -1, tOut: tVier - 0.12 }); ov.block({ html: kopf, cls: 'hl xs', top: 345, tIn: tJ + 0.25, tOut: 99 });
  ov.block({ cls: 'ro', top: 345, tIn: tVier, tOut: tB - 0.12, html: '<div class="l">DEIN WIDERRUF</div><div class="v"><span class="y">14 TAGE</span></div><div class="z">AB LIEFERUNG</div>' });
  ov.block({ cls: 'hl s', top: 350, tIn: tB + 0.2, tOut: tOhne - 0.12, html: 'FAST ALLES<br><span class="y">ONLINE</span>' });
  ov.stamp({ text: 'GRUNDLOS', kind: 'gruen', top: 410, tIn: tOhne + 0.42, tOut: tC - 0.15 });
  ov.block({ cls: 'hl s', top: 350, tIn: tC + 0.2, tOut: tPaket - 0.12, html: 'DIE UHR<br><span class="y">LÄUFT AB …</span>' });
  ov.block({ cls: 'hl s', top: 350, tIn: tPaket + 0.1, tOut: tD - 0.12, html: '… WENN DAS<br><span class="y">PAKET DA IST</span>' });
  const bD = ov.block({ cls: 'ro', top: 345, tIn: tD + 0.2, tOut: tE - 0.12, html: '<div class="l">LIEFERUNG 23.12.</div><div class="v"><span class="y">TAG <span class="n">0</span></span></div><div class="z">FRIST BIS 6. JANUAR</div>' });
  ov.block({ cls: 'hl s', top: 350, tIn: tE + 0.2, tOut: tPaket2 - 0.12, html: 'DIE <span class="y">FALLE</span>:' });
  ov.block({ cls: 'hl s', top: 350, tIn: tPaket2, tOut: tKein - 0.25, html: 'PAKET OHNE<br><span class="y">ERKLÄRUNG?</span>' });
  ov.stamp({ text: 'FALSCH', kind: 'rot', top: 410, tIn: tKein, tOut: tF - 0.15 });
  ov.block({ cls: 'hl s', top: 350, tIn: tF + 0.2, tOut: tSatz - 0.12, html: 'KLAR<br><span class="y">ERKLÄREN</span>' });
  ov.block({ cls: 'ro', top: 345, tIn: tSatz, tOut: tG - 0.12, html: '<div class="l">ES REICHT SCHON</div><div class="v"><span class="y">1 SATZ</span></div><div class="z">PER MAIL</div>' });
  ov.block({ cls: 'hl s', top: 350, tIn: tG + 0.15, tOut: tBeleg - 0.12, html: 'DER <span class="y">TRICK</span>:' });
  ov.block({ cls: 'hl xs', top: 360, tIn: tBeleg + 0.1, tOut: tH - 0.12, html: 'BELEG<br><span class="y">AUFHEBEN</span>' });
  ov.block({ cls: 'hl s', top: 350, tIn: tH + 0.15, tOut: tI - 0.12, html: 'CREW:<br><span class="y">SPEICHERN</span>' });
  ov.block({ top: 335, tIn: tI + 0.2, tOut: tJ - 0.1, html: 'MEHR <span class="y">FAKTEN</span>' });
  ov.block({ cls: 'hl xs', top: 478, tIn: tI + 0.34, tOut: tJ - 0.1, html: 'FRISCH AUS DER FABRIK' });
  const AN = {}, an = (n) => (AN[n] = anker2d(-500, -500));
  ov.tag({ html: 'RÜCKSENDUNG', cls: 'dark', anchor: an('pA'), off: [0, -150], tIn: tZur + 0.1, tOut: tNicht - 0.05 });
  ov.tag({ html: 'LIEFERTAG', cls: 'yel', anchor: an('tuer'), off: [-200, -60], tIn: tAn, tOut: tD - 0.14 });
  ov.tag({ html: 'FRISTENDE', cls: 'yel', anchor: an('ende'), off: [0, 105], tIn: t6, tOut: tE - 0.14 });
  ov.tag({ html: 'KEINE ERKLÄRUNG', cls: 'red', anchor: an('fehlt'), off: [-40, -110], tIn: tErkl, tOut: tKein - 0.25 });
  ov.tag({ html: 'FRISTENDE', cls: 'dark', anchor: an('flagge'), off: [-80, -230], tIn: tFende, tOut: tBeleg - 0.05 });
  ov.tag({ html: 'RECHTZEITIG', cls: 'yel', anchor: an('mailG'), off: [0, 120], tIn: tVor + 0.25, tOut: tBeleg - 0.05 });
  const T = { nD: bD.el.querySelector('.n') };

  return { As, pA, vanA, arm, lampe, BL, ringA, Bs, hB, KACH, flieg, klappe, Cs, LI, carC, autoC, pC, uhrC, uhrSeg, uhrZ, snow, matte, Ds, ZC, paketMini, ringD, konf,
    Es, beam, ROL, pE, fehlt, xE, Fs, zeile, cursor, sende, flieger, spur, hakenF, Gs, SG, mailG, hakenG, beleg, ringG, BX0, SEG, BY, Hs, KUG, lz, ringH, funkH,
    fab, fl, blitz, ov, T, AN, sounds: SOUNDS };
}

function frame(t, c) {
  const s = szene(t), tau = t >= tJ ? t - DUR : t, A = c.AN;
  zeig(c.As, s === 'A'); zeig(c.Bs, s === 'B'); zeig(c.Cs, s === 'C'); zeig(c.Ds, s === 'D'); zeig(c.Es, s === 'E'); zeig(c.Fs, s === 'F'); zeig(c.Gs, s === 'G'); zeig(c.Hs, s === 'H');
  zeig(c.fab.g, s === 'I'); if (s === 'I') c.fab.update(t);
  let bl = 0;
  const set = (n, p) => { A[n].x = p[0]; A[n].y = p[1]; };

  if (s === 'A') {
    const K = atmen(kam(KA, tau), t); setze(c.As, K);
    // Paket: rutscht zum Wagen, Schranke knallt runter, Paket prallt zurück
    const hin = eio(pr(tau, tZur, tNicht - tZur)), zur = pr(tau, tNicht, 0.55);
    const x = lerp(lerp(380, 600, hin), 380, eo3(zur)), hop = Math.sin(Math.PI * zur) * 70 * (zur > 0 && zur < 1 ? 1 : 0);
    tf(c.pA, x, 1240 - hop, 1, -8 * Math.sin(Math.PI * zur) + 2 * hin * (1 - zur));
    const ab = tau >= tNicht - 0.15 ? eo3(pr(tau, tNicht - 0.15, 0.17)) : 0; tf(c.arm, 0, -300, 1, -90 + 90 * ab - 8 * puls(tau, tNicht + 0.02, 0.25));
    c.lampe.setAttribute('opacity', (tau >= tNicht ? 0.35 + 0.3 * Math.sin(t * 14) : 0).toFixed(3));
    const rk = pr(tau, tNicht, 0.4); zeig(c.ringA, rk > 0 && rk < 1); setA(c.ringA, { cx: 720, cy: 1100, r: (60 + 220 * eo3(rk)).toFixed(1), opacity: (1 - rk).toFixed(3) });
    bl = tau >= tNicht ? 0.45 * (1 - pr(tau, tNicht, 0.2)) : 0;
    c.BL.forEach((b, i) => { const k = pr(tau, tVier + 0.07 * i, 0.4), a = (-150 + (300 * i) / 13) * Math.PI / 180, r = 260 * eo3(k);
      zeig(b, k > 0); tf(b, 380 + Math.sin(a) * r, 1080 - Math.cos(a) * r * 0.9, Math.max(0.001, back(k, 1.4)), (-150 + (300 * i) / 13) * 0.4); });
    set('pA', schirm(K, x, 1040));
  }
  if (s === 'B') {
    const K = atmen(kam(KB, t), t); setze(c.Bs, K);
    c.KACH.forEach((q, i) => { const k = back(pr(t, tAlles + 0.12 * i, 0.3), 1.6), weg = pr(t, tBest + 0.12 * i, 0.5); zeig(q.g, k > 0); tf(q.g, q.x, q.y, Math.max(0.001, k) * (1 - 0.15 * (weg > 0 && weg < 1 ? 1 : 0)));
      const f = c.flieg[i], fk = eio(weg); zeig(f, weg > 0 && weg < 1);
      const sx = 360 + q.x, sy = 920 + q.y, ex = 790, ey = 1180; tf(f, lerp(sx, ex, fk), lerp(sy, ey, fk) - Math.sin(Math.PI * fk) * 260, lerp(1, 0.6, fk), 360 * fk * (i % 2 ? 1 : -1)); });
    c.klappe.setAttribute('transform', `rotate(${(-12 * puls(t, tBest + 0.5, 0.3)).toFixed(2)} -130 -200)`);
  }
  if (s === 'C') {
    const K = atmen(kam(KC, t), t); setze(c.Cs, K);
    c.snow.update(t);
    c.LI.forEach((l, i) => l.setAttribute('opacity', (0.55 + 0.45 * Math.sin(t * 5 + i * 1.7)).toFixed(2)));
    const ein = eo3(pr(t, tC, tFrist - tC + 0.5)), cx = lerp(-200, 380, ein); c.autoC.set({ x: 0, weg: cx * 0.5, bremse: ein > 0.9 ? 1 : 0, nick: 2 * puls(t, tFrist + 0.4, 0.3) });
    tf(c.carC, cx, 1300, 2.6);
    const pk = eio(pr(t, tPaket, 0.45)), px = lerp(cx - 120, 540, pk), py = lerp(1210, 1240, pk) - Math.sin(Math.PI * pk) * 220;
    zeig(c.pC, t >= tPaket); tf(c.pC, px, py, 0.62, 10 * (1 - pk));
    const uk = back(pr(t, tAn, 0.35), 1.5); zeig(c.uhrC, t >= tAn); tf(c.uhrC, 800, 1010, Math.max(0.001, uk));
    const a = clamp((t - tAn) / 1.0) * 1.2 * Math.PI, ex = Math.sin(a) * 76, ey = -Math.cos(a) * 76;
    c.uhrSeg.setAttribute('d', a > 0.01 ? `M0 0 L0 -76 A76 76 0 ${a > Math.PI ? 1 : 0} 1 ${ex.toFixed(1)} ${ey.toFixed(1)} Z` : 'M0 0');
    c.uhrZ.setAttribute('transform', `rotate(${(a * 57.3).toFixed(1)})`);
    bl = t >= tAn ? 0.25 * (1 - pr(t, tAn, 0.25)) : 0;
    set('tuer', schirm(K, 470, 1180));
  }
  if (s === 'D') {
    const K = atmen(kam(KD, t), t); setze(c.Ds, K);
    let n = 0; for (let k = 1; k <= 14; k++) if (t >= tagZeit(k)) n = k;
    c.ZC.forEach((z) => { const kk = Math.max(0.001, back(pr(t, tD + 0.05 + 0.02 * z.i, 0.3), 1.6)); let fill = z.jan ? '#d8e6f5' : '#e9e4d6', ink = z.jan ? '#3a5a85' : F.tinte, sc = 1;
      if (z.i === I23 && t >= t23) { fill = F.gelb; sc += 0.12 * puls(t, t23, 0.4); }
      const tag = z.i - I23; if (tag >= 1 && tag <= 14 && t >= tagZeit(tag)) { fill = tag === 14 && t >= t6 ? '#2fc27b' : '#f2a65a'; ink = tag === 14 && t >= t6 ? '#ffffff' : F.tinte; sc += 0.14 * puls(t, tagZeit(tag), 0.25) + (tag === 14 ? 0.12 * puls(t, t6, 0.4) : 0); }
      z.bg.setAttribute('fill', fill); z.tx.setAttribute('fill', ink); tf(z.g, z.x, z.y, kk * sc); });
    const [px, py] = zelle(I23), pm = back(pr(t, t23, 0.35), 1.5); zeig(c.paketMini, t >= t23); tf(c.paketMini, px + 36, py - 30, 0.28 * Math.max(0.001, pm), 8);
    const [gx, gy] = zelle(I6), rk = pr(t, t6, 0.35); zeig(c.ringD, t >= t6); setA(c.ringD, { cx: gx, cy: gy, r: (100 - 22 * eo3(rk)).toFixed(1) });
    c.konf.update(t, t6, gx, gy);
    c.T.nD.textContent = String(n);
    set('ende', schirm(K, gx, gy + 40));
  }
  if (s === 'E') {
    const K = atmen(kam(KE, t), t); setze(c.Es, K);
    c.beam.setAttribute('transform', `translate(800,660) rotate(${(t * 220) % 360})`);
    const fk = eio(pr(t, tPaket2 - 0.2, 1.4)), x = lerp(120, 470, fk), stopp = pr(t, tKein, 0.4);
    tf(c.pE, x, 1150, 0.9, 0); c.ROL.forEach((r, i) => tf(r, -20 + i * 50, 1170, 1, (fk * 600) % 360));
    const ek = back(pr(t, tErkl, 0.35), 1.5); zeig(c.fehlt, t >= tErkl); tf(c.fehlt, x, 860 + 10 * Math.sin(t * 5), Math.max(0.001, ek) * (1 + 0.06 * Math.sin(t * 9)));
    zeig(c.xE, t >= tKein); tf(c.xE, x, 1060, Math.max(0.001, back(stopp, 1.6)));
    bl = t >= tKein ? 0.4 * (1 - pr(t, tKein, 0.2)) : 0;
    set('fehlt', schirm(K, x, 810));
  }
  if (s === 'F') {
    const K = atmen(kam(KF, t), t); setze(c.Fs, K);
    const w = 280 * eo3(pr(t, tSatz, tMail - tSatz - 0.1)); c.zeile.setAttribute('width', w.toFixed(1)); c.cursor.setAttribute('x', (-140 + w + 4).toFixed(1)); c.cursor.setAttribute('opacity', Math.sin(t * 12) > 0 || (t > tSatz && t < tMail) ? 1 : 0);
    c.sende.setAttribute('transform', `translate(0,230) scale(${(1 + 0.12 * puls(t, tMail - 0.1, 0.3)).toFixed(3)})`);
    const fk = pr(t, tMail, 0.8), bx = lerp(430, 900, eo3(fk)), by = lerp(1110, 700, eo3(fk)) - Math.sin(Math.PI * fk) * 120;
    zeig(c.flieger, fk > 0 && fk < 1); tf(c.flieger, bx, by, 1.1, -18);
    zeig(c.spur, fk > 0); if (fk > 0) { let d = ''; for (let i = 0; i <= 20; i++) { const q = (eo3(fk) * i) / 20, x = lerp(430, 900, q), y = lerp(1110, 700, q) - Math.sin(Math.PI * Math.min(1, fk * i / 20)) * 120; d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); } c.spur.setAttribute('d', d); c.spur.setAttribute('opacity', (0.7 * (1 - pr(t, tMail + 0.8, 0.4))).toFixed(2)); }
    const hk = back(pr(t, tReicht, 0.35), 1.6); zeig(c.hakenF, t >= tReicht); tf(c.hakenF, 820, 680, Math.max(0.001, hk));
  }
  if (s === 'G') {
    const K = atmen(kam(KG, t), t); setze(c.Gs, K);
    c.SG.forEach((r, k) => { const on = t >= tG + 0.15 + 0.06 * k; r.setAttribute('fill', k === 13 ? (on ? '#ff4b33' : '#f5f2e9') : on ? '#f2a65a' : '#f5f2e9'); });
    const mk = eio(pr(t, tMail2, tVor + 0.25 - tMail2)), mx = lerp(-80, c.BX0 + 11.5 * c.SEG, mk), my = c.BY - 120 - Math.sin(Math.PI * mk) * 80;
    zeig(c.mailG, t >= tMail2 - 0.05); tf(c.mailG, mx, my, 0.75, 6 * (1 - mk));
    const hk = back(pr(t, tVor + 0.25, 0.3), 1.6); zeig(c.hakenG, t >= tVor + 0.25); tf(c.hakenG, mx + 60, my - 40, Math.max(0.001, hk));
    const bk = eo3(pr(t, tBeleg, 0.6)); tf(c.beleg, 540, 1072 - 276 + 276 * bk - 40 * eo3(pr(t, tAuf, 0.35)), 1, 0);
    const rk = pr(t, tAuf, 0.4); zeig(c.ringG, t >= tAuf); setA(c.ringG, { cx: 540, cy: 1200, r: (200 - 30 * eo3(rk)).toFixed(1) });
    set('flagge', schirm(K, c.BX0 + 14 * c.SEG + 50, c.BY + 40)); set('mailG', schirm(K, mx, my + 40));
  }
  if (s === 'H') {
    const K = atmen(kam(KH, t), t); setze(c.Hs, K);
    const fk = pr(t, tSpeich - 0.25, 0.4), y = 1000 - 30 * puls(t, tSpeich + 0.15, 0.3);
    tf(c.lz, lerp(1350, 790, eo3(fk)), y, 1 + 0.06 * puls(t, tSpeich + 0.15, 0.3), 0);
    const rk = pr(t, tSpeich + 0.1, 0.5); zeig(c.ringH, rk > 0 && rk < 1); setA(c.ringH, { cx: 790, cy: 1000, r: (150 + 140 * eo3(rk)).toFixed(1), opacity: (1 - rk).toFixed(2) });
    const glanz = t >= tWeih; c.KUG.forEach((k, i) => k.setAttribute('opacity', glanz ? (0.6 + 0.4 * Math.sin(t * 8 + i * 1.3)).toFixed(2) : 0.9));
    c.funkH.update(t, tWeih, 320, 820);
  }

  c.blitz.setAttribute('opacity', bl.toFixed(3)); zeig(c.blitz, bl > 0.002);
  let fk = 0, ff = FLUTEN[0]; for (const f of FLUTEN) { const k = (t - (f[0] - 0.2)) / 0.4; if (k > 0 && k < 1) { fk = k; ff = f; } }
  c.fl(fk, ff[1], ff[2]);
  c.ov.update(t, null, KAM2D);
}

boot({ DUR, build, frame });
