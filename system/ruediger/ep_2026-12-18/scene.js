// Rüdiger #3 – Parken direkt an der Kreuzung. Szene, Kamera, Einblendungen.
// Aufbau nach v4b. Zeiten = Wortzeiten der Plasa-Aufnahme (vo.mp3, ungekürzt) in P; abgespielt mit SPEED 1,06.
import * as THREE from 'three';
import { buildCityFns } from '../city.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const W = 1080, H = 1920, DUR = 34.5;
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

// ---------- Bühne: Kreuzung bei x=44. Zwei Häuserblöcke im Norden werden zum offenen Platz (freier Blick auf Brücke und Bäcker)
const KX = 44;
{
  const ims = scene.children.filter(o => o.isInstancedMesh), hm = ims.find(o => o.material.map), rm = ims.find(o => o !== hm && o.count === hm.count && o.geometry.type === 'CylinderGeometry');
  const a = new THREE.Matrix4(), p = new THREE.Vector3(), z0 = new THREE.Matrix4().makeScale(0, 0, 0);
  for (let i = 0; i < hm.count; i++) { hm.getMatrixAt(i, a); p.setFromMatrixPosition(a); if (p.x > 5 && p.x < 83 && p.z < -5 && p.z > -39) { hm.setMatrixAt(i, z0); rm.setMatrixAt(i, z0); } }
}
// ---------- Fahrzeuge (Welt-Zeit = P, also Wortzeit der Aufnahme)
const T = { stop: 7.7, fuss: 9.66, muell: 12.0, bus: 13.05, fw: 14.2, bau: 14.0, zu: 15.95, flut: 17.25, tuete: 16.9, zettel: 21.8 };
const LZ = LANE, RXP = 36.3, RZP = 3.95; // Rüdigers Parkplatz: Stoßstange 40 cm vor der Ecke (Ecke bei x=39)
const vehicles = [];
const carCols = ['#d9483b', '#2f6fd6', '#f2f2f2', '#2b2f36', '#e8c13a', '#3aa35b', '#8a8f98', '#c7c9cc', '#6a3fb0', '#e07a2f', '#1f9ab0'];
function dirOf(k) { return [[0, -1], [1, 0], [0, 1], [-1, 0]][k]; }
function rightOf(d) { return [-d[1], d[0]]; }
function add(v) { vehicles.push(v); return v; }
const col = () => carCols[Math.floor(rnd() * carCols.length)];
const ruedi = add({ type: 'ruedi', x: RXP, z: RZP, k: 1, kind: 'drive' });
const muell = add({ type: 'muell', kind: 'muell', k: 1 });
const bus = add({ type: 'bus', x: 45.4, z: -LZ, k: 3, kind: 'arrive', tArr: T.bus, tVis: 12.5 });
add({ type: 'fw1', x: KX - LANE, z: -13.2, k: 2, kind: 'arrive', tArr: T.fw, tVis: 13.5, fast: 1 });
add({ type: 'fw2', x: 66, z: -9.4, k: 3, kind: 'arrive', tArr: T.fw - 0.1, tVis: 13.5, y: 0.36 });
// Gegenverkehr während der Fahrt
for (const [tc, c] of [[0.9, '#d9483b'], [2.2, '#f2f2f2'], [3.3, '#2f6fd6']]) add({ z: -LZ, k: 3, color: c, kind: 'flow', tc, x: 0 });
// Stau hinter dem Müllauto und hinter dem Bus, bis die Brücke kommt
['#2f6fd6', '#f2f2f2', '#e8c13a', '#d9483b', '#8a8f98', '#3aa35b', '#2b2f36', '#e07a2f'].forEach((c, n) => add({ x: 30.4 - n * 5.6, z: 1.6, k: 1, color: c, kind: 'stau', t0: 12.0 + n * 0.06 }));
['#3aa35b', '#d9483b', '#c7c9cc', '#e8c13a', '#2f6fd6', '#f2f2f2'].forEach((c, n) => add({ x: 54.2 + n * 5.6, z: -LZ, k: 3, color: c, kind: 'stau', t0: 12.6 + n * 0.06 }));
['#f2f2f2', '#e07a2f', '#1f9ab0', '#2b2f36', '#e8c13a', '#6a3fb0'].forEach((c, n) => add({ x: KX + LANE, z: 8.6 + n * 5.6, k: 0, color: c, kind: 'pop', t0: 12.4 + n * 0.06 }));
// geparkte Autos an der Hauptstraße (rund um die Kreuzung frei für die Brücke)
for (let x = -S * 6 + 7; x < S * 6; x += 5.4) {
  const cx = Math.round(x / S) * S; if (Math.abs(x - cx) < ROADW / 2 + 3) continue;
  if (!(x > 5 && x < 84)) { add({ x, z: 4.45, k: 1, color: col(), kind: 'static' }); add({ x: x + 1.7, z: -4.45, k: 3, color: col(), kind: 'static' }); }
  else if (x < 27) add({ x, z: 4.45, k: 1, color: col(), kind: 'static', bis: T.bau });
}
// die ganze Stadt: rollt in beiden Richtungen über die Brücke
const FLV = 10.5, FLG = 6.4, FLN = 74, FLL = FLG * FLN;
for (const k of [1, 3]) for (let n = 0; n < FLN; n++) { const typ = k === 3 && n === 37 ? 'brez' : k === 3 && n === 33 ? 'bus2' : k === 1 && n === 40 ? 'truck' : k === 1 && n === 36 ? 'taxi' : undefined; add({ type: typ, z: k === 1 ? 2.0 : -2.0, k, color: typ === 'taxi' ? '#efe2b8' : col(), kind: 'over', n, gap: (k === 3 && (n === 32 || n === 34)) || (k === 1 && (n === 39 || n === 41)) }); }
function queuePos(cx, cz, k, i) { const d = dirOf(k), r = rightOf(d); const back = 7.6 + 2.1 + i * 5.7; return [cx - d[0] * back + r[0] * LANE, cz - d[1] * back + r[1] * LANE]; }
for (let i = -R; i <= R; i++) for (let j = -R; j <= R; j++) for (let k = 0; k < 4; k++) {
  if (j === 0 && (k === 1 || k === 3)) continue; if (i === 1 && (j === 0 || j === -1 || j === 1)) continue;
  for (let n = 0; n < 5; n++) { const [x, z] = queuePos(i * S, j * S, k, n); if (rnd() < 0.8) add({ x, z, k, color: col(), kind: 'pop', t0: 13.4 }); }
}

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
rCar.add(rod(V(0.05, 1.22, -0.64), V(0.28, 1.2, -0.62), 0.075, SLEEVE), rod(V(0.28, 1.2, -0.62), V(0.46, 1.42, -0.5), 0.055, SKIN));

