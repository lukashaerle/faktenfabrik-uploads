// Rüdiger #2 – Handy am Steuer in der Hand. Szene, Kamera, Einblendungen.
// Aufbau nach v4b. Zeiten = Wortzeiten der Plasa-Aufnahme (vo.mp3, ungekürzt) in P; abgespielt mit SPEED 1,06.
import * as THREE from 'three';
import { buildCityFns } from '../city.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const W = 1080, H = 1920, DUR = 43.0;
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

// ---------- Fahrzeuge (Welt-Zeit = P, also Wortzeit der Aufnahme)
const T = { stop: 12.35, bus: 12.75, strasse: 14.9, viertel: 16.6, tot: 20.25, taube: 27.3 };
const BX = 30, LZ = LANE; // Rüdiger kommt bei x=30 auf der Fahrspur z=+2.3 zum Stehen (Richtung +x)
const vehicles = [];
const carCols = ['#d9483b', '#2f6fd6', '#f2f2f2', '#2b2f36', '#e8c13a', '#3aa35b', '#8a8f98', '#c7c9cc', '#6a3fb0', '#e07a2f', '#1f9ab0'];
function dirOf(k) { return [[0, -1], [1, 0], [0, 1], [-1, 0]][k]; }
function rightOf(d) { return [-d[1], d[0]]; }
const TYP = { car: { L: 4.2 }, bus: { L: 11 }, truck: { L: 9 }, taxi: { L: 4.2 }, ruedi: { L: 4.6 } };
function add(v) { v.L = TYP[v.type || 'car'].L; vehicles.push(v); return v; }
const col = () => carCols[Math.floor(rnd() * carCols.length)];
const ruedi = add({ type: 'ruedi', x: BX, z: LZ, k: 1, color: '#7d8f55', kind: 'drive', phone: 99 });
// hinter ihm: Wagen, Laster, Taxi fahren mit und stehen dann auch
add({ x: BX - 7, z: LZ, k: 1, color: '#2f6fd6', kind: 'drive', extra: 9, phone: T.strasse });
add({ type: 'truck', x: BX - 15.5, z: LZ, k: 1, color: '#e8e8e8', kind: 'drive', extra: 16, phone: T.strasse + 0.1 });
add({ type: 'taxi', x: BX - 24, z: LZ, k: 1, color: '#efe2b8', kind: 'drive', extra: 24, phone: T.strasse + 0.2 });
// Bus kommt auf der Gegenspur und steht neben ihm
const BUSX = BX + 4.2;
const bus = add({ type: 'bus', x: BUSX, z: -LZ, k: 3, color: '#f2c230', kind: 'arrive', tArr: T.bus, phone: 13.45 });
// Gegenverkehr während der Fahrt: kreuzt Rüdiger bei tc
for (const [tc, c] of [[3.2, '#d9483b'], [3.7, '#f2f2f2'], [11.75, '#e8c13a']]) add({ z: -LZ, k: 3, color: c, kind: 'flow', tc, x: 0 });
// die ganze Straße
for (let n = 0; n < 56; n++) { const x = BX - 31 - n * 5.8; const t0 = T.strasse - 0.1 + n * 0.02; add({ x, z: LZ, k: 1, color: col(), kind: 'pop', t0, phone: t0 + 0.15 }); }
for (let n = 0; n < 40; n++) { const x = BX + 8.5 + n * 5.8; const t0 = T.strasse - 0.1 + n * 0.02; add({ x, z: LZ, k: 1, color: col(), kind: 'pop', t0: Math.max(t0, 14.9), phone: t0 + 0.2 }); }
for (let n = 0; n < 38; n++) { const x = BUSX + 9.6 + n * 5.8; const t0 = T.strasse + n * 0.02; add({ x, z: -LZ, k: 3, color: col(), kind: 'pop', t0, phone: t0 + 0.15 }); }
for (let n = 0; n < 50; n++) { const x = BUSX - 19 - n * 5.8; const t0 = T.strasse + 0.1 + n * 0.02; add({ x, z: -LZ, k: 3, color: col(), kind: 'pop', t0, phone: t0 + 0.15 }); }
// geparkte Autos an beiden Bordsteinen der Hauptstraße
for (let x = -S * 6 + 7; x < S * 6; x += 5.4) {
  const cx = Math.round(x / S) * S; if (Math.abs(x - cx) < ROADW / 2 + 3) continue;
  add({ x, z: 4.45, k: 1, color: col(), kind: 'static', parked: true });
  add({ x: x + 1.7, z: -4.45, k: 3, color: col(), kind: 'static', parked: true });
}
// das ganze Viertel: Schlangen an allen Kreuzungen (außer auf der Hauptstraße)
function queuePos(cx, cz, k, i) { const d = dirOf(k), r = rightOf(d); const back = 7.6 + 2.1 + i * 5.7; return [cx - d[0] * back + r[0] * LANE, cz - d[1] * back + r[1] * LANE]; }
for (let i = -R; i <= R; i++) for (let j = -R; j <= R; j++) {
  const ring = Math.max(Math.abs(i), Math.abs(j));
  for (let k = 0; k < 4; k++) {
    if (j === 0 && (k === 1 || k === 3)) continue;
    for (let n = 0; n < 5; n++) { const [x, z] = queuePos(i * S, j * S, k, n); const t0 = T.viertel + ring * 0.14 + n * 0.05 + rnd() * 0.15; add({ x, z, k, color: col(), kind: 'pop', t0, phone: t0 + 0.1 }); }
  }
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
  const pos = []; for (let x = -S * 6 + 11; x < S * 6; x += 22) { const cx = Math.round(x / S) * S; if (Math.abs(x - cx) < 8) continue; pos.push([x, 5.6, -1], [x + 11, -5.6, 1]); }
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
// linker Arm: unten (am Lenkrad) oder oben (Handy am Ohr / vor dem Gesicht)
const armDown = new THREE.Group(), armEar = new THREE.Group(), armLook = new THREE.Group(); rCar.add(armDown, armEar, armLook);
armDown.add(rod(V(0.05, 1.22, -0.64), V(0.28, 1.2, -0.62), 0.075, SLEEVE), rod(V(0.28, 1.2, -0.62), V(0.46, 1.42, -0.5), 0.055, SKIN));
armEar.add(rod(V(0.05, 1.22, -0.62), V(0.22, 1.27, -0.76), 0.075, SLEEVE), rod(V(0.22, 1.27, -0.76), V(0.1, 1.55, -0.71), 0.055, SKIN));
armLook.add(rod(V(0.05, 1.22, -0.62), V(0.26, 1.27, -0.72), 0.075, SLEEVE), rod(V(0.26, 1.27, -0.72), V(0.42, 1.4, -0.74), 0.055, SKIN));
const handM = mesh(new THREE.SphereGeometry(0.085, 12, 10), '#f0c29e'); rCar.add(handM);
// Handy mit Bildschirm (Bildschirm zeigt nach lokal -x)
const scrCall = canvasTex(512, 1024, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#24406e'); q.addColorStop(1, '#0f1a30'); g.fillStyle = q; g.fillRect(0, 0, w, h); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffcf1f'; g.beginPath(); g.arc(w / 2, 300, 118, 0, 7); g.fill(); g.fillStyle = '#1a1a1a'; g.font = `900 150px ${FF}`; g.fillText('M', w / 2, 308); g.fillStyle = '#ffffff'; g.font = `900 112px ${FF}`; g.fillText('Mutti', w / 2, 510); g.font = `800 62px ${FF}`; g.fillStyle = '#cfe0ff'; g.fillText('ruft an …', w / 2, 612); for (const [x, c] of [[135, '#e8312a'], [377, '#23b45a']]) { g.fillStyle = c; g.beginPath(); g.arc(x, 830, 88, 0, 7); g.fill(); g.save(); if (x < 200) { g.translate(x, 830); g.rotate(2.35); handset(g, 0, 0, 78, '#fff'); } else handset(g, x, 830, 78, '#fff'); g.restore(); } });
const scrDead = canvasTex(512, 1024, (g, w, h) => { g.fillStyle = '#2a0f10'; g.fillRect(0, 0, w, h); g.textAlign = 'center'; g.textBaseline = 'middle'; for (let i = 0; i < 4; i++) { g.fillStyle = '#6b4346'; g.fillRect(116 + i * 76, 460 - 60 - i * 62, 52, 60 + i * 62); } g.strokeStyle = '#ff3b30'; g.lineWidth = 34; g.beginPath(); g.moveTo(90, 180); g.lineTo(422, 490); g.stroke(); g.fillStyle = '#fff'; g.font = `900 120px ${FF}`; g.fillText('KEIN', w / 2, 640); g.fillText('NETZ', w / 2, 770); });
const phone = new THREE.Group(); rCar.add(phone);
const PW = 0.2, PH = 0.38;
phone.add(mesh(new RoundedBoxGeometry(0.035, PH + 0.03, PW + 0.03, 3, 0.015), '#15171b'));
const scrMat = new THREE.MeshBasicMaterial({ map: scrCall }); const scr = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), scrMat); scr.rotation.y = -Math.PI / 2; scr.position.x = -0.0195; phone.add(scr);
{ const cam1 = mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.01, 14).rotateZ(Math.PI / 2), '#4c5360'); cam1.position.set(0.02, 0.13, 0.05); phone.add(cam1); }

