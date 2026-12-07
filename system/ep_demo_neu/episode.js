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
import { boot } from '../stil3d/core/boot.js';
import { createLook } from '../stil3d/core/look.js';
import { cam, camAt, sine, smooth } from '../stil3d/core/kamera.js';
import { Overlay, ICON } from '../stil3d/core/overlay.js';
import { anker, RoundedBoxGeometry } from '../stil3d/core/kit.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { pr, sstep, canvasTex, mulberry32 } from '../stil3d/core/util.js';
import { tafel, nikolaus, thermometer } from '../stil3d/objekte/schokolade.js';
import DATA from './data.json';
import { staub, bokehLichter } from '../stil3d/core/kit.js';

// Hohlkehle (Boden geht in einer Rundung in die Wand über) mit Farbverlauf über Vertex-Farben
function cyc() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x14060a);
  const prof = []; const R = 0.35;
  for (let z = 2.0; z > -0.25; z -= 0.05) prof.push([0, z]);
  for (let i = 0; i <= 24; i++) { const a = (i / 24) * Math.PI / 2; prof.push([R - R * Math.cos(a), -0.25 - R * Math.sin(a)]); }
  for (let y = R + 0.05; y < 3.0; y += 0.05) prof.push([y, -0.25 - R]);
  const nx = 60, W = 6, pos = [], col = [], idx = [];
  for (let j = 0; j < prof.length; j++) for (let i = 0; i <= nx; i++) { pos.push(-W / 2 + (i / nx) * W, prof[j][0], prof[j][1]); col.push(1, 1, 1); }
  for (let j = 0; j < prof.length - 1; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + nx + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.0, side: THREE.DoubleSide });
  const m = new THREE.Mesh(g, mat); m.receiveShadow = true; scene.add(m);
  const key = new THREE.SpotLight(0xfff0dc, 7, 0, 0.5, 0.75, 2); key.position.set(-0.5, 0.9, 0.9); key.target.position.set(0, 0.03, 0); scene.add(key, key.target);
  key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.camera.near = 0.3; key.shadow.camera.far = 4; key.shadow.bias = -0.00008; key.shadow.normalBias = 0.0012; key.shadow.radius = 4;
  const rim = new THREE.SpotLight(0x5fe0ff, 5, 0, 0.6, 0.6, 2); rim.position.set(0.7, 0.35, -0.5); rim.target.position.set(0, 0.04, 0); scene.add(rim, rim.target);
  const fill = new THREE.HemisphereLight(0xffffff, 0x220a0a, 0.25); scene.add(fill);
  // Farbpaletten je Kapitel: [Boden/unten, Wand/oben]
  const PAL = { hook: [0xc0392b, 0x3a0a14], warm: [0xf39c12, 0x5a1a06], kalt: [0x2e86de, 0x0a1440], gruen: [0x20bf6b, 0x06301c], marke: [0x3867d6, 0x0c1238] };
  const ca = new THREE.Color(), cb = new THREE.Color(), tmp = new THREE.Color();
  const setPal = (a, b, k) => {           // mischt Palette a -> b
    ca.set(PAL[a][0]).lerp(tmp.set(PAL[b][0]), k); cb.set(PAL[a][1]).lerp(tmp.set(PAL[b][1]), k);
    const c = g.attributes.color; for (let j = 0; j < prof.length; j++) { const h = Math.min(1, Math.max(0, (prof[j][0] - 0.0) / 1.2)); const fz = Math.min(1, Math.max(0, (prof[j][1] - 0.3) / 1.2));
      tmp.copy(ca).lerp(cb, Math.pow(h, 0.7)); tmp.multiplyScalar(1 - 0.55 * fz); for (let i = 0; i <= nx; i++) c.setXYZ(j * (nx + 1) + i, tmp.r, tmp.g, tmp.b); }
    c.needsUpdate = true; };
  setPal('hook', 'hook', 0);
  return { scene, setPal, lights: { key, rim, fill } };
}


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
  const look = createLook({ fps: 60, grade: true, ao: true, bloom: 0.18, vivid: true });
  // DEMO v4: farbige Endlos-Hohlkehle statt grauer Wand + Steintisch, starke Kontraste, Farbwechsel je Kapitel
  const S = cyc(); look.prepare(S.scene, 0.35);
  const t1 = tafel({ art: 'fett', seed: 3 }); t1.position.set(...T1); t1.rotation.y = 0.18; S.scene.add(t1);
  const t2 = tafel({ art: 'zucker', seed: 8 }); t2.position.set(...T2); t2.rotation.y = 0.3; S.scene.add(t2);
  const nk = nikolaus(); nk.position.set(...NK); nk.rotation.y = -0.6; S.scene.add(nk);
  const th = thermometer(); th.position.set(...TH); th.rotation.y = -0.35; S.scene.add(th);
  const dust = staub(S.scene, { n: 140, mitte: [0, 0.12, 0], groesse: [0.6, 0.3, 0.5], farbe: 0xffd9a0, helligkeit: 1.0 });
  const bok = bokehLichter(S.scene, { n: 30, mitte: [0, 0.35, -0.6], breite: 1.4, hoehe: 0.5, tiefe: 0.2, farben: [0xffb070, 0xff6a5a, 0xffe0a0], staerke: 2.6 });
  const shards = []; { const rnd = mulberry32(42); const mat = new THREE.MeshStandardMaterial({ color: 0x4a2414, roughness: 0.35 });
    for (let i = 0; i < 9; i++) { const sh = new THREE.Mesh(new RoundedBoxGeometry(0.012 + rnd() * 0.012, 0.006, 0.01 + rnd() * 0.01, 2, 0.0015), mat); sh.castShadow = true;
      sh.userData = { p: [(rnd() - 0.5) * 0.35, 0.05 + rnd() * 0.12, (rnd() - 0.5) * 0.15 + 0.05], r: [rnd() * 6, rnd() * 6], s: 0.4 + rnd() }; S.scene.add(sh); shards.push(sh); } }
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
  return { look, S, t1, t2, nk, ov, dust, bok, shards, sounds: SOUNDS };
}

function frame(t, c) {
  const { look, S, t1, t2, nk, ov, dust, bok, shards } = c;
  nk.rotation.y = -0.6 + Math.sin(t * 0.6) * 0.35 + t * 0.15;         // Held dreht sich immer leicht
  t1.position.y = T1[1] + 0.004 * Math.sin(t * 1.3); t2.position.y = T2[1] + 0.004 * Math.sin(t * 1.1 + 1);
  for (const sh of shards) { const u = sh.userData; sh.position.set(u.p[0], u.p[1] + 0.01 * Math.sin(t * u.s + u.r[0]), u.p[2]); sh.rotation.set(u.r[0] + t * 0.5 * u.s, u.r[1] + t * 0.7 * u.s, 0); }
  dust.userData.update && dust.userData.update(t); bok.userData.update && bok.userData.update(t);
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
  if (blau > 0) S.setPal('hook', 'marke', blau); else if (warm > 0) S.setPal('hook', 'warm', warm); else if (kalt > 0) S.setPal('hook', 'kalt', kalt); else S.setPal('hook', 'gruen', gruen);
  const k0 = camAt(KS, t); const push = 1 - 0.05 * Math.sin(t * 0.7);   // Kamera atmet ständig leicht (kein Stillstand, kein Sprung)
  const k = { pos: k0.pos.map((v, j) => k0.tgt[j] + (v - k0.tgt[j]) * push), tgt: k0.tgt, fov: k0.fov };
  look.shoot(S.scene, k, { exposure: 0.95, t });
  ov.update(t, null, look.camera);
}

boot({ DUR, build, frame });
