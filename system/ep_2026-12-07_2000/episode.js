// E1-T1-C (Format C „Alltagsentscheidung“): „Nachzahlung im Januar? Zahl nicht, bevor du ein Datum prüfst.“ – STIL 3D, 07.12.2026 20:00
// PLAN (Absatz → Gegenstand, Bewegung, Wort):
//  1 Hook        Küchentisch: Betriebskosten-Abrechnung 2025 (Nachzahlung), Handy mit Überweisungs-Maske, Umschlag dahinter.
//                Ring gelb auf den Betrag, rotes Kreuz auf den Überweisen-Knopf bei „Zahl nicht“, Ring auf den Umschlag bei „Datum“.
//  2 Lage        Kamera fährt auf die Abrechnung: Block „ABRECHNUNG 2025“, Ring um den Betrag bei „Geld“.
//  3 Eingang     Kamera zum Umschlag, Handstempel kommt bei „angekommen“ runter → Abdruck „EINGANG“, Etikett „EINGANGSDATUM“.
//  4 Fall 1      Licht aus/an → Studio „Weiche“: Tischkalender „31 DEZEMBER 2026“, grüner Weg links / roter Weg rechts.
//                „Fall eins“: Abrechnung gleitet links ein, grüner Weg leuchtet, Block FALL 1 / KAM BIS 31.12.2026, Lupe bei „prüfst“.
//  5 12 Monate   Anzeige EINWÄNDE zählt 1 → 12 bei „zwölf“, Zeile „MONATE AB ZUGANG“.
//  6 Fall 2      Kalender blättert bei „nach“ auf „1 JANUAR 2027“, Abrechnung gleitet rechts ein (roter Weg), Etikett „NACHFORDERUNG“,
//                bei „Regel“ rotes Etikett „IN DER REGEL AUSGESCHLOSSEN“ + rotes Kreuz über dem Betrag.
//  7 Hinweis     Abblende → Notizblatt + Kugelschreiber: „ERST PRÜFEN“, Stift schreibt ab „Weis“, Etikett „§ 556 ABS. 3 BGB“ bei „Frist“.
//  8 Kalenderjahr Abblende → Monatstafel: JAN … DEZ ploppen nacheinander, Blöcke ABRECHNUNGSJAHR / = KALENDERJAHR, Etikett „01.01.–31.12.“.
//  9 Bitte       Abblende → Weiche weit, Studio im Marken-Blau, Lesezeichen fällt zwischen die zwei Wege, Block „SPEICHER DIR DAS“.
// 10 Loop        zurück an den Küchentisch, gleiches Bild wie bei t = 0, Hook-Text wieder da.
import * as THREE from 'three';
import { boot } from '../stil3d/core/boot.js';
import { createLook } from '../stil3d/core/look.js';
import { cam, camAt, sine, smooth } from '../stil3d/core/kamera.js';
import { Overlay, ICON } from '../stil3d/core/overlay.js';
import { studio, anker, RoundedBoxGeometry } from '../stil3d/core/kit.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { canvasTex, clamp, lerp, pr, sstep, ei3, eio, back, mulberry32 } from '../stil3d/core/util.js';
import { stempel } from '../stil3d/objekte/bank.js';
import { abrechnung, umschlag, handy, tischkalender, lupe, stift, notiz, monatstafel, lesezeichen } from '../stil3d/objekte/post.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);
const P = (n) => absatz(n);
const T_S = P(4) - 0.06, T_K2 = P(10) - 0.06;
const W_FALL1 = wt('Fall'), W_FALL2 = wt('Fall', 1), W_NACH = wt('nach', 0, { ab: P(6) });
const T_N = P(7) - 0.08, T_M = P(8) - 0.08, T_B = P(9) - 0.08;     // Abblenden innerhalb des Studios
const W_ZAHL2 = wt('Zahl', 1), W_PRUEF = wt('prüfst', 1), W_SILV2 = wt('Silvester', 1);

