// E1-T6-B (Format B „Beweis“): „Fünfzig Münzen – mehr muss keine Kasse von dir annehmen.“ – STIL 3D, 07.12.2026 17:30
// PLAN (Absatz → Gegenstand, Bewegung, Wort):
//  1 Hook        Supermarkt-Kasse: Münzglas liegt auf dem Band, Münzen rutschen heraus, Zähler stoppt hart bei 50, die 51. auf „annehmen“ → rot.
//  2 Kein Scherz Kamera schwenkt zum Kassen-Terminal, Etikett „KASSE“ auf „Kassiererin“, Stempel „FAKT“ + Block „EU-RECHT“ auf „EU-Recht“.
//  3 Beleg       Studio: Gesetzblatt VO (EG) 974/98 fällt auf den Tisch („Der“), Blöcke Fundstelle / 1998, Kamera fährt auf „Artikel 11“.
//  4 Dort steht  Nah am gelb markierten Satz, Ring um die Zeile auf „fünfzig“, Blöcke NIEMAND IST VERPFLICHTET / MEHR ALS 50 / PRO ZAHLUNG.
//  5 Anzahl      Fünf Stapel à 10 Zwei-Euro-Münzen fallen hin, Etikett „50 MÜNZEN“ auf „Anzahl“, „= 100 €“ auf „Betrag“.
//  6 51 Cent     Holzschale: 51 Ein-Cent-Stücke fallen hinein, Zähler bis 50 gelb, 51 rot, Block „0,51 €“, Stempel „NEIN“ auf „Nein“.
//  7 Ausnahme    Zweites Blatt „MÜNZGESETZ § 3“ fällt, dann Fahrt zum Bankgebäude auf „Bundesbank“.
//  8 Jede Menge  Münzen rollen in die Bank-Tür, „JEDER MENGE“ auf „jeder“, Schein „MUSTER“ kommt auf „umtauschen“ heraus.
//  9 Bitte       Studio im Marken-Blau: Sparschwein, Münze fällt auf „vollen“ in den Schlitz, Schwein wackelt, Block „SCHICK DAS WEITER“.
// 10 Loop        zurück an die Kasse, Münzen rutschen wieder aufs Band – gleiches Bild wie am Anfang (Hook-Text + Zähler wieder da).
import * as THREE from 'three';
import { boot } from '../stil3d/core/boot.js';
import { createLook } from '../stil3d/core/look.js';
import { cam, camAt, sine, smooth } from '../stil3d/core/kamera.js';
import { Overlay, ICON } from '../stil3d/core/overlay.js';
import { studio, M, anker, RoundedBoxGeometry } from '../stil3d/core/kit.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { clamp, lerp, pr, sstep, eo3, ei3, mulberry32 } from '../stil3d/core/util.js';
import { coins, coinSet, coinHide, dicke, muenzstapel, glas, schale } from '../stil3d/objekte/muenzen.js';
import { kassentisch, bankgebaeude, banknote, gesetzblatt } from '../stil3d/objekte/bank.js';
import { sparschwein } from '../stil3d/objekte/sparschwein.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);
const P = (n) => absatz(n);
const T_S = P(3) - 0.05, T_K2 = P(10) - 0.06;

// ---------- Kasse: Glas liegt auf dem Band, Münzen rutschen heraus
const BAND_Y = 0.892, JX = -0.2;
const NK = 51;
const W_ANN = wt('annehmen');
const landK = (i) => (i < 44 ? -2.6 + i * 0.05 : i < 50 ? (i - 44) * 0.08 : W_ANN - 0.12);   // 50. Münze bei 0,40 s, die 51. auf „annehmen“
const zaehlK = (tk) => { let n = 0; for (let i = 0; i < NK; i++) if (landK(i) <= tk) n++; return n; };
const tK = (t) => (t >= T_K2 ? t - DUR : t);                                 // Loop: Schluss = Zustand vor t = 0

