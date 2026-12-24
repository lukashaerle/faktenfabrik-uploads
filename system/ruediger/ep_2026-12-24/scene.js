// Rüdiger als Prüfungsfrage (T14), Folge 9 vom 24.12.2026: Rechts überholen auf der Autobahn. Figuren v5. Vorlage: ep_vorlage_pruefung.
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
scene.background = new THREE.Color('#9ccbea');
scene.fog = new THREE.Fog('#c9def0', 160, 900);
const camera = new THREE.PerspectiveCamera(38, W / H, 0.5, 3000);
const hemi = new THREE.HemisphereLight('#dfeeff', '#9aa6b2', 1.45); scene.add(hemi);
const sun = new THREE.DirectionalLight('#ffe2b8', 2.8);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.4; sun.shadow.radius = 3;
scene.add(sun); scene.add(sun.target);

const C = buildCityFns(THREE, scene);
const { lam, rnd } = C;
C.buildGround(1000, 0, 6000);
scene.traverse(o => { const c = o.material && o.material.color; if (c && c.getHexString() === '8fbf5a') c.set('#eef3f8'); });
FIG.umgebung(renderer, scene, .5);

// ---------- Zeiten: P = Sekunde in der Aufnahme (vo.mp3), Videozeit = P / SPEED
const EP = new URLSearchParams(location.search).get('ep') || 'ep_2026-12-24';
const WD = (await (await fetch(`./${EP}/words.json`)).json()).words.filter(w => !/[\[\]]/.test(w.text));
const nrm = s => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const wt = (w, ab = 0, n = 0) => { let k = 0; for (const q of WD) if (q.start >= ab && nrm(q.text).startsWith(nrm(w)) && k++ === n) return q.start; throw new Error('Wort fehlt: ' + w); };
const SPEED = 1.06, HALT = 2.0, PV = WD[WD.length - 1].end, DUR = Math.round((PV / SPEED + HALT) * 30) / 30, PE = DUR * SPEED;
const T = {};
T.wann = wt('Wann'); T.hei = wt('Heiligabend'); T.aut = wt('Autobahn'); T.du = wt('Du', T.aut); T.las = wt('Laster'); T.und = wt('Und', T.las); T.r1 = wt('Rüdiger', T.und); T.sr1 = wt('Scheiß');
T.muss = wt('muss'); T.auf = wt('Auf', T.muss); T.baum = wt('Weihnachtsbaum'); T.quer = wt('quer'); T.also = wt('Also'); T.re2 = wt('rechts', T.also); T.vor = wt('vorbei'); T.merkt = wt('Merkt');
T.lp = wt('Ein', T.merkt); T.hae = wt('hängen'); T.d1 = wt('Dann', T.hae); T.zehn = wt('zehn', T.d1); T.d2 = wt('Dann', T.zehn); T.aus = wt('Ausfahrtschild');
T.br = wt('Auf', T.aus); T.hal = wt('halten'); T.z10 = wt('Zehn', T.hal); T.km2 = wt('Kilometer'); T.chor = wt('Ein', T.km2); T.km5 = wt('Kilometer', T.chor); T.wm = wt('Der', T.km5); T.km10 = wt('Kilometer', T.wm); T.fern = wt('Das', T.km10);
T.par = wt('Das', T.fern + .3); T.wpar = wt('Weihnachtsparade'); T.wer = wt('Und', T.wpar); T.du2 = wt('Du', T.wer); T.ent = wt('Ganz', T.du2); T.und2 = wt('Und', T.ent); T.st = wt('Steht', T.und2); T.die = wt('Die', T.st); T.ko = wt('Kostet');
T.q = wt('Also', T.ko); T.A = wt('A', T.q + 1.5); T.B = wt('B', T.A + .3); T.C = wt('C', T.B + .5); T.D = wt('D', T.C + 1.2); T.ch = wt('Chaos'); T.like = wt('Jeder');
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
function tafel(tex, w, h, basic = true) { const g = new THREE.PlaneGeometry(w, h), m = new THREE.Mesh(g, basic ? new THREE.MeshBasicMaterial({ map: tex }) : new THREE.MeshLambertMaterial({ map: tex })), r = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ color: '#a3a9b0' })); r.rotation.y = Math.PI; r.position.z = -.012; m.add(r); return m; }
const FF = '"FF Inter"';
const PAL = ['#d9483b', '#2f6fd6', '#3aa35b', '#e8a13a', '#1f9ab0', '#c74f8a', '#ffd33d', '#7d5bd0'];
const walkP = (g, ph, amp = 0.5) => { const s = Math.sin(ph) * amp, u = g.userData; u.leg[0].rotation.z = s; u.leg[1].rotation.z = -s; u.arm[0].rotation.set(0, 0, -s); u.arm[1].rotation.set(0, 0, s); };
const puffTex = canvasTex(128, 128, g => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,0.95)'); r.addColorStop(0.5, 'rgba(255,255,255,0.5)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });

// ---------- Autobahn (Fahrtrichtung +x; rechts = +z). Unsere Fahrbahn z 0.6..9.0, Gegenfahrbahn z -0.6..-9.0
const LZ = { L: 2.5, R: 6.2 }, PZ = 10.35, XR = 1400;
{ const asph = lam('#5a5e64'), m = new THREE.Matrix4();
  for (const s of [1, -1]) { const a = new THREE.Mesh(new THREE.BoxGeometry(2600, .1, 8.6), asph); a.position.set(1000, .01, s * 4.8); a.receiveShadow = true; scene.add(a);
    const sh = new THREE.Mesh(new THREE.BoxGeometry(2600, .08, 1.6), lam('#6c7076')); sh.position.set(1000, .005, s * 9.9); sh.receiveShadow = true; scene.add(sh);
    for (const z of [.85, 8.85]) { const l = new THREE.Mesh(new THREE.BoxGeometry(2600, .02, .18), new THREE.MeshBasicMaterial({ color: '#f2f2f2' })); l.position.set(1000, .07, s * z); scene.add(l); } }
  const dash = new THREE.InstancedMesh(new THREE.BoxGeometry(6, .02, .16), new THREE.MeshBasicMaterial({ color: '#f2f2f2' }), 300); let k = 0;
  for (let x = -300; x < 2300; x += 18) for (const s of [1, -1]) { if (k >= 300) break; m.makeTranslation(x, .07, s * 4.35); dash.setMatrixAt(k++, m); } dash.count = k; scene.add(dash);
  const mg = new THREE.Mesh(new THREE.BoxGeometry(2600, .12, 1.1), lam('#dfe6ec')); mg.position.set(1000, .03, 0); scene.add(mg);
  for (const z of [.25, -.25]) { const pl = mesh(new THREE.BoxGeometry(2600, .32, .06), new THREE.MeshStandardMaterial({ color: '#c7ccd2', metalness: .7, roughness: .35 })); pl.position.set(1000, .62, z); scene.add(pl); }
  const pf = new THREE.InstancedMesh(new THREE.BoxGeometry(.1, .7, .1), lam('#8b9097'), 700); k = 0; for (let x = -300; x < 2300 && k < 700; x += 4) { m.makeTranslation(x, .4, 0); pf.setMatrixAt(k++, m); } pf.count = k; scene.add(pf);
  const N = 1400, tg = new THREE.InstancedMesh(new THREE.ConeGeometry(1.6, 4.2, 9), lam('#2f5a3c'), N), ts = new THREE.InstancedMesh(new THREE.ConeGeometry(1.0, 1.9, 9), lam('#f4f7fa'), N), q = new THREE.Quaternion(), z0 = new THREE.Matrix4().makeScale(0, 0, 0);
  for (let i = 0; i < N; i++) { const s = 1.6 + 1.4 * rnd(), side = i % 2 ? 1 : -1, z = side * (18 + rnd() * 80), x = -300 + rnd() * 2600; if (Math.abs(x - XR) < 90 && side > 0 && z < 50) { tg.setMatrixAt(i, z0); ts.setMatrixAt(i, z0); continue; } m.compose(V(x, 2.1 * s, z), q, V(s, s, s)); tg.setMatrixAt(i, m); m.compose(V(x, 3.75 * s, z), q, V(s, s, s)); ts.setMatrixAt(i, m); }
  tg.castShadow = true; scene.add(tg, ts); }