// ---------- Handy-Symbol und Funkwellen über jedem Fahrzeug
const icoTex = dead => canvasTex(256, 384, (g, w, h) => { rr(g, 18, 8, w - 36, h - 16, 44); g.fillStyle = '#ffffff'; g.fill(); rr(g, 28, 18, w - 56, h - 36, 36); g.fillStyle = '#15171b'; g.fill(); rr(g, 44, 46, w - 88, h - 92, 14); g.fillStyle = dead ? '#3a1416' : '#22c05c'; g.fill(); if (dead) { g.strokeStyle = '#ff3b30'; g.lineWidth = 26; g.beginPath(); g.moveTo(84, 140); g.lineTo(172, 244); g.moveTo(172, 140); g.lineTo(84, 244); g.stroke(); } else handset(g, w / 2, h / 2, 104, '#ffffff'); });
const icoOn = icoTex(false), icoOff = icoTex(true);
const icoMat = new THREE.MeshBasicMaterial({ map: icoOn, alphaTest: 0.5, fog: false, side: THREE.DoubleSide });
const iIco = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1.5), icoMat, vehicles.length); iIco.frustumCulled = false; scene.add(iIco);
const waveTex = canvasTex(256, 256, g => { g.lineCap = 'round'; for (const [r, a] of [[78, 1], [112, 0.75]]) { g.strokeStyle = `rgba(255,255,255,${a})`; g.lineWidth = 17; for (const s of [0, Math.PI]) { g.beginPath(); g.arc(128, 128, r, s - 0.62, s + 0.62); g.stroke(); } } });
const waveMat = new THREE.MeshBasicMaterial({ map: waveTex, transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide });
const iWave = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), waveMat, vehicles.length); iWave.frustumCulled = false; scene.add(iWave);
const phWave = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), waveMat.clone()); scene.add(phWave);

// ---------- Busfahrer und Fahrgäste mit Handy (auf die dunklen Scheiben gesetzt)
{
  const sm = new THREE.MeshBasicMaterial({ color: '#7dffb0' });
  const skinC = ['#f0c29e', '#c98d62', '#8a5a3c', '#f3d0b0'];
  const person = (x, y, z, f, big = 1, i = 0) => { // f: Blickrichtung 'x' (vorn) oder +/-1 (Seite)
    const g = new THREE.Group(); const hd = mesh(new THREE.SphereGeometry(0.24, 14, 12), skinC[i % 4]); g.add(hd); const hr = mesh(new THREE.SphereGeometry(0.25, 14, 10, 0, 7, 0, 1.25), ['#3a2a1e', '#1c1c1c', '#a8742c', '#777'][i % 4]); hr.position.y = 0.02; g.add(hr);
    const ph = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.34, 0.17), lam('#111')); ph.position.set(0.1, 0, 0.28); ph.rotation.x = -0.15; g.add(ph); const sc = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.28, 0.13), sm); sc.position.set(0.14, 0, 0.28); sc.rotation.x = -0.15; g.add(sc);
    const body = mesh(new THREE.SphereGeometry(0.34, 12, 8, 0, 7, 0, 1.6), ['#2f5d8c', '#b5443a', '#4f8a4a', '#7a5a9c'][i % 4]); body.position.y = -0.55; g.add(body);
    for (const q of [0.09, -0.09]) { const e = mesh(new THREE.SphereGeometry(0.035, 8, 8), '#1a1a1a', { cast: false }); e.position.set(0.22, 0.04, q); g.add(e); }
    g.scale.setScalar(big); g.position.set(x, y, z); if (f !== 'x') g.rotation.y = f > 0 ? -Math.PI / 2 : Math.PI / 2; busG.add(g); };
  person(5.5, 2.3, 0.45, 'x', 1.25, 0);
  for (let i = 0; i < 7; i++) { person(4 - i * 1.35, 2.3, 1.2, 1, 1, i + 1); person(4 - i * 1.35, 2.3, -1.2, -1, 1, i + 2); }
  const cap1 = mesh(new THREE.CylinderGeometry(0.3, 0.32, 0.13, 16), '#22304a'); cap1.position.set(5.5, 2.58, 0.45); busG.add(cap1);
  const z = canvasTex(1024, 160, (g, w, h) => { g.fillStyle = '#14171d'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffb02e'; g.font = `900 112px ${FF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('12  Rathaus', w / 2, h / 2 + 6); });
  const zi = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.34), new THREE.MeshBasicMaterial({ map: z })); zi.rotation.y = Math.PI / 2; zi.position.set(5.56, 3.02, 0); busG.add(zi);
  for (const q of [0.85, -0.85]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.26, 0.42), new THREE.MeshBasicMaterial({ color: '#fff6d0' })); l.position.set(5.52, 0.95, q); busG.add(l); }
}

