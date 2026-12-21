// Rüdiger #6 – Nebelschlussleuchte bei Nieselregen (Sicht 300 m). Szene, Kamera, Einblendungen.
// Aufbau nach v4b. Zeiten = Wortzeiten der Plasa-Aufnahme (vo.mp3, ungekürzt) in P; abgespielt mit SPEED 1,06.
import * as THREE from 'three';
import { buildCityFns } from '../city.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const W = 1080, H = 1920, DUR = 36.3;
const glc = document.createElement('canvas'); glc.width = W; glc.height = H;
const renderer = new THREE.WebGLRenderer({ canvas: glc, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.12;
const out = document.createElement('canvas'); out.width = W; out.height = H; document.body.appendChild(out);
const ctx = out.getContext('2d');

await document.fonts.load('900 80px "FF Inter"'); await document.fonts.load('800 60px "FF Inter"');
const scene = new THREE.Scene();
const SKY = new THREE.Color('#8fc9ef'), GRAU = new THREE.Color('#8a96a3'), GLUT = new THREE.Color('#6a1414');
scene.background = GRAU.clone();
const FOG = new THREE.Fog('#9aa5b0', 200, 1100); scene.fog = FOG;
const camera = new THREE.PerspectiveCamera(38, W / H, 0.5, 3000);
const hemi = new THREE.HemisphereLight('#dfeeff', '#8a9a6a', 1.45); scene.add(hemi);
const sun = new THREE.DirectionalLight('#ffe7c4', 2.8);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.4; sun.shadow.radius = 3;
scene.add(sun); scene.add(sun.target);

const C = buildCityFns(THREE, scene);
const { S, R, ROADW, LANE, lam, rnd } = C;
C.buildGround(0, 0, 6000);
C.buildCity(0, 0, R, true);

// ---------- Platz im Norden der Hauptstraße (x 5..39): dort stehen die Nachbarn
{
  const ims = scene.children.filter(o => o.isInstancedMesh), hm = ims.find(o => o.material.map), rm = ims.find(o => o !== hm && o.count === hm.count && o.geometry.type === 'CylinderGeometry');
  const a = new THREE.Matrix4(), p = new THREE.Vector3(), z0 = new THREE.Matrix4().makeScale(0, 0, 0);
  for (let i = 0; i < hm.count; i++) { hm.getMatrixAt(i, a); p.setFromMatrixPosition(a); if (p.x > 5 && p.x < 39 && p.z < -5 && p.z > -15) { hm.setMatrixAt(i, z0); rm.setMatrixAt(i, z0); } }
  for (const im of ims) if (/Icosahedron|Cylinder/.test(im.geometry.type) && im !== rm) for (let i = 0; i < im.count; i++) { im.getMatrixAt(i, a); p.setFromMatrixPosition(a); if (p.x > 5 && p.x < 39 && p.z < -5 && p.z > -15) im.setMatrixAt(i, z0); }
}
// ---------- Zeiten (Welt-Zeit = P)
const T = { an: 9.9, rot: 12.0, brillen: 13.7, glut: 15.1, schrei: 17.0, santa: 18.9, landung: 20.45, stopp: 21.0, zettel: 22.72, sonne: 24.8 };
const LZ = LANE;
// ---------- Hilfen
const ease = t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
function canvasTex(w, h, fn) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); fn(g, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
const FF = '"FF Inter"';
function mesh(g, c, o = {}) { const m = new THREE.Mesh(g, typeof c === 'string' ? lam(c) : c); m.castShadow = o.cast !== false; m.receiveShadow = true; return m; }

// Rüdiger fährt mit 5 m/s nach +x und bleibt nach der Landung stehen
const X0 = -50, VR = 5;
const xr = p => { if (p <= T.stopp) return X0 + VR * p; const u = Math.min(1, (p - T.stopp) / 1.0); return X0 + VR * T.stopp + VR * (u - u * u / 2); };
// Hintermann: 9 m dahinter, bremst geblendet ab
const HSTOP = 15.6;
const xh = p => { if (p <= HSTOP) return xr(p) - 9; const u = Math.min(1, (p - HSTOP) / 1.2); return xr(HSTOP) - 9 + VR * 1.2 * (u - u * u / 2); };

// ---------- Fahrzeuge
const vehicles = [];
const carCols = ['#d9483b', '#2f6fd6', '#f2f2f2', '#2b2f36', '#e8c13a', '#3aa35b', '#8a8f98', '#c7c9cc', '#6a3fb0', '#e07a2f', '#1f9ab0'];
function dirOf(k) { return [[0, -1], [1, 0], [0, 1], [-1, 0]][k]; }
function rightOf(d) { return [-d[1], d[0]]; }
function add(v) { vehicles.push(v); return v; }
const col = () => carCols[Math.floor(rnd() * carCols.length)];
const ruedi = add({ type: 'ruedi', z: LZ, k: 1, kind: 'ruedi' });
const hinter = add({ type: 'hinter', z: LZ, k: 1, kind: 'hinter' });
for (const [x0, c] of [[20, '#d9483b'], [48, '#f2f2f2'], [95, '#2f6fd6'], [150, '#e8c13a'], [205, '#3aa35b'], [260, '#2b2f36']]) add({ z: -LZ, k: 3, color: c, kind: 'flow', x0 });
add({ type: 'taxi', z: -LZ, k: 3, color: '#efe2b8', kind: 'flow', x0: 120 });
for (let x = -S * 6 + 7; x < S * 6; x += 5.4) { const cx = Math.round(x / S) * S; if (Math.abs(x - cx) < ROADW / 2 + 3) continue; if (!(x > 52 && x < 64)) add({ x, z: 4.45, k: 1, color: col(), kind: 'static' }); if (!(x > 3 && x < 41)) add({ x: x + 1.7, z: -4.45, k: 3, color: col(), kind: 'static' }); }
function queuePos(cx, cz, k, i) { const d = dirOf(k), r = rightOf(d); const back = 7.6 + 2.1 + i * 5.7; return [cx - d[0] * back + r[0] * LANE, cz - d[1] * back + r[1] * LANE]; }
for (let i = -R; i <= R; i++) for (let j = -R; j <= R; j++) for (let k = 0; k < 4; k++) { if (j === 0 && (k === 1 || k === 3)) continue; for (let n = 0; n < 3; n++) { const [x, z] = queuePos(i * S, j * S, k, n); if (Math.abs(x - 44) < 9 && Math.abs(z) < 30) continue; if (rnd() < 0.4) add({ x, z, k, color: col(), kind: 'static' }); } }

const geo = {
  car: (() => { const b = new RoundedBoxGeometry(4.2, 0.9, 1.9, 3, 0.28); b.translate(0, 0.78, 0); const c = new RoundedBoxGeometry(2.4, 0.78, 1.72, 3, 0.22); c.translate(-0.25, 1.5, 0); return { b, c }; })(),
  ruedi: (() => { const b = new RoundedBoxGeometry(4.6, 0.95, 1.95, 3, 0.3); b.translate(0, 0.8, 0); const c = new RoundedBoxGeometry(3.1, 0.8, 1.76, 3, 0.2); c.translate(-0.55, 1.6, 0); return { b, c }; })(),
};
const wheel = new THREE.CylinderGeometry(0.38, 0.38, 0.3, 12); wheel.rotateX(Math.PI / 2);
const cars = vehicles.filter(v => v.type === undefined || v.type === 'taxi');
const NC = cars.length;
const iBody = new THREE.InstancedMesh(geo.car.b, new THREE.MeshPhongMaterial({ color: '#ffffff', shininess: 70, specular: '#666666' }), NC); iBody.castShadow = true; iBody.receiveShadow = true;
const iCab = new THREE.InstancedMesh(geo.car.c, new THREE.MeshPhongMaterial({ color: '#ffffff', shininess: 80, specular: '#556677' }), NC); iCab.castShadow = true;
const iWh = new THREE.InstancedMesh(wheel, lam('#222222'), NC * 4);
scene.add(iBody, iCab, iWh);
const tmpC = new THREE.Color();
cars.forEach((c, i) => { iBody.setColorAt(i, tmpC.set(c.color)); iCab.setColorAt(i, tmpC.set('#26303b').lerp(new THREE.Color(c.color), 0.12)); });
iBody.instanceColor.needsUpdate = true; iCab.instanceColor.needsUpdate = true;
const m4 = new THREE.Matrix4(), qq = new THREE.Quaternion(), ee = new THREE.Euler(), sc = new THREE.Vector3(), pv = new THREE.Vector3();
const iHead = new THREE.InstancedMesh(new THREE.BoxGeometry(0.08, 0.2, 0.42), new THREE.MeshBasicMaterial({ color: '#fff4d6' }), NC * 2);
const iTail = new THREE.InstancedMesh(new THREE.BoxGeometry(0.08, 0.18, 0.4), new THREE.MeshBasicMaterial({ color: '#b3171b' }), NC * 2);
scene.add(iHead, iTail);
{ // Straßenlaternen
  const pole = new THREE.CylinderGeometry(0.09, 0.12, 6.2, 8); pole.translate(0, 3.1, 0);
  const arm = new THREE.BoxGeometry(0.1, 0.1, 1.6); arm.translate(0, 6.1, 0.8);
  const lampG = new THREE.BoxGeometry(0.5, 0.18, 0.7); lampG.translate(0, 6.0, 1.5);
  const pos = []; for (let x = -S * 6 + 11; x < S * 6; x += 22) { const cx = Math.round(x / S) * S; if (Math.abs(x - cx) < 8) continue; for (const q of [[x, 5.6, -1], [x + 11, -5.6, 1]]) pos.push(q); }
  for (const [g, c] of [[pole, '#3a3f46'], [arm, '#3a3f46'], [lampG, '#dfe6ea']]) {
    const im = new THREE.InstancedMesh(g, lam(c), pos.length); im.castShadow = true;
    pos.forEach(([x, z, sgn], i) => { m4.compose(pv.set(x, 0.35, z), qq.setFromEuler(ee.set(0, sgn > 0 ? Math.PI : 0, 0)), sc.set(1, 1, 1)); im.setMatrixAt(i, m4); }); scene.add(im);
  }
}
const taxiSign = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.32, 0.5), new THREE.MeshBasicMaterial({ color: '#ffe066' })); scene.add(taxiSign);

