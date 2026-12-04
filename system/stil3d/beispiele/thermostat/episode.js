// BEISPIEL (Format B „Beweis“): erste 12,25 s von „Stufe fünf heizt nicht schneller“ – von Lukas am 04.12.2026 als Maßstab abgenommen („das ist perfekt so“).
// Aufbau: Raum A (echter Ort, Hook + Kosten) → Licht aus/an in der Sprechpause → Studio B (Gegenstand freigestellt, Gegenbild, Röntgenblick).
import * as THREE from 'three';
import { boot } from '../../core/boot.js';
import { createLook } from '../../core/look.js';
import { cam, camAt, sine, smooth } from '../../core/kamera.js';
import { Overlay, ICON } from '../../core/overlay.js';
import { wohnzimmer, studio, anker } from '../../core/kit.js';
import { zeiten } from '../../core/zeit.js';
import { clamp, lerp, pr, sstep, eo3, eo5, ei3, eio, mulberry32 } from '../../core/util.js';
import { heizkoerper, HKV_POS, VALVE_POS } from '../../objekte/heizung.js';
import { buildAssembly } from '../../objekte/thermostat.js';
import { gaspedal } from '../../objekte/gaspedal.js';
import DATA from './data.json';

const { wt, DUR } = zeiten(DATA);
const T_SW = 3.975;                                   // Wechsel Raum → Studio (Sprechpause vor „Der Beweis“)

// ---------- Kamera (Schlüsselbilder)
const HEAD = [VALVE_POS.x + 0.068, VALVE_POS.y - 0.002, VALVE_POS.z];
const HKV = [HKV_POS.x, HKV_POS.y - 0.003, HKV_POS.z];
const KA = [
  { t: 0.0, ...cam(HEAD, [0.10, 0.17, 1], 0.72, 20) },
  { t: 1.04, ...cam(HEAD, [0.10, 0.17, 1], 0.665, 20), e: sine },
  { t: 2.22, pos: [1.99, 1.14, 2.71], tgt: [0.14, 0.45, 0.07], fov: 34, e: smooth },
  { t: 2.48, pos: [1.94, 1.12, 2.64], tgt: [0.14, 0.45, 0.07], fov: 34, e: sine },
  { t: 3.36, ...cam(HKV, [0.16, 0.1, 1], 0.77, 20), e: smooth },
  { t: 4.0, ...cam(HKV, [0.16, 0.1, 1], 0.71, 20), e: sine },
];
const KB = [
  { t: 3.95, pos: [0.2, 0.045, 1.1], tgt: [0.028, -0.03, 0], fov: 20 },
  { t: 6.45, pos: [0.12, 0.03, 1.08], tgt: [0.028, -0.03, 0], fov: 20, e: sine },
  { t: 6.97, pos: [0.1, -0.04, 1.16], tgt: [0.03, -0.09, 0], fov: 20, e: smooth },
  { t: 8.1, pos: [0.095, -0.04, 1.15], tgt: [0.03, -0.09, 0], fov: 20, e: sine },
  { t: 8.95, pos: [0.07, 0.02, 1.09], tgt: [0.028, -0.03, 0], fov: 20, e: smooth },
  { t: 12.25, pos: [0.03, 0.015, 1.05], tgt: [0.028, -0.03, 0], fov: 20, e: sine },
];

// ---------- Geschichte als Funktion der Zeit
const tempE = (t) => 1 - Math.pow(1 - pr(t, 8.95, 2.4), 1.6);      // 0 = 17 °C … 1 = 20 °C erreicht (Darstellung)
const flowSpeed = (t) => 0.5 * (0.05 + 0.95 * Math.pow(1 - tempE(t), 0.9));

// ---------- Töne (Zeit, Art, Lautstärke): pop thud tick swipe type ding whoosh hit – die Mischung macht tools/fertig.py
const SOUNDS = [
  [0.6, 'pop', 0.7], [1.45, 'swipe', 0.8], [3.02, 'pop', 0.6], [3.3, 'pop', 0.7], [3.98, 'whoosh', 0.8],
  [4.07, 'pop', 0.6], [5.12, 'pop', 0.6], [6.2, 'pop', 0.7], [6.6, 'whoosh', 0.5], [7.2, 'pop', 0.6], [7.27, 'thud', 0.9],
  [8.32, 'whoosh', 0.6], [8.8, 'pop', 0.6], [9.25, 'pop', 0.6], [9.98, 'pop', 0.7], [11.35, 'ding', 0.7],
];