// ---------- Funkmast (mitten im Häuserblock neben der Straße)
const MAST = V(22, 0.4, 22), MH = 34;
const mast = new THREE.Group(); mast.position.copy(MAST); scene.add(mast);
const mastMat = new THREE.MeshLambertMaterial({ color: '#b9bec6', emissive: '#000000' }), panelM = new THREE.MeshLambertMaterial({ color: '#f1f3f5', emissive: '#000000' });
{
  const at = (k, h) => { const w = lerp(2.3, 0.55, h / MH); return V([1, 1, -1, -1][k] * w, h, [1, -1, -1, 1][k] * w); };
  for (let k = 0; k < 4; k++) mast.add(rod(at(k, 0), at(k, MH), 0.13, mastMat));
  for (let h = 0, n = 0; h < MH - 1; n++) { const st = lerp(3.4, 1.5, h / MH), h2 = Math.min(MH, h + st); for (let k = 0; k < 4; k++) { mast.add(rod(at(k, h), at((k + 1) % 4, h2), 0.06, mastMat)); mast.add(rod(at((k + 1) % 4, h), at(k, h2), 0.06, mastMat)); mast.add(rod(at(k, h2), at((k + 1) % 4, h2), 0.06, mastMat)); } h = h2; }
  for (const [y, r, n] of [[MH - 1.6, 1.5, 6], [MH - 5.4, 1.75, 6]]) { const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.08, 8, 30), mastMat); ring.rotation.x = Math.PI / 2; ring.position.y = y; mast.add(ring); for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; const pn = new THREE.Mesh(new RoundedBoxGeometry(0.26, 2.5, 0.62, 2, 0.08), panelM); pn.position.set(Math.cos(a) * (r + 0.2), y, Math.sin(a) * (r + 0.2)); pn.rotation.y = -a; pn.castShadow = true; mast.add(pn); mast.add(rod(V(0, y, 0), V(Math.cos(a) * r, y, Math.sin(a) * r), 0.05, mastMat)); } }
  for (const a of [0.6, 2.7, 4.5]) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.75, 20, 10, 0, 7, 0, 1.0), panelM); d.material.side = THREE.DoubleSide; d.position.set(Math.cos(a) * 1.2, MH - 9, Math.sin(a) * 1.2); d.rotation.set(0, -a, -Math.PI / 2, 'YXZ'); mast.add(d); }
  mast.add(rod(V(0, MH, 0), V(0, MH + 3.6, 0), 0.07, mastMat));
}
const puffTex = canvasTex(128, 128, g => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,0.95)'); r.addColorStop(0.5, 'rgba(255,255,255,0.5)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
const heat = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, color: '#ff5a12', transparent: true, depthWrite: false, fog: false })); scene.add(heat);
const smoke = []; for (let i = 0; i < 46; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, color: i % 3 ? '#4a4d54' : '#6d7077', transparent: true, depthWrite: false, fog: false })); s.userData = { a: rnd() * 6.28, r: rnd(), d: i / 46 }; scene.add(s); smoke.push(s); }
const sparks = new THREE.InstancedMesh(new THREE.BoxGeometry(0.5, 0.1, 0.1), new THREE.MeshBasicMaterial({ color: '#ffd34a', fog: false }), 170); sparks.frustumCulled = false; scene.add(sparks);
const spD = Array.from({ length: 170 }, () => { const a = rnd() * 6.28, e = rnd() * 2 - 0.5, v = 6 + rnd() * 15; return { vx: Math.cos(a) * Math.cos(e) * v, vy: Math.sin(e) * v + 5, vz: Math.sin(a) * Math.cos(e) * v, d: rnd() * 0.5, s: 0.6 + rnd() }; });