// ---------- Brücke der Feuerwehr: Höhenprofil, Bauteile fallen von beiden Enden zur Mitte, das letzte Stück über Rüdigers Kombi
const BH = 5.15, BX0 = 6, BX1 = 82;
function hBr(x) { if (x <= BX0 || x >= BX1) return 0; if (x < 23) return BH * ease((x - BX0) / 17); if (x > 65) return BH * ease((BX1 - x) / 17); return BH; }
const slope = x => (hBr(x + 0.3) - hBr(x - 0.3)) / 0.6;
const RED = lam('#d8261c'), REDD = lam('#a81a14'), ALU = lam('#c9ced4'), DARK = lam('#2b2f36');
const brParts = [];
{
  const SEG = 4, nS = Math.round((BX1 - BX0) / SEG);
  const plank = new THREE.BoxGeometry(SEG - 0.06, 0.26, 7.8);
  for (let i = 0; i < nS; i++) {
    const x0 = BX0 + i * SEG, xc = x0 + SEG / 2, g = new THREE.Group(), sl = Math.atan((hBr(x0 + SEG) - hBr(x0)) / SEG);
    g.add(mesh(plank, i % 2 ? '#b9bec6' : '#cdd2d8'));
    for (const z of [0.0]) { const d = mesh(new THREE.BoxGeometry(2, 0.03, 0.22), new THREE.MeshBasicMaterial({ color: '#ffffff' }), { cast: false }); d.position.set(0, 0.15, z); g.add(d); }
    for (const z of [3.8, -3.8]) { // Leiter als Geländer und als Träger
      for (const y of [0.18, 1.12, -0.62]) { const b = mesh(new THREE.BoxGeometry(SEG + 0.04, 0.17, 0.15), RED); b.position.set(0, y, z); g.add(b); }
      for (let q = 0; q < 5; q++) { const s = mesh(new THREE.BoxGeometry(0.1, 0.94, 0.1), RED); s.position.set(-SEG / 2 + (q + 0.5) * SEG / 5, 0.65, z); g.add(s); const s2 = mesh(new THREE.BoxGeometry(0.09, 0.8, 0.09), REDD); s2.position.set(-SEG / 2 + (q + 0.5) * SEG / 5, -0.22, z); g.add(s2); }
    }
    const y = (hBr(x0) + hBr(x0 + SEG)) / 2 - 0.13; g.rotation.z = sl; g.scale.x = 1 / Math.cos(sl); scene.add(g);
    const t0 = T.bau + (1 - Math.abs(xc - 36) / 46) * 1.62; brParts.push({ g, x: xc, y, t0 });
  }
  // Stützen aus Leitern
  for (const x of [21, 28.8, 51, 60]) for (const z of [4.15, -4.15]) {
    const g = new THREE.Group(), h = hBr(x) - 0.3; for (const q of [-0.42, 0.42]) { const p = mesh(new THREE.BoxGeometry(0.16, h, 0.16), RED); p.position.set(q, h / 2, 0); g.add(p); } for (let y = 0.4; y < h; y += 0.55) { const r = mesh(new THREE.BoxGeometry(0.84, 0.1, 0.1), ALU); r.position.set(0, y, 0); g.add(r); }
    const f = mesh(new THREE.BoxGeometry(1.5, 0.18, 0.7), DARK); f.position.y = 0.1; g.add(f); g.position.set(x, 0.05, z); scene.add(g); brParts.push({ g, x, y: 0.05, t0: T.bau + (1 - Math.abs(x - 36) / 46) * 1.2, pf: 1 });
  }
}
const puffTex = canvasTex(128, 128, g => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,0.95)'); r.addColorStop(0.5, 'rgba(255,255,255,0.5)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
const dust = []; for (let i = 0; i < 60; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, color: '#e9dfcc', transparent: true, depthWrite: false })); s.userData = { b: brParts[i % 19], a: rnd() * 6.28, r: rnd(), z: rnd() < 0.5 ? 4 : -4 }; scene.add(s); dust.push(s); }
function updateBridge(t) {
  for (const b of brParts) { const k = clamp((t - b.t0) / 0.34, 0, 1), off = (1 - k * k) * 14; b.g.visible = t > b.t0; b.g.position.set(b.x, b.y + off, b.pf ? b.g.position.z : 0); }
  for (const s of dust) { const u = s.userData, a = (t - u.b.t0 - 0.34) / 0.75; s.visible = a > 0 && a < 1; if (!s.visible) continue; s.position.set(u.b.x + Math.cos(u.a) * (1 + 2.5 * a), u.b.y + 0.2 + a * 1.2 * u.r, u.z * (1 + 0.35 * a)); const z = 1 + a * 3; s.scale.set(z, z, 1); s.material.opacity = 0.75 * (1 - a); }
}

