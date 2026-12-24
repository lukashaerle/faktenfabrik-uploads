// „Wer hat recht?“ #2 (T14, 24.12.2026, 17:30): Supermarkt-Parkplatz – du kommst von rechts, der andere fährt einfach durch.
// Aufbau nach system/t14/README.md, Abschnitt 3 (Vorlage system/t14/recht/). STIL FLACH, eine Draufsicht durch das ganze Video.
// Fakten (geprüft 24.12.2026): BGH, Urteil vom 22.11.2022, VI ZR 344/21 – auf öffentlichen Parkplätzen gilt „rechts vor links“ nicht,
//  solange die Fahrgassen keinen eindeutigen Straßencharakter haben; Fahrer müssen sich verständigen. Haftung im Fall 70 : 30,
//  vor allem zulasten des zu schnell fahrenden Beklagten (Berufungsgericht, vom BGH bestätigt). Quellen: ADAC, LTO.
//
// PLAN (Absatz → Gegenstand, Bewegung, Wort)
//  1 Hook          Kreuzung zweier Fahrgassen, rotes Auto (DU) von rechts, blaues von unten · Frage „WER HAT HIER VORFAHRT?“ ab Bild 0 · „zahlt“ ding
//  2 Streit        Blau fährt durch („fährt“), Rot bremst ruckartig, Ring um Rot („Vorfahrt“)
//  3 Ort           Totale: ganzer Parkplatz, Markt, Tannenbaum, Schnee, volle Lücken („Heiligabend“), Leute mit Wagen
//  4 Zuspitzung    zurück an die Kreuzung, Fahrgassen leuchten („Fahrgassen“, „kreuzen“), beide fahren los („los“)
//  5 Irrtum        gelber Vorfahrt-Pfeil vor dir („Rechts“)
//  6 plausibel     Schild 102 „Kreuzung mit Vorfahrt von rechts“ springt auf („Fahrschule“)
//  7 plausibel     Totale, gelber Rahmen um den ganzen Parkplatz („Supermarkt-Parkplatz“)
//  8 Frage         beide stehen, Ringe, JA/NEIN, Stille 2,3 s mit Countdown 3-2-1
//  9 Urteil        Stempel NICHT AUTOMATISCH (rot, thud + ding), Pfeil wird rot und verschwindet („automatisch“)
// 10 Fundstelle    Anzeige BGH 2022, VI ZR 344/21
// 11 Grenze        Auto rangiert („rangiert“), Kofferraum wird beladen („geladen“), Leute laufen („Menschen“) · Vergleich FAHRGASSE | WIE EINE STRASSE
// 12 Folge         beide langsam, Blickkontakt-Linie, Handzeichen
// 13 Betrag/Fehler Rot rollt, Blau ruckt los – Rums mit Funken („Kracht“), Anzeige 70 %, Balken 70 : 30
// 14 Schluss       Team Durchfahren / Team Warten, Kamera zurück ins Startbild (Schleife)
import DATA from './data.json';
import { boot } from '../stil3d/core/boot.js';
import { Overlay } from '../stil3d/core/overlay.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { clamp, lerp, pr, eo3, eio, mulberry32 } from '../stil3d/core/util.js';
import { S, F, buehne2d, KAM2D, anker2d } from '../flach/flach.js';
import { puls, zeig, op, funken } from '../flach/objekte.js';

const { wt, absatz, DUR } = zeiten(DATA);
const P = (n) => absatz(n) - 0.05;
const tZahlt = wt('zahlt'), tFaehrt = wt('fährt'), tVorf = wt('Vorfahrt'), tHeilig = P(3), tLuecke = wt('Lücke'), tBes = wt('besetzt');
const tZwei = P(4), tFG = wt('Fahrgassen'), tKreuz = wt('kreuzen'), tSchild = wt('Schild'), tAmpel = wt('Ampel'), tLos = wt('los');
const tGef = P(5), tRechts = wt('Rechts', 1), tUeber = wt('überall'), tKlingt = P(6), tFS = wt('Fahrschule'), tStvo = P(7), tSMP = wt('Supermarkt');
const tFrage = P(8), tJa = wt('Ja'), tNein = wt('nein'), tR = wt('Nein', 1), tAuto = wt('automatisch'), tPP = wt('Parkplätzen');
const tBGH = P(10), tBGHw = wt('Bundesgerichtshof'), t2022 = wt('2022');
const tGasse = P(11), tRang = wt('rangiert'), tGel = wt('geladen'), tMen = wt('Menschen'), tNur = wt('Nur'), tWie = wt('wie', 0, { ab: 48 }), tGelten = wt('gelten');
const tHeisst = P(12), tVerst = wt('verständigen'), tLang = wt('Langsam'), tBlick = wt('Blickkontakt'), tHand = wt('Handzeichen');
const tKracht = P(13), tKrachtW = wt('Kracht'), tZahlen = wt('zahlen'), tBeide = wt('beide', 0, { ab: 58 }), tFall = wt('Fall'), t70 = wt('70');
const tEnd = P(14), tTD = wt('Durchfahren'), tTW = wt('Warten');
const CD = [0, 1, 2].map((i) => wt('nein', 0, { end: true }) + 0.13 + 0.7 * i);    // Countdown in der Stille
const tBums = tKrachtW + 0.55;

