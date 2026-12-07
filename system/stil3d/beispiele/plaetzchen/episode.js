// Mach den Test #8 „Welches Plätzchen ist größer?“ (Ebbinghaus) – STIL 3D, 07.12.2026 20:00
//  1 Hook      Backpapier schräg: links Plätzchen im Kranz aus 6 Lebkuchen, rechts im Kranz aus 8 Keksen.
//  2 Aufgabe   Draufsicht, Etiketten LINKS / RECHTS auf die Wörter.
//  3 Test      „Los!“ → 3 s Stille mit Zeitleiste und 3-2-1.
//  4 Auflösung „die meisten tippen rechts“ – Ring um das rechte Plätzchen.
//  5 Gleich    Stempel „GLEICH GROSS“, gelbe Ringe gleicher Größe um beide.
//  6 Name      Block „EBBINGHAUS-TÄUSCHUNG“.
//  7 Erklärung Etiketten „WIRKT KLEIN“ / „WIRKT GROSS“.
//  8 Beweis    Kränze fliegen weg, rechtes Plätzchen gleitet auf das linke – deckungsgleich.
//  9 Bitte     Marken-Blau, Block „LINKS ODER RECHTS?“
// 10 Loop      Kränze kommen zurück, Startbild.
import * as THREE from 'three';
import { boot } from '../../core/boot.js';
import { createLook } from '../../core/look.js';
import { cam, camAt, sine, smooth } from '../../core/kamera.js';
import { Overlay } from '../../core/overlay.js';
import { studio, anker, RoundedBoxGeometry } from '../../core/kit.js';
import { zeiten } from '../../core/zeit.js';
import { pr, sstep, eio, eo3, canvasTex, mulberry32 } from '../../core/util.js';
import { plaetzchen, lebkuchen, keks, backpapier } from '../../objekte/plaetzchen.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);
const P = (n) => absatz(n);
const LOS = wt('Los'), T_TEST = LOS + 0.45;

const L = [-0.12, 0, 0.0], R = [0.085, 0, 0.0], MID = [-0.03, 0, 0];
const TOP = (d) => cam(MID, [0, 1, 0.16], d, 20);
const START = cam([MID[0], 0, 0.02], [0, 1.0, 0.55], 1.85, 20);
const KS = [
  { t: 0, ...START },
  { t: P(2) - 0.05, ...cam([MID[0], 0, 0.02], [0, 1.0, 0.55], 1.78, 20), e: sine },
  { t: P(2) + 0.8, ...TOP(1.95), e: smooth },
  { t: P(4) - 0.05, ...TOP(1.9), e: sine },
  { t: P(4) + 0.7, ...cam([R[0], 0, 0], [0, 1, 0.16], 1.2, 20), e: smooth },
  { t: P(5) - 0.05, ...cam([R[0], 0, 0], [0, 1, 0.16], 1.14, 20), e: sine },
  { t: P(5) + 0.7, ...TOP(1.88), e: smooth },
  { t: P(7) - 0.05, ...TOP(1.8), e: sine },
  { t: P(7) + 0.7, ...cam([L[0], 0, 0], [0, 1, 0.16], 1.35, 20), e: smooth },
  { t: P(7) + 2.45, ...cam([L[0], 0, 0], [0, 1, 0.16], 1.3, 20), e: sine },
  { t: P(7) + 3.1, ...cam([R[0], 0, 0], [0, 1, 0.16], 1.2, 20), e: smooth },
  { t: P(8) - 0.05, ...cam([R[0], 0, 0], [0, 1, 0.16], 1.16, 20), e: sine },
  { t: P(8) + 0.5, ...TOP(1.85), e: smooth },
  { t: P(8) + 1.4, ...cam([L[0] + 0.01, 0, 0], [0, 1, 0.16], 1.0, 20), e: smooth },
  { t: P(10) - 0.05, ...cam([L[0] + 0.01, 0, 0], [0, 1, 0.16], 0.95, 20), e: sine },
  { t: P(10) + 0.9, ...cam([MID[0], 0, 0.02], [0, 1.0, 0.55], 1.9, 20), e: smooth },
  { t: DUR, ...START, e: sine },
];
const SOUNDS = [];
const snd = (t, k, g) => SOUNDS.push([+t.toFixed(3), k, g]);

