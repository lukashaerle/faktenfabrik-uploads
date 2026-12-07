// DEMO Look v4 + Fabrik-Welt (07.12.2026). Vorlage: Mythos oder Fakt? #9 „Weißer Belag auf Schokolade = Schimmel?“ – STIL 3D, 07.12.2026 17:30
//  1 Hook      Tafel mit grauem Belag + Schoko-Nikolaus. Block „WEISSER BELAG = SCHIMMEL?“
//  2 Nikolaus  Kamera zum Nikolaus, Etikett „GRAUE FLECKEN“.
//  3 Mythos    Stempel „MYTHOS“.
//  4 Wasser    Tafel nah, Block „ZU WENIG WASSER FÜR SCHIMMEL“.
//  5 Fettreif  Studio warm (gelb), Belag wächst auf der Tafel, Block „FETTREIF“, Etikett „KAKAOBUTTER“.
//  6 Zuckerreif  Studio kalt (blau), Tropfen erscheinen, zweite Tafel bekommt körnigen Belag, Block „ZUCKERREIF“.
//  7 Fingertest  beide Tafeln, Etiketten „SCHMIERIG“ / „TROCKEN & KÖRNIG“.
//  8 Harmlos   Studio grün, Block „HARMLOS“, Thermometer „12–20 °C“.
//  9 Bitte     Marken-Blau, Block „HÄTTEST DU SIE GEGESSEN?“
// 10 Loop      Startbild.
import * as THREE from 'three';
import { boot } from '../stil3d/core/boot.js';
import { createLook } from '../stil3d/core/look.js';
import { cam, camAt, sine, smooth } from '../stil3d/core/kamera.js';
import { Overlay, ICON } from '../stil3d/core/overlay.js';
import { RoundedBoxGeometry, splitter, staub, atmen, PALETTEN, veredeln } from '../stil3d/core/kit.js';
import { fabrik } from '../stil3d/objekte/fabrik.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { pr, sstep, canvasTex, mulberry32 } from '../stil3d/core/util.js';
import { tafel, nikolaus, thermometer } from '../stil3d/objekte/schokolade.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);
const P = (n) => absatz(n);


const T1 = [-0.12, 0, 0.065], T2 = [-0.3, 0, -0.07], NK = [0.06, 0, -0.03], TH = [0.56, 0, 0.02], MX = 0.32;
const c = (tgt, dir, d, fov = 22) => cam(tgt, dir, d, fov);
// Einstellungen (spätestens alle ~2,5 s eine neue). [Start, Kamera] – zwischen zwei Einstellungen eine schnelle, weiche Fahrt (0,45 s)
const E = [
  [0.0,          c([-0.02, 0.04, 0.0], [0.15, 0.36, 1], 0.8, 24)],      // Hook: Fabrik-Totale, Band mit Tafeln + Nikolaus
  [wt('weißer') - 0.15, c([T1[0], 0.01, T1[2]], [0.1, 0.55, 1], 0.36, 20)],   // Makro: Belag auf Tafel 1
  [P(2) - 0.1,   c([NK[0], 0.065, NK[2]], [0.35, 0.18, 1], 0.62, 20)],      // Nikolaus, leicht von unten
  [wt('Wegwerfen') - 0.15, c([NK[0], 0.06, NK[2]], [-0.45, 0.3, 1], 0.62, 22)], // Gegenschuss
  [P(3) - 0.35,  c([MX, 0.17, -0.06], [0.55, 0.25, 1], 1.45, 24)],          // Prüfmaschine stempelt MYTHOS
  [P(3) + 0.4,   c([MX, 0.0, 0.03], [0.25, 0.75, 1], 0.75, 22)],            // Abdruck auf dem Band von oben
  [P(4) - 0.05,  c([T1[0], 0.006, T1[2]], [0.3, 0.35, 1], 0.32, 18)],     // Tafel ganz nah
  [wt('Wasser') - 0.3, c([T1[0] + 0.03, 0.004, T1[2]], [-0.35, 0.6, 1], 0.26, 18)],
  [P(5) - 0.05,  c([T1[0], 0.01, T1[2]], [0.0, 0.8, 1], 0.42, 20)],       // Reif: Draufsicht schräg
  [wt('warm') - 0.2, c([T1[0], 0.006, T1[2]], [0.45, 0.4, 1], 0.3, 18)],
  [wt('Kakaobutter') - 0.2, c([T1[0] - 0.02, 0.004, T1[2]], [-0.2, 0.5, 1], 0.2, 16)], // extremes Makro
  [P(6) - 0.05,  c([T2[0], 0.01, T2[2]], [0.3, 0.6, 1], 0.45, 20)],       // Zuckerreif, Tafel 2
  [wt('Kondenswasser') - 0.2, c([T2[0], 0.004, T2[2]], [-0.25, 0.45, 1], 0.22, 16)],
  [wt('Zuckerreif') - 0.25, c([T2[0], 0.008, T2[2]], [0.2, 0.9, 1], 0.36, 20)],
  [P(7) - 0.05,  c([-0.2, 0.01, 0.0], [0.05, 0.7, 1], 0.62, 22)],         // beide Tafeln
  [wt('Zuckerreif', 1) - 0.2, c([T2[0], 0.006, T2[2]], [0.4, 0.4, 1], 0.3, 18)],
  [P(8) - 0.05,  c([0.48, 0.05, 0.0], [0.15, 0.3, 1], 0.75, 22)],         // Thermometer fährt aufs Band
  [wt('zwölf') - 0.3, c([TH[0], 0.07, TH[2]], [0.4, 0.15, 1], 0.5, 20)],
  [P(9) - 0.1,   c([0.0, 0.08, 0.0], [-0.5, 0.12, 1], 1.15, 24)],         // Fabrik-Totale von unten
  [P(10) - 0.2,  c([-0.02, 0.04, 0.0], [0.15, 0.36, 1], 0.8, 24)],       // Loop = Startbild
];
window.__ffSchnitte = E.slice(1).map((e) => e[0]);
const KS = []; E.forEach(([t0, k], i) => { if (i === 0) KS.push({ t: 0, ...k }); else { KS.push({ t: t0, ...KS[KS.length - 1], e: sine }); KS.push({ t: t0 + 0.45, ...k, e: smooth }); } }); KS.push({ t: DUR, ...KS[KS.length - 1], e: sine });
// Haltephasen nicht einfrieren: zwischen zwei Fahrten läuft atmen() drüber (siehe frame)
const SOUNDS = [];
const snd = (t, k, g) => SOUNDS.push([+t.toFixed(3), k, g]);

