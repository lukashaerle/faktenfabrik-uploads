// BEISPIEL „Wer hat recht?“ (14-Tage-Test T14, Folge 1 vom 23.12.2026): Zwei Radfahrer nebeneinander. Eine Draufsicht, Frage ab Bild 0, Urteil als Stempel.
// Zum Lernen und Kopieren, Anleitung: system/t14/README.md, Abschnitt 3. Läuft erst, wenn der Ordner als system/ep_<datum>_1730 liegt (Pfade ../stil3d, ../flach).
// Fakten (geprüft 22.12.2026): § 2 Abs. 4 StVO (nebeneinander erlaubt, wenn der Verkehr nicht behindert wird; sonst hintereinander; so seit 2020)
//  · Behinderung: wenn hintereinander regelkonform überholt werden könnte, nebeneinander nicht (Stadt Bonn, ADFC)
//  · § 5 Abs. 4 StVO: außerorts mind. 2 m · TBNR 102167: 20 € · BKat Nr. 23: 30 €.
import DATA from './data.json';
import { boot } from '../stil3d/core/boot.js';
import { Overlay } from '../stil3d/core/overlay.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { clamp, lerp, pr, eo3, eio, back, mulberry32 } from '../stil3d/core/util.js';
import { S, F, buehne2d, KAM2D, anker2d } from '../flach/flach.js';
import { puls, zeig, op } from '../flach/objekte.js';

const { wt, absatz, DUR } = zeiten(DATA);
const P = (n) => absatz(n) - 0.05;
const tR = wt('Ja.', 1) ;                       // Urteil
const t2020 = wt('2020'), tNeu = P(7), tFrage = P(8), tJN = wt('Ja'), tSol = wt('solange'), tPara = wt('Paragraf');
const tPan = P(11), tEin = wt('einem'), tZwei = wt('zweien'), tHint = wt('hintereinander', 0, { ab: 46 }), t20 = wt('20', 0, { ab: 48 }), tAber = P(12), tUeb = wt('Überholen'), t2m = wt('2', 0, { ab: 54 });
const tGeg = wt('Gegenspur'), tEiner = wt('einer', 0, { ab: 58 }), tZw = wt('zwei', 0, { ab: 59.5 }), tKnapp = wt('knapp', 0, { ab: 61 }), t30 = wt('30'), tEnd = P(14);
const tHup = wt('Hupen'), tDr = wt('Drängeln'), tVor = wt('Knapp'), tGef = P(5), tHi = wt('hintereinander'), tSch = P(4), tLand = P(3), t100 = wt('100'), t25 = wt('25');
const tTA = wt('Auto', 0, { ab: 65 }), tTF = wt('Fahrrad');
const M = 83;                                   // 1 Meter = 83 Welt-Einheiten. x=0 rechter Fahrbahnrand, links negativ. Fahrbahn 7 m.

const SOUNDS = [], ton = (t, a, g = 0.6) => SOUNDS.push([+Math.max(0, t).toFixed(3), a, g]);
[[0.2, 'pop', .5], [wt('nebeneinander'), 'pop', .45], [wt('lange'), 'tick', .8], [P(2), 'ding', .45], [wt('Platz'), 'pop', .45], [tLand, 'swipe', .45], [t100, 'pop', .5], [t25, 'pop', .5], [tSch, 'whoosh', .5], [tHup, 'hit', .5], [tDr, 'pop', .5], [tVor, 'whoosh', .5],
  [tGef, 'swipe', .5], [tHi, 'swipe', .5], [t2020, 'thud', .6], [tNeu, 'whoosh', .5], [wt('geändert'), 'ding', .5], [tFrage, 'whoosh', .5], [tJN, 'pop', .6], [wt('nein'), 'pop', .6],
  [30.95, 'tick', 1], [31.65, 'tick', 1], [32.35, 'tick', 1], [tR, 'thud', .95], [tR + .22, 'ding', .7], [tSol, 'pop', .5], [tPara, 'hit', .45], [tPan, 'whoosh', .55], [tEin, 'ding', .5], [tZwei, 'thud', .7],
  [tHint, 'swipe', .5], [t20, 'ding', .7], [tAber, 'whoosh', .5], [tUeb, 'swipe', .5], [t2m, 'ding', .6], [tGeg, 'pop', .6], [tEiner, 'swipe', .4], [tZw, 'swipe', .4], [tKnapp, 'whoosh', .6], [t30, 'thud', .8], [t30 + .2, 'ding', .6],
  [tEnd, 'whoosh', .55], [tTA, 'pop', .6], [tTF, 'pop', .6]].forEach((e) => ton(...e));
