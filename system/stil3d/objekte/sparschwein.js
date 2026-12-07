// Sparschwein aus glasierter Keramik (Länge ca. 17 cm, Höhe ca. 12 cm), Münzschlitz oben, Schnauze mit zwei Löchern.
// Ursprung = Mitte auf dem Boden, Schnauze zeigt nach +x. userData: schlitz (Object3D über dem Schlitz), koerper (zum Wackeln).
import * as THREE from 'three';
import { M } from '../core/kit.js';

export function sparschwein({ farbe = 0xee9aae } = {}) {
  const g = new THREE.Group();
  const k = new THREE.Group(); g.add(k);
  const mat = M.lack(farbe, { roughness: 0.42, clearcoat: 0.6, clearcoatRoughness: 0.3 });
  const dunkel = M.gummi(0x2a1418, { roughness: 0.9 });
  const body = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 48), mat); body.scale.set(0.082, 0.056, 0.06); body.position.y = 0.064; k.add(body);
  const nase = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.026, 40), mat); nase.rotation.z = Math.PI / 2; nase.position.set(0.084, 0.068, 0); k.add(nase);
  const nf = new THREE.Mesh(new THREE.CylinderGeometry(0.0215, 0.0215, 0.002, 40), M.lack(0xe58aa0, { roughness: 0.45 })); nf.rotation.z = Math.PI / 2; nf.position.set(0.0975, 0.068, 0); k.add(nf);
  for (const z of [-0.008, 0.008]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.0035, 0.0035, 0.004, 20), dunkel); l.rotation.z = Math.PI / 2; l.position.set(0.098, 0.068, z); k.add(l); }
  for (const z of [-0.03, 0.03]) {
    const ohr = new THREE.Mesh(new THREE.ConeGeometry(0.014, 0.022, 3), mat); ohr.scale.set(1, 1, 0.45); ohr.position.set(0.052, 0.112, z); ohr.rotation.set(z > 0 ? 0.4 : -0.4, 0, -0.5); k.add(ohr);
    const auge = new THREE.Mesh(new THREE.SphereGeometry(0.0045, 20, 14), dunkel); auge.position.set(0.074, 0.09, z * 0.62); k.add(auge);
  }
  for (const [x, z] of [[0.045, 0.032], [0.045, -0.032], [-0.045, 0.032], [-0.045, -0.032]]) {
    const bein = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.013, 0.022, 28), mat); bein.position.set(x, 0.011, z); k.add(bein);
  }
  const schwanz = new THREE.Mesh(new THREE.TorusGeometry(0.008, 0.0025, 12, 32, Math.PI * 1.6), mat); schwanz.position.set(-0.083, 0.078, 0); schwanz.rotation.y = Math.PI / 2; k.add(schwanz);
  const schlitzG = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.004, 0.0045), dunkel); schlitzG.position.set(-0.004, 0.1185, 0); k.add(schlitzG);
  const schlitz = new THREE.Object3D(); schlitz.position.set(-0.004, 0.121, 0); k.add(schlitz);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  g.userData = { schlitz, koerper: k };
  return g;
}
