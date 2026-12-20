// Rüdiger #5 – Hupen innerorts (Ampel grün, Fahrschulauto steht). Szene, Kamera, Einblendungen.
// Aufbau nach v4b. Zeiten = Wortzeiten der Plasa-Aufnahme (vo.mp3, ungekürzt) in P; abgespielt mit SPEED 1,06.
import * as THREE from 'three';
import { buildCityFns } from '../city.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const W = 1080, H = 1920, DUR = 35.0;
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


// ---------- Bühne: Ampelkreuzung bei x=44, Häuserblock im Norden ist Kirchplatz, Häuserzeile im Süden wackelt
const CX = 44;
const wack = []; let hmI, rmI;
{
  const ims = scene.children.filter(o => o.isInstancedMesh), hm = ims.find(o => o.material.map), rm = ims.find(o => o !== hm && o.count === hm.count && o.geometry.type === 'CylinderGeometry'); hmI = hm; rmI = rm;
  const a = new THREE.Matrix4(), p = new THREE.Vector3(), z0 = new THREE.Matrix4().makeScale(0, 0, 0);
  for (let i = 0; i < hm.count; i++) { hm.getMatrixAt(i, a); p.setFromMatrixPosition(a); if (p.x > 5 && p.x < 39 && p.z < -5 && p.z > -39) { hm.setMatrixAt(i, z0); rm.setMatrixAt(i, z0); } else if (p.x > 4 && p.x < 84 && p.z > 5 && p.z < 15) { const b = new THREE.Matrix4(); rm.getMatrixAt(i, b); wack.push({ i, x: p.x, z: p.z, h: a.clone(), r: b }); } }
  for (const m of [hm, rm]) m.frustumCulled = false;
  for (const im of ims) if (/Icosahedron|Cylinder/.test(im.geometry.type) && im !== rm) for (let i = 0; i < im.count; i++) { im.getMatrixAt(i, a); p.setFromMatrixPosition(a); if (p.x > 5 && p.x < 39 && p.z < -5 && p.z > -39) im.setMatrixAt(i, z0); }
}
// ---------- Fahrzeuge (Welt-Zeit = P, also Wortzeit der Aufnahme)
const T = { stop: 3.7, gruen: 4.8, hup: 8.16, hupen: 10.5, hunde: 11.56, glocke: 12.92, wackeln: 14.36, schiff: 17.25, zettel: 21.46, gelb: 22.78, rot: 23.42 };
const LZ = LANE;
const vehicles = [];
const carCols = ['#d9483b', '#2f6fd6', '#f2f2f2', '#2b2f36', '#e8c13a', '#3aa35b', '#8a8f98', '#c7c9cc', '#6a3fb0', '#e07a2f', '#1f9ab0'];
function dirOf(k) { return [[0, -1], [1, 0], [0, 1], [-1, 0]][k]; }
function rightOf(d) { return [-d[1], d[0]]; }
function add(v) { vehicles.push(v); return v; }
const col = () => carCols[Math.floor(rnd() * carCols.length)];
const ruedi = add({ type: 'ruedi', x: 29.5, z: LZ, k: 1, kind: 'drive' });
for (const [tc, c] of [[0.5, '#d9483b'], [1.9, '#f2f2f2'], [5.6, '#2f6fd6'], [7.0, '#e8c13a']]) add({ z: -LZ, k: 3, color: c, kind: 'flow', tc, x: 0 });
['#2f6fd6', '#e8c13a'].forEach((c, n) => add({ x: 23.4 - n * 5.7, z: LZ, k: 1, color: c, kind: 'stau', t0: 3.9 + n * 0.3 }));
add({ type: 'bus', x: 8.6, z: LZ, k: 1, kind: 'stau', t0: 4.6 });
['#d9483b', '#8a8f98', '#3aa35b', '#2b2f36', '#e07a2f', '#f2f2f2'].forEach((c, n) => add({ type: n === 1 ? 'taxi' : undefined, x: -8.2 - n * 5.6, z: LZ, k: 1, color: n === 1 ? '#efe2b8' : c, kind: 'stau', t0: 4.9 + n * 0.1 }));
['#3aa35b', '#d9483b', '#c7c9cc', '#e8c13a', '#2f6fd6', '#f2f2f2'].forEach((c, n) => add({ x: 53.4 + n * 5.6, z: -LZ, k: 3, color: c, kind: 'pop', t0: T.hupen }));
['#c74f8a', '#1f9ab0', '#e8c13a', '#8a8f98', '#d9483b'].forEach((c, n) => add({ x: 8.4 + n * 5.8, z: -LZ, k: 3, color: c, kind: 'win', w: [[T.hupen, T.hunde], [18.98, 20.36]] }));
add({ type: 'truck', x: 59, z: LZ, k: 1, kind: 'pop', t0: T.hupen });
for (let x = -S * 6 + 7; x < S * 6; x += 5.4) { const cx = Math.round(x / S) * S; if (Math.abs(x - cx) < ROADW / 2 + 3) continue; if (!(x > 19 && x < 42)) add({ x, z: 4.45, k: 1, color: col(), kind: 'static' }); if (!(x > 3 && x < 41)) add({ x: x + 1.7, z: -4.45, k: 3, color: col(), kind: 'static' }); }
function queuePos(cx, cz, k, i) { const d = dirOf(k), r = rightOf(d); const back = 7.6 + 2.1 + i * 5.7; return [cx - d[0] * back + r[0] * LANE, cz - d[1] * back + r[1] * LANE]; }
for (let i = -R; i <= R; i++) for (let j = -R; j <= R; j++) for (let k = 0; k < 4; k++) { if (j === 0 && (k === 1 || k === 3)) continue; for (let n = 0; n < 4; n++) { const [x, z] = queuePos(i * S, j * S, k, n); if (Math.abs(x - CX) < 9 && z < -4 && z > -110) continue; if (rnd() < 0.6) add({ x, z, k, color: col(), kind: 'pop', t0: T.hupen }); } }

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

