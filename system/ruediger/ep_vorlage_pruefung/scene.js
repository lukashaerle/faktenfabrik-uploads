// VORLAGE „Rüdiger als Prüfungsfrage“ (14-Tage-Test T14, Folge 8 vom 23.12.2026: Spielstraße). Figuren v5. Anleitung: system/t14/README.md, Abschnitt 4.
// Reihenfolge beim Anpassen: words.json ablegen -> T-Zeilen (Wörter) -> Welt -> rState (Weg) -> rueGesicht (Mimik) -> shots -> caps -> drawLabels -> ton.json
import * as THREE from 'three';
import { buildCityFns } from '../city.js';
import * as FIG from '../figuren.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const W = 1080, H = 1920;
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
const camera = new THREE.PerspectiveCamera(38, W / H, 0.5, 3000);
const hemi = new THREE.HemisphereLight('#dfeeff', '#8a9a6a', 1.45); scene.add(hemi);
const sun = new THREE.DirectionalLight('#ffe7c4', 2.8);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.4; sun.shadow.radius = 3;
scene.add(sun); scene.add(sun.target);

const C = buildCityFns(THREE, scene);
const { S, R, ROADW, LANE, lam, rnd } = C;
C.buildGround(0, 0, 6000);
C.buildCity(0, 0, R, true);


FIG.umgebung(renderer, scene, .5);

// ---------- Zeiten: P = Sekunde in der Aufnahme (vo.mp3), Videozeit = P / SPEED
const EP = new URLSearchParams(location.search).get('ep') || 'ep_vorlage_pruefung';                                        // eigener Ordner
const WD = (await (await fetch(`./${EP}/words.json`)).json()).words.filter(w => !/^\[/.test(w.text));
const nrm = s => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const wt = (w, ab = 0, n = 0) => { let k = 0; for (const q of WD) if (q.start >= ab && nrm(q.text).startsWith(nrm(w)) && k++ === n) return q.start; throw new Error('Wort fehlt: ' + w); };
const SPEED = 1.06, HALT = 2.0, PV = WD[WD.length - 1].end, DUR = Math.round((PV / SPEED + HALT) * 30) / 30, PE = DUR * SPEED;
const T = {}; T.so = wt('Sonntag'); T.sch = wt('Blaues'); T.kin = wt('spielende'); T.du = wt('Du'); T.vor = wt('vor', T.du); T.sr1 = wt('Scheiß'); T.haus = wt('Rüdiger', T.sr1 + 1); T.herd = wt('Auf', T.haus); T.also = wt('Also'); T.gas = wt('voll', T.also); T.merkt = wt('Merkt');
T.s1 = wt('Schneemann'); T.dn = wt('Dann', T.s1); T.s2 = wt('einer', T.dn); T.dk = wt('Dann', T.s2); T.kr = wt('Briefkasten'); T.kg = wt('Die', T.kr); T.hal = wt('halten'); T.zehn = wt('Zehn');
T.r2 = wt('Runde', T.zehn); T.bae = wt('Der', T.r2); T.r3 = wt('Runde', T.bae); T.tri = wt('plötzlich'); T.r4 = wt('Runde', T.tri); T.heli = wt('Ein', T.r4); T.gp = wt('Das', T.heli); T.gro = wt('Große'); T.wer = wt('Und', T.gp); T.erna = wt('Oma'); T.mit = wt('Mit', T.erna);
T.und = wt('Und', T.mit); T.st = wt('Steckt'); T.ko = wt('Kostet'); T.q = wt('Also', T.ko); T.wie = wt('Wie', T.q); T.A = wt('A', T.wie + .5); T.B = wt('B', T.A + .3); T.C = wt('C', T.B + .8); T.D = wt('D', T.C + 1.2); T.ch = wt('Chaos'); T.like = wt('Jeder');
window.TT = T;
const hold = v => v;
// ---------- Straße: Südblock vorn frei (Gehweg, Schneewall, Tribüne), Häuser dahinter bleiben; Winter statt Sommerwiese
scene.traverse(o => { const c = o.material && o.material.color; if (!c) return; const h = c.getHexString(); if (h === '8fbf5a' || h === '7fb24e') c.set('#e9f0f6'); if (h === '4f9a3a') c.set('#cfe0e6'); if (h === 'c9c3b6') c.set('#dfe3e6'); });
{ const ims = scene.children.filter(o => o.isInstancedMesh), hm = ims.find(o => o.material.map), rm = ims.find(o => o !== hm && o.count === hm.count && o.geometry.type === 'CylinderGeometry');
  const a = new THREE.Matrix4(), p = new THREE.Vector3(), z0 = new THREE.Matrix4().makeScale(0, 0, 0);
  for (let i = 0; i < hm.count; i++) { hm.getMatrixAt(i, a); p.setFromMatrixPosition(a); if (p.x > 4 && p.x < 40 && p.z > -40 && p.z < 27 && Math.abs(p.z) > 5) { hm.setMatrixAt(i, z0); rm.setMatrixAt(i, z0); } }
  for (const o of ims) if (o !== hm && o !== rm && (o.geometry.type === 'IcosahedronGeometry' || (o.geometry.type === 'CylinderGeometry' && o.count < hm.count))) for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, a); p.setFromMatrixPosition(a); if (p.x > 4 && p.x < 40 && p.z > 5 && p.z < 24) o.setMatrixAt(i, z0); } }


// ---------- Hilfen
function mesh(g, c, o = {}) { const m = new THREE.Mesh(g, typeof c === 'string' ? lam(c) : c); m.castShadow = o.cast !== false; m.receiveShadow = true; return m; }
const ease = t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
function canvasTex(w, h, fn) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); fn(g, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
const FF = '"FF Inter"';


const rCar = FIG.kombi(); scene.add(rCar);
const rod = (a, b, r, mat) => { const d = b.clone().sub(a), m = new THREE.Mesh(new THREE.CapsuleGeometry(r, d.length(), 4, 10), mat); m.position.copy(a).add(b).multiplyScalar(.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); return m; };
const BCOL = ['#ffe27a', '#ff5a4a', '#6fe08a', '#7db8ff'].map(c => new THREE.Color(c));
const PAL = ['#d9483b', '#2f6fd6', '#3aa35b', '#e8a13a', '#1f9ab0', '#c74f8a', '#4a4f5a', '#7d5bd0'], HUT = ['#e8312a', '#ffffff', '#2b8f80', '#ffcf1f', null, '#2f6fd6'];
const walkP = (g, ph, amp = 0.5) => { const s = Math.sin(ph) * amp, u = g.userData; u.leg[0].rotation.z = s; u.leg[1].rotation.z = -s; u.arm[0].rotation.set(0, 0, -s); u.arm[1].rotation.set(0, 0, s); };
const mk = i => { const g = FIG.person({ i, q: .5 }); scene.add(g); return g; };
const puffTex = canvasTex(128, 128, g => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,0.95)'); r.addColorStop(0.5, 'rgba(255,255,255,0.5)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
function bude(x, z, text, c1, rotY = 0) {
  const g = new THREE.Group(); g.position.set(x, 0.35, z); g.rotation.y = rotY; scene.add(g);
  const b = mesh(new THREE.BoxGeometry(2.9, 1.05, 1.5), '#8e5c2a'); b.position.y = 0.52; g.add(b); const bk = mesh(new THREE.BoxGeometry(2.9, 1.3, 0.1), '#6f4520'); bk.position.set(0, 1.65, 0.7); g.add(bk); const li = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 1.1), new THREE.MeshBasicMaterial({ color: '#ffd98a' })); li.rotation.y = Math.PI; li.position.set(0, 1.65, 0.63); g.add(li);
  for (const q of [-1.38, 1.38]) { const p = mesh(new THREE.BoxGeometry(0.12, 1.4, 0.12), '#6f4520'); p.position.set(q, 1.7, -0.66); g.add(p); } const co = mesh(new THREE.BoxGeometry(3.1, 0.1, 0.45), '#c99350'); co.position.set(0, 1.08, -0.85); g.add(co);
  const tx = canvasTex(512, 128, (q, w, h) => { for (let i = 0; i < 8; i++) { q.fillStyle = i % 2 ? '#ffffff' : c1; q.fillRect(i * 64, 0, 64, h); } }); for (const s of [1, -1]) { const r = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.1, 1.2), new THREE.MeshLambertMaterial({ map: tx })); r.position.set(0, 2.68, s * 0.5); r.rotation.x = s * 0.5; r.castShadow = true; g.add(r); }
  const sg = canvasTex(768, 150, (q, w, h) => { q.fillStyle = '#3a1d10'; q.fillRect(0, 0, w, h); q.fillStyle = '#ffe9b0'; q.font = `900 112px ${FF}`; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(text, w / 2, h / 2 + 6, 730); }); const s = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 0.57), new THREE.MeshBasicMaterial({ map: sg })); s.rotation.y = Math.PI; s.position.set(0, 2.63, -1.17); g.add(s);
  const v = FIG.person({ i: 7, koch: true }); scene.remove(v); v.scale.setScalar(.9); v.position.set(0, 0.06, 0.12); v.rotation.y = Math.PI / 2; g.add(v); v.userData.arm[0].rotation.z = 1.2;
  return g;
}

