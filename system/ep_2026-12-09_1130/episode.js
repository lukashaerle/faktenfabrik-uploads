// EPISODE (STIL FLACH) – Kleingedruckt #12: Böller vor Silvester zünden – bis zu 50.000 €.
// Fakten: § 23 Abs. 2 1. SprengV – Kategorie F2 ohne Erlaubnis nur am 31.12. und 1.1. abbrennen; Verkauf an Verbraucher 29.–31.12.
//         § 41 Abs. 1 Nr. 16, Abs. 2 SprengG – Ordnungswidrigkeit, Geldbuße bis zu 50.000 € (Höchstrahmen).
//         Viele Städte: zusätzliche Verbotszonen (z. B. Berlin, Stuttgart). Quellen: gesetze-im-internet.de, berlin.de (Senat), UBA.
// PLAN (ein Absatz = eine Handlung, Bewegung startet auf dem Wort):
//  1 Hook      – Nachtstraße, großer Böller, Lunte brennt und sprüht Funken; Zoom auf die Lunte („früh“); EXPLOSION auf „50.000“ (Blitz, Stern,
//                Funkenregen, Fetzen, Rauch) – Wow-Moment 1. Anzeige „BIS ZU 50.000 €“.
//  2 Recht     – Feuerwerks-Karton mit Raketen; auf „streng“ fällt Kette + Vorhängeschloss drauf; Zoom auf „Sprengstoffrecht“.
//  3 Kalender  – Dezember-Kalender baut sich auf, heute (9) gelb umrandet; „zwei“: 1.–30. färben sich rot; „Silvester“: 31 grün;
//                „Neujahr“: 1.1. grün (Zoom).
//  4 Verboten  – Nachthimmel: Rakete steigt auf „Knall“, Feuerwerk platzt (Wow-Moment 2); Stempel VERBOTEN auf „Ordnungswidrigkeit“.
//  5 Strafe    – Münzstapel wachsen, Scheine regnen, Zähler 0 → 50.000 €; „Höchstrahmen“: gestrichelte Obergrenze.
//  6 Zonen     – Stadtplan von oben, kleine Feuerwerke auf „Silvester“, rote Verbotszonen ploppen auf „Verbotszonen“.
//  7 Trick     – Böller-Packung, Lupe fährt aufs Etikett („F“), Zoom aufs Etikett („Packung“), Kalenderkacheln 31 + 1 erscheinen („Silvester“).
//  8 Bitte     – Marken-Blau: Kacheln 1 SCHON JETZT / 2 ERST SILVESTER, sprühender Mini-Böller + Kalenderblatt 31.
//  9 Abspann   – gezeichnete Fabrik (aus dem Vorbild), „Mehr Fakten frisch aus der Fabrik.“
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
const tFrueh = wt('früh'), t50 = wt('50.000');
const tStreng = wt('streng'), tSpreng = wt('Sprengstoffrecht');
const tZwei = wt('zwei'), tSil = wt('Silvester', 1), tNeu = wt('Neujahr');
const tKnall = wt('Knall'), tVorher = wt('vorher'), tOrd = wt('Ordnungswidrigkeit');
const tBis = wt('bis'), t50b = wt('50.000', 1), tHoch = wt('Höchstrahmen');
const tSilF = wt('Silvester', 2), tZonen = wt('Verbotszonen');
const tTrick = wt('Trick'), tF2 = wt('F', 0, { ab: 24 }), tPack = wt('Packung'), tSilG = wt('Silvester', 3);
const tWer = wt('Wer'), tDez = wt('Dezember'), tFakten = wt('Fakten');
const szene = (t) => (t < tB ? 'A' : t < tC ? 'B' : t < tD ? 'C' : t < tE ? 'D' : t < tF ? 'E' : t < tG ? 'F' : t < tH ? 'G' : t < tI ? 'H' : t < tJ ? 'I' : 'A');
const FLUTEN = [[tB, '#ff5a3c', F.gelb], [tC, '#1f8a8a', '#ffffff'], [tD, '#5b2a86', F.gelb], [tE, '#ff4b33', F.gelb], [tF, '#2d5d9a', F.gelb],
  [tG, '#ff8a1e', F.tinte], [tH, F.marke, F.gelb], [tI, F.gelb, F.tinte], [tJ, '#2d5d9a', F.gelb]];

// ---------- Kamera je Szene: Schlüssel [t, cx, cy, z] – Weltpunkt (cx, cy) liegt bei (540, 950); Übergang 0,45 s
function kam(keys, t) {
  let c = { cx: keys[0][1], cy: keys[0][2], z: keys[0][3] };
  for (let i = 1; i < keys.length; i++) { const [k0, cx, cy, z] = keys[i], k = sstep(k0 - 0.04, k0 + 0.45, t); if (k <= 0) break;
    c = { cx: lerp(c.cx, cx, k), cy: lerp(c.cy, cy, k), z: Math.exp(lerp(Math.log(c.z), Math.log(z), k)) }; }
  return c;
}
const KA = [[0, 540, 990, 0.98], [-1.4, 540, 975, 1.05], [tFrueh, 590, 830, 1.55], [t50, 540, 960, 1.0]];
const KB = [[0, 540, 960, 1.0], [tStreng, 540, 985, 1.12], [tSpreng, 540, 1010, 1.42]];
const KC = [[0, 540, 930, 1.0], [tZwei, 540, 945, 1.06], [tSil, 590, 1000, 1.25], [tNeu, 620, 1000, 1.3]];
const KD = [[0, 540, 1000, 1.0], [tVorher, 560, 880, 1.22], [tOrd, 540, 960, 1.04]];
const KE = [[0, 540, 1000, 1.0], [t50b, 540, 1050, 1.12], [tHoch, 540, 930, 1.04]];
const KF = [[0, 540, 950, 0.96], [tSilF, 540, 960, 1.08], [tZonen, 430, 900, 1.38]];
const KG = [[0, 540, 940, 1.0], [tF2, 540, 950, 1.05], [tPack, 470, 1000, 1.22], [tSilG, 560, 1000, 1.15]];
const KH = [[0, 540, 1000, 1.0], [tWer, 470, 1000, 1.06], [tDez, 610, 1000, 1.06]];
const atmen = (c, t) => ({ ...c, z: c.z * (1 + 0.006 * Math.sin(t * 0.8)) });
const setze = (g, c) => g.setAttribute('transform', `translate(${(540 - c.cx * c.z).toFixed(2)},${(950 - c.cy * c.z).toFixed(2)}) scale(${c.z.toFixed(5)})`);
const schirm = (c, x, y) => [(x - c.cx) * c.z + 540, (y - c.cy) * c.z + 950];

