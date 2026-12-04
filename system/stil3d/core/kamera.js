// Kamerafahrten: Schlüsselbilder {t, pos, tgt, fov, e}. e = Kurve vom vorigen Schlüssel zu diesem.
// Regel: Die Kamera fährt ruhig, sie wackelt und hüpft nie. Große Fahrten mit smooth, Ausklingen mit sine.
import * as THREE from 'three';
import { lerp } from './util.js';

export const sine = (k) => 0.5 - 0.5 * Math.cos(Math.PI * k);
export const smooth = (k) => k * k * (3 - 2 * k);
export const linear = (k) => k;

// Kameraposition aus Ziel, Blickrichtung (vom Ziel zur Kamera) und Abstand
export function cam(tgt, dir, d, fov) {
  const v = new THREE.Vector3(dir[0], dir[1], dir[2]).normalize().multiplyScalar(d);
  return { pos: [tgt[0] + v.x, tgt[1] + v.y, tgt[2] + v.z], tgt: [...tgt], fov };
}

export function camAt(keys, t) {
  if (t <= keys[0].t) return keys[0];
  for (let i = 1; i < keys.length; i++) if (t <= keys[i].t) {
    const a = keys[i - 1], b = keys[i], k = (b.e || smooth)((t - a.t) / Math.max(1e-6, b.t - a.t));
    return { pos: a.pos.map((v, j) => lerp(v, b.pos[j], k)), tgt: a.tgt.map((v, j) => lerp(v, b.tgt[j], k)), fov: lerp(a.fov, b.fov, k) };
  }
  return keys[keys.length - 1];
}
