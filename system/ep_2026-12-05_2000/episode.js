// E1-T2-A (Format A „Mitmach-Challenge“): „Hol deinen Führerschein raus – in Feld vier a läuft eine Frist.“ – STIL 3D, 05.12.2026 20:00
// PLAN (Absatz → Gegenstand, Bewegung, Wort):
//  1 Hook        Holztisch: Geldbörse, Führerschein steckt halb drin. „raus“: Karte gleitet heraus und kippt zur Kamera. Ring auf Feld 4a bei „Feld“.
//  2 Feld 4a     Kamera fährt an Feld 4a heran (gelb markiert), Etikett „AUSSTELLUNGSDATUM“. „Welches Jahr“: Block + Zeitleiste (stilles Testfenster 2,5 s).
//  3 2002–2004   Licht aus/an → Studio: rosa Karte (2003), Block „2002 – 2004“ / „BIS 19.01.2027“, Stempel „UMTAUSCHEN“.
//  4 2005–2007   zweite Karte (2006) gleitet davor, Block „2005 – 2007“ / „BIS 19.01.2028“, Etikett „+1 JAHR“.
//  5 Karte       neue Karte (ab 2013) kommt rechts, alte schiebt sich dahinter; „FAHRERLAUBNIS BLEIBT“, „NUR DIE KARTE“, „RUND 25 €“.
//  6 Frist       Verwarnungs-Zettel „10 €“ rutscht hinter die alte Karte, rotes Etikett.
//  7 Bitte       Studio im Marken-Blau, Block „SCHREIB DEIN JAHR IN DIE KOMMENTARE“.
//  8 Loop        zurück an den Tisch, Karte steckt wieder halb in der Geldbörse (gleiches Bild wie t = 0), Hook-Text wieder da.
import * as THREE from 'three';
import { boot } from '../stil3d/core/boot.js';
import { createLook } from '../stil3d/core/look.js';
import { cam, camAt, sine, smooth } from '../stil3d/core/kamera.js';
import { Overlay } from '../stil3d/core/overlay.js';
import { studio, anker, RoundedBoxGeometry } from '../stil3d/core/kit.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { canvasTex, clamp, lerp, pr, sstep, ei3, eio, back, mulberry32 } from '../stil3d/core/util.js';
import { fuehrerschein, geldboerse, zettel } from '../stil3d/objekte/fuehrerschein.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);
const P = (n) => absatz(n);
const T_S = P(3) - 0.06, T_K2 = P(8) - 0.06;
const W_DIR = wt('dir', 0, { end: true });            // Ende „dir?“ = Beginn Testfenster
const T_TEST0 = W_DIR + 0.05, T_TEST1 = P(3) - 0.1;

// ---------- Tisch-Szene
function tisch() {
  const rnd = mulberry32(7);
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x07080a);
  const holz = canvasTex(2048, 1024, (c, W, H) => {
    c.fillStyle = '#6b4a30'; c.fillRect(0, 0, W, H);
    for (let k = 0; k < 420; k++) { const y = rnd() * H; c.strokeStyle = `rgba(${rnd() < 0.5 ? '30,18,8' : '200,150,100'},${0.05 + rnd() * 0.08})`; c.lineWidth = 1 + rnd() * 3; c.beginPath(); c.moveTo(0, y); c.bezierCurveTo(W * 0.3, y + (rnd() - 0.5) * 30, W * 0.7, y + (rnd() - 0.5) * 30, W, y + (rnd() - 0.5) * 20); c.stroke(); }
    for (let k = 0; k < 4; k++) { c.fillStyle = 'rgba(20,10,4,0.55)'; c.fillRect(0, (k + 1) * H / 5, W, 3); }
  }, { repeat: [1.5, 1.5] });
  const platte = new THREE.Mesh(new RoundedBoxGeometry(1.6, 0.03, 1.0, 3, 0.004), new THREE.MeshStandardMaterial({ map: holz, roughness: 0.5 }));
  platte.position.set(0, -0.015, -0.1); platte.receiveShadow = true; scene.add(platte);
  const wand = new THREE.Mesh(new THREE.PlaneGeometry(3, 1.6), new THREE.MeshStandardMaterial({ color: 0x3a4250, roughness: 0.95 }));
  wand.position.set(0, 0.5, -0.6); wand.receiveShadow = true; scene.add(wand);
  const key = new THREE.SpotLight(0xffe7cc, 2.6, 0, 0.5, 0.8, 2);
  key.position.set(-0.55, 0.75, 0.45); key.target.position.set(0, 0, -0.04); scene.add(key, key.target);
  key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.camera.near = 0.3; key.shadow.camera.far = 2.5; key.shadow.bias = -0.0001; key.shadow.normalBias = 0.0012; key.shadow.radius = 5;
  const rim = new THREE.DirectionalLight(0x9cc3ff, 1.2); rim.position.set(0.8, 0.5, -0.7); rim.target.position.set(0, 0, -0.05); scene.add(rim, rim.target);
  scene.add(new THREE.HemisphereLight(0xb6c3d4, 0x2a2018, 0.3));
  return { scene };
}

