// Rüdiger als Prüfungsfrage (T14), Folge 16 für den 31.12.2026: Böllern vor dem Altenheim (Silvester-Gala von Rüdiger). Figuren v5. Vorlage: ep_2026-12-30.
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
{ const c = document.createElement('canvas'); c.width = 8; c.height = 512; const g = c.getContext('2d'), v = g.createLinearGradient(0, 0, 0, 512); for (const [q, f] of [[0, '#070b26'], [.3, '#111a4a'], [.5, '#2a2f78'], [.6, '#5a4596'], [.68, '#8a5a9c'], [1, '#3a2f60']]) v.addColorStop(q, f); g.fillStyle = v; g.fillRect(0, 0, 8, 512); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; scene.background = t; }
scene.fog = new THREE.Fog('#2c2a62', 110, 620);
const camera = new THREE.PerspectiveCamera(38, W / H, 0.5, 3000);
const hemi = new THREE.HemisphereLight('#b9c4ff', '#5a4a6a', 1.45); scene.add(hemi);
const sun = new THREE.DirectionalLight('#ffe6c4', 2.8);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.4; sun.shadow.radius = 3;
scene.add(sun); scene.add(sun.target);

const C = buildCityFns(THREE, scene);
const { lam, rnd } = C;
C.buildGround(600, 0, 6000);
scene.traverse(o => { const c = o.material && o.material.color; if (c && c.getHexString() === '8fbf5a') c.set('#2a3f3c'); });
FIG.umgebung(renderer, scene, .42);
// ---------- Zeiten: P = Sekunde in der Aufnahme (vo.mp3), Videozeit = P / SPEED
const EP = new URLSearchParams(location.search).get('ep') || 'ep_2026-12-31';
const WD = (await (await fetch(`./${EP}/words.json`)).json()).words.filter(w => !/[\[\]]/.test(w.text));
const nrm = s => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const wt = (w, ab = 0, n = 0) => { let k = 0; for (const q of WD) if (q.start >= ab && nrm(q.text).startsWith(nrm(w)) && k++ === n) return q.start; throw new Error('Wort fehlt: ' + w); };
const wx = (w, ab = 0) => { for (const q of WD) if (q.start >= ab && nrm(q.text) === nrm(w)) return q.start; throw new Error('Wort fehlt: ' + w); };
const SPEED = 1.08, HALT = 2.0, PV = WD[WD.length - 1].end, DUR = Math.round((PV / SPEED + HALT) * 30) / 30, PE = DUR * SPEED;
const T = {};
T.si = wt('Silvester'); T.ac = wt('achtzehn'); T.uh = wt('Uhr'); T.du = wx('Du'); T.omA = wt('Oma'); T.ins = wx('ins'); T.und1 = wx('Und', T.ins); T.tur = wt('Tür'); T.r1 = wt('Rüdiger', T.tur); T.sr1 = wt('Scheiß'); T.hat = wt('Rüdiger', T.sr1, 1); T.wag = wt('Einkaufswagen'); T.mit = wx('Aber', T.wag); T.also1 = wx('Also', T.mit); T.boe = wt('böllert'); T.sr2 = wt('Scheiß', T.boe); T.jet = wt('jetzt', T.boe); T.mk = wt('Merkt');
T.geb = wx('Aber', T.mk); T.hue = wt('hüpfen'); T.aus = wx('aus', T.hue); T.fen = wx('Also', T.geb); T.alle = wx('alle', T.fen); T.oma = wx('Aber', T.fen); T.war = wx('war', T.oma); T.feu = wt('Feuerwehr'); T.ket = wx('Also', T.oma); T.loe = wt('Löschkette'); T.reg = wx('Also', T.ket + .1); T.wb = wt('Wasserbomben');
T.sch = wx('Aber', T.wb); T.rs = wt('Regenschirm'); T.rol = wx('Also', T.sch); T.sen = wt('Senioren'); T.rl = wx('Mit', T.sen); T.form = wt('In', T.rl); T.gut = wx('Aber', T.form); T.sta = wx('Also', T.gut); T.gan = wt('ganze', T.sta); T.gal = wx('Aber', T.sta); T.feh = wt('fehlt'); T.srb = wx('Also', T.gal); T.pro = wt('Prosit'); T.tas = wx('Mit', T.pro); T.das = wx('Das', T.tas); T.sg = wt('Silvester', T.das); T.von = wx('von', T.das);
T.rak = wx('Und', T.von); T.nass = wx('Alle', T.rak); T.u2 = wx('Und', T.nass); T.sit = wt('Sitzt'); T.und3 = wx('Und', T.sit); T.post = wt('Post'); T.q = wx('Also', T.post); T.boe2 = wt('Böllern', T.q); T.A = wx('A', T.q); T.B = wx('B', T.A); T.C = wx('C', T.B); T.D = wx('D', T.C); T.ch = wt('Chaos'); T.like = wt('Jeder', T.ch); T.mach = wt('macht', T.like); T.cr = wt('crazier');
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
const RB = (a, b, c, r = .04) => new RoundedBoxGeometry(a, b, c, 2, r), CY = (a, b, h, n = 20) => new THREE.CylinderGeometry(a, b, h, n);
const HOLZ = '#b9783c', DHOLZ = '#7a4a26', RO = '#e2312a', WS = '#fbfcff', GELB = '#ffcf1f', BLAU = '#2f6fd6', GOLD = '#ffc93a';
const GLUEH = c => new THREE.MeshBasicMaterial({ color: c, fog: false });
const PM = (o, t) => { const m = new THREE.Mesh(o, t); return m; };
const licht = (c, k = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), fog: false, toneMapped: false });
const halo = (c, s, o = .6) => { const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, color: c, transparent: true, opacity: o, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); h.scale.setScalar(s); return h; };
const UP = V(0, 1, 0), GEB = -2000, FZ = 12, hash = (a, b = 0) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
const LC = ['#ffd33d', '#ff4a4a', '#4ad0ff', '#6dff7a', '#ff7ae0'].map(c => new THREE.Color(c));
// ---------- Vorplatz und Straße
{ const kt = canvasTex(256, 256, g => { g.fillStyle = '#6b7090'; g.fillRect(0, 0, 256, 256); for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) { g.fillStyle = ['#7b81a3', '#737998', '#7f86a8', '#767c9e'][y * 2 + x]; g.fillRect(4 + x * 128, 4 + y * 128, 120, 120); } }); kt.wrapS = kt.wrapT = THREE.RepeatWrapping; kt.repeat.set(24, 9);
  const a = PM(new THREE.PlaneGeometry(58, 21), new THREE.MeshLambertMaterial({ map: kt })); a.rotation.x = -Math.PI / 2; a.position.set(0, .02, 5.6); a.receiveShadow = true; scene.add(a);
  const s = PM(new THREE.BoxGeometry(260, .06, 7.4), lam('#454a62')); s.position.set(0, -.02, -8.7); s.receiveShadow = true; scene.add(s); const b = PM(new THREE.BoxGeometry(260, .1, 9), lam('#6b7090')); b.position.set(0, -.02, -17); b.receiveShadow = true; scene.add(b);
  for (let i = -14; i < 14; i++) { const l = PM(new THREE.BoxGeometry(2.2, .02, .16), lam('#eef2ff')); l.position.set(i * 5, .025, -8.7); scene.add(l); }
  for (const z of [-5.0, -12.45]) { const k = PM(new THREE.BoxGeometry(260, .16, .28), lam('#aab0c8')); k.position.set(0, .02, z); k.receiveShadow = true; scene.add(k); } }
// ---------- Altenheim
const GL0 = licht('#26304f'), GL1 = licht('#ffd98c', .95), GL2 = licht('#ffc46a', .9), FEN = [], FX = 2.9, FY = [6.6, 9.7, 12.8]; const haus = new THREE.Group(); scene.add(haus);
{ const B = new FIG.Bau(); B.add('matt', RB(40, 12.6, 12, .1), '#e0a987', { p: V(0, 10, FZ + 6) }).add('matt', RB(40.2, 3.8, 12.2, .05), '#a8605a', { p: V(0, 1.8, FZ + 6) }).add('matt', RB(41, .5, 13, .1), '#f4ead8', { p: V(0, 16.4, FZ + 6) }).add('matt', RB(41.2, .45, 13.2, .2), '#eef4ff', { p: V(0, 16.85, FZ + 6) }); for (const y of [3.75, 5.2, 8.3, 11.4, 14.5]) B.add('matt', RB(40.4, .14, .2, .03), '#f4ead8', { p: V(0, y - .02, FZ - .05) });
  for (let r = 0; r < 3; r++) for (let c = -6; c <= 6; c++) { const x = c * FX, y = FY[r]; for (const s of [1, -1]) { B.add('matt', RB(.14, 2.1, .2, .03), '#fff6e6', { p: V(x + s * .92, y, FZ - .08) }); B.add('matt', RB(1.98, .14, s > 0 ? .2 : .55, .03), s > 0 ? '#fff6e6' : '#f4ead8', { p: V(x, y + s * 1.0, FZ - (s > 0 ? .08 : .22)) }); } if (Math.abs(c) <= 2) FEN.push({ x, y, r, c }); }
  B.add('lack', RB(7.6, .34, 4.7, .08), '#c8302a', { p: V(0, 3.42, 9.7) }).add('matt', RB(7.7, .12, 4.8, .05), '#eef4ff', { p: V(0, 3.62, 9.7) }); for (const s of [1, -1]) B.add('lack', CY(.13, .16, 3.4, 18), '#fff6e6', { p: V(s * 3.4, 1.7, 7.75) });
  for (const x of [-15, -10.5, -6.2, 6.2, 10.5, 15]) { B.add('matt', RB(3.0, 2.3, .16, .04), '#fff6e6', { p: V(x, 1.95, FZ - .12) }); B.add('matt', RB(3.6, .9, 1.1, .3), '#2f6a4a', { p: V(x, .45, FZ - 1.0) }); for (let k = 0; k < 6; k++) B.add('matt', FIG.kugel(12), '#f2f7ff', { p: V(x - 1.4 + k * .56, .92, FZ - 1.0 + .16 * (k % 2)), s: [.42, .16, .46] }); } B.fertig(haus);
  for (const x of [-15, -10.5, -6.2, 6.2, 10.5, 15]) for (const s of [1, -1]) { const f = PM(new THREE.PlaneGeometry(1.3, 2.0), licht('#ffd98c', .92)); f.rotation.y = Math.PI; f.position.set(x + s * .7, 1.95, FZ - .215); haus.add(f); }
  const t = PM(new THREE.PlaneGeometry(3.2, 3.1), licht('#fff0c4', .95)); t.rotation.y = Math.PI; t.position.set(0, 1.56, FZ - .13); haus.add(t); const TB = new FIG.Bau(); for (const x of [-1.65, 0, 1.65]) TB.add('metall', RB(.12, 3.2, .12, .02), '#8b93a8', { p: V(x, 1.6, FZ - .2) }); TB.add('metall', RB(3.4, .14, .14, .02), '#8b93a8', { p: V(0, 3.18, FZ - .2) }); TB.fertig(haus);
  const s = tafel(schild('HAUS ABENDROT', 1500, 280, 185, '#1f5fc4', '#ffffff', '#ffd33d'), 7.0, 1.3); s.rotation.y = Math.PI; s.position.set(0, 3.62, 7.22); haus.add(s); }
// Uhr über dem Eingang: 18 Uhr
{ const u = PM(new THREE.CircleGeometry(.62, 48), new THREE.MeshBasicMaterial({ map: canvasTex(512, 512, g => { g.fillStyle = '#fffdf3'; g.beginPath(); g.arc(256, 256, 256, 0, 7); g.fill(); g.strokeStyle = '#1b2440'; g.lineWidth = 34; g.beginPath(); g.arc(256, 256, 236, 0, 7); g.stroke(); g.lineCap = 'round'; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.lineWidth = i % 3 ? 10 : 20; g.beginPath(); g.moveTo(256 + 186 * Math.sin(a), 256 - 186 * Math.cos(a)); g.lineTo(256 + 206 * Math.sin(a), 256 - 206 * Math.cos(a)); g.stroke(); } g.lineWidth = 26; g.beginPath(); g.moveTo(256, 256); g.lineTo(256, 370); g.stroke(); g.lineWidth = 17; g.beginPath(); g.moveTo(256, 256); g.lineTo(256, 88); g.stroke(); g.fillStyle = '#e2312a'; g.beginPath(); g.arc(256, 256, 24, 0, 7); g.fill(); }) })); u.rotation.y = Math.PI; u.position.set(0, 4.72, FZ - .2); haus.add(u); }
// Fenster: 15 zum Aufklappen, mit Bewohnern, der Rest geht einfach an
const fluegel = (() => { const B = new FIG.Bau(); for (const y of [-.9, 0, .9]) B.add('matt', RB(.84, .09, .07, .02), '#fff6e6', { p: V(.42, y, 0) }); for (const x of [.04, .8]) B.add('matt', RB(.09, 1.88, .07, .02), '#fff6e6', { p: V(x, 0, 0) }); const g = B.fertig(), gl = PM(new THREE.PlaneGeometry(.76, 1.8), new THREE.MeshStandardMaterial({ color: '#9fc4ff', transparent: true, opacity: .32, roughness: .1, side: THREE.DoubleSide })); gl.position.x = .42; g.add(gl); return g; })();
FEN.forEach((f, i) => { f.t = .05 + .9 * hash(i, 4); const g = PM(new THREE.PlaneGeometry(1.75, 1.9), licht('#26304f')); g.rotation.y = Math.PI; g.position.set(f.x, f.y, FZ - .02); haus.add(g); f.glas = g; f.L = fluegel.clone(); f.R = fluegel.clone(); f.L.position.set(f.x - .86, f.y, FZ - .14); f.R.position.set(f.x + .86, f.y, FZ - .14); f.R.scale.x = -1; haus.add(f.L, f.R);
  const p = FIG.person({ i: 60 + i, q: .6, haar: ['#eef0f5', '#cfd3dc', '#b9bec9'][i % 3], muetze: i % 3 === 0 ? PAL[i % 8] : false, schal: false, glatt: true, jacke: ['#8fb4e8', '#f2a7bf', '#f4d36b', '#9bd6b4', '#c9a7ea'][i % 5], mund: { hoch: i % 2 ? .02 : .12, w: .26, h: .3 } }); p.userData.leg.forEach(l => l.visible = false); p.position.set(f.x, f.y - 1.0 - .72, FZ + .05); p.rotation.y = Math.PI / 2; haus.add(p); f.p = p; });