// ---------- Küchentisch
function tisch() {
  const rnd = mulberry32(12);
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x07080a);
  const holz = canvasTex(2048, 1024, (c, W, H) => {
    c.fillStyle = '#7a5838'; c.fillRect(0, 0, W, H);
    for (let k = 0; k < 460; k++) { const y = rnd() * H; c.strokeStyle = `rgba(${rnd() < 0.5 ? '30,18,8' : '210,160,110'},${0.05 + rnd() * 0.08})`; c.lineWidth = 1 + rnd() * 3; c.beginPath(); c.moveTo(0, y); c.bezierCurveTo(W * 0.3, y + (rnd() - 0.5) * 30, W * 0.7, y + (rnd() - 0.5) * 30, W, y + (rnd() - 0.5) * 20); c.stroke(); }
    for (let k = 0; k < 4; k++) { c.fillStyle = 'rgba(20,10,4,0.55)'; c.fillRect(0, (k + 1) * H / 5, W, 3); }
  }, { repeat: [1.4, 1.4] });
  const platte = new THREE.Mesh(new RoundedBoxGeometry(1.6, 0.03, 1.2, 3, 0.004), new THREE.MeshStandardMaterial({ map: holz, roughness: 0.52 }));
  platte.position.set(0, -0.015, -0.1); platte.receiveShadow = true; scene.add(platte);
  const wand = new THREE.Mesh(new THREE.PlaneGeometry(3, 1.6), new THREE.MeshStandardMaterial({ color: 0x3a4250, roughness: 0.95 }));
  wand.position.set(0, 0.5, -0.7); wand.receiveShadow = true; scene.add(wand);
  const key = new THREE.SpotLight(0xffe7cc, 3.0, 0, 0.55, 0.8, 2);
  key.position.set(-0.55, 0.85, 0.5); key.target.position.set(0, 0, -0.06); scene.add(key, key.target);
  key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.camera.near = 0.3; key.shadow.camera.far = 2.5; key.shadow.bias = -0.0001; key.shadow.normalBias = 0.0012; key.shadow.radius = 5;
  const rim = new THREE.DirectionalLight(0x9cc3ff, 1.1); rim.position.set(0.8, 0.5, -0.7); rim.target.position.set(0, 0, -0.05); scene.add(rim, rim.target);
  scene.add(new THREE.HemisphereLight(0xb6c3d4, 0x2a2018, 0.3));
  return { scene };
}

// Lage am Tisch
const BRIEF = { pos: [0.0, 0.0, -0.03], ry: 0.05 };
const HANDY = { pos: [0.075, 0.0013, 0.115], ry: -0.38 };
const UMSCHL = { pos: [-0.045, 0.0004, -0.225], ry: 0.12 };
const C0 = cam([0.015, 0, -0.03], [0.04, 1.15, 1], 1.32, 22);
const KK = [
  { t: 0, ...C0 },
  { t: P(2) - 0.05, ...cam([0.015, 0, -0.03], [0.04, 1.15, 1], 1.24, 22), e: sine },
  { t: P(2) + 0.8, ...cam([0.0, 0, -0.075], [0.0, 1.05, 1], 0.92, 21), e: smooth },
  { t: P(3) - 0.05, ...cam([0.0, 0, -0.075], [0.0, 1.05, 1], 0.86, 21), e: sine },
  { t: P(3) + 0.8, ...cam([-0.01, 0, -0.27], [0.05, 1.1, 1], 0.62, 20), e: smooth },
  { t: T_S, ...cam([-0.01, 0, -0.27], [0.05, 1.1, 1], 0.58, 20), e: sine },
  { t: T_K2, ...cam([0.015, 0, -0.03], [0.04, 1.15, 1], 1.4, 22) },
  { t: DUR, ...C0, e: sine },
];