// ---------- Ampeln
const AMP = [];
const glowTex = canvasTex(128, 128, g => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,0.9)'); r.addColorStop(0.35, 'rgba(255,255,255,0.35)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
const LC = { r: ['#ff2a1c', '#3a1210'], y: ['#ffc21a', '#3a2d0e'], g: ['#20e070', '#0d3320'] };
function kopf(parent, x, y, z, s, quer) { // zeigt nach -x
  const h = new THREE.Group(); h.position.set(x, y, z); h.scale.setScalar(s); parent.add(h);
  const pl = mesh(new THREE.BoxGeometry(0.05, 1.75, 0.95), '#f4f4f4'); pl.position.x = 0.12; h.add(pl); const pl2 = mesh(new THREE.BoxGeometry(0.06, 1.62, 0.82), '#14161a'); pl2.position.x = 0.1; h.add(pl2);
  const b = mesh(new RoundedBoxGeometry(0.34, 1.42, 0.5, 3, 0.08), '#1c1f24'); h.add(b); const la = {};
  [['r', 0.45], ['y', 0], ['g', -0.45]].forEach(([k, dy]) => { const m = new THREE.MeshBasicMaterial({ color: LC[k][1] }); const l = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.05, 24).rotateZ(Math.PI / 2), m); l.position.set(-0.18, dy, 0); h.add(l); const v = mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.22, 18, 1, true, -Math.PI / 2, Math.PI).rotateZ(Math.PI / 2), new THREE.MeshLambertMaterial({ color: '#0f1114', side: THREE.DoubleSide })); v.position.set(-0.26, dy, 0); h.add(v); const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: LC[k][0], transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); gl.position.set(-0.3, dy, 0); gl.scale.setScalar(0.95); h.add(gl); la[k] = { m, gl }; });
  AMP.push({ la, quer });
}
function ampel(x, z, rot, arm, quer) { const g = new THREE.Group(); g.position.set(x, 0.3, z); g.rotation.y = rot; scene.add(g); const p = mesh(new THREE.CylinderGeometry(0.1, 0.14, 6.3, 12), '#5f666e'); p.position.y = 3.15; g.add(p); if (arm) { const a = mesh(new THREE.CylinderGeometry(0.07, 0.09, arm + 0.3, 10).rotateX(Math.PI / 2), '#5f666e'); a.position.set(0, 6.15, -arm / 2); g.add(a); kopf(g, -0.05, 5.2, -arm, 1.25, quer); } kopf(g, -0.2, 2.75, 0, 0.8, quer); }
ampel(39.5, 5.75, 0, 3.45, 0); ampel(48.5, -5.75, Math.PI, 3.45, 0); ampel(49.75, 5.5, -Math.PI / 2, 0, 1);
function updateAmpel(t) { for (const a of AMP) { const on = a.quer ? { r: 1 } : t < 4.46 ? { r: 1 } : t < T.gruen - 0.04 ? { r: 1, y: 1 } : t < T.gelb ? { g: 1 } : t < T.rot ? { y: 1 } : { r: 1 }; for (const k of ['r', 'y', 'g']) { a.la[k].m.color.set(LC[k][on[k] ? 0 : 1]); a.la[k].gl.visible = !!on[k]; } } }

