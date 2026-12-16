// Rüdiger #1 – Warnblinker in zweiter Reihe. Szene, Kamera, Einblendungen.
// Fassung v4b (gesendet 16.12.2026 20:00). Zeiten = Wortzeiten der Plasa-Aufnahme (vo.mp3, ungekürzt) in P; abgespielt mit SPEED 1,06.
import * as THREE from 'three';
import { buildCityFns } from '../city.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const W = 1080, H = 1920, DUR = 43.3;
const glc = document.createElement('canvas'); glc.width = W; glc.height = H;
const renderer = new THREE.WebGLRenderer({ canvas: glc, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.12;
const out = document.createElement('canvas'); out.width = W; out.height = H; document.body.appendChild(out);
const ctx = out.getContext('2d');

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
const earth = new THREE.Mesh(new THREE.SphereGeometry(30000, 96, 64), new THREE.MeshLambertMaterial({ color: '#3d6b3a' })); earth.position.set(0, -30000 - 0.5, 0); earth.visible = false; scene.add(earth);
const atmo = new THREE.Mesh(new THREE.SphereGeometry(30700, 96, 64), new THREE.MeshBasicMaterial({ color: '#6fb6ff', transparent: true, opacity: 0.22, side: THREE.BackSide, depthWrite: false })); atmo.position.copy(earth.position); atmo.visible = false; scene.add(atmo);
C.buildCity(0, 0, R, true);

// ---------- Zeitplan (Sekunden, aus den Wortzeiten)
const T = {
  rued1: 0.08, scheiss: 2.24, chaos: 4.16, rued2: 6.08, broetchen: 7.44, kein: 8.72, also: 9.76, zweite: 10.48, und: 11.52, warn: 13.6, merkt: 14.88, hinter: 16.24, bus: 17.04, busBlink: 17.76,
  dahinter: 19.0, laster: 19.15, lasterBlink: 19.35, strasse: 19.02, dann: 20.72, stadt: 21.36,
  vierzig: 22.08, alle: 23.6, wegen: 24.72, raum: 26.72, deutschland: 29.6, und2: 30.56, kommt: 31.92, broetchen2: 33.44, knoell: 34.4, sechzig: 35.84,
  pruef: 37.28, wann: 38.64, A: 41.2, B: 41.92, Cc: 42.64, D: 43.44, jeder: 44.56, taxi: 19.3, taxiBlink: 19.5,
};

// ---------- Fahrzeuge
const BX = 30, LZ = LANE; // Rüdiger hält bei x=30 auf der Fahrspur z=+2.3 (Richtung +x)
const vehicles = [];
const carCols = ['#d9483b', '#2f6fd6', '#f2f2f2', '#2b2f36', '#e8c13a', '#3aa35b', '#8a8f98', '#c7c9cc', '#6a3fb0', '#e07a2f', '#1f9ab0'];
function dirOf(k) { return [[0, -1], [1, 0], [0, 1], [-1, 0]][k]; }
function rightOf(d) { return [-d[1], d[0]]; }
// Typen: Länge, Höhe
const TYP = { car: { L: 4.2 }, bus: { L: 11 }, truck: { L: 9 }, taxi: { L: 4.2 }, ruedi: { L: 4.6 } };
function add(v) { v.L = TYP[v.type || 'car'].L; vehicles.push(v); return v; }

// Rüdigers Kombi
const ruedi = add({ type: 'ruedi', x: BX, z: LZ, k: 1, color: '#7d8f55', kind: 'drive', blink: T.warn });
// Bus, Laster, Taxi hinter ihm
let rear = BX - ruedi.L / 2 - 1.4;
const bus = add({ type: 'bus', x: rear - 5.5, z: LZ, k: 1, color: '#f2c230', kind: 'arrive', tArr: T.bus, blink: T.busBlink }); rear -= 11 + 1.4;
const truck = add({ type: 'truck', x: rear - 4.5, z: LZ, k: 1, color: '#e8e8e8', kind: 'arrive', tArr: T.laster, blink: T.lasterBlink }); rear -= 9 + 1.4;
const taxi = add({ type: 'taxi', x: rear - 2.1, z: LZ, k: 1, color: '#efe2b8', kind: 'arrive', tArr: T.taxi, blink: T.taxiBlink }); rear -= 4.2 + 1.4;
// die ganze Straße: Schlange nach hinten (Richtung -x)
for (let n = 0; n < 60; n++) {
  const x = rear - 2.1 - n * 5.7;
  const t0 = T.strasse + 0.15 + n * 0.028;
  add({ x, z: LZ, k: 1, color: carCols[Math.floor(rnd() * carCols.length)], kind: 'pop', t0, blink: t0 + 0.2 });
}
// geparkte Autos an beiden Bordsteinen der Hauptstraße (blinken nicht)
for (let x = -S * 6 + 7; x < S * 6; x += 5.4) {
  const cx = Math.round(x / S) * S; if (Math.abs(x - cx) < ROADW / 2 + 3) continue;
  add({ x: Math.abs(x - 29.2) < 0.01 ? 29.6 : x, z: 4.45, k: 1, color: carCols[Math.floor(rnd() * carCols.length)], kind: 'static', parked: true });
  add({ x: x + 1.7, z: -4.45, k: 3, color: carCols[Math.floor(rnd() * carCols.length)], kind: 'static', parked: true });
}
// die ganze Stadt: Schlangen an allen Kreuzungen (außer auf der Hauptstraße)
function queuePos(cx, cz, k, i) { const d = dirOf(k), r = rightOf(d); const back = 7.6 + 2.1 + i * 5.7; return [cx - d[0] * back + r[0] * LANE, cz - d[1] * back + r[1] * LANE]; }
for (let i = -R; i <= R; i++) for (let j = -R; j <= R; j++) {
  const ring = Math.max(Math.abs(i), Math.abs(j));
  for (let k = 0; k < 4; k++) {
    if (j === 0 && (k === 1 || k === 3)) continue;
    for (let n = 0; n < 5; n++) {
      const [x, z] = queuePos(i * S, j * S, k, n);
      const t0 = T.dann + 0.3 + ring * 0.42 + n * 0.08 + rnd() * 0.3;
      add({ x, z, k, color: carCols[Math.floor(rnd() * carCols.length)], kind: 'pop', t0, blink: t0 + 0.15 });
    }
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
// Ticket an der Scheibe
const ticket = mesh(new THREE.BoxGeometry(0.03, 0.42, 0.3), new THREE.MeshBasicMaterial({ color: '#ffffff' }), { cast: false });
ticket.position.set(0.82, 1.55, 0.35); ticket.rotation.z = 0.55; rCar.add(ticket);
const ticketStripe = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.08, 0.3), new THREE.MeshBasicMaterial({ color: '#e8312a' }));
ticketStripe.position.set(0.83, 1.66, 0.35); ticketStripe.rotation.z = 0.55; rCar.add(ticketStripe);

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

// Warnblinker: je Fahrzeug 4 Leuchten + ein Leuchtschein
const blinkMat = new THREE.MeshBasicMaterial({ color: '#ffae1a' });
const iBl = new THREE.InstancedMesh(new THREE.BoxGeometry(0.36, 0.24, 0.42), blinkMat, vehicles.length * 4); scene.add(iBl);
const glowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,190,60,1)'); r.addColorStop(0.35, 'rgba(255,150,20,0.55)'); r.addColorStop(1, 'rgba(255,120,0,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const glowMat = new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
const glowG = new THREE.PlaneGeometry(1, 1); glowG.rotateX(-Math.PI / 2);
const iGlow = new THREE.InstancedMesh(glowG, glowMat, vehicles.length); scene.add(iGlow);

// ---------- Bäckerei
const bakery = new THREE.Group(); scene.add(bakery);
{
  const c = document.createElement('canvas'); c.width = 1024; c.height = 256; const g = c.getContext('2d');
  g.fillStyle = '#5b3a24'; g.fillRect(0, 0, 1024, 256); g.fillStyle = '#ffe2a8'; g.font = '900 150px "FF Inter"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BÄCKEREI', 512, 136);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(7, 1.75), new THREE.MeshBasicMaterial({ map: tex })); sign.position.set(BX, 4.9, 6.12); sign.rotation.y = Math.PI; bakery.add(sign);
  const shop = mesh(new THREE.BoxGeometry(9.5, 3.8, 0.3), '#f6ead2'); shop.position.set(BX, 2.25, 6.25); bakery.add(shop);
  const win = mesh(new THREE.BoxGeometry(5.2, 2.0, 0.08), '#bfe0ef', { cast: false }); win.position.set(BX + 1.6, 2.2, 6.06); bakery.add(win);
  const door = mesh(new THREE.BoxGeometry(1.4, 2.6, 0.08), '#6b4a30', { cast: false }); door.position.set(BX - 2.6, 1.65, 6.06); bakery.add(door);
  // Markise rot-weiß
  for (let i = 0; i < 9; i++) { const s = mesh(new THREE.BoxGeometry(1.06, 0.08, 1.6), i % 2 ? '#ffffff' : '#d63a2f'); s.position.set(BX - 4.24 + i * 1.06, 3.55, 5.4); s.rotation.x = -0.32; bakery.add(s); }
}
const DOOR = new THREE.Vector3(BX - 2.6, 0.35, 6.0);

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
const ruedFig = makeRuediger(true); scene.add(ruedFig);
const ruedSeat = makeRuediger(false); ruedSeat.scale.setScalar(0.9); ruedSeat.position.set(0.15, 0.0, -0.35); rCar.add(ruedSeat);
const broetchen = mesh(new THREE.SphereGeometry(0.16, 12, 10), '#c98a3c'); broetchen.scale.set(1.4, 0.8, 1); ruedFig.add(broetchen); broetchen.position.set(0.25, 1.05, 0.48);