const restAn = [], restAus = []; { const g = new THREE.PlaneGeometry(1.75, 1.9), l = []; for (let r = 0; r < 3; r++) for (let c = -6; c <= 6; c++) if (Math.abs(c) > 2) l.push([c * FX, FY[r]]); for (const [an, li] of [[1, restAn], [0, restAus]]) l.forEach(([x, y], i) => { const m = PM(g, an ? (i % 2 ? GL1 : GL2) : GL0); m.rotation.y = Math.PI; m.position.set(x, y, FZ - .02); haus.add(m); li.push(m); }); }
// Laternen und Licht vor dem Haus
for (const x of [-7.4, 7.4]) { const p = mesh(CY(.07, .11, 4.6, 10), '#2c3350'); p.position.set(x, 2.3, 1.5); const k = PM(new THREE.SphereGeometry(.32, 16, 12), licht('#fff0c8')), h = halo('#ffd9a0', 5, .5); k.position.set(x, 4.75, 1.5); h.position.copy(k.position); scene.add(p, k, h); }
const eingL = new THREE.PointLight('#ffd9a0', 26, 24, 1.4); eingL.position.set(0, 3.0, 6.2); scene.add(eingL); const blitzL = new THREE.PointLight('#ffb0f0', 0, 70, 1.1); blitzL.position.set(0, 19, 2); scene.add(blitzL);
// ---------- Stadt: dunkle Häuser, die Fenster gehen ringweise an
const ringe = [], HAEUS = []; { const m = new THREE.Matrix4(), q = new THREE.Quaternion(), R = 9;
  for (let i = -15; i <= 15; i++) for (let j = -9; j <= 17; j++) { const x = i * 15 + (rnd() - .5) * 4, z = j * 15 + (rnd() - .5) * 4; if (Math.abs(x) < 42 && z > -36 && z < 44) continue; if (i % 4 === 2 || j % 5 === 3) continue; const d = Math.hypot(x, z - 10), hoch = d > 110 && rnd() > .72; HAEUS.push([x, z, 9 + rnd() * 3.5, hoch ? 22 + rnd() * 22 : 7 + rnd() * 9, d]); }
  const hg = new THREE.BoxGeometry(1, 1, 1); hg.translate(0, .5, 0); const im = new THREE.InstancedMesh(hg, lam('#fff'), HAEUS.length), HF = ['#39406b', '#423c66', '#2f4a6b', '#4a3d5e', '#36466a']; HAEUS.forEach(([x, z, b, h], i) => { m.compose(V(x, 0, z), q, V(b, h, b)); im.setMatrixAt(i, m); im.setColorAt(i, new THREE.Color(HF[i % 5])); }); scene.add(im);
  const rg = new THREE.ConeGeometry(.74, 1, 4); rg.rotateY(Math.PI / 4); rg.translate(0, .5, 0); const fl = HAEUS.filter(h => h[3] < 18), rm = new THREE.InstancedMesh(rg, lam('#fff'), fl.length); fl.forEach(([x, z, b, h], i) => { m.compose(V(x, h, z), q, V(b * 1.04, 3.6, b * 1.04)); rm.setMatrixAt(i, m); rm.setColorAt(i, new THREE.Color(['#5b3344', '#46304f', '#3a3350'][i % 3])); }); scene.add(rm);
  const fen = an => canvasTex(256, 256, g => { g.clearRect(0, 0, 256, 256); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { if (!an && (x * 7 + y * 5) % 11 !== 3) continue; g.fillStyle = an ? ['#ffdf7a', '#ffc64a', '#fff2b8', '#ffb347'][(x * 3 + y * 5) % 4] : '#e0a040'; g.fillRect(14 + x * 62, 12 + y * 62, 42, 40); } });
  const mk = (l, t) => { const o = new THREE.InstancedMesh(hg, new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: .3, fog: !1 }), l.length); l.forEach(([x, z, b, h], i) => { m.compose(V(x, .02, z), q, V(b + .5, h - .1, b + .5)); o.setMatrixAt(i, m); }); scene.add(o); return o; };
  const dun = mk(HAEUS, fen(0)); dun.name = 'dun'; const hell = fen(1); for (let r = 0; r < R; r++) { const l = HAEUS.filter(h => Math.min(R - 1, Math.floor((h[4] - 40) / 22)) === r); if (l.length) ringe.push({ o: mk(l, hell), r }); }
  // Leuchtstraßen zwischen den Häusern
  const N = 900, pk = new THREE.InstancedMesh(new THREE.SphereGeometry(.42, 6, 5), licht('#ffffff'), N), Lp = []; for (let i = 0; i < N; i++) { const a = rnd() * 6.283, d = 48 + rnd() * 190, x = i % 2 ? Math.round((d * Math.cos(a)) / 60) * 60 + 30 : d * Math.cos(a), z = i % 2 ? d * Math.sin(a) + 30 : Math.round((d * Math.sin(a)) / 75) * 75 + 45; m.makeTranslation(x, 5.5, z); pk.setMatrixAt(i, m); pk.setColorAt(i, new THREE.Color(['#ffd76a', '#ff7a5a', '#7ad0ff', '#ffe9b0', '#8affa0'][i % 5])); } pk.visible = false; scene.add(pk); ringe.licht = pk; ringe.dun = dun; }
// Sterne und Mond
{ const n = 500, s = new THREE.InstancedMesh(new THREE.SphereGeometry(1.4, 5, 4), licht('#dfe6ff'), n), m = new THREE.Matrix4(); for (let i = 0; i < n; i++) { const a = rnd() * 6.283, e = .1 + rnd() * 1.3; m.makeTranslation(1300 * Math.cos(a) * Math.cos(e), 1300 * Math.sin(e), 1300 * Math.sin(a) * Math.cos(e)); s.setMatrixAt(i, m); } scene.add(s); const mo = PM(new THREE.SphereGeometry(42, 28, 20), licht('#fff3d0')); mo.position.set(-330, 520, 1050); scene.add(mo); const h = halo('#fff0c0', 260, .4); h.position.copy(mo.position); scene.add(h); scene.userData.sterne = s; }
// ---------- Figuren
const walk = FIG.ruedigerZuFuss(); scene.add(walk);
{ const R = new FIG.Bau(), pw = [[.72, .375, .02], [.86, .445, .06], [1.02, .465, .08], [1.18, .425, .04], [1.32, .335, 0], [1.42, .235, -.02]]; R.add('stoff', FIG.mantel(pw, { zs: 1.12, gap: .95, nh: 48, np: 60, farbe: h => (h > .3 && h < .42) || (h > .58 && h < .7) ? '#eef4f2' : '#d6f51e' }), null); const g = new THREE.Group(); R.fertig(g); g.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.side = THREE.DoubleSide; } }); walk.userData.oben.add(g); }   // Level 3: zweite Warnweste
const duCar = FIG.wagen({ farbe: '#e0261c', dach: -1.15, holz: false, traeger: false, kz: 'DU 2E', lehne: .4, kopfst: false }); scene.add(duCar);
{ const d = FIG.person({ i: 6, mimik: { zu: { hoch: .02, w: .2, h: .03 }, oh: { hoch: -.05, w: .22, h: .32 }, froh: { hoch: .14, w: .34, h: .2 } } }); d.scale.setScalar(.9); d.position.set(0, .04, -.35); d.userData.leg.forEach(l => l.visible = false); d.userData.arm.forEach(a => a.rotation.z = 1.25); duCar.add(d); duCar.userData.du = d; }
const ernaC = FIG.erna({ roll: false, beine: false, arme: false }); ernaC.scale.setScalar(.9); ernaC.position.set(0, .06, .36); duCar.add(ernaC);
const erna = FIG.erna({ roll: false }); scene.add(erna);
function feuerhelm() { const g = new THREE.Group(), B = new FIG.Bau(); B.add('lack', new THREE.SphereGeometry(.345, 32, 16, 0, 6.2832, 0, 1.62), '#e2231a', { s: [1.08, .96, 1] }).add('lack', FIG.schlauch(Array.from({ length: 20 }, (_, i) => V(.40 * Math.cos(i / 20 * 6.2832), -.02, .37 * Math.sin(i / 20 * 6.2832))), [.045], { zu: true, n: 9, m: 48, fl: [1.4, .5] }), '#ffd21f').add('lack', FIG.schlauch([V(.34, .14, 0), V(.2, .33, 0), V(-.05, .385, 0), V(-.28, .25, 0), V(-.38, .04, 0)], [.045], { n: 9, m: 24 }), '#ffd21f').add('glanz', CY(.1, .1, .03, 24), '#fff3c0', { p: V(.392, .125, 0), r: [0, 0, Math.PI / 2 - .35] }); B.fertig(g); return g; }
const eHelm = feuerhelm(), rHelm = feuerhelm(); erna.children.find(c => c.isGroup && Math.abs(c.position.y - 1.6) < 1e-6).add(eHelm); eHelm.position.set(-.02, .36, 0); walk.userData.oben.userData.kopf.add(rHelm); rHelm.position.set(-.03, .1, 0);
const astro = new THREE.Group(); { const k = PM(new THREE.SphereGeometry(.5, 36, 24), new THREE.MeshPhysicalMaterial({ color: '#cfe8ff', transparent: true, opacity: .36, roughness: .05, clearcoat: 1, depthWrite: false })), B = new FIG.Bau(); B.add('lack', FIG.schlauch(Array.from({ length: 20 }, (_, i) => V(.36 * Math.cos(i / 20 * 6.2832), -.35, .38 * Math.sin(i / 20 * 6.2832))), [.07], { zu: true, n: 10, m: 48 }), '#f4f7fb'); for (const s of [1, -1]) B.add('lack', CY(.13, .13, .1, 24), '#e2312a', { p: V(0, 0, s * .46), r: [Math.PI / 2, 0, 0] }); B.fertig(astro); astro.add(k); } walk.userData.oben.userData.kopf.add(astro);
const lampe = new THREE.Group(); { const B = new FIG.Bau(); B.add('matt', CY(.045, .045, .34, 18), '#20242c', { p: V(0, 0, 0) }).add('lack', CY(.085, .05, .13, 20), '#ffcf1f', { p: V(0, .22, 0) }); B.fertig(lampe); const l = PM(new THREE.SphereGeometry(.078, 14, 10), licht('#fffbe0')); l.position.y = .28; l.scale.y = .4; lampe.add(l); } erna.add(lampe); lampe.position.set(.6, 1.26, -.34);
// Senioren mit Rollator (Löschkette, Formation, Tanzgruppe)
const NS = 9, rolV = FIG.erna({}).userData.roll, tutuG = new THREE.CylinderGeometry(.26, .78, .2, 40, 1, true), tutuM = new THREE.MeshStandardMaterial({ color: '#ff8fc4', emissive: '#c2307a', emissiveIntensity: .25, side: THREE.DoubleSide, roughness: .7 }); { const p = tutuG.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) < 0) p.setY(i, p.getY(i) + .07 * Math.sin(Math.atan2(p.getZ(i), p.getX(i)) * 10)); tutuG.computeVertexNormals(); }
const sen = Array.from({ length: NS }, (_, i) => { const p = FIG.person({ i: 100 + i, q: .8, haar: ['#f1f2f6', '#cfd3dc', '#b9bec9'][i % 3], muetze: false, schal: i % 2 === 0, glatt: true, jacke: ['#7db4ff', '#ffd057', '#8fe0b0', '#c9a0ff', '#ff9a6b'][i % 5], mund: { hoch: .14, w: .36, h: .28 } }), r = rolV.clone(), t = PM(tutuG, tutuM), t2 = t.clone(); r.visible = true; p.add(r); t.position.y = .92; t2.position.y = 1.0; t2.scale.set(.82, 1, .82); p.add(t, t2); scene.add(p); return { p, r, t: [t, t2] }; });
const LK = 12, led = new THREE.InstancedMesh(new THREE.SphereGeometry(.05, 8, 6), new THREE.MeshBasicMaterial({ color: '#fff', fog: false, toneMapped: false }), NS * LK); led.frustumCulled = false; scene.add(led); const LEDP = Array.from({ length: LK }, (_, k) => k < 8 ? V(lerp(.52, .93, (k % 4) / 3), lerp(1.1, .3, (k % 4) / 3), (k < 4 ? 1 : -1) * .4) : V(1.0, .62, -.26 + (k - 8) * .173));
// Publikum
const publ = Array.from({ length: 22 }, (_, i) => { const p = FIG.person({ i: 20 + i, kind: i % 5 === 2, q: .6, mund: { hoch: .13, w: .36, h: .28 } }), r = i % 2; p.position.set(-9.4 + i * .88, r ? .0 : 0, -14.2 - r * 1.3); p.rotation.y = -Math.PI / 2 + (hash(i) - .5) * .3; if (r) p.position.y = .3; scene.add(p); return p; });
// ---------- Einkaufswagen voll Raketen
function ekw() { const g = new THREE.Group(), B = new FIG.Bau(), S = '#dfe6ee', st = (a, b, r = .011) => B.add('metall', FIG.schlauch([a, b], [r], { n: 5, m: 2 }), S), U = [[-.42, .5, .2], [.42, .5, .15], [-.5, .98, .29], [.46, .9, .24]];
  const P = (u, v, s) => V(lerp(lerp(-.42, .42, u), lerp(-.5, .46, u), v), lerp(lerp(.5, .5, u), lerp(.98, .9, u), v), s * lerp(lerp(.2, .15, u), lerp(.29, .24, u), v));
  for (const s of [1, -1]) { for (let i = 0; i <= 8; i++) st(P(i / 8, 0, s), P(i / 8, 1, s)); for (let j = 0; j <= 4; j++) st(P(0, j / 4, s), P(1, j / 4, s), j === 4 ? .02 : .011); } for (let i = 0; i <= 8; i++) st(P(i / 8, 0, 1), P(i / 8, 0, -1)); for (const u of [0, 1]) for (let i = 0; i <= 4; i++) { st(P(u, 0, i / 2 - 1), P(u, 1, i / 2 - 1)); st(P(u, i / 4, 1), P(u, i / 4, -1)); }
  for (const s of [1, -1]) { st(V(-.42, .5, s * .2), V(-.46, .12, s * .24), .018); st(V(-.46, .14, s * .24), V(.5, .14, s * .18), .018); st(V(.5, .14, s * .18), V(.3, .5, s * .16), .018); for (const x of [-.44, .46]) B.add('matt', CY(.065, .065, .04, 14), '#22252b', { p: V(x, .065, s * .2), r: [Math.PI / 2, 0, 0] }); } B.add('lack', CY(.028, .028, .62, 10), '#d8261f', { p: V(-.58, 1.0, 0), r: [Math.PI / 2, 0, 0] }); for (const s of [1, -1]) st(V(-.5, .98, s * .29), V(-.58, 1.0, s * .29), .018); return B.fertig(g); }