async function build(lap) {
  const look = createLook({ fps: 60 });
  const S = studio({ ziel: [MID[0], 0.0, 0], abstand: 0.6 }); look.prepare(S.scene, 0.3);
  S.lights.key.angle = 0.75; S.lights.key.position.set(-0.6, 1.4, 0.9); S.lights.key.target.position.set(MID[0], 0, 0); S.lights.key.intensity = 8; S.lights.key.shadow.camera.far = 4;
  const holz = canvasTex(1024, 512, (c, W, H) => { const rnd = mulberry32(7); c.fillStyle = '#3b2a1f'; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 260; i++) { const y = rnd() * H; c.strokeStyle = `rgba(20,12,8,${0.15 + rnd() * 0.25})`; c.lineWidth = 1 + rnd() * 3; c.beginPath(); c.moveTo(0, y); for (let x = 0; x <= W; x += 64) c.lineTo(x, y + Math.sin(x * 0.01 + i) * 4); c.stroke(); } }, { repeat: [2, 1] });
  const tisch = new THREE.Mesh(new RoundedBoxGeometry(2.4, 0.03, 1.2, 3, 0.006), new THREE.MeshStandardMaterial({ map: holz, roughness: 0.6 }));
  tisch.position.set(0, -0.015, -0.1); tisch.receiveShadow = true; S.scene.add(tisch);
  const pap = backpapier(0.42, 0.3); pap.position.x = MID[0]; S.scene.add(pap);
  const pl = plaetzchen({ seed: 1 }); pl.position.set(...L); S.scene.add(pl);
  const pr_ = plaetzchen({ seed: 1 }); pr_.position.set(...R); S.scene.add(pr_);
  const gross = [], klein = [];
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + 0.3, r = 0.061; const o = lebkuchen({ seed: 2 + i }); o.userData.a = a; o.userData.r = r; o.position.set(L[0] + Math.cos(a) * r, 0, Math.sin(a) * r); o.rotation.y = i; S.scene.add(o); gross.push(o); }
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, r = 0.035; const o = keks({ seed: 20 + i }); o.userData.a = a; o.userData.r = r; o.position.set(R[0] + Math.cos(a) * r, 0, Math.sin(a) * r); o.rotation.y = i; S.scene.add(o); klein.push(o); }
  lap('Szene');

  const ov = new Overlay(DATA, { chip: 'Mach den Test', folge: 8 });
  const hook = '<div>WELCHES IST</div><div><span class="y">GRÖSSER?</span></div>';
  ov.block({ html: hook, top: 330, tIn: -1, tOut: P(2) - 0.2, blur: 0 });
  ov.block({ html: hook, top: 330, tIn: P(10) + 0.3 });
  const aL = anker(pl, 0, 0.008, 0), aR = anker(pr_, 0, 0.008, 0);
  ov.tag({ html: 'LINKS', cls: 'yel', anchor: aL, off: [0, -300], tIn: wt('Links') - 0.04, tOut: P(4) - 0.1 });
  ov.tag({ html: 'RECHTS', cls: 'yel', anchor: aR, off: [0, -300], tIn: wt('rechts') - 0.04, tOut: P(4) - 0.1 });
  ov.block({ html: 'TIPP AUFS GRÖSSERE', cls: 'hl xs', top: 340, tIn: wt('Tipp') - 0.04, tOut: T_TEST + 3.1 });
  const bar = ov.block({ html: '<div class="bar"><i></i></div>', cls: 'hl xs', top: 1175, tIn: T_TEST - 0.1, tOut: T_TEST + 3.1 });
  ['3', '2', '1'].forEach((z, i) => ov.block({ html: `<span class="y">${z}</span>`, top: 440, tIn: T_TEST + i, tOut: T_TEST + i + 0.72 }));
  ov.ring({ anchor: aR, tIn: wt('rechts', 1) - 0.04, tOut: P(5) - 0.1, r0: 150, r1: 110 });
  ov.stamp({ text: 'GLEICH GROSS', kind: 'gelb', top: 1000, rot: -6, tIn: wt('gleich') - 0.03, tOut: P(6) - 0.1 }).el.style.fontSize = '78px';
  ov.ring({ anchor: aL, tIn: wt('beide') - 0.03, tOut: P(6) - 0.1, r0: 95, r1: 80, color: '#ffd33d' });
  ov.ring({ anchor: aR, tIn: wt('beide') - 0.03, tOut: P(6) - 0.1, r0: 95, r1: 80, color: '#ffd33d' });
  ov.block({ html: 'EBBINGHAUS-<br><span class="y">TÄUSCHUNG</span>', cls: 'hl s', top: 330, tIn: wt('Ebbinghaus-Täuschung') - 0.04, tOut: P(7) - 0.1 });
  ov.block({ html: 'GRÖSSE = VERGLEICH', cls: 'hl xs', top: 560, tIn: wt('Vergleich') - 0.04, tOut: P(7) - 0.1 });
  ov.tag({ html: 'WIRKT KLEIN', anchor: aL, off: [0, -300], tIn: wt('klein', 0, { ab: P(7) }) - 0.04, tOut: P(7) + 2.5 });
  ov.tag({ html: 'WIRKT GROSS', cls: 'yel', anchor: aR, off: [0, -300], tIn: P(7) + 3.0, tOut: P(8) - 0.1 });
  ov.block({ html: '<span class="y">DECKUNGSGLEICH</span>', cls: 'hl s', top: 340, tIn: wt('übereinander') - 0.04, tOut: P(9) - 0.1 });
  ov.block({ html: '<div>LINKS ODER</div><div><span class="y">RECHTS?</span></div>', top: 330, tIn: wt('Schreib') - 0.03, tOut: P(10) - 0.1 });

  for (const b of ov.blocks) if (b.tIn > 0.2) snd(b.tIn, 'pop', 0.55);
  for (const d of ov.tags) snd(d.tIn, 'pop', 0.65);
  for (const r of ov.rings) snd(r.tIn, 'pop', 0.55);
  for (const s of ov.stamps) snd(s.tIn + 0.05, 'thud', 0.9);
  snd(wt('weg') - 0.02, 'whoosh', 0.8); snd(P(10) + 0.1, 'whoosh', 0.6);
  SOUNDS.sort((a, b) => a[0] - b[0]);
  await look.compile([S.scene]);
  return { look, S, pl, pr_, gross, klein, bar, ov, sounds: SOUNDS };
}