// ---------- Töne
const SOUNDS = [], ton = (t, art, g = 0.6) => SOUNDS.push([+t.toFixed(3), art, g]);
ton(tFrueh, 'whoosh', 0.35); for (let i = 0; i < 4; i++) ton(tFrueh + 0.2 + 0.17 * i, 'tick', 0.4); ton(t50 - 0.05, 'hit', 0.85); ton(t50 + 0.35, 'pop', 0.5);
ton(tB - 0.12, 'whoosh', 0.6); ton(tB + 0.3, 'pop', 0.5); ton(tStreng + 0.3, 'thud', 0.7); ton(tSpreng, 'whoosh', 0.35); ton(tSpreng + 0.2, 'ding', 0.45);
ton(tC - 0.12, 'whoosh', 0.6); for (let i = 0; i < 6; i++) ton(tC + 0.1 + 0.08 * i, 'tick', 0.4); ton(tZwei, 'swipe', 0.55); ton(tSil, 'ding', 0.55); ton(tNeu, 'ding', 0.55);
ton(tD - 0.12, 'whoosh', 0.6); ton(tKnall - 0.1, 'swipe', 0.45); ton(tKnall + 0.55, 'hit', 0.6); ton(tKnall + 1.15, 'pop', 0.5); ton(tOrd - 0.2, 'whoosh', 0.55); ton(tOrd, 'thud', 0.85);
ton(tE - 0.12, 'whoosh', 0.6); ton(tBis, 'pop', 0.5); for (let i = 0; i < 9; i++) ton(t50b - 0.3 + 0.1 * i, 'tick', 0.55); ton(t50b + 0.65, 'ding', 0.55); ton(tHoch, 'swipe', 0.5);
ton(tF - 0.12, 'whoosh', 0.6); ton(tSilF, 'pop', 0.45); ton(tSilF + 0.25, 'pop', 0.4); ton(tZonen, 'pop', 0.6); ton(tZonen + 0.2, 'pop', 0.55); ton(tZonen + 0.4, 'pop', 0.55);
ton(tG - 0.12, 'whoosh', 0.6); ton(tTrick, 'pop', 0.5); ton(tF2, 'swipe', 0.5); ton(tPack, 'whoosh', 0.35); ton(tSilG, 'ding', 0.5); ton(tSilG + 0.2, 'ding', 0.45);
ton(tH - 0.12, 'whoosh', 0.6); ton(tWer, 'pop', 0.6); ton(tDez, 'pop', 0.6);
ton(tI - 0.12, 'whoosh', 0.6); ton(tI + 0.34, 'pop', 0.5); ton(tJ - 0.12, 'whoosh', 0.6);
window.__ffSchnitte = [tFrueh, t50, tB, tStreng, tSpreng, tC, tZwei, tSil, tNeu, tD, tVorher, tOrd, tE, t50b, tHoch, tF, tSilF, tZonen, tG, tF2, tPack, tSilG,
  tH, tWer, tDez, tI, tFakten + 0.8, tJ, DUR - 1.4];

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
const setA = (el, attrs) => { for (const k in attrs) el.setAttribute(k, attrs[k]); return el; };
const FARBEN = ['#ffd33d', '#ff5a3c', '#ffffff', '#ff9a2e', '#7fe3ff', '#ff6bd5', '#7dff8a'];

// Nacht-Kulisse (Welt = Bildschirm bei z = 1): Himmel, Sterne, Häuser mit Fenstern, Boden
function nacht(p, defs, id, { himmel, haus, licht = '#ffcf6b', seed = 3, boden = 1250, bodenFarbe = ['#262b3d', '#12151f'] } = {}) {
  S('rect', { x: -800, y: -400, width: 2700, height: boden + 400, fill: verlauf(defs, 'hi-' + id, himmel) }, p);
  const r = mulberry32(seed);
  for (let i = 0; i < 70; i++) S('circle', { cx: (-300 + r() * 1700).toFixed(0), cy: (-100 + r() * 800).toFixed(0), r: (0.9 + r() * 1.6).toFixed(1), fill: '#fff', opacity: (0.2 + r() * 0.5).toFixed(2) }, p);
  for (let x = -500; x < 1700;) { const w = 120 + r() * 160, h = 180 + r() * 260, y = boden - 60 - h;
    S('rect', { x: x.toFixed(0), y: y.toFixed(0), width: w.toFixed(0), height: (h + 60).toFixed(0), fill: haus }, p);
    S('path', { d: `M${(x - 8).toFixed(0)} ${y.toFixed(0)} L${(x + w / 2).toFixed(0)} ${(y - 50 - r() * 30).toFixed(0)} L${(x + w + 8).toFixed(0)} ${y.toFixed(0)} Z`, fill: haus }, p);
    for (let fy = y + 30; fy < boden - 110; fy += 62) for (let fx = x + 22; fx < x + w - 40; fx += 52) if (r() < 0.42) S('rect', { x: fx.toFixed(0), y: fy.toFixed(0), width: 28, height: 34, rx: 3, fill: licht, opacity: (0.55 + r() * 0.4).toFixed(2) }, p);
    x += w + 10 + r() * 40; }
  S('rect', { x: -800, y: boden, width: 2700, height: 900, fill: verlauf(defs, 'bo-' + id, [[0, bodenFarbe[0]], [1, bodenFarbe[1]]]) }, p);
  S('rect', { x: -800, y: boden, width: 2700, height: 6, fill: '#3a4258' }, p);
}

// Böller (Ursprung = Boden-Mitte, Höhe 300). setLunte(k): k = verbleibender Anteil 0..1. Liefert Spitze der Lunte (lokal).
function boeller(p, { farbe = '#e8392b', dunkel = '#a8231a', hell = '#ff7a5c' } = {}) {
  const g = S('g', {}, p);
  S('ellipse', { cx: 0, cy: 4, rx: 110, ry: 16, fill: '#000', opacity: 0.35 }, g);
  S('rect', { x: -72, y: -300, width: 144, height: 300, rx: 14, fill: farbe }, g);
  S('rect', { x: 22, y: -300, width: 50, height: 300, rx: 14, fill: dunkel, opacity: 0.55 }, g);
  S('rect', { x: -58, y: -290, width: 18, height: 280, rx: 9, fill: hell, opacity: 0.5 }, g);
  for (const y of [-262, -46]) { S('rect', { x: -72, y, width: 144, height: 18, fill: F.gelb }, g); S('rect', { x: 22, y, width: 50, height: 18, fill: '#c9a020' }, g); }
  for (const [x, y, s] of [[-20, -190, 1], [26, -130, 0.7], [-34, -100, 0.6]]) { let d = ''; for (let i = 0; i < 10; i++) { const a = (i * Math.PI) / 5 - Math.PI / 2, rr = (i % 2 ? 9 : 22) * s; d += (i ? 'L' : 'M') + (x + Math.cos(a) * rr).toFixed(1) + ' ' + (y + Math.sin(a) * rr).toFixed(1); } S('path', { d: d + 'Z', fill: F.gelb, opacity: 0.9 }, g); }
  S('ellipse', { cx: 0, cy: -300, rx: 72, ry: 16, fill: '#7a1d16' }, g);
  S('ellipse', { cx: -4, cy: -302, rx: 50, ry: 9, fill: '#5a120d' }, g);
  const L0 = [0, -302], L1 = [46, -410];
  const lunte = S('line', { x1: L0[0], y1: L0[1], x2: L1[0], y2: L1[1], stroke: '#3a2a1a', 'stroke-width': 9, 'stroke-linecap': 'round' }, g);
  const glow = S('circle', { r: 30, fill: '#ffb03b', opacity: 0.35 }, g), glut = S('circle', { r: 9, fill: '#ffd98a' }, g);
  return { g, setLunte(k, an = true) { k = clamp(k); const x = lerp(L0[0], L1[0], k), y = lerp(L0[1], L1[1], k);
    lunte.setAttribute('x2', x.toFixed(1)); lunte.setAttribute('y2', y.toFixed(1));
    zeig(glut, an); zeig(glow, an); glut.setAttribute('cx', x.toFixed(1)); glut.setAttribute('cy', y.toFixed(1)); glow.setAttribute('cx', x.toFixed(1)); glow.setAttribute('cy', y.toFixed(1)); return [x, y]; } };
}