const SOUNDS = [], ton = (t, a, g = 0.6) => SOUNDS.push([+Math.max(0, t).toFixed(3), a, g]);
[[0.2, 'pop', .5], [wt('rechts'), 'pop', .45], [tZahlt, 'ding', .45], [tFaehrt, 'whoosh', .6], [wt('durch'), 'hit', .45], [tVorf, 'pop', .5],
  [tHeilig, 'swipe', .5], [tLuecke, 'pop', .4], [tBes, 'pop', .45], [tZwei, 'whoosh', .5], [tFG, 'swipe', .4], [tKreuz, 'pop', .45], [tSchild, 'tick', .7], [tAmpel, 'tick', .7], [tLos, 'swipe', .45],
  [tGef, 'whoosh', .5], [tRechts, 'ding', .5], [tUeber, 'pop', .4], [tKlingt, 'swipe', .5], [tFS, 'pop', .6], [tStvo, 'whoosh', .5], [tSMP, 'ding', .5],
  [tFrage, 'whoosh', .5], [tJa, 'pop', .6], [tNein, 'pop', .6], [CD[0], 'tick', 1], [CD[1], 'tick', 1], [CD[2], 'tick', 1], [tR, 'thud', .95], [tR + .22, 'ding', .7], [tPP, 'swipe', .5],
  [tBGH, 'whoosh', .5], [tBGHw, 'hit', .5], [t2022, 'ding', .5], [tGasse, 'swipe', .55], [tRang, 'pop', .45], [tGel, 'pop', .45], [tMen, 'pop', .45], [tNur, 'whoosh', .55], [tWie, 'ding', .45], [tGelten, 'ding', .55],
  [tHeisst, 'whoosh', .5], [tVerst, 'pop', .45], [tLang, 'swipe', .4], [tBlick, 'tick', .7], [tHand, 'pop', .55], [tKracht, 'swipe', .45], [tBums, 'thud', .9], [tBums + .05, 'hit', .6], [tZahlen, 'pop', .5], [tBeide, 'pop', .5],
  [tFall, 'swipe', .45], [wt('Regel'), 'swipe', .4], [t70, 'thud', .8], [t70 + .2, 'ding', .6], [tEnd, 'whoosh', .55], [tTD, 'pop', .6], [tTW, 'pop', .6]].forEach((e) => ton(...e));
window.__ffSchnitte = SOUNDS.map((s) => s[0]).filter((x) => x > 0.3).sort((a, b) => a - b);