// ---------- Welt
const duCar = FIG.wagen({ farbe: '#b8140e', dach: -1.15, holz: false, traeger: false, kz: 'DU 1', lehne: .4, kopfst: false }); scene.add(duCar);
// „Du“ am Steuer (von hinten zu sehen): Figur ohne Beine, Hände am Lenkrad
{ const d = FIG.person({ i: 6 }); d.scale.setScalar(.9); d.position.set(0, .04, -.35); d.userData.leg.forEach(l => l.visible = false); d.userData.arm.forEach(a => a.rotation.z = 1.25); duCar.add(d); duCar.userData.du = d; }
// Rüdiger lehnt sich aus dem Fenster (Drehpunkt Hüfte), k = 0..1
function lehnen(k) { const r = rCar.userData.rued, th = -.92 * k, h = .855; r.rotation.set(th, 1.0 * k, 0); r.position.set(0, .19 + h - h * Math.cos(th), -.35 - h * Math.sin(th)); }
const FINISH = 36, ST = { x: 29.5, z: 8.4 };                                  // Ziellinie, Riesen-Schneemann
// Schild: vorn die Schrift, hinten graues Blech. hinten = 'text': Banner, das von beiden Seiten lesbar ist. Nie DoubleSide mit Text: Von hinten steht die Schrift spiegelverkehrt im Bild.
function tafel(tex, w, h, basic = true, hinten = 'blech') { const g = new THREE.PlaneGeometry(w, h), m = new THREE.Mesh(g, basic ? new THREE.MeshBasicMaterial({ map: tex }) : new THREE.MeshLambertMaterial({ map: tex })), r = new THREE.Mesh(g, hinten === 'text' ? m.material : new THREE.MeshLambertMaterial({ color: '#a3a9b0' })); r.rotation.y = Math.PI; r.position.z = -.012; m.add(r); return m; }
// Blaues Schild (Zeichen 325.1, eigene vereinfachte Zeichnung): Haus, Auto, Erwachsener, Kind mit Ball
{ const t = canvasTex(1024, 680, (g, w, h) => { g.fillStyle = '#1756b0'; rr(g, 0, 0, w, h, 50); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 16; rr(g, 20, 20, w - 40, h - 40, 36); g.stroke(); g.fillStyle = '#fff'; g.strokeStyle = '#fff'; g.lineCap = 'round';
    g.beginPath(); g.moveTo(640, 330); g.lineTo(790, 200); g.lineTo(940, 330); g.lineTo(940, 560); g.lineTo(640, 560); g.closePath(); g.fill(); g.fillStyle = '#1756b0'; g.fillRect(760, 420, 60, 140); g.fillStyle = '#fff';
    rr(g, 380, 480, 210, 60, 20); g.fill(); g.beginPath(); g.moveTo(420, 485); g.lineTo(450, 430); g.lineTo(530, 430); g.lineTo(560, 485); g.fill(); for (const x of [430, 545]) { g.beginPath(); g.arc(x, 545, 24, 0, 7); g.fill(); }
    const fig = (x, y, s) => { g.lineWidth = 34 * s; g.beginPath(); g.arc(x, y - 150 * s, 32 * s, 0, 7); g.fill(); g.beginPath(); g.moveTo(x, y - 100 * s); g.lineTo(x, y); g.lineTo(x - 45 * s, y + 110 * s); g.moveTo(x, y); g.lineTo(x + 50 * s, y + 105 * s); g.stroke(); g.lineWidth = 24 * s; g.beginPath(); g.moveTo(x - 60 * s, y - 20 * s); g.lineTo(x, y - 85 * s); g.lineTo(x + 65 * s, y - 40 * s); g.stroke(); };
    fig(150, 390, 1.35); fig(300, 455, .85); g.beginPath(); g.arc(300, 250, 26, 0, 7); g.fill(); });
  const p = mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.4, 10), '#9aa1a9'); p.position.set(9.6, 2.0, 5.7); scene.add(p); const s = tafel(t, 1.9, 1.26); s.rotation.y = -Math.PI / 2 - 0.25; s.position.set(9.53, 3.1, 5.68); scene.add(s); }
// Schneewall am Gehweg
{ const n = 90, im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.62, 10, 8), lam('#ffffff'), n), m = new THREE.Matrix4(), q = new THREE.Quaternion(); for (let i = 0; i < n; i++) { const s = 0.75 + 0.5 * rnd(); m.compose(V(11.5 + i * 0.15 + (rnd() - .5) * .3, 0.5 + 0.22 * (i % 3), 5.75 + (rnd() - .5) * .35), q, V(s, s * .85, s)); im.setMatrixAt(i, m); } im.castShadow = im.receiveShadow = true; scene.add(im); }
// Schneemann (Einzelteile fliegen)
function schneemann(s = 1) { const g = new THREE.Group(), T3 = []; const add = (m, y, x = 0) => { m.position.set(x, y, 0); g.add(m); T3.push({ m, y, x }); return m; };
  add(mesh(new THREE.SphereGeometry(0.62, 18, 14), '#ffffff'), 0.52); add(mesh(new THREE.SphereGeometry(0.46, 18, 14), '#ffffff'), 1.35); const k = new THREE.Group(); k.add(mesh(new THREE.SphereGeometry(0.33, 18, 14), '#ffffff')); const n = mesh(new THREE.ConeGeometry(0.06, 0.4, 10), '#ff8a1f'); n.rotation.z = Math.PI / 2; n.position.set(-0.48, 0, 0); k.add(n); for (const z of [.12, -.12]) { const e = mesh(new THREE.SphereGeometry(0.045, 8, 6), '#15151a'); e.position.set(-0.3, .1, z); k.add(e); } add(k, 1.98);
  const h = new THREE.Group(); const a = mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.06, 20), '#1d2430'), b = mesh(new THREE.CylinderGeometry(0.26, 0.28, 0.42, 20), '#1d2430'); b.position.y = .22; h.add(a, b); add(h, 2.28); { const B = new FIG.Bau(), q = Array.from({ length: 12 }, (_, i) => V(.3 * Math.cos(i / 12 * 6.283), 0, .3 * Math.sin(i / 12 * 6.283))); B.add('strick', FIG.schlauch(q, [.085], { zu: true, n: 10, m: 40 }), v => Math.floor(Math.atan2(v.z, v.x) * 5 + 40) % 2 ? '#e8312a' : '#ffffff').add('strick', FIG.schlauch([V(-.28, 0, .1), V(-.42, -.2, .14), V(-.45, -.45, .16)], [.07, .08, .085], { n: 10, m: 10, fl: [1, .4] }), '#e8312a'); for (const z of [1, -1]) { B.add('matt', FIG.schlauch([V(0, -.28, z * .38), V(-.1, -.1, z * .7), V(-.15, .1, z * 1.0)], [.03, .024, .014], { n: 6, m: 10 }), '#6b4526'); B.add('matt', FIG.schlauch([V(-.11, -.05, z * .8), V(-.22, .1, z * .86)], [.016, .008], { n: 5, m: 4 }), '#6b4526'); } add(B.fertig(), 1.7); for (let i = 0; i < 5; i++) { const e = mesh(new THREE.SphereGeometry(.034, 8, 6), '#15151a'), a = -.5 + i * .25; e.position.set(-.29 + Math.abs(a) * .06, -.13 + Math.abs(a) * .1, a * .3); k.add(e); } } g.scale.setScalar(s); scene.add(g); return { g, T3 }; }