// ---------- Rüdigers Kombi
const rCar = new THREE.Group(); scene.add(rCar);
{
  rCar.add(mesh(geo.ruedi.b, '#7d8f55'));
  const glass = mesh(geo.ruedi.c, new THREE.MeshLambertMaterial({ color: '#cfe8f5', transparent: true, opacity: 0.16 }), { cast: false }); rCar.add(glass);
  const roof = mesh(new THREE.BoxGeometry(3.1, 0.08, 1.75), '#6c7c48', { cast: false }); roof.position.set(-0.55, 2.0, 0); rCar.add(roof);
  const rack = mesh(new THREE.BoxGeometry(2.4, 0.08, 1.3), '#333333', { cast: false }); rack.position.set(-0.6, 2.12, 0); rCar.add(rack);
  for (const [x, z] of [[1.45, 0.98], [1.45, -0.98], [-1.45, 0.98], [-1.45, -0.98]]) { const w = mesh(wheel, '#222'); w.position.set(x, 0.38, z); rCar.add(w); }
  const lightF = new THREE.MeshBasicMaterial({ color: '#fff6d0' });
  for (const z of [0.65, -0.65]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.2, 0.4), lightF); l.position.set(2.31, 0.95, z); rCar.add(l); const r = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.2, 0.4), new THREE.MeshBasicMaterial({ color: '#8f1512' })); r.position.set(-2.31, 0.98, z); rCar.add(r); }
}
// Nebelschlussleuchte (links hinten, in der Stoßstange) + Leuchten
const nslMat = new THREE.MeshBasicMaterial({ color: '#3a0d0d' });
const nsl = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.16, 0.34), nslMat); nsl.position.set(-2.32, 0.55, -0.55); rCar.add(nsl);
const glowTex = canvasTex(128, 128, g => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.25, 'rgba(255,255,255,0.55)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: '#ff2a1c', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); glow.position.set(-2.5, 0.55, -0.55); rCar.add(glow);
const glow2 = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: '#ff6a40', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); glow2.position.set(-2.45, 0.55, -0.55); rCar.add(glow2);
const redL = new THREE.PointLight('#ff2010', 0, 30, 1); redL.position.set(-3.2, 0.9, -0.4); rCar.add(redL);
// Strahlen nach hinten (Lichtkegel im Regen)
const beam = new THREE.Mesh(new THREE.ConeGeometry(1, 1, 24, 1, true).translate(0, -0.5, 0).rotateZ(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#ff2a1c', transparent: true, opacity: 0.18, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
beam.position.set(-2.36, 0.55, -0.55); rCar.add(beam);

// ---------- Rüdiger (Figur)
function makeRuediger(full = true) {
  const g = new THREE.Group(); const skin = '#f0c29e';
  const torso = mesh(new RoundedBoxGeometry(0.58, 0.74, 0.68, 3, 0.2), '#4a77b8'); torso.position.set(0, 1.15, 0); g.add(torso);
  const vest = mesh(new RoundedBoxGeometry(0.62, 0.68, 0.72, 3, 0.2), '#ff7a12'); vest.position.copy(torso.position); vest.position.y += 0.02; g.add(vest);
  for (const dy of [-0.14, 0.12]) { const st = mesh(new THREE.BoxGeometry(0.62, 0.07, 0.72), '#f4f4f4', { cast: false }); st.position.copy(vest.position); st.position.y += dy; g.add(st); }
  const hy = 1.8;
  const head = mesh(new THREE.SphereGeometry(0.3, 18, 14), skin); head.scale.set(1, 1.08, 1); head.position.set(0.02, hy, 0); g.add(head);
  const hair = mesh(new THREE.TorusGeometry(0.27, 0.07, 8, 20), '#8a8a8a'); hair.rotation.x = Math.PI / 2; hair.position.set(-0.02, hy - 0.02, 0); g.add(hair);
  const nose = mesh(new THREE.SphereGeometry(0.075, 10, 8), '#e9a885'); nose.position.set(0.31, hy - 0.02, 0); g.add(nose);
  const must = mesh(new THREE.BoxGeometry(0.1, 0.08, 0.34), '#6e6e6e'); must.position.set(0.3, hy - 0.12, 0); g.add(must);
  for (const z of [0.11, -0.11]) { const e = mesh(new THREE.SphereGeometry(0.04, 8, 8), '#1a1a1a', { cast: false }); e.position.set(0.28, hy + 0.08, z); g.add(e); const br = mesh(new THREE.BoxGeometry(0.04, 0.035, 0.12), '#555', { cast: false }); br.position.set(0.29, hy + 0.15, z); br.rotation.x = z > 0 ? -0.25 : 0.25; g.add(br); }
  for (const z of [0.3, -0.3]) { const ear = mesh(new THREE.SphereGeometry(0.07, 8, 8), skin); ear.position.set(0, hy, z); g.add(ear); }
  return g;
}
function rod(a, b, r, mat) { const d = b.clone().sub(a); const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, d.length(), 4, 10), mat); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); m.castShadow = true; return m; }
const ruedSeat = makeRuediger(false); ruedSeat.scale.setScalar(0.9); ruedSeat.position.set(0.0, 0.0, -0.35); rCar.add(ruedSeat);
const SKIN = lam('#f0c29e'), SLEEVE = lam('#4a77b8');
{
  const dash = mesh(new RoundedBoxGeometry(0.42, 0.2, 1.62, 3, 0.07), '#2d3138'); dash.position.set(0.8, 1.27, 0); rCar.add(dash);
  const sw = mesh(new THREE.TorusGeometry(0.19, 0.028, 10, 28), '#15171b'); sw.rotation.y = Math.PI / 2; sw.position.set(0.5, 1.36, -0.35); rCar.add(sw);
  const hub = mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.04, 14).rotateZ(Math.PI / 2), '#2d3138'); hub.position.copy(sw.position); rCar.add(hub);
  const seat = mesh(new RoundedBoxGeometry(0.2, 0.75, 0.55, 3, 0.08), '#4a4e57'); seat.position.set(-0.42, 1.2, 0.4); rCar.add(seat);
  const seat2 = seat.clone(); seat2.position.z = -0.37; rCar.add(seat2);
  rCar.add(rod(V(0.05, 1.22, -0.06), V(0.28, 1.2, -0.08), 0.075, SLEEVE)); rCar.add(rod(V(0.28, 1.2, -0.08), V(0.46, 1.4, -0.2), 0.055, SKIN));
}
// Lichtschalter-Feld links vom Lenkrad (Symbol Nebelschlussleuchte)
function nslSymbol(g, w, h, on) {
  g.fillStyle = '#15171b'; g.fillRect(0, 0, w, h); rr(g, 14, 14, w - 28, h - 28, 30); g.fillStyle = on ? '#3a2a0a' : '#24272d'; g.fill(); g.lineWidth = 6; g.strokeStyle = '#4a4e57'; g.stroke();
  const c = on ? '#ffb21a' : '#8a8f98'; g.strokeStyle = c; g.fillStyle = c; g.lineWidth = 16; g.lineCap = 'round';
  g.beginPath(); g.moveTo(150, 70); g.lineTo(150, 186); g.stroke();
  g.beginPath(); g.moveTo(150, 70); g.bezierCurveTo(225, 70, 225, 186, 150, 186); g.stroke();
  for (const y of [86, 128, 170]) { g.beginPath(); g.moveTo(118, y); g.lineTo(52, y); g.stroke(); }
  g.lineWidth = 10; g.beginPath(); for (let i = 0; i <= 20; i++) { const y = 60 + i * 7, x = 86 + 8 * Math.sin(i * 0.9); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
}
const texOff = canvasTex(256, 256, (g, w, h) => nslSymbol(g, w, h, 0)), texOn = canvasTex(256, 256, (g, w, h) => nslSymbol(g, w, h, 1));
const knopfMat = new THREE.MeshBasicMaterial({ map: texOff });
const knopf = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.16, 0.16), [knopfMat, lam('#15171b'), lam('#15171b'), lam('#15171b'), lam('#15171b'), lam('#15171b')]);
knopf.rotation.y = Math.PI; knopf.position.set(0.6, 1.4, -0.76); rCar.add(knopf);
const panel = mesh(new RoundedBoxGeometry(0.06, 0.3, 0.3, 2, 0.03), '#2d3138'); panel.position.set(0.63, 1.4, -0.76); rCar.add(panel);
// Sonnenbrille (Level 2), linker Arm, Strafzettel
const BRM = new THREE.MeshPhongMaterial({ color: '#0c0d10', shininess: 140, specular: '#3a4350' });
function sonnenbrille(parent, x, y, s = 1) { const b = new THREE.Group(); for (const z of [0.12, -0.12]) { const l = mesh(new RoundedBoxGeometry(0.05, 0.14, 0.205, 3, 0.022), BRM, { cast: false }); l.position.set(0.325, 0, z); b.add(l); const t = mesh(new THREE.BoxGeometry(0.36, 0.03, 0.03), BRM, { cast: false }); t.position.set(0.15, 0.03, z * 2.2); b.add(t); } const br = mesh(new THREE.BoxGeometry(0.04, 0.035, 0.08), BRM, { cast: false }); br.position.set(0.33, 0.04, 0); b.add(br); const top = mesh(new THREE.BoxGeometry(0.045, 0.03, 0.47), BRM, { cast: false }); top.position.set(0.32, 0.07, 0); b.add(top); b.position.set(x, y, 0); b.scale.setScalar(s); parent.add(b); return b; }
const brille = sonnenbrille(ruedSeat, 0, 1.885);
const limb = (r, mat) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 12), mat); m.castShadow = true; rCar.add(m); return m; };
const upA = limb(0.075, SLEEVE), loA = limb(0.055, SKIN), elb = mesh(new THREE.SphereGeometry(0.074, 10, 8), SLEEVE); rCar.add(elb);
function setLimb(m, a, b) { const d = b.clone().sub(a), L = d.length(); m.position.copy(a).add(b).multiplyScalar(0.5); m.scale.set(1, L, 1); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.multiplyScalar(1 / L)); }
const faust = mesh(new THREE.SphereGeometry(0.085, 12, 10), SKIN); rCar.add(faust);
const zettel = new THREE.Group(); rCar.add(zettel);
{
  const lt = canvasTex(1024, 760, (g, w, h) => { g.fillStyle = '#fffdf6'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c9c2b0'; g.lineWidth = 14; g.strokeRect(7, 7, w - 14, h - 14); g.fillStyle = '#e8312a'; g.fillRect(0, 50, w, 170); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.font = `900 100px ${FF}`; g.fillText('STRAFZETTEL', w / 2, 142); g.fillStyle = '#1a1a1a'; g.font = `800 62px ${FF}`; g.fillText('Nebelschlussleuchte', w / 2, 300); g.fillText('unzulässig an', w / 2, 380); g.font = `900 240px ${FF}`; g.fillStyle = '#e8312a'; g.fillText('20 €', w / 2, 590); });
  const l = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.72, 0.97), [1, 0, 0, 0, 0, 0].map(q => new THREE.MeshLambertMaterial(q ? { map: lt, emissive: '#ffffff', emissiveMap: lt, emissiveIntensity: 0.45 } : { color: '#f3efe2' }))); l.castShadow = true; zettel.add(l); zettel.position.set(1.14, 1.62, 0.32); zettel.rotation.z = 0.3;
  const wi = mesh(new THREE.BoxGeometry(0.03, 0.03, 0.9), '#15171b'); wi.position.set(0.03, -0.35, 0.05); wi.rotation.x = 0.07; zettel.add(wi);
}
// Scheibenwischer (wischen im Regen)
const wischer = [0.45, -0.45].map(z => { const p = new THREE.Group(); p.position.set(0.98, 1.27, z); rCar.add(p); const a = mesh(new THREE.BoxGeometry(0.03, 0.03, 0.75), '#15171b', { cast: false }); a.position.z = 0.36; a.rotation.x = 0; p.add(a); return p; });

