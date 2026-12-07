// Mythos oder Fakt? #9 „Weißer Belag auf Schokolade = Schimmel?“ – STIL 3D, 07.12.2026 17:30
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
import { boot } from '../../core/boot.js';
import { createLook } from '../../core/look.js';
import { cam, camAt, sine, smooth } from '../../core/kamera.js';
import { Overlay, ICON } from '../../core/overlay.js';
import { studio, anker, RoundedBoxGeometry } from '../../core/kit.js';
import { zeiten } from '../../core/zeit.js';
import { pr, sstep, canvasTex, mulberry32 } from '../../core/util.js';
import { tafel, nikolaus, thermometer } from '../../objekte/schokolade.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);
const P = (n) => absatz(n);

const T1 = [-0.03, 0, 0.045], T2 = [-0.07, 0, -0.075], NK = [0.07, 0, -0.03], TH = [0.12, 0, -0.1];
const START = cam([0.0, 0.05, 0.0], [0.1, 0.6, 1], 1.15, 22);
const KS = [
  { t: 0, ...START },
  { t: P(2) - 0.05, ...cam([0.0, 0.05, 0.0], [0.1, 0.6, 1], 1.08, 22), e: sine },
  { t: P(2) + 0.7, ...cam([NK[0], 0.075, NK[2]], [0.2, 0.3, 1], 0.66, 20), e: smooth },
  { t: P(4) - 0.05, ...cam([NK[0], 0.075, NK[2]], [-0.05, 0.3, 1], 0.62, 20), e: sine },
  { t: P(4) + 0.7, ...cam([T1[0], 0.005, T1[2]], [0.15, 0.75, 1], 0.42, 20), e: smooth },
  { t: P(6) - 0.05, ...cam([T1[0], 0.005, T1[2]], [-0.1, 0.75, 1], 0.4, 20), e: sine },
  { t: P(6) + 0.7, ...cam([T2[0], 0.005, T2[2]], [0.15, 0.7, 1], 0.42, 20), e: smooth },
  { t: P(7) - 0.05, ...cam([T2[0], 0.005, T2[2]], [-0.05, 0.7, 1], 0.4, 20), e: sine },
  { t: P(7) + 0.7, ...cam([-0.05, 0.005, -0.015], [0.0, 1.0, 1], 0.68, 20), e: smooth },
  { t: P(8) - 0.05, ...cam([-0.05, 0.005, -0.015], [0.0, 1.0, 1], 0.64, 20), e: sine },
  { t: P(8) + 0.7, ...cam([TH[0], 0.06, TH[2]], [0.35, 0.25, 1], 0.55, 20), e: smooth },
  { t: P(9) - 0.05, ...cam([TH[0], 0.06, TH[2]], [0.5, 0.25, 1], 0.52, 20), e: sine },
  { t: P(9) + 0.7, ...cam([0.0, 0.05, 0.0], [0.1, 0.6, 1], 1.25, 22), e: smooth },
  { t: P(10) + 0.6, ...cam([0.0, 0.05, 0.0], [0.1, 0.6, 1], 1.2, 22), e: sine },
  { t: DUR, ...START, e: sine },
];
const SOUNDS = [];
const snd = (t, k, g) => SOUNDS.push([+t.toFixed(3), k, g]);