// ---------- Studio-Stationen
const DOC = [0, 0, 0], ST2 = [0.42, 0, 0.02], SB = [0.6, 0, -0.01], DOC2 = [1.0, 0, 0.0], BANK = [1.42, 0, -0.05], PIG = [1.8, 0, 0.02];
const STAPEL = [[-0.029, 0.013], [0, 0.018], [0.029, 0.013], [-0.0145, -0.014], [0.0145, -0.014]];
const W_EU = wt('EU-Recht'), W_ART = wt('Artikel'), W_ANZ = wt('Anzahl'), W_BET = wt('Betrag'), W_NEIN = wt('Nein'), W_BB = wt('Bundesbank');
const W_JE = wt('jeder'), W_UM = wt('umtauschen'), W_VOLL = wt('vollen');
const C0 = wt('einundfünfzig'), C1 = wt('Ein-Cent', 0, { end: true }) + 0.05;
const drop2 = (j) => P(5) + 0.08 + j * 0.012;                       // 50 Zwei-Euro-Münzen in 0,6 s
const dropC = (j) => C0 + (j * (C1 - C0)) / 50;                      // 51 Ein-Cent-Stücke, die letzte am Ende von „Ein-Cent-Stücken“

const KK = [
  { t: 0, ...cam([JX + 0.2, 0.935, 0.02], [0.25, 0.75, 1], 1.45, 22) },
  { t: P(2) - 0.05, ...cam([JX + 0.2, 0.935, 0.02], [0.25, 0.75, 1], 1.38, 22), e: sine },
  { t: P(2) + 0.8, ...cam([JX + 0.24, 0.925, 0.03], [0.05, 0.62, 1], 1.3, 22), e: smooth },
  { t: T_S, ...cam([JX + 0.25, 0.925, 0.03], [-0.02, 0.62, 1], 1.22, 22), e: sine },
  { t: T_K2, ...cam([JX + 0.2, 0.935, 0.02], [0.25, 0.75, 1], 1.55, 22) },
  { t: DUR, ...cam([JX + 0.2, 0.935, 0.02], [0.25, 0.75, 1], 1.45, 22), e: sine },
];
const add = (a, b) => a.map((v, i) => v + b[i]);
const KS = [
  { t: T_S, ...cam([DOC[0], 0, -0.105], [0.05, 1.5, 1], 0.8, 22) },
  { t: wt('Euro') - 0.1, ...cam([DOC[0], 0, -0.105], [0.05, 1.5, 1], 0.7, 22), e: sine },
  { t: W_ART + 0.55, ...cam([DOC[0] - 0.03, 0, 0.012], [0.1, 1.3, 1], 0.45, 22), e: smooth },
  { t: P(5) - 0.05, ...cam([DOC[0] - 0.03, 0, 0.012], [0.1, 1.3, 1], 0.4, 22), e: sine },
  { t: P(5) + 0.65, ...cam([0.51, 0.02, 0.005], [0.15, 0.8, 1], 1.3, 20), e: smooth },
  { t: P(6) - 0.05, ...cam([0.51, 0.02, 0.005], [0.08, 0.8, 1], 1.2, 20), e: sine },
  { t: P(6) + 0.6, ...cam(add(SB, [0, 0.015, 0]), [0.25, 0.8, 1], 0.42, 20), e: smooth },
  { t: P(7) - 0.05, ...cam(add(SB, [0, 0.015, 0]), [0.15, 0.8, 1], 0.38, 20), e: sine },
  { t: P(7) + 0.65, ...cam([DOC2[0], 0, -0.085], [-0.05, 1.5, 1], 0.74, 22), e: smooth },
  { t: W_BB - 0.15, ...cam([DOC2[0], 0, -0.065], [-0.05, 1.5, 1], 0.64, 22), e: sine },
  { t: W_BB + 0.65, ...cam(add(BANK, [0, 0.11, 0.06]), [0.3, 0.42, 1], 1.85, 22), e: smooth },
  { t: P(9) - 0.05, ...cam(add(BANK, [0, 0.1, 0.08]), [0.12, 0.4, 1], 1.65, 22), e: sine },
  { t: P(9) + 0.6, ...cam(add(PIG, [0, 0.085, 0]), [0.4, 0.5, 1], 1.35, 20), e: smooth },
  { t: T_K2, ...cam(add(PIG, [0, 0.085, 0]), [0.05, 0.5, 1], 1.25, 20), e: sine },
];

const SOUNDS = [];
const snd = (t, k, g) => SOUNDS.push([+t.toFixed(3), k, g]);