// ---------- Menschen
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
  if (o.schirm) { const s = new THREE.Group(); s.position.set(0.05, 1.0, -0.38); g.add(s); const st = mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.5, 6), '#2b2f36'); st.position.y = 0.75; s.add(st); const dach = mesh(new THREE.ConeGeometry(0.75, 0.35, 10, 1, true), new THREE.MeshLambertMaterial({ color: o.schirm, side: THREE.DoubleSide })); dach.position.y = 1.55; s.add(dach); g.userData.schirm = s; }
  scene.add(g); return g;
}
const PAL = ['#d9483b', '#2f6fd6', '#3aa35b', '#e8a13a', '#1f9ab0', '#c74f8a', '#4a4f5a', '#7d5bd0'], HUT = ['#e8312a', '#ffffff', '#2b8f80', '#ffcf1f', null, '#2f6fd6'];
// Nachbarn auf dem Platz (Blick zur Straße, +z)
const NBX = [13.5, 16.0, 18.4, 20.9, 23.4, 25.8];
const nachbarn = NBX.map((x, i) => { const g = makePerson({ coat: PAL[(i * 3) % 8], hat: HUT[(i * 5 + 1) % 6], hair: ['#5a3a22', '#2b2018', '#c99a4c', '#8a8a8a'][i % 4], schal: i % 2 ? HUT[(i + 2) % 4] : null, pants: ['#2f3542', '#4a3b30', '#25406b'][i % 3], schirm: i % 3 === 1 ? ['#e8312a', '#2f6fd6'][i % 2] : null }); g.position.set(x, 0.36, -7.4 - (i % 2) * 0.9); g.rotation.y = -Math.PI / 2 + (i - 2.5) * 0.08; g.userData.brille = sonnenbrille(g, -0.04, 1.9, 0.88); return g; });
// Hintermann (kleiner Wagen mit Fahrer)
const hCar = new THREE.Group(); scene.add(hCar); let hFahrer;
{
  hCar.add(mesh(geo.ruedi.b, new THREE.MeshPhongMaterial({ color: '#2f6fd6', shininess: 70 })));
  hCar.add(mesh(geo.ruedi.c, new THREE.MeshLambertMaterial({ color: '#cfe8f5', transparent: true, opacity: 0.16 }), { cast: false })); const ro = mesh(new THREE.BoxGeometry(3.1, 0.08, 1.75), '#2a5fbf', { cast: false }); ro.position.set(-0.55, 2.0, 0); hCar.add(ro);
  for (const [x, z] of [[1.45, 0.98], [1.45, -0.98], [-1.45, 0.98], [-1.45, -0.98]]) { const w = mesh(wheel, '#222'); w.position.set(x, 0.38, z); hCar.add(w); }
  for (const z of [0.65, -0.65]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.2, 0.4), new THREE.MeshBasicMaterial({ color: '#fff6d0' })); l.position.set(2.31, 0.95, z); hCar.add(l); }
  const dash = mesh(new RoundedBoxGeometry(0.42, 0.2, 1.62, 3, 0.07), '#2d3138'); dash.position.set(0.8, 1.27, 0); hCar.add(dash); const sw = mesh(new THREE.TorusGeometry(0.19, 0.028, 10, 28), '#15171b'); sw.rotation.y = Math.PI / 2; sw.position.set(0.5, 1.36, -0.38); hCar.add(sw);
  hFahrer = makePerson({ coat: '#3aa35b', hair: '#2b2018' }); scene.remove(hFahrer); hCar.add(hFahrer); hFahrer.position.set(0, -0.27, -0.4); hFahrer.userData.leg.forEach(l => l.visible = false);
  for (const z of [0.1, -0.1]) { const m = mesh(new THREE.SphereGeometry(0.062, 10, 8), '#ffffff', { cast: false }); m.position.set(0.205, 1.9, z); hFahrer.add(m); }
  const mu = mesh(new THREE.SphereGeometry(0.06, 10, 8), '#7a1f1f', { cast: false }); mu.position.set(0.215, 1.745, 0); mu.scale.set(0.5, 1, 1.3); hFahrer.add(mu);
}
// ---------- Weihnachtsmann mit Schlitten und vier Rentieren (Schlitten zeigt nach +x)
const schlitten = new THREE.Group(); scene.add(schlitten); const rentiere = []; let santa;
{
  const RD = new THREE.MeshPhongMaterial({ color: '#c81e1e', shininess: 70, specular: '#553333' }), GO = new THREE.MeshPhongMaterial({ color: '#e0a92a', shininess: 110, specular: '#fff1b0' });
  const kor = mesh(new RoundedBoxGeometry(2.4, 0.75, 1.5, 3, 0.18), RD); kor.position.set(0, 0.95, 0); schlitten.add(kor);
  const lehne = mesh(new RoundedBoxGeometry(0.4, 1.3, 1.5, 3, 0.18), RD); lehne.position.set(-1.05, 1.3, 0); schlitten.add(lehne);
  const bug = mesh(new THREE.TorusGeometry(0.42, 0.14, 10, 20, Math.PI), RD); bug.position.set(1.15, 1.05, 0); bug.scale.set(1, 1, 3.4); schlitten.add(bug);
  for (const z of [0.62, -0.62]) { const k = mesh(new THREE.BoxGeometry(2.9, 0.08, 0.1), GO); k.position.set(0, 0.25, z); schlitten.add(k); const c = mesh(new THREE.TorusGeometry(0.32, 0.045, 8, 16, Math.PI * 0.9), GO); c.position.set(1.45, 0.57, z); c.rotation.z = -Math.PI / 2; schlitten.add(c); for (const x of [-0.8, 0.7]) { const st = mesh(new THREE.BoxGeometry(0.07, 0.45, 0.07), GO); st.position.set(x, 0.48, z); schlitten.add(st); } }
  const zier = mesh(new THREE.BoxGeometry(2.42, 0.09, 1.52), GO, { cast: false }); zier.position.set(0, 1.25, 0); schlitten.add(zier);
  const sack = mesh(new THREE.SphereGeometry(0.55, 14, 12), '#7a5233'); sack.scale.set(1, 1.15, 1); sack.position.set(-0.55, 1.65, 0.35); schlitten.add(sack);
  santa = makePerson({ coat: '#c81e1e', pants: '#c81e1e', hat: '#c81e1e', skin: '#f2c4a2' }); scene.remove(santa); schlitten.add(santa); santa.position.set(0.05, 0.35, -0.25); santa.userData.leg.forEach(l => l.visible = false);
  const bart = mesh(new THREE.SphereGeometry(0.22, 14, 12), '#ffffff'); bart.scale.set(0.7, 1.1, 1.05); bart.position.set(0.16, 1.68, 0); santa.add(bart);
  const gurt = mesh(new THREE.BoxGeometry(0.48, 0.1, 0.62), '#1a1a1a', { cast: false }); gurt.position.y = 1.0; santa.add(gurt);
  function makeDeer() {
    const g = new THREE.Group(), F = lam('#8b5a2b'), F2 = lam('#e8d9c0'), A = lam('#d8c49a'); g.userData.leg = [];
    const b = mesh(new RoundedBoxGeometry(1.3, 0.5, 0.48, 3, 0.18), F); b.position.y = 1.05; g.add(b);
    const bauch = mesh(new RoundedBoxGeometry(0.9, 0.12, 0.42, 2, 0.05), F2, { cast: false }); bauch.position.y = 0.8; g.add(bauch);
    for (const x of [0.48, -0.48]) for (const z of [0.15, -0.15]) { const p = new THREE.Group(); p.position.set(x, 0.95, z); const l = mesh(new THREE.BoxGeometry(0.11, 0.8, 0.11), F); l.position.y = -0.4; p.add(l); const h = mesh(new THREE.BoxGeometry(0.13, 0.1, 0.13), '#2b2018'); h.position.y = -0.8; p.add(h); g.add(p); g.userData.leg.push(p); }
    const hals = mesh(new THREE.CapsuleGeometry(0.13, 0.45, 4, 10), F); hals.position.set(0.72, 1.45, 0); hals.rotation.z = -0.55; g.add(hals);
    const kopf = mesh(new RoundedBoxGeometry(0.48, 0.26, 0.26, 3, 0.1), F); kopf.position.set(0.98, 1.72, 0); kopf.rotation.z = -0.25; g.add(kopf);
    const nase = mesh(new THREE.SphereGeometry(0.07, 10, 8), '#2b2018'); nase.position.set(1.22, 1.66, 0); g.add(nase);
    for (const z of [0.09, -0.09]) { const e = mesh(new THREE.SphereGeometry(0.035, 8, 6), '#111', { cast: false }); e.position.set(1.02, 1.8, z); g.add(e); const o = mesh(new THREE.BoxGeometry(0.06, 0.16, 0.06), F); o.position.set(0.86, 1.86, z * 2.2); o.rotation.x = z > 0 ? -0.6 : 0.6; g.add(o); }
    for (const q of [1, -1]) { const s = rod(V(0.88, 1.84, 0.07 * q), V(0.8, 2.25, 0.3 * q), 0.03, A); g.add(s); g.add(rod(V(0.82, 2.08, 0.2 * q), V(1.02, 2.28, 0.28 * q), 0.025, A)); g.add(rod(V(0.8, 2.25, 0.3 * q), V(0.66, 2.42, 0.42 * q), 0.025, A)); }
    const sch = mesh(new THREE.SphereGeometry(0.1, 8, 6), F2); sch.position.set(-0.68, 1.15, 0); g.add(sch);
    const gurt = mesh(new THREE.BoxGeometry(0.12, 0.54, 0.52), '#c81e1e', { cast: false }); gurt.position.set(0.2, 1.05, 0); g.add(gurt);
    schlitten.add(g); return g;
  }
  for (const [x, z] of [[3.0, 0.5], [3.0, -0.5], [5.0, 0.5], [5.0, -0.5]]) { const d = makeDeer(); d.position.set(x, 0, z); rentiere.push(d); }
  for (const z of [0.5, -0.5]) schlitten.add(rod(V(1.4, 1.0, z * 0.9), V(5.2, 1.08, z), 0.025, GO));
}
// ---------- Regen, Pfützen-Spritzer, Regenbogen, Landungs-Wolken
const NR = 1400; const rain = new THREE.InstancedMesh(new THREE.BoxGeometry(0.018, 0.55, 0.018), new THREE.MeshBasicMaterial({ color: '#dfe9f3', transparent: true, opacity: 0.55, depthWrite: false }), NR); rain.frustumCulled = false; scene.add(rain);
const rainD = []; for (let i = 0; i < NR; i++) rainD.push([rnd(), rnd(), rnd()]);
const puffTex = canvasTex(128, 128, g => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,0.95)'); r.addColorStop(0.5, 'rgba(255,255,255,0.5)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
const wolken = []; for (let i = 0; i < 26; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, color: '#ffffff', transparent: true, depthWrite: false })); s.userData = { a: rnd() * 6.28, r: rnd(), v: rnd() }; scene.add(s); wolken.push(s); }
const funken = []; for (let i = 0; i < 30; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: '#ffe08a', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); s.userData = { r: rnd(), v: rnd(), q: rnd() }; scene.add(s); funken.push(s); }
const bogen = new THREE.Group(); scene.add(bogen);
['#ff3b30', '#ff9500', '#ffcc00', '#34c759', '#32ade6', '#5856d6'].forEach((c, i) => { const m = new THREE.Mesh(new THREE.TorusGeometry(210 - i * 7, 3.5, 6, 80, Math.PI), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.6, fog: false, depthWrite: false })); bogen.add(m); });
bogen.position.set(-260, -20, -40); bogen.rotation.y = Math.PI / 2 - 0.2;
// Wolkendecke (grau, verschwindet bei Sonne)
const decke = []; for (let i = 0; i < 40; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, color: '#7d8894', transparent: true, depthWrite: false, fog: false })); s.position.set(-200 + rnd() * 500, 70 + rnd() * 30, -200 + rnd() * 300); const z = 80 + rnd() * 70; s.scale.set(z, z * 0.45, 1); scene.add(s); decke.push(s); }

