// Weihnachtsgebäck (Maße in Metern): Butterplätzchen, runder Lebkuchen mit Zuckerguss-Rand und Mandeln, kleiner Keks, Backpapier.
// Alle liegen flach, Ursprung unten Mitte.
import * as THREE from 'three';
import { M } from '../core/kit.js';
import { canvasTex, mulberry32, revolveX, fillet } from '../core/util.js';

const sh = (g) => { g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g; };
const scheibe = (r, h, mat, seg = 64) => {
  const prof = fillet([[0, 0], [0, r * 0.94, h * 0.35], [h * 0.5, r, h * 0.4], [h, r * 0.92, h * 0.35], [h, 0]], h * 0.25, 5);
  const geo = revolveX(prof, seg); geo.rotateZ(Math.PI / 2); return new THREE.Mesh(geo, mat);
};
function krume(seed, base, dots, n = 3000) {
  return canvasTex(512, 512, (c, W, H) => { const rnd = mulberry32(seed); c.fillStyle = base; c.fillRect(0, 0, W, H);
    for (let i = 0; i < n; i++) { c.fillStyle = dots[Math.floor(rnd() * dots.length)]; c.globalAlpha = 0.25 + rnd() * 0.4; c.fillRect(rnd() * W, rnd() * H, 1 + rnd() * 3, 1 + rnd() * 3); } c.globalAlpha = 1; });
}

// Butterplätzchen Ø d (Standard 4 cm) mit Zuckerkristallen
export function plaetzchen({ d = 0.04, seed = 1 } = {}) {
  const g = new THREE.Group();
  const m = new THREE.MeshStandardMaterial({ map: krume(seed, '#d9a35a', ['#b97a32', '#f0c987', '#8f5a22']), roughness: 0.75 });
  g.add(scheibe(d / 2, 0.007, m));
  const rnd = mulberry32(seed + 3), n = 60;
  const zk = new THREE.InstancedMesh(new THREE.BoxGeometry(0.0011, 0.0007, 0.0011), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.15, clearcoat: 1 }), n);
  const o = new THREE.Object3D();
  for (let i = 0; i < n; i++) { const a = rnd() * 6.3, rr = Math.sqrt(rnd()) * d * 0.42; o.position.set(Math.cos(a) * rr, 0.0072, Math.sin(a) * rr); o.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3); o.updateMatrix(); zk.setMatrixAt(i, o.matrix); }
  g.add(zk); return sh(g);
}
// Runder Lebkuchen Ø d (Standard 7 cm) mit weißem Guss-Rand und drei halben Mandeln
export function lebkuchen({ d = 0.07, seed = 2 } = {}) {
  const g = new THREE.Group();
  const m = new THREE.MeshPhysicalMaterial({ map: krume(seed, '#6b3a1e', ['#4a2412', '#8a5230', '#3a1a0c']), roughness: 0.5, clearcoat: 0.4, clearcoatRoughness: 0.4 });
  g.add(scheibe(d / 2, 0.011, m));
  const ring = new THREE.Mesh(new THREE.TorusGeometry(d * 0.4, 0.0018, 10, 64), M.papier(0xf6f2ea, { roughness: 0.6 })); ring.rotation.x = Math.PI / 2; ring.position.y = 0.011; g.add(ring);
  for (let k = 0; k < 3; k++) { const a = k * 2.09 + seed; const ma = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 10), new THREE.MeshStandardMaterial({ color: 0xe8d2a8, roughness: 0.55 }));
    ma.scale.set(d * 0.09, 0.0025, d * 0.055); ma.position.set(Math.cos(a) * d * 0.17, 0.0112, Math.sin(a) * d * 0.17); ma.rotation.y = -a; g.add(ma); }
  return sh(g);
}
// Kleiner Keks Ø d (Standard 1,6 cm)
export function keks({ d = 0.016, seed = 3 } = {}) {
  const g = new THREE.Group();
  const m = new THREE.MeshStandardMaterial({ map: krume(seed, '#e0b06a', ['#c48a3e', '#f3d397']), roughness: 0.75 });
  g.add(scheibe(d / 2, 0.005, m, 40)); return sh(g);
}
// Backpapier
export function backpapier(w = 0.4, h = 0.3) {
  const tex = canvasTex(1024, 768, (c, W, H) => { const rnd = mulberry32(9); c.fillStyle = '#efe7d6'; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 120; i++) { c.strokeStyle = `rgba(160,140,110,${0.05 + rnd() * 0.08})`; c.lineWidth = 1 + rnd() * 2; c.beginPath(); const x = rnd() * W, y = rnd() * H; c.moveTo(x, y); c.lineTo(x + (rnd() - 0.5) * 300, y + (rnd() - 0.5) * 60); c.stroke(); } });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 })); p.rotation.x = -Math.PI / 2; p.position.y = 0.0004; p.receiveShadow = true; return p;
}
