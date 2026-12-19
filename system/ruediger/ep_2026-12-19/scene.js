// Rüdiger #4 – Halten auf dem Zebrastreifen. Szene, Kamera, Einblendungen.
// Aufbau nach v4b. Zeiten = Wortzeiten der Plasa-Aufnahme (vo.mp3, ungekürzt) in P; abgespielt mit SPEED 1,06.
import * as THREE from 'three';
import { buildCityFns } from '../city.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const W = 1080, H = 1920, DUR = 36.0;
const glc = document.createElement('canvas'); glc.width = W; glc.height = H;
const renderer = new THREE.WebGLRenderer({ canvas: glc, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.12;
const out = document.createElement('canvas'); out.width = W; out.height = H; document.body.appendChild(out);
const ctx = out.getContext('2d');

await document.fonts.load('900 80px "FF Inter"'); await document.fonts.load('800 60px "FF Inter"'); // vor den Canvas-Texturen
const scene = new THREE.Scene();
const SKY = new THREE.Color('#8fc9ef'), SPACE = new THREE.Color('#05060c');
scene.background = SKY.clone();
const FOG = new THREE.Fog('#a9d6f2', 380, 1300); scene.fog = FOG;
const camera = new THREE.PerspectiveCamera(38, W / H, 0.5, 3000);
const hemi = new THREE.HemisphereLight('#dfeeff', '#8a9a6a', 1.45); scene.add(hemi);
const sun = new THREE.DirectionalLight('#ffe7c4', 2.8);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.4; sun.shadow.radius = 3;
scene.add(sun); scene.add(sun.target);

const C = buildCityFns(THREE, scene);
const { S, R, ROADW, LANE, lam, rnd } = C;
C.buildGround(0, 0, 6000);
const groundMesh = scene.children[scene.children.length - 1];
C.buildCity(0, 0, R, true);

// ---------- Bühne: Zebrastreifen bei x=22, Häuserblock im Norden wird zum offenen Platz, Café im Süden
const ZX = 22;
{
  const ims = scene.children.filter(o => o.isInstancedMesh), hm = ims.find(o => o.material.map), rm = ims.find(o => o !== hm && o.count === hm.count && o.geometry.type === 'CylinderGeometry');
  const a = new THREE.Matrix4(), p = new THREE.Vector3(), z0 = new THREE.Matrix4().makeScale(0, 0, 0);
  for (let i = 0; i < hm.count; i++) { hm.getMatrixAt(i, a); p.setFromMatrixPosition(a); if (p.x > 5 && p.x < 83 && p.z < -5 && p.z > -39) { hm.setMatrixAt(i, z0); rm.setMatrixAt(i, z0); } }
}
// ---------- Fahrzeuge (Welt-Zeit = P, also Wortzeit der Aufnahme)
const T = { stop: 8.75, brille: 3.95, kaffee: 10.75, oma: 12.0, treppe: 13.4, rutsche: 14.75, rad: 15.55, markt: 18.6, zettel: 22.9 };
const LZ = LANE;
const vehicles = [];
const carCols = ['#d9483b', '#2f6fd6', '#f2f2f2', '#2b2f36', '#e8c13a', '#3aa35b', '#8a8f98', '#c7c9cc', '#6a3fb0', '#e07a2f', '#1f9ab0'];
function dirOf(k) { return [[0, -1], [1, 0], [0, 1], [-1, 0]][k]; }
function rightOf(d) { return [-d[1], d[0]]; }
function add(v) { vehicles.push(v); return v; }
const col = () => carCols[Math.floor(rnd() * carCols.length)];
const ruedi = add({ type: 'ruedi', x: ZX, z: LZ, k: 1, kind: 'drive' });
for (const [tc, c] of [[0.9, '#d9483b'], [2.2, '#f2f2f2'], [3.3, '#2f6fd6'], [4.6, '#e8c13a']]) add({ z: -LZ, k: 3, color: c, kind: 'flow', tc, x: 0 }); // Gegenverkehr während der Fahrt
add({ x: 16.7, z: LZ, k: 1, color: '#2f6fd6', kind: 'stau', t0: 9.3 }); add({ type: 'bus', x: 8.0, z: LZ, k: 1, kind: 'stau', t0: 9.6 });
['#e8c13a', '#d9483b', '#8a8f98', '#3aa35b', '#2b2f36', '#e07a2f', '#f2f2f2'].forEach((c, n) => add({ type: n === 2 ? 'taxi' : undefined, x: -8.2 - n * 5.6, z: LZ, k: 1, color: n === 2 ? '#efe2b8' : c, kind: 'stau', t0: 9.8 + n * 0.1 }));
add({ type: 'truck', x: 34.5, z: -LZ, k: 3, kind: 'stau', t0: 9.5 });
['#3aa35b', '#d9483b', '#c7c9cc', '#e8c13a', '#2f6fd6', '#f2f2f2'].forEach((c, n) => add({ x: 53.2 + n * 5.6, z: -LZ, k: 3, color: c, kind: 'stau', t0: 9.8 + n * 0.1 }));
for (let x = -S * 6 + 7; x < S * 6; x += 5.4) { const cx = Math.round(x / S) * S; if (Math.abs(x - cx) < ROADW / 2 + 3 || (x > 3 && x < 41)) continue; add({ x, z: 4.45, k: 1, color: col(), kind: 'static' }); add({ x: x + 1.7, z: -4.45, k: 3, color: col(), kind: 'static' }); }
function queuePos(cx, cz, k, i) { const d = dirOf(k), r = rightOf(d); const back = 7.6 + 2.1 + i * 5.7; return [cx - d[0] * back + r[0] * LANE, cz - d[1] * back + r[1] * LANE]; }
for (let i = -R; i <= R; i++) for (let j = -R; j <= R; j++) for (let k = 0; k < 4; k++) { if (j === 0 && (k === 1 || k === 3)) continue; for (let n = 0; n < 4; n++) { const [x, z] = queuePos(i * S, j * S, k, n); if (rnd() < 0.6) add({ x, z, k, color: col(), kind: 'pop', t0: 12.1 }); } }

// Geometrie
const geo = {
  car: (() => { const b = new RoundedBoxGeometry(4.2, 0.9, 1.9, 3, 0.28); b.translate(0, 0.78, 0); const c = new RoundedBoxGeometry(2.4, 0.78, 1.72, 3, 0.22); c.translate(-0.25, 1.5, 0); return { b, c }; })(),
  ruedi: (() => { const b = new RoundedBoxGeometry(4.6, 0.95, 1.95, 3, 0.3); b.translate(0, 0.8, 0); const c = new RoundedBoxGeometry(3.1, 0.8, 1.76, 3, 0.2); c.translate(-0.55, 1.6, 0); return { b, c }; })(),
};
const wheel = new THREE.CylinderGeometry(0.38, 0.38, 0.3, 12); wheel.rotateX(Math.PI / 2);
const cars = vehicles.filter(v => v.type === undefined || v.type === 'car' || v.type === 'taxi');
const NC = cars.length;
const iBody = new THREE.InstancedMesh(geo.car.b, new THREE.MeshPhongMaterial({ color: '#ffffff', shininess: 45, specular: '#444444' }), NC); iBody.castShadow = true; iBody.receiveShadow = true;
const iCab = new THREE.InstancedMesh(geo.car.c, new THREE.MeshPhongMaterial({ color: '#ffffff', shininess: 80, specular: '#556677' }), NC); iCab.castShadow = true;
const iWh = new THREE.InstancedMesh(wheel, lam('#222222'), NC * 4);
scene.add(iBody, iCab, iWh);
const tmpC = new THREE.Color();
cars.forEach((c, i) => { iBody.setColorAt(i, tmpC.set(c.color)); iCab.setColorAt(i, tmpC.set('#26303b').lerp(new THREE.Color(c.color), 0.12)); });
iBody.instanceColor.needsUpdate = true; iCab.instanceColor.needsUpdate = true;
const m4 = new THREE.Matrix4(), qq = new THREE.Quaternion(), ee = new THREE.Euler(), sc = new THREE.Vector3(), pv = new THREE.Vector3();
// Scheinwerfer und Rücklichter
const iHead = new THREE.InstancedMesh(new THREE.BoxGeometry(0.08, 0.2, 0.42), new THREE.MeshBasicMaterial({ color: '#fff4d6' }), NC * 2);
const iTail = new THREE.InstancedMesh(new THREE.BoxGeometry(0.08, 0.18, 0.4), new THREE.MeshBasicMaterial({ color: '#b3171b' }), NC * 2);
scene.add(iHead, iTail);
// Straßenlaternen an der Hauptstraße
{
  const pole = new THREE.CylinderGeometry(0.09, 0.12, 6.2, 8); pole.translate(0, 3.1, 0);
  const arm = new THREE.BoxGeometry(0.1, 0.1, 1.6); arm.translate(0, 6.1, 0.8);
  const lampG = new THREE.BoxGeometry(0.5, 0.18, 0.7); lampG.translate(0, 6.0, 1.5);
  const pos = []; for (let x = -S * 6 + 11; x < S * 6; x += 22) { const cx = Math.round(x / S) * S; if (Math.abs(x - cx) < 8) continue; for (const q of [[x, 5.6, -1], [x + 11, -5.6, 1]]) if (q[0] < 4 || q[0] > 85) pos.push(q); }
  for (const [g, c] of [[pole, '#3a3f46'], [arm, '#3a3f46'], [lampG, '#dfe6ea']]) {
    const im = new THREE.InstancedMesh(g, lam(c), pos.length); im.castShadow = true;
    pos.forEach(([x, z, sgn], i) => { m4.compose(pv.set(x, 0.35, z), qq.setFromEuler(ee.set(0, sgn > 0 ? Math.PI : 0, 0)), sc.set(1, 1, 1)); im.setMatrixAt(i, m4); }); scene.add(im);
  }
}
// Taxi-Schild
const taxiSign = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.32, 0.5), new THREE.MeshBasicMaterial({ color: '#ffe066' })); scene.add(taxiSign);

