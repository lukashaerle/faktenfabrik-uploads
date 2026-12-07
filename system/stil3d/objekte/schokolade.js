// Schokolade: Tafel (16 × 8 × 0,9 cm, 4 × 6 Stücke) mit Reif-Schicht (Fett- oder Zuckerreif, stufenlos) und Kondenstropfen,
// Schoko-Nikolaus (15 cm, untere Hälfte ausgepackt, mit Reif). Fantasie-Packung ohne Marke. Maße in Metern.
import * as THREE from 'three';
import { M, schrift, RoundedBoxGeometry } from '../core/kit.js';
import { canvasTex, mulberry32, revolveX, fillet } from '../core/util.js';

const sh = (g) => { g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g; };
const SCHOKO = () => new THREE.MeshPhysicalMaterial({ color: 0x4a2a1a, roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.35, sheen: 0.3, sheenColor: new THREE.Color(0x8a5a3a) });

function reifTex(seed, art) {
  return canvasTex(1024, 1024, (c, W, H) => {
    const rnd = mulberry32(seed); c.clearRect(0, 0, W, H);
    const n = art === 'zucker' ? 9000 : 140;
    for (let i = 0; i < n; i++) {
      const x = rnd() * W, y = rnd() * H;
      if (art === 'zucker') { c.fillStyle = `rgba(235,232,226,${0.35 + rnd() * 0.5})`; c.fillRect(x, y, 2 + rnd() * 3, 2 + rnd() * 3); }
      else { const r = 20 + rnd() * 90; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(226,220,210,${0.55 + rnd() * 0.3})`); g.addColorStop(1, 'rgba(226,220,210,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 6.3); c.fill(); }
    }
  });
}

// userData: setReif(k), setTropfen(k), anker (Mitte oben), W, D, H
export function tafel({ art = 'fett', seed = 3, papier = true } = {}) {
  const g = new THREE.Group();
  const W = 0.16, D = 0.08, H = 0.009, nx = 6, nz = 4;
  const mat = SCHOKO();
  const basis = new THREE.Mesh(new RoundedBoxGeometry(W, H * 0.45, D, 3, 0.0015), mat); basis.position.y = H * 0.225; g.add(basis);
  const sw = W / nx, sd = D / nz;
  const stueck = new THREE.InstancedMesh(new RoundedBoxGeometry(sw - 0.002, H * 0.6, sd - 0.002, 3, 0.0018), mat, nx * nz);
  const o = new THREE.Object3D(); let i = 0;
  for (let a = 0; a < nx; a++) for (let b = 0; b < nz; b++) { o.position.set(-W / 2 + sw * (a + 0.5), H * 0.6, -D / 2 + sd * (b + 0.5)); o.updateMatrix(); stueck.setMatrixAt(i++, o.matrix); }
  g.add(stueck);
  // Reif-Schicht: knapp über den Stücken
  const rm = new THREE.MeshStandardMaterial({ map: reifTex(seed, art), transparent: true, opacity: 0, roughness: 0.95, depthWrite: false });
  const reif = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.002, D - 0.002), rm); reif.rotation.x = -Math.PI / 2; reif.position.y = H * 0.9 + 0.0003; g.add(reif);
  // Kondenstropfen
  const rnd = mulberry32(seed + 9), nt = 70;
  const tr = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 12, 8), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, transparent: true, opacity: 0.55, clearcoat: 1 }), nt);
  const tp = []; for (let k = 0; k < nt; k++) tp.push([(rnd() - 0.5) * (W - 0.01), H * 0.9 + 0.0004, (rnd() - 0.5) * (D - 0.01), 0.0008 + rnd() * 0.0016]);
  g.add(tr);
  // Papier-Banderole am rechten Ende (aufgerissen)
  if (papier) {
    const pap = canvasTex(512, 256, (c, Wt, Ht) => { c.fillStyle = '#7a1f2b'; c.fillRect(0, 0, Wt, Ht); c.fillStyle = '#e8c76a'; c.fillRect(0, Ht * 0.72, Wt, 10); schrift(c, 'Vollmilch', Wt / 2, Ht * 0.42, { size: 70, weight: 900, color: '#f5ead7' }); });
    const b = new THREE.Mesh(new RoundedBoxGeometry(0.05, H + 0.004, D + 0.004, 2, 0.001), new THREE.MeshStandardMaterial({ map: pap, roughness: 0.7 }));
    b.position.set(W / 2 - 0.025, (H + 0.004) / 2, 0); g.add(b);
    const folie = new THREE.Mesh(new THREE.BoxGeometry(0.012, H + 0.0025, D + 0.0025), M.metall(0xd8dbe0, { roughness: 0.35 })); folie.position.set(W / 2 - 0.056, (H + 0.0025) / 2, 0); g.add(folie);
  }
  sh(g); reif.castShadow = false; tr.castShadow = false;
  const setReif = (k) => { rm.opacity = Math.min(1, Math.max(0, k)) * 0.95; reif.visible = k > 0.002; };
  const setTropfen = (k) => { for (let j = 0; j < nt; j++) { const [x, y, z, r] = tp[j]; o.position.set(x, y, z); const s = r * Math.min(1, Math.max(0, k * 1.6 - j / nt * 0.6)); o.scale.set(s, s * 0.55, s); o.updateMatrix(); tr.setMatrixAt(j, o.matrix); } tr.instanceMatrix.needsUpdate = true; tr.visible = k > 0.002; };
  setReif(0); setTropfen(0);
  const anker = new THREE.Object3D(); anker.position.set(-0.02, H, 0); g.add(anker);
  g.userData = { setReif, setTropfen, anker, W, D, H };
  return g;
}

// ---------- Schoko-Nikolaus (15 cm): Körper, Kopf, Mütze mit Bommel. Folie oben (Mütze, Gesicht, Bart), unten ausgepackt mit Reif.
// userData.setReif(k), anker (ausgepackter Bauch), folieAnker, hoehe
export function nikolaus({ seed = 5 } = {}) {
  const g = new THREE.Group();
  // Profil [Höhe, Radius]: Fuß, Bauch, Arme/Schultern, Hals, Kopf, Mütze
  const prof = fillet([[0, 0], [0, 0.03, 0.003], [0.004, 0.032, 0.003], [0.035, 0.033, 0.01], [0.062, 0.029, 0.008], [0.078, 0.022, 0.006], [0.086, 0.017, 0.004],
    [0.094, 0.019, 0.005], [0.104, 0.021, 0.006], [0.114, 0.018, 0.004], [0.118, 0.016, 0.002], [0.122, 0.0155, 0.002], [0.142, 0.006, 0.003], [0.148, 0.0025], [0.149, 0]], 0.0025, 6);
  const mk = (pr, mat) => { const geo = revolveX(pr, 80); geo.rotateZ(Math.PI / 2); const m = new THREE.Mesh(geo, mat); g.add(m); return { m, geo }; };
  mk(prof, SCHOKO());
  // Folie ab Höhe 0.06: Textur mit Mantel (rot), Gürtel, Bart (weiß), Gesicht (hautfarben, Augen), Mützenrand (weiß), Mütze (rot)
  const H0 = 0.058, H1 = 0.149;
  const fprof = prof.filter((p) => p[0] >= H0).map((p) => [p[0], p[1] + 0.0009]); fprof.unshift([H0, 0.0298]);
  const vy = (h) => 1 - (h - H0) / (H1 - H0);   // Canvas oben = Mützenspitze
  const ftex = canvasTex(1024, 1024, (c, W, H) => {
    const rnd = mulberry32(seed);
    const band = (h0, h1, col) => { c.fillStyle = col; c.fillRect(0, vy(h1) * H, W, (vy(h0) - vy(h1)) * H); };
    band(H0, H1, '#c4202c');
    band(0.064, 0.069, '#2a1c14');                         // Gürtel
    c.fillStyle = '#e9c27a'; c.fillRect(W * 0.21, vy(0.069) * H, W * 0.08, (vy(0.064) - vy(0.069)) * H);
    // Bart + Gesicht auf der Vorderseite (u ≈ 0.25)
    const cx = W * 0.25;
    c.fillStyle = '#f4efe6'; c.beginPath(); c.ellipse(cx, vy(0.093) * H, W * 0.15, (vy(0.08) - vy(0.106)) * H * 0.62, 0, 0, 6.3); c.fill();
    c.fillStyle = '#f1c7a8'; c.beginPath(); c.ellipse(cx, vy(0.108) * H, W * 0.1, (vy(0.103) - vy(0.115)) * H * 0.7, 0, 0, 6.3); c.fill();
    c.fillStyle = '#1b1410'; [-1, 1].forEach((d) => { c.beginPath(); c.arc(cx + d * W * 0.035, vy(0.11) * H, 7, 0, 6.3); c.fill(); });
    c.fillStyle = '#e07a6a'; c.beginPath(); c.arc(cx, vy(0.106) * H, 9, 0, 6.3); c.fill();
    band(0.116, 0.122, '#f4efe6');                          // Mützenrand
    for (let i = 0; i < 500; i++) { c.strokeStyle = `rgba(255,255,255,${0.05 + rnd() * 0.12})`; c.lineWidth = 1 + rnd() * 2; c.beginPath(); const x = rnd() * W, y = rnd() * H; c.moveTo(x, y); c.lineTo(x + (rnd() - 0.5) * 70, y + (rnd() - 0.5) * 70); c.stroke(); }
  });
  const fgeo = revolveX(fprof, 80); fgeo.rotateZ(Math.PI / 2);
  const pos = fgeo.attributes.position, uv = fgeo.attributes.uv;
  for (let i = 0; i < pos.count; i++) uv.setY(i, 1 - vy(pos.getY(i)));
  const folie = new THREE.Mesh(fgeo, new THREE.MeshStandardMaterial({ map: ftex, metalness: 0.6, roughness: 0.34 })); g.add(folie);
  const bommel = new THREE.Mesh(new THREE.SphereGeometry(0.006, 20, 14), M.papier(0xf4efe6)); bommel.position.y = 0.15; g.add(bommel);
  // Reif auf dem ausgepackten Teil
  const rm = new THREE.MeshStandardMaterial({ map: reifTex(seed + 2, 'fett'), transparent: true, opacity: 0, roughness: 0.95, depthWrite: false });
  const rprof = prof.filter((p) => p[0] <= H0 + 0.002).map((p) => [p[0], p[1] + 0.0004]);
  const rgeo = revolveX(rprof, 80); rgeo.rotateZ(Math.PI / 2);
  const reif = new THREE.Mesh(rgeo, rm); g.add(reif);
  sh(g); reif.castShadow = false;
  const anker = new THREE.Object3D(); anker.position.set(0, 0.03, 0.034); g.add(anker);
  const folieAnker = new THREE.Object3D(); folieAnker.position.set(0, 0.1, 0.02); g.add(folieAnker);
  g.userData = { setReif: (k) => { rm.opacity = Math.min(1, Math.max(0, k)) * 0.95; reif.visible = k > 0.002; }, anker, folieAnker, hoehe: 0.156 };
  return g;
}

// ---------- Thermometer-Streifen (Anzeige 12–20 °C), steht. userData.anker
export function thermometer() {
  const g = new THREE.Group();
  const tex = canvasTex(256, 1024, (c, W, H) => {
    c.fillStyle = '#f4f2ec'; c.fillRect(0, 0, W, H);
    for (let t = 0; t <= 30; t += 2) { const y = H * (0.92 - t / 30 * 0.84); c.fillStyle = '#2a2f3a'; c.fillRect(W * 0.55, y - 2, t % 10 ? W * 0.12 : W * 0.25, 4); if (t % 10 === 0) schrift(c, String(t), W * 0.3, y, { size: 44, weight: 800, color: '#2a2f3a' }); }
    c.fillStyle = 'rgba(47,158,90,0.35)'; c.fillRect(W * 0.08, H * (0.92 - 20 / 30 * 0.84), W * 0.84, H * (8 / 30 * 0.84));
  });
  const brett = new THREE.Mesh(new RoundedBoxGeometry(0.03, 0.12, 0.004, 2, 0.0015), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6 })); brett.position.y = 0.06; g.add(brett);
  const roehre = new THREE.Mesh(new THREE.CylinderGeometry(0.0015, 0.0015, 0.1, 12), new THREE.MeshStandardMaterial({ color: 0xc8322a, roughness: 0.4 })); roehre.position.set(0.006, 0.055, 0.0032); g.add(roehre);
  sh(g);
  const anker = new THREE.Object3D(); anker.position.set(0, 0.07, 0.004); g.add(anker);
  g.userData = { anker };
  return g;
}
