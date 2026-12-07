// E1-T4-A (Format A „Mitmach-Challenge“): „Nimm eine Packung aus dem Kühlschrank: Darfst du das noch essen?“ – STIL 3D, 07.12.2026 11:30
// PLAN (Absatz → Gegenstand, Bewegung, Wort):
//  1 Hook        Offener Kühlschrank bei Nacht (Licht innen): Joghurt, Hackfleisch, Milch, Butter, Fisch oben, Salat im Gemüsefach.
//                „Packung“: Joghurt rutscht vor und hebt sich zur Kamera, Deckel kippt zu uns. Hook-Text „NOCH ESSBAR?“.
//  2 Such/Lies   Kamera fährt an den Deckel; Ring auf das Datum bei „Datum“. „Lies“: Block „WELCHE WÖRTER STEHEN DAVOR?“ + Zeitleiste
//                (stilles Testfenster 2,5 s, Ticks).
//  3 MHD         Licht aus/an → Studio: Joghurt freigestellt, Block „MINDESTENS HALTBAR BIS“, grünes Etikett „KEIN WEGWERFDATUM“ auf „kein“.
//  4 Danach      Deckel klappt auf „anschauen“ auf, Blöcke ANSCHAUEN / RIECHEN / PROBIEREN je auf ihrem Wort.
//  5 Verbrauch   Joghurt rückt nach links, Hackfleisch-Schale gleitet rein; Block „ZU VERBRAUCHEN BIS“, rotes Etikett „ECHTE GRENZE“.
//  6 Verordnung  nah ans Hack-Etikett, Block „EU-VERORDNUNG ARTIKEL 24“, Stempel „NICHT SICHER“ auf „nicht“.
//  7 Typisch     Draufsicht: Hackfleisch, Fischfilet, Salatbeutel reihen sich auf, Etikett je auf dem Wort.
//  8 Bitte       Studio im Marken-Blau: Joghurt „PRÜFEN“ und Hackfleisch „WEG“ nebeneinander, Block Kommentar-Frage.
//  9 Loop        zurück in den Kühlschrank, gleiches Bild wie t = 0 (Joghurt steht wieder im Fach), Hook-Text wieder da.
import * as THREE from 'three';
import { boot } from '../stil3d/core/boot.js';
import { createLook } from '../stil3d/core/look.js';
import { cam, camAt, sine, smooth } from '../stil3d/core/kamera.js';
import { Overlay, ICON } from '../stil3d/core/overlay.js';
import { studio, anker, M, RoundedBoxGeometry } from '../stil3d/core/kit.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { lerp, pr, sstep, ei3, eio } from '../stil3d/core/util.js';
import { joghurt, hackschale } from '../stil3d/objekte/lebensmittel.js';
import { kuehlschrank, fischschale, salatbeutel, milchkarton, butter, FACH } from '../stil3d/objekte/kuehlschrank.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);
const P = (n) => absatz(n);
const T_S = P(3) - 0.06, T_K2 = P(9) - 0.06;
const T_TEST0 = wt('davor', 0, { end: true }) + 0.05, T_TEST1 = P(3) - 0.1;
const W_PACK = wt('Packung');

// ---------- Kühlschrank: Joghurt wird genommen (Zustand nur aus t; ab T_K2 wieder Startzustand)
const J0 = [-0.07, FACH.mitte, -0.06], J1 = [-0.02, 0.085, 0.15], JRX = 0.95;
function jogState(t) {
  const k = t >= T_K2 ? 0 : eio(pr(t, W_PACK - 0.05, 0.95));
  return { pos: [lerp(J0[0], J1[0], k), lerp(J0[1], J1[1], k) + 0.035 * Math.sin(Math.PI * k), lerp(J0[2], J1[2], k)], rx: JRX * k, ry: lerp(0.3, 0.0, k) };
}
const LID1 = [J1[0], J1[1] + 0.071 * Math.cos(JRX), J1[2] + 0.071 * Math.sin(JRX)];
const LDIR = [0.02, Math.cos(JRX), Math.sin(JRX)];
const START = cam([0.01, 0.045, -0.1], [0, 0.08, 1], 1.08, 22);
const KK = [
  { t: 0, ...START },
  { t: W_PACK, ...cam([0.01, 0.045, -0.1], [0, 0.08, 1], 1.03, 22), e: sine },
  { t: P(2) + 0.5, ...cam(LID1, LDIR, 0.66, 20), e: smooth },
  { t: T_TEST0, ...cam(LID1, LDIR, 0.6, 20), e: sine },
  { t: T_S, ...cam(LID1, LDIR, 0.57, 20), e: sine },
  { t: T_K2, ...cam([0.01, 0.045, -0.1], [0, 0.08, 1], 1.16, 22) },
  { t: DUR, ...START, e: sine },
];