// ---------- Brieftauben
const NP = 1500;
const pBody = (() => { const g = new THREE.SphereGeometry(0.5, 10, 8); g.scale(1, 0.55, 0.5); return g; })();
const pHead = (() => { const g = new THREE.SphereGeometry(0.2, 8, 7); g.translate(0.5, 0.25, 0); return g; })();
const pTail = (() => { const g = new THREE.BoxGeometry(0.5, 0.05, 0.34); g.translate(-0.65, 0.03, 0); return g; })();
const pBeak = (() => { const g = new THREE.ConeGeometry(0.06, 0.2, 6); g.rotateZ(-Math.PI / 2); g.translate(0.76, 0.22, 0); return g; })();
const pWing = (() => { const s = new THREE.Shape(); s.moveTo(0.3, 0); s.quadraticCurveTo(0.34, 0.6, 0.0, 1.15); s.quadraticCurveTo(-0.3, 0.7, -0.34, 0); const g = new THREE.ExtrudeGeometry(s, { depth: 0.04, bevelEnabled: false }); g.rotateX(Math.PI / 2); return g; })(); // Flügel nach +z
const pLet = (() => { const g = new THREE.BoxGeometry(0.62, 0.42, 0.05); g.rotateY(0.9); g.translate(0.66, -0.24, 0); return g; })();
const pI = [[pBody, '#8f9bab'], [pHead, '#5f7f86'], [pTail, '#5c6674'], [pBeak, '#e39a3b'], [pWing, '#aab4c2'], [pWing, '#aab4c2'], [pLet, '#ffffff']].map(([g, c]) => { const m = new THREE.InstancedMesh(g, new THREE.MeshLambertMaterial({ color: c, side: THREE.DoubleSide }), NP); m.frustumCulled = false; scene.add(m); return m; });
const pd = Array.from({ length: NP }, () => ({ a: rnd(), b: rnd(), c: rnd(), f: rnd() * 6.28, w: 13 + rnd() * 6 }));
const dq = new THREE.Quaternion(), dm = new THREE.Matrix4(), dw = new THREE.Matrix4(), dl = new THREE.Matrix4(), de = new THREE.Euler();
function updatePigeons(t, mode) {
  for (const m of pI) m.visible = mode > 0; if (!mode) return;
  const n = mode === 3 ? 170 : mode === 1 ? 420 : NP;
  for (let i = 0; i < n; i++) {
    const d = pd[i]; let x, y, z, ry, s, roll = 0;
    if (mode === 1) { z = (d.a - 0.5) * 46; x = -150 + d.b * 190 + 25 * (t - 22.9) + Math.sin(t * 2 + d.f) * 0.6; y = 5.5 + Math.abs(z) * 0.62 + d.c * 17 + Math.sin(t * 3 + d.f) * 0.5; if (Math.abs(z) < 4.5 && y < 9) y += 4; ry = Math.sin(t * 1.4 + d.f) * 0.12; s = 1.25; }
    else { const r = mode === 3 ? 26 + d.a * 60 : 22 + Math.sqrt(d.a) * 190; const dir = 1; const an = d.b * 6.283 + dir * t * (mode === 3 ? 9 : 24) / r; x = 10 + Math.cos(an) * r; z = 10 + Math.sin(an) * r; y = (mode === 3 ? 17 + d.c * 9 : 22 + d.c * 46) + Math.sin(t * 2 + d.f) * 1.2; ry = -an - Math.PI / 2; s = mode === 3 ? 1.3 : 3.4; roll = 0.2; }
    de.set(roll, ry, 0, 'YXZ'); dq.setFromEuler(de); dm.compose(pv.set(x, y, z), dq, sc.set(s, s, s));
    for (const k of [0, 1, 2, 3, 6]) pI[k].setMatrixAt(i, dm);
    const fl = Math.sin(t * d.w + d.f) * 0.85 + 0.15;
    dw.makeRotationX(-fl); dl.makeTranslation(0, 0.1, 0.12); pI[4].setMatrixAt(i, dw.premultiply(dl).premultiply(dm));
    dw.makeRotationX(-fl); dl.makeScale(1, 1, -1); dw.premultiply(new THREE.Matrix4().makeTranslation(0, 0.1, 0.12)).premultiply(dl).premultiply(dm); pI[5].setMatrixAt(i, dw);
  }
  for (const m of pI) { m.count = n; m.instanceMatrix.needsUpdate = true; }
}
// die eine Taube mit Rüdigers Bescheid (landet auf der Motorhaube)
const hero = new THREE.Group(); rCar.add(hero); const heroW = [];
{
  const grey = lam('#8f9bab'), neck = new THREE.MeshPhongMaterial({ color: '#3f7f78', shininess: 70, specular: '#8a5cc0' });
  const b = mesh(new THREE.SphereGeometry(0.5, 24, 18), grey); b.scale.set(1.05, 0.72, 0.68); b.position.set(-0.05, 0.62, 0); b.rotation.z = 0.35; hero.add(b);
  const br = mesh(new THREE.SphereGeometry(0.33, 20, 16), neck); br.position.set(0.3, 0.85, 0); br.scale.set(0.9, 1.15, 0.9); hero.add(br);
  const h = mesh(new THREE.SphereGeometry(0.23, 20, 16), '#7c8a98'); h.position.set(0.42, 1.25, 0); hero.add(h);
  for (const q of [1, -1]) { const e = mesh(new THREE.SphereGeometry(0.062, 12, 10), '#ff8a1f', { cast: false }); e.position.set(0.55, 1.31, q * 0.15); hero.add(e); const p = mesh(new THREE.SphereGeometry(0.036, 10, 8), '#111', { cast: false }); p.position.set(0.595, 1.315, q * 0.165); hero.add(p); const l = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.3, 8), '#e0605a'); l.position.set(0.02, 0.16, q * 0.14); hero.add(l); const f = mesh(new THREE.BoxGeometry(0.24, 0.035, 0.15), '#e0605a'); f.position.set(0.08, 0.02, q * 0.14); hero.add(f); }
  const bk = mesh(new THREE.ConeGeometry(0.065, 0.24, 10).rotateZ(-Math.PI / 2), '#3b3f48'); bk.position.set(0.72, 1.2, 0); hero.add(bk);
  const tl = mesh(new THREE.BoxGeometry(0.6, 0.06, 0.4), '#5c6674'); tl.position.set(-0.72, 0.42, 0); tl.rotation.z = 0.4; hero.add(tl);
  for (const q of [1, -1]) { const w = new THREE.Group(); const wm = mesh(pWing, lam('#a3aebc')); wm.scale.set(1.25, 1, 1.05 * q); w.add(wm); w.position.set(-0.05, 0.85, 0.22 * q); w.userData.q = q; hero.add(w); heroW.push(w); }
  const lt = canvasTex(1024, 700, (g, w, h) => { g.fillStyle = '#fffdf6'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c9c2b0'; g.lineWidth = 14; g.strokeRect(7, 7, w - 14, h - 14); g.fillStyle = '#e8312a'; g.fillRect(0, 70, w, 190); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.font = `900 104px ${FF}`; g.fillText('BUSSGELD', w / 2, 170); g.fillStyle = '#1a1a1a'; g.font = `900 88px ${FF}`; g.fillText('An: Rüdiger', w / 2, 385); g.font = `800 66px ${FF}`; g.fillText('Handy am Steuer', w / 2, 520); });
  const letter = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.75, 1.1), [1, 0, 0, 0, 0, 0].map(q => new THREE.MeshLambertMaterial(q ? { map: lt, emissive: '#ffffff', emissiveMap: lt, emissiveIntensity: 0.25 } : { color: '#f3efe2' }))); letter.position.set(0.84, 0.82, 0); letter.castShadow = true; hero.add(letter);
}