const wagenR = ekw(); wagenR.scale.setScalar(1.25); scene.add(wagenR); const RKF = ['#e2312a', '#2f6fd6', '#ffcf1f', '#3aa35b', '#c74f8a', '#7d5bd0'];
const rakete = (B, m, c, hell = 1) => { const d = x => '#' + new THREE.Color(x).multiplyScalar(hell).getHexString(); B.add('lack', CY(.062, .062, .4, 16), v => Math.floor((v.y + .3) * 12) % 2 ? d(c) : d('#fff6e0'), { m: m.clone().multiply(new THREE.Matrix4().makeTranslation(0, .55, 0)) }).add('lack', new THREE.ConeGeometry(.085, .17, 16), d(c), { m: m.clone().multiply(new THREE.Matrix4().makeTranslation(0, .83, 0)) }).add('matt', CY(.013, .013, .85, 6), d('#c99a5a'), { m: m.clone().multiply(new THREE.Matrix4().makeTranslation(.055, .12, 0)) }); };
const rakG = new THREE.Group(), rakN = new THREE.Group(); { const A = new FIG.Bau(), N = new FIG.Bau(); for (let i = 0; i < 26; i++) { const x = -.42 + .84 * hash(i, 1), z = (hash(i, 2) - .5) * .42, m = new THREE.Matrix4(); m.compose(V(x, .62 + .12 * hash(i, 3), z), new THREE.Quaternion().setFromEuler(new THREE.Euler(z * .8, 0, -x * .5)), V(1, 1, 1)); rakete(A, m, RKF[i % 6]); const a = 6.283 * i / 26, o = .9 + .5 * hash(i, 5); m.compose(V(x * .9 + .1 * Math.cos(a), .72 + .06 * hash(i, 3), z + .1 * Math.sin(a)), new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.sin(a) * o, 0, -Math.cos(a) * o)), V(1, 1, 1)); rakete(N, m, RKF[i % 6], .62); } A.fertig(rakG); N.fertig(rakN); wagenR.add(rakG, rakN); }
const rak1 = new THREE.Group(); { const B = new FIG.Bau(); rakete(B, new THREE.Matrix4().makeScale(1.7, 1.7, 1.7), '#e2312a'); B.fertig(rak1); } scene.add(rak1); const flasche = PM(CY(.09, .11, .5, 18), new THREE.MeshStandardMaterial({ color: '#2f8f5a', roughness: .2 })); flasche.position.set(-1.35, .25, .55); scene.add(flasche);
const schweif = Array.from({ length: 26 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, color: '#ffd08a', transparent: true, depthWrite: false, fog: false })); scene.add(s); return s; });
const FB = 3, FP = 130, feu = new THREE.InstancedMesh(new THREE.SphereGeometry(.2, 6, 5), new THREE.MeshBasicMaterial({ color: '#fff', fog: false, toneMapped: false }), FB * FP); feu.frustumCulled = false; for (let i = 0; i < FB * FP; i++) feu.setColorAt(i, LC[(Math.floor(i / FP) * 2 + (i % 7 === 0 ? 1 : 0)) % 5]); scene.add(feu);
// ---------- Nachttisch mit Gebissen
const nacht = new THREE.Group(), GLAS = []; scene.add(nacht); nacht.position.set(GEB, 3, 0); { const B = new FIG.Bau(); B.add('matt', RB(12, 8, .3, .02), '#5a5f9e', { p: V(0, 3, 3.2) }); for (let i = 0; i < 12; i++) B.add('matt', RB(.42, 8, .05, .02), '#666cb0', { p: V(-5.2 + i * .95, 3, 3.03) }); B.add('matt', RB(5.4, .22, 2.6, .08), '#a8642f', { p: V(0, -.12, .6) }).add('matt', RB(5.0, 2.4, 2.3, .06), '#8a4d22', { p: V(0, -1.4, .7) }).add('matt', CY(1.75, 1.75, .02, 48), '#fbf4e8', { p: V(0, 0, .45), s: [1.3, 1, .68] }); for (let k = 0; k < 30; k++) B.add('matt', CY(.13, .13, .016, 14), '#ffffff', { p: V(2.27 * Math.cos(k / 30 * 6.283), 0, .45 + 1.19 * Math.sin(k / 30 * 6.283)) });
  B.add('matt', CY(.1, .34, .5, 24), '#e8b04a', { p: V(1.75, .25, 1.5) }).add('matt', RB(1.5, 1.15, .1, .03), '#c99a4a', { p: V(-1.2, 3.35, 2.98) }).fertig(nacht); const sh = PM(new THREE.CylinderGeometry(.34, .72, .8, 32, 1, true), new THREE.MeshBasicMaterial({ color: '#ffdf9a', side: THREE.DoubleSide, toneMapped: false })); sh.position.set(1.75, .95, 1.5); const h = halo('#ffc86a', 4.4, .5); h.position.set(1.75, 1.0, 1.35); nacht.add(sh, h); const L = new THREE.PointLight('#ffd9a0', 20, 12, 1.4); L.position.set(1.2, 2.2, -1.2); nacht.add(L);
  const bi = tafel(canvasTex(400, 300, g => { g.fillStyle = '#9fd0ff'; g.fillRect(0, 0, 400, 300); g.fillStyle = '#6fb46a'; g.fillRect(0, 190, 400, 110); g.fillStyle = '#ffd33d'; g.beginPath(); g.arc(310, 70, 34, 0, 7); g.fill(); g.fillStyle = '#e2312a'; g.fillRect(90, 130, 110, 90); g.fillStyle = '#7a3b2a'; g.beginPath(); g.moveTo(75, 130); g.lineTo(145, 70); g.lineTo(215, 130); g.fill(); }), 1.3, .97); bi.rotation.y = Math.PI; bi.position.set(-1.2, 3.35, 2.9); nacht.add(bi);
  const kiefer = s => { const B = new FIG.Bau(), P = Array.from({ length: 15 }, (_, i) => { const a = -1.5 + i * 3 / 14; return V(.3 * Math.sin(a), 0, -.36 * Math.cos(a) + .1); }); B.add('glanz', FIG.schlauch(P, [.05, .085, .09, .085, .05], { n: 12, m: 40 }), '#f0708a').add('glanz', FIG.schlauch([V(-.24, s * .02, .08), V(0, s * .05, -.02), V(.24, s * .02, .08)], [.05, .09, .05], { n: 10, m: 14, fl: [1, .4] }), '#e8627c'); for (let i = 0; i < 12; i++) { const a = -1.32 + i * 2.64 / 11, br = i > 3 && i < 8 ? .098 : .088; B.add('glanz', RB(br, .15, .065, .024), '#fffef6', { p: V(.315 * Math.sin(a), -s * .09, -.378 * Math.cos(a) + .1), r: [0, -a, 0] }); } return B.fertig(); };
  const o = kiefer(1), u = kiefer(-1); [[-1.35, .1], [-.45, -.32], [.52, -.28], [1.4, .12]].forEach(([x, z], i) => { const g = new THREE.Group(), gl = PM(new THREE.CylinderGeometry(.46, .4, 1.0, 36, 1, true), new THREE.MeshPhysicalMaterial({ color: '#dff2ff', transparent: true, opacity: .3, roughness: .05, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false })), wa = PM(CY(.43, .39, .68, 32), new THREE.MeshPhysicalMaterial({ color: ['#6fd0ff', '#7fe8d8', '#8fc0ff', '#a0e0ff'][i], transparent: true, opacity: .42, roughness: .08, depthWrite: false })), ri = PM(FIG.schlauch(Array.from({ length: 20 }, (_, k) => V(.46 * Math.cos(k / 20 * 6.2832), 1.0, .46 * Math.sin(k / 20 * 6.2832))), [.022], { zu: true, n: 7, m: 44 }), new THREE.MeshStandardMaterial({ color: '#f4fbff', roughness: .1 })); gl.position.y = .5; wa.position.y = .36; gl.renderOrder = 3; g.add(gl, wa, ri); g.position.set(x, 0, z); nacht.add(g); const G = new THREE.Group(), O = o.clone(), U = u.clone(); G.add(O, U); G.position.set(x, .4, z); nacht.add(G); GLAS.push({ g, G, O, U, x, z, i }); }); }