// Rüdigers Kombi (eigenes Modell mit Glas, damit man ihn sieht)
function mesh(g, c, o = {}) { const m = new THREE.Mesh(g, typeof c === 'string' ? lam(c) : c); m.castShadow = o.cast !== false; m.receiveShadow = true; return m; }
const rCar = new THREE.Group(); scene.add(rCar);
{
  rCar.add(mesh(geo.ruedi.b, '#7d8f55'));
  const glass = mesh(geo.ruedi.c, new THREE.MeshLambertMaterial({ color: '#cfe8f5', transparent: true, opacity: 0.38 }), { cast: false }); rCar.add(glass);
  const roof = mesh(new THREE.BoxGeometry(3.1, 0.08, 1.75), '#6c7c48'); roof.position.set(-0.55, 2.0, 0); rCar.add(roof);
  const rack = mesh(new THREE.BoxGeometry(2.4, 0.08, 1.3), '#333333'); rack.position.set(-0.6, 2.12, 0); rCar.add(rack);
  for (const [x, z] of [[1.45, 0.98], [1.45, -0.98], [-1.45, 0.98], [-1.45, -0.98]]) { const w = mesh(wheel, '#222'); w.position.set(x, 0.38, z); rCar.add(w); }
  const lightF = new THREE.MeshBasicMaterial({ color: '#fff6d0' });
  for (const z of [0.65, -0.65]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.2, 0.4), lightF); l.position.set(2.31, 0.95, z); rCar.add(l); }
}
// Bus
const busG = new THREE.Group(); scene.add(busG);
{
  const body = mesh(new THREE.BoxGeometry(11, 2.6, 2.5), '#f2c230'); body.position.y = 1.75; busG.add(body);
  const win = mesh(new THREE.BoxGeometry(10.2, 0.9, 2.52), '#2c3e50', { cast: false }); win.position.y = 2.35; busG.add(win);
  const front = mesh(new THREE.BoxGeometry(0.05, 1.5, 2.2), '#2c3e50', { cast: false }); front.position.set(5.51, 2.1, 0); busG.add(front);
  const roof = mesh(new THREE.BoxGeometry(10.6, 0.25, 2.3), '#e8e8e8'); roof.position.y = 3.15; busG.add(roof);
  for (const x of [3.6, -3.6]) for (const z of [1.15, -1.15]) { const w = mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.35, 12).rotateX(Math.PI / 2), '#222'); w.position.set(x, 0.5, z); busG.add(w); }
}
// Laster
const truckG = new THREE.Group(); scene.add(truckG);
{
  const cab = mesh(new THREE.BoxGeometry(2.3, 2.6, 2.4), '#d33b2c'); cab.position.set(3.3, 1.75, 0); truckG.add(cab);
  const ws = mesh(new THREE.BoxGeometry(0.05, 1.0, 2.1), '#2c3e50', { cast: false }); ws.position.set(4.46, 2.35, 0); truckG.add(ws);
  const box = mesh(new THREE.BoxGeometry(6.4, 3.2, 2.5), '#f0f0f0'); box.position.set(-1.1, 2.05, 0); truckG.add(box);
  const stripe = mesh(new THREE.BoxGeometry(6.42, 0.5, 2.52), '#2f6fd6', { cast: false }); stripe.position.set(-1.1, 1.3, 0); truckG.add(stripe);
  for (const x of [3.2, -0.5, -3.2]) for (const z of [1.15, -1.15]) { const w = mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.35, 12).rotateX(Math.PI / 2), '#222'); w.position.set(x, 0.5, z); truckG.add(w); }
}
const specials = { ruedi: rCar, bus: busG, truck: truckG };

// ---------- Rüdiger (Figur)
function makeRuediger(full = true) {
  const g = new THREE.Group();
  const skin = '#f0c29e';
  if (full) {
    for (const z of [0.14, -0.14]) { const leg = mesh(new THREE.BoxGeometry(0.26, 0.86, 0.24), '#3b3f48'); leg.position.set(0, 0.43, z); leg.name = 'leg'; g.add(leg); const shoe = mesh(new THREE.BoxGeometry(0.4, 0.14, 0.26), '#f2f2f2'); shoe.position.set(0.06, 0.07, z); g.add(shoe); }
    const belly = mesh(new THREE.SphereGeometry(0.42, 14, 12), '#4a77b8'); belly.scale.set(1.0, 1.05, 1.0); belly.position.set(0.04, 1.2, 0); g.add(belly);
  }
  const torso = mesh(new RoundedBoxGeometry(0.58, 0.74, 0.68, 3, 0.2), '#4a77b8'); torso.position.set(0, full ? 1.32 : 1.15, 0); g.add(torso);
  const vest = mesh(new RoundedBoxGeometry(0.62, 0.68, 0.72, 3, 0.2), '#ff7a12'); vest.position.copy(torso.position); vest.position.y += 0.02; g.add(vest);
  for (const dy of [-0.14, 0.12]) { const st = mesh(new THREE.BoxGeometry(0.62, 0.07, 0.72), '#f4f4f4', { cast: false }); st.position.copy(vest.position); st.position.y += dy; g.add(st); }
  if (full) for (const z of [0.42, -0.42]) { const arm = mesh(new THREE.BoxGeometry(0.2, 0.66, 0.2), '#4a77b8'); arm.position.set(0, 1.3, z); arm.name = 'arm'; g.add(arm); const hand = mesh(new THREE.SphereGeometry(0.11, 8, 8), skin); hand.position.set(0, 0.94, z); g.add(hand); }
  const hy = full ? 1.98 : 1.8;
  const head = mesh(new THREE.SphereGeometry(0.3, 18, 14), skin); head.scale.set(1, 1.08, 1); head.position.set(0.02, hy, 0); g.add(head);
  // Haarkranz (Glatze oben)
  const hair = mesh(new THREE.TorusGeometry(0.27, 0.07, 8, 20), '#8a8a8a'); hair.rotation.x = Math.PI / 2; hair.position.set(-0.02, hy - 0.02, 0); g.add(hair);
  const nose = mesh(new THREE.SphereGeometry(0.075, 10, 8), '#e9a885'); nose.position.set(0.31, hy - 0.02, 0); g.add(nose);
  const must = mesh(new THREE.BoxGeometry(0.1, 0.08, 0.34), '#6e6e6e'); must.position.set(0.3, hy - 0.12, 0); g.add(must);
  for (const z of [0.11, -0.11]) { const e = mesh(new THREE.SphereGeometry(0.04, 8, 8), '#1a1a1a', { cast: false }); e.position.set(0.28, hy + 0.08, z); g.add(e); const br = mesh(new THREE.BoxGeometry(0.04, 0.035, 0.12), '#555', { cast: false }); br.position.set(0.29, hy + 0.15, z); br.rotation.x = z > 0 ? -0.25 : 0.25; g.add(br); }
  for (const z of [0.3, -0.3]) { const ear = mesh(new THREE.SphereGeometry(0.07, 8, 8), skin); ear.position.set(0, hy, z); g.add(ear); }
  return g;
}
// ---------- Hilfen
const ease = t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
function canvasTex(w, h, fn) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); fn(g, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
function handset(g, cx, cy, s, color) { // Telefonhörer als eigene Zeichnung
  g.save(); g.translate(cx, cy); g.rotate(-Math.PI / 4); g.strokeStyle = color; g.fillStyle = color; g.lineWidth = s * 0.2; g.beginPath(); g.arc(0, s * 0.42, s * 0.62, Math.PI * 1.2, Math.PI * 1.8); g.stroke();
  for (const q of [-1, 1]) { g.save(); g.translate(q * s * 0.47, s * 0.1); g.rotate(q * 0.35); rr(g, -s * 0.17, -s * 0.14, s * 0.34, s * 0.36, s * 0.08); g.fill(); g.restore(); } g.restore();
}
const FF = '"FF Inter"';
// Einzelteile verbinden (Arme, Streben)
function rod(a, b, r, mat) { const d = b.clone().sub(a); const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, d.length(), 4, 10), mat); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); m.castShadow = true; return m; }

// ---------- Innenraum, Rüdiger am Steuer, sein Handy
rCar.traverse(o => { if (o.material && o.material.transparent) o.material.opacity = 0.16; if (o.position.y > 1.9) o.castShadow = false; }); // Glas klarer, Dach wirft keinen Schatten aufs Gesicht
const ruedSeat = makeRuediger(false); ruedSeat.scale.setScalar(0.9); ruedSeat.position.set(0.0, 0.0, -0.35); rCar.add(ruedSeat);
const SKIN = lam('#f0c29e'), SLEEVE = lam('#4a77b8');
{
  const dash = mesh(new RoundedBoxGeometry(0.42, 0.2, 1.62, 3, 0.07), '#2d3138'); dash.position.set(0.8, 1.27, 0); rCar.add(dash);
  const sw = mesh(new THREE.TorusGeometry(0.19, 0.028, 10, 28), '#15171b'); sw.rotation.y = Math.PI / 2; sw.rotation.z = 0; sw.position.set(0.5, 1.36, -0.35); rCar.add(sw);
  const hub = mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.04, 14).rotateZ(Math.PI / 2), '#2d3138'); hub.position.copy(sw.position); rCar.add(hub);
  const seat = mesh(new RoundedBoxGeometry(0.2, 0.75, 0.55, 3, 0.08), '#4a4e57'); seat.position.set(-0.42, 1.2, 0.4); rCar.add(seat);
  const seat2 = seat.clone(); seat2.position.z = -0.37; rCar.add(seat2);
  // rechter Arm am Lenkrad
  rCar.add(rod(V(0.05, 1.22, -0.06), V(0.28, 1.2, -0.08), 0.075, SLEEVE)); rCar.add(rod(V(0.28, 1.2, -0.08), V(0.46, 1.4, -0.2), 0.055, SKIN));
}
const RED = lam('#d8261c'), ALU = lam('#c9ced4'), DARK = lam('#2b2f36');
const puffTex = canvasTex(128, 128, g => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,0.95)'); r.addColorStop(0.5, 'rgba(255,255,255,0.5)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
function driver(parent, x, y, z, cap) { const g = new THREE.Group(); g.add(mesh(new THREE.SphereGeometry(0.26, 14, 12), '#f0c29e', { cast: false })); const b = mesh(new THREE.SphereGeometry(0.36, 12, 8, 0, 7, 0, 1.6), cap === '#22304a' ? '#4a6a9c' : '#ff7a12', { cast: false }); b.position.y = -0.55; g.add(b); const c = mesh(new THREE.CylinderGeometry(0.27, 0.28, 0.14, 14), cap, { cast: false }); c.position.y = 0.2; g.add(c); for (const q of [0.1, -0.1]) { const e = mesh(new THREE.SphereGeometry(0.04, 8, 8), '#111', { cast: false }); e.position.set(0.24, 0.02, q); g.add(e); const br = mesh(new THREE.BoxGeometry(0.04, 0.04, 0.13), '#4a2f1e', { cast: false }); br.position.set(0.25, 0.1, q); br.rotation.x = q > 0 ? -0.45 : 0.45; g.add(br); } const m = mesh(new THREE.SphereGeometry(0.07, 10, 8), '#7a1f1f', { cast: false }); m.position.set(0.23, -0.12, 0); m.scale.set(0.5, 1, 1.3); g.add(m); g.position.set(x, y, z); parent.add(g); return g; }