async function build(lap) {
  const look = createLook({ fps: 60, grade: true, ao: true, bloom: 0.08, vivid: true, foto: true, agx: true });
  const F = fabrik({ pal: 'rot', maschineX: MX }); look.prepare(F.scene, 0.32);
  const S = F;
  const t1 = tafel({ art: 'fett', seed: 3 }); t1.position.set(...T1); t1.rotation.y = 0.12; S.scene.add(t1);
  const t2 = tafel({ art: 'zucker', seed: 8 }); t2.position.set(...T2); t2.rotation.y = -0.1; S.scene.add(t2);
  const nk = nikolaus(); nk.position.set(...NK); nk.rotation.y = -0.6; S.scene.add(nk);
  const th = thermometer(); th.position.set(...TH); th.rotation.y = -0.35; S.scene.add(th);
  const sp = splitter(S.scene, { n: 6, mitte: [-0.05, 0.14, -0.12], breite: [0.6, 0.08, 0.08] });   // nur hinter dem Motiv
  const dust = staub(S.scene, { n: 70, mitte: [0, 0.15, -0.15], groesse: [0.8, 0.3, 0.25], farbe: 0xffe6c0, helligkeit: 0.7 });
  veredeln(S.scene);
  lap('Szene');

  const ov = new Overlay(DATA, { chip: 'Mythos oder Fakt?', folge: 9 });
  const hook = '<div><span class="y">WEISSER BELAG</span></div><div>= SCHIMMEL?</div>';
  ov.block({ html: hook, top: 330, tIn: -1, tOut: P(2) - 0.2, blur: 0 });
  ov.block({ html: hook, top: 330, tIn: P(10) + 0.2 });
  ov.tag({ html: 'GRAUE FLECKEN', cls: 'yel', anchor: nk.userData.anker, off: [-200, -260], tIn: wt('Flecken') - 0.04, tOut: P(3) - 0.15 });
  ov.stamp({ text: 'MYTHOS', kind: 'rot', top: 420, rot: -8, tIn: wt('Mythos') + 0.12, tOut: P(3) + 0.45 }).el.style.fontSize = '78px';
  ov.block({ html: 'ZU WENIG WASSER<br><span class="y">FÜR SCHIMMEL</span>', cls: 'hl xs', top: 340, tIn: wt('Wasser') - 0.05, tOut: P(5) - 0.1 });
  ov.block({ html: '<span class="y">FETTREIF</span>', cls: 'hl s', top: 340, tIn: wt('Fettreif') - 0.03, tOut: P(6) - 0.1 });
  ov.tag({ html: 'KAKAOBUTTER', anchor: t1.userData.anker, off: [-150, -300], tIn: wt('Kakaobutter') - 0.04, tOut: P(6) - 0.1 });
  ov.block({ html: '<span class="y">ZUCKERREIF</span>', cls: 'hl s', top: 340, tIn: wt('Zuckerreif') - 0.03, tOut: P(7) - 0.1 });
  ov.tag({ html: 'KONDENSWASSER', anchor: t2.userData.anker, off: [150, -300], tIn: wt('Kondenswasser') - 0.04, tOut: P(7) - 0.1 });
  ov.tag({ html: 'FETT: SCHMIERIG', cls: 'yel', anchor: t1.userData.anker, off: [200, -170], tIn: P(7) + 0.6, tOut: P(8) - 0.1 });
  ov.tag({ html: 'ZUCKER: KÖRNIG', cls: 'yel', anchor: t2.userData.anker, off: [120, -200], tIn: wt('Zuckerreif', 1) - 0.04 + 0.0, tOut: P(8) - 0.1 });
  ov.block({ html: '<span class="g">HARMLOS</span>' + ICON.check, cls: 'hl s', top: 340, tIn: wt('harmlos') - 0.04, tOut: P(9) - 0.1 });
  ov.tag({ html: 'LAGERN: 12–20 °C', cls: 'yel', anchor: th.userData.anker, off: [-220, 280], tIn: wt('zwölf') - 0.04, tOut: P(9) - 0.1 });
  ov.block({ html: '<div>HÄTTEST DU SIE</div><div><span class="y">GEGESSEN?</span></div>', cls: 'hl s', top: 330, tIn: wt('Schreib') - 0.03, tOut: P(10) - 0.1 });

  for (const b of ov.blocks) if (b.tIn > 0.2) snd(b.tIn, 'pop', 0.6);
  for (const d of ov.tags) snd(d.tIn, 'pop', 0.65);
  for (const s of ov.stamps) snd(s.tIn + 0.05, 'thud', 0.9);
  snd(wt('Mythos') - 0.2, 'whoosh', 0.5);
  SOUNDS.sort((a, b) => a[0] - b[0]);
  await look.compile([S.scene]);
  return { look, S, t1, t2, nk, th, sp, dust, ov, sounds: SOUNDS };
}