// ---------- Raumstation
const iss = new THREE.Group(); scene.add(iss);
{
  const truss = mesh(new THREE.BoxGeometry(0.6, 0.6, 22), '#c8c8c8'); iss.add(truss);
  for (const x of [-2.2, 0, 2.2]) { const m = mesh(new THREE.CylinderGeometry(1.0, 1.0, 3.6, 16), '#e6e6e6'); m.rotation.z = Math.PI / 2; m.position.set(x, -1.2, 0); iss.add(m); }
  const panelMat = new THREE.MeshLambertMaterial({ color: '#c79a2e', emissive: '#3a2a08' });
  for (const z of [-10, -7, 7, 10]) for (const s of [1, -1]) { const p = mesh(new THREE.BoxGeometry(9, 0.08, 2.4), panelMat); p.position.set(s * 5.2, 0, z); iss.add(p); }
  const rad = mesh(new THREE.BoxGeometry(3, 0.06, 5), '#ffffff'); rad.position.set(0, -2.6, 3); iss.add(rad);
}
iss.visible = false;
const stars = (() => { const n = 900, p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const a = rnd() * Math.PI * 2, b = rnd() * 0.9 + 0.05, r = 5000; p[i * 3] = Math.cos(a) * Math.cos(b) * r; p[i * 3 + 1] = Math.sin(b) * r * 0.6 + 2000; p[i * 3 + 2] = Math.sin(a) * Math.cos(b) * r; } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); return new THREE.Points(g, new THREE.PointsMaterial({ color: '#ffffff', size: 2.2, sizeAttenuation: false, fog: false })); })();
scene.add(stars); stars.visible = false;