// ---------- Bewegung
function vState(v, t) {
  const d = dirOf(v.k); let x = v.x, z = v.z, s = 1;
  if (v.kind === 'ruedi') x = xr(t);
  else if (v.kind === 'hinter') x = xh(t);
  else if (v.kind === 'flow') { x = 280 - ((280 - v.x0 + 8 * t) % 560); }
  return { x, z, s, rot: Math.atan2(-d[1], d[0]), y: 0 };
}
const whOff = [[1.35, 0.38, 0.95], [1.35, 0.38, -0.95], [-1.35, 0.38, 0.95], [-1.35, 0.38, -0.95]];
const o1 = V(0, 0, 0);
function updateVehicles(t) {
  let ci = 0; taxiSign.visible = false;
  for (const v of vehicles) {
    const st = vState(v, t); ee.set(0, st.rot, 0); qq.setFromEuler(ee);
    if (v.type === 'ruedi') { rCar.position.set(st.x, 0, st.z); rCar.quaternion.copy(qq); continue; }
    if (v.type === 'hinter') { hCar.position.set(st.x, 0, st.z); hCar.quaternion.copy(qq); continue; }
    sc.set(st.s, st.s, st.s); m4.compose(pv.set(st.x, st.y, st.z), qq, sc); iBody.setMatrixAt(ci, m4); iCab.setMatrixAt(ci, m4);
    const put = (im, i, ox, oy, oz) => { o1.set(ox, oy, oz).multiplyScalar(st.s).applyQuaternion(qq); m4.compose(pv.set(st.x + o1.x, st.y + o1.y, st.z + o1.z), qq, sc); im.setMatrixAt(i, m4); };
    for (let w = 0; w < 4; w++) put(iWh, ci * 4 + w, ...whOff[w]);
    for (let j = 0; j < 2; j++) { const lz = j ? -0.62 : 0.62; put(iHead, ci * 2 + j, 2.1, 0.92, lz); put(iTail, ci * 2 + j, -2.1, 0.98, lz); }
    if (v.type === 'taxi') { o1.set(-0.2, 2.05, 0).applyQuaternion(qq); taxiSign.position.set(st.x + o1.x, st.y + o1.y, st.z + o1.z); taxiSign.quaternion.copy(qq); taxiSign.visible = true; }
    ci++;
  }
  for (const m of [iBody, iCab, iWh, iHead, iTail]) m.instanceMatrix.needsUpdate = true;
}
const NSL = t => t >= T.an ? 1 : 0;
// Stärke des Leuchtens: normal → Hintermann geblendet → Straße glüht → Höhepunkt → nach Landung wieder normal
const GL = t => { if (t < T.an) return 0; let k = 1; k += 2.5 * ease((t - 11.7) / 0.4); k += 9 * ease((t - T.glut) / 0.8); k += 8 * ease((t - T.schrei) / 0.3); k *= 1 - 0.86 * ease((t - 21.2) / 0.6); return k; };
const ROTWELT = t => ease((t - T.glut) / 0.8) * (1 - ease((t - 21.2) / 0.6)) + 0.25 * ease((t - 11.7) / 0.4) * (1 - ease((t - T.glut) / 0.8));
const regen = t => 1 - ease((t - T.sonne) / 0.5);
function updateRuedi(t) {
  const kuck = (a, b) => ease((t - a) / 0.22) * (1 - ease((t - b) / 0.22));
  ruedSeat.rotation.y = 0.35 * kuck(10.4, 11.5) - 0.5 * kuck(17.2, 18.6) + 0.7 * kuck(21.6, 22.6) - 0.45 * kuck(24.0, 25.2);
  brille.position.set(0, 1.885, 0); zettel.visible = t >= T.zettel - 0.15;
  const press = ease((t - 9.25) / 0.35) * (1 - ease((t - 10.25) / 0.3)), drueck = clamp((t - 9.6) / 0.12, 0, 1) * (1 - clamp((t - 9.95) / 0.1, 0, 1)), A = V(0.05, 1.22, -0.64);
  const hand = V(0.46, 1.42, -0.5).lerp(V(0.52 + 0.04 * drueck, 1.41, -0.76), press), el = V(0.26, 1.2, -0.62).lerp(V(0.22, 1.24, -0.78), press);
  setLimb(upA, A, el); setLimb(loA, el, hand); elb.position.copy(el); faust.position.copy(hand);
  knopfMat.map = NSL(t) ? texOn : texOff; knopf.position.x = 0.6 + 0.012 * drueck;
  const g = GL(t), fl = 1 + 0.06 * Math.sin(t * 37);
  nslMat.color.set(NSL(t) ? '#ff3020' : '#3a0d0d'); glow.visible = glow2.visible = beam.visible = NSL(t) > 0;
  glow.scale.setScalar(1.6 * Math.pow(g, 1.15) * fl); glow2.scale.setScalar(0.7 * g); glow.material.opacity = 0.95; glow2.material.opacity = 0.9;
  redL.intensity = Math.min(6 * g, 34); redL.distance = 18 + 9 * g;
  beam.scale.set(4 + 6 * g, 0.9 + 0.5 * g, 0.9 + 0.5 * g); beam.material.opacity = 0.1 + 0.025 * g * regen(t);
  wischer.forEach((w, i) => { w.rotation.x = (i ? 1 : 1) * (0.1 + 1.3 * Math.abs(Math.sin(t * 2.2))) * regen(t); });
}
function updateWelt(t, cam) {
  // Hintermann: blinzelt, dann Hände vor die Augen
  const bl = ease((t - 12.0) / 0.25);
  hFahrer.userData.arm.forEach((a, i) => { a.rotation.set(0, 0, lerp(0.15, 2.25, bl)); a.position.z = (i ? -1 : 1) * lerp(0.38, 0.12, bl); });
  hFahrer.rotation.y = 0.15 * Math.sin(t * 9) * bl;
  // Nachbarn: Sonnenbrillen auf
  nachbarn.forEach((g, i) => { const k = ease((t - T.brillen - i * 0.09) / 0.3), auf = ease((t - T.brillen - 0.25 - i * 0.09) / 0.25); g.userData.arm[0].rotation.set(0, 0, 2.3 * k * (1 - 0.7 * auf)); g.userData.brille.visible = auf > 0.02; g.userData.brille.scale.setScalar(0.88 * (0.4 + 0.6 * auf)); g.userData.brille.position.y = lerp(1.5, 1.9, auf); });
  // Schlitten: Anflug von hinten oben, Landung hinter Rüdiger, dann hinterher
  const xL = xr(T.landung) - 12, u = clamp((t - T.santa) / (T.landung - T.santa), 0, 1), k = 1 - Math.pow(1 - u, 2.2);
  schlitten.visible = t > T.santa - 0.05;
  if (t < T.landung) { schlitten.position.set(lerp(xL - 95, xL, k), lerp(62, 0.35, k), lerp(-6, LZ, k)); schlitten.rotation.set(0, 0, -0.38 * (1 - k) + 0.05); }
  else { const xs = Math.min(xr(t) - 12, xL + (xr(t) - xr(T.landung))); schlitten.position.set(xs, 0.35 + 0.08 * Math.max(0, 1 - (t - T.landung) / 0.3) * Math.sin((t - T.landung) * 30), LZ); schlitten.rotation.set(0, 0, 0); }
  const lauf = t < T.landung ? 1 : 1 - ease((t - T.stopp) / 0.8);
  rentiere.forEach((d, i) => { d.userData.leg.forEach((l, j) => l.rotation.z = lauf * 0.6 * Math.sin(t * 14 + i + (j < 2 ? 0 : Math.PI))); d.position.y = t < T.landung ? 0.15 * Math.sin(t * 7 + i) : 0; });
  santa.userData.arm[0].rotation.z = 2.4 + 0.35 * Math.sin(t * 9); santa.userData.arm[1].rotation.z = 0.9;
  for (const s of wolken) { const a = (t - T.landung + 0.05) / 1.1, uu = s.userData; s.visible = a > 0 && a < 1; if (!s.visible) continue; const r = 0.8 + a * 5 * (0.5 + uu.v); s.position.set(xL + Math.cos(uu.a) * r, 0.5 + a * 1.6 * uu.r, LZ + Math.sin(uu.a) * r * 0.7); const z = 1.4 + a * 3; s.scale.set(z, z, 1); s.material.opacity = 0.85 * (1 - a); }
  for (const s of funken) { const uu = s.userData, a = ((t - T.landung) * 1.4 + uu.q) % 1; s.visible = t > T.landung - 0.05 && t < T.landung + 1.2; s.position.set(schlitten.position.x - 1.5 - a * 4 * uu.v, 0.3 + 0.8 * Math.sin(a * Math.PI) * uu.r, LZ + (uu.r - 0.5) * 1.6); const z = 0.35 * (1 - a); s.scale.set(z, z, 1); }
  // Regen um die Kamera
  const rg = regen(t); rain.visible = rg > 0.02; rain.material.opacity = 0.55 * rg;
  if (rain.visible) { const c = cam.pos; for (let i = 0; i < NR; i++) { const d = rainD[i]; const x = c.x + (d[0] - 0.5) * 50, z = c.z + (d[1] - 0.5) * 50, y = ((d[2] * 30 - t * 14) % 30 + 30) % 30 + Math.max(0, c.y - 18); m4.compose(pv.set(x, y, z), qq.set(0, 0, 0.05, 1).normalize(), sc.set(1, 1, 1)); rain.setMatrixAt(i, m4); } rain.instanceMatrix.needsUpdate = true; }
  const so = ease((t - T.sonne) / 0.6); bogen.visible = so > 0.01; bogen.children.forEach(m => m.material.opacity = 0.55 * so);
  for (const s of decke) { s.visible = so < 0.99; s.material.opacity = 0.9 * (1 - so); }
}

