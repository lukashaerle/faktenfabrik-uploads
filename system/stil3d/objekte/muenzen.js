// Münzen und Münzglas. Maße in Metern wie echt (Euro-Münzen Ø 16,25–25,75 mm, Dicke ca. 1,7–2,4 mm).
// Bewusst OHNE echte Münzbilder (keine Nachbildung der Euro-Motive): neutrales Prägerelief mit Rand und Sternenkranz-Andeutung.
// coins(n)  → InstancedMesh; coinSet(mesh, i, pos, rotEuler, d) setzt Münze i. Farben: gold (10–50 ct), kupfer (1–5 ct), silber.
// glas()    → Schraubglas (Ø 12 cm, Höhe 17 cm) mit halbdurchsichtiger Wand, optional Deckel und Füllung.
// schale()  → flache Münzschale (Ø 10 cm). muenzstapel(n) → Positionen für einen Stapel.
import * as THREE from 'three';
import { revolveX, fillet, canvasTex, mulberry32 } from '../core/util.js';
import { M } from '../core/kit.js';

export const MUENZE = {
  farben: { gold: 0xd9b45e, kupfer: 0xbf7a4f, silber: 0xcfd2d6 },
  d: [0.01625, 0.01875, 0.02125, 0.01975, 0.02225, 0.02425, 0.02325, 0.02575],      // 1 ct … 2 €
  f: ['kupfer', 'kupfer', 'kupfer', 'gold', 'gold', 'gold', 'silber', 'silber'],
};

let RELIEF = null;
function relief() {
  if (RELIEF) return RELIEF;
  RELIEF = canvasTex(512, 512, (g, W, H) => {
    g.fillStyle = '#7a7a7a'; g.fillRect(0, 0, W, H);
    const cx = W / 2, cy = H / 2;
    g.strokeStyle = '#e8e8e8'; g.lineWidth = 22; g.beginPath(); g.arc(cx, cy, W * 0.455, 0, 6.3); g.stroke();      // Rand
    g.strokeStyle = '#505050'; g.lineWidth = 6; g.beginPath(); g.arc(cx, cy, W * 0.42, 0, 6.3); g.stroke();
    g.fillStyle = '#d0d0d0';
    for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2; const x = cx + Math.cos(a) * W * 0.37, y = cy + Math.sin(a) * W * 0.37; star(g, x, y, 13); }
    g.fillStyle = '#c4c4c4'; g.font = '900 150px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    const rnd = mulberry32(7);
    for (let i = 0; i < 900; i++) { const a = rnd() * 6.3, r = rnd() * W * 0.3; g.fillStyle = `rgba(${rnd() < 0.5 ? '220,220,220' : '60,60,60'},0.25)`; g.fillRect(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 3, 3); }
    g.beginPath(); g.arc(cx, cy, W * 0.16, 0, 6.3); g.fillStyle = '#b4b4b4'; g.fill();
    g.beginPath(); g.arc(cx, cy, W * 0.12, 0, 6.3); g.fillStyle = '#8a8a8a'; g.fill();
  }, { srgb: false });
  return RELIEF;
}
function star(g, x, y, r) { g.beginPath(); for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2 - Math.PI / 2, rr = i % 2 ? r * 0.45 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); g.fill(); }