// ---------- Bewegung
const ease = t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const T_STOP = 11.3;
function vState(v, t) {
  const d = dirOf(v.k); let x = v.x, z = v.z, s = 1;
  if (v.kind === 'drive') { const u = Math.max(0, T_STOP - t); const back = u <= 1.5 ? 3 * u * u : 6.75 + 9 * (u - 1.5); x = v.x - d[0] * back; z = v.z - d[1] * back; }
  else if (v.kind === 'arrive') { const u = Math.max(0, (v.tArr - t) / 1.3); const back = 26 * u * u; x = v.x - d[0] * back; z = v.z - d[1] * back; s = t < v.tArr - 1.3 ? 0 : 1; }
  else if (v.kind === 'pop') { const u = clamp((t - v.t0) / 0.45, 0, 1); const back = (1 - ease(u)) * 9; x = v.x - d[0] * back; z = v.z - d[1] * back; s = t < v.t0 ? 0 : Math.min(1, u * 3); }
  return { x, z, s, rot: Math.atan2(-d[1], d[0]) };
}
function blinkOn(v, t) { if (v.blink === undefined || t < v.blink) return false; return ((t - v.blink) * 1.45) % 1 < 0.5; }
const whOff = [[1.35, 0.38, 0.95], [1.35, 0.38, -0.95], [-1.35, 0.38, 0.95], [-1.35, 0.38, -0.95]];
let glowScale = 3.2;
function updateVehicles(t) {
  let ci = 0;
  vehicles.forEach((v, vi) => {
    const st = vState(v, t); ee.set(0, st.rot, 0); qq.setFromEuler(ee);
    const sp = specials[v.type];
    if (sp) { sp.position.set(st.x, 0, st.z); sp.quaternion.copy(qq); sp.visible = st.s > 0; }
    else {
      sc.set(st.s, st.s, st.s); m4.compose(pv.set(st.x, 0, st.z), qq, sc); iBody.setMatrixAt(ci, m4); iCab.setMatrixAt(ci, m4);
      for (let w = 0; w < 4; w++) { const o = V(...whOff[w]).multiplyScalar(st.s).applyQuaternion(qq); m4.compose(pv.set(st.x + o.x, o.y, st.z + o.z), qq, sc); iWh.setMatrixAt(ci * 4 + w, m4); }
      [[2.1, 0.62], [2.1, -0.62]].forEach(([lx, lz], j) => { const o = V(lx * st.s, 0.92 * st.s, lz * st.s).applyQuaternion(qq); m4.compose(pv.set(st.x + o.x, o.y, st.z + o.z), qq, sc); iHead.setMatrixAt(ci * 2 + j, m4); const o2 = V(-lx * st.s, 0.98 * st.s, lz * st.s).applyQuaternion(qq); m4.compose(pv.set(st.x + o2.x, o2.y, st.z + o2.z), qq, sc); iTail.setMatrixAt(ci * 2 + j, m4); });
      if (v.type === 'taxi') { taxiSign.position.set(st.x - 0.2 * Math.cos(st.rot), 2.05, st.z); taxiSign.quaternion.copy(qq); taxiSign.visible = st.s > 0; }
      ci++;
    }
    const on = st.s > 0 && blinkOn(v, t);
    const hl = v.L / 2 + 0.02, hh = v.type === 'bus' || v.type === 'truck' ? 1.0 : 0.82, hw = v.type === 'bus' || v.type === 'truck' ? 1.05 : 0.78;
    [[hl, hw], [hl, -hw], [-hl, hw], [-hl, -hw]].forEach(([lx, lz], j) => {
      const o = V(lx, hh, lz).applyQuaternion(qq); const s = on ? 1 : 0;
      m4.compose(pv.set(st.x + o.x, o.y, st.z + o.z), qq, sc.set(s, s, s)); iBl.setMatrixAt(vi * 4 + j, m4);
    });
    const gs = on ? glowScale * (v.type === 'bus' || v.type === 'truck' ? 1.6 : 1) : 0;
    m4.compose(pv.set(st.x, 2.6, st.z), new THREE.Quaternion(), sc.set(gs, gs, gs)); iGlow.setMatrixAt(vi, m4);
  });
  for (const m of [iBody, iCab, iWh, iBl, iGlow, iHead, iTail]) m.instanceMatrix.needsUpdate = true;
}