const flug = (sm, t, t0, dir) => { const u = t - t0; sm.T3.forEach((q, i) => { if (u <= 0) { q.m.position.set(q.x, q.y, 0); q.m.rotation.set(0, 0, 0); return; } const vx = 5 + 2.2 * i, vy = 5 + 1.7 * i, vz = dir * (-1.2 + 1.1 * i); q.m.position.set(q.x + vx * u, Math.max(.3, q.y + vy * u - 6.5 * u * u), vz * u); q.m.rotation.set(u * 3 * (i + 1), u * 2, -u * 6); }); sm.g.visible = u < 2.6; };
const S1 = schneemann(); S1.g.position.set(19.5, 0.05, 3.5); const S2 = schneemann(1.12); S2.g.position.set(26, 0.05, 3.5);
// Briefkasten der Familie Krause
const bk = new THREE.Group(); scene.add(bk); { const p = mesh(new THREE.BoxGeometry(.1, 1.2, .1), '#7a5233'); p.position.y = .6; bk.add(p); const b = mesh(new RoundedBoxGeometry(.55, .55, .85, 3, .08), '#c23b2e'); b.position.y = 1.4; bk.add(b); const t = canvasTex(512, 220, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#1a1a1a'; g.font = `900 120px ${FF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('KRAUSE', w / 2, h / 2 + 6, 470); }); const f = tafel(t, .72, .31); f.rotation.y = -Math.PI / 2; f.position.set(-.285, 1.36, 0); bk.add(f); const f2 = tafel(t, .72, .31); f2.rotation.y = Math.PI / 2; f2.position.set(.285, 1.36, 0); bk.add(f2); }
const BK0 = V(32.6, .05, 3.7); const briefe = Array.from({ length: 12 }, (_, i) => { const m = mesh(new THREE.BoxGeometry(.34, .02, .22), i % 3 ? '#ffffff' : '#ffe9b0'); scene.add(m); return m; });
// Schneespritzer hinter Rüdiger
const spr = Array.from({ length: 26 }, (_, i) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, color: '#ffffff', transparent: true, depthWrite: false })); s.userData.i = i; scene.add(s); return s; });
// Kinder
const kids = [0, 1, 2, 3, 4].map(i => { const g = FIG.person({ kind: true, i }); scene.add(g); const t = canvasTex(256, 256, (c, w) => { c.fillStyle = '#ffffff'; rr(c, 0, 0, w, w, 30); c.fill(); c.strokeStyle = '#e8312a'; c.lineWidth = 16; rr(c, 10, 10, w - 20, w - 20, 24); c.stroke(); c.fillStyle = '#1a1a1a'; c.font = `900 170px ${FF}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('10', w / 2, w / 2 + 10); }); const s = tafel(t, .95, .95); s.rotation.y = Math.PI / 2; s.position.x = 0; s.position.y = 1.0; const sg = new THREE.Group(); sg.position.set(.12, 2.02, 0); for (const z of [.31, -.31]) { const st = mesh(new THREE.CylinderGeometry(.022, .022, .75, 8), '#a8743c'); st.position.set(-.03, .28, z); sg.add(st); } const rk = mesh(new THREE.BoxGeometry(.02, .97, .97), '#b9b2a4'); rk.position.set(-.018, 1.0, 0); sg.add(rk, s); g.add(sg); g.userData.sign = sg; return g; });
const ball = mesh(new THREE.SphereGeometry(.24, 16, 12), '#ff7a12'); scene.add(ball);
// Bäcker mit Kartenbude, Zuschauer, Tribüne
const kasse = bude(14.2, 10.2, 'TICKETS', '#e8a13a'); {  for (let i = 0; i < 4; i++) { const r = mesh(new THREE.SphereGeometry(.13, 10, 8), '#c98f4e'); r.scale.set(1.4, .8, 1); r.position.set(-1.0 + i * .32, 1.2, -.85); kasse.add(r); } }
{ const t = canvasTex(512, 420, (g, w, h) => { g.fillStyle = '#23302a'; rr(g, 0, 0, w, h, 26); g.fill(); g.strokeStyle = '#a8743c'; g.lineWidth = 26; rr(g, 13, 13, w - 26, h - 26, 20); g.stroke(); g.fillStyle = '#fbf7ea'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 92px ${FF}`; g.fillText('1 KARTE', w / 2, 128); g.fillStyle = '#ffd33d'; g.font = `900 78px ${FF}`; g.fillText('= 2 BRÖTCHEN', w / 2, 282, 430); }); const preistafel = tafel(t, .8, .66); preistafel.rotation.y = Math.PI; preistafel.position.set(-.66, 1.76, .58); kasse.add(preistafel); }
const schl = Array.from({ length: 6 }, (_, i) => { const g = mk(i * 2 + 1); g.position.set(14.0 + (i % 2) * .5 - i * .1, .35, 8.4 - i * .32); g.position.x = 13.4 + i * .75; g.position.z = 8.5; g.rotation.y = i < 3 ? -Math.PI / 2 : Math.PI; return g; });
const trib = new THREE.Group(); trib.position.set(22, .35, 9.4); scene.add(trib); const fans = [];
for (let r = 0; r < 4; r++) { const b = mesh(new THREE.BoxGeometry(9.6, .7 * (r + 1), 1.3), r % 2 ? '#c9ced4' : '#aab2bb'); b.position.set(0, .35 * (r + 1), r * 1.3); trib.add(b); for (let i = 0; i < 8; i++) { const g = mk(r * 5 + i * 3 + 1); scene.remove(g); g.position.set(-4.1 + i * 1.17, .7 * (r + 1), r * 1.3); g.rotation.y = Math.PI / 2; trib.add(g); g.userData.i = r * 8 + i; fans.push(g); } }
{ const t = canvasTex(1400, 170, (g, w, h) => { g.fillStyle = '#e8312a'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = `900 112px ${FF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('MERKT DOCH KEINER!', w / 2, h / 2 + 6); }); const s = tafel(t, 9.6, 1.15); s.rotation.y = Math.PI; s.position.set(0, 5.6, 4.6); trib.add(s); for (const x of [-4.7, 4.7]) { const p = mesh(new THREE.BoxGeometry(.16, 6.2, .16), '#5b636d'); p.position.set(x, 3.1, 4.7); trib.add(p); } }
// Zielbogen und Ziellinie
const ziel = new THREE.Group(); scene.add(ziel);
{ const t = canvasTex(1600, 260, (g, w, h) => { g.fillStyle = '#ffd33d'; g.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) for (let j = 0; j < 2; j++) { g.fillStyle = (i + j) % 2 ? '#111' : '#fff'; g.fillRect(i * 40, j * 24, 40, 24); g.fillRect(i * 40, h - 48 + j * 24, 40, 24); } g.fillStyle = '#111'; g.font = `900 112px ${FF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('GROSSER PREIS VON RÜDIGER', w / 2, h / 2 + 6, 1520); });
  const s = tafel(t, 10.6, 1.72, true, 'text'); s.rotation.y = -Math.PI / 2; s.position.set(FINISH, 5.6, 0); ziel.add(s); for (const z of [-5.35, 5.35]) { const p = mesh(new THREE.BoxGeometry(.3, 6.5, .3), '#e8312a'); p.position.set(FINISH + .1, 3.25, z); ziel.add(p); }
  const lt = canvasTex(256, 1024, (g) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 16; j++) { g.fillStyle = (i + j) % 2 ? '#15171c' : '#ffffff'; g.fillRect(i * 64, j * 64, 64, 64); } }); const l = tafel(lt, 1.8, 9.6, false); l.rotation.x = -Math.PI / 2; l.position.set(FINISH, .09, 0); l.receiveShadow = true; ziel.add(l); }