window.__ffSchnitte = SOUNDS.map((s) => s[0]).filter((x) => x > 0.3).sort((a, b) => a - b);

// ---------- Draufsicht-Zeichnungen (fahren nach oben). Ursprung Auto = Mitte vordere Stoßstange; Rad = Mitte.
function autoTop(p, farbe, dunkel) {
  const g = S('g', {}, p), w = 1.8 * M, l = 4.4 * M;
  S('rect', { x: -w / 2 + 8, y: 10, width: w, height: l, rx: 38, fill: '#000', opacity: .28 }, g);
  for (const x of [-w / 2 - 6, w / 2 - 12]) for (const y of [58, l - 104]) S('rect', { x, y, width: 18, height: 56, rx: 7, fill: '#111318' }, g);
  S('path', { d: `M ${-w / 2} 48 Q ${-w / 2} 0 ${-w / 2 + 42} 0 H ${w / 2 - 42} Q ${w / 2} 0 ${w / 2} 48 V ${l - 34} Q ${w / 2} ${l} ${w / 2 - 34} ${l} H ${-w / 2 + 34} Q ${-w / 2} ${l} ${-w / 2} ${l - 34} Z`, fill: farbe }, g);
  S('path', { d: `M ${-w / 2 + 13} 112 Q 0 84 ${w / 2 - 13} 112 L ${w / 2 - 26} 162 H ${-w / 2 + 26} Z`, fill: '#bfe6ff' }, g);
  S('rect', { x: -w / 2 + 22, y: 162, width: w - 44, height: 118, rx: 12, fill: dunkel }, g);
  S('path', { d: `M ${-w / 2 + 26} 280 H ${w / 2 - 26} L ${w / 2 - 16} 316 H ${-w / 2 + 16} Z`, fill: '#8fc3e2' }, g);
  for (const x of [-w / 2 + 10, w / 2 - 42]) S('rect', { x, y: 6, width: 32, height: 14, rx: 6, fill: '#fff3c4' }, g);
  const br = []; for (const x of [-w / 2 + 10, w / 2 - 42]) br.push(S('rect', { x, y: l - 14, width: 32, height: 11, rx: 5, fill: '#b3261a' }, g));
  return { g, set: (x, y, r = 0) => g.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${r.toFixed(2)} 0 180)`), bremse: (b) => br.forEach((e) => e.setAttribute('fill', b ? '#ff5a40' : '#b3261a')) };
}
function radTop(p, trikot, dunkel, helm) {
  const g = S('g', {}, p);
  S('ellipse', { cx: 9, cy: 8, rx: 34, ry: 74, fill: '#000', opacity: .24 }, g);
  S('rect', { x: -5, y: -78, width: 10, height: 62, rx: 5, fill: '#111318' }, g); S('rect', { x: -5, y: 20, width: 10, height: 62, rx: 5, fill: '#111318' }, g);
  S('rect', { x: -3, y: -40, width: 6, height: 82, fill: '#ff4b33' }, g);
  S('path', { d: 'M -25 -40 H 25', stroke: '#c9d1d9', 'stroke-width': 7, 'stroke-linecap': 'round' }, g);
  const b1 = S('ellipse', { cx: -13, rx: 8, ry: 19, fill: '#1b2030' }, g), b2 = S('ellipse', { cx: 13, rx: 8, ry: 19, fill: '#1b2030' }, g);
  S('path', { d: 'M -20 0 L -24 -38 M 20 0 L 24 -38', stroke: dunkel, 'stroke-width': 11, 'stroke-linecap': 'round' }, g);
  S('rect', { x: -27, y: -14, width: 54, height: 48, rx: 20, fill: trikot }, g);
  S('ellipse', { cx: 0, cy: -10, rx: 16, ry: 21, fill: helm }, g); S('path', { d: 'M -6 -26 V 6 M 6 -26 V 6', stroke: '#000', 'stroke-width': 3, opacity: .28 }, g);
  return { g, set(x, y, t, ph, r = 0) { g.setAttribute('transform', `translate(${(x + 2 * Math.sin(t * 2.1 + ph)).toFixed(1)},${y.toFixed(1)}) rotate(${(r + 1.2 * Math.sin(t * 4 + ph)).toFixed(2)})`); const s = 13 * Math.sin(t * 7 + ph); b1.setAttribute('cy', (12 + s).toFixed(1)); b2.setAttribute('cy', (12 - s).toFixed(1)); } };
}
function pfeil(p) { const g = S('g', { 'stroke-linecap': 'round' }, p), h = S('path', { fill: 'none', stroke: '#111318', 'stroke-width': 18 }, g), l = S('path', { fill: 'none', 'stroke-width': 9 }, g);
  return (x0, x1, y, k, f) => { zeig(g, k > 0.01); if (k <= .01) return; const m = (x0 + x1) / 2, a = lerp(m, x0, k), b = lerp(m, x1, k), q = Math.min(15, Math.abs(b - a) / 3), d = `M ${a} ${y} H ${b} M ${a} ${y - 24} V ${y + 24} M ${b} ${y - 24} V ${y + 24} M ${a + q} ${y - 11} L ${a + 3} ${y} L ${a + q} ${y + 11} M ${b - q} ${y - 11} L ${b - 3} ${y} L ${b - q} ${y + 11}`; h.setAttribute('d', d); l.setAttribute('d', d); l.setAttribute('stroke', f); }; }

const CSS = `
.jn { font: 900 74px/104px "FF Inter Display"; } .jn span { display: inline-block; width: 280px; height: 104px; border-radius: 26px; margin: 0 14px; }
.jn .j { background: #2fc27b; color: #0d1f16; } .jn .n { background: #ff4b33; color: #fff; }
.cd { font: 900 190px/190px "FF Inter Display"; color: #ffd33d; text-shadow: 0 0 34px rgba(0,0,0,.85), 0 6px 22px rgba(0,0,0,.7); }
.pt { font: 900 46px/50px "FF Inter Display"; color: #f5f2e9; text-shadow: 0 4px 18px rgba(0,0,0,.6); }
.pt.g { color: #3fd68a; } .pt.r { color: #ff7460; }
.hl, .ro .v, .ro .l, .ro .z { text-shadow: 0 0 30px rgba(8,14,12,.95), 0 5px 20px rgba(8,14,12,.9) !important; }
`;

async function build() {
  const { svg, defs } = buehne2d({ bg: '#1f4634', punkte: false }); const c = {};
  const w = (c.welt = S('g', {}, svg)), R = -7 * M;
  S('rect', { x: -6000, y: -6000, width: 12000, height: 14000, fill: '#1f4634' }, w);
  c.deko = S('g', {}, w); const rnd = mulberry32(9); c.PER = 2400;
  for (let k = -1; k < 3; k++) { const r = mulberry32(9); for (let i = 0; i < 26; i++) { const links = i % 2, x = links ? R - 150 - 900 * r() : 150 + 900 * r(), y = k * c.PER + r() * c.PER - 1200, q = 44 + 40 * r();
    S('circle', { cx: x + 12, cy: y + 14, r: q, fill: '#000', opacity: .2 }, c.deko); S('circle', { cx: x, cy: y, r: q, fill: '#2d6b4a' }, c.deko); S('circle', { cx: x - q * .22, cy: y - q * .22, r: q * .6, fill: '#3a8259' }, c.deko); } }
  S('rect', { x: R - 70, y: -6000, width: 7 * M + 140, height: 14000, fill: '#5b6b4d' }, w);
  S('rect', { x: R, y: -6000, width: 7 * M, height: 14000, fill: '#30353f' }, w);
  c.geg = S('rect', { x: R + 14, y: -6000, width: 3.5 * M - 20, height: 14000, fill: F.gelb, opacity: 0 }, w);
  for (const x of [R + 12, -20]) S('rect', { x, y: -6000, width: 8, height: 14000, fill: '#e9edf2' }, w);
  c.str = S('g', {}, w); for (let i = -10; i < 16; i++) S('rect', { x: R / 2 - 5, y: i * 400, width: 10, height: 200, rx: 3, fill: '#e9edf2' }, c.str);
  for (const s of [0, 1]) for (let i = -8; i < 10; i++) S('rect', { x: s ? 34 : R - 46, y: i * 600, width: 12, height: 34, rx: 3, fill: '#f5f2e9' }, c.str2 || (c.str2 = S('g', {}, w)));
  c.ring = S('rect', { rx: 40, fill: 'none', stroke: F.gelb, 'stroke-width': 9, 'stroke-dasharray': '30 18', opacity: 0 }, w);
  const FA = [['#3b7be0', '#2a5cb0'], ['#e8ecf2', '#b9c2cf'], ['#2f9e8f', '#22766b'], ['#8a4fc0', '#673a92']];
  c.q = FA.map((f) => autoTop(w, ...f));
  c.B = radTop(w, '#ff9a2e', '#d67818', '#f5f2e9'); c.A = radTop(w, '#3fd0c0', '#2a9d90', '#ffd33d');
  c.du = autoTop(w, '#e0382c', '#a8261c'); c.pf = pfeil(w);
  // Vergleich: breite Spur, ein Rad gegen zwei Räder
  const pn = (c.pn = S('g', {}, svg)); S('rect', { width: 1080, height: 1920, fill: '#14171f' }, pn); S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, pn);
  const MM = 60; c.MM = MM; c.pan = [0, 1].map((i) => { const x0 = i ? 516 : 112, id = 'cp' + i, cp = S('clipPath', { id }, defs); S('rect', { x: x0, y: 640, width: 380, height: 610, rx: 26 }, cp);
    const o = S('g', { 'clip-path': `url(#${id})` }, pn); S('rect', { x: x0, y: 640, width: 380, height: 610, fill: '#234c39' }, o);
    const xr = x0 + 356, xl = xr - 5.6 * MM; S('rect', { x: xl, y: 600, width: 5.6 * MM, height: 700, fill: '#30353f' }, o); S('rect', { x: xr - 9, y: 600, width: 6, height: 700, fill: '#e9edf2' }, o);
    const st = S('g', {}, o); for (let k = -2; k < 6; k++) S('rect', { x: xl + 3, y: 600 + k * 180, width: 7, height: 90, fill: '#e9edf2' }, st);
    const s = S('g', { transform: `translate(${xr},960) scale(${MM / M})` }, o); const B = i ? radTop(s, '#ff9a2e', '#d67818', '#f5f2e9') : null, A = radTop(s, '#3fd0c0', '#2a9d90', '#ffd33d'), car = autoTop(s, '#e0382c', '#a8261c'), pf = pfeil(s);
    const rand = S('rect', { x: x0 + 4, y: 644, width: 372, height: 602, rx: 24, fill: 'none', stroke: '#fff', 'stroke-width': 8, opacity: 0 }, pn); return { st, A, B, car, pf, rand }; });
  c.halb = S('g', {}, svg); c.h1 = S('rect', { x: 0, y: 0, width: 540, height: 1920, fill: '#e0382c', opacity: 0 }, c.halb);
  c.weiss = S('rect', { width: 1080, height: 1920, fill: '#eafff3', opacity: 0 }, svg); c.dunkel = S('rect', { width: 1080, height: 1920, fill: '#0a0f14', opacity: 0 }, svg);
  // obere Abdunklung für die Lesbarkeit
  const g = S('linearGradient', { id: 'rob', x1: 0, y1: 0, x2: 0, y2: 1 }, defs); S('stop', { offset: 0, 'stop-color': '#07100c', 'stop-opacity': .82 }, g); S('stop', { offset: .7, 'stop-color': '#07100c', 'stop-opacity': .6 }, g); S('stop', { offset: 1, 'stop-color': '#07100c', 'stop-opacity': 0 }, g);
  S('rect', { width: 1080, height: 640, fill: 'url(#rob)' }, svg);

  const sty = document.createElement('style'); sty.textContent = CSS; document.head.appendChild(sty);
  const ov = (c.ov = new Overlay(DATA, { chip: 'Wer hat recht?' }));
  const mi = (b) => { b.el.style.left = '-34px'; return b; }, hl = (html, a, b, cls = 'hl xs') => mi(ov.block({ html, cls, top: cls === 'hl s' ? 330 : 346, tIn: a, tOut: b - .2, blur: a < 0 ? 0 : 6 }));
  hl('DÜRFEN DIE<br><span class="y">DAS?</span>', -1, tGef, 'hl s');
  hl('DEIN GEFÜHL:<br><span class="y">HINTEREINANDER</span>', tGef, P(6)); hl('GRUNDREGEL<br><span class="y">BIS 2020</span>', P(6), tNeu); hl('SEIT 2020:<br><span class="y">NEUE REGEL</span>', tNeu, tFrage);
  hl('NEBENEINANDER<br><span class="y">FAHREN?</span>', tFrage, tR);
  hl('SOLANGE NIEMAND<br><span class="y">BEHINDERT WIRD</span>', tSol, P(10)); hl('§ 2 ABS. 4<br><span class="y">STVO</span>', P(10), tPan);
  hl('WANN BIST DU<br><span class="y">BEHINDERT?</span>', tPan, tHint); hl('DANN:<br><span class="y">HINTEREINANDER</span>', tHint, wt('Sonst'));
  const ro = (l, v, z, a, b) => mi(ov.block({ cls: 'ro', top: 324, tIn: a, tOut: b - .2, blur: 6, html: `<div class="l">${l}</div><div class="v">${v}</div><div class="z">${z}</div>` }));
  ro('PLATZ NICHT GEMACHT', '20 €', 'TBNR 102167 · STAND 12/2026', t20 - .05, tAber);
  hl('AUSSERORTS:<br><span class="y">2 METER ABSTAND</span>', tAber, wt('Dafür')); hl('MEIST NUR ÜBER<br><span class="y">DIE GEGENSPUR</span>', wt('Dafür'), P(13)); hl('ZU KNAPP<br><span class="y">ÜBERHOLT?</span>', P(13), t30);
  ro('ZU KNAPP ÜBERHOLT', '30 €', '§ 5 ABS. 4 STVO · BKAT NR. 23', t30 - .05, tEnd);
  hl('WER HAT FÜR<br><span class="y">DICH RECHT?</span>', tEnd, 1e6);
  c.jn = mi(ov.block({ cls: 'jn', top: 1130, tIn: tJN, tOut: tR - .22, blur: 0, html: '<span class="j">JA</span><span class="n">NEIN</span>' }));
  c.cd = [3, 2, 1].map((n, i) => mi(ov.block({ cls: 'cd', top: 880, tIn: 30.95 + .7 * i, tOut: 30.95 + .7 * i + .52, blur: 0, fade: .1, out: .1, html: String(n) })));
  c.st = ov.stamp({ text: 'ERLAUBT', kind: 'gruen', top: 880, tIn: tR + .01, tOut: tPan - .3, rot: -7 }); c.st.el.style.left = '506px'; c.st.el.style.fontSize = '108px';
  const pb = (html, cls, i, a, b, top) => { const e = ov.block({ html, cls: 'pt ' + cls, top, tIn: a, tOut: b, blur: 0 }); e.el.style.width = '380px'; e.el.style.left = (i ? 516 : 112) + 'px'; return e; };
  pb('AN EINEM', '', 0, tPan + .15, tAber - .2, 578); pb('AN ZWEIEN', '', 1, tPan + .15, tHint - .1, 578); pb('MACHT PLATZ', '', 1, tHint + .1, tAber - .2, 578);
  pb('PASST', 'g', 0, tEin + .5, tAber - .2, 1186); pb('ZU ENG', 'r', 1, tZwei + .1, tHint - .1, 1186); pb('PASST', 'g', 1, tHint + 1.1, tAber - .2, 1186);
  c.aDu = anker2d(); c.aRad = anker2d(); c.aM = anker2d(); c.aG = anker2d();
  ov.tag({ html: 'DU', cls: 'yel', anchor: c.aDu, off: [-190, 60], tIn: .25, tOut: P(3) - .1 }); ov.tag({ html: 'DU: 25 KM/H', cls: 'yel', anchor: c.aDu, off: [-210, 60], tIn: t25 - .1, tOut: tSch - .2 });
  ov.tag({ html: 'ERLAUBT: 100 KM/H', cls: 'dark', anchor: c.aG, off: [0, 0], tIn: t100 - .1, tOut: tSch - .2 });
  ov.tag({ html: '2 METER', cls: 'yel', anchor: c.aM, off: [0, -86], tIn: t2m - .05, tOut: P(13) - .1 }); ov.tag({ html: 'ZU WENIG', cls: 'red', anchor: c.aM, off: [-150, -92], tIn: tKnapp, tOut: tEnd - .2 });
  ov.tag({ html: 'TEAM AUTO', cls: 'yel', anchor: c.aDu, off: [-170, 40], tIn: tTA - .1 }); ov.tag({ html: 'TEAM FAHRRAD', cls: 'yel', anchor: c.aRad, off: [-250, 0], tIn: tTF - .1 });
  c.sounds = SOUNDS; return c;
}

const seg = (t, a, b, d = .6) => eio(pr(t, a, d)) * (1 - eio(pr(t, b, d)));
function frame(t, c) {
  // ---------- Kamera: Schlüsselbilder [t, y (m), Zoom]
  const K = [[0, .1, 1.04], [tLand - .4, .1, 1.12], [tSch - .1, .1, 1.06], [tSch + 1.1, 3.4, .56], [tGef - .3, 3.0, .58], [tGef + .7, .1, 1.05], [tR - .4, .1, 1.0], [tR + .2, .1, 1.08], [tPan, .1, 1.12], [tAber, -.2, 1.0], [tUeb + 1.2, -1.5, 1.0], [tKnapp, -1.5, 1.04], [tEnd - .1, -1.5, 1.06], [tEnd + .8, .2, 1.0], [DUR, .2, 1.05]];
  let y = K[0][1], z = K[0][2]; for (let i = 1; i < K.length; i++) if (t >= K[i - 1][0]) { const k = eio(clamp((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); y = lerp(K[i - 1][1], K[i][1], k); z = lerp(K[i - 1][2], K[i][2], k); }
  const cx = -3.05 * M, sx = 540, sy = 905; const X = (wx) => sx + (wx - cx) * z, Y = (wy) => sy + (wy - y * M) * z;
  c.welt.setAttribute('transform', `translate(${(sx - cx * z).toFixed(2)},${(sy - y * M * z).toFixed(2)}) scale(${z.toFixed(4)})`);
  const v = t * 330; c.str.setAttribute('transform', `translate(0,${(v % 400).toFixed(1)})`); c.str2.setAttribute('transform', `translate(0,${(v % 600).toFixed(1)})`); c.deko.setAttribute('transform', `translate(0,${(v % c.PER).toFixed(1)})`);
  // ---------- Räder: B neben A (0) oder hinter A (1)
  let hint = seg(t, tHi - .5, tNeu + .35, .7); hint = Math.max(hint, seg(t, tEiner - .25, tZw - .2, .45));
  const bx = lerp(-1.9, -.9, hint) * M, ay = (-2.4 - .9 * hint) * M, by = (-2.4 + 1.15 * hint) * M, knapp = eio(pr(t, tKnapp - .35, .6)) * (1 - eio(pr(t, tEnd - .1, .7)));
  const wk = knapp * 5 * Math.sin(t * 13);
  c.A.set(-.9 * M + knapp * 10, ay, t, 0, wk * .5); c.B.set(bx + knapp * 12, by, t, 2, wk);
  // ---------- dein Auto
  let dx = -1.75, dy = 0, dr = 0;
  { const e = eio(pr(t, tVor - .15, .5)) * (1 - eio(pr(t, tVor + .75, .5))); dx -= 1.1 * e; dr = -5 * Math.sin(Math.PI * pr(t, tVor - .15, .5)) + 5 * Math.sin(Math.PI * pr(t, tVor + .75, .5)); }
  dy += .35 * puls(t, tDr, .5) * -1 + .25 * hint * (t < tNeu + 1 ? 1 : 0);
  const ue = eio(pr(t, tUeb - .1, 1.5)) * (1 - eio(pr(t, tEnd - .1, .8)));
  const ziel = lerp(lerp(-5.1, -4.1, t > tAber ? hint : 0), -3.62, knapp);
  dx = lerp(dx, ziel, ue); dy = lerp(dy, -4.55, ue); dr += -6 * Math.sin(Math.PI * pr(t, tUeb - .1, 1.0));
  c.du.set(dx * M, dy * M, dr); c.du.bremse(t < 1.2 || (t > tVor + .7 && t < tVor + 1.4));
  // ---------- Schlange
  c.q.forEach((q, i) => { const k = eo3(pr(t, tSch + .25 + .32 * i, .9)), weg = eio(pr(t, tGef, .8)); const yy = lerp(14 + i * 6, 5.5 + i * 5.4, k) + .3 * puls(t, tDr + .1 * i, .4) * -1 + 26 * weg; zeig(q.g, t > tSch - .1 && t < tGef + 1); q.set((-1.75 + .1 * Math.sin(i * 2)) * M, yy * M); });
  // ---------- Markierungen
  { const k = Math.max(puls(t, wt('nebeneinander'), 1.1), puls(t, wt('Dürfen'), .9), .9 * puls(t, wt('Platz'), .9), t > tFrage && t < tR ? .55 + .45 * Math.sin(t * 6) : 0); c.ring.setAttribute('x', -2.45 * M); c.ring.setAttribute('y', -3.6 * M); c.ring.setAttribute('width', 2.2 * M); c.ring.setAttribute('height', 2.4 * M); op(c.ring, clamp(k)); }
  op(c.geg, .3 * eo3(pr(t, tGeg - .1, .3)) * (1 - pr(t, P(13), .3)));
  const li = (bx - .31 * M) + knapp * 12, re = (dx + .9) * M;
  if (knapp > .6) c.pf(re + 4, li - 4, -2.4 * M, eo3(pr(t, tKnapp + .1, .25)) * (1 - pr(t, tEnd - .2, .15)), '#ff4b33'); else { const l0 = hint > .5 ? -.9 * M - .31 * M : li; c.pf(l0 - 2 * M, l0, -2.4 * M, eo3(pr(t, t2m - .1, .3)) * (1 - pr(t, P(13) - .15, .15)), F.gelb); }
  c.aM.x = X((re + (t > tKnapp - .3 ? li : -2.2 * M)) / 2); c.aM.y = Y(-2.4 * M);
  c.aDu.x = X((dx - .9) * M + 14); c.aDu.y = Y((dy + 1.6) * M); c.aRad.x = X(-1.4 * M); c.aRad.y = Y(-3.0 * M); c.aG.x = 330; c.aG.y = 620;
  // ---------- Vergleich
  const pk = eo3(pr(t, tPan, .3)) * (1 - pr(t, tAber - .15, .25)); op(c.pn, pk);
  if (pk > 0) c.pan.forEach((p, i) => { p.st.setAttribute('transform', `translate(0,${((t * 240) % 180).toFixed(1)})`); const h = i ? eio(pr(t, tHint, .8)) : 0, ax = -.9 * M;
    p.A.set(ax, (-1.6 - .9 * h) * M, t, 0); if (p.B) p.B.set(lerp(-1.9, -.9, h) * M, (-1.6 + 1.2 * h) * M, t, 2);
    const auf = i ? tHint + .5 : tEin, k = eio(pr(t, auf, 1.0)); p.car.set(lerp(-2.9, -4.18, k) * M, lerp(1.6, -3.6, k) * M);
    if (i && t > tZwei - .3 && t < tHint + .4) { const e = Math.sin(Math.PI * clamp((t - tZwei + .3) / 1.2)); p.car.set((-2.9 - .7 * e) * M, (1.6 - .7 * e) * M); }
    p.pf(-3.24 * M, -1.24 * M, -1.6 * M - (i ? .5 * M : 0), eo3(pr(t, auf + .7, .25)), F.gelb);
    const gut = t > auf + .5, eng = i && t > tZwei && t < tHint; p.rand.setAttribute('stroke', gut ? '#2fc27b' : '#ff4b33'); op(p.rand, gut || eng ? 1 : 0); });
  // ---------- Blitz, Abdunklung
  op(c.weiss, .3 * (1 - pr(t, tR, .3)) * (t >= tR ? 1 : 0)); op(c.dunkel, .45 * eo3(pr(t, tJN, .3)) * (1 - pr(t, tR - .05, .1)));
  op(c.h1, 0);
  c.cd.forEach((b, i) => { b.el.style.transform = `scale(${(1.35 - .35 * eo3(pr(t, 30.95 + .7 * i, .25))).toFixed(3)})`; });
  c.ov.update(t, null, KAM2D);
}
boot({ DUR, build, frame });