// Rüdiger zu Fuß: steigt bei ~7,6 s aus und geht in die Bäckerei; kommt bei ~28,9 s mit Brötchen raus
// Weg zwischen Auto und Bäckerei: hinter dem Kombi vorbei, durch die Lücke zwischen zwei Parkern, dann zur Tür
const PATH = [V(27.5, 0.35, 3.0), V(26.65, 0.35, 3.3), V(26.65, 0.35, 5.5), DOOR.clone()];
const PLEN = (() => { const L = [0]; for (let i = 1; i < PATH.length; i++) L.push(L[i - 1] + PATH[i].distanceTo(PATH[i - 1])); return L; })();
function along(u, rev) {
  const d = (rev ? 1 - u : u) * PLEN[PLEN.length - 1]; let i = 1; while (i < PLEN.length - 1 && d > PLEN[i]) i++;
  const k = (d - PLEN[i - 1]) / (PLEN[i] - PLEN[i - 1]); const a = PATH[i - 1], b = PATH[i]; const p = a.clone().lerp(b, k);
  const dir = rev ? a.clone().sub(b) : b.clone().sub(a); return { p, rot: Math.atan2(-dir.z, dir.x) };
}
function figState(t) {
  if (t >= 14.9 && t < 16.8) { const u = clamp((t - 14.9) / 1.7, 0, 1); const a = along(u, false); return { p: a.p, rot: a.rot, walk: t, show: u < 0.99, bread: false }; }
  if (t >= 30.5 && t < 37.2) { const u = clamp((t - 31.9) / 2.0, 0, 1); const a = along(u, true); const walking = u > 0 && u < 1; return { p: a.p, rot: walking ? a.rot : -Math.PI / 2 + 0.25, walk: walking ? t : null, show: true, bread: true }; }
  return { show: false };
}