// ---------- Rüdigers Sonnenbrille (seit Chaos-Level 2), linker Arm, Strafzettel
const brille = new THREE.Group(); ruedSeat.add(brille);
{ const M = new THREE.MeshPhongMaterial({ color: '#0c0d10', shininess: 140, specular: '#3a4350' }); for (const z of [0.12, -0.12]) { const l = mesh(new RoundedBoxGeometry(0.05, 0.14, 0.205, 3, 0.022), M); l.position.set(0.325, 0, z); brille.add(l); const t = mesh(new THREE.BoxGeometry(0.36, 0.03, 0.03), M); t.position.set(0.15, 0.03, z * 2.2); brille.add(t); } const b = mesh(new THREE.BoxGeometry(0.04, 0.035, 0.08), M); b.position.set(0.33, 0.04, 0); brille.add(b); const top = mesh(new THREE.BoxGeometry(0.045, 0.03, 0.47), M); top.position.set(0.32, 0.07, 0); brille.add(top); }
const limb = (r, mat) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 12), mat); m.castShadow = true; rCar.add(m); return m; };
const upA = limb(0.075, SLEEVE), loA = limb(0.055, SKIN), elb = mesh(new THREE.SphereGeometry(0.074, 10, 8), SLEEVE); rCar.add(elb);
function setLimb(m, a, b) { const d = b.clone().sub(a), L = d.length(); m.position.copy(a).add(b).multiplyScalar(0.5); m.scale.set(1, L, 1); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.multiplyScalar(1 / L)); }
const faust = mesh(new THREE.SphereGeometry(0.085, 12, 10), SKIN); rCar.add(faust);
const zettel = new THREE.Group(); rCar.add(zettel);
{
  const lt = canvasTex(1024, 760, (g, w, h) => { g.fillStyle = '#fffdf6'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c9c2b0'; g.lineWidth = 14; g.strokeRect(7, 7, w - 14, h - 14); g.fillStyle = '#e8312a'; g.fillRect(0, 50, w, 170); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.font = `900 100px ${FF}`; g.fillText('STRAFZETTEL', w / 2, 142); g.fillStyle = '#1a1a1a'; g.font = `800 62px ${FF}`; g.fillText('Grundlos gehupt,', w / 2, 300); g.fillText('andere belästigt', w / 2, 380); g.font = `900 240px ${FF}`; g.fillStyle = '#e8312a'; g.fillText('10 €', w / 2, 590); });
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
const PAL = ['#d9483b', '#2f6fd6', '#3aa35b', '#e8a13a', '#1f9ab0', '#c74f8a', '#4a4f5a', '#7d5bd0'], HUT = ['#e8312a', '#ffffff', '#2b8f80', '#ffcf1f', null, '#2f6fd6'];
const mk = i => makePerson({ coat: PAL[i % 8], hat: HUT[(i * 5 + 1) % 6], hair: ['#5a3a22', '#2b2018', '#c99a4c'][i % 3], schal: i % 2 ? HUT[(i + 2) % 4] : null, pants: ['#2f3542', '#4a3b30', '#25406b'][i % 3] });

// ---------- Fahrschulauto (steht vorn an der Ampel, abgewürgt)
const FX = 35.45, fCar = new THREE.Group(); scene.add(fCar); let schueler, lehrer; const schweiss = [];
{
  fCar.add(mesh(geo.ruedi.b, new THREE.MeshPhongMaterial({ color: '#f3f5f7', shininess: 60 }))); const st = mesh(new THREE.BoxGeometry(4.3, 0.2, 1.99), '#1f66d1', { cast: false }); st.position.y = 0.78; fCar.add(st);
  fCar.add(mesh(geo.ruedi.c, new THREE.MeshLambertMaterial({ color: '#cfe8f5', transparent: true, opacity: 0.16 }), { cast: false })); const ro = mesh(new THREE.BoxGeometry(3.1, 0.08, 1.75), '#e3e7ea', { cast: false }); ro.position.set(-0.55, 2.0, 0); fCar.add(ro);
  for (const [x, z] of [[1.45, 0.98], [1.45, -0.98], [-1.45, 0.98], [-1.45, -0.98]]) { const w = mesh(wheel, '#222'); w.position.set(x, 0.38, z); fCar.add(w); }
  for (const z of [0.65, -0.65]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.2, 0.4), new THREE.MeshBasicMaterial({ color: '#fff6d0' })); l.position.set(2.31, 0.95, z); fCar.add(l); const r = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.2, 0.4), new THREE.MeshBasicMaterial({ color: '#d8201c' })); r.position.set(-2.31, 0.95, z); fCar.add(r); }
  const tx = canvasTex(1024, 230, (g, w, h) => { g.fillStyle = '#1f66d1'; g.fillRect(0, 0, w, h); g.strokeStyle = '#fff'; g.lineWidth = 12; g.strokeRect(10, 10, w - 20, h - 20); g.fillStyle = '#fff'; g.font = `900 142px ${FF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('FAHRSCHULE', w / 2, h / 2 + 8, 960); });
  const tm = new THREE.MeshBasicMaterial({ map: tx }), bl = lam('#1f66d1'); const s = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.42, 1.65), [tm, tm, bl, bl, bl, bl]); s.position.set(-0.3, 2.26, 0); fCar.add(s);
  const dash = mesh(new RoundedBoxGeometry(0.42, 0.2, 1.62, 3, 0.07), '#2d3138'); dash.position.set(0.8, 1.27, 0); fCar.add(dash); const sw = mesh(new THREE.TorusGeometry(0.19, 0.028, 10, 28), '#15171b'); sw.rotation.y = Math.PI / 2; sw.position.set(0.5, 1.36, -0.38); fCar.add(sw);
  const sit = (o, z) => { const p = makePerson(o); scene.remove(p); fCar.add(p); p.position.set(0, -0.27, z); p.userData.leg.forEach(l => l.visible = false); return p; };
  schueler = sit({ coat: '#ffcf1f', hair: '#8a4a1f', schal: null }, -0.4); lehrer = sit({ coat: '#4a4f5a', hair: '#6d6d72' }, 0.42);
  for (const z of [0.1, -0.1]) { const m = mesh(new THREE.SphereGeometry(0.062, 10, 8), '#ffffff', { cast: false }); m.position.set(0.205, 1.9, z); schueler.add(m); const pu = mesh(new THREE.SphereGeometry(0.026, 8, 8), '#111', { cast: false }); pu.position.set(0.252, 1.9, z * 0.9); schueler.add(pu); } const mu = mesh(new THREE.SphereGeometry(0.055, 10, 8), '#7a1f1f', { cast: false }); mu.position.set(0.215, 1.745, 0); mu.scale.set(0.5, 1, 1.2); schueler.add(mu); const sb = mesh(new THREE.BoxGeometry(0.06, 0.05, 0.2), '#6d6d72'); sb.position.set(0.235, 1.76, 0); lehrer.add(sb);
  for (let i = 0; i < 6; i++) { const d = mesh(new THREE.SphereGeometry(0.035, 8, 8), new THREE.MeshBasicMaterial({ color: '#58b8ff' }), { cast: false }); d.scale.y = 1.5; fCar.add(d); schweiss.push(d); }
}
// ---------- Hunde
function makeDog(o) {
  const g = new THREE.Group(), f = lam(o.c), f2 = lam(o.c2 || o.c), L = o.l || 0.8, h = o.h || 0.42; g.userData = {};
  const b = mesh(new RoundedBoxGeometry(L, 0.34, 0.32, 3, 0.13), f); b.position.y = h + 0.1; g.add(b);
  for (const x of [L * 0.36, -L * 0.36]) for (const z of [0.1, -0.1]) { const l = mesh(new THREE.BoxGeometry(0.1, h, 0.1), f2); l.position.set(x, h / 2, z); g.add(l); }
  const tl = mesh(new THREE.CapsuleGeometry(0.04, 0.26, 4, 8), f); tl.position.set(-L * 0.5 - 0.06, h + 0.32, 0); tl.rotation.z = 0.6; g.add(tl); g.userData.tail = tl;
  const n = new THREE.Group(); n.position.set(L * 0.42, h + 0.22, 0); g.add(n); g.userData.neck = n; const nk = mesh(new THREE.CapsuleGeometry(0.1, 0.2, 4, 10), f); nk.position.y = 0.1; n.add(nk); const hd = new THREE.Group(); hd.position.y = 0.3; n.add(hd); g.userData.head = hd;
  hd.add(mesh(new THREE.SphereGeometry(0.19, 14, 12), f)); const sn = mesh(new RoundedBoxGeometry(0.26, 0.1, 0.16, 3, 0.05), f2); sn.position.set(0.23, 0.0, 0); hd.add(sn); const no = mesh(new THREE.SphereGeometry(0.05, 10, 8), '#14110f'); no.position.set(0.36, 0.04, 0); hd.add(no);
  const jw = new THREE.Group(); jw.position.set(0.1, -0.05, 0); hd.add(jw); const j = mesh(new RoundedBoxGeometry(0.22, 0.06, 0.13, 3, 0.03), f2); j.position.set(0.11, -0.02, 0); jw.add(j); const to = mesh(new THREE.BoxGeometry(0.16, 0.025, 0.08), '#e8607a'); to.position.set(0.11, 0.02, 0); jw.add(to); g.userData.jaw = jw;
  for (const z of [0.09, -0.09]) { const e = mesh(new THREE.SphereGeometry(0.032, 8, 8), '#111'); e.position.set(0.15, 0.08, z); hd.add(e); } for (const z of [0.17, -0.17]) { const e = mesh(new RoundedBoxGeometry(0.12, 0.24, 0.05, 2, 0.02), lam(o.ohr || '#4a2f1e')); e.position.set(-0.03, o.spitz ? 0.2 : -0.03, z * (o.spitz ? 0.6 : 1.05)); hd.add(e); }
  const cb = mesh(new THREE.TorusGeometry(0.12, 0.03, 8, 18).rotateX(Math.PI / 2), o.band || '#d8261c'); cb.position.y = 0.12; n.add(cb); g.scale.setScalar(o.s || 1.25); scene.add(g); return g;
}
const DZ = -7.2, hunde = [[25.5, { c: '#b9783f', c2: '#8e5528', l: 1.15, h: 0.2, band: '#2f6fd6' }], [26.6, { c: '#f2efe8', c2: '#ffffff', h: 0.5, ohr: '#2b2b2e', s: 1.35 }], [27.9, { c: '#3a3d45', c2: '#c9a070', h: 0.55, spitz: 1, ohr: '#2b2d33', s: 1.5 }], [29.1, { c: '#e8c48a', h: 0.3, l: 0.6, s: 1.0, ohr: '#c99a5c', band: '#2b8f80' }], [30.2, { c: '#8d5a3a', c2: '#f2efe8', h: 0.46, s: 1.35 }]].map(([x, o], i) => { const g = makeDog(o); g.position.set(x, 0.36, DZ - (i % 2) * 0.7); g.rotation.y = i < 3 ? -0.75 : -2.35; return g; });
const halter = [[26.1, 1], [28.5, 4], [30.6, 6]].map(([x, i]) => { const g = mk(i); g.position.set(x, 0.36, DZ - 2.0); g.rotation.y = -Math.PI / 2; return g; });

// ---------- Kirche mit Glocken
const glocken = [];
{
  const g = new THREE.Group(); g.position.set(21, 0.35, -33); scene.add(g); const ST = '#e9e0cc', RF = '#a5452f', DK = '#4a3b30';
  const tw = mesh(new THREE.BoxGeometry(5.4, 14, 5.4), ST); tw.position.y = 7; g.add(tw); for (const y of [4.6, 13.95]) { const s = mesh(new THREE.BoxGeometry(5.8, 0.35, 5.8), '#cdbf9f'); s.position.y = y; g.add(s); }
  for (const x of [-2.35, 2.35]) for (const z of [-2.35, 2.35]) { const p = mesh(new THREE.BoxGeometry(0.7, 4.6, 0.7), ST); p.position.set(x, 16.3, z); g.add(p); } const s = mesh(new THREE.BoxGeometry(5.9, 0.5, 5.9), '#cdbf9f'); s.position.y = 18.7; g.add(s);
  const sp = mesh(new THREE.ConeGeometry(4.3, 8.5, 4), RF); sp.rotation.y = Math.PI / 4; sp.position.y = 23.2; g.add(sp); const ba = mesh(new THREE.SphereGeometry(0.3, 12, 10), '#ffcf1f'); ba.position.y = 27.6; g.add(ba); const k1 = mesh(new THREE.BoxGeometry(0.14, 1.4, 0.14), '#ffcf1f'); k1.position.y = 28.4; g.add(k1); const k2 = mesh(new THREE.BoxGeometry(0.8, 0.14, 0.14), '#ffcf1f'); k2.position.y = 28.6; g.add(k2);
  const cl = canvasTex(512, 512, (q, w) => { q.fillStyle = '#1d2b45'; q.beginPath(); q.arc(256, 256, 250, 0, 7); q.fill(); q.strokeStyle = '#ffcf1f'; q.lineWidth = 16; q.beginPath(); q.arc(256, 256, 236, 0, 7); q.stroke(); q.lineCap = 'round'; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; q.lineWidth = i % 3 ? 10 : 20; q.beginPath(); q.moveTo(256 + Math.sin(a) * 175, 256 - Math.cos(a) * 175); q.lineTo(256 + Math.sin(a) * 210, 256 - Math.cos(a) * 210); q.stroke(); } q.lineWidth = 20; q.beginPath(); q.moveTo(256, 256); q.lineTo(256 + Math.sin(4.2) * 110, 256 - Math.cos(4.2) * 110); q.stroke(); q.lineWidth = 14; q.beginPath(); q.moveTo(256, 256); q.lineTo(256, 92); q.stroke(); });
  const cf = new THREE.Mesh(new THREE.CircleGeometry(1.55, 32), new THREE.MeshLambertMaterial({ map: cl, emissive: '#fff', emissiveMap: cl, emissiveIntensity: 0.25 })); cf.position.set(0, 11.2, 2.73); g.add(cf);
  const na = mesh(new THREE.BoxGeometry(13, 7, 7), ST); na.position.set(9, 3.5, -0.4); g.add(na); const sh = new THREE.Shape(); sh.moveTo(-4, 0); sh.lineTo(4, 0); sh.lineTo(0, 4); const rf = mesh(new THREE.ExtrudeGeometry(sh, { depth: 13.4, bevelEnabled: false }).rotateY(Math.PI / 2), RF); rf.position.set(2.4, 7, -0.4); g.add(rf);
  for (let i = 0; i < 4; i++) { const w = mesh(new THREE.BoxGeometry(1.2, 3.4, 0.1), '#35506b'); w.position.set(4.4 + i * 2.9, 3.7, 3.12); g.add(w); const r = mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.1, 18).rotateX(Math.PI / 2), '#35506b'); r.position.set(4.4 + i * 2.9, 5.4, 3.12); g.add(r); }
  const tr = mesh(new THREE.BoxGeometry(2.2, 3.2, 0.12), DK); tr.position.set(0, 1.6, 2.72); g.add(tr);
  const bal = mesh(new THREE.BoxGeometry(5, 0.3, 0.3), DK); bal.position.set(0, 18.1, 0.6); g.add(bal); const BR = new THREE.MeshPhongMaterial({ color: '#d99a2b', shininess: 90, specular: '#ffe9a8', side: THREE.DoubleSide });
  for (const [x, s] of [[-1.05, 1.0], [1.15, 0.78]]) { const p = new THREE.Group(); p.position.set(x, 18.0, 0.6); g.add(p); const pr = [[0.0, 0], [0.42, -0.06], [0.55, -0.3], [0.62, -0.9], [0.8, -1.45], [1.12, -1.95], [1.16, -2.1]].map(([r, y]) => new THREE.Vector2(r, y)); const b = mesh(new THREE.LatheGeometry(pr, 30), BR); b.position.y = -0.2; p.add(b); const kl = new THREE.Group(); kl.position.y = -0.4; const ks = mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.7, 8), '#2b2f36'); ks.position.y = -0.85; kl.add(ks); const kk = mesh(new THREE.SphereGeometry(0.24, 12, 10), '#2b2f36'); kk.position.y = -1.85; kl.add(kk); p.add(kl); p.scale.setScalar(s); glocken.push({ p, kl, ph: x }); }
}

// ---------- Kreuzfahrtschiff „Merkt Keiner“ (Bug zeigt nach +z)
const ship = new THREE.Group(); scene.add(ship); const SL = 84, SH = 9; const gischt = [], dampf = [], wink = [];
{
  const hw = (s, y) => 6.1 * Math.pow(Math.min(1, s / (26 - y * 0.9)), 0.62) * (s > SL - 8 ? lerp(1, 0.82, (s - SL + 8) / 8) : 1) * (0.86 + 0.14 * Math.min(1, y / 5)), vor = y => 4.2 * Math.pow(y / SH, 1.5);
  const ss = []; for (let i = 0; i <= 44; i++) ss.push(SL * Math.pow(i / 44, 1.7));
  const band = (y0, y1, c) => { const p = [], ix = []; for (const q of [1, -1]) { const o = p.length / 3; for (const s of ss) for (const y of [y0, y1]) p.push(q * hw(s, y), y, vor(y) * Math.max(0, 1 - s / 30) - s); for (let i = 0; i < ss.length - 1; i++) { const a = o + i * 2; q > 0 ? ix.push(a, a + 2, a + 1, a + 1, a + 2, a + 3) : ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); const m = mesh(g, new THREE.MeshPhongMaterial({ color: c, shininess: 50, side: THREE.DoubleSide })); m.frustumCulled = false; ship.add(m); };
  band(0, 1.5, '#b3261e'); band(1.5, 1.8, '#ffffff'); for (let y = 1.8; y < 6.0; y += 1.4) band(y, y + 1.4, '#17386e'); band(6.0, 6.5, '#ffcf1f'); band(6.5, 8.2, '#ffffff'); band(8.2, SH, '#ffffff');
  const p = [], ix = []; for (const s of ss) { const z = vor(SH - 0.5) * Math.max(0, 1 - s / 30) - s; p.push(hw(s, 8.5), 8.35, z, -hw(s, 8.5), 8.35, z); } for (let i = 0; i < ss.length - 1; i++) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); dg.setIndex(ix); dg.computeVertexNormals(); ship.add(mesh(dg, new THREE.MeshLambertMaterial({ color: '#c99350', side: THREE.DoubleSide })));
  const wt = canvasTex(1024, 128, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); for (let i = 0; i < 16; i++) { g.fillStyle = i % 5 === 2 ? '#ffd98a' : '#3d6c96'; rr(g, 12 + i * 64, 28, 42, 66, 8); g.fill(); g.fillStyle = '#c9d4de'; g.fillRect(6 + i * 64, 100, 54, 6); } g.fillStyle = '#d5dbe1'; g.fillRect(0, 116, w, 12); });
  const deck = (y, z0, z1, w, h) => { const l = z0 - z1; const ts = wt.clone(); ts.wrapS = THREE.RepeatWrapping; ts.repeat.x = Math.round(l / 16); const tf = wt.clone(); tf.wrapS = THREE.RepeatWrapping; tf.repeat.x = 0.6; const ms = new THREE.MeshLambertMaterial({ map: ts }), mf = new THREE.MeshLambertMaterial({ map: tf }), mw = lam('#eef2f5'); const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, l), [ms, ms, mw, mw, mf, mf]); m.position.set(0, y + h / 2, (z0 + z1) / 2); m.castShadow = m.receiveShadow = true; ship.add(m); };
  for (let i = 0; i < 5; i++) deck(8.4 + i * 1.75, -15 - i * 1.5, -78 + i * 1.2, 10.8 - i * 0.5, 1.75);
  const br = mesh(new THREE.BoxGeometry(12.6, 1.5, 4), '#ffffff'); br.position.set(0, 17.9, -23.5); ship.add(br); const bw = mesh(new THREE.BoxGeometry(12.7, 0.8, 4.1), '#1c2f45', { cast: false }); bw.position.set(0, 18.05, -23.4); ship.add(bw);
  const fu = mesh(new THREE.CylinderGeometry(1.7, 2.2, 6, 20), '#ff7a12'); fu.position.set(0, 20.2, -52); fu.rotation.x = -0.15; ship.add(fu); const fb = mesh(new THREE.CylinderGeometry(1.86, 1.95, 1.1, 20), '#17386e'); fb.position.set(0, 21.2, -52.15); fb.rotation.x = -0.15; ship.add(fb); const ma = mesh(new THREE.CylinderGeometry(0.12, 0.2, 5, 8), '#ffffff'); ma.position.set(0, 20.8, -25); ship.add(ma);
  for (const q of [1, -1]) for (let i = 0; i < 7; i++) { const b = mesh(new THREE.CapsuleGeometry(0.62, 3.0, 5, 12).rotateX(Math.PI / 2), '#ff7a12'); b.position.set(q * 5.9, 9.7, -26 - i * 6.6); ship.add(b); }
  const nt = canvasTex(1024, 180, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.font = `900 130px ${FF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('MERKT KEINER', w / 2, h / 2 + 6, 1000); });
  for (const q of [1, -1]) { const s0 = 5.5, s1 = 16.5, y = 4.6, at = (s, yy) => V(q * (hw(s, yy) + 0.09), yy, vor(yy) * (1 - s / 30) - s); const N = 12, pp = [], uv = [], id = []; for (let i = 0; i <= N; i++) { const s = lerp(s0, s1, i / N); for (const [yy, vv] of [[y - 1.0, 0], [y + 1.0, 1]]) { const a = at(s, yy); pp.push(a.x, a.y, a.z); uv.push(q > 0 ? i / N : 1 - i / N, vv); } if (i < N) { const a = i * 2; id.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pp, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(id); ship.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: nt, transparent: true, side: THREE.DoubleSide }))); const an = mesh(new THREE.BoxGeometry(0.2, 1.5, 0.25), '#2b2f36'); const a = at(3.6, 5.1); an.position.set(a.x, a.y, a.z); ship.add(an); const a2 = mesh(new THREE.BoxGeometry(0.3, 0.25, 1.2), '#2b2f36'); a2.position.set(a.x, a.y - 0.7, a.z); ship.add(a2); }
  for (let i = 0; i < 7; i++) { const p = mk(i + 2); scene.remove(p); ship.add(p); p.position.set((i - 3) * 0.95, 8.4, -3.4 - Math.abs(i - 3) * 1.15); p.rotation.y = -Math.PI / 2; p.scale.setScalar(1.25); p.userData.i = i; wink.push(p); }
  const ws = new THREE.Mesh(new THREE.PlaneGeometry(9.8, SL + 20).rotateX(-Math.PI / 2), new THREE.MeshPhongMaterial({ color: '#2f8fd0', shininess: 120 })); ws.position.set(0, 0.16, -(SL + 20) / 2 + 2.4); ws.receiveShadow = true; ship.add(ws);
  for (let i = 0; i < 46; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, color: '#ffffff', transparent: true, depthWrite: false })); s.userData = { i, q: i % 2 ? 1 : -1, r: rnd(), v: rnd() }; ship.add(s); gischt.push(s); }
  for (let i = 0; i < 14; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, color: '#ffffff', transparent: true, depthWrite: false })); s.userData = { i }; ship.add(s); dampf.push(s); }
}
// ---------- Hup-Zeichen über den Autos, Schallringe vor dem Kombi, Staub an den Häusern
const tut = canvasTex(384, 220, (g, w, h) => { g.lineJoin = 'round'; rr(g, 12, 12, w - 24, h - 60, 46); g.fillStyle = '#ffcf1f'; g.fill(); g.lineWidth = 12; g.strokeStyle = '#1a1a1a'; g.stroke(); g.beginPath(); g.moveTo(160, h - 52); g.lineTo(192, h - 8); g.lineTo(224, h - 52); g.closePath(); g.fillStyle = '#1a1a1a'; g.fill(); g.font = `900 104px ${FF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('TÜÜT', w / 2, 94, w - 70); });
const iTut = new THREE.InstancedMesh(new THREE.PlaneGeometry(1.75, 1), new THREE.MeshBasicMaterial({ map: tut, transparent: true, alphaTest: 0.35 }), vehicles.length + 1); iTut.frustumCulled = false; scene.add(iTut);
const ringTex = canvasTex(256, 256, g => { g.strokeStyle = '#ffcf1f'; g.lineWidth = 20; g.beginPath(); g.arc(128, 128, 112, 0, 7); g.stroke(); }); const ringe = [0, 1, 2].map(i => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: ringTex, transparent: true, side: THREE.DoubleSide, depthWrite: false })); m.rotation.y = Math.PI / 2; m.userData.i = i; scene.add(m); return m; });
const dust = []; for (let i = 0; i < 40; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, color: '#e9dfcc', transparent: true, depthWrite: false })); s.userData = { x: 8 + rnd() * 30, y: 1 + rnd() * 9, p: rnd() }; scene.add(s); dust.push(s); }
driver(busG, 5.5, 2.3, -0.45, '#22304a');

// ---------- Bewegung
const bowZ = t => lerp(-100, -8.5, 1 - Math.pow(1 - clamp((t - 16.75) / 2.0, 0, 1), 2.4));
const hupt = t => (t > T.hup && t < 8.95) || (t > 15.6 && t < 17.25) || (t > T.hupen && t < T.hunde);
function vState(v, t) {
  const d = dirOf(v.k); let x = v.x, z = v.z, s = 1;
  if (v.kind === 'drive') { const u = Math.max(0, T.stop - t); x = v.x - (u <= 1.2 ? 3.75 * u * u : 5.4 + 9 * (u - 1.2)); }
  else if (v.kind === 'flow') { const rx = vState(ruedi, v.tc).x; x = rx - 9 * (t - v.tc); s = Math.abs(t - v.tc) < 3 && t < 7.9 ? 1 : 0; }
  else if (v.kind === 'stau') { const u = clamp((t - v.t0) / 0.9, 0, 1); x = v.x - d[0] * (1 - u) * (1 - u) * 14; s = t < v.t0 ? 0 : 1; }
  else if (v.kind === 'pop') s = t < v.t0 ? 0 : 1;
  else if (v.kind === 'win') s = v.w.some(q => t >= q[0] && t < q[1]) ? 1 : 0;
  return { x, z, s, rot: Math.atan2(-d[1], d[0]), y: 0 };
}
const whOff = [[1.35, 0.38, 0.95], [1.35, 0.38, -0.95], [-1.35, 0.38, 0.95], [-1.35, 0.38, -0.95]];
const o1 = V(0, 0, 0);
function updateVehicles(t) {
  let ci = 0, hi = -1; const gross = t > 18.9 && t < 20.4 || t > 24.3; taxiSign.visible = false;
  for (const v of vehicles) {
    const st = vState(v, t); hi++; { const ph = (hi * 0.37) % 1, k = Math.max(0, Math.sin((t * 2.6 + ph) * 6.283)), on = st.s > 0 && t > T.hupen && t < 20.36 && !(v === ruedi && t > T.hunde) && !(t > 15.5 && t < T.schiff) && Math.hypot(camera.position.x - st.x, camera.position.z - st.z, camera.position.y - 3) > 9 ? k : 0, z = on * (gross ? 2.9 : 1.35); m4.compose(pv.set(st.x, (v.type === 'bus' || v.type === 'truck' ? 4.4 : 3.0) + 0.4 * on + (gross ? 1.2 : 0), st.z), camera.quaternion, sc.set(z, z, z)); iTut.setMatrixAt(hi, m4); } ee.set(0, st.rot, 0); qq.setFromEuler(ee); const sp = specials[v.type];
    if (sp) { sp.position.set(st.x, st.y, st.z); sp.quaternion.copy(qq); sp.visible = st.s > 0; continue; }
    sc.set(st.s, st.s, st.s); m4.compose(pv.set(st.x, st.y, st.z), qq, sc); iBody.setMatrixAt(ci, m4); iCab.setMatrixAt(ci, m4);
    const put = (im, i, ox, oy, oz) => { o1.set(ox, oy, oz).multiplyScalar(st.s).applyQuaternion(qq); m4.compose(pv.set(st.x + o1.x, st.y + o1.y, st.z + o1.z), qq, sc); im.setMatrixAt(i, m4); };
    for (let w = 0; w < 4; w++) put(iWh, ci * 4 + w, ...whOff[w]);
    for (let j = 0; j < 2; j++) { const lz = j ? -0.62 : 0.62; put(iHead, ci * 2 + j, 2.1, 0.92, lz); put(iTail, ci * 2 + j, -2.1, 0.98, lz); }
    if (v.type === 'taxi') { o1.set(-0.2, 2.05, 0).applyQuaternion(qq); taxiSign.position.set(st.x + o1.x, st.y + o1.y, st.z + o1.z); taxiSign.quaternion.copy(qq); taxiSign.visible = st.s > 0; }
    ci++;
  }
  for (const m of [iBody, iCab, iWh, iHead, iTail, iTut]) m.instanceMatrix.needsUpdate = true;
}
function updateRuedi(t) {
  const kuck = (a, b) => ease((t - a) / 0.22) * (1 - ease((t - b) / 0.22));
  ruedSeat.rotation.y = -0.5 * kuck(9.0, 9.9) + 0.35 * kuck(16.4, 17.2) + 0.75 * kuck(20.5, 21.3) - 0.2 * kuck(6.4, 7.0); ruedSeat.rotation.z = -0.06 * kuck(6.3, 7.1) - 0.1 * (hupt(t) ? 1 : 0);
  brille.position.set(0, 1.885, 0); zettel.visible = t >= T.zettel - 0.15;
  const aus = ease((t - 7.5) / 0.3) * (1 - ease((t - (T.hup - 0.1)) / 0.1)), dr = hupt(t) ? 1 : 0, A = V(0.05, 1.22, -0.64);
  const hand = V(0.46, 1.42, -0.5).lerp(V(0.2, 1.78, -0.62), aus).lerp(V(0.47 + 0.015 * Math.sin(t * 40), 1.38, -0.36), dr), el = V(0.26, 1.2, -0.62).lerp(V(0.05, 1.5, -0.82), aus);
  setLimb(upA, A, el); setLimb(loA, el, hand); elb.position.copy(el); faust.position.copy(hand);
  rCar.position.y = dr * 0.015 * Math.sin(t * 60);
}
function updateWelt(t) {
  updateAmpel(t);
  // Fahrschulauto: hoppelt bei „Keiner fährt“, danach ratlos
  const hp = [5.3, 5.62, 22.95].map(a => { const u = clamp((t - a) / 0.3, 0, 1); return u > 0 && u < 1 ? Math.sin(u * Math.PI) : 0; }), h = Math.max(...hp); fCar.position.set(FX + 0.22 * h, 0.05 * h, LZ); fCar.rotation.z = 0.035 * h;
  schueler.userData.arm.forEach((a, i) => a.rotation.z = 1.35 + 0.08 * Math.sin(t * 30 + i)); schueler.rotation.y = 0.25 * Math.sin(t * 7); lehrer.rotation.y = t > 5.2 ? 0.55 : 0; lehrer.userData.arm[0].rotation.z = t > 5.2 ? 2.6 + 0.2 * Math.sin(t * 12) : 0.4; lehrer.userData.arm[1].rotation.z = 0.5;
  schweiss.forEach((d, i) => { const a = (t * 1.6 + i / 6) % 1, q = i % 2 ? 1 : -1; d.visible = t > 5.1 && t < 10.5; d.position.set(0.1, 1.85 + 0.35 * Math.sin(a * Math.PI) - 0.1 * a, -0.4 + q * (0.22 + a * 0.32)); });
  hunde.forEach((g, i) => { const u = g.userData, k = ease((t - T.hunde + 0.1 - i * 0.05) / 0.2); g.visible = t > 4; u.neck.rotation.z = 0.15 * k; u.head.rotation.z = k * (0.95 + 0.1 * Math.sin(t * 9 + i)); u.jaw.rotation.z = -k * (0.5 + 0.2 * Math.sin(t * 14 + i * 2)); u.tail.rotation.x = 0.5 * Math.sin(t * 10 + i); });
  halter.forEach((g, i) => { const k = ease((t - 10.7) / 0.2); walkP(g, 0); g.userData.arm.forEach((a, n) => { a.rotation.z = 0; a.rotation.x = (n ? -1 : 1) * 2.62 * k; a.position.z = (n ? -1 : 1) * lerp(0.38, 0.5, k); }); });
  glocken.forEach((g, i) => { const k = ease((t - T.glocke + 0.35) / 0.4), a = 0.85 * Math.sin((t - T.glocke) * 7.5 + i * 1.3); g.p.rotation.z = k * a; g.kl.rotation.z = -k * 0.5 * a; });
  const wk = ease((t - T.wackeln + 0.05) / 0.12) * (1 - 0.75 * ease((t - 17.2) / 0.4)) * (1 - ease((t - 20.3) / 0.2)); const T1 = new THREE.Matrix4(), T2 = new THREE.Matrix4(), R1 = new THREE.Matrix4(), S1 = new THREE.Matrix4();
  for (const w of wack) { const q = w.i * 1.7, an = wk * 0.085 * Math.sin(t * 15 + q), sq = 1 + wk * 0.07 * Math.sin(t * 22 + q); T1.makeTranslation(w.x, 0.35, w.z); T2.makeTranslation(-w.x, -0.35, -w.z); R1.makeRotationZ(an); S1.makeScale(1, sq, 1); m4.copy(T1).multiply(R1).multiply(S1).multiply(T2); const b = m4.clone().multiply(w.h); hmI.setMatrixAt(w.i, b); rmI.setMatrixAt(w.i, m4.multiply(w.r)); } hmI.instanceMatrix.needsUpdate = rmI.instanceMatrix.needsUpdate = true;
  for (const s of dust) { const u = s.userData, a = (t * 1.1 + u.p) % 1; s.visible = wk > 0.5 && t < 17; s.position.set(u.x, u.y - a * 2.5, 5.9 - a); const z = 0.6 + a * 1.8; s.scale.set(z, z, 1); s.material.opacity = 0.6 * Math.sin(a * Math.PI); }
  ship.visible = t > 17.2; const bz = bowZ(t), v = clamp((bowZ(t + 0.05) - bz) * 1.2, 0.25, 1); ship.position.set(CX, 0.05 + 0.12 * Math.sin(t * 2), bz); ship.rotation.z = 0.012 * Math.sin(t * 1.7);
  for (const s of gischt) { const u = s.userData, a = (t * 1.5 + u.r) % 1, d = u.v * 14 * a; s.position.set(u.q * (0.6 + d * 0.42 + a * 1.2 * v), 0.5 + v * 2.3 * Math.sin(a * Math.PI) * u.v, 1.2 - d * 0.9); const z = (1.0 + a * 1.8) * (0.6 + v * 0.6); s.scale.set(z, z, 1); s.material.opacity = 0.85 * (1 - a); }
  for (const s of dampf) { const a = (t * 0.8 + s.userData.i / 14) % 1; s.visible = t > 18.1; s.position.set(Math.sin(a * 6 + s.userData.i) * 0.8, 23.5 + a * 8, -52.5 - a * 5); const z = 2 + a * 5; s.scale.set(z, z, 1); s.material.opacity = 0.8 * (1 - a); }
  wink.forEach((g, i) => { g.userData.arm[0].rotation.z = 2.5 + 0.4 * Math.sin(t * 10 + i); g.userData.arm[1].rotation.z = i % 2 ? 2.5 - 0.4 * Math.sin(t * 10 + i) : 0.3; });
  ringe.forEach(m => { const a = (t * 1.9 + m.userData.i / 3) % 1; m.visible = t > T.hup && t < 8.95 || t > T.hupen && t < T.hunde; const s = vState(ruedi, t).x; m.position.set(s + 2.5 + a * 1.1, 1.1, LZ); const z = 0.6 + a * 2.2; m.scale.set(z, z, 1); m.material.opacity = 0.9 * (1 - a); });
}

// ---------- Kamera
const SPEED = 1.06, PE = DUR * SPEED;
const RX = p => vState(ruedi, p);
const near = (a, b, fov, opt) => (u, p) => { const s = RX(p); return { pos: V(s.x, 0, s.z).add(a.clone().lerp(b, 0.05 * u)), tgt: V(s.x, 0, s.z).add(b), fov, ...opt }; };
const mix = (a, b, u) => a.clone().lerp(b, ease(u));
const fix = (a0, a1, b0, b1, fov) => u => ({ pos: mix(a0, a1, u), tgt: mix(b0, b1, u), fov });
const shots = [
  [0, 1.28, near(V(8.6, 2.4, -3.6), V(0.2, 1.45, 0), 40), {}],
  [1.28, 2.82, near(V(3.9, 2.0, -2.3), V(0.0, 1.55, -0.3), 34), {}],
  [2.82, 4.06, u => ({ pos: V(31.8, 33 - 4 * ease(u), 3.3), tgt: V(31.8, 0, 3.29), fov: 42 }), { whip: 1 }],
  [4.06, 5.24, fix(V(33.2, 4.0, -0.6), V(34.0, 4.2, -0.2), V(39.4, 4.75, 2.35), V(39.4, 4.75, 2.3), 38), {}],
  [5.24, 6.22, fix(V(39.9, 1.9, 0.0), V(39.5, 1.85, 0.1), V(35.2, 1.6, 2.1), V(35.2, 1.6, 2.1), 38), {}],
  [6.22, 7.36, near(V(3.0, 1.9, -1.9), V(0.05, 1.56, -0.3), 34), {}],
  [7.36, 8.9, near(V(1.75, 2.15, -1.9), V(0.32, 1.22, -0.36), 40), {}],
  [8.9, 10.5, near(V(2.9, 1.8, -1.5), V(0.1, 1.5, -0.33), 32), {}],
  [10.5, 11.56, fix(V(43, 10.5, -6.5), V(45.5, 12.5, -7.5), V(20, 0.5, 0.8), V(21, 0.5, 0.8), 46), {}],
  [11.56, 12.9, fix(V(28.6, 1.5, 0.9), V(28.4, 1.4, 0.2), V(27.9, 0.75, -7.4), V(27.9, 0.85, -7.4), 58), { sunB: 1 }],
  [12.9, 14.36, fix(V(27.5, 13.4, -17.0), V(25.6, 14.2, -19.5), V(21, 16.8, -32.6), V(21, 17.2, -32.6), 42), { sunB: 1 }],
  [14.36, 15.56, fix(V(15.5, 1.5, -5.8), V(17.5, 1.4, -5.2), V(24, 5.4, 8), V(24.5, 5.6, 8), 62), {}],
  [15.56, 17.25, near(V(2.6, 1.85, -1.75), V(0.12, 1.52, -0.36), 36), {}],
  [17.25, 18.2, fix(V(25.2, 2.7, 5.9), V(25.6, 2.6, 5.8), V(38.6, 7.0, -16), V(40.6, 8.6, -12), 64), { whip: 1, sunB: 1 }],
  [18.2, 18.98, fix(V(47.2, 1.1, 10.5), V(47.0, 1.0, 11.0), V(44, 9.6, -12), V(44, 9.4, -10), 60), { sunB: 1 }],
  [18.98, 20.36, fix(V(92, 48, 34), V(86, 44, 32), V(43, 2, -27), V(43, 3, -26), 46), { sunB: 1 }],
  [20.36, 21.46, near(V(3.1, 1.86, -1.6), V(0.1, 1.52, -0.33), 33), {}],
  [21.46, 22.46, near(V(3.75, 2.28, 1.7), V(1.1, 1.32, 0.4), 34), {}],
  [22.46, 23.4, fix(V(34.4, 4.2, 0.0), V(34.9, 4.3, 0.2), V(39.4, 4.75, 2.35), V(39.4, 4.75, 2.35), 36), {}],
  [23.4, 24.36, fix(V(24.2, 3.3, 3.9), V(24.6, 3.4, 3.8), V(39.2, 4.3, 1.0), V(39.2, 4.5, 0.8), 48), { sunB: 1 }],
  [24.36, 30.1, u => ({ pos: V(lerp(13, 15, u), lerp(13, 12, u), lerp(1.2, 0.8, u)), tgt: V(41, -1.5, -4.2), fov: 54 }), { whip: 1, sunB: 1 }],
  [30.1, PE + 1, u => ({ pos: V(lerp(68, 65.5, u), lerp(13, 12, u), lerp(2.5, 2.2, u)), tgt: V(38, -1.5, -6), fov: 52 }), { sunB: 1 }],
];
function shotAt(p) { for (const s of shots) if (p >= s[0] && p < s[1]) return s; return shots[shots.length - 1]; }

// Untertitel [p0, p1, Text, Hervorhebungen]
const QUIZ = 24.36;
const caps = [
  [0.0, 1.28, 'DAS IST RÜDIGER.', ['RÜDIGER.']],
  [1.4, 2.82, 'SCHEISS RÜDIGER.', ['SCHEISS']],
  [2.84, 4.02, 'CHAOS-LEVEL 2.', ['CHAOS-LEVEL']],
  [4.06, 5.24, 'DIE AMPEL WIRD GRÜN.', ['GRÜN.']],
  [5.24, 6.2, 'KEINER FÄHRT.', ['KEINER']],
  [6.28, 7.36, 'SCHEISS RÜDIGER DRÜCKT', ['SCHEISS']],
  [7.36, 8.86, 'AUF SEINE SCHEISS HUPE.', ['HUPE.']],
  [8.94, 10.48, 'MERKT DOCH KEINER.', ['KEINER.']],
  [10.5, 11.54, 'ERST HUPEN ALLE.', ['ALLE.']],
  [11.58, 12.86, 'DANN HEULEN DIE HUNDE.', ['HUNDE.']],
  [12.92, 14.36, 'DIE KIRCHENGLOCKEN LÄUTEN!', ['KIRCHENGLOCKEN']],
  [14.38, 15.54, 'DIE HÄUSER WACKELN!', ['WACKELN!']],
  [15.56, 17.24, 'WEGEN SCHEISS RÜDIGER!', ['SCHEISS']],
  [17.26, 18.2, 'EIN KREUZFAHRTSCHIFF', ['KREUZFAHRTSCHIFF']],
  [18.2, 18.98, 'HUPT ZURÜCK!', ['HUPT']],
  [18.98, 20.34, 'MITTEN IN DER STADT!', ['STADT!']],
  [20.36, 21.46, 'UND SCHEISS RÜDIGER?', ['SCHEISS']],
  [21.46, 22.44, '10 EURO.', ['10']],
  [22.46, 23.4, 'UND DIE AMPEL?', ['AMPEL?']],
  [23.42, 24.34, 'WIEDER ROT.', ['ROT.']],
  [24.38, 25.56, 'PRÜFUNGSFRAGE:', []],
  [25.56, 27.48, 'WANN DARFST DU INNERORTS HUPEN?', ['INNERORTS', 'HUPEN?']],
  [27.48, 30.12, 'A, B, C ODER D?', []],
  [30.12, PE + 1, 'JEDER LIKE, JEDER KOMMENTAR UND JEDES ABO MACHT RÜDIGER MORGEN NOCH CRAZIER.', ['LIKE,', 'KOMMENTAR', 'ABO', 'CRAZIER.']],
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
  const a = 'FAKTENFABRIK', b = 'RÜDIGER #5'; const wa = ctx.measureText(a).width, wb = ctx.measureText(b).width;
  const x = W / 2 - (wa + wb + 70) / 2, y = 205;
  roundRect(x - 18, y - 26, wa + 36, 52, 14); ctx.fillStyle = 'rgba(20,23,31,0.82)'; ctx.fill(); ctx.fillStyle = '#ffd33d'; ctx.fillText(a, x, y + 1);
  roundRect(x + wa + 52 - 18, y - 26, wb + 36, 52, 14); ctx.fillStyle = '#ff7a12'; ctx.fill(); ctx.fillStyle = '#ffffff'; ctx.fillText(b, x + wa + 52, y + 1);
  ctx.restore();
}
function erdbeben(p, al) { // Anzeige der Erdbebenwarte
  ctx.save(); ctx.globalAlpha = al; const x0 = 120, y0 = 345, w = 840, h = 215; roundRect(x0, y0, w, h, 24); ctx.fillStyle = '#fffdf6'; ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 14; ctx.fill(); ctx.shadowColor = 'transparent'; ctx.strokeStyle = '#f0c9b8'; ctx.lineWidth = 2; for (let i = 1; i < 14; i++) { ctx.beginPath(); ctx.moveTo(x0 + i * 60, y0 + 62); ctx.lineTo(x0 + i * 60, y0 + h - 10); ctx.stroke(); }
  ctx.font = `900 36px ${FONT}`; ctx.textBaseline = 'middle'; ctx.fillStyle = '#1a1a1a'; ctx.fillText('Erdbebenwarte', x0 + 28, y0 + 36); ctx.textAlign = 'right'; ctx.fillStyle = '#e8312a'; ctx.fillText('Ursache: Hupe', x0 + w - 28, y0 + 36);
  ctx.beginPath(); ctx.strokeStyle = '#e8312a'; ctx.lineWidth = 7; ctx.lineJoin = 'round'; const n = 160, m = y0 + 138; for (let i = 0; i <= n; i++) { const tt = p - (n - i) * 0.009, A = tt < 14.36 ? 3 : 58 * Math.min(1, (tt - 14.36) / 0.15); const y = m + A * Math.sin(tt * 95) * (0.55 + 0.45 * Math.sin(tt * 23)); i ? ctx.lineTo(x0 + 20 + i * 5, y) : ctx.moveTo(x0 + 20 + i * 5, y); } ctx.stroke(); ctx.restore();
}
function drawLabels(p) {
  let al; const WH = ['#ffffff', '#1a1a1a'], RD = '#e8312a';
  if ((al = popA(p, 2.86, 4.04)) > 0) label('CHAOS-LEVEL 2', W / 2, 560, 108 * popS(p, 2.86), al, '#ff7a12');
  if (p >= 4.04) label('CHAOS-LEVEL 2', 210, 290, 34, Math.min(1, (p - 4.04) / 0.3), '#ff7a12');
  if ((al = popA(p, 0.4, 1.28)) > 0) { const s = RX(p); const [x, y] = project(V(s.x, 3.1, s.z)); label('Rüdiger', clamp(x, 220, W - 220), y, 58 * popS(p, 0.4), al); }
  if ((al = popA(p, 5.5, 6.22)) > 0) label('„Kupplung, Jonas! Kupplung!“', W / 2, 400, 52 * popS(p, 5.5), al, ...WH);
  if ((al = popA(p, 6.5, 7.36)) > 0) label('0,8 Sekunden gewartet', W / 2, 400, 54 * popS(p, 6.5), al);
  if ((al = popA(p, 8.16, 8.9)) > 0) label('TÜÜÜÜÜT!', W / 2, 440, 110 * popS(p, 8.16), al, '#ffcf1f', '#1a1a1a');
  if ((al = popA(p, 9.0, 10.46)) > 0) label('„Merkt doch keiner.“', W / 2, 400, 56 * popS(p, 9.0), al, ...WH);
  if ((al = popA(p, 11.8, 12.88)) > 0) label('AUUUUUUU!', W / 2, 420, 84 * popS(p, 11.8), al, ...WH);
  if ((al = popA(p, 13.12, 14.34)) > 0) label('DING! DONG!', W / 2, 400, 78 * popS(p, 13.12), al, ...WH);
  if ((al = popA(p, 14.38, 15.54)) > 0) erdbeben(p, al);
  if ((al = popA(p, 15.95, 17.24)) > 0) label('„Ist doch grün!“', W / 2, 400, 60 * popS(p, 15.95), al, ...WH);
  if ((al = popA(p, 18.28, 18.96)) > 0) label('TRÖÖÖÖÖT!', W / 2, 440, 104 * popS(p, 18.28), al, '#ffcf1f', '#1a1a1a');
  if ((al = popA(p, 19.2, 20.34)) > 0) label('Nächstes Meer: 400 km', W / 2, 400, 56 * popS(p, 19.2), al);
  if ((al = popA(p, 20.6, 21.46)) > 0) label('„Na also. Geht doch.“', W / 2, 400, 56 * popS(p, 20.6), al, ...WH);
  if ((al = popA(p, 23.5, 24.34)) > 0) label('Niemand ist gefahren.', W / 2, 400, 58 * popS(p, 23.5), al, RD);
  if ((al = popA(p, 25.5, 30.12)) > 0) label('Prüfungsfrage', W / 2, 400, 66, al, '#ffd33d', '#1a1a1a');
  if ((al = popA(p, 30.16, PE + 1)) > 0) { label('Morgen: Chaos-Level 3?', W / 2, 400, 56 * popS(p, 30.16), al, '#ff7a12'); label('👍 Like · 💬 Kommentar · ➕ Abo', W / 2, 506, 40, al, ...WH); }
  const opts = [[27.56, 'A', 'Bei Gefahr für mich oder andere'], [28.2, 'B', 'Wenn bei Grün keiner losfährt'], [28.84, 'C', 'Kurz zum Grüßen'], [29.56, 'D', 'Immer, wenn Rüdiger hupt']];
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
