// Rüdiger als Prüfungsfrage (T14), Folge 13 für den 28.12.2026: Schnee auf dem Autodach (Skigebiet von Rüdiger). Figuren v5. Vorlage: ep_2026-12-27.
import * as THREE from 'three';
import { buildCityFns } from '../city.js';
import * as FIG from '../figuren.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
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
{ const c = document.createElement('canvas'); c.width = 8; c.height = 512; const g = c.getContext('2d'), v = g.createLinearGradient(0, 0, 0, 512); for (const [q, f] of [[0, '#3f74c4'], [.3, '#86aee6'], [.5, '#d3c6ea'], [.62, '#ffc9c0'], [.72, '#ffe0b8'], [1, '#fff0dc']]) v.addColorStop(q, f); g.fillStyle = v; g.fillRect(0, 0, 8, 512); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; scene.background = t; }
scene.fog = new THREE.Fog('#dcd6ee', 110, 760);
const camera = new THREE.PerspectiveCamera(38, W / H, 0.5, 3000);
const hemi = new THREE.HemisphereLight('#eaf1ff', '#b9c2d8', 1.45); scene.add(hemi);
const sun = new THREE.DirectionalLight('#ffe2c4', 2.8);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.4; sun.shadow.radius = 3;
scene.add(sun); scene.add(sun.target);

const C = buildCityFns(THREE, scene);
const { lam, rnd } = C;
C.buildGround(600, 0, 6000);
scene.traverse(o => { const c = o.material && o.material.color; if (c && c.getHexString() === '8fbf5a') c.set('#e9f0fa'); });
FIG.umgebung(renderer, scene, .5);
// ---------- Zeiten: P = Sekunde in der Aufnahme (vo.mp3), Videozeit = P / SPEED
const EP = new URLSearchParams(location.search).get('ep') || 'ep_2026-12-28';
const WD = (await (await fetch(`./${EP}/words.json`)).json()).words.filter(w => !/[\[\]]/.test(w.text));
const nrm = s => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const wt = (w, ab = 0, n = 0) => { let k = 0; for (const q of WD) if (q.start >= ab && nrm(q.text).startsWith(nrm(w)) && k++ === n) return q.start; throw new Error('Wort fehlt: ' + w); };
const wx = (w, ab = 0) => { for (const q of WD) if (q.start >= ab && nrm(q.text) === nrm(w)) return q.start; throw new Error('Wort fehlt: ' + w); };
const SPEED = 1.08, HALT = 2.0, PV = WD[WD.length - 1].end, DUR = Math.round((PV / SPEED + HALT) * 30) / 30, PE = DUR * SPEED;
const T = {};
T.mo = wt('Montag'); T.min = wt('Minus'); T.grad = wt('Grad'); T.du = wx('Du'); T.arb = wt('Arbeit'); T.und = wx('Und', T.du); T.r1 = wt('Rüdiger', T.und); T.sr1 = wt('Scheiß'); T.ruh = wt('Rüdiger', T.sr1, 1); T.dach = wx('Auf', T.ruh); T.hal = wx('halber'); T.also = wx('Also', T.hal); T.los = wx('Rüdiger', T.also) - .12; T.mk = wt('Merkt');
T.sb = wx('Aber', T.mk); T.kl = wt('klatscht'); T.schb = wt('Scheibe'); T.hup = wx('Also', T.schb); T.hupst = wt('hupst'); T.vom = wx('Aber', T.hupst); T.loest = wt('löst'); T.eis = wt('Eisplatte'); T.fl = wx('Und', T.eis); T.ufo = wx('Wie', T.fl);
T.dru = wx('Aber', T.ufo); T.mehr = wx('mehr', T.dru); T.rod = wx('Also', T.mehr); T.kin = wt('Kinder'); T.hoch = wx('Aber', T.kin); T.lift = wx('Also', T.hoch); T.ski = wt('Skilift'); T.hung = wx('Aber', T.ski); T.huet = wx('Also', T.hung); T.hu2 = wt('Hütte'); T.br = wx('Aber', T.hu2); T.br2 = wt('Brücke', T.br); T.spr = wx('Also', T.br2); T.spr2 = wt('Sprung');
T.ex = wx('Das', T.spr2); T.geb = wt('Skigebiet'); T.von = wx('von', T.geb); T.ud = wx('Und', T.von); T.zu = wt('Kommst', T.ud); T.chef = wx('Aber', T.zu); T.steht = wt('steht', T.chef); T.lift2 = wt('Lift', T.steht); T.und2 = wx('Und', T.lift2); T.raum = wt('Räumt', T.und2); T.tee = wx('Mit', T.raum); T.zet = wx('Und', T.tee);
T.q = wx('Also', T.zet); T.A = wx('A', T.q); T.B = wx('B', T.A); T.C = wx('C', T.B); T.D = wx('D', T.C); T.ch = wt('Chaos'); T.like = wt('Jeder', T.ch); T.mach = wt('macht', T.like); T.cr = wt('crazier');
window.TT = T;

