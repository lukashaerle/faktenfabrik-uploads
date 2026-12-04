// E1-T4-B (Format B „Beweis“): „Nur ein Datum auf deinem Essen heißt wirklich: wegwerfen.“ – STIL 3D, 05.12.2026 11:30
// PLAN (Absatz → Gegenstand, Bewegung, Wort):
//  1 Hook        Küchen-Arbeitsplatte: Joghurt (MHD) + Hackfleisch (Verbrauchsdatum). Ring gelb auf „Datum“, Ring rot auf „wegwerfen“.
//  2 Datum eins  Kamera fährt auf den Joghurt-Deckel, Etikett „MINDESTENS HALTBAR BIS“.
//  3 Garantie    Becher von der Seite, Etiketten Geschmack / Geruch / Aussehen auf dem jeweiligen Wort.
//  4 Ministerium Deckel von oben, Blöcke „QUALITÄTSDATUM“ / „KEIN WEGWERFDATUM“.
//  5 Handel      Studio: drei Becher, Preisschild „reduziert“ ploppt auf „Handel“.
//  6 Datum zwei  Hackfleisch-Schale, Etikett „ZU VERBRAUCHEN BIS“, Hackfleisch, frischer Fisch.
//  7 Verordnung  nah am Etikett, Fundstelle, Stempel „NICHT SICHER“ auf „nicht“.
//  8 Also        Totale: Joghurt „PRÜFEN“, Hackfleisch springt auf „weg damit“ in den Mülleimer.
//  9 Bitte       Studio im Marken-Blau, Block „SCHICK DAS WEITER“.
// 10 Loop        zurück in die Küche, gleiches Bild wie am Anfang (Hook-Text wieder da).
import * as THREE from 'three';
import { boot } from '../../core/boot.js';
import { createLook } from '../../core/look.js';
import { cam, camAt, sine, smooth } from '../../core/kamera.js';
import { Overlay, ICON } from '../../core/overlay.js';
import { studio, M, anker, RoundedBoxGeometry } from '../../core/kit.js';
import { zeiten } from '../../core/zeit.js';
import { canvasTex, lerp, pr, sstep, ei3, eio, back, mulberry32 } from '../../core/util.js';
import { joghurt, hackschale, muelleimer, preisschild } from '../../objekte/lebensmittel.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);
const P = (n) => absatz(n);
const T_S = P(5) - 0.06, T_K2 = P(10) - 0.06;
const W_WEG = wt('weg', 0, { ab: P(8) + 2 });

function kueche() {
  const rnd = mulberry32(5);
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x07080a);
  const fliesen = canvasTex(1024, 1024, (c, Wd, H) => {
    c.fillStyle = '#9aa1a8'; c.fillRect(0, 0, Wd, H);
    const n = 8, s = Wd / n;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const v = 222 + Math.floor(rnd() * 14); c.fillStyle = `rgb(${v},${v},${v + 3})`; c.fillRect(x * s + 3, y * s + 3, s - 6, s - 6); }
  }, { repeat: [3, 1.5] });
  const wand = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.2), new THREE.MeshStandardMaterial({ map: fliesen, roughness: 0.4, color: 0x8f9aa6 }));
  wand.position.set(0, 1.45, -0.32); wand.receiveShadow = true; scene.add(wand);
  const stein = canvasTex(1024, 512, (c, Wd, H) => {
    c.fillStyle = '#2b2d31'; c.fillRect(0, 0, Wd, H);
    for (let i = 0; i < 14000; i++) { const v = 40 + Math.floor(rnd() * 70); c.fillStyle = `rgba(${v},${v},${v + 4},0.5)`; c.fillRect(rnd() * Wd, rnd() * H, 1 + rnd() * 2.5, 1 + rnd() * 2.5); }
  }, { repeat: [2, 1] });
  const platte = new THREE.Mesh(new RoundedBoxGeometry(2.4, 0.04, 0.66, 3, 0.006), new THREE.MeshStandardMaterial({ map: stein, roughness: 0.45 }));
  platte.position.set(0, 0.88, 0); platte.receiveShadow = true; platte.castShadow = true; scene.add(platte);
  const front = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.86, 0.02), M.lack(0xd8d4cc, { roughness: 0.45 })); front.position.set(0, 0.43, 0.32); scene.add(front);
  const key = new THREE.SpotLight(0xffe7cc, 9, 0, 0.5, 0.85, 2);
  key.position.set(-0.7, 1.75, 0.9); key.target.position.set(0.02, 0.9, 0); scene.add(key, key.target);
  key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.camera.near = 0.5; key.shadow.camera.far = 3; key.shadow.bias = -0.0001; key.shadow.normalBias = 0.0015; key.shadow.radius = 5;
  const rim = new THREE.DirectionalLight(0x9cc3ff, 1.1); rim.position.set(1.4, 1.4, -0.6); rim.target.position.set(0, 0.9, 0); scene.add(rim, rim.target);
  scene.add(new THREE.HemisphereLight(0xb6c3d4, 0x2a2018, 0.35));
  return { scene };
}