// ---------- Bewegung
function vState(v, t) {
  const d = dirOf(v.k); let x = v.x, z = v.z, s = 1, yaw = 0;
  if (v.kind === 'drive') { const u = Math.max(0, T.stop - t); let back = u <= 1.5 ? 3 * u * u : 6.75 + 9 * (u - 1.5); if (v.extra) back += v.extra * ease(u / 4); x = v.x - d[0] * back; z = v.z;
    if (v.type === 'ruedi') { const k = ease((t - 8.6) / 0.6) * (1 - ease((t - 11.6) / 0.6)); z -= k * (0.32 - 0.32 * Math.cos((t - 8.6) * 3.1)); yaw = k * 0.32 * Math.sin((t - 8.6) * 3.1) * 3.1 / 9; } }
  else if (v.kind === 'flow') { const rx = vState(ruedi, v.tc).x; x = rx - 9 * (t - v.tc); s = Math.abs(t - v.tc) < 3 && t < 12.4 ? 1 : 0; }
  else if (v.kind === 'arrive') { const u = Math.max(0, (v.tArr - t) / 1.3); const back = 17 * u * u; x = v.x - d[0] * back; s = t < 12.2 ? 0 : 1; }
  else if (v.kind === 'pop') { const u = clamp((t - v.t0) / 0.4, 0, 1); const back = (1 - ease(u)) * 5; x = v.x - d[0] * back; z = v.z - d[1] * back; s = t < v.t0 ? 0 : Math.min(1, u * 3); }
  return { x, z, s, rot: Math.atan2(-d[1], d[0]) + yaw };
}
const whOff = [[1.35, 0.38, 0.95], [1.35, 0.38, -0.95], [-1.35, 0.38, 0.95], [-1.35, 0.38, -0.95]];
const o1 = V(0, 0, 0), roll = new THREE.Quaternion(), zAx = V(0, 0, 1);
function updateVehicles(t, icon) {
  let ci = 0; const dead = t >= T.tot;
  icoMat.map = dead ? icoOff : icoOn;
  vehicles.forEach((v, vi) => {
    const st = vState(v, t); ee.set(0, st.rot, 0); qq.setFromEuler(ee);
    const sp = specials[v.type];
    if (sp) { sp.position.set(st.x, 0, st.z); sp.quaternion.copy(qq); sp.visible = st.s > 0; }
    else {
      sc.set(st.s, st.s, st.s); m4.compose(pv.set(st.x, 0, st.z), qq, sc); iBody.setMatrixAt(ci, m4); iCab.setMatrixAt(ci, m4);
      for (let w = 0; w < 4; w++) { o1.set(...whOff[w]).multiplyScalar(st.s).applyQuaternion(qq); m4.compose(pv.set(st.x + o1.x, o1.y, st.z + o1.z), qq, sc); iWh.setMatrixAt(ci * 4 + w, m4); }
      for (let j = 0; j < 2; j++) { const lz = j ? -0.62 : 0.62; o1.set(2.1, 0.92, lz).multiplyScalar(st.s).applyQuaternion(qq); m4.compose(pv.set(st.x + o1.x, o1.y, st.z + o1.z), qq, sc); iHead.setMatrixAt(ci * 2 + j, m4); o1.set(-2.1, 0.98, lz).multiplyScalar(st.s).applyQuaternion(qq); m4.compose(pv.set(st.x + o1.x, o1.y, st.z + o1.z), qq, sc); iTail.setMatrixAt(ci * 2 + j, m4); }
      if (v.type === 'taxi') { taxiSign.position.set(st.x - 0.2, 2.05, st.z); taxiSign.quaternion.copy(qq); taxiSign.visible = st.s > 0; }
      ci++;
    }
    // Handy-Symbol: ploppt auf, vibriert, Wellen pulsieren; ab „Netz ist tot" dunkel mit rotem Kreuz
    const tall = v.type === 'bus' || v.type === 'truck'; let k = 0;
    if (icon > 0 && v.phone !== undefined && t >= v.phone && st.s > 0) { const a = (t - v.phone) / 0.25; k = a < 1 ? a * (1 + 0.5 * Math.sin(a * Math.PI)) : 1; }
    const s = k * icon * (tall ? 1.35 : 1), y = (tall ? 3.5 : 2.2) + s * 0.95; const ph = vi * 1.7;
    roll.setFromAxisAngle(zAx, dead ? 0.12 * Math.sin(ph) : Math.sin(t * 34 + ph) * 0.16 * (Math.sin(t * 5 + ph) > -0.2 ? 1 : 0)); roll.premultiply(camera.quaternion);
    m4.compose(pv.set(st.x, y, st.z), roll, sc.set(s, s, s)); iIco.setMatrixAt(vi, m4);
    const ws = dead ? 0 : s * (2.0 + 0.7 * ((t * 2.2 + ph) % 1)); m4.compose(pv.set(st.x, y, st.z), camera.quaternion, sc.set(ws, ws, ws)); iWave.setMatrixAt(vi, m4);
  });
  for (const m of [iBody, iCab, iWh, iHead, iTail, iIco, iWave]) m.instanceMatrix.needsUpdate = true;
}
function updateRuedi(t) {
  // Handy: klingelt auf dem Armaturenbrett -> Hand -> Ohr; nach „Netz ist tot" schaut er drauf
  const D = V(0.72, 1.56, 0.12), E = V(0.1, 1.64, -0.715), L = V(0.42, 1.5, -0.72);
  let pos, rot; const ring = t < 7.1 && t > 4.7;
  if (t < 7.0) { pos = D; rot = [ring ? Math.sin(t * 60) * 0.05 : 0, ring ? Math.sin(t * 47) * 0.03 - 0.1 : -0.1, -0.22]; }
  else if (t < 7.45) { const k = ease((t - 7.0) / 0.45); pos = D.clone().lerp(E, k); pos.x += Math.sin(k * Math.PI) * 0.12; rot = [0, lerp(-0.1, Math.PI / 2, k), lerp(-0.22, -0.12, k)]; }
  else if (t < 20.85) { pos = E; rot = [0, Math.PI / 2, -0.12 + Math.sin(t * 5) * 0.03]; }
  else { pos = L; rot = [0, -0.15, -0.12 + (t < 22.8 ? Math.sin(t * 40) * 0.05 : 0)]; }
  phone.position.copy(pos); phone.rotation.set(rot[0], rot[1], rot[2], 'YXZ'); scrMat.map = t >= T.tot ? scrDead : scrCall;
  armDown.visible = t < 7.2; armEar.visible = t >= 7.2 && t < 20.85; armLook.visible = t >= 20.85;
  handM.position.copy(t < 7.2 ? V(0.48, 1.44, -0.49) : t < 20.85 ? V(0.1, 1.55, -0.745) : V(0.42, 1.38, -0.74));
  ruedSeat.rotation.y = t > 5.9 && t < 7.2 ? -0.3 * ease((t - 5.9) / 0.3) : 0; // Blick zum Handy
  ruedSeat.position.y = t > 7.5 && t < 20 ? Math.abs(Math.sin(t * 7)) * 0.012 : 0;
  // Taube
  hero.visible = t >= 27.0; const k = clamp((t - 27.0) / 0.75, 0, 1), e = 1 - (1 - k) * (1 - k);
  hero.scale.setScalar(0.62); hero.position.set(lerp(5.5, 1.62, e), lerp(5.2, 1.28, e), lerp(-3.2, 0.4, e)); hero.rotation.y = lerp(2.2, 0.32, e); // Blick schräg zur Kamera
  for (const w of heroW) { const q = w.userData.q; const fl = k < 1 ? Math.sin(t * 34) * 0.9 : 0; const fold = k < 1 ? 0 : ease((t - 27.75) / 0.2); w.rotation.set(-q * fl, -q * 1.42 * fold, 1.3 * fold, 'YXZ'); w.scale.set(lerp(1, 0.8, fold), 1, lerp(1, 0.9, fold)); }
  hero.position.y += k >= 1 ? Math.max(0, Math.sin((t - 27.75) * 9)) * 0.03 * Math.exp(-(t - 27.75) * 2) : 0;
}
const HOT = new THREE.Color('#2a0d06');
function updateMast(t) {
  const h = ease((t - 17.6) / 1.9) * (t < T.tot ? 1 : Math.max(0.12, 1 - (t - T.tot) * 1.6)); const fl = 0.92 + 0.08 * Math.sin(t * 31);
  mastMat.emissive.setRGB(1.0 * h * fl, 0.1 * h * h * fl, 0); panelM.emissive.setRGB(1.5 * h * fl, 0.28 * h * h * fl, 0.01 * h); mastMat.color.set(t > T.tot ? '#3c3e43' : '#b9bec6').lerp(HOT, t > T.tot ? 0 : h); panelM.color.set(t > T.tot ? '#4a4c50' : '#f1f3f5').lerp(HOT, t > T.tot ? 0 : h);
  heat.position.copy(MAST).add(V(0, MH - 4, 0)); heat.position.add(heat.position.clone().sub(camera.position).normalize().multiplyScalar(5)); heat.material.opacity = 0.6 * h; const hs = 17 + 3 * Math.sin(t * 9); heat.scale.set(hs, hs * 1.3, 1);
  smoke.forEach(s => { const u = s.userData; const on = ease((t - 18.2) / 0.8); const big = t > T.tot ? 1.7 : 0.8; const life = ((t * 0.42 + u.d) % 1); s.visible = on > 0 && t < 50; s.position.copy(MAST).add(V(Math.cos(u.a) * (1 + life * 4 * u.r) + life * 5, MH - 4 + life * 15 * big, Math.sin(u.a) * (1 + life * 4 * u.r))); const z = (2 + life * 7) * big; s.scale.set(z, z, 1); s.material.opacity = on * 0.62 * Math.sin(Math.PI * Math.min(1, life * 1.05)); });
  sparks.visible = t > 18.6 && t < 22; if (sparks.visible) { spD.forEach((d, i) => { const burst = t >= T.tot; const a = burst ? (t - T.tot) : ((t * 1.3 + d.d * 2) % 1); const on = burst ? a < 1.3 : i % 4 === 0; const s = on ? d.s * (burst ? 1.4 - a : 0.5) : 0; const vv = burst ? 1 : 0.45; o1.set(d.vx * vv, d.vy * vv - 9.8 * a, d.vz * vv).normalize(); roll.setFromUnitVectors(V(1, 0, 0), o1); m4.compose(pv.set(MAST.x + d.vx * vv * a, MH - 3 + (d.vy * vv) * a - 4.9 * a * a, MAST.z + d.vz * vv * a), roll, sc.set(s, s, s)); sparks.setMatrixAt(i, m4); }); sparks.instanceMatrix.needsUpdate = true; }
}