// ---------- Zebrastreifen mit Schild (Zeichen 350, beide Seiten)
{
  const patch = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.11, ROADW), lam('#4c5056')); patch.position.set(ZX, 0.055, 0); patch.receiveShadow = true; scene.add(patch);
  const WM = new THREE.MeshLambertMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 0.12 });
  for (let z = -4.5; z <= 4.5; z += 1) { const s = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.025, 0.52), WM); s.position.set(ZX, 0.122, z); s.receiveShadow = true; scene.add(s); }
  const st = canvasTex(512, 512, (g, w) => { g.fillStyle = '#0b4ea2'; rr(g, 0, 0, w, w, 36); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 12; rr(g, 14, 14, w - 28, w - 28, 28); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(256, 66); g.lineTo(462, 432); g.lineTo(50, 432); g.closePath(); g.fill();
    g.fillStyle = '#111'; g.strokeStyle = '#111'; g.lineCap = 'round'; g.lineJoin = 'round'; for (let i = 0; i < 5; i++) g.fillRect(112 + i * 62, 388, 40, 26); g.beginPath(); g.arc(262, 176, 22, 0, 7); g.fill(); const L = (p, lw) => { g.lineWidth = lw; g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); }; L([[258, 214], [252, 282]], 34); L([[252, 284], [282, 326], [292, 374]], 20); L([[250, 284], [228, 330], [196, 370]], 20); L([[262, 216], [300, 262]], 15); L([[254, 216], [214, 258]], 15); });
  for (const [x, z] of [[24.9, 5.5], [17.4, -5.5]]) { const p = mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.5, 10), '#9aa1a9'); p.position.set(x, 2.1, z); scene.add(p); const b = mesh(new THREE.BoxGeometry(0.06, 1.15, 1.15), '#c9ced4'); b.position.set(x, 3.35, z); b.rotation.y = z > 0 ? -1.15 : -0.6; scene.add(b); for (const s of [1, -1]) { const f = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.1), new THREE.MeshLambertMaterial({ map: st, transparent: true, emissive: '#ffffff', emissiveMap: st, emissiveIntensity: 0.25 })); f.rotation.y = s * Math.PI / 2; f.position.x = s * 0.034; b.add(f); } }
}
// ---------- Café direkt am Zebrastreifen (Front bei z = 6.2)
const puffs = [];
{
  const g = new THREE.Group(); g.position.set(22, 0.35, 6.12); scene.add(g);
  const wall = mesh(new THREE.BoxGeometry(7.7, 3.5, 0.2), '#1f5a52'); wall.position.y = 1.75; g.add(wall);
  const win = canvasTex(1024, 512, (c, w, h) => { const q = c.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#ffedc2'); q.addColorStop(1, '#ffc978'); c.fillStyle = q; c.fillRect(0, 0, w, h); for (const y of [235, 440]) { c.fillStyle = '#5b3a22'; c.fillRect(0, y, w, 20); for (let i = 0; i < 8; i++) { const x = 60 + i * 124; c.fillStyle = ['#ffffff', '#e8582f', '#2b7f74'][i % 3]; rr(c, x - 34, y - 76, 68, 74, 14); c.fill(); c.strokeStyle = c.fillStyle; c.lineWidth = 11; c.beginPath(); c.arc(x + 40, y - 42, 18, -1.4, 1.4); c.stroke(); } } });
  const wp = new THREE.Mesh(new THREE.PlaneGeometry(4.3, 2.0), new THREE.MeshBasicMaterial({ map: win })); wp.rotation.y = Math.PI; wp.position.set(1.25, 1.65, -0.12); g.add(wp);
  const door = mesh(new THREE.BoxGeometry(1.35, 2.5, 0.08), '#0f332e'); door.position.set(-2.3, 1.25, -0.12); g.add(door); const dg = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 1.6), new THREE.MeshBasicMaterial({ color: '#ffe0a0' })); dg.rotation.y = Math.PI; dg.position.set(-2.3, 1.5, -0.17); g.add(dg);
  const aw = canvasTex(512, 64, (c, w, h) => { for (let i = 0; i < 16; i++) { c.fillStyle = i % 2 ? '#fff8ec' : '#2b8f80'; c.fillRect(i * 32, 0, 32, h); } });
  const am = new THREE.Mesh(new THREE.BoxGeometry(7.8, 0.08, 1.15), new THREE.MeshLambertMaterial({ map: aw })); am.rotation.x = -0.42; am.position.set(0, 3.0, -0.6); am.castShadow = true; g.add(am);
  const sg = canvasTex(1024, 190, (c, w, h) => { c.fillStyle = '#0f332e'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffd98a'; c.font = `900 158px ${FF}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('KAFFEE', w / 2, h / 2 + 8); });
  const sn = new THREE.Mesh(new THREE.BoxGeometry(6, 1.1, 0.14), [0, 0, 0, 0, 0, 1].map(q => q ? new THREE.MeshBasicMaterial({ map: sg }) : lam('#0f332e'))); sn.position.set(0, 3.95, -0.1); g.add(sn);
  const cup = new THREE.Group(); cup.position.set(-2.2, 4.9, -0.75); g.add(cup); // Riesentasse
  const W1 = new THREE.MeshPhongMaterial({ color: '#ffffff', shininess: 60 }); const b = mesh(new THREE.CylinderGeometry(0.95, 0.66, 1.35, 28), W1); b.position.y = 0.7; cup.add(b); const cf = mesh(new THREE.CylinderGeometry(0.86, 0.86, 0.06, 28), '#5a3013', { cast: false }); cf.position.y = 1.37; cup.add(cf); const h = mesh(new THREE.TorusGeometry(0.4, 0.12, 10, 22), W1); h.position.set(-1.02, 0.78, 0); cup.add(h); const us = mesh(new THREE.CylinderGeometry(1.25, 0.95, 0.12, 28), '#e8582f'); us.position.y = -0.02; cup.add(us);
  for (let i = 0; i < 7; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, color: '#ffffff', transparent: true, depthWrite: false })); s.userData.i = i; scene.add(s); puffs.push(s); }
}

// ---------- Rüdigers Sonnenbrille (Chaos-Level 2), Kaffeebecher und linker Arm
const brille = new THREE.Group(); ruedSeat.add(brille);
{ const M = new THREE.MeshPhongMaterial({ color: '#0c0d10', shininess: 140, specular: '#3a4350' }); for (const z of [0.12, -0.12]) { const l = mesh(new RoundedBoxGeometry(0.05, 0.14, 0.205, 3, 0.022), M); l.position.set(0.325, 0, z); brille.add(l); const t = mesh(new THREE.BoxGeometry(0.36, 0.03, 0.03), M); t.position.set(0.15, 0.03, z * 2.2); brille.add(t); } const b = mesh(new THREE.BoxGeometry(0.04, 0.035, 0.08), M); b.position.set(0.33, 0.04, 0); brille.add(b); const top = mesh(new THREE.BoxGeometry(0.045, 0.03, 0.47), M); top.position.set(0.32, 0.07, 0); brille.add(top); }
const cupG = new THREE.Group(); rCar.add(cupG);
{ const b = mesh(new THREE.CylinderGeometry(0.085, 0.062, 0.21, 18), '#ffffff'); cupG.add(b); const r = mesh(new THREE.CylinderGeometry(0.084, 0.073, 0.1, 18), '#2b8f80', { cast: false }); r.position.y = 0.0; r.scale.set(1.02, 1, 1.02); cupG.add(r); const d = mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.025, 18), '#3a2416'); d.position.y = 0.112; cupG.add(d); const h = mesh(new THREE.SphereGeometry(0.075, 12, 10), SKIN); h.position.set(-0.03, -0.02, -0.075); cupG.add(h); }
const limb = (r, mat) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 12), mat); m.castShadow = true; rCar.add(m); return m; };
const upA = limb(0.075, SLEEVE), loA = limb(0.055, SKIN), elb = mesh(new THREE.SphereGeometry(0.074, 10, 8), SLEEVE); rCar.add(elb);
function setLimb(m, a, b) { const d = b.clone().sub(a), L = d.length(); m.position.copy(a).add(b).multiplyScalar(0.5); m.scale.set(1, L, 1); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.multiplyScalar(1 / L)); }
// Strafzettel hinter dem Scheibenwischer
const zettel = new THREE.Group(); rCar.add(zettel);
{
  const lt = canvasTex(1024, 760, (g, w, h) => { g.fillStyle = '#fffdf6'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c9c2b0'; g.lineWidth = 14; g.strokeRect(7, 7, w - 14, h - 14); g.fillStyle = '#e8312a'; g.fillRect(0, 50, w, 170); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.font = `900 100px ${FF}`; g.fillText('STRAFZETTEL', w / 2, 142); g.fillStyle = '#1a1a1a'; g.font = `800 62px ${FF}`; g.fillText('Halten auf Zebrastreifen,', w / 2, 300); g.fillText('andere behindert', w / 2, 380); g.font = `900 240px ${FF}`; g.fillStyle = '#e8312a'; g.fillText('35 €', w / 2, 590); });
  const l = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.72, 0.97), [1, 0, 0, 0, 0, 0].map(q => new THREE.MeshLambertMaterial(q ? { map: lt, emissive: '#ffffff', emissiveMap: lt, emissiveIntensity: 0.45 } : { color: '#f3efe2' }))); l.castShadow = true; zettel.add(l); zettel.position.set(1.14, 1.62, 0.32); zettel.rotation.z = 0.3;
  const wi = mesh(new THREE.BoxGeometry(0.03, 0.03, 0.9), '#15171b'); wi.position.set(0.03, -0.35, 0.05); wi.rotation.x = 0.07; zettel.add(wi);
}