// Karte am Tisch: Zustand nur aus t (Schleife: ab T_K2 wieder Startzustand)
const KS_OUT0 = 0.04, KS_OUT1 = 0.105;          // wie weit die Karte (lokal y) aus der Börse ragt
const LIFT = { pos: [0, 0.052, -0.07], rx: -0.5 };
function karteTisch(t) {
  const loop = t >= T_K2;
  const k1 = loop ? 0 : eio(pr(t, wt('raus') - 0.05, 0.5));
  const k2 = loop ? 0 : eio(pr(t, wt('raus') + 0.2, 0.7));
  const yLoc = lerp(KS_OUT0, KS_OUT1, k1);
  const p0 = [0, 0.0088, -yLoc];                  // in der Börse (Börse liegt, Öffnung nach hinten)
  return { pos: p0.map((v, i) => lerp(v, LIFT.pos[i], k2)), rx: lerp(-Math.PI / 2, LIFT.rx, k2) };
}

const C_LIFT = [0, 0.052, -0.07];
const C_4A = [-0.006, 0.049, -0.0685];
const KK = [
  { t: 0, ...cam([0, 0.012, -0.035], [0, 0.95, 1], 0.62, 22) },
  { t: wt('raus') - 0.05, ...cam([0, 0.012, -0.035], [0, 0.95, 1], 0.6, 22), e: sine },
  { t: wt('raus') + 0.95, ...cam(C_LIFT, [0, 0.5, 1], 0.6, 21), e: smooth },
  { t: P(2) - 0.05, ...cam(C_LIFT, [0, 0.5, 1], 0.57, 21), e: sine },
  { t: P(2) + 0.9, ...cam(C_4A, [0.05, 0.5, 1], 0.42, 20), e: smooth },      // Feld 4a groß
  { t: T_TEST0, ...cam(C_4A, [0.05, 0.5, 1], 0.39, 20), e: sine },
  { t: T_S, ...cam(C_4A, [0.05, 0.5, 1], 0.37, 20), e: sine },
  { t: T_K2, ...cam([0, 0.012, -0.035], [0, 0.95, 1], 0.68, 22) },
  { t: DUR, ...cam([0, 0.012, -0.035], [0, 0.95, 1], 0.62, 22), e: sine },
];

// ---------- Studio
const KST = [
  { t: T_S, ...cam([0, 0.012, 0], [0.12, 0.08, 1], 0.66, 20) },
  { t: P(4) - 0.05, ...cam([0, 0.012, 0], [0.12, 0.08, 1], 0.6, 20), e: sine },
  { t: P(5) - 0.05, ...cam([0.005, 0.012, 0.02], [0.08, 0.08, 1], 0.6, 20), e: sine },
  { t: P(5) + 0.8, ...cam([0.036, 0.008, 0.0], [-0.1, 0.06, 1], 0.7, 20), e: smooth },
  { t: P(7) - 0.05, ...cam([0.036, 0.008, 0.0], [-0.1, 0.06, 1], 0.67, 20), e: sine },
  { t: T_K2, ...cam([0.036, 0.008, 0.0], [-0.1, 0.06, 1], 0.65, 20), e: sine },
];

const SOUNDS = [];
const snd = (t, k, g) => SOUNDS.push([+t.toFixed(3), k, g]);