// ---------- Wasserbomben, Spritzer, Tropfen, Eimer
const WN = 24, WS2 = 13, bomb = new THREE.InstancedMesh(FIG.kugel(14), new THREE.MeshStandardMaterial({ color: '#fff', roughness: .18, emissive: '#223355', emissiveIntensity: .35 }), WN + 1); bomb.frustumCulled = false; for (let j = 0; j <= WN; j++) bomb.setColorAt(j, LC[j % 5]); scene.add(bomb);
const wMat = new THREE.MeshPhysicalMaterial({ color: '#58bdf5', emissive: '#1f7fd0', emissiveIntensity: .45, roughness: .04, clearcoat: 1, transparent: true, opacity: .74 }), TRN = (WN + 1) * WS2 + 40, tropf = new THREE.InstancedMesh(FIG.kugel(8), wMat, TRN); tropf.frustumCulled = false; scene.add(tropf);
const pfuetze = PM(new THREE.CircleGeometry(1, 48), new THREE.MeshStandardMaterial({ color: '#4a86c8', roughness: .05, metalness: .3, transparent: true, opacity: .6 })); pfuetze.rotation.x = -Math.PI / 2; pfuetze.position.set(.1, .035, 0); pfuetze.receiveShadow = true; scene.add(pfuetze);
const eimer = Array.from({ length: 8 }, () => { const g = new THREE.Group(), B = new FIG.Bau(); B.add('lack', CY(.19, .14, .32, 22), '#e2312a').add('metall', FIG.schlauch([V(-.18, .15, 0), V(-.1, .34, 0), V(.1, .34, 0), V(.18, .15, 0)], [.012], { n: 6, m: 16 }), '#dfe6ee').add('glanz', CY(.175, .175, .02, 22), '#8fdcff', { p: V(0, .16, 0) }); B.fertig(g); scene.add(g); return g; });
// ---------- Regenschirm
const schirm = new THREE.Group(), kuppel = new THREE.Group(); { const t = canvasTex(512, 16, g => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#ffd21f' : '#2f6fd6'; g.fillRect(i * 64, 0, 64, 16); } }), k = PM(new THREE.SphereGeometry(1.5, 48, 12, 0, 6.2832, 0, 1.02), new THREE.MeshStandardMaterial({ map: t, side: THREE.DoubleSide, roughness: .4 })); k.scale.y = .8; k.position.y = -1.18; k.castShadow = true; kuppel.add(k); const B = new FIG.Bau(); B.add('metall', CY(.02, .02, 1.5, 8), '#dfe6ee', { p: V(0, .6, 0) }).add('matt', CY(.035, .035, .22, 10), '#7a4a26', { p: V(0, -.05, 0) }); B.fertig(schirm); kuppel.position.y = 1.34; schirm.add(kuppel); } walk.userData.halte(0, schirm, .04);
// ---------- PROSIT am Himmel, Taschenlampen-Strahl, Scheinwerfer
const PRO = []; { const Z = { P: [[[0, 0], [0, 1.4], [.55, 1.4], [.8, 1.25], [.8, .85], [.55, .68], [0, .68]]], R: [[[0, 0], [0, 1.4], [.55, 1.4], [.8, 1.25], [.8, .85], [.55, .68], [0, .68]], [[.38, .68], [.82, 0]]], O: [[[.42, 1.4], [.12, 1.24], [0, .9], [0, .5], [.12, .16], [.42, 0], [.72, .16], [.84, .5], [.84, .9], [.72, 1.24], [.42, 1.4]]], S: [[[.8, 1.18], [.62, 1.38], [.2, 1.38], [0, 1.18], [.02, .92], [.24, .76], [.58, .66], [.8, .48], [.8, .2], [.6, .01], [.2, .01], [0, .22]]], I: [[[0, 1.4], [0, 0]]], T: [[[0, 1.4], [.84, 1.4]], [[.42, 1.4], [.42, 0]]] }; let x = 0; for (const b of 'PROSIT') { for (const s of Z[b]) for (let i = 1; i < s.length; i++) { const [a, c] = [s[i - 1], s[i]], n = Math.ceil(Math.hypot(c[0] - a[0], c[1] - a[1]) / .05); for (let k = i === 1 ? 0 : 1; k <= n; k++) PRO.push(V(-(x + lerp(a[0], c[0], k / n) - 2.95) * 3.3, 29.5 + 3.3 * lerp(a[1], c[1], k / n), 27)); } x += b === 'I' ? .36 : 1.18; } }
const proM = new THREE.InstancedMesh(new THREE.SphereGeometry(.24, 8, 6), new THREE.MeshBasicMaterial({ color: '#fff', fog: false, toneMapped: false }), PRO.length); proM.frustumCulled = false; scene.add(proM); const spitze = halo('#fff3b0', 5, .9), proH = halo('#ffc93a', 24, .32); proH.position.set(0, 32, 27.5); proH.scale.set(32, 13, 1); scene.add(spitze, proH);
const kegel = (c, o, r0 = .1, r1 = 1) => { const g = new THREE.CylinderGeometry(r1, r0, 1, 24, 1, true); g.translate(0, .5, 0); const m = PM(g, new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false })); m.frustumCulled = false; scene.add(m); return m; }; const strahl = kegel('#fff2b0', .17, .1, 1); const schein = ['#4ad0ff', '#ff7ae0', '#ffd33d', '#6dff7a'].map((c, i) => { const m = kegel(c, .13, .05, 1); m.position.set([-11, 11, -6.8, 6.8][i], .2, [9, 9, 4.5, 4.5][i]); m.scale.set(3.2, 46, 3.2); return m; });
const KN = 260, konf = new THREE.InstancedMesh(new THREE.PlaneGeometry(.16, .1), new THREE.MeshBasicMaterial({ color: '#fff', side: THREE.DoubleSide, toneMapped: false }), KN); konf.frustumCulled = false; for (let i = 0; i < KN; i++) konf.setColorAt(i, LC[i % 5]); scene.add(konf);
// ---------- Planschbecken mit Enten, Post vom Ordnungsamt
const pool = new THREE.Group(), enten = []; scene.add(pool); { const B = new FIG.Bau(), ring = (y, r, c, d) => B.add('lack', FIG.schlauch(Array.from({ length: 28 }, (_, i) => V(r * Math.cos(i / 28 * 6.2832), y, r * Math.sin(i / 28 * 6.2832))), [d], { zu: true, n: 14, m: 84 }), c); ring(.15, 1.42, '#2f8fe0', .16); ring(.38, 1.43, '#ffd21f', .15); ring(.6, 1.42, '#ff5a7a', .15); B.fertig(pool); const w = PM(CY(1.36, 1.36, .5, 48), new THREE.MeshPhysicalMaterial({ color: '#58c8f4', transparent: true, opacity: .82, roughness: .06, clearcoat: 1, emissive: '#1a78b0', emissiveIntensity: .3 })); w.position.y = .29; w.receiveShadow = true; pool.add(w); pool.userData.w = w;
  const E = new FIG.Bau(); E.add('glanz', FIG.kugel(22), '#ffd21f', { p: V(0, .1, 0), s: [.2, .14, .15] }).add('glanz', FIG.kugel(20), '#ffd21f', { p: V(.12, .29, 0), s: .115 }).add('glanz', FIG.kugel(12), '#ff8a1f', { p: V(.24, .275, 0), s: [.07, .025, .055] }).add('glanz', FIG.kugel(12), '#ffd21f', { p: V(-.19, .17, 0), s: [.08, .06, .05] }); for (const s of [1, -1]) E.add('matt', FIG.kugel(8), '#14161a', { p: V(.2, .33, s * .055), s: .02 }); const e = E.fertig(); for (let i = 0; i < 5; i++) { const g = i ? e.clone() : e; pool.add(g); enten.push(g); } }