// ---------- Kamera
const SPEED = 1.06, PE = DUR * SPEED;
const near = (a, b, fov, opt) => (u, p) => { const x = xr(p); return { pos: V(x, 0, LZ).add(a.clone().lerp(b, 0.05 * u)), tgt: V(x, 0, LZ).add(b), fov, ...opt }; };
const nearH = (a, b, fov) => (u, p) => { const x = xh(p); return { pos: V(x, 0, LZ).add(a), tgt: V(x, 0, LZ).add(b), fov }; };
const mix = (a, b, u) => a.clone().lerp(b, ease(u));
const fix = (a0, a1, b0, b1, fov) => u => ({ pos: mix(a0, a1, u), tgt: mix(b0, b1, u), fov });
const XS = xr(30); // Endposition
function sleighPos(t) { const xL = xr(T.landung) - 12, u = clamp((t - T.santa) / (T.landung - T.santa), 0, 1), k = 1 - Math.pow(1 - u, 2.2); return V(lerp(xL - 95, xL, k), lerp(62, 0.35, k), lerp(-6, LZ, k)); }
const shots = [
  [0, 1.3, near(V(8.6, 2.4, -3.6), V(0.2, 1.45, 0), 40), {}],
  [1.3, 2.84, near(V(3.9, 2.0, -2.3), V(0.0, 1.55, -0.3), 34), {}],
  [2.84, 4.12, (u, p) => ({ pos: V(xr(p), 33 - 4 * ease(u), LZ + 0.01), tgt: V(xr(p), 0, LZ), fov: 42 }), { whip: 1 }],
  [4.12, 5.08, near(V(9.5, 0.75, 0.4), V(0, 1.0, 0), 36), {}],
  [5.08, 6.7, (u, p) => ({ pos: V(xr(p) - 6, lerp(7, 11, ease(u)), LZ + 1.5), tgt: V(xr(p) + 120, 2, LZ), fov: 44 }), {}],
  [6.7, 8.1, near(V(3.0, 1.9, -1.9), V(0.05, 1.56, -0.3), 34), {}],
  [8.1, 9.86, near(V(0.08, 1.62, -0.42), V(0.6, 1.4, -0.76), 46), {}],
  [9.86, 11.7, near(V(-6.6, 1.25, -2.4), V(-2.3, 0.75, -0.4), 36), {}],
  [11.7, 12.6, nearH(V(-0.55, 1.95, -0.15), V(20, 1.2, 0.2), 56), {}],
  [12.6, 13.26, nearH(V(3.1, 1.9, -1.5), V(0.05, 1.62, -0.4), 34), {}],
  [13.26, 15.0, fix(V(18.6, 1.95, -3.4), V(18.6, 1.95, -3.7), V(18.4, 1.75, -7.4), V(18.4, 1.75, -7.4), 42), { sunB: 1 }],
  [15.0, 16.95, (u, p) => ({ pos: V(xr(p) - 22 + 6 * ease(u), lerp(4, 40, ease(u)), LZ + lerp(14, 30, ease(u))), tgt: V(xr(p) + 8, 0, LZ - 6), fov: 50 }), {}],
  [16.95, 18.75, near(V(5.8, 2.1, -4.2), V(-0.6, 1.35, 0.0), 42), {}],
  [18.75, 20.1, (u, p) => ({ pos: V(xr(T.landung) - 8, 1.6, LZ - 6.5), tgt: sleighPos(Math.max(p, T.santa + 0.25)).add(V(1.5, 0.8, 0)), fov: 34 }), { whip: 1 }],
  [20.1, 21.4, fix(V(xr(T.landung) - 2, 1.2, LZ - 9.5), V(xr(T.landung) - 2.5, 1.25, LZ - 9.2), V(xr(T.landung) - 10, 1.4, LZ), V(xr(T.landung) - 9.5, 1.4, LZ), 50), {}],
  [21.4, 22.7, near(V(3.1, 1.86, -1.6), V(0.1, 1.52, -0.33), 33), {}],
  [22.7, 23.8, near(V(3.75, 2.28, 1.7), V(1.1, 1.32, 0.4), 34), {}],
  [23.8, 24.75, (u, p) => ({ pos: V(xr(p) + 6, 1.3, LZ + 0.3), tgt: V(xr(p) + 70, 16, LZ + 2), fov: 56 }), { sunB: 1 }],
  [24.75, 25.85, fix(V(XS + 24, 4.5, LZ + 0.8), V(XS + 22, 4.8, LZ + 0.8), V(XS - 8, 5, LZ - 1), V(XS - 8, 6, LZ - 1), 50), { sunB: 1 }],
  [25.85, 32.45, u => ({ pos: V(lerp(XS - 30, XS - 27, u), lerp(14, 13, u), LZ - 1.0), tgt: V(XS - 4, -1.6, LZ - 5), fov: 54 }), { whip: 1 }],
  [32.45, PE + 1, u => ({ pos: V(lerp(XS + 22, XS + 20, u), lerp(13, 12, u), LZ + 1.5), tgt: V(XS - 9, -1.6, LZ - 6), fov: 52 }), { sunB: 1 }],
];
function shotAt(p) { for (const s of shots) if (p >= s[0] && p < s[1]) return s; return shots[shots.length - 1]; }