const JK = [-0.07, 0.9, 0.03];
const KK = [
  { t: 0, ...cam([0.04, 0.93, 0.0], [0.12, 0.5, 1], 1.62, 22) },
  { t: P(2) - 0.05, ...cam([0.04, 0.93, 0.0], [0.12, 0.5, 1], 1.5, 22), e: sine },
  { t: P(2) + 0.6, ...cam([JK[0], 0.973, JK[2]], [0.08, 1.35, 1], 0.36, 20), e: smooth },
  { t: P(3) - 0.05, ...cam([JK[0], 0.973, JK[2]], [0.08, 1.35, 1], 0.33, 20), e: sine },
  { t: P(3) + 0.7, ...cam([JK[0], 0.935, JK[2]], [0.7, 0.32, 1], 0.42, 20), e: smooth },
  { t: P(4) - 0.05, ...cam([JK[0], 0.935, JK[2]], [-0.35, 0.32, 1], 0.42, 20), e: sine },
  { t: P(4) + 0.7, ...cam([JK[0], 0.97, JK[2]], [0.0, 1.05, 1], 0.5, 20), e: smooth },
  { t: T_S, ...cam([JK[0], 0.97, JK[2]], [0.0, 1.05, 1], 0.46, 20), e: sine },
  { t: T_K2, ...cam([0.04, 0.93, 0.0], [0.12, 0.5, 1], 1.74, 22) },
  { t: DUR, ...cam([0.04, 0.93, 0.0], [0.12, 0.5, 1], 1.62, 22), e: sine },
];
const LADEN = [-0.62, 0.0, 0.0], HACK = [0.06, 0.0, 0.03], JS = [-0.13, 0.0, 0.06], EIMER = [0.26, 0.0, -0.02];
const KS = [
  { t: T_S, ...cam([LADEN[0], 0.05, 0], [0.12, 0.32, 1], 0.78, 22) },
  { t: P(6) - 0.05, ...cam([LADEN[0], 0.05, 0], [0.12, 0.32, 1], 0.68, 22), e: sine },
  { t: P(6) + 0.7, ...cam([HACK[0] + 0.01, 0.04, HACK[2]], [0.05, 1.15, 1], 0.46, 20), e: smooth },
  { t: P(7) - 0.05, ...cam([HACK[0] + 0.01, 0.04, HACK[2]], [0.05, 1.15, 1], 0.42, 20), e: sine },
  { t: P(7) + 0.6, ...cam([HACK[0] + 0.035, 0.045, HACK[2] + 0.01], [0.25, 0.8, 1], 0.34, 20), e: smooth },
  { t: P(8) - 0.05, ...cam([HACK[0] + 0.035, 0.045, HACK[2] + 0.01], [0.25, 0.8, 1], 0.31, 20), e: sine },
  { t: P(8) + 0.75, ...cam([0.065, 0.07, 0], [0.04, 0.5, 1], 1.45, 34), e: smooth },
  { t: P(9) - 0.05, ...cam([0.065, 0.07, 0], [0.04, 0.5, 1], 1.38, 34), e: sine },
  { t: T_K2, ...cam([0.065, 0.07, 0], [0.04, 0.5, 1], 1.32, 34), e: sine },
];

const SOUNDS = [];
const snd = (t, k, g) => SOUNDS.push([+t.toFixed(3), k, g]);