// ---------- Menschen (Arme und Beine mit Gelenk)
function makePerson(o) {
  const g = new THREE.Group(), coat = lam(o.coat), pants = lam(o.pants || '#2f3542'), skin = lam(o.skin || '#f0c29e'); g.userData = { leg: [], arm: [] };
  for (const z of [0.13, -0.13]) { const p = new THREE.Group(); p.position.set(0, 0.84, z); const l = mesh(new THREE.BoxGeometry(0.22, 0.82, 0.21), pants); l.position.y = -0.4; p.add(l); const s = mesh(new THREE.BoxGeometry(0.34, 0.12, 0.22), '#1f1f24'); s.position.set(0.06, -0.78, 0); p.add(s); g.add(p); g.userData.leg.push(p); }
  const t = mesh(new RoundedBoxGeometry(0.46, o.lang ? 1.0 : 0.78, 0.6, 3, 0.16), coat); t.position.y = o.lang ? 1.1 : 1.2; g.add(t);
  for (const z of [0.38, -0.38]) { const p = new THREE.Group(); p.position.set(0, 1.5, z); const a = mesh(new THREE.BoxGeometry(0.17, 0.6, 0.17), coat); a.position.y = -0.28; p.add(a); const h = mesh(new THREE.SphereGeometry(0.095, 10, 8), skin); h.position.y = -0.62; p.add(h); g.add(p); g.userData.arm.push(p); }
  const h = mesh(new THREE.SphereGeometry(0.25, 16, 12), skin); h.position.y = 1.86; g.add(h); const n = mesh(new THREE.SphereGeometry(0.05, 8, 6), skin); n.position.set(0.26, 1.83, 0); g.add(n);
  for (const z of [0.09, -0.09]) { const e = mesh(new THREE.SphereGeometry(0.034, 8, 6), '#15151a', { cast: false }); e.position.set(0.225, 1.9, z); g.add(e); }
  if (o.schal) { const s = mesh(new THREE.TorusGeometry(0.19, 0.075, 8, 18), o.schal); s.rotation.x = Math.PI / 2; s.position.y = 1.62; g.add(s); }
  if (o.hat) { const c = mesh(new THREE.SphereGeometry(0.275, 16, 8, 0, 7, 0, 1.45), o.hat); c.position.y = 1.9; g.add(c); const b = mesh(new THREE.SphereGeometry(0.08, 10, 8), '#ffffff'); b.position.y = 2.2; g.add(b); }
  else { const c = mesh(new THREE.SphereGeometry(0.275, 16, 10, 0, 7, 0, 1.5), o.hair || '#5a3a22'); c.position.set(-0.04, 1.9, 0); g.add(c); }
  scene.add(g); return g;
}
const walkP = (g, ph, amp = 0.5) => { const s = Math.sin(ph) * amp, u = g.userData; u.leg[0].rotation.z = s; u.leg[1].rotation.z = -s; u.arm[0].rotation.set(0, 0, -s); u.arm[1].rotation.set(0, 0, s); };
// Oma Erna: Dutt, Brille, lila Mantel, Handtasche, Stock
const oma = makePerson({ coat: '#8d4fb8', hair: '#dfe1e6', lang: 1, schal: '#f2c230', pants: '#6b5a4a' });
{ const d = mesh(new THREE.SphereGeometry(0.14, 12, 10), '#dfe1e6'); d.position.set(-0.16, 2.14, 0); oma.add(d); for (const z of [0.1, -0.1]) { const r = mesh(new THREE.TorusGeometry(0.075, 0.016, 6, 18), '#c23b2e', { cast: false }); r.rotation.y = Math.PI / 2; r.position.set(0.262, 1.9, z); oma.add(r); }
  const ba = mesh(new THREE.BoxGeometry(0.32, 0.24, 0.12), '#c23b2e'); ba.position.set(0, -0.78, 0.02); oma.userData.arm[0].add(ba); const st = mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.95, 8), '#6b3f1d'); st.position.set(0.0, -1.0, 0); oma.userData.arm[1].add(st); }
const PAL = ['#d9483b', '#2f6fd6', '#3aa35b', '#e8a13a', '#1f9ab0', '#c74f8a', '#4a4f5a', '#7d5bd0'], HUT = ['#e8312a', '#ffffff', '#2b8f80', '#ffcf1f', null, '#2f6fd6'];
const mk = i => makePerson({ coat: PAL[i % 8], hat: HUT[(i * 5 + 1) % 6], hair: ['#5a3a22', '#2b2018', '#c99a4c'][i % 3], schal: i % 2 ? HUT[(i + 2) % 4] : null, pants: ['#2f3542', '#4a3b30', '#25406b'][i % 3] });
const wart = [[20.6, -5.7, -1], [21.7, -5.95, -1], [23.0, -5.7, -1], [21.2, 5.55, 1], [23.2, 5.6, 1]].map(([x, z, s], i) => { const g = mk(i); g.position.set(x, 0.35, z); g.rotation.y = s > 0 ? Math.PI / 2 : -Math.PI / 2; g.userData.i = i; return g; });
const walkers = Array.from({ length: 13 }, (_, i) => { const g = mk(i + 5); g.userData.i = i; return g; });   // Treppe hinauf
const rutscher = Array.from({ length: 4 }, (_, i) => { const g = mk(i * 3 + 2); g.scale.setScalar(0.72); g.userData.i = i; return g; });
const besuch = Array.from({ length: 12 }, (_, i) => { const g = mk(i * 2 + 1); g.userData.i = i; const c = mesh(new THREE.CylinderGeometry(0.07, 0.055, 0.15, 10), '#c23b2e'); c.position.set(0.03, -0.7, 0); g.userData.arm[0].add(c); return g; });

