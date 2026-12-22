// VORLAGE v5 (22.12.2026) – Folge 7 (Behindertenparkplatz) mit den neuen Figuren aus ../figuren.js.
// Für eine neue Folge diesen Ordner kopieren und anpassen: ZEITEN, FIGUREN, ORTE, BEWEGUNG, MIMIK, EINSTELLUNGEN, UNTERTITEL, SCHILDER, QUIZ.
// Zeiten = Wortzeiten der Plasa-Aufnahme (vo.mp3, ungekürzt) in P; abgespielt mit SPEED 1,06 (Videozeit = P / 1,06).
import * as THREE from 'three';
import { buildCityFns } from '../city.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import * as FIG from '../figuren.js';

const W = 1080, H = 1920, DUR = 35.9;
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
const SKY = new THREE.Color('#8fc9ef');
scene.background = SKY.clone();
scene.fog = new THREE.Fog('#a9d6f2', 380, 1300);
FIG.umgebung(renderer, scene);                       // Spiegelungen für Lack, Metall, Brille (Pflicht für die neuen Figuren)
const camera = new THREE.PerspectiveCamera(38, W / H, 0.5, 3000);
const hemi = new THREE.HemisphereLight('#dfeeff', '#8a9a6a', 1.45); scene.add(hemi);
const sun = new THREE.DirectionalLight('#ffe7c4', 2.8);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.4; sun.shadow.radius = 3;
scene.add(sun); scene.add(sun.target);

const C = buildCityFns(THREE, scene);
const { S, R, ROADW, LANE, lam, rnd } = C;
C.buildGround(0, 0, 6000);
C.buildCity(0, 0, R, true);

// ---------- Bühne: Parkbucht bei x=22 am Südrand der Hauptstraße, Häuserblock im Süden wird zum Weihnachtsmarkt
const ZX = 22, BZ = 4.15;           // Behindertenparkplatz (Mitte)
{
  const ims = scene.children.filter(o => o.isInstancedMesh), hm = ims.find(o => o.material.map), rm = ims.find(o => o !== hm && o.count === hm.count && o.geometry.type === 'CylinderGeometry');
  const a = new THREE.Matrix4(), p = new THREE.Vector3(), z0 = new THREE.Matrix4().makeScale(0, 0, 0);
  for (let i = 0; i < hm.count; i++) { hm.getMatrixAt(i, a); p.setFromMatrixPosition(a); if (p.x > 5 && p.x < 39 && p.z > 5 && p.z < 39) { hm.setMatrixAt(i, z0); if (rm) rm.setMatrixAt(i, z0); } }
}
// ---------- Zeiten (Welt-Zeit = P)
const T = { park: 7.5, fuss: 10.16, bude: 11.55, berg: 11.73, stau: 13.75, abs: 15.4, kran: 16.85, lift: 18.3, baum: 19.3, dreh: 21.5, zettel: 22.7 };
const LZ = LANE;
const vehicles = [];
const carCols = ['#d9483b', '#2f6fd6', '#f2f2f2', '#2b2f36', '#e8c13a', '#3aa35b', '#8a8f98', '#c7c9cc', '#6a3fb0', '#e07a2f', '#1f9ab0'];
function dirOf(k) { return [[0, -1], [1, 0], [0, 1], [-1, 0]][k]; }
function rightOf(d) { return [-d[1], d[0]]; }
function add(v) { vehicles.push(v); return v; }
const col = () => carCols[Math.floor(rnd() * carCols.length)];
const ruedi = add({ type: 'ruedi', x: ZX, z: BZ, k: 1, kind: 'park' });
const berg = add({ type: 'berg', x: ZX - 7.2, z: LZ, k: 1, kind: 'berg' });
const abs = add({ type: 'abs', x: ZX + 4.5, z: -LZ, k: 3, kind: 'abs' });
const kranV = add({ type: 'kran', x: ZX - 9.5, z: -LZ, k: 1, kind: 'kran' });
for (const [tc, c] of [[0.8, '#d9483b'], [2.0, '#f2f2f2'], [3.2, '#2f6fd6']]) add({ z: -LZ, k: 3, color: c, kind: 'flow', tc, x: 0 });
// Stau hinter Frau Berg
['#e8c13a', '#d9483b', '#8a8f98', '#3aa35b', '#2b2f36', '#e07a2f', '#f2f2f2', '#1f9ab0'].forEach((c, n) => add({ type: n === 3 ? 'taxi' : undefined, x: ZX - 13.0 - n * 5.6, z: LZ, k: 1, color: n === 3 ? '#efe2b8' : c, kind: 'stau', t0: T.stau - 0.1 + n * 0.09 }));
// Parkende Autos: Südseite alle Buchten voll (Lücke nur blau), Nordseite auch
for (let x = -S * 6 + 7; x < S * 6; x += 5.6) { const cx = Math.round(x / S) * S; if (Math.abs(x - cx) < ROADW / 2 + 3) continue; if (Math.abs(x - ZX) < 4.4) continue; add({ x: Math.abs(x - (ZX + 5.6)) < 1 ? ZX + 6.2 : x, z: BZ + 0.15, k: 1, color: col(), kind: 'static' }); add({ x: x + 1.7, z: -4.45, k: 3, color: col(), kind: 'static' }); }
function queuePos(cx, cz, k, i) { const d = dirOf(k), r = rightOf(d); const back = 7.6 + 2.1 + i * 5.7; return [cx - d[0] * back + r[0] * LANE, cz - d[1] * back + r[1] * LANE]; }
for (let i = -R; i <= R; i++) for (let j = -R; j <= R; j++) for (let k = 0; k < 4; k++) { if (j === 0 && (k === 1 || k === 3)) continue; for (let n = 0; n < 4; n++) { const [x, z] = queuePos(i * S, j * S, k, n); if (rnd() < 0.6) add({ x, z, k, color: col(), kind: 'pop', t0: T.stau + 0.4 }); } }

// Verkehr: die nächsten Autos fein, der Rest einfach (FIG.verkehr)
const cars = vehicles.filter(v => v.type === undefined || v.type === 'taxi'), NC = cars.length;
const VK = FIG.verkehr(NC); scene.add(VK.g); cars.forEach((c, i) => VK.farbe(i, c.color));
const m4 = new THREE.Matrix4(), qq = new THREE.Quaternion(), ee = new THREE.Euler(), sc = new THREE.Vector3(), pv = new THREE.Vector3();
// Straßenlaternen
{
  const pole = new THREE.CylinderGeometry(0.09, 0.12, 6.2, 8); pole.translate(0, 3.1, 0);
  const arm = new THREE.BoxGeometry(0.1, 0.1, 1.6); arm.translate(0, 6.1, 0.8);
  const lampG = new THREE.BoxGeometry(0.5, 0.18, 0.7); lampG.translate(0, 6.0, 1.5);
  const pos = []; for (let x = -S * 6 + 11; x < S * 6; x += 22) { const cx = Math.round(x / S) * S; if (Math.abs(x - cx) < 8) continue; for (const q of [[x, 5.6, -1], [x + 11, -5.6, 1]]) if (q[0] < 4 || q[0] > 45) pos.push(q); }
  for (const [g, c] of [[pole, '#3a3f46'], [arm, '#3a3f46'], [lampG, '#dfe6ea']]) {
    const im = new THREE.InstancedMesh(g, lam(c), pos.length); im.castShadow = true;
    pos.forEach(([x, z, sgn], i) => { m4.compose(pv.set(x, 0.35, z), qq.setFromEuler(ee.set(0, sgn > 0 ? Math.PI : 0, 0)), sc.set(1, 1, 1)); im.setMatrixAt(i, m4); }); scene.add(im);
  }
}
const taxiSign = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.32, 0.5), new THREE.MeshBasicMaterial({ color: '#ffe066' })); scene.add(taxiSign);

