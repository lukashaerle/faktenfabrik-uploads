// Kleingedruckt #10 „Steuererklärung 2022 – bis Silvester“ – STIL 3D, 07.12.2026 11:30
//  1 Hook        Schreibtisch: Lohnsteuerbescheinigung 2022, Tischkalender 31 DEZ, Münzstapel. Auf „weg“: Kalender blättert auf 1. JANUAR, Münzen weg.
//  2 Keine Pflicht  Draufsicht auf die Bescheinigung, Etikett „NUR LOHN“ auf Zeile Bruttoarbeitslohn.
//  3 Freiwillig  Bescheinigung schräg, Blöcke „FREIWILLIG“ / „4 JAHRE RÜCKWIRKEND“.
//  4 Frist       Kalender nah (wieder 31 DEZ), Block „FRIST FÜR 2022“, Etikett „BEIM FINANZAMT“.
//  5 Zu spät     Kalender blättert auf „Danach“ um, Studio rot, Stempel „ZU SPÄT“.
//  6 Erstattung  Münzstapel wachsen, Studio grün, Block „Ø 1.240 €“ auf der Zahl.
//  7 Quelle      Etikett „STATISTISCHES BUNDESAMT“.
//  8 Start       Handy mit Steuerformular neben der Bescheinigung, Etikett „KOSTENLOS ONLINE“.
//  9 Bitte       Marken-Blau, Block „SCHICK DAS / EINEM EX-AZUBI“.
// 10 Loop        Startbild.
import * as THREE from 'three';
import { boot } from '../../core/boot.js';
import { createLook } from '../../core/look.js';
import { cam, camAt, sine, smooth } from '../../core/kamera.js';
import { Overlay, ICON } from '../../core/overlay.js';
import { studio, anker, RoundedBoxGeometry } from '../../core/kit.js';
import { zeiten } from '../../core/zeit.js';
import { pr, sstep, eio, eo3, back, canvasTex, mulberry32 } from '../../core/util.js';
import { lohnsteuerbescheinigung, handySteuer } from '../../objekte/steuer.js';
import { tischkalender } from '../../objekte/post.js';
import { coins, coinSet, coinHide, muenzstapel } from '../../objekte/muenzen.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);
const P = (n) => absatz(n);
const T_WEG = wt('weg'), T_DANACH = wt('Danach'), T_ZAHL = wt('zwölfhundertvierzig');

const BL = [-0.045, 0, 0.02], KA = [0.075, 0, -0.1], MZ = [0.08, 0, 0.075], HY = [-0.01, 0, 0.13];
const START = cam([0.02, 0.04, 0.01], [0.05, 0.85, 1], 1.4, 22);
const KS = [
  { t: 0, ...START },
  { t: P(2) - 0.05, ...cam([0.02, 0.04, 0.01], [0.05, 0.85, 1], 1.32, 22), e: sine },
  { t: P(2) + 0.7, ...cam([BL[0] + 0.005, 0, BL[2] - 0.03], [0.02, 1.6, 0.35], 0.66, 20), e: smooth },
  { t: P(3) - 0.05, ...cam([BL[0] + 0.005, 0, BL[2] - 0.03], [0.02, 1.6, 0.35], 0.62, 20), e: sine },
  { t: P(3) + 0.7, ...cam([BL[0], 0.0, BL[2]], [-0.35, 0.9, 1], 0.68, 20), e: smooth },
  { t: P(4) - 0.05, ...cam([BL[0], 0.0, BL[2]], [-0.2, 0.9, 1], 0.64, 20), e: sine },
  { t: P(4) + 0.7, ...cam([KA[0], 0.07, KA[2]], [-0.1, 0.25, 1], 0.78, 20), e: smooth },
  { t: P(6) - 0.05, ...cam([KA[0], 0.07, KA[2]], [-0.1, 0.25, 1], 0.72, 20), e: sine },
  { t: P(6) + 0.7, ...cam([MZ[0] - 0.01, 0.025, MZ[2]], [0.2, 0.45, 1], 0.6, 20), e: smooth },
  { t: P(8) - 0.05, ...cam([MZ[0] - 0.01, 0.025, MZ[2]], [0.05, 0.45, 1], 0.56, 20), e: sine },
  { t: P(8) + 0.7, ...cam([-0.02, 0.0, 0.08], [0.0, 1.3, 0.6], 0.78, 20), e: smooth },
  { t: P(9) - 0.05, ...cam([-0.02, 0.0, 0.08], [0.0, 1.3, 0.6], 0.74, 20), e: sine },
  { t: P(9) + 0.7, ...cam([0.02, 0.04, 0.01], [0.05, 0.85, 1], 1.5, 22), e: smooth },
  { t: P(10) - 0.05, ...cam([0.02, 0.04, 0.01], [0.05, 0.85, 1], 1.45, 22), e: sine },
  { t: P(10) + 0.8, ...cam([0.02, 0.04, 0.01], [0.05, 0.85, 1], 1.46, 22), e: smooth },
  { t: DUR, ...START, e: sine },
];