// ---------- Plattform auf dem Dach, Treppe, Rutsche
const PY = 2.46, PZ0 = -0.3, PZ1 = 4.9;
const WOOD = lam('#b9803f'), WOOD2 = lam('#8e5c2a');
const edge = t => { const k = ease((t - T.markt + 0.35) / 0.35); return [lerp(19.0, 13.8, k), lerp(24.6, 31.2, k)]; };
const deck = new THREE.Group(); scene.add(deck);
const deckTex = canvasTex(256, 256, (g, w) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#c68d4a' : '#b67c3a'; g.fillRect(i * 32, 0, 32, w); g.fillStyle = '#8e5c2a'; g.fillRect(i * 32, 0, 3, w); } }); deckTex.wrapS = deckTex.wrapT = THREE.RepeatWrapping; deckTex.repeat.set(3, 1);
const dk = new THREE.Mesh(new THREE.BoxGeometry(1, 0.2, PZ1 - PZ0), new THREE.MeshLambertMaterial({ map: deckTex })); dk.castShadow = dk.receiveShadow = true; deck.add(dk);
const dfr = new THREE.Mesh(new THREE.BoxGeometry(1, 0.34, 0.1), new THREE.MeshLambertMaterial({ map: canvasTex(1024, 32, (g, w, h) => { for (let i = 0; i < 32; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#d8261c'; g.fillRect(i * 32, 0, 32, h); } }) })); deck.add(dfr);
const stair = new THREE.Group(); scene.add(stair); const SX = 20.1, SN = 9, SZ0 = -5.0;
{ const dz = (PZ0 - SZ0) / SN; for (let i = 0; i < SN; i++) { const y = 0.35 + (PY - 0.35) * (i + 1) / SN; const s = mesh(new THREE.BoxGeometry(2.0, 0.12, dz + 0.06), i % 2 ? WOOD : lam('#c99350')); s.position.set(SX, y - 0.06, SZ0 + (i + 0.5) * dz); stair.add(s); }
  for (const q of [-1.02, 1.02]) { const a = V(SX + q, 0.3, SZ0), b = V(SX + q, PY - 0.05, PZ0); const L = a.distanceTo(b), w = mesh(new THREE.BoxGeometry(0.1, 0.26, L), WOOD2); w.position.copy(a).add(b).multiplyScalar(0.5); w.lookAt(b); stair.add(w); const r = mesh(new THREE.BoxGeometry(0.08, 0.08, L), RED); r.position.copy(w.position); r.position.y += 0.95; r.quaternion.copy(w.quaternion); stair.add(r); for (let i = 0; i < 4; i++) { const p = mesh(new THREE.BoxGeometry(0.08, 0.95, 0.08), RED), k = (i + 0.3) / 3.6; p.position.set(SX + q, lerp(0.3, PY, k) + 0.45, lerp(SZ0, PZ0, k)); stair.add(p); } } }
const slide = new THREE.Group(); scene.add(slide); const SLZ = 2.3, SLL = 5.6;
const slY = u => u < 0 ? PY : lerp(PY, 0.45, Math.min(1, ease(u * 0.92) * 1.02)); // Profil der Rutsche
{ const n = 18; for (let i = 0; i < n; i++) { const u0 = i / n, u1 = (i + 1) / n, a = V(u0 * SLL, slY(u0), 0), b = V(u1 * SLL, slY(u1), 0), L = a.distanceTo(b), an = Math.atan2(b.y - a.y, b.x - a.x); const f = mesh(new THREE.BoxGeometry(L + 0.05, 0.1, 1.15), new THREE.MeshPhongMaterial({ color: '#ffcf1f', shininess: 90 })); f.position.copy(a).add(b).multiplyScalar(0.5); f.rotation.z = an; slide.add(f); for (const z of [0.62, -0.62]) { const s = mesh(new THREE.BoxGeometry(L + 0.06, 0.42, 0.12), RED); s.position.copy(f.position); s.position.y += 0.16; s.position.z = z; s.rotation.z = an; slide.add(s); } }
  for (const x of [1.4, 3.0]) for (const z of [0.5, -0.5]) { const h = slY(x / SLL); const p = mesh(new THREE.BoxGeometry(0.12, h, 0.12), '#3b3f48'); p.position.set(x, h / 2, z); slide.add(p); } }

// ---------- Riesenrad auf dem Dach
const rad = new THREE.Group(); scene.add(rad); const RR = 7.0, RY = 8.75; rad.position.set(ZX, PY, 4.1);
const turn = new THREE.Group(); turn.position.y = RY; rad.add(turn); const gond = [], BN = 48;
{
  const WHT = lam('#f4f4f4'); for (const z of [0.5, -0.5]) { const r = mesh(new THREE.TorusGeometry(RR, 0.11, 8, 60), RED); r.position.z = z; turn.add(r); const r2 = mesh(new THREE.TorusGeometry(RR * 0.52, 0.07, 6, 44), WHT); r2.position.z = z; turn.add(r2); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, s = mesh(new THREE.BoxGeometry(RR, 0.1, 0.07), WHT); s.position.set(Math.cos(a) * RR / 2, Math.sin(a) * RR / 2, z); s.rotation.z = a; turn.add(s); } }
  const hub = mesh(new THREE.CylinderGeometry(0.75, 0.75, 1.5, 24).rotateX(Math.PI / 2), '#ffcf1f'); turn.add(hub);
  for (const z of [0.85, -0.85]) for (const q of [-1, 1]) { const l = rod(V(0, RY, z), V(q * 2.7, 0, z), 0.15, lam('#2f6fd6')); rad.add(l); }
  for (let i = 0; i < 12; i++) { const g = new THREE.Group(), c = ['#2f6fd6', '#ffcf1f', '#3aa35b', '#c74f8a'][i % 4]; const b = mesh(new THREE.CylinderGeometry(0.72, 0.55, 0.62, 16), c); b.position.y = -1.15; g.add(b); const d = mesh(new THREE.ConeGeometry(0.9, 0.42, 16), RED); d.position.y = -0.05; g.add(d); for (const q of [0.55, -0.55]) { const p = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.85, 6), WHT); p.position.set(q, -0.5, 0); g.add(p); } const k = mesh(new THREE.SphereGeometry(0.2, 12, 10), '#f0c29e'); k.position.set(0.1, -0.66, -0.1); g.add(k); const m = mesh(new THREE.SphereGeometry(0.22, 12, 8, 0, 7, 0, 1.4), HUT[i % 4]); m.position.set(0.1, -0.63, -0.1); g.add(m); rad.add(g); gond.push(g); }
}
const BCOL = ['#ffe27a', '#ff5a4a', '#6fe08a', '#7db8ff'].map(c => new THREE.Color(c));
const bulbsR = new THREE.InstancedMesh(new THREE.SphereGeometry(0.15, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffffff' }), BN); turn.add(bulbsR);
for (let i = 0; i < BN; i++) { const a = i / BN * Math.PI * 2; m4.makeTranslation(Math.cos(a) * RR, Math.sin(a) * RR, -0.66); bulbsR.setMatrixAt(i, m4); bulbsR.setColorAt(i, BCOL[i % 4]); }

// ---------- Weihnachtsmarkt: Buden, Baum, Lichterketten, Schnee
const markt = []; // { g, t0, y }
function bude(x, text, c1, t0) {
  const g = new THREE.Group(); g.position.set(x, PY + 0.1, 3.85); scene.add(g);
  const b = mesh(new THREE.BoxGeometry(2.9, 1.05, 1.5), '#8e5c2a'); b.position.y = 0.52; g.add(b); const bk = mesh(new THREE.BoxGeometry(2.9, 1.3, 0.1), '#6f4520'); bk.position.set(0, 1.65, 0.7); g.add(bk); const li = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 1.1), new THREE.MeshBasicMaterial({ color: '#ffd98a' })); li.rotation.y = Math.PI; li.position.set(0, 1.65, 0.63); g.add(li);
  for (const q of [-1.38, 1.38]) { const p = mesh(new THREE.BoxGeometry(0.12, 1.4, 0.12), '#6f4520'); p.position.set(q, 1.7, -0.66); g.add(p); } const co = mesh(new THREE.BoxGeometry(3.1, 0.1, 0.45), '#c99350'); co.position.set(0, 1.08, -0.85); g.add(co);
  const tx = canvasTex(512, 128, (q, w, h) => { for (let i = 0; i < 8; i++) { q.fillStyle = i % 2 ? '#ffffff' : c1; q.fillRect(i * 64, 0, 64, h); } }); for (const s of [1, -1]) { const r = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.1, 1.2), new THREE.MeshLambertMaterial({ map: tx })); r.position.set(0, 2.68, s * 0.5); r.rotation.x = s * 0.5; r.castShadow = true; g.add(r); }
  const sg = canvasTex(768, 150, (q, w, h) => { q.fillStyle = '#3a1d10'; q.fillRect(0, 0, w, h); q.fillStyle = '#ffe9b0'; q.font = `900 112px ${FF}`; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(text, w / 2, h / 2 + 6, 730); }); const s = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 0.57), new THREE.MeshBasicMaterial({ map: sg })); s.rotation.y = Math.PI; s.position.set(0, 2.3, -1.1); g.add(s);
  const v = makePerson({ coat: '#ffffff', hat: c1 }); v.position.set(0, 0.1, 0.2); v.rotation.y = Math.PI / 2; scene.remove(v); g.add(v); v.userData.arm[0].rotation.z = 1.2;
  markt.push({ g, y: PY + 0.1, t0 }); return g;
}
bude(15.6, 'GLÜHWEIN', '#d8261c', T.markt - 0.05); bude(18.75, 'MANDELN', '#2b8f80', T.markt + 0.1); bude(25.5, 'WAFFELN', '#e8a13a', T.markt + 0.05);
const baum = new THREE.Group(); baum.position.set(29.1, PY + 0.1, 2.9); scene.add(baum); markt.push({ g: baum, y: PY + 0.1, t0: T.markt + 0.15 });
const baumL = [];
{ const st = mesh(new THREE.CylinderGeometry(0.25, 0.3, 0.9, 10), '#6b3f1d'); st.position.y = 0.45; baum.add(st); for (let i = 0; i < 5; i++) { const r = 2.0 - i * 0.36, c = mesh(new THREE.ConeGeometry(r, 2.1, 18), i % 2 ? '#2f8a45' : '#277a3b'); c.position.y = 1.7 + i * 1.12; baum.add(c); for (let k = 0; k < 9 - i; k++) { const a = k / (9 - i) * 6.283 + i * 0.5; const b = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 8), new THREE.MeshBasicMaterial({ color: BCOL[(k + i) % 4] })); b.position.set(Math.cos(a) * r * 0.93, 1.7 + i * 1.12 - 0.92, Math.sin(a) * r * 0.93); b.userData.c = (k + i) % 4; baum.add(b); baumL.push(b); } }
  const sh = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 0.28 : 0.68; i ? sh.lineTo(Math.cos(a) * r, Math.sin(a) * r) : sh.moveTo(Math.cos(a) * r, Math.sin(a) * r); } const s = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.16, bevelEnabled: false }), new THREE.MeshBasicMaterial({ color: '#ffd21f' })); s.position.set(0, 7.75, -0.08); baum.add(s); }
const LK = []; for (let k = 0; k < 5; k++) for (let i = 0; i < 12; i++) { const u = i / 12; LK.push([lerp(14, 31, (k + u) / 5), PY + 3.2 - 0.75 * 4 * u * (1 - u)]); }
const kette = new THREE.InstancedMesh(new THREE.SphereGeometry(0.1, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffffff' }), LK.length); LK.forEach(([x, y], i) => { m4.makeTranslation(x, y, PZ0 + 0.1); kette.setMatrixAt(i, m4); kette.setColorAt(i, BCOL[i % 4]); }); scene.add(kette);
const posts = new THREE.Group(); scene.add(posts); for (let k = 0; k <= 5; k++) { const p = mesh(new THREE.CylinderGeometry(0.05, 0.05, 3.3, 8), '#6f4520'); p.position.set(lerp(14, 31, k / 5), PY + 1.65, PZ0 + 0.1); posts.add(p); }
const SNN = 900, snow = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ map: puffTex, color: '#ffffff', size: 0.34, transparent: true, opacity: 0.95, depthWrite: false }));
const snB = Array.from({ length: SNN }, () => [rnd() * 44, rnd() * 24, rnd() * 34 - 20, rnd() * 6.28, 1.2 + rnd()]); snow.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(SNN * 3), 3)); snow.frustumCulled = false; scene.add(snow);
const dust = []; for (let i = 0; i < 46; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, color: '#e9dfcc', transparent: true, depthWrite: false })); s.userData = { e: i % 4, a: rnd() * 6.28, r: rnd() }; scene.add(s); dust.push(s); }
const EV = [[T.treppe, 20.1, 0.6, -4.6], [T.rutsche, 29.5, 0.5, 2.3], [T.rad + 0.1, 22, PY, 3.2], [T.markt, 22, PY, 0.4]];
const fill = new THREE.PointLight('#ffe2b8', 0, 9, 1.2); scene.add(fill);
driver(busG, 5.5, 2.3, -0.45, '#22304a');