// Sprühende Funken an einem Punkt (dauerhaft). update(t, x, y, an)
function spruehen(p, { n = 34, seed = 9, gr = 1 } = {}) {
  const g = S('g', {}, p), rnd = mulberry32(seed), P = [];
  for (let i = 0; i < n; i++) P.push({ c: S('circle', { r: ((1.6 + 2.4 * rnd()) * gr).toFixed(1), fill: FARBEN[i % 3 === 0 ? 2 : i % 2 ? 0 : 3] }, g), ph: rnd(), a: -Math.PI / 2 + (rnd() - 0.5) * 2.6, v: (90 + 170 * rnd()) * gr, life: 0.35 + 0.35 * rnd() });
  return { g, update(t, x, y, an = true) { zeig(g, an); if (!an) return;
    for (const q of P) { const u = mod(t / q.life + q.ph, 1), age = u * q.life; q.c.setAttribute('cx', (x + Math.cos(q.a) * q.v * age).toFixed(1)); q.c.setAttribute('cy', (y + Math.sin(q.a) * q.v * age + 260 * gr * age * age).toFixed(1)); q.c.setAttribute('opacity', (1 - u).toFixed(2)); } } };
}

// Explosion / Feuerwerk: radiale Funken mit Luftwiderstand und Schwerkraft. update(t, t0, x, y)
function knall(p, { n = 70, seed = 4, R = 320, farben = FARBEN, schwer = 90, dauer = 1.6, stern = true, rauch = true, gr = 1 } = {}) {
  const g = S('g', {}, p), rnd = mulberry32(seed), P = [], SM = [];
  if (rauch) for (let i = 0; i < 9; i++) SM.push({ c: S('circle', { fill: '#8a90a6' }, g), a: rnd() * 6.28, d: 0.3 + 0.7 * rnd(), r: 40 + 50 * rnd() });
  const st = stern ? S('path', {}, g) : null, fl = S('circle', { fill: '#fff6d6' }, g);
  for (let i = 0; i < n; i++) P.push({ c: S('circle', { fill: farben[i % farben.length] }, g), a: (i / n) * 6.283 + rnd() * 0.15, v: 0.55 + 0.45 * rnd(), r: (2.2 + 3.2 * rnd()) * gr });
  if (st) { let d = ''; for (let i = 0; i < 16; i++) { const a = (i * Math.PI) / 8, rr = i % 2 ? 0.38 : 1; d += (i ? 'L' : 'M') + (Math.cos(a) * rr).toFixed(3) + ' ' + (Math.sin(a) * rr).toFixed(3); } setA(st, { d: d + 'Z', fill: F.gelb }); }
  return { g, update(t, t0, x, y) { const u = t - t0; if (u < 0 || u > dauer) { g.style.display = 'none'; return; } g.style.display = '';
    const k = 1 - Math.exp(-u * 4.2);
    for (const q of P) { const rr = R * q.v * k; q.c.setAttribute('cx', (x + Math.cos(q.a) * rr).toFixed(1)); q.c.setAttribute('cy', (y + Math.sin(q.a) * rr + schwer * u * u).toFixed(1));
      q.c.setAttribute('r', (q.r * (1 - 0.5 * u / dauer)).toFixed(2)); q.c.setAttribute('opacity', clamp(1.25 - u / dauer).toFixed(2)); }
    const fu = pr(u, 0, 0.22); fl.setAttribute('cx', x.toFixed(1)); fl.setAttribute('cy', y.toFixed(1)); fl.setAttribute('r', (R * 0.45 * eo3(fu)).toFixed(1)); fl.setAttribute('opacity', (0.9 * (1 - fu)).toFixed(3));
    if (st) { const sk = pr(u, 0, 0.45); st.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${(R * 0.42 * Math.max(0.01, eo3(sk))).toFixed(2)})`); st.setAttribute('opacity', (1 - sk * sk).toFixed(3)); zeig(st, sk < 1); }
    for (const s of SM) { const sk = pr(u, 0.05, dauer); s.c.setAttribute('cx', (x + Math.cos(s.a) * R * 0.5 * s.d * eo3(sk)).toFixed(1)); s.c.setAttribute('cy', (y + Math.sin(s.a) * R * 0.3 * s.d * eo3(sk) - 60 * sk).toFixed(1));
      s.c.setAttribute('r', (s.r * (0.4 + 1.2 * eo3(sk))).toFixed(1)); s.c.setAttribute('opacity', (0.38 * (1 - sk)).toFixed(3)); } } };
}

// Rakete (Ursprung = Spitze), mit Stab
function rakete(p, farbe = '#3fa0ff') {
  const g = S('g', {}, p);
  S('rect', { x: -2.5, y: 60, width: 5, height: 120, fill: '#c9a87a' }, g);
  S('rect', { x: -13, y: 18, width: 26, height: 52, rx: 4, fill: farbe }, g); S('rect', { x: 4, y: 18, width: 9, height: 52, fill: '#000', opacity: 0.2 }, g);
  S('path', { d: 'M-13 18 L0 -4 L13 18 Z', fill: F.gelb }, g);
  return g;
}

// Kette + Vorhängeschloss (Ursprung = Schlossmitte)
function schloss(p) {
  const g = S('g', {}, p);
  const kette = (x1, y1, x2, y2) => { const n = 12, a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI; for (let i = 0; i <= n; i++) { const x = lerp(x1, x2, i / n), y = lerp(y1, y2, i / n);
    S('rect', { x: -22, y: -11, width: 44, height: 22, rx: 11, fill: 'none', stroke: i % 2 ? '#aeb6c4' : '#d7dde6', 'stroke-width': 7, transform: `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${a.toFixed(1)})` }, g); } };
  kette(-300, -170, 0, -30); kette(300, -170, 0, -30);
  S('path', { d: 'M-34 -10 L-34 -48 Q-34 -86 0 -86 Q34 -86 34 -48 L34 -10', fill: 'none', stroke: '#c9d1d9', 'stroke-width': 14 }, g);
  S('rect', { x: -60, y: -18, width: 120, height: 100, rx: 18, fill: '#f0b52a' }, g); S('rect', { x: 20, y: -18, width: 40, height: 100, rx: 18, fill: '#c98f12', opacity: 0.6 }, g);
  S('circle', { cx: 0, cy: 22, r: 12, fill: '#3a2a10' }, g); S('rect', { x: -5, y: 26, width: 10, height: 30, rx: 4, fill: '#3a2a10' }, g);
  return g;
}

// Kalender-Kachel mit Zahl (Ziffern sind erlaubt). Ursprung = Mitte.
function kachel(p, zahl, { w = 108, h = 92, fill = '#e9e4d6', ink = F.tinte, size = 50 } = {}) {
  const g = S('g', {}, p), bg = S('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 14, fill }, g);
  const tx = S('text', { x: 0, y: size * 0.36, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': size, fill: ink }, g, String(zahl));
  return { g, bg, tx };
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

// ---------- Kalender-Raster (Dezember 2026 beginnt am Dienstag; Montag zuerst → 1. Dezember = Platz 1)
const GX = 120, GY = 712, CW = 120, CH = 104;
const zelle = (i) => [GX + (i % 7) * CW + CW / 2, GY + Math.floor(i / 7) * CH + CH / 2];
const SPEZ = [[390, 830], [650, 1080], [910, 590]];

async function build() {
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const { svg, defs } = buehne2d({});

  // Szene A: Nachtstraße mit Böller
  const As = S('g', {}, svg);
  nacht(As, defs, 'a', { himmel: [[0, '#07122a'], [0.6, '#1b2f5c'], [1, '#3a3f78']], haus: '#0c1a33', seed: 3 });
  const lat = S('g', {}, As); S('rect', { x: 930, y: 680, width: 14, height: 580, fill: '#1a2238' }, lat); S('path', { d: 'M937 690 Q937 650 880 650 L850 650', stroke: '#1a2238', 'stroke-width': 12, fill: 'none' }, lat);
  S('circle', { cx: 846, cy: 668, r: 110, fill: '#ffd98a', opacity: 0.1 }, lat); S('circle', { cx: 846, cy: 668, r: 50, fill: '#ffd98a', opacity: 0.22 }, lat); S('ellipse', { cx: 846, cy: 662, rx: 34, ry: 14, fill: '#fff1c6' }, lat);
  const rg = S('radialGradient', { id: 'glowA' }, defs); S('stop', { offset: 0, 'stop-color': '#ffb03b', 'stop-opacity': 1 }, rg); S('stop', { offset: 1, 'stop-color': '#ffb03b', 'stop-opacity': 0 }, rg);
  const glowA = S('circle', { cx: 540, cy: 1000, r: 460, fill: 'url(#glowA)', opacity: 0 }, As);
  const bA = S('g', { transform: 'translate(540,1232) scale(1.22)' }, As), BA = boeller(bA);
  const sprA = spruehen(As, { n: 40, seed: 9, gr: 1.25 });
  const fetzen = S('g', {}, As), FZ = []; { const r = mulberry32(21); for (let i = 0; i < 26; i++) FZ.push({ e: S('rect', { width: (10 + 16 * r()).toFixed(1), height: (8 + 10 * r()).toFixed(1), rx: 2, fill: i % 3 ? '#e8392b' : F.gelb }, fetzen), a: -Math.PI / 2 + (r() - 0.5) * 3, v: 380 + 520 * r(), w: (r() - 0.5) * 900 }); }
  const KA_ = knall(As, { n: 90, seed: 4, R: 430, schwer: 160, dauer: 1.9, gr: 1.5 });

  // Szene B: Feuerwerks-Karton mit Raketen
  const Bs = S('g', {}, svg);
  S('rect', { x: -500, y: -200, width: 2100, height: 2400, fill: verlauf(defs, 'bh', [[0, '#2a0f1e'], [0.6, '#5a1a2a'], [1, '#8a2b2b']]) }, Bs);
  S('rect', { x: -500, y: -200, width: 2100, height: 2400, fill: 'url(#fl-punkte)' }, Bs);
  S('rect', { x: -500, y: 1160, width: 2100, height: 900, fill: '#5a3418' }, Bs); S('rect', { x: -500, y: 1160, width: 2100, height: 16, fill: '#7a4a24' }, Bs);
  { const r = mulberry32(12); for (let i = 0; i < 14; i++) S('rect', { x: -500, y: (1190 + i * 26 + r() * 8).toFixed(1), width: 2100, height: 2, fill: '#3e220e', opacity: 0.6 }, Bs); }
  const rakB = []; [[410, '#3fa0ff', -8], [540, '#2fc27b', 0], [670, '#ff6bd5', 7], [475, '#ffd33d', -3], [605, '#7fe3ff', 4]].forEach(([x, f, r], i) => { const g = S('g', {}, Bs); rakete(g, f); rakB.push({ g, x, r, y: i < 3 ? 660 : 720 }); });
  S('path', { d: 'M300 860 L780 860 L840 810 L360 810 Z', fill: '#e2b46e' }, Bs);
  S('path', { d: 'M780 860 L840 810 L840 1110 L780 1160 Z', fill: '#a8763a' }, Bs);
  S('rect', { x: 300, y: 860, width: 480, height: 300, fill: '#d29a52' }, Bs);
  S('rect', { x: 300, y: 860, width: 480, height: 24, fill: '#b98440' }, Bs);
  const wt_ = S('g', { transform: 'translate(540,1020)' }, Bs); S('path', { d: 'M0 -92 L92 70 L-92 70 Z', fill: F.gelb, stroke: F.tinte, 'stroke-width': 10, 'stroke-linejoin': 'round' }, wt_);
  { let d = ''; for (let i = 0; i < 16; i++) { const a = (i * Math.PI) / 8, rr = i % 2 ? 14 : 36; d += (i ? 'L' : 'M') + (Math.cos(a) * rr).toFixed(1) + ' ' + (18 + Math.sin(a) * rr).toFixed(1); } S('path', { d: d + 'Z', fill: F.tinte }, wt_); }
  const schB = S('g', {}, Bs); schloss(schB);

  // Szene C: Kalender
  const Cs = S('g', {}, svg);
  S('rect', { x: -500, y: -200, width: 2100, height: 2400, fill: verlauf(defs, 'ch', [[0, '#062b2e'], [0.6, '#0e4c50'], [1, '#1f7a78']]) }, Cs);
  S('rect', { x: -500, y: -200, width: 2100, height: 2400, fill: 'url(#fl-punkte)' }, Cs);
  S('rect', { x: 108, y: 618, width: 880, height: 640, rx: 26, fill: '#000', opacity: 0.25 }, Cs);
  S('rect', { x: 96, y: 600, width: 888, height: 646, rx: 26, fill: '#f5f2e9' }, Cs);
  S('path', { d: 'M96 626 Q96 600 122 600 L958 600 Q984 600 984 626 L984 690 L96 690 Z', fill: F.rot }, Cs);
  for (const x of [250, 830]) S('rect', { x: x - 10, y: 570, width: 20, height: 56, rx: 10, fill: '#3a3f4e' }, Cs);
  const cellG = S('g', {}, Cs), ZC = [];
  for (let d = 1; d <= 31; d++) { const [x, y] = zelle(d), k = kachel(S('g', {}, cellG), d); ZC.push({ ...k, x, y, d }); }
  const JAN = [1, 2, 3].map((d, i) => { const [x, y] = zelle(32 + i), k = kachel(S('g', {}, cellG), d, { fill: '#d6dbe3', ink: '#8a93a6' }); return { ...k, x, y, d }; });
  const heute = S('rect', { width: 118, height: 102, rx: 18, fill: 'none', stroke: F.gelb, 'stroke-width': 9 }, Cs);
  const ringC = [S('circle', { fill: 'none', stroke: '#2fc27b', 'stroke-width': 9 }, Cs), S('circle', { fill: 'none', stroke: '#2fc27b', 'stroke-width': 9 }, Cs)];

  // Szene D: Rakete am Nachthimmel
  const Ds = S('g', {}, svg);
  nacht(Ds, defs, 'd', { himmel: [[0, '#0d0624'], [0.6, '#2c1450'], [1, '#5b2a86']], haus: '#1a0d33', licht: '#ffb45e', seed: 8 });
  const rD = S('g', {}, Ds); rakete(rD, '#ff5a3c');
  const sprD = spruehen(Ds, { n: 26, seed: 15, gr: 0.9 });
  const KD1 = knall(Ds, { n: 130, seed: 5, R: 400, schwer: 120, dauer: 1.8, stern: false, rauch: false, farben: ['#ffd33d', '#ff9a2e', '#ffffff'], gr: 1.3 });
  const KD2 = knall(Ds, { n: 80, seed: 6, R: 240, schwer: 110, dauer: 1.6, stern: false, rauch: false, farben: ['#7fe3ff', '#ff6bd5', '#ffffff'], gr: 1.1 });

  // Szene E: Geld
  const Es = S('g', {}, svg);
  S('rect', { x: -500, y: -200, width: 2100, height: 2400, fill: verlauf(defs, 'eh', [[0, '#2a0812'], [0.6, '#5c1424'], [1, '#8a1f2f']]) }, Es);
  S('rect', { x: -500, y: -200, width: 2100, height: 2400, fill: 'url(#fl-punkte)' }, Es);
  S('rect', { x: -500, y: 1235, width: 2100, height: 900, fill: '#3a0c18' }, Es);
  const STAPEL = [[180, 0.45], [290, 0.7], [400, 0.85], [520, 1.0], [640, 0.9], [760, 0.65], [870, 0.5]].map(([x, f]) => {
    const g = S('g', {}, Es); S('ellipse', { cx: 0, cy: 6, rx: 58, ry: 14, fill: '#000', opacity: 0.3 }, g);
    const body = S('rect', { x: -50, width: 100, fill: '#e3a923' }, g), lines = S('g', {}, g), top = S('ellipse', { cx: 0, rx: 50, ry: 14, fill: '#ffd34d' }, g), topI = S('ellipse', { cx: 0, rx: 34, ry: 8, fill: '#f0bb2a' }, g);
    g.setAttribute('transform', `translate(${x},1235)`); return { g, body, lines, top, topI, f, x, n: -1 }; });
  const scheine = S('g', {}, Es), SCH = []; { const r = mulberry32(33); for (let i = 0; i < 22; i++) { const g = S('g', {}, scheine); S('rect', { x: -44, y: -24, width: 88, height: 48, rx: 5, fill: '#5fbf86' }, g); S('rect', { x: -36, y: -16, width: 72, height: 32, rx: 4, fill: 'none', stroke: '#3c8a5c', 'stroke-width': 3 }, g); S('circle', { r: 10, fill: '#3c8a5c' }, g);
    SCH.push({ g, x: 100 + r() * 880, d: r() * 1.4, v: 300 + 260 * r(), w: (r() - 0.5) * 300, ph: r() * 6.3 }); } }
  const maxL = S('line', { x1: 120, x2: 960, stroke: F.gelb, 'stroke-width': 7, 'stroke-dasharray': '26 16', 'stroke-linecap': 'round' }, Es);

  // Szene F: Stadtplan von oben
  const Fs = S('g', {}, svg);
  S('rect', { x: -800, y: -400, width: 2700, height: 2800, fill: '#16223a' }, Fs);
  const zp = S('pattern', { id: 'zone', width: 26, height: 26, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, defs); S('rect', { width: 13, height: 26, fill: '#ff4b33', opacity: 0.55 }, zp);
  { const r = mulberry32(44); const STR = [-300, 0, 260, 520, 780, 1040, 1300];
    for (const x of STR) S('rect', { x: x - 18, y: -400, width: 36, height: 2800, fill: '#2c3b5a' }, Fs);
    for (let y = 200; y < 1900; y += 250) S('rect', { x: -800, y: y - 18, width: 2700, height: 36, fill: '#2c3b5a' }, Fs);
    for (let i = 0; i < STR.length - 1; i++) for (let y = 200; y < 1700; y += 250) { const x0 = STR[i] + 30, x1 = STR[i + 1] - 30, y0 = y + 30;
      const n = 1 + Math.floor(r() * 3); for (let j = 0; j < n; j++) { const bx = lerp(x0, x1, j / n) + 6, bw = (x1 - x0) / n - 12; S('rect', { x: bx.toFixed(0), y: (y0 + r() * 20).toFixed(0), width: bw.toFixed(0), height: (150 + r() * 30).toFixed(0), rx: 10, fill: r() < 0.5 ? '#2a3a5c' : '#33476e' }, Fs); } } }
  { const g = S('g', { transform: 'translate(390,830)' }, Fs), r = mulberry32(46); S('rect', { x: -110, y: -110, width: 220, height: 220, rx: 14, fill: '#16223a' }, g); for (let i = 0; i < 9; i++) S('rect', { x: (-90 + (i % 3) * 62).toFixed(0), y: (-90 + Math.floor(i / 3) * 62).toFixed(0), width: 52, height: 52, rx: 6, fill: r() < 0.5 ? '#d9764a' : '#c4603a' }, g); }
  { const g = S('g', { transform: 'translate(650,1080)' }, Fs); S('rect', { x: -26, y: -95, width: 52, height: 190, rx: 6, fill: '#b98a5a' }, g); S('rect', { x: -75, y: -45, width: 150, height: 52, rx: 6, fill: '#b98a5a' }, g); S('rect', { x: -12, y: -95, width: 24, height: 190, fill: '#8a6440', opacity: 0.5 }, g); }
  { const g = S('g', { transform: 'translate(910,590)' }, Fs); S('rect', { x: -95, y: -80, width: 190, height: 160, rx: 10, fill: '#e8edf5' }, g); S('rect', { x: -40, y: -30, width: 80, height: 60, rx: 6, fill: '#7fbf8f' }, g); }
  const ZONEN = SPEZ.map(([x, y]) => { const g = S('g', {}, Fs); S('circle', { r: 170, fill: 'url(#zone)' }, g); S('circle', { r: 170, fill: 'none', stroke: '#ff4b33', 'stroke-width': 10 }, g); return { g, x, y }; });
  const KF_ = [[200, 420], [620, 360], [180, 1300], [820, 1400], [1050, 1050], [520, 1500]].map(([x, y], i) => ({ k: knall(Fs, { n: 44, seed: 60 + i, R: 170, schwer: 60, dauer: 1.3, stern: false, rauch: false, farben: [FARBEN[i % 7], '#ffffff', F.gelb], gr: 1.4 }), x, y, t0: i * 0.17 }));

  // Szene G: Böller-Packung
  const Gs = S('g', {}, svg);
  S('rect', { x: -500, y: -200, width: 2100, height: 2400, fill: verlauf(defs, 'gh', [[0, '#2b1036'], [0.6, '#6a2440'], [1, '#c4552a']]) }, Gs);
  S('rect', { x: -500, y: -200, width: 2100, height: 2400, fill: 'url(#fl-punkte)' }, Gs);
  S('rect', { x: -500, y: 1210, width: 2100, height: 900, fill: '#3a1a22' }, Gs);
  S('ellipse', { cx: 560, cy: 1214, rx: 330, ry: 24, fill: '#000', opacity: 0.35 }, Gs);
  S('path', { d: 'M820 700 L880 650 L880 1150 L820 1210 Z', fill: '#9c241b' }, Gs);
  S('path', { d: 'M260 700 L820 700 L880 650 L320 650 Z', fill: '#ff6a4a' }, Gs);
  S('rect', { x: 260, y: 700, width: 560, height: 510, fill: '#e0392b' }, Gs);
  S('path', { d: 'M260 860 L820 760 L820 840 L260 940 Z', fill: F.gelb }, Gs);
  { let d = ''; for (let i = 0; i < 18; i++) { const a = (i * Math.PI) / 9, rr = i % 2 ? 40 : 96; d += (i ? 'L' : 'M') + (690 + Math.cos(a) * rr).toFixed(1) + ' ' + (950 + Math.sin(a) * rr).toFixed(1); } S('path', { d: d + 'Z', fill: '#ffd98a' }, Gs); }
  const etik = S('g', { transform: 'translate(445,1095)' }, Gs);
  S('rect', { x: -130, y: -62, width: 260, height: 124, rx: 10, fill: '#fbfaf4' }, etik); S('rect', { x: -130, y: -62, width: 260, height: 124, rx: 10, fill: 'none', stroke: F.tinte, 'stroke-width': 6 }, etik);
  S('rect', { x: -112, y: -44, width: 88, height: 88, rx: 10, fill: F.tinte }, etik);
  for (let i = 0; i < 4; i++) S('rect', { x: -6, y: -36 + i * 22, width: i === 3 ? 70 : 112, height: 9, rx: 4, fill: '#c7c9cf' }, etik);
  const KG31 = kachel(S('g', {}, Gs), 31, { fill: '#2fc27b', ink: '#ffffff' }), KG1 = kachel(S('g', {}, Gs), 1, { fill: '#2fc27b', ink: '#ffffff' });
  const lupe = S('g', {}, Gs); S('rect', { x: 70, y: 70, width: 34, height: 150, rx: 16, fill: F.gelb, transform: 'rotate(-45)' }, lupe);
  S('circle', { r: 100, fill: '#dff3ff', opacity: 0.18 }, lupe); S('circle', { r: 100, fill: 'none', stroke: '#2a2f3d', 'stroke-width': 20 }, lupe); S('path', { d: 'M-62 -40 Q-50 -70 -18 -82', fill: 'none', stroke: '#fff', 'stroke-width': 9, 'stroke-linecap': 'round', opacity: 0.7 }, lupe);

  // Szene H: Bitte (Marken-Blau)
  const Hs = S('g', {}, svg);
  S('rect', { x: -500, y: -200, width: 2100, height: 2400, fill: F.marke }, Hs); S('rect', { x: -500, y: -200, width: 2100, height: 2400, fill: 'url(#fl-punkte)' }, Hs);
  S('rect', { x: -500, y: 1240, width: 2100, height: 900, fill: '#123f7c' }, Hs);
  const h1 = S('g', { transform: 'translate(300,1180) scale(0.95)' }, Hs), BH = boeller(h1); const tipH = BH.setLunte(0.75);
  const sprH = spruehen(Hs, { n: 26, seed: 19, gr: 1 });
  const h2 = S('g', {}, Hs); S('rect', { x: -120, y: -150, width: 240, height: 300, rx: 22, fill: '#f5f2e9' }, h2); S('path', { d: 'M-120 -128 Q-120 -150 -98 -150 L98 -150 Q120 -150 120 -128 L120 -80 L-120 -80 Z', fill: F.rot }, h2);
  S('text', { x: 0, y: 70, 'text-anchor': 'middle', 'font-family': 'FF Inter Display', 'font-weight': 900, 'font-size': 150, fill: F.tinte }, h2, '31');
  const ringH = [S('circle', { fill: 'none', stroke: F.gelb, 'stroke-width': 10 }, Hs), S('circle', { fill: 'none', stroke: F.gelb, 'stroke-width': 10 }, Hs)];

  const fab = fabrik(svg), fl = flut(svg);
  const blitz = S('rect', { width: 1080, height: 1920, fill: '#fff8e0', opacity: 0 }, svg);

  // ---------- Text (HTML)
  const ov = new Overlay(DATA, { chip: 'Kleingedruckt', folge: 12 });
  const kopf = 'DEIN BÖLLER<br><span class="y">ZU FRÜH?</span>';
  ov.block({ html: kopf, top: 335, tIn: -1, tOut: t50 - 0.12 }); ov.block({ html: kopf, top: 335, tIn: tJ + 0.25, tOut: 99 });
  ov.block({ cls: 'ro', top: 345, tIn: t50 + 0.12, tOut: tB - 0.12, html: '<div class="l">KANN DICH KOSTEN</div><div class="v"><span class="y">50.000 €</span></div><div class="z">BIS ZU</div>' });
  ov.block({ cls: 'hl s', top: 350, tIn: tB + 0.2, tOut: tSpreng - 0.3, html: 'STRENG<br><span class="y">GEREGELT</span>' });
  ov.block({ cls: 'hl xs', top: 360, tIn: tSpreng, tOut: tC - 0.12, html: 'IM SPRENGSTOFF-<br><span class="y">RECHT</span>' });
  ov.block({ cls: 'hl s', top: 350, tIn: tC + 0.25, tOut: tZwei - 0.3, html: 'WANN DARFST<br><span class="y">DU ZÜNDEN?</span>' });
  ov.block({ cls: 'hl s', top: 350, tIn: tZwei, tOut: tD - 0.12, html: 'NUR AN<br><span class="y">2 TAGEN</span>' });
  ov.block({ cls: 'hl s', top: 350, tIn: tD + 0.15, tOut: tOrd - 0.3, html: 'JEDER KNALL<br><span class="y">VORHER</span>' });
  ov.stamp({ text: 'VERBOTEN', kind: 'rot', top: 410, tIn: tOrd, tOut: tE - 0.15 });
  ov.block({ cls: 'hl s', top: 350, tIn: tE + 0.15, tOut: tBis - 0.25, html: 'DIE <span class="y">STRAFE</span>:' });
  const b50 = ov.block({ cls: 'ro', top: 345, tIn: tBis, tOut: tF - 0.12, html: '<div class="l">BUSSGELD BIS ZU</div><div class="v"><span class="y"><span class="n">0</span> €</span></div><div class="z">HÖCHSTRAHMEN</div>' });
  ov.block({ cls: 'hl s', top: 350, tIn: tF + 0.15, tOut: tSilF - 0.25, html: 'VIELE<br><span class="y">STÄDTE</span>' });
  ov.block({ cls: 'hl s', top: 350, tIn: tSilF, tOut: tZonen - 0.3, html: 'SOGAR AN<br><span class="y">SILVESTER</span>' });
  ov.block({ cls: 'hl s', top: 350, tIn: tZonen, tOut: tG - 0.12, html: 'VERBOTS-<br><span class="y">ZONEN</span>' });
  ov.block({ cls: 'hl s', top: 350, tIn: tTrick, tOut: tF2 - 0.3, html: 'DER <span class="y">TRICK</span>:' });
  ov.block({ cls: 'ro', top: 345, tIn: tF2, tOut: tH - 0.12, html: '<div class="l">STEHT AUF DER PACKUNG</div><div class="v"><span class="y">F2</span></div><div class="z">NUR SILVESTER + NEUJAHR</div>' });
  const bT = ov.block({ cls: 'tipp', top: 340, tIn: tH + 0.15, tOut: tI - 0.12, html: '<div class="l">CREW, WER KNALLT SCHON?</div><div class="row">' + [['1', 'SCHON JETZT'], ['2', 'ERST SILVESTER']].map(([a, b]) => `<div class="k"><b>${a}</b><span>${b}</span></div>`).join('') + '</div>' });
  ov.block({ top: 335, tIn: tI + 0.2, tOut: tJ - 0.1, html: 'MEHR <span class="y">FAKTEN</span>' });
  ov.block({ cls: 'hl xs', top: 478, tIn: tI + 0.34, tOut: tJ - 0.1, html: 'FRISCH AUS DER FABRIK' });
  const AN = {}, an = (n) => (AN[n] = anker2d(-500, -500));
  ov.tag({ html: 'HEUTE', cls: 'yel', anchor: an('heute'), off: [-60, -150], tIn: tC + 0.5, tOut: tZwei - 0.1 });
  ov.tag({ html: 'SILVESTER', cls: 'yel', anchor: an('sil'), off: [-150, -190], tIn: tSil, tOut: tD - 0.14 });
  ov.tag({ html: 'NEUJAHR', cls: 'yel', anchor: an('neu'), off: [150, -190], tIn: tNeu, tOut: tD - 0.14 });
  ov.tag({ html: 'OBERGRENZE', cls: 'yel', anchor: an('max'), off: [0, -110], tIn: tHoch + 0.1, tOut: tF - 0.14 });
  ov.tag({ html: 'VERBOTSZONE', cls: 'red', anchor: an('zone'), off: [60, -120], tIn: tZonen + 0.1, tOut: tG - 0.14 });
  ov.tag({ html: 'KATEGORIE F2', cls: 'yel', anchor: an('etik'), off: [0, -150], tIn: tPack, tOut: tH - 0.14 });
  const T = { n50: b50.el.querySelector('.n'), kacheln: [...bT.el.querySelectorAll('.k b')] };

  return { As, BA, bA, glowA, sprA, FZ, KA_, blitz, Bs, rakB, schB, Cs, ZC, JAN, heute, ringC, Ds, rD, sprD, KD1, KD2, Es, STAPEL, SCH, maxL,
    Fs, ZONEN, KF_, Gs, KG31, KG1, lupe, Hs, sprH, tipH, h2, ringH, fab, fl, ov, T, AN, sounds: SOUNDS };
}

const fmt = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

function frame(t, c) {
  const s = szene(t), tau = t >= tJ ? t - DUR : t, A = c.AN;
  zeig(c.As, s === 'A'); zeig(c.Bs, s === 'B'); zeig(c.Cs, s === 'C'); zeig(c.Ds, s === 'D'); zeig(c.Es, s === 'E'); zeig(c.Fs, s === 'F'); zeig(c.Gs, s === 'G'); zeig(c.Hs, s === 'H');
  zeig(c.fab.g, s === 'I'); if (s === 'I') c.fab.update(t);
  let bl = 0;
  const set = (n, p) => { A[n].x = p[0]; A[n].y = p[1]; };

  if (s === 'A') {
    const K = atmen(kam(KA, tau), t); setze(c.As, K);
    const tx = t50 - 0.04, vor = tau < tx;
    const k = lerp(1, 0.06, clamp((tau + 3) / (tx + 3)));          // Lunte brennt von tau = −3 bis zur Explosion herunter
    const [lx, ly] = c.BA.setLunte(k, vor);
    zeig(c.bA, vor);
    c.sprA.update(t, 540 + lx * 1.22, 1232 + ly * 1.22, vor);
    c.glowA.setAttribute('opacity', (vor ? 0.05 + 0.03 * Math.sin(t * 23) : 0.3 * (1 - pr(tau, tx, 1.2))).toFixed(3));
    c.KA_.update(tau, tx, 540, 1060);
    c.FZ.forEach((f) => { const u = tau - tx; if (u < 0 || u > 1.6) { f.e.style.display = 'none'; return; } f.e.style.display = '';
      f.e.setAttribute('transform', `translate(${(540 + Math.cos(f.a) * f.v * u * 0.8).toFixed(1)},${(1080 + Math.sin(f.a) * f.v * u + 700 * u * u).toFixed(1)}) rotate(${(f.w * u).toFixed(1)})`); f.e.setAttribute('opacity', (1 - u / 1.6).toFixed(2)); });
    bl = tau >= tx ? 0.85 * (1 - pr(tau, tx, 0.28)) : 0;
  }
  if (s === 'B') {
    setze(c.Bs, atmen(kam(KB, t), t));
    c.rakB.forEach((r, i) => { const k = eo3(pr(t, tB + 0.05 + 0.07 * i, 0.5)), weg = eio(pr(t, tStreng + 0.2 + 0.05 * i, 0.4)); tf(r.g, r.x, lerp(r.y + 260, r.y, k) + 190 * weg, 1, (r.r + 2 * Math.sin(t * 1.3 + i)) * (1 - weg)); });
    const k = pr(t, tStreng, 0.4); zeig(c.schB, t >= tStreng); tf(c.schB, 540, lerp(760, 1000, eo3(k)) - 6 * puls(t, tStreng + 0.4, 0.25), 1, 0);
  }
  if (s === 'C') {
    const K = atmen(kam(KC, t), t); setze(c.Cs, K);
    c.ZC.forEach((z, i) => { const kk = Math.max(0.001, back(pr(t, tC + 0.05 + 0.012 * i, 0.3), 1.6));
      if (z.d <= 30) { const rk = pr(t, tZwei + 0.02 * (z.d - 1), 0.25); z.bg.setAttribute('fill', rk > 0 ? (rk >= 1 ? '#f2b3a6' : '#eecbbf') : '#e9e4d6'); z.tx.setAttribute('fill', rk > 0.5 ? '#b0503e' : F.tinte); tf(z.g, z.x, z.y, kk); }
      else { const g = pr(t, tSil, 0.3); z.bg.setAttribute('fill', g > 0 ? '#2fc27b' : '#e9e4d6'); z.tx.setAttribute('fill', g > 0 ? '#ffffff' : F.tinte); tf(z.g, z.x, z.y, kk * (1 + 0.15 * puls(t, tSil, 0.4))); } });
    c.JAN.forEach((z, i) => { const kk = Math.max(0.001, back(pr(t, tC + 0.05 + 0.012 * (31 + i), 0.3), 1.6)), g = i === 0 ? pr(t, tNeu, 0.3) : 0;
      z.bg.setAttribute('fill', g > 0 ? '#2fc27b' : '#d6dbe3'); z.tx.setAttribute('fill', g > 0 ? '#ffffff' : '#8a93a6'); tf(z.g, z.x, z.y, kk * (1 + (i === 0 ? 0.15 * puls(t, tNeu, 0.4) : 0))); });
    const [hx, hy] = zelle(9); c.heute.setAttribute('x', hx - 59); c.heute.setAttribute('y', hy - 51); c.heute.setAttribute('opacity', pr(t, tC + 0.45, 0.25).toFixed(3));
    [[zelle(31), tSil], [zelle(32), tNeu]].forEach(([[x, y], t0], i) => { const r = c.ringC[i]; zeig(r, t >= t0); r.setAttribute('cx', x); r.setAttribute('cy', y); r.setAttribute('r', (78 - 10 * eo3(pr(t, t0, 0.35))).toFixed(1)); });
    set('heute', schirm(K, hx, hy - 50)); set('sil', schirm(K, zelle(31)[0], zelle(31)[1] - 46)); set('neu', schirm(K, zelle(32)[0], zelle(32)[1] - 46));
  }
  if (s === 'D') {
    setze(c.Ds, atmen(kam(KD, t), t));
    const t0 = tKnall - 0.1, k = pr(t, t0, 0.65), fliegt = t >= t0 && k < 1;
    const x = lerp(300, 380, eio(k)), y = lerp(1080, 700, 1 - (1 - k) * (1 - k));
    zeig(c.rD, t < t0 || fliegt); tf(c.rD, x, y, 1.1, 6);
    c.sprD.update(t, x - 2, y + 200, fliegt);
    c.KD1.update(t, t0 + 0.65, 380, 700);
    c.KD2.update(t, t0 + 1.25, 720, 600);
  }
  if (s === 'E') {
    const K = atmen(kam(KE, t), t); setze(c.Es, K);
    const g = eo3(pr(t, t50b - 0.3, 0.95)), basis = 0.18 * eo3(pr(t, tE + 0.1, 0.5));
    let topMax = 1235;
    c.STAPEL.forEach((st) => { const h = 16 + 400 * st.f * (basis + 0.82 * g), y = -h; st.body.setAttribute('y', y.toFixed(1)); st.body.setAttribute('height', h.toFixed(1));
      st.top.setAttribute('cy', y.toFixed(1)); st.topI.setAttribute('cy', y.toFixed(1));
      const n = Math.floor(h / 18); if (n !== st.n) { while (st.lines.firstChild) st.lines.removeChild(st.lines.firstChild); for (let i = 1; i < n; i++) S('rect', { x: -50, y: -i * 18, width: 100, height: 3, fill: '#c48a14', opacity: 0.7 }, st.lines); st.n = n; }
      topMax = Math.min(topMax, 1235 + y); });
    c.SCH.forEach((q) => { const u = t - tBis - q.d * 0.5; if (u < 0) { q.g.style.display = 'none'; return; }
      const y = 600 + q.v * u * 0.8, x = q.x + 40 * Math.sin(u * 2.2 + q.ph); if (y > 1260) { q.g.style.display = 'none'; return; } q.g.style.display = ''; q.g.setAttribute('opacity', clamp(u / 0.25).toFixed(2)); tf(q.g, x, y, 1, (q.w * u) % 360); });
    const mk = pr(t, tHoch, 0.4); zeig(c.maxL, t >= tHoch); c.maxL.setAttribute('y1', (topMax - 14).toFixed(1)); c.maxL.setAttribute('y2', (topMax - 14).toFixed(1));
    c.maxL.setAttribute('x2', lerp(120, 960, Math.max(0.001, eo3(mk))).toFixed(1));
    set('max', schirm(K, 540, topMax - 14));
    c.T.n50.textContent = fmt(50000 * eo3(pr(t, t50b - 0.3, 0.9)));
  }
  if (s === 'F') {
    const K = atmen(kam(KF, t), t); setze(c.Fs, K);
    c.ZONEN.forEach((z, i) => { const k = back(pr(t, tZonen + 0.2 * i, 0.4), 1.6); zeig(z.g, t >= tZonen + 0.2 * i); tf(z.g, z.x, z.y, Math.max(0.001, k) * (1 + 0.03 * Math.sin(t * 4 + i))); });
    c.KF_.forEach((f) => f.k.update(t, tSilF + f.t0, f.x, f.y));
    set('zone', schirm(K, SPEZ[0][0] + 170, SPEZ[0][1]));
  }
  if (s === 'G') {
    const K = atmen(kam(KG, t), t); setze(c.Gs, K);
    const ein = eo3(pr(t, tF2, 0.45)), aus = eo3(pr(t, tSilG - 0.1, 0.45));
    zeig(c.lupe, t >= tF2 - 0.01); tf(c.lupe, lerp(lerp(1100, 445, ein), 1250, aus), lerp(lerp(1300, 1095, ein), 1150, aus), 1, 0);
    [[c.KG31, 645], [c.KG1, 765]].forEach(([k, x], i) => { const kk = back(pr(t, tSilG + 0.15 * i, 0.35), 1.6); zeig(k.g, t >= tSilG + 0.15 * i); tf(k.g, x, 1095, Math.max(0.001, kk)); });
    set('etik', schirm(K, 445, 1095 - 62));
  }
  if (s === 'H') {
    const K = atmen(kam(KH, t), t), ein = (t0) => back(pr(t, t0, 0.4), 1.4);
    setze(c.Hs, K);
    c.sprH.update(t, 300 + c.tipH[0] * 0.95, 1180 + c.tipH[1] * 0.95, true);
    const p1 = puls(t, tWer, 0.45), p2 = puls(t, tDez, 0.45);
    tf(c.h2, 780, 1030, (1 + 0.08 * p2) * Math.max(0.001, ein(tH + 0.3)));
    [[300, 1030, p1, tWer], [780, 1030, p2, tDez]].forEach(([x, y, p, t0], i) => { const r = c.ringH[i]; if (t < t0) { r.style.display = 'none'; return; } r.style.display = '';
      r.setAttribute('cx', x); r.setAttribute('cy', y); r.setAttribute('r', (210 + 18 * p).toFixed(1)); r.setAttribute('opacity', (1 - 0.6 * pr(t, t0 + 0.4, 0.4)).toFixed(2)); });
    c.T.kacheln.forEach((k, i) => (k.style.transform = `scale(${(1 + 0.12 * (i ? p2 : p1)).toFixed(4)})`));
  }

  c.blitz.setAttribute('opacity', bl.toFixed(3)); zeig(c.blitz, bl > 0.002);

  // Farbflut
  let fk = 0, ff = FLUTEN[0]; for (const f of FLUTEN) { const k = (t - (f[0] - 0.2)) / 0.4; if (k > 0 && k < 1) { fk = k; ff = f; } }
  c.fl(fk, ff[1], ff[2]);

  c.ov.update(t, null, KAM2D);
}

boot({ DUR, build, frame });