async function build(lap) {
  const look = createLook({ fps: 60 });
  // ===== Kasse
  const K = new THREE.Scene(); K.background = new THREE.Color(0x07080a); look.prepare(K, 0.25);
  const tisch = kassentisch(); K.add(tisch);
  const wand = new THREE.Mesh(new THREE.PlaneGeometry(6, 3), new THREE.MeshStandardMaterial({ color: 0x3b414b, roughness: 0.9 })); wand.position.set(0, 1.4, -1.4); wand.receiveShadow = true; K.add(wand);
  const boden = new THREE.Mesh(new THREE.PlaneGeometry(6, 4), new THREE.MeshStandardMaterial({ color: 0x8c8a86, roughness: 0.6 })); boden.rotation.x = -Math.PI / 2; K.add(boden);
  for (let i = 0; i < 7; i++) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.035, 16, 12), M.leucht(0xffe2b8, 4)); l.position.set(-1.6 + i * 0.55, 1.75 + (i % 2) * 0.1, -1.3); K.add(l); }
  const kl = new THREE.SpotLight(0xffe7cc, 9, 0, 0.55, 0.85, 2); kl.position.set(-0.55, 1.8, 0.95); kl.target.position.set(0.05, 0.92, -0.05); K.add(kl, kl.target);
  kl.castShadow = true; kl.shadow.mapSize.set(2048, 2048); kl.shadow.camera.near = 0.5; kl.shadow.camera.far = 3; kl.shadow.bias = -0.0001; kl.shadow.normalBias = 0.0015; kl.shadow.radius = 5;
  const rim = new THREE.DirectionalLight(0x9cc3ff, 1.2); rim.position.set(1.4, 1.5, -0.8); rim.target.position.set(0, 0.9, 0); K.add(rim, rim.target);
  K.add(new THREE.HemisphereLight(0xb6c3d4, 0x2a2018, 0.35));
  const halter = new THREE.Group(); halter.position.set(JX, BAND_Y + 0.06, -0.02); halter.rotation.y = -0.5; K.add(halter);
  const jarK = glas({ deckel: false, liegend: true, n: 120, seed: 21 }); jarK.rotation.z = -Math.PI / 2; halter.add(jarK);
  K.updateMatrixWorld(true);
  const mund = jarK.localToWorld(new THREE.Vector3(0, 0.165, 0));
  const CK = coins(NK, { seed: 5 }); K.add(CK);
  const rnd = mulberry32(17), restK = [];
  const dir = new THREE.Vector3(Math.cos(0.5), 0, Math.sin(0.5));
  for (let i = 0; i < NK; i++) {
    const a = (rnd() - 0.5) * 1.5, r = 0.03 + Math.pow(rnd(), 0.8) * 0.2;
    const v = dir.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), a).multiplyScalar(r);
    restK.push({ x: mund.x + v.x, z: clamp(mund.z + v.z, -0.19, 0.19), y: BAND_Y + dicke(CK, i) / 2 + 0.0004 + (i % 4) * 0.0009, ry: rnd() * 6.3, tilt: rnd() < 0.15 ? (rnd() - 0.5) * 0.5 : 0 });
  }
  const zaehlAnker = new THREE.Object3D(); zaehlAnker.position.set(mund.x + dir.x * 0.1, BAND_Y + 0.01, mund.z + dir.z * 0.1); K.add(zaehlAnker);
  const termAnker = new THREE.Object3D(); termAnker.position.set(0.52, 0.9 + 0.32, -0.24); K.add(termAnker);
  lap('Kasse');

  // ===== Studio
  const S = studio({ ziel: [0, 0.03, 0], abstand: 0.5 }); look.prepare(S.scene, 0.3);
  S.lights.key.angle = 0.6; S.lights.key.intensity = 6; S.lights.key.shadow.camera.far = 4;
  S.back.scale.set(2.4, 1, 1); S.back.position.x = 0.9; S.wandMat.map.repeat.set(26 * 2.4, 26);
  const st = new THREE.Mesh(new RoundedBoxGeometry(4.8, 0.03, 1.0, 3, 0.006), new THREE.MeshStandardMaterial({ color: 0x2e3238, roughness: 0.55 }));
  st.position.set(0.9, -0.015, -0.05); st.receiveShadow = true; S.scene.add(st);
  const blatt = gesetzblatt(); S.scene.add(blatt);
  const blatt2 = gesetzblatt({ kopf: 'BUNDESGESETZBLATT', titel: 'MÜNZGESETZ', nr: '(MünzG)', art: '§ 3 Absatz 2', zeile: 'Bundesbank: jede Menge' }); S.scene.add(blatt2);
  const C2 = coins(50, { seed: 31, sorte: 7 }); S.scene.add(C2);
  const pos2 = []; for (let s = 0; s < 5; s++) pos2.push(...muenzstapel(10, ST2[0] + STAPEL[s][0], ST2[2] + STAPEL[s][1], { d: 0.02575, seed: 40 + s }));
  const schB = schale({ farbe: 0x5a3e2a }); schB.position.set(...SB); S.scene.add(schB);
  const CC = coins(51, { seed: 32, sorte: 0 }); S.scene.add(CC);
  const rc = mulberry32(77), posC = [];
  for (let j = 0; j < 51; j++) { const a = rc() * 6.3, r = Math.sqrt(rc()) * 0.033; posC.push([SB[0] + Math.cos(a) * r, 0.0048 + Math.floor(j / 17) * 0.0016 + rc() * 0.0008, SB[2] + Math.sin(a) * r, (rc() - 0.5) * 0.25, rc() * 6.3, (rc() - 0.5) * 0.25]); }
  const bank = bankgebaeude(); bank.position.set(...BANK); S.scene.add(bank);
  const CR = coins(12, { seed: 61 }); S.scene.add(CR);
  const note = banknote(); S.scene.add(note);
  const pig = sparschwein(); pig.position.set(...PIG); pig.rotation.y = -0.45; S.scene.add(pig);
  const CP = coins(1, { seed: 3, sorte: 7 }); S.scene.add(CP);
  S.scene.updateMatrixWorld(true);
  const slot = pig.userData.schlitz.getWorldPosition(new THREE.Vector3());
  lap('Studio');

  // ===== Overlay
  const ov = new Overlay(DATA, { chip: 'beweis' });
  const hook = '<div>MAX. <span class="y">50</span></div><div>MÜNZEN</div>';
  ov.block({ html: hook, top: 330, tIn: -1, tOut: P(2) - 0.12, scene: 'K', blur: 0 });
  ov.block({ html: hook, top: 330, tIn: T_K2 + 0.15, scene: 'K' });
  const zG = ov.tag({ html: 'MÜNZEN 45', cls: 'yel', anchor: zaehlAnker, off: [40, -330], tIn: -1, tOut: landK(50) - 0.02, scene: 'K' });
  const zR = ov.tag({ html: 'MÜNZEN 51 ' + ICON.cross, cls: 'red', anchor: zaehlAnker, off: [40, -330], tIn: landK(50) + 0.02, tOut: P(2) + 0.5, scene: 'K' });
  const zG2 = ov.tag({ html: 'MÜNZEN 21', cls: 'yel', anchor: zaehlAnker, off: [40, -330], tIn: T_K2 + 0.15, scene: 'K' });
  ov.block({ html: '<span class="y">EU-RECHT</span>', cls: 'hl s', top: 350, tIn: W_EU - 0.04, tOut: T_S - 0.1, scene: 'K' });
  ov.stamp({ text: 'FAKT', kind: 'gruen', top: 640, rot: -7, tIn: W_EU + 0.02, tOut: T_S - 0.1, scene: 'K' }).el.style.fontSize = '92px';
  // Beleg
  ov.block({ html: '<span class="y">DER BELEG</span>', cls: 'hl s', top: 350, tIn: wt('Beleg') - 0.04, tOut: W_ART - 0.1, scene: 'S' });
  ov.block({ html: 'VO (EG) NR. 974/98', cls: 'hl xs', top: 470, tIn: wt('Euro') - 0.05, tOut: P(4) - 0.1, scene: 'S' });
  ov.block({ html: '<span class="y">ARTIKEL 11</span>', cls: 'hl s', top: 350, tIn: W_ART - 0.04, tOut: P(4) - 0.1, scene: 'S' });
  const zeile = anker(blatt, -0.032, 0.001, 0.019);
  ov.block({ html: 'NIEMAND MUSS', cls: 'hl xs', top: 350, tIn: wt('Niemand') - 0.04, tOut: P(5) - 0.1, scene: 'S' });
  ov.block({ html: 'ÜBER <span class="y">50</span> MÜNZEN', cls: 'hl xs', top: 440, tIn: wt('mehr', 1) - 0.04, tOut: P(5) - 0.1, scene: 'S' });
  ov.block({ html: 'PRO ZAHLUNG', cls: 'hl xs', top: 530, tIn: wt('Zahlung') - 0.04, tOut: P(5) - 0.1, scene: 'S' });
  ov.ring({ anchor: zeile, tIn: wt('fünfzig', 1) - 0.03, tOut: P(5) - 0.15, r0: 120, r1: 95, scene: 'S' });
  // Anzahl, nicht Betrag
  const st2Top = anker(S.scene, ST2[0], 0.03, ST2[2]);
  ov.block({ html: '<span class="y">ANZAHL</span> ' + ICON.check, cls: 'hl s', top: 350, tIn: W_ANZ - 0.05, tOut: P(6) - 0.1, scene: 'S' });
  ov.block({ html: 'NICHT DER <span class="r">BETRAG</span>', cls: 'hl xs', top: 470, tIn: W_BET - 0.04, tOut: P(6) - 0.1, scene: 'S' });
  ov.tag({ html: '50 MÜNZEN', cls: 'yel', anchor: st2Top, off: [-60, -240], tIn: W_ANZ - 0.03, tOut: W_BET - 0.08, scene: 'S' });
  ov.tag({ html: '50 × 2 € = 100 €', anchor: st2Top, off: [-60, -240], tIn: W_BET - 0.02, tOut: P(6) - 0.1, scene: 'S' });
  // 51 Cent
  const sbTop = anker(S.scene, SB[0], 0.012, SB[2]);
  ov.block({ html: 'SCHON BEI <span class="r">51</span>', cls: 'hl s', top: 350, tIn: wt('Schon') - 0.04, tOut: P(7) - 0.1, scene: 'S' });
  const zC = ov.tag({ html: '0 MÜNZEN', cls: 'yel', anchor: sbTop, off: [200, 120], tIn: C0 - 0.05, tOut: dropC(50) + 0.1, scene: 'S' });
  ov.tag({ html: '51 MÜNZEN ' + ICON.cross, cls: 'red', anchor: sbTop, off: [200, 120], tIn: dropC(50) + 0.13, tOut: P(7) - 0.1, scene: 'S' });
  ov.block({ html: '51 × 1 CENT = <span class="y">0,51 €</span>', cls: 'hl xs', top: 470, tIn: wt('Ein-Cent') - 0.04, tOut: P(7) - 0.1, scene: 'S' });
  ov.stamp({ text: 'NEIN', kind: 'rot', top: 600, rot: -7, tIn: W_NEIN - 0.02, tOut: P(7) - 0.1, scene: 'S' }).el.style.fontSize = '92px';
  // Ausnahme Bundesbank
  ov.block({ html: '<span class="y">AUSNAHME</span>', cls: 'hl s', top: 350, tIn: wt('Ausnahme') - 0.04, tOut: P(8) - 0.1, scene: 'S' });
  ov.block({ html: 'MÜNZGESETZ § 3', cls: 'hl xs', top: 470, tIn: wt('Münzgesetz') - 0.05, tOut: W_BB + 0.2, scene: 'S' });
  ov.tag({ html: 'BUNDESBANK', anchor: anker(bank, 0, 0.25, 0.05), off: [0, -50], tIn: W_BB + 0.35, tOut: W_JE - 0.12, scene: 'S' });
  ov.block({ html: 'MÜNZEN IN <span class="y">JEDER MENGE</span>', cls: 'hl xs', top: 350, tIn: W_JE - 0.05, tOut: P(9) - 0.1, scene: 'S' });
  ov.tag({ html: 'UMTAUSCH' + ICON.check, cls: 'yel', anchor: anker(note, 0, 0.001, 0), off: [-120, -140], tIn: W_UM + 0.2, tOut: P(9) - 0.1, scene: 'S' });
  // Bitte
  ov.block({ html: '<div>SCHICK DAS</div><div><span class="y">WEITER</span></div>', top: 330, tIn: wt('Schick') - 0.03, tOut: T_K2 - 0.1, scene: 'S' });
  ov.tag({ html: 'VOLLES SPARSCHWEIN', anchor: anker(pig, 0.0, 0.12, 0.0), off: [-60, -200], tIn: wt('Sparschwein') - 0.03, tOut: T_K2 - 0.1, scene: 'S' });

  for (const b of ov.blocks) if (b.tIn > 0.2) snd(b.tIn, 'pop', 0.6);
  for (const d of ov.tags) if (d.tIn > 0.2 && d !== zR) snd(d.tIn, 'pop', 0.6);
  for (const r of ov.rings) snd(r.tIn, 'pop', 0.6);
  for (const s of ov.stamps) snd(s.tIn + 0.05, 'thud', 0.9);
  snd(landK(50) + 0.02, 'thud', 0.7);
  for (const t of [T_S + 0.04, T_K2 + 0.04]) snd(t, 'whoosh', 0.8);
  for (const t of [P(2) + 0.05, W_ART + 0.05, P(5) + 0.05, P(6) + 0.05, P(7) + 0.05, W_BB + 0.05, P(9) + 0.05]) snd(t, 'whoosh', 0.45);
  for (let i = 44; i < 50; i++) snd(landK(i), 'tick', 0.5);
  snd(P(3) + 0.55, 'swipe', 0.6); snd(P(7) + 0.55, 'swipe', 0.6);
  for (let j = 0; j < 50; j += 5) snd(drop2(j) + 0.1, 'tick', 0.45);
  for (let j = 0; j < 51; j += 4) snd(dropC(j) + 0.1, 'tick', 0.45);
  snd(W_UM + 0.25, 'swipe', 0.6); snd(W_VOLL + 0.32, 'ding', 0.6);
  SOUNDS.sort((a, b) => a[0] - b[0]);

  await look.compile([K, S.scene]);
  return { look, K, CK, restK, mund, S, blatt, blatt2, C2, pos2, CC, posC, bank, CR, note, pig, CP, slot, ov, zG, zG2, zC, sounds: SOUNDS };
}