async function build(lap) {
  const look = createLook({ fps: 60 });
  // Raum A
  const A = wohnzimmer(); const H = heizkoerper(A.scene); look.prepare(A.scene, 0.2); lap('Raum');
  // Studio B: Ventil freigestellt mit Röntgen-Innenleben, Gaspedal als Gegenbild
  const B = studio(); look.prepare(B.scene, 0.3);
  const asm = buildAssembly({ pipeLen: 0.03, pipeColor: 0xc98a5e, inner: true, rnd: mulberry32(99) });
  asm.M.pipe.metalness = 1.0; asm.M.pipe.roughness = 0.38; asm.M.pipe.clearcoat = 0;
  B.scene.add(asm.group);
  const pedal = gaspedal(); pedal.scale.setScalar(0.56); pedal.rotation.y = 0.32; B.scene.add(pedal); lap('Studio');

  const phase = new Float32Array(Math.ceil(DUR * 240) + 2);
  for (let i = 1; i < phase.length; i++) phase[i] = phase[i - 1] + flowSpeed((i - 0.5) / 240) / 240;

  // ---------- Overlay
  const ov = new Overlay(DATA, { chip: 'Beweis' });
  const hl1 = ov.block({ html: '<div><span class="y">STUFE 5 </span><span class="rel y">=<i class="slash"></i></span></div><div><span class="rel">SCHNELLER?<i class="strike"></i></span></div>', top: 319, tIn: -1, tOut: 2.3, scene: 'A', blur: 0 });
  ov.block({ html: '<span class="y">DER BEWEIS</span>', top: 372, tIn: wt('Beweis') - 0.04, tOut: 4.9, scene: 'B' });
  const ro = ov.block({ cls: 'ro', html: '<div class="l">RAUMTEMPERATUR</div><div class="v">17,0 °C</div><div class="z">ZIEL 20 °C · STUFE 3</div>', top: 330, tIn: 8.5, fade: 0.25, scene: 'B', blur: 0 });
  const hkvTop = anker(H.hkv, 0, 0.0405, 0.008), lcdR = anker(H.hkv, 0.0166, 0.0185, 0.012);
  const wheelLow = anker(asm.group, 0.081, -0.023, 0.013), pedalR = anker(pedal.userData.platte, 0.033, 0.1, 0.006), pedalC = anker(pedal.userData.platte, 0, 0.09, 0.008);
  ov.tag({ html: 'HEIZKOSTENVERTEILER', anchor: hkvTop, off: [0, -100], tIn: 3.02, tOut: 3.84, scene: 'A' });
  ov.tag({ html: 'KOSTEN' + ICON.up, cls: 'yel', anchor: lcdR, off: [196, 0], tIn: 3.3, tOut: 3.84, scene: 'A' });
  ov.tag({ html: 'THERMOSTAT', anchor: wheelLow, off: [-22, 118], tIn: wt('Thermostat') - 0.03, tOut: 6.02, scene: 'B' });
  ov.tag({ html: 'REGLER' + ICON.check, cls: 'yel', anchor: wheelLow, off: [-22, 118], tIn: wt('Regler') - 0.04, tOut: 8.26, scene: 'B' });
  ov.tag({ html: 'GASPEDAL', cls: 'red', anchor: pedalR, off: [150, 20], tIn: wt('Gaspedal') - 0.05, tOut: 8.06, scene: 'B' });
  ov.cross({ anchor: pedalC, tIn: wt('Gaspedal') + 0.02, tOut: 8.02, scene: 'B' });
  ov.tag({ html: 'FÜHLER', anchor: asm.anchors.bellows, off: [14, 300], tIn: 8.8, scene: 'B' });
  ov.tag({ html: 'VENTIL', anchor: asm.anchors.plug, off: [-200, 270], tIn: 9.25, tOut: 9.8, scene: 'B' });
  ov.tag({ html: 'DROSSELT', cls: 'yel', anchor: asm.anchors.plug, off: [-200, 270], tIn: wt('drosselt') - 0.03, scene: 'B' });
  ov.ring({ anchor: H.asm.anchors.digit, tIn: 0.6, tOut: 1.12, scene: 'A' });

  await look.compile([A.scene, B.scene]);
  return { look, A, H, B, asm, pedal, phase, ov, hl1, ro, sounds: SOUNDS };
}

function frame(t, c) {
  const { look, A, H, B, asm, pedal, phase, ov } = c;
  const inA = t < T_SW;
  if (inA) {
    H.asm.setLevel(3 + 2 * eio(pr(t, 0.08, 0.62)));                       // Rad dreht auf 5
    H.setCounter(2381 + 0.9 * t + (t > 2.5 ? 34 * (t - 2.5) * (t - 2.5) : 0));
    look.shoot(A.scene, camAt(KA, t), { exposure: 1 - sstep(3.8, 3.95, t), t });
  } else {
    const pin = eo5(pr(t, 6.55, 0.44)), pout = ei3(pr(t, 8.08, 0.34));
    pedal.visible = t > 6.53 && t < 8.44;
    pedal.position.set(0.05, -0.15 - 0.3 * (1 - pin) - 0.34 * pout, 0.03);
    pedal.userData.platte.rotation.x = -0.6 - 0.24 * sstep(7.02, 7.16, t) * (1 - 0.45 * sstep(7.5, 7.8, t));
    asm.setXray(eio(pr(t, 8.32, 0.62)));
    const e = tempE(t);
    asm.setThermo(e, 0.15 + 1.35 * e);
    const i = clamp(t, 0, DUR) * 240, i0 = Math.floor(i), f = i - i0;
    asm.flow(lerp(phase[i0], phase[Math.min(i0 + 1, phase.length - 1)], f), 1 - e);
    look.shoot(B.scene, camAt(KB, t), { exposure: sstep(3.96, 4.2, t), t });
  }
  // eigene Overlay-Bewegungen dieser Episode
  const el = c.hl1.el;
  el.querySelector('.strike').style.transform = `rotate(-2.5deg) scaleX(${eo3(pr(t, 1.45, 0.2)).toFixed(4)})`;
  el.querySelector('.slash').style.transform = `rotate(24deg) scaleY(${eo3(pr(t, 1.45, 0.16)).toFixed(4)})`;
  const T = 17 + 3 * tempE(t), hit = T >= 19.95;
  const v = c.ro.el.querySelector('.v'); v.textContent = T.toFixed(1).replace('.', ',') + ' °C'; v.style.color = hit ? '#FFD33D' : '#F5F2E9';
  c.ro.el.querySelector('.z').innerHTML = hit ? 'ZIEL ERREICHT ' + ICON.check : 'ZIEL 20 °C · STUFE 3';
  ov.update(t, inA ? 'A' : 'B', look.camera);
}

boot({ DUR, build, frame });