// ---------- Müllauto
const muG = new THREE.Group(); scene.add(muG);
{
  const O = '#f07d14';
  const cab = mesh(new RoundedBoxGeometry(2.1, 2.5, 2.4, 3, 0.18), O); cab.position.set(3.15, 1.75, 0); muG.add(cab);
  const ws = mesh(new THREE.BoxGeometry(0.05, 1.0, 2.1), '#22303c', { cast: false }); ws.position.set(4.21, 2.3, 0); muG.add(ws);
  for (const z of [1.21, -1.21]) { const w = mesh(new THREE.BoxGeometry(1.1, 0.8, 0.04), '#22303c', { cast: false }); w.position.set(3.3, 2.35, z); muG.add(w); }
  const box = mesh(new RoundedBoxGeometry(5.1, 2.75, 2.5, 3, 0.16), '#e9ebe6'); box.position.set(-0.55, 2.1, 0); muG.add(box);
  const hop = mesh(new RoundedBoxGeometry(1.5, 2.95, 2.5, 3, 0.35), O); hop.position.set(-3.45, 2.05, 0); muG.add(hop);
  const ch = mesh(new THREE.BoxGeometry(8, 0.3, 1.6), '#2b2f36'); ch.position.set(-0.1, 0.62, 0); muG.add(ch);
  const tx = canvasTex(1024, 420, (g, w, h) => { g.fillStyle = '#e9ebe6'; g.fillRect(0, 0, w, h); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#f07d14'; g.font = `900 190px ${FF}`; g.fillText('MÜLLABFUHR', w / 2, 150, 940); g.fillStyle = '#3b3f48'; g.font = `800 82px ${FF}`; g.fillText('Wir holen alles ab.', w / 2, 310); });
  for (const s of [1, -1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 1.85), new THREE.MeshLambertMaterial({ map: tx })); p.position.set(-0.5, 2.2, s * 1.262); if (s < 0) p.rotation.y = Math.PI; muG.add(p); }
  const st = canvasTex(512, 64, (g, w, h) => { for (let i = -1; i < 12; i++) { g.fillStyle = i % 2 ? '#e8312a' : '#ffffff'; g.beginPath(); g.moveTo(i * 48, 0); g.lineTo(i * 48 + 48, 0); g.lineTo(i * 48 + 88, h); g.lineTo(i * 48 + 40, h); g.fill(); } });
  const sp = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 0.3), new THREE.MeshBasicMaterial({ map: st })); sp.rotation.y = Math.PI / 2; sp.position.set(4.23, 0.72, 0); muG.add(sp);
  for (const z of [0.85, -0.85]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.26, 0.42), new THREE.MeshBasicMaterial({ color: '#fff6d0' })); l.position.set(4.21, 1.1, z); muG.add(l); }
  for (const x of [3.1, -1.4, -2.7]) for (const z of [1.12, -1.12]) { const w = mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.35, 14).rotateX(Math.PI / 2), '#222'); w.position.set(x, 0.52, z); muG.add(w); }
}
const beaconM = new THREE.MeshBasicMaterial({ color: '#ffb02e' }); for (const z of [0.8, -0.8]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, 0.26, 12), beaconM); b.position.set(3.3, 3.14, z); muG.add(b); }
specials.muell = muG;
// Fahrer hinter Scheiben (Bus und Müllauto)
function driver(parent, x, y, z, cap) { const g = new THREE.Group(); g.add(mesh(new THREE.SphereGeometry(0.26, 14, 12), '#f0c29e', { cast: false })); const b = mesh(new THREE.SphereGeometry(0.36, 12, 8, 0, 7, 0, 1.6), cap === '#22304a' ? '#4a6a9c' : '#ff7a12', { cast: false }); b.position.y = -0.55; g.add(b); const c = mesh(new THREE.CylinderGeometry(0.27, 0.28, 0.14, 14), cap, { cast: false }); c.position.y = 0.2; g.add(c); for (const q of [0.1, -0.1]) { const e = mesh(new THREE.SphereGeometry(0.04, 8, 8), '#111', { cast: false }); e.position.set(0.24, 0.02, q); g.add(e); const br = mesh(new THREE.BoxGeometry(0.04, 0.04, 0.13), '#4a2f1e', { cast: false }); br.position.set(0.25, 0.1, q); br.rotation.x = q > 0 ? -0.45 : 0.45; g.add(br); } const m = mesh(new THREE.SphereGeometry(0.07, 10, 8), '#7a1f1f', { cast: false }); m.position.set(0.23, -0.12, 0); m.scale.set(0.5, 1, 1.3); g.add(m); g.position.set(x, y, z); parent.add(g); return g; }
driver(muG, 4.2, 2.3, -0.5, '#f07d14'); driver(busG, 5.5, 2.3, 0.45, '#22304a');
{
  const z = canvasTex(1024, 160, (g, w, h) => { g.fillStyle = '#14171d'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffb02e'; g.font = `900 112px ${FF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('12  Rathaus', w / 2, h / 2 + 6); });
  const zi = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.34), new THREE.MeshBasicMaterial({ map: z })); zi.rotation.y = Math.PI / 2; zi.position.set(5.56, 3.02, 0); busG.add(zi);
  for (const q of [0.85, -0.85]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.26, 0.42), new THREE.MeshBasicMaterial({ color: '#fff6d0' })); l.position.set(5.52, 0.95, q); busG.add(l); }
}
const bus2 = busG.clone(); scene.add(bus2); specials.bus2 = bus2;

// ---------- Feuerwehr mit Drehleiter und Blaulicht
const blueM = new THREE.MeshBasicMaterial({ color: '#2f7dff' }), fwGlow = [];
function makeFW() {
  const g = new THREE.Group();
  const cab = mesh(new RoundedBoxGeometry(2.5, 2.4, 2.45, 3, 0.16), RED); cab.position.set(3.3, 1.75, 0); g.add(cab);
  const body = mesh(new THREE.BoxGeometry(6.2, 1.5, 2.45), RED); body.position.set(-1.1, 1.35, 0); g.add(body);
  const ws = mesh(new THREE.BoxGeometry(0.05, 0.95, 2.15), '#22303c', { cast: false }); ws.position.set(4.56, 2.3, 0); g.add(ws);
  for (const z of [1.235, -1.235]) { const w = mesh(new THREE.BoxGeometry(1.5, 0.75, 0.04), '#22303c', { cast: false }); w.position.set(3.4, 2.35, z); g.add(w); const s = mesh(new THREE.BoxGeometry(8.6, 0.26, 0.04), '#ffffff', { cast: false }); s.position.set(0, 0.9, z); g.add(s); }
  const tx = canvasTex(1024, 190, (q, w, h) => { q.fillStyle = '#d8261c'; q.fillRect(0, 0, w, h); q.fillStyle = '#fff'; q.font = `900 160px ${FF}`; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText('FEUERWEHR', w / 2, h / 2 + 8, 1000); });
  for (const s of [1, -1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(5.0, 0.9), new THREE.MeshLambertMaterial({ map: tx })); p.position.set(-1.1, 1.6, s * 1.24); if (s < 0) p.rotation.y = Math.PI; g.add(p); }
  const fr = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 0.39), new THREE.MeshLambertMaterial({ map: tx })); fr.rotation.y = Math.PI / 2; fr.position.set(4.57, 1.42, 0); g.add(fr);
  for (const z of [0.85, -0.85]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.26, 0.42), new THREE.MeshBasicMaterial({ color: '#fff6d0' })); l.position.set(4.57, 0.85, z); g.add(l); const b = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 0.34, 12), blueM); b.position.set(3.6, 3.12, z); g.add(b); const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, color: '#3f8bff', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); gl.position.copy(b.position); gl.userData.q = z; g.add(gl); fwGlow.push(gl); }
  for (const x of [3.2, -1.6, -3.0]) for (const z of [1.1, -1.1]) { const w = mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.35, 14).rotateX(Math.PI / 2), '#222'); w.position.set(x, 0.52, z); g.add(w); }
  const lad = new THREE.Group(); lad.position.set(-2.6, 3.12, 0); for (const z of [0.42, -0.42]) { const r = mesh(new THREE.BoxGeometry(8, 0.2, 0.12), ALU); r.position.set(3.7, 0, z); lad.add(r); } for (let i = 0; i < 15; i++) { const s = mesh(new THREE.BoxGeometry(0.09, 0.09, 0.84), ALU); s.position.set(0.1 + i * 0.52, 0, 0); lad.add(s); } g.add(lad); g.userData.lad = lad;
  scene.add(g); return g;
}
const fw1 = makeFW(), fw2 = makeFW(); specials.fw1 = fw1; specials.fw2 = fw2;
// Feuerwehrleute
function makeFM() {
  const g = new THREE.Group(), U = '#23345c', Y = '#ffe23d';
  for (const z of [0.13, -0.13]) { const l = mesh(new THREE.BoxGeometry(0.24, 0.85, 0.22), U); l.position.set(0, 0.43, z); g.add(l); }
  const t = mesh(new RoundedBoxGeometry(0.46, 0.75, 0.62, 3, 0.14), U); t.position.y = 1.2; g.add(t); const s = mesh(new THREE.BoxGeometry(0.48, 0.1, 0.64), Y, { cast: false }); s.position.y = 1.1; g.add(s); const s2 = s.clone(); s2.position.y = 1.36; g.add(s2);
  const h = mesh(new THREE.SphereGeometry(0.24, 14, 12), '#f0c29e'); h.position.y = 1.82; g.add(h); const he = mesh(new THREE.SphereGeometry(0.31, 16, 10, 0, 7, 0, 1.5), '#f3ef6a'); he.position.y = 1.86; g.add(he); const br = mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.04, 18), '#f3ef6a'); br.position.y = 1.87; g.add(br);
  g.userData.arm = []; for (const z of [0.4, -0.4]) { const a = new THREE.Group(); a.position.set(0, 1.5, z); const m = mesh(new THREE.BoxGeometry(0.17, 0.62, 0.17), U); m.position.y = -0.28; a.add(m); const c = mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.5, 8), '#ff5a12'); c.position.y = -0.8; a.add(c); g.add(a); g.userData.arm.push(a); }
  scene.add(g); return g;
}
const crew = [[30.2, 3.35, 1], [44.5, 3.35, 1], [33.5, -3.4, 1], [49, -3.4, 1], [24.5, -6.6, 0], [51.5, -6.6, 0], [21.5, -6.6, 0]].map(([x, z, up], i) => { const g = makeFM(); g.position.set(x, up ? BH : 0.35, z); g.rotation.y = Math.PI / 2 + (i % 3 - 1) * 0.4; g.userData.t0 = up ? T.zu + 0.1 : T.fw + 0.1; g.userData.i = i; return g; });