function pfosten() { const g = new THREE.Group(); const b = mesh(new RoundedBoxGeometry(.14, 1.0, .2, 2, .04), '#f4f4f2'); b.position.y = .5; g.add(b); const s = mesh(new THREE.BoxGeometry(.15, .25, .21), '#16181c'); s.position.y = .87; g.add(s); const r = new THREE.Mesh(new THREE.BoxGeometry(.04, .14, .08), new THREE.MeshBasicMaterial({ color: '#ff9a1a' })); r.position.set(-.075, .87, 0); g.add(r); return g; }
const xr = w => w < T.also ? 20 * w - 14 : w < 18.3 ? 20 * w + lerp(-14, 16, ease((w - T.also) / (18.3 - T.also))) : 20 * w + 16 + 6 * (w - 18.3);
const zr = w => w < 18.4 ? LZ.R : w < 19.8 ? lerp(LZ.R, 7.8, ease((w - 18.4) / 1.4)) : w < T.aus + .7 ? 7.8 : lerp(7.8, 7.2, ease((w - T.aus - .7) / .8));
const xdu = w => w < 40.4 ? 20 * w : XR - 70 + 20 * (w - 40.4);
const xlk = w => 18.5 * w + 75;
const HIT0 = T.lp + .35, HITS = [HIT0, ...Array.from({ length: 10 }, (_, k) => T.d1 + .12 + k * .1)], HITA = T.aus + .3;
const X0 = xr(HIT0), XA = xr(HITA);
const posts = [];
for (let x = -150; x < 2150; x += 25) { if (x > X0 - 30 && x < XA + 30) continue; const p = pfosten(); p.position.set(x, 0, PZ); scene.add(p); }
HITS.forEach(t => { const p = pfosten(); p.position.set(xr(t) - 1.3, 0, PZ); scene.add(p); posts.push({ p, t }); });
function ausTex() { return canvasTex(900, 420, (g, w, h) => { g.fillStyle = '#1756b0'; rr(g, 0, 0, w, h, 34); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 14; rr(g, 16, 16, w - 32, h - 32, 24); g.stroke(); g.fillStyle = '#fff'; g.font = `900 120px ${FF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('AUSFAHRT', w / 2, 150); g.font = `800 82px ${FF}`; g.fillText('Bescherung', w / 2, 290); }); }
const aus = new THREE.Group(); scene.add(aus); { const s = tafel(ausTex(), 2.6, 1.21); s.rotation.y = -Math.PI / 2; s.position.set(0, 2.25, 0); aus.add(s); const bk = mesh(new THREE.BoxGeometry(.06, 1.21, 2.6), '#9aa1a9'); bk.position.set(.04, 2.25, 0); aus.add(bk); for (const z of [-1.0, 1.0]) { const p = mesh(new THREE.CylinderGeometry(.05, .05, 2.9, 8), '#9aa1a9'); p.position.set(.1, 1.45, z); aus.add(p); } }
const AUS0 = V(XA - 1.0, 0, 11.6);
{ const t = canvasTex(1000, 520, (g, w, h) => { g.fillStyle = '#1756b0'; rr(g, 0, 0, w, h, 34); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 14; rr(g, 16, 16, w - 32, h - 32, 24); g.stroke(); g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.font = `900 110px ${FF}`; g.fillText('Bescherung', 60, 160); g.fillText('Festtagsbraten', 60, 360, 640); g.textAlign = 'right'; g.fillText('12', w - 60, 160); g.fillText('48', w - 60, 360); });
  for (const X of [60, 320]) { const s = tafel(t, 5.2, 2.7); s.rotation.y = -Math.PI / 2; s.position.set(X, 4.6, 12.2); scene.add(s); for (const z of [10.4, 14]) { const p = mesh(new THREE.CylinderGeometry(.09, .09, 6, 8), '#9aa1a9'); p.position.set(X + .1, 3, z); scene.add(p); } } }

// ---------- Fahrzeuge
const rCar = FIG.kombi(); scene.add(rCar);
const duCar = FIG.wagen({ farbe: '#b8140e', dach: -1.15, holz: false, traeger: false, kz: 'DU 1', lehne: .4, kopfst: false }); scene.add(duCar);
{ const d = FIG.person({ i: 6 }); d.scale.setScalar(.9); d.position.set(0, .04, -.35); d.userData.leg.forEach(l => l.visible = false); d.userData.arm.forEach(a => a.rotation.z = 1.25); duCar.add(d); duCar.userData.du = d; }
const lkw = new THREE.Group(); scene.add(lkw);
{ const cab = mesh(new RoundedBoxGeometry(2.3, 2.9, 2.5, 3, .18), '#2f6fd6'); cab.position.set(5.0, 2.0, 0); lkw.add(cab); const sch = new THREE.Mesh(new THREE.BoxGeometry(.05, 1.0, 2.2), new THREE.MeshStandardMaterial({ color: '#1b2a3a', metalness: .3, roughness: .1 })); sch.position.set(6.16, 2.7, 0); lkw.add(sch);
  const t = canvasTex(1600, 380, (g, w, h) => { g.fillStyle = '#f6f6f4'; g.fillRect(0, 0, w, h); g.fillStyle = '#d23a2a'; g.font = `900 180px ${FF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('FROHE FAHRT', w / 2, h / 2 + 8); });
  const tr = mesh(new THREE.BoxGeometry(10, 3.4, 2.55), '#f6f6f4'); tr.position.set(-1.6, 2.35, 0); lkw.add(tr); for (const s of [1, -1]) { const f = tafel(t, 9.4, 2.2); f.position.set(-1.6, 2.4, s * 1.285); if (s < 0) f.rotation.y = Math.PI; lkw.add(f); }
  for (const x of [5.0, -4.2, -5.6]) for (const s of [1, -1]) { const r = mesh(new THREE.CylinderGeometry(.55, .55, .4, 18), '#1d1f23'); r.rotation.x = Math.PI / 2; r.position.set(x, .55, s * 1.05); lkw.add(r); } }
const VK = FIG.verkehr(12); for (let i = 0; i < 12; i++) VK.farbe(i, PAL[(i * 3) % 8]);

// ---------- Weihnachtsbaum quer auf dem Dach (Achse = lokales z, Spitze nach rechts)
const ROOF = 2.02;
const baum = new THREE.Group(); baum.position.set(-.35, ROOF + .78, 0); rCar.add(baum);
const rB = z => Math.max(.12, .95 * (2.7 - z) / 4.4);
{ const st = mesh(new THREE.CylinderGeometry(.12, .14, 1.0, 10), '#6b4526'); st.rotation.x = Math.PI / 2; st.position.z = -2.25; baum.add(st);
  for (const [zc, r, h] of [[-1.35, 1.0, 1.4], [-.4, .86, 1.35], [.5, .7, 1.25], [1.35, .5, 1.1], [2.05, .3, 1.0]]) { const c = mesh(new THREE.ConeGeometry(r, h, 14), '#2c6b3f'); c.rotation.x = Math.PI / 2; c.position.z = zc; baum.add(c); const s = mesh(new THREE.ConeGeometry(r * .7, h * .5, 14), '#f2f6f9'); s.rotation.x = Math.PI / 2; s.position.set(0, r * .45, zc + h * .1); s.scale.set(1, .35, 1); baum.add(s); }
  for (const z of [-.8, .8]) { const sg = mesh(new THREE.BoxGeometry(.06, .5, .05), '#d23a2a', { cast: false }); sg.position.set(0, -.62, z * 1.2); baum.add(sg); } }
const lichter = []; for (let i = 0; i < 46; i++) { const z = -2.0 + i * .1, a = i * 1.9, r = rB(z) + .03; const m = new THREE.Mesh(new THREE.SphereGeometry(.06, 8, 6), new THREE.MeshBasicMaterial({ color: PAL[i % 8] })); m.position.set(Math.cos(a) * r, Math.sin(a) * r, z); baum.add(m); lichter.push(m); }
const orn = HITS.map((t, k) => { const g = pfosten(); const z = .2 + (k % 6) * .36 + (k > 5 ? .15 : 0), a = .4 + k * 2.15, r = rB(z) + .1; g.position.set(Math.cos(a) * r, Math.sin(a) * r, z); g.rotation.z = a - Math.PI / 2; g.rotation.y = .35 * Math.sin(k * 3); g.scale.setScalar(.75); baum.add(g); return g; });
const ornA = new THREE.Group(); baum.add(ornA); { const tx = ausTex(); for (const r of [0, Math.PI]) { const s = new THREE.Mesh(new THREE.PlaneGeometry(1.7, .79), new THREE.MeshBasicMaterial({ map: tx })); s.rotation.y = r; ornA.add(s); } ornA.position.set(.05, .95, .9); ornA.rotation.set(-.15, -Math.PI / 2 - .25, .12); }

// ---------- Brücke mit Kindern
const XBR = xr(T.hal + .9);
{ const d = mesh(new THREE.BoxGeometry(4.2, .9, 40), '#b9bec4'); d.position.set(XBR, 6.4, 0); scene.add(d); for (const s of [1, -1]) { const g = mesh(new THREE.BoxGeometry(.15, 1.0, 40), '#7f878f'); g.position.set(XBR + s * 2.0, 7.35, 0); scene.add(g); } for (const z of [-11.8, 11.8, 0]) { const p = mesh(new THREE.BoxGeometry(1.4, 6.0, 1.4), '#a9afb6'); p.position.set(XBR, 3.0, z); scene.add(p); } }
const kids = [0, 1, 2, 3, 4].map(i => { const g = FIG.person({ kind: true, i }); scene.add(g); const t = canvasTex(256, 256, (c, w) => { c.fillStyle = '#ffffff'; rr(c, 0, 0, w, w, 30); c.fill(); c.strokeStyle = '#e8312a'; c.lineWidth = 16; rr(c, 10, 10, w - 20, w - 20, 24); c.stroke(); c.fillStyle = '#1a1a1a'; c.font = `900 170px ${FF}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('10', w / 2, w / 2 + 10); }); const s = tafel(t, .95, .95); s.rotation.y = Math.PI / 2; s.position.set(0, 1.0, 0); const sg = new THREE.Group(); sg.position.set(.12, 2.02, 0); for (const z of [.31, -.31]) { const st = mesh(new THREE.CylinderGeometry(.022, .022, .75, 8), '#a8743c'); st.position.set(-.03, .28, z); sg.add(st); } const rk = mesh(new THREE.BoxGeometry(.02, .97, .97), '#b9b2a4'); rk.position.set(-.018, 1.0, 0); sg.add(rk, s); g.add(sg); g.userData.sign = sg; g.position.set(XBR - 1.3, 6.85, 3.2 + i * 1.3); g.rotation.y = Math.PI; return g; });

// ---------- Kirchenchor am Rand
const XCH = xr(T.chor + .7);
const chor = []; { const st = mesh(new THREE.BoxGeometry(7, .5, 3.2), '#8e5c2a'); st.position.set(XCH, .25, 14.5); scene.add(st); const t = canvasTex(1024, 180, (g, w, h) => { g.fillStyle = '#7a1424'; rr(g, 0, 0, w, h, 24); g.fill(); g.fillStyle = '#ffe9b0'; g.font = `900 108px ${FF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('KIRCHENCHOR', w / 2, h / 2 + 6); }); const s = tafel(t, 5.2, .92); s.rotation.y = Math.PI; s.position.set(XCH, 3.9, 16.3); scene.add(s); for (const x of [-2.5, 2.5]) { const p = mesh(new THREE.BoxGeometry(.12, 3.4, .12), '#6f4520'); p.position.set(XCH + x, 2.2, 16.35); scene.add(p); }
  for (let i = 0; i < 9; i++) { const g = FIG.person({ i: i + 20, jacke: '#a3172a', hose: '#a3172a', muetze: false, q: .5 }); g.position.set(XCH - 3 + (i % 5) * 1.45 + (i > 4 ? .7 : 0), .5, i > 4 ? 15.6 : 14.2); g.rotation.y = Math.PI / 2; g.userData.arm.forEach(a => a.rotation.z = 1.1); const b = mesh(new THREE.BoxGeometry(.32, .04, .42), '#1a1a1a'); b.position.set(.45, 1.28, 0); b.rotation.z = .5; g.add(b); const kr = mesh(new THREE.TorusGeometry(.17, .05, 6, 14), '#ffffff'); kr.rotation.x = Math.PI / 2; kr.position.y = 1.62; g.add(kr); scene.add(g); chor.push(g); } }

// ---------- Weihnachtsmann mit Schlitten und vier Rentieren (zeigt nach +x)
const rod = (a, b, r, mat) => { const d = b.clone().sub(a), m = new THREE.Mesh(new THREE.CapsuleGeometry(r, d.length(), 4, 10), mat); m.position.copy(a).add(b).multiplyScalar(.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); return m; };
const schlitten = new THREE.Group(); scene.add(schlitten); const rentiere = [];
{ const RD = new THREE.MeshPhongMaterial({ color: '#c81e1e', shininess: 70, specular: '#553333' }), GO = new THREE.MeshPhongMaterial({ color: '#e0a92a', shininess: 110, specular: '#fff1b0' });
  const kor = mesh(new RoundedBoxGeometry(2.4, 0.75, 1.5, 3, 0.18), RD); kor.position.set(0, 0.95, 0); schlitten.add(kor);
  const lehne = mesh(new RoundedBoxGeometry(0.4, 1.3, 1.5, 3, 0.18), RD); lehne.position.set(-1.05, 1.3, 0); schlitten.add(lehne);
  const bug = mesh(new THREE.TorusGeometry(0.42, 0.14, 10, 20, Math.PI), RD); bug.position.set(1.15, 1.05, 0); bug.scale.set(1, 1, 3.4); schlitten.add(bug);
  for (const z of [0.62, -0.62]) { const k = mesh(new THREE.BoxGeometry(2.9, 0.08, 0.1), GO); k.position.set(0, 0.25, z); schlitten.add(k); const c = mesh(new THREE.TorusGeometry(0.32, 0.045, 8, 16, Math.PI * 0.9), GO); c.position.set(1.45, 0.57, z); c.rotation.z = -Math.PI / 2; schlitten.add(c); for (const x of [-0.8, 0.7]) { const st = mesh(new THREE.BoxGeometry(0.07, 0.45, 0.07), GO); st.position.set(x, 0.48, z); schlitten.add(st); } }
  const sack = mesh(new THREE.SphereGeometry(0.55, 14, 12), '#7a5233'); sack.scale.set(1, 1.15, 1); sack.position.set(-0.55, 1.65, 0.35); schlitten.add(sack);
  const santa = FIG.person({ i: 3, jacke: '#c81e1e', hose: '#c81e1e', muetze: '#c81e1e', haut: '#f2c4a2', haar: '#f4f4f4' }); schlitten.add(santa); santa.position.set(0.05, 0.35, -0.25); santa.userData.leg.forEach(l => l.visible = false); santa.userData.arm[0].rotation.z = 2.4;
  const bart = mesh(new THREE.SphereGeometry(0.22, 14, 12), '#ffffff'); bart.scale.set(0.7, 1.1, 1.05); bart.position.set(0.2, 1.62, 0); santa.add(bart);
  function makeDeer() { const g = new THREE.Group(), F = lam('#8b5a2b'), A = lam('#d8c49a'); g.userData.leg = [];
    const b = mesh(new RoundedBoxGeometry(1.3, 0.5, 0.48, 3, 0.18), F); b.position.y = 1.05; g.add(b);
    for (const x of [0.48, -0.48]) for (const z of [0.15, -0.15]) { const p = new THREE.Group(); p.position.set(x, 0.95, z); const l = mesh(new THREE.BoxGeometry(0.11, 0.8, 0.11), F); l.position.y = -0.4; p.add(l); g.add(p); g.userData.leg.push(p); }
    const hals = mesh(new THREE.CapsuleGeometry(0.13, 0.45, 4, 10), F); hals.position.set(0.72, 1.45, 0); hals.rotation.z = -0.55; g.add(hals);
    const kopf = mesh(new RoundedBoxGeometry(0.48, 0.26, 0.26, 3, 0.1), F); kopf.position.set(0.98, 1.72, 0); kopf.rotation.z = -0.25; g.add(kopf);
    const nase = mesh(new THREE.SphereGeometry(0.07, 10, 8), '#2b2018'); nase.position.set(1.22, 1.66, 0); g.add(nase);
    for (const q of [1, -1]) { g.add(rod(V(0.88, 1.84, 0.07 * q), V(0.8, 2.25, 0.3 * q), 0.03, A)); g.add(rod(V(0.8, 2.25, 0.3 * q), V(0.66, 2.42, 0.42 * q), 0.025, A)); }
    const gurt = mesh(new THREE.BoxGeometry(0.12, 0.54, 0.52), '#c81e1e', { cast: false }); gurt.position.set(0.2, 1.05, 0); g.add(gurt); schlitten.add(g); return g; }
  [[3.6, .5], [3.6, -.5], [5.4, .5], [5.4, -.5]].forEach(([x, z]) => { const d = makeDeer(); d.position.set(x, .1, z); rentiere.push(d); }); }

// ---------- Hubschrauber mit Kameramann (aus der Vorlage)
const heli = new THREE.Group(); scene.add(heli); let rotor, rotor2;
{ const B = new FIG.Bau(), WS = '#f3f4f6', RT = '#d8202a', S = FIG.schlauch;
  B.add('lack', S([V(-2.05, .32, 0), V(-1.65, .22, 0), V(-1.1, .04, 0), V(-.7, -.06, 0)], [.36, .92, 1.27, 1.24], { n: 40, m: 34 }), v => v.y < -.42 ? RT : v.y < -.34 ? '#ffd33d' : WS).add('lack', S([V(-1.7, .38, 0), V(-3.2, .6, 0), V(-5.0, .82, 0)], [.36, .22, .12], { n: 18, m: 20 }), WS).add('lack', S([V(-4.75, .8, 0), V(-5.0, 1.35, 0), V(-5.3, 1.75, 0)], [.34, .26, .16], { n: 14, m: 12, fl: [.22, 1] }), RT).add('lack', S([V(-4.2, .72, -.75), V(-4.2, .72, .75)], [.2], { n: 12, m: 8, fl: [1, .2] }), RT);
  B.add('matt', S([V(0, 1.05, 0), V(0, 1.62, 0)], [.2, .1], { n: 14, m: 6 }), '#3a3f47').add('lack', S([V(-1.0, 1.0, 0), V(-.1, 1.18, 0), V(.5, 1.0, 0)], [.18, .34, .16], { n: 18, m: 14 }), RT);
  for (const z of [.95, -.95]) { B.add('metall', S([V(1.75, -1.55, z), V(1.45, -1.78, z), V(-1.4, -1.78, z), V(-1.7, -1.72, z)], [.055], { n: 10, m: 30 }), '#c9cfd5'); for (const x of [.75, -.85]) B.add('metall', S([V(x, -1.05, z * .6), V(x, -1.45, z * .95), V(x, -1.76, z)], [.045], { n: 9, m: 10 }), '#c9cfd5'); }
  B.add('matt', FIG.kugel(28), '#23262c', { p: V(-.62, .0, -1.0), s: [.5, .84, .3] }); B.fertig(heli);
  const gm = FIG.M.klar.clone(); gm.opacity = .3; gm.color.set('#bfe2f7'); const gl = new THREE.Mesh(FIG.kugel(36), gm); gl.scale.set(1.5, 1.16, 1.16); gl.position.set(.55, -.08, 0); heli.add(gl); { const Q = new FIG.Bau(); Q.add('lack', new THREE.SphereGeometry(1, 36, 14, 0, 6.2832, 1.92, 1.2216), v => v.y > -.42 ? '#ffd33d' : RT, { p: V(.55, -.08, 0), s: [1.515, 1.175, 1.175] }); Q.fertig(heli); }
  const pi = FIG.person({ i: 5 }); pi.scale.setScalar(.84); pi.position.set(.95, -1.42, -.3); pi.userData.leg.forEach(l => l.visible = false); pi.userData.arm.forEach(a => a.rotation.z = 1.15); heli.add(pi);
  const ka = FIG.person({ i: 9 }); ka.scale.setScalar(.84); ka.position.set(-.62, -1.3, -1.5); ka.rotation.y = Math.PI / 2; ka.userData.leg.forEach((l, i) => { l.rotation.z = 1.05 + .16 * i; }); ka.userData.arm[0].rotation.z = 1.75; ka.userData.arm[1].rotation.z = 1.75; heli.add(ka); heli.userData.ka = ka;
  { const C2 = new FIG.Bau(); C2.add('matt', new RoundedBoxGeometry(.62, .3, .24, 3, .04), '#24272d', { p: V(.52, 1.95, .34) }).add('matt', S([V(.8, 1.95, .34), V(.98, 1.95, .34)], [.1, .13], { n: 18, m: 6 }), '#15171b').add('glanz', FIG.kugel(10), '#ff2a2a', { p: V(.72, 2.13, .34), s: .03 }); C2.fertig(ka); }
  rotor = new THREE.Group(); rotor.position.y = 1.64; heli.add(rotor); { const Q = new FIG.Bau(); for (const a of [0, Math.PI / 2]) Q.add('matt', new RoundedBoxGeometry(8.2, .05, .34, 2, .02), '#30353d', { r: [0, a, 0] }); Q.fertig(rotor); }
  rotor2 = new THREE.Group(); rotor2.position.set(-5.0, 1.2, -.18); heli.add(rotor2); { const Q = new FIG.Bau(); for (const a of [0, Math.PI / 2]) Q.add('matt', new RoundedBoxGeometry(1.5, .13, .04, 2, .015), '#30353d', { r: [0, 0, a] }); Q.fertig(rotor2); }
  const t = canvasTex(400, 180, (g, w, h) => { g.fillStyle = '#e8312a'; rr(g, 0, 0, w, h, 30); g.fill(); g.fillStyle = '#fff'; g.font = `900 130px ${FF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('LIVE', w / 2, h / 2 + 8); }); const f = new THREE.Mesh(new THREE.PlaneGeometry(1.5, .68), new THREE.MeshBasicMaterial({ map: t, transparent: true, side: THREE.DoubleSide })); f.position.set(-2.75, .56, -.36); f.rotation.set(0, Math.PI, .11); heli.add(f); }

// ---------- Rastplatz mit Autobahnmeisterei
{ const pad = new THREE.Mesh(new THREE.BoxGeometry(120, .1, 16), lam('#62666c')); pad.position.set(XR, .02, 18.5); pad.receiveShadow = true; scene.add(pad);
  for (let i = 0; i < 12; i++) { const l = new THREE.Mesh(new THREE.BoxGeometry(.14, .02, 5), new THREE.MeshBasicMaterial({ color: '#f2f2f2' })); l.position.set(XR - 30 + i * 5, .08, 22.5); scene.add(l); }
  const t = canvasTex(400, 400, (g, w) => { g.fillStyle = '#1756b0'; rr(g, 0, 0, w, w, 40); g.fill(); g.fillStyle = '#fff'; g.font = `900 300px ${FF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('P', w / 2, w / 2 + 14); }); const s = tafel(t, 1.8, 1.8); s.rotation.y = -Math.PI / 2; s.position.set(XR - 48, 3.4, 11.3); scene.add(s); const p = mesh(new THREE.CylinderGeometry(.07, .07, 4.2, 8), '#9aa1a9'); p.position.set(XR - 47.9, 2.1, 11.3); scene.add(p); }
const amw = new THREE.Group(); scene.add(amw); amw.position.set(XR + 10, 0, 18.5);
{ const cab = mesh(new RoundedBoxGeometry(2.2, 2.5, 2.4, 3, .16), '#ff7a12'); cab.position.set(-3.2, 1.8, 0); amw.add(cab); const sch = new THREE.Mesh(new THREE.BoxGeometry(.05, .9, 2.1), new THREE.MeshStandardMaterial({ color: '#1b2a3a', metalness: .3, roughness: .1 })); sch.position.set(-4.32, 2.4, 0); amw.add(sch);
  const bed = mesh(new THREE.BoxGeometry(5.4, .5, 2.4), '#ff7a12'); bed.position.set(.8, 1.1, 0); amw.add(bed); for (const s of [1, -1]) { const w = mesh(new THREE.BoxGeometry(5.4, .6, .08), '#f4f4f2'); w.position.set(.8, 1.6, s * 1.2); amw.add(w); }
  const t = canvasTex(1400, 200, (g, w, h) => { g.fillStyle = '#ff7a12'; g.fillRect(0, 0, w, h); for (let i = 0; i < 30; i++) { g.fillStyle = i % 2 ? '#d8202a' : '#ffffff'; g.fillRect(i * 48, h - 40, 48, 40); } g.fillStyle = '#fff'; g.font = `900 110px ${FF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('AUTOBAHNMEISTEREI', w / 2, 80, 1360); });
  for (const s of [1, -1]) { const f = tafel(t, 5.2, .74); f.position.set(.8, 1.05, s * 1.215); if (s < 0) f.rotation.y = Math.PI; amw.add(f); }
  for (const x of [-3.2, 1.8]) for (const s of [1, -1]) { const r = mesh(new THREE.CylinderGeometry(.48, .48, .35, 16), '#1d1f23'); r.rotation.x = Math.PI / 2; r.position.set(x, .48, s * 1.05); amw.add(r); }
  const bl = new THREE.Mesh(new THREE.BoxGeometry(.4, .2, 1.4), new THREE.MeshBasicMaterial({ color: '#ffb21a' })); bl.position.set(-3.2, 3.15, 0); amw.add(bl); amw.userData.bl = bl; }
const RPOS = V(XR - 6, 0, 15.2);
const stapel = Array.from({ length: 8 }, (_, i) => { const p = pfosten(); p.rotation.set(0, 0, Math.PI / 2); p.position.set(XR + 9.6 + (i % 4) * .3, 1.45 + Math.floor(i / 4) * .22, 18.5 - .6 + (i % 4) * .34); scene.add(p); return p; });
const arbeiter = [0, 1, 2].map(i => { const g = FIG.person({ i: 30 + i, jacke: '#ff7a12', muetze: '#ff7a12', hose: '#2f3542' }); scene.add(g); const p = pfosten(); p.scale.setScalar(.75); p.rotation.set(0, 0, Math.PI / 2); p.position.set(.35, 2.45, 0); g.add(p); g.userData.trag = p; return g; });

const zettel = new THREE.Group(); scene.add(zettel); { const t = canvasTex(1024, 760, (g, w, h) => { g.fillStyle = '#fffdf6'; g.fillRect(0, 0, w, h); g.fillStyle = '#e8312a'; g.fillRect(0, 40, w, 170); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.font = `900 104px ${FF}`; g.fillText('STRAFZETTEL', w / 2, 130); g.fillStyle = '#1a1a1a'; g.font = `800 58px ${FF}`; g.fillText('Rechts überholt (außerorts)', w / 2, 270); g.font = `900 210px ${FF}`; g.fillStyle = '#e8312a'; g.fillText('100 € + 1', w / 2, 500, 960); g.fillStyle = '#1a1a1a'; g.font = `800 46px ${FF}`; g.fillText('Punkt in Flensburg · Bußgeldkatalog', w / 2, 680); }); const f = tafel(t, 1.7, 1.26); zettel.add(f); }
const KN = 260, konf = new THREE.InstancedMesh(new THREE.PlaneGeometry(.2, .12), new THREE.MeshBasicMaterial({ color: '#fff', side: THREE.DoubleSide }), KN), kB = Array.from({ length: KN }, (_, i) => { konf.setColorAt(i, new THREE.Color(PAL[i % 8])); return [-10 + rnd() * 22, 2 + rnd() * 10, -3 + rnd() * 16, rnd() * 6.3, .8 + rnd()]; }); konf.frustumCulled = false; scene.add(konf);
const SNN = 700, snow = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ map: puffTex, color: '#ffffff', size: .26, transparent: true, opacity: .85, depthWrite: false })), snB = Array.from({ length: SNN }, () => [-30 + rnd() * 70, rnd() * 26, -16 + rnd() * 40, rnd() * 6.3, 1.1 + rnd()]); snow.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(SNN * 3), 3)); snow.frustumCulled = false; snow.material.onBeforeCompile = q => { q.vertexShader = q.vertexShader.replace('#include <logdepthbuf_vertex>', 'gl_PointSize = min(gl_PointSize, 22.0);\n#include <logdepthbuf_vertex>'); }; scene.add(snow);
const spr = Array.from({ length: 20 }, (_, i) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, color: '#ffffff', transparent: true, depthWrite: false })); s.userData.i = i; scene.add(s); return s; });

// ---------- Bewegung (w = Weltzeit)
const rast = w => w >= T.und2 - .02;
function rState(w) { if (rast(w)) return { x: RPOS.x, z: RPOS.z, y: 0, rot: 0, nick: 0 }; const x = xr(w), z = zr(w), dz = (zr(w + .05) - zr(w - .05)) / .1; return { x, z, y: 0, rot: -Math.atan2(dz, 24) * 1.2, nick: .006 * Math.sin(w * 31) }; }
const nOrn = w => rast(w) ? Math.max(3, 11 - Math.floor(clamp((w - T.die) / (T.ko - T.die), 0, 1) * 8.99)) : HITS.filter(t => w >= t).length;
function updateWelt(w) {
  const R0 = rState(w); rCar.position.set(R0.x, R0.y, R0.z); rCar.rotation.set(0, R0.rot, R0.nick, 'YXZ'); rueGesicht(w, R0);
  { const wr = (R0.x / .39) % 6.283; for (const r of rCar.userData.rad) r.rotation.z = -wr; }
  const xd = xdu(w), zd = w < 40.4 ? LZ.L : LZ.R; duCar.position.set(xd, 0, zd); duCar.rotation.set(0, 0, .004 * Math.sin(w * 27)); for (const r of duCar.userData.rad) r.rotation.z = -(xd / .39) % 6.283; duCar.visible = w < 19.5 || w > 40.4;
  lkw.position.set(xlk(w), 0, LZ.R); lkw.visible = w < 19.6;
  const n = nOrn(w); posts.forEach(q => { q.p.visible = w < q.t; }); orn.forEach((g, k) => { g.visible = k < n; const a = (w - HITS[k]) / .25; g.scale.setScalar(.75 * (a < 1 && !rast(w) ? .4 + .6 * ease(a) + .15 * Math.sin(a * 3.14) : 1)); });
  const ah = w >= HITA; aus.visible = !ah; aus.position.copy(AUS0); ornA.visible = ah && !(rast(w) && w > T.die + 1.2);
  const an = w >= T.km2 || w < 1; lichter.forEach((m, i) => { m.visible = an; m.material.color.set(PAL[(i + Math.floor(w * 6)) % 8]); });
  kids.forEach((g, i) => { walkP(g, 0); const h = w > T.hal ? 2.75 : 1.2 + .4 * Math.sin(w * 9 + i); g.userData.arm[0].rotation.z = h; g.userData.arm[1].rotation.z = h; g.userData.sign.visible = w > T.hal; const k = ease((w - T.hal - i * .06) / .25); g.userData.sign.scale.setScalar(Math.max(.01, k)); g.position.y = 6.85 + ease((w - T.z10) / .2) * Math.abs(Math.sin((w - T.z10) * 7 + i * .5)) * .2; });
  chor.forEach((g, i) => { g.position.y = .5 + .03 * Math.abs(Math.sin(w * 4 + i)); g.rotation.y = Math.PI / 2 + .1 * Math.sin(w * 2 + i); });
  { const vis = w > T.wm - .6 && !rast(w); schlitten.visible = vis; if (vis) { const k = ease((w - T.wm + .6) / 1.6), c = rCar.position; schlitten.position.set(c.x - lerp(70, 15, k), lerp(26, 7.5, k) + .5 * Math.sin(w * 2), c.z - lerp(6, 2.5, k)); schlitten.rotation.set(0, 0, -.12 * (1 - k) + .04 * Math.sin(w * 2)); rentiere.forEach((d, i) => { d.position.y = .1 + .25 * Math.sin(w * 6 + i); d.userData.leg.forEach((l, j) => l.rotation.z = .6 * Math.sin(w * 9 + i + j * 1.6)); }); } }
  { const vis = w > T.km10 && !rast(w); heli.visible = vis; if (vis) { const k = ease((w - T.km10) / 1.3), c = rCar.position; heli.position.set(c.x + lerp(30, 2, k) + .6 * Math.sin(w), 11 + .3 * Math.sin(w * 2), c.z - lerp(20, 11, k)); heli.rotation.set(0, -.25, -.1); rotor.rotation.y = w * 27; rotor2.rotation.z = w * 31; heli.userData.ka.rotation.y = Math.PI / 2 + .12 * Math.sin(w * 2.2); } }
  const kf = (w > T.par - .2 && w < T.wer) || w < 1; konf.visible = kf; if (kf) { const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), one = V(1, 1, 1), c = rCar.position; kB.forEach((b, i) => { const y = (((b[1] - w * b[4] * 1.5) % 10) + 10) % 10; e.set(w * 3 + b[3], w * 2 + i, b[3]); q.setFromEuler(e); m.compose(V(c.x + b[0] + .5 * Math.sin(w + b[3]), y, b[2]), q, one); konf.setMatrixAt(i, m); }); konf.instanceMatrix.needsUpdate = true; }
  const flott = !rast(w) && w > 1; spr.forEach(s => { const i = s.userData.i, a = (w * 1.7 + i / 20) % 1; s.visible = flott; s.position.set(R0.x - 2.6 - a * 5, .25 + a * 1.2 * (.5 + (i % 5) / 5), R0.z + ((i % 2) * 2 - 1) * (.7 + a * .8)); const k = .4 + a * 1.4; s.scale.set(k, k, 1); s.material.opacity = .55 * (1 - a); });
  arbeiter.forEach((g, i) => { const a = clamp((w - T.die - i * .4) / 2.2, 0, 1), from = V(RPOS.x - .5 + i * .9, 0, RPOS.z + 1.9), to = V(XR + 7.5, 0, 17.8 + i * .5); g.position.lerpVectors(from, to, ease(a)); g.position.y = .07; const geht = a > .01 && a < .99; g.rotation.y = geht ? -Math.atan2(to.z - from.z, to.x - from.x) : Math.PI / 2 + (i - 1) * .4; walkP(g, w * 9 + i, geht ? .55 : 0); g.userData.trag.visible = w > T.die - .1 && a < .98; const h = g.userData.trag.visible ? 2.6 : 1.0; g.userData.arm[0].rotation.z = h; g.userData.arm[1].rotation.z = h; g.visible = rast(w); });
  stapel.forEach((p, i) => p.visible = i < 2 + Math.floor(clamp((w - T.die - 1.5) / 2.5, 0, 1) * 6)); amw.userData.bl.material.color.set(Math.floor(w * 4) % 2 ? '#ffb21a' : '#7a4a00');
  zettel.visible = w >= T.ko - .15 && w < T.q - .02; zettel.position.set(RPOS.x + 2.6, 1.85, RPOS.z - 3.2);
}
function nah(w, cpos) {
  for (let i = 0; i < 12; i++) { const x = cpos.x + 260 - ((w * 30 + i * 47) % 520), z = i % 2 ? -2.5 : -6.2; VK.setze(i, x, 0, z, Math.PI, 1); } VK.zeichne(cpos);
  const a = snow.geometry.attributes.position.array; snB.forEach((b, i) => { a[i * 3] = cpos.x + b[0] + .4 * Math.sin(w + b[3]); a[i * 3 + 1] = (((b[1] - w * b[4] * 1.2) % 26) + 26) % 26; a[i * 3 + 2] = cpos.z + b[2] - 12; }); snow.geometry.attributes.position.needsUpdate = true;
}
function rueGesicht(w, R0) {
  const red = (.35 + .5 * Math.abs(Math.sin(w * 13.5))), an = (a, b, d = .22) => ease((w - a) / d) * (1 - ease((w - b) / d)), bl = ((w + .3) % 2.6) < .11 ? 0 : 1; const m = { mund: .06, braue: .1, lidL: .75, lidR: .75, blick: [0, 0], brille: 0, kopf: [.02 * Math.sin(w * 3), 0, .03 * Math.sin(w * 1.7)], bart: 0 };
  const zeig = (k, o) => { if (k <= 0) return; for (const q in o) m[q] = Array.isArray(o[q]) ? o[q].map((v, i) => lerp((m[q] || [m.braue, m.braue])[i], v, k)) : lerp(m[q], o[q], k); };
  zeig(an(T.und, T.sr1 - .1, .3), { brille: .7, braue: .8, lidL: .8, lidR: .8, blick: [0, .05], kopf: [-.06, .2, .05], mund: .45 + .12 * Math.sin(w * 9) });
  zeig(an(T.sr1 + .1, T.muss - .05), { brille: 1, braue: -.95, lidL: .66, lidR: .66, blick: [.02, -.03], kopf: [-.05, .13, .03], mund: .02 });
  zeig(an(T.muss, T.auf - .05), { braue: .9, lidL: .5, lidR: .5, mund: red, blick: [.05, .3], kopf: [.08, .75, .06 * Math.sin(w * 6)] });
  zeig(an(T.auf, T.also - .05), { braue: .6, brille: .6, mund: .5, kopf: [.1, .1, .05 * Math.sin(w * 4)], blick: [0, .4] });
  zeig(an(T.also - .05, T.merkt - .1), { braue: -1, brille: 0, mund: .9, kopf: [-.08, -.6, .03 * Math.sin(w * 20)], blick: [-.3, 0] });
  const zw = w > T.merkt + .45 && w < T.merkt + .85; zeig(an(T.merkt - .05, T.lp - .05), { brille: 1, braue: .75, lidL: .8, lidR: zw ? 0 : .8, blick: [.02, -.02], mund: w < T.merkt + 1.0 ? red : .3, kopf: [-.03, .95, zw ? .14 : .03] });
  if (w >= T.lp - .05 && !rast(w)) Object.assign(m, { braue: 1, mund: .85 + .15 * Math.sin(w * 17), brille: .15, bart: Math.sin(w * 28), kopf: [.05 + .03 * Math.sin(w * 24), .22, .05 * Math.sin(w * 11)] });
  if (rast(w)) Object.assign(m, { brille: .85, braue: .95, lidL: .6 * bl, lidR: .6 * bl, blick: [w > T.und2 + .75 ? .25 : -.35, .05], mund: w > T.und2 + .3 && w < T.st ? red * .6 : .1, kopf: [-.03, .95 * ease((w - T.und2 - .15) / .35), .06] });
  if (w >= T.A - .1) { Object.assign(m, { brille: .85, lidL: .85 * bl, lidR: .85 * bl, blick: [.05, .42], kopf: [.14, .98, .05], mund: .1, braue: .5 }); m.brauen = [.5, .5];
    const kn = .05 * Math.sin((w - T.C) * 9);
    zeig(an(T.B - .02, T.C - .1), { brauen: [1.1, -.7], kopf: [.1, .9, .2], blick: [-.05, .4], mund: .05 });
    zeig(an(T.C + .1, T.D - .1), { brauen: [1, 1], kopf: [.1 + kn, 1.0, -.04], mund: .72 });
    const z2 = w > T.D + .75 && w < T.D + 1.25; zeig(an(T.D - .02, T.ch - .1), { brille: 1, brauen: z2 ? [1, -.3] : [.9, .9], lidL: .85, lidR: z2 ? 0 : .85, blick: [.03, .02], kopf: [-.04, .98, z2 ? .16 : .02], mund: .34 });
    if (w >= T.ch - .1) { const mach = wt('macht', T.like), cr = wt('crazier'), nk = [wt('Like', T.like), wt('Kommentar', T.like), wt('Abo', T.like)].reduce((q, x) => q + (w > x && w < x + .34 ? Math.sin((w - x) / .34 * Math.PI) : 0), 0), k = ease((w - mach) / .5), k2 = ease((w - cr) / .35); Object.assign(m, { brille: 1, blick: [.03, .02], lidL: lerp(.8, 1, k2), lidR: lerp(.8, 1, k2), kopf: [-.04 - .11 * nk + .05 * k2, .98, .03 + .1 * k2 * Math.sin(w * 10) * (1 - ease((w - PV) / .5))], mund: .18 + .3 * k + .5 * k2, bart: k2 * Math.sin(w * 20) }); m.brauen = [lerp(.4, 1.15, k2), lerp(.4, 1.15, k2)]; } }
  if (w < T.sr1 || (w > T.muss && w < T.also)) { m.lidL *= bl; m.lidR *= bl; } rCar.userData.mimik(m);
}
// ---------- Kamera
const mix = (a, b, u) => a.clone().lerp(b, ease(u));
const fix = (a0, a1, b0, b1, fov) => u => ({ pos: mix(a0, a1, u), tgt: mix(b0, b1, u), fov });
const mit = (a, b, fov, a2 = null) => (u, p, w) => { const s = rState(w); return { pos: V(s.x, 0, s.z).add(a2 ? a.clone().lerp(a2, ease(u)) : a.clone().lerp(b, .06 * u)), tgt: V(s.x, 0, s.z).add(b), fov }; };
const duMit = (a, b, fov, a2 = null) => (u, p, w) => { const x = xdu(w), z = w < 40.4 ? LZ.L : LZ.R; return { pos: V(x, 0, z).add(a2 ? a.clone().lerp(a2, ease(u)) : a), tgt: V(x, 0, z).add(b), fov }; };
const welt = fn => (u, p, w) => fn(u, w);

const FONT = '"FF Inter"';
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
function popA(p, p0, p1) { if (p < p0 || p > p1) return 0; return Math.min(1, (p - p0) / 0.18, (p1 - p) / 0.18); }
function popS(p, p0) { const a = (p - p0) / SPEED; if (a < 0) return 0; if (a > 0.3) return 1; const k = a / 0.3; return 1 + Math.sin(k * Math.PI) * 0.12 * (1 - k) + (k < 0.4 ? (k / 0.4 - 1) * 0.2 : 0); }
function project(v) { const q = v.clone().project(camera); return [(q.x + 1) / 2 * W, (1 - q.y) / 2 * H]; }
function quizKam(D, fov, px) { rCar.updateMatrixWorld(true); const h = rCar.localToWorld(V(.05, 1.81, -.33)), c = rCar.localToWorld(V(1.05, 1.81, -2.75)), d = c.sub(h); d.y = 0; d.normalize(); return { pos: h.clone().addScaledVector(d, D).add(V(0, .16, 0)), tgt: h.clone().add(V(0, px / 1920 * 2 * D * Math.tan(fov * Math.PI / 360), 0)), fov }; }

const shots = [
  [0, T.wann, mit(V(1.15, 1.86, -3.35), V(.2, 1.72, -.3), 40), { w: p => T.wpar + .2 + p * .25, nach: (u, p) => { rCar.userData.mimik({ mund: .82 + .12 * Math.sin(p * 11), braue: 1, lidL: .95, lidR: .95, blick: [.02, .02], brille: .8, kopf: [-.02 + .03 * Math.sin(p * 9), .92, .07 * Math.sin(p * 5 + 1)], bart: Math.sin(p * 26) }); } }],
  [T.wann, T.hei, welt((u, w) => ({ pos: V(xdu(w) - 40 + 10 * u, 26, -22), tgt: V(xdu(w) + 25, 0, 4), fov: 50 })), { whip: 1 }],
  [T.hei, T.aut, duMit(V(14, .7, 3.2), V(0, 1.0, 0), 40, V(12, .75, 3.5)), { sunB: 1 }],
  [T.aut, T.du, fix(V(296, 2.4, 4.0), V(298, 2.5, 4.3), V(320, 4.4, 12.2), V(320, 4.4, 12.2), 40), {}],
  [T.du, T.las - .1, duMit(V(-8.5, 2.6, -1.4), V(6, 1.1, 1.6), 46), {}],
  [T.las - .1, T.und, welt((u, w) => ({ pos: V(xdu(w) - 1, 2.5, 1.0), tgt: V(xlk(w) + 1, 2.0, LZ.R), fov: 15 })), {}],
  [T.und, T.r1 - .05, duMit(V(-6.5, 1.6, -2.6), V(-14, 1.0, 3.7), 44), { sunB: 1 }],
  [T.r1 - .05, T.sr1, mit(V(3.35, 2.06, -.86), V(.1, 1.56, -.34), 31), {}],
  [T.sr1, T.muss, mit(V(2.75, 2.06, -.7), V(.1, 1.63, -.34), 36), {}],
  [T.muss, T.auf, mit(V(1.45, 1.95, -2.85), V(.1, 1.606, -.33), 38), {}],
  [T.auf, T.baum, mit(V(.5, 15, .05), V(0, 0, 0), 40, V(.5, 12, .05)), {}],
  [T.baum, T.quer, mit(V(6.5, 3.4, 4.2), V(-.3, 2.6, 0), 42), {}],
  [T.quer, T.also, mit(V(9, 5.5, -7), V(0, 2.0, 1), 46), {}],
  [T.also, T.re2, duMit(V(10, 3.5, -3.5), V(-6, 1.2, 4.5), 55), {}],
  [T.re2, T.merkt, welt((u, w) => ({ pos: V(xdu(w) + 30, 3.5, -3), tgt: V(xdu(w) + 6, 1.4, 4.5), fov: 50 })), {}],
  [T.merkt, T.lp, mit(V(1.4, 1.95, -2.8), V(.1, 1.606, -.33), 38), {}],
  [T.lp, T.d1 - .05, mit(V(8, 2.6, 5.2), V(-.5, 2.3, 1.2), 50), { whip: 1 }],
  [T.d1 - .05, T.d2, mit(V(10, 3.6, 6.5), V(-.5, 2.2, 1.6), 54), {}],
  [T.d2, T.br, mit(V(8.5, 3.2, 7.2), V(-1, 2.8, 2.4), 48), {}],
  [T.br, T.hal, welt((u, w) => ({ pos: V(xr(w) + 10, 1.1, 3.0), tgt: V(XBR, 5.2, 4), fov: 54 })), { whip: 1, sunB: 1 }],
  [T.hal, T.z10, welt((u, w) => ({ pos: V(XBR - 9 + u, 4.8, 9.5), tgt: V(XBR - 1.3, 7.8, 5.6), fov: 46 })), {}],
  [T.z10, T.km2, welt((u, w) => ({ pos: V(XBR + 3.2, 8.6, 5.2), tgt: V(xr(w), 1.4, 7.2), fov: 50 })), {}],
  [T.km2, T.chor, mit(V(-14, 9, -8), V(4, 1.5, 1.5), 48), { whip: 1 }],
  [T.chor, T.km5, welt((u, w) => ({ pos: V(XCH + 10, 2.2, 6.5), tgt: V(XCH - 1, 1.9, 14.6), fov: 50 })), {}],
  [T.km5, T.wm, mit(V(7, .7, -4.6), V(-1, 1.5, 1), 50), {}],
  [T.wm, T.km10, (u, p, w) => ({ pos: rCar.position.clone().add(V(-4, 4, -13)), tgt: schlitten.position.clone().add(V(2, 1, 0)), fov: 46 }), { sunB: 1 }],
  [T.km10, T.fern, mit(V(16, 10, -16), V(-2, 4, 0), 50), {}],
  [T.fern, T.par, () => ({ pos: heli.position.clone().add(V(-11, -2.5, -9)), tgt: heli.position.clone().add(V(-.6, -.3, 0)), fov: 44 }), {}],
  [T.par, T.wer, mit(V(-22, 15, -16), V(-4, 3, 2), 50, V(-18, 13, -14)), { whip: 1 }],
  [T.wer, T.du2, welt((u, w) => ({ pos: V(xdu(w) + 12, 1.4, 1.5), tgt: V(xdu(w), 1.1, LZ.R), fov: 40 })), { whip: 1 }],
  [T.du2, T.und2, welt((u, w) => ({ pos: V(xdu(w) - 12, 4, 0), tgt: V(xdu(w) + 28, 1.4, 15), fov: 50 })), {}],
  [T.und2, T.st, u => { rCar.updateMatrixWorld(true); return { pos: rCar.localToWorld(V(1.15 - .1 * u, 2.0, -2.85 + .12 * u)), tgt: rCar.localToWorld(V(.1, 1.594, -.3)), fov: 42 }; }, { whip: 1 }],
  [T.st, T.die, fix(V(XR - 18, 4.2, 4), V(XR - 16.5, 4.4, 4.5), V(XR - 4, 1.8, 17), V(XR - 3.5, 2, 17), 50), {}],
  [T.die, T.ko, fix(V(XR + 2, 3.0, 28), V(XR + 2.6, 3.1, 27.5), V(XR - 1, 1.4, 16.5), V(XR - .5, 1.4, 16.5), 50), { sunB: 1 }],
  [T.ko, T.q, u => { const z = zettel.position; zettel.rotation.y = -Math.PI / 2 - .2; return { pos: V(z.x - 4.1 + .2 * u, z.y - .1, z.z + .9), tgt: V(z.x, z.y - .5, z.z + .02), fov: 42 }; }, {}],
  [T.q, T.A - .03, fix(V(XR - 20, 3.6, 8), V(XR - 19, 3.5, 8.5), V(XR - 4, 2.6, 15.5), V(XR - 4, 2.6, 15.5), 44), { whip: 1 }],
  [T.A - .03, T.ch, u => quizKam(lerp(3.15, 2.85, ease(u)), 40, 425), { whip: 1 }],
  [T.ch, T.like, fix(V(XR - 3, 4.6, 4.5), V(XR - 2.6, 4.7, 4.8), V(XR - 6, 3.2, 15.2), V(XR - 6, 3.2, 15.2), 42), {}],
  [T.like, PE + 1, u => quizKam(lerp(4.6, 3.0, ease(u * 1.15)), 40, lerp(500, 445, ease(u * 1.15))), { whip: 1 }],
];
for (let i = 1; i < shots.length; i++) if (shots[i][0] <= shots[i - 1][0]) console.log('SCHNITTFOLGE', i, shots[i - 1][0], shots[i][0]);
window.SHOTS = shots.map(s => [s[0], s[1], !!(s[3] || {}).whip]);
function shotAt(p) { for (const s of shots) if (p >= s[0] && p < s[1]) return s; return shots[shots.length - 1]; }
const caps = [
  [T.wann, T.hei, 'WANN DARFST DU RECHTS ÜBERHOLEN?', ['RECHTS', 'ÜBERHOLEN?']], [T.hei, T.aut, 'HEILIGABEND,', ['HEILIGABEND,']], [T.aut, T.du, 'AUTOBAHN.', ['AUTOBAHN.']],
  [T.du, T.und, 'DU ÜBERHOLST LINKS EINEN LASTER.', ['DU', 'LINKS']], [T.und, T.sr1, 'UND RECHTS HINTER DIR: RÜDIGER.', ['RÜDIGER.']], [T.sr1, T.muss, 'SCHEISS RÜDIGER.', ['SCHEISS']],
  [T.muss, T.auf, 'RÜDIGER MUSS ZUR BESCHERUNG.', ['BESCHERUNG.']], [T.auf, T.quer, 'AUF DEM DACH: EIN WEIHNACHTSBAUM,', ['WEIHNACHTSBAUM,']], [T.quer, T.also, 'QUER.', ['QUER.']], [T.also, T.merkt, 'ALSO ZIEHT SCHEISS RÜDIGER RECHTS VORBEI.', ['SCHEISS', 'RECHTS']], [T.merkt, T.lp, 'MERKT DOCH KEINER.', ['KEINER.']],
  [T.lp, T.d1, 'EIN LEITPFOSTEN BLEIBT IM BAUM HÄNGEN.', ['LEITPFOSTEN']], [T.d1, T.d2, 'DANN ZEHN.', ['ZEHN.']], [T.d2, T.br, 'DANN DAS AUSFAHRT&shy;SCHILD.', ['AUSFAHRT&shy;SCHILD.']],
  [T.br, T.z10, 'AUF DER BRÜCKE HALTEN KINDER SCHILDER HOCH:', ['SCHILDER']], [T.z10, T.km2, 'ZEHN PUNKTE!', ['ZEHN']],
  [T.km2, T.chor, 'KILOMETER ZWEI!', ['ZWEI!']], [T.chor, T.km5, 'EIN KIRCHENCHOR SINGT MIT.', ['KIRCHENCHOR']], [T.km5, T.wm, 'KILOMETER FÜNF!', ['FÜNF!']], [T.wm, T.km10, 'DER WEIHNACHTS&shy;MANN FLIEGT HINTERHER.', ['WEIHNACHTS&shy;MANN']], [T.km10, T.fern, 'KILOMETER ZEHN!', ['ZEHN!']], [T.fern, T.par, 'DAS FERNSEHEN ÜBERTRÄGT LIVE.', ['LIVE.']],
  [T.par, T.wer, 'DAS IST JETZT DIE WEIHNACHTS&shy;PARADE VON RÜDIGER!', ['WEIHNACHTS&shy;PARADE']], [T.wer, T.du2, 'UND WER KOMMT ZUERST AN?', ['ZUERST']], [T.du2, T.und2, 'DU. GANZ ENTSPANNT.', ['DU.', 'ENTSPANNT.']],
  [T.und2, T.st, 'UND SCHEISS RÜDIGER?', ['SCHEISS']], [T.st, T.die, 'STEHT AM RASTPLATZ.', ['RASTPLATZ.']], [T.die, T.ko, 'DIE AUTOBAHN&shy;MEISTEREI WILL IHRE PFOSTEN ZURÜCK.', ['PFOSTEN']], [T.ko, T.q, 'KOSTET 100 EURO UND EINEN PUNKT.', ['100', 'EURO', 'PUNKT.']],
  [T.q, T.ch, 'WANN DARFST DU RECHTS ÜBERHOLEN?', ['RECHTS']], [T.ch, T.like, 'CHAOS-LEVEL 2.', ['CHAOS-LEVEL']], [T.like, PE + 1, 'JEDER LIKE, JEDER KOMMENTAR UND JEDES ABO MACHT RÜDIGER MORGEN NOCH CRAZIER.', ['LIKE,', 'KOMMENTAR', 'ABO', 'CRAZIER.']],
];
function brand() { ctx.save(); ctx.font = `900 30px ${FONT}`; ctx.textBaseline = 'middle'; const a = 'FAKTENFABRIK', b = 'RÜDIGER'; const wa = ctx.measureText(a).width, wb = ctx.measureText(b).width; const x = W / 2 - (wa + wb + 70) / 2, y = 205;
  roundRect(x - 18, y - 26, wa + 36, 52, 14); ctx.fillStyle = 'rgba(20,23,31,0.82)'; ctx.fill(); ctx.fillStyle = '#ffd33d'; ctx.fillText(a, x, y + 1); roundRect(x + wa + 34, y - 26, wb + 36, 52, 14); ctx.fillStyle = '#ff7a12'; ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillText(b, x + wa + 52, y + 1); ctx.restore(); }
function drawLabels(p, w) {
  let al; const WH = ['#ffffff', '#1a1a1a'], RD = '#e8312a', on = (a, b, txt, y, s, ...c) => { if ((al = popA(p, a, b)) > 0) label(txt, W / 2, y, s * popS(p, a), al, ...c); };
  if (p < T.r1) label('PRÜFUNGSFRAGE', W / 2, 330, 72, 1, '#ffd33d', '#1a1a1a');
  if (p >= T.r1 && p < T.ch) label('CHAOS-LEVEL 2', 210, 290, 34, Math.min(1, (p - T.r1) / .3), '#ff7a12');
  if ((al = popA(p, T.du + .15, T.las - .1)) > 0) { const [x, y] = project(duCar.position.clone().add(V(-.5, 2.2, 0))); label('DU', x, clamp(y, 460, 1050), 60 * popS(p, T.du + .15), al, RD); }
  if ((al = popA(p, T.und + .2, T.r1 - .05)) > 0) { const [x, y] = project(rCar.position.clone().add(V(0, 3.9, 0))); label('Rüdiger', x, clamp(y, 460, 1050), 56 * popS(p, T.und + .2), al); }
  on(T.muss + .3, T.auf, '„Bescherung um vier!“', 418, 52, ...WH); on(T.merkt, T.lp, '„Merkt doch keiner.“', 418, 52, ...WH);
  on(T.re2, T.merkt, 'RECHTS VORBEI', 440, 70, RD);
  if (p >= T.lp + .3 && p < T.br) { const n = nOrn(w); label(`${n} Leitpfosten${p >= HITA ? ' + 1 Schild' : ''}`, W / 2, 430, 56 * popS(p, T.lp + .3), 1, '#ffffff', '#1a1a1a'); }
  on(T.km2 + .05, T.chor, 'KM 2', 440, 100); on(T.km5 + .05, T.wm, 'KM 5', 440, 108); on(T.km10 + .05, T.fern, 'KM 10', 440, 116);
  on(T.chor + .3, T.km5, '♪ „Stille Nacht“ ♪', 430, 56, '#7a1424');
  on(T.du2 + .05, T.und2, '1. BEI DER BESCHERUNG: DU', 430, 52, '#ffd33d', '#1a1a1a');
  on(T.und2 + .3, T.st, '„Merkt … doch keiner?“', 418, 50, ...WH);
  if (p >= T.q && p < T.ch) label('PRÜFUNGSFRAGE', W / 2, 388, 62, Math.min(1, (p - T.q) / .18), '#ffd33d', '#1a1a1a');
  if ((al = popA(p, T.ch, PE + 1)) > 0) { label('Morgen: Chaos-Level 3?', W / 2, 322, 54 * popS(p, T.ch), al, '#ff7a12'); label('👍 Like · 💬 Kommentar · ➕ Abo', W / 2, 420, 38, al, ...WH); }
  if (p < T.A - .02) return; let oy = 770;
  for (const [ts, k, txt] of [[T.A, 'A', 'Wenn links einer nicht Platz macht'], [T.B, 'B', 'Mit Lichthupe'], [T.C, 'C', 'Wenn sich links eine Schlange bildet'], [T.D, 'D', 'Frag Rüdiger']]) {
    if (p < ts) { oy += 112; continue; } const a = Math.min(1, (p - ts) / .18); ctx.save(); ctx.globalAlpha = a; const x0 = 90, w = W - 260, h = 96, yy = oy + (1 - a) * 20;
    roundRect(x0, yy, w, h, 26); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 4; ctx.fillStyle = 'rgba(255,255,255,0.97)'; ctx.fill(); ctx.shadowColor = 'transparent'; roundRect(x0 + 14, yy + 14, 68, 68, 18); ctx.fillStyle = '#ff7a12'; ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = `900 46px ${FONT}`; ctx.textBaseline = 'middle'; ctx.textAlign = 'center'; ctx.fillText(k, x0 + 48, yy + h / 2 + 2); ctx.textAlign = 'left'; ctx.fillStyle = '#1a1a1a'; ctx.font = `800 40px ${FONT}`; ctx.fillText(txt, x0 + 104, yy + h / 2 + 2, w - 124); ctx.restore(); oy += 112; }
}
window.renderFrame = function (t) {
  const p = t * SPEED, s = shotAt(p), opt = s[3] || {}, w = opt.w ? opt.w(p) : p;
  hemi.intensity = 1.2; sun.intensity = 2.0;
  const R0 = rState(w); rCar.position.set(R0.x, R0.y, R0.z); rCar.rotation.set(0, R0.rot, R0.nick, 'YXZ');
  updateWelt(w); const u = clamp((p - s[0]) / (Math.min(s[1], PE) - s[0]), 0, 1), cam = s[2](u, p, w);
  nah(w, cam.pos); if (opt.nach) opt.nach(u, p, w, cam);
  camera.position.copy(cam.pos); camera.fov = cam.fov; camera.near = .08; camera.far = 3000; camera.updateProjectionMatrix(); camera.lookAt(cam.tgt); camera.updateMatrixWorld();
  const half = clamp(cam.pos.distanceTo(cam.tgt) * .9, 11, 420), c2 = sun.shadow.camera; c2.left = c2.bottom = -half; c2.right = c2.top = half; c2.near = 1; c2.far = half * 4 + 200; c2.updateProjectionMatrix(); sun.shadow.normalBias = half * .0035;
  sun.target.position.copy(cam.tgt); sun.position.copy(cam.tgt).add((opt.sunB ? V(-.75, 1, -.3) : V(.45, 1, -.6)).normalize().multiplyScalar(half * 1.6 + 80)); renderer.render(scene, camera);
  const age = (p - s[0]) / SPEED; if (opt.whip && age < .16) { const k = 1 - age / .16; ctx.filter = `blur(${(14 * k).toFixed(1)}px)`; const dx = 60 * k * k; ctx.drawImage(glc, -dx, 0, W + 2 * dx, H); ctx.filter = 'none'; } else ctx.drawImage(glc, 0, 0);
  if (!window.__vig) { const g = ctx.createRadialGradient(W / 2, H * .46, H * .32, W / 2, H * .5, H * .78); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,14,30,0.42)'); window.__vig = g; } ctx.fillStyle = window.__vig; ctx.fillRect(0, 0, W, H);
  brand(); drawLabels(p, w); drawCaption(p); return out.toDataURL('image/jpeg', .92);
};
window.DUR = DUR; window.__R = renderer; window.__S = scene; window.__T = THREE; window.ready = Promise.resolve(true);