// Einheits-Münze: Ø 1, Dicke 0.092 (wird pro Münze mit dem Durchmesser skaliert), Achse = y (liegt flach)
let GEO = null;
export function coinGeo() {
  if (GEO) return GEO;
  const h = 0.092, r = 0.5;
  const prof = fillet([[-h / 2, 0], [-h / 2, r * 0.96], [-h / 2 + 0.012, r], [h / 2 - 0.012, r], [h / 2, r * 0.96], [h / 2, 0]], 0.006, 3);
  // Seiten als Rotationskörper, Flächen als Kreisscheiben (planare UV für das Relief)
  const side = revolveX(prof.slice(1, -1), 64); side.rotateZ(Math.PI / 2);
  const top = new THREE.CircleGeometry(r * 0.965, 64); top.rotateX(-Math.PI / 2); top.translate(0, h / 2, 0);
  const bot = new THREE.CircleGeometry(r * 0.965, 64); bot.rotateX(Math.PI / 2); bot.translate(0, -h / 2, 0);
  GEO = mergeSimple([side, top, bot]);
  return GEO;
}
function mergeSimple(geos) {
  let n = 0, ni = 0; for (const g of geos) { n += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; }
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2), idx = []; let o = 0;
  for (const g of geos) {
    if (!g.attributes.normal) g.computeVertexNormals();
    pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3); uv.set(g.attributes.uv.array, o * 2);
    if (g.index) for (let i = 0; i < g.index.count; i++) idx.push(g.index.getX(i) + o); else for (let i = 0; i < g.attributes.position.count; i++) idx.push(i + o);
    o += g.attributes.position.count;
  }
  const r = new THREE.BufferGeometry(); r.setAttribute('position', new THREE.BufferAttribute(pos, 3)); r.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); r.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); r.setIndex(idx); return r;
}

export function coins(n, { seed = 1, sorte = null } = {}) {
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 1.0, roughness: 0.46, bumpMap: relief(), bumpScale: 0.9 });
  const m = new THREE.InstancedMesh(coinGeo(), mat, n); m.castShadow = true; m.receiveShadow = true;
  const rnd = mulberry32(seed); const col = new THREE.Color();
  m.userData.d = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const k = sorte != null ? sorte : Math.floor(rnd() * 8);
    m.userData.d[i] = MUENZE.d[k];
    col.setHex(MUENZE.farben[MUENZE.f[k]]); col.offsetHSL(0, 0, (rnd() - 0.5) * 0.06); m.setColorAt(i, col);
    coinHide(m, i);
  }
  m.instanceColor.needsUpdate = true; m.frustumCulled = false;
  return m;
}
const _o = new THREE.Object3D();
export function coinSet(m, i, x, y, z, rx = 0, ry = 0, rz = 0, s = 1) {
  _o.position.set(x, y, z); _o.rotation.set(rx, ry, rz); _o.scale.setScalar(m.userData.d[i] * s); _o.updateMatrix(); m.setMatrixAt(i, _o.matrix); m.instanceMatrix.needsUpdate = true;
}
export function coinHide(m, i) { _o.position.set(0, -50, 0); _o.scale.setScalar(1e-5); _o.updateMatrix(); m.setMatrixAt(i, _o.matrix); m.instanceMatrix.needsUpdate = true; }
export const dicke = (m, i) => m.userData.d[i] * 0.092;

// Stapel: n Münzen gleicher Sorte, leicht versetzt. Gibt Liste [x, y, z, ry] (y = Mitte der Münze)
export function muenzstapel(n, x, z, { y0 = 0, d = 0.02325, seed = 3 } = {}) {
  const rnd = mulberry32(seed), out = []; const h = d * 0.092;
  for (let i = 0; i < n; i++) out.push([x + (rnd() - 0.5) * 0.0012, y0 + h * (i + 0.5), z + (rnd() - 0.5) * 0.0012, rnd() * 6.3]);
  return out;
}

