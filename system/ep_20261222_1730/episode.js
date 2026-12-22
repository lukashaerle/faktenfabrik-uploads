// EPISODE (STIL FLACH, Nachtlauf 22.12.2026 17:30) – Mythos oder Fakt? #26: „Schmilzt ein Schneemann mit Jacke schneller?“ → MYTHOS (Auflösung erst am Ende).
// Quellen: Technisches Museum Wien, Experiment „Kühle Haube“ (Eiswürfel mit/ohne Eierwärmer; die Haube erzeugt keine Wärme, sie hält die warme Umgebungsluft ab,
//          faserige Stoffe mit Luft-Zwischenräumen dämmen; „hält … auch das Eis länger kalt“). TU Wien 30.12.2025 (Schneemann: Details schmelzen zuerst, Rumpf hält länger).
//          Kein Messwert: Das Schmelzen am Ende ist Darstellung, keine Messung.
// PLAN (eine Handlung pro Absatz, Bewegung startet auf dem Wort), 17:30 an geradem Tag = MIT Kaltstart (K8):
//  0 Kalt      F2 · 0,8 s Makro im Stoff: rote Wärmeteilchen prallen an den Fasern ab, Blitz, dann
//  1 Hook      A · Tauwetter-Garten, Thermometer steigt auf +5 („5“), zwei Schneemänner tropfen; „Schneemann“: näher, „Jacke“: der rechte in Daunenjacke groß.
//  2 Frage     B · Beide rutschen ins Bild, Wahl-Block MYTHOS?/FAKT?; „Was“: nah, beide wippen.
//  3 Dafür     C · Spaziergänger im Schneefall; „Jacke“: Reißverschluss zu; „warm“: warmes Leuchten um ihn.
//  4 Woher     D · Wärmebild: Körper glüht, „dir“: Wärmewellen aus dem Körper bleiben in der Jacke; „nicht“: leere Jacke am Bügel, Thermometer bleibt bei 5.
//  5 Versuch   E · Labortisch: „zwei“ zwei Eiswürfel in Eierbechern, „Eierwärmer“: Strickhaube senkt sich über den rechten.
//  6 Luft      F · Warme Luftteilchen fliegen auf den nackten Würfel (Tropfen) und prallen an der Haube ab; „Fasern“: Sturzflug in den Stoff (Wow).
//  7 Bitte     G · Marken-Blau, beide Schneemänner neigen sich bei Mythos/Fakt.
//  8 Urteil    H · Stempel MYTHOS; „Jacke“: Wärmepfeile von außen prallen ab; „beide“: Pfeil von innen prallt auch ab.
//  9 Ergebnis  I · Zeitraffer (Darstellung): ohne Jacke sackt zusammen, mit Jacke hält länger; „Mehr“: Fabrik-Abspann.
// 10 Loop      · „Also“ → zurück in den Garten (Startbild).
import { boot } from '../stil3d/core/boot.js';
import { Overlay } from '../stil3d/core/overlay.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { clamp, lerp, pr, sstep, eo3, eio, back, mulberry32 } from '../stil3d/core/util.js';
import { S, F, buehne2d, KAM2D, flut, berge } from '../flach/flach.js';
import { mod, puls, zeig, tf, op, verlauf, mensch, reihe, funken, fabrik, flocken, thermometer, tropfen } from '../flach/objekte.js';
import { schneemann, regen, warmPfeil } from '../flach/wetter.js';
import { jacke, eierbecher, eiswuerfel, eierwaermer, waermeTeilchen } from '../flach/winter.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);