const SOUNDS = [];
const snd = (t, k, g) => SOUNDS.push([+t.toFixed(3), k, g]);
const STAPEL = [[MZ[0] - 0.027, MZ[2] + 0.005, 11], [MZ[0], MZ[2] - 0.012, 16], [MZ[0] + 0.027, MZ[2] + 0.008, 8]];

async function build(lap) {
  const look = createLook({ fps: 60 });
  const S = studio({ ziel: [0.02, 0.03, 0], abstand: 0.55 }); look.prepare(S.scene, 0.28);
  S.lights.key.angle = 0.7; S.lights.key.position.set(-0.6, 1.0, 1.3); S.lights.key.intensity = 7; S.lights.key.shadow.camera.far = 4;
  const holz = canvasTex(1024, 512, (c, W, H) => {
    const rnd = mulberry32(7); c.fillStyle = '#6a4a32'; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 260; i++) { const y = rnd() * H; c.strokeStyle = `rgba(${40 + rnd() * 30},${25 + rnd() * 20},${15 + rnd() * 10},${0.15 + rnd() * 0.25})`; c.lineWidth = 1 + rnd() * 3; c.beginPath(); c.moveTo(0, y); for (let x = 0; x <= W; x += 64) c.lineTo(x, y + Math.sin(x * 0.01 + i) * 4); c.stroke(); }
  }, { repeat: [2, 1] });
  const tisch = new THREE.Mesh(new RoundedBoxGeometry(2.4, 0.03, 1.0, 3, 0.006), new THREE.MeshStandardMaterial({ map: holz, roughness: 0.55 }));
  tisch.position.set(0, -0.015, -0.05); tisch.receiveShadow = true; S.scene.add(tisch);
  const bl = lohnsteuerbescheinigung(); bl.position.set(...BL); bl.rotation.y = 0.08; S.scene.add(bl);
  const ka = tischkalender(); ka.position.set(...KA); ka.rotation.y = -0.3; S.scene.add(ka);
  const hy = handySteuer(); hy.position.set(HY[0], 0.0008, HY[2]); hy.rotation.y = -0.35; S.scene.add(hy);
  const n = STAPEL.reduce((a, s) => a + s[2], 0);
  const mz = coins(n, { seed: 4, sorte: 7 }); S.scene.add(mz);
  const pos = []; STAPEL.forEach(([x, z, k], j) => pos.push(...muenzstapel(k, x, z, { seed: 5 + j })));
  lap('Szene');

  const ov = new Overlay(DATA, { chip: 'Kleingedruckt', folge: 10 });
  const hook = '<div><span class="y">GELD VON 2022</span></div><div>AB 1.1. WEG</div>';
  ov.block({ html: hook, top: 330, tIn: -1, tOut: P(2) - 0.2, blur: 0 });
  ov.block({ html: hook, top: 330, tIn: P(10) + 0.2 });
  ov.ring({ anchor: ka.userData.anker, tIn: T_WEG - 0.03, tOut: P(2) - 0.15, r0: 130, r1: 100, color: '#ff4b33' });
  ov.block({ html: 'KEINE PFLICHT?', cls: 'hl s', top: 340, tIn: wt('keine') - 0.03, tOut: P(3) - 0.1 });
  ov.tag({ html: 'NUR LOHN' + ICON.check, cls: 'yel', anchor: bl.userData.lohnAnker, off: [120, -230], tIn: wt('Lohn') - 0.03, tOut: P(3) - 0.1 });
  ov.block({ html: '<span class="y">FREIWILLIG</span>', cls: 'hl s', top: 340, tIn: wt('freiwillig') - 0.03, tOut: P(4) - 0.1 });
  ov.block({ html: '4 JAHRE RÜCKWIRKEND', cls: 'hl xs', top: 456, tIn: wt('Vier') - 0.03, tOut: P(4) - 0.1 });
  ov.block({ html: 'FRIST FÜR 2022', cls: 'hl s', top: 340, tIn: wt('2022', 3) - 0.03, tOut: P(5) - 0.1 });
  ov.tag({ html: 'BEIM FINANZAMT', cls: 'yel', anchor: anker(ka, 0, 0.03, 0.03), off: [-150, -250], tIn: wt('Finanzamt') - 0.04, tOut: P(5) - 0.1 });
  ov.stamp({ text: 'ZU SPÄT', kind: 'rot', top: 1000, rot: -7, tIn: T_DANACH + 0.25, tOut: P(6) - 0.1 });
  ov.block({ html: 'ERSTATTUNG FÜR 2022', cls: 'hl xs', top: 340, tIn: wt('Geld') - 0.03, tOut: P(8) - 0.1 });
  ov.block({ html: 'Ø <span class="y">1.240 €</span>', top: 450, tIn: T_ZAHL - 0.03, tOut: P(8) - 0.1 });
  ov.block({ html: 'QUELLE: STATISTISCHES<br>BUNDESAMT', cls: 'hl xs', top: 610, tIn: wt('Statistische') - 0.04, tOut: P(8) - 0.1 });
  ov.block({ html: 'START: LOHNSTEUER-<br>BESCHEINIGUNG', cls: 'hl xs', top: 340, tIn: wt('Lohnsteuerbescheinigung') - 0.03, tOut: P(9) - 0.1 });
  ov.tag({ html: 'KOSTENLOS ONLINE' + ICON.check, cls: 'yel', anchor: hy.userData.knopfAnker, off: [60, -330], tIn: wt('kostenlos') - 0.04, tOut: P(9) - 0.1 });
  ov.block({ html: '<div>SCHICK DAS</div><div><span class="y">EX-AZUBIS</span></div>', top: 330, tIn: wt('Schick') - 0.03, tOut: P(10) - 0.1 });

  for (const b of ov.blocks) if (b.tIn > 0.2) snd(b.tIn, 'pop', 0.6);
  for (const d of ov.tags) snd(d.tIn, 'pop', 0.65);
  for (const r of ov.rings) snd(r.tIn, 'pop', 0.6);
  for (const s of ov.stamps) snd(s.tIn + 0.05, 'thud', 0.9);
  snd(T_WEG + 0.05, 'whoosh', 0.7); snd(T_DANACH + 0.05, 'whoosh', 0.6);
  SOUNDS.sort((a, b) => a[0] - b[0]);
  await look.compile([S.scene]);
  return { look, S, ka, mz, pos, n, ov, sounds: SOUNDS };
}