// ---------- Bäcker an der Ecke (x 30–38, Front bei z = 6.2)
const pretzel = (s, mat) => { const g = new THREE.Group(); const pts = []; for (let i = 0; i <= 70; i++) { const a = i / 70; const th = a * Math.PI * 2; pts.push(V(Math.sin(th) * 1.0 * (1 - 0.28 * Math.cos(2 * th)) + 0, 0, 0)); } // Brezelform: zwei Bögen, unten verschlungen
  const key = [[-0.55, -0.62], [-0.2, -0.28], [0.18, 0.02], [0.62, 0.38], [0.95, 0.2], [0.9, -0.35], [0.45, -0.78], [0, -0.86], [-0.45, -0.78], [-0.9, -0.35], [-0.95, 0.2], [-0.62, 0.38], [-0.18, 0.02], [0.2, -0.28], [0.55, -0.62]];
  const c = new THREE.CatmullRomCurve3(key.map(([x, y], i) => V(x, -y, i < 3 ? 0.1 : i > 11 ? -0.1 : 0))); g.add(new THREE.Mesh(new THREE.TubeGeometry(c, 90, 0.15, 10), mat)); g.children[0].castShadow = true; g.scale.setScalar(s); return g; };
const BROWN = new THREE.MeshPhongMaterial({ color: '#a85a1e', shininess: 60, specular: '#6b4a2a' });
{
  const g = new THREE.Group(); g.position.set(34, 0.35, 6.12); scene.add(g);
  const wall = mesh(new THREE.BoxGeometry(7.7, 3.5, 0.2), '#7a4a2a'); wall.position.y = 1.75; g.add(wall);
  const win = canvasTex(1024, 512, (c, w, h) => { const q = c.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#ffe9b0'); q.addColorStop(1, '#ffc766'); c.fillStyle = q; c.fillRect(0, 0, w, h); for (const y of [230, 440]) { c.fillStyle = '#7a4a2a'; c.fillRect(0, y, w, 22); for (let i = 0; i < 8; i++) { const x = 70 + i * 126; c.fillStyle = i % 2 ? '#c8792e' : '#b5641f'; c.beginPath(); c.ellipse(x, y - 40, 52, 40, 0, 0, 7); c.fill(); c.strokeStyle = '#f0c88a'; c.lineWidth = 8; c.beginPath(); c.moveTo(x - 24, y - 58); c.lineTo(x + 10, y - 22); c.moveTo(x + 2, y - 66); c.lineTo(x + 32, y - 30); c.stroke(); } } });
  const wp = new THREE.Mesh(new THREE.PlaneGeometry(4.3, 2.0), new THREE.MeshBasicMaterial({ map: win })); wp.rotation.y = Math.PI; wp.position.set(1.25, 1.65, -0.12); g.add(wp);
  const door = mesh(new THREE.BoxGeometry(1.35, 2.5, 0.08), '#3f2616'); door.position.set(-2.3, 1.25, -0.12); g.add(door); const dg = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 1.6), new THREE.MeshBasicMaterial({ color: '#ffe0a0' })); dg.rotation.y = Math.PI; dg.position.set(-2.3, 1.5, -0.17); g.add(dg);
  const aw = canvasTex(512, 64, (c, w, h) => { for (let i = 0; i < 16; i++) { c.fillStyle = i % 2 ? '#fff8ec' : '#d9483b'; c.fillRect(i * 32, 0, 32, h); } });
  const am = new THREE.Mesh(new THREE.BoxGeometry(7.8, 0.08, 1.15), new THREE.MeshLambertMaterial({ map: aw })); am.rotation.x = -0.42; am.position.set(0, 3.0, -0.6); am.castShadow = true; g.add(am);
  const sg = canvasTex(1024, 190, (c, w, h) => { c.fillStyle = '#4a2a16'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffd98a'; c.font = `900 150px ${FF}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('BÄCKEREI', w / 2, h / 2 + 8); });
  const sn = new THREE.Mesh(new THREE.BoxGeometry(6, 1.1, 0.14), [0, 0, 0, 0, 0, 1].map(q => q ? new THREE.MeshBasicMaterial({ map: sg }) : lam('#4a2a16'))); sn.position.set(0, 3.95, -0.1); g.add(sn);
  const pz = pretzel(0.95, BROWN); pz.position.set(-3.05, 5.35, -0.7); pz.rotation.y = -0.5; g.add(pz); const ar = mesh(new THREE.BoxGeometry(0.1, 0.1, 1.2), '#2b2f36'); ar.position.set(-3.05, 6.3, -0.4); g.add(ar);
}
// Brezel-Lieferwagen auf der Brücke
const brez = new THREE.Group(); scene.add(brez); specials.brez = brez;
{
  const b = mesh(new RoundedBoxGeometry(4.9, 1.9, 2.0, 3, 0.25), '#fff3da'); b.position.y = 1.45; brez.add(b); const w = mesh(new THREE.BoxGeometry(1.1, 0.7, 2.02), '#22303c', { cast: false }); w.position.set(1.6, 1.85, 0); brez.add(w); const ws = mesh(new THREE.BoxGeometry(0.04, 0.7, 1.7), '#22303c', { cast: false }); ws.position.set(2.45, 1.85, 0); brez.add(ws);
  const p = pretzel(1.25, BROWN); p.position.set(-0.5, 3.7, 0); brez.add(p); for (const x of [1.5, -1.5]) for (const z of [0.95, -0.95]) { const q = mesh(wheel, '#222'); q.position.set(x, 0.38, z); brez.add(q); }
}

// ---------- Maßband zwischen Stoßstange und Ecke
const tape = new THREE.Group(); scene.add(tape);
{
  const line = mesh(new THREE.BoxGeometry(0.09, 0.02, 4.4), new THREE.MeshBasicMaterial({ color: '#ff2d20' }), { cast: false }); line.position.set(39, 0.1, 2.9); tape.add(line);
  const tt = canvasTex(512, 128, (g, w, h) => { g.fillStyle = '#ffd21f'; g.fillRect(0, 0, w, h); g.fillStyle = '#111'; for (let i = 0; i <= 40; i++) g.fillRect(i * w / 40 - 2, 0, 4, i % 10 ? 34 : 70); g.font = `900 54px ${FF}`; g.fillText('10', 136, 116); g.fillText('20', 264, 116); g.fillText('30', 392, 116); });
  const tp = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.16, 0.02), new THREE.MeshBasicMaterial({ map: tt })); tp.rotation.y = Math.PI; tp.position.set(38.8, 0.62, 2.85); tape.add(tp);
  for (const x of [38.6, 39.0]) { const p = mesh(new THREE.BoxGeometry(0.025, 0.5, 0.05), new THREE.MeshBasicMaterial({ color: '#ff2d20' }), { cast: false }); p.position.set(x, x > 38.8 ? 0.4 : 0.62, 2.85); tape.add(p); }
}

