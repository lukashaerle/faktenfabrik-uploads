import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { canvasTex, sstep, mulberry32, lerp } from '../core/util.js';
import { seg7 } from '../core/kit.js';
import { buildAssembly } from './thermostat.js';

// radiator dimensions (metres)
export const RAD = { W: 1.0, H: 0.6, D: 0.102, y0: 0.15, zBack: 0.04 };
RAD.zFront = RAD.zBack + RAD.D;
export const HKV_POS = new THREE.Vector3(0.0, RAD.y0 + 0.43, RAD.zFront + 0.011);
export const VALVE_POS = new THREE.Vector3(RAD.W / 2 + 0.057, RAD.y0 + RAD.H - 0.05, RAD.zBack + RAD.D / 2);


// Profil-Heizkörper (1,0 × 0,6 m) mit Heizkostenverteiler und Thermostatventil rechts – in eine Szene mit Wand bei z = 0 und Boden bei y = 0.
export function heizkoerper(scene) {
  const rnd = mulberry32(1204);
  // ---------- radiator
  const enamel = new THREE.MeshPhysicalMaterial({ color: 0xf3f2ee, roughness: 0.3, clearcoat: 0.55, clearcoatRoughness: 0.22 });
  const rad = new THREE.Group(); scene.add(rad);
  const { W, H, D, y0, zBack, zFront } = RAD;
  {
    const nx = 900, ny = 72, pitch = W / 30;
    const g = new THREE.PlaneGeometry(W, H, nx, ny); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i) + H / 2;
      const u = (((x + W / 2) / pitch) % 1 + 1) % 1; const d = Math.abs(u - 0.5);
      const groove = 1 - sstep(0.145, 0.225, d);
      const my = sstep(0.022, 0.05, y) * (1 - sstep(H - 0.05, H - 0.022, y));
      const edge = Math.min(x + W / 2, W / 2 - x, y, H - y);
      const rim = 1 - sstep(0, 0.006, edge);
      p.setZ(i, -0.0058 * groove * my - 0.005 * rim * rim);
    }
    g.computeVertexNormals();
    const front = new THREE.Mesh(g, enamel); front.position.set(0, y0 + H / 2, zFront); front.castShadow = true; front.receiveShadow = true; rad.add(front);
  }
  const body = new THREE.Mesh(new THREE.BoxGeometry(W - 0.004, H - 0.01, D - 0.007), enamel); body.position.set(0, y0 + H / 2, zBack + (D - 0.007) / 2); body.castShadow = true; rad.add(body);
  for (const s of [-1, 1]) { const side = new THREE.Mesh(new RoundedBoxGeometry(0.004, H + 0.004, D + 0.004, 3, 0.0016), enamel); side.position.set(s * (W / 2 + 0.0005), y0 + H / 2, zBack + D / 2); side.castShadow = true; side.receiveShadow = true; rad.add(side); }
  {
    const shape = new THREE.Shape(); const hw = W / 2 + 0.002, hd = D / 2 + 0.002;
    shape.moveTo(-hw, -hd); shape.lineTo(hw, -hd); shape.lineTo(hw, hd); shape.lineTo(-hw, hd); shape.closePath();
    const pitch = 0.0086, n = Math.floor((W - 0.03) / pitch);
    for (const zc of [-0.0235, 0.0235]) for (let i = 0; i < n; i++) {
      const xc = -((n - 1) * pitch) / 2 + i * pitch; const h = new THREE.Path();
      h.moveTo(xc - 0.0024, zc - 0.017); h.lineTo(xc + 0.0024, zc - 0.017); h.lineTo(xc + 0.0024, zc + 0.017); h.lineTo(xc - 0.0024, zc + 0.017); h.closePath(); shape.holes.push(h);
    }
    const g = new THREE.ExtrudeGeometry(shape, { depth: 0.0016, bevelEnabled: false }); g.rotateX(-Math.PI / 2);
    const grille = new THREE.Mesh(g, enamel); grille.position.set(0, y0 + H + 0.0005, zBack + D / 2); grille.castShadow = true; grille.receiveShadow = true; rad.add(grille);
    const dark = new THREE.Mesh(new THREE.BoxGeometry(W - 0.01, 0.004, D - 0.01), new THREE.MeshStandardMaterial({ color: 0x08090a, roughness: 1 })); dark.position.set(0, y0 + H - 0.006, zBack + D / 2); rad.add(dark);
  }

  // ---------- heat cost allocator (Heizkostenverteiler) with LCD
  const hkv = new THREE.Group(); hkv.position.copy(HKV_POS); scene.add(hkv);
  const hkvBody = new THREE.Mesh(new RoundedBoxGeometry(0.040, 0.078, 0.022, 4, 0.0052), new THREE.MeshPhysicalMaterial({ color: 0xf0efe9, roughness: 0.5, clearcoat: 0.1 })); hkvBody.castShadow = true; hkvBody.receiveShadow = true; hkv.add(hkvBody);
  const bezel = new THREE.Mesh(new RoundedBoxGeometry(0.0326, 0.0166, 0.002, 2, 0.0008), new THREE.MeshStandardMaterial({ color: 0x1b1d20, roughness: 0.35 })); bezel.position.set(0, 0.0185, 0.0105); hkv.add(bezel);
  const lcdCv = document.createElement('canvas'); lcdCv.width = 512; lcdCv.height = 240; const lg = lcdCv.getContext('2d');
  const lcdTex = new THREE.CanvasTexture(lcdCv); lcdTex.colorSpace = THREE.SRGBColorSpace; lcdTex.anisotropy = 8;
  const lcd = new THREE.Mesh(new THREE.PlaneGeometry(0.0300, 0.0140), new THREE.MeshStandardMaterial({ map: lcdTex, roughness: 0.25, metalness: 0.0 })); lcd.position.set(0, 0.0185, 0.01156); hkv.add(lcd);
  const label = canvasTex(512, 512, (g, Wc, Hc) => {
    g.clearRect(0, 0, Wc, Hc); g.fillStyle = '#5d636c'; g.textAlign = 'center';
    g.font = "600 44px 'FF Plex Mono'"; g.fillText('HEIZKOSTEN', Wc / 2, 150); g.fillText('VERTEILER', Wc / 2, 204);
    g.font = "500 30px 'FF Plex Mono'"; g.fillStyle = '#8a9099'; g.fillText('Nr. 2026 1204', Wc / 2, 290);
    g.strokeStyle = '#b9bdc4'; g.lineWidth = 4; g.strokeRect(120, 330, 272, 96);
    for (let i = 0; i < 22; i++) { g.fillStyle = '#3a3e45'; const w = 3 + ((i * 7) % 4) * 2; g.fillRect(140 + i * 10.6, 344, w, 68); }
  });
  const lab = new THREE.Mesh(new THREE.PlaneGeometry(0.030, 0.030), new THREE.MeshStandardMaterial({ map: label, transparent: true, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); lab.position.set(0, -0.012, 0.01105); hkv.add(lab);
  const seal = new THREE.Mesh(new THREE.CylinderGeometry(0.0022, 0.0022, 0.0012, 24), new THREE.MeshStandardMaterial({ color: 0x9a2c18, roughness: 0.5 })); seal.rotation.x = Math.PI / 2; seal.position.set(0, -0.0325, 0.0112); hkv.add(seal);
  let lastN = -1;
  const setCounter = (n) => {
    n = Math.floor(n); if (n === lastN) return; lastN = n;
    lg.fillStyle = '#aab6a2'; lg.fillRect(0, 0, 512, 240);
    const s = String(n).padStart(5, '0');
    for (let i = 0; i < 5; i++) seg7(lg, 46 + i * 86, 44, 62, 150, Number(s[i]), '#161a15', 'rgba(22,26,21,0.07)');
    lg.fillStyle = '#161a15'; lg.font = "600 26px 'FF Plex Mono'"; lg.textAlign = 'right'; lg.fillText('EINH.', 500, 228);
    lcdTex.needsUpdate = true;
  };
  setCounter(2381);

  // ---------- thermostat valve on the right side
  const asm = buildAssembly({ pipeLen: VALVE_POS.y - 0.045, inner: false });
  asm.group.position.copy(VALVE_POS); scene.add(asm.group);
  const rosette = new THREE.Mesh(new THREE.CylinderGeometry(0.021, 0.024, 0.008, 40), new THREE.MeshStandardMaterial({ color: 0xe9e7e1, roughness: 0.45 })); rosette.position.set(VALVE_POS.x, 0.004, VALVE_POS.z); rosette.castShadow = true; scene.add(rosette);

  return { asm, setCounter, hkv };
}