// ---------- Bewegung
function vState(v, t) {
  const d = dirOf(v.k); let x = v.x, z = v.z, s = 1;
  if (v.kind === 'drive') { const u = Math.max(0, T.stop - t); x = v.x - (u <= 1.2 ? 3.75 * u * u : 5.4 + 9 * (u - 1.2)); }
  else if (v.kind === 'flow') { const rx = vState(ruedi, v.tc).x; x = rx - 9 * (t - v.tc); s = Math.abs(t - v.tc) < 3 && t < 7 ? 1 : 0; }
  else if (v.kind === 'stau') { const u = clamp((t - v.t0) / 0.9, 0, 1); x = v.x - d[0] * (1 - u) * (1 - u) * 14; s = t < v.t0 ? 0 : 1; }
  else if (v.kind === 'pop') s = t < v.t0 ? 0 : 1;
  return { x, z, s, rot: Math.atan2(-d[1], d[0]), y: 0 };
}
const whOff = [[1.35, 0.38, 0.95], [1.35, 0.38, -0.95], [-1.35, 0.38, 0.95], [-1.35, 0.38, -0.95]];
const o1 = V(0, 0, 0);
function updateVehicles(t) {
  let ci = 0; taxiSign.visible = false;
  for (const v of vehicles) {
    const st = vState(v, t); ee.set(0, st.rot, 0); qq.setFromEuler(ee); const sp = specials[v.type];
    if (sp) { sp.position.set(st.x, st.y, st.z); sp.quaternion.copy(qq); sp.visible = st.s > 0; if (v === ruedi && t > T.markt) sp.position.y = -0.07; continue; }
    sc.set(st.s, st.s, st.s); m4.compose(pv.set(st.x, st.y, st.z), qq, sc); iBody.setMatrixAt(ci, m4); iCab.setMatrixAt(ci, m4);
    const put = (im, i, ox, oy, oz) => { o1.set(ox, oy, oz).multiplyScalar(st.s).applyQuaternion(qq); m4.compose(pv.set(st.x + o1.x, st.y + o1.y, st.z + o1.z), qq, sc); im.setMatrixAt(i, m4); };
    for (let w = 0; w < 4; w++) put(iWh, ci * 4 + w, ...whOff[w]);
    for (let j = 0; j < 2; j++) { const lz = j ? -0.62 : 0.62; put(iHead, ci * 2 + j, 2.1, 0.92, lz); put(iTail, ci * 2 + j, -2.1, 0.98, lz); }
    if (v.type === 'taxi') { o1.set(-0.2, 2.05, 0).applyQuaternion(qq); taxiSign.position.set(st.x + o1.x, st.y + o1.y, st.z + o1.z); taxiSign.quaternion.copy(qq); taxiSign.visible = st.s > 0; }
    ci++;
  }
  for (const m of [iBody, iCab, iWh, iHead, iTail]) m.instanceMatrix.needsUpdate = true;
}
// Trinken: 0 = Becher in Ruhe, 1 = am Mund
function sip(t) { const w = (a, b) => ease((t - a) / 0.28) * (1 - ease((t - b) / 0.28)); return Math.max(w(11.05, 11.75), w(17.75, 18.6), w(22.0, 22.75)); }
function updateRuedi(t) {
  const kuck = (a, b) => ease((t - a) / 0.22) * (1 - ease((t - b) / 0.22));
  ruedSeat.rotation.y = -0.7 * kuck(6.15, 6.8) + 0.75 * kuck(16.8, 18.7) + 0.35 * kuck(21.6, 23.2);
  const bk = clamp((t - T.brille) / 0.2, 0, 1); brille.visible = t >= T.brille; brille.position.set(0, 1.885 + 0.75 * (1 - bk * bk), 0);
  const has = t >= T.kaffee - 0.06; cupG.visible = has; zettel.visible = t >= T.zettel - 0.2;
  const A = V(0.05, 1.22, -0.64); let hand, el;
  if (!has) { hand = V(0.46, 1.42, -0.5); el = V(0.28, 1.2, -0.62); }
  else { const k = sip(t), gru = kuck(16.8, 17.7); const r = ruedSeat.rotation.y, mo = V(0.36 * Math.cos(r) + 0.0, 1.475, -0.35 - 0.36 * Math.sin(r)); hand = V(0.44, 1.36, -0.72).lerp(V(0.42, 1.6, -0.82), gru).lerp(mo, k); cupG.position.copy(hand); cupG.rotation.set(0, r, 0.95 * k); el = V(0.2, 1.16, -0.74).lerp(V(0.24, 1.22, -0.75), k); hand = hand.clone().add(V(-0.03, -0.02, -0.07)); }
  setLimb(upA, A, el); setLimb(loA, el, hand); elb.position.copy(el);
}
function updateOma(t) {
  oma.visible = t > 9.2; const K = [[12.0, 0.85, 0.42], [12.3, 1.0, 1.05], [12.62, 1.3, 1.95], [12.85, 1.65, 2.2], [13.5, 2.35, 2.2]];
  if (t < 12) { oma.position.set(21.9, 0.35, -5.3); oma.rotation.set(0, -Math.PI / 2, 0); walkP(oma, 0); oma.userData.arm[1].rotation.z = 2.0 + 0.5 * Math.sin(t * 12); return; }
  let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], u = clamp((t - a[0]) / (b[0] - a[0]), 0, 1);
  const on = ease((t - 12.75) / 0.2); oma.position.set(21.7, lerp(a[2], b[2], u) + 0.02, lerp(a[1], b[1], u)); oma.rotation.set(0, -Math.PI / 2, 0);
  const up = 1 - on; oma.userData.leg[0].rotation.z = up * (1.1 + 0.5 * Math.sin(t * 16)) + on * 0.35 * Math.sin(t * 12); oma.userData.leg[1].rotation.z = up * (0.5 - 0.5 * Math.sin(t * 16)) - on * 0.35 * Math.sin(t * 12); oma.userData.arm[0].rotation.z = lerp(2.5 + 0.3 * Math.sin(t * 16), 0.5, on); oma.userData.arm[1].rotation.z = lerp(2.3 - 0.3 * Math.sin(t * 16), 2.75 + 0.25 * Math.sin(t * 14), on);
  if (t > T.treppe + 0.05) oma.visible = false;
}
const pop = (t, t0, d = 0.3) => ease((t - t0) / d);
function updateWelt(t) {
  for (const s of puffs) { const a = ((t * 0.55 + s.userData.i / 7) % 1), z = 0.5 + a * 1.3; s.position.set(19.8 + Math.sin(a * 5 + s.userData.i) * 0.22, 6.7 + a * 2.1, 5.35); s.scale.set(z, z, 1); s.material.opacity = 0.75 * Math.sin(Math.PI * a); s.visible = t < 12; }
  for (const g of wart) { const i = g.userData.i; g.visible = t > 5 && t < T.treppe; const an = ease((t - 8.6) / 0.3); walkP(g, 0); g.userData.arm[0].rotation.z = an * (2.2 + 0.4 * Math.sin(t * 11 + i)); if (i % 2) g.userData.arm[1].rotation.z = an * (2.2 + 0.4 * Math.sin(t * 11 + i + 2)); }
  updateOma(t);
  const [e0, e1] = edge(t), kd = pop(t, T.treppe - 0.05, 0.22); deck.visible = kd > 0; dk.scale.x = e1 - e0; dk.position.set((e0 + e1) / 2, PY - 0.1 + (1 - kd) * 5, (PZ0 + PZ1) / 2); dfr.scale.x = e1 - e0; dfr.position.set((e0 + e1) / 2, PY - 0.12 + (1 - kd) * 5, PZ0 - 0.05);
  const ks = pop(t, T.treppe - 0.08, 0.3); stair.visible = ks > 0; stair.position.y = (1 - ks) * 7;
  const kr = pop(t, T.rutsche - 0.12, 0.3); slide.visible = kr > 0; slide.position.set(e1 - 0.05, (1 - kr) * 7, SLZ);
  for (const g of walkers) { const i = g.userData.i; const q = (t - T.treppe - 0.1) * 1.9 - i * 1.15 + (t > T.treppe ? 5.2 : 0); g.visible = t > T.treppe + 0.05; const L = 4.7 + 2.6; let s = q; if (s > L) s = ((s - L) % (13 * 1.15)) - (13 * 1.15 - L); if (s > L) s = L; const z = SZ0 + s; let y = 0.35; if (s > 0) y = s < 4.7 ? 0.35 + (PY - 0.35) * Math.min(1, Math.ceil(s / 4.7 * SN) / SN) : PY; if (s < -13) g.visible = false; g.position.set(SX + (i % 2 ? 0.42 : -0.42), y, z); g.rotation.y = -Math.PI / 2; walkP(g, t * 9 + i, 0.45); }
  for (const g of rutscher) { const i = g.userData.i, c = ((t - T.rutsche - 0.12) / 1.15 - i * 0.34); g.visible = t > T.rutsche + 0.12 && c > 0; if (!g.visible) continue; const u = (c % 1.36) / 1.0; if (u > 1) { g.visible = false; continue; } const uu = u * u * 0.4 + u * 0.6, dy = (slY(uu + 0.02) - slY(uu - 0.02)) / (0.04 * SLL); g.position.set(slide.position.x + uu * SLL, slY(uu) + 0.1 - 0.55, SLZ); g.rotation.set(0, 0, Math.atan(dy) * 0.6); g.userData.leg[0].rotation.z = g.userData.leg[1].rotation.z = 1.45; g.userData.arm[0].rotation.z = 2.7 + 0.2 * Math.sin(t * 14); g.userData.arm[1].rotation.z = 2.7 - 0.2 * Math.sin(t * 14 + 1); }
  const kw = pop(t, T.rad - 0.1, 0.65); rad.visible = kw > 0; rad.scale.setScalar(Math.max(0.01, kw)); const ro = t * 0.42; turn.rotation.z = ro; gond.forEach((g, i) => { const a = ro + i * Math.PI / 6; g.position.set(Math.cos(a) * RR, RY + Math.sin(a) * RR, 0); });
  const ph = Math.floor(t * 5); for (let i = 0; i < BN; i++) bulbsR.setColorAt(i, BCOL[(i + ph) % 4]); bulbsR.instanceColor.needsUpdate = true; for (let i = 0; i < LK.length; i++) kette.setColorAt(i, BCOL[(i + ph) % 4]); kette.instanceColor.needsUpdate = true; for (const b of baumL) b.material.color.copy(BCOL[(b.userData.c + ph) % 4]);
  for (const m of markt) { const k = pop(t, m.t0 - 0.2, 0.32); m.g.visible = k > 0; m.g.position.y = m.y + (1 - k) * 9; }
  const mk2 = t > T.markt; kette.visible = posts.visible = mk2; snow.visible = t > T.markt - 0.3;
  besuch.forEach((g, i) => { g.visible = t > T.markt + 0.1; const dir = i % 2 ? 1 : -1, r = 8.2 * 2, sp = 0.9 + (i % 3) * 0.2; let x = ((i * 2.9 + dir * t * sp) % r + r) % r; const steh = i < 4; if (steh) x = [1.0, 2.6, 4.6, 11.6][i]; g.position.set(14.4 + x, PY, steh ? 2.1 : 0.45 + (i % 4) * 0.36); g.rotation.y = steh ? -Math.PI / 2 : dir > 0 ? 0 : Math.PI; if (steh) { walkP(g, 0); g.userData.arm[0].rotation.z = 1.5 + 0.5 * Math.sin(t * 3 + i); } else walkP(g, t * 7 + i, 0.4); });
  if (snow.visible) { const a = snow.geometry.attributes.position.array; snB.forEach((b, i) => { a[i * 3] = b[0] + 0.5 * Math.sin(t + b[3]); a[i * 3 + 1] = (((b[1] - t * b[4] * 1.6) % 24) + 24) % 24; a[i * 3 + 2] = b[2] + 0.4 * Math.cos(t * 0.8 + b[3]); }); snow.geometry.attributes.position.needsUpdate = true; }
  for (const s of dust) { const u = s.userData, E = EV[u.e], a = (t - E[0] - 0.2) / 0.8; s.visible = a > 0 && a < 1; if (!s.visible) continue; const w = u.e === 3 ? 8 : 1.6; s.position.set(E[1] + Math.cos(u.a) * (w * u.r + 1.6 * a), E[2] + a * 1.1 * u.r, E[3] + Math.sin(u.a) * (0.5 + a)); const z = 0.8 + a * 2.2; s.scale.set(z, z, 1); s.material.opacity = 0.7 * (1 - a); }
  fill.position.set(24.2, 2.0, -0.2); fill.intensity = t > T.treppe ? 9 : 0;
}