// ---------- Studio: Weiche (x ≈ 0), Notiz (x = 0.62), Monatstafel (x = -0.62)
const LINKS = [-0.135, 0, 0.11], RECHTS = [0.135, 0, 0.11], KAL = [0, 0, -0.09];
const NOTIZ = [0.62, 0, 0.0], TAFEL = [-0.62, 0, -0.06];
const WEIT = cam([0, 0.035, 0.03], [0, 0.62, 1], 2.05, 22);
const KST = [
  { t: T_S, ...cam([0, 0.035, 0.03], [0, 0.62, 1], 2.2, 22) },
  { t: W_FALL1 + 0.15, ...WEIT, e: sine },
  { t: wt('bis') + 0.2, ...cam([-0.12, 0.0, 0.1], [0.12, 0.95, 1], 1.25, 21), e: smooth },
  { t: P(5) - 0.05, ...cam([-0.12, 0.0, 0.1], [0.12, 0.95, 1], 1.18, 21), e: sine },
  { t: P(6) - 0.05, ...cam([-0.12, 0.0, 0.1], [0.12, 0.95, 1], 1.14, 21), e: sine },
  { t: W_NACH - 0.3, ...cam([0.03, 0.1, -0.03], [0.0, 0.5, 1], 1.55, 21), e: smooth },
  { t: W_NACH + 0.6, ...cam([0.03, 0.1, -0.03], [0.0, 0.5, 1], 1.5, 21), e: sine },
  { t: wt('Nachforderung') - 0.1, ...cam([0.12, 0.0, 0.1], [-0.12, 0.95, 1], 1.25, 21), e: smooth },
  { t: T_N, ...cam([0.12, 0.0, 0.1], [-0.12, 0.95, 1], 1.18, 21), e: sine },
  { t: T_N + 0.001, ...cam([NOTIZ[0] + 0.01, 0, NOTIZ[2] - 0.01], [0.1, 1.35, 1], 0.95, 21) },
  { t: T_M, ...cam([NOTIZ[0] + 0.01, 0, NOTIZ[2] - 0.01], [0.1, 1.35, 1], 0.88, 21), e: sine },
  { t: T_M + 0.001, ...cam([TAFEL[0], 0.172, TAFEL[2]], [0.12, 0.12, 1], 2.05, 21) },
  { t: T_B, ...cam([TAFEL[0], 0.172, TAFEL[2]], [0.12, 0.12, 1], 1.95, 21), e: sine },
  { t: T_B + 0.001, ...WEIT },
  { t: T_K2, ...cam([0, 0.035, 0.03], [0, 0.62, 1], 1.9, 22), e: sine },
];

const SOUNDS = [];
const snd = (t, k, g) => SOUNDS.push([+t.toFixed(3), k, g]);

function weg(von, nach, farbe) {
  const dx = nach[0] - von[0], dz = nach[2] - von[2], len = Math.hypot(dx, dz);
  const mat = new THREE.MeshStandardMaterial({ color: farbe, roughness: 0.5, emissive: farbe, emissiveIntensity: 0.05 });
  const m = new THREE.Mesh(new RoundedBoxGeometry(0.034, 0.003, len, 2, 0.0012), mat);
  m.position.set((von[0] + nach[0]) / 2, 0.0015, (von[2] + nach[2]) / 2); m.rotation.y = Math.atan2(dx, dz); m.receiveShadow = true;
  return m;
}