// ---------- Hilfen
function mesh(g, c, o = {}) { const m = new THREE.Mesh(g, typeof c === 'string' ? lam(c) : c); m.castShadow = o.cast !== false; m.receiveShadow = true; return m; }
const ease = t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
function canvasTex(w, h, fn) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); fn(g, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
const FF = '"FF Inter"';
function rod(a, b, r, mat) { const d = b.clone().sub(a); const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, d.length(), 4, 10), mat); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); m.castShadow = true; return m; }
// Rollstuhl-Piktogramm (eigene Zeichnung)
function rolli(g, cx, cy, s, color) {
  g.save(); g.translate(cx, cy); g.strokeStyle = color; g.fillStyle = color; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.arc(-0.05 * s, -0.42 * s, 0.09 * s, 0, 7); g.fill();
  g.lineWidth = 0.09 * s; g.beginPath(); g.moveTo(-0.08 * s, -0.28 * s); g.lineTo(-0.12 * s, 0.02 * s); g.lineTo(0.16 * s, 0.02 * s); g.lineTo(0.26 * s, 0.28 * s); g.stroke();
  g.beginPath(); g.moveTo(-0.1 * s, -0.18 * s); g.lineTo(0.12 * s, -0.18 * s); g.stroke();
  g.lineWidth = 0.065 * s; g.beginPath(); g.arc(-0.08 * s, 0.17 * s, 0.24 * s, -0.6, Math.PI * 1.55); g.stroke(); g.restore();
}

// ---------- Rüdigers Kombi (mit Rüdiger am Steuer) und Frau Bergs Wagen
const rCar = FIG.kombi(); scene.add(rCar);           // rCar.userData: fahrer (Rüdiger + Arme, zum Aussteigen .visible = false), rued, mimik
const bCar = FIG.wagen({ farbe: '#3f6fb5', dach: -1.15, holz: false, traeger: false, kz: 'BERG 1', lehne: .4, kopfst: false }); FIG.dameAmSteuer(bCar); scene.add(bCar);
const blinkM = new THREE.MeshBasicMaterial({ color: '#ffa21f' }); for (const [x, y] of [[2.335, .6], [-2.325, .8]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(.03, .1, .22), blinkM); b.position.set(x, y, .74); bCar.add(b); }
// Parkausweis hinter Frau Bergs Scheibe (blau, Rollstuhl, Fantasie-Daten)
const ausweisTex = canvasTex(512, 340, (g, w, h) => { g.fillStyle = '#1f5fbf'; rr(g, 0, 0, w, h, 24); g.fill(); g.strokeStyle = '#ffffff'; g.lineWidth = 8; rr(g, 12, 12, w - 24, h - 24, 18); g.stroke(); g.fillStyle = '#ffffff'; rr(g, 34, 60, 190, 220, 16); g.fill(); rolli(g, 129, 186, 210, '#1f5fbf'); g.fillStyle = '#ffffff'; g.font = `900 54px ${FF}`; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('PARK-', 250, 130); g.fillText('AUSWEIS', 250, 196); g.font = `800 30px ${FF}`; g.fillText('MUSTER', 252, 258); });
const ausweis = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.28), new THREE.MeshBasicMaterial({ map: ausweisTex })); ausweis.rotation.set(0, Math.PI / 2, 0); ausweis.rotateX(-0.6); ausweis.position.set(0.83, 1.5, 0.3); bCar.add(ausweis);

// Strafzettel hinter dem Scheibenwischer (Rüdigers Kombi)
const zettel = new THREE.Group(); rCar.add(zettel);
{
  const lt = canvasTex(1024, 760, (g, w, h) => { g.fillStyle = '#fffdf6'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c9c2b0'; g.lineWidth = 14; g.strokeRect(7, 7, w - 14, h - 14); g.fillStyle = '#e8312a'; g.fillRect(0, 50, w, 170); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.font = `900 100px ${FF}`; g.fillText('STRAFZETTEL', w / 2, 142); g.fillStyle = '#1a1a1a'; g.font = `800 58px ${FF}`; g.fillText('Behindertenparkplatz,', w / 2, 300); g.fillText('ohne Ausweis geparkt', w / 2, 378); g.font = `900 240px ${FF}`; g.fillStyle = '#e8312a'; g.fillText('55 €', w / 2, 590); });
  const l = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.72, 0.97), [1, 0, 0, 0, 0, 0].map(q => new THREE.MeshLambertMaterial(q ? { map: lt, emissive: '#ffffff', emissiveMap: lt, emissiveIntensity: 0.45 } : { color: '#f3efe2' }))); l.castShadow = true; zettel.add(l); zettel.position.set(1.0, 1.72, 0.34); zettel.rotation.z = 0.62;
  const wi = mesh(new THREE.BoxGeometry(0.03, 0.03, 0.9), '#15171b'); wi.position.set(0.03, -0.35, 0.05); wi.rotation.x = 0.07; zettel.add(wi);
}

// ---------- Rüdiger zu Fuß mit Glühweintasse (Hand 1 = links)
const walk = FIG.ruedigerZuFuss(), WU = walk.userData; scene.add(walk);
const mug = new THREE.Group(); { const b = mesh(new THREE.CylinderGeometry(0.085, 0.07, 0.17, 22), '#c4282b'); mug.add(b); const d = mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.02, 22), '#5a1414', { cast: false }); d.position.y = 0.079; mug.add(d); const h = mesh(new THREE.TorusGeometry(0.05, 0.013, 8, 16), '#c4282b'); h.position.set(0.1, 0, 0); mug.add(h); const st = mesh(new THREE.TorusGeometry(0.081, 0.006, 6, 28), '#ffd98a', { cast: false }); st.rotation.x = Math.PI / 2; st.position.y = 0.03; mug.add(st); }
WU.halte(1, mug, 0.08);
// Fußweg: Fahrertür (Straßenseite) → vor dem Kombi herum → Gehweg → Glühwein-Bude
const PATH = [[10.16, ZX + 0.6, BZ - 1.5], [10.6, ZX + 2.9, BZ - 1.4], [11.05, ZX + 3.05, BZ + 1.6], [11.55, ZX + 6.2, 7.85]];
const BUDE = { x: ZX + 6.6, z: 9.6 };
const RP = { x: ZX + 6.4, z: 7.85 };
const QUIZ = 25.15, LIKE = 31.29;                    // Prüfungsfrage, „Jeder Like …“