// ---------- Kamera
const SPEED = 1.06, PE = DUR * SPEED;
const RX = p => vState(ruedi, p);
const near = (a, b, fov, opt) => (u, p) => { const s = RX(p); return { pos: V(s.x, 0, s.z).add(a.clone().lerp(b, 0.05 * u)), tgt: V(s.x, 0, s.z).add(b), fov, ...opt }; };
const mix = (a, b, u) => a.clone().lerp(b, ease(u));
const fix = (a0, a1, b0, b1, fov) => u => ({ pos: mix(a0, a1, u), tgt: mix(b0, b1, u), fov });
const shots = [
  [0, 1.38, near(V(8.6, 2.4, -3.6), V(0.2, 1.45, 0), 40), {}],
  [1.38, 2.82, near(V(3.9, 2.0, -2.3), V(0.0, 1.55, -0.3), 34), {}],
  [2.82, 3.88, (u, p) => { const s = RX(p); return { pos: V(s.x + 1, 30 - 4 * ease(u), -0.2), tgt: V(s.x + 1, 0, -0.21), fov: 42 }; }, { whip: 1 }],
  [3.88, 4.84, near(V(2.9, 1.8, -1.5), V(0.1, 1.5, -0.33), 32), {}],
  [4.84, 6.1, fix(V(16.2, 2.2, -5.0), V(16.9, 2.3, -3.9), V(21.4, 3.55, 6.1), V(21.2, 3.6, 6.1), 48), {}],
  [6.1, 6.82, near(V(3.0, 1.9, -1.9), V(0.05, 1.56, -0.3), 34), {}],
  [6.82, 7.8, fix(V(27.6, 0.7, 0.7), V(27.0, 0.7, 0.9), V(16, 1.4, 2.3), V(17.5, 1.2, 2.3), 44), {}],
  [7.8, 8.95, fix(V(22.6, 25, 0.1), V(22.2, 20, 0.1), V(22.6, 0, 0), V(22.2, 0, 0), 42), {}],
  [8.95, 10.74, fix(V(16.6, 1.3, -5.2), V(17.3, 1.3, -4.5), V(22.5, 1.9, 2.6), V(22.6, 1.9, 2.6), 48), {}],
  [10.74, 12.12, fix(V(25.2, 1.95, 0.0), V(25.0, 1.9, 0.1), V(22.15, 1.5, 1.95), V(22.15, 1.5, 1.95), 33), {}],
  [12.12, 13.34, fix(V(26.6, 2.5, -4.4), V(26.4, 2.8, -4.2), V(21.9, 1.8, 1.6), V(21.8, 2.3, 2.0), 44), {}],
  [13.34, 14.72, fix(V(27.2, 3.6, -8.2), V(26.6, 3.8, -7.4), V(21.0, 1.7, -0.8), V(21.0, 1.9, -0.5), 46), {}],
  [14.72, 15.58, fix(V(33.2, 1.5, -0.6), V(32.8, 1.6, -0.4), V(26.4, 1.75, 2.3), V(26.6, 1.6, 2.3), 48), {}],
  [15.58, 16.78, fix(V(29.5, 1.3, -14.5), V(28.8, 1.3, -14.0), V(22, 5.0, 3), V(22, 9.2, 3), 56), {}],
  [16.78, 18.46, fix(V(25.1, 1.95, -0.1), V(24.9, 1.92, 0.0), V(22.15, 1.52, 1.9), V(22.15, 1.52, 1.9), 36), {}],
  [18.46, 20.3, fix(V(43, 17, -30), V(38, 14.5, -27), V(22, 6, 2), V(22, 6.4, 2), 42), { whip: 1 }],
  [20.3, 21.66, fix(V(25.4, 1.2, -8.8), V(25.0, 1.4, -10.2), V(22.4, 1.9, 2), V(22.4, 4.1, 2), 54), {}],
  [21.66, 22.92, fix(V(25.0, 1.92, 0.0), V(24.8, 1.9, 0.1), V(22.15, 1.5, 1.9), V(22.15, 1.5, 1.9), 33), {}],
  [22.92, 24.28, fix(V(25.75, 2.28, 3.9), V(25.55, 2.2, 3.8), V(23.1, 1.3, 2.6), V(23.1, 1.3, 2.62), 34), {}],
  [24.28, 31.08, u => ({ pos: V(lerp(44, 40, u), lerp(20, 18.5, u), lerp(-30, -32, u)), tgt: V(22, -3.2, 2), fov: 46 }), { whip: 1 }],
  [31.08, PE + 1, u => ({ pos: V(lerp(6, 8, u), lerp(11, 10.2, u), lerp(-21, -20.5, u)), tgt: V(22, 0.3, 2), fov: 50 }), {}],
];
function shotAt(p) { for (const s of shots) if (p >= s[0] && p < s[1]) return s; return shots[shots.length - 1]; }