// Untertitel [p0, p1, Text, Hervorhebungen]
const QUIZ = 25.85;
const caps = [
  [0.0, 1.3, 'DAS IST RÜDIGER.', ['RÜDIGER.']],
  [1.45, 2.84, 'SCHEISS RÜDIGER.', ['SCHEISS']],
  [2.86, 4.1, 'CHAOS-LEVEL 2.', ['CHAOS-LEVEL']],
  [4.14, 5.08, 'ES NIESELT.', ['NIESELT.']],
  [5.1, 6.68, 'SICHT: 300 METER.', ['300']],
  [6.8, 8.1, 'UND SCHEISS RÜDIGER KNIPST', ['SCHEISS']],
  [8.1, 10.3, 'SEINE SCHEISS NEBELSCHLUSSLEUCHTE AN.', ['NEBELSCHLUSSLEUCHTE']],
  [10.36, 11.66, 'MERKT DOCH KEINER.', ['KEINER.']],
  [11.72, 13.24, 'DER HINTERMANN SIEHT NUR ROT.', ['ROT.']],
  [13.26, 14.94, 'DIE NACHBARN HOLEN SONNENBRILLEN.', ['SONNENBRILLEN.']],
  [15.02, 16.92, 'DIE GANZE STRASSE GLÜHT!', ['GLÜHT!']],
  [16.98, 18.74, 'WEGEN SCHEISS RÜDIGER!', ['SCHEISS']],
  [18.84, 19.95, 'DER WEIHNACHTSMANN', ['WEIHNACHTSMANN']],
  [19.95, 21.38, 'HÄLT IHN FÜR EINE LANDEBAHN!', ['LANDEBAHN!']],
  [21.46, 22.66, 'UND SCHEISS RÜDIGER?', ['SCHEISS']],
  [22.7, 23.78, '20 EURO.', ['20']],
  [23.82, 24.74, 'UND DER REGEN?', ['REGEN?']],
  [24.78, 25.8, 'SCHON VORBEI.', ['VORBEI.']],
  [25.88, 27.0, 'PRÜFUNGSFRAGE:', []],
  [27.08, 29.6, 'WANN DARFST DU DIE NEBELSCHLUSSLEUCHTE EINSCHALTEN?', ['NEBELSCHLUSSLEUCHTE', 'EINSCHALTEN?']],
  [29.7, 32.45, 'A, B, C ODER D?', []],
  [32.5, PE + 1, 'JEDER LIKE, JEDER KOMMENTAR UND JEDES ABO MACHT RÜDIGER MORGEN NOCH CRAZIER.', ['LIKE,', 'KOMMENTAR', 'ABO', 'CRAZIER.']],
];
const FONT = '"FF Inter"';
function wrapWords(words, maxW, size) { ctx.font = `900 ${size}px ${FONT}`; const lines = []; let cur = []; for (const w of words) { const test = [...cur, w].join(' '); if (ctx.measureText(test).width > maxW && cur.length) { lines.push(cur); cur = [w]; } else cur.push(w); } if (cur.length) lines.push(cur); return lines; }
function drawCaption(p) {
  const c = caps.find(c => p >= c[0] && p < c[1]); if (!c) return;
  const age = (p - c[0]) / SPEED; const pop = age < 0.1 ? 0.82 + age / 0.1 * 0.18 : 1;
  const quiz = p >= QUIZ;
  const words = c[2].split(' '); let base = quiz ? (c[2].length > 45 ? 60 : 76) : 90; ctx.font = `900 ${base}px ${FONT}`; base *= Math.min(1, (W - 150) / Math.max(...words.map(w => ctx.measureText(w).width))); const size = base * pop; const lines = wrapWords(words, W - 160, size / pop);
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
  cx = clamp(cx, tw / 2 + pw + 30, W - tw / 2 - pw - 30);
  roundRect(cx - tw / 2 - pw, cy - size / 2 - ph, tw + 2 * pw, size + 2 * ph, size * 0.35);
  ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 5; ctx.fillStyle = bg; ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.fillStyle = fg; ctx.fillText(text, cx - tw / 2, cy + size * 0.04); ctx.restore();
}
function popA(p, p0, p1) { if (p < p0 || p > p1) return 0; return Math.min(1, (p - p0) / 0.18, (p1 - p) / 0.18); }
function popS(p, p0) { const a = (p - p0) / SPEED; if (a < 0) return 0; if (a > 0.3) return 1; const k = a / 0.3; return 1 + Math.sin(k * Math.PI) * 0.12 * (1 - k) + (k < 0.4 ? (k / 0.4 - 1) * 0.2 : 0); }
function project(v) { const q = v.clone().project(camera); return [(q.x + 1) / 2 * W, (1 - q.y) / 2 * H]; }
function brand() {
  ctx.save(); ctx.font = `900 30px ${FONT}`; ctx.textBaseline = 'middle';
  const a = 'FAKTENFABRIK', b = 'RÜDIGER #6'; const wa = ctx.measureText(a).width, wb = ctx.measureText(b).width;
  const x = W / 2 - (wa + wb + 70) / 2, y = 205;
  roundRect(x - 18, y - 26, wa + 36, 52, 14); ctx.fillStyle = 'rgba(20,23,31,0.82)'; ctx.fill(); ctx.fillStyle = '#ffd33d'; ctx.fillText(a, x, y + 1);
  roundRect(x + wa + 52 - 18, y - 26, wb + 36, 52, 14); ctx.fillStyle = '#ff7a12'; ctx.fill(); ctx.fillStyle = '#ffffff'; ctx.fillText(b, x + wa + 52, y + 1);
  ctx.restore();
}
function sichtLeiste(p, al, meter, farbe) { // Sichtweite als Balken
  ctx.save(); ctx.globalAlpha = al; const x0 = 140, y0 = 330, w = 800; roundRect(x0, y0, w, 150, 24); ctx.fillStyle = 'rgba(255,253,246,0.96)'; ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 14; ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.font = `900 40px ${FONT}`; ctx.textBaseline = 'middle'; ctx.fillStyle = '#1a1a1a'; ctx.fillText('Sichtweite', x0 + 30, y0 + 42); ctx.textAlign = 'right'; ctx.fillStyle = farbe; ctx.fillText(meter, x0 + w - 30, y0 + 42); ctx.textAlign = 'left';
  const k = ease((p - 5.2) / 0.9); roundRect(x0 + 30, y0 + 86, w - 60, 36, 18); ctx.fillStyle = '#e3ddd0'; ctx.fill(); roundRect(x0 + 30, y0 + 86, Math.max(36, (w - 60) * k), 36, 18); ctx.fillStyle = farbe; ctx.fill(); ctx.restore();
}
function drawLabels(p) {
  let al; const WH = ['#ffffff', '#1a1a1a'], RD = '#e8312a';
  if ((al = popA(p, 2.86, 4.1)) > 0) label('CHAOS-LEVEL 2', W / 2, 560, 108 * popS(p, 2.86), al, '#ff7a12');
  if (p >= 4.1) label('CHAOS-LEVEL 2', 210, 290, 34, Math.min(1, (p - 4.1) / 0.3), '#ff7a12');
  if ((al = popA(p, 0.4, 1.3)) > 0) { const [x, y] = project(V(xr(p), 3.1, LZ)); label('Rüdiger', clamp(x, 220, W - 220), clamp(y, 330, 1200), 58 * popS(p, 0.4), al); }
  if ((al = popA(p, 4.3, 5.08)) > 0) label('Nieselregen', W / 2, 420, 64 * popS(p, 4.3), al, '#2f6fd6');
  if ((al = popA(p, 5.2, 6.68)) > 0) sichtLeiste(p, al, '300 m', '#2b8f80');
  if ((al = popA(p, 9.88, 10.3)) > 0) label('KLICK.', W / 2, 440, 96 * popS(p, 9.88), al, '#ffcf1f', '#1a1a1a');
  if ((al = popA(p, 10.4, 11.68)) > 0) label('„Merkt doch keiner.“', W / 2, 400, 56 * popS(p, 10.4), al, ...WH);
  if ((al = popA(p, 12.66, 13.24)) > 0) label('„AAAH! MEINE AUGEN!“', W / 2, 420, 60 * popS(p, 12.66), al, ...WH);
  if ((al = popA(p, 14.1, 14.96)) > 0) label('Lichtschutzfaktor 50', W / 2, 420, 58 * popS(p, 14.1), al, '#ffcf1f', '#1a1a1a');
  if ((al = popA(p, 15.8, 16.92)) > 0) label('Rotlicht-Warnung fürs ganze Viertel', W / 2, 400, 46 * popS(p, 15.8), al, RD);
  if ((al = popA(p, 17.4, 18.74)) > 0) label('„Ist doch Nieselregen!“', W / 2, 400, 56 * popS(p, 17.4), al, ...WH);
  if ((al = popA(p, 20.5, 21.38)) > 0) label('„Ho ho ho! Landebahn frei!“', W / 2, 400, 52 * popS(p, 20.5), al, ...WH);
  if ((al = popA(p, 24.9, 25.8)) > 0) sichtLeiste(p + 99, al, '10 km', '#2b8f80');
  if ((al = popA(p, 26.9, 32.45)) > 0) label('Prüfungsfrage', W / 2, 400, 66, al, '#ffd33d', '#1a1a1a');
  if ((al = popA(p, 32.5, PE + 1)) > 0) { label('Morgen: Chaos-Level 3?', W / 2, 400, 56 * popS(p, 32.5), al, '#ff7a12'); label('👍 Like · 💬 Kommentar · ➕ Abo', W / 2, 506, 40, al, ...WH); }
  const opts = [[29.76, 'A', 'Bei starkem Regen'], [30.4, 'B', 'Bei Nebel mit Sicht unter 50 m'], [31.04, 'C', 'Nachts außerorts'], [31.84, 'D', 'Wenn Rüdiger Lust hat']];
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
const cA = new THREE.Color(), cB = new THREE.Color();
window.renderFrame = function (t) {
  const p = t * SPEED;
  const s = shotAt(p); const u = clamp((p - s[0]) / (Math.min(s[1], PE) - s[0]), 0, 1); const cam = s[2](u, p); const opt = s[3] || {};
  camera.position.copy(cam.pos); camera.fov = cam.fov || 38; camera.near = 0.08; camera.far = 3000; camera.updateProjectionMatrix(); camera.lookAt(cam.tgt); camera.updateMatrixWorld();
  const so = ease((p - T.sonne) / 0.6), rw = ROTWELT(p);
  hemi.intensity = lerp(1.1, 1.35, so); sun.intensity = lerp(0.9, 2.1, so);
  cA.copy(GRAU).lerp(SKY, so).lerp(GLUT, rw * 0.85); scene.background.copy(cA);
  cB.set('#9aa5b0').lerp(new THREE.Color('#a9d6f2'), so).lerp(new THREE.Color('#8a1c18'), rw * 0.8); FOG.color.copy(cB); FOG.near = lerp(200, 380, so); FOG.far = lerp(1100, 1300, so);
  hemi.color.set('#dfeeff').lerp(new THREE.Color('#ff5040'), rw * 0.75); hemi.groundColor.set('#8a9a6a').lerp(new THREE.Color('#ff2a1c'), rw * 0.6); sun.color.set('#ffe7c4').lerp(new THREE.Color('#ff6a50'), rw * 0.6);
  updateVehicles(p); updateRuedi(p); updateWelt(p, cam);
  const dist = cam.pos.distanceTo(cam.tgt); const half = clamp(dist * 0.75, 25, 420);
  const sc2 = sun.shadow.camera; sc2.left = -half; sc2.right = half; sc2.top = half; sc2.bottom = -half; sc2.near = 1; sc2.far = half * 4 + 200; sc2.updateProjectionMatrix();
  sun.target.position.copy(cam.tgt); sun.position.copy(cam.tgt).add((opt.sunB ? V(-0.75, 1, 0.35) : V(0.55, 1, -0.5)).normalize().multiplyScalar(half * 1.6 + 80));
  renderer.render(scene, camera);
  const age = (p - s[0]) / SPEED;
  if (opt.whip && age < 0.16) { const k = 1 - age / 0.16; ctx.filter = `blur(${(14 * k).toFixed(1)}px)`; const dx = 60 * k * k; ctx.drawImage(glc, -dx, 0, W + 2 * dx, H); ctx.filter = 'none'; }
  else ctx.drawImage(glc, 0, 0);
  if (rw > 0.3) { ctx.fillStyle = `rgba(255,30,20,${(0.16 * (rw - 0.3)).toFixed(3)})`; ctx.fillRect(0, 0, W, H); }
  if (!window.__vig) { const g = ctx.createRadialGradient(W / 2, H * 0.46, H * 0.32, W / 2, H * 0.5, H * 0.78); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,14,30,0.42)'); window.__vig = g; }
  ctx.fillStyle = window.__vig; ctx.fillRect(0, 0, W, H);
  brand(); drawLabels(p); drawCaption(p);
  return out.toDataURL('image/jpeg', 0.92);
};
window.DUR = DUR;
window.ready = Promise.resolve(true);