// Hubschrauber mit Pilot und Kameramann
const heli = new THREE.Group(); scene.add(heli); let rotor, rotor2;
{ const B = new FIG.Bau(), WS = '#f3f4f6', RT = '#d8202a', S = FIG.schlauch;
  B.add('lack', S([V(-2.05, .32, 0), V(-1.65, .22, 0), V(-1.1, .04, 0), V(-.7, -.06, 0)], [.36, .92, 1.27, 1.24], { n: 40, m: 34 }), v => v.y < -.42 ? RT : v.y < -.34 ? '#ffd33d' : WS).add('lack', S([V(-1.7, .38, 0), V(-3.2, .6, 0), V(-5.0, .82, 0)], [.36, .22, .12], { n: 18, m: 20 }), WS).add('lack', S([V(-4.75, .8, 0), V(-5.0, 1.35, 0), V(-5.3, 1.75, 0)], [.34, .26, .16], { n: 14, m: 12, fl: [.22, 1] }), RT).add('lack', S([V(-4.2, .72, -.75), V(-4.2, .72, .75)], [.2], { n: 12, m: 8, fl: [1, .2] }), RT);
  B.add('matt', S([V(0, 1.05, 0), V(0, 1.62, 0)], [.2, .1], { n: 14, m: 6 }), '#3a3f47').add('lack', S([V(-1.0, 1.0, 0), V(-.1, 1.18, 0), V(.5, 1.0, 0)], [.18, .34, .16], { n: 18, m: 14 }), RT);
  for (const z of [.95, -.95]) { B.add('metall', S([V(1.75, -1.55, z), V(1.45, -1.78, z), V(-1.4, -1.78, z), V(-1.7, -1.72, z)], [.055], { n: 10, m: 30 }), '#c9cfd5'); for (const x of [.75, -.85]) B.add('metall', S([V(x, -1.05, z * .6), V(x, -1.45, z * .95), V(x, -1.76, z)], [.045], { n: 9, m: 10 }), '#c9cfd5'); }
  for (const a of [-.62, 0, .62]) B.add('matt', S(Array.from({ length: 9 }, (_, i) => { const t = -.15 + i / 8 * 1.95; return V(.55 + 1.5 * Math.sin(t) * Math.cos(a), -.08 + 1.16 * Math.cos(t), 1.16 * Math.sin(t) * Math.sin(a) * 1.35); }), [.03], { n: 8, m: 26 }), RT);
  // Türöffnung zur Kamera
  B.add('matt', FIG.kugel(28), '#23262c', { p: V(-.62, .0, -1.0), s: [.5, .84, .3] }).add('metall', S(Array.from({ length: 14 }, (_, i) => { const a = i / 14 * 6.283, x = .52 * Math.cos(a), y = .87 * Math.sin(a); return V(-.62 + x, y, -Math.sqrt(1.3 * 1.3 - y * y) + .03 + .12 * Math.max(0, x) ** 2); }), [.035], { zu: true, n: 8, m: 50 }), '#c9cfd5'); B.fertig(heli);
  const gm = FIG.M.klar.clone(); gm.opacity = .3; gm.color.set('#bfe2f7'); const gl = new THREE.Mesh(FIG.kugel(36), gm); gl.scale.set(1.5, 1.16, 1.16); gl.position.set(.55, -.08, 0); heli.add(gl); { const Q = new FIG.Bau(); Q.add('lack', new THREE.SphereGeometry(1, 36, 14, 0, 6.2832, 1.92, 1.2216), v => v.y > -.42 ? '#ffd33d' : RT, { p: V(.55, -.08, 0), s: [1.515, 1.175, 1.175] }).add('stoff', new RoundedBoxGeometry(.2, .95, .62, 4, .08), '#5a4636', { p: V(.66, -.35, -.3), r: [0, 0, .1] }).add('matt', new RoundedBoxGeometry(.3, .3, 1.2, 4, .08), '#22252b', { p: V(1.62, -.42, 0) }); Q.fertig(heli); }
  const muschel = p => { const Q = new FIG.Bau(), k = p.userData.kopf; Q.add('matt', S(Array.from({ length: 9 }, (_, i) => { const a = i / 8 * Math.PI; return V(-.01, .3 * Math.sin(a) + .02, .3 * Math.cos(a)); }), [.022], { n: 8, m: 20 }), '#16181c'); for (const z of [.29, -.29]) Q.add('matt', FIG.kugel(16), '#22252b', { p: V(-.01, 0, z), s: [.085, .1, .05] }); Q.add('matt', S([V(.02, -.06, -.3), V(.22, -.17, -.2), V(.29, -.15, -.07)], [.01, .009, .02], { n: 6, m: 12 }), '#16181c'); Q.fertig(k); };
  const pi = FIG.person({ i: 5 }); pi.scale.setScalar(.84); pi.position.set(.95, -1.42, -.3); pi.userData.leg.forEach(l => l.visible = false); pi.userData.arm.forEach(a => a.rotation.z = 1.15); muschel(pi); heli.add(pi);
  const ka = FIG.person({ i: 9 }); ka.scale.setScalar(.84); ka.position.set(-.62, -1.3, -1.5); ka.rotation.y = Math.PI / 2; ka.userData.leg.forEach((l, i) => { l.rotation.z = 1.05 + .16 * i; }); ka.userData.arm[0].rotation.z = 1.75; ka.userData.arm[1].rotation.z = 1.75; muschel(ka); heli.add(ka); heli.userData.ka = ka;
  { const C2 = new FIG.Bau(); C2.add('matt', new RoundedBoxGeometry(.62, .3, .24, 3, .04), '#24272d', { p: V(.52, 1.95, .34) }).add('matt', S([V(.8, 1.95, .34), V(.98, 1.95, .34)], [.1, .13], { n: 18, m: 6 }), '#15171b').add('glanz', FIG.kugel(16), '#2c5aa0', { p: V(1.06, 1.95, .34), s: [.04, .1, .1] }).add('glanz', FIG.kugel(10), '#ff2a2a', { p: V(.72, 2.13, .34), s: .03 }).add('matt', S([V(.35, 2.1, .34), V(.5, 2.2, .34), V(.66, 2.1, .34)], [.022], { n: 7, m: 10 }), '#15171b'); C2.fertig(ka); }
  rotor = new THREE.Group(); rotor.position.y = 1.64; heli.add(rotor); { const Q = new FIG.Bau(); for (const a of [0, Math.PI / 2]) Q.add('matt', new RoundedBoxGeometry(8.2, .05, .34, 2, .02), '#30353d', { r: [0, a, 0] }); Q.add('metall', FIG.kugel(16), '#c9cfd5', { s: [.2, .12, .2] }); Q.fertig(rotor); }
  rotor2 = new THREE.Group(); rotor2.position.set(-5.0, 1.2, -.18); heli.add(rotor2); { const Q = new FIG.Bau(); for (const a of [0, Math.PI / 2]) Q.add('matt', new RoundedBoxGeometry(1.5, .13, .04, 2, .015), '#30353d', { r: [0, 0, a] }); Q.fertig(rotor2); }
  const t = canvasTex(400, 180, (g, w, h) => { g.fillStyle = '#e8312a'; rr(g, 0, 0, w, h, 30); g.fill(); g.fillStyle = '#fff'; g.font = `900 130px ${FF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('LIVE', w / 2, h / 2 + 8); }); const f = new THREE.Mesh(new THREE.PlaneGeometry(1.5, .68), new THREE.MeshBasicMaterial({ map: t, transparent: true, side: THREE.DoubleSide })); f.position.set(-2.75, .56, -.36); f.rotation.set(0, Math.PI, .11); heli.add(f); }
// Oma Erna mit Rollator
const oma = FIG.erna(); scene.add(oma);
// größter Schneemann der Stadt
const riese = new THREE.Group(); riese.position.set(ST.x, .3, ST.z); scene.add(riese);
{ for (const [r, y] of [[3.0, 2.3], [2.1, 6.3], [1.45, 9.2]]) { const m = mesh(new THREE.SphereGeometry(r, 30, 22), '#ffffff'); m.position.y = y; riese.add(m); } const n = mesh(new THREE.ConeGeometry(.24, 1.7, 14), '#ff8a1f'); n.rotation.x = -Math.PI / 2; n.position.set(0, 9.2, -2.1); riese.add(n); for (const x of [.5, -.5]) { const e = mesh(new THREE.SphereGeometry(.18, 12, 10), '#15151a'); e.position.set(x, 9.65, -1.3); riese.add(e); } for (let i = 0; i < 5; i++) { const e = mesh(new THREE.SphereGeometry(.1, 10, 8), '#15151a'); const a = -.5 + i * .25; e.position.set(a * 1.2, 8.55 + Math.abs(a) * .5, -1.32 + Math.abs(a) * .1); riese.add(e); } for (const y of [5.8, 6.7]) { const e = mesh(new THREE.SphereGeometry(.2, 12, 10), '#e8312a'); e.position.set(0, y, -2.08); riese.add(e); }
  { const B = new FIG.Bau(), S = FIG.schlauch, ST = v => Math.floor(Math.atan2(v.z, v.x) * 4 + 40) % 2 ? '#e8312a' : '#fbfbfb'; B.add('strick', S(Array.from({ length: 14 }, (_, i) => V(1.5 * Math.cos(i / 14 * 6.283), 7.95, 1.5 * Math.sin(i / 14 * 6.283))), [.36], { zu: true, n: 16, m: 70, welle: (u, q) => 1 + .05 * Math.cos(q * 8) }), ST); B.add('strick', S([V(.85, 7.8, -1.45), V(1.05, 7.0, -2.0), V(1.12, 6.0, -2.2), V(1.1, 5.1, -2.1)], [.3, .36, .4, .42], { n: 16, m: 40, fl: [1, .35], welle: (u, q) => 1 + .05 * Math.cos(q * 8) }), v => Math.floor(v.y * 2.4) % 2 ? '#e8312a' : '#fbfbfb'); for (let i = 0; i < 7; i++) B.add('strick', S([V(.76 + i * .115, 4.95, -2.08), V(.76 + i * .12, 4.6, -2.06)], [.04, .03], { n: 6, m: 4 }), '#e8312a');
    for (const x of [1, -1]) { B.add('matt', S([V(x * 1.8, 6.7, -.3), V(x * 3.0, 7.3, -.8), V(x * 4.5, 8.5, -1.1)], [.2, .15, .08], { n: 10, m: 20, welle: (u, q) => 1 + .12 * Math.sin(u * 40 + q * 3) }), '#6b4526'); for (const [u, d] of [[3.6, .9], [4.1, -.2]]) B.add('matt', S([V(x * u, 7.3 + (u - 3) * .8, -.95), V(x * (u + .5 + d * .2), 7.9 + (u - 3) * .8 + d * .5, -1.2)], [.08, .035], { n: 7, m: 6 }), '#6b4526'); }
    for (const x of [.5, -.5]) B.add('glanz', FIG.kugel(14), '#0d0e12', { p: V(x, 9.65, -1.31), s: [.21, .24, .16] }).add('glanz', FIG.kugel(8), '#ffffff', { p: V(x - .06, 9.74, -1.45), s: .05 }); B.fertig(riese); }
  const h = mesh(new THREE.CylinderGeometry(1.7, 1.7, .2, 28), '#1d2430'), h2 = mesh(new THREE.CylinderGeometry(1.05, 1.1, 1.6, 28), '#1d2430'), hb = mesh(new THREE.CylinderGeometry(1.13, 1.13, .35, 28), '#e8312a'); h.position.y = 10.4; h2.position.y = 11.2; hb.position.y = 10.65; riese.add(h, h2, hb); }
// Strafzettel
const zettel = new THREE.Group(); scene.add(zettel); { const t = canvasTex(1024, 760, (g, w, h) => { g.fillStyle = '#fffdf6'; g.fillRect(0, 0, w, h); g.fillStyle = '#e8312a'; g.fillRect(0, 40, w, 170); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.font = `900 104px ${FF}`; g.fillText('STRAFZETTEL', w / 2, 130); g.fillStyle = '#1a1a1a'; g.font = `800 58px ${FF}`; g.fillText('Zu schnell gefahren', w / 2, 270); g.font = `900 230px ${FF}`; g.fillStyle = '#e8312a'; g.fillText('ab 15 €', w / 2, 560, 960); g.fillStyle = '#1a1a1a'; g.font = `800 48px ${FF}`; g.fillText('Bußgeldkatalog Nr. 157.1', w / 2, 356); }); const f = tafel(t, 1.7, 1.26); zettel.add(f); }
// Konfetti und Schneefall
const KN = 260, konf = new THREE.InstancedMesh(new THREE.PlaneGeometry(.2, .12), new THREE.MeshBasicMaterial({ color: '#fff', side: THREE.DoubleSide }), KN), kB = Array.from({ length: KN }, (_, i) => { konf.setColorAt(i, new THREE.Color(PAL[i % 8])); return [FINISH - 9 + rnd() * 14, 2 + rnd() * 8, -5 + rnd() * 11, rnd() * 6.3, .8 + rnd()]; }); konf.frustumCulled = false; scene.add(konf);
const SNN = 800, snow = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ map: puffTex, color: '#ffffff', size: .26, transparent: true, opacity: .9, depthWrite: false })), snB = Array.from({ length: SNN }, () => [-6 + rnd() * 60, rnd() * 26, -16 + rnd() * 46, rnd() * 6.3, 1.1 + rnd()]); snow.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(SNN * 3), 3)); snow.frustumCulled = false; snow.material.onBeforeCompile = q => { q.vertexShader = q.vertexShader.replace('#include <logdepthbuf_vertex>', 'gl_PointSize = min(gl_PointSize, 22.0);\n#include <logdepthbuf_vertex>'); }; scene.add(snow);  // keine riesigen Flocken direkt vor der Linse

// ---------- Bewegung (w = Weltzeit)
const lin = (K, w) => { if (w <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (w < K[i][0]) { const u = (w - K[i - 1][0]) / (K[i][0] - K[i - 1][0]); return lerp(K[i - 1][1], K[i][1], u); } return K[K.length - 1][1]; };
const tH = 1.95;                                                             // Abstand Wagenmitte -> Treffer vorn
const xLang = w => 6 + .9 * w;                                                // gemütliches Rollen bis zum Gas
const RKEY = () => { const g = xLang(T.gas); return [[T.gas, g], [T.merkt + .6, g + 1.6], [T.s1, 19.5 - tH], [T.s2, 26 - tH], [T.kr + .15, BK0.x - tH], [T.kr + 1.6, 62], [T.kr + 1.61, -60], [T.r2 - .61, -60], [T.r2 - .6, -14], [T.r2 + 1.5, 40], [T.r2 + 2, 70], [T.r2 + 2.01, -60], [T.r3 - .51, -60], [T.r3 - .5, -14], [T.r3 + 1.5, 40], [T.r3 + 2, 70], [T.r3 + 2.01, -60], [T.r4 - .61, -60], [T.r4 - .6, -14], [T.r4 + 1.6, 40], [T.r4 + 2.2, 70], [T.r4 + 2.21, -60], [T.gro - .76, -60], [T.gro - .75, -2], [T.gro + 1.1, 33], [T.gro + 1.9, 62], [T.gro + 1.91, -60]]; }, RK = RKEY();
const stecktAb = T.und - .02;
function rState(w) { if (w >= stecktAb) return { x: ST.x - 1.9, z: ST.z - 3.55, y: .2, rot: -1.05, roll: .0, nick: -.16 }; if (w < T.gas) return { x: xLang(w), z: LANE, y: 0, rot: 0, nick: 0 }; const x = lin(RK, w), z = LANE - .05 + (x > 14 && x < 34 ? .25 * Math.sin((x - 14) * .9) : 0); return { x, z, y: 0, rot: x > 14 && x < 34 ? -.09 * Math.cos((x - 14) * .9) : 0, nick: .025 + .012 * Math.sin(w * 30) }; }
function vState() { return { x: 0 }; }
function updateWelt(w) {
  lehnen(0);
  const R0 = rState(w); rCar.position.set(R0.x, R0.y, R0.z); rCar.rotation.set(0, R0.rot, R0.nick, 'YXZ'); rueGesicht(w, R0); { const wr = (R0.x / .39) % 6.283; for (const r of rCar.userData.rad) r.rotation.z = -wr; for (const r of duCar.userData.rad) r.rotation.z = -(duCar.position.x / .39) % 6.283; }
  duCar.visible = w < T.s1 - .75; duCar.position.set(xLang(Math.min(w, T.gas)) - 9.2 + .8 * clamp(w - T.gas, 0, 3), 0, LANE);
  flug(S1, w, T.s1, -1); flug(S2, w, T.s2, 1); S1.g.visible = S2.g.visible = !(w >= T.merkt - .01 && w < T.s1 - .76);
  { const u = w - (T.kr + .15); if (u < 0) { bk.position.copy(BK0); bk.rotation.set(0, 0, 0); } else { bk.position.set(BK0.x + 3.6 * u, Math.max(.2, BK0.y + 8.5 * u - 5.2 * u * u), BK0.z - 1.4 * u); bk.rotation.set(u * 3, u, -u * 6.5); } bk.visible = u < 2.4; briefe.forEach((m, i) => { m.visible = u > .05 && u < 3; const a = i * 2.4; m.position.set(BK0.x + (2 + i * .35) * u + Math.cos(a) * u * 1.6, 1.4 + (4.2 + (i % 4)) * u - 2.6 * u * u, BK0.z + Math.sin(a) * u * 1.9 - .6 * u); m.rotation.set(u * 5 + i, u * 4, i); if (m.position.y < .1) m.position.y = .1; }); }
  const flott = w > T.gas + .25 && w < stecktAb; spr.forEach(s => { const i = s.userData.i, a = (w * 1.7 + i / 26) % 1; s.visible = flott; s.position.set(R0.x - 2.2 - a * 4.2, .3 + a * 1.5 * (.5 + (i % 5) / 5), R0.z + ((i % 2) * 2 - 1) * (.7 + a * .8)); const k = .4 + a * 1.5; s.scale.set(k, k, 1); s.material.opacity = .75 * (1 - a); });
  // Kinder: erst auf der Straße (weit vor dem ersten Auto), ab „nach Hause“ hinter dem Schneewall
  const spiel = w < T.haus; kids.forEach((g, i) => { g.visible = !(w > T.bae && w < T.r3); if (spiel) { const a = w * 1.1 + i * 1.257; g.position.set(29 + Math.cos(a) * 2.2, .06 + Math.abs(Math.sin(w * 8 + i)) * .1, Math.sin(a) * 2.2); g.rotation.y = -(a + Math.PI / 2); walkP(g, w * 9 + i, .7); g.userData.sign.visible = false; }
    else { g.position.set(13.4 + i * 1.75, .35 + ease((w - T.zehn) / .22) * Math.abs(Math.sin((w - T.zehn) * 7 + i * .5)) * .2, 7.0); g.rotation.y = Math.PI / 2; walkP(g, 0); const h = w > T.hal ? 2.75 : 1.2 + .4 * Math.sin(w * 9 + i); g.userData.arm[0].rotation.z = h; g.userData.arm[1].rotation.z = h; g.userData.sign.visible = w > T.hal; const k = ease((w - T.hal - i * .06) / .25); g.userData.sign.scale.setScalar(Math.max(.01, k)); } });
  ball.visible = spiel; ball.position.set(29 + 1.2 * Math.sin(w * 1.7), .3 + Math.abs(Math.sin(w * 4)) * .9, Math.cos(w * 1.3));
  kasse.visible = w > T.r2 - .3; schl.forEach((g, i) => { g.visible = w > T.r2 && i > 1; walkP(g, 0); g.userData.arm[i % 2].rotation.z = 1.4 + .5 * Math.sin(w * 8 + i); });
  { const k = ease((w - T.tri + .1) / .45); trib.visible = w > T.tri - .1; trib.position.y = .35 - 6 * (1 - k) + (k > .99 ? 0 : 0); fans.forEach(g => { const i = g.userData.i; g.position.y = .7 * (Math.floor(i / 8) + 1) + Math.abs(Math.sin(w * 6 + i * 1.3)) * .22; g.userData.arm[0].rotation.z = 2.5 + .4 * Math.sin(w * 9 + i); g.userData.arm[1].rotation.z = 2.5 - .4 * Math.sin(w * 9 + i); }); }
  heli.visible = w > T.r4; { const k = ease((w - T.heli) / 1.2); heli.position.set(lerp(2, 20, k) + Math.sin(w) * .8, lerp(16, 8.6, k) + .25 * Math.sin(w * 2), -1.5); heli.rotation.set(0, -.35, -.12); rotor.rotation.y = w * 27; heli.userData.ka.rotation.y = Math.PI / 2 + .12 * Math.sin(w * 2.2); rotor2.rotation.z = w * 31; }
  ziel.visible = w > T.r3; riese.visible = w > T.r3;
  oma.visible = w >= T.wer; { const x = FINISH - 1.6 + 1.0 * Math.min(w - T.erna, 3.2), geht = 1 - ease((w - T.erna - 3.0) / .3); oma.position.set(x, .07, -1.7); oma.userData.medaille.visible = w > T.und; oma.rotation.y = 0; const sw = Math.sin(w * 5) * .28 * geht; oma.userData.leg[0].rotation.z = sw; oma.userData.leg[1].rotation.z = -sw; oma.position.y += Math.abs(Math.cos(w * 5)) * .012 * geht; const jub = ease((w - T.erna - .1) / .35), bl = ((w + .4) % 2.3) < .12 ? 0 : 1; if (w > T.q - .1) oma.userData.mimik({ mund: .28 + .06 * Math.sin(w * 3), braue: 1, lid: .85 * bl, blick: [.02, 0], kopf: [-.03 - .05 * ease((w - T.wie) / .4), .34, .13 * Math.sin((w - T.q) * 1.6)] }); else oma.userData.mimik({ mund: .15 + .75 * jub + .1 * Math.sin(w * 9) * jub, braue: jub, lid: .82 * bl, blick: [w > T.mit ? .5 : -.05, 0], kopf: [-.05 + .04 * Math.sin(w * 5), w > T.mit ? .75 * ease((w - T.mit) / .4) : .3 * jub, .05 * Math.sin(w * 2.5)] }); }
  const kf = w > T.gro - .5 && w < T.A - .03; konf.visible = kf; if (kf) { const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), one = V(1, 1, 1); kB.forEach((b, i) => { const y = (((b[1] - w * b[4] * 1.5) % 9) + 9) % 9; e.set(w * 3 + b[3], w * 2 + i, b[3]); q.setFromEuler(e); m.compose(V(b[0] + .5 * Math.sin(w + b[3]), y, b[2]), q, one); konf.setMatrixAt(i, m); }); konf.instanceMatrix.needsUpdate = true; }
  zettel.visible = w >= T.ko - .15 && w < T.q - .02; zettel.position.set(ST.x - 4.05, 2.45, ST.z - 6.0);
  const a = snow.geometry.attributes.position.array; snB.forEach((b, i) => { a[i * 3] = b[0] + .4 * Math.sin(w + b[3]); a[i * 3 + 1] = (((b[1] - w * b[4] * 1.2) % 26) + 26) % 26; a[i * 3 + 2] = b[2]; }); snow.geometry.attributes.position.needsUpdate = true;
}
// Rüdigers Mimik auf die Wörter
function rueGesicht(w, R0) {
  const red = (.35 + .5 * Math.abs(Math.sin(w * 13.5))), an = (a, b, d = .22) => ease((w - a) / d) * (1 - ease((w - b) / d)), bl = ((w * 1 + .3) % 2.6) < .11 ? 0 : 1; const m = { mund: .06, braue: .1, lidL: .75, lidR: .75, blick: [0, 0], brille: 0, kopf: [.02 * Math.sin(w * 3), 0, .03 * Math.sin(w * 1.7)], bart: 0 };
  const zeig = (k, o) => { if (k <= 0) return; for (const q in o) m[q] = Array.isArray(o[q]) ? o[q].map((v, i) => lerp((m[q] || [m.braue, m.braue])[i], v, k)) : lerp(m[q], o[q], k); };
  zeig(an(T.vor + .15, T.sr1 - .1, .35), { brille: .75, braue: .85, lidL: .8, lidR: .8, blick: [0, .1], kopf: [-.1, 1.75, .1], mund: .5 + .12 * Math.sin(w * 9) });
  zeig(an(T.sr1 + .15, T.haus - .05), { brille: 1, braue: -.95, lidL: .66, lidR: .66, blick: [.02, -.03], kopf: [-.05, .13, .03], mund: .02 });
  zeig(an(T.haus, T.herd - .05), { braue: .5, mund: .3, kopf: [.02, .3, .05 * Math.sin(w * 6)] });
  zeig(an(T.herd - .05, T.also - .05), { brille: 1, braue: .9, lidL: .5, lidR: .5, blick: [.1, .35], mund: .42 + .12 * Math.sin(w * 7), kopf: [.1, .62, .08 * Math.sin(w * 3)] });
  zeig(an(T.also - .05, T.gas), { braue: -1, brille: 0, mund: .03, kopf: [-.12, .2, 0] });
  zeig(an(T.gas, T.merkt - .1), { braue: .9, mund: .95, kopf: [.08, .1, .03 * Math.sin(w * 30)] });
  const zw = w > T.merkt + .55 && w < T.merkt + .98; zeig(an(T.merkt - .05, T.s1 - .7), { brille: 1, braue: .75, lidL: .8, lidR: zw ? 0 : .8, blick: [.02, -.02], mund: w < T.merkt + 1.15 ? red : .3, kopf: [-.03, .1, zw ? .14 : .03] });
  if (w >= T.s1 - .7 && w < stecktAb) { Object.assign(m, { braue: 1, mund: .85 + .15 * Math.sin(w * 17), brille: .15, bart: Math.sin(w * 28), kopf: [.05 + .03 * Math.sin(w * 24), .22, .05 * Math.sin(w * 11)] }); }
  if (w >= stecktAb) Object.assign(m, { brille: .85, schief: .55, braue: .95, lidL: .6 * bl, lidR: .6 * bl, blick: [w > T.und + .75 ? .25 : -.35, .05], mund: w > T.und + .3 && w < T.st ? red * .6 : .1, kopf: [-.03, .95 * ease((w - T.und - .15) / .35), .06] });
  if (w >= T.A - .1) { const auf = { schief: .4, brille: .85, lidL: .85 * bl, lidR: .85 * bl, blick: [.05, .42], kopf: [.14, .98, .05], mund: .1, braue: .5 }; Object.assign(m, auf); m.brauen = [.5, .5];
    const kn = .05 * Math.sin((w - T.C) * 9);
    zeig(an(T.B - .02, T.C - .1), { brauen: [1.1, -.7], kopf: [.1, .9, .2], blick: [-.05, .4], mund: .05 });
    zeig(an(T.C + .1, T.D - .1), { brauen: [1, 1], kopf: [.1 + kn, 1.0, -.04], mund: .72 });
    const z2 = w > T.D + .75 && w < T.D + 1.25; zeig(an(T.D - .02, T.ch - .1), { brille: 1, schief: .15, brauen: z2 ? [1, -.3] : [.9, .9], lidL: .85, lidR: z2 ? 0 : .85, blick: [.03, .02], kopf: [-.04, .98, z2 ? .16 : .02], mund: .34 });
    if (w >= T.ch - .1) { const mach = wt('macht', T.like), cr = wt('crazier'), nk = [wt('Like', T.like), wt('Kommentar', T.like), wt('Abo', T.like)].reduce((q, x) => q + (w > x && w < x + .34 ? Math.sin((w - x) / .34 * Math.PI) : 0), 0), k = ease((w - mach) / .5), k2 = ease((w - cr) / .35); Object.assign(m, { schief: .15, brille: 1, blick: [.03, .02], lidL: lerp(.8, 1, k2) * (w > PV + .35 && w < PV + .47 ? 0 : 1), lidR: lerp(.8, 1, k2) * (w > PV + .35 && w < PV + .47 ? 0 : 1), kopf: [-.04 - .11 * nk + .05 * k2, .98, .03 + .1 * k2 * Math.sin(w * 10) * (1 - ease((w - PV) / .5))], mund: .18 + .3 * k + .5 * k2, bart: k2 * Math.sin(w * 20) }); m.brauen = [lerp(.4, 1.15, k2), lerp(.4, 1.15, k2)]; } }
  if (w < T.sr1 || (w > T.haus && w < T.gas)) { m.lidL *= bl; m.lidR *= bl; } rCar.userData.rued.userData.schnee.visible = w >= stecktAb; rCar.userData.mimik(m);
}
// ---------- Kamera
const mix = (a, b, u) => a.clone().lerp(b, ease(u));
const fix = (a0, a1, b0, b1, fov) => u => ({ pos: mix(a0, a1, u), tgt: mix(b0, b1, u), fov });
const mit = (a, b, fov) => (u, p, w) => { const s = rState(w); return { pos: V(s.x, 0, s.z).add(a.clone().lerp(b, .06 * u)), tgt: V(s.x, 0, s.z).add(b), fov }; };

const FONT = '"FF Inter"';
// Wörter mit &shy; dürfen an der Stelle mit Bindestrich getrennt werden
function splitW(text, maxW, size) { ctx.font = `900 ${size}px ${FONT}`; const out = []; for (const w of text.split(' ')) { if (!w.includes('&shy;')) { out.push(w); continue; } const full = w.replace('&shy;', ''); if (ctx.measureText(full).width <= maxW) out.push(full); else { const [a, b] = w.split('&shy;'); out.push(a + '-', b); } } return out; }
function wrapWords(words, maxW, size) { ctx.font = `900 ${size}px ${FONT}`; const lines = []; let cur = []; for (const w of words) { const test = [...cur, w].join(' '); if (ctx.measureText(test).width > maxW && cur.length) { lines.push(cur); cur = [w]; } else cur.push(w); } if (cur.length) lines.push(cur); return lines; }
function drawCaption(p) {
  const c = caps.find(c => p >= c[0] && p < c[1]); if (!c) return;
  const age = (p - c[0]) / SPEED; const pop = age < 0.1 ? 0.82 + age / 0.1 * 0.18 : 1;
  const quiz = p >= T.A - .03;
  let base = quiz ? (c[2].length > 45 ? 60 : 76) : 90;
  const words = splitW(c[2], W - 160, base); const hl = c[3].flatMap(h => h.includes('&shy;') ? [h.replace('&shy;', ''), h.split('&shy;')[0] + '-', h.split('&shy;')[1]] : [h]);
  ctx.font = `900 ${base}px ${FONT}`; base *= Math.min(1, (W - 150) / Math.max(...words.map(w => ctx.measureText(w).width))); const size = base * pop; const lines = wrapWords(words, W - 160, size / pop);
  const lh = size * 1.1; let y = (quiz ? H * (p >= T.like ? 0.32 : 0.312) : H * 0.62) - (lines.length - 1) * lh / 2;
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
// Schild „PRÜFUNGSFRAGE“, darunter bis zum ersten „Du“ die Frage der Folge (höchstens zwei Zeilen)
function zweiZeilen(text, f) {   // eine Zeile, sonst die gleichmäßigste Teilung in zwei
  ctx.font = `800 ${f}px ${FONT}`; const w = text.split(' '), br = l => ctx.measureText(l.join(' ')).width; if (br(w) <= W - 300) return [w];
  let best = null; for (let i = 1; i < w.length; i++) { const z = [w.slice(0, i), w.slice(i)], m = Math.max(br(z[0]), br(z[1])); if (!best || m < best.m) best = { z, m }; } return best.z;
}
function frageSchild(p, bis) {
  if (p < bis) { const f = 54, zl = zweiZeilen(FRAGE, f), bw = Math.max(...zl.map(l => ctx.measureText(l.join(' ')).width)) + 76, bh = zl.length * f * 1.16 + 62, x0 = W / 2 - bw / 2;
    ctx.save(); roundRect(x0, 372, bw, bh, 26); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 5; ctx.fillStyle = 'rgba(255,255,255,0.97)'; ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.font = `800 ${f}px ${FONT}`; ctx.textBaseline = 'middle'; ctx.fillStyle = '#1a1a1a'; zl.forEach((l, i) => { const t = l.join(' '); ctx.fillText(t, W / 2 - ctx.measureText(t).width / 2, 372 + 50 + f * .5 + i * f * 1.16); }); ctx.restore(); }
  label('PRÜFUNGSFRAGE', W / 2, 330, 72, 1, '#ffd33d', '#1a1a1a');
}
function popA(p, p0, p1) { if (p < p0 || p > p1) return 0; return Math.min(1, (p - p0) / 0.18, (p1 - p) / 0.18); }
function popS(p, p0) { const a = (p - p0) / SPEED; if (a < 0) return 0; if (a > 0.3) return 1; const k = a / 0.3; return 1 + Math.sin(k * Math.PI) * 0.12 * (1 - k) + (k < 0.4 ? (k / 0.4 - 1) * 0.2 : 0); }
function project(v) { const q = v.clone().project(camera); return [(q.x + 1) / 2 * W, (1 - q.y) / 2 * H]; }


// Einstellungen [p0, p1, Kamera, {whip, sunB, w: Weltzeit}] – jede auf ein Wort geschnitten
const steck = (a, b, fov) => fix(V(ST.x, 0, ST.z).add(a), V(ST.x, 0, ST.z).add(a.clone().multiplyScalar(.95)), V(ST.x, 0, ST.z).add(b), V(ST.x, 0, ST.z).add(b), fov);
// Rüdiger im Schneemann, Kopf im unteren Drittel (unter den Antworten); px = Abstand unter der Bildmitte
function quizKam(D, fov, px) { rCar.updateMatrixWorld(true); const h = rCar.localToWorld(V(.05, 1.81, -.33)), c = rCar.localToWorld(V(1.05, 1.81, -2.75)), d = c.sub(h); d.y = 0; d.normalize(); return { pos: h.clone().addScaledVector(d, D).add(V(0, .16, 0)), tgt: h.clone().add(V(0, px / 1920 * 2 * D * Math.tan(fov * Math.PI / 360), 0)), fov }; }
// Rüdigers Kopf dreht sich zur Kamera (k = 0..1, kipp = Neigung zur Seite)
function blickZu(ziel, k, kipp = 0) { if (k <= 0) return; const h = rCar.userData.rued.userData.haupt; rCar.updateMatrixWorld(true); const d = ziel.clone().sub(h.getWorldPosition(new THREE.Vector3())).normalize(), z = new THREE.Vector3().crossVectors(d, V(0, 1, 0)).normalize(), y = new THREE.Vector3().crossVectors(z, d), q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(d, y, z)).multiply(new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), kipp)); h.quaternion.slerp(h.parent.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(q), k); }
// AUFTAKT (seit 25.12.2026, t14/README Abschnitt 0): Bis zum ersten „Du“ läuft der Höhepunkt der Folge in Zeitlupe weiter, drei bis vier Winkel, je rund 1 s.
// Tag, Ort und Lage werden darüber gesprochen. AUF = Weltzeit des Höhepunkts. FRAGE steht von Bild 0 an im Schild (frageSchild).
const AUF = p => T.gro + .3 + p * .28;
const FRAGE = 'Wie schnell darfst du hier fahren?';   // = pruefungsfrage aus dem Slot
const shots = [
  [0, T.so, mit(V(1.15, 1.86, -3.35), V(.2, 1.72, -.3), 40), { w: AUF, nach: (u, p) => { heli.visible = false; const r = rCar.userData; r.mimik({ mund: .82 + .12 * Math.sin(p * 11), braue: 1, lidL: .95, lidR: .95, blick: [.02, .02], brille: .8, schief: .1, kopf: [-.02 + .03 * Math.sin(p * 9), .92, .07 * Math.sin(p * 5 + 1)], bart: Math.sin(p * 26) }); } }],
  [T.so, T.sch, mit(V(6.6, .95, -3.9), V(.9, 1.75, .3), 50), { w: AUF, whip: 1 }],
  [T.sch, T.kin, fix(V(5.6, 2.5, 3.6), V(6.1, 2.6, 3.8), V(9.5, 2.95, 5.68), V(9.5, 2.95, 5.68), 42), { w: AUF, sunB: 1 }],
  [T.kin, T.du, fix(V(16.9, 1.8, -1.2), V(16.9, 1.8, -.9), V(16.9, 2.0, 7), V(16.9, 2.0, 7), 54), { w: AUF }],
  [T.du, T.vor - .15, (u, p, w) => { const x = duCar.position.x; return { pos: V(x - 4.7 + .4 * u, 2.05, LANE - 2.7), tgt: V(x + 3.4, 1.0, LANE + .35), fov: 48 }; }, { sunB: 1 }],
  [T.vor - .15, T.sr1, mit(V(-3.35, 1.98, -3.75), V(.12, 1.5, -.62), 41), { nach: (u, p, w, cam) => { const k = ease((w - T.vor - .2) / .45); lehnen(k); blickZu(cam.pos, .95 * k, .16 + .06 * Math.sin(w * 4)); } }],
  [T.sr1, T.haus, mit(V(3.35, 2.06, -.86), V(.1, 1.56, -.34), 31), {}],
  [T.haus, T.herd, mit(V(6.6, 2.1, -4.0), V(.3, 1.3, 0), 38), {}],
  [T.herd, T.also, mit(V(1.45, 1.95, -2.85), V(.1, 1.606, -.33), 38), {}],
  [T.also, T.gas, mit(V(4.6, 1.5, -2.6), V(.3, 1.5, -.2), 40), {}],
  [T.gas, T.merkt, mit(V(-5.4, .8, -2.4), V(.4, 1.0, 0), 50), { sunB: 1 }],
  [T.merkt, T.s1 - .75, mit(V(2.75, 2.06, -.7), V(.1, 1.63, -.34), 38), {}],
  [T.s1 - .75, T.dn + .1, fix(V(23.5, 1.1, -5.0), V(24.5, 1.3, -5.2), V(19.6, 1.6, 3.2), V(21.5, 2.2, 3.0), 52), { whip: 1 }],
  [T.dn + .1, T.dk, fix(V(30, .75, -5.0), V(31, .9, -5.2), V(26.0, 1.7, 3), V(28.2, 2.4, 3), 52), {}],
  [T.dk, T.kr - .3, fix(V(37.5, 1.0, .4), V(37, 1.1, .2), V(32.2, 1.2, 3.5), V(32.2, 1.2, 3.5), 40), {}],
  [T.kr - .3, T.kg, (u) => ({ pos: V(33.5 + 1.2 * u, 2.0, -8), tgt: V(33, 1.6, 3).lerp(bk.position, .65 * ease(u * 3)), fov: 48 }), {}],
  [T.kg, T.hal, fix(V(12.0, 2.4, -.8), V(12.6, 2.4, -1.0), V(17, 1.4, 6.8), V(17, 1.4, 6.8), 46), { whip: 1 }],
  [T.hal, T.r2, fix(V(16.9, 1.8, -1.2), V(16.9, 1.8, -.7), V(16.9, 2.0, 7), V(16.9, 2.0, 7), 54), {}],
  [T.r2, T.bae, fix(V(19, .7, -3.6), V(19, .75, -3.4), V(13, 1.2, 2.3), V(16, 1.2, 2.3), 58), { whip: 1 }],
  [T.bae, T.r3, fix(V(11.95, 2.3, 5.2), V(12.35, 2.3, 5.55), V(14.05, 1.8, 10), V(14.05, 1.8, 10), 57), {}],
  [T.r3, T.tri - .2, fix(V(6, 14, -9), V(8, 13, -9), V(18, 0, 2), V(22, 0, 2), 50), {}],
  [T.tri - .2, T.r4, fix(V(20.4, 2.2, -6.4), V(20.8, 2.5, -6.0), V(22, 3.3, 11), V(22, 3.3, 11), 58), { whip: 1 }],
  [T.r4, T.heli, fix(V(31.5, .7, -2.6), V(32, .75, -2.4), V(20, 1.3, 2.3), V(24, 1.3, 2.3), 52), {}],
  [T.heli, T.gp, (u, p, w) => ({ pos: V(lerp(24, 25, u), 5.4, -11), tgt: heli.position.clone().add(V(-.6, -.2, 0)), fov: 46 }), {}],
  [T.gp, T.wer, fix(V(14.5, 3.2, -2.4), V(17, 3.5, -2.8), V(34, 2.7, 1.2), V(35, 2.9, .6), 60), { whip: 1, sunB: 1 }],
  [T.wer, T.erna, fix(V(19, 1.2, -2.6), V(21, 1.2, -2.5), V(FINISH, 2.9, -.2), V(FINISH, 2.9, -.2), 62), { sunB: 1 }],
  [T.erna, T.mit, fix(V(FINISH + 4.4, 1.5, -3.6), V(FINISH + 4.2, 1.5, -3.4), V(FINISH - 1.2, 1.35, -1.7), V(FINISH - .8, 1.35, -1.7), 40), {}],
  [T.mit, T.und, fix(V(FINISH + 1.6, 1.5, -7.4), V(FINISH + 1.8, 1.5, -7.0), V(FINISH - .2, 1.5, -1), V(FINISH + .4, 1.5, -1), 46), {}],
  [T.und, T.st, u => { rCar.updateMatrixWorld(true); return { pos: rCar.localToWorld(V(1.15 - .1 * u, 2.0, -2.85 + .12 * u)), tgt: rCar.localToWorld(V(.1, 1.594, -.3)), fov: 42 }; }, {}],
  [T.st, T.ko, fix(V(ST.x - 9, 3.0, -9.5), V(ST.x - 8, 3.4, -9), V(ST.x - .4, 5.2, ST.z), V(ST.x - .4, 5.6, ST.z), 56), {}],
  [T.ko, T.q, (u) => { const z = zettel.position; zettel.rotation.y = Math.PI + .25; return { pos: V(z.x - .9, z.y - .1, z.z - 4.1 + .2 * u), tgt: V(z.x - .02, z.y - .5, z.z), fov: 42 }; }, {}],
  [T.q, T.A - .03, u => { const o = oma.position; return { pos: V(o.x + 3.05 - .1 * u, 1.98, o.z - 1.0), tgt: V(o.x + .05, 1.7, o.z), fov: 36 }; }, { whip: 1 }],
  [T.A - .03, T.ch, u => quizKam(lerp(3.15, 2.85, ease(u)), 40, 425), { whip: 1 }],
  [T.ch, T.like, fix(V(20.6, 2.9, 2.0), V(21.3, 3.0, 2.2), V(22, 5.25, 11), V(22.4, 5.25, 11), 42), {}],
  [T.like, PE + 1, u => quizKam(lerp(4.6, 3.0, ease(u * 1.15)), 40, lerp(500, 445, ease(u * 1.15))), { whip: 1 }],
];
for (let i = 1; i < shots.length; i++) if (shots[i][0] <= shots[i - 1][0]) console.log('SCHNITTFOLGE', i, shots[i - 1][0], shots[i][0]);
window.SHOTS = shots.map(s => [s[0], s[1], !!(s[3] || {}).whip]);
function shotAt(p) { for (const s of shots) if (p >= s[0] && p < s[1]) return s; return shots[shots.length - 1]; }
const QUIZ = T.q;
const caps = [
  [T.so, T.sch, 'SONNTAG, 14 UHR.', ['14', 'UHR.']], [T.sch, T.kin, 'BLAUES SCHILD,', ['SCHILD,']], [T.kin, T.du, 'SPIELENDE KINDER.', ['KINDER.']],
  [T.du, T.vor - .15, 'DU ROLLST GANZ LANGSAM REIN.', ['DU']], [T.vor - .15, T.sr1, 'UND VOR DIR: RÜDIGER.', ['RÜDIGER.']], [T.sr1, T.haus, 'SCHEISS RÜDIGER.', ['SCHEISS']],
  [T.haus, T.herd, 'RÜDIGER WILL NACH HAUSE.', ['HAUSE.']], [T.herd, T.also, 'AUF DEM HERD STEHT GULASCH.', ['GULASCH.']], [T.also, T.gas, 'ALSO TRITT SCHEISS RÜDIGER', ['SCHEISS']], [T.gas, T.merkt, 'VOLL AUFS GAS.', ['GAS.']], [T.merkt, T.s1 - .75, 'MERKT DOCH KEINER.', ['KEINER.']],
  [T.s1 - .75, T.dn, 'ZUERST FLIEGT EIN SCHNEEMANN.', ['SCHNEEMANN.']], [T.dn, T.dk, 'DANN NOCH EINER.', ['EINER.']], [T.dk, T.kg, 'DANN FLIEGT DER BRIEFKASTEN VON FAMILIE KRAUSE.', ['BRIEFKASTEN']],
  [T.kg, T.hal, 'DIE KINDER STEHEN LÄNGST HINTER DEM SCHNEEWALL.', ['SCHNEEWALL.']], [T.hal, T.zehn, 'UND HALTEN SCHILDER HOCH:', ['SCHILDER']], [T.zehn, T.r2, 'ZEHN PUNKTE!', ['ZEHN']],
  [T.r2, T.bae, 'RUNDE ZWEI!', ['ZWEI!']], [T.bae, T.r3, 'DER BÄCKER VERKAUFT EINTRITTSKARTEN.', ['EINTRITTSKARTEN.']], [T.r3, T.tri - .2, 'RUNDE DREI!', ['DREI!']], [T.tri - .2, T.r4, 'DA STEHT PLÖTZLICH EINE TRIBÜNE.', ['TRIBÜNE.']], [T.r4, T.heli, 'RUNDE VIER!', ['VIER!']], [T.heli, T.gp, 'EIN HUBSCHRAUBER ÜBERTRÄGT LIVE.', ['LIVE.']],
  [T.gp, T.wer, 'DAS IST JETZT DER GROSSE PREIS VON RÜDIGER!', ['GROSSE', 'PREIS']], [T.wer, T.erna, 'UND WER GEWINNT?', ['GEWINNT?']], [T.erna, T.mit, 'OMA ERNA.', ['OMA', 'ERNA.']], [T.mit, T.und, 'MIT DEM ROLLATOR.', ['ROLLATOR.']],
  [T.und, T.st, 'UND SCHEISS RÜDIGER?', ['SCHEISS']], [T.st, T.ko, 'STECKT IM GRÖSSTEN SCHNEEMANN DER STADT.', ['GRÖSSTEN', 'SCHNEEMANN']], [T.ko, T.q, 'KOSTET AB 15 EURO.', ['15', 'EURO.']],
  [T.q, T.ch, 'WIE SCHNELL DARFST DU HIER FAHREN?', ['SCHNELL']], [T.ch, T.like, 'CHAOS-LEVEL 2.', ['CHAOS-LEVEL']], [T.like, PE + 1, 'JEDER LIKE, JEDER KOMMENTAR UND JEDES ABO MACHT RÜDIGER MORGEN NOCH CRAZIER.', ['LIKE,', 'KOMMENTAR', 'ABO', 'CRAZIER.']],
];
function brand() { ctx.save(); ctx.font = `900 30px ${FONT}`; ctx.textBaseline = 'middle'; const a = 'FAKTENFABRIK', b = 'RÜDIGER'; const wa = ctx.measureText(a).width, wb = ctx.measureText(b).width; const x = W / 2 - (wa + wb + 70) / 2, y = 205;
  roundRect(x - 18, y - 26, wa + 36, 52, 14); ctx.fillStyle = 'rgba(20,23,31,0.82)'; ctx.fill(); ctx.fillStyle = '#ffd33d'; ctx.fillText(a, x, y + 1); roundRect(x + wa + 34, y - 26, wb + 36, 52, 14); ctx.fillStyle = '#ff7a12'; ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillText(b, x + wa + 52, y + 1); ctx.restore(); }
function drawLabels(p) {
  let al; const WH = ['#ffffff', '#1a1a1a'], RD = '#e8312a', BL = '#1f5fbf', on = (a, b, txt, y, s, ...c) => { if ((al = popA(p, a, b)) > 0) label(txt, W / 2, y, s * popS(p, a), al, ...c); };
  if (p < T.haus) frageSchild(p, T.du);
  if (p >= T.haus && p < T.ch) label('CHAOS-LEVEL 2', 210, 290, 34, Math.min(1, (p - T.haus) / .3), '#ff7a12');
  if ((al = popA(p, T.du + .2, T.vor - .15)) > 0) { const [x, y] = project(duCar.position.clone().add(V(-.5, 2.22, 0))); label('DU', x, clamp(y, 460, 1050), 60 * popS(p, T.du + .2), al, RD); }
  on(T.vor + .3, T.sr1, 'Rüdiger', 480, 62);
  on(T.herd + .5, T.also, '„Mein Gulasch!“', 418, 54, ...WH); on(T.merkt, T.s1 - .75, '„Merkt doch keiner.“', 418, 52, ...WH);
  on(T.kr + .2, T.kg, 'Post für Krause', 430, 54, RD); on(T.r2 + .1, T.bae, 'RUNDE 2', 440, 96); on(T.r3 + .1, T.tri - .2, 'RUNDE 3', 440, 104); on(T.r4 + .05, T.heli, 'RUNDE 4', 440, 112);
  on(T.erna + .1, T.und, '1. PLATZ', 430, 92, '#ffd33d', '#1a1a1a'); on(T.und + .3, T.st, '„Merkt … doch keiner?“', 418, 50, ...WH);
  if (p >= T.q && p < T.ch) label('PRÜFUNGSFRAGE', W / 2, 388, 62, Math.min(1, (p - T.q) / .18), '#ffd33d', '#1a1a1a');
  if ((al = popA(p, T.ch, PE + 1)) > 0) { label('Morgen: Chaos-Level 3?', W / 2, 322, 54 * popS(p, T.ch), al, '#ff7a12'); label('👍 Like · 💬 Kommentar · ➕ Abo', W / 2, 420, 38, al, ...WH); }
  if (p < T.A - .02) return; let oy = 770;
  for (const [ts, k, txt] of [[T.A, 'A', '30 km/h'], [T.B, 'B', 'Schrittgeschwindigkeit'], [T.C, 'C', 'Bis der Schneemann fliegt'], [T.D, 'D', 'Frag Rüdiger']]) {
    if (p < ts) { oy += 112; continue; } const a = Math.min(1, (p - ts) / .18); ctx.save(); ctx.globalAlpha = a; const x0 = 90, w = W - 260, h = 96, yy = oy + (1 - a) * 20;
    roundRect(x0, yy, w, h, 26); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 4; ctx.fillStyle = 'rgba(255,255,255,0.97)'; ctx.fill(); ctx.shadowColor = 'transparent'; roundRect(x0 + 14, yy + 14, 68, 68, 18); ctx.fillStyle = '#ff7a12'; ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = `900 46px ${FONT}`; ctx.textBaseline = 'middle'; ctx.textAlign = 'center'; ctx.fillText(k, x0 + 48, yy + h / 2 + 2); ctx.textAlign = 'left'; ctx.fillStyle = '#1a1a1a'; ctx.font = `800 42px ${FONT}`; ctx.fillText(txt, x0 + 104, yy + h / 2 + 2, w - 124); ctx.restore(); oy += 112; }
}
window.renderFrame = function (t) {
  const p = t * SPEED, s = shotAt(p), opt = s[3] || {}, w = opt.w ? opt.w(p) : p;
  hemi.intensity = 1.2; sun.intensity = 2.0; updateWelt(w);
  const u = clamp((p - s[0]) / (Math.min(s[1], PE) - s[0]), 0, 1), cam = s[2](u, p, w); if (opt.nach) opt.nach(u, p, w, cam);
  camera.position.copy(cam.pos); camera.fov = cam.fov; camera.near = .08; camera.far = 3000; camera.updateProjectionMatrix(); camera.lookAt(cam.tgt); camera.updateMatrixWorld();
  const half = clamp(cam.pos.distanceTo(cam.tgt) * .9, 11, 420), c2 = sun.shadow.camera; c2.left = c2.bottom = -half; c2.right = c2.top = half; c2.near = 1; c2.far = half * 4 + 200; c2.updateProjectionMatrix(); sun.shadow.normalBias = half * .0035;
  sun.target.position.copy(cam.tgt); sun.position.copy(cam.tgt).add((opt.sunB ? V(-.75, 1, -.3) : V(.45, 1, -.6)).normalize().multiplyScalar(half * 1.6 + 80)); renderer.render(scene, camera);
  const age = (p - s[0]) / SPEED; if (opt.whip && age < .16) { const k = 1 - age / .16; ctx.filter = `blur(${(14 * k).toFixed(1)}px)`; const dx = 60 * k * k; ctx.drawImage(glc, -dx, 0, W + 2 * dx, H); ctx.filter = 'none'; } else ctx.drawImage(glc, 0, 0);
  if (!window.__vig) { const g = ctx.createRadialGradient(W / 2, H * .46, H * .32, W / 2, H * .5, H * .78); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,14,30,0.42)'); window.__vig = g; } ctx.fillStyle = window.__vig; ctx.fillRect(0, 0, W, H);
  brand(); drawLabels(p); drawCaption(p); return out.toDataURL('image/jpeg', .92);
};
window.DUR = DUR; window.__R = renderer; window.__S = scene; window.__T = THREE; window.ready = Promise.resolve(true);