// ---------- Behindertenparkplatz: blaue Bucht mit Rollstuhl-Symbol, Schild Zeichen 314 + Zusatzzeichen
{
  const bt = canvasTex(1024, 360, (g, w, h) => { g.fillStyle = '#2a63c4'; g.fillRect(0, 0, w, h); g.strokeStyle = '#ffffff'; g.lineWidth = 16; g.strokeRect(10, 10, w - 20, h - 20); g.save(); g.translate(w / 2, h / 2); g.rotate(Math.PI / 2); rolli(g, 0, 18, 330, '#ffffff'); g.restore(); });
  const bay = new THREE.Mesh(new THREE.PlaneGeometry(5.8, 1.95), new THREE.MeshLambertMaterial({ map: bt })); bay.rotation.x = -Math.PI / 2; bay.position.set(ZX, 0.068, BZ + 0.05); bay.receiveShadow = true; scene.add(bay);
  const s314 = canvasTex(512, 512, (g, w) => { g.fillStyle = '#1756b0'; rr(g, 0, 0, w, w, 40); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 16; rr(g, 18, 18, w - 36, w - 36, 30); g.stroke(); g.fillStyle = '#fff'; g.font = `900 400px ${FF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('P', w / 2, w / 2 + 20); });
  const sZ = canvasTex(512, 380, (g, w, h) => { g.fillStyle = '#ffffff'; rr(g, 0, 0, w, h, 22); g.fill(); g.strokeStyle = '#111'; g.lineWidth = 12; rr(g, 12, 12, w - 24, h - 24, 16); g.stroke(); rolli(g, w / 2, h / 2 + 22, 300, '#111111'); });
  const sx = ZX - 2.6, sz = 5.75;
  const p = mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.3, 10), '#9aa1a9'); p.position.set(sx, 2.0, sz); scene.add(p);
  for (const [tex, hgt, y, wdt] of [[s314, 0.9, 3.2, 0.9], [sZ, 0.62, 2.48, 0.84]]) { const b = mesh(new THREE.BoxGeometry(0.05, hgt, wdt), '#c9ced4'); b.position.set(sx, y, sz); b.rotation.y = -0.35; scene.add(b); for (const s of [1, -1]) { const f = new THREE.Mesh(new THREE.PlaneGeometry(wdt * 0.98, hgt * 0.98), new THREE.MeshLambertMaterial({ map: tex, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.25 })); f.rotation.y = s * Math.PI / 2; f.position.x = s * 0.028; b.add(f); } }
}
// ---------- Abschleppwagen
const absG = new THREE.Group(); scene.add(absG);
const beacon = [];
{
  const cab = mesh(new RoundedBoxGeometry(2.2, 2.3, 2.4, 3, 0.2), '#f2c230'); cab.position.set(3.2, 1.6, 0); absG.add(cab);
  const ws = mesh(new THREE.BoxGeometry(0.05, 0.95, 2.1), '#2c3e50', { cast: false }); ws.position.set(4.31, 2.1, 0); absG.add(ws);
  const bed = mesh(new THREE.BoxGeometry(6.2, 0.35, 2.5), '#3a3f46'); bed.position.set(-1.2, 1.15, 0); absG.add(bed);
  const ramp = mesh(new THREE.BoxGeometry(5.8, 0.12, 2.3), '#c9ced4'); ramp.position.set(-1.3, 1.4, 0); absG.add(ramp);
  for (const z of [1.1, -1.1]) { const r = mesh(new THREE.BoxGeometry(6.0, 0.22, 0.08), '#e8312a'); r.position.set(-1.2, 1.05, z * 1.14); absG.add(r); }
  const winch = mesh(new THREE.BoxGeometry(0.6, 1.0, 1.6), '#2b2f36'); winch.position.set(1.8, 1.9, 0); absG.add(winch);
  for (const x of [3.2, -0.6, -3.0]) for (const z of [1.15, -1.15]) { const w = mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.35, 12).rotateX(Math.PI / 2), '#222'); w.position.set(x, 0.5, z); absG.add(w); }
  const bar = mesh(new THREE.BoxGeometry(0.4, 0.14, 1.8), '#2b2f36'); bar.position.set(3.1, 2.82, 0); absG.add(bar);
  for (const z of [0.6, -0.6]) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.42), new THREE.MeshBasicMaterial({ color: '#ff9a1a' })); b.position.set(3.1, 2.98, z); absG.add(b); beacon.push(b); }
  const st = canvasTex(1024, 160, (g, w, h) => { g.fillStyle = '#f2c230'; g.fillRect(0, 0, w, h); g.fillStyle = '#1a1a1a'; g.font = `900 104px ${FF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ABSCHLEPPDIENST', w / 2, h / 2 + 6, 990); });
  for (const s of [1, -1]) { const f = new THREE.Mesh(new THREE.PlaneGeometry(2.05, 0.32), new THREE.MeshBasicMaterial({ map: st })); f.position.set(3.2, 1.4, s * 1.215); if (s < 0) f.rotation.y = Math.PI; absG.add(f); }
}
// ---------- Mobilkran
const kranG = new THREE.Group(); scene.add(kranG);
const KR = { piv: V(1.0, 3.3, 0) };
const boomG = new THREE.Group(); boomG.position.copy(KR.piv); kranG.add(boomG);
let boomLen = 17.5;
{
  const base = mesh(new THREE.BoxGeometry(9.5, 1.4, 2.6), '#e8a21a'); base.position.set(0, 1.25, 0); kranG.add(base);
  const cab = mesh(new RoundedBoxGeometry(1.8, 1.7, 2.4, 3, 0.15), '#e8a21a'); cab.position.set(4.1, 2.6, 0); kranG.add(cab);
  const ws = mesh(new THREE.BoxGeometry(0.05, 0.8, 2.1), '#2c3e50', { cast: false }); ws.position.set(5.01, 2.9, 0); kranG.add(ws);
  for (const x of [3.4, 1.6, -1.6, -3.4]) for (const z of [1.2, -1.2]) { const w = mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.4, 12).rotateX(Math.PI / 2), '#222'); w.position.set(x, 0.55, z); kranG.add(w); }
  const turret = mesh(new THREE.BoxGeometry(3.2, 1.3, 2.4), '#d38f12'); turret.position.set(-0.2, 2.6, 0); kranG.add(turret);
  const cw = mesh(new THREE.BoxGeometry(1.4, 1.2, 2.5), '#3a3f46'); cw.position.set(-2.4, 2.7, 0); kranG.add(cw);
  const B = new THREE.Group(); boomG.add(B);
  const b1 = mesh(new THREE.BoxGeometry(boomLen, 0.75, 0.75), '#f2c230'); b1.position.x = boomLen / 2; B.add(b1);
  for (let i = 0; i < 9; i++) { const s = mesh(new THREE.BoxGeometry(0.12, 0.78, 0.78), '#1a1a1a', { cast: false }); s.position.x = 1 + i * 1.9; B.add(s); }
  const tip = mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.8, 14).rotateX(Math.PI / 2), '#2b2f36'); tip.position.x = boomLen; B.add(tip);
}
const seil = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1, 6), lam('#1a1a1a')); scene.add(seil);
const haken = new THREE.Group(); scene.add(haken);
{ const h = mesh(new THREE.BoxGeometry(0.5, 0.5, 0.5), '#e8312a'); haken.add(h); for (const [x, z] of [[1.6, 0.8], [1.6, -0.8], [-2.0, 0.8], [-2.0, -0.8]]) { const g = rod(V(0, 0, 0), V(x, -1.6, z), 0.025, lam('#333')); haken.add(g); } }
// ---------- Weihnachtsmarkt: Buden, Riesen-Weihnachtsbaum, Lichterketten, Schnee, Besucher
const BCOL = ['#ffe27a', '#ff5a4a', '#6fe08a', '#7db8ff'].map(c => new THREE.Color(c));
const PAL = ['#d9483b', '#2f6fd6', '#3aa35b', '#e8a13a', '#1f9ab0', '#c74f8a', '#4a4f5a', '#7d5bd0'], HUT = ['#e8312a', '#ffffff', '#2b8f80', '#ffcf1f', null, '#2f6fd6'];
function makePerson(o) { const g = FIG.leute(o); scene.add(g); return g; }   // Felder wie bisher: coat, hat, hair, skin, pants, kind, koch
const walkP = (g, ph, amp = 0.5) => { const s = Math.sin(ph) * amp, u = g.userData; u.leg[0].rotation.z = s; u.leg[1].rotation.z = -s; u.arm[0].rotation.set(0, 0, -s); u.arm[1].rotation.set(0, 0, s); };
const mk = i => makePerson({ coat: PAL[i % 8], hat: HUT[(i * 5 + 1) % 6], hair: ['#5a3a22', '#2b2018', '#c99a4c'][i % 3], schal: i % 2 ? HUT[(i + 2) % 4] : null, pants: ['#2f3542', '#4a3b30', '#25406b'][i % 3] });
const puffTex = canvasTex(128, 128, g => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,0.95)'); r.addColorStop(0.5, 'rgba(255,255,255,0.5)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
function bude(x, z, text, c1, rotY = 0) {
  const g = new THREE.Group(); g.position.set(x, 0.35, z); g.rotation.y = rotY; scene.add(g);
  const b = mesh(new THREE.BoxGeometry(2.9, 1.05, 1.5), '#8e5c2a'); b.position.y = 0.52; g.add(b); const bk = mesh(new THREE.BoxGeometry(2.9, 1.3, 0.1), '#6f4520'); bk.position.set(0, 1.65, 0.7); g.add(bk); const li = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 1.1), new THREE.MeshBasicMaterial({ color: '#ffd98a' })); li.rotation.y = Math.PI; li.position.set(0, 1.65, 0.63); g.add(li);
  for (const q of [-1.38, 1.38]) { const p = mesh(new THREE.BoxGeometry(0.12, 1.4, 0.12), '#6f4520'); p.position.set(q, 1.7, -0.66); g.add(p); } const co = mesh(new THREE.BoxGeometry(3.1, 0.1, 0.45), '#c99350'); co.position.set(0, 1.08, -0.85); g.add(co);
  const tx = canvasTex(512, 128, (q, w, h) => { for (let i = 0; i < 8; i++) { q.fillStyle = i % 2 ? '#ffffff' : c1; q.fillRect(i * 64, 0, 64, h); } }); for (const s of [1, -1]) { const r = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.1, 1.2), new THREE.MeshLambertMaterial({ map: tx })); r.position.set(0, 2.68, s * 0.5); r.rotation.x = s * 0.5; r.castShadow = true; g.add(r); }
  const sg = canvasTex(768, 150, (q, w, h) => { q.fillStyle = '#3a1d10'; q.fillRect(0, 0, w, h); q.fillStyle = '#ffe9b0'; q.font = `900 112px ${FF}`; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(text, w / 2, h / 2 + 6, 730); }); const s = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 0.57), new THREE.MeshBasicMaterial({ map: sg })); s.rotation.y = Math.PI; s.position.set(0, 2.3, -1.1); g.add(s);
  const v = makePerson({ coat: '#ffffff', hat: c1 }); scene.remove(v); v.position.set(0, 0.1, 0.2); v.rotation.y = Math.PI / 2; g.add(v); v.userData.arm[0].rotation.z = 1.2;
  return g;
}
// Buden: Front zeigt nach Norden (-z) zur Straße
bude(BUDE.x, BUDE.z, 'GLÜHWEIN', '#d8261c');
for (let i = 0; i < 3; i++) { const t = mesh(new THREE.CylinderGeometry(0.09, 0.075, 0.17, 14), '#c4282b'); t.position.set(BUDE.x - 0.9 + i * 0.5, 1.58, BUDE.z - 0.85); scene.add(t); }
bude(ZX - 3.2, 9.6, 'MANDELN', '#2b8f80'); bude(ZX + 12.2, 9.6, 'WAFFELN', '#e8a13a');
const puffs = []; for (let i = 0; i < 8; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, color: '#ffffff', transparent: true, depthWrite: false })); s.userData.i = i; scene.add(s); puffs.push(s); }
// Riesen-Weihnachtsbaum mitten auf dem Platz
const TB = { x: ZX + 2, z: 24, s: 3.2 };
const baum = new THREE.Group(); baum.position.set(TB.x, 0.35, TB.z); baum.scale.setScalar(TB.s); scene.add(baum);
const baumL = [];
{ const st = mesh(new THREE.CylinderGeometry(0.25, 0.3, 0.9, 10), '#6b3f1d'); st.position.y = 0.45; baum.add(st); for (let i = 0; i < 5; i++) { const r = 2.0 - i * 0.36, c = mesh(new THREE.ConeGeometry(r, 2.1, 22), i % 2 ? '#2f8a45' : '#277a3b'); c.position.y = 1.7 + i * 1.12; baum.add(c); for (let k = 0; k < 12 - i; k++) { const a = k / (12 - i) * 6.283 + i * 0.5; const b = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), new THREE.MeshBasicMaterial({ color: BCOL[(k + i) % 4] })); b.position.set(Math.cos(a) * r * 0.93, 1.7 + i * 1.12 - 0.92, Math.sin(a) * r * 0.93); b.userData.c = (k + i) % 4; baum.add(b); baumL.push(b); } }
  const sh = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 0.28 : 0.68; i ? sh.lineTo(Math.cos(a) * r, Math.sin(a) * r) : sh.moveTo(Math.cos(a) * r, Math.sin(a) * r); } const s = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.16, bevelEnabled: false }), new THREE.MeshBasicMaterial({ color: '#ffd21f' })); s.position.set(0, 7.75, -0.08); baum.add(s); }