async function build(lap) {
  const look = createLook({ fps: 60 });
  const K = tisch(); look.prepare(K.scene, 0.25);
  const boerse = geldboerse(); boerse.rotation.x = -Math.PI / 2; boerse.position.set(0, 0.01, 0); K.scene.add(boerse);
  const kT = fuehrerschein({ stil: 'alt', datum4a: 'TT.MM.JJJJ', hl4a: true }); K.scene.add(kT);
  lap('Tisch');
  const S = studio({ ziel: [0.02, 0, 0], abstand: 0.3 }); look.prepare(S.scene, 0.3);
  S.lights.key.position.set(-0.5, 0.55, 0.9); S.lights.key.intensity = 2.4;
  const kA = fuehrerschein({ stil: 'alt', datum4a: '14.05.2003', hl4a: true }); S.scene.add(kA);
  const kB = fuehrerschein({ stil: 'alt', datum4a: '09.11.2006', vorname: 'MAX', hl4a: true }); S.scene.add(kB);
  const kN = fuehrerschein({ stil: 'neu', datum4a: '05.12.2026', datum4b: '04.12.2041' }); S.scene.add(kN);
  const z = zettel({ betrag: '10 €' }); z.scale.setScalar(0.75); S.scene.add(z);
  lap('Studio');

  const ov = new Overlay(DATA, { chip: 'Test' });
  const hook = '<div>FELD <span class="y">4a</span>?</div>';
  ov.block({ html: hook, top: 330, tIn: -1, tOut: P(2) - 0.2, scene: 'K', blur: 0 });
  ov.block({ html: hook, top: 330, tIn: T_K2 + 0.15, scene: 'K' });
  ov.ring({ anchor: kT.userData.a4a, tIn: wt('Feld') - 0.03, tOut: P(2) - 0.15, r0: 110, r1: 84, scene: 'K' });
  ov.tag({ html: '4a = AUSSTELLUNGSDATUM', cls: 'yel', anchor: kT.userData.a4aLabel, off: [40, -230], tIn: wt('Ausstellungsdatum') - 0.04, tOut: T_S - 0.1, scene: 'K' });
  const test = ov.block({ html: '<div>WELCHES <span class="y">JAHR?</span></div><div style="margin-top:22px"><span class="bar"><i></i></span></div>', cls: 'hl s', top: 340, tIn: wt('Welches') - 0.04, tOut: T_S - 0.12, scene: 'K' });
  ov.block({ html: '<span class="y">2002 – 2004</span>', cls: 'hl s', top: 340, tIn: wt('Zwischen') - 0.03, tOut: P(4) - 0.1, scene: 'S' });
  ov.block({ html: 'BIS 19.01.2027', cls: 'hl xs', top: 456, tIn: wt('19') - 0.04, tOut: P(4) - 0.1, scene: 'S' });
  ov.stamp({ text: 'UMTAUSCHEN', kind: 'gelb', top: 1040, rot: -6, tIn: wt('umtauschen') - 0.02, tOut: P(4) - 0.1, scene: 'S' }).el.style.fontSize = '80px';
  ov.block({ html: '<span class="y">2005 – 2007</span>', cls: 'hl s', top: 340, tIn: wt('2005') - 0.03, tOut: P(5) - 0.1, scene: 'S' });
  ov.block({ html: 'BIS 19.01.2028', cls: 'hl xs', top: 456, tIn: wt('2007') + 0.15, tOut: P(5) - 0.1, scene: 'S' });
  ov.tag({ html: '+1 JAHR', cls: 'yel', anchor: kB.userData.oben, off: [150, -90], tIn: wt('länger') - 0.04, tOut: P(5) - 0.1, scene: 'S' });
  ov.block({ html: 'FAHRERLAUBNIS <span class="y">BLEIBT</span>', cls: 'hl xs', top: 350, tIn: wt('Fahrerlaubnis') - 0.03, tOut: wt('Getauscht') - 0.08, scene: 'S' });
  ov.block({ html: 'NUR DIE <span class="y">KARTE</span>', cls: 'hl s', top: 340, tIn: wt('Getauscht') - 0.03, tOut: P(6) - 0.1, scene: 'S' });
  ov.tag({ html: 'RUND 25 €', cls: 'yel', anchor: kN.userData.oben, off: [40, -110], tIn: wt('25') - 0.04, tOut: P(6) - 0.1, scene: 'S' });
  ov.block({ html: 'FRIST <span class="r">VERPASST?</span>', cls: 'hl s', top: 340, tIn: wt('Wer') - 0.03, tOut: P(7) - 0.1, scene: 'S' });
  ov.tag({ html: '10 € VERWARNUNGSGELD', cls: 'red', anchor: anker(z, 0, 0.02, 0.001), off: [120, -40], tIn: wt('10') - 0.04, tOut: P(7) - 0.1, scene: 'S' });
  ov.block({ html: '<div>SCHREIB DEIN</div><div><span class="y">JAHR</span> IN DIE</div><div>KOMMENTARE</div>', cls: 'hl s', top: 330, tIn: wt('Schreib') - 0.03, tOut: T_K2 - 0.1, scene: 'S' });

  for (const b of ov.blocks) if (b.tIn > 0.2) snd(b.tIn, 'pop', 0.6);
  for (const d of ov.tags) snd(d.tIn, 'pop', 0.65);
  for (const r of ov.rings) snd(r.tIn, 'pop', 0.6);
  for (const s of ov.stamps) snd(s.tIn + 0.05, 'thud', 0.9);
  snd(wt('raus') - 0.05, 'swipe', 0.7);
  for (let k = 0; k < 3; k++) snd(T_TEST0 + 0.1 + k * 0.8, 'tick', 0.55);
  snd(T_TEST1 - 0.05, 'ding', 0.6);
  snd(T_S + 0.04, 'whoosh', 0.8); snd(T_K2 + 0.04, 'whoosh', 0.8);
  snd(wt('2005') - 0.05, 'whoosh', 0.5); snd(wt('Getauscht'), 'whoosh', 0.5); snd(wt('Wer'), 'swipe', 0.6);
  SOUNDS.sort((a, b) => a[0] - b[0]);

  await look.compile([K.scene, S.scene]);
  return { look, K, S, kT, kA, kB, kN, z, ov, test, sounds: SOUNDS };
}