function frame(t, ctx) {
  const { look, S, t1, t2, nk, th, sp, dust, ov } = ctx;
  nk.userData.setReif(1);
  let r1 = 1; if (t >= P(5) && t < P(6)) r1 = pr(t, wt('warm'), 2.2);
  t1.userData.setReif(r1);
  let r2 = 1, tr = 0;
  if (t >= P(6) - 0.3 && t < P(7)) { tr = pr(t, wt('Warme') - 0.2, 0.8) * (1 - pr(t, wt('Zucker'), 0.9)); r2 = pr(t, wt('Zucker') - 0.1, 1.2); }
  t2.userData.setReif(r2); t2.userData.setTropfen(tr);
  // Bewegung: Nikolaus dreht sich, Thermometer fährt in Kapitel 8 aufs Band, Band läuft nur, wenn etwas fährt
  nk.rotation.y = -0.6 + Math.sin(t * 0.6) * 0.35 + t * 0.12;
  const fahrt = S.aufsBand(th, t, P(8) - 0.05, TH[0], { dauer: 1.0, weg: 0.9 });
  const bandWeg = 0.9 * Math.min(1, Math.max(0, (t - P(8) + 0.05) / 1.0)) ** 1;
  S.update(t, { weg: 0.05 * t + bandWeg });
  S.stempel(t, wt('Mythos') + 0.05, 'MYTHOS');
  sp.update(t); dust.userData.update(t);
  // Hallenfarbe je Kapitel
  const z = (a, b) => sstep(a, a + 0.35, t) * (1 - sstep(b - 0.2, b + 0.15, t));
  const warm = z(P(5), P(6)), kalt = z(P(6), P(7)), gruen = z(P(8), P(9)), blau = z(P(9) - 0.1, P(10));
  if (blau > 0) S.setPal('rot', 'marke', blau); else if (warm > 0) S.setPal('rot', 'orange', warm); else if (kalt > 0) S.setPal('rot', 'blau', kalt); else S.setPal('rot', 'gruen', gruen);
  look.shoot(S.scene, atmen(camAt(KS, t), t), { exposure: 1.1, t });
  ov.update(t, null, look.camera);
}

boot({ DUR, build, frame });
