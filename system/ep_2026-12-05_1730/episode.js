// E1-T6-C (Format C „Alltagsentscheidung“): „Zahlst du mit Münzen? Über fünfzig darf die Kasse ablehnen.“ – STIL 3D, 05.12.2026 17:30
// PLAN (Absatz → Gegenstand, Bewegung, Wort):
//  1 Hook        Supermarkt-Kasse: Münzglas liegt auf dem Förderband, Münzen rutschen heraus, Zähler läuft (40 → über 50 auf „fünfzig“, rot).
//  2 Lage        Studio: volles Schraubglas, Kamera fährt heran, Deckel hebt sich auf „voll“.
//  3 Wenn ≤ 50   Holzschale vorne: 5 Stapel à 10 Münzen fallen hinein, Zähler grün bis 50, „REGEL GREIFT NICHT“ auf „Regel“.
//  4 Wenn > 50   Schale hinten: 51 Münzen, Zähler rot 51, Stempel „DARF ABLEHNEN“ auf „Niemand“, Etikett „EGAL WELCHER BETRAG“.
//  5 Verordnung  Gesetzblatt fällt auf den Tisch, Kamera fährt auf „Artikel 11“, Block mit Fundstelle.
//  6 Bundesbank  Bankgebäude, Münzen rollen in die Tür, „BUNDESBANK“ / „NIMMT JEDE MENGE“.
//  7 Filiale     drei Münzstapel schrumpfen auf „wechseln“, Schein „MUSTER“ landet auf „Scheine“.
//  8 Quittung    Stempel knallt auf die Quittung auf „Quittung“, Zählmaschine zählt auf „zählt“.
//  9 Bitte       Studio im Marken-Blau, 5 Stapel = 50 Münzen, Block „SPEICHER DIR DIE 50“.
// 10 Loop        zurück an die Kasse, Münzen rutschen wieder aufs Band – gleiches Bild wie am Anfang (Hook-Text wieder da).
import * as THREE from 'three';
import { boot } from '../stil3d/core/boot.js';
import { createLook } from '../stil3d/core/look.js';
import { cam, camAt, sine, smooth } from '../stil3d/core/kamera.js';
import { Overlay, ICON } from '../stil3d/core/overlay.js';
import { studio, M, anker, RoundedBoxGeometry } from '../stil3d/core/kit.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { clamp, lerp, pr, sstep, eo3, ei3, mulberry32 } from '../stil3d/core/util.js';
import { coins, coinSet, coinHide, dicke, muenzstapel, glas, schale } from '../stil3d/objekte/muenzen.js';
import { kassentisch, bankgebaeude, banknote, quittung, stempel, zaehlmaschine, gesetzblatt } from '../stil3d/objekte/bank.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);
const P = (n) => absatz(n);
const T_S = P(2) - 0.05, T_K2 = P(10) - 0.06;

// ---------- Kasse: Glas liegt auf dem Band, Münzen rutschen heraus
const BAND_Y = 0.892, JX = -0.2;
const NK = 64;
const landK = (i) => (i < 40 ? -3 + i * 0.05 : (i - 40) * 0.192);          // 51. Münze landet auf „fünfzig“ (1,92 s)
const zaehlK = (tk) => { let n = 0; for (let i = 0; i < NK; i++) if (landK(i) <= tk) n++; return n; };
const tK = (t) => (t >= T_K2 ? t - DUR : t);                                 // Loop: Schluss = Zustand vor t = 0

// ---------- Studio-Stationen
const JAR = [-0.9, 0, 0], SA = [-0.5, 0, 0.05], SB = [-0.38, 0, -0.06], DOC = [0, 0, 0], BANK = [0.45, 0, -0.05], NOTE = [0.95, 0, 0], QU = [1.31, 0, 0.035], ZM = [1.45, 0, -0.045], BIT = [1.85, 0, 0];
const STAPEL = [[-0.026, 0.012], [0, 0.016], [0.026, 0.012], [-0.013, -0.013], [0.013, -0.013]];
const A0 = wt('höchstens'), A1 = wt('hinlegst') + 0.2, B0 = wt('mehr'), B1 = wt('Niemand') - 0.05;
const dropA = (j) => A0 + (j * (A1 - A0)) / 50, dropB = (j) => B0 + (j * (B1 - B0)) / 51;
const W_Q = wt('Quittung'), W_Z = wt('zählt'), W_SCH = wt('Scheine'), W_WE = wt('wechseln'), W_VOLL = wt('voll');