// ---------- Kamera
const SPEED = 1.06; // Stimme beschleunigt; alle Zeiten unten in Original-Wortzeit P
const PE = DUR * SPEED;
const RX = p => vState(ruedi, p);
const near = (a, b, fov, opt) => (u, p) => { const s = RX(p); return { pos: V(s.x, 0, LZ).add(a.clone().lerp(b, 0.05 * u)), tgt: V(s.x, 0, LZ).add(b), fov, ...opt }; }; // ruhige Fahrt nach vorn
const mix = (a, b, u) => a.clone().lerp(b, ease(u));
// Einstellungen [p0, p1, fn(u, p), opts]  opts: whip (Einstieg mit Unschärfe), icon (Größe Handy-Symbole), pig (Tauben-Modus)
const shots = [
  [0, 1.45, near(V(8.6, 2.4, -3.6), V(0.2, 1.45, 0), 40), {}],
  [1.45, 2.84, near(V(3.9, 2.0, -2.3), V(0.0, 1.55, -0.3), 34), {}],
  [2.84, 4.05, (u, p) => { const s = RX(p); return { pos: V(s.x + 1, 30 - 4 * ease(u), -0.2), tgt: V(s.x + 1, 0, -0.21), fov: 42 }; }, { whip: 1 }],
  [4.05, 5.0, near(V(-6.4, 2.9, -3.3), V(1.5, 1.1, 0), 42), {}],
  [5.0, 6.2, (u, p) => { const s = RX(p); return { pos: V(s.x + lerp(-0.42, -0.3, u), 1.78, s.z + 0.3), tgt: V(s.x + 0.78, 1.42, s.z + 0.08), fov: 46 }; }, {}],
  [6.2, 7.04, near(V(2.6, 1.85, -1.1), V(0.1, 1.58, -0.32), 32), {}],
  [7.04, 8.1, near(V(3.3, 1.95, -2.7), V(0.15, 1.5, -0.3), 34), {}],
  [8.1, 9.55, near(V(7.6, 0.8, -1.7), V(0, 1.25, -0.1), 36), {}],
  [9.55, 11.15, (u, p) => { const s = RX(p); return { pos: V(s.x + lerp(1.9, 1.6, u), 1.85, s.z - 3.1), tgt: V(s.x + 0.12, 1.5, s.z - 0.4), fov: 32 }; }, {}],
  [11.15, 12.42, (u, p) => { const s = RX(p); return { pos: V(s.x + 8.5, 5.6, 0.2), tgt: V(s.x - 1.5, 1.0, 1.4), fov: 42 }; }, {}],
  [12.42, 13.4, u => ({ pos: mix(V(14.5, 6.6, 0.2), V(16, 6.2, 0.1), u), tgt: V(29.5, 1.6, 0), fov: 52 }), { sunB: 1 }],
  [13.4, 14.9, u => ({ pos: mix(V(21.8, 2.5, -0.9), V(22.6, 2.5, -1.2), u), tgt: V(29.2, 2.45, -2.5), fov: 44 }), { icon: 1, sunB: 1 }],
  [14.9, 16.84, u => ({ pos: mix(V(52, 16, -1), V(60, 34, 0), u), tgt: mix(V(-10, 0, 0), V(-40, 0, 0), u), fov: 40 }), { whip: 1, icon: 1.7 }],
  [16.84, 18.04, u => ({ pos: mix(V(95, 105, 128), V(112, 128, 152), u), tgt: V(8, 0, 4), fov: 38 }), { whip: 1, icon: 4.2 }],
  [18.04, 19.55, u => ({ pos: mix(V(47, 19, 50), V(44, 23, 47), u), tgt: mix(V(22, 23, 22), V(22, 28, 22), u), fov: 42 }), { whip: 1 }],
  [19.55, 20.95, u => ({ pos: mix(V(2, 46, 62), V(0, 48, 66), u), tgt: V(24, 24, 18), fov: 42 }), { icon: 2 }],
  [20.95, 22.86, near(V(3.3, 1.9, -1.5), V(0.1, 1.52, -0.3), 34), {}],
  [22.86, 24.4, u => ({ pos: mix(V(56, 3.2, 0.2), V(54, 3.4, 0.2), u), tgt: V(10, 15, 0), fov: 46 }), { whip: 1, pig: 1 }],
  [24.4, 26.08, u => ({ pos: mix(V(150, 118, 165), V(128, 108, 178), u), tgt: V(8, 14, 8), fov: 38 }), { pig: 2, icon: 4 }],
  [26.08, 27.2, near(V(6.2, 2.1, -2.2), V(0.3, 1.45, -0.1), 34), {}],
  [27.2, 28.44, near(V(6.4, 3.0, -2.4), V(1.1, 1.65, 0.12), 42), {}],
  [28.44, 30.0, (u, p) => near(V(lerp(4.9, 4.6, u), 2.1, 1.1), V(1.8, 1.62, 0.17), 39)(u, p), {}],
  [30.0, 31.88, near(V(5.9, 2.6, -1.5), V(1.0, 1.5, 0.06), 42), {}],
  [31.88, PE + 1, u => ({ pos: mix(V(56, 62, -44), V(51, 55, -38), u), tgt: V(16, 0, 4), fov: 38 }), { whip: 1, icon: 2.2, pig: 3 }],
];
function shotAt(p) { for (const s of shots) if (p >= s[0] && p < s[1]) return s; return shots[shots.length - 1]; }