// Untertitel [p0, p1, Text, Hervorhebungen]
const QUIZ = 24.28;
const caps = [
  [0.0, 1.38, 'DAS IST RÜDIGER.', ['RÜDIGER.']],
  [1.38, 2.82, 'SCHEISS RÜDIGER.', ['SCHEISS']],
  [2.82, 3.88, 'CHAOS-LEVEL 2.', ['CHAOS-LEVEL']],
  [3.88, 4.84, 'DANK EUCH!', ['EUCH!']],
  [4.84, 6.1, 'RÜDIGER WILL KAFFEE.', ['KAFFEE.']],
  [6.1, 6.82, 'ALSO?', []],
  [6.82, 7.8, 'SCHEISS RÜDIGER HÄLT', ['SCHEISS']],
  [7.8, 8.95, 'SEINEN SCHEISS KOMBI', ['KOMBI']],
  [8.95, 10.74, 'MITTEN AUF DEM ZEBRASTREIFEN.', ['ZEBRASTREIFEN.']],
  [10.74, 12.1, 'MERKT DOCH KEINER.', ['KEINER.']],
  [12.12, 13.34, 'OMA KLETTERT DRÜBER.', ['OMA']],
  [13.34, 14.72, 'DANN KOMMT EINE TREPPE.', ['TREPPE.']],
  [14.72, 15.58, 'EINE RUTSCHE!', ['RUTSCHE!']],
  [15.58, 16.78, 'EIN RIESENRAD!', ['RIESENRAD!']],
  [16.78, 18.6, 'WEGEN SCHEISS RÜDIGER!', ['SCHEISS']],
  [18.64, 20.3, 'EIN GANZER WEIHNACHTSMARKT!', ['WEIHNACHTSMARKT!']],
  [20.3, 21.66, 'AUF RÜDIGERS DACH!', ['DACH!']],
  [21.66, 22.92, 'UND SCHEISS RÜDIGER?', ['SCHEISS']],
  [22.92, 24.28, '35 EURO.', ['35']],
  [24.28, 25.42, 'PRÜFUNGSFRAGE:', []],
  [25.42, 28.76, 'WIE VIELE METER VOR DEM ZEBRASTREIFEN DARFST DU NICHT HALTEN?', ['METER', 'NICHT']],
  [28.76, 31.08, 'A, B, C ODER D?', []],
  [31.08, PE + 1, 'JEDER LIKE, JEDER KOMMENTAR UND JEDES ABO MACHT RÜDIGER MORGEN NOCH CRAZIER.', ['LIKE,', 'KOMMENTAR', 'ABO', 'CRAZIER.']],
];
const FONT = '"FF Inter"';
function wrapWords(words, maxW, size) { ctx.font = `900 ${size}px ${FONT}`; const lines = []; let cur = []; for (const w of words) { const test = [...cur, w].join(' '); if (ctx.measureText(test).width > maxW && cur.length) { lines.push(cur); cur = [w]; } else cur.push(w); } if (cur.length) lines.push(cur); return lines; }
function drawCaption(p) {
  const c = caps.find(c => p >= c[0] && p < c[1]); if (!c) return;
  const age = (p - c[0]) / SPEED; const pop = age < 0.1 ? 0.82 + age / 0.1 * 0.18 : 1;
  const quiz = p >= QUIZ;
  const words = c[2].split(' '); let base = quiz ? (c[2].length > 45 ? 60 : 76) : 90; ctx.font = `900 ${base}px ${FONT}`; base *= Math.min(1, (W - 150) / Math.max(...words.map(w => ctx.measureText(w).width))); const size = base * pop; const lines = wrapWords(words, W - 160, size / pop); // Umbruch fest, kein Springen beim Aufploppen
  const lh = size * 1.1; let y = (quiz ? H * 0.37 : H * 0.62) - (lines.length - 1) * lh / 2;
  ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  for (const ln of lines) {
    ctx.font = `900 ${size}px ${FONT}`; const tw = ctx.measureText(ln.join(' ')).width; let x = W / 2 - tw / 2;
    for (const w of ln) { const ww = ctx.measureText(w + ' ').width; ctx.lineWidth = size * 0.2; ctx.strokeStyle = 'rgba(20,20,24,0.95)'; ctx.strokeText(w, x, y); ctx.fillStyle = c[3].includes(w) ? '#ffcf1f' : '#ffffff'; ctx.fillText(w, x, y); x += ww; }
    y += lh;
  }
}
function roundRect(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function label(text, cx, cy, size, alpha = 1, bg = '#ff7a12', fg = '#ffffff') {
  ctx.save(); ctx.globalAlpha = alpha; ctx.font = `900 ${size}px ${FONT}`; ctx.textBaseline = 'middle';
  const tw = ctx.measureText(text).width; const pw = size * 0.55, ph = size * 0.42;
  roundRect(cx - tw / 2 - pw, cy - size / 2 - ph, tw + 2 * pw, size + 2 * ph, size * 0.35);
  ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 5; ctx.fillStyle = bg; ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.fillStyle = fg; ctx.fillText(text, cx - tw / 2, cy + size * 0.04); ctx.restore();
}
function popA(p, p0, p1) { if (p < p0 || p > p1) return 0; return Math.min(1, (p - p0) / 0.18, (p1 - p) / 0.18); }
function popS(p, p0) { const a = (p - p0) / SPEED; if (a < 0) return 0; if (a > 0.3) return 1; const k = a / 0.3; return 1 + Math.sin(k * Math.PI) * 0.12 * (1 - k) + (k < 0.4 ? (k / 0.4 - 1) * 0.2 : 0); }
function project(v) { const q = v.clone().project(camera); return [(q.x + 1) / 2 * W, (1 - q.y) / 2 * H]; }
function fmtNum(n) { return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }

function brand() {
  ctx.save(); ctx.font = `900 30px ${FONT}`; ctx.textBaseline = 'middle';
  const a = 'FAKTENFABRIK', b = 'RÜDIGER #4'; const wa = ctx.measureText(a).width, wb = ctx.measureText(b).width;
  const x = W / 2 - (wa + wb + 70) / 2, y = 205;
  roundRect(x - 18, y - 26, wa + 36, 52, 14); ctx.fillStyle = 'rgba(20,23,31,0.82)'; ctx.fill(); ctx.fillStyle = '#ffd33d'; ctx.fillText(a, x, y + 1);
  roundRect(x + wa + 52 - 18, y - 26, wb + 36, 52, 14); ctx.fillStyle = '#ff7a12'; ctx.fill(); ctx.fillStyle = '#ffffff'; ctx.fillText(b, x + wa + 52, y + 1);
  ctx.restore();
}
function drawLabels(p) {
  let al; const WH = ['#ffffff', '#1a1a1a'], RD = '#e8312a';
  if ((al = popA(p, 2.86, 3.88)) > 0) label('CHAOS-LEVEL 2', W / 2, 560, 108 * popS(p, 2.86), al, '#ff7a12');
  if (p >= 3.88) label('CHAOS-LEVEL 2', 210, 290, 34, Math.min(1, (p - 3.88) / 0.3), '#ff7a12');
  if ((al = popA(p, 0.4, 1.38)) > 0) { const s = RX(p); const [x, y] = project(V(s.x, 3.1, s.z)); label('Rüdiger', clamp(x, 220, W - 220), y, 58 * popS(p, 0.4), al); }
  if ((al = popA(p, 3.9, 4.84)) > 0) { label('178 Likes → Level 2 geschafft!', W / 2, 400, 52 * popS(p, 3.9), al, ...WH); label('Stand 19.12., 01:15 Uhr', W / 2, 492, 30, al, '#1a1d26'); }
  if ((al = popA(p, 6.14, 6.82)) > 0) label('„Ist bestimmt ein Drive-in.“', W / 2, 400, 54 * popS(p, 6.14), al, ...WH);
  if ((al = popA(p, 8.3, 8.95)) > 0) label('Volltreffer.', W / 2, 400, 66 * popS(p, 8.3), al, RD);
  if ((al = popA(p, 10.8, 12.1)) > 0) label('„Merkt doch keiner.“', W / 2, 400, 56 * popS(p, 10.8), al, ...WH);
  if ((al = popA(p, 12.3, 13.34)) > 0) label('Oma Erna, 82', 310, 480, 54 * popS(p, 12.3), al);
  if ((al = popA(p, 13.7, 14.72)) > 0) label('„Bitte rechts gehen!“', W / 2, 400, 52 * popS(p, 13.7), al, ...WH);
  if ((al = popA(p, 14.95, 15.58)) > 0) label('HUIIII!', W / 2 + 160, 420, 72 * popS(p, 14.95), al, ...WH);
  if ((al = popA(p, 17.15, 18.46)) > 0) label('„Was denn?“', W / 2, 400, 60 * popS(p, 17.15), al, ...WH);
  if ((al = popA(p, 18.9, 20.3)) > 0) label(fmtNum(lerp(3, 12480, ease(clamp((p - 18.9) / 1.2, 0, 1)))) + ' Besucher', W / 2, 400, 66, al, '#ff7a12');
  if ((al = popA(p, 20.45, 21.66)) > 0) label('Steht auf Rüdigers Kombi', W / 2, 400, 54 * popS(p, 20.45), al);
  if ((al = popA(p, 22.1, 22.92)) > 0) label('schlürf', 880, 520, 52 * popS(p, 22.1), al, ...WH);
  if ((al = popA(p, 25.42, 31.08)) > 0) label('Prüfungsfrage', W / 2, 400, 66, al, '#ffd33d', '#1a1a1a');
  if ((al = popA(p, 31.12, PE + 1)) > 0) { label('Morgen: Chaos-Level 3?', W / 2, 400, 56 * popS(p, 31.12), al, '#ff7a12'); label('👍 Like · 💬 Kommentar · ➕ Abo', W / 2, 506, 40, al, ...WH); }
  const opts = [[28.8, 'A', '3 Meter'], [29.32, 'B', '10 Meter'], [29.84, 'C', '5 Meter'], [30.56, 'D', 'Bis der Kaffee leer ist']];
  let oy = 880;
  for (const [ts, k, txt] of opts) {
    if (p < ts) { oy += 112; continue; } const a = Math.min(1, (p - ts) / 0.18);
    ctx.save(); ctx.globalAlpha = a; const x0 = 90, w = W - 180, h = 96; const yy = oy + (1 - a) * 20;
    roundRect(x0, yy, w, h, 26); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 4; ctx.fillStyle = 'rgba(255,255,255,0.97)'; ctx.fill(); ctx.shadowColor = 'transparent';
    roundRect(x0 + 14, yy + 14, 68, 68, 18); ctx.fillStyle = '#ff7a12'; ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.font = `900 46px ${FONT}`; ctx.textBaseline = 'middle'; ctx.textAlign = 'center'; ctx.fillText(k, x0 + 48, yy + h / 2 + 2);
    ctx.textAlign = 'left'; ctx.fillStyle = '#1a1a1a'; ctx.font = `800 40px ${FONT}`; ctx.fillText(txt, x0 + 104, yy + h / 2 + 2);
    ctx.restore(); oy += 112;
  }
}

// ---------- Bild
window.renderFrame = function (t) {
  const p = t * SPEED;
  const s = shotAt(p); const u = clamp((p - s[0]) / (Math.min(s[1], PE) - s[0]), 0, 1); const cam = s[2](u, p); const opt = s[3] || {};
  camera.position.copy(cam.pos); camera.fov = cam.fov || 38; camera.near = 0.08; camera.far = 3000; camera.updateProjectionMatrix(); camera.lookAt(cam.tgt); camera.updateMatrixWorld();
  hemi.intensity = 1.35; sun.intensity = 2.1;
  updateVehicles(p); updateRuedi(p); updateWelt(p);
  const dist = cam.pos.distanceTo(cam.tgt); const half = clamp(dist * 0.75, 25, 420);
  const sc2 = sun.shadow.camera; sc2.left = -half; sc2.right = half; sc2.top = half; sc2.bottom = -half; sc2.near = 1; sc2.far = half * 4 + 200; sc2.updateProjectionMatrix();
  sun.target.position.copy(cam.tgt); sun.position.copy(cam.tgt).add((opt.sunB ? V(-0.75, 1, 0.35) : V(0.55, 1, -0.5)).normalize().multiplyScalar(half * 1.6 + 80));
  renderer.render(scene, camera);
  const age = (p - s[0]) / SPEED;
  if (opt.whip && age < 0.16) { const k = 1 - age / 0.16; ctx.filter = `blur(${(14 * k).toFixed(1)}px)`; const dx = 60 * k * k; ctx.drawImage(glc, -dx, 0, W + 2 * dx, H); ctx.filter = 'none'; }
  else ctx.drawImage(glc, 0, 0);
  if (!window.__vig) { const g = ctx.createRadialGradient(W / 2, H * 0.46, H * 0.32, W / 2, H * 0.5, H * 0.78); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,14,30,0.42)'); window.__vig = g; }
  ctx.fillStyle = window.__vig; ctx.fillRect(0, 0, W, H);
  brand(); drawLabels(p); drawCaption(p);
  return out.toDataURL('image/jpeg', 0.92);
};
window.DUR = DUR;
window.ready = Promise.resolve(true);