const _o = new THREE.Object3D();
function fall(b, D, t0, t) {                      // Blatt segelt auf den Tisch
  const kb = pr(t, t0, 0.55), eb = eo3(kb);
  b.position.set(D[0] + 0.12 * (1 - eb), 0.0008 + 0.14 * (1 - eb) * (1 - eb), D[2] - 0.05 * (1 - eb));
  b.rotation.set(0.35 * (1 - eb) * Math.cos(kb * 9), 0.08 + 0.6 * (1 - eb), 0.25 * (1 - eb) * Math.sin(kb * 7));
  b.visible = t > t0 - 0.02;
}
function frame(t, c) {
  const { look, K, CK, restK, mund, S, ov } = c;
  const inS = t >= T_S && t < T_K2;
  if (!inS) {
    const tk = tK(t);
    for (let i = 0; i < NK; i++) {
      const L = landK(i), r = restK[i], k = pr(tk, L - 0.42, 0.42);
      if (k <= 0) { coinHide(CK, i); continue; }
      const e = eo3(k), hop = 0.012 * Math.sin(Math.PI * Math.min(1, k * 1.25));
      const x = lerp(mund.x, r.x, e), z = lerp(mund.z, r.z, e), y = lerp(mund.y - 0.03, r.y, Math.min(1, k * 1.6)) + hop;
      coinSet(CK, i, x, Math.max(r.y, y), z, (1 - e) * 1.2 + r.tilt, r.ry + (1 - e) * 4, 0);
    }
    const n = zaehlK(tk);
    c.zG.el.innerHTML = 'MÜNZEN ' + Math.min(n, 50); c.zG2.el.innerHTML = 'MÜNZEN ' + Math.min(n, 50);
    const ex = t < T_S ? 1 - sstep(T_S - 0.16, T_S, t) : sstep(T_K2, T_K2 + 0.2, t);
    look.shoot(K, camAt(KK, t), { exposure: ex, t });
  } else {
    const k = camAt(KS, t);
    S.lights.key.target.position.set(...k.tgt); S.lights.key.position.set(k.tgt[0] - 0.55, k.tgt[1] + 0.62, k.tgt[2] + 1.05);
    fall(c.blatt, DOC, P(3) + 0.05, t);
    fall(c.blatt2, DOC2, P(7) + 0.05, t);
    // Zwei-Euro-Stapel
    for (let j = 0; j < 50; j++) { const kk = pr(t, drop2(j), 0.13); if (kk <= 0) { coinHide(c.C2, j); continue; } const p = c.pos2[j]; coinSet(c.C2, j, p[0], p[1] + 0.07 * (1 - kk) * (1 - kk), p[2], (1 - kk) * 0.6, p[3], 0); }
    // Ein-Cent-Stücke in die Schale
    let nC = 0;
    for (let j = 0; j < 51; j++) {
      const kk = pr(t, dropC(j), 0.13); if (kk >= 1) nC++;
      if (kk <= 0) { coinHide(c.CC, j); continue; }
      const p = c.posC[j]; coinSet(c.CC, j, p[0], p[1] + 0.08 * (1 - kk) * (1 - kk), p[2], p[3] + (1 - kk) * 0.8, p[4], p[5]);
    }
    c.zC.el.innerHTML = Math.min(nC, 50) + ' MÜNZEN';
    // Münzen rollen in die Bank
    const tr0 = wt('Münzen', 2) - 0.25;
    for (let i = 0; i < 12; i++) {
      const ph = (t - tr0) * 0.55 - (i / 12) * 1.6;
      if (t < tr0 || ph < 0) { coinHide(c.CR, i); continue; }
      const u = ph % 1.6; if (u > 1) { coinHide(c.CR, i); continue; }
      const dd = c.CR.userData.d[i], r = dd / 2, z0 = BANK[2] + 0.36, z1 = BANK[2] + c.bank.userData.tuerZ + 0.004;
      const z = lerp(z0, z1, u), x = BANK[0] - 0.05 + (((i * 7) % 5) - 2) * 0.007, y = r + 0.016 * sstep(0.8, 0.9, u);
      _o.position.set(x, y, z); _o.rotation.set(-(z0 - z) / r, 0, Math.PI / 2, 'XYZ'); _o.scale.setScalar(dd); _o.updateMatrix(); c.CR.setMatrixAt(i, _o.matrix);
    }
    c.CR.instanceMatrix.needsUpdate = true;
    // Schein kommt aus der Tür
    const kn = pr(t, W_UM - 0.1, 0.7), en = eo3(kn);
    c.note.visible = kn > 0;
    c.note.position.set(BANK[0] + 0.06 * en, 0.0004 + 0.016 * (1 - en), BANK[2] + 0.0 + 0.15 * en);
    c.note.rotation.set(0, 0.1 - 0.35 * en, 0);
    // Sparschwein: Münze fällt in den Schlitz, Schwein wackelt
    const kp = pr(t, W_VOLL - 0.2, 0.5);
    if (kp <= 0 || kp >= 1) coinHide(c.CP, 0);
    else coinSet(c.CP, 0, c.slot.x, c.slot.y + 0.012 + 0.11 * (1 - ei3(kp)) - 0.02 * sstep(0.85, 1, kp), c.slot.z, Math.PI / 2, -0.45, 0);
    const wob = t > W_VOLL + 0.3 ? Math.sin((t - W_VOLL - 0.3) * 22) * Math.exp(-(t - W_VOLL - 0.3) * 3.5) : 0;
    c.pig.userData.koerper.rotation.x = 0.07 * wob; c.pig.userData.koerper.position.y = 0.003 * Math.abs(wob);
    S.setTon('marke', sstep(P(9) - 0.1, P(9) + 0.35, t));
    const ex = sstep(T_S, T_S + 0.2, t) * (1 - sstep(T_K2 - 0.16, T_K2, t));
    look.shoot(S.scene, k, { exposure: ex, t });
  }
  ov.update(t, inS ? 'S' : 'K', look.camera);
}

boot({ DUR, build, frame });