async function build(lap) {
  const look = createLook({ fps: 60 });
  const K = kueche(); look.prepare(K.scene, 0.25);
  const jogK = joghurt({ datum: '12.12.' }); jogK.position.set(JK[0], 0.9, JK[2]); jogK.rotation.y = 0.35; K.scene.add(jogK);
  const hackK = hackschale({ datum: '06.12.' }); hackK.position.set(0.12, 0.9, -0.03); hackK.rotation.y = -0.22; K.scene.add(hackK);
  lap('Küche');
  const S = studio({ ziel: [0, 0.05, 0], abstand: 0.5 }); look.prepare(S.scene, 0.3);
  S.lights.key.angle = 0.75; S.lights.key.position.set(-0.7, 1.1, 1.5); S.lights.key.intensity = 7; S.lights.key.shadow.camera.far = 4;
  const tisch = new THREE.Mesh(new RoundedBoxGeometry(2.6, 0.03, 1.0, 3, 0.006), new THREE.MeshStandardMaterial({ color: 0x2e3238, roughness: 0.55 }));
  tisch.position.set(0, -0.015, -0.05); tisch.receiveShadow = true; S.scene.add(tisch);
  const laden = new THREE.Group(); laden.position.set(...LADEN); S.scene.add(laden);
  for (let i = 0; i < 3; i++) { const j = joghurt({ datum: '02.12.', akzent: i === 1 ? '#3d7fd6' : '#d6853d', sorte: i === 1 ? 'NATUR' : 'VANILLE' }); j.position.set(-0.09 + i * 0.09, 0, -0.02 + (i === 1 ? 0.03 : 0)); j.rotation.y = 0.3 * i; laden.add(j); }
  const schild = preisschild(); schild.position.set(0.0, 0.03, 0.09); schild.rotation.x = -0.25; laden.add(schild);
  const hack = hackschale({ datum: '06.12.' }); hack.position.set(...HACK); hack.rotation.y = -0.12; S.scene.add(hack);
  const jog = joghurt({ datum: '12.12.' }); jog.position.set(...JS); jog.rotation.y = 0.35; S.scene.add(jog);
  const eimer = muelleimer(); eimer.position.set(...EIMER); eimer.rotation.y = -0.3; eimer.scale.setScalar(0.55); S.scene.add(eimer);   // Tisch-Mülleimer, 22 cm
  lap('Studio');

  const ov = new Overlay(DATA, { chip: 'Beweis' });
  const hook = '<div><span class="y">2 DATEN</span> –</div><div>1 ZÄHLT</div>';
  ov.block({ html: hook, top: 330, tIn: -1, tOut: P(2) - 0.2, scene: 'K', blur: 0 });
  ov.block({ html: hook, top: 330, tIn: T_K2 + 0.15, scene: 'K' });
  ov.ring({ anchor: jogK.userData.datumAnker, tIn: wt('Datum') - 0.03, tOut: P(2) - 0.15, r0: 120, r1: 92, scene: 'K' });
  ov.ring({ anchor: hackK.userData.datumAnker, tIn: wt('wegwerfen') - 0.03, tOut: P(2) - 0.15, r0: 110, r1: 84, color: '#ff4b33', scene: 'K' });
  ov.block({ html: '<span class="y">DATUM 1</span>', cls: 'hl s', top: 340, tIn: wt('Datum', 1) - 0.03, tOut: P(3) - 0.1, scene: 'K' });
  ov.block({ html: 'MINDESTENS HALTBAR BIS', cls: 'hl xs', top: 456, tIn: wt('mindestens') - 0.03, tOut: P(3) - 0.1, scene: 'K' });
  const seite = anker(jogK, 0.0, 0.045, 0.04), oben = anker(jogK, 0.0, 0.064, 0.03), unten = anker(jogK, 0.0, 0.02, 0.035);
  ov.tag({ html: 'GESCHMACK' + ICON.check, anchor: oben, off: [-150, -260], tIn: wt('Geschmack') - 0.03, tOut: P(4) - 0.1, scene: 'K' });
  ov.tag({ html: 'GERUCH' + ICON.check, anchor: seite, off: [190, -120], tIn: wt('Geruch') - 0.03, tOut: P(4) - 0.1, scene: 'K' });
  ov.tag({ html: 'AUSSEHEN' + ICON.check, anchor: unten, off: [-190, -40], tIn: wt('Aussehen') - 0.03, tOut: P(4) - 0.1, scene: 'K' });
  ov.block({ html: '<span class="y">QUALITÄTSDATUM</span>', cls: 'hl s', top: 340, tIn: wt('Qualitätsdatum') - 0.03, tOut: T_S - 0.1, scene: 'K' });
  ov.block({ html: 'KEIN WEGWERFDATUM', cls: 'hl xs', top: 456, tIn: wt('kein') - 0.03, tOut: T_S - 0.1, scene: 'K' });
  ov.block({ html: 'MHD <span class="y">ABGELAUFEN</span>', cls: 'hl xs', top: 350, tIn: wt('Abgelaufene') - 0.03, tOut: P(6) - 0.1, scene: 'S' });
  ov.block({ html: 'DARF VERKAUFT WERDEN', cls: 'hl xs', top: 456, tIn: wt('verkaufen') - 0.05, tOut: P(6) - 0.1, scene: 'S' });
  ov.block({ html: '<span class="r">DATUM 2</span>', cls: 'hl s', top: 340, tIn: wt('Datum', 2) - 0.03, tOut: P(7) - 0.1, scene: 'S' });
  ov.block({ html: 'ZU VERBRAUCHEN BIS', cls: 'hl xs', top: 456, tIn: wt('verbrauchen') - 0.03, tOut: P(7) - 0.1, scene: 'S' });
  ov.tag({ html: 'HACKFLEISCH', anchor: anker(hack, -0.05, 0.04, 0.0), off: [-60, 300], tIn: wt('Hackfleisch') - 0.03, tOut: wt('Fisch') - 0.08, scene: 'S' });
  ov.tag({ html: 'AUCH: FRISCHER FISCH', anchor: anker(hack, -0.05, 0.04, 0.0), off: [-60, 300], tIn: wt('Fisch') - 0.03, tOut: P(7) - 0.1, scene: 'S' });
  ov.block({ html: 'EU-VERORDNUNG 1169/2011<br><span class="y">ARTIKEL 24</span>', cls: 'hl xs', top: 340, tIn: wt('Verordnung') - 0.05, tOut: P(8) - 0.1, scene: 'S' });
  ov.stamp({ text: 'NICHT SICHER', kind: 'rot', top: 1010, rot: -6, tIn: wt('nicht') - 0.02, tOut: P(8) - 0.1, scene: 'S' }).el.style.fontSize = '84px';
  ov.tag({ html: 'PRÜFEN', cls: 'yel', anchor: anker(jog, 0, 0.075, 0), off: [0, -170], tIn: wt('prüfen') - 0.04, tOut: P(9) - 0.1, scene: 'S' });
  ov.tag({ html: 'WEG DAMIT' + ICON.cross, cls: 'red', anchor: anker(eimer, 0, 0.42, 0), off: [-90, -120], tIn: W_WEG - 0.04, tOut: P(9) - 0.1, scene: 'S' });
  ov.block({ html: '<div>SCHICK DAS</div><div><span class="y">WEITER</span></div>', top: 330, tIn: wt('Schick') - 0.03, tOut: T_K2 - 0.1, scene: 'S' });

  for (const b of ov.blocks) if (b.tIn > 0.2) snd(b.tIn, 'pop', 0.6);
  for (const d of ov.tags) snd(d.tIn, 'pop', 0.65);
  for (const r of ov.rings) snd(r.tIn, 'pop', 0.6);
  for (const s of ov.stamps) snd(s.tIn + 0.05, 'thud', 0.9);
  snd(T_S + 0.04, 'whoosh', 0.8); snd(T_K2 + 0.04, 'whoosh', 0.8); snd(W_WEG + 0.75, 'thud', 0.6);
  snd(wt('Handel') - 0.03, 'pop', 0.7);
  SOUNDS.sort((a, b) => a[0] - b[0]);

  await look.compile([K.scene, S.scene]);
  return { look, K, S, hack, eimer, schild, ov, sounds: SOUNDS };
}

