// EPISODE (STIL 3D) – Gerüst. Vorbilder: system/stil3d/beispiele/*/episode.js (KOMPLETT lesen, Aufbau übernehmen).
// Regeln (Kurzfassung, Details in system/stil3d/README.md):
//  - Gegenstände als echte 3D-Nachbauten (Maße in Metern, Materialien aus kit.M, Rauheit ≥ 0.4), keine flachen Zeichnungen.
//  - Jede Bewegung startet auf dem Wort, das sie benennt: wt('Wort').
//  - Kamera fährt ruhig (cam/camAt), nie wackeln, nie hüpfen. Szenenwechsel nur in Sprechpausen (Licht aus/an).
//  - Text nur über das Overlay (Blöcke, Etiketten, Stempel) – nie Text in die 3D-Szene malen, außer Aufdrucke auf Gegenständen.
//  - frame(t) hängt NUR von t ab (keine Uhr, keine Zufallszahlen ohne festen Startwert).
import * as THREE from 'three';
import { boot } from '../stil3d/core/boot.js';
import { createLook } from '../stil3d/core/look.js';
import { cam, camAt, sine, smooth } from '../stil3d/core/kamera.js';
import { Overlay, ICON } from '../stil3d/core/overlay.js';
import { studio, wohnzimmer, M, anker, aufdruck, schrift, kontaktschatten, RoundedBoxGeometry } from '../stil3d/core/kit.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { clamp, lerp, pr, sstep, eo3, eo5, ei3, eio, back, mulberry32 } from '../stil3d/core/util.js';
import DATA from './data.json';

const { wt, absatz, DUR } = zeiten(DATA);

// Töne [Zeit, Art, Lautstärke] – Arten: pop (etwas erscheint), whoosh (Szenenwechsel), thud (Stempel), swipe (Durchstreichen),
// tick (Zähler), ding (Ziel erreicht), hit (großer Knall, selten). Zeiten aus wt(). Höchstens ein Ton pro Ereignis.
const SOUNDS = [];

async function build(lap) {
  const look = createLook({ fps: 60 });
  const A = studio(); look.prepare(A.scene, 0.3);
  // ... Gegenstände bauen und in A.scene einsetzen
  const ov = new Overlay(DATA, { chip: 'beweis' });
  // ov.block({ html: '<span class="y">…</span>', top: 330, tIn: 0, tOut: wt('…') });
  // ov.tag({ html: 'NAME', anchor: anker(obj, x, y, z), off: [0, 120], tIn: wt('…') });
  await look.compile([A.scene]);
  return { look, A, ov, sounds: SOUNDS };
}

const KA = [
  { t: 0, ...cam([0, 0, 0], [0.1, 0.15, 1], 0.6, 20) },
  { t: DUR, ...cam([0, 0, 0], [0.1, 0.15, 1], 0.55, 20), e: sine },
];

function frame(t, c) {
  c.look.shoot(c.A.scene, camAt(KA, t), { t });
  c.ov.update(t, 'A', c.look.camera);
}

boot({ DUR, build, frame });