// ---------- Studio
const HACK_IN = [0.06, 0, -0.12];
const ROW = { hack: [0, 0, 0.14], fisch: [0, 0, -0.05], salat: [0, 0, -0.27] };
const LAB = [HACK_IN[0] + 0.035, 0.048, HACK_IN[2] + 0.01];
const KS = [
  { t: T_S, ...cam([0, 0.025, 0], [0.3, 0.42, 1], 0.78, 20) },
  { t: P(4) - 0.05, ...cam([0, 0.025, 0], [0.12, 0.42, 1], 0.72, 20), e: sine },
  { t: P(4) + 0.7, ...cam([0, 0.07, 0], [-0.2, 0.75, 1], 0.8, 20), e: smooth },
  { t: P(5) - 0.05, ...cam([0, 0.07, 0], [-0.25, 0.75, 1], 0.76, 20), e: sine },
  { t: P(5) + 0.75, ...cam([0.01, 0.03, -0.035], [0.1, 0.6, 1], 1.4, 20), e: smooth },
  { t: P(6) - 0.05, ...cam([0.01, 0.03, -0.035], [0.14, 0.6, 1], 1.34, 20), e: sine },
  { t: P(6) + 0.7, ...cam(LAB, [0.08, 1.1, 1], 0.64, 20), e: smooth },
  { t: P(7) - 0.05, ...cam(LAB, [0.08, 1.1, 1], 0.6, 20), e: sine },
  { t: P(7) + 0.8, ...cam([0, 0.03, -0.07], [0, 1.15, 1], 1.8, 22), e: smooth },
  { t: P(8) - 0.05, ...cam([0, 0.03, -0.07], [0, 1.15, 1], 1.72, 22), e: sine },
  { t: P(8) + 0.7, ...cam([0.01, 0.03, -0.015], [0.08, 0.6, 1], 1.34, 20), e: smooth },
  { t: T_K2, ...cam([0.01, 0.03, -0.015], [0.08, 0.6, 1], 1.28, 20), e: sine },
];
const mv = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));

const SOUNDS = [];
const snd = (t, k, g) => SOUNDS.push([+t.toFixed(3), k, g]);