const KK = [
  { t: 0, ...cam([JX + 0.2, 0.935, 0.02], [0.25, 0.75, 1], 1.45, 22) },
  { t: T_S, ...cam([JX + 0.2, 0.935, 0.02], [0.25, 0.75, 1], 1.36, 22), e: sine },
  { t: T_K2, ...cam([JX + 0.2, 0.935, 0.02], [0.25, 0.75, 1], 1.55, 22) },
  { t: DUR, ...cam([JX + 0.2, 0.935, 0.02], [0.25, 0.75, 1], 1.45, 22), e: sine },
];
const add = (a, b) => a.map((v, i) => v + b[i]);
const KS = [
  { t: T_S, ...cam(add(JAR, [0, 0.095, 0]), [0.3, 0.32, 1], 1.2, 20) },
  { t: P(3) - 0.05, ...cam(add(JAR, [0, 0.095, 0]), [0.3, 0.32, 1], 1.02, 20), e: sine },
  { t: P(3) + 0.65, ...cam(add(SA, [0, 0.04, 0.0]), [0.25, 0.75, 1], 0.64, 20), e: smooth },
  { t: P(4) - 0.05, ...cam(add(SA, [0, 0.04, 0.0]), [0.25, 0.75, 1], 0.58, 20), e: sine },
  { t: P(4) + 0.6, ...cam(add(SB, [0, 0.04, 0]), [0.25, 0.75, 1], 0.64, 20), e: smooth },
  { t: wt('egal') - 0.1, ...cam(add(SB, [0, 0.04, 0]), [0.25, 0.75, 1], 0.6, 20), e: sine },
  { t: P(5) - 0.05, ...cam([-0.44, 0.04, -0.005], [0.25, 0.75, 1], 0.9, 20), e: smooth },
  { t: P(5) + 0.7, ...cam([DOC[0], 0.0, 0.02], [0.05, 1.5, 1], 0.62, 22), e: smooth },
  { t: wt('Euro') + 0.1, ...cam([DOC[0], 0.0, 0.02], [0.05, 1.5, 1], 0.58, 22), e: sine },
  { t: P(6) - 0.05, ...cam([DOC[0] - 0.01, 0.0, 0.012], [0.05, 1.5, 1], 0.5, 22), e: smooth },
  { t: P(6) + 0.7, ...cam(add(BANK, [0, 0.1, 0.06]), [0.4, 0.3, 1], 1.6, 22), e: smooth },
  { t: P(7) - 0.05, ...cam(add(BANK, [0, 0.1, 0.06]), [0.2, 0.26, 1], 1.45, 22), e: sine },
  { t: P(7) + 0.7, ...cam(add(NOTE, [0, 0.02, 0.0]), [0.2, 0.75, 1], 0.6, 22), e: smooth },
  { t: W_SCH - 0.3, ...cam(add(NOTE, [0, 0.02, 0.0]), [0.15, 0.75, 1], 0.56, 22), e: sine },
  { t: W_SCH + 0.45, ...cam(add(NOTE, [0, 0.02, 0.0]), [0.1, 0.75, 1], 0.95, 22), e: smooth },
  { t: P(8) - 0.05, ...cam(add(NOTE, [0, 0.02, 0.0]), [-0.1, 0.75, 1], 0.9, 22), e: sine },
  { t: P(8) + 0.7, ...cam([1.38, 0.045, 0.0], [0.1, 0.62, 1], 1.35, 22), e: smooth },
  { t: P(9) - 0.05, ...cam([1.38, 0.045, 0.0], [-0.05, 0.62, 1], 1.24, 22), e: sine },
  { t: P(9) + 0.6, ...cam(add(BIT, [0, 0.03, 0]), [0.25, 0.14, 1], 0.6, 20), e: smooth },
  { t: T_K2, ...cam(add(BIT, [0, 0.03, 0]), [-0.15, 0.14, 1], 0.55, 20), e: sine },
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
  const kl = new THREE.SpotLight(0xffe7cc, 9, 0, 0.5, 0.85, 2); kl.position.set(-0.55, 1.8, 0.95); kl.target.position.set(JX + 0.2, 0.9, 0); K.add(kl, kl.target);
  kl.castShadow = true; kl.shadow.mapSize.set(2048, 2048); kl.shadow.camera.near = 0.5; kl.shadow.camera.far = 3; kl.shadow.bias = -0.0001; kl.shadow.normalBias = 0.0015; kl.shadow.radius = 5;
  const rim = new THREE.DirectionalLight(0x9cc3ff, 1.2); rim.position.set(1.4, 1.5, -0.8); rim.target.position.set(0, 0.9, 0); K.add(rim, rim.target);
  K.add(new THREE.HemisphereLight(0xb6c3d4, 0x2a2018, 0.35));
  const halter = new THREE.Group(); halter.position.set(JX, BAND_Y + 0.06, -0.02); halter.rotation.y = -0.5; K.add(halter);
  const jarK = glas({ deckel: false, liegend: true, n: 120, seed: 21 }); jarK.rotation.z = -Math.PI / 2; halter.add(jarK);
  K.updateMatrixWorld(true);
  const mund = jarK.localToWorld(new THREE.Vector3(0, 0.165, 0));
  const CK = coins(NK, { seed: 5 }); K.add(CK);
  const rnd = mulberry32(17), restK = [];
  const dir = new THREE.Vector3(Math.cos(0.5), 0, Math.sin(0.5));         // Richtung der Glasöffnung
  for (let i = 0; i < NK; i++) {
    const a = (rnd() - 0.5) * 1.5, r = 0.03 + Math.pow(rnd(), 0.8) * 0.2;
    const v = dir.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), a).multiplyScalar(r);
    restK.push({ x: mund.x + v.x, z: clamp(mund.z + v.z, -0.19, 0.19), y: BAND_Y + dicke(CK, i) / 2 + 0.0004 + (i % 4) * 0.0009, ry: rnd() * 6.3, tilt: rnd() < 0.15 ? (rnd() - 0.5) * 0.5 : 0 });
  }
  const zaehlAnker = new THREE.Object3D(); zaehlAnker.position.set(mund.x + dir.x * 0.1, BAND_Y + 0.01, mund.z + dir.z * 0.1); K.add(zaehlAnker);
  lap('Kasse');

  // ===== Studio
  const S = studio({ ziel: [0, 0.03, 0], abstand: 0.5 }); look.prepare(S.scene, 0.3);
  S.lights.key.angle = 0.6; S.lights.key.intensity = 6; S.lights.key.shadow.camera.far = 4;
  const st = new THREE.Mesh(new RoundedBoxGeometry(4.6, 0.03, 1.0, 3, 0.006), new THREE.MeshStandardMaterial({ color: 0x2e3238, roughness: 0.55 }));
  st.position.set(0.5, -0.015, -0.05); st.receiveShadow = true; S.scene.add(st);
  const jarS = glas({ deckel: true, fuell: 0.82, n: 300, seed: 3 }); jarS.position.set(...JAR); S.scene.add(jarS);
  const schA = schale(); schA.position.set(...SA); S.scene.add(schA);
  const schB = schale({ farbe: 0x5a3e2a }); schB.position.set(...SB); S.scene.add(schB);
  const CA = coins(50, { seed: 31, sorte: 5 }), CB = coins(51, { seed: 32, sorte: 5 }); S.scene.add(CA, CB);
  const posA = [], posB = [];
  for (let s = 0; s < 5; s++) { posA.push(...muenzstapel(10, SA[0] + STAPEL[s][0], SA[2] + STAPEL[s][1], { y0: 0.004, seed: 40 + s })); posB.push(...muenzstapel(10, SB[0] + STAPEL[s][0], SB[2] + STAPEL[s][1], { y0: 0.004, seed: 50 + s })); }
  posB.push(muenzstapel(11, SB[0] + STAPEL[1][0], SB[2] + STAPEL[1][1], { y0: 0.004, seed: 51 })[10]);
  const blatt = gesetzblatt(); S.scene.add(blatt);
  const bank = bankgebaeude(); bank.position.set(...BANK); S.scene.add(bank);
  const CR = coins(12, { seed: 61 }); S.scene.add(CR);
  const CN = coins(30, { seed: 71 }); S.scene.add(CN);
  const posN = []; for (let s = 0; s < 3; s++) posN.push(...muenzstapel(10, NOTE[0] - 0.03 + s * 0.03, NOTE[2] + (s === 1 ? -0.022 : 0.012), { seed: 80 + s, d: 0.02425 }));
  const note = banknote(); S.scene.add(note);
  const qu = quittung(); qu.position.set(...QU); qu.rotation.y = 0.15; S.scene.add(qu);
  const stp = stempel(); S.scene.add(stp);
  const zm = zaehlmaschine(); zm.position.set(...ZM); zm.rotation.y = -0.25; S.scene.add(zm);
  const CZ = coins(22, { seed: 91 }); zm.add(CZ);
  const rz = mulberry32(5); for (let i = 0; i < 22; i++) { const a = rz() * 6.3, r = 0.008 + rz() * 0.024; coinSet(CZ, i, Math.cos(a) * r, 0.098 + r * 0.75 + rz() * 0.004, -0.01 + Math.sin(a) * r, (rz() - 0.5) * 0.6, rz() * 6.3, (rz() - 0.5) * 0.6); }
  const CS = coins(50, { seed: 99, sorte: 5 }); S.scene.add(CS);
  const posS = []; for (let s = 0; s < 5; s++) posS.push(...muenzstapel(10, BIT[0] + STAPEL[s][0] * 1.05, BIT[2] + STAPEL[s][1] * 1.05, { seed: 100 + s }));
  posS.forEach((p, i) => coinSet(CS, i, p[0], p[1], p[2], 0, p[3], 0));
  lap('Studio');

  // ===== Overlay
  const ov = new Overlay(DATA, { chip: 'wenn–dann' });
  const hook = '<div>ÜBER <span class="y">50</span></div><div>MÜNZEN?</div>';
  ov.block({ html: hook, top: 330, tIn: -1, tOut: T_S - 0.12, scene: 'K', blur: 0 });
  ov.block({ html: hook, top: 330, tIn: T_K2 + 0.15, scene: 'K' });
  const zG = ov.tag({ html: 'MÜNZEN 40', cls: 'yel', anchor: zaehlAnker, off: [40, -330], tIn: -1, tOut: 1.72, scene: 'K' });
  const zR = ov.tag({ html: 'MÜNZEN 51', cls: 'red', anchor: zaehlAnker, off: [40, -330], tIn: 1.9, tOut: T_S - 0.12, scene: 'K' });
  const zG2 = ov.tag({ html: 'MÜNZEN 40', cls: 'yel', anchor: zaehlAnker, off: [40, -330], tIn: T_K2 + 0.15, scene: 'K' });
  const jarTop = anker(jarS, 0, 0.17, 0), jarMid = anker(jarS, 0.05, 0.08, 0.03);
  ov.block({ html: '<span class="y">DIE LAGE</span>', cls: 'hl s', top: 350, tIn: wt('Lage') - 0.04, tOut: P(3) - 0.1, scene: 'S' });
  ov.tag({ html: 'DEIN GLAS', anchor: jarMid, off: [230, 60], tIn: wt('Glas') - 0.03, tOut: P(3) - 0.1, scene: 'S' });
  ov.tag({ html: 'VOLL' + ICON.check, cls: 'yel', anchor: jarTop, off: [-240, 40], tIn: W_VOLL - 0.03, tOut: P(3) - 0.1, scene: 'S' });
  const aTop = anker(schA, 0, 0.03, 0), bTop = anker(schB, 0, 0.03, 0);
  ov.block({ html: 'WENN <span class="g">BIS 50</span>', cls: 'hl s', top: 350, tIn: P(3) + 0.05, tOut: P(4) - 0.1, scene: 'S' });
  const zA = ov.tag({ html: '50 MÜNZEN ' + ICON.check, cls: 'grn', anchor: aTop, off: [-170, -250], tIn: A0 - 0.05, tOut: P(4) - 0.1, scene: 'S' });
  ov.tag({ html: 'REGEL GREIFT NICHT', cls: 'dark', anchor: aTop, off: [60, 200], tIn: wt('Regel') - 0.03, tOut: P(4) - 0.1, scene: 'S' });
  ov.block({ html: 'WENN <span class="r">ÜBER 50</span>', cls: 'hl s', top: 350, tIn: P(4) + 0.05, tOut: P(5) - 0.1, scene: 'S' });
  const zB = ov.tag({ html: '51 MÜNZEN ' + ICON.cross, cls: 'red', anchor: bTop, off: [190, 70], tIn: B0 - 0.05, tOut: P(5) - 0.1, scene: 'S' });
  ov.stamp({ text: 'DARF ABLEHNEN', kind: 'rot', top: 590, rot: -6, tIn: wt('Niemand') - 0.02, tOut: P(5) - 0.1, scene: 'S' }).el.style.fontSize = '70px';
  ov.block({ html: 'EGAL WELCHER BETRAG', cls: 'hl xs', top: 462, tIn: wt('egal') - 0.03, tOut: P(5) - 0.1, scene: 'S' });
  ov.block({ html: 'EURO-VERORDNUNG', cls: 'hl xs', top: 350, tIn: wt('Euro') - 0.05, tOut: P(6) - 0.1, scene: 'S' });
  ov.block({ html: 'VO (EG) 974/98 · <span class="y">ART. 11</span>', cls: 'hl xs', top: 440, tIn: wt('EU') - 0.05, tOut: P(6) - 0.1, scene: 'S' });
  ov.tag({ html: 'BUNDESBANK', anchor: anker(bank, 0, 0.24, 0.1), off: [0, -110], tIn: wt('Bundesbank') - 0.04, tOut: P(7) - 0.1, scene: 'S' });
  ov.tag({ html: 'NIMMT JEDE MENGE' + ICON.check, cls: 'yel', anchor: anker(bank, 0.0, 0.06, 0.045), off: [-120, 160], tIn: wt('jeder') - 0.04, tOut: P(7) - 0.1, scene: 'S' });
  ov.block({ html: '<span class="y">FILIALE</span>', cls: 'hl s', top: 350, tIn: wt('Filialen') - 0.04, tOut: P(8) - 0.1, scene: 'S' });
  ov.tag({ html: 'KLEINE MENGEN', anchor: anker(S.scene, NOTE[0], 0.025, NOTE[2]), off: [-60, -250], tIn: wt('kleine') - 0.03, tOut: W_SCH - 0.1, scene: 'S' });
  ov.tag({ html: 'DIREKT IN SCHEINE' + ICON.check, cls: 'yel', anchor: anker(note, 0, 0.001, 0), off: [0, -260], tIn: W_SCH + 0.05, tOut: P(8) - 0.1, scene: 'S' });
  ov.block({ html: 'GRÖSSERE MENGEN', cls: 'hl xs', top: 350, tIn: wt('Größere') - 0.04, tOut: P(9) - 0.32, scene: 'S' });
  ov.tag({ html: 'QUITTUNG', anchor: anker(qu, -0.01, 0.002, 0.03), off: [-40, -330], tIn: W_Q - 0.03, tOut: P(9) - 0.1, scene: 'S' });
  ov.tag({ html: 'ZÄHLT SPÄTER', cls: 'yel', anchor: anker(zm, -0.02, 0.05, 0.07), off: [-60, 200], tIn: W_Z - 0.03, tOut: P(9) - 0.1, scene: 'S' });
  ov.block({ html: '<div>SPEICHER DIR</div><div>DIE <span class="y">50</span></div>', top: 330, tIn: wt('Speicher') - 0.03, tOut: T_K2 - 0.1, scene: 'S' });

  for (const b of ov.blocks) if (b.tIn > 0.2) snd(b.tIn, 'pop', 0.6);
  for (const d of ov.tags) if (d.tIn > 0.2) snd(d.tIn, 'pop', 0.6);
  for (const s of ov.stamps) snd(s.tIn + 0.05, 'thud', 0.9);
  for (const t of [T_S + 0.04, T_K2 + 0.04, P(3) + 0.05, P(4) + 0.05, P(5) + 0.05, P(6) + 0.05, P(7) + 0.05, P(8) + 0.05, P(9) + 0.05]) snd(t, 'whoosh', 0.5);
  for (let i = 41; i < NK; i += 2) if (landK(i) < T_S - 0.2) snd(landK(i), 'tick', 0.5);
  for (let j = 0; j < 50; j += 4) snd(dropA(j) + 0.12, 'tick', 0.45);
  for (let j = 0; j < 51; j += 5) snd(dropB(j) + 0.12, 'tick', 0.45);
  snd(dropA(49) + 0.15, 'ding', 0.6);
  snd(P(5) + 0.5, 'swipe', 0.6); snd(W_Q + 0.12, 'thud', 0.6); snd(W_SCH + 0.3, 'swipe', 0.6);
  for (let k = 0; k < 6; k++) snd(W_Z + 0.1 + k * 0.12, 'tick', 0.4);
  SOUNDS.sort((a, b) => a[0] - b[0]);

  await look.compile([K, S.scene]);
  return { look, K, CK, restK, mund, S, jarS, CA, CB, posA, posB, blatt, CR, bank, CN, posN, note, qu, stp, zm, ov, zG, zR, zG2, zA, zB, sounds: SOUNDS };
}