function frame(t, c) {
  const { look, K, S, hack, eimer, schild, ov } = c;
  const inS = t >= T_S && t < T_K2;
  if (!inS) {
    const ex = t < T_S ? 1 - sstep(T_S - 0.16, T_S, t) : sstep(T_K2, T_K2 + 0.2, t);
    look.shoot(K.scene, camAt(KK, t), { exposure: ex, t });
  } else {
    const ks = back(pr(t, wt('Handel') - 0.03, 0.3), 1.6); schild.scale.setScalar(Math.max(0.001, ks)); schild.visible = ks > 0.002;
    const k = pr(t, W_WEG - 0.05, 0.8), deckel = sstep(W_WEG - 0.35, W_WEG + 0.05, t) * (1 - sstep(W_WEG + 0.9, W_WEG + 1.2, t));
    eimer.userData.deckel.rotation.x = -1.25 * deckel;
    const x = lerp(HACK[0], EIMER[0], eio(k)), y = 0.34 * 4 * k * (1 - k) + lerp(0, 0.19, ei3(k));
    hack.position.set(x, y, lerp(HACK[2], EIMER[2], eio(k))); hack.rotation.z = -1.4 * eio(k); hack.rotation.y = -0.12 + 0.9 * k;
    hack.visible = !(k > 0.93);
    S.setTon('marke', sstep(P(9) - 0.1, P(9) + 0.35, t));
    const ex = sstep(T_S, T_S + 0.2, t) * (1 - sstep(T_K2 - 0.16, T_K2, t));
    look.shoot(S.scene, camAt(KS, t), { exposure: ex, t });
  }
  ov.update(t, inS ? 'S' : 'K', look.camera);
}

boot({ DUR, build, frame });