async function build(lap) {
  const look = createLook({ fps: 60 });
  // Kühlschrank
  const K = kuehlschrank(); look.prepare(K.scene, 0.16);
  const jogK = joghurt({ datum: '12.12.' }); K.scene.add(jogK);
  const jog2 = joghurt({ datum: '15.12.', akzent: '#d6853d', sorte: 'VANILLE' }); jog2.position.set(-0.11, FACH.mitte, -0.25); jog2.rotation.y = -0.4; K.scene.add(jog2);
  const hackK = hackschale({ datum: '08.12.' }); hackK.position.set(0.1, FACH.mitte, -0.1); hackK.rotation.y = -0.2; K.scene.add(hackK);
  const milch = milchkarton(); milch.position.set(0.025, FACH.mitte, -0.36); milch.rotation.y = 0.25; K.scene.add(milch);
  const bt = butter(); bt.position.set(0.17, FACH.mitte, -0.3); bt.rotation.y = -0.15; K.scene.add(bt);
  const fK = fischschale(); fK.position.set(0.08, FACH.oben, -0.16); fK.rotation.y = 0.15; K.scene.add(fK);
  for (let i = 0; i < 3; i++) { const j = joghurt({ datum: '20.12.', akzent: i === 1 ? '#3d7fd6' : '#5aa04a', sorte: i === 1 ? 'NATUR' : 'KRÄUTER' }); j.position.set(-0.17 + i * 0.085, FACH.oben, -0.24 + (i % 2) * 0.03); j.rotation.y = 0.4 * i; K.scene.add(j); }
  lap('Kühlschrank');
  // Studio
  const S = studio({ ziel: [0, 0.03, 0], abstand: 0.45 }); look.prepare(S.scene, 0.3);
  S.lights.key.position.set(-0.6, 0.85, 1.0); S.lights.key.intensity = 3.2; S.lights.key.angle = 0.6; S.lights.key.shadow.camera.far = 4;
  const tisch = new THREE.Mesh(new RoundedBoxGeometry(2.6, 0.03, 1.4, 3, 0.006), new THREE.MeshStandardMaterial({ color: 0x2e3238, roughness: 0.55 }));
  tisch.position.set(0, -0.015, -0.1); tisch.receiveShadow = true; S.scene.add(tisch);
  const jog = joghurt({ datum: '12.12.' }); S.scene.add(jog);
  // Deckel an der Hinterkante drehbar machen (Kind 2 = Deckel)
  const lid = jog.children[2]; const piv = new THREE.Group(); piv.position.set(0, 0.0712, 0.0398); jog.add(piv); piv.add(lid); lid.position.set(0, 0, -0.0398);
  const unter = new THREE.Mesh(new THREE.CircleGeometry(0.0398, 96), M.metall(0xc9ccd1, { roughness: 0.45 })); unter.rotation.y = Math.PI; unter.position.z = -0.0004; lid.add(unter);
  const hack = hackschale({ datum: '08.12.' }); S.scene.add(hack);
  const fisch = fischschale({ datum: '08.12.' }); S.scene.add(fisch);
  const salat = salatbeutel({ datum: '09.12.' }); S.scene.add(salat);
  lap('Studio');

  // ---------- Overlay
  const ov = new Overlay(DATA, { chip: 'Test' });
  const hook = '<div>NOCH <span class="y">ESSBAR?</span></div>';
  ov.block({ html: hook, top: 330, tIn: -1, tOut: P(2) - 0.2, scene: 'K', blur: 0 });
  ov.block({ html: hook, top: 330, tIn: T_K2 + 0.15, scene: 'K' });
  ov.tag({ html: 'DATUM', cls: 'yel', anchor: anker(jogK, 0.026, 0.0716, 0.011), off: [190, 170], tIn: wt('Datum') - 0.03, tOut: wt('Lies') - 0.06, scene: 'K' });
  const test = ov.block({ html: '<div>WELCHE WÖRTER</div><div>STEHEN <span class="y">DAVOR?</span></div><div style="margin-top:24px"><span class="bar"><i></i></span></div>', cls: 'hl s', top: 330, tIn: wt('Lies') - 0.04, tOut: T_S - 0.12, scene: 'K' });
  // Studio
  ov.block({ html: '<div>MINDESTENS</div><div><span class="y">HALTBAR BIS</span></div>', cls: 'hl s', top: 340, tIn: wt('mindestens') - 0.03, tOut: P(4) - 0.1, scene: 'S' });
  ov.tag({ html: 'KEIN WEGWERFDATUM' + ICON.check, cls: 'grn', anchor: anker(jog, 0, 0.05, 0.035), off: [0, 170], tIn: wt('kein') - 0.04, tOut: P(4) - 0.1, scene: 'S' });
  ov.block({ html: 'ANSCHAUEN <span class="y">' + ICON.check + '</span>', cls: 'hl xs', top: 340, tIn: wt('anschauen') - 0.04, tOut: P(5) - 0.1, scene: 'S' });
  ov.block({ html: 'RIECHEN <span class="y">' + ICON.check + '</span>', cls: 'hl xs', top: 430, tIn: wt('riechen') - 0.04, tOut: P(5) - 0.1, scene: 'S' });
  ov.block({ html: 'PROBIEREN <span class="y">' + ICON.check + '</span>', cls: 'hl xs', top: 520, tIn: wt('probieren') - 0.04, tOut: P(5) - 0.1, scene: 'S' });
  ov.block({ html: '<div><span class="r">ZU VERBRAUCHEN</span></div><div><span class="r">BIS</span></div>', cls: 'hl xs', top: 340, tIn: wt('zu') - 0.03, tOut: P(6) - 0.1, scene: 'S' });
  ov.tag({ html: 'MHD', anchor: anker(jog, 0, 0.073, 0), off: [-60, -150], tIn: P(5) + 0.4, tOut: P(6) - 0.1, scene: 'S' });
  ov.tag({ html: 'ECHTE GRENZE' + ICON.cross, cls: 'red', anchor: anker(hack, 0.0, 0.045, 0.05), off: [40, 260], tIn: wt('echte') - 0.04, tOut: P(6) - 0.1, scene: 'S' });
  ov.block({ html: '<div>EU-VERORDNUNG</div><div><span class="y">ARTIKEL 24</span></div>', cls: 'hl xs', top: 340, tIn: wt('EU') - 0.05, tOut: P(7) - 0.4, scene: 'S' });
  ov.stamp({ text: 'NICHT SICHER', kind: 'rot', top: 570, rot: -6, tIn: wt('nicht') - 0.02, tOut: P(7) - 0.1, scene: 'S' }).el.style.fontSize = '84px';
  ov.block({ html: '<span class="r">TYPISCH:</span>', cls: 'hl s', top: 340, tIn: wt('Typisch') - 0.03, tOut: P(8) - 0.1, scene: 'S' });
  ov.tag({ html: 'HACKFLEISCH', cls: 'red', anchor: anker(hack, 0.07, 0.04, 0.0), off: [200, -250], tIn: wt('Hackfleisch') - 0.04, tOut: wt('vorgeschnittener') - 0.06, scene: 'S' });
  ov.tag({ html: 'FRISCHER FISCH', cls: 'red', anchor: anker(fisch, 0.06, 0.035, 0.0), off: [200, 10], tIn: wt('frischer') - 0.04, tOut: P(8) - 0.1, scene: 'S' });
  ov.tag({ html: 'SALAT, GESCHNITTEN', cls: 'red', anchor: anker(salat, 0.06, 0.04, -0.02), off: [170, 60], tIn: wt('vorgeschnittener') - 0.04, tOut: P(8) - 0.1, scene: 'S' });
  ov.block({ html: '<div>KOMMENTAR:</div><div>WAS STAND AUF</div><div>DEINER <span class="y">PACKUNG?</span></div>', cls: 'hl xs', top: 330, tIn: wt('Schreib') - 0.03, tOut: T_K2 - 0.1, scene: 'S' });
  ov.tag({ html: 'PRÜFEN' + ICON.check, cls: 'grn', anchor: anker(jog, 0, 0.072, 0), off: [-60, -150], tIn: wt('Kommentare') - 0.04, tOut: T_K2 - 0.1, scene: 'S' });
  ov.tag({ html: 'WEG' + ICON.cross, cls: 'red', anchor: anker(hack, 0.02, 0.04, 0.05), off: [90, 250], tIn: wt('was') - 0.04, tOut: T_K2 - 0.1, scene: 'S' });

  for (const b of ov.blocks) if (b.tIn > 0.2) snd(b.tIn, 'pop', 0.6);
  for (const d of ov.tags) snd(d.tIn, 'pop', 0.65);
  for (const r of ov.rings) snd(r.tIn, 'pop', 0.6);
  for (const s of ov.stamps) snd(s.tIn + 0.05, 'thud', 0.9);
  snd(W_PACK - 0.05, 'swipe', 0.7);
  for (let k = 0; k < 3; k++) snd(T_TEST0 + 0.1 + k * 0.8, 'tick', 0.55);
  snd(T_TEST1 - 0.05, 'ding', 0.6);
  snd(T_S + 0.04, 'whoosh', 0.8); snd(T_K2 + 0.04, 'whoosh', 0.8);
  snd(P(5) - 0.05, 'whoosh', 0.5); snd(P(7) - 0.05, 'whoosh', 0.5); snd(wt('anschauen') - 0.1, 'swipe', 0.5);
  SOUNDS.sort((a, b) => a[0] - b[0]);

  await look.compile([K.scene, S.scene]);
  return { look, K, S, jogK, jog, piv, hack, fisch, salat, ov, test, sounds: SOUNDS };
}