const _o = new THREE.Object3D();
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
    c.zG.el.innerHTML = 'MÜNZEN ' + Math.min(n, 50); c.zR.el.innerHTML = 'MÜNZEN ' + Math.max(n, 51); c.zG2.el.innerHTML = 'MÜNZEN ' + Math.min(n, 50);
    const ex = t < T_S ? 1 - sstep(T_S - 0.16, T_S, t) : sstep(T_K2, T_K2 + 0.2, t);
    look.shoot(K, camAt(KK, t), { exposure: ex, t });
  } else {
    const k = camAt(KS, t);
    S.lights.key.target.position.set(...k.tgt); S.lights.key.position.set(k.tgt[0] - 0.55, k.tgt[1] + 0.62, k.tgt[2] + 1.05);
    // Glas: Deckel hebt sich auf „voll“
    const d = eo3(pr(t, W_VOLL - 0.05, 0.45)); const lid = c.jarS.userData.deckel; lid.position.y = 0.153 + 0.05 * d; lid.position.x = 0.03 * d; lid.rotation.z = -0.5 * d;
    // Schalen
    const drop = (C, pos, j, t0) => { const kk = pr(t, t0, 0.13); if (kk <= 0) { coinHide(C, j); return; } const p = pos[j]; coinSet(C, j, p[0], p[1] + 0.07 * (1 - kk) * (1 - kk), p[2], (1 - kk) * 0.6, p[3], 0); };
    for (let j = 0; j < 50; j++) drop(c.CA, c.posA, j, dropA(j));
    for (let j = 0; j < 51; j++) drop(c.CB, c.posB, j, dropB(j));
    let nA = 0; for (let j = 0; j < 50; j++) if (t >= dropA(j) + 0.13) nA++;
    let nB = 0; for (let j = 0; j < 51; j++) if (t >= dropB(j) + 0.13) nB++;
    c.zA.el.innerHTML = nA + ' MÜNZEN ' + (nA === 50 ? ICON.check : ''); c.zB.el.innerHTML = nB + ' MÜNZEN ' + (nB === 51 ? ICON.cross : '');
    // Gesetzblatt fällt
    const kb = pr(t, P(5) + 0.05, 0.55), eb = eo3(kb);
    c.blatt.visible = t > P(5) - 0.2 && t < P(6) + 1.0;
    c.blatt.position.set(DOC[0] + 0.12 * (1 - eb), 0.0008 + 0.14 * (1 - eb) * (1 - eb), DOC[2] - 0.05 * (1 - eb));
    c.blatt.rotation.set(0.35 * (1 - eb) * Math.cos(kb * 9), 0.08 + 0.6 * (1 - eb), 0.25 * (1 - eb) * Math.sin(kb * 7));
    // Münzen rollen in die Bank
    const tr0 = wt('Bundesbank') - 0.3;
    for (let i = 0; i < 12; i++) {
      const ph = (t - tr0) * 0.55 - (i / 12) * 1.6;
      if (t < tr0 || ph < 0 || t > P(7) + 0.8) { coinHide(c.CR, i); continue; }
      const u = ph % 1.6; if (u > 1) { coinHide(c.CR, i); continue; }
      const dd = c.CR.userData.d[i], r = dd / 2, z0 = BANK[2] + 0.36, z1 = BANK[2] + c.bank.userData.tuerZ + 0.004;
      const z = lerp(z0, z1, u), x = BANK[0] + (((i * 7) % 5) - 2) * 0.007, y = r + 0.016 * sstep(0.8, 0.9, u);
      _o.position.set(x, y, z); _o.rotation.set(-(z0 - z) / r, 0, Math.PI / 2, 'XYZ'); _o.scale.setScalar(dd); _o.updateMatrix(); c.CR.setMatrixAt(i, _o.matrix);
    }
    c.CR.instanceMatrix.needsUpdate = true;
    // Filiale: Stapel schrumpfen, Schein landet
    for (let j = 0; j < 30; j++) {
      const s = Math.floor(j / 10), lev = j % 10, tg = W_WE + 0.1 + (9 - lev) * 0.1 + s * 0.03;
      const kk = pr(t, tg, 0.12), p = c.posN[j];
      if (kk >= 1) { coinHide(c.CN, j); continue; }
      coinSet(c.CN, j, p[0], p[1] + 0.01 * kk, p[2], 0, p[3], 0, 1 - kk);
    }
    const kn = pr(t, W_SCH - 0.25, 0.6), en = eo3(kn);
    c.note.visible = kn > 0;
    c.note.position.set(NOTE[0] + 0.14 * (1 - en), 0.0004 + 0.08 * (1 - en) * (1 - en), NOTE[2] + 0.004 - 0.03 * (1 - en));
    c.note.rotation.set(0.3 * (1 - en) * Math.sin(kn * 8), 0.22 + 0.5 * (1 - en), 0.2 * (1 - en));
    // Stempel und Zählmaschine
    const kd = pr(t, W_Q - 0.12, 0.24), ku = pr(t, W_Q + 0.32, 0.4);
    c.stp.position.set(QU[0] + 0.006 + 0.03 * ku, 0.0016 + 0.075 * (1 - ei3(kd)) + 0.09 * eo3(ku), QU[2] + 0.026); c.stp.rotation.y = 0.27;
    c.qu.userData.abdruck.material.opacity = t >= W_Q + 0.12 ? 1 : 0;
    c.zm.userData.setZahl(t < W_Z ? 0 : 1480 * (1 - Math.exp(-(t - W_Z) * 0.9)) + 37 * (t - W_Z));
    S.setTon('marke', sstep(P(9) - 0.1, P(9) + 0.35, t));
    const ex = sstep(T_S, T_S + 0.2, t) * (1 - sstep(T_K2 - 0.16, T_K2, t));
    look.shoot(S.scene, k, { exposure: ex, t });
  }
  ov.update(t, inS ? 'S' : 'K', look.camera);
}

boot({ DUR, build, frame });