// ---------- Hilfen
function mesh(g, c, o = {}) { const m = new THREE.Mesh(g, typeof c === 'string' ? lam(c) : c); m.castShadow = o.cast !== false; m.receiveShadow = true; return m; }
const ease = t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
function canvasTex(w, h, fn) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); fn(g, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
// Schild: vorn die Schrift, hinten graues Blech (sonst steht der Text von hinten spiegelverkehrt im Bild)
function tafel(tex, w, h, basic = true) { const g = new THREE.PlaneGeometry(w, h), m = new THREE.Mesh(g, basic ? new THREE.MeshBasicMaterial({ map: tex, transparent: true }) : new THREE.MeshLambertMaterial({ map: tex })), r = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ color: '#a3a9b0' })); r.rotation.y = Math.PI; r.position.z = -.012; m.add(r); return m; }
const FF = '"FF Inter"';
const PAL = ['#d9483b', '#2f6fd6', '#3aa35b', '#e8a13a', '#1f9ab0', '#c74f8a', '#ffd33d', '#7d5bd0'];
const walkP = (g, ph, amp = 0.5) => { const s = Math.sin(ph) * amp, u = g.userData; u.leg[0].rotation.z = s; u.leg[1].rotation.z = -s; u.arm[0].rotation.set(0, 0, -s); u.arm[1].rotation.set(0, 0, s); };
const puffTex = canvasTex(128, 128, g => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,0.95)'); r.addColorStop(0.5, 'rgba(255,255,255,0.5)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
const schild = (txt, w, h, f, bg, fg, rand = null) => canvasTex(w, h, g => { g.fillStyle = bg; rr(g, 0, 0, w, h, h * .16); g.fill(); if (rand) { g.strokeStyle = rand; g.lineWidth = h * .06; rr(g, h * .07, h * .07, w - h * .14, h * .86, h * .12); g.stroke(); } g.fillStyle = fg; g.font = `900 ${f}px ${FF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, w / 2, h / 2 + f * .05, w * .9); });
const LR = 2.4, VF = 9, BREMS = 2.3;   // Fahrspur, Tempo (m je P-Sekunde), Bremsdauer
const XBR = VF * (T.br2 + .1 - T.los - .7), XEND = XBR + VF * BREMS / 2, XB = XEND + 14;   // Bremspunkt, Halt vor der Brücke, Brücke
const RB = (a, b, c, r = .04) => new RoundedBoxGeometry(a, b, c, 2, r), CY = (a, b, h, n = 20) => new THREE.CylinderGeometry(a, b, h, n);
const HOLZ = '#b9783c', DHOLZ = '#7a4a26', RO = '#e2312a', WS = '#fbfcff', GELB = '#ffcf1f', BLAU = '#2f6fd6';
const SNOW = new THREE.MeshStandardMaterial({ color: '#f4f8ff', roughness: .95 }), snowS = new THREE.MeshStandardMaterial({ color: '#f4f8ff', roughness: .95, side: THREE.DoubleSide });
const GLUEH = c => new THREE.MeshBasicMaterial({ color: c, fog: false });
// ---------- Winterstraße am Morgen
{ const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), X1 = -160, X2 = XB + 260, n = 0;
  const as = new THREE.Mesh(new THREE.BoxGeometry(X2 - X1, .1, 9.4), lam('#5f6b7c')); as.position.set((X1 + X2) / 2, .01, 0); as.receiveShadow = true; scene.add(as);
  for (const z of [-4.35, 4.35, -.55, .55]) { const s = new THREE.Mesh(new THREE.BoxGeometry(X2 - X1, .02, Math.abs(z) > 1 ? .8 : .5), new THREE.MeshLambertMaterial({ color: '#e4ebf6', transparent: true, opacity: Math.abs(z) > 1 ? 1 : .5 })); s.position.set((X1 + X2) / 2, .07, z); s.receiveShadow = true; scene.add(s); }
  const ND = Math.floor((X2 - X1) / 9), dash = new THREE.InstancedMesh(new THREE.BoxGeometry(4, .02, .16), new THREE.MeshBasicMaterial({ color: '#ffffff' }), ND); for (let i = 0; i < ND; i++) { m.makeTranslation(X1 + i * 9, .085, 0); dash.setMatrixAt(i, m); } scene.add(dash);
  // Schneewälle
  const NW = Math.floor((X2 - X1) / 1.0) * 2, wall = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 12, 8), SNOW, NW); for (let i = 0; i < NW; i++) { const s = .8 + .5 * rnd(); m.compose(V(X1 + (i >> 1) + rnd() * .4, .05, (i % 2 ? 1 : -1) * (5.75 + .25 * rnd())), q, V(1.1 * s, .55 * s, .85)); wall.setMatrixAt(i, m); } wall.receiveShadow = true; scene.add(wall);
  // Häuser mit verschneiten Dächern
  const ft = canvasTex(256, 256, (g) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256); for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) { const an = (x * 5 + y * 7) % 3 === 0; g.fillStyle = '#f7f4ee'; g.fillRect(24 + x * 78, 22 + y * 80, 54, 56); g.fillStyle = an ? '#ffd77a' : '#5a6b86'; g.fillRect(30 + x * 78, 28 + y * 80, 42, 44); g.fillStyle = '#f7f4ee'; g.fillRect(49 + x * 78, 28 + y * 80, 4, 44); g.fillStyle = '#ffffff'; g.fillRect(20 + x * 78, 76 + y * 80, 62, 7); } });
  const H = []; for (let x = X1; x < X2; x += 12.6) for (const s of [1, -1]) { if (Math.abs(x - XB) < 12) continue; H.push([x + rnd() * 1.5, s * (15.5 + rnd() * 2.2), 9.6 + rnd() * 1.8, 6 + Math.floor(rnd() * 3) * 1.7]); }
  for (let i = 0; i < 150; i++) { const s = i % 2 ? 1 : -1; H.push([X1 + rnd() * (X2 - X1), s * (34 + rnd() * 70), 9 + rnd() * 5, 6 + rnd() * 7]); }
  const hg = new THREE.BoxGeometry(1, 1, 1); hg.translate(0, .5, 0); const rg = new THREE.CylinderGeometry(.5, .5, 1, 3, 1); rg.rotateZ(Math.PI / 2); rg.rotateX(Math.PI / 6); rg.translate(0, .25, 0);
  const hm = new THREE.InstancedMesh(hg, new THREE.MeshLambertMaterial({ map: ft }), H.length), rm = new THREE.InstancedMesh(rg, SNOW, H.length), HF = ['#ffd9b0', '#f6b8a0', '#fbe7b8', '#bfe0d4', '#c7d6f4', '#f3c6d4', '#fff1dc']; H.forEach(([x, z, b, h], i) => { m.compose(V(x, 0, z), q, V(b, h, 8)); hm.setMatrixAt(i, m); hm.setColorAt(i, new THREE.Color(HF[i % 7])); m.compose(V(x, h, z), q, V(b + .9, 4.4, 9.8)); rm.setMatrixAt(i, m); }); hm.castShadow = rm.castShadow = true; hm.receiveShadow = true; scene.add(hm, rm);
  // Tannen mit Schnee
  const N = 420, tg = new THREE.InstancedMesh(new THREE.ConeGeometry(1.7, 3.4, 10), lam('#2f6350'), N), ts = new THREE.InstancedMesh(new THREE.ConeGeometry(1.35, 3.0, 10), SNOW, N), st = new THREE.InstancedMesh(new THREE.CylinderGeometry(.2, .26, 1.4, 7), lam('#6b4a30'), N); for (let i = 0; i < N; i++) { const s = .8 + .8 * rnd(), nahe = i % 4 === 0, z = (i % 2 ? 1 : -1) * (nahe ? 9.6 + rnd() * 1.2 : 26 + rnd() * 120), x = X1 + rnd() * (X2 - X1), weg = Math.abs(x - XB) < 14 || (nahe && x > XEND - 26 && x < XEND + 8); m.compose(V(x, 2.7 * s, z), q, V(s, s, s).multiplyScalar(weg ? .001 : 1)); tg.setMatrixAt(i, m); m.compose(V(x, 3.35 * s, z), q, V(s, s, s).multiplyScalar(weg ? .001 : 1)); ts.setMatrixAt(i, m); m.compose(V(x, .6 * s, z), q, V(s, s, s).multiplyScalar(weg ? .001 : 1)); st.setMatrixAt(i, m); } tg.castShadow = true; scene.add(tg, ts, st);
  // Laternen
  for (let x = -45; x < XB + 60; x += 25) for (const s of [1, -1]) { if (Math.abs(x - XB) < 9 || (s > 0 && x > XEND - 24 && x < XEND + 6)) continue; const p = mesh(CY(.07, .1, 5, 10), '#3a4657'); p.position.set(x + (s > 0 ? 9 : 0), 2.5, s * 7); scene.add(p); const k = new THREE.Mesh(new THREE.SphereGeometry(.3, 14, 10), GLUEH('#ffe6a0')); k.position.set(p.position.x, 5.15, s * 7); scene.add(k); const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, color: '#ffd58a', transparent: true, opacity: .5, depthWrite: false })); h.scale.setScalar(2.4); h.position.copy(k.position); scene.add(h); }
  // Berge
  for (let i = 0; i < 44; i++) { const s = i % 2 ? 1 : -1, h = 90 + rnd() * 90, r = h * (.75 + .3 * rnd()), x = -300 + (i >> 1) * 52 + rnd() * 30, z = s * (330 + rnd() * 120), g = new THREE.ConeGeometry(r, h, 7, 6), c = [], pa = g.attributes.position; for (let k = 0; k < pa.count; k++) { const y = pa.getY(k) / h + .5; if (y > .02 && y < .98) { pa.setX(k, pa.getX(k) * (1 + .22 * Math.sin(k * 7.3 + i))); pa.setZ(k, pa.getZ(k) * (1 + .22 * Math.cos(k * 5.1 + i))); } const f = new THREE.Color(y > .45 + .1 * Math.sin(k * 3) ? '#ffffff' : '#8fa6d2'); c.push(f.r, f.g, f.b); } g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); const b = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, fog: true })); b.position.set(x, h / 2 - 6, z); b.rotation.y = rnd() * 6; scene.add(b); }
  for (let i = 0; i < 60; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, color: ['#ffffff', '#ffe3e3', '#eadcff'][i % 3], transparent: true, opacity: .8, depthWrite: false, fog: false })), w = 30 + rnd() * 50; s.scale.set(w, w * .32, 1); s.position.set(-200 + Math.floor(i / 3) * 50 + (i % 3) * 16, 60 + rnd() * 70, (Math.floor(i / 3) % 2 ? 1 : -1) * (130 + rnd() * 120)); scene.add(s); } }
// Ampel am Start
const ampel = new THREE.Group(), lampen = []; scene.add(ampel); { const B = new FIG.Bau(); B.add('matt', CY(.09, .11, 5.4, 12), '#3a4657', { p: V(0, 2.7, 0) }).add('matt', CY(.06, .06, 3.4, 10), '#3a4657', { p: V(0, 5.2, -1.7), r: [Math.PI / 2, 0, 0] }).add('matt', RB(.36, 1.3, .5, .08), '#20262f', { p: V(0, 4.6, -3.2) }); B.fertig(ampel); for (const [i, y] of [[0, 5.0], [1, 4.6], [2, 4.2]]) { const l = new THREE.Mesh(new THREE.SphereGeometry(.17, 18, 12), GLUEH('#333')); l.scale.x = .5; l.position.set(-.2, y, -3.2); ampel.add(l); lampen.push(l); } ampel.position.set(9.5, 0, 5.6); }
// ---------- Fahrzeuge und Rüdiger
const rCar = FIG.kombi(); scene.add(rCar);
const walk = FIG.ruedigerZuFuss(); scene.add(walk);
{ const R = new FIG.Bau(), pw = [[.72, .375, .02], [.86, .445, .06], [1.02, .465, .08], [1.18, .425, .04], [1.32, .335, 0], [1.42, .235, -.02]]; R.add('stoff', FIG.mantel(pw, { zs: 1.12, gap: .95, nh: 48, np: 60, farbe: h => (h > .3 && h < .42) || (h > .58 && h < .7) ? '#eef4f2' : '#d6f51e' }), null); const g = new THREE.Group(); R.fertig(g); g.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.side = THREE.DoubleSide; } }); rCar.userData.rued.add(g); walk.userData.oben.add(g.clone()); }   // Level 3: zweite Warnweste
const duCar = FIG.wagen({ farbe: '#b8140e', dach: -1.15, holz: false, traeger: false, kz: 'DU 1', lehne: .4, kopfst: false }); scene.add(duCar);
{ const d = FIG.person({ i: 6 }); d.scale.setScalar(.9); d.position.set(0, .04, -.35); d.userData.leg.forEach(l => l.visible = false); d.userData.arm.forEach(a => a.rotation.z = 1.25); duCar.add(d); duCar.userData.du = d; }
const NG = 9, NS = 26, VK = FIG.verkehr(NG + NS); scene.add(VK.g); const FARB = ['#d9483b', '#2f6fd6', '#e9ebee', '#3a3f46', '#e8a13a', '#8d949c', '#1f7a5a', '#f4f4f2', '#7d1f2a', '#24406b'];
const KN = 260, konf = new THREE.InstancedMesh(new THREE.PlaneGeometry(.2, .12), new THREE.MeshBasicMaterial({ color: '#fff', side: THREE.DoubleSide }), KN), kB = Array.from({ length: KN }, (_, i) => { konf.setColorAt(i, new THREE.Color(PAL[i % 8])); return [-17 + rnd() * 26, rnd() * 12, -5 + rnd() * 12, rnd() * 6.3, .8 + rnd()]; }); konf.frustumCulled = false; scene.add(konf);
// ---------- Schnee auf dem Dach: D fährt mit dem Kombi mit
const D = new THREE.Group(); scene.add(D);
function schneeklotz(l, h, b, r = .2, k = .05, s0 = 0) { let g = new RoundedBoxGeometry(l, h, b, 9, r); g.deleteAttribute('uv'); g.deleteAttribute('normal'); g = mergeVertices(g, 1e-4); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), o = y > -h * .4 ? 1 : .4, n = Math.sin(x * 3.1 + s0 + z * 2) + .6 * Math.sin(x * 6.7 + z * 5.3 + y * 4 + s0) + .5 * Math.cos(z * 7.1 + y * 5 + s0 * 2); p.setXYZ(i, x + k * o * .8 * Math.sin(y * 6 + z * 5 + s0), y + k * o * n + h / 2, z + k * o * Math.cos(x * 5 + y * 6 + s0)); } g.computeVertexNormals(); const m = new THREE.Mesh(g, SNOW); m.castShadow = m.receiveShadow = true; return m; }
const klotz = schneeklotz(2.62, 1, 1.6, .24, .045, 1); D.add(klotz);   // Einheitshöhe 1
const nasen = [[-.5, -.82], [.15, -.8], [-1.5, -.83], [-1.1, .82], [.1, .82], [.42, -.3], [.44, .35]].map(([x, z], i) => { const m = schneeklotz(.7, .34, .34, .15, .03, i * 2); m.position.set(x, 2.12, z); D.add(m); return m; });
const DX = -.83, DY = 2.2;
const platte = new THREE.Group(); scene.add(platte); { const m = new THREE.Mesh(RB(2.5, .13, 1.5, .05), new THREE.MeshPhysicalMaterial({ color: '#8ccbff', roughness: .12, transparent: true, opacity: .88, envMapIntensity: 1.6, side: THREE.DoubleSide })); m.castShadow = true; platte.add(m); const B = new FIG.Bau(); for (const [a, b, c, d] of [[-1.1, -.5, -.3, .2], [-.3, .2, .3, -.4], [-.3, .2, .1, .65], [.3, -.4, 1.1, -.1]]) B.add('matt', FIG.schlauch([V(a, .068, b), V((a + c) / 2 + .05, .068, (b + d) / 2 - .06), V(c, .068, d)], [.012, .016, .01], { n: 5, m: 8 }), '#f2fbff'); B.fertig(platte); platte.userData.li = Array.from({ length: 10 }, (_, i) => { const a = i / 10 * 6.283, l = new THREE.Mesh(new THREE.SphereGeometry(.1, 12, 8), GLUEH(['#ff5a4a', '#ffd33d', '#6fe08a', '#7dc8ff'][i % 4])); l.position.set(1.12 * Math.cos(a), -.1, .62 * Math.sin(a)); platte.add(l); return l; }); }
const zoll = new THREE.Group(); D.add(zoll); { const t = canvasTex(120, 1000, (g, w, h) => { g.fillStyle = '#ffd33d'; g.fillRect(0, 0, w, h); g.fillStyle = '#1a1a1a'; for (let i = 0; i <= 50; i++) g.fillRect(0, h - i * 20 - 3, i % 10 ? 30 : 62, 5); g.font = `900 52px ${FF}`; g.textAlign = 'right'; for (let i = 1; i <= 4; i++) g.fillText(i * 10, w - 6, h - i * 200 + 18); }); const s = tafel(t, .1, .62); s.rotation.y = Math.PI; s.position.y = .31; zoll.add(s); zoll.position.set(-.55, DY + .02, -.9); }
// Schneeball
const ballS = schneeklotz(.5, .5, .5, .24, .03, 3); scene.add(ballS); const batz = new THREE.Group(); duCar.add(batz); { const M = []; for (let i = 0; i < 22; i++) { const a = i * 2.4, r = .05 * Math.sqrt(i) * 1.5, s = .16 - .004 * i; const m = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), SNOW); m.scale.set(.05, s, s); m.position.set(0, r * Math.sin(a), r * 1.25 * Math.cos(a)); batz.add(m); M.push(m); } batz.position.set(.72, 1.72, -.3); batz.rotation.z = .64; }
const tuet = Array.from({ length: 3 }, () => { const m = new THREE.Mesh(new THREE.TorusGeometry(1, .06, 8, 40), new THREE.MeshBasicMaterial({ color: '#ffd33d', transparent: true })); scene.add(m); return m; });
// ---------- Piste vom Dach zur Straße
const PN = 40, QS = [[-1, -.3], [-1, .16], [-.86, .2], [-.72, .02], [0, 0], [.72, .02], [.86, .2], [1, .16], [1, -.3]], piste = new THREE.Mesh(new THREE.BufferGeometry(), snowS); { const I = [], K2 = QS.length; for (let i = 0; i < PN; i++) for (let j = 0; j < K2; j++) { const a = i * K2 + j, b = i * K2 + (j + 1) % K2; I.push(a, a + K2, b, b, a + K2, b + K2); } piste.geometry.setIndex(I); piste.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array((PN + 1) * K2 * 3), 3)); piste.castShadow = piste.receiveShadow = true; piste.frustumCulled = false; } D.add(piste);
const PL = 11, PX0 = -1.75, pB = u => .74 + .75 * u, pP = (u, Hh) => V(PX0 - PL * u, .12 + (Hh - .12) * (1 - ease(Math.pow(u, .82))) + .16 * Math.sin(u * 13) * u * (1 - u) * 3, 0);
let pistH = -1; function setPiste(Hh, len) { const k = Hh * 100 + len; if (k === pistH) return; pistH = k; const p = piste.geometry.attributes.position; let n = 0; for (let i = 0; i <= PN; i++) { const u = i / PN * len, c = pP(u, Hh), b = pB(u); for (const [z, y] of QS) p.setXYZ(n++, c.x, Math.max(.02, c.y + y), z * b); } p.needsUpdate = true; piste.geometry.computeVertexNormals(); }
const stangen = Array.from({ length: 8 }, (_, i) => { const g = new THREE.Group(), B = new FIG.Bau(), c = i % 4 < 2 ? RO : BLAU; B.add('matt', CY(.03, .03, 1.1, 8), c, { p: V(0, .55, 0) }).add('matt', RB(.02, .3, .42, .008), c, { p: V(0, .92, .22) }); B.fertig(g); D.add(g); return g; });
function schlitten() { const g = new THREE.Group(), B = new FIG.Bau(); for (const s of [1, -1]) B.add('matt', FIG.schlauch([V(-.5, .05, s * .2), V(.35, .05, s * .2), V(.55, .16, s * .2), V(.5, .3, s * .2)], [.03], { n: 7, m: 18 }), DHOLZ); for (let i = 0; i < 4; i++) B.add('matt', RB(.95, .035, .09, .012), '#e0a35a', { p: V(-.02, .26, -.18 + i * .12) }); for (const x of [-.3, .25]) B.add('matt', RB(.05, .2, .42, .015), DHOLZ, { p: V(x, .15, 0) }); B.fertig(g); return g; }
const kids = Array.from({ length: 5 }, (_, i) => { const g = new THREE.Group(), s = schlitten(), p = FIG.person({ i: [3, 8, 1, 12, 5][i], kind: true, q: 1 }); g.add(s); p.position.set(-.12, -.3, 0); p.userData.leg.forEach((l, j) => { l.rotation.set((j ? -1 : 1) * .12, 0, 1.45); }); g.add(p); g.userData.p = p; scene.add(g); return g; });
const lauf = Array.from({ length: 3 }, (_, i) => { const p = FIG.person({ i: [7, 2, 10][i], kind: true, q: 1, mund: { hoch: -.1, w: .24, h: .16 }, braue: .3 }), s = schlitten(); scene.add(p, s); return { p, s }; });
const spray = Array.from({ length: 34 }, (_, i) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, color: '#ffffff', transparent: true, depthWrite: false })); scene.add(s); return s; });
// ---------- Skilift
const lift = new THREE.Group(); D.add(lift); const LZ0 = 2.55, LB = .75, raeder = [], seile = [], LXU = -13.2; { const st = (x, h) => { const g = new THREE.Group(), B = new FIG.Bau(); B.add('lack', CY(.13, .17, h, 14), RO, { p: V(0, h / 2, 0) }).add('lack', RB(.2, .2, 2 * LB + .3, .05), RO, { p: V(0, h - .08, 0) }).add('matt', RB(1.7, .08, .26, .03), BLAU, { p: V(.1, .08, 0) }); for (const s of [1, -1]) B.add('metall', CY(.16, .16, .1, 18), '#c9d2dc', { p: V(0, h + .06, s * LB), r: [Math.PI / 2, 0, 0] }); B.fertig(g); g.position.set(x, 0, 0); lift.add(g); return g; }; lift.userData.st = [st(-10, 3), st(-5, 3)]; for (let i = 0; i < 2; i++) { const g = new THREE.Group(), B = new FIG.Bau(); B.add('lack', new THREE.TorusGeometry(LB, .07, 10, 40), GELB, { r: [Math.PI / 2, 0, 0] }); for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; B.add('metall', FIG.schlauch([V(0, 0, 0), V(LB * Math.cos(a), 0, LB * Math.sin(a))], [.03], { n: 6, m: 3 }), '#c9d2dc'); } B.add('lack', CY(.16, .16, .3, 16), RO); B.fertig(g); lift.add(g); raeder.push(g); } for (const s of [1, -1]) { const m = mesh(CY(.025, .025, 1, 6), '#2b323c'); lift.add(m); seile.push(m); }
  const B = new FIG.Bau(); B.add('lack', CY(.16, .2, 1, 14), RO, { p: V(0, .5, 0) }); lift.userData.mu = B.fertig(); lift.add(lift.userData.mu); const B2 = new FIG.Bau(); B2.add('lack', CY(.12, .15, 1, 14), RO, { p: V(0, .5, 0) }); lift.userData.mo = B2.fertig(); lift.add(lift.userData.mo); lift.position.z = LZ0; }
const sessel = Array.from({ length: 8 }, (_, i) => { const g = new THREE.Group(), B = new FIG.Bau(); B.add('metall', FIG.schlauch([V(0, 0, 0), V(0, -.7, 0), V(-.3, -.95, 0), V(-.32, -1.5, 0)], [.028], { n: 7, m: 20 }), '#5b6673').add('lack', RB(.5, .07, 1.0, .03), [RO, BLAU, GELB, '#3aa35b'][i % 4], { p: V(-.02, -1.62, 0) }).add('lack', RB(.07, .5, 1.0, .03), [RO, BLAU, GELB, '#3aa35b'][i % 4], { p: V(-.3, -1.35, 0) }).add('metall', FIG.schlauch([V(-.3, -1.3, .5), V(.25, -1.3, .52), V(.25, -1.3, -.52), V(-.3, -1.3, -.5)], [.02], { n: 6, m: 24 }), '#dfe4e8'); B.fertig(g); lift.add(g); const kd = i % 2 === 0; if (i !== 3) { const p = FIG.person({ i: 14 + i * 3, kind: kd, q: .7 }); p.userData.leg.forEach(l => l.rotation.z = 1.1); p.scale.multiplyScalar(kd ? 1 : .8); p.position.set(-.05, kd ? -2.2 : -2.27, 0); g.add(p); g.userData.p = p; } return g; });
// ---------- Ernas Hütte
const huette = new THREE.Group(); D.add(huette); const HH = 2.55; { const B = new FIG.Bau(), bx = 1.05, bz = .8; for (let k = 0; k < 9; k++) { const y = .1 + k * .18; for (const [a, z, l] of k < 4 || k === 8 ? [[0, -bz, 1], [0, bz, 1]] : [[0, bz, 1]]) B.add('matt', FIG.schlauch([V(-bx - .1, y, z), V(bx + .1, y, z)], [.092], { n: 9, m: 4 }), k % 2 ? '#b97a42' : '#a86a36'); if (k >= 4 && k < 8) for (const s of [1, -1]) B.add('matt', FIG.schlauch([V(s * bx + .1, y, -bz), V(s * (bx - .24), y, -bz)], [.092], { n: 9, m: 3 }), k % 2 ? '#b97a42' : '#a86a36'); for (const s of [1, -1]) B.add('matt', FIG.schlauch([V(s * bx, y + .05, -bz - .1), V(s * bx, y + .05, bz + .1)], [.092], { n: 9, m: 4 }), k % 2 ? '#a86a36' : '#b97a42'); }
  B.add('matt', RB(2.0, .06, .42, .02), '#e0a35a', { p: V(0, .84, -bz - .1) }); for (const s of [1, -1]) { B.add('matt', RB(2.7, .09, 1.3, .03), DHOLZ, { p: V(0, 2.02, s * .52), r: [s * .52, 0, 0] }); } B.add('matt', RB(.36, .8, .36, .03), '#b5533e', { p: V(.65, 2.35, .4) }); for (let i = 0; i < 3; i++) B.add('glanz', CY(.075, .06, .15, 16), [RO, WS, BLAU][i], { p: V(-.75 + i * .24, .95, -bz - .1) }); B.fertig(huette);
  for (const s of [1, -1]) { const m = schneeklotz(2.78, .24, 1.4, .11, .02, s); m.position.set(0, 2.02 + .06, s * .55); m.rotation.x = s * .52; huette.add(m); } const ku = schneeklotz(.44, .14, .44, .06, .01, 5); ku.position.set(.65, 2.72, .4); huette.add(ku); const li = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.5), GLUEH('#ffcf7a')); li.rotation.y = Math.PI; li.position.set(0, .95, .68); huette.add(li);
  const t = tafel(schild('ERNAS HÜTTE', 900, 170, 120, '#4a2812', '#ffe9b0', '#ffcf1f'), 1.9, .36); t.rotation.y = Math.PI; t.position.set(0, 1.74, -bz - .42); huette.add(t); huette.userData.kl = Array.from({ length: 13 }, (_, i) => { const l = new THREE.Mesh(new THREE.SphereGeometry(.05, 10, 8), GLUEH(['#ff5a4a', '#ffd33d', '#6fe08a', '#7dc8ff'][i % 4])); l.position.set(-1.2 + i * .2, 1.4 - .06 * Math.sin(i * 1.05), -1.15); huette.add(l); return l; }); huette.position.x = DX + .22; }
const erna = FIG.erna({ roll: false }); scene.add(erna); const becher = new THREE.Group(); { const B = new FIG.Bau(); B.add('lack', CY(.13, .1, .24, 20), RO).add('lack', FIG.schlauch([V(.11, .07, 0), V(.21, .05, 0), V(.2, -.05, 0), V(.1, -.07, 0)], [.022], { n: 7, m: 14 }), RO).add('matt', CY(.115, .115, .02, 20), '#6b3a1c', { p: V(0, .115, 0) }).add('matt', FIG.kugel(12), '#ffffff', { p: V(0, .14, 0), s: [.08, .05, .08] }); B.fertig(becher); erna.add(becher); becher.position.set(.5, 1.24, .3); }
const hammer = new THREE.Group(); { const B = new FIG.Bau(); B.add('matt', CY(.03, .035, .62, 10), HOLZ, { p: V(0, .2, 0) }).add('metall', RB(.4, .18, .18, .03), '#c9d2dc', { p: V(0, .52, 0) }); B.fertig(hammer); erna.add(hammer); hammer.position.set(.5, 1.12, -.36); }
const balken = Array.from({ length: 12 }, (_, i) => { const m = mesh(CY(.1, .1, 2.0, 12), i % 2 ? '#b97a42' : '#a86a36'); scene.add(m); return m; });
const rauch = Array.from({ length: 16 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, color: '#f4f2f6', transparent: true, depthWrite: false })); scene.add(s); return s; });
// ---------- Brücke und Sprungschanze
const bruecke = new THREE.Group(); scene.add(bruecke); { const B = new FIG.Bau(); B.add('matt', RB(6.4, 1.1, 90, .1), '#a9b0bd', { p: V(0, 5.65, 0) }); for (const s of [1, -1]) { B.add('matt', RB(3, 5.2, 1.6, .1), '#959dab', { p: V(0, 2.6, s * 7.4) }).add('matt', RB(.24, .5, 90, .05), RO, { p: V(s * 3.0, 6.45, 0) }); for (const r of [6.95, 7.3]) B.add('metall', RB(.09, .09, 90, .02), '#dfe4e8', { p: V(s * 3.0, r, 0) }); } B.fertig(bruecke); const m = schneeklotz(6.2, .3, 12, .1, .03); m.position.y = 6.18; bruecke.add(m);
  const t = canvasTex(400, 400, g => { g.fillStyle = '#fff'; g.beginPath(); g.arc(200, 200, 196, 0, 7); g.fill(); g.strokeStyle = '#d8202a'; g.lineWidth = 44; g.beginPath(); g.arc(200, 200, 172, 0, 7); g.stroke(); g.fillStyle = '#111'; g.font = `900 124px ${FF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('3,8 m', 200, 212, 280); }); const s = new THREE.Mesh(new THREE.CircleGeometry(.85, 36), new THREE.MeshBasicMaterial({ map: t })); s.rotation.y = -Math.PI / 2; s.position.set(-3.3, 5.7, LR - 2.6); bruecke.add(s); bruecke.position.set(XB, 0, 0); }