// ---------- Zeitplan
const tB = absatz(2) - 0.06, tC = absatz(3) - 0.06, tD = absatz(4) - 0.06, tE = absatz(5) - 0.06, tF = absatz(6) - 0.06, tG = absatz(7) - 0.06, tH = absatz(8) - 0.06, tI = absatz(9) - 0.06, tJ = wt('Mehr') - 0.06, tA2 = wt('Also') - 0.05;
const tFu = wt('5'), tSm = wt('Schneemann'), tJa = wt('Jacke'), tWas = wt('Was'), tEine = wt('Eine'), tJa2 = wt('Jacke', 1), tWarm = wt('warm'), tVon = wt('Von'), tDir = wt('dir'), tNicht = wt('nicht'), tStoff = wt('Stoff');
const tTe = wt('testet'), tZw = wt('zwei'), tEin = wt('einer'), tEw = wt('Eierwärmer'), tLu = wt('Luft'), tEis = wt('Eis', 0, { ab: wt('schmilzt') }), tFa = wt('Fasern'), tDa = wt('dämmt');
const tMy2 = wt('Mythos', 1), tFa2 = wt('Fakt', 1), tMy3 = wt('Mythos', 2), tJa3 = wt('Jacke', 0, { ab: wt('Mythos', 2) }), tBr = wt('bremst'), tBe = wt('beide'), tLae = wt('länger');
const szene = (t) => (t < tB ? 'A' : t < tC ? 'B' : t < tD ? 'C' : t < tE ? 'D' : t < tF ? 'E' : t < tG ? 'F' : t < tH ? 'G' : t < tI ? 'H' : t < tJ ? 'I' : t < tA2 ? 'J' : 'A');
const FLUTEN = [[tB, '#2a6f8f', F.gelb], [tC, '#1d3f72', F.gelb], [tD, '#5a1a2a', '#ff8a3d'], [tE, '#0f6b66', F.gelb], [tF, '#7a2a12', '#ffffff'], [tG, F.marke, F.gelb], [tH, '#3a0e14', F.gelb], [tI, '#24406e', '#ffffff'], [tJ, F.gelb, F.tinte], [tA2, '#2b5a8f', F.gelb]];
const cA = tSm - 0.06, cA2 = tJa - 0.06, cB = tWas - 0.06, cC = tEine - 0.06, cC2 = tWarm - 0.06, cD = tVon - 0.06, cD2 = tNicht - 0.06;
const cE1 = tTe - 0.06, cE2 = tZw - 0.06, cE3 = tEin - 0.06, cE4 = tEw - 0.06, cF1 = tEis - 0.06, cF2 = tFa - 0.08, cG = tMy2 - 0.06, cH1 = tMy3 - 0.08, cH2 = tJa3 - 0.06, cH3 = tBe - 0.06, cI = tLae - 0.06;
const KALT = 0.8, KALT_AB = cF2 + 0.35;
window.__ffSchnitte = [KALT, cA, cA2, tB, cB, tC, cC, cC2, tD, cD, cD2, tE, cE1, cE2, cE3, cE4, tF, cF1, cF2, tG, cG, tH, cH1, cH2, cH3, tI, cI, tJ, tA2];

// ---------- Töne
const SOUNDS = [], ton = (t, art, g = 0.6) => SOUNDS.push([+t.toFixed(3), art, g]);
ton(0.16, 'swipe', 0.5); ton(0.5, 'hit', 0.5); ton(tFu + 0.1, 'ding', 0.5); ton(cA, 'swipe', 0.4); ton(cA2, 'swipe', 0.45); ton(tJa + 0.15, 'pop', 0.55);
FLUTEN.forEach(([t]) => ton(t - 0.12, 'whoosh', 0.55));
ton(tB + 0.3, 'pop', 0.5); ton(tB + 0.6, 'pop', 0.5); ton(cB, 'swipe', 0.4); ton(wt('glaubst'), 'pop', 0.45);
ton(cC, 'swipe', 0.4); for (let i = 0; i < 5; i++) ton(tJa2 + i * 0.08, 'tick', 0.36); ton(cC2, 'swipe', 0.4); ton(tWarm + 0.1, 'ding', 0.45);
ton(tD + 0.3, 'pop', 0.45); ton(cD, 'swipe', 0.4); for (let i = 0; i < 4; i++) ton(tDir + 0.1 + i * 0.18, 'pop', 0.34); ton(cD2, 'swipe', 0.45); ton(tStoff + 0.1, 'tick', 0.45);
ton(cE1, 'swipe', 0.4); ton(cE2, 'swipe', 0.4); ton(tZw + 0.2, 'pop', 0.5); ton(tZw + 0.45, 'pop', 0.5); ton(cE3, 'swipe', 0.4); ton(cE4, 'swipe', 0.4); ton(tEw + 0.45, 'hit', 0.5);
for (let i = 0; i < 6; i++) ton(tLu + 0.1 + i * 0.16, 'tick', 0.34); ton(tEis + 0.15, 'pop', 0.45); ton(cF2, 'whoosh', 0.6); ton(cF2 + 0.45, 'hit', 0.5); for (let i = 0; i < 5; i++) ton(tDa + i * 0.12, 'pop', 0.34);
ton(tG + 0.3, 'pop', 0.45); ton(tMy2, 'pop', 0.55); ton(tFa2, 'pop', 0.55);
for (let i = 0; i < 5; i++) ton(tH + 0.15 + i * 0.12, 'tick', 0.42); ton(tMy3 - 0.2, 'whoosh', 0.55); ton(tMy3 + 0.1, 'thud', 0.9); ton(cH2, 'swipe', 0.45); ton(tBr + 0.15, 'hit', 0.45); ton(cH3, 'swipe', 0.45); ton(tBe + 0.3, 'hit', 0.45);
ton(tI + 0.3, 'pop', 0.45); for (let i = 0; i < 6; i++) ton(tI + 0.4 + i * 0.15, 'tick', 0.38); ton(tLae + 0.1, 'ding', 0.5); ton(tJ + 0.34, 'pop', 0.5);