// ---------- Rüdiger zu Fuß (Arme und Beine mit Gelenk), Tüte, Brötchen
const walk = makeRuediger(true); scene.add(walk);
const legs = [], arms = [];
{
  const ch = [...walk.children];
  ch.forEach((o, i) => { if (o.name === 'leg' || o.name === 'arm') { const pv0 = new THREE.Group(); const y = o.name === 'leg' ? 0.86 : 1.58; pv0.position.set(0, y, o.position.z); walk.add(pv0); for (const q of [o, ch[i + 1]]) { walk.remove(q); q.position.y -= y; q.position.z -= pv0.position.z; pv0.add(q); } (o.name === 'leg' ? legs : arms).push(pv0); } });
}
const bag = new THREE.Group(); arms[0].add(bag); bag.position.set(0.05, -0.92, 0.05);
{ const b = mesh(new THREE.BoxGeometry(0.34, 0.5, 0.24), '#c99a5c'); bag.add(b); const tb = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#c99a5c'; g.fillRect(0, 0, w, h); g.fillStyle = '#5a3416'; g.font = `900 58px ${FF}`; g.textAlign = 'center'; g.fillText('BÄCKEREI', w / 2, 150, 240); }); const f = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.4), new THREE.MeshLambertMaterial({ map: tb })); f.rotation.y = Math.PI / 2; f.position.x = 0.172; bag.add(f); for (const z of [-0.06, 0.07]) { const r = mesh(new THREE.SphereGeometry(0.12, 12, 10), '#c8792e'); r.position.set(0, 0.28, z); bag.add(r); } }
const roll = new THREE.Group(); arms[1].add(roll); roll.position.set(0.02, -0.76, 0); { const r = mesh(new THREE.SphereGeometry(0.15, 14, 12), '#cf8334'); r.scale.set(1.15, 0.8, 1); roll.add(r); const c = mesh(new THREE.BoxGeometry(0.22, 0.03, 0.04), '#f3d09a', { cast: false }); c.position.y = 0.11; roll.add(c); }
// Strafzettel hinter dem Scheibenwischer
const zettel = new THREE.Group(); rCar.add(zettel);
{
  const lt = canvasTex(1024, 760, (g, w, h) => { g.fillStyle = '#fffdf6'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c9c2b0'; g.lineWidth = 14; g.strokeRect(7, 7, w - 14, h - 14); g.fillStyle = '#e8312a'; g.fillRect(0, 50, w, 170); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.font = `900 100px ${FF}`; g.fillText('STRAFZETTEL', w / 2, 142); g.fillStyle = '#1a1a1a'; g.font = `800 62px ${FF}`; g.fillText('Parken an der Kreuzung,', w / 2, 300); g.fillText('andere behindert', w / 2, 380); g.font = `900 240px ${FF}`; g.fillStyle = '#e8312a'; g.fillText('15 €', w / 2, 590); });
  const l = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.72, 0.97), [1, 0, 0, 0, 0, 0].map(q => new THREE.MeshLambertMaterial(q ? { map: lt, emissive: '#ffffff', emissiveMap: lt, emissiveIntensity: 0.3 } : { color: '#f3efe2' }))); l.castShadow = true; zettel.add(l); zettel.position.set(1.14, 1.62, 0.32); zettel.rotation.z = 0.3;
  const wi = mesh(new THREE.BoxGeometry(0.03, 0.03, 0.9), '#15171b'); wi.position.set(0.03, -0.35, 0.05); wi.rotation.x = 0.07; zettel.add(wi);
}

// ---------- Bewegung
const MK = [[11.1, 27, 0.6, 0], [11.6, 34, 0.1, 0], [12.06, 39.3, 1.9, -0.663]]; // Müllauto: x, z, Drehung
function muState(t) { if (t <= MK[0][0]) return [27 - 10 * (MK[0][0] - t), 0.9, 0]; for (let i = 0; i < 2; i++) { const a = MK[i], b = MK[i + 1]; if (t < b[0]) { const u = (t - a[0]) / (b[0] - a[0]), e = i ? 1 - (1 - u) * (1 - u) : u; return [lerp(a[1], b[1], e), lerp(a[2], b[2], ease(u)), lerp(a[3], b[3], ease(u))]; } } return [39.3, 1.9, -0.663]; }
function vState(v, t) {
  const d = dirOf(v.k); let x = v.x, z = v.z, s = 1, yaw = 0, y = v.y || 0, pitch = 0;
  if (v.bis !== undefined && t >= v.bis) s = 0;
  if (v.kind === 'drive') { const u = Math.max(0, T.stop - t); x = v.x - (u <= 1.2 ? 3.75 * u * u : 5.4 + 9 * (u - 1.2)); const k = clamp((t - 6.35) / 1.15, 0, 1); z = lerp(LZ, RZP, ease(k)); yaw = -0.24 * Math.sin(Math.PI * k); }
  else if (v.kind === 'muell') { const m = muState(t); s = t > 11.15 ? 1 : 0; return { x: m[0] + (t > 12.1 && t < 13.6 ? 0.05 * Math.sin(t * 22) : 0), z: m[1], s, rot: m[2], y: 0, pitch: 0 }; }
  else if (v.kind === 'flow') { const rx = vState(ruedi, v.tc).x; x = rx - 9 * (t - v.tc); s = Math.abs(t - v.tc) < 3 && t < 6 ? 1 : 0; }
  else if (v.kind === 'arrive') { const u = Math.max(0, (v.tArr - t) / (v.fast ? 0.9 : 1.0)); const back = (v.fast ? 22 : 15) * u * u; x = v.x - d[0] * back; z = v.z - d[1] * back; s = t < v.tVis ? 0 : 1; }
  else if (v.kind === 'stau') { const u = clamp((t - v.t0) / 0.5, 0, 1); x = v.x - d[0] * (1 - ease(u)) * 6; s = t < v.t0 || t > T.bau ? 0 : 1; }
  else if (v.kind === 'pop') { s = t < v.t0 ? 0 : 1; }
  else if (v.kind === 'over') { const run = FLV * (t - 19.6); let q = v.n * FLG + (v.k === 1 ? run : run); q = ((q % FLL) + FLL) % FLL; x = v.k === 1 ? 41 - FLL / 2 + q : 41 + FLL / 2 - q; s = t < T.flut || v.gap ? 0 : 1; if (t < 18.7) { const front = v.k === 1 ? 14 + (t - T.flut) * 16 : 72 - (t - T.flut) * 16; if (v.k === 1 ? x > front : x < front) s = 0; } y = hBr(x); pitch = Math.atan(slope(x)) * d[0]; }
  return { x, z, s, rot: Math.atan2(-d[1], d[0]) + yaw, y, pitch };
}
const whOff = [[1.35, 0.38, 0.95], [1.35, 0.38, -0.95], [-1.35, 0.38, 0.95], [-1.35, 0.38, -0.95]];
const o1 = V(0, 0, 0), zAx = V(0, 0, 1), pq = new THREE.Quaternion();
function updateVehicles(t) {
  let ci = 0;
  for (const v of vehicles) {
    const st = vState(v, t); ee.set(0, st.rot, 0); qq.setFromEuler(ee); if (st.pitch) qq.multiply(pq.setFromAxisAngle(zAx, st.pitch));
    const sp = specials[v.type];
    if (sp) { sp.position.set(st.x, st.y, st.z); sp.quaternion.copy(qq); sp.visible = st.s > 0; continue; }
    sc.set(st.s, st.s, st.s); m4.compose(pv.set(st.x, st.y, st.z), qq, sc); iBody.setMatrixAt(ci, m4); iCab.setMatrixAt(ci, m4);
    const put = (im, i, ox, oy, oz) => { o1.set(ox, oy, oz).multiplyScalar(st.s).applyQuaternion(qq); m4.compose(pv.set(st.x + o1.x, st.y + o1.y, st.z + o1.z), qq, sc); im.setMatrixAt(i, m4); };
    for (let w = 0; w < 4; w++) put(iWh, ci * 4 + w, ...whOff[w]);
    for (let j = 0; j < 2; j++) { const lz = j ? -0.62 : 0.62; put(iHead, ci * 2 + j, 2.1, 0.92, lz); put(iTail, ci * 2 + j, -2.1, 0.98, lz); }
    if (v.type === 'taxi') { o1.set(-0.2, 2.05, 0).applyQuaternion(qq); taxiSign.position.set(st.x + o1.x, st.y + o1.y, st.z + o1.z); taxiSign.quaternion.copy(qq); taxiSign.visible = st.s > 0; }
    ci++;
  }
  for (const m of [iBody, iCab, iWh, iHead, iTail]) m.instanceMatrix.needsUpdate = true;
  // Blaulicht, Rundumleuchte, Drehleitern
  const on = (t * 4) % 1 < 0.5; blueM.color.set(on ? '#7db4ff' : '#1546b8'); fwGlow.forEach((g, i) => { const a = (t * 4 + (g.userData.q > 0 ? 0 : 0.5)) % 1 < 0.5 ? 1 : 0.15; g.material.opacity = a; const s = 2.6 * (0.6 + 0.4 * a); g.scale.set(s, s, 1); }); beaconM.color.set((t * 3) % 1 < 0.5 ? '#ffd05a' : '#b86a08');
  for (const f of [fw1, fw2]) f.userData.lad.rotation.z = 0.72 * ease((t - T.fw) / 0.9);
  for (const c of crew) { const u = c.userData; c.visible = t > u.t0; u.arm[0].rotation.set(0, 0, 0); u.arm[1].rotation.set(0, 0, 2.5 + 0.35 * Math.sin(t * 7 + u.i)); u.arm[0].rotation.z = u.i % 2 ? 2.4 + 0.35 * Math.sin(t * 7 + u.i + 1) : 0.1; }
}
// Rüdigers Fußweg: hinter dem Kombi herum zur Bäckertür (Lücke zwischen Heck und Stau)
const PATH = [[9.5, 35.3, 2.3], [10.15, 33.2, 2.35], [11.2, 31.75, 4.3], [11.8, 31.7, 5.7]];
const RP = { x: 33.0, z: 3.1 }; // Standplatz neben dem Heck nach dem Einkauf
function updateRuedi(t) {
  ruedSeat.visible = t < T.fuss; ruedSeat.rotation.y = t > 5.0 && t < 6.2 ? 0 - 0.75 * ease((t - 5.05) / 0.3) : 0; // Blick zum Bäcker
  tape.visible = t > 8.1 && t < T.fuss + 0.1; zettel.visible = t >= 20.6;
  walk.visible = (t >= T.fuss && t < 11.7) || t >= T.tuete - 0.2;
  const shop = t >= T.tuete - 0.2; bag.visible = shop; roll.visible = shop && t >= 20.5;
  for (const a of arms) a.rotation.set(0, 0, 0); for (const l of legs) l.rotation.set(0, 0, 0);
  if (!shop) {
    let i = 0; while (i < PATH.length - 2 && t > PATH[i + 1][0]) i++; const a = PATH[i], b = PATH[i + 1], u = clamp((t - a[0]) / (b[0] - a[0]), 0, 1);
    const yawOf = j => Math.atan2(-(PATH[j + 1][2] - PATH[j][2]), PATH[j + 1][1] - PATH[j][1]); let yw = yawOf(i); if (i < PATH.length - 2) yw = lerp(yw, yawOf(i + 1) < yw - 4 ? yawOf(i + 1) + Math.PI * 2 : yawOf(i + 1), ease((u - 0.6) / 0.4));
    walk.position.set(lerp(a[1], b[1], u), 0.06 + Math.abs(Math.sin(t * 9)) * 0.03 + (lerp(a[2], b[2], u) > 5 ? 0.3 : 0), lerp(a[2], b[2], u)); walk.rotation.y = yw;
    const sw = Math.sin(t * 9) * 0.55; legs[0].rotation.z = sw; legs[1].rotation.z = -sw; arms[0].rotation.z = -sw * 0.8; arms[1].rotation.z = sw * 0.8;
  } else {
    walk.position.set(RP.x, 0.06, RP.z); walk.rotation.y = 2.05;
    if (t < 18.75) { const k = ease((t - 17.15) / 0.3); arms[0].rotation.set(-0.55 * k, 0, 1.0 * k); arms[1].rotation.set(0.75 * k, 0, 1.15 * k); walk.position.y += 0.035 * k * Math.max(0, Math.sin((t - 17.15) * 5)); } // Schulterzucken
    else { const bite = 0.5 + 0.5 * Math.sin(t * 5.2); arms[1].quaternion.setFromUnitVectors(V(0, -1, 0), V(0.5 + 0.12 * (1 - bite), 0.4 - 0.18 * (1 - bite), 0.62).normalize()); arms[0].rotation.z = 0.25; }
  }
}

// ---------- Kamera
const SPEED = 1.06; // Stimme beschleunigt; alle Zeiten unten in Original-Wortzeit P
const PE = DUR * SPEED;
const RX = p => vState(ruedi, p);
const near = (a, b, fov, opt) => (u, p) => { const s = RX(p); return { pos: V(s.x, 0, s.z).add(a.clone().lerp(b, 0.05 * u)), tgt: V(s.x, 0, s.z).add(b), fov, ...opt }; }; // ruhige Fahrt nach vorn
const mix = (a, b, u) => a.clone().lerp(b, ease(u));
const fix = (a0, a1, b0, b1, fov) => u => ({ pos: mix(a0, a1, u), tgt: mix(b0, b1, u), fov });
// Einstellungen [p0, p1, fn(u, p), opts]
const shots = [
  [0, 1.4, near(V(8.6, 2.4, -3.6), V(0.2, 1.45, 0), 40), {}],
  [1.4, 2.76, near(V(3.9, 2.0, -2.3), V(0.0, 1.55, -0.3), 34), {}],
  [2.76, 3.9, (u, p) => { const s = RX(p); return { pos: V(s.x + 1, 30 - 4 * ease(u), -0.2), tgt: V(s.x + 1, 0, -0.21), fov: 42 }; }, { whip: 1 }],
  [3.9, 5.16, fix(V(27.5, 2.4, -6.5), V(28.2, 2.5, -5.2), V(32.3, 3.1, 6.1), V(32.6, 3.1, 6.1), 46), {}],
  [5.16, 5.9, near(V(3.0, 1.9, -1.9), V(0.05, 1.56, -0.3), 34), {}],
  [5.9, 6.8, fix(V(43.2, 0.75, 1.2), V(42.6, 0.75, 1.5), V(30, 1.2, 3.0), V(33, 1.1, 3.3), 40), {}],
  [6.8, 8.22, fix(V(38.0, 26, 1.2), V(37.4, 20, 2.0), V(38.0, 0, 1.3), V(37.4, 0, 2.1), 42), {}],
  [8.22, 9.66, fix(V(42.1, 1.75, -1.1), V(41.6, 1.6, -0.6), V(38.0, 0.0, 3.6), V(38.2, 0.0, 3.5), 42), {}],
  [9.66, 11.15, fix(V(28.7, 1.8, 0.2), V(27.2, 1.8, 0.6), V(34.0, 1.2, 2.5), V(31.6, 1.2, 4.2), 40), {}],
  [11.15, 12.0, fix(V(48.5, 2.2, 4.0), V(47.5, 2.3, 4.2), V(34, 1.7, -0.3), V(38.4, 1.7, 1.2), 46), {}],
  [12.0, 12.62, fix(V(41, 15.5, -5.5), V(40.6, 13.8, -4.2), V(39.2, 0.8, 2.0), V(39.2, 0.8, 2.2), 42), {}],
  [12.62, 13.62, fix(V(35.2, 1.1, -3.6), V(34.9, 1.1, -3.9), V(43, 2.0, -1.2), V(43, 2.0, -1.0), 50), { sunB: 1 }],
  [13.62, 14.22, fix(V(44.6, 1.1, -4.3), V(44.8, 1.2, -4.0), V(41.4, 1.5, -18), V(41.2, 1.5, -14), 50), { whip: 1 }],
  [14.22, 15.42, fix(V(92, 19, -21), V(88, 17, -21), V(50, 1.5, 0), V(44, 1.5, 0), 40), {}],
  [15.42, 16.92, fix(V(30.4, 1.8, -5.0), V(30.6, 1.8, -4.7), V(35.6, 1.0, 3), V(35.6, 0.9, 3), 58), {}],
  [16.92, 18.72, (u, p) => ({ pos: V(lerp(30.3, 30.6, u), 1.95, lerp(-0.9, -0.6, u)), tgt: V(33.15, 1.65, 3.1), fov: 38 }), {}],
  [18.72, 19.56, fix(V(112, 33, -30), V(108, 35, -33), V(38, 2, 0), V(38, 2, 0), 36), { whip: 1 }],
  [19.56, 20.56, fix(V(29.5, 4.2, -15), V(30.1, 4.4, -14.5), V(36.4, 3.9, 2), V(36.2, 3.9, 2), 50), {}],
  [20.56, 21.74, (u, p) => ({ pos: V(lerp(30.4, 30.6, u), 1.95, lerp(-0.7, -0.5, u)), tgt: V(33.1, 1.62, 3.1), fov: 33 }), {}],
  [21.74, 22.92, fix(V(40.0, 2.35, 5.55), V(39.8, 2.3, 5.45), V(37.4, 1.36, 4.25), V(37.4, 1.36, 4.27), 34), {}],
  [22.92, 29.72, u => ({ pos: V(lerp(86, 80, u), lerp(44, 41, u), lerp(-54, -57, u)), tgt: V(43, -13, 6), fov: 42 }), { whip: 1 }],
  [29.72, PE + 1, u => ({ pos: V(lerp(25, 27, u), lerp(14, 13.4, u), lerp(-15.5, -15, u)), tgt: V(38, -4.5, 4), fov: 50 }), {}],
];
function shotAt(p) { for (const s of shots) if (p >= s[0] && p < s[1]) return s; return shots[shots.length - 1]; }

// Untertitel [p0, p1, Text, Hervorhebungen]
const QUIZ = 22.92;
const caps = [
  [0.0, 1.4, 'DAS IST RÜDIGER.', ['RÜDIGER.']],
  [1.4, 2.76, 'SCHEISS RÜDIGER.', ['SCHEISS']],
  [2.76, 3.9, 'CHAOS-LEVEL 1.', ['CHAOS-LEVEL']],
  [3.9, 5.16, 'RÜDIGER WILL BRÖTCHEN.', ['BRÖTCHEN.']],
  [5.16, 5.9, 'ALSO?', []],
  [5.9, 6.78, 'SCHEISS RÜDIGER', ['SCHEISS']],
  [6.78, 8.2, 'PARKT SEINEN SCHEISS KOMBI', ['KOMBI']],
  [8.2, 9.66, 'DIREKT AN DER KREUZUNG.', ['KREUZUNG.']],
  [9.66, 11.1, 'MERKT DOCH KEINER.', ['KEINER.']],
  [11.15, 12.6, 'DAS MÜLLAUTO STECKT FEST.', ['MÜLLAUTO']],
  [12.6, 13.6, 'DER BUS AUCH.', ['BUS']],
  [13.64, 14.26, 'DIE FEUERWEHR', ['FEUERWEHR']],
  [14.26, 15.42, 'BAUT EINE BRÜCKE.', ['BRÜCKE.']],
  [15.42, 16.92, 'ÜBER RÜDIGERS KOMBI!', ['KOMBI!']],
  [16.92, 18.7, 'WEGEN SCHEISS RÜDIGER!', ['SCHEISS']],
  [18.72, 20.54, 'DIE GANZE STADT FÄHRT DRÜBER!', ['STADT']],
  [20.58, 21.74, 'UND SCHEISS RÜDIGER?', ['SCHEISS']],
  [21.74, 22.92, '15 EURO.', ['15']],
  [22.92, 24.0, 'PRÜFUNGSFRAGE:', []],
  [24.0, 27.1, 'WIE VIELE METER VOR EINER KREUZUNG DARFST DU NICHT PARKEN?', ['METER', 'NICHT']],
  [27.1, 29.72, 'A, B, C ODER D?', []],
  [29.72, PE + 1, 'JEDER LIKE, JEDER KOMMENTAR UND JEDES ABO MACHT RÜDIGER MORGEN NOCH CRAZIER.', ['LIKE,', 'KOMMENTAR', 'ABO', 'CRAZIER.']],
];
const FONT = '"FF Inter"';
function wrapWords(words, maxW, size) { ctx.font = `900 ${size}px ${FONT}`; const lines = []; let cur = []; for (const w of words) { const test = [...cur, w].join(' '); if (ctx.measureText(test).width > maxW && cur.length) { lines.push(cur); cur = [w]; } else cur.push(w); } if (cur.length) lines.push(cur); return lines; }
function drawCaption(p) {
  const c = caps.find(c => p >= c[0] && p < c[1]); if (!c) return;
  const age = (p - c[0]) / SPEED; const pop = age < 0.1 ? 0.82 + age / 0.1 * 0.18 : 1;
  const quiz = p >= QUIZ;
  const size = (quiz ? (c[2].length > 45 ? 60 : 76) : 90) * pop; const words = c[2].split(' '); const lines = wrapWords(words, W - 160, size / pop); // Umbruch fest, kein Springen beim Aufploppen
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
  const a = 'FAKTENFABRIK', b = 'RÜDIGER #3'; const wa = ctx.measureText(a).width, wb = ctx.measureText(b).width;
  const x = W / 2 - (wa + wb + 70) / 2, y = 205;
  roundRect(x - 18, y - 26, wa + 36, 52, 14); ctx.fillStyle = 'rgba(20,23,31,0.82)'; ctx.fill(); ctx.fillStyle = '#ffd33d'; ctx.fillText(a, x, y + 1);
  roundRect(x + wa + 52 - 18, y - 26, wb + 36, 52, 14); ctx.fillStyle = '#ff7a12'; ctx.fill(); ctx.fillStyle = '#ffffff'; ctx.fillText(b, x + wa + 52, y + 1);
  ctx.restore();
}
function drawLabels(p) {
  let al; const WH = ['#ffffff', '#1a1a1a'], RD = '#e8312a';
  if ((al = popA(p, 2.78, 3.9)) > 0) label('CHAOS-LEVEL 1', W / 2, 560, 108 * popS(p, 2.78), al, '#ff7a12');
  if (p >= 3.9) label('CHAOS-LEVEL 1', 210, 290, 34, Math.min(1, (p - 3.9) / 0.3), '#ff7a12');
  if ((al = popA(p, 0.4, 1.4)) > 0) { const s = RX(p); const [x, y] = project(V(s.x, 3.1, s.z)); label('Rüdiger', clamp(x, 220, W - 220), y, 58 * popS(p, 0.4), al); }
  if ((al = popA(p, 5.22, 5.9)) > 0) label('„Da ist doch Platz“', W / 2, 400, 56 * popS(p, 5.22), al, ...WH);
  if ((al = popA(p, 8.4, 9.66)) > 0) label('Abstand zur Ecke: 40 cm', W / 2, 400, 58 * popS(p, 8.4), al, RD);
  if ((al = popA(p, 9.7, 11.15)) > 0) { const [x0, y] = project(walk.position.clone().add(V(0, 2.75, 0))); label('„Merkt doch keiner.“', clamp(x0, 340, W - 340), Math.max(390, y), 50 * popS(p, 9.7), al, ...WH); }
  if ((al = popA(p, 12.02, 12.62)) > 0) label('Passt nicht.', W / 2, 400, 66 * popS(p, 12.02), al, RD);
  if ((al = popA(p, 12.95, 13.62)) > 0) label('TUUUUT!', W / 2 + 190, 690, 72 * popS(p, 12.95), al, ...WH);
  if ((al = popA(p, 14.3, 15.42)) > 0) label('Bauzeit: ' + fmtNum(lerp(1, 14, clamp((p - 14.3) / 1.0, 0, 1))) + ' Minuten', W / 2, 400, 58, al, RD);
  if ((al = popA(p, 15.95, 16.92)) > 0) { const [x, y] = project(V(36.3, 2.3, 3.95)); label('Rüdigers Kombi', clamp(x, 260, W - 260), y, 44 * popS(p, 15.95), al); }
  if ((al = popA(p, 18.8, 20.5)) > 0) label(fmtNum(lerp(12, 48210, ease(clamp((p - 18.8) / 1.5, 0, 1)))) + ' Autos', W / 2, 400, 70, al, '#ff7a12');
  if ((al = popA(p, 21.0, 21.74)) > 0) label('mampf', 900, 740, 50 * popS(p, 21.0), al, ...WH);
  if ((al = popA(p, 24.0, 29.72)) > 0) { label('Prüfungsfrage', W / 2, 400, 66, al, '#ffd33d', '#1a1a1a'); label('Straße ohne Radweg daneben', W / 2, 510, 36, al, ...WH); }
  if ((al = popA(p, 29.76, PE + 1)) > 0) { label('Morgen: Chaos-Level 2?', W / 2, 400, 56 * popS(p, 29.76), al, '#ff7a12'); label('👍 Like · 💬 Kommentar · ➕ Abo', W / 2, 506, 40, al, ...WH); }
  const opts = [[27.12, 'A', '3 Meter'], [27.76, 'B', '5 Meter'], [28.4, 'C', '10 Meter'], [29.12, 'D', 'So viel, wie Rüdiger braucht']];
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
  updateVehicles(p); updateRuedi(p); updateBridge(p);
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