// Kombi hängt an einem Ast (Seil vom Ast zum Dach)
const AST = V(TB.x, 0.35 + TB.s * 4.05, TB.z - 2.9);
const HANG = V(TB.x, 0.35 + TB.s * 2.9, TB.z - 5.4);
const seil2 = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1, 6), lam('#c8a060')); scene.add(seil2);
const schleife = new THREE.Group(); scene.add(schleife);
{ for (const s of [1, -1]) { const l = mesh(new THREE.SphereGeometry(0.4, 12, 8), '#d8261c'); l.scale.set(1, 0.6, 0.35); l.position.x = s * 0.4; schleife.add(l); } const k = mesh(new THREE.SphereGeometry(0.2, 10, 8), '#a81c15'); schleife.add(k); }
// Lichterketten über dem Platz
const LK = []; for (let k = 0; k < 6; k++) for (let i = 0; i < 12; i++) { const u = i / 12; LK.push([lerp(ZX - 6, ZX + 16, (k + u) / 6), 4.2 - 0.9 * 4 * u * (1 - u)]); }
const kette = new THREE.InstancedMesh(new THREE.SphereGeometry(0.1, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffffff' }), LK.length); LK.forEach(([x, y], i) => { m4.makeTranslation(x, y, 7.0); kette.setMatrixAt(i, m4); kette.setColorAt(i, BCOL[i % 4]); }); scene.add(kette);
for (let k = 0; k <= 6; k++) { const p = mesh(new THREE.CylinderGeometry(0.05, 0.05, 4.0, 8), '#6f4520'); p.position.set(lerp(ZX - 6, ZX + 16, k / 6), 2.35, 7.0); scene.add(p); }
const SNN = 1100, snow = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ map: puffTex, color: '#ffffff', size: 0.34, transparent: true, opacity: 0.95, depthWrite: false })); snow.material.onBeforeCompile = q => { q.vertexShader = q.vertexShader.replace('#include <logdepthbuf_vertex>', 'gl_PointSize = min(gl_PointSize, 22.0);\n#include <logdepthbuf_vertex>'); };  // keine riesigen Flocken vor der Linse
const snB = Array.from({ length: SNN }, () => [ZX - 22 + rnd() * 48, rnd() * 34, rnd() * 44 - 14, rnd() * 6.28, 1.2 + rnd()]); snow.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(SNN * 3), 3)); snow.frustumCulled = false; scene.add(snow);
const besuch = Array.from({ length: 16 }, (_, i) => { const g = mk(i * 2 + 1); g.userData.i = i; const c = mesh(new THREE.CylinderGeometry(0.07, 0.055, 0.15, 10), '#c23b2e'); c.position.set(0.03, -0.7, 0); g.userData.arm[0].add(c); return g; });
// Gaffer am Baum (schauen hoch)
const gaffer = Array.from({ length: 9 }, (_, i) => { const g = mk(i * 3 + 2); const a = -2.2 + i * 0.32; g.position.set(TB.x + Math.cos(a) * 9.5, 0.35, TB.z + Math.sin(a) * 9.5); g.rotation.y = Math.atan2(-(TB.z - g.position.z), TB.x - g.position.x); g.userData.i = i; return g; });
// Hup-Symbole über dem Stau
const hupTex = canvasTex(256, 160, (g, w, h) => { g.fillStyle = '#ffffff'; rr(g, 4, 4, w - 8, h - 8, 36); g.fill(); g.strokeStyle = '#e8312a'; g.lineWidth = 10; rr(g, 8, 8, w - 16, h - 16, 32); g.stroke(); g.fillStyle = '#e8312a'; g.font = `900 92px ${FF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('TÜT!', w / 2, h / 2 + 6); });
const hups = Array.from({ length: 6 }, (_, i) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: hupTex, transparent: true, depthWrite: false })); s.scale.set(2.0, 1.25, 1); s.userData.i = i; scene.add(s); return s; });

// ---------- Bewegung
function vState(v, t) {
  const d = dirOf(v.k); let x = v.x, z = v.z, s = 1, y = 0, rot = Math.atan2(-d[1], d[0]);
  if (v.kind === 'park') { // fährt auf der Spur heran und schwenkt in die blaue Bucht
    const u = Math.max(0, T.park - t); x = v.x - (u <= 1.4 ? 3.2 * u * u : 6.27 + 9 * (u - 1.4)); const k = ease((t - (T.park - 1.5)) / 1.45); z = lerp(LZ, v.z, k); rot = -Math.sin(Math.PI * k) * 0.28;
  } else if (v.kind === 'berg') { const u = Math.max(0, T.berg + 0.9 - t); x = v.x - (u <= 0.9 ? 6 * u * u : 4.86 + 10.8 * (u - 0.9)); s = t < T.berg - 1.2 ? 0 : 1; }
  else if (v.kind === 'abs') { const u = Math.max(0, T.abs + 0.85 - t); x = v.x + (u <= 0.85 ? 9 * u * u : 6.5 + 15.3 * (u - 0.85)); s = t < T.abs - 1.2 ? 0 : 1; }
  else if (v.kind === 'kran') { const u = Math.max(0, T.kran + 0.6 - t); x = v.x - (u <= 0.6 ? 14 * u * u : 5.04 + 16.8 * (u - 0.6)); s = t < T.kran - 1.0 ? 0 : 1; }
  else if (v.kind === 'flow') { x = 70 - 9 * (t - v.tc) * 1.5; s = t < 6 ? 1 : 0; }
  else if (v.kind === 'stau') { const u = clamp((t - v.t0) / 0.9, 0, 1); x = v.x - d[0] * (1 - u) * (1 - u) * 14; s = t < v.t0 ? 0 : 1; }
  else if (v.kind === 'pop') s = t < v.t0 ? 0 : 1;
  return { x, z, s, rot, y };
}
const specials = { ruedi: rCar, berg: bCar, abs: absG, kran: kranG };
// Kran: Auslegerwinkel, Spitze über der Bucht
function kranState(t) { const up = ease((t - T.kran) / 0.7); const ks = vState(kranV, t); const piv = V(ks.x + KR.piv.x, KR.piv.y, ks.z); const target = V(ZX, 0, BZ); const yaw = Math.atan2(-(target.z - piv.z), target.x - piv.x); const horiz = Math.hypot(target.x - piv.x, target.z - piv.z); const elev = Math.acos(clamp(horiz / boomLen, -1, 1)); const el = lerp(0.05, elev, up), yw = lerp(0, yaw, up); const tip = piv.clone().add(V(Math.cos(el) * Math.cos(yw) * boomLen, Math.sin(el) * boomLen, -Math.cos(el) * Math.sin(yw) * boomLen)); return { el, yw, tip, up }; }
function liftY(t) { const k = clamp((t - T.lift) / 1.0, 0, 1); return 11.5 * k * k; }
function updateVehicles(t) {
  let ci = 0; taxiSign.visible = false; const o1 = V(0, 0, 0);
  for (const v of vehicles) {
    const st = vState(v, t); ee.set(0, st.rot, 0); qq.setFromEuler(ee); const sp = specials[v.type];
    if (sp) { sp.position.set(st.x, st.y, st.z); sp.quaternion.copy(qq); sp.visible = st.s > 0; continue; }
    VK.setze(ci, st.x, st.y, st.z, st.rot, st.s);
    if (v.type === 'taxi') { o1.set(-0.2, 2.05, 0).applyQuaternion(qq); taxiSign.position.set(st.x + o1.x, st.y + o1.y, st.z + o1.z); taxiSign.quaternion.copy(qq); taxiSign.visible = st.s > 0; }
    ci++;
  }
  // Kran-Ausleger, Seil, Haken, Kombi am Haken bzw. am Baum
  const K = kranState(t); kranG.visible = t > T.kran - 1.0 && t < T.baum; boomG.rotation.set(0, K.yw, K.el, 'YZX');
  let hook;
  if (t < T.baum) {
    const ly = liftY(t); hook = V(ZX, lerp(K.tip.y - 2, 2.1 + 1.6 + ly, ease((t - T.kran - 0.5) / 0.8)), BZ);
    if (t > T.lift) { rCar.position.y = ly; rCar.rotation.z = 0.06 * Math.sin((t - T.lift) * 5); }
    const a = K.tip, b = hook.clone().add(V(0, 0.25, 0)); seil.visible = haken.visible = kranG.visible; seil.position.copy(a).add(b).multiplyScalar(0.5); seil.scale.set(1, Math.max(0.01, a.distanceTo(b)), 1); seil.quaternion.setFromUnitVectors(V(0, 1, 0), a.clone().sub(b).normalize());
    haken.position.copy(hook); haken.rotation.y = 0;
    seil2.visible = schleife.visible = false;
  } else {
    seil.visible = haken.visible = false;
    const sw = 0.07 * Math.sin((t - T.baum) * 2.6) * Math.exp(-(t - T.baum) * 0.12);
    rCar.position.copy(HANG); rCar.position.x += Math.sin(sw) * 3; rCar.rotation.set(sw, 0, -0.08 + sw * 0.4);
    const top = rCar.position.clone().add(V(-0.4, 2.15, 0)); seil2.visible = schleife.visible = true; seil2.position.copy(AST).add(top).multiplyScalar(0.5); seil2.scale.set(1, AST.distanceTo(top), 1); seil2.quaternion.setFromUnitVectors(V(0, 1, 0), AST.clone().sub(top).normalize());
    schleife.position.copy(top).add(V(0, 0.3, 0)); schleife.rotation.y = Math.PI / 2;
  }
  const bl = Math.floor(t * 5) % 2; beacon.forEach((b, i) => b.material.color.set((bl + i) % 2 ? '#ff9a1a' : '#5a3000'));
  blinkM.color.set(t > T.berg - 0.3 && Math.floor(t * 3) % 2 ? '#ffa21f' : '#6b4a12');
}
function updateRuedi(t) {
  rCar.userData.fahrer.visible = t < T.fuss; zettel.visible = t >= T.zettel - 0.3; walk.visible = t >= T.fuss; WU.steh();
  if (t < T.bude) {                                   // geht zur Bude
    let i = 0; while (i < PATH.length - 2 && t > PATH[i + 1][0]) i++; const a = PATH[i], b = PATH[i + 1], u = clamp((t - a[0]) / (b[0] - a[0]), 0, 1);
    const yawOf = j => Math.atan2(-(PATH[j + 1][2] - PATH[j][2]), PATH[j + 1][1] - PATH[j][1]); let yw = yawOf(i); if (i < PATH.length - 2) yw = lerp(yw, yawOf(i + 1), ease((u - 0.6) / 0.4));
    const z = lerp(a[2], b[2], u); walk.position.set(lerp(a[1], b[1], u), 0.06 + Math.abs(Math.sin(t * 9)) * 0.03 + (z > 5.1 ? 0.3 : 0), z); walk.rotation.y = yw; WU.geh(t * 9, 0.6); mug.visible = false; WU.griff(1, 'locker');
  } else {                                            // steht an der Bude, trinkt, dreht sich um
    mug.visible = true; WU.griff(1, 'greifen'); const dreh = ease((t - T.dreh) / 0.35); walk.position.set(RP.x, 0.36, RP.z); walk.rotation.y = lerp(-Math.PI / 2, 1.3, dreh); // zur Bude, dann zur Straße (Baum hinter ihm)
    const sip = (a, b) => ease((t - a) / 0.3) * (1 - ease((t - b) / 0.25)), k = Math.max(sip(12.0, 13.2), sip(17.4, 19.0), sip(23.3, 24.4)), k2 = ease((t - T.dreh - 0.3) / 0.25) * (1 - ease((t - 23.2) / 0.3));
    WU.fuehre(1, [lerp(0.52, 0.43, k), lerp(1.34, 1.73, k), lerp(-0.3, -0.06, k)]); WU.aufrecht(mug, 0.55 * k);
    if (k2 > 0) WU.fuehre(0, [0.42, 1.5, 0.62], k2);     // „Wo ist mein Kombi?“: Hand fragend zur Seite
    if (t > QUIZ) { const z = ease((t - 30.75) / 0.25) * (1 - ease((t - LIKE + 0.1) / 0.3)); WU.griff(0, z > 0.4 ? 'zeigen' : 'locker'); WU.fuehre(0, [0.34, 1.62, 0.5], z); }
  }
  // Mimik auf die Wörter: [von, bis, Werte]
  const nick = [0.32, 1.12, 2.32].reduce((q, d) => q + (t > LIKE + d && t < LIKE + d + 0.34 ? Math.sin((t - LIKE - d) / 0.34 * Math.PI) : 0), 0), irre = LIKE + 4.08;
  const m = FIG.mimikSpur(t, [
    [0, 1.24, { mund: 0.8, braue: 1, brille: 0.8, lidL: 0.95, lidR: 0.95, kopf: [-0.02 + 0.03 * Math.sin(t * 9), 0.95, 0.07 * Math.sin(t * 5 + 1)] }],          // „Das ist Rüdiger.“ lacht in die Kamera
    [1.4, 2.6, { mund: 0.02, braue: -0.95, brille: 1, lidL: 0.66, lidR: 0.66, blick: [0.02, -0.03], kopf: [-0.05, 0.13, 0.03] }],                           // „Scheiß Rüdiger.“ böser Blick
    [5.4, 6.0, { mund: 0.5, braue: 0.8, brille: 1, lidL: 0.8, lidR: t > 5.6 && t < 5.95 ? 0 : 0.8, kopf: [-0.03, 0.1, 0.14] }],                             // „Nur kurz.“ zwinkert
    [6.1, 7.5, { mund: 0.3, braue: 0.4, kopf: [0.02, 0.35, 0] }],
    [10.2, 11.5, { mund: 'rede', braue: 0.7, brille: 0.6, kopf: [-0.02, 0.35, 0.05] }],                                                                     // „Merkt doch keiner.“
    [17.5, 18.9, { mund: 0.12, braue: 0.6, brille: 1, lidL: 0.25, lidR: 0.25, kopf: [0.12, 0, 0] }],                                                       // schlürft ahnungslos
    [21.7, 23.0, { mund: 0.85, braue: 1, brille: 1, lidL: 1, lidR: 1, kopf: [0.06, 0.35 * Math.sin((t - 21.7) * 5), 0] }],                                   // „Wo ist mein Kombi?“
    [25.2, 28.8, { mund: 0.1, brauen: [0.9, 0.2], brille: 0.85, blick: [0.03, 0.42], kopf: [0.14, 0, 0.1] }],                                               // schaut zur Frage hoch
    [28.9, 30.7, { mund: 0.3, brauen: [0.2, 0.9], brille: 0.85, blick: [0.03, 0.4], kopf: [0.12, 0, -0.12] }],
    [30.8, 31.2, { mund: 0.4, braue: 0.9, brille: 1, lidL: 0.85, lidR: t > 30.95 && t < 31.3 ? 0 : 0.85, kopf: [-0.04, 0, 0.14] }],                          // D: zwinkert
    [LIKE + 0.1, irre - 0.1, { mund: 0.3, braue: 0.5, brille: 1, kopf: [-0.04 - 0.11 * nick, 0, 0.03] }],                                                   // nickt bei Like, Kommentar, Abo
    [irre, 99, { mund: 0.8, braue: 1, brille: 1, lidL: 1, lidR: 1, bart: Math.sin(t * 20), kopf: [0.05, 0, 0.1 * Math.sin(t * 10) * (1 - ease((t - irre - 1.2) / 0.5))] }],  // „crazier.“
  ]);
  rCar.userData.mimik(m); WU.mimik(m);
}
const pop = (t, t0, d = 0.3) => ease((t - t0) / d);
function updateWelt(t) {
  for (const s of puffs) { const a = ((t * 0.5 + s.userData.i / 8) % 1), z = 0.45 + a * 1.1; s.position.set(BUDE.x - 0.4 + Math.sin(a * 5 + s.userData.i) * 0.25, 1.75 + a * 1.6, BUDE.z - 0.85); s.scale.set(z, z, 1); s.material.opacity = 0.7 * Math.sin(Math.PI * a); }
  const ph = Math.floor(t * 5); for (const b of baumL) b.material.color.copy(BCOL[(b.userData.c + ph) % 4]); for (let i = 0; i < LK.length; i++) kette.setColorAt(i, BCOL[(i + ph) % 4]); kette.instanceColor.needsUpdate = true;
  const a = snow.geometry.attributes.position.array; snB.forEach((b, i) => { a[i * 3] = b[0] + 0.5 * Math.sin(t + b[3]); a[i * 3 + 1] = (((b[1] - t * b[4] * 1.3) % 34) + 34) % 34; a[i * 3 + 2] = b[2] + 0.4 * Math.cos(t * 0.8 + b[3]); }); snow.geometry.attributes.position.needsUpdate = true;
  besuch.forEach((g, i) => { const dir = i % 2 ? 1 : -1, r = 30, sp = 0.9 + (i % 3) * 0.2; let x = ((i * 3.7 + dir * t * sp) % r + r) % r; g.position.set(ZX - 8 + x, 0.35, 11.6 + (i % 5) * 1.1); g.rotation.y = dir > 0 ? 0 : Math.PI; walkP(g, t * 7 + i, 0.4); });
  gaffer.forEach((g, i) => { g.visible = t > T.baum - 0.2; walkP(g, 0); const k = ease((t - T.baum - 0.2 - i * 0.07) / 0.3); g.userData.arm[i % 2].rotation.set(0, 0, 2.6 * k + 0.15 * Math.sin(t * 6 + i)); });
  hups.forEach((s, i) => { const t0 = T.stau + 0.25 + i * 0.22, k = pop(t, t0, 0.15); s.visible = t > t0 && t < T.abs + 1.5; const xx = ZX - 7.2 - i * 5.6; s.position.set(xx, 3.4 + 0.15 * Math.sin(t * 9 + i), LZ); const z = 1 + 0.15 * Math.sin(t * 14 + i * 2); s.scale.set(2.0 * k * z, 1.25 * k * z, 1); });
}

// ---------- Kamera
const SPEED = 1.06, PE = DUR * SPEED;
const RX = p => vState(ruedi, p);
const near = (a, b, fov, opt) => (u, p) => { const s = RX(p); return { pos: V(s.x, 0, s.z).add(a.clone().lerp(b, 0.05 * u)), tgt: V(s.x, 0, s.z).add(b), fov, ...opt }; };
const mix = (a, b, u) => a.clone().lerp(b, ease(u));
const fix = (a0, a1, b0, b1, fov) => u => ({ pos: mix(a0, a1, u), tgt: mix(b0, b1, u), fov });
const HP = () => rCar.position;
const shots = [
  [0, 1.28, u => FIG.kameraGesicht(rCar.userData.rued, { D: 3.35 - 0.15 * u, fov: 40, seite: 1.2, px: -40 }), {}],                                    // Gesicht groß im ersten Bild
  [1.28, 2.72, near(V(3.35, 2.06, -0.86), V(0.1, 1.56, -0.34), 31), {}],
  [2.72, 4.0, (u, p) => { const s = RX(p); return { pos: V(s.x + 1, 30 - 4 * ease(u), s.z - 0.2), tgt: V(s.x + 1, 0, s.z - 0.21), fov: 42 }; }, { whip: 1 }],
  [4.0, 5.36, fix(V(BUDE.x - 4.6, 1.9, 5.7), V(BUDE.x - 4.2, 1.9, 5.9), V(BUDE.x - 0.2, 1.9, BUDE.z), V(BUDE.x, 1.9, BUDE.z), 46), {}],
  [5.36, 6.08, near(V(2.75, 2.06, -0.7), V(0.1, 1.63, -0.34), 38), {}],
  [6.08, 7.28, fix(V(ZX + 9.5, 0.75, BZ - 3.6), V(ZX + 9.0, 0.75, BZ - 3.4), V(ZX - 2, 1.2, BZ - 1), V(ZX, 1.1, BZ), 44), {}],
  [7.28, 8.52, fix(V(ZX + 0.5, 24, BZ + 2.5), V(ZX + 0.5, 19, BZ + 2.5), V(ZX + 0.5, 0, BZ + 2.49), V(ZX + 0.5, 0, BZ + 2.49), 42), {}],
  [8.52, 10.16, fix(V(ZX - 6.2, 2.6, 1.0), V(ZX - 5.7, 2.7, 1.4), V(ZX - 2.4, 2.8, 5.7), V(ZX - 2.0, 2.6, 5.4), 40), {}],
  [10.16, 11.7, fix(V(ZX + 6.6, 2.2, -2.2), V(ZX + 7.4, 4.0, -2.0), V(ZX + 1.9, 1.5, 3.0), V(ZX + 5.3, 1.75, 6.9), 38), {}],
  [11.7, 12.76, fix(V(ZX - 15.5, 3.0, LZ - 1.6), V(ZX - 14.8, 2.9, LZ - 1.4), V(ZX - 4, 1.2, BZ), V(ZX - 3, 1.2, BZ), 42), { sunB: 1 }],
  [12.76, 13.73, fix(V(ZX - 3.9, 2.05, LZ + 0.25), V(ZX - 4.1, 2.05, LZ + 0.2), V(ZX - 6.9, 1.38, LZ - 0.02), V(ZX - 6.9, 1.38, LZ - 0.02), 38), {}],
  [13.73, 15.17, fix(V(ZX + 6, 13, LZ - 9), V(ZX + 5, 15, LZ - 10), V(ZX - 22, 0, LZ), V(ZX - 24, 0, LZ), 48), {}],
  [15.17, 16.53, fix(V(ZX - 3.5, 1.4, -LZ - 4.8), V(ZX - 3.2, 1.5, -LZ - 4.4), V(ZX + 8, 1.6, -LZ), V(ZX + 5, 1.6, -LZ), 46), { sunB: 1 }],
  [16.53, 17.62, fix(V(ZX + 3.5, 0.55, 0.9), V(ZX + 3.3, 0.55, 1.0), V(ZX - 7, 4, -2), V(ZX - 4, 10, -0.5), 56), {}],
  [17.62, 18.38, fix(V(RP.x + 3.7, 2.45, RP.z + 1.0), V(RP.x + 3.5, 2.45, RP.z + 1.0), V(RP.x - 0.2, 2.0, RP.z - 0.02), V(RP.x - 0.2, 2.0, RP.z - 0.02), 44), {}],   // hinter ihm hebt der Kran schon an
  [18.38, 19.3, (u, p) => ({ pos: V(ZX + 7, 0.8, 0.6), tgt: V(ZX, 1.2 + liftY(p) * 0.85, BZ), fov: 50 }), {}],
  [19.3, 21.46, fix(V(TB.x + 13, 3.5, TB.z - 25), V(TB.x + 9, 9.5, TB.z - 19), V(TB.x, 9, TB.z - 3), V(TB.x, 9.5, TB.z - 4), 48), { whip: 1 }],
  [21.46, 22.77, fix(V(RP.x + 1.0, 2.5, RP.z - 3.3), V(RP.x + 0.95, 2.5, RP.z - 3.0), V(RP.x, 2.12, RP.z), V(RP.x, 2.12, RP.z), 38), {}],
  [22.77, 24.24, (u, p) => { const c = HP(); return { pos: c.clone().add(V(3.8 - 0.2 * u, 1.4, -1.7)), tgt: c.clone().add(V(1.1, 1.15, 0.3)), fov: 36 }; }, {}],
  [24.24, 25.15, fix(V(TB.x + 16, 5, TB.z - 30), V(TB.x + 15, 5.5, TB.z - 29), V(TB.x, 9, TB.z), V(TB.x, 9.5, TB.z), 50), {}],
  [QUIZ, LIKE, u => FIG.kameraGesicht(walk, { D: lerp(3.0, 2.7, ease(u)), fov: 44, px: 430 }), { whip: 1 }],                                       // Quiz: Rüdiger unter den Antworten, reagiert mit
  [LIKE, PE + 1, u => FIG.kameraGesicht(walk, { D: lerp(4.2, 2.7, ease(u * 1.15)), fov: 44, px: lerp(500, 445, ease(u * 1.15)) }), { whip: 1 }],
];
function shotAt(p) { for (const s of shots) if (p >= s[0] && p < s[1]) return s; return shots[shots.length - 1]; }

// Untertitel [p0, p1, Text, Hervorhebungen]
const caps = [
  [0.0, 1.28, 'DAS IST RÜDIGER.', ['RÜDIGER.']],
  [1.28, 2.72, 'SCHEISS RÜDIGER.', ['SCHEISS']],
  [2.72, 4.0, 'CHAOS-LEVEL 2.', ['CHAOS-LEVEL']],
  [4.0, 5.36, 'RÜDIGER WILL GLÜHWEIN.', ['GLÜHWEIN.']],
  [5.36, 6.08, 'NUR KURZ.', ['KURZ.']],
  [6.08, 7.28, 'UND SCHEISS RÜDIGER PARKT', ['SCHEISS']],
  [7.28, 8.52, 'SEINEN SCHEISS KOMBI', ['KOMBI']],
  [8.52, 10.16, 'AUF DEM BEHINDERTEN&shy;PARKPLATZ.', ['BEHINDERTEN&shy;PARKPLATZ.']],
  [10.16, 11.7, 'MERKT DOCH KEINER.', ['KEINER.']],
  [11.7, 12.76, 'FRAU BERG MIT AUSWEIS', ['AUSWEIS']],
  [12.76, 13.73, 'KOMMT NICHT REIN.', ['NICHT']],
  [13.73, 15.17, 'DAHINTER: STAU.', ['STAU.']],
  [15.17, 16.53, 'DER ABSCHLEPPER KOMMT.', ['ABSCHLEPPER']],
  [16.53, 17.62, 'DANN EIN KRAN!', ['KRAN!']],
  [17.62, 19.3, 'WEGEN SCHEISS RÜDIGER!', ['SCHEISS']],
  [19.3, 21.46, 'DER KOMBI HÄNGT JETZT AM WEIHNACHTSBAUM!', ['WEIHNACHTSBAUM!']],
  [21.46, 22.77, 'UND SCHEISS RÜDIGER?', ['SCHEISS']],
  [22.77, 24.24, '55 EURO.', ['55']],
  [24.24, 25.15, 'PLUS ABSCHLEPPEN.', ['ABSCHLEPPEN.']],
  [25.15, 26.56, 'PRÜFUNGSFRAGE:', []],
  [26.56, 28.88, 'WAS BRAUCHST DU FÜR DEN BEHINDERTEN&shy;PARKPLATZ?', ['BRAUCHST']],
  [28.88, 31.29, 'A, B, C ODER D?', []],
  [31.29, PE + 1, 'JEDER LIKE, JEDER KOMMENTAR UND JEDES ABO MACHT RÜDIGER MORGEN NOCH CRAZIER.', ['LIKE,', 'KOMMENTAR', 'ABO', 'CRAZIER.']],
];
const FONT = '"FF Inter"';
// Wörter mit &shy; dürfen an der Stelle mit Bindestrich getrennt werden
function splitW(text, maxW, size) { ctx.font = `900 ${size}px ${FONT}`; const out = []; for (const w of text.split(' ')) { if (!w.includes('&shy;')) { out.push(w); continue; } const full = w.replace('&shy;', ''); if (ctx.measureText(full).width <= maxW) out.push(full); else { const [a, b] = w.split('&shy;'); out.push(a + '-', b); } } return out; }
function wrapWords(words, maxW, size) { ctx.font = `900 ${size}px ${FONT}`; const lines = []; let cur = []; for (const w of words) { const test = [...cur, w].join(' '); if (ctx.measureText(test).width > maxW && cur.length) { lines.push(cur); cur = [w]; } else cur.push(w); } if (cur.length) lines.push(cur); return lines; }
function drawCaption(p) {
  const c = caps.find(c => p >= c[0] && p < c[1]); if (!c) return;
  const age = (p - c[0]) / SPEED; const pop = age < 0.1 ? 0.82 + age / 0.1 * 0.18 : 1;
  const quiz = p >= QUIZ;
  let base = quiz ? (c[2].length > 45 ? 60 : 76) : 90;
  const words = splitW(c[2], W - 160, base); const hl = c[3].flatMap(h => h.includes('&shy;') ? [h.replace('&shy;', ''), h.split('&shy;')[0] + '-', h.split('&shy;')[1]] : [h]);
  ctx.font = `900 ${base}px ${FONT}`; base *= Math.min(1, (W - 150) / Math.max(...words.map(w => ctx.measureText(w).width))); const size = base * pop; const lines = wrapWords(words, W - 160, size / pop);
  const lh = size * 1.1; let y = (quiz ? H * (p >= LIKE ? 0.32 : 0.305) : H * 0.62) - (lines.length - 1) * lh / 2;
  ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  for (const ln of lines) {
    ctx.font = `900 ${size}px ${FONT}`; const tw = ctx.measureText(ln.join(' ')).width; let x = W / 2 - tw / 2;
    for (const w of ln) { const ww = ctx.measureText(w + ' ').width; ctx.lineWidth = size * 0.2; ctx.strokeStyle = 'rgba(20,20,24,0.95)'; ctx.strokeText(w, x, y); ctx.fillStyle = hl.includes(w) ? '#ffcf1f' : '#ffffff'; ctx.fillText(w, x, y); x += ww; }
    y += lh;
  }
}
function roundRect(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function label(text, cx, cy, size, alpha = 1, bg = '#ff7a12', fg = '#ffffff') {
  ctx.save(); ctx.globalAlpha = alpha; ctx.font = `900 ${size}px ${FONT}`; ctx.textBaseline = 'middle';
  const tw = ctx.measureText(text).width; const pw = size * 0.55, ph = size * 0.42;
  cx = clamp(cx, tw / 2 + pw + 40, W - tw / 2 - pw - 40);
  roundRect(cx - tw / 2 - pw, cy - size / 2 - ph, tw + 2 * pw, size + 2 * ph, size * 0.35);
  ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 5; ctx.fillStyle = bg; ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.fillStyle = fg; ctx.fillText(text, cx - tw / 2, cy + size * 0.04); ctx.restore();
}
function popA(p, p0, p1) { if (p < p0 || p > p1) return 0; return Math.min(1, (p - p0) / 0.18, (p1 - p) / 0.18); }
function popS(p, p0) { const a = (p - p0) / SPEED; if (a < 0) return 0; if (a > 0.3) return 1; const k = a / 0.3; return 1 + Math.sin(k * Math.PI) * 0.12 * (1 - k) + (k < 0.4 ? (k / 0.4 - 1) * 0.2 : 0); }
function project(v) { const q = v.clone().project(camera); return [(q.x + 1) / 2 * W, (1 - q.y) / 2 * H]; }

function brand() {
  ctx.save(); ctx.font = `900 30px ${FONT}`; ctx.textBaseline = 'middle';
  const a = 'FAKTENFABRIK', b = 'RÜDIGER #7'; const wa = ctx.measureText(a).width, wb = ctx.measureText(b).width;
  const x = W / 2 - (wa + wb + 70) / 2, y = 205;
  roundRect(x - 18, y - 26, wa + 36, 52, 14); ctx.fillStyle = 'rgba(20,23,31,0.82)'; ctx.fill(); ctx.fillStyle = '#ffd33d'; ctx.fillText(a, x, y + 1);
  roundRect(x + wa + 52 - 18, y - 26, wb + 36, 52, 14); ctx.fillStyle = '#ff7a12'; ctx.fill(); ctx.fillStyle = '#ffffff'; ctx.fillText(b, x + wa + 52, y + 1);
  ctx.restore();
}
function drawLabels(p) {
  let al; const WH = ['#ffffff', '#1a1a1a'], RD = '#e8312a', BL = '#1f5fbf';
  if ((al = popA(p, 2.76, 4.0)) > 0) label('CHAOS-LEVEL 2', W / 2, 560, 108 * popS(p, 2.76), al, '#ff7a12');
  if (p >= 4.0 && p < QUIZ) label('CHAOS-LEVEL 2', 210, 290, 34, Math.min(1, (p - 4.0) / 0.3), '#ff7a12');
  if ((al = popA(p, 0.3, 1.28)) > 0) { const s = RX(p); const [x, y] = project(V(s.x, 3.1, s.z)); label('Rüdiger', x, clamp(y, 400, 1200), 58 * popS(p, 0.3), al); }
  if ((al = popA(p, 5.4, 6.08)) > 0) label('„Nur kurz.“', W / 2, 420, 60 * popS(p, 5.4), al, ...WH);
  if ((al = popA(p, 7.5, 8.52)) > 0) label('Alles voll. Fast alles.', W / 2, 420, 54 * popS(p, 7.5), al, ...WH);
  if ((al = popA(p, 8.9, 10.16)) > 0) label('Nur mit Parkausweis', W / 2, 420, 56 * popS(p, 8.9), al, BL);
  if ((al = popA(p, 10.2, 11.7)) > 0) { const [x0, y] = project(walk.position.clone().add(V(0, 2.75, 0))); label('„Merkt doch keiner.“', x0, clamp(y, 400, 1150), 52 * popS(p, 10.2), al, ...WH); }
  if ((al = popA(p, 11.9, 12.76)) > 0) label('Frau Berg', W / 2, 420, 58 * popS(p, 11.9), al, BL);
  if ((al = popA(p, 12.9, 13.73)) > 0) label('Parkausweis ✓', W / 2, 420, 58 * popS(p, 12.9), al, BL);
  if ((al = popA(p, 14.1, 15.17)) > 0) label('TÜÜÜT!', W / 2, 430, 74 * popS(p, 14.1), al, RD);
  if ((al = popA(p, 17.9, 19.3)) > 0 && p < 18.38) label('schlürf', 820, 560, 54 * popS(p, 17.9), al, ...WH);
  if ((al = popA(p, 19.7, 21.46)) > 0) label('Schönste Kugel des Jahres', W / 2, 420, 52 * popS(p, 19.7), al, RD);
  if ((al = popA(p, 21.75, 22.77)) > 0) label('„Wo ist mein Kombi?“', W / 2, 420, 54 * popS(p, 21.75), al, ...WH);
  if ((al = popA(p, 24.3, 25.15)) > 0) label('+ Abschleppkosten', W / 2, 430, 60 * popS(p, 24.3), al, RD);
  if ((al = popA(p, QUIZ, LIKE)) > 0) label('Prüfungsfrage', W / 2, 388, 62, al, '#ffd33d', '#1a1a1a');
  if ((al = popA(p, 31.33, PE + 1)) > 0) { label('Morgen: Chaos-Level 3?', W / 2, 322, 54 * popS(p, 31.33), al, '#ff7a12'); label('👍 Like · 💬 Kommentar · ➕ Abo', W / 2, 420, 38, al, ...WH); }
  const opts = [[28.88, 'A', 'Parkausweis, gut sichtbar'], [29.44, 'B', 'Nur den Warnblinker'], [30.08, 'C', 'Nichts, wenn es 5 Minuten sind'], [30.8, 'D', 'Rüdigers Warnweste']];
  let oy = 770;
  for (const [ts, k, txt] of opts) {
    if (p < ts) { oy += 112; continue; } const a = Math.min(1, (p - ts) / 0.18);
    ctx.save(); ctx.globalAlpha = a; const x0 = 90, w = W - 180, h = 96; const yy = oy + (1 - a) * 20;
    roundRect(x0, yy, w, h, 26); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 4; ctx.fillStyle = 'rgba(255,255,255,0.97)'; ctx.fill(); ctx.shadowColor = 'transparent';
    roundRect(x0 + 14, yy + 14, 68, 68, 18); ctx.fillStyle = '#ff7a12'; ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.font = `900 46px ${FONT}`; ctx.textBaseline = 'middle'; ctx.textAlign = 'center'; ctx.fillText(k, x0 + 48, yy + h / 2 + 2);
    ctx.textAlign = 'left'; ctx.fillStyle = '#1a1a1a'; ctx.font = `800 40px ${FONT}`; ctx.fillText(txt, x0 + 104, yy + h / 2 + 2, w - 124);
    ctx.restore(); oy += 112;
  }
}

// ---------- Bild
window.renderFrame = function (t) {
  const p = t * SPEED;
  const s = shotAt(p);
  hemi.intensity = 1.2; sun.intensity = 2.0;
  updateVehicles(p); updateRuedi(p); updateWelt(p);
  const u = clamp((p - s[0]) / (Math.min(s[1], PE) - s[0]), 0, 1); const cam = s[2](u, p); const opt = s[3] || {};
  camera.position.copy(cam.pos); VK.zeichne(cam.pos); camera.fov = cam.fov || 38; camera.near = 0.08; camera.far = 3000; camera.updateProjectionMatrix(); camera.lookAt(cam.tgt); camera.updateMatrixWorld();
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
window.DUR = DUR; window.SPEED = SPEED; window.SHOTS = shots.map(s => [s[0], s[1], !!(s[3] || {}).whip]);
window.ready = Promise.resolve(true);