const CSS = `
.wahl .l { font: 600 30px/36px "FF Plex Mono"; letter-spacing: 4px; color: rgba(245,242,233,.96); text-shadow: 0 2px 10px rgba(0,0,0,.8); }
.wahl .row { margin-top: 18px; display: flex; justify-content: center; gap: 34px; }
.wahl b { display: block; padding: 0 34px; height: 128px; border-radius: 22px; font: 900 84px/128px "FF Inter Display"; box-shadow: 0 8px 0 rgba(0,0,0,.35); }
.wahl b.m { background: var(--red); color: #fff; } .wahl b.f { background: var(--green); color: var(--ink); }
`;

// ---------- Kamera: Schlüssel [t, cx, cy, z, dauer]
function kam(keys) { return (t) => { let c = { cx: keys[0][1], cy: keys[0][2], z: keys[0][3] };
  for (let i = 1; i < keys.length; i++) { const k = sstep(0, 1, pr(t, keys[i][0], keys[i][4] || 0.45)); if (k <= 0) break; c = { cx: lerp(c.cx, keys[i][1], k), cy: lerp(c.cy, keys[i][2], k), z: Math.exp(lerp(Math.log(c.z), Math.log(keys[i][3]), k)) }; }
  c.z *= 1 + 0.01 * Math.sin(t * 0.7); return c; }; }
const setzK = (g, c) => g.setAttribute('transform', `translate(${(540 - c.cx * c.z).toFixed(2)},${(960 - c.cy * c.z).toFixed(2)}) scale(${c.z.toFixed(5)})`);
const KA = kam([[-9, 540, 1010, 1.0], [cA, 500, 1040, 1.08, 0.5], [cA2, 700, 1080, 1.3, 0.5]]);
const KB = kam([[tB, 540, 1060, 0.95], [cB, 540, 1020, 1.12, 0.5]]);
const KC = kam([[tC, 540, 1000, 1.0], [cC, 580, 1010, 1.3, 0.45], [cC2, 560, 1010, 1.12, 0.45]]);
const KD = kam([[tD, 540, 960, 1.0], [cD, 540, 950, 1.12, 0.45]]);
const KE = kam([[tE, 540, 1020, 0.95], [cE1, 540, 1040, 1.05, 0.5], [cE2, 540, 1080, 1.22, 0.45], [cE3, 690, 1090, 1.45, 0.45], [cE4, 660, 1060, 1.28, 0.45]]);
const KF = kam([[tF, 520, 1060, 1.15], [cF1, 420, 1090, 1.4, 0.45]]);
const KG = kam([[tG, 540, 1040, 0.92], [cG, 540, 1030, 1.02]]);
const KH = kam([[tH, 540, 960, 1.2, 0.3], [cH1, 540, 960, 1.0, 0.25]]), KH2 = kam([[tH, 540, 1060, 1.0], [cH3, 540, 1040, 1.12, 0.45]]);
const KI = kam([[tI, 540, 1080, 0.95], [cI, 540, 1060, 1.05, 0.5]]);