// ---------- Schraubglas mit Münzen
export function glas({ deckel = true, fuell = 0.8, n = 260, seed = 11, liegend = false } = {}) {
  if (liegend) {          // Glas liegt (rotation.z = -PI/2): Münzen in der unteren Hälfte (lokal +x = unten)
    const g = glas({ deckel, fuell: 0, n: 1, seed });
    const R = 0.06, C = coins(n, { seed }); const rnd = mulberry32(seed + 9);
    for (let i = 0; i < n; i++) {
      const ax = 0.012 + rnd() * 0.13 * Math.min(1, 0.55 + (i / n));
      const a = (rnd() - 0.5) * 2.0, rr = (R - 0.016) * (0.55 + 0.45 * Math.sqrt(rnd()));
      coinSet(C, i, Math.cos(a) * rr, ax, Math.sin(a) * rr, rnd() * 6.3, (rnd() - 0.5) * 0.5, Math.PI / 2 + a * 0.8 + (rnd() - 0.5) * 0.5);
    }
    g.add(C); g.userData.coins.visible = false; return g;
  }
  const g = new THREE.Group();
  const R = 0.06, Hh = 0.17;
  const prof = fillet([[0, 0], [0, R - 0.008, 0.008], [0.004, R, 0.006], [Hh - 0.03, R, 0.02], [Hh - 0.016, R - 0.012, 0.006], [Hh - 0.004, R - 0.012, 0.002], [Hh, R - 0.0115], [Hh, R - 0.015], [Hh - 0.016, R - 0.0155], [Hh - 0.03, R - 0.0035], [0.006, R - 0.0035], [0.0045, 0]], 0.002, 4);
  const geo = revolveX(prof, 96); geo.rotateZ(Math.PI / 2);
  const wand = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ color: 0xe6f0ec, roughness: 0.1, metalness: 0, transparent: true, opacity: 0.1, clearcoat: 0.7, clearcoatRoughness: 0.08, depthWrite: false, side: THREE.DoubleSide, envMapIntensity: 0.55 }));
  wand.renderOrder = 2; g.add(wand);
  const boden = new THREE.Mesh(new THREE.CylinderGeometry(R - 0.004, R - 0.006, 0.005, 64), new THREE.MeshPhysicalMaterial({ color: 0xcfe3dc, roughness: 0.2, transparent: true, opacity: 0.45, clearcoat: 1 }));
  boden.position.y = 0.0025; g.add(boden);
  // Füllung
  const C = coins(n, { seed });
  const rnd = mulberry32(seed + 5); const top = 0.006 + (Hh - 0.04) * fuell;
  const lag = [];
  for (let i = 0; i < n; i++) { const y = 0.006 + (top - 0.006) * Math.pow((i + rnd()) / n, 0.9); lag.push(y); }
  for (let i = 0; i < n; i++) {
    const a = rnd() * 6.3, rr = Math.sqrt(rnd()) * (R - 0.015);
    coinSet(C, i, Math.cos(a) * rr, lag[i], Math.sin(a) * rr, (rnd() - 0.5) * 1.3, rnd() * 6.3, (rnd() - 0.5) * 1.3);
  }
  g.add(C);
  let lid = null;
  if (deckel) {
    lid = new THREE.Group();
    const cap = new THREE.Mesh(revolveXUp(fillet([[0, 0], [0, R - 0.006, 0.002], [0.018, R - 0.006, 0.003], [0.02, R - 0.009, 0.002], [0.02, 0]], 0.0015, 3)), M.metall(0xc0442f, { metalness: 0.6, roughness: 0.42 }));
    cap.castShadow = true; lid.add(cap); lid.position.y = Hh - 0.017; g.add(lid);
  }
  g.traverse((o) => { if (o.isMesh && o !== wand) { o.castShadow = true; o.receiveShadow = true; } });
  g.userData = { R, H: Hh, coins: C, deckel: lid, wand };
  return g;
}
function revolveXUp(p) { const g = revolveX(p, 96); g.rotateZ(Math.PI / 2); return g; }

// ---------- flache Münzschale (Holz), Ø 10 cm
export function schale({ farbe = 0x6b4a32 } = {}) {
  const prof = fillet([[0, 0], [0, 0.05, 0.004], [0.012, 0.052, 0.002], [0.012, 0.047, 0.002], [0.004, 0.045, 0.003], [0.004, 0]], 0.0015, 4);
  const geo = revolveX(prof, 96); geo.rotateZ(Math.PI / 2);
  const holz = canvasTex(512, 512, (g, W, H) => { const rnd = mulberry32(4); g.fillStyle = '#8a6040'; g.fillRect(0, 0, W, H); for (let i = 0; i < 160; i++) { g.strokeStyle = `rgba(${rnd() < 0.5 ? '50,30,15' : '200,150,100'},${0.08 + rnd() * 0.1})`; g.lineWidth = 1 + rnd() * 3; const y = rnd() * H; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(W * 0.3, y + 10 * (rnd() - 0.5), W * 0.7, y + 10 * (rnd() - 0.5), W, y); g.stroke(); } });
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: farbe, map: holz, roughness: 0.55 }));
  m.castShadow = m.receiveShadow = true; return m;
}