function frame(t, c) {
  const { look, S, pr_, gross, klein, bar, ov } = c;
  // Zeitleiste im Testfenster
  const i = bar.el && bar.el.querySelector('i'); if (i) i.style.transform = `scaleX(${1 - pr(t, T_TEST, 3)})`;
  // Kränze wegfliegen (ab „weg“) und zum Loop zurück
  const weg = eio(pr(t, wt('weg') - 0.1, 0.8)) * (1 - eio(pr(t, P(10) + 0.1, 1.0)));
  for (const o of gross) { const r = o.userData.r + 0.35 * weg; o.position.set(-0.12 + Math.cos(o.userData.a) * r, 0, Math.sin(o.userData.a) * r); }
  for (const o of klein) { const r = o.userData.r + 0.35 * weg; o.position.set(0.085 + Math.cos(o.userData.a) * r, 0, Math.sin(o.userData.a) * r); }
  // rechtes Plätzchen gleitet auf das linke (leicht angehoben, legt sich drauf)
  const k = eio(pr(t, wt('beide', 1) - 0.1, 1.0)) * (1 - eio(pr(t, P(10) + 0.1, 1.0)));
  pr_.position.set(0.085 + (-0.12 - 0.085) * k, 0.0075 * k + 0.012 * Math.sin(Math.PI * k), 0);
  const blau = sstep(P(9) - 0.1, P(9) + 0.3, t) * (1 - sstep(P(10) - 0.15, P(10) + 0.15, t));
  S.setTon('marke', blau);
  look.shoot(S.scene, camAt(KS, t), { exposure: 1, t });
  ov.update(t, null, look.camera);
}

boot({ DUR, build, frame });