// ================= v4: neue Stimme (Christian Plasa, 1,06x), schnelle Schnitte, neue Winkel =================
const SPEED = 1.06; // Stimme beschleunigt; alle Zeiten unten in Original-Wortzeit P
// P (Wortzeit) -> Weltzeit der alten Animation (Fahrzeuge, Figur, Ticket)
const MAP = [[0, 0.08], [1.49, 2.24], [2.86, 4.16], [4.0, 6.08], [5.04, 7.44], [6.08, 8.72], [7.28, 9.76], [7.91, 10.48], [9.02, 11.52], [10.92, 13.6], [11.98, 14.88], [13.34, 16.24], [14.24, 17.76], [15.42, 19.02], [17.01, 20.72], [18.08, 22.08], [19.6, 23.6], [20.55, 24.72], [22.24, 26.72], [23.6, 28.4], [25.66, 30.56], [26.84, 31.92], [27.72, 32.96], [28.88, 34.4], [30.12, 35.84], [31.35, 37.28], [32.45, 38.64], [34.72, 41.2], [35.36, 41.92], [36.0, 42.64], [36.72, 43.44], [38.72, 44.56], [46.0, 52.0]];
function remap(p) { if (p <= MAP[0][0]) return MAP[0][1]; for (let i = 1; i < MAP.length; i++) { const [a0, b0] = MAP[i - 1], [a1, b1] = MAP[i]; if (p <= a1) return b0 + (p - a0) / (a1 - a0) * (b1 - b0); } return MAP[MAP.length - 1][1]; }
const PE = DUR * SPEED;
const fig = tw => figState(tw);
const RC = () => V(BX, 0, LZ);
// Kamera-Einstellungen [p0, p1, fn(u, tw), opts]  opts: whip (Einstieg mit Unschärfe), glow
const shots = [
  [0, 1.42, (u, tw) => { const s = vState(ruedi, tw); return { pos: V(s.x + 8.8, 2.4, -1.4), tgt: V(s.x + 0.2, 1.5, s.z), fov: 40 }; }, {}],
  [1.42, 2.8, (u, tw) => { const s = vState(ruedi, tw); return { pos: V(s.x + 4.2, 2.2, -0.6), tgt: V(s.x - 0.2, 1.55, s.z - 0.3), fov: 34 }; }, {}],
  [2.8, 4.0, (u, tw) => { const s = vState(ruedi, tw); return { pos: V(s.x + 1, 30 - 4 * ease(u), s.z + 0.01), tgt: V(s.x + 1, 0, s.z), fov: 42 }; }, { whip: 1 }],
  [4.0, 6.0, (u, tw) => { const s = vState(ruedi, tw); return { pos: V(s.x - 0.5, 2.6, s.z - 9.5), tgt: V(s.x - 0.5, 1.2, s.z), fov: 40 }; }, {}],
  [6.0, 7.2, u => ({ pos: V(-14, 24, -1).lerp(V(-6, 21, -1), ease(u)), tgt: V(45, 0, 1.5), fov: 40 }), { whip: 1 }],
  [7.2, 9.0, u => ({ pos: V(38.5, 0.75, 1.2).lerp(V(37.2, 0.8, 1.6), ease(u)), tgt: V(30, 1.2, 2.3), fov: 36 }), {}],
  [9.0, 10.9, u => ({ pos: V(32.6, 1.75, -2.4).lerp(V(32.2, 1.72, -2.0), ease(u)), tgt: V(30.2, 1.5, 1.95), fov: 34 }), {}],
  [10.9, 11.98, u => ({ pos: V(21.5, 2.6, -1.8).lerp(V(22.3, 2.4, -1.4), ease(u)), tgt: V(28.5, 1.0, 2.3), fov: 36 }), {}],
  [11.98, 13.3, u => ({ pos: V(35.5, 6.8, -2.2).lerp(V(35, 6.4, -1.8), ease(u)), tgt: V(28.2, 1.0, 5.0), fov: 42 }), {}],
  [13.3, 15.42, u => ({ pos: V(38.5, 2.6, -3.6).lerp(V(37.5, 2.8, -3.2), ease(u)), tgt: V(23, 1.4, 2.6), fov: 38 }), {}],
  [15.42, 17.0, u => ({ pos: V(52, 18, -1).lerp(V(62, 44, 0), ease(u)), tgt: V(-40, 0, 2).lerp(V(-90, 0, 2), ease(u)), fov: 40 }), { whip: 1 }],
  [17.0, 20.5, u => ({ pos: V(120, 230, 190).lerp(V(175, 430, 330), ease(u)), tgt: V(0, 0, 0), fov: 38 }), { whip: 1, glow: 9 }],
  [20.5, 22.2, u => ({ pos: V(36.5, 1.2, -0.6).lerp(V(34.2, 1.4, 0.3), ease(u)), tgt: V(30, 1.3, 2.3), fov: 34 }), {}],
  [22.2, 25.6, u => ({ pos: V(1400, 1700, 2600).lerp(V(1250, 1550, 2350), ease(u)), tgt: V(-600, 250, -1100), fov: 40, space: true }), { whip: 1 }],
  [25.6, 27.7, u => ({ pos: V(37.5, 3.0, -3.0).lerp(V(36.6, 2.9, -2.7), ease(u)), tgt: V(29.2, 1.7, 4.2), fov: 42 }), {}],
  [27.7, 28.85, (u, tw) => { const f = fig(tw); const p = f.show ? f.p : V(26.65, 0.35, 4.5); return { pos: p.clone().add(V(3.4, 2.2, 1.5)), tgt: p.clone().add(V(0, 1.4, 0)), fov: 36 }; }, {}],
  [28.85, 31.3, u => ({ pos: V(34.6, 2.4, 1.2).lerp(V(33.8, 2.2, 1.6), ease(u)), tgt: V(30.8, 1.5, 2.6), fov: 32 }), {}],
  [31.3, PE + 1, u => ({ pos: V(52, 64, -46).lerp(V(48, 58, -40), ease(u)), tgt: V(14, 0, 4), fov: 38 }), { whip: 1, glow: 6 }],
];
function shotAt(p) { for (const s of shots) if (p >= s[0] && p < s[1]) return s; return shots[shots.length - 1]; }