async function build() {
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const { svg, defs } = buehne2d({}); const Z = {}, c = { Z };
  const welt = (id, stops, n = 1) => { const root = S('g', {}, svg); S('rect', { width: 1080, height: 1920, fill: verlauf(defs, 'h' + id, stops) }, root); S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, root); Z[id] = { root, w: S('g', {}, root) }; for (let i = 2; i <= n; i++) Z[id]['w' + i] = S('g', {}, root); return Z[id]; };
  const voll = (p, id, stops) => { S('rect', { x: -900, y: -900, width: 2900, height: 3800, fill: verlauf(defs, id, stops) }, p); S('rect', { x: -900, y: -900, width: 2900, height: 3800, fill: 'url(#fl-punkte)' }, p); };
  const rund = (id, f, a) => { const g = S('radialGradient', { id }, defs); for (const [o, k] of [[0, a], [0.5, a * 0.5], [1, 0]]) S('stop', { offset: o, 'stop-color': f, 'stop-opacity': k }, g); return `url(#${id})`; };
  const boden = (p, y, f, f2) => { S('path', { d: `M -900 ${y + 20} Q -200 ${y - 40} 400 ${y} T 1990 ${y - 10} L 1990 2800 L -900 2800 Z`, fill: f }, p); S('path', { d: `M -900 ${y + 190} Q 100 ${y + 90} 800 ${y + 170} T 1990 ${y + 150} L 1990 2800 L -900 2800 Z`, fill: f2 }, p); };
  const garten = (p, seed) => { berge(p, { x0: -600, x1: 1700, y: 1160, seed, farben: ['#3c6a8f', '#4b7aa0'], kappe: '#e6eff7', hoehe: [140, 260] }); reihe(p, { y: 1200, h: [200, 330], farbe: '#24506e', kappe: '#cfdfee', seed: seed + 3 }); boden(p, 1460, '#e9f1f8', '#cddcea'); };
  const paar = (p) => { const a = schneemann(p), b = schneemann(p), j = jacke(b.g); return { a, b, j }; };

  // A – Tauwetter-Garten mit Thermometer
  const A = welt('A', [[0, '#2a5d8a'], [0.6, '#7fb0d6'], [1, '#e6d4c0']]).w; garten(A, 4);
  c.thA = thermometer(A, { h: 380, vmax: 10, vmin: -10, ziffern: [10, 0, -10] }); c.pA = paar(A); c.drA = Array.from({ length: 6 }, () => tropfen(A)); c.flA = regen(A, { n: 40, seed: 3, farbe: '#d8ecff', v: [700, 1000] });

  // B – Frage
  const B = welt('B', [[0, '#173f5e'], [1, '#3f7fa6']]).w; garten(B, 9); c.pB = paar(B);

  // C – Spaziergänger im Schneefall
  const C = welt('C', [[0, '#0f2346'], [0.6, '#2e4f86'], [1, '#8aa9d2']]).w; berge(C, { x0: -600, x1: 1700, y: 1180, seed: 14, farben: ['#27477c', '#33568e'], kappe: '#c9daee', hoehe: [160, 300] }); c.baC = S('g', {}, C); reihe(c.baC, { y: 1230, h: [220, 380], farbe: '#1a3a68', kappe: '#9bb9da', seed: 12, x0: -900, x1: 3200 }); boden(C, 1300, '#dbe7f4', '#bccfe5');
  c.glC = S('circle', { r: 300, fill: rund('glC', '#ffb25a', 0.75) }, C); c.mC = mensch(C, { mantel: '#d8402f', akzent: F.gelb }); c.zipC = S('rect', { width: 9, rx: 4, fill: F.gelb }, C); c.flC = flocken(C, { n: 60, seed: 4, r: [8, 18], y0: 250, h: 1600 });

  // D – Wärmebild: Körper ist die Quelle / leere Jacke
  const D = welt('D', [[0, '#12062a'], [1, '#3b1240']], 2); { const p = D.w; for (let i = 0; i < 9; i++) S('path', { d: `M -300 ${620 + i * 90} H 1400`, stroke: '#7a4aff', 'stroke-width': 3, opacity: 0.18 }, p);
    c.kgD = S('circle', { cx: 540, cy: 960, r: 380, fill: rund('kgD', '#ff6a2a', 0.9) }, p); c.kD = S('g', {}, p); const kd = c.kD;
    S('circle', { cx: 0, cy: -330, r: 70, fill: '#ffcf5a' }, kd); S('path', { d: 'M -110 -240 Q -120 120 -90 280 L 90 280 Q 120 120 110 -240 Q 0 -280 -110 -240 Z', fill: '#ff8a2e' }, kd); S('circle', { cx: 0, cy: -40, r: 90, fill: '#fff1a8', opacity: 0.9 }, kd);
    c.jD = S('path', { d: 'M -150 -250 Q -170 120 -130 300 L 130 300 Q 170 120 150 -250 Q 0 -300 -150 -250 Z', fill: 'none', stroke: '#2fb7ff', 'stroke-width': 26, 'stroke-linejoin': 'round' }, kd);
    c.wD = Array.from({ length: 10 }, () => S('path', { fill: 'none', stroke: '#ffd33d', 'stroke-width': 10, 'stroke-linecap': 'round' }, kd)); }
  voll(D.w2, 'hD2', [[0, '#3a1838'], [1, '#6a2a44']]); { const p = D.w2; S('rect', { x: -900, y: 1400, width: 2900, height: 1500, fill: '#2a0f26' }, p); S('rect', { x: -900, y: 790, width: 2900, height: 14, fill: '#d9d4c8' }, p);
    c.jD2g = S('g', {}, p); c.jD2 = jacke(c.jD2g, { buegel: true }); c.thD = thermometer(p, { h: 420, vmax: 10, vmin: -10, ziffern: [10, 0, -10] }); tf(c.thD.g, 800, 1250, 1); c.thD.stand(5); }

  // E – Versuch im Labor
  const E = welt('E', [[0, '#073a3c'], [0.6, '#138079'], [1, '#5cc4ae']]).w; for (let i = 0; i < 5; i++) S('rect', { x: -180 + i * 300, y: 560, width: 240, height: 330, rx: 18, fill: '#0b5a5a', opacity: 0.65 }, E);
  S('rect', { x: -900, y: 1232, width: 2900, height: 1500, fill: '#0a4a4a' }, E); S('rect', { x: -900, y: 1226, width: 2900, height: 16, fill: '#8fe0d2' }, E);
  c.bE = [0, 1].map(() => eierbecher(E)); c.iE = [0, 1].map(() => eiswuerfel(E)); c.ewE = eierwaermer(E); c.fuE = funken(E, { n: 22, seed: 5, farben: ['#fff', F.gelb, '#8fe0d2'] });

  // F – Warme Luft trifft Eis / Makro im Stoff
  const Fz = welt('F', [[0, '#3a1408'], [1, '#a84a1c']], 2); { const p = Fz.w; S('rect', { x: -900, y: 1232, width: 2900, height: 1500, fill: '#4a1a0a' }, p); S('rect', { x: -900, y: 1226, width: 2900, height: 16, fill: '#e0a070' }, p); c.bF = [0, 1].map(() => eierbecher(p)); c.iF = [0, 1].map(() => eiswuerfel(p)); c.ewF = eierwaermer(p); c.tF = waermeTeilchen(p, { n: 34, seed: 7 }); c.drF = Array.from({ length: 5 }, () => tropfen(p)); }
  voll(Fz.w2, 'hF2', [[0, '#5a1a10'], [1, '#c2502a']]); { const p = Fz.w2; c.faF = S('g', {}, p); const r = mulberry32(11); c.kaF = []; S('rect', { x: -900, y: 1000, width: 2900, height: 1900, fill: '#2fa8c9' }, c.faF); for (let i = 0; i < 28; i++) { const x = -100 + (i % 7) * 210 + r() * 60, y = 1010 + Math.floor(i / 7) * 150 + r() * 40; c.kaF.push(S('circle', { cx: x + 60, cy: y + 60, r: 36 + r() * 16, fill: '#dff3ff', opacity: 0.4 }, c.faF)); S('path', { d: `M ${x - 160} ${y} q 80 -60 160 0 t 160 0`, fill: 'none', stroke: '#f5f2e9', 'stroke-width': 30, 'stroke-linecap': 'round', opacity: 0.95 }, c.faF); }
    c.t2F = waermeTeilchen(p, { n: 26, seed: 3, gross: 1.7 }); }

  // G – Bitte (Marken-Blau)
  const G = welt('G', [[0, '#1f5fb0'], [1, '#1a5299']]).w; S('circle', { cx: 540, cy: 1040, r: 460, fill: '#8fc0ff', opacity: 0.12 }, G); boden(G, 1470, '#2a6cc0', '#2462ad'); c.pG = paar(G);

  // H – Urteil, dann Pfeile prallen ab
  const H = welt('H', [[0, '#2a060c'], [1, '#7a1526']], 2); c.stH = S('circle', { cx: 540, cy: 960, r: 460, fill: '#fff', opacity: 0.07 }, H.w); c.pH = paar(H.w); c.fuH = funken(H.w, { n: 30, seed: 9 });
  voll(H.w2, 'hH2', [[0, '#173f5e'], [1, '#3f7fa6']]); garten(H.w2, 6); c.sH = schneemann(H.w2); c.jH = jacke(c.sH.g); c.pfH = Array.from({ length: 4 }, () => warmPfeil(H.w2)); c.pfI = warmPfeil(H.w2); c.fH = funken(H.w2, { n: 16, seed: 2, farben: ['#ff9a3d', F.gelb, '#fff'] });

  // I – Zeitraffer
  const I = welt('I', [[0, '#24406e'], [0.6, '#6f9bc8'], [1, '#e8d2b8']]).w; garten(I, 11); c.pI = paar(I); c.uhI = S('g', {}, I); S('circle', { cx: 0, cy: 0, r: 58, fill: '#f5f2e9' }, c.uhI); S('circle', { cx: 0, cy: 0, r: 58, fill: 'none', stroke: F.tinte, 'stroke-width': 8 }, c.uhI); c.zgI = S('rect', { x: -5, y: -46, width: 10, height: 50, rx: 5, fill: F.rot }, c.uhI);

  c.schirm = S('rect', { x: 0, y: 210, width: 1080, height: 440, fill: verlauf(defs, 'schirm', [[0, '#070a14', 0], [0.28, '#070a14', 0.5], [0.66, '#070a14', 0.5], [1, '#070a14', 0]]) }, svg);
  c.fab = fabrik(svg); c.fl = flut(svg); c.blitz = S('rect', { width: 1080, height: 1920, fill: '#fff4e6', opacity: 0 }, svg);

  // ---------- Text (HTML)
  const ov = new Overlay(DATA, { chip: 'Mythos oder Fakt?', folge: 26 }); c.ov = ov;
  const bl = (html, tIn, tOut, cls = 'hl s') => ov.block({ html, cls, top: cls === 'hl s' ? 335 : 338, tIn, tOut });
  const hook = 'MIT JACKE<br><span class="y">SCHNELLER WEG?</span>';
  bl(hook, -1, tB - 0.1); bl(hook, tA2 + 0.25, 99);
  bl('<div class="l">WAS GLAUBST DU?</div><div class="row"><b class="m">MYTHOS?</b><b class="f">FAKT?</b></div>', tB + 0.12, tC - 0.1, 'wahl');
  bl('<span class="y">DAFÜR</span><br>SPRICHT', tC + 0.15, cC - 0.1); bl('JACKE AN,<br><span class="y">DIR WIRD WARM</span>', cC + 0.08, tD - 0.1);
  bl('WOHER KOMMT<br><span class="y">DIE WÄRME?</span>', tD + 0.15, cD - 0.1); bl('AUS<br><span class="y">DEINEM KÖRPER</span>', cD + 0.08, cD2 - 0.1); bl('NICHT<br><span class="y">AUS DEM STOFF</span>', cD2 + 0.08, tE - 0.1);
  bl('TECHNISCHES<br><span class="y">MUSEUM WIEN</span>', tE + 0.15, cE2 - 0.1); bl('<span class="y">2</span> EISWÜRFEL', cE2 + 0.08, cE3 - 0.1); bl('EINER UNTER<br><span class="y">DEM EIERWÄRMER</span>', cE3 + 0.08, tF - 0.1);
  bl('WARME LUFT<br><span class="y">SCHMILZT EIS</span>', tF + 0.15, cF2 - 0.1); bl('LUFT IN DEN FASERN<br><span class="y">DÄMMT</span>', cF2 + 0.1, tG - 0.1);
  bl('WAS TIPPST<br><span class="y">DU?</span>', tG + 0.15, cG - 0.2); const bG = bl('<div class="l">SCHREIB’S IN DIE KOMMENTARE:</div><div class="row"><b class="m">MYTHOS</b><b class="f">FAKT</b></div>', cG + 0.02, tH - 0.1, 'wahl');
  bl('DIE<br><span class="y">ANTWORT</span>', tH + 0.15, tMy3 - 0.12); ov.stamp({ text: 'MYTHOS', kind: 'rot', top: 388, rot: -6, tIn: tMy3 + 0.1, tOut: cH2 - 0.04 }).el.style.fontSize = '120px';
  bl('DIE JACKE<br><span class="y">BREMST WÄRME</span>', cH2 + 0.1, cH3 - 0.1); bl('IN <span class="y">BEIDE</span><br>RICHTUNGEN', cH3 + 0.08, tI - 0.1);
  bl('DEIN SCHNEEMANN<br><span class="y">HÄLT LÄNGER</span>', tI + 0.15, tJ - 0.1);
  bl('MEHR <span class="y">FAKTEN</span>', tJ + 0.2, tA2 - 0.1, 'hl'); ov.block({ cls: 'hl xs', top: 478, tIn: tJ + 0.34, tOut: tA2 - 0.1, html: 'FRISCH AUS DER FABRIK' });
  c.T = { kG: [...bG.el.querySelectorAll('b')] };
  c.sounds = SOUNDS; return c;
}