// ---------- Draufsicht-Auto (Front zeigt nach oben bei r = 0). Ursprung = Wagenmitte.
const CW = 92, CL = 214;
function autoTop(p, farbe, dunkel) {
  const o = S('g', {}, p), g = S('g', { transform: `translate(0,${-CL / 2})` }, o), w = CW, l = CL;
  S('rect', { x: -w / 2 + 6, y: 8, width: w, height: l, rx: 24, fill: '#000', opacity: .3 }, g);
  for (const x of [-w / 2 - 4, w / 2 - 7]) for (const y of [34, l - 62]) S('rect', { x, y, width: 11, height: 32, rx: 4, fill: '#111318' }, g);
  S('path', { d: `M ${-w / 2} 28 Q ${-w / 2} 0 ${-w / 2 + 25} 0 H ${w / 2 - 25} Q ${w / 2} 0 ${w / 2} 28 V ${l - 20} Q ${w / 2} ${l} ${w / 2 - 20} ${l} H ${-w / 2 + 20} Q ${-w / 2} ${l} ${-w / 2} ${l - 20} Z`, fill: farbe }, g);
  S('path', { d: `M ${-w / 2 + 8} 66 Q 0 49 ${w / 2 - 8} 66 L ${w / 2 - 15} 95 H ${-w / 2 + 15} Z`, fill: '#bfe6ff' }, g);
  S('rect', { x: -w / 2 + 13, y: 95, width: w - 26, height: 70, rx: 8, fill: dunkel }, g);
  S('path', { d: `M ${-w / 2 + 15} 165 H ${w / 2 - 15} L ${w / 2 - 9} 186 H ${-w / 2 + 9} Z`, fill: '#8fc3e2' }, g);
  for (const x of [-w / 2 + 6, w / 2 - 25]) S('rect', { x, y: 3, width: 19, height: 8, rx: 4, fill: '#fff3c4' }, g);
  const br = []; for (const x of [-w / 2 + 6, w / 2 - 25]) br.push(S('rect', { x, y: l - 9, width: 19, height: 7, rx: 3, fill: '#8a2418' }, g));
  return { g: o, set: (x, y, r = 0) => o.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${r.toFixed(2)})`),
    bremse: (b) => br.forEach((e) => e.setAttribute('fill', b ? '#ff5a40' : '#8a2418')) };
}
// einfaches geparktes Auto (wenige Elemente), optional mit Schneehaube
function parkTop(p, x, y, r, farbe, schnee) {
  const o = S('g', { transform: `translate(${x},${y}) rotate(${r})` }, p), g = S('g', { transform: `translate(0,${-CL / 2})` }, o), w = CW, l = CL;
  S('rect', { x: -w / 2 + 5, y: 7, width: w, height: l, rx: 22, fill: '#000', opacity: .28 }, g);
  S('rect', { x: -w / 2, y: 0, width: w, height: l, rx: 22, fill: farbe }, g);
  S('path', { d: `M ${-w / 2 + 8} 66 Q 0 49 ${w / 2 - 8} 66 L ${w / 2 - 15} 95 H ${-w / 2 + 15} Z`, fill: '#9fc6de' }, g);
  S('rect', { x: -w / 2 + 13, y: 95, width: w - 26, height: 70, rx: 8, fill: schnee ? '#eef3f8' : '#000', opacity: schnee ? .95 : .22 }, g);
  return o;
}
function mensch(p, mantel, wagen) {   // von oben: Schultern, Kopf mit Mütze, optional Einkaufswagen davor
  const g = S('g', {}, p);
  if (wagen) { const w = S('g', { transform: 'translate(0,-74)' }, g); S('rect', { x: -27, y: -40, width: 54, height: 72, rx: 6, fill: '#000', opacity: .25, transform: 'translate(5,5)' }, w);
    S('rect', { x: -27, y: -40, width: 54, height: 72, rx: 6, fill: '#aab3bf' }, w); for (let i = 1; i < 4; i++) S('path', { d: `M -27 ${-40 + i * 18} H 27`, stroke: '#7d8794', 'stroke-width': 3 }, w);
    S('rect', { x: -16, y: -30, width: 22, height: 20, rx: 3, fill: '#c8442f' }, w); S('rect', { x: 2, y: -8, width: 20, height: 18, rx: 3, fill: '#2fc27b' }, w); }
  S('ellipse', { cx: 6, cy: 6, rx: 30, ry: 20, fill: '#000', opacity: .25 }, g);
  S('ellipse', { rx: 30, ry: 19, fill: mantel }, g); S('circle', { r: 14, fill: '#e8b48c' }, g); S('circle', { r: 11, cy: 2, fill: '#c8442f' }, g); S('circle', { r: 5, cy: 2, fill: '#f5f2e9' }, g);
  return g;
}
function pfeilLinks(p) {          // gelbe Vorfahrt-Winkel auf der Fahrbahn, zeigen nach links
  const g = S('g', {}, p);
  for (let i = 0; i < 3; i++) S('path', { d: `M ${-i * 70 + 26} -34 L ${-i * 70 - 12} 0 L ${-i * 70 + 26} 34`, fill: 'none', stroke: F.gelb, 'stroke-width': 16, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
  return g;
}

const CSS = `
.jn { font: 900 74px/104px "FF Inter Display"; } .jn span { display: inline-block; width: 280px; height: 104px; border-radius: 26px; margin: 0 14px; }
.jn .j { background: #2fc27b; color: #0d1f16; } .jn .n { background: #ff4b33; color: #fff; }
.cd { font: 900 190px/190px "FF Inter Display"; color: #ffd33d; text-shadow: 0 0 34px rgba(0,0,0,.85), 0 6px 22px rgba(0,0,0,.7); }
.pt { font: 900 42px/48px "FF Inter Display"; color: #f5f2e9; text-shadow: 0 4px 18px rgba(0,0,0,.6); }
.pt.g { color: #3fd68a; } .pt.y { color: #ffd33d; }
.hl, .ro .v, .ro .l, .ro .z { text-shadow: 0 0 30px rgba(8,10,14,.95), 0 5px 20px rgba(8,10,14,.9) !important; }
`;

// Welt: Kreuzung der Fahrgassen bei (0, 0). Senkrechte Gasse x −150…150, waagerechte Gassen bei y −1300, 0, 1300 (je 300 breit).
const GASSEN_Y = [-1300, 0, 1300], BAY = 124, TIEF = 250;
async function build() {
  const { svg, defs } = buehne2d({ bg: '#2a2f38', punkte: false }); const c = {};
  const w = (c.welt = S('g', {}, svg)), rnd = mulberry32(24);
  S('rect', { x: -9000, y: -9000, width: 18000, height: 18000, fill: '#25402f' }, w);            // Wiese drumherum
  S('rect', { x: -2500, y: -1760, width: 5000, height: 3560, fill: '#4a505c' }, w);               // Asphalt (Buchten heller)
  S('rect', { x: -150, y: -1760, width: 300, height: 3560, fill: '#2f343d' }, w); for (const gy of GASSEN_Y) S('rect', { x: -2500, y: gy - 150, width: 5000, height: 300, fill: '#2f343d' }, w);
  // Grünstreifen zwischen den Reihen, mit Bäumen und Schnee
  for (const [y0, y1] of [[-900, -400], [400, 900]]) {
    S('rect', { x: -2350, y: y0 + 30, width: 2190, height: y1 - y0 - 60, rx: 40, fill: '#2f5a3e' }, w); S('rect', { x: 160, y: y0 + 30, width: 2190, height: y1 - y0 - 60, rx: 40, fill: '#2f5a3e' }, w);
    for (let i = 0; i < 14; i++) { const x = (i < 7 ? -2200 + i * 300 : 320 + (i - 7) * 300) + 60 * rnd(), y = (y0 + y1) / 2 + 80 * (rnd() - .5), q = 70 + 40 * rnd();
      S('circle', { cx: x + 16, cy: y + 18, r: q, fill: '#000', opacity: .22 }, w); S('circle', { cx: x, cy: y, r: q, fill: '#2d6b4a' }, w); S('circle', { cx: x - q * .25, cy: y - q * .25, r: q * .55, fill: '#e9f0f6', opacity: .85 }, w); }
  }
  // Parkbuchten mit Linien und (fast) überall Autos
  const FAR = ['#3b7be0', '#e8ecf2', '#2f9e8f', '#8a4fc0', '#d9a12a', '#5c6675', '#b84a3a', '#1f2a3a', '#7fb3d9', '#c9ced6'];
  for (const gy of GASSEN_Y) for (const s of [-1, 1]) {
    const yr = gy + s * (150 + TIEF / 2);
    for (const side of [-1, 1]) for (let k = 0; k < 17; k++) {
      const x = side * (170 + BAY / 2 + k * BAY);
      S('rect', { x: x - BAY / 2 - 3, y: Math.min(yr - s * TIEF / 2, yr + s * TIEF / 2), width: 6, height: TIEF, fill: '#e9edf2', opacity: .8 }, w);
      const sonder = (gy === 0 && s === 1 && side === -1 && k === 3) || (gy === 0 && s === -1 && side === -1 && k === 5);
      if (sonder) continue;                                         // eigene Autos für Rangieren und Beladen
      if (rnd() < .94) parkTop(w, x, yr, rnd() < .5 ? 0 : 180, FAR[Math.floor(rnd() * FAR.length)], rnd() < .55);
    }
  }
  // Rand: Gehweg und Markt oben, Tannenbaum am Eingang
  S('rect', { x: -2500, y: -1900, width: 5000, height: 140, fill: '#8d949e' }, w);
  S('rect', { x: -2500, y: -2900, width: 5000, height: 1000, fill: '#c6ccd5' }, w);
  for (let i = 0; i < 9; i++) S('rect', { x: -2100 + i * 480, y: -2600 + (i % 2) * 220, width: 180, height: 120, rx: 10, fill: '#a3abb6' }, w);
  S('rect', { x: -420, y: -1960, width: 840, height: 150, rx: 18, fill: '#c8442f' }, w); S('rect', { x: -420, y: -1840, width: 840, height: 26, fill: '#000', opacity: .2 }, w);
  c.baum = S('g', { transform: 'translate(700,-1830)' }, w); S('circle', { r: 110, fill: '#000', opacity: .25, cx: 14, cy: 16 }, c.baum);
  for (const [r, f] of [[110, '#1e6b45'], [78, '#27804f'], [46, '#2f9e5e']]) S('circle', { r, fill: f }, c.baum);
  S('path', { d: 'M 0 -22 L 6 -6 L 23 -6 L 9 4 L 14 21 L 0 11 L -14 21 L -9 4 L -23 -6 L -6 -6 Z', fill: F.gelb }, c.baum);
  c.lichter = []; for (let i = 0; i < 16; i++) { const a = i * 2.4, r = 30 + 70 * ((i * 37) % 16) / 16; c.lichter.push(S('circle', { cx: Math.cos(a) * r, cy: Math.sin(a) * r, r: 8, fill: ['#ffd33d', '#ff5a40', '#7fd3ff'][i % 3] }, c.baum)); }
  // gelber Rahmen um den ganzen Parkplatz (Absatz 7)
  c.rahmen = S('rect', { x: -2470, y: -1730, width: 4940, height: 3500, rx: 60, fill: 'none', stroke: F.gelb, 'stroke-width': 26, 'stroke-dasharray': '17000', 'stroke-dashoffset': 17000, opacity: 0 }, w);
  // Leuchtstreifen auf den Fahrgassen (Absatz 4)
  c.lv = S('rect', { x: -150, y: -1760, width: 300, height: 3560, fill: F.gelb, opacity: 0 }, w);
  c.lh = S('rect', { x: -2500, y: -150, width: 5000, height: 300, fill: F.gelb, opacity: 0 }, w);
  // Rangier-Auto und Lade-Auto mit Kofferraum
  c.rang = autoTop(w, '#2f9e8f', '#22766b'); c.rangX = -(170 + BAY / 2 + 3 * BAY); c.rangY = 150 + TIEF / 2;
  c.lade = autoTop(w, '#e8ecf2', '#b9c2cf'); c.ladeX = -(170 + BAY / 2 + 5 * BAY); c.ladeY = -(150 + TIEF / 2); c.lade.set(c.ladeX, c.ladeY, 0);
  c.klappe = S('rect', { x: -40, y: 0, width: 80, height: 46, rx: 8, fill: '#c9d0d9' }, w);
  c.kisten = [0, 1, 2].map((i) => S('rect', { x: -15, y: -15, width: 30, height: 30, rx: 4, fill: ['#c98a4a', '#2fc27b', '#c8442f'][i] }, w));
  c.lader = mensch(w, '#3b5bd0', true);
  // Fußgänger: zwei in den Totalen, zwei queren in Absatz 11
  c.leute = [['#7a3fa0', true], ['#d67818', false], ['#2a9d90', true], ['#b84a3a', false]].map(([f, k]) => mensch(w, f, k));
  // Pfeil, Ringe, Hauptautos, Funken, Blicklinie, Hand
  c.pfeil = pfeilLinks(w);
  c.ringR = S('rect', { rx: 40, fill: 'none', stroke: F.gelb, 'stroke-width': 9, 'stroke-dasharray': '30 18', opacity: 0 }, w);
  c.ringB = S('rect', { rx: 40, fill: 'none', stroke: F.gelb, 'stroke-width': 9, 'stroke-dasharray': '30 18', opacity: 0 }, w);
  c.B = autoTop(w, '#3b7be0', '#2a5cb0'); c.R = autoTop(w, '#e0382c', '#a8261c');
  c.blick = S('path', { fill: 'none', stroke: F.gelb, 'stroke-width': 7, 'stroke-dasharray': '4 16', 'stroke-linecap': 'round', opacity: 0 }, w);
  c.hand = S('g', {}, w); S('circle', { r: 15, fill: '#e8b48c' }, c.hand); for (let i = 0; i < 4; i++) S('rect', { x: -14 + i * 8, y: -30, width: 6, height: 18, rx: 3, fill: '#e8b48c' }, c.hand);
  c.fk = funken(w, { n: 18, seed: 7 }); c.fk2 = funken(w, { n: 12, seed: 3, farben: ['#ffffff', F.gelb] });
  // Schneefall (Bildschirm)
  c.schnee = S('g', {}, svg); const rs = mulberry32(5); c.fl = [];
  for (let i = 0; i < 45; i++) c.fl.push({ e: S('circle', { r: 2.5 + 4 * rs(), fill: '#ffffff', opacity: .25 + .3 * rs() }, c.schnee), x: 1180 * rs() - 50, y: 2000 * rs(), v: 60 + 90 * rs(), d: 30 * rs() });
  // Schild 102 (Kreuzung mit Vorfahrt von rechts), Bildschirm-Mitte
  c.sch = S('g', {}, svg); { const sg = S('g', {}, c.sch); S('path', { d: 'M 0 -190 L 200 160 L -200 160 Z', fill: '#000', opacity: .35, transform: 'translate(10,12)' }, sg);
    S('path', { d: 'M 0 -190 L 200 160 L -200 160 Z', fill: '#e22b20', stroke: '#e22b20', 'stroke-width': 30, 'stroke-linejoin': 'round' }, sg);
    S('path', { d: 'M 0 -110 L 128 118 L -128 118 Z', fill: '#f5f2e9', stroke: '#f5f2e9', 'stroke-width': 16, 'stroke-linejoin': 'round' }, sg);
    S('path', { d: 'M -46 -10 L 46 82 M 46 -10 L -46 82', stroke: '#111318', 'stroke-width': 26, 'stroke-linecap': 'round' }, sg); }
  // Vergleich (Absatz 11): links Fahrgasse, rechts Straße
  const pn = (c.pn = S('g', {}, svg)); S('rect', { width: 1080, height: 1920, fill: '#14171f' }, pn);
  c.pan = [0, 1].map((i) => { const x0 = i ? 552 : 92, id = 'cp' + i, cp = S('clipPath', { id }, defs); S('rect', { x: x0, y: 640, width: 436, height: 610, rx: 26 }, cp);
    const o = S('g', { 'clip-path': `url(#${id})` }, pn), mx = x0 + 218, my = 945, s = .42;
    S('rect', { x: x0, y: 640, width: 436, height: 610, fill: i ? '#2f5a3e' : '#3a3f4a' }, o);
    const z = S('g', { transform: `translate(${mx},${my}) scale(${s})` }, o);
    if (!i) { for (const sy of [-1, 1]) for (const sx of [-1, 1]) for (let k = 0; k < 4; k++) { const x = sx * (170 + BAY / 2 + k * BAY), y = sy * (150 + TIEF / 2);
        S('rect', { x: x - BAY / 2 - 3, y: y - TIEF / 2, width: 6, height: TIEF, fill: '#e9edf2', opacity: .8 }, z); if ((k + sy + sx + 4) % 3) parkTop(z, x, y, k % 2 ? 0 : 180, FAR[(k * 3 + sx + 4) % FAR.length], k % 2); }
      const m = mensch(z, '#7a3fa0', true); m.setAttribute('transform', 'translate(-330,40) rotate(90)'); }
    else { S('rect', { x: -700, y: -175, width: 1400, height: 350, fill: '#9aa1ab' }, z); S('rect', { x: -175, y: -1400, width: 350, height: 2800, fill: '#9aa1ab' }, z);
      S('rect', { x: -700, y: -140, width: 1400, height: 280, fill: '#30353f' }, z); S('rect', { x: -140, y: -1400, width: 280, height: 2800, fill: '#30353f' }, z);
      for (const q of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) S('rect', { x: q[0] < 0 ? -700 : 175, y: q[1] < 0 ? -1400 : 175, width: 525, height: 1225, fill: '#2f5a3e' }, z);
      for (let k = 2; k < 8; k++) for (const sg of [-1, 1]) { S('rect', { x: sg * k * 90 - 25, y: -4, width: 50, height: 8, fill: '#e9edf2' }, z); S('rect', { x: -4, y: sg * k * 90 - 25, width: 8, height: 50, fill: '#e9edf2' }, z); }
      for (const q of [[-1, -1], [1, 1]]) { const tx = q[0] * 380, ty = q[1] * 380; S('circle', { cx: tx, cy: ty, r: 90, fill: '#2d6b4a' }, z); S('circle', { cx: tx - 20, cy: ty - 20, r: 50, fill: '#e9f0f6', opacity: .8 }, z); } }
    const B = autoTop(z, '#3b7be0', '#2a5cb0'), R = autoTop(z, '#e0382c', '#a8261c');
    const rand = S('rect', { x: x0 + 4, y: 644, width: 428, height: 602, rx: 24, fill: 'none', stroke: '#fff', 'stroke-width': 8, opacity: 0 }, pn); return { B, R, rand }; });
  // Balken 70 : 30 (Absatz 13)
  c.bal = S('g', {}, svg); S('rect', { x: 150, y: 1120, width: 780, height: 64, rx: 32, fill: '#0a0d12', opacity: .85 }, c.bal);
  c.b70 = S('rect', { x: 160, y: 1130, width: 0, height: 44, rx: 22, fill: F.gelb }, c.bal); c.b30 = S('rect', { x: 920, y: 1130, width: 0, height: 44, rx: 22, fill: '#f5f2e9' }, c.bal);
  c.weiss = S('rect', { width: 1080, height: 1920, fill: '#fff6ea', opacity: 0 }, svg); c.dunkel = S('rect', { width: 1080, height: 1920, fill: '#0a0d12', opacity: 0 }, svg);
  const g = S('linearGradient', { id: 'rob', x1: 0, y1: 0, x2: 0, y2: 1 }, defs); S('stop', { offset: 0, 'stop-color': '#080a0e', 'stop-opacity': .82 }, g); S('stop', { offset: .7, 'stop-color': '#080a0e', 'stop-opacity': .58 }, g); S('stop', { offset: 1, 'stop-color': '#080a0e', 'stop-opacity': 0 }, g);
  S('rect', { width: 1080, height: 640, fill: 'url(#rob)' }, svg);

  const sty = document.createElement('style'); sty.textContent = CSS; document.head.appendChild(sty);
  const ov = (c.ov = new Overlay(DATA, { chip: 'Wer hat recht?', folge: 2 }));
  const mi = (b) => { b.el.style.left = '-34px'; return b; }, hl = (html, a, b, cls = 'hl xs') => mi(ov.block({ html, cls, top: cls === 'hl s' ? 330 : 346, tIn: a, tOut: b - .2, blur: a < 0 ? 0 : 6 }));
  hl('WER HAT HIER<br><span class="y">VORFAHRT?</span>', -1, tHeilig, 'hl s');
  hl('HEILIGABEND:<br><span class="y">JEDE LÜCKE BESETZT</span>', tHeilig, tZwei); hl('ZWEI FAHRGASSEN<br><span class="y">TREFFEN SICH</span>', tZwei, tSchild);
  hl('KEIN SCHILD,<br><span class="y">KEINE AMPEL</span>', tSchild, tGef); hl('DEIN GEFÜHL:<br><span class="y">RECHTS VOR LINKS</span>', tGef, tKlingt);
  hl('SO LERNT MAN ES<br><span class="y">IN DER FAHRSCHULE</span>', tKlingt, tStvo); hl('DIE STVO GILT<br><span class="y">AUCH HIER</span>', tStvo, tFrage);
  hl('HAST DU HIER<br><span class="y">VORFAHRT?</span>', tFrage, tR);
  hl('AUF PARKPLÄTZEN MEIST<br><span class="y">KEIN RECHTS VOR LINKS</span>', tPP, tBGHw);
  const ro = (l, v, z, a, b) => mi(ov.block({ cls: 'ro', top: 324, tIn: a, tOut: b - .2, blur: 6, html: `<div class="l">${l}</div><div class="v">${v}</div><div class="z">${z}</div>` }));
  ro('BUNDESGERICHTSHOF', '2022', 'URTEIL 22.11.2022 · VI ZR 344/21', tBGHw - .05, tGasse);
  hl('EINE FAHRGASSE IST<br><span class="y">KEINE STRASSE</span>', tGasse, tNur); hl('AUSNAHME: GEBAUT<br><span class="y">WIE EINE STRASSE</span>', tNur, tHeisst);
  hl('IHR MÜSST EUCH<br><span class="y">VERSTÄNDIGEN</span>', tHeisst, tKracht); hl('KRACHT ES:<br><span class="y">OFT ZAHLEN BEIDE</span>', tZahlen, tFall);
  ro('IM BGH-FALL: DER SCHNELLERE', '70 %', 'BGH VI ZR 344/21 · HAFTUNG 70 : 30', t70 - .05, tEnd);
  hl('WER HAT FÜR<br><span class="y">DICH RECHT?</span>', tEnd, 1e6);
  c.jn = mi(ov.block({ cls: 'jn', top: 1130, tIn: tJa, tOut: tR - .22, blur: 0, html: '<span class="j">JA</span><span class="n">NEIN</span>' }));
  c.cd = [3, 2, 1].map((n, i) => mi(ov.block({ cls: 'cd', top: 880, tIn: CD[i], tOut: CD[i] + .52, blur: 0, fade: .1, out: .1, html: String(n) })));
  c.st = ov.stamp({ text: 'NICHT AUTOMATISCH', kind: 'rot', top: 900, tIn: tR + .01, tOut: tBGHw - .3, rot: -7 }); c.st.el.style.left = '500px'; c.st.el.style.fontSize = '56px';
  const pb = (html, cls, i, a, b, top) => { const e = ov.block({ html, cls: 'pt ' + cls, top, tIn: a, tOut: b, blur: 0 }); e.el.style.width = '436px'; e.el.style.left = (i ? 552 : 92) + 'px'; return e; };
  pb('FAHRGASSE', '', 0, tNur + .15, tHeisst - .2, 578); pb('WIE EINE STRASSE', '', 1, tWie - .05, tHeisst - .2, 578);
  pb('ABSPRECHEN', 'y', 0, tNur + .6, tHeisst - .2, 1186); { const e = pb('RECHTS VOR LINKS', 'g', 1, tGelten - .05, tHeisst - .2, 1192); e.el.style.font = '900 34px/40px "FF Inter Display"'; e.el.style.width = '360px'; }
  c.aR = anker2d(); c.aB = anker2d(); c.aRang = anker2d(); c.aLade = anker2d(); c.aLeute = anker2d(); c.aBlick = anker2d();
  ov.tag({ html: 'DU', cls: 'yel', anchor: c.aR, off: [0, 120], tIn: .25, tOut: tHeilig - .1 }); ov.tag({ html: 'DER ANDERE', cls: 'dark', anchor: c.aB, off: [-210, 0], tIn: wt('andere') - .05, tOut: tFaehrt + .5 });
  ov.tag({ html: 'DU', cls: 'yel', anchor: c.aR, off: [0, 120], tIn: tLos - .1, tOut: tGef - .1 });
  ov.tag({ html: 'RANGIEREN', cls: 'dark', anchor: c.aRang, off: [0, 115], tIn: tRang - .05, tOut: tNur - .2 }); ov.tag({ html: 'LADEN', cls: 'dark', anchor: c.aLade, off: [-170, 60], tIn: tGel - .05, tOut: tNur - .2 });
  ov.tag({ html: 'FUSSGÄNGER', cls: 'yel', anchor: c.aLeute, off: [190, 0], tIn: tMen - .05, tOut: tNur - .2 });
  ov.tag({ html: 'LANGSAM', cls: 'dark', anchor: c.aR, off: [0, 130], tIn: tLang - .05, tOut: tBlick - .1 }); ov.tag({ html: 'BLICKKONTAKT', cls: 'yel', anchor: c.aBlick, off: [210, 110], tIn: tBlick - .05, tOut: tHand - .1 });
  ov.tag({ html: 'HANDZEICHEN', cls: 'yel', anchor: c.aB, off: [-230, -40], tIn: tHand - .05, tOut: tKracht - .2 });
  ov.tag({ html: 'TEAM DURCHFAHREN', cls: 'yel', anchor: c.aB, off: [-260, 0], tIn: tTD - .1 }); ov.tag({ html: 'TEAM WARTEN', cls: 'yel', anchor: c.aR, off: [0, 130], tIn: tTW - .1 });
  c.sounds = SOUNDS; return c;
}

// Pfad aus Schlüsselbildern [t, a, b, …] mit weichem Übergang je Abschnitt
function key(K, t) { if (t <= K[0][0]) return K[0].slice(1); for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const k = eio(clamp((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); return K[i].slice(1).map((v, j) => lerp(K[i - 1][j + 1], v, k)); } return K[K.length - 1].slice(1); }
const seg = (t, a, b, d = .4) => eio(pr(t, a, d)) * (1 - eio(pr(t, b, d)));

function frame(t, c) {
  // ---------- Kamera [t, x, y, Zoom]
  const b0 = [180, 160, 1.2], b1 = [180, 200, 1.15];
  const KC = [[0, ...b0], [tFaehrt - .2, 175, 215, 1.24], [tFaehrt + .05, 150, 60, 1.12], [tVorf - .3, 140, -20, 1.1], [tVorf, 260, 40, 1.35], [tHeilig - .05, 260, 40, 1.37],
    [tHeilig + .12, 0, -300, .44], [tZwei - .1, 60, -230, .5], [tZwei + .1, ...b1], [tSchild - .1, 180, 240, 1.2], [tSchild + .15, 200, 180, 1.3], [tLos - .1, 200, 220, 1.12], [tLos + 1.2, ...b1],
    [tGef - .05, 185, 240, 1.15], [tGef + .15, 260, 60, 1.4], [tKlingt - .05, 250, 60, 1.45], [tKlingt + .15, 180, 260, 1.0], [tStvo - .05, 180, 260, 1.05],
    [tStvo + .15, 0, -120, .44], [tFrage - .05, 0, -120, .48], [tFrage + .15, 180, 180, 1.05], [tR - .05, 180, 185, 1.1], [tR + .1, 180, 180, 1.02], [tPP - .05, 175, 180, 1.06],
    [tPP + .15, 100, 120, .7], [wt('Regel') - .1, 100, 120, .74], [wt('Regel') + .1, 220, 60, .9], [tBGH - .05, 220, 60, .92], [tBGH + .15, 180, 140, 1.15], [tGasse - .05, 200, 150, 1.2], [tGasse + .15, -380, 30, .8], [tNur - .05, -400, 20, .84],
    [tHeisst + .1, 180, 220, 1.2], [tBlick, 160, 180, 1.3], [tKracht - .05, 160, 180, 1.32], [tKracht + .1, 140, 120, 1.25], [tBums, 120, 100, 1.3], [tFall, 115, 95, 1.3], [tEnd - .05, 110, 90, 1.34],
    [tEnd + .15, 180, 220, 1.16], [DUR - .3, ...b0], [DUR, ...b0]];
  let [cx, cy, z] = key(KC, t);
  const sh = t >= tBums ? Math.exp(-(t - tBums) * 7) : 0; cx += 18 * sh * Math.sin(t * 61); cy += 14 * sh * Math.cos(t * 53);
  const sx = 540, sy = 905, X = (wx) => sx + (wx - cx) * z, Y = (wy) => sy + (wy - cy) * z;
  c.welt.setAttribute('transform', `translate(${(sx - cx * z).toFixed(2)},${(sy - cy * z).toFixed(2)}) scale(${z.toFixed(4)})`);
  // ---------- Blau (der andere): senkrecht nach oben, x = 70
  const KB = [[0, 400], [tFaehrt, 330], [tFaehrt + 1.25, -760], [tHeilig, -760], [tHeilig + .01, 1160], [tZwei - .2, 700], [tLos, 640], [tLos + 1.3, 280], [tLang, 280], [tLang + 1.0, 240],
    [tKrachtW, 240], [tBums, 72], [tBums + .3, 92], [tEnd, 92], [tEnd + .01, 380], [DUR, 400]];
  const by = key(KB, t)[0], brot = t > tBums && t < tEnd ? -8 * eo3(pr(t, tBums, .3)) : 0;
  c.B.set(70, by, brot); c.B.bremse((t > tLos + 1.1 && t < tKrachtW) || t > tBums);
  // ---------- Rot (du): waagerecht nach links, y = −70
  const rx = key([[0, 480], [tFaehrt, 330], [tFaehrt + .4, 292], [tFaehrt + .65, 302], [tHeilig, 302], [tHeilig + .01, 1150], [tZwei - .2, 720], [tLos, 700], [tLos + 1.3, 300], [tLang, 300], [tLang + 1.0, 262],
    [tHand + .25, 262], [tBums, 150], [tBums + .3, 168], [tEnd, 168], [tEnd + .01, 450], [DUR, 480]], t)[0];
  const rrot = -90 + (t > tBums && t < tEnd ? 7 * eo3(pr(t, tBums, .3)) : 0) - 2.5 * puls(t, tFaehrt + .25, .45);
  c.R.set(rx, -70, rrot); c.R.bremse(t < .6 || (t > tFaehrt && t < tHeilig) || (t > tLos + 1.1 && t < tHand + .2) || t > tBums);
  // ---------- Ringe um die Autos
  const ring = (el, x, y, k, quer) => { el.setAttribute('x', x - (quer ? 130 : 70)); el.setAttribute('y', y - (quer ? 70 : 130)); el.setAttribute('width', quer ? 260 : 140); el.setAttribute('height', quer ? 140 : 260); op(el, clamp(k)); };
  const fr = t > tFrage && t < tR ? .55 + .45 * Math.sin(t * 6) : 0;
  ring(c.ringR, rx, -70, Math.max(puls(t, tVorf, 1.1), puls(t, .3, 1.0), fr), true); ring(c.ringB, 70, by, Math.max(puls(t, wt('andere'), 1.0), fr), false);
  // ---------- Fahrgassen leuchten, gelber Rahmen
  op(c.lv, .28 * Math.max(puls(t, tFG, 1.2), puls(t, tKreuz, 1.0))); op(c.lh, .28 * puls(t, tKreuz, 1.0));
  { const k = eo3(pr(t, tSMP - .1, .9)); c.rahmen.setAttribute('stroke-dashoffset', (17000 * (1 - k)).toFixed(0)); op(c.rahmen, seg(t, tSMP - .15, tFrage - .1, .2)); }
  // ---------- Vorfahrt-Pfeil: erscheint auf „Rechts“, wird beim Urteil rot und verschwindet auf „automatisch“
  { const k = eo3(pr(t, tRechts - .05, .35)), weg = eio(pr(t, tAuto, .6)); op(c.pfeil, k * (1 - weg));
    c.pfeil.setAttribute('transform', `translate(${(rx - 190 - 40 * weg).toFixed(1)},-70) scale(${(1 + .12 * puls(t, tRechts, .4) + .1 * puls(t, tUeber, .4)).toFixed(3)})`);
    c.pfeil.querySelectorAll('path').forEach((p) => p.setAttribute('stroke', t > tR ? F.rot : F.gelb)); }
  // ---------- Rangieren, Laden, Fußgänger
  { const k = seg(t, tRang - .05, tMen + .4, .9); c.rang.set(c.rangX + 40 * k, c.rangY - 215 * k, 180 - 28 * k); c.rang.bremse(k > .02 && k < .98); c.aRang.x = X(c.rangX); c.aRang.y = Y(c.rangY - 215 * k); }
  { const auf = seg(t, tGel - .3, tNur + .2, .35); c.klappe.setAttribute('transform', `translate(${c.ladeX},${c.ladeY + CL / 2 - 4}) scale(1,${(.15 + .85 * auf).toFixed(3)})`); op(c.klappe, auf);
    c.lader.setAttribute('transform', `translate(${c.ladeX},${c.ladeY + CL / 2 + 150})`);
    c.kisten.forEach((e, i) => { const k = eo3(pr(t, tGel + .1 + .3 * i, .35)); const x = c.ladeX + (i - 1) * 22, y0 = c.ladeY + CL / 2 + 82, y1 = c.ladeY + CL / 2 - 40;
      e.setAttribute('transform', `translate(${x},${lerp(y0, y1, k).toFixed(1)}) scale(${(1 - .25 * k).toFixed(3)})`); op(e, t > tGel - .3 && t < tNur + .2 ? 1 : 0); });
    c.aLade.x = X(c.ladeX); c.aLade.y = Y(c.ladeY); }
  { const L = c.leute; const gang = (e, x, y, r) => e.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${r})`);
    const tot = (t > tHeilig && t < tZwei) || (t > tStvo && t < tFrage), tt = t * 70;
    zeig(L[0], tot); zeig(L[1], tot); gang(L[0], -600 + (tt % 900), -1830, 90); gang(L[1], 900 - ((tt * .8) % 1100), -1300 + 60 * Math.sin(t), -90);
    const q = t > tMen - 1.2 && t < tNur + .1, k = pr(t, tMen - 1.0, 2.0); zeig(L[2], q); zeig(L[3], q);
    gang(L[2], -540, lerp(330, -330, k), 0); gang(L[3], -440, lerp(-380, 280, k), 180); c.aLeute.x = X(-440); c.aLeute.y = Y(lerp(-380, 280, k)); }
  // ---------- Blickkontakt und Hand
  { const k = seg(t, tBlick - .05, tKracht, .3); const ax = rx - 30, ay = -70 + 30, bx = 70 - 30, byy = by - 30; c.blick.setAttribute('d', `M ${ax} ${ay} L ${bx} ${byy}`); c.blick.setAttribute('stroke-dashoffset', (-t * 60).toFixed(1)); op(c.blick, k);
    c.aBlick.x = X((ax + bx) / 2); c.aBlick.y = Y((ay + byy) / 2);
    const h = seg(t, tHand - .05, tKrachtW, .25); c.hand.setAttribute('transform', `translate(${70 - 62 - 10 * h},${by - 25}) rotate(${(-90 + 25 * Math.sin(t * 14)).toFixed(1)}) scale(${(.2 + .8 * h).toFixed(3)})`); op(c.hand, h); }
  c.fk.update(t, tBums, 85, -32, 1.4, .8); c.fk2.update(t, tBums + .05, 85, -32, 1.0, .6);
  // ---------- Anker
  c.aR.x = X(rx); c.aR.y = Y(-70); c.aB.x = X(70); c.aB.y = Y(by);
  // ---------- Tannenbaum-Lichter
  c.lichter.forEach((e, i) => op(e, .45 + .55 * (Math.sin(t * 3 + i * 1.7) > 0 ? 1 : 0)));
  // ---------- Schnee (Bildschirm)
  for (const f of c.fl) { const y = (f.y + t * f.v) % 2000 - 40, x = f.x + f.d * Math.sin(t * .8 + f.y); f.e.setAttribute('cx', x.toFixed(1)); f.e.setAttribute('cy', y.toFixed(1)); }
  op(c.schnee, 1 - .6 * seg(t, tNur, tHeisst, .3));
  // ---------- Schild 102
  { const k = seg(t, tFS - .05, tStvo - .1, .25), s = .2 + .8 * eo3(pr(t, tFS - .05, .3)) + .05 * puls(t, tFS + .3, .3); op(c.sch, k); c.sch.setAttribute('transform', `translate(540,840) scale(${s.toFixed(3)})`); }
  // ---------- Vergleich
  const pk = eo3(pr(t, tNur, .3)) * (1 - pr(t, tHeisst - .15, .25)); op(c.pn, pk);
  if (pk > 0) c.pan.forEach((p, i) => { const k = eio(pr(t, tNur + .2, 1.6)), y0 = lerp(760, 300, k), x0 = lerp(760, 300, k);
    p.B.set(70, y0, 0); p.R.set(x0, -70, -90); p.R.bremse(k > .95); p.B.bremse(k > .95);
    const gut = i ? t > tGelten - .05 : t > tNur + .6; p.rand.setAttribute('stroke', i ? '#2fc27b' : F.gelb); op(p.rand, gut ? 1 : 0); });
  // ---------- Balken 70 : 30
  { const k = eo3(pr(t, t70 - .05, .5)); op(c.bal, seg(t, t70 - .1, tEnd - .1, .2)); c.b70.setAttribute('width', (536 * k).toFixed(1)); c.b30.setAttribute('x', (920 - 224 * k).toFixed(1)); c.b30.setAttribute('width', (224 * k).toFixed(1)); }
  // ---------- Blitze, Abdunklung
  op(c.weiss, Math.max(t >= tR ? .3 * (1 - pr(t, tR, .3)) : 0, t >= tBums ? .35 * (1 - pr(t, tBums, .25)) : 0, t >= tHeilig ? .25 * (1 - pr(t, tHeilig, .22)) : 0));
  op(c.dunkel, .45 * eo3(pr(t, tJa, .3)) * (1 - pr(t, tR - .05, .1)));
  c.cd.forEach((b, i) => { b.el.style.transform = `scale(${(1.35 - .35 * eo3(pr(t, CD[i], .25))).toFixed(3)})`; });
  c.ov.update(t, null, KAM2D);
}
boot({ DUR, build, frame });