async function build(lap) {
  const look = createLook({ fps: 60 });
  const S = studio({ ziel: [0.0, 0.03, 0], abstand: 0.55 }); look.prepare(S.scene, 0.28);
  S.lights.key.angle = 0.7; S.lights.key.position.set(-0.6, 1.0, 1.3); S.lights.key.intensity = 7; S.lights.key.shadow.camera.far = 4;
  const stein = canvasTex(1024, 512, (c, W, H) => { const rnd = mulberry32(3); c.fillStyle = '#d9d4cb'; c.fillRect(0, 0, W, H); for (let i = 0; i < 9000; i++) { const v = 170 + rnd() * 70; c.fillStyle = `rgba(${v},${v - 4},${v - 10},0.4)`; c.fillRect(rnd() * W, rnd() * H, 1 + rnd() * 2, 1 + rnd() * 2); } }, { repeat: [2, 1] });
  const tisch = new THREE.Mesh(new RoundedBoxGeometry(2.4, 0.03, 1.0, 3, 0.006), new THREE.MeshStandardMaterial({ map: stein, roughness: 0.5 }));
  tisch.position.set(0, -0.015, -0.05); tisch.receiveShadow = true; S.scene.add(tisch);
  const t1 = tafel({ art: 'fett', seed: 3 }); t1.position.set(...T1); t1.rotation.y = 0.18; S.scene.add(t1);
  const t2 = tafel({ art: 'zucker', seed: 8 }); t2.position.set(...T2); t2.rotation.y = 0.3; S.scene.add(t2);
  const nk = nikolaus(); nk.position.set(...NK); nk.rotation.y = -0.6; S.scene.add(nk);
  const th = thermometer(); th.position.set(...TH); th.rotation.y = -0.35; S.scene.add(th);
  lap('Szene');

  const ov = new Overlay(DATA, { chip: 'Mythos oder Fakt?', folge: 9 });
  const hook = '<div><span class="y">WEISSER BELAG</span></div><div>= SCHIMMEL?</div>';
  ov.block({ html: hook, top: 330, tIn: -1, tOut: P(2) - 0.2, blur: 0 });
  ov.block({ html: hook, top: 330, tIn: P(10) + 0.2 });
  ov.tag({ html: 'GRAUE FLECKEN', cls: 'yel', anchor: nk.userData.anker, off: [-200, -260], tIn: wt('Flecken') - 0.04, tOut: P(4) - 0.1 });
  ov.stamp({ text: 'MYTHOS', kind: 'rot', top: 400, rot: -8, tIn: wt('Mythos') - 0.02, tOut: P(4) - 0.1 });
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
  SOUNDS.sort((a, b) => a[0] - b[0]);
  await look.compile([S.scene]);
  return { look, S, t1, t2, nk, ov, sounds: SOUNDS };
}

function frame(t, c) {
  const { look, S, t1, t2, nk, ov } = c;
  nk.userData.setReif(1);
  // Tafel 1 (Fettreif): im Hook schon grau, in Absatz 5 neu „entstehend“
  let r1 = 1; if (t >= P(5) && t < P(6)) r1 = pr(t, wt('warm') , 2.2); 
  t1.userData.setReif(r1);
  // Tafel 2 (Zuckerreif): erst Tropfen, dann Belag
  let r2 = 1, tr = 0;
  if (t >= P(6) - 0.3 && t < P(7)) { tr = pr(t, wt('Warme') - 0.2, 0.8) * (1 - pr(t, wt('Zucker') , 0.9)); r2 = pr(t, wt('Zucker') - 0.1, 1.2); }
  t2.userData.setReif(r2); t2.userData.setTropfen(tr);
  const warm = sstep(P(5), P(5) + 0.3, t) * (1 - sstep(P(6) - 0.2, P(6) + 0.1, t));
  const kalt = sstep(P(6), P(6) + 0.3, t) * (1 - sstep(P(7) - 0.2, P(7) + 0.1, t));
  const gruen = sstep(P(8), P(8) + 0.3, t) * (1 - sstep(P(9) - 0.2, P(9) + 0.1, t));
  const blau = sstep(P(9) - 0.1, P(9) + 0.3, t) * (1 - sstep(P(10) - 0.15, P(10) + 0.15, t));
  if (blau > 0) S.setTon('marke', blau); else if (warm > 0) S.setTon('zeit', warm); else if (kalt > 0) S.setTon('beleg', kalt); else S.setTon('geld', gruen);
  look.shoot(S.scene, camAt(KS, t), { exposure: 1, t });
  ov.update(t, null, look.camera);
}

boot({ DUR, build, frame });