function frame(t, c) {
  const { look, S, ka, mz, pos, n, ov } = c;
  // Kalender: 31 DEZ → 1 JAN auf „weg“, zurück vor Absatz 4 (außer Bild), wieder um auf „Danach“, zurück zum Loop
  let f = 0;
  if (t < P(4)) f = pr(t, T_WEG - 0.05, 0.45) * (1 - pr(t, P(3) + 0.5, 0.01));
  else if (t < P(9)) f = pr(t, T_DANACH, 0.45);
  ka.userData.flip(eio(f));
  // Münzen: am Anfang voll, auf „weg“ versinken sie, ab Absatz 6 wachsen sie neu, zum Loop wieder voll
  let m;
  if (t < P(6)) m = 1 - pr(t, T_WEG + 0.05, 0.35) * (t < P(2) + 0.5 ? 1 : 1);
  else m = pr(t, P(6) + 0.2, 2.4);
  if (t >= P(10)) m = 1;
  const k = Math.round(n * m);
  for (let i = 0; i < n; i++) { if (i < k) { const [x, y, z, ry] = pos[i]; coinSet(mz, i, x, y, z, 0, ry, 0); } else coinHide(mz, i); }
  // Studio-Ton
  const rot = sstep(T_DANACH, T_DANACH + 0.3, t) * (1 - sstep(P(6) - 0.2, P(6) + 0.1, t));
  const gruen = sstep(P(6), P(6) + 0.3, t) * (1 - sstep(P(8) - 0.2, P(8) + 0.1, t));
  const blau = sstep(P(9) - 0.1, P(9) + 0.3, t) * (1 - sstep(P(10) - 0.15, P(10) + 0.15, t));
  if (blau > 0) S.setTon('marke', blau); else if (rot > 0) S.setTon('urteil', rot); else S.setTon('geld', gruen);
  look.shoot(S.scene, camAt(KS, t), { exposure: 1, t });
  ov.update(t, null, look.camera);
}

boot({ DUR, build, frame });