function frame(t, c) {
  const { look, K, S, kT, kA, kB, kN, z, ov } = c;
  const inS = t >= T_S && t < T_K2;
  if (!inS) {
    const st = karteTisch(t); kT.position.set(...st.pos); kT.rotation.set(st.rx, 0, 0);
    const ex = t < T_S ? 1 - sstep(T_S - 0.16, T_S, t) : sstep(T_K2, T_K2 + 0.2, t);
    look.shoot(K.scene, camAt(KK, t), { exposure: 0.1 + 0.9 * ex, t });
  } else {
    // Karte A (2003): Mitte → bei „2005“ nach links hinten → bei „Getauscht“ hinter die neue Karte
    const a1 = eio(pr(t, wt('2005') - 0.05, 0.55)), a2 = eio(pr(t, wt('Getauscht') - 0.05, 0.7));
    kA.position.set(lerp(lerp(0, -0.075, a1), 0.022, a2), lerp(lerp(0, 0.012, a1), 0.008, a2), lerp(lerp(0, -0.05, a1), -0.03, a2));
    kA.rotation.set(-0.06, lerp(lerp(-0.22, 0.25, a1), -0.12, a2), lerp(0, 0.05, a1));
    // Karte B (2006): kommt bei „2005“ von rechts, geht bei „Deine“ nach unten weg
    const b1 = eio(pr(t, wt('2005') - 0.05, 0.6)), b2 = ei3(pr(t, P(5) - 0.05, 0.45));
    kB.visible = b1 > 0.001 && b2 < 0.999;
    kB.position.set(lerp(0.2, 0.012, b1), 0.004 - 0.16 * b2, 0.02);
    kB.rotation.set(-0.06, lerp(-0.6, -0.18, b1), 0);
    // neue Karte: kommt bei „Deine“ von rechts
    const n1 = eio(pr(t, P(5) - 0.05, 0.7));
    kN.visible = n1 > 0.001;
    kN.position.set(lerp(0.2, 0.05, n1), -0.004, 0.01);
    kN.rotation.set(-0.05, lerp(-0.7, -0.1, n1), lerp(0.1, -0.03, n1));
    // Zettel: rutscht bei „Wer“ von oben hinter Karte A
    const z1 = back(pr(t, wt('Wer') - 0.02, 0.5), 1.2);
    z.visible = t > wt('Wer') - 0.05;
    z.position.set(-0.012, lerp(0.2, 0.036, clamp(z1, 0, 1.1)), -0.05);
    z.rotation.set(-0.05, -0.1, 0.16);
    S.setTon('marke', sstep(P(7) - 0.1, P(7) + 0.35, t));
    const ex = sstep(T_S, T_S + 0.2, t) * (1 - sstep(T_K2 - 0.16, T_K2, t));
    look.shoot(S.scene, camAt(KST, t), { exposure: 0.1 + 0.9 * ex, t });
  }
  // Zeitleiste des Testfensters
  const k = pr(t, T_TEST0, T_TEST1 - T_TEST0);
  c.test.el.querySelector('.bar i').style.transform = `scaleX(${(1 - k).toFixed(4)})`;
  ov.update(t, inS ? 'S' : 'K', look.camera);
}

boot({ DUR, build, frame });