// Untertitel [p0, p1, Text, Hervorhebungen]
const caps = [
  [0.0, 1.42, 'DAS IST RÜDIGER.', ['RÜDIGER.']],
  [1.42, 2.8, 'SCHEISS RÜDIGER.', ['SCHEISS']],
  [2.8, 4.0, 'CHAOS-LEVEL 1.', ['CHAOS-LEVEL']],
  [4.0, 5.0, 'RÜDIGER WILL NUR KURZ', ['KURZ']],
  [5.0, 6.0, 'BRÖTCHEN HOLEN.', []],
  [6.0, 7.2, 'KEIN PARKPLATZ.', ['KEIN']],
  [7.2, 7.85, 'ALSO?', []],
  [7.85, 9.0, 'ZWEITE REIHE.', ['ZWEITE']],
  [9.0, 10.4, 'UND SCHEISS RÜDIGER', ['SCHEISS']],
  [10.4, 11.9, 'MACHT SEINEN SCHEISS WARNBLINKER AN.', ['WARNBLINKER']],
  [11.98, 13.25, 'MERKT DOCH KEINER.', ['KEINER.']],
  [13.3, 14.2, 'DER BUS DAHINTER?', ['BUS']],
  [14.2, 15.35, 'BLINKT JETZT AUCH.', ['BLINKT']],
  [15.42, 17.0, 'DIE GANZE STRASSE BLINKT.', ['STRASSE']],
  [17.0, 18.05, 'DIE GANZE STADT!', ['STADT!']],
  [18.05, 19.55, '40.000 AUTOS.', ['40.000']],
  [19.55, 20.5, 'ALLE BLINKEN.', ['ALLE']],
  [20.5, 22.2, 'WEGEN SCHEISS RÜDIGER!', ['SCHEISS']],
  [22.2, 23.58, 'DIE RAUMSTATION MELDET:', []],
  [23.58, 25.6, 'SELTSAMES SIGNAL AUS DEUTSCHLAND.', ['SIGNAL']],
  [25.62, 26.8, 'UND SCHEISS RÜDIGER?', ['SCHEISS']],
  [26.8, 27.7, 'KOMMT RAUS.', []],
  [27.7, 28.85, 'MIT EINEM BRÖTCHEN.', []],
  [28.85, 30.1, 'UND EINEM KNÖLLCHEN:', ['KNÖLLCHEN:']],
  [30.1, 31.3, '60 EURO.', ['60']],
  [31.3, 32.4, 'PRÜFUNGSFRAGE:', []],
  [32.4, 34.7, 'WANN DARFST DU DEN WARNBLINKER EINSCHALTEN?', ['WARNBLINKER']],
  [34.7, 37.3, 'A, B, C ODER D?', []],
  [37.3, 38.7, 'AB IN DIE KOMMENTARE.', ['KOMMENTARE.']],
  [38.7, PE + 1, 'JEDER LIKE, JEDER KOMMENTAR UND JEDES ABO MACHT RÜDIGER MORGEN NOCH CRAZIER.', ['LIKE,', 'KOMMENTAR', 'ABO', 'CRAZIER.']],
];
const FONT = '"FF Inter"';
function wrapWords(words, maxW, size) { ctx.font = `900 ${size}px ${FONT}`; const lines = []; let cur = []; for (const w of words) { const test = [...cur, w].join(' '); if (ctx.measureText(test).width > maxW && cur.length) { lines.push(cur); cur = [w]; } else cur.push(w); } if (cur.length) lines.push(cur); return lines; }
function drawCaption(p) {
  const c = caps.find(c => p >= c[0] && p < c[1]); if (!c) return;
  const age = (p - c[0]) / SPEED; const pop = age < 0.1 ? 0.82 + age / 0.1 * 0.18 : 1;
  const quiz = p >= 31.3;
  const size = (quiz ? (c[2].length > 45 ? 60 : 76) : 90) * pop; const words = c[2].split(' '); const lines = wrapWords(words, W - 160, size);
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
  const a = 'FAKTENFABRIK', b = 'RÜDIGER #1'; const wa = ctx.measureText(a).width, wb = ctx.measureText(b).width;
  const x = W / 2 - (wa + wb + 70) / 2, y = 205;
  roundRect(x - 18, y - 26, wa + 36, 52, 14); ctx.fillStyle = 'rgba(20,23,31,0.82)'; ctx.fill(); ctx.fillStyle = '#ffd33d'; ctx.fillText(a, x, y + 1);
  roundRect(x + wa + 52 - 18, y - 26, wb + 36, 52, 14); ctx.fillStyle = '#ff7a12'; ctx.fill(); ctx.fillStyle = '#ffffff'; ctx.fillText(b, x + wa + 52, y + 1);
  ctx.restore();
}
function drawLabels(p, tw) {
  let al;
  if ((al = popA(p, 2.86, 4.0)) > 0) label('CHAOS-LEVEL 1', W / 2, 560, 108 * popS(p, 2.86), al, '#ff7a12');
  if (p >= 4.0) label('CHAOS-LEVEL 1', 210, 290, 34, Math.min(1, (p - 4.0) / 0.3), '#ff7a12');
  if ((al = popA(p, 0.4, 1.42)) > 0) { const s = vState(ruedi, tw); const [x, y] = project(V(s.x, 3.3, s.z)); label('Rüdiger', x, y, 58 * popS(p, 0.4), al); }
  if ((al = popA(p, 5.0, 6.0)) > 0) label('„Nur ganz kurz“', W / 2, 400, 54 * popS(p, 5.0), al, '#ffffff', '#1a1a1a');
  if ((al = popA(p, 6.1, 7.2)) > 0) label('Freie Parkplätze: 0', W / 2, 400, 56 * popS(p, 6.1), al, '#ffffff', '#1a1a1a');
  if ((al = popA(p, 11.0, 11.98)) > 0) label('Warnblinker: AN', W / 2, 400, 60 * popS(p, 11.0), al);
  if ((al = popA(p, 11.98, 13.3)) > 0) { const f = fig(tw); const q = f.show ? f.p.clone().add(V(0, 2.75, 0)) : DOOR.clone().add(V(0, 2.9, 0)); const [x0, y] = project(q); const x = clamp(x0, 320, W - 320); label('„Merkt doch keiner.“', x, y - 30, 50 * popS(p, 11.98), al, '#ffffff', '#1a1a1a'); }
  if ((al = popA(p, 14.24, 15.42)) > 0) label('Bus: blinkt', W / 2, 400, 56 * popS(p, 14.24), al);
  if ((al = popA(p, 15.6, 17.0)) > 0) { const u = clamp((p - 15.6) / 1.2, 0, 1); label(fmtNum(64 * ease(u)) + ' Autos', W / 2, 400, 60, al); }
  if ((al = popA(p, 18.08, 20.5)) > 0) { const u = clamp((p - 18.08) / 1.2, 0, 1); label(fmtNum(40000 * ease(u)) + ' Autos', W / 2, 400, 66, al); }
  if ((al = popA(p, 23.6, 25.6)) > 0) label('ISS: Signal aus Deutschland?', W / 2, 400, 52 * popS(p, 23.6), al, '#ffffff', '#1a1a1a');
  if ((al = popA(p, 28.95, 31.3)) > 0) label('Halten in 2. Reihe: 55 €', W / 2, 380, 50 * popS(p, 28.95), al, '#ffffff', '#1a1a1a');
  if ((al = popA(p, 29.5, 31.3)) > 0) label('Warnblinker-Missbrauch: 5 €', W / 2, 482, 50 * popS(p, 29.5), al, '#ffffff', '#1a1a1a');
  if ((al = popA(p, 30.12, 31.3)) > 0) label('= 60 €', W / 2, 590, 74 * popS(p, 30.12), al, '#e8312a');
  if ((al = popA(p, 31.35, 38.7)) > 0) label('Prüfungsfrage', W / 2, 400, 66, al, '#ffd33d', '#1a1a1a');
  if ((al = popA(p, 38.72, PE + 1)) > 0) { label('Morgen: Chaos-Level 2?', W / 2, 360, 56 * popS(p, 38.72), al, '#ff7a12'); label('👍 Like · 💬 Kommentar · ➕ Abo', W / 2, 466, 40, al, '#ffffff', '#1a1a1a'); }
  const opts = [[34.72, 'A', 'Beim Halten in zweiter Reihe'], [35.36, 'B', 'Wenn ich nur kurz weg bin'], [36.0, 'C', 'Am Stauende'], [36.72, 'D', 'Immer, wenn Rüdiger blinkt']];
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
  const p = t * SPEED, tw = remap(p);
  const s = shotAt(p); const u = (p - s[0]) / (s[1] - s[0]); const cam = s[2](u, tw); const opt = s[3] || {};
  camera.position.copy(cam.pos); camera.fov = cam.fov || 38; camera.near = cam.space ? 0.5 : 0.1; camera.far = cam.space ? 80000 : 3000; camera.updateProjectionMatrix(); camera.lookAt(cam.tgt);
  const space = !!cam.space;
  scene.background = space ? SPACE : SKY; scene.fog = space ? null : FOG; stars.visible = space; iss.visible = space; earth.visible = atmo.visible = space; groundMesh.visible = !space;
  hemi.intensity = space ? 0.55 : 1.25; sun.intensity = space ? 1.1 : 2.1;
  glowScale = space ? 70 : (opt.glow || (cam.pos.y > 15 ? 5 : 3.2));
  if (space) { const fwd = cam.tgt.clone().sub(cam.pos).normalize(); const right = new THREE.Vector3().crossVectors(fwd, V(0, 1, 0)).normalize(); const up = new THREE.Vector3().crossVectors(right, fwd); iss.position.copy(cam.pos).add(fwd.multiplyScalar(70)).add(right.multiplyScalar(-6 + u * 4)).add(up.multiplyScalar(6)); iss.lookAt(cam.pos); iss.rotateY(0.9 + u * 0.15); iss.rotateX(0.35); }
  updateVehicles(tw);
  ruedSeat.visible = tw < 14.9;
  const fs = fig(tw); ruedFig.visible = !!fs.show;
  if (fs.show) { ruedFig.position.copy(fs.p); ruedFig.rotation.y = fs.rot; const sw = fs.walk != null ? Math.sin(fs.walk * 11) * 0.5 : 0; ruedFig.children.filter(o => o.name === 'leg').forEach((l, i) => l.rotation.z = i ? sw : -sw); ruedFig.children.filter(o => o.name === 'arm').forEach((a, i) => a.rotation.z = i ? -sw * 0.8 : sw * 0.8); broetchen.visible = fs.bread; ruedFig.position.y = 0.35 + (fs.walk != null ? Math.abs(Math.sin(fs.walk * 11)) * 0.05 : 0); }
  ticket.visible = ticketStripe.visible = tw >= 30.2;
  const dist = cam.pos.distanceTo(cam.tgt); const half = clamp(dist * 0.75, 25, space ? 900 : 420);
  const sc2 = sun.shadow.camera; sc2.left = -half; sc2.right = half; sc2.top = half; sc2.bottom = -half; sc2.near = 1; sc2.far = half * 4 + 200; sc2.updateProjectionMatrix();
  const st = space ? V(0, 0, 0) : cam.tgt; sun.target.position.copy(st); sun.position.copy(st).add(V(-0.55, 1, 0.4).normalize().multiplyScalar(half * 1.6 + 80));
  renderer.render(scene, camera);
  // Whip-Einstieg: die neue Einstellung kommt unscharf und mit Schub an und wird in ~0,15 s scharf
  const age = (p - s[0]) / SPEED;
  if (opt.whip && age < 0.16) { const k = 1 - age / 0.16; ctx.filter = `blur(${(14 * k).toFixed(1)}px)`; const dx = 60 * k * k; ctx.drawImage(glc, -dx, 0, W + 2 * dx, H); ctx.filter = 'none'; }
  else ctx.drawImage(glc, 0, 0);
  if (!window.__vig) { const g = ctx.createRadialGradient(W / 2, H * 0.46, H * 0.32, W / 2, H * 0.5, H * 0.78); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,14,30,0.42)'); window.__vig = g; }
  ctx.fillStyle = window.__vig; ctx.fillRect(0, 0, W, H);
  brand(); drawLabels(p, tw); drawCaption(p);
  return out.toDataURL('image/jpeg', 0.92);
};
window.DUR = DUR;
window.ready = (async () => { await document.fonts.load(`900 80px ${FONT}`); await document.fonts.load(`800 60px ${FONT}`); return true; })();