const saeuleW = PM(new THREE.CylinderGeometry(1.0, 1.3, 1, 28, 8, true), new THREE.MeshPhysicalMaterial({ color: '#8fdcff', transparent: true, opacity: .75, roughness: .1, emissive: '#2a8ad0', emissiveIntensity: .4, side: THREE.DoubleSide })); saeuleW.geometry.translate(0, .5, 0); scene.add(saeuleW);
const brief = tafel(canvasTex(900, 1040, (g, w, h) => { g.fillStyle = '#fffdf6'; g.fillRect(0, 0, w, h); g.fillStyle = '#1b4fa0'; g.fillRect(0, 50, w, 170); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.font = `900 102px ${FF}`; g.fillText('ORDNUNGSAMT', w / 2, 140, 840); g.fillStyle = '#1a1a1a'; g.font = `800 58px ${FF}`; g.fillText('Betreff: Ihre Böllerei', w / 2, 320, 820); g.font = `800 50px ${FF}`; g.fillText('§ 23 Abs. 1 der 1. SprengV', w / 2, 415, 820); g.font = `900 230px ${FF}`; g.fillStyle = '#e8312a'; g.fillText('??? €', w / 2, 620, 820); g.fillStyle = 'rgba(80,160,230,.35)'; for (const [x, y, r] of [[120, 900, 60], [780, 420, 44], [700, 930, 80], [90, 430, 34]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } }), .95, 1.1); scene.add(brief);

// ---------- Bewegung (w = Weltzeit)
const plopp = (w, t0, d = .34) => { const k = clamp((w - t0) / d, 0, 1); return w < t0 ? 0 : k < 1 ? ease(k) + .22 * Math.sin(k * Math.PI) * k : 1; };
const mod = (a, b) => ((a % b) + b) % b, KAM = V(0, -99, 0), WR = Math.PI / 2 - .12, N4 = new THREE.Matrix4(), NQ = new THREE.Quaternion(), NE = new THREE.Euler();
// Senior i: Löschkette → aus der Tür rollen → Kreis um Rüdiger → Tanzreihe hinten
function senOrt(i, w) {
  if (w < T.sch) return { x: -3.2 - i * 1.12, z: 1.25, ry: Math.PI / 2, m: 'kette', an: w > T.ket - .05 };
  if (w < T.form) { const g = (w - T.rol) * 2.3, r = Math.floor(i / 3), c = i % 3 - 1; return { x: c * 1.75, z: 11.4 - g + r * 1.9 + (c ? .5 : 0), ry: Math.PI / 2 + .06 * Math.sin(w * 7 + i), m: 'roll', an: w > T.rol - .1 }; }
  if (w < T.rak) { const a = i / NS * 6.2832 + (w - T.form) * .85, R = 3.25 + .35 * Math.sin((w - T.form) * 2.1), dr = w > T.das ? (w - T.das) * 3.2 : w > T.gut + 1 ? .5 * Math.sin(w * 3 + i * 1.4) : 0; return { x: R * Math.cos(a), z: R * Math.sin(a), ry: -a - Math.PI / 2 + dr, m: 'kreis', an: 1 }; }
  return { x: (i - 4) * 1.65 + .5 * Math.sin(w * 1.6), z: 4.6 + .5 * Math.sin(w * 2.4 + i * .8), ry: Math.PI / 2 + .55 * Math.sin(w * 2.6 + (i % 2) * 3.14), m: 'kreis', an: 1 };
}
const splash = [], WT = V(0, 0, 0);
function updateWelt(w, opt = {}) {
  const P = opt.p ?? w, u = walk.userData, imPool = w >= T.sit - .02, wasser = w > T.was0;
  // Du mit Oma Erna
  { const t = clamp((w - T.du + .5) / 2.0, 0, 1); duCar.position.set(-4.9 - 13 * (1 - t) ** 2, 0, -7.0); duCar.rotation.set(0, 0, 0); duCar.userData.rad.forEach(r => r.rotation.z = -(duCar.position.x / .39) % 6.283); const d = duCar.userData.du, oh = w > T.und1; d.userData.kopf.rotation.set(0, oh ? .1 : -.25 * Math.sin(w * 3), .04 * Math.sin(w * 3)); d.userData.gesicht({ mund: oh ? 'oh' : 'froh', hoch: oh ? 1 : .3, lid: 0 }); d.userData.arm.forEach(a => a.rotation.set(0, 0, 1.25)); ernaC.visible = w < T.oma; ernaC.userData.mimik({ mund: .55, braue: .5, lid: .9, blick: [.3, 0], kopf: [.03 * Math.sin(w * 5), .45 + .2 * Math.sin(w * 2), .04 * Math.sin(w * 4)] }); }
  // Fenster und Bewohner
  FEN.forEach((f, i) => { const t = T.fen + f.t * .8, k = plopp(w, t, .3), an = w > t - .05; f.glas.material = an ? (i % 2 ? GL1 : GL2) : GL0; f.L.rotation.y = 2.1 * k; f.R.rotation.y = -2.1 * k; f.p.visible = w > t + .06; const raus = ease((w - t - .06) / .3); f.p.position.z = FZ + .75 - .8 * raus; f.p.position.y = f.y - 1.72 + .05 * Math.abs(Math.sin(w * 7 + i)); const boes = w < T.oma; f.p.userData.arm.forEach((a, j) => a.rotation.set(0, 0, boes ? 1.5 + .5 * Math.sin(w * 13 + i * 2 + j) : (j + i) % 2 ? 2.5 + .35 * Math.sin(w * 9 + i) : 1.3 + .8 * Math.max(0, Math.sin(w * 5.7 + i * 2)))); f.p.userData.kopf.rotation.set(.08 * Math.sin(w * 4 + i), .2 * Math.sin(w * 1.7 + i), -.22); });
  { const an = w > T.fen + .6; restAn.forEach(m => m.visible = an); restAus.forEach(m => m.visible = !an); }
  // Stadt
  { ringe.forEach(({ o, r }) => o.visible = w > T.gan - .1 + r * .1); ringe.licht.visible = w > T.gan + .5; ringe.dun.visible = !ringe[ringe.length - 1].o.visible; }
  // Wagen, Raketen
  wagenR.position.set(1.95, 0, .25); wagenR.rotation.y = -Math.PI / 2 - .5; wagenR.visible = (w > T.und1 - .02 && w < T.sit) || w > T.q; if (w > T.sit) wagenR.position.set(3.3, 0, 1.2); const nass = w > T.wb + .2; rakG.visible = !nass; rakN.visible = nass;
  { const t = w - T.boe - .1, fl = clamp(t / 1.05, 0, 1), y = .55 + 21 * fl * fl; rak1.visible = w > T.mit + .5 && t < 1.05; flasche.visible = w > T.mit + .5 && w < T.fen; rak1.position.set(-1.35 + 1.2 * fl * fl, t > 0 ? y : .38 + .01 * Math.sin(w * 60) * (t > -.35 ? 1 : 0), .55 + 3 * fl * fl); schweif.forEach((s, i) => { const a = i / 26, f2 = clamp((t - a * .42) / 1.05, 0, 1); s.visible = t > a * .42 && t < 1.7; if (!s.visible) return; const al = Math.max(0, 1 - Math.max(0, t - 1.05) / .6); s.position.set(-1.35 + 1.2 * f2 * f2 + .1 * Math.sin(i * 9), .5 + 21 * f2 * f2 - .3, .55 + 3 * f2 * f2); s.scale.setScalar(.35 + 1.5 * a); s.material.opacity = .75 * (1 - a) * al; s.material.color.set(a < .25 ? '#fff0c0' : a < .5 ? '#ffb45a' : '#8d8aa0'); });
    if (w > T.nass - .1 && w < T.u2) schweif.forEach((s, i) => { const a = mod(w * .8 + i / 26, 1); s.visible = true; s.position.set(1.75 + .25 * Math.sin(i * 5 + w), 1.35 + 1.0 * a, .1 + .2 * Math.cos(i * 3)); s.scale.setScalar(.12 + .5 * a); s.material.opacity = .3 * (1 - a); s.material.color.set('#d5dcf0'); });
    const e = t - 1.05; feu.visible = e > 0 && e < 2.6; blitzL.intensity = e > 0 ? 330 * Math.exp(-e * 3.2) + (e > .3 ? 200 * Math.exp(-(e - .3) * 4) : 0) : 0; if (feu.visible) { for (let b = 0; b < FB; b++) { const a = clamp((e - b * .16) / 2.0, 0, 1), C0 = V([-.2, 3.6, -3.6][b], [21.6, 23.8, 24.6][b], 4 + b), R = [8.6, 5, 5.6][b] * (1 - (1 - a) ** 3); for (let i = 0; i < FP; i++) { const y = 1 - 2 * (i + .5) / FP, r = Math.sqrt(1 - y * y), f = i * 2.39996, s = a <= 0 ? 0 : 1.45 * (1 - a) ** .6; N4.makeScale(s, s, s); N4.setPosition(C0.x + R * r * Math.cos(f), C0.y + R * y - 3.5 * a * a, C0.z + R * r * Math.sin(f)); feu.setMatrixAt(b * FP + i, N4); } } feu.instanceMatrix.needsUpdate = true; } }
  // Gebisse
  nacht.visible = w > T.geb - .1 && w < T.fen + .1; if (nacht.visible) GLAS.forEach(({ g, G, O, U, x, z, i }) => { const h0 = T.hue - .3 + i * .13, raus = w > h0, t = mod((w - h0) * (1.15 + .08 * i), 1), hp = raus ? 4 * t * (1 - t) : 0, zit = .05 * (raus ? 0 : 1) * ease((w - T.geb) / .3); g.position.set(x + zit * Math.sin(w * 44 + i), 0, z); g.rotation.z = zit * .7 * Math.sin(w * 39 + i * 2); G.position.set(x + zit * Math.sin(w * 44 + i), .38 + 1.0 * hp, z - .02); G.rotation.set(.12 * Math.sin(w * 9 + i), raus ? .5 * Math.sin(w * 4 + i * 2) : 0, raus ? .22 * Math.sin(w * 6 + i * 1.7) : 0); const auf = .05 + .11 * Math.abs(Math.sin(w * 17 + i)); O.position.y = .1 + auf; U.position.y = -.08 - auf * .4; O.rotation.x = auf * 1.6; });
  // Oma Erna
  { let x = -2.35, y = 0, z = -1.5, ry = WR + .12; if (w > T.ket) { x = -1.85; z = .35; ry = .5; } if (w > T.sch) { x = -.2; y = 3.68; z = 8.7; ry = WR + .1; } if (w > T.D - .05) { x = -2.0; y = .35; z = .6; ry = Math.PI / 2 + .15; } if (w > T.like) { x = -2.9; y = 0; z = 1.3; } erna.visible = w > T.oma - .02; erna.position.set(x, y + .04 * Math.abs(Math.sin(w * 8)), z); erna.rotation.set(0, ry + .06 * Math.sin(w * 3), 0); const hk = plopp(w, T.feu - .25, .3); eHelm.visible = hk > 0; eHelm.scale.setScalar(Math.max(.01, hk)); eHelm.position.y = .425 + .8 * (1 - ease((w - T.feu + .25) / .22)); lampe.visible = w > T.gal + .1; const an = w > T.srb; lampe.children[lampe.children.length - 1].visible = an;
    const red = w > T.tas && w < T.das ? 1 : 0; erna.userData.mimik({ mund: w < T.war ? .15 : w < T.ket ? .85 : .55 + .35 * Math.abs(Math.sin(w * 7)), braue: w < T.war ? -.6 : .8, lid: w > T.tas + .8 && w < T.tas + 1.05 ? 0 : 1, blick: w > T.srb && w < T.tas ? [0, .7] : [0, 0], kopf: [w > T.srb && w < T.tas ? -.22 : .04 * Math.sin(w * 6), .12 * Math.sin(w * 2.3), .05 * Math.sin(w * 4) + .08 * red] }); }
  // Senioren
  { const m = new THREE.Matrix4(); sen.forEach(({ p, r, t }, i) => { const o = senOrt(i, w), ro = o.m !== 'kette'; p.visible = !!o.an && !(opt.frei && o.z < -.6); if (!p.visible) { for (let k = 0; k < LK; k++) { m.makeScale(0, 0, 0); led.setMatrixAt(i * LK + k, m); } return; } const tz = o.m === 'kreis'; p.position.set(o.x, tz ? .07 * Math.abs(Math.sin(w * 6.5 + i)) : 0, o.z); p.rotation.set(0, o.ry, 0); r.visible = ro; t.forEach((q, k) => { q.visible = tz; q.rotation.y = w * 2 + k; }); const g = w * (o.m === 'roll' ? 11 : 8) + i * (tz ? 0 : 1.3); p.userData.leg.forEach((l, j) => l.rotation.z = ro ? (j ? -1 : 1) * .5 * Math.sin(g) : 0); p.userData.arm.forEach((a, j) => a.rotation.set(0, 0, ro ? (tz && j === 1 && Math.sin(w * 3.2) > 0 ? 2.75 : 1.02) : .95 + .35 * Math.sin(w * 6 + i * 1.1 + j))); p.userData.kopf.rotation.set(.1 * Math.sin(w * 5 + i), ro ? 0 : .45 * Math.sin(w * 6 + i * 1.1), 0); p.updateMatrixWorld(true); for (let k = 0; k < LK; k++) { if (ro) { m.copy(p.matrixWorld).multiply(N4.makeTranslation(LEDP[k].x, LEDP[k].y, LEDP[k].z)); } else m.makeScale(0, 0, 0); led.setMatrixAt(i * LK + k, m); led.setColorAt(i * LK + k, LC[(k + i + Math.floor(w * 6)) % 5]); } }); led.instanceMatrix.needsUpdate = true; if (led.instanceColor) led.instanceColor.needsUpdate = true; }
  eimer.forEach((e, i) => { const x = -12.6 + mod(w * 2.4 + i * 1.3, 10.4); e.visible = w > T.ket - .05 && w < T.sch; e.position.set(x, 1.12 + .1 * Math.sin(x * 5.6), .55); e.rotation.z = .22 * Math.sin(w * 7 + i); });
  publ.forEach((p, i) => { p.visible = w > T.sta - .1 && w < T.gal; if (!p.visible) return; p.position.y = (i % 2 ? .35 : 0) + .1 * Math.abs(Math.sin(w * 7 + i)); p.userData.arm.forEach((a, j) => a.rotation.set(0, 0, 2.5 + .35 * Math.sin(w * 9 + i * 1.7 + j))); p.userData.kopf.rotation.y = .15 * Math.sin(w * 3 + i); });
  // Rüdiger
  const heb = w > T.cr ? 2.5 * ease((w - T.cr) / .7) + .16 * Math.sin((w - T.cr) * 7) : 0; pool.visible = imPool; pool.position.set(0, heb, 0); pool.rotation.set(.05 * Math.sin(w * 5) * (heb > 0 ? 1 : 0), heb > 0 ? (w - T.cr) * .8 : 0, .05 * Math.sin(w * 6) * (heb > 0 ? 1 : 0)); saeuleW.visible = heb > .05; saeuleW.scale.set(1 + .06 * Math.sin(w * 23), Math.max(.01, heb + .1), 1 + .06 * Math.sin(w * 19)); saeuleW.rotation.y = w * 5;
  const wip = imPool ? .02 * Math.sin(w * 4) : 0; enten.forEach((e, i) => { const nk = i < 3 ? plopp(w, [T.sit, wt('Kommentar', T.like), wt('Abo', T.like)][i], .35) : plopp(w, T.cr, .4), a = [w > T.und3 && w < T.q ? -1.05 : -2.2, -.75, -1.62][i] ?? (i === 3 ? 2.4 : .6), r = [1.0, 1.05, 1.12][i] ?? .9; e.visible = nk > 0; e.scale.setScalar(Math.max(.01, nk) * 1.15); e.position.set(r * Math.cos(a) + .06 * Math.sin(w * 1.7 + i), .53 + .03 * Math.sin(w * 4 + i * 2) + .5 * Math.max(0, Math.sin(clamp((w - (i === 0 ? T.A + .5 : 1e9)) / .5, 0, 1) * Math.PI)), r * Math.sin(a)); e.rotation.set(.08 * Math.sin(w * 3 + i), Math.PI / 2 + .6 * Math.sin(w * .9 + i * 2), .1 * Math.sin(w * 4 + i)); });
  u.steh(); u.griff(0, 'locker'); u.griff(1, 'locker'); walk.visible = opt.ohneR ? false : w > T.und1 - .02; walk.position.set(0, 0, 0); walk.rotation.set(0, WR, 0, 'YXZ');
  const sk = plopp(w, T.rs - .1, .3) * (w < T.rak ? 1 : 0), flip = ease((w - T.gal - .2) / .25); schirm.visible = sk > 0; kuppel.scale.set(Math.max(.05, sk) * (1 - .15 * flip), lerp(1, -1, flip) * Math.max(.05, sk), Math.max(.05, sk) * (1 - .15 * flip)); kuppel.position.y = lerp(1.34, .72, flip); if (Math.abs(kuppel.scale.y) < .05) kuppel.scale.y = .05;
  if (imPool) { walk.position.set(0, -.6 + wip + heb, .25); u.leg.forEach((l, j) => l.rotation.set((j ? 1 : -1) * .16, 0, 1.42 + (heb > 0 ? .25 * Math.sin(w * 12 + j * 3) : 0))); u.knie.forEach(k => k.rotation.z = -.35);
    const jub = w > T.cr ? ease((w - T.cr) / .2) : w > T.ch && w < T.like ? ease((w - T.ch) / .2) : 0; u.fuehre(0, [.62, 1.15, .5]); u.fuehre(1, [.62, 1.15, -.5]); if (w > T.und3 && w < T.q) { u.fuehre(1, [.62, 1.42, -.42]); u.griff(1, 'greifen'); } if (w > T.boe2 && w < T.A) u.fuehre(0, [.3, 1.62, .34]); if (w > T.A && w < T.B) { u.fuehre(0, [.42, 1.5, .85]); u.fuehre(1, [.42, 1.5, -.85]); } if (w > T.D + .5 && w < T.ch) { u.fuehre(0, [.12, 2.22, .3]); } if (jub > 0) { u.fuehre(0, [.25, 2.42 + .1 * Math.sin(w * 9), .62], jub); u.fuehre(1, [.25, 2.4 + .1 * Math.sin(w * 9 + 1), -.62], jub); } }
  else if (w >= T.das && w < T.rak) { u.fuehre(0, [.35, 1.95 + .06 * Math.sin(w * 9), .72]); u.griff(0, 'greifen'); u.fuehre(1, [.35, 2.3 + .1 * Math.sin(w * 10), -.68]); u.aufrecht(schirm, .12 * Math.sin(w * 5)); }
  else if (w >= T.rs - .12 && w < T.rak) { u.fuehre(0, [.42, 1.5, .4]); u.griff(0, 'greifen'); u.fuehre(1, w > T.gut ? [.45, 1.25, -.45] : [.2, 1.1, -.5]); u.aufrecht(schirm, .04 * Math.sin(w * 4)); }
  else if (w >= T.wb - .3 && w < T.rs - .12) { u.fuehre(0, [.5, 1.85 + .08 * Math.sin(w * 11), .32]); u.fuehre(1, [.5, 1.7 + .08 * Math.sin(w * 12), -.3]); }
  else if (w >= T.boe && w < T.mk) { u.fuehre(0, [.2, 2.35 + .07 * Math.sin(w * 9), .62]); u.fuehre(1, [.2, 2.35 + .07 * Math.sin(w * 9 + 1), -.62]); }
  else if (w >= T.mk && w < T.fen) { u.fuehre(1, [.42, 1.25, -.4]); u.fuehre(0, [.52, 1.9, .3]); u.griff(0, 'zeigen'); }
  else if (w >= T.mit && w < T.also1) { u.fuehre(1, [.56, 1.62, -.1]); u.fuehre(0, w > T.mit + .8 ? [.6, 1.72, .02 + .03 * Math.sin(w * 16)] : [.3, 1.1, .5]); u.griff(0, 'zeigen'); }
  else if (w >= T.hat && w < T.mit) { u.fuehre(0, [.1, 1.25 + .06 * Math.sin(w * 12), .85]); u.fuehre(1, [.3, 1.1, -.45]); }
  else if (w >= T.u2 && w < T.sit) { u.fuehre(0, [.25, .95, .52]); u.fuehre(1, [.25, .95, -.52]); }
  else { u.fuehre(0, [.25, 1.12, .5]); u.fuehre(1, [.25, 1.12, -.5]); }
  astro.visible = w > T.C + .35 && w < T.D - .02; if (astro.visible) { astro.position.y = 1.2 * (1 - ease((w - T.C - .35) / .25)) + .02; walk.position.y += .32 * ease((w - T.C - .6) / .8); walk.rotation.z = .1 * Math.sin(w * 3); } const rh = plopp(w, T.D + .35, .3); rHelm.visible = rh > 0; rHelm.position.y = .165 + 1.1 * (1 - ease((w - T.D - .35) / .22));
  // Post
  brief.visible = w > T.und3 + .1 && w < T.q; { const e = ease((w - T.und3 - .1) / .5); brief.position.set(-.5 + .02 * Math.sin(w * 5), 1.05 + 1.6 * (1 - e), -.72); brief.rotation.set(-.06, Math.PI + .05 * Math.sin(w * 3), .06 * Math.sin(w * 2.5) + .5 * (1 - e)); }
  // Wasserbomben: jede fliegt alle D Sekunden neu, trifft, zerplatzt
  let n = 0; const setT = (x, y, z, s) => { if (n >= TRN) return; N4.makeScale(s, s, s); N4.setPosition(x, y, z); tropf.setMatrixAt(n++, N4); }; const hart = w > T.wb + .1;
  { const wurf = (j, t, a, b, S) => { const k = t / .62; if (t < 0) { N4.makeScale(0, 0, 0); bomb.setMatrixAt(j, N4); return; } if (k < 1) { const s = .19 + .07 * hash(S, 8); N4.makeScale(s * (1 + .1 * Math.sin(w * 30)), s * (1 - .1 * Math.sin(w * 30)), s); N4.setPosition(lerp(a.x, b.x, k), lerp(a.y, b.y, k) + 2.6 * 4 * k * (1 - k) * (a.y > 4 ? .45 : 1), lerp(a.z, b.z, k)); bomb.setMatrixAt(j, N4); return; } N4.makeScale(0, 0, 0); bomb.setMatrixAt(j, N4); const e = t - .62; if (e > .6) return; for (let i = 0; i < WS2; i++) { const f = i * 2.4 + S, el = .25 + .9 * hash(S, i), v = 2.1 + 2.6 * hash(S, i + 30), y = b.y + v * Math.sin(el) * e - 6.5 * e * e; if (y < .03) continue; setT(b.x + v * Math.cos(el) * Math.cos(f) * e, y, b.z + v * Math.cos(el) * Math.sin(f) * e, (.034 + .042 * hash(S, i + 60)) * (1 - e / .75)); } };
    const von0 = T.reg - .35, bis = T.rak - .1, dach = w > T.rs && w < T.rak, D = 1.32; for (let j = 0; j < WN; j++) { const q = (w - von0) / D - j / WN, nr = Math.floor(q), S = nr * 17.3 + j * 3.7, t = (q - nr) * D, st = von0 + (nr + j / WN) * D; if (nr < 0 || st > bis || imPool || w < T.reg - .4) { N4.makeScale(0, 0, 0); bomb.setMatrixAt(j, N4); continue; } const f = FEN[Math.floor(hash(S, 1) * FEN.length)], a = j % 4 === 0 && w < T.sch ? V(-1.5, 1.4, .1) : V(f.x, f.y - .3, FZ - .5), art = j % 3, an = 6.283 * hash(S, 2), b = art === 0 ? (dach ? V(.36 + .6 * (hash(S, 5) - .5), 2.95, -.4 + .8 * (hash(S, 6) - .5)) : V(.05, 2.28, -.1 + .2 * hash(S, 5))) : art === 1 ? V(1.9 * Math.cos(an), .06, 1.5 * Math.sin(an)) : dach ? V(.36 + 1.0 * Math.cos(an), 2.7, 1.0 * Math.sin(an)) : V(.42 * (hash(S, 5) > .5 ? 1 : -1), 1.35 + .4 * hash(S, 6), -.32); wurf(j, t, a, b, S); }
    if (w > T.B - .1 && w < T.C) { const t = mod(w - T.B - .15, .95); wurf(WN, w < T.B + .15 ? -1 : t, V(1.5, 5.5, 8), V(.03, 1.78, .1), Math.floor((w - T.B) / .95) * 5 + 2); } else if (w > T.like) { const L = [T.like, wt('Kommentar', T.like), wt('Abo', T.like)].filter(x => w > x).pop(); wurf(WN, w - L + .3, V(-1.5, 5, 7), V(1.2, .5, -.8), L); } else { N4.makeScale(0, 0, 0); bomb.setMatrixAt(WN, N4); } bomb.instanceMatrix.needsUpdate = true; }
  if (hart && (w < T.D || heb > 0)) { const ho = imPool ? -.6 + heb : 0; for (let i = 0; i < 26; i++) { const t = mod(w * 1.5 + i * .618, 1), a = 6.283 * hash(i, 3), r = [.32, .5, .42][i % 3], y0 = [1.92, 1.1, 1.45][i % 3] + ho, y = y0 - 2.2 * t * t; if (y < (imPool ? .5 + heb : .03)) continue; setT(r * Math.cos(a), y, r * Math.sin(a) - .1, .024); } }
  if (heb > 0) for (let i = 0; i < 90; i++) { const t = mod(w * 1.2 + i * .381, 1), a = i * 2.4, v = 1.2 + 1.8 * hash(i, 7), y = .5 + heb + 2.2 * t - 5.2 * t * t; if (y > .02) setT((1.1 + v * t) * Math.cos(a), y, (1.1 + v * t) * Math.sin(a), .05 + .06 * hash(i, 9)); }
  while (n < TRN) { N4.makeScale(0, 0, 0); tropf.setMatrixAt(n++, N4); } tropf.instanceMatrix.needsUpdate = true;
  { const g = 2.7 * ease((w - T.wb - .3) / 3.5); pfuetze.visible = g > .02; pfuetze.scale.set(g * 1.15, g * .8, 1); }
  // Himmelsschrift
  { const k = clamp((w - T.srb - .55) / (T.tas + .1 - T.srb - .55), 0, 1), an = w > T.srb && w < T.q, N = Math.floor(k * PRO.length); proM.visible = an; proM.count = Math.max(1, N); for (let i = 0; i < N; i++) { const s = 1 + .5 * Math.exp(-(N - i) / 26) + .14 * Math.sin(w * 7 + i * .21); N4.makeScale(s, s, s); N4.setPosition(PRO[i]); proM.setMatrixAt(i, N4); proM.setColorAt(i, WCOL.set('#ffcf3a').lerp(WCOL2.set('#ffffff'), Math.max(.1, Math.exp(-(N - i) / 40)))); } proM.instanceMatrix.needsUpdate = true; if (proM.instanceColor) proM.instanceColor.needsUpdate = true; proH.visible = an && N > 0; proH.material.opacity = .3 * k * (.9 + .1 * Math.sin(w * 6)); const zi = PRO[Math.min(PRO.length - 1, N)]; const schr = w > T.srb && w < T.das; spitze.visible = schr && k > 0; spitze.position.copy(zi).add(V(0, 0, -.4)); strahl.visible = schr; if (schr) { erna.updateMatrixWorld(true); const a = lampe.localToWorld(V(0, .3, 0)), d = zi.clone().sub(a), l = d.length(); strahl.position.copy(a); strahl.quaternion.setFromUnitVectors(UP, d.normalize()); strahl.scale.set(1.0, l, 1.0); } }
  schein.forEach((m, i) => { m.visible = (w > T.gan && w < T.gal) || (w > T.das && w < T.rak) || w > T.q; m.rotation.set(.18 * Math.sin(w * 1.3 + i * 2), 0, .3 * Math.sin(w * 1.1 + i * 1.7)); });
  { konf.visible = (w > T.das && w < T.rak) || w > T.ch; if (konf.visible) { const y0 = w > T.ch ? T.ch : T.das; for (let i = 0; i < KN; i++) { const t = w - y0, y = 13 * hash(i, 1) + 5 - (1.5 + hash(i, 2)) * t, yy = w > T.ch ? mod(y, 11) : y; NQ.setFromEuler(NE.set(w * 3 + i, i, w * 2 + i * 2)); N4.compose(V((hash(i, 3) - .5) * 14 + .4 * Math.sin(w * 2 + i), yy, (hash(i, 4) - .5) * 13), NQ, V(1.2, 1.2, 1.2)); if (yy < .05) N4.makeScale(0, 0, 0); konf.setMatrixAt(i, N4); } konf.instanceMatrix.needsUpdate = true; } }
  rueGesicht(w);
}
const WCOL = new THREE.Color(), WCOL2 = new THREE.Color(); T.was0 = T.wb;
function rueGesicht(w) {
  const zw = w > T.mk + .5 && w < T.mk + .9, nk = [wt('Like', T.like), wt('Kommentar', T.like), wt('Abo', T.like)].reduce((q, x) => q + (w > x && w < x + .34 ? Math.sin((w - x) / .34 * Math.PI) : 0), 0), hit = w > T.B + .77 && w < T.C ? Math.max(0, 1 - mod(w - T.B - .77, .95) / .5) : 0;
  const m = FIG.mimikSpur(w, [
    [0, T.sr1 - .05, { brille: .8, mund: .75, braue: .9, kopf: [-.02, .1 * Math.sin(w * 3), .06 * Math.sin(w * 6)] }], [T.sr1, T.hat - .05, { brille: 1, braue: -.95, lidL: .66, lidR: .66, kopf: [-.05, .05, .03], mund: .02 }], [T.hat, T.mit, { brille: .6, mund: .7, braue: .8, kopf: [.06, .35 + .2 * Math.sin(w * 4), .06 * Math.sin(w * 6)] }],
    [T.mit, T.mit + .75, { brille: 1, braue: .6, mund: .2, kopf: [-.2, .1, 0] }], [T.mit + .75, T.also1, { brille: 1, brauen: [1, -.4], mund: 'rede', blick: [-.2, -.7], kopf: [.24, -.1, .05] }], [T.also1, T.boe, { brille: .7, mund: .5, braue: .8, kopf: [0, -.4, .05] }], [T.boe, T.mk - .1, { brille: .9, mund: .9, braue: 1, lidL: 1, lidR: 1, kopf: [-.32, -.1, .08 * Math.sin(w * 7)] }],
    [T.mk, T.geb - .05, { brille: 1, braue: .75, lidL: .8, lidR: zw ? 0 : .8, mund: w < T.mk + 1 ? 'rede' : .3, kopf: [-.03, .1, zw ? .14 : .03] }], [T.fen, T.reg, { brille: 1, brauen: [1, 1], mund: .3, lidL: 1, lidR: 1, blick: [0, .5], kopf: [-.1, .3 * Math.sin(w * 4), 0] }], [T.reg, T.sch, { brille: .85, brauen: [1, 1], mund: .9, lidL: 1, lidR: 1, bart: .6, kopf: [.05 + .06 * Math.sin(w * 13), .25 * Math.sin(w * 8), .14 * Math.sin(w * 11)] }],
    [T.sch, T.rs - .1, { brille: 1, braue: -.4, lidL: .8, lidR: .8, mund: .08, kopf: [.05, .1, .02] }], [T.rs - .1, T.gut, { brille: .9, braue: .7, mund: .5, kopf: [0, .15 * Math.sin(w * 3), .06] }], [T.gut, T.gal, { brille: 1, brauen: [1, 1], mund: .35, lidL: 1, lidR: 1, blick: [.6 * Math.sin(w * 3), 0], kopf: [0, .45 * Math.sin(w * 2.4), .05] }], [T.gal, T.das, { brille: 1, braue: .9, mund: .3, blick: [0, .6], kopf: [-.15, .1, .04] }], [T.das, T.rak, { brille: .85, mund: .95, braue: 1, kopf: [-.08, .1 * Math.sin(w * 5), .13 * Math.sin(w * 8)] }],
    [T.rak, T.u2 - .05, { brille: 1, braue: .9, mund: .3, kopf: [.1, .3, 0] }], [T.u2, T.sit, { brille: 1, braue: -.3, lidL: .62, lidR: .62, mund: .04, kopf: [.02, w > T.u2 + .55 ? -.2 : .1, .05] }], [T.sit, T.und3, { brille: 1, braue: -.1, lidL: .6, lidR: .6, mund: .05, blick: [-.4, -.4], kopf: [.05, -.15, .05] }], [T.und3, T.q, { brille: 1, brauen: [1, -.2], lidL: 1, lidR: 1, mund: .3, blick: [-.4, -.6], kopf: [.16, -.32, .04] }],
    [T.q, T.A - .1, { brille: .9, brauen: [1, .2], mund: 'rede', kopf: [0, .15 * Math.sin(w * 3), .06] }], [T.A, T.B - .1, { brille: .9, brauen: [1, 1], mund: .4, blick: [.5, .2], kopf: [-.06, .12, .2] }], [T.B, T.C - .1, { brille: .9, mund: .25 + .65 * hit, braue: 1 - .6 * hit, lidL: hit > .2 ? 0 : 1, lidR: hit > .2 ? 0 : 1, bart: hit, kopf: [.2 * hit - .02, .2 * Math.sin(w * 3), .05] }], [T.C, T.D - .1, { brille: .9, brauen: [1, 1], mund: .6, lidL: 1, lidR: 1, kopf: [-.06, .25 * Math.sin(w * 2), .1 * Math.sin(w * 3)] }], [T.D, T.ch - .1, { brille: .8, mund: .8, braue: 1, kopf: [w < T.D + .7 ? .1 : -.02, -.3, .1 * Math.sin(w * 7)] }], [T.ch, T.like, { mund: .9, braue: 1, kopf: [-.05, 0, .1 * Math.sin(w * 8)] }], [T.like, T.cr - .1, { brille: .9, mund: .5, braue: .8, kopf: [.16 * nk, 0, .06 * Math.sin(w * 5)] }], [T.cr, 1e3, { brille: .7, mund: 1, braue: 1, lidL: 1, lidR: 1, kopf: [-.05, .1 * Math.sin(w * 8), .12 * Math.sin(w * 11)] }]], { grund: { braue: .3, brille: .6 } });
  walk.userData.mimik(m);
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
const ges = (D, fov, px = 0, seite = 0, D2 = D, quer = 0) => u => FIG.kameraGesicht(walk, { D: lerp(D, D2, ease(u)), fov, px, seite, quer });
const mdR = (a, b, fov, a2 = null) => u => { const o = duCar.position.clone(); return { pos: o.clone().add(a2 ? mix(a, a2, u) : a.clone().lerp(b, .06 * u)), tgt: o.add(b), fov }; };
const ort = (x, a, a2, b, b2, fov) => u => ({ pos: V(x, 3, 0).add(mix(a, a2, u)), tgt: V(x, 3, 0).add(mix(b, b2, u)), fov });
const gE = (D, fov, px = 0, seite = 0, D2 = D) => u => FIG.kameraGesicht(erna, { D: lerp(D, D2, ease(u)), fov, px, seite });
const AUF = p => T.das + .25 + p * .5;   // AUFTAKT: die Silvester-Gala, in Zeitlupe
const FRAGE = 'Wo ist Böllern immer verboten?';   // = pruefungsfrage aus dem Slot
const W1 = (n, ab) => wt(n, ab);
const shots = [
  [0, T.si, ges(3.1, 42, -100, .22, 2.9), { w: AUF, frei: 1 }],
  [T.si, T.ac, fix(V(-.6, 1.7, -11.6), V(-.3, 1.7, -10.6), V(0, 1.7, 2), V(0, 1.7, 2), 54), { w: AUF, whip: 1 }],
  [T.ac, T.uh, fix(V(4.9, .9, -6.6), V(4.5, .9, -6.2), V(-.2, 1.7, 0), V(-.2, 1.7, 0), 50), { w: AUF }],
  [T.uh, T.du, fix(V(-3, 11, -8), V(-2.4, 10.6, -7.6), V(0, .6, .3), V(0, .6, .3), 50), { w: AUF }],
  [T.du, T.omA, mdR(V(5.6, 2.0, -4.4), V(.2, 1.15, 0), 44, V(5.0, 1.9, -4.0)), { whip: 1 }],
  [T.omA, T.ins, mdR(V(4.6, 2.15, -.5), V(.1, 1.6, 0), 34, V(4.2, 2.1, -.5)), {}],
  [T.ins, T.und1, fix(V(-3.4, 2.4, -7.6), V(-2.6, 2.6, -5.8), V(0, 4.6, 11), V(0, 4.6, 11), 58), {}],
  [T.und1, T.tur, mdR(V(1.7, 1.95, -2.7), V(.05, 1.62, -.3), 36), {}],
  [T.tur, T.r1, fix(V(-.4, 1.5, -10.5), V(-.2, 1.5, -8.4), V(.6, 1.7, 0), V(.6, 1.5, 0), 44), {}],
  [T.r1, T.sr1, ges(3.3, 40, -40, .25, 3.0), {}],
  [T.sr1, T.hat, ges(2.75, 38, -40, 0, 2.6), {}],
  [T.hat, T.wag, fix(V(2.0, 2.3, -6.2), V(1.8, 2.2, -5.8), V(.85, 1.1, 0), V(.85, 1.1, 0), 46), { whip: 1 }],
  [T.wag, T.mit, fix(V(2.9, 2.75, -2.6), V(2.6, 2.6, -2.3), V(1.9, 1.35, .2), V(1.9, 1.35, .2), 42), {}],
  [T.mit, T.mit + .75, fix(V(-.5, 4.55, 7.4), V(-.35, 4.6, 8.3), V(0, 4.72, 11.8), V(0, 4.72, 11.8), 34), {}],
  [T.mit + .75, T.also1, ges(3.5, 42, -170, .15, 3.2), {}],
  [T.also1, T.sr2, fix(V(-3.6, .55, -5.6), V(-3.4, .5, -5.2), V(-.4, 1.35, .4), V(-.4, 1.35, .4), 56), { whip: 1 }],
  [T.sr2, T.jet, u => ({ pos: V(.9, 1.0, -9.5), tgt: V(-.6, clamp(rak1.position.y, 2, 19), 3), fov: 50 }), {}],
  [T.jet, T.mk, fix(V(0, 1.2, -16), V(0, 1.2, -15), V(0, 18.5, 8), V(0, 18.5, 8), 68), {}],
  [T.mk, T.geb, ges(3.0, 40, -130, .1, 2.85), {}],
  [T.geb, T.hue, ort(GEB, V(.4, 2.1, -5.6), V(.3, 2.0, -5.0), V(0, .35, .3), V(0, .35, .3), 46), { whip: 1 }],
  [T.hue, T.aus, ort(GEB, V(-.9, 1.5, -3.7), V(-.7, 1.5, -3.3), V(-.2, .85, .1), V(-.2, .85, .1), 46), {}],
  [T.aus, T.fen, ort(GEB, V(1.6, .75, -3.6), V(1.3, .8, -3.4), V(.5, .95, .2), V(.5, .95, .2), 48), {}],
  [T.fen, T.alle, fix(V(-5.6, 5.2, -5), V(-5.0, 5.6, -4), V(0, 9.4, 12), V(0, 9.4, 12), 50), { whip: 1 }],
  [T.alle, T.oma, fix(V(2.4, 8.4, 3.4), V(2.0, 8.6, 4.0), V(-.6, 9.8, 12), V(-.6, 9.8, 12), 50), {}],
  [T.oma, T.war, gE(3.4, 40, -60, .12, 3.1), { whip: 1 }],
  [T.war, T.ket, gE(2.9, 40, 60, -.15, 2.6), {}],
  [T.ket, T.loe, fix(V(-3.4, 2.1, -6.2), V(-3.8, 2.0, -5.6), V(-4.6, 1.15, 1), V(-5.2, 1.15, 1), 50), { whip: 1 }],
  [T.loe, T.reg, fix(V(-1.3, 1.95, -1.7), V(-2.0, 1.9, -1.7), V(-6.5, 1.15, 1.2), V(-7.2, 1.15, 1.2), 50), {}],
  [T.reg, T.wb, fix(V(-2.2, 10.6, 9.6), V(-1.9, 10.2, 9.0), V(-.1, .6, -.3), V(-.1, .6, -.3), 50), { whip: 1 }],
  [T.wb, T.sch, ges(3.7, 44, -60, .12, 3.4), {}],
  [T.sch, T.rs, ges(2.9, 38, -40, -.1, 2.75), {}],
  [T.rs, T.rol, fix(V(1.6, 1.5, -6.6), V(1.4, 1.5, -6.0), V(.1, 2.0, 0), V(.1, 2.0, 0), 44), {}],
  [T.rol, T.sen, fix(V(-.6, 1.0, .9), V(-.6, 1.0, .5), V(0, 1.0, 10), V(0, .9, 9), 50), { whip: 1 }],
  [T.sen, T.rl, fix(V(3.1, 1.35, 1.7), V(2.9, 1.35, 1.1), V(-.1, .95, 7.4), V(-.1, .95, 6.2), 48), {}],
  [T.rl, T.form, u => ({ pos: V(-.9, .5, 2.6 - 1.7 * u), tgt: V(-.1, .75, 7.4 - 1.9 * u), fov: 42 }), {}],
  [T.form, T.gut, fix(V(-1.2, 15.5, -9), V(-.9, 14.8, -8.6), V(0, 0, 0), V(0, 0, 0), 38), { whip: 1 }],
  [T.gut, W1('gut', T.gut), fix(V(3.4, 1.0, -8.0), V(2.6, 1.0, -7.8), V(0, 1.3, 0), V(0, 1.3, 0), 52), {}],
  [W1('gut', T.gut), T.sta, ges(2.6, 42, -40, .1, 2.5), { frei: 1 }],
  [T.sta, T.gan, fix(V(1.8, 2.3, -5.4), V(1.0, 2.3, -5.9), V(.2, 1.0, -15), V(-.2, 1.0, -15), 50), { whip: 1, sunN: 1 }],
  [T.gan, T.gal, fix(V(-4, 40, -46), V(-4, 42, -46), V(0, 6, 44), V(0, 6, 44), 58), {}],
  [T.gal, T.feh, gE(3.6, 42, -20, .2, 3.3), { whip: 1 }],
  [T.feh, T.srb, fix(V(0, 1.4, -15), V(0, 1.4, -14.6), V(0, 16.5, 10), V(0, 17, 10), 62), {}],
  [T.srb, T.pro, gE(3.7, 44, -70, -.35, 3.4), { whip: 1 }],
  [T.pro, T.tas, fix(V(0, 1.4, -15), V(0, 1.4, -14), V(0, 17.5, 10), V(0, 17.5, 10), 62), {}],
  [T.tas, T.das, gE(3.1, 42, 60, .3, 2.8), {}],
  [T.das, T.sg + .3, fix(V(0, 1.2, -18), V(0, 1.2, -16.6), V(0, 14.2, 9), V(0, 14.2, 9), 66), { whip: 1 }],
  [T.sg + .3, T.von, fix(V(3.8, 5.6, -9.0), V(3.0, 5.4, -8.6), V(0, 1.0, 0), V(0, 1.0, 0), 48), {}],
  [T.von, T.rak, ges(2.9, 44, -140, -.1, 2.7), { frei: 1 }],
  [T.rak, T.nass, fix(V(3.2, 2.5, -3.2), V(3.0, 2.4, -2.9), V(1.9, 1.1, .2), V(1.9, 1.1, .2), 42), { whip: 1 }],
  [T.nass, T.u2, fix(V(1.0, 1.55, -2.2), V(1.1, 1.5, -1.9), V(1.95, 1.15, .2), V(1.95, 1.15, .2), 40), {}],
  [T.u2, T.sit, ges(2.8, 38, -40, .1, 2.65), { whip: 1 }],
  [T.sit, T.und3, fix(V(1.9, 2.9, -6.4), V(1.6, 2.7, -5.8), V(0, .95, 0), V(0, .95, 0), 42), {}],
  [T.und3, T.post, ges(3.6, 42, -90, .12, 3.4), {}],
  [T.post, T.q, fix(V(-.75, 1.35, -3.5), V(-.7, 1.3, -3.15), V(-.49, .92, -.7), V(-.49, .92, -.7), 40), {}],
  [T.q, T.boe2, fix(V(3.4, 3.0, -11), V(2.6, 2.9, -10.4), V(0, 1.2, 1), V(0, 1.2, 1), 46), { whip: 1 }],
  [T.boe2, T.A - .03, ges(4.4, 42, -150, -.2, 4.0), {}],
  [T.A - .03, T.B, ges(4.9, 44, 400, .06, 4.7), { whip: 1 }],
  [T.B, T.C, ges(4.4, 44, 410, .1, 4.1), {}],
  [T.C, T.D, ges(4.9, 44, 400, -.1, 4.6), {}],
  [T.D, T.ch, ges(5.0, 44, 390, -.05, 4.7, -.6), {}],
  [T.ch, T.like, fix(V(2.6, 1.7, -11.5), V(2.0, 1.8, -10.6), V(0, 3.0, 2), V(0, 3.0, 2), 52), { whip: 1 }],
  [T.like, W1('und', T.like), ges(4.7, 42, 440, .1, 4.3), { whip: 1 }],
  [W1('und', T.like), T.cr - .1, ges(4.8, 44, 445, -.12, 4.3), {}],
  [T.cr - .1, T.cr + .75, ges(4.4, 46, 470, .05, 5.0), {}],
  [T.cr + .75, PE + 1, fix(V(2.6, 1.0, -12.5), V(3.6, 1.0, -14.5), V(0, 5.2, 2), V(0, 5.6, 2), 56), { whip: 1 }],
];
for (let i = 0; i < shots.length; i++) if (!(shots[i][0] < shots[i][1]) || (i && shots[i][0] !== shots[i - 1][1])) console.log('SCHNITTFOLGE', i, shots[i][0], shots[i][1]);
window.SHOTS = shots.map(s => [s[0], s[1], !!(s[3] || {}).whip]);
function shotAt(p) { for (const s of shots) if (p >= s[0] && p < s[1]) return s; return shots[shots.length - 1]; }
const caps = [
  [T.si, T.du, 'SILVESTER, 18 UHR.', ['18', 'UHR.']], [T.du, T.ins, 'DU BRINGST OMA ERNA', ['OMA', 'ERNA']], [T.ins, T.und1, 'INS ALTENHEIM.', ['ALTENHEIM.']], [T.und1, T.r1, 'UND VOR DER TÜR STEHT:', ['TÜR']], [T.r1, T.sr1, 'RÜDIGER.', ['RÜDIGER.']], [T.sr1, T.hat, 'SCHEISS RÜDIGER.', ['SCHEISS']],
  [T.hat, T.wag, 'RÜDIGER HAT EINEN', []], [T.wag, T.mit, 'WAGEN VOLL RAKETEN.', ['VOLL', 'RAKETEN.']], [T.mit, T.mit + .75, 'ABER MITTERNACHT', ['MITTERNACHT']], [T.mit + .75, T.also1, 'IST IHM ZU SPÄT.', ['ZU', 'SPÄT.']], [T.also1, T.sr2, 'ALSO BÖLLERT', ['BÖLLERT']], [T.sr2, T.mk, 'SCHEISS RÜDIGER JETZT SCHON.', ['JETZT', 'SCHON.']], [T.mk, T.geb, 'MERKT DOCH KEINER.', ['KEINER.']],
  [T.geb, T.hue, 'ABER DRINNEN', ['DRINNEN']], [T.hue, T.aus, 'HÜPFEN DIE GEBISSE', ['GEBISSE']], [T.aus, T.fen, 'AUS DEM GLAS.', ['GLAS.']], [T.fen, T.oma, 'ALSO GEHEN ALLE FENSTER AUF.', ['ALLE', 'FENSTER']], [T.oma, T.war, 'ABER OMA ERNA', ['OMA', 'ERNA']], [T.war, T.ket, 'WAR BEI DER FEUERWEHR.', ['FEUERWEHR.']], [T.ket, T.reg, 'ALSO BILDET SIE EINE LÖSCH&shy;KETTE.', ['LÖSCH&shy;KETTE.']], [T.reg, T.sch, 'ALSO REGNET ES WASSER&shy;BOMBEN!', ['WASSER&shy;BOMBEN!']],
  [T.sch, T.rs, 'ABER RÜDIGER HAT EINEN', ['RÜDIGER']], [T.rs, T.rol, 'REGENSCHIRM.', ['REGENSCHIRM.']], [T.rol, T.rl, 'ALSO ROLLEN DIE SENIOREN AN.', ['SENIOREN']], [T.rl, T.form, 'MIT ROLLATOREN.', ['ROLLATOREN.']], [T.form, T.gut, 'IN FORMATION!', ['FORMATION!']], [T.gut, T.sta, 'ABER DAS SIEHT GUT AUS.', ['GUT']], [T.sta, T.gal, 'ALSO SCHAUT DIE GANZE STADT ZU.', ['GANZE', 'STADT']],
  [T.gal, T.srb, 'ABER ZUR GALA FEHLT FEUERWERK.', ['FEHLT', 'FEUERWERK.']], [T.srb, T.pro, 'ALSO SCHREIBT OMA ERNA', ['OMA', 'ERNA']], [T.pro, T.tas, 'PROSIT AN DEN HIMMEL.', ['PROSIT']], [T.tas, T.das, 'MIT DER TASCHEN&shy;LAMPE!', ['TASCHEN&shy;LAMPE!']], [T.das, T.von, 'DAS IST DIE SILVESTER-GALA', ['SILVESTER-GALA']], [T.von, T.rak, 'VON RÜDIGER!', ['RÜDIGER!']],
  [T.rak, T.nass, 'UND SEINE RAKETEN?', ['RAKETEN?']], [T.nass, T.u2, 'ALLE NASS.', ['NASS.']], [T.u2, T.sit, 'UND SCHEISS RÜDIGER?', ['SCHEISS']], [T.sit, T.und3, 'SITZT IM PLANSCH&shy;BECKEN.', ['PLANSCH&shy;BECKEN.']], [T.und3, T.post, 'UND KRIEGT', []], [T.post, T.q, 'POST VOM ORDNUNGSAMT.', ['POST', 'ORDNUNGSAMT.']],
  [T.q, T.ch, 'WO IST BÖLLERN IMMER VERBOTEN?', ['IMMER', 'VERBOTEN?']], [T.ch, T.like, 'CHAOS-LEVEL 3.', ['CHAOS-LEVEL', '3.']], [T.like, PE + 1, 'JEDER LIKE, JEDER KOMMENTAR UND JEDES ABO MACHT RÜDIGER MORGEN NOCH CRAZIER.', ['LIKE,', 'KOMMENTAR', 'ABO', 'CRAZIER.']],
];

function brand() { ctx.save(); ctx.font = `900 30px ${FONT}`; ctx.textBaseline = 'middle'; const a = 'FAKTENFABRIK', b = 'RÜDIGER'; const wa = ctx.measureText(a).width, wb = ctx.measureText(b).width; const x = W / 2 - (wa + wb + 70) / 2, y = 205;
  roundRect(x - 18, y - 26, wa + 36, 52, 14); ctx.fillStyle = 'rgba(20,23,31,0.82)'; ctx.fill(); ctx.fillStyle = '#ffd33d'; ctx.fillText(a, x, y + 1); roundRect(x + wa + 34, y - 26, wb + 36, 52, 14); ctx.fillStyle = '#ff7a12'; ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillText(b, x + wa + 52, y + 1); ctx.restore(); }

function drawLabels(p, w) {
  let al; const WH = ['#ffffff', '#1a1a1a'], RD = '#e8312a', BL = '#1b4fa0', GE = ['#ffd33d', '#1a1a1a'], GR = '#1f9d4a', on = (a, b, txt, y, s, ...c) => { if ((al = popA(p, a, b)) > 0) label(txt, W / 2, y, s * popS(p, a), al, ...c); };
  if (p < T.hat) frageSchild(p, T.du);
  if (p >= T.hat && p < T.q) label('CHAOS-LEVEL 3', 210, 290, 34, Math.min(1, (p - T.hat) / .3), '#ff7a12');
  if ((al = popA(p, T.du + .05, T.ins)) > 0) { const [x, y] = project(duCar.position.clone().add(V(.1, 2.5, -.3))); label('DU', x, clamp(y, 480, 1050), 60 * popS(p, T.du + .05), al, RD); }
  on(T.und1 + .1, T.tur, '„Hä?“', 486, 96, ...WH); on(T.r1 + .15, T.sr1, '„Moin!“', 486, 88, ...WH);
  on(T.wag + .15, T.mit, '„Nur ein paar!“', 440, 70, ...WH); on(T.mit + .1, T.mit + .75, 'ERST 18 UHR', 440, 82, BL); on(T.mit + .9, T.also1, '„Noch 6 Stunden?!“', 430, 66, ...WH); on(T.boe + .12, T.jet, 'ZISCH!', 440, 116, ...GE); on(T.jet + .02, T.mk, 'BUMMMM!', 440, 122, RD); on(T.mk, T.geb, '„Merkt doch keiner.“', 418, 52, ...WH);
  on(T.geb + .1, T.hue, 'KLIRR!', 440, 108, BL); on(T.hue + .15, T.fen, 'KLAPPER! KLAPPER!', 440, 76, ...GE); on(T.fen + .25, T.alle, 'RUMMS! RUMMS!', 440, 84, ...GE); on(T.alle + .1, T.oma, '„RUHE!“', 440, 116, RD); on(T.oma + .2, T.war, '„Soso.“', 440, 92, ...WH); on(T.feu, T.ket, '„Marsch!“', 440, 92, RD);
  on(T.ket + .15, T.reg, '„Hopp! Hopp!“', 440, 84, ...WH); on(T.wb, T.sch, 'PLATSCH!', 440, 120, BL); on(T.sch + .1, T.rs - .05, '„Ha!“', 440, 110, ...WH); on(T.rs + .05, T.rol, 'FLUPP!', 440, 112, ...GE); on(T.sen, T.rl, 'QUIETSCH!', 440, 92, ...GE); on(T.form + .15, T.gut, 'ROLLATOR-BALLETT', 440, 70, '#e0468f'); on(wt('gut', T.gut), T.sta, '„Oh. Hübsch.“', 440, 80, ...WH);
  on(T.sta + .1, T.gan, '„ZUGABE!“', 440, 100, RD); on(T.gan + .2, T.gal, 'AUSVERKAUFT', 440, 88, ...GE); on(T.gal + .1, T.feh, '„Moment.“', 440, 88, ...WH); on(T.feh + .1, T.srb, 'HIMMEL: LEER', 440, 78, BL); on(T.srb + .1, T.pro, 'KLICK!', 440, 104, ...GE); on(T.tas + .15, T.das, '„Ganz leise.“', 440, 80, ...WH);
  on(T.das + .1, T.von, 'SILVESTER-GALA', 440, 78, ...GE); on(T.von + .05, T.rak, '„Eintritt frei!“', 440, 76, ...WH); on(T.nass + .1, T.u2, 'PFFFT …', 440, 104, BL); on(T.u2 + .35, T.sit, '„Merkt … doch keiner?“', 418, 50, ...WH); on(T.sit + .4, T.und3, 'QUIETSCH-ENTE: 1', 440, 66, ...GE);
  if (p >= T.q && p < T.ch) label('PRÜFUNGSFRAGE', W / 2, 388, 62, Math.min(1, (p - T.q) / .18), '#ffd33d', '#1a1a1a');
  if ((al = popA(p, T.ch, T.like)) > 0) { label('CHAOS-LEVEL 3', W / 2, 322, 66 * popS(p, T.ch), al, '#ff7a12'); label('Noch 654 Punkte bis Level 4 · Stand 30.12.', W / 2, 430, 36, al, ...WH); }
  if ((al = popA(p, T.like, PE + 1)) > 0) { label('Morgen: Chaos-Level 4?', W / 2, 322, 54 * popS(p, T.like), al, '#ff7a12'); label('👍 Like · 💬 Kommentar · ➕ Abo', W / 2, 420, 38, al, ...WH); }
  if (p < T.A - .02 || p > T.mach) return; let oy = 770;
  for (const [ts, k, txt] of [[T.A, 'A', 'Nirgends, ist ja Silvester'], [T.B, 'B', 'Direkt neben dem Altenheim'], [T.C, 'C', 'Auf dem Mond'], [T.D, 'D', 'Frag Rüdiger']]) {
    if (p < ts) { oy += 112; continue; } const a = Math.min(1, (p - ts) / .18); ctx.save(); ctx.globalAlpha = a; const x0 = 90, w = W - 260, h = 96, yy = oy + (1 - a) * 20;
    roundRect(x0, yy, w, h, 26); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 4; ctx.fillStyle = 'rgba(255,255,255,0.97)'; ctx.fill(); ctx.shadowColor = 'transparent'; roundRect(x0 + 14, yy + 14, 68, 68, 18); ctx.fillStyle = '#ff7a12'; ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = `900 46px ${FONT}`; ctx.textBaseline = 'middle'; ctx.textAlign = 'center'; ctx.fillText(k, x0 + 48, yy + h / 2 + 2); ctx.textAlign = 'left'; ctx.fillStyle = '#1a1a1a'; ctx.font = `800 40px ${FONT}`; ctx.fillText(txt, x0 + 104, yy + h / 2 + 2, w - 124); ctx.restore(); oy += 112; }
}


window.renderFrame = function (t) {
  const p = t * SPEED, s = shotAt(p), opt = s[3] || {}, w = opt.w ? opt.w(p) : p;
  hemi.intensity = .98; sun.intensity = 1.25;
  const u = clamp((p - s[0]) / (Math.min(s[1], PE) - s[0]), 0, 1); updateWelt(w, opt); let cam = s[2](u, p, w); KAM.copy(cam.pos); updateWelt(w, opt); cam = s[2](u, p, w);
  if (opt.nach) opt.nach(u, p, w, cam);
  camera.position.copy(cam.pos); camera.fov = cam.fov; camera.near = .2; camera.far = 3000; camera.updateProjectionMatrix(); camera.lookAt(cam.tgt); camera.updateMatrixWorld();
  const half = clamp(cam.pos.distanceTo(cam.tgt) * .9, 11, 420), c2 = sun.shadow.camera; c2.left = c2.bottom = -half; c2.right = c2.top = half; c2.near = 1; c2.far = half * 4 + 200; c2.updateProjectionMatrix(); sun.shadow.normalBias = half * .0035;
  sun.target.position.copy(cam.tgt); sun.position.copy(cam.tgt).add((opt.sunN ? V(.4, 1, .8) : opt.sunB ? V(-.75, 1, -.3) : V(.45, 1, -.6)).normalize().multiplyScalar(half * 1.6 + 80)); renderer.render(scene, camera);
  const age = (p - s[0]) / SPEED; if (opt.whip && age < .16) { const k = 1 - age / .16; ctx.filter = `blur(${(14 * k).toFixed(1)}px)`; const dx = 60 * k * k; ctx.drawImage(glc, -dx, 0, W + 2 * dx, H); ctx.filter = 'none'; } else ctx.drawImage(glc, 0, 0);
  if (!window.__vig) { const g = ctx.createRadialGradient(W / 2, H * .46, H * .32, W / 2, H * .5, H * .78); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(6,8,26,0.45)'); window.__vig = g; } ctx.fillStyle = window.__vig; ctx.fillRect(0, 0, W, H);
  brand(); drawLabels(p, w); drawCaption(p); return out.toDataURL('image/jpeg', .92);
};
window.DUR = DUR; window.SPEED = SPEED; window.__R = renderer; window.__S = scene; window.__T = THREE; window.ready = Promise.resolve(true);