function frame(t, c) {
  const { look, K, S, jogK, jog, piv, hack, fisch, salat, ov } = c;
  const inS = t >= T_S && t < T_K2;
  if (!inS) {
    const st = jogState(t); jogK.position.set(...st.pos); jogK.rotation.set(st.rx, st.ry, 0);
    const ex = t < T_S ? 1 - sstep(T_S - 0.16, T_S, t) : sstep(T_K2, T_K2 + 0.2, t);
    look.shoot(K.scene, camAt(KK, t), { exposure: 0.1 + 0.9 * ex, t });
  } else {
    // Joghurt: Mitte → links (P5) → raus (P7) → zurück links vorn (P8)
    const j1 = eio(pr(t, P(5) - 0.05, 0.6)), j2 = eio(pr(t, P(7) - 0.05, 0.6)), j3 = eio(pr(t, P(8) - 0.05, 0.65));
    let p = mv([0, 0, 0], [-0.04, 0, 0.05], j1); p = mv(p, [-0.5, 0, 0.0], j2); p = mv(p, [-0.03, 0, 0.07], j3);
    jog.position.set(...p); jog.rotation.set(0, 0.35 - 0.2 * j1, 0); jog.visible = !(j2 > 0.98 && j3 < 0.02);
    // Deckel: klappt auf „anschauen“ auf, vor P5 wieder zu
    const lo = eio(pr(t, wt('anschauen') - 0.12, 0.5)) * (1 - eio(pr(t, P(5) - 0.45, 0.4)));
    piv.rotation.x = 0.95 * lo;
    // Hackfleisch: rein (P5) → vorn in die Reihe (P7) → rechts neben den Joghurt (P8)
    const h1 = eio(pr(t, P(5) - 0.05, 0.65)), h2 = eio(pr(t, P(7) - 0.05, 0.7)), h3 = eio(pr(t, P(8) - 0.05, 0.65));
    let q = mv([0.5, 0, 0.0], HACK_IN, h1); q = mv(q, ROW.hack, h2); q = mv(q, [0.05, 0, -0.1], h3);
    hack.position.set(...q); hack.rotation.set(0, -0.12 * (1 - h2) - 0.2 * h3, 0); hack.visible = h1 > 0.001;
    // Fisch und Salat: kommen in P7 von rechts, gehen in P8 nach rechts
    const f1 = eio(pr(t, P(7) + 0.1, 0.7)), s1 = eio(pr(t, P(7) + 0.3, 0.7)), out = ei3(pr(t, P(8) - 0.05, 0.5));
    fisch.position.set(lerp(0.55, 0, f1) + 0.6 * out, 0, ROW.fisch[2]); fisch.rotation.y = 0.1 * (1 - f1); fisch.visible = f1 > 0.001 && out < 0.999;
    salat.position.set(lerp(0.6, 0, s1) + 0.6 * out, 0, ROW.salat[2]); salat.rotation.y = -0.08 * (1 - s1); salat.visible = s1 > 0.001 && out < 0.999;
    S.setTon('marke', sstep(P(8) - 0.1, P(8) + 0.35, t));
    const ex = sstep(T_S, T_S + 0.2, t) * (1 - sstep(T_K2 - 0.16, T_K2, t));
    look.shoot(S.scene, camAt(KS, t), { exposure: 0.1 + 0.9 * ex, t });
  }
  const k = pr(t, T_TEST0, T_TEST1 - T_TEST0);
  c.test.el.querySelector('.bar i').style.transform = `scaleX(${(1 - k).toFixed(4)})`;
  ov.update(t, inS ? 'S' : 'K', look.camera);
}

boot({ DUR, build, frame });