async function build(lap) {
  const look = createLook({ fps: 60 });
  // Küche
  const K = tisch(); look.prepare(K.scene, 0.25);
  const brief = abrechnung(); brief.position.set(...BRIEF.pos); brief.rotation.y = BRIEF.ry; K.scene.add(brief);
  const fon = handy(); fon.position.set(...HANDY.pos); fon.rotation.y = HANDY.ry; K.scene.add(fon);
  const um = umschlag(); um.position.set(...UMSCHL.pos); um.rotation.y = UMSCHL.ry; K.scene.add(um);
  const st = stempel(); K.scene.add(st); st.visible = false;
  K.scene.updateMatrixWorld(true);
  const stempelZiel = new THREE.Vector3(); um.userData.stempelAnker.getWorldPosition(stempelZiel);
  lap('Küche');
  // Studio
  const S = studio({ ziel: [0, 0.05, 0], abstand: 0.55 }); look.prepare(S.scene, 0.3);
  S.lights.key.angle = 0.8; S.lights.key.position.set(-0.45, 1.25, 1.7); S.lights.key.intensity = 6.5; S.lights.key.shadow.camera.far = 4.5; S.lights.key.shadow.camera.near = 0.8;
  const boden = new THREE.Mesh(new RoundedBoxGeometry(2.8, 0.03, 1.2, 3, 0.006), new THREE.MeshStandardMaterial({ color: 0x2c3036, roughness: 0.6 }));
  boden.position.set(0, -0.015, -0.0); boden.receiveShadow = true; S.scene.add(boden);
  const kal = tischkalender(); kal.position.set(...KAL); S.scene.add(kal);
  const gW = weg([KAL[0] - 0.03, 0, KAL[2] + 0.04], LINKS, 0x2fbf71), rW = weg([KAL[0] + 0.03, 0, KAL[2] + 0.04], RECHTS, 0xe0453a);
  S.scene.add(gW, rW);
  const bL = abrechnung(); bL.scale.setScalar(0.8); bL.rotation.y = 0.14; S.scene.add(bL);
  const bR = abrechnung(); bR.scale.setScalar(0.8); bR.rotation.y = -0.14; S.scene.add(bR);
  const lu = lupe(); S.scene.add(lu);
  const nz = notiz(); nz.position.set(...NOTIZ); nz.rotation.y = 0.04; S.scene.add(nz);
  const pen = stift(); S.scene.add(pen);
  const taf = monatstafel(); taf.position.set(...TAFEL); S.scene.add(taf);
  const lz = lesezeichen(); S.scene.add(lz);
  S.scene.updateMatrixWorld(true);
  lap('Studio');

  // ---------- Overlay
  const ov = new Overlay(DATA, { chip: 'wenn–dann' });
  const hook = '<div><span class="y">ZAHLEN</span></div><div>ODER NICHT?</div>';
  ov.block({ html: hook, cls: 'hl s', top: 330, tIn: -1, tOut: P(2) - 0.2, scene: 'K', blur: 0 });
  ov.block({ html: hook, cls: 'hl s', top: 330, tIn: T_K2 + 0.15, scene: 'K' });
  ov.ring({ anchor: brief.userData.betragAnker, tIn: 0.12, tOut: wt('Zahl') - 0.05, r0: 130, r1: 104, scene: 'K' });
  ov.cross({ anchor: fon.userData.knopfAnker, tIn: wt('Zahl') - 0.02, tOut: P(2) - 0.15, size: 80, scene: 'K' });
  ov.block({ html: '<div>ABRECHNUNG</div><div><span class="y">2025</span></div>', cls: 'hl s', top: 340, tIn: wt('Lage') - 0.03, tOut: P(3) - 0.1, scene: 'K' });
  ov.ring({ anchor: brief.userData.betragAnker, tIn: wt('Geld') - 0.03, tOut: P(3) - 0.15, r0: 150, r1: 120, scene: 'K' });
  ov.block({ html: '<div>WANN KAM</div><div>SIE <span class="y">AN?</span></div>', cls: 'hl s', top: 340, tIn: wt('Schau') - 0.03, tOut: T_S - 0.1, scene: 'K' });
  ov.tag({ html: 'EINGANGSDATUM', cls: 'yel', anchor: um.userData.stempelAnker, off: [0, 120], tIn: wt('angekommen') + 0.25, tOut: T_S - 0.1, scene: 'K' });

  ov.block({ html: '<span class="g">FALL 1</span>', cls: 'hl s', top: 340, tIn: W_FALL1 - 0.03, tOut: P(5) - 0.1, scene: 'S' });
  ov.block({ html: 'KAM BIS 31.12.2026', cls: 'hl xs', top: 456, tIn: wt('bis') - 0.03, tOut: P(5) - 0.1, scene: 'S' });
  ov.tag({ html: 'PRÜFEN' + ICON.check, cls: 'yel', anchor: anker(bL, -0.03, 0.002, -0.06), off: [-40, 180], tIn: W_PRUEF - 0.04, tOut: P(5) - 0.1, scene: 'S' });
  const zaehler = ov.block({ cls: 'ro', html: '<div class="l">EINWÄNDE</div><div class="v">0</div><div class="z">MONATE AB ZUGANG</div>', top: 330, tIn: wt('Einwände') - 0.04, tOut: P(6) - 0.1, scene: 'S' });
  ov.block({ html: '<span class="r">FALL 2</span>', cls: 'hl s', top: 340, tIn: W_FALL2 - 0.03, tOut: T_N - 0.1, scene: 'S' });
  ov.block({ html: 'KAM AB 01.01.2027', cls: 'hl xs', top: 456, tIn: wt('erst') - 0.03, tOut: T_N - 0.1, scene: 'S' });
  const bAnk = anker(bR, 0.045, 0.002, 0.297 * 0.235);
  ov.tag({ html: 'NACHFORDERUNG', anchor: bAnk, off: [-60, -250], tIn: wt('Nachforderung') - 0.04, tOut: wt('Regel') - 0.08, scene: 'S' });
  ov.tag({ html: 'IN DER REGEL AUSGESCHLOSSEN', cls: 'red', anchor: bAnk, off: [-60, -250], tIn: wt('Regel') - 0.04, tOut: T_N - 0.1, scene: 'S' });
  ov.cross({ anchor: bAnk, tIn: wt('ausgeschlossen') - 0.02, tOut: T_N - 0.1, size: 96, scene: 'S' });
  ov.block({ html: 'ERST <span class="y">PRÜFEN</span>', cls: 'hl s', top: 340, tIn: W_ZAHL2 - 0.03, tOut: T_M - 0.1, scene: 'S' });
  ov.block({ html: 'SCHRIFTLICH HINWEISEN', cls: 'hl xs', top: 456, tIn: wt('Weis') - 0.03, tOut: T_M - 0.1, scene: 'S' });
  ov.tag({ html: '§ 556 ABS. 3 BGB', cls: 'yel', anchor: anker(nz, 0.0, 0.002, 0.03), off: [120, -170], tIn: wt('Frist') - 0.04, tOut: T_M - 0.1, scene: 'S' });
  ov.block({ html: 'ABRECHNUNGSJAHR', cls: 'hl xs', top: 340, tIn: wt('Abrechnungsjahr') - 0.04, tOut: T_B - 0.1, scene: 'S' });
  ov.block({ html: '= <span class="y">KALENDERJAHR</span>', cls: 'hl xs', top: 426, tIn: wt('Kalenderjahr') - 0.04, tOut: T_B - 0.1, scene: 'S' });
  ov.block({ html: '<div>SPEICHER</div><div><span class="y">DIR DAS</span></div>', top: 330, tIn: wt('Speicher') - 0.03, tOut: T_K2 - 0.1, scene: 'S' });

  for (const b of ov.blocks) if (b.tIn > 0.2) snd(b.tIn, 'pop', 0.6);
  for (const d of ov.tags) snd(d.tIn, 'pop', 0.65);
  for (const r of ov.rings) if (r.tIn > 0.2) snd(r.tIn, 'pop', 0.6);
  for (const x of ov.crosses) snd(x.tIn, 'swipe', 0.75);
  snd(wt('angekommen') - 0.02, 'thud', 0.85);
  snd(T_S + 0.04, 'whoosh', 0.8); snd(T_N + 0.02, 'whoosh', 0.6); snd(T_M + 0.02, 'whoosh', 0.6); snd(T_B + 0.02, 'whoosh', 0.6); snd(T_K2 + 0.04, 'whoosh', 0.8);
  snd(W_FALL1 + 0.05, 'swipe', 0.55); snd(W_NACH, 'swipe', 0.6); snd(W_SILV2 + 0.1, 'swipe', 0.55);
  for (let i = 1; i <= 12; i++) snd(wt('zwölf') - 0.1 + i * 0.07, 'tick', 0.4);
  snd(wt('zwölf') + 0.8, 'ding', 0.6);
  for (let i = 0; i < 12; i += 3) snd(wt('gilt') + i * 0.14, 'tick', 0.4);
  snd(wt('Speicher') + 0.35, 'thud', 0.5);
  SOUNDS.sort((a, b) => a[0] - b[0]);

  await look.compile([K.scene, S.scene]);
  return { look, K, S, brief, fon, um, st, stempelZiel, kal, gW, rW, bL, bR, lu, nz, pen, taf, lz, ov, zaehler, sounds: SOUNDS };
}