// Paar Schneemänner setzen: links ohne, rechts mit Jacke
const paarSet = (P, { x1 = 300, x2 = 780, y = 1500, s = 0.9, m1 = 0, m2 = 0, w1 = 0, w2 = 0 } = {}) => { P.a.set(x1, y, s, m1); P.b.set(x2, y, s, m2); P.a.g.setAttribute('transform', P.a.g.getAttribute('transform') + ` rotate(${w1.toFixed(2)})`); P.b.g.setAttribute('transform', P.b.g.getAttribute('transform') + ` rotate(${w2.toFixed(2)})`); P.j.set(m2); };
const f2 = (x) => (x < 0.5 ? eo3(x / 0.5) : 1);

function frameSzene(t, c, tEcht) {
  const sz = szene(t), tau = t >= tA2 ? t - DUR : t, Z = c.Z; for (const k in Z) Z[k].root.style.display = k === sz ? '' : 'none'; c.fab.g.style.display = sz === 'J' ? '' : 'none';
  const wahl = (T, s) => ['w', 'w2'].forEach((k, i) => T[k] && zeig(T[k], i + 1 === s));

  if (sz === 'A') { const u = tau + 40; setzK(Z.A.w, KA(tau)); const k = eo3(pr(tau, tFu - 0.05, 0.6)); tf(c.thA.g, 150, 1330, 0.8); c.thA.stand(tau < 0 ? 5 : lerp(-2, 5, k));
    paarSet(c.pA, { x1: 430, x2: 770, y: 1560, s: 0.8, w1: 1.2 * Math.sin(u * 1.3), w2: -1.2 * Math.sin(u * 1.1) + 4 * puls(tau, tJa + 0.1, 0.4) });
    c.drA.forEach((d, i) => { const f = mod(u * 0.7 + i / 6, 1), x = (i < 3 ? 430 : 770) + ((i % 3) - 1) * 70; tf(d, x, 1380 + 160 * f * f, 0.3, 0); op(d, 0.9 * (1 - f)); }); c.flA.update(u, 0.6); }
  if (sz === 'B') { setzK(Z.B.w, KB(t)); const k = back(clamp(pr(t, tB, 0.6))); paarSet(c.pB, { x1: lerp(-200, 300, k), x2: lerp(1300, 780, k), y: 1520, s: 0.88, w1: 3 * Math.sin(t * 2.2) * pr(t, tWas - 0.1, 0.4), w2: -3 * Math.sin(t * 2.2 + 1) * pr(t, tWas - 0.1, 0.4) }); }
  if (sz === 'C') { setzK(Z.C.w, KC(t)); const u = t - tC; c.baC.setAttribute('transform', `translate(${(-90 * u).toFixed(1)},0)`); const zu = eio(pr(t, tJa2, 0.45)), S_ = 1.6; c.mC.set({ x: 560, y: 1330, s: S_, blick: 1, ph: u * 5.5, gang: 0.7, kopf: 3 * Math.sin(t * 2) });
    c.zipC.setAttribute('x', (560 - 4).toFixed(1)); c.zipC.setAttribute('y', (1330 - S_ * 296).toFixed(1)); c.zipC.setAttribute('height', (S_ * 190 * zu).toFixed(1)); const g = eo3(pr(t, tWarm - 0.05, 0.5)); c.glC.setAttribute('cx', 560); c.glC.setAttribute('cy', 1100); c.glC.setAttribute('r', (330 + 30 * Math.sin(t * 4)).toFixed(1)); op(c.glC, g); c.flC.update(t, 1); }
  if (sz === 'D') { const s2 = t >= cD2; wahl(Z.D, s2 ? 2 : 1);
    if (!s2) { setzK(Z.D.w, KD(t)); tf(c.kD, 540, 1000, 1.1 + 0.02 * Math.sin(t * 3)); const g = 0.6 + 0.4 * eo3(pr(t, tDir - 0.1, 0.4)); op(c.kgD, g * (0.85 + 0.15 * Math.sin(t * 6))); op(c.jD, eo3(pr(t, tD + 0.2, 0.4)));
      const w = pr(t, tDir - 0.1, 0.3); c.wD.forEach((e, i) => { const a = (i / 10) * 6.283, f = mod(t * 0.9 + i * 0.37, 1), R = 40 + 90 * (f < 0.6 ? f / 0.6 : 1 - ((f - 0.6) / 0.4) * 0.6); const x = Math.cos(a) * R, y = -40 + Math.sin(a) * R * 1.6; e.setAttribute('d', `M ${(x - 14).toFixed(1)} ${y.toFixed(1)} q 7 -10 14 0 t 14 0`); op(e, w * 0.9); }); }
    else { setzK(Z.D.w2, { cx: 540, cy: 960, z: 1 + 0.02 * (t - cD2) }); tf(c.jD2g, 360, 1250, 1.3, 2 * Math.sin(t * 2)); c.thD.stand(5); } }
  if (sz === 'E') { setzK(Z.E.w, KE(t)); const xs = [380, 700]; c.bE.forEach((b, i) => tf(b, xs[i], 1232, 1.15)); c.iE.forEach((q, i) => { const k = back(clamp(pr(t, tZw + 0.15 + i * 0.25, 0.4))); tf(q, xs[i], lerp(700, 1232 - 1.15 * 120, eo3(clamp(k))), 1.15 * Math.max(0.001, Math.min(1.1, k)), 6 * Math.sin(t * 2 + i)); op(q, k > 0 ? 1 : 0); });
    const h = eo3(pr(t, tEw - 0.1, 0.55)); tf(c.ewE, 700, lerp(560, 1232 - 1.15 * 90, h), 1.15, 0); op(c.ewE, t > tEw - 0.1 ? 1 : 0); c.fuE.update(t, tEw + 0.45, 700, 1100, 1.4, 0.7); }
  if (sz === 'F') { const s2 = t >= cF2; wahl(Z.F, s2 ? 2 : 1);
    if (!s2) { setzK(Z.F.w, KF(t)); const xs = [380, 700]; c.bF.forEach((b, i) => tf(b, xs[i], 1232, 1.15)); c.iF.forEach((q, i) => tf(q, xs[i], 1232 - 1.15 * 120, 1.15, 0)); tf(c.ewF, 700, 1232 - 1.15 * 90, 1.15, 0);
      c.tF.update(t, { ziel: [380, 1040], ab: [700, 990], menge: pr(t, tLu - 0.1, 0.4) }); c.drF.forEach((d, i) => { const f = mod((t - tEis) * 0.9 + i / 5, 1); tf(d, 330 + i * 25, 1110 + 100 * f * f, 0.26, 0); op(d, t > tEis ? 0.9 * (1 - f) : 0); }); }
    else { const u = t - cF2, e = eio(clamp(u / 0.7)); setzK(Z.F.w2, { cx: 540, cy: 1180, z: lerp(2.4, 1.0, e) + 0.02 * u }); c.kaF.forEach((k, i) => k.setAttribute('opacity', (0.3 + 0.18 * Math.sin(t * 3 + i)).toFixed(3))); c.t2F.update(t, { wand: 960, menge: 1 }); } }
  if (sz === 'G') { setzK(Z.G.w, KG(t)); const w = t < cG ? 4 * Math.sin((t - tG) * 3.4) * pr(t, tG + 0.15, 0.5) : 0; paarSet(c.pG, { x1: 300, x2: 780, y: 1500, s: 0.85, w1: w - 7 * puls(t, tMy2 - 0.05, 0.6), w2: -w + 7 * puls(t, tFa2 - 0.05, 0.6) });
    c.T.kG.forEach((b, i) => { b.style.transform = `scale(${(1 + 0.1 * puls(t, i ? tFa2 : tMy2, 0.35)).toFixed(4)})`; }); }
  if (sz === 'H') { const s = t < cH2 ? 1 : 2; wahl(Z.H, s);
    if (s === 1) { setzK(Z.H.w, KH(t)); const b = tMy3 + 0.1, po = t >= b; op(c.stH, 0.08 + 0.05 * Math.sin(t * 8)); paarSet(c.pH, { x1: 300, x2: 780, y: 1520, s: 0.85, w1: po ? 0 : 3 * Math.sin(t * 9), w2: po ? 0 : -3 * Math.sin(t * 9) }); c.fuH.update(t, b, 540, 1150, 2.6, 0.9); }
    else { setzK(Z.H.w2, KH2(t)); c.sH.set(540, 1560, 1.05, 0); c.jH.set(0); const SX = 540, SY = 1560 - 1.05 * 320;
      c.pfH.forEach((p, i) => { const a = i % 2, f = mod((t - cH2) * 0.85 + i * 0.27, 1), dir = a ? -1 : 1, y = SY - 90 + i * 60, xa = SX - dir * 620, xb = SX - dir * 190, x = f < 0.55 ? lerp(xa, xb, eo3(f / 0.55)) : lerp(xb, xb - dir * 160, (f - 0.55) / 0.45); tf(p, x, y, 0.9, a ? 180 : 0); op(p, f < 0.55 ? Math.min(1, f * 6) : 1 - (f - 0.55) / 0.45); });
      const fi = mod((t - tBe) * 0.9, 1), on = t > tBe - 0.05; tf(c.pfI, SX + lerp(-40, 70, f2(fi)), SY - 10, 0.5, 0); op(c.pfI, on ? (fi < 0.5 ? 1 : 1 - (fi - 0.5) / 0.5) : 0); c.fH.update(t, tBr + 0.1, SX - 190, SY, 1.3, 0.6); } }
  if (sz === 'I') { setzK(Z.I.w, KI(t)); const k = eio(pr(t, tI + 0.3, tLae - tI - 0.1)); paarSet(c.pI, { x1: 300, x2: 780, y: 1520, s: 0.85, m1: 0.62 * k, m2: 0.18 * k }); tf(c.uhI, 540, 760, 1); c.zgI.setAttribute('transform', `rotate(${(720 * k).toFixed(1)})`); }
  if (sz === 'J') c.fab.update(t - tJ);
  op(c.schirm, sz === 'J' || (sz === 'H' && t > tMy3 && t < cH2) ? 0 : 1);

  let fk = 0, ff = FLUTEN[0]; for (const f of FLUTEN) { const k = (t - (f[0] - 0.2)) / 0.4; if (k > 0 && k < 1) { fk = k; ff = f; } } c.fl(fk, ff[1], ff[2]);
  op(c.blitz, sz === 'H' ? 0.55 * puls(t, tMy3 + 0.08, 0.22) : 0);
  c.ov.update(tEcht, null, KAM2D);
}
// KALTSTART (K8, gerader Tag): 0,8 s Makro im Stoff, Titel und Untertitel laufen in echter Zeit weiter, dann Blitz und Startbild.
function frame(t, c) { frameSzene(t < KALT ? KALT_AB + t : t, c, t); if (t >= KALT && t < KALT + 0.2) op(c.blitz, 0.75 * (1 - (t - KALT) / 0.2)); }

boot({ DUR, build, frame });
