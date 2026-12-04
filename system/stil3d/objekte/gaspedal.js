// Gaspedal (Gegenbild „wer mehr drückt, fährt schneller“). Drehpunkt unten am Scharnier; pedal.userData.platte drehen = treten.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export function gaspedal() {
  const pedal = new THREE.Group();
  const black = new THREE.MeshStandardMaterial({ color: 0x24262b, roughness: 0.55 });
  const rubber = new THREE.MeshStandardMaterial({ color: 0x0d0e10, roughness: 0.9 });
  const alu = new THREE.MeshStandardMaterial({ color: 0xd3d6db, metalness: 0.65, roughness: 0.42, envMapIntensity: 2.0 });
  const steel = new THREE.MeshStandardMaterial({ color: 0xa9adb4, metalness: 0.8, roughness: 0.4, envMapIntensity: 2.0 });
  const sh = (m) => { m.castShadow = true; m.receiveShadow = true; return m; };
  const basePl = sh(new THREE.Mesh(new RoundedBoxGeometry(0.078, 0.010, 0.112, 3, 0.003), black)); basePl.position.set(0, -0.013, -0.028); pedal.add(basePl);
  const hinge = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.0085, 0.0085, 0.066, 28), steel)); hinge.rotation.z = Math.PI / 2; pedal.add(hinge);
  const plate = new THREE.Group(); pedal.add(plate);
  const pl = sh(new THREE.Mesh(new RoundedBoxGeometry(0.062, 0.168, 0.009, 4, 0.004), alu)); pl.position.set(0, 0.088, 0); plate.add(pl);
  for (let i = 0; i < 6; i++) { const bar = sh(new THREE.Mesh(new RoundedBoxGeometry(0.050, 0.0135, 0.0042, 3, 0.002), rubber)); bar.position.set(0, 0.028 + i * 0.0245, 0.0062); plate.add(bar); }
  const rod = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.0038, 0.0038, 0.088, 16), steel)); rod.position.set(0, 0.03, -0.045); rod.rotation.x = -0.75; pedal.add(rod);
  plate.rotation.x = -0.6;
  pedal.userData.platte = plate;
  return pedal;
}