const SX = s => XB + 21 - 25 * s, SY = s => 8.0 + 13 * Math.pow(1 - s, 1.75) + .5 * Math.max(0, s - .8);
const schanze = new THREE.Group(); scene.add(schanze); { const N = 30, K2 = QS.length, P = [], I = []; for (let i = 0; i <= N; i++) { const s = i / N; for (const [z, y] of QS) P.push(SX(s), SY(s) + y * 1.4, LR + z * 1.7); } for (let i = 0; i < N; i++) for (let j = 0; j < K2; j++) { const a = i * K2 + j, b = i * K2 + (j + 1) % K2; I.push(a, a + K2, b, b, a + K2, b + K2); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); const m = new THREE.Mesh(g, snowS); m.castShadow = m.receiveShadow = true; schanze.add(m); const B = new FIG.Bau(); for (const [s, y0] of [[.02, 0], [.3, 0], [.58, 0], [.93, 6.2]]) for (const z of [1.55, -1.55]) B.add('lack', CY(.16, .2, SY(s) - y0 - .3, 12), RO, { p: V(SX(s), y0 + (SY(s) - y0 - .3) / 2, LR + z) }); for (const z of [1.75, -1.75]) B.add('lack', FIG.schlauch(Array.from({ length: 10 }, (_, i) => V(SX(i / 9), SY(i / 9) - .1, LR + z)), [.16], { n: 8, m: 40 }), RO); B.fertig(schanze); const t = tafel(schild('MERKT DOCH KEINER', 1300, 200, 118, GELB, '#1a1a1a'), 3.4, .52); t.rotation.y = -Math.PI / 2; t.position.set(SX(1) - .06, SY(1) - .62, LR); schanze.add(t); }
function ski(l = 1.9, c = BLAU, v = 0) { const g = new THREE.Group(), B = new FIG.Bau(); for (const s of [1, -1]) B.add('lack', FIG.schlauch([V(-l * .42, 0, s * .13), V(l * .45, 0, s * (.13 + v * .7)), V(l * .58, .12, s * (.13 + v * .9))], [.062], { n: 8, m: 18, fl: [1, .22] }), c); B.fertig(g); return g; }
const springer = Array.from({ length: 4 }, (_, i) => { const g = new THREE.Group(), k = new THREE.Group(), p = FIG.person({ i: 31 + i * 4, jacke: [RO, GELB, '#3aa35b', '#c74f8a'][i], hose: '#22252b', schal: false, q: 1 }); k.add(p); p.userData.arm.forEach((a, j) => a.rotation.set((j ? .25 : -.25), 0, -.55)); g.add(k); const s = ski(2.3, [GELB, BLAU, RO, '#ffffff'][i], .42); s.position.y = .06; g.add(s); g.userData = { k, p, s }; scene.add(g); return g; });
// ---------- Liftschlange, Chef, Schild
const anz = FIG.person({ i: 9, jacke: '#262b36', hose: '#262b36', muetze: false, haar: '#4a3a2c', schal: false, glatt: true, q: 1, mimik: { froh: { hoch: .14, w: .32, h: .16 }, ups: { hoch: -.06, w: .3, h: .26 } } }); { const B = new FIG.Bau(); B.add('matt', FIG.schlauch([V(.235, 1.46, 0), V(.275, 1.3, 0), V(.29, 1.05, 0)], [.03, .045, .06], { n: 10, m: 10, fl: [1, .3] }), RO).add('matt', RB(.05, .2, .22, .02), '#ffffff', { p: V(.2, 1.44, 0) }); B.fertig(anz); const s = ski(1.9, RO); s.position.y = .06; anz.add(s); scene.add(anz); const K = new FIG.Bau(); K.add('matt', RB(.5, .36, .14, .04), '#6b3f22', { p: V(.06, -.92, 0) }).add('metall', RB(.08, .06, .16, .01), GELB, { p: V(.06, -.8, 0) }).add('matt', FIG.schlauch([V(-.06, -.74, 0), V(.06, -.66, 0), V(.18, -.74, 0)], [.02], { n: 6, m: 10 }), '#4a2a16'); K.fertig(anz.userData.arm[0]); }
const duF = FIG.person({ i: 6 }); scene.add(duF); { const s = ski(1.8, BLAU); s.position.y = .06; duF.add(s); }
const schl = Array.from({ length: 9 }, (_, i) => { const p = FIG.person({ i: 50 + i * 3, kind: i % 3 === 1, q: .55 }), s = ski(1.8, PAL[i % 8]); s.position.y = .06; p.add(s); scene.add(p); return p; });
const zusch = Array.from({ length: 8 }, (_, i) => { const p = FIG.person({ i: 81 + i * 5, kind: i % 3 === 0, q: .5 }); scene.add(p); return p; });
const gross = new THREE.Group(); scene.add(gross); { const s = tafel(schild('SKIGEBIET RÜDIGER', 2300, 360, 208, BLAU, '#ffffff', '#ffffff'), 13.6, 2.13); s.rotation.y = Math.PI; gross.add(s); for (let i = 0; i < 28; i++) for (const y of [1.25, -1.25]) { const b = new THREE.Mesh(new THREE.SphereGeometry(.13, 8, 6), GLUEH('#fff0b0')); b.position.set(-6.75 + i * .5, y, -.1); gross.add(b); } for (const x of [-6, 6]) { const p = mesh(CY(.16, .2, 9, 12), RO); p.position.set(x, -4.9, .3); gross.add(p); } const k = schneeklotz(13.6, .4, .6, .16, .04); k.position.set(0, 1.05, .1); gross.add(k); gross.position.set(XEND - 5.5, 9.6, 9.6); }
const wimpel = new THREE.Group(); scene.add(wimpel); for (const [a, b] of [[V(XEND - 22, 6.5, 7.5), V(XEND + 9, 6.6, 7.5)], [V(XEND - 22, 6.8, -7), V(XEND + 9, 6.8, 7.5)]]) for (let i = 0; i < 34; i++) { const u = (i + .5) / 34, q = a.clone().lerp(b, u); q.y -= 1.6 * 4 * u * (1 - u) * .5; const m = new THREE.Mesh(new THREE.ConeGeometry(.28, .5, 3), lam(PAL[i % 8])); m.scale.z = .1; m.rotation.x = Math.PI; m.rotation.z = 0; m.position.copy(q); wimpel.add(m); }
// ---------- Teelöffel, Strafzettel, Skipass
const loeffel = new THREE.Group(); { const B = new FIG.Bau(); B.add('metall', FIG.schlauch([V(-.12, 0, 0), V(.08, .012, 0), V(.24, 0, 0)], [.016, .01, .014], { n: 8, m: 14 }), '#eef2f6').add('metall', FIG.kugel(18), '#eef2f6', { p: V(.31, 0, 0), s: [.085, .02, .055] }).add('matt', FIG.kugel(14), '#ffffff', { p: V(.31, .03, 0), s: [.06, .04, .042] }); B.fertig(loeffel); } walk.userData.halte(0, loeffel, .03);
const zettel = new THREE.Group(); scene.add(zettel); { const t = canvasTex(1024, 820, (g, w, h) => { g.fillStyle = '#fffdf6'; g.fillRect(0, 0, w, h); g.fillStyle = '#e8312a'; g.fillRect(0, 40, w, 170); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.font = `900 104px ${FF}`; g.fillText('STRAFZETTEL', w / 2, 130); g.fillStyle = '#1a1a1a'; g.font = `800 60px ${FF}`; g.fillText('Schnee auf dem Autodach', w / 2, 290, 960); g.font = `900 220px ${FF}`; g.fillStyle = '#e8312a'; g.fillText('??? €', w / 2, 490, 960); g.fillStyle = '#1a1a1a'; g.font = `800 52px ${FF}`; g.fillText('§ 23 StVO', w / 2, 690); }); zettel.add(tafel(t, .8, .64)); }
const pass = new THREE.Group(); scene.add(pass); { const t = canvasTex(520, 760, (g, w, h) => { const v = g.createLinearGradient(0, 0, 0, h); v.addColorStop(0, '#2f6fd6'); v.addColorStop(1, '#7dc8ff'); g.fillStyle = v; rr(g, 0, 0, w, h, 50); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(30, 560); g.lineTo(200, 270); g.lineTo(300, 430); g.lineTo(370, 330); g.lineTo(490, 560); g.fill(); g.font = `900 104px ${FF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SKIPASS', w / 2, 140, 460); g.font = `900 64px ${FF}`; g.fillText('RÜDIGER', w / 2, 660); }); const c = tafel(t, .46, .67); pass.add(c); const B = new FIG.Bau(); B.add('matt', FIG.schlauch([V(0, .33, 0), V(-.05, 1.2, 0), V(0, 2.6, 0)], [.014], { n: 6, m: 10 }), RO); B.fertig(pass); }
const SNN = 900, snow = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ map: puffTex, color: '#ffffff', size: .22, transparent: true, opacity: .95, depthWrite: false })), snB = Array.from({ length: SNN }, () => [rnd() * 50, rnd() * 24, rnd() * 50, rnd() * 6.3, 1.1 + rnd()]); snow.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(SNN * 3), 3)); snow.frustumCulled = false; snow.material.onBeforeCompile = q => { q.vertexShader = q.vertexShader.replace('#include <logdepthbuf_vertex>', 'gl_PointSize = min(gl_PointSize, 16.0);\n#include <logdepthbuf_vertex>'); }; scene.add(snow);
// ---------- Bewegung (w = Weltzeit)
const plopp = (w, t0, d = .34) => { const k = clamp((w - t0) / d, 0, 1); return w < t0 ? 0 : k < 1 ? ease(k) + .22 * Math.sin(k * Math.PI) * k : 1; };
const xk = w => { const t = w - T.los; if (t <= 0) return 0; const s = w - (T.br2 + .1); if (s <= 0) return t < 1.4 ? VF * t * t / 2.8 : VF * (t - .7); return s < BREMS ? XBR + VF * (s - s * s / (2 * BREMS)) : XEND; };
const xd = w => { if (w < T.und) return lerp(-62, -7.4, 1 - Math.pow(1 - clamp((w - T.du + .3) / (T.und - T.du + .3), 0, 1), 1.8)); return xk(w - .25 * clamp(w - T.los, 0, 1)) - lerp(7.4, 17.2, ease((w - T.dru) / (T.rod - T.dru))) - (w > T.ex - .05 ? 12 : 0); };
const mod = (a, b) => ((a % b) + b) % b;
const LXO = -2.1;
const KAM = V(0, -99, 0);   // Kamera (kein Konfetti direkt vor der Linse)
// Rüdiger lehnt sich aus dem Fenster (Drehpunkt Hüfte), k = 0..1
function lehnen(k) { const r = rCar.userData.rued, th = -1.0 * k, h = .855; r.rotation.set(th, .3 * k, 0); r.position.set(0, .19 + h - h * Math.cos(th), -.35 - h * Math.sin(th)); }
let ST = { h: .5, H: 2.7 };
function updateWelt(w, opt = {}) {
  const s = (t, d) => opt.auf ? 1 : plopp(w, t, d), x = xk(w), v = (xk(w + .05) - xk(w - .05)) / .1, frei = w >= T.und2 - .02 && !opt.auf, wack = v > 1 ? .004 * Math.sin(w * 31) : .002 * Math.sin(w * 24);
  rCar.position.set(x, .012 * Math.abs(Math.sin(w * 13)) * Math.min(1, v), LR); rCar.rotation.set(0, 0, wack + clamp(w - T.los, 0, 1.4) * (w < T.los + 1.4 ? .02 : 0)); for (const r of rCar.userData.rad) r.rotation.z = -(x / .39) % 6.283; rCar.userData.fahrer.visible = !frei; lehnen(opt.lehn || 0);
  const xx = xd(w); duCar.position.set(xx, 0, LR); duCar.rotation.z = .003 * Math.sin(w * 27); for (const r of duCar.userData.rad) r.rotation.z = -(xx / .39) % 6.283; duCar.userData.du.visible = !opt.innen && !(w > T.ud - .02 && !opt.auf); { const d = duCar.userData.du, hu = ease((w - T.hupst + .1) / .15) * (1 - ease((w - T.vom - .5) / .3)); d.userData.arm[0].rotation.set(0, 0, 1.25 + .22 * hu * Math.abs(Math.sin(w * 9))); d.userData.kopf.rotation.set(0, 0, .12 * hu * Math.sin(w * 16) - (w > T.fl && w < T.dru ? .5 : 0)); }
  { const g = w > T.los - .25; [['#ff3a2e', !g], ['#ffc02e', false], ['#39e06a', g]].forEach(([c, a], i) => lampen[i].material.color.set(a ? c : '#39404a')); ampel.visible = w < T.mk + 1; }
  // Schnee auf dem Dach
  const h = .5 + .55 * s(T.dru + .35) + .35 * s(T.lift) + .25 * s(T.huet), Hh = DY + h, bz = 1 + .1 * s(T.dru + .35) + .08 * s(T.huet); ST = { h, H: Hh }; D.position.copy(rCar.position); D.rotation.z = rCar.rotation.z; klotz.position.set(DX, DY, 0); klotz.scale.set(bz, h, bz); nasen.forEach((n, i) => { n.scale.y = 1 + .25 * Math.sin(i * 3); }); zoll.visible = w < T.also && !opt.auf; zoll.position.y = DY - .04; zoll.scale.setScalar(Math.max(.01, plopp(w, T.hal - .35)));
  // Eisplatte
  { const dauer = w - T.fl, zit = ease((w - T.vom) / .3) * (w < T.fl ? 1 : 0), heb = .16 * ease((w - T.loest) / .5); platte.visible = !opt.auf && (w < T.dru || w > T.cr - .15); platte.userData.li.forEach((l, i) => { l.visible = w > T.fl + .25; l.scale.setScalar(Math.sin(w * 14 + i * 2) > 0 ? 1.25 : .6); });
    if (w < T.fl) { platte.position.set(x + DX, DY + h + .06 + heb + .02 * zit * Math.sin(w * 60), LR); platte.rotation.set(.03 * zit * Math.sin(w * 47), 0, .05 * zit * Math.sin(w * 53) + heb * .6); }
    else if (w < T.cr - .2) { const x0 = xk(T.fl) + DX; platte.position.set(x0 + 10.5 * dauer + 1.5 * dauer * dauer, 3.1 + 5.2 * dauer - .9 * dauer * dauer + .5 * Math.sin(dauer * 5), LR + 2.2 * Math.sin(dauer * 2.2)); platte.rotation.set(.22 * Math.sin(dauer * 6), 7 * dauer, .2 * Math.cos(dauer * 6)); }
    else { const t = w - T.cr + .15, k = clamp(t / .75, 0, 1), y1 = Hh + 2.4, L1 = ease((t - .6) / .3); platte.position.set(x + DX + .22 + 5 * (1 - ease(k)), y1 + 13 * (1 - k * k) + (k >= 1 ? .35 * Math.abs(Math.sin((t - .75) * 9)) * Math.exp(-(t - .75) * 3.5) : 0), LR - 1.5 * (1 - ease(k)) - .62 * L1); platte.rotation.set(-.5 * L1 + .12 * Math.sin(w * 9) * (k < 1 ? 1 : Math.exp(-(t - .75) * 2)), 9 * (1 - k), .1 * Math.cos(w * 8) * (k < 1 ? 1 : Math.exp(-(t - .75) * 2))); } }
  // Schneeball auf deine Scheibe
  { const a = V(xk(T.sb + .2) - 2.1, 2.6, LR), k = clamp((w - T.sb - .2) / (T.kl - T.sb - .15), 0, 1), b = V(xd(T.kl) + .85, 1.72, LR - .3); ballS.visible = w > T.sb - .1 && w < T.kl + .02 && !opt.auf; if (w < T.sb + .2) ballS.position.set(x - 2.0 - .1 * ease((w - T.sb) / .2), 2.6 + .25 * ease((w - T.sb + .1) / .3), LR); else { ballS.position.copy(a).lerp(b, k); ballS.position.y += 1.1 * Math.sin(k * Math.PI); } ballS.rotation.set(w * 7, 0, w * 9); ballS.scale.setScalar(1 + .25 * k);
    const q = plopp(w, T.kl, .12); batz.visible = q > 0 && w < T.dru && !opt.auf; batz.scale.setScalar(Math.max(.01, q) * .8); const rut = ease((w - T.schb) / 3); batz.position.set(.72 + .09 * rut, 1.72 - .22 * rut, -.3); }
  tuet.forEach((m, i) => { const a = mod((w - T.hupst) * 1.6 + i / 3, 1); m.visible = w > T.hupst && w < T.fl && !opt.auf; m.position.set(xx + 2.5 + a * 4.4, .9 + a * .8, LR); m.rotation.set(0, Math.PI / 2, 0); m.scale.setScalar(.2 + a * 1.0); m.material.opacity = .9 * (1 - a); });
  // Piste und Kinder
  const pl = opt.auf ? 1 : clamp((w - T.rod + .1) / .55, 0, 1); piste.visible = pl > .02; if (piste.visible) setPiste(Hh, Math.max(.05, ease(pl)));
  stangen.forEach((g, i) => { const u = .16 + (i >> 1) * .24 + (i % 2) * .06, z = i % 2 ? 1 : -1, c = pP(u, Hh), q = s(T.rod + .3 + i * .05); g.visible = q > 0 && (z > 0 || u < .3); g.position.set(c.x, c.y + .1, z * pB(u) * .93); g.scale.setScalar(Math.max(.01, q)); g.rotation.y = Math.PI / 2 * 0; g.rotation.z = .06 * Math.sin(w * 6 + i); });
  kids.forEach((g, i) => { const t = (w - T.rod - .3) / 2.7 - i / 5, a = mod(t, 1), an = (t > 0 || !!opt.auf) && a < .8, u = Math.pow(a / .8, 1.25) * .97; g.visible = an; if (!an) return; const c = pP(u, Hh), c2 = pP(Math.min(1, u + .02), Hh), z = pB(u) * (.12 + .3 * Math.sin(i * 2.1 + u * 3)) * (i % 2 ? 1 : .8); g.position.set(x + c.x, c.y + .02 + .03 * Math.sin(w * 20 + i), LR + z); g.rotation.order = 'YZX'; g.rotation.set(.1 * Math.sin(w * 5 + i), Math.PI + .12 * Math.sin(u * 9 + i), Math.atan2(c2.y - c.y, c.x - c2.x)); const p = g.userData.p, hoch = i % 3 !== 1; p.userData.arm.forEach((r, j) => r.rotation.set((j ? 1 : -1) * (hoch ? .35 : .1) * -1, 0, hoch ? 2.55 + .25 * Math.sin(w * 15 + j * 2 + i) : 1.35)); p.userData.kopf.rotation.set(0, 0, .12); });
  lauf.forEach(({ p, s: sl }, i) => { const an = w > T.hoch - .05 && w < T.lift + .25 && !opt.auf; p.visible = sl.visible = an; if (!an) return; const u = .74 - i * .17 - .05 * (w - T.hoch), c = pP(u, Hh), c2 = pP(u + .13, Hh), z = -pB(u) * .42; p.position.set(x + c.x, c.y + .02, LR + z); p.rotation.set(0, 0, -.3); walkP(p, w * 7 + i * 2, .5); p.userData.arm[0].rotation.set(0, 0, -.9); p.userData.arm[1].rotation.set(0, 0, .3 + .2 * Math.sin(w * 7)); p.userData.kopf.rotation.set(0, 0, -.25 + .08 * Math.sin(w * 7)); sl.position.set(x + c2.x, c2.y + .02, LR + z); sl.rotation.set(0, 0, Math.atan2(c.y - c2.y, c.x - c2.x)); });
  spray.forEach((q, i) => { const an = (v > 1.5 || i % 3 === 0) && w > T.los && (piste.visible || i % 2 === 0); const a = mod(w * 1.7 + i / 34, 1), hin = i % 2, xs = hin && piste.visible ? PX0 - PL * .97 : -1.6 + (i % 4 > 1 ? 2.9 : 0); q.visible = an && !(xs > -2 && v < 1.5); const k = .3 + 1.1 * a; q.position.set(x + xs - a * (hin ? 1.2 : 2.4), .15 + .9 * a * (1 - a) * 2.2, LR + (((i * .618) % 1) * 2 - 1) * (hin && piste.visible ? 1.5 : 1.05)); q.scale.set(k, k, 1); q.material.opacity = .75 * (1 - a) * Math.min(1, a * 6); });
  // Lift
  { const q = s(T.lift, .45); lift.visible = q > 0; if (lift.visible) { const yu = 3.4, yo = Hh + 2.35, L = LXO - LXU, yl = X => lerp(yu, yo, (X - LXU) / L); lift.scale.y = Math.max(.02, q); raeder[0].position.set(LXU, yu, 0); raeder[1].position.set(LXO, yo, 0); raeder.forEach(r => r.rotation.y = -w * 2.4); lift.userData.mu.position.set(LXU, 0, 0); lift.userData.mu.scale.y = yu - .1; lift.userData.mo.position.set(LXO, 0, 0); lift.userData.mo.scale.y = yo - .1; lift.userData.st.forEach(g => g.scale.y = (yl(g.position.x) - .06) / 3); seile.forEach((m, i) => { const a = V(LXU, yu, (i ? -1 : 1) * LB), b = V(LXO, yo, (i ? -1 : 1) * LB), d = b.clone().sub(a), len = d.length(); m.scale.y = len; m.position.copy(a).add(b).multiplyScalar(.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); });
      sessel.forEach((g, i) => { const t = mod(w * 1.8 + i * L / 4, 2 * L), auf = t < L, X = auf ? LXU + t : LXO - (t - L), nah = Math.min(1, Math.min(mod(t, L), L - mod(t, L)) / .8); g.position.set(X, yl(X), (auf ? -1 : 1) * LB * Math.max(.15, nah)); g.rotation.set(0, auf ? 0 : Math.PI, .07 * Math.sin(w * 3 + i)); const p = g.userData.p; if (p) { p.userData.leg.forEach((l, j) => l.rotation.z = 1.0 + .3 * Math.sin(w * 5 + i + j * 2)); p.userData.arm[1].rotation.z = i % 2 ? 1.0 : 2.6 + .3 * Math.sin(w * 9 + i); p.userData.arm[0].rotation.z = 1.0; } }); } }
  // Hütte
  { const t0 = T.hu2 - .28, q = opt.auf ? 1 : clamp((w - t0) / .3, 0, 1), n = Math.max(0, w - t0 - .3); huette.visible = opt.auf || w > t0; huette.position.y = Hh - .05 + 7 * (1 - q * q); { const l = Math.max(0, w - T.cr - .6); huette.scale.y = opt.auf ? 1 : (1 - .16 * Math.sin(n * 16) * Math.exp(-n * 7)) * (1 - .3 * Math.sin(l * 13) * Math.exp(-l * 4)); } huette.userData.kl.forEach((l, i) => l.scale.setScalar(Math.sin(w * 9 + i * 2) > 0 ? 1.3 : .7));
    rauch.forEach((r, i) => { const a = mod(w * .5 + i / 16, 1); r.visible = huette.visible && (opt.auf || w > t0 + .6); r.position.set(x + huette.position.x + .65 - 2.6 * a * Math.min(1, v / 5 + .15), Hh + 2.8 + 2.4 * a, LR + .4 + .2 * Math.sin(i)); const k = .35 + 1.2 * a; r.scale.set(k, k, 1); r.material.opacity = .7 * (1 - a) * Math.min(1, a * 8); });
    const vor = w > T.D - .02 && w < T.ch - .02 && !opt.auf, inn = huette.visible && !vor, bau = w > T.hung + .75 && w < T.hu2 && !opt.auf; erna.visible = inn || vor || bau; if (vor) { walk.updateMatrixWorld(true); erna.scale.setScalar(.95); const e = ease((w - T.D) / .35); erna.position.copy(ERN).add(V(-1.6 * (1 - e), 0, .3 * (1 - e))); erna.rotation.set(0, WR + .25, 0); } else if (bau && !inn) { erna.scale.setScalar(.8); erna.position.set(x + DX + .2, Hh, LR); erna.rotation.set(0, Math.PI / 2, 0); } else { erna.scale.setScalar(.76); erna.position.set(x + huette.position.x + .32, huette.position.y + .06, LR - .22); erna.rotation.set(0, Math.PI / 2 + .1 * Math.sin(w * 2.5), 0); } erna.userData.mimik({ mund: .25 + .45 * Math.abs(Math.sin(w * 7)), braue: .75, lid: .85, blick: [0, 0], kopf: [.04 * Math.sin(w * 7), vor ? -.25 : 0, .06 * Math.sin(w * 3)] }); becher.position.y = 1.24 + .1 * Math.max(0, Math.sin(w * 4)); becher.visible = !bau; hammer.visible = bau; hammer.rotation.z = -.3 - .9 * Math.max(0, Math.sin(w * 13)); balken.forEach((m, i) => { const k = clamp((w - T.huet - .05 - i * .07) / .75, 0, 1); m.visible = bau && k > 0; m.position.set(x + DX + lerp(3.2 - (i % 3) * .5, .25, ease(k)) , lerp(.2, Hh + .12 + (i >> 1) * .19, k) + 2.2 * Math.sin(k * Math.PI), LR + (i % 2 ? .72 : .3) + (1 - k) * 3.2); m.rotation.set(0, (1 - k) * 5, Math.PI / 2 + (1 - k) * (4 + i)); }); }
  // Brücke, Schanze, Springer
  bruecke.visible = w > T.hung && !opt.auf; { const q = opt.auf ? 0 : plopp(w, T.spr + .3, .4); schanze.visible = q > 0; schanze.scale.y = Math.max(.02, q); }
  springer.forEach((g, i) => { const t = (w - T.spr2 + .25) / 3.4 - i * .25; g.visible = t > 0 && !opt.auf; if (!g.visible) return; const a = mod(t, 1) * 3.4, ra = .85, U = g.userData; let lehn; if (a < ra) { const q = Math.pow(a / ra, 1.5), d = .01; g.position.set(SX(q), SY(q) + .1, LR + .3 * Math.sin(i * 3)); g.rotation.order = 'YZX'; g.rotation.set(0, Math.PI, Math.atan2(SY(q + d) - SY(q), 25 * d)); lehn = -.5; U.p.userData.leg.forEach(l => l.rotation.z = .55); } else { const f = a - ra; g.visible = f < 2.0; g.position.set(SX(1) - 13 * f, SY(1) + .15 + 2.6 * f - 2.45 * f * f, LR + .3 * Math.sin(i * 3) - .9 * f * (i % 2 ? 1 : -.4)); g.rotation.set(.05 * Math.sin(w * 5 + i), Math.PI, .16 - .12 * f); lehn = -.95; U.p.userData.leg.forEach(l => l.rotation.z = 0); g.scale.setScalar(Math.min(1, (2.0 - f) * 6)); } if (a < ra) g.scale.setScalar(1); U.k.rotation.z = lehn; U.p.userData.kopf.rotation.z = .55; U.s.rotation.z = a < ra ? 0 : .12; });
  // Schlange, Chef, Zuschauer
  { const an = w > T.ex - .05 && !opt.auf; schl.forEach((p, i) => { p.visible = an; p.position.set(XEND - 17.4 - i * 1.25 + .1 * Math.sin(w * 2 + i), .08 + .04 * Math.abs(Math.sin(w * 4 + i)), LR + 2.65 + .25 * Math.sin(i * 4)); p.rotation.set(0, .15 * Math.sin(i * 5), .03 * Math.sin(w * 3 + i)); p.userData.arm[0].rotation.set(0, 0, i % 3 === 0 ? 2.6 + .3 * Math.sin(w * 7 + i) : .4); p.userData.arm[1].rotation.set(0, 0, .4); p.userData.kopf.rotation.set(0, .4 * Math.sin(w * 1.5 + i * 2), 0); });
    zusch.forEach((p, i) => { p.visible = an; p.position.set(XEND - 8 + i * 1.75, .3 + .16 * Math.abs(Math.sin(w * 6 + i * 1.3)), LR + 3.9 + .35 * Math.sin(i * 3)); p.rotation.set(0, Math.PI / 2 + .3 * Math.sin(i * 2), 0); p.userData.arm.forEach((a, j) => a.rotation.set(0, 0, 2.5 + .4 * Math.sin(w * 9 + i + j))); });
    anz.visible = an; const dr = ease((w - T.steht + .1) / .35); anz.position.set(XEND - 14.9, .08, LR + 2.65); anz.rotation.set(0, 2.45 * dr, 0); anz.userData.arm[1].rotation.set(0, 0, lerp(.1, 2.5 + .3 * Math.sin(w * 11), dr)); anz.userData.arm[0].rotation.set(0, 0, .12); anz.userData.kopf.rotation.set(0, .1 * Math.sin(w * 2), .05 * Math.sin(w * 6) * dr); anz.userData.gesicht({ mund: w < T.steht + .5 ? 'ups' : 'froh', hoch: 1.1 * dr, lid: 0 });
    duF.visible = w > T.ud - .02 && !opt.auf; const sch = clamp((w - T.zu) / 1.0, 0, 1); duF.position.set(XEND - 16.3, .08, LR + 2.65); duF.rotation.set(0, w < T.chef ? 2.0 : 0, 0); duF.userData.arm[1].rotation.set(0, 0, w < T.chef ? 1.7 + .5 * ease(sch * 3) : .3); duF.userData.arm[0].rotation.set(0, 0, w > T.steht + .3 ? 2.2 : .2); duF.userData.kopf.rotation.set(0, 0, w < T.chef ? -.2 + .1 * Math.sin(w * 9) : 0); }
  wimpel.visible = !opt.auf && w > T.geb - .25; gross.visible = wimpel.visible && w < T.cr - .16; { const q = plopp(w, T.geb - .22, .3); gross.scale.setScalar(Math.max(.01, q)); gross.position.y = 9.6 * Math.max(.2, q); }
  // Rüdiger mit Teelöffel
  const u = walk.userData; walk.visible = frei; u.steh(); loeffel.visible = frei; if (frei) { walk.position.set(XEND - 1.0, 0, LR - 1.72); walk.rotation.set(0, WR, 0); u.griff(1, 'greifen'); const jub = w > T.cr - .15 ? ease((w - T.cr + .15) / .2) : 0, zeig = ease((w - T.tee + .15) / .25) * (1 - ease((w - T.zet) / .2)), sch = .5 + .5 * Math.sin(w * 5.2); const a = [.28, 2.18, .62], b = [.68, 1.72, .36], c = a.map((q, i) => lerp(q, b[i], sch)); u.fuehre(0, zeig > 0 ? c.map((q, i) => lerp(q, [.78, 1.78, .2][i], zeig)) : c); u.fuehre(1, w > T.zet - .1 && w < T.q ? [.62, 1.42, -.42] : [.42, 1.1, -.4]); if (jub > 0) { u.fuehre(0, [.35, 2.3, .55], jub); u.fuehre(1, [.35, 2.3, -.55], jub); } u.aufrecht(loeffel, 0); }
  zettel.visible = frei && w >= T.zet - .05 && w < T.q - .02; if (zettel.visible) { walk.updateMatrixWorld(true); zettel.position.copy(walk.localToWorld(V(.85, 1.52, -.26))); zettel.rotation.set(0, WR + Math.PI / 2, .05 * Math.sin(w * 5)); const q = plopp(w, T.zet - .05, .25); zettel.scale.setScalar(Math.max(.01, q)); }
  { const k = ease((w - T.C - .1) / .4) * (1 - ease((w - T.D + .25) / .25)); pass.visible = frei && k > 0; if (pass.visible) { walk.updateMatrixWorld(true); pass.position.copy(walk.localToWorld(V(.72, lerp(3.6, 1.72, k), -.62))); pass.rotation.set(0, WR + Math.PI / 2 + .35 * Math.sin(w * 3), .12 * Math.sin(w * 4)); } }
  const kopfS = frei && w > T.A + .75 && w < T.B + .9; u.schnee.visible = kopfS; { const t = w - T.A - .35; if (frei && t > 0 && t < .42) { walk.updateMatrixWorld(true); ballS.visible = true; ballS.scale.setScalar(1.3); ballS.position.copy(walk.localToWorld(V(-.02, 3.6 - 1.25 * Math.pow(t / .42, 2) * 1.0, 0))); } }
  { const kf = !opt.auf && ((w > T.ex && w < T.ud) || w > T.ch) || !!opt.auf; konf.visible = kf; if (kf) { const Z = w > T.q ? walk.position : V(x - 3, 0, LR), m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), one = V(1, 1, 1); kB.forEach((b, i) => { const y = mod(b[1] - w * b[4] * 1.5, 12); e.set(w * 3 + b[3], w * 2 + i, b[3]); q.setFromEuler(e); const o = V(Z.x + b[0] + .5 * Math.sin(w + b[3]), y, Z.z + b[2]); m.compose(o, q, o.distanceTo(KAM) < 4.2 ? V(0, 0, 0) : one); konf.setMatrixAt(i, m); }); konf.instanceMatrix.needsUpdate = true; } }
  rueGesicht(w, opt);
}
const WR = .95, ERN = V(XEND - 1.0, 0, LR - 1.72).add(V(-.12, 0, -.92));   // Blickrichtung am Dach, Ernas Platz neben ihm
let sichtS = null, sichtK = null;
function nah(w, cpos, s) {
  if (sichtS !== s) { sichtS = s; const p1 = Math.min(s[1], PE), wf = (s[3] || {}).w || (q => q); sichtK = [0, .5, 1].map(u => { const p = lerp(s[0], p1, u); return s[2](u, p, wf(p)); }); s[2](0, s[0], wf(s[0])); }
  const auf = (s[3] || {}).auf, frei = (x, z) => sichtK.concat([{ pos: cpos, tgt: sichtK[1].tgt.clone().sub(sichtK[1].pos).add(cpos) }]).every(c => { if (c.pos.y > 5.5) return true; const d = c.tgt.clone().sub(c.pos), L = Math.min(d.length() * .8, 9); d.normalize(); for (let q = 0; q <= L; q += .8) { const px = c.pos.x + d.x * q, pz = c.pos.z + d.z * q, py = c.pos.y + d.y * q; if (py < 3 && Math.abs(px - x) < 3.1 && Math.abs(pz - z) < 1.6) return false; } return true; });
  const xx = xd(w); for (let i = 0; i < NG; i++) { const x = cpos.x + 180 - mod(w * 22 + i * 41, 360); VK.farbe(i, FARB[(i * 3) % 10]); const X = x; VK.setze(i, X, 0, -2.4, Math.PI, (!auf && w > T.hung) || Math.abs(X - cpos.x) < 16 && cpos.z < 1.5 || !frei(X, -2.4) ? 0 : 1); }
  for (let i = 0; i < NS; i++) { const X = xx - 7.4 * (i + 1) - .8 * Math.sin(i * 5.1); VK.farbe(NG + i, FARB[(i * 7 + 2) % 10]); VK.setze(NG + i, X, 0, LR, 0, w < T.du || (w < T.und + .2 && !auf) || !frei(X, LR) ? 0 : 1); } VK.zeichne(cpos);
  { const a = snow.geometry.attributes.position; for (let i = 0; i < SNN; i++) { const b = snB[i]; a.setXYZ(i, cpos.x - 25 + mod(b[0] - cpos.x + .6 * Math.sin(w + b[3]), 50), cpos.y - 9 + mod(b[1] - w * b[4] * 1.4 - cpos.y, 24), cpos.z - 25 + mod(b[2] - cpos.z, 50)); } a.needsUpdate = true; snow.visible = !(s[3] || {}).innen; }
}
function rueGesicht(w, opt) {
  const zw = w > T.mk + .4 && w < T.mk + .8, nk = [wt('Like', T.like), wt('Kommentar', T.like), wt('Abo', T.like)].reduce((q, x) => q + (w > x && w < x + .34 ? Math.sin((w - x) / .34 * Math.PI) : 0), 0), lach = { mund: .85 + .12 * Math.sin(w * 15), brauen: [1, 1], lidL: .95, lidR: .95, brille: .5, bart: Math.sin(w * 26) * .6 };
  const m = FIG.mimikSpur(w, [
    [T.und - .2, T.sr1 - .1, { brille: .7, braue: .8, mund: .4, kopf: [-.04, .2, .05] }], [T.sr1, T.ruh - .05, { brille: 1, braue: -.95, lidL: .66, lidR: .66, kopf: [-.05, .13, .03], mund: .02 }],
    [T.ruh, T.dach, { brille: .9, brauen: [1, 1], mund: 'rede', lidL: 1, lidR: 1, blick: [0, -.4], kopf: [.1, .8, .05] }], [T.dach, T.also, { braue: .6, mund: .2, brille: 1, blick: [0, .8], kopf: [-.12, .2, .05] }], [T.also, T.mk - .05, { braue: -.8, mund: .7, brille: .4, kopf: [-.05, .15, 0] }],
    [T.mk, T.sb - .05, { brille: 1, braue: .75, lidL: .8, lidR: zw ? 0 : .8, mund: w < T.mk + 1 ? 'rede' : .3, kopf: [-.03, .85, zw ? .14 : .03] }], [T.sb, T.vom, { ...lach, kopf: [.02, .2, .05 * Math.sin(w * 6)] }],
    [T.vom, T.dru, { brille: 1, braue: 1, lidL: 1, lidR: 1, mund: .7, blick: [0, .7], kopf: [-.15, .4, .05] }], [T.dru, T.hung, { ...lach, kopf: [-.05, .75, .06 * Math.sin(w * 7)] }], [T.hung, T.br, { ...lach, kopf: [-.12, .6, .05 * Math.sin(w * 9)] }],
    [T.br, T.spr, { brille: 1, brauen: [1.1, 1.1], lidL: 1, lidR: 1, mund: .9, kopf: [-.05, .1, .03 * Math.sin(w * 22)], blick: [0, .4] }], [T.spr, T.und2 - .1, { ...lach, kopf: [-.05, .5, .07 * Math.sin(w * 8)] }],
    [T.und2, T.raum, { brille: 1, brauen: [.9, .4], lidL: .75, lidR: .75, mund: .1, blick: [w > T.und2 + .6 ? .4 : -.4, 0], kopf: [.02, w > T.und2 + .6 ? .3 : -.3, .05] }], [T.raum, T.tee - .1, { brille: 1, braue: .4, lidL: .8, lidR: .8, mund: .15, blick: [.6, .5], kopf: [-.1, .45, .1] }], [T.tee, T.zet, { brille: 1, brauen: [.2, 1], lidL: .7, lidR: .7, mund: .05, blick: [.2, -.1], kopf: [.03, .1, -.08] }], [T.zet, T.q, { brille: 1, brauen: [1.1, 1.1], lidL: .95, lidR: .95, mund: .3, blick: [-.3, -.5], kopf: [.15, -.15, .1] }],
    [T.q, T.A - .1, { brille: .9, braue: .6, mund: .2, kopf: [0, 0, .05] }], [T.A, T.A + .7, { brille: .9, brauen: [1.1, -.7], mund: .06, blick: [0, .4], kopf: [-.1, .1, .16] }], [T.A + .72, T.B - .1, { brille: 1, braue: -.6, lidL: .5, lidR: .5, mund: .03, kopf: [.1, 0, 0] }], [T.B, T.C - .1, { brille: 1, braue: 1, lidL: 1, lidR: 1, mund: .7, blick: [0, .8], kopf: [-.2, .2 * Math.sin(w * 3), 0] }], [T.C, T.D - .1, { brille: 1, braue: 1, lidL: 1, lidR: 1, mund: .5, blick: [-.6, .1], kopf: [-.02, -.4, -.05] }],
    [T.D, T.ch - .1, { brille: 1, brauen: [.2, 1.1], mund: w > T.D + .8 ? .7 : .25, blick: [-.6, 0], kopf: [0, -.45, .1] }], [T.ch, T.like, lach], [T.like, T.cr - .15, { brille: 1, brauen: [.6, .6], mund: .25 + .3 * ease((w - T.mach) / .5), kopf: [-.04 + .12 * nk, 0, .03] }], [T.cr - .1, 1e3, { brille: 1, brauen: [1.2, 1.2], lidL: 1, lidR: 1, mund: .95, blick: [0, 1], bart: Math.sin(w * 30), kopf: [-.25, 0, .06 * Math.sin(w * 18)] }]], { grund: { braue: .3 } });
  if (opt.auf) Object.assign(m, lach, { brille: .8, kopf: [-.03 + .04 * Math.sin(w * 30), .75, .07 * Math.sin(w * 17)] }); rCar.userData.mimik(m); if (walk.visible) walk.userData.mimik(m);
}
// ---------- Kamera
const mix = (a, b, u) => a.clone().lerp(b, ease(u));
const fix = (a0, a1, b0, b1, fov) => u => ({ pos: mix(a0, a1, u), tgt: mix(b0, b1, u), fov });
const FONT = '"FF Inter"';
// Wörter mit &shy; dürfen an der Stelle mit Bindestrich getrennt werden
function splitW(text, maxW, size) { ctx.font = `900 ${size}px ${FONT}`; const out = []; for (const w of text.split(' ')) { if (!w.includes('&shy;')) { out.push(w); continue; } const full = w.replace('&shy;', ''); if (ctx.measureText(full).width <= maxW) out.push(full); else { const [a, b] = w.split('&shy;'); out.push(a + '-', b); } } return out; }
function wrapWords(words, maxW, size) { ctx.font = `900 ${size}px ${FONT}`; const lines = []; let cur = []; for (const w of words) { const test = [...cur, w].join(' '); if (ctx.measureText(test).width > maxW && cur.length) { lines.push(cur); cur = [w]; } else cur.push(w); } if (cur.length) lines.push(cur); return lines; }
function drawCaption(p) {
  const c = caps.find(c => p >= c[0] && p < c[1]); if (!c) return;
  const age = (p - c[0]) / SPEED; const pop = age < 0.1 ? 0.82 + age / 0.1 * 0.18 : 1;
  const quiz = p >= T.A - .03;
  let base = quiz ? (c[2].length > 45 ? 60 : 76) : p >= T.q ? 70 : 90;
  const words = splitW(c[2], W - 160, base); const hl = c[3].flatMap(h => h.includes('&shy;') ? [h.replace('&shy;', ''), h.split('&shy;')[0] + '-', h.split('&shy;')[1]] : [h]);
  ctx.font = `900 ${base}px ${FONT}`; base *= Math.min(1, (W - 150) / Math.max(...words.map(w => ctx.measureText(w).width))); const size = base * pop; const lines = wrapWords(words, W - 160, size / pop);
  const lh = size * 1.1; let y = (quiz ? H * (p >= T.like ? 0.32 : 0.305) : H * 0.62) - (lines.length - 1) * lh / 2;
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
const mit = (a, b, fov, a2 = null, b2 = null) => (u, p, w) => { const o = V(xk(w), 0, LR); return { pos: o.clone().add(a2 ? mix(a, a2, u) : a.clone().lerp(b, .06 * u)), tgt: o.add(b2 ? mix(b, b2, u) : b), fov }; };   // fährt mit Rüdiger mit
const mdu = (a, b, fov, a2 = null) => (u, p, w) => { const o = V(xd(w), 0, LR); return { pos: o.clone().add(a2 ? mix(a, a2, u) : a.clone().lerp(b, .06 * u)), tgt: o.add(b), fov }; };   // fährt mit dir mit
const ges = (D, fov, px = 0, seite = 0, D2 = D, hoch = .16) => u => FIG.kameraGesicht(walk, { D: lerp(D, D2, ease(u)), fov, px, seite, hoch });
const AUF = p => T.hu2 - 1.3 + p * .62;   // AUFTAKT: das fahrende Skigebiet, vier Winkel
const FRAGE = 'Was kostet Schnee auf dem Autodach?';   // = pruefungsfrage aus dem Slot
const wS = (w, ab) => wt(w, ab);
const shots = [
  [0, T.mo, mit(V(-11.2, 3.0, -7.6), V(-4.6, 3.1, .1), 54, V(-10.2, 2.9, -7.2)), { w: AUF, auf: 1 }],
  [T.mo, T.min, mit(V(-15.4, 1.5, -.9), V(-5, 3.5, .5), 56, V(-14.8, 1.5, -.7)), { w: AUF, auf: 1, whip: 1, sunB: 1 }],
  [T.min, T.grad, mit(V(6.2, 2.5, -4.4), V(-1.7, 3.75, -.2), 56, V(5.6, 2.5, -4.1)), { w: AUF, auf: 1 }],
  [T.grad, T.du, mit(V(1.45, 1.95, -2.9), V(.05, 1.72, -.33), 40), { w: AUF, auf: 1 }],
  [T.du, T.arb, mdu(V(4.6, 2.2, -4.2), V(0, 1.2, 0), 42, V(4.3, 2.1, -3.8)), {}],
  [T.arb, T.und, mdu(V(-9, 5.5, -2.8), V(5, .8, .4), 44, V(-8, 5.0, -2.6)), { sunB: 1 }],
  [T.und, T.r1 - .05, mdu(V(-.55, 1.84, -.05), V(6, 1.75, 0), 50), { innen: 1, sunB: 1 }],
  [T.r1 - .05, T.sr1, mit(V(3.35, 2.06, -.86), V(.1, 1.56, -.34), 33), {}],
  [T.sr1, T.ruh, mit(V(2.75, 2.06, -.7), V(.1, 1.63, -.34), 36), {}],
  [T.ruh, T.dach, mit(V(1.45, 1.95, -2.85), V(.1, 1.66, -.33), 38), {}],
  [T.dach, T.hal, mit(V(3.0, 3.1, -4.6), V(-.7, 1.55, 0), 42, V(2.6, 3.1, -4.1)), {}],
  [T.hal, T.also, mit(V(.35, 2.95, -2.7), V(-.6, 2.45, -.6), 34, V(.2, 2.9, -2.4)), {}],
  [T.also, wx('Rüdiger', T.also), mit(V(6.6, .9, -1.8), V(0, 1.55, .25), 40, V(6.1, .9, -1.7)), {}],
  [wx('Rüdiger', T.also), T.mk, (u, p, w) => ({ pos: V(12.5, 1.8, -4.2), tgt: V(xk(w) + .4, 1.75, LR), fov: 40 }), { whip: 1 }],
  [T.mk, T.sb, mit(V(1.45, 1.95, -2.85), V(.1, 1.62, -.33), 37), {}],
  [T.sb, T.sb + .55, mit(V(-4.6, 3.6, -2.4), V(-1.6, 2.4, 0), 42), { sunB: 1 }],
  [T.sb + .55, T.kl, mdu(V(4.5, 3.0, -3.4), V(1.2, 1.9, -.1), 46), {}],
  [T.kl, T.schb, mdu(V(-.55, 1.8, -.12), V(3, 1.62, -.25), 56), { innen: 1, sunB: 1 }],
  [T.schb, T.hup, mdu(V(3.0, 2.0, -1.9), V(.3, 1.55, -.3), 40), {}],
  [T.hup, T.hupst, mdu(V(1.1, 1.95, -2.7), V(.2, 1.5, -.3), 40), {}],
  [T.hupst, T.vom, mdu(V(8.6, 1.3, -3.6), V(1.9, 1.7, 0), 46, V(8.0, 1.3, -3.2)), {}],
  [T.vom, T.loest, mit(V(-4.2, 3.7, -3.2), V(-.8, 2.7, 0), 38), { sunB: 1 }],
  [T.loest, T.fl, mit(V(1.8, 3.2, -3.6), V(-.8, 2.75, 0), 34, V(1.5, 3.1, -3.2)), {}],
  [T.fl, T.ufo, (u, p, w) => { const a = platte.position; return { pos: V(xk(w) + 4.5, 2.2, LR - 7.5), tgt: V(lerp(xk(w) - .5, a.x, .75), lerp(2.4, a.y, .8), lerp(LR, a.z, .8)), fov: 46 }; }, {}],
  [T.ufo, T.ufo + .8, (u, p, w) => { const a = platte.position; return { pos: a.clone().add(V(6.5, -2.6, -4.2)), tgt: a.clone().add(V(0, .3, 0)), fov: 44 }; }, { whip: 1 }],
  [T.ufo + .8, T.dru, mdu(V(1.6, 1.75, -2.2), V(.1, 1.62, -.3), 38), {}],
  [T.dru, T.rod, mit(V(3.1, 3.0, -4.9), V(-.5, 3.0, 0), 48, V(2.8, 2.9, -4.6)), {}],
  [T.rod, T.kin, mit(V(-8, 4.6, -8.2), V(-4.4, 1.9, 0), 46, V(-7.4, 4.4, -7.8)), { whip: 1 }],
  [T.kin, T.hoch, mit(V(-15.2, 1.2, -.6), V(-6, 2.0, .2), 48, V(-14.9, 1.2, -.5)), { sunB: 1 }],
  [T.hoch, wt('ist', T.hoch), mit(V(-7.0, 2.6, -4.6), V(-8.6, 1.55, -.4), 44), {}],
  [wt('ist', T.hoch), T.lift, mit(V(-4.4, 3.5, -2.9), V(-7.2, 1.9, -.4), 42), {}],
  [T.lift, T.ski, mit(V(-15, 3.4, -9.5), V(-6.8, 3.0, 1), 50, V(-14, 3.6, -9)), { whip: 1, sunB: 1 }],
  [T.ski, T.hung, (u, p, w) => { const g = sessel[0]; let b = sessel[0], q = -1; for (const s of sessel) if (s.position.z < 0 && s.userData.p && s.position.x < -5 && s.position.x > q - 99 && s.position.x > (q === -1 ? -99 : q)) { b = s; q = s.position.x; } const o = V(xk(w) + (window.__sesselX ?? q), 0, LR + LZ0); return { pos: V(xk(w) - 4.4 + 1.2 * u, 5.3, LR - 3.4), tgt: V(xk(w) - 7.4 + 1.6 * u, 3.3, LR + 1.6), fov: 46 }; }, {}],
  [T.hung, wt('macht', T.hung), mit(V(1.45, 1.95, -2.85), V(.1, 1.68, -.33), 38), {}],
  [wt('macht', T.hung), T.huet, mit(V(2.2, 4.6, -4.6), V(-.6, 4.2, 0), 40), {}],
  [T.huet, T.hu2 - .28, mit(V(1.4, 5.0, -4.0), V(-.6, 4.7, 0), 38), {}],
  [T.hu2 - .28, T.br, mit(V(3.0, 3.8, -8.4), V(-.6, 4.4, 0), 44, V(1.6, 4.2, -7.0)), { whip: 1 }],
  [T.br, T.br2, mit(V(-9, 6.2, -4.2), V(16, 4.6, 1), 46, V(-8.6, 6.4, -4.0)), { whip: 1, sunB: 1 }],
  [T.br2, T.spr, mit(V(3.35, 2.06, -.86), V(.1, 1.56, -.34), 34), {}],
  [T.spr, T.spr2, u => ({ pos: V(XB - 22, 3.0 + .5 * u, -7.5), tgt: V(XB + 2, 8.5, LR), fov: 58 }), { whip: 1 }],
  [T.spr2, T.ex, u => ({ pos: V(XB - 14 + u, 5.8, -8.0), tgt: V(XB + 1, 9.8 - .6 * u, LR), fov: 58 }), {}],
  [T.ex, T.von, u => ({ pos: V(XEND + 8.5 - u, 7.6 - .5 * u, -10.8), tgt: V(XEND - 4.6, 5.7, 4.4), fov: 62 }), { whip: 1 }],
  [T.von, T.ud, u => ({ pos: V(XEND - 21 + u, 5.2, -5.5), tgt: V(XEND, 5.6, 3.4), fov: 54 }), { sunB: 1 }],
  [T.ud, T.zu, () => ({ pos: V(XEND - 17.8, 1.9, LR - .75), tgt: V(XEND - 16.3, 1.6, LR + 2.6), fov: 40 }), { whip: 1 }],
  [T.zu, T.chef, u => ({ pos: V(XEND - 18.6, 2.6, LR - 1.6 + .3 * u), tgt: V(XEND - 16.0, 1.6, LR + 2.6), fov: 44 }), {}],
  [T.chef, T.steht, u => ({ pos: V(XEND - 18.8 + .4 * u, 2.25, LR + 1.2), tgt: V(XEND - 14.8, 1.7, LR + 2.6), fov: 42 }), { sunB: 1 }],
  [T.steht, T.und2, u => ({ pos: V(XEND - 17.2 + .2 * u, 1.95, LR + .3), tgt: V(XEND - 14.9, 1.72, LR + 2.6), fov: 40 }), {}],
  [T.und2, T.raum, ges(3.0, 40, -150, .15, 2.8), { whip: 1 }],
  [T.raum, T.tee, mit(V(4.5, 3.6, -7.2), V(-1.4, 3.2, -.4), 50, V(4.0, 3.5, -6.8)), {}],
  [T.tee, T.zet, () => { walk.updateMatrixWorld(true); return { pos: walk.localToWorld(V(2.7, 1.9, .6)), tgt: walk.localToWorld(V(.5, 1.8, .12)), fov: 37 }; }, {}],
  [T.zet, T.q, () => { walk.updateMatrixWorld(true); return { pos: walk.localToWorld(V(3.0, 1.75, -.2)), tgt: walk.localToWorld(V(.6, 1.36, -.24)), fov: 38 }; }, {}],
  [T.q, wt('Schnee', T.q), u => ({ pos: V(XEND + 7 - u, 6.4, -11), tgt: V(XEND - 3.4, 4.8, 2.4), fov: 54 }), { whip: 1 }],
  [wt('Schnee', T.q), T.A - .03, mit(V(3.4, 5.6, -5.6), V(-.9, 4.3, 0), 46, V(2.8, 5.4, -5.2)), {}],
  [T.A - .03, T.B, u => ges(4.4, 42, 400, .06, 4.2)(u), { whip: 1 }],
  [T.B, T.C, u => ges(4.0, 42, 400, -.12, 3.7)(u), {}],
  [T.C, T.D, u => ges(4.4, 42, 400, .1, 4.2)(u), {}],
  [T.D, T.ch, u => ges(5.2, 46, 390, -.12, 4.9)(u), {}],
  [T.ch, T.like, u => ({ pos: V(XEND - 13 + 1.6 * u, 8.2 - u, -10.8), tgt: V(XEND - .5, 6.4, 3), fov: 60 }), { whip: 1 }],
  [T.like, wt('und', T.like), u => ges(4.6, 42, 440, .1, 4.1)(u), { whip: 1 }],
  [wt('und', T.like), T.cr - .15, u => ges(3.9, 42, 445, -.22, 3.4)(u), {}],
  [T.cr - .15, PE + 1, mit(V(7.2, 5.6, -10.6), V(-.5, 6.9, 0), 58, V(6.2, 5.0, -9.6), V(-.6, 5.9, 0)), {}],
];
for (let i = 1; i < shots.length; i++) if (shots[i][0] <= shots[i - 1][0]) console.log('SCHNITTFOLGE', i, shots[i - 1][0], shots[i][0]);
window.SHOTS = shots.map(s => [s[0], s[1], !!(s[3] || {}).whip]);
function shotAt(p) { for (const s of shots) if (p >= s[0] && p < s[1]) return s; return shots[shots.length - 1]; }
const caps = [
  [T.mo, T.min, 'MONTAG, 7:20 UHR.', ['7:20', 'UHR.']], [T.min, T.du, 'MINUS 5 GRAD.', ['5', 'GRAD.']], [T.du, T.und, 'DU FÄHRST ZUR ARBEIT.', ['DU', 'ARBEIT.']], [T.und, T.r1 - .05, 'UND VOR DIR:', ['VOR']], [T.r1 - .05, T.sr1, 'RÜDIGER.', ['RÜDIGER.']], [T.sr1, T.ruh, 'SCHEISS RÜDIGER.', ['SCHEISS']],
  [T.ruh, T.dach, 'RÜDIGER IST SPÄT DRAN.', ['SPÄT']], [T.dach, T.hal, 'AUF DEM DACH:', ['DACH:']], [T.hal, T.also, 'EIN HALBER METER SCHNEE.', ['HALBER', 'METER']], [T.also, T.mk, 'ALSO FÄHRT SCHEISS RÜDIGER EINFACH LOS.', ['SCHEISS', 'LOS.']], [T.mk, T.sb, 'MERKT DOCH KEINER.', ['KEINER.']],
  [T.sb, T.kl, 'ABER DER ERSTE SCHNEEBALL', ['SCHNEEBALL']], [T.kl, T.hup, 'KLATSCHT AUF DEINE SCHEIBE.', ['DEINE', 'SCHEIBE.']], [T.hup, T.vom, 'ALSO HUPST DU.', ['HUPST']], [T.vom, T.fl, 'ABER VOM HUPEN LÖST SICH DIE EISPLATTE.', ['EISPLATTE.']], [T.fl, T.ufo, 'UND FLIEGT.', ['FLIEGT.']], [T.ufo, T.dru, 'WIE EIN UFO!', ['UFO!']],
  [T.dru, T.rod, 'ABER DRUNTER LIEGT NOCH MEHR SCHNEE.', ['MEHR', 'SCHNEE.']], [T.rod, T.hoch, 'ALSO RODELN KINDER VOM DACH.', ['RODELN', 'DACH.']], [T.hoch, T.lift, 'ABER HOCHLAUFEN IST ANSTRENGEND.', ['ANSTRENGEND.']], [T.lift, T.hung, 'ALSO KOMMT EIN SKILIFT.', ['SKILIFT.']], [T.hung, T.huet, 'ABER RODELN MACHT HUNGRIG.', ['HUNGRIG.']],
  [T.huet, T.br, 'ALSO BAUT OMA ERNA EINE HÜTTE AUFS DACH.', ['OMA', 'ERNA', 'HÜTTE']], [T.br, T.spr, 'ABER JETZT KOMMT EINE BRÜCKE.', ['BRÜCKE.']], [T.spr, T.ex, 'ALSO WIRD SIE ZUR SPRUNG&shy;SCHANZE!', ['SPRUNG&shy;SCHANZE!']], [T.ex, T.ud, 'DAS IST DAS SKIGEBIET VON RÜDIGER!', ['SKIGEBIET']],
  [T.ud, T.zu, 'UND DU?', ['DU?']], [T.zu, T.chef, 'KOMMST ZU SPÄT ZUR ARBEIT.', ['ZU', 'SPÄT']], [T.chef, T.und2, 'ABER DEIN CHEF STEHT VOR DIR AM LIFT.', ['CHEF']], [T.und2, T.raum, 'UND SCHEISS RÜDIGER?', ['SCHEISS']], [T.raum, T.tee, 'RÄUMT JETZT DAS DACH FREI.', ['DACH', 'FREI.']], [T.tee, T.zet, 'MIT TEELÖFFEL.', ['TEELÖFFEL.']], [T.zet, T.q, 'UND STRAFZETTEL.', ['STRAFZETTEL.']],
  [T.q, T.ch, 'WAS KOSTET SCHNEE AUF DEM AUTODACH?', ['KOSTET', 'SCHNEE']], [T.ch, T.like, 'CHAOS-LEVEL 3.', ['CHAOS-LEVEL', '3.']], [T.like, PE + 1, 'JEDER LIKE, JEDER KOMMENTAR UND JEDES ABO MACHT RÜDIGER MORGEN NOCH CRAZIER.', ['LIKE,', 'KOMMENTAR', 'ABO', 'CRAZIER.']],
];
function brand() { ctx.save(); ctx.font = `900 30px ${FONT}`; ctx.textBaseline = 'middle'; const a = 'FAKTENFABRIK', b = 'RÜDIGER'; const wa = ctx.measureText(a).width, wb = ctx.measureText(b).width; const x = W / 2 - (wa + wb + 70) / 2, y = 205;
  roundRect(x - 18, y - 26, wa + 36, 52, 14); ctx.fillStyle = 'rgba(20,23,31,0.82)'; ctx.fill(); ctx.fillStyle = '#ffd33d'; ctx.fillText(a, x, y + 1); roundRect(x + wa + 34, y - 26, wb + 36, 52, 14); ctx.fillStyle = '#ff7a12'; ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillText(b, x + wa + 52, y + 1); ctx.restore(); }

function drawLabels(p, w) {
  let al; const WH = ['#ffffff', '#1a1a1a'], RD = '#e8312a', BL = '#1b4fa0', GE = ['#ffd33d', '#1a1a1a'], on = (a, b, txt, y, s, ...c) => { if ((al = popA(p, a, b)) > 0) label(txt, W / 2, y, s * popS(p, a), al, ...c); };
  if (p < T.ruh) frageSchild(p, T.du);
  if (p >= T.ruh && p < T.ch) label('CHAOS-LEVEL 3', 210, 290, 34, Math.min(1, (p - T.ruh) / .3), '#ff7a12');
  if ((al = popA(p, T.du + .1, T.und)) > 0) { const [x, y] = project(duCar.position.clone().add(V(-.5, 2.35, 0))); label('DU', x, clamp(y, 480, 1050), 60 * popS(p, T.du + .1), al, RD); }
  on(T.ruh + .15, T.dach, '„Fünf Minuten zu spät!“', 420, 50, ...WH); on(T.hal + .2, T.also, '50 cm', 440, 110, BL); on(wx('Rüdiger', T.also), T.mk, 'BRUMMM!', 440, 90, '#ff7a12'); on(T.mk, T.sb, '„Merkt doch keiner.“', 418, 52, ...WH);
  on(T.kl, T.hup, 'PLATSCH!', 440, 100, BL); on(T.hupst, T.vom, 'TÜÜÜT!', 440, 104, ...GE); on(T.loest, T.fl, 'KNACK!', 440, 104, BL); on(T.ufo, T.ufo + .8, 'WUUUSCH!', 440, 90, '#7d5bd0'); on(T.ufo + .82, T.dru, '„Äh …“', 440, 84, ...WH);
  on(T.dru + .4, T.rod, 'PLOPP!', 440, 96, BL); on(T.kin, T.hoch, 'JUHUUU!', 440, 100, ...GE); on(T.hoch + .1, T.lift, '„Puuuh!“', 440, 80, ...WH); on(T.ski, T.hung, '1 FAHRT = 1 SCHNEEBALL', 430, 54, BL); on(T.hung + .1, wt('macht', T.hung), 'KNURRR!', 440, 90, ...GE);
  on(T.hu2, T.br, 'RUMMS!', 440, 100, RD); on(T.br + .2, T.br2, 'MAX. 3,8 m', 440, 84, RD); on(T.br2, T.spr, '„Oh oh.“', 440, 88, ...WH); on(T.spr2 + .3, T.ex, '„Juhuuu!“', 440, 80, ...WH);
  on(T.zu, T.chef, '09:48 UHR', 440, 96, RD); on(T.steht, T.und2, 'DEIN CHEF', 440, 84, RD); on(T.und2 + .3, T.raum, '„Merkt … doch keiner?“', 418, 50, ...WH);
  if (p > T.raum + .1 && p < T.zet) label(`NOCH ${(48213 - Math.max(0, Math.floor((p - T.raum) * 1.6))).toLocaleString('de-DE')} LÖFFEL`, W / 2, 430, 60, 1, ...GE);
  if (p >= T.q && p < T.ch) label('PRÜFUNGSFRAGE', W / 2, 388, 62, Math.min(1, (p - T.q) / .18), '#ffd33d', '#1a1a1a');
  if ((al = popA(p, T.ch, T.like)) > 0) { label('CHAOS-LEVEL 3', W / 2, 322, 66 * popS(p, T.ch), al, '#ff7a12'); label('Noch 830 Punkte bis Level 4 · Stand 27.12.', W / 2, 430, 36, al, ...WH); }
  if ((al = popA(p, T.like, PE + 1)) > 0) { label('Morgen: Chaos-Level 4?', W / 2, 322, 54 * popS(p, T.like), al, '#ff7a12'); label('👍 Like · 💬 Kommentar · ➕ Abo', W / 2, 420, 38, al, ...WH); }
  if (p < T.A - .02 || p > T.cr - .15) return; let oy = 770;
  for (const [ts, k, txt] of [[T.A, 'A', '10 Euro'], [T.B, 'B', '25 Euro'], [T.C, 'C', 'Einen Skipass'], [T.D, 'D', 'Frag Rüdiger']]) {
    if (p < ts) { oy += 112; continue; } const a = Math.min(1, (p - ts) / .18); ctx.save(); ctx.globalAlpha = a; const x0 = 90, w = W - 260, h = 96, yy = oy + (1 - a) * 20;
    roundRect(x0, yy, w, h, 26); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 4; ctx.fillStyle = 'rgba(255,255,255,0.97)'; ctx.fill(); ctx.shadowColor = 'transparent'; roundRect(x0 + 14, yy + 14, 68, 68, 18); ctx.fillStyle = '#ff7a12'; ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = `900 46px ${FONT}`; ctx.textBaseline = 'middle'; ctx.textAlign = 'center'; ctx.fillText(k, x0 + 48, yy + h / 2 + 2); ctx.textAlign = 'left'; ctx.fillStyle = '#1a1a1a'; ctx.font = `800 40px ${FONT}`; ctx.fillText(txt, x0 + 104, yy + h / 2 + 2, w - 124); ctx.restore(); oy += 112; }
}

window.renderFrame = function (t) {
  const p = t * SPEED, s = shotAt(p), opt = s[3] || {}, w = opt.w ? opt.w(p) : p;
  hemi.intensity = 1.2; sun.intensity = 2.0;
  const u = clamp((p - s[0]) / (Math.min(s[1], PE) - s[0]), 0, 1); updateWelt(w, opt); let cam = s[2](u, p, w); KAM.copy(cam.pos); updateWelt(w, opt); cam = s[2](u, p, w);
  nah(w, cam.pos, s); if (opt.nach) opt.nach(u, p, w, cam);
  camera.position.copy(cam.pos); camera.fov = cam.fov; camera.near = .08; camera.far = 3000; camera.updateProjectionMatrix(); camera.lookAt(cam.tgt); camera.updateMatrixWorld();
  const half = clamp(cam.pos.distanceTo(cam.tgt) * .9, 11, 420), c2 = sun.shadow.camera; c2.left = c2.bottom = -half; c2.right = c2.top = half; c2.near = 1; c2.far = half * 4 + 200; c2.updateProjectionMatrix(); sun.shadow.normalBias = half * .0035;
  sun.target.position.copy(cam.tgt); sun.position.copy(cam.tgt).add((opt.sunB ? V(-.75, 1, -.3) : V(.45, 1, -.6)).normalize().multiplyScalar(half * 1.6 + 80)); renderer.render(scene, camera);
  const age = (p - s[0]) / SPEED; if (opt.whip && age < .16) { const k = 1 - age / .16; ctx.filter = `blur(${(14 * k).toFixed(1)}px)`; const dx = 60 * k * k; ctx.drawImage(glc, -dx, 0, W + 2 * dx, H); ctx.filter = 'none'; } else ctx.drawImage(glc, 0, 0);
  if (!window.__vig) { const g = ctx.createRadialGradient(W / 2, H * .46, H * .32, W / 2, H * .5, H * .78); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,14,30,0.42)'); window.__vig = g; } ctx.fillStyle = window.__vig; ctx.fillRect(0, 0, W, H);
  brand(); drawLabels(p, w); drawCaption(p); return out.toDataURL('image/jpeg', .92);
};
window.DUR = DUR; window.SPEED = SPEED; window.__R = renderer; window.__S = scene; window.__T = THREE; window.ready = Promise.resolve(true);