// Untertitel [p0, p1, Text, Hervorhebungen]
const QUIZ = 31.88;
const caps = [
  [0.0, 1.45, 'DAS IST RÜDIGER.', ['RÜDIGER.']],
  [1.45, 2.84, 'SCHEISS RÜDIGER.', ['SCHEISS']],
  [2.84, 4.05, 'CHAOS-LEVEL 1.', ['CHAOS-LEVEL']],
  [4.05, 5.0, 'RÜDIGER FÄHRT.', ['FÄHRT.']],
  [5.0, 6.2, 'SEIN HANDY KLINGELT.', ['HANDY']],
  [6.2, 7.04, 'ALSO?', []],
  [7.04, 8.1, 'ER GEHT RAN.', ['RAN.']],
  [8.1, 9.08, 'UND SCHEISS RÜDIGER', ['SCHEISS']],
  [9.08, 11.15, 'HÄLT SEIN SCHEISS HANDY IN DER HAND.', ['HANDY', 'HAND.']],
  [11.2, 12.4, 'MERKT DOCH KEINER.', ['KEINER.']],
  [12.44, 13.4, 'DER BUS DANEBEN?', ['BUS']],
  [13.4, 14.88, 'TELEFONIERT JETZT AUCH.', ['TELEFONIERT']],
  [14.9, 16.84, 'DIE GANZE STRASSE TELEFONIERT.', ['STRASSE']],
  [16.84, 18.04, 'DAS GANZE VIERTEL!', ['VIERTEL!']],
  [18.04, 19.55, 'DER FUNKMAST GLÜHT.', ['GLÜHT.']],
  [19.55, 20.95, 'DAS NETZ IST TOT!', ['TOT!']],
  [20.98, 22.84, 'WEGEN SCHEISS RÜDIGER!', ['SCHEISS']],
  [22.88, 24.4, 'JETZT ÜBERNEHMEN DIE BRIEFTAUBEN.', ['BRIEFTAUBEN.']],
  [24.4, 26.08, 'TAUSENDE BRIEFTAUBEN!', ['TAUSENDE']],
  [26.1, 27.2, 'UND SCHEISS RÜDIGER?', ['SCHEISS']],
  [27.2, 28.44, 'BEKOMMT AUCH EINE.', []],
  [28.44, 30.0, 'MIT EINEM BUSSGELDBESCHEID:', ['BUSSGELDBESCHEID:']],
  [30.0, 30.84, '100 EURO', ['100']],
  [30.84, 31.86, 'UND EIN PUNKT.', ['PUNKT.']],
  [31.88, 32.98, 'PRÜFUNGSFRAGE:', []],
  [32.98, 35.4, 'WANN DARFST DU DEIN HANDY AM STEUER BENUTZEN?', ['HANDY']],
  [35.4, 38.04, 'A, B, C ODER D?', []],
  [38.04, 39.45, 'AB IN DIE KOMMENTARE.', ['KOMMENTARE.']],
  [39.45, PE + 1, 'JEDER LIKE, JEDER KOMMENTAR UND JEDES ABO MACHT RÜDIGER MORGEN NOCH CRAZIER.', ['LIKE,', 'KOMMENTAR', 'ABO', 'CRAZIER.']],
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
  const a = 'FAKTENFABRIK', b = 'RÜDIGER #2'; const wa = ctx.measureText(a).width, wb = ctx.measureText(b).width;
  const x = W / 2 - (wa + wb + 70) / 2, y = 205;
  roundRect(x - 18, y - 26, wa + 36, 52, 14); ctx.fillStyle = 'rgba(20,23,31,0.82)'; ctx.fill(); ctx.fillStyle = '#ffd33d'; ctx.fillText(a, x, y + 1);
  roundRect(x + wa + 52 - 18, y - 26, wb + 36, 52, 14); ctx.fillStyle = '#ff7a12'; ctx.fill(); ctx.fillStyle = '#ffffff'; ctx.fillText(b, x + wa + 52, y + 1);
  ctx.restore();
}
function drawLabels(p) {
  let al; const WH = ['#ffffff', '#1a1a1a'];
  if ((al = popA(p, 2.86, 4.05)) > 0) label('CHAOS-LEVEL 1', W / 2, 560, 108 * popS(p, 2.86), al, '#ff7a12');
  if (p >= 4.05) label('CHAOS-LEVEL 1', 210, 290, 34, Math.min(1, (p - 4.05) / 0.3), '#ff7a12');
  if ((al = popA(p, 0.45, 1.45)) > 0) { const s = RX(p); const [x, y] = project(V(s.x, 3.1, s.z)); label('Rüdiger', clamp(x, 220, W - 220), y, 58 * popS(p, 0.45), al); }
  if ((al = popA(p, 7.1, 8.1)) > 0) label('„Muss ich kurz ran“', W / 2, 400, 54 * popS(p, 7.1), al, ...WH);
  if ((al = popA(p, 10.0, 11.15)) > 0) label('Handy: IN DER HAND', W / 2, 400, 56 * popS(p, 10.0), al);
  if ((al = popA(p, 11.2, 12.42)) > 0) { const s = RX(p); const [x0, y] = project(V(s.x, 3.0, s.z)); label('„Merkt doch keiner.“', clamp(x0, 340, W - 340), y - 30, 50 * popS(p, 11.2), al, ...WH); }
  if ((al = popA(p, 15.05, 16.84)) > 0) label(fmtNum(184 * ease(clamp((p - 15.05) / 1.3, 0, 1))) + ' Anrufe', W / 2, 400, 62, al);
  if ((al = popA(p, 16.95, 18.04)) > 0) label(fmtNum(lerp(184, 9999, ease(clamp((p - 16.95) / 0.8, 0, 1)))) + ' Anrufe', W / 2, 400, 68, al);
  if ((al = popA(p, 18.3, 19.55)) > 0) label('Funkmast: ' + fmtNum(lerp(20, 900, ease(clamp((p - 18.3) / 1.0, 0, 1)))) + ' °C', W / 2, 400, 58, al, '#e8312a');
  if ((al = popA(p, 20.28, 20.95)) > 0) label('KEIN NETZ', W / 2, 420, 92 * popS(p, 20.28), al, '#e8312a');
  if ((al = popA(p, 24.5, 26.08)) > 0) label('Neues Netz: 5 Gurr', W / 2, 400, 62 * popS(p, 24.5), al, ...WH);
  if ((al = popA(p, 30.04, 31.86)) > 0) label('Handy in der Hand: 100 €', W / 2, 380, 52 * popS(p, 30.04), al, '#e8312a');
  if ((al = popA(p, 31.0, 31.86)) > 0) label('+ 1 Punkt', W / 2, 490, 60 * popS(p, 31.0), al, ...WH);
  if ((al = popA(p, 32.98, 39.45)) > 0) label('Prüfungsfrage', W / 2, 400, 66, al, '#ffd33d', '#1a1a1a');
  if ((al = popA(p, 39.5, PE + 1)) > 0) { label('Morgen: Chaos-Level 2?', W / 2, 400, 56 * popS(p, 39.5), al, '#ff7a12'); label('👍 Like · 💬 Kommentar · ➕ Abo', W / 2, 506, 40, al, ...WH); }
  const opts = [[35.44, 'A', 'An der roten Ampel in der Hand'], [36.08, 'B', 'Im Stau, wenn es kurz ist'], [36.72, 'C', 'In der Halterung per Sprachsteuerung'], [37.44, 'D', 'Wenn Rüdiger anruft']];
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
  hemi.intensity = 1.25; sun.intensity = 2.1;
  updateVehicles(p, opt.icon || 0); updateRuedi(p); updateMast(p); updatePigeons(p, opt.pig || 0);
  // Klingelwellen am Handy
  const ringing = p > 5.0 && p < 7.0; phWave.visible = ringing; if (ringing) { rCar.updateMatrixWorld(true); phone.getWorldPosition(phWave.position); phWave.quaternion.copy(camera.quaternion); const ws = 0.42 + 0.16 * ((p * 3) % 1); phWave.scale.set(ws, ws, 1); phWave.material.opacity = 1 - ((p * 3) % 1) * 0.6; }
  const dist = cam.pos.distanceTo(cam.tgt); const half = clamp(dist * 0.75, 25, 420);
  const sc2 = sun.shadow.camera; sc2.left = -half; sc2.right = half; sc2.top = half; sc2.bottom = -half; sc2.near = 1; sc2.far = half * 4 + 200; sc2.updateProjectionMatrix();
  sun.target.position.copy(cam.tgt); sun.position.copy(cam.tgt).add((opt.sunB ? V(-0.75, 1, 0.35) : V(0.55, 1, -0.5)).normalize().multiplyScalar(half * 1.6 + 80));
  renderer.render(scene, camera);
  const age = (p - s[0]) / SPEED;
  if (opt.whip && age < 0.16) { const k = 1 - age / 0.16; ctx.filter = `blur(${(14 * k).toFixed(1)}px)`; const dx = 60 * k * k; ctx.drawImage(glc, -dx, 0, W + 2 * dx, H); ctx.filter = 'none'; }
  else ctx.drawImage(glc, 0, 0);
  if (p >= T.tot && p < T.tot + 0.22) { ctx.fillStyle = `rgba(255,236,190,${0.75 * (1 - (p - T.tot) / 0.22)})`; ctx.fillRect(0, 0, W, H); } // Durchbrennen
  if (!window.__vig) { const g = ctx.createRadialGradient(W / 2, H * 0.46, H * 0.32, W / 2, H * 0.5, H * 0.78); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,14,30,0.42)'); window.__vig = g; }
  ctx.fillStyle = window.__vig; ctx.fillRect(0, 0, W, H);
  brand(); drawLabels(p); drawCaption(p);
  return out.toDataURL('image/jpeg', 0.92);
};
window.DUR = DUR;
window.ready = Promise.resolve(true);