function frame(t, c) {
  const { look, K, S, um, st, stempelZiel, kal, gW, rW, bL, bR, lu, nz, pen, taf, lz, ov } = c;
  const inS = t >= T_S && t < T_K2;
  if (!inS) {
    // Handstempel: fällt auf „angekommen“, Abdruck bleibt (bis zur Schleife)
    const ta = wt('angekommen');
    const down = eio(pr(t, ta - 0.4, 0.38)), up = eio(pr(t, ta + 0.12, 0.45));
    st.visible = t > ta - 0.42 && t < ta + 0.6 && t < T_K2;
    st.position.set(stempelZiel.x, stempelZiel.y + 0.0016 + 0.12 * (1 - down) + 0.14 * up, stempelZiel.z);
    st.rotation.set(0, UMSCHL.ry + 0.1, 0);
    um.userData.abdruck.material.opacity = t >= ta - 0.02 && t < T_K2 ? 0.92 : 0;
    const ex = t < T_S ? 1 - sstep(T_S - 0.16, T_S, t) : sstep(T_K2, T_K2 + 0.2, t);
    look.shoot(K.scene, camAt(KK, t), { exposure: 0.1 + 0.9 * ex, t });
  } else {
    // Weiche
    const l1 = eio(pr(t, W_FALL1 - 0.05, 0.75));
    bL.visible = l1 > 0.001;
    bL.position.set(lerp(-0.62, LINKS[0], l1), 0.0036 + 0.03 * Math.sin(Math.PI * l1), lerp(0.2, LINKS[2], l1));
    gW.material.emissiveIntensity = 0.05 + 0.55 * sstep(W_FALL1, W_FALL1 + 0.3, t) * (1 - 0.5 * sstep(P(6) - 0.2, P(6) + 0.2, t));
    const r1 = eio(pr(t, W_SILV2 - 0.05, 0.75));
    bR.visible = r1 > 0.001;
    bR.position.set(lerp(0.62, RECHTS[0], r1), 0.0036 + 0.03 * Math.sin(Math.PI * r1), lerp(0.2, RECHTS[2], r1));
    rW.material.emissiveIntensity = 0.05 + 0.55 * sstep(W_FALL2, W_FALL2 + 0.3, t);
    kal.userData.flip(eio(pr(t, W_NACH - 0.05, 0.55)));
    // Lupe gleitet bei „prüfst“ über die linke Abrechnung
    const lk = eio(pr(t, W_PRUEF - 0.25, 0.7)), lo = ei3(pr(t, P(6) - 0.3, 0.45));
    lu.visible = lk > 0.001 && lo < 0.999;
    lu.position.set(lerp(-0.5, LINKS[0] + 0.01, lk) - 0.4 * lo, 0.055 + 0.01 * Math.sin(t * 2.2), lerp(0.25, LINKS[2] + 0.02, lk));
    lu.rotation.set(0.18, 0.5 - 0.25 * lk, 0.05);
    // Notiz: Stift schreibt
    const wk = clamp((t - wt('Weis')) / (wt('hin', 0, { end: true }) - wt('Weis')));
    nz.userData.setFortschritt(wk);
    const sp = nz.userData.spitze(wk).applyMatrix4(nz.matrixWorld);
    const rest = new THREE.Vector3(NOTIZ[0] + 0.1, 0.006, NOTIZ[2] + 0.05);
    const pk = eio(pr(t, wt('Weis') - 0.35, 0.3));
    pen.position.lerpVectors(rest, sp, pk); pen.position.y += 0.002 * Math.sin(t * 40) * (wk > 0 && wk < 1 ? 1 : 0);
    pen.rotation.set(0, lerp(0.3, -0.55, pk), lerp(0.0, 0.55, pk));
    // Monatstafel: Kärtchen ploppen von „gilt“ bis „Kalenderjahr“
    const m0 = wt('gilt') - 0.05, md = (wt('Kalenderjahr') - m0) / 12;
    for (let i = 0; i < 12; i++) taf.userData.setMonat(i, back(pr(t, m0 + i * md, 0.22), 1.8));
    // Lesezeichen fällt bei „Speicher“
    const lzk = eio(pr(t, wt('Speicher') - 0.05, 0.42));
    lz.visible = t > wt('Speicher') - 0.06;
    lz.position.set(0, 0.0035 + 0.3 * (1 - lzk), KAL[2] + 0.07); lz.rotation.set(-1.2 * (1 - lzk), 0.3 * (1 - lzk), 0);
    S.setTon('marke', sstep(T_B, T_B + 0.3, t));
    // Belichtung: Ein-/Ausblenden an den Bühnenwechseln
    const dip = (tc) => 1 - sstep(tc - 0.14, tc, t) * (1 - sstep(tc, tc + 0.18, t));
    const ex = sstep(T_S, T_S + 0.2, t) * (1 - sstep(T_K2 - 0.16, T_K2, t)) * dip(T_N) * dip(T_M) * dip(T_B);
    look.shoot(S.scene, camAt(KST, t), { exposure: 0.1 + 0.9 * ex, t });
  }
  // Zähler 1 → 12
  const n = Math.round(12 * clamp((t - wt('zwölf') + 0.05) / 0.85));
  const v = c.zaehler.el.querySelector('.v'); v.textContent = String(Math.max(n, 0)); v.style.color = n >= 12 ? '#FFD33D' : '#F5F2E9';
  ov.update(t, inS ? 'S' : 'K', look.camera);
}

boot({ DUR, build, frame });
