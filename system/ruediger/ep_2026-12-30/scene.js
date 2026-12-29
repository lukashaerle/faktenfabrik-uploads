// Rüdiger als Prüfungsfrage (T14), Folge 15 für den 30.12.2026: Diesel an der Ladesäule (Käse-Kraftwerk von Rüdiger). Figuren v5. Vorlage: ep_2026-12-29.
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
const EP = new URLSearchParams(location.search).get('ep') || 'ep_2026-12-30';
const WD = (await (await fetch(`./${EP}/words.json`)).json()).words.filter(w => !/[\[\]]/.test(w.text));
const nrm = s => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const wt = (w, ab = 0, n = 0) => { let k = 0; for (const q of WD) if (q.start >= ab && nrm(q.text).startsWith(nrm(w)) && k++ === n) return q.start; throw new Error('Wort fehlt: ' + w); };
const wx = (w, ab = 0) => { for (const q of WD) if (q.start >= ab && nrm(q.text) === nrm(w)) return q.start; throw new Error('Wort fehlt: ' + w); };
const SPEED = 1.08, HALT = 2.0, PV = WD[WD.length - 1].end, DUR = Math.round((PV / SPEED + HALT) * 30) / 30, PE = DUR * SPEED;
const T = {};
T.mi = wt('Mittwoch'); T.dein = wx('Dein'); T.eine = wx('Eine'); T.war = wx('War'); T.da = wx('Da', T.war); T.r1 = wt('Rüdiger', T.da); T.sr1 = wt('Scheiß'); T.fae = wt('Rüdiger', T.sr1, 1); T.brau = wx('Er', T.fae); T.also1 = wx('Also', T.brau); T.mk = wt('Merkt');
T.pie = wx('Aber', T.mk); T.kab = wt('Kabel'); T.st = wx('Also', T.kab); T.ausp = wt('Auspuff'); T.lae = wx('Aber', T.ausp); T.leu = wx('Also', T.lae); T.mag = wx('Aber', T.leu); T.magn = wt('magnetisch'); T.kle = wx('Also', T.mag); T.ekw = wt('Einkaufswagen'); T.wei = wx('Aber', T.ekw); T.heb = wx('Also', T.wei);
T.strom = wx('Aber', T.heb); T.irg = wt('irgendwohin'); T.stadt = wx('Also', T.strom); T.ganze = wt('ganze'); T.rac = wx('Also', T.stadt + .1); T.racl = wt('Raclette', T.rac); T.viel = wx('Aber', T.rac); T.zuv = wt('viel', T.viel); T.roll = wx('Also', T.viel); T.kwe = wt('Käsewelle'); T.ex = wx('Das', T.roll); T.von = wx('von', T.ex);
T.dein2 = wx('Und', T.von); T.surf = wt('Surft'); T.und2 = wx('Und', T.surf); T.schw = wt('Schwebt'); T.zet = wx('Aber', T.schw); T.kommt = wt('kommt', T.zet); T.dro = wt('Drohne');
T.q = wx('Also', T.dro); T.A = wx('A', T.q); T.B = wx('B', T.A); T.C = wx('C', T.B); T.D = wx('D', T.C); T.ch = wt('Chaos'); T.like = wt('Jeder', T.ch); T.mach = wt('macht', T.like); T.cr = wt('crazier');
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
const LAD = [3.45, 0, 1.75], UP = V(0, 1, 0);
const STR = 2000, RAC = -2000, SB = 7.2;   // Käse-Straße, Raclette-Stube, halbe Straßenbreite bis zur Hauswand
const PM = (o, t) => { const m = new THREE.Mesh(o, t); return m; };
const licht = (c, k = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), fog: false, toneMapped: false });
const halo = (c, s, o = .6) => { const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, color: c, transparent: true, opacity: o, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); h.scale.setScalar(s); return h; };
// ---------- Parkplatz
{ const a = PM(new THREE.BoxGeometry(76, .1, 62), lam('#4c5164')); a.position.set(0, -.04, 0); a.receiveShadow = true; scene.add(a);
  const w = lam('#eef2ff'); for (let i = -6; i <= 5; i++) for (const x of [0, 9.6]) { const l = PM(new THREE.BoxGeometry(5.6, .02, .12), w); l.position.set(x, .02, i * 3 + 1.5); l.receiveShadow = true; scene.add(l); }
  const et = canvasTex(1024, 560, (g, W, H) => { g.fillStyle = '#1fa35a'; g.fillRect(0, 0, W, H); g.strokeStyle = '#fff'; g.lineWidth = 22; g.strokeRect(26, 26, W - 52, H - 52); g.fillStyle = '#fff'; g.font = `900 250px ${FF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('NUR E', W / 2, H / 2 + 14); });
  const e = PM(new THREE.PlaneGeometry(5.5, 2.86), new THREE.MeshLambertMaterial({ map: et })); e.rotation.x = -Math.PI / 2; e.rotation.z = Math.PI; e.position.set(0, .03, 0); e.receiveShadow = true; scene.add(e);
  const k = PM(new THREE.BoxGeometry(1.0, .18, 40), lam('#c6c9d6')); k.position.set(4.6, .06, 0); k.receiveShadow = true; scene.add(k); }
// Schild „nur E-Autos“
{ const g = new THREE.Group(), B = new FIG.Bau(); B.add('metall', CY(.045, .045, 3.5, 12), '#c9d2dc', { p: V(0, 1.75, 0) }); B.fertig(g); const p = tafel(canvasTex(512, 512, G => { G.fillStyle = '#1d5fc4'; rr(G, 0, 0, 512, 512, 40); G.fill(); G.strokeStyle = '#fff'; G.lineWidth = 14; rr(G, 16, 16, 480, 480, 30); G.stroke(); G.fillStyle = '#fff'; G.font = `900 400px ${FF}`; G.textAlign = 'center'; G.textBaseline = 'middle'; G.fillText('P', 256, 280); }), .95, .95); p.position.set(0, 3.0, -.06); p.rotation.y = Math.PI; g.add(p); const q = tafel(schild('nur E-Autos', 560, 200, 88, '#ffffff', '#111', '#111'), .95, .34); q.position.set(0, 2.3, -.06); q.rotation.y = Math.PI; g.add(q); g.position.set(4.6, 0, 3.1); scene.add(g); }
// ---------- Ladesäule mit Gesicht im Bildschirm
const saeule = new THREE.Group(), sKopf = new THREE.Group(); scene.add(saeule); saeule.add(sKopf); saeule.position.set(...LAD);
{ const B = new FIG.Bau(); B.add('lack', RB(.86, 2.25, .5, .1), '#f4f7fb', { p: V(0, 1.15, 0) }).add('lack', RB(.9, .16, .54, .06), '#1fa35a', { p: V(0, .16, 0) }).add('matt', RB(.72, .96, .04, .04), '#10141c', { p: V(0, 1.62, -.25) }).add('matt', RB(.3, .34, .1, .04), '#22262e', { p: V(0, .82, -.27) }).add('lack', RB(.94, .12, .58, .05), '#1fa35a', { p: V(0, 2.3, 0) }); B.fertig(sKopf); }
const sTex = {}; { const F = (n, bg, txt, augen, mund, f = 92) => sTex[n] = canvasTex(512, 640, (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); g.fillStyle = '#fff'; g.strokeStyle = '#fff'; g.lineCap = 'round'; for (const s of [-1, 1]) { const x = W / 2 + s * 105, y = 190; if (augen === 'x') { g.lineWidth = 26; g.beginPath(); g.moveTo(x - 46, y - 46); g.lineTo(x + 46, y + 46); g.moveTo(x + 46, y - 46); g.lineTo(x - 46, y + 46); g.stroke(); } else { g.beginPath(); g.ellipse(x, y, 58, 66, 0, 0, 7); g.fill(); g.fillStyle = '#10141c'; g.beginPath(); g.arc(x + (augen === 'schiel' ? -s * 22 : 0), y + 8, augen === 'gross' ? 20 : 32, 0, 7); g.fill(); g.fillStyle = '#fff'; } if (augen === 'boese') { g.lineWidth = 30; g.beginPath(); g.moveTo(x - 62, y - 86 + (s < 0 ? -22 : 34)); g.lineTo(x + 62, y - 86 + (s < 0 ? 34 : -22)); g.stroke(); } }
    g.lineWidth = 26; g.beginPath(); if (mund === 'froh') g.arc(W / 2, 290, 92, .25, Math.PI - .25); else if (mund === 'mies') g.arc(W / 2, 450, 92, Math.PI + .4, -.4); else g.ellipse(W / 2, 365, 60, 48, 0, 0, 7); g.stroke(); g.font = `900 ${f}px ${FF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; txt.split('|').forEach((t, i, l) => g.fillText(t, W / 2, 540 + (i - (l.length - 1) / 2) * f * 1.02, W - 40)); });
  F('frei', '#1d9b54', 'FREI', 0, 'froh', 130); F('fehlt', '#d8261f', 'KABEL|FEHLT!', 'boese', 'mies', 92); F('laedt', '#1c62d0', 'LÄDT …', 'gross', 'oh', 120); F('voll', '#e08a12', '100 %', 'gross', 'oh', 130); F('zuviel', '#b3179a', '999 %', 'x', 'oh', 140); F('kaputt', '#7a1fc4', 'HILFE!', 'schiel', 'mies', 130); }
const sFace = PM(new THREE.PlaneGeometry(.66, .88), new THREE.MeshBasicMaterial({ map: sTex.frei, toneMapped: false })); sFace.rotation.y = Math.PI; sFace.position.set(0, 1.62, -.275); sKopf.add(sFace); const sHalo = halo('#39e06a', 3, .4); sHalo.position.set(0, 1.6, -.5); saeule.add(sHalo);
// ---------- Supermarkt
{ const g = new THREE.Group(), B = new FIG.Bau(); B.add('matt', RB(44, 8, 14, .1), '#7c86a8', { p: V(0, 4, 7) }).add('lack', RB(45, 1.0, 15, .1), '#d8261f', { p: V(0, 8.2, 7) }); for (let i = 0; i < 9; i++) B.add('matt', RB(.35, 4.4, .3, .04), '#e8ecf8', { p: V(-18 + i * 4.5, 2.2, -.1) }); B.fertig(g);
  const ft = canvasTex(2048, 256, (q, W, H) => { const v = q.createLinearGradient(0, 0, 0, H); v.addColorStop(0, '#fff3cf'); v.addColorStop(1, '#ffd98c'); q.fillStyle = v; q.fillRect(0, 0, W, H); for (let r = 0; r < 3; r++) for (let x = 0; x < W; x += 15) { q.fillStyle = ['#e2572e', '#3aa35b', '#2f6fd6', '#f2b632', '#ffffff', '#c74f8a'][(x * 7 + r * 5) % 6]; const h = 30 + (x * 13 + r * 31) % 24; q.fillRect(x, 84 + r * 76 - h, 12, h); q.fillStyle = '#b88a4a'; q.fillRect(x, 84 + r * 76, 15, 7); } });
  const f = PM(new THREE.PlaneGeometry(36, 4.1), new THREE.MeshBasicMaterial({ map: ft })); f.rotation.y = Math.PI; f.position.set(0, 2.15, -.06); g.add(f); const s = tafel(schild('SUPERMARKT', 1500, 300, 230, '#d8261f', '#ffffff', '#ffd33d'), 12.5, 2.5); s.rotation.y = Math.PI; s.position.set(0, 6.1, -.2); g.add(s);
  const kp = tafel(canvasTex(900, 600, (q, W, H) => { q.fillStyle = '#ffcf1f'; rr(q, 0, 0, W, H, 40); q.fill(); q.fillStyle = '#1a1a1a'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.font = `900 128px ${FF}`; q.fillText('RACLETTE', W / 2, 130); q.fillText('KÄSE', W / 2, 260); q.fillStyle = '#ffa21a'; q.beginPath(); q.moveTo(200, 520); q.lineTo(700, 520); q.lineTo(700, 400); q.lineTo(330, 350); q.closePath(); q.fill(); q.fillStyle = '#d97a08'; for (const [x, y, r] of [[420, 440, 34], [560, 470, 26], [620, 420, 20], [330, 480, 20]]) { q.beginPath(); q.arc(x, y, r, 0, 7); q.fill(); } }), 4.6, 3.1); kp.rotation.y = Math.PI; kp.position.set(-6.7, 2.3, -.35); g.add(kp); g.position.set(0, 0, 21); scene.add(g); }
for (const [x, z] of [[-9, 8], [12, 8], [-14, -9], [14, -12]]) { const p = mesh(CY(.08, .12, 7, 10), '#3a4157'); p.position.set(x, 3.5, z); scene.add(p); const k = PM(new THREE.SphereGeometry(.34, 14, 10), licht('#fff0c8')); k.position.set(x, 7.1, z); const h = halo('#ffd9a0', 6, .55); h.position.copy(k.position); scene.add(k, h); }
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
// ---------- Autos und Figuren
const rCar = FIG.kombi(); scene.add(rCar);
const walk = FIG.ruedigerZuFuss(); scene.add(walk);
{ const R = new FIG.Bau(), pw = [[.72, .375, .02], [.86, .445, .06], [1.02, .465, .08], [1.18, .425, .04], [1.32, .335, 0], [1.42, .235, -.02]]; R.add('stoff', FIG.mantel(pw, { zs: 1.12, gap: .95, nh: 48, np: 60, farbe: h => (h > .3 && h < .42) || (h > .58 && h < .7) ? '#eef4f2' : '#d6f51e' }), null); const g = new THREE.Group(); R.fertig(g); g.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.side = THREE.DoubleSide; } }); rCar.userData.rued.add(g); walk.userData.oben.add(g.clone()); }   // Level 3: zweite Warnweste
const duCar = FIG.wagen({ farbe: '#e0261c', dach: -1.15, holz: false, traeger: false, kz: 'DU 2E', lehne: .4, kopfst: false }); scene.add(duCar);
{ const d = FIG.person({ i: 6, mimik: { zu: { hoch: .02, w: .2, h: .03 }, oh: { hoch: -.05, w: .22, h: .32 }, froh: { hoch: .14, w: .34, h: .2 } } }); d.scale.setScalar(.9); d.position.set(0, .04, -.35); d.userData.leg.forEach(l => l.visible = false); d.userData.arm.forEach(a => a.rotation.z = 1.25); duCar.add(d); duCar.userData.du = d; }
const NG = 9, VK = FIG.verkehr(NG); scene.add(VK.g); const FARB = ['#d9483b', '#2f6fd6', '#e9ebee', '#3a3f46', '#e8a13a', '#8d949c', '#1f7a5a', '#f4f4f2', '#7d1f2a'], STEHT = [[0, 6], [0, 9], [0, 15], [9.6, 3], [9.6, 6], [9.6, -15], [9.6, -9], [9.6, -12], [0, 12]];
// Lichter auf dem Kombi („Also leuchtet er“)
const LEDS = []; { const add = (a, b, n) => { for (let i = 0; i < n; i++) LEDS.push(a.clone().lerp(b, i / (n - 1))); }; for (const s of [1, -1]) { add(V(-2.15, 1.26, s * .98), V(1.0, 1.26, s * .98), 20); add(V(1.0, 1.24, s * .97), V(2.2, 1.1, s * .93), 8); add(V(1.0, 1.3, s * .86), V(.36, 2.2, s * .76), 7); add(V(.36, 2.24, s * .8), V(-2.02, 2.24, s * .8), 15); add(V(-.95, .44, s * .99), V(.95, .44, s * .99), 12); } add(V(2.36, .66, -.9), V(2.36, .66, .9), 12); add(V(2.3, 1.1, -.9), V(2.3, 1.1, .9), 12); add(V(-2.36, .66, -.9), V(-2.36, .66, .9), 10); add(V(.4, 2.24, -.7), V(.4, 2.24, .7), 9); }
const led = new THREE.InstancedMesh(new THREE.SphereGeometry(.042, 8, 6), new THREE.MeshBasicMaterial({ color: '#fff', fog: false, toneMapped: false }), LEDS.length); led.frustumCulled = false; rCar.add(led); const LC = ['#ffd33d', '#ff4a4a', '#4ad0ff', '#6dff7a', '#ff7ae0'].map(c => new THREE.Color(c));
const aura = halo('#ffe07a', 9, .5), aura2 = halo('#7ad8ff', 14, .35); scene.add(aura, aura2); const autoL = new THREE.PointLight('#ffd97a', 0, 26, 1.4); scene.add(autoL);
// Kabel (wird in jedem Bild neu gelegt)
const kMat = new THREE.MeshStandardMaterial({ color: '#15181f', roughness: .5 }), kab = PM(new THREE.BufferGeometry(), kMat), kab2 = PM(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: '#5cf0ff', transparent: true, opacity: .45, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); kab.frustumCulled = kab2.frustumCulled = false; kab.castShadow = true; scene.add(kab, kab2);
const stecker = new THREE.Group(); { const B = new FIG.Bau(); B.add('matt', CY(.085, .07, .3, 18), '#1b1f27', { r: [0, 0, Math.PI / 2] }).add('lack', CY(.09, .09, .05, 18), '#1fc46a', { p: V(.05, 0, 0), r: [0, 0, Math.PI / 2] }).add('matt', RB(.2, .07, .07, .03), '#1b1f27', { p: V(-.1, .1, 0), r: [0, 0, -.5] }); B.fertig(stecker); stecker.scale.setScalar(1.35); } scene.add(stecker);
// Blitze
const BN = 26, BS = 7, blitz = new THREE.InstancedMesh(new THREE.BoxGeometry(1, .02, .02), licht('#cdf4ff', 1.4), BN * BS); blitz.frustumCulled = false; scene.add(blitz); const hash = (a, b = 0) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
const rauch = Array.from({ length: 34 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, color: '#777', transparent: true, depthWrite: false })); scene.add(s); return s; });
// ---------- Einkaufswagen
function ekw() { const g = new THREE.Group(), B = new FIG.Bau(), S = '#dfe6ee', st = (a, b, r = .011) => B.add('metall', FIG.schlauch([a, b], [r], { n: 5, m: 2 }), S), U = [[-.42, .5, .2], [.42, .5, .15], [-.5, .98, .29], [.46, .9, .24]];
  const P = (u, v, s) => V(lerp(lerp(-.42, .42, u), lerp(-.5, .46, u), v), lerp(lerp(.5, .5, u), lerp(.98, .9, u), v), s * lerp(lerp(.2, .15, u), lerp(.29, .24, u), v));
  for (const s of [1, -1]) { for (let i = 0; i <= 8; i++) st(P(i / 8, 0, s), P(i / 8, 1, s)); for (let j = 0; j <= 4; j++) st(P(0, j / 4, s), P(1, j / 4, s), j === 4 ? .02 : .011); } for (let i = 0; i <= 8; i++) st(P(i / 8, 0, 1), P(i / 8, 0, -1)); for (const u of [0, 1]) for (let i = 0; i <= 4; i++) { st(P(u, 0, i / 2 - 1), P(u, 1, i / 2 - 1)); st(P(u, i / 4, 1), P(u, i / 4, -1)); }
  for (const s of [1, -1]) { st(V(-.42, .5, s * .2), V(-.46, .12, s * .24), .018); st(V(-.46, .14, s * .24), V(.5, .14, s * .18), .018); st(V(.5, .14, s * .18), V(.3, .5, s * .16), .018); for (const x of [-.44, .46]) B.add('matt', CY(.065, .065, .04, 14), '#22252b', { p: V(x, .065, s * .2), r: [Math.PI / 2, 0, 0] }); } B.add('lack', CY(.028, .028, .62, 10), '#d8261f', { p: V(-.58, 1.0, 0), r: [Math.PI / 2, 0, 0] }); for (const s of [1, -1]) st(V(-.5, .98, s * .29), V(-.58, 1.0, s * .29), .018); return B.fertig(g); }
const ek0 = ekw(), WAG = [[[-1.35, .55, -1.42], [1.35, 0, 0]], [[-.9, 2.25, .25], [0, .3, .15]], [[1.65, 1.12, .25], [0, 2.2, .1]], [[-2.75, 1.0, -.55], [0, 0, 1.4]], [[.55, .25, -1.38], [1.45, .5, 0]], [[-1.75, 2.35, -.3], [.3, 1.4, 0]], [[-.3, .5, 1.45], [-1.35, 0, 0]], [[1.1, .7, 1.5], [-1.3, 1, 0]], [[1.9, .5, 1.6], [-1.4, .3, 0]], [[-1.4, .8, 1.5], [-1.4, .6, 0]], [[-.2, 2.95, .1], [.2, 1.2, .5]], [[-1.5, 3.1, .1], [0, 2.6, -.4]], [[-2.8, 1.75, .3], [0, .5, 1.1]], [[1.7, 1.85, -.25], [.4, .6, .3]]];
const wag = WAG.map(([p, r], i) => { const g = i ? ek0.clone() : ek0; scene.add(g); return { g, p: V(...p), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), s: V(7.5 + (i % 2) * 1.2, 0, 13 - Math.floor(i / 2) * .55), t: (i * .37) % 1 }; });
{ const B = new FIG.Bau(); for (const x of [6.8, 9.4]) for (const z of [9, 14]) B.add('metall', CY(.05, .05, 2.4, 10), '#c9d2dc', { p: V(x, 1.2, z) }); B.add('lack', RB(3.2, .1, 5.8, .04), '#d8261f', { p: V(8.1, 2.45, 11.5) }); const g = B.fertig(); scene.add(g); }
// ---------- Raclette-Stube
const kMatK = new THREE.MeshPhysicalMaterial({ color: '#ffbf2e', roughness: .28, clearcoat: .8, clearcoatRoughness: .2, emissive: '#c46a00', emissiveIntensity: .28 });
const stube = new THREE.Group(), blub = []; scene.add(stube); stube.position.x = RAC; { const B = new FIG.Bau(); B.add('matt', RB(12, 6, .3, .02), '#c98f63', { p: V(0, 3, 4.2) }).add('matt', RB(12, .2, 14, .02), '#7a4a2c', { p: V(0, -.1, -1) }).add('matt', RB(12, .5, .1, .02), '#f4e6d2', { p: V(0, .3, 4.0) }).add('matt', CY(1.75, 1.75, .1, 44), '#f6f1ea', { p: V(0, .95, 1.1) }).add('matt', CY(1.8, 1.72, .5, 44), '#d8443a', { p: V(0, .72, 1.1) });
  B.add('lack', RB(1.5, .12, .7, .06), '#22252b', { p: V(0, 1.1, .75) }).add('lack', RB(1.55, .09, .75, .04), '#2b2e36', { p: V(0, 1.46, .75) }).add('metall', RB(1.4, .03, .62, .01), '#565b66', { p: V(0, 1.52, .75) }); for (const x of [-.68, .68]) for (const z of [.48, 1.02]) B.add('matt', CY(.03, .03, .34, 8), '#22252b', { p: V(x, 1.28, z) });
  for (let i = 0; i < 4; i++) B.add('matt', RB(.28, .035, .34, .015), '#16181c', { p: V(-.5 + i * .333, 1.2, .5) }).add('glanz', RB(.24, .03, .28, .015), '#ffc23a', { p: V(-.5 + i * .333, 1.225, .5) }).add('matt', CY(.02, .02, .34, 8), '#c0392b', { p: V(-.5 + i * .333, 1.2, .2), r: [Math.PI / 2, 0, 0] }); for (const [x, z] of [[-1.2, .3], [1.2, .3], [-1.0, 1.9], [1.0, 1.9]]) { B.add('glanz', CY(.3, .22, .04, 28), '#ffffff', { p: V(x, 1.02, z) }); for (let k = 0; k < 4; k++) B.add('matt', FIG.kugel(12), '#e6c06a', { p: V(x + .12 * Math.cos(k * 1.7), 1.09, z + .12 * Math.sin(k * 1.7)), s: [.08, .06, .07] }); B.add('matt', FIG.schlauch([V(x - .1, 1.12, z), V(x, 1.15, z), V(x + .1, 1.11, z)], [.02, .035, .02], { n: 8, m: 8 }), '#4f8f3a'); } B.fertig(stube);
  const gl = PM(new THREE.BoxGeometry(1.36, .03, .58), licht('#ff5a1e', 1.3)); gl.position.set(0, 1.4, .75); stube.add(gl); const L = new THREE.PointLight('#ffb870', 22, 14, 1.5); L.position.set(0, 3.4, -.6); stube.add(L); const fe = PM(new THREE.PlaneGeometry(2.6, 2), licht('#24306a')); fe.rotation.y = Math.PI; fe.position.set(-3.2, 2.9, 4.0); stube.add(fe); const t = tafel(schild('GUTEN RUTSCH', 1100, 220, 130, '#ffffff', '#d8261f', '#ffcf1f'), 3.2, .64); t.rotation.y = Math.PI; t.position.set(.6, 3.55, 3.98); stube.add(t);
  for (let i = 0; i < 18; i++) { const b = PM(FIG.kugel(24), kMatK); b.castShadow = true; stube.add(b); blub.push(b); } }
const gaeste = [FIG.person({ i: 9, jacke: '#2f6fd6', muetze: false, schal: false, glatt: true, mund: { hoch: .12, w: .34, h: .24 } }), FIG.person({ i: 22, jacke: '#3aa35b', muetze: false, schal: false, glatt: true, mund: { hoch: .1, w: .3, h: .22 } }), FIG.person({ i: 17, kind: true, jacke: '#ffcf1f', muetze: RO, mund: { hoch: .12, w: .36, h: .26 } })]; gaeste.forEach(p => stube.add(p));
const ernaS = FIG.erna({ roll: false }); stube.add(ernaS); const ernaF = FIG.erna({ roll: false }); scene.add(ernaF);
// ---------- Käse-Straße
const gasse = new THREE.Group(); scene.add(gasse); gasse.position.x = STR; const kaesT = []; { const m = new THREE.Matrix4(), q = new THREE.Quaternion(), X1 = -90, X2 = 130;
  const a = PM(new THREE.BoxGeometry(X2 - X1, .1, 16), lam('#525872')); a.position.set(20, 0, 0); a.receiveShadow = true; gasse.add(a); const ft = canvasTex(256, 256, g => { g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256); for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) { g.fillStyle = '#fff6e6'; g.fillRect(24 + x * 78, 22 + y * 80, 54, 56); g.fillStyle = '#ffd257'; g.fillRect(30 + x * 78, 28 + y * 80, 42, 44); } }), fe = canvasTex(256, 256, g => { g.fillStyle = '#000'; g.fillRect(0, 0, 256, 256); for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) { g.fillStyle = '#ffc04a'; g.fillRect(30 + x * 78, 28 + y * 80, 42, 44); g.fillStyle = '#000'; g.fillRect(49 + x * 78, 28 + y * 80, 4, 44); } });
  const H = []; for (let x = X1; x < X2; x += 10.4) for (const s of [1, -1]) H.push([x + 5, s * (SB + 4.5), 10, 10 + rnd() * 4]); const hg = new THREE.BoxGeometry(1, 1, 1); hg.translate(0, .5, 0); const rg = new THREE.CylinderGeometry(.5, .5, 1, 3, 1); rg.rotateZ(Math.PI / 2); rg.rotateX(Math.PI / 6); rg.translate(0, .25, 0); const hm = new THREE.InstancedMesh(hg, new THREE.MeshLambertMaterial({ map: ft, emissive: '#ffffff', emissiveMap: fe, emissiveIntensity: .8 }), H.length), rm = new THREE.InstancedMesh(rg, lam('#fff'), H.length), HF = ['#e8a878', '#d98a8a', '#e8cf8a', '#8ac0b0', '#9ab0e0', '#d8a0c0']; H.forEach(([x, z, b, h], i) => { m.compose(V(x, 0, z), q, V(b, h, 9)); hm.setMatrixAt(i, m); hm.setColorAt(i, new THREE.Color(HF[i % 6])); m.compose(V(x, h, z), q, V(b + .6, 4.4, 10.4)); rm.setMatrixAt(i, m); rm.setColorAt(i, new THREE.Color(['#7a3b3f', '#5a3450', '#4f4a70'][i % 3])); }); hm.receiveShadow = true; gasse.add(hm, rm);
  const LN = 30, K = 14, li = new THREE.InstancedMesh(new THREE.SphereGeometry(.14, 8, 6), new THREE.MeshBasicMaterial({ color: '#fff', fog: false, toneMapped: false }), LN * K); for (let k = 0; k < K; k++) for (let i = 0; i < LN; i++) { const u = i / (LN - 1); m.makeTranslation(-50 + k * 13, 9.6 - 1.8 * 4 * u * (1 - u), lerp(-SB, SB, u)); li.setMatrixAt(k * LN + i, m); li.setColorAt(k * LN + i, LC[i % 5]); } gasse.add(li);
  const B = new FIG.Bau(); for (let i = 0; i < 10; i++) { const x = -8 + i * 6.5, s = i % 2 ? 1 : -1; B.add('matt', RB(2.6, .16, 1.3, .04), '#e8dccb', { p: V(x, 4.1, s * (SB - .55)) }); for (let k = 0; k < 9; k++) B.add('metall', CY(.02, .02, .8, 6), '#39405a', { p: V(x - 1.2 + k * .3, 4.55, s * (SB - 1.15)) }); B.add('metall', RB(2.6, .06, .06, .02), '#39405a', { p: V(x, 4.96, s * (SB - 1.15)) }); } B.fertig(gasse); }
const balk = Array.from({ length: 10 }, (_, i) => { const s = i % 2 ? 1 : -1, p = FIG.person({ i: 50 + i, kind: i % 4 === 3, q: .6, mund: { hoch: .12, w: .34, h: .24 } }), g = new FIG.Bau(); g.add('metall', CY(.018, .018, 1.9, 6), '#dfe6ee', { p: V(0, -.2, 0) }).add('metall', RB(.16, .03, .03, .01), '#dfe6ee', { p: V(0, .75, 0) }); for (const z of [-.06, 0, .06]) g.add('metall', CY(.012, .012, .28, 5), '#dfe6ee', { p: V(z, .88, 0) }); g.add('matt', FIG.kugel(14), i % 3 ? '#e6c06a' : '#4f8f3a', { p: V(0, 1.02, 0), s: i % 3 ? [.17, .13, .14] : [.1, .19, .1] }); const f = g.fertig(); p.userData.arm[0].add(f); f.position.set(.05, -.7, 0); f.rotation.z = -Math.PI / 2; p.position.set(-8 + i * 6.5, 4.18, s * (SB - .62)); p.rotation.y = s * Math.PI / 2; if (p.userData.arm) gasse.add(p); return p; });
const KX = 100, KZ = 26, KL = 78, welle = PM(new THREE.PlaneGeometry(1, 1, KX, KZ), kMatK); welle.frustumCulled = false; welle.receiveShadow = true; welle.castShadow = true; gasse.add(welle);
const TN = 90, trf = new THREE.InstancedMesh(FIG.kugel(10), kMatK, TN); trf.frustumCulled = false; gasse.add(trf); const DN = 40, dip = new THREE.InstancedMesh(FIG.kugel(12), new THREE.MeshStandardMaterial({ color: '#fff', roughness: .6 }), DN); dip.frustumCulled = false; for (let i = 0; i < DN; i++) dip.setColorAt(i, new THREE.Color(i % 3 === 0 ? '#4f8f3a' : i % 3 === 1 ? '#e6c06a' : '#fff3df')); gasse.add(dip);
// ---------- Drohne mit Strafzettel
const drohne = new THREE.Group(), rotor = []; scene.add(drohne); { const B = new FIG.Bau(); B.add('lack', RB(.8, .26, .5, .1), '#f4f7fb').add('lack', RB(.82, .08, .52, .03), '#1d4fa8', { p: V(0, 0, 0) }).add('glanz', FIG.kugel(18), '#10141c', { p: V(0, -.14, -.2), s: .12 }); for (const [x, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { B.add('matt', FIG.schlauch([V(x * .3, .02, z * .18), V(x * .62, .1, z * .5)], [.035], { n: 8, m: 4 }), '#2b3040').add('matt', CY(.06, .06, .12, 12), '#2b3040', { p: V(x * .62, .14, z * .5) }); } B.fertig(drohne); for (const [x, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { const r = PM(CY(.34, .34, .012, 26), new THREE.MeshBasicMaterial({ color: '#cfe0ff', transparent: true, opacity: .4 })), b = mesh(RB(.66, .016, .05, .006), '#20242c'); r.position.set(x * .62, .22, z * .5); b.position.copy(r.position); drohne.add(r, b); rotor.push(b); } for (const s of [-1, 1]) { const l = PM(new THREE.SphereGeometry(.06, 10, 8), licht(s > 0 ? '#ff3a3a' : '#3a8aff', 1.4)); l.position.set(s * .36, .17, -.2); drohne.add(l); } }
const zettel = new THREE.Group(); drohne.add(zettel); { const t = canvasTex(1024, 900, (g, w, h) => { g.fillStyle = '#fffdf6'; g.fillRect(0, 0, w, h); g.fillStyle = '#e8312a'; g.fillRect(0, 40, w, 170); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.font = `900 104px ${FF}`; g.fillText('STRAFZETTEL', w / 2, 130); g.fillStyle = '#1a1a1a'; g.font = `800 62px ${FF}`; g.fillText('E-Platz ohne E-Auto', w / 2, 300, 960); g.font = `900 220px ${FF}`; g.fillStyle = '#e8312a'; g.fillText('??? €', w / 2, 500, 960); g.fillStyle = '#1a1a1a'; g.font = `800 50px ${FF}`; g.fillText('§ 42 Abs. 2 StVO, Anlage 3', w / 2, 720, 960); }); const m = tafel(t, 1.25, 1.1); m.rotation.y = Math.PI; m.position.y = -.95; zettel.add(m); const B = new FIG.Bau(); for (const s of [1, -1]) B.add('matt', CY(.008, .008, .32, 5), '#dfe6ee', { p: V(s * .3, -.27, 0) }); B.fertig(zettel); }
// ---------- Quiz: eine Kugel Strom in der Waffel
const eis = new THREE.Group(), eisK = PM(new THREE.SphereGeometry(.2, 24, 18), licht('#7ce4ff', 1.2)); { const B = new FIG.Bau(), c = new THREE.ConeGeometry(.14, .42, 22); B.add('matt', c, q => Math.sin(q.y * 60 + q.x * 30) > 0 ? '#d99a4a' : '#c07f34', { p: V(0, 0, 0), r: [Math.PI, 0, 0] }); B.fertig(eis); eisK.position.y = .32; eis.add(eisK); const h = halo('#7ce4ff', 1.6, .8); h.position.y = .32; eis.add(h); eis.userData.h = h; } walk.userData.halte(0, eis, .04);
const kaeseR = new THREE.Group(); { const s = new THREE.Shape(); s.moveTo(-.34, 0); s.lineTo(.34, 0); s.lineTo(.34, .26); s.lineTo(-.34, .06); s.closePath(); const B = new FIG.Bau(); B.add('matt', new THREE.ExtrudeGeometry(s, { depth: .3, bevelEnabled: true, bevelSize: .015, bevelThickness: .015, bevelSegments: 2 }), '#ffc23a', { p: V(0, -.05, -.15) }); for (const [x, y] of [[.05, .05], [.2, .12], [-.12, .03]]) for (const z of [-.17, .17]) B.add('matt', FIG.kugel(10), '#d98a12', { p: V(x, y, z), s: [.035, .035, .008] }); B.fertig(kaeseR); } walk.userData.halte(1, kaeseR, .05);
// Feuerwerk
const FB = 9, FP = 70, feu = new THREE.InstancedMesh(new THREE.SphereGeometry(.36, 6, 5), new THREE.MeshBasicMaterial({ color: '#fff', fog: false, toneMapped: false }), FB * FP); feu.frustumCulled = false; for (let i = 0; i < FB * FP; i++) feu.setColorAt(i, LC[Math.floor(i / FP) % 5]); scene.add(feu);
// ---------- Bewegung (w = Weltzeit)
const plopp = (w, t0, d = .34) => { const k = clamp((w - t0) / d, 0, 1); return w < t0 ? 0 : k < 1 ? ease(k) + .22 * Math.sin(k * Math.PI) * k : 1; };
const mod = (a, b) => ((a % b) + b) % b, KAM = V(0, -99, 0), WR = Math.PI / 2 - .12, N4 = new THREE.Matrix4(), NQ = new THREE.Quaternion(), NE = new THREE.Euler();
const TP = T.war - .1;
function pose(w) { const t = clamp((w - TP) / 1.05, 0, 1), k = 1 - (1 - t) ** 2, a = V(-5.2, 0, -19), b = V(-5.0, 0, 0), c = V(0, 0, 0), p = a.clone().multiplyScalar((1 - k) ** 2).addScaledVector(b, 2 * k * (1 - k)).addScaledVector(c, k * k), d = b.clone().sub(a).multiplyScalar(1 - k).addScaledVector(c.clone().sub(b), k); let ry = Math.atan2(-d.z, d.x); if (k > .98) ry = 0;
  const h = w < T.heb ? 0 : 3.1 * ease((w - T.heb - .1) / 1.5) + 4.6 * ease((w - T.strom) / 1.8) + .2 * Math.sin((w - T.heb) * 1.7) * ease((w - T.heb) / 2); const lo = ease((w - T.cr + .1) / 1.6) * 7; const f = ease((w - T.heb) / 1.2), zi = w > T.wei && w < T.heb + .3 ? .02 * Math.sin(w * 47) : 0; return { x: p.x, y: h + lo + zi, z: p.z, ry, rz: f * .06 * Math.sin(w * 1.9) + (w > T.cr ? .22 * ease((w - T.cr) / .6) : 0), rx: f * .045 * Math.sin(w * 1.5 + 1), v: (1 - k) }; }
// Käsewelle: Front läuft nach +x
const kf = w => -26 + 11 * (w - T.roll) ;
function kh(s, z, w) { if (s < 0) return 0; const a = Math.min(1, s / 3.2), b = ease(a) * 3.1 - 1.25 * ease((s - 3.2) / 9); return b + .13 * Math.sin(s * .9 - w * 5 + z * .5) * a + .1 * Math.sin(z * 1.1 + w * 3 + s * .3) * a + .1 * a * Math.cos(z * .4); }
function updateWelt(w, opt = {}) {
  const auf = !!opt.auf, P = pose(w), fuss = w > T.brau - .05 && w < T.lae + .02, dachR = w >= T.und2, fliegt = w > T.heb;
  rCar.visible = w > TP; rCar.position.set(P.x, P.y, P.z); rCar.rotation.set(P.rx, P.ry, P.rz, 'YXZ'); rCar.updateMatrixWorld(true); rCar.userData.fahrer.visible = !fuss && !dachR; rCar.userData.rad.forEach((r, i) => r.rotation.z = -((w - TP) * 22 * P.v + (fliegt ? w * 2 : 0)));
  // Lichter
  { const an = w > T.leu ? ease((w - T.leu) / .5) : w > T.lae ? .5 * (Math.sin(w * 31) > .3 ? 1 : 0) : 0, m = new THREE.Matrix4(); led.visible = an > 0; if (an > 0) { LEDS.forEach((p, i) => { const k = (w - T.leu) * 2.2 > i / LEDS.length || w < T.leu; m.makeScale(k ? 1.15 : .01, k ? 1.15 : .01, k ? 1.15 : .01); m.setPosition(p); led.setMatrixAt(i, m); led.setColorAt(i, LC[(i + Math.floor(w * 7)) % 5]); }); led.instanceMatrix.needsUpdate = true; led.instanceColor.needsUpdate = true; } const mehr = 1 + .5 * ease((w - T.wei) / 1) + (w > T.cr ? .8 * ease((w - T.cr) / .5) : 0); aura.position.set(P.x, P.y + 1.1, P.z + 1.6); aura2.position.set(P.x, P.y + .8, P.z + 2.4); aura.material.opacity = .34 * an; aura2.material.opacity = .28 * an * (fliegt ? 1 : .5); aura.scale.setScalar((7.5 + .5 * Math.sin(w * 9)) * mehr); aura2.scale.setScalar(12 * mehr); aura.visible = aura2.visible = an > 0; autoL.position.set(P.x + .4, P.y + 1.3, P.z - 2.4); autoL.intensity = 9 * an * (1 + .15 * Math.sin(w * 23)); }
  // Du
  { const st = w >= T.roll && w < T.und2, d = duCar.userData.du; if (st) { const s = w > T.dein2 - .1 ? 4.6 : 6, x = kf(w) - s, y = kh(s, 0, w); duCar.position.set(STR + x, y - .12 + .1 * Math.sin(w * 3), .3 + .9 * Math.sin(w * 1.3)); duCar.rotation.set(.06 * Math.sin(w * 2.7), .1 * Math.sin(w * 1.3 + 1.2), -.16 + .06 * Math.sin(w * 2.2)); } else { const t = clamp((w - T.dein + .3) / 1.8, 0, 1); duCar.position.set(-8.6 - 11 * (1 - t) ** 2, 0, 0); duCar.rotation.set(0, 0, w > TP + .2 && w < TP + .6 ? -.03 : 0); } duCar.visible = !auf; duCar.userData.rad.forEach(r => r.rotation.z = -(duCar.position.x / .39) % 6.283); d.userData.kopf.rotation.set(st ? .05 * Math.sin(w * 5) : 0, st ? -.4 : .1 * Math.sin(w * 2), .04 * Math.sin(w * 3)); d.userData.gesicht({ mund: st ? 'froh' : w > TP ? 'oh' : 'zu', hoch: w > TP ? 1 : .3, lid: 0 }); d.userData.arm.forEach((a, i) => a.rotation.set(0, 0, 1.25 + (st ? .15 * Math.sin(w * 9 + i * 3) : 0))); }
  STEHT.forEach(([x, z], i) => { VK.farbe(i, FARB[i]); VK.setze(i, x, 0, z, x > 5 ? Math.PI : 0, 1); }); VK.zeichne(KAM);
  // Säule
  { const n = w < TP + .5 ? 'frei' : w < T.lae ? 'fehlt' : w < T.wei ? 'laedt' : w < T.wei + .65 ? 'voll' : w < T.strom ? 'zuviel' : 'kaputt'; sFace.material.map = sTex[n]; const zit = w > T.pie && w < T.st ? 1 : w > T.wei && w < T.strom + 2 ? .8 : 0; sKopf.rotation.set(.03 * zit * Math.sin(w * 39), .05 * zit * Math.sin(w * 31), .06 * zit * Math.sin(w * 26)); sKopf.scale.set(1 + .03 * zit * Math.sin(w * 20), 1 + .05 * zit * Math.sin(w * 20 + 2), 1); sHalo.material.color.set({ frei: '#39e06a', fehlt: '#ff4a3a', laedt: '#4a9aff', voll: '#ffb03a', zuviel: '#ff5af0', kaputt: '#a45aff' }[n]); sHalo.scale.setScalar(2.6 + (n === 'fehlt' ? .8 * Math.max(0, Math.sin(w * 12)) : .3)); }
  // Rüdiger zu Fuß und auf dem Dach
  const u = walk.userData; walk.visible = fuss || dachR; u.steh(); eis.visible = dachR && w > T.B - .05 && w < T.C + .1; kaeseR.visible = !dachR && w > T.also1 && w < T.st; u.griff(0, eis.visible ? 'greifen' : 'locker'); u.griff(1, kaeseR.visible ? 'greifen' : 'locker'); walk.rotation.set(0, 0, 0, 'YXZ');
  const AP = rCar.localToWorld(V(-2.5, .32, .5)); let hand = null;
  if (fuss && w < T.also1) { const s = (w - T.brau) * 2.3; walk.position.set(-3.6 + .25 * s, .02, 3.2 + s); walk.rotation.y = -Math.PI / 2 + .2; u.geh(w * 9, .6); }
  else if (fuss && w < T.pie) { walk.position.set(-.6, .02, -1.85); walk.rotation.y = WR; u.fuehre(1, [.42, 1.32, -.3]); u.fuehre(0, w > T.mk ? [.52, 1.9, .3] : [.35, 1.12, .5]); if (w > T.mk) u.griff(0, 'zeigen'); u.aufrecht(kaeseR, 0); }
  else if (fuss) { const L = 1.12 * ease((w - T.st) / .55), hin = ease((w - T.st - .15) / .8); walk.position.set(-3.55 - .86 * Math.sin(L), .02 + .86 - .86 * Math.cos(L) - .1 * L, .75); walk.rotation.z = -L; u.leg.forEach((l, j) => l.rotation.set(0, 0, L + .35 * L * (j ? 1 : .2))); u.knie.forEach((k, j) => k.rotation.z = -.5 * L * (j ? 1 : .5)); walk.updateMatrixWorld(true); const z0 = AP.clone().add(V(-.75, .75, -.35)).lerp(AP.clone().add(V(-.26, .06, -.03)), hin), l = walk.worldToLocal(z0.clone()); u.griff(1, 'greifen'); u.fuehre(1, [l.x, l.y, l.z]); u.fuehre(0, [.3, .95, .4]); hand = z0; }
  if (dachR) { const o = rCar.localToWorld(V(-.75, 2.27, 0)), jub = w > T.cr ? ease((w - T.cr) / .2) : w > T.ch && w < T.like ? 1 : 0; walk.position.copy(o); walk.rotation.set(0, WR, 0); u.fuehre(0, eis.visible ? [.5, 1.62, .42] : [.3, 1.1, .5]); u.fuehre(1, w > T.zet && w < T.q ? [.7, 1.75, -.35] : w > T.A && w < T.B ? [.12, 1.98, -.36] : [.3, 1.1, -.5]); if (jub > 0) { u.fuehre(0, [.25, 2.42 + .1 * Math.sin(w * 9), .62], jub); u.fuehre(1, [.25, 2.4 + .1 * Math.sin(w * 9 + 1), -.62], jub); } const nk = opt.nk || 0; walk.rotation.z = .05 * Math.sin(w * 2.1); u.aufrecht(eis, 0); eis.userData.h.scale.setScalar(1.4 + .4 * Math.sin(w * 19)); u.leg.forEach((l, j) => l.rotation.x = (j ? -1 : 1) * -.12); }
  // Kabel
  { const an = w > T.st, S = V(LAD[0] - .1, .82, LAD[2] - .36), E = hand ? hand.clone().add(V(-.1, 0, 0)) : AP.clone().add(V(-.12, 0, 0)), h = Math.min(1, P.y / 2.2); let Q; if (!an) Q = [S, V(S.x - .1, .3, S.z - .25), V(S.x - .35, .16, S.z - .2), V(S.x - .42, .6, S.z - .1), V(S.x - .28, 1.05, S.z)]; else { const g1 = V(2.3, .06, 1.85), g2 = V(-1.2, .06, 1.75), g3 = V(-3.2, .1, 1.3), a1 = S.clone().lerp(E, .3).add(V(1.0, -1.1, .5)), a2 = S.clone().lerp(E, .62).add(V(-.4, -1.4, .7)), a3 = E.clone().add(V(-.9, -.35, .15)); a1.y = Math.max(.08, a1.y); a2.y = Math.max(.1, a2.y); Q = [S, g1.lerp(a1, h), g2.lerp(a2, h), g3.lerp(a3, h), E.clone().add(V(-.3, .02, 0)), E]; if (fliegt) Q.forEach((q, i) => { if (i > 0 && i < 4) { q.x += .15 * Math.sin(w * 5 + i * 2); q.z += .18 * Math.sin(w * 6 + i); } }); } kab.geometry.dispose(); kab2.geometry.dispose(); kab.geometry = FIG.schlauch(Q, [.042], { n: 8, m: 54 }); kab2.geometry = FIG.schlauch(Q, [.11], { n: 8, m: 54, welle: (q, a) => 1 + .55 * Math.max(0, Math.sin(q * 46 - w * 22)) }); kab2.visible = w > T.lae; stecker.position.copy(an ? E.clone().add(V(.02, 0, 0)) : Q[4]); stecker.rotation.set(0, an ? P.ry : 0, an ? (hand ? -.25 * (1 - ease((w - T.st - .15) / .8)) : 0) : 1.2); }
  // Blitze
  { let n = 0; const bolt = (a, b, r, s) => { if (n >= BN) return; let p = a.clone(); for (let i = 1; i <= BS; i++) { const k = i / BS, q = a.clone().lerp(b, k); if (i < BS) q.add(V(hash(s, i) - .5, hash(s, i + 20) - .5, hash(s, i + 40) - .5).multiplyScalar(r)); const d = q.clone().sub(p), l = d.length(); NQ.setFromUnitVectors(V(1, 0, 0), d.normalize()); N4.compose(p.clone().add(q).multiplyScalar(.5), NQ, V(l, 1, 1).multiplyScalar(1)); blitz.setMatrixAt(n * BS + i - 1, N4); p = q; } n++; }, f = Math.floor(w * 15);
    if (w > T.lae && w < T.und2 + 99) { const z = w < T.leu ? 7 : w < T.wei ? 4 : 9; for (let i = 0; i < z; i++) { const s = f * 7.3 + i * 3.1, a = 6.283 * hash(s), r = w < T.leu ? .8 : 1.4; if (hash(s, 9) > .72) continue; bolt(AP, AP.clone().add(V(-.3 - .9 * hash(s, 1), .9 * Math.sin(a) + .3, .9 * Math.cos(a)).multiplyScalar(r)), .28, s); } }
    if (w > T.leu && w < T.leu + 60) for (let i = 0; i < (fliegt ? 9 : 5); i++) { const s = f * 5.1 + i * 7.7; if (hash(s, 9) > (w > T.und2 && w < T.cr ? .35 : .7)) continue; const x = -2 + 4 * hash(s, 2), sd = hash(s, 3) > .35 ? 1 : -1; bolt(rCar.localToWorld(V(x, .5, sd * 1.0)), rCar.localToWorld(V(x + 1.6 * (hash(s, 4) - .5), -1.6 - 1.4 * hash(s, 5), sd * 1.5)), .6, s); }
    if (w > T.B && w < T.C && dachR) for (let i = 0; i < 4; i++) { const s = f * 3.7 + i * 9.1, o = eisK.getWorldPosition(V(0, 0, 0)), a = 6.283 * hash(s), e = V(Math.cos(a), Math.sin(a), hash(s, 3) - .5).multiplyScalar(.5); bolt(o, o.clone().add(e), .14, s); }
    for (let i = n * BS; i < BN * BS; i++) { N4.makeScale(0, 0, 0); blitz.setMatrixAt(i, N4); } blitz.instanceMatrix.needsUpdate = true; }
  // Rauch: Reifen, Diesel
  rauch.forEach((s, i) => { let t, d; if (w < T.sr1) { t = w - TP - .25 - (i % 17) * .04; d = 1.3; const k = t / d; s.visible = k > 0 && k < 1; if (!s.visible) return; const p = pose(TP + .25 + (i % 17) * .04); s.position.set(p.x - 1.4 * Math.cos(p.ry) + (hash(i) - .5), .3 + 1.0 * k, p.z + (i % 2 ? .9 : -.9) + (hash(i, 2) - .5)); s.scale.setScalar(.6 + 1.6 * k); s.material.color.set('#c9cfe4'); s.material.opacity = .5 * (1 - k); } else { const a = mod(w * 1.1 + i / 34, 1), an = w > T.fae - .2 && w < T.st; s.visible = an; if (!an) return; s.position.set(-2.6 - 2.6 * a, .35 + 1.7 * a * a + .2 * Math.sin(i * 3), .5 + (hash(i) - .5) * 1.4 * a); s.scale.setScalar(.3 + 1.8 * a); s.material.color.set('#2a2624'); s.material.opacity = .75 * (1 - a) * Math.min(1, a * 8); } });
  // Einkaufswagen
  wag.forEach((o, i) => { const t0 = T.kle + .05 + o.t * 1.1, k = clamp((w - t0) / .5, 0, 1), rt = w > T.mag + .4 && w < t0 ? 1 : 0; o.g.visible = !(dachR && (o.p.y > 2.0)); if (k < 1) { o.g.position.copy(o.s).add(V(.05 * rt * Math.sin(w * 41 + i), .05 * rt * Math.abs(Math.sin(w * 33 + i * 2)), 0)); o.g.quaternion.setFromEuler(NE.set(0, -Math.PI / 2 + .12 * rt * Math.sin(w * 37 + i), 0)); } if (k > 0) { const z = rCar.localToWorld(o.p.clone()), q = rCar.getWorldQuaternion(new THREE.Quaternion()).multiply(o.q), e = k * k; o.g.position.lerp(z, e); o.g.position.y += 2.2 * Math.sin(k * Math.PI) * (k < 1 ? 1 : 0); o.g.quaternion.slerp(q, e); } });
  // Stadt
  { const an = auf || w > T.stadt; ringe.forEach(({ o, r }) => o.visible = auf || w > T.stadt + .25 + r * .13); ringe.licht.visible = auf || w > T.stadt + .8; ringe.dun.visible = !ringe[ringe.length - 1].o.visible; }
  // Raclette
  { const v = ease((w - T.viel) / 1.5); ernaS.position.set(-.55, 0, 2.55); ernaS.rotation.y = Math.PI / 2; ernaS.userData.mimik({ mund: .5 + .4 * Math.abs(Math.sin(w * 8)), braue: .9, lid: 1, blick: [0, -.2], kopf: [.05 * Math.sin(w * 7), .1, .05 * Math.sin(w * 5)] }); [[-1.75, 2.3, .3], [.75, 2.6, 0], [1.9, 2.1, -.35]].forEach(([x, z, r], i) => { const p = gaeste[i]; p.position.set(x, .03 * Math.abs(Math.sin(w * 9 + i)), z); p.rotation.y = Math.PI / 2 + r; p.userData.arm.forEach((a, j) => a.rotation.set(0, 0, v > .2 ? 2.4 + .3 * Math.sin(w * 11 + i + j) : 1.1 + .25 * Math.sin(w * 6 + i * 2 + j))); });
    blub.forEach((b, i) => { const a = i * 2.4, r = (.12 + .5 * Math.sqrt(i / 18)) * (1 + 1.5 * v), k = ease((w - T.rac - .5 - i * .05) / .6) * .45 + v * (Math.sin(a) < -.2 ? .35 : .85) * (1 + .3 * hash(i)); b.visible = k > .02; const x = r * Math.cos(a) * 1.25, z = .75 + r * Math.sin(a) * .7, ueber = Math.max(0, Math.hypot(x, z - 1.1) - 1.5); b.position.set(x, 1.5 + .1 * v - ueber * 1.6 * v + .04 * Math.sin(w * 9 + i), z); b.scale.set(.3 * k + .02, (.2 + .13 * Math.sin(w * 7 + i * 1.7) * v) * k + .02 + ueber * .3, .28 * k + .02); }); }
  // Käsewelle
  { const an = w > T.roll - .1 && w < T.und2 + .2; gasse.visible = an; if (an) { const F = kf(w), po = welle.geometry.attributes.position; let i = 0; for (let iz = 0; iz <= KZ; iz++) for (let ix = 0; ix <= KX; ix++, i++) { const z = (.5 - iz / KZ) * 2 * SB, k = ix / KX, s = KL * k * k - .0, bow = 1.3 * Math.cos(z / SB * 1.4) + .35 * Math.sin(z * 1.7 + w * 4), y = kh(s, z, w), ue = .95 * Math.sin(Math.min(1, s / 3.2) * Math.PI * .95) * (1 - .6 * k); po.setXYZ(i, F + bow - s + ue, y + .06, z); } po.needsUpdate = true; welle.geometry.computeVertexNormals();
      for (let j = 0; j < TN; j++) { const c = 1.1, a = mod(w * .9 + j * .618, 1), z = (hash(j) - .5) * 2 * (SB - .6), x = F + 1.2 * Math.cos(z / SB * 1.4) - .6 + 3.4 * a, y = 2.9 + 1.9 * a - 5.2 * a * a, s = .05 + .1 * hash(j, 2); N4.makeScale(s * 1.3, s, s); N4.setPosition(x, Math.max(.05, y), z); trf.setMatrixAt(j, N4); } trf.instanceMatrix.needsUpdate = true;
      for (let j = 0; j < DN; j++) { const s = 3.5 + 1.1 * j + hash(j, 5), z = (hash(j, 6) - .5) * 2 * (SB - 1); if (Math.abs(z) < 1.7 && s < 9) { N4.makeScale(0, 0, 0); } else { const g = j % 3 === 0 ? [.42, .17, .17] : [.3, .24, .26]; NQ.setFromEuler(NE.set(w * .7 + j, j, .4 * Math.sin(w * 3 + j))); N4.compose(V(F - s, kh(s, z, w) + .1, z), NQ, V(...g)); } dip.setMatrixAt(j, N4); } dip.instanceMatrix.needsUpdate = true; balk.forEach((p, i) => { p.userData.arm[0].rotation.set(0, 0, .75 + .35 * Math.sin(w * 6 + i * 2)); p.userData.arm[1].rotation.set(0, 0, 2.5 + .35 * Math.sin(w * 9 + i)); p.position.y = 4.18 + .12 * Math.abs(Math.sin(w * 8 + i * 1.3)); }); } }
  // Drohne
  { const an = w > T.zet - .1; drohne.visible = an; const e = ease((w - T.zet) / 1.1), o = rCar.localToWorld(V(-.75, 2.27, 0)); let z = o.clone().add(V(1.35, 2.35, -.55)); if (w > T.q) { const r = w > T.C && w < T.D ? 1 : 0, a = (w - T.q) * 1.1; z = o.clone().add(V(2.9 * Math.cos(a) * .7, 3.0 + .3 * Math.sin(a * 2), 2.2 + 1.2 * Math.sin(a))); if (r) z = o.clone().add(V(lerp(3.4, -3.2, (w - T.C) / (T.D - T.C)), 2.0 + .35 * Math.sin(w * 5), .9)); } drohne.position.copy(o.clone().add(V(7, 5, -1)).lerp(z, e)); drohne.rotation.set(.05 * Math.sin(w * 4), .1 * Math.sin(w * 2), .22 * (1 - e) + .06 * Math.sin(w * 3)); rotor.forEach((r, i) => r.rotation.y = w * 50 * (i % 2 ? 1 : -1)); zettel.visible = w < T.q; zettel.rotation.z = .08 * Math.sin(w * 5); }
  // Erna fliegt im Einkaufswagen vorbei
  { const an = w > T.D - .05 && w < T.like; ernaF.visible = an; const o = wag[13].g; if (an) { const e = ease((w - T.D) / .55), z = rCar.localToWorld(V(-.75, 2.27, 0)).add(V(-1.5, .1 + .12 * Math.sin(w * 4), .1)).add(V(-6 * (1 - e), 3 * (1 - e), 0)); ernaF.scale.setScalar(.92); ernaF.position.copy(z); ernaF.rotation.set(0, WR + .1, .06 * Math.sin(w * 3)); ernaF.userData.mimik({ mund: .8, braue: .9, lid: 1, blick: [0, 0], kopf: [.05 * Math.sin(w * 8), .1, .08 * Math.sin(w * 5)] }); o.visible = true; o.quaternion.setFromEuler(NE.set(0, WR, .06 * Math.sin(w * 3))); o.position.copy(z).add(V(0, .05, 0)); o.scale.setScalar(1.25); } else o.scale.setScalar(1); }
  // Feuerwerk
  { const an = (w > T.ex && w < T.dein2) || w > T.q; feu.visible = an; if (an) for (let b = 0; b < FB; b++) { const D = 1.7, q = w / D + b * .37, nr = Math.floor(q), a = q - nr, S = nr * 13.7 + b * 5.3, st = w >= T.roll && w < T.und2, C0 = st ? V(STR + kf(w) - 60 + 30 * hash(S), 26 + 14 * hash(S, 1), (hash(S, 2) - .5) * 50) : V((hash(S) - .5) * 90, P.y + 12 + 26 * hash(S, 1), 46 + 40 * hash(S, 2)), R = (9 + 6 * hash(S, 3)) * (1 - (1 - a) ** 3); for (let i = 0; i < FP; i++) { const y = 1 - 2 * (i + .5) / FP, r = Math.sqrt(1 - y * y), f = i * 2.39996, s = a < .02 ? 0 : 1.1 * (1 - a) ** .7; N4.makeScale(s, s, s); N4.setPosition(C0.x + R * r * Math.cos(f), C0.y + R * y - 4 * a * a, C0.z + R * r * Math.sin(f)); feu.setMatrixAt(b * FP + i, N4); } } feu.instanceMatrix.needsUpdate = true; }
  rueGesicht(w, opt);
}
function rueGesicht(w, opt) {
  const zw = w > T.mk + .5 && w < T.mk + .9, nk = [wt('Like', T.like), wt('Kommentar', T.like), wt('Abo', T.like)].reduce((q, x) => q + (w > x && w < x + .34 ? Math.sin((w - x) / .34 * Math.PI) : 0), 0);
  const m = FIG.mimikSpur(w, [
    [T.war - .3, T.sr1 - .05, { brille: .9, brauen: [1, 1], mund: .7, lidL: 1, lidR: 1, kopf: [-.03, .85, .06 * Math.sin(w * 7)] }], [T.sr1, T.fae - .05, { brille: 1, braue: -.95, lidL: .66, lidR: .66, kopf: [-.05, .13, .03], mund: .02 }], [T.fae, T.brau, { brille: .9, mund: .6, braue: .8, kopf: [0, .8, .08 * Math.sin(w * 7)] }],
    [T.brau, T.also1, { brille: .3, mund: 'rede', braue: .8, kopf: [-.05, .2 * Math.sin(w * 4), .05] }], [T.also1, T.mk - .1, { brille: .8, mund: .6, braue: .7, kopf: [-.04, .15, .08 * Math.sin(w * 5)] }], [T.mk, T.pie - .05, { brille: 1, braue: .75, lidL: .8, lidR: zw ? 0 : .8, mund: w < T.mk + 1 ? 'rede' : .3, kopf: [-.03, .1, zw ? .14 : .03] }], [T.st, T.lae, { brille: .6, mund: .15, braue: -.3, kopf: [.25, .1, .05 * Math.sin(w * 8)] }],
    [T.lae, T.mag, { brille: .9, brauen: [1, 1], mund: .9, lidL: 1, lidR: 1, kopf: [-.05, .8 + .15 * Math.sin(w * 5), .1 * Math.sin(w * 8)] }], [T.mag, T.wei, { brille: 1, brauen: [1, 1], mund: .6, lidL: 1, lidR: 1, blick: [.5 * Math.sin(w * 6), .2], kopf: [-.03, .8 + .4 * Math.sin(w * 5), .08 * Math.sin(w * 9)] }], [T.wei, T.strom, { brille: .9, brauen: [1, 1], mund: .85, lidL: 1, lidR: 1, kopf: [.03, .85, .12 * Math.sin(w * 7)] }], [T.strom, T.ex, { brille: 1, brauen: [1, 1], mund: .75, lidL: 1, lidR: 1, blick: [0, -.5], kopf: [.12, .85, .06 * Math.sin(w * 4)] }], [T.ex, T.und2, { brille: .9, mund: .95, braue: 1, kopf: [-.1, .85, .14 * Math.sin(w * 8)] }],
    [T.und2, T.schw, { brille: 1, braue: -.2, lidL: .7, lidR: .7, mund: .05, kopf: [0, w > T.und2 + .5 ? -.3 : .3, .04] }], [T.schw, T.zet, { brille: 1, braue: .9, mund: .2, blick: [0, -.8], kopf: [.22, .2 * Math.sin(w * 3), .06] }], [T.zet, T.q, { brille: 1, brauen: [1, -.3], mund: .45, lidL: 1, lidR: 1, kopf: [-.25, -.4, .08] }],
    [T.q, T.A - .1, { brille: .9, brauen: [1, .2], mund: 'rede', kopf: [0, .15 * Math.sin(w * 3), .06] }], [T.A, T.B - .1, { brille: .9, brauen: [.9, -.4], mund: .1, blick: [.6, .4], kopf: [-.08, .3, .14] }], [T.B, T.C - .1, { brille: 1, mund: w > T.B + .7 ? .9 : .4, braue: 1, lidL: 1, lidR: 1, kopf: [.05, .35, .05 * Math.sin(w * 12)] }], [T.C, T.D - .1, { brille: .9, brauen: [1, 1], mund: .3, kopf: [-.12, lerp(-.6, .6, clamp((w - T.C) / (T.D - T.C), 0, 1)), .05] }], [T.D, T.ch - .1, { brille: .8, mund: .85, braue: 1, kopf: [-.03, -.4, .1 * Math.sin(w * 7)] }], [T.ch, T.like, { mund: .9, braue: 1, kopf: [-.05, 0, .1 * Math.sin(w * 8)] }], [T.like, T.cr - .1, { brille: .9, mund: .5, braue: .8, kopf: [.16 * nk, 0, .06 * Math.sin(w * 5)] }], [T.cr, 1e3, { brille: .7, mund: 1, braue: 1, lidL: 1, lidR: 1, kopf: [-.05, .1 * Math.sin(w * 8), .12 * Math.sin(w * 11)] }]], { grund: { braue: .3, brille: .6 } });
  rCar.userData.mimik(m); if (walk.visible) walk.userData.mimik(m);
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
const fen = (D, fov = 38, px = -40, seite = 1.05, D2 = D) => u => FIG.kameraGesicht(rCar.userData.rued, { D: lerp(D, D2, ease(u)), fov, seite, px });
const mitR = (a, b, fov, a2 = null, b2 = null) => u => { const o = rCar.position.clone(); return { pos: o.clone().add(a2 ? mix(a, a2, u) : a.clone().lerp(b, .06 * u)), tgt: o.add(b2 ? mix(b, b2, u) : b), fov }; };
const mdR = (a, b, fov, a2 = null) => u => { const o = duCar.position.clone(); return { pos: o.clone().add(a2 ? mix(a, a2, u) : a.clone().lerp(b, .06 * u)), tgt: o.add(b), fov }; };
const ort = (x, a, a2, b, b2, fov) => u => ({ pos: V(x, 0, 0).add(mix(a, a2, u)), tgt: V(x, 0, 0).add(mix(b, b2, u)), fov });
const wel = (a, b, fov, a2 = a) => (u, p, w) => { const o = V(STR + kf(w), 0, 0); return { pos: o.clone().add(mix(a, a2, u)), tgt: o.add(b), fov }; };
const SL = V(...LAD), sl = (a, a2, fov) => u => ({ pos: SL.clone().add(mix(a, a2, u)), tgt: SL.clone().add(V(0, .95, 0)), fov });
const AUF = p => T.heb + .45 + p * .5;   // AUFTAKT: der Kombi hebt ab, in Zeitlupe
const FRAGE = 'Was kostet der E-Platz ohne E-Auto?';   // = pruefungsfrage aus dem Slot
const W1 = (n, ab) => wt(n, ab);
const shots = [
  [0, T.mi, mitR(V(3.5, 1.75, -4.0), V(.15, 1.45, -.2), 42, V(3.0, 1.75, -3.6)), { w: AUF, auf: 1 }],
  [T.mi, W1('achtzehn'), u => ({ pos: V(6.8, .9, -9.0), tgt: V(-.3, rCar.position.y + 1.0, .4), fov: 50 }), { w: AUF, auf: 1, whip: 1 }],
  [W1('achtzehn'), W1('Uhr'), fen(3.0, 40), { w: AUF, auf: 1 }],
  [W1('Uhr'), T.dein, mitR(V(-6.2, 3.4, -9.6), V(.2, 1.2, 2), 52, V(-4.8, 3.2, -9.0)), { w: AUF, auf: 1 }],
  [T.dein, W1('hat'), mdR(V(5.6, 2.0, -4.4), V(.2, 1.15, 0), 44, V(5.0, 1.9, -4.0)), { whip: 1 }],
  [W1('hat'), T.eine, mdR(V(1.5, 2.0, -2.9), V(.05, 1.62, -.3), 38), {}],
  [T.eine, T.war, u => ({ pos: V(-14.4 + .8 * u, 3.3, -2.6), tgt: V(1.5, 1.2, .9), fov: 44 }), {}],
  [T.war, T.da, u => ({ pos: V(6.4, 2.3, -7.4), tgt: V(-2.4 + 1.6 * u, .9, -2.2 + 1.8 * u), fov: 54 }), {}],
  [T.da, T.r1, mdR(V(1.7, 1.95, -2.7), V(.05, 1.62, -.3), 36), {}],
  [T.r1, T.sr1, fen(3.0, 38, -30, 1.1), {}],
  [T.sr1, T.fae, mitR(V(3.35, 2.06, -.86), V(.1, 1.6, -.3), 34), {}],
  [T.fae, T.brau, u => ({ pos: V(-6.4, .95 + .2 * u, -3.0), tgt: V(-1.9, 1.0, .3), fov: 44 }), { whip: 1 }],
  [T.brau, T.brau + .62, u => ({ pos: V(-2.6, 2.5, -1.4 + .4 * u), tgt: V(-4.9, 2.6, 20), fov: 50 }), {}],
  [T.brau + .62, T.also1, ges(3.3, 42, -20, .28, 3.0), { sunN: 1 }],
  [T.also1, W1('Scheiß', T.also1), u => ({ pos: V(-1.0, 9.8 - .5 * u, -7.6), tgt: V(-.3, .2, -1.7), fov: 46 }), { whip: 1 }],
  [W1('Scheiß', T.also1), T.mk, ges(4.4, 44, -190, .15, 4.0), {}],
  [T.mk, T.pie, ges(3.0, 40, -130, .1, 2.85), {}],
  [T.pie, T.kab, sl(V(-1.6, 1.7, -5.2), V(-1.3, 1.65, -4.7), 42), { whip: 1 }],
  [T.kab, T.st, sl(V(-.7, 1.5, -3.7), V(-.5, 1.5, -3.3), 42), {}],
  [T.st, T.ausp, u => ({ pos: V(-6.3 + .3 * u, 1.7, -3.0), tgt: V(-3.0, .48, .5), fov: 46 }), { whip: 1 }],
  [T.ausp, T.lae, u => ({ pos: V(-4.7, .95, -1.75 + .15 * u), tgt: V(-2.75, .0, .4), fov: 44 }), {}],
  [T.lae, W1('wirklich'), u => ({ pos: V(-5.1, 1.1, -2.1 + .3 * u), tgt: V(-2.7, .05, .4), fov: 46 }), {}],
  [W1('wirklich'), T.leu, sl(V(-.7, 1.5, -3.8), V(-.5, 1.5, -3.4), 42), {}],
  [T.leu, T.leu + .7, mitR(V(5.8, 1.9, -5.8), V(.1, 1.15, 0), 42, V(5.2, 1.8, -5.3)), { whip: 1 }],
  [T.leu + .7, T.mag, fen(2.9, 38, -30, 1.08), {}],
  [T.mag, T.magn, mitR(V(3.3, 2.05, -1.1), V(.1, 1.62, -.3), 36), {}],
  [T.magn, T.kle, u => ({ pos: V(3.6 + .3 * u, 1.9, 6.4), tgt: V(8.0, .55, 11.2), fov: 48 }), {}],
  [T.kle, T.ekw, u => ({ pos: V(3.4, 3.5, 2.9), tgt: V(7.2, 1.0, 10.6), fov: 56 }), { whip: 1 }],
  [T.ekw, W1('dran'), mitR(V(-3.6, 2.2, -5.8), V(-.1, 1.35, 0), 46, V(-3.2, 2.1, -5.2)), {}],
  [W1('dran'), T.wei, mitR(V(3.9, 2.0, -3.4), V(.25, 1.5, -.3), 42), {}],
  [T.wei, W1('weiter'), sl(V(-.7, 1.5, -3.7), V(-.5, 1.5, -3.3), 42), { whip: 1 }],
  [W1('weiter'), T.heb, mitR(V(4.6, .6, -4.4), V(.2, 1.2, 0), 44), {}],
  [T.heb, W1('ab', T.heb), u => ({ pos: V(6.4, .7, -7.6), tgt: V(0, rCar.position.y + 1.1, 0), fov: 48 }), { whip: 1 }],
  [W1('ab', T.heb), T.strom, u => ({ pos: V(-13.0, 1.5, -4.4), tgt: V(-2.5, 2.7 + .6 * u, .3), fov: 54 }), {}],
  [T.strom, T.irg, mitR(V(3.6, 2.2, -3.4), V(.2, 1.55, -.3), 42), { whip: 1 }],
  [T.irg, T.stadt, mitR(V(-5.4, 5.4, -11), V(.6, .6, 6), 54, V(-4.4, 5.2, -10.4)), {}],
  [T.stadt, T.ganze, u => ({ pos: V(-4, 40 + 2 * u, -46), tgt: V(0, 6, 44), fov: 58 }), { whip: 1 }],
  [T.ganze, T.rac, u => ({ pos: V(46 - 4 * u, 27, -18), tgt: V(-26, 3, 74), fov: 56 }), {}],
  [T.rac, T.racl, ort(RAC, V(.5, 2.7, -3.9), V(.4, 2.6, -3.5), V(0, 1.22, 1.4), V(0, 1.22, 1.4), 46), { whip: 1 }],
  [T.racl, T.viel, ort(RAC, V(1.3, 2.1, -1.3), V(1.1, 2.05, -1.1), V(0, 1.42, .95), V(0, 1.42, .95), 48), {}],
  [T.viel, T.zuv, ort(RAC, V(-1.3, 3.0, -2.9), V(-1.1, 2.9, -2.6), V(0, 1.3, 1.0), V(0, 1.3, 1.0), 48), {}],
  [T.zuv, T.roll, ort(RAC, V(.2, 3.0, -3.9), V(.2, 3.1, -4.6), V(0, 1.15, 1.2), V(0, 1.15, 1.2), 46), {}],
  [T.roll, T.kwe, wel(V(17, 1.7, -2.0), V(0, 2.9, .2), 50, V(14, 1.6, -1.8)), { whip: 1 }],
  [T.kwe, T.ex, wel(V(8.5, 6.4, -4.9), V(-3.5, 2.3, 1.4), 54, V(9.5, 6.2, -4.7)), {}],
  [T.ex, T.ex + .75, wel(V(26, 15, .8), V(-8, 3.5, 0), 54, V(23, 13, .8)), { whip: 1 }],
  [T.ex + .75, T.von, mitR(V(5.6, .4, -8.0), V(0, 1.6, .4), 48, V(5.0, .4, -7.4)), {}],
  [T.von, T.dein2, fen(3.1, 42, -230, 1.02), {}],
  [T.dein2, T.surf, mdR(V(6.4, 2.6, -4.6), V(0, 1.0, 0), 46, V(5.8, 2.4, -4.2)), { whip: 1 }],
  [T.surf, W1('dem', T.surf), mdR(V(3.6, 1.3, -5.6), V(.1, .5, 0), 60), {}],
  [W1('dem', T.surf), W1('Hause'), mdR(V(12.5, 1.2, 1.6), V(-2, 1.0, 0), 48, V(11, 1.4, 1.4)), {}],
  [W1('Hause'), T.und2, mdR(V(3.7, 2.7, -2.4), V(.15, 1.4, -.3), 40), {}],
  [T.und2, T.schw, ges(3.3, 40, -140, .1, 3.1), { whip: 1 }],
  [T.schw, T.zet, u => ({ pos: V(4.6, 1.3, -17), tgt: V(0, rCar.position.y * .72 + .6, 0), fov: 48 }), {}],
  [T.zet, T.kommt, u => { const o = walk.position.clone(); return { pos: o.clone().add(V(-1.6, 1.9, -7.6)), tgt: o.add(V(.6, 1.35, 0)), fov: 46 }; }, { whip: 1 }],
  [T.kommt, T.q, u => { const o = drohne.position.clone(); return { pos: o.clone().add(V(-.9, -.5, -4.0 + .4 * u)), tgt: o.add(V(-.3, -1.22, 0)), fov: 42 }; }, {}],
  [T.q, W1('kostet', T.q), mitR(V(3.0, 5.2, -13), V(0, 3.6, 2), 52, V(2.0, 5.0, -12)), { whip: 1 }],
  [W1('kostet', T.q), T.A - .03, ges(4.6, 42, -190, -.2, 4.1), {}],
  [T.A - .03, T.B, ges(4.9, 44, 400, .06, 4.7), { whip: 1 }],
  [T.B, T.C, ges(4.4, 44, 410, .1, 4.1, .1), {}],
  [T.C, T.D, ges(5.2, 44, 400, -.1, 4.9), {}],
  [T.D, T.ch, ges(5.0, 44, 390, -.05, 4.7, -.65), {}],
  [T.ch, T.like, mitR(V(-3.5, 2.4, -15), V(0, 6.6, 2), 54, V(-2.4, 2.6, -13.6)), { whip: 1 }],
  [T.like, W1('und', T.like), ges(4.7, 42, 440, .1, 4.3), { whip: 1 }],
  [W1('und', T.like), T.cr - .1, ges(4.8, 44, 445, -.12, 4.3), {}],
  [T.cr - .1, T.cr + .85, ges(4.4, 46, 470, .05, 5.0), {}],
  [T.cr + .85, PE + 1, mitR(V(4.5, -3.2, -12.5), V(0, 3.4, 1), 56, V(6.5, -4.2, -16)), { whip: 1 }],
];
for (let i = 0; i < shots.length; i++) if (!(shots[i][0] < shots[i][1]) || (i && shots[i][0] !== shots[i - 1][1])) console.log('SCHNITTFOLGE', i, shots[i][0], shots[i][1]);
window.SHOTS = shots.map(s => [s[0], s[1], !!(s[3] || {}).whip]);
function shotAt(p) { for (const s of shots) if (p >= s[0] && p < s[1]) return s; return shots[shots.length - 1]; }
const caps = [
  [T.mi, T.dein, 'MITTWOCH, 18 UHR.', ['18', 'UHR.']], [T.dein, T.eine, 'DEIN E-AUTO HAT NOCH 2 PROZENT.', ['2', 'PROZENT.']], [T.eine, T.war, 'EINE LADESÄULE IST FREI.', ['FREI.']], [T.war, T.da, 'WAR FREI.', ['WAR']], [T.da, T.r1, 'DA PARKT JETZT:', ['JETZT:']], [T.r1, T.sr1, 'RÜDIGER.', ['RÜDIGER.']], [T.sr1, T.fae, 'SCHEISS RÜDIGER.', ['SCHEISS']],
  [T.fae, T.brau, 'RÜDIGER FÄHRT DIESEL.', ['DIESEL.']], [T.brau, T.also1, 'ER BRAUCHT NUR RACLETTE&shy;KÄSE.', ['RACLETTE&shy;KÄSE.']], [T.also1, T.mk, 'ALSO BLOCKIERT SCHEISS RÜDIGER DEN E-PLATZ.', ['SCHEISS', 'E-PLATZ.']], [T.mk, T.pie, 'MERKT DOCH KEINER.', ['KEINER.']],
  [T.pie, T.kab, 'ABER DIE SÄULE PIEPT:', ['PIEPT:']], [T.kab, T.st, 'KABEL FEHLT!', ['FEHLT!']], [T.st, T.lae, 'ALSO STECKT ER ES IN DEN AUSPUFF.', ['AUSPUFF.']], [T.lae, T.leu, 'ABER DER KOMBI LÄDT WIRKLICH.', ['LÄDT', 'WIRKLICH.']], [T.leu, T.mag, 'ALSO LEUCHTET ER!', ['LEUCHTET']],
  [T.mag, T.kle, 'ABER STROM MACHT MAGNETISCH.', ['MAGNETISCH.']], [T.kle, T.wei, 'ALSO KLEBEN ALLE EINKAUFS&shy;WAGEN DRAN.', ['ALLE', 'EINKAUFS&shy;WAGEN']], [T.wei, T.heb, 'ABER ER LÄDT WEITER.', ['WEITER.']], [T.heb, T.strom, 'ALSO HEBT ER AB!', ['HEBT', 'AB!']],
  [T.strom, T.stadt, 'ABER DER STROM MUSS IRGENDWOHIN.', ['STROM']], [T.stadt, T.rac, 'ALSO KRIEGT IHN DIE GANZE STADT.', ['GANZE', 'STADT.']], [T.rac, T.viel, 'ALSO WIRFT JEDER SEIN RACLETTE AN.', ['RACLETTE']], [T.viel, T.roll, 'ABER DAS IST ZU VIEL KÄSE.', ['ZU', 'VIEL', 'KÄSE.']], [T.roll, T.ex, 'ALSO ROLLT EINE KÄSE&shy;WELLE LOS!', ['KÄSE&shy;WELLE']],
  [T.ex, T.dein2, 'DAS IST DAS KÄSE-KRAFTWERK VON RÜDIGER!', ['KÄSE-KRAFTWERK']], [T.dein2, T.surf, 'UND DEIN E-AUTO?', ['DEIN', 'E-AUTO?']], [T.surf, T.und2, 'SURFT AUF DEM KÄSE NACH HAUSE.', ['SURFT', 'KÄSE']], [T.und2, T.schw, 'UND SCHEISS RÜDIGER?', ['SCHEISS']], [T.schw, T.zet, 'SCHWEBT IMMER NOCH.', ['SCHWEBT']], [T.zet, T.kommt, 'ABER DER STRAF&shy;ZETTEL', ['STRAF&shy;ZETTEL']], [T.kommt, T.q, 'KOMMT PER DROHNE.', ['DROHNE.']],
  [T.q, T.ch, 'WAS KOSTET DER E-PLATZ OHNE E-AUTO?', ['KOSTET', 'OHNE']], [T.ch, T.like, 'CHAOS-LEVEL 3.', ['CHAOS-LEVEL', '3.']], [T.like, PE + 1, 'JEDER LIKE, JEDER KOMMENTAR UND JEDES ABO MACHT RÜDIGER MORGEN NOCH CRAZIER.', ['LIKE,', 'KOMMENTAR', 'ABO', 'CRAZIER.']],
];
function brand() { ctx.save(); ctx.font = `900 30px ${FONT}`; ctx.textBaseline = 'middle'; const a = 'FAKTENFABRIK', b = 'RÜDIGER'; const wa = ctx.measureText(a).width, wb = ctx.measureText(b).width; const x = W / 2 - (wa + wb + 70) / 2, y = 205;
  roundRect(x - 18, y - 26, wa + 36, 52, 14); ctx.fillStyle = 'rgba(20,23,31,0.82)'; ctx.fill(); ctx.fillStyle = '#ffd33d'; ctx.fillText(a, x, y + 1); roundRect(x + wa + 34, y - 26, wb + 36, 52, 14); ctx.fillStyle = '#ff7a12'; ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillText(b, x + wa + 52, y + 1); ctx.restore(); }

const ladung = w => w < T.lae ? 0 : w < T.wei ? Math.round(100 * ((w - T.lae) / (T.wei - T.lae)) ** .8) : w < T.strom ? Math.round(lerp(100, 999, ((w - T.wei) / (T.strom - T.wei)) ** 1.6)) : Math.round(lerp(999, 99999, Math.min(1, (w - T.strom) / (T.q - T.strom)) ** 1.8));
function drawLabels(p, w) {
  let al; const WH = ['#ffffff', '#1a1a1a'], RD = '#e8312a', BL = '#1b4fa0', GE = ['#ffd33d', '#1a1a1a'], GR = '#1f9d4a', on = (a, b, txt, y, s, ...c) => { if ((al = popA(p, a, b)) > 0) label(txt, W / 2, y, s * popS(p, a), al, ...c); };
  if (p < T.fae) frageSchild(p, T.dein);
  if (p >= T.fae && p < T.q) label('CHAOS-LEVEL 3', 210, 290, 34, Math.min(1, (p - T.fae) / .3), '#ff7a12');
  if (p >= T.lae && p < T.q) label('LADUNG ' + ladung(p).toLocaleString('de-DE') + ' %', W - 230, 290, 34, Math.min(1, (p - T.lae) / .3), ladung(p) > 100 ? RD : GR);
  if ((al = popA(p, T.dein + .05, T.eine)) > 0) { const [x, y] = project(duCar.position.clone().add(V(-.1, 2.5, 0))); label('DU', x, clamp(y, 480, 1050), 60 * popS(p, T.dein + .05), al, RD); }
  on(wt('zwei'), T.eine, 'AKKU: 2 %', 486, 88, RD); on(wt('frei'), T.war, 'FREI!', 486, 110, GR); on(T.war + .55, T.da, 'QUIIIETSCH!', 486, 92, ...GE); on(T.da + .1, T.r1, '„Hä?“', 486, 96, ...WH); on(T.r1 + .15, T.sr1, '„Moin!“', 486, 88, ...WH);
  on(T.fae + .3, T.brau, 'BRUMMM!', 440, 100, '#2b2624'); on(T.brau + .7, T.also1, '„Bin gleich weg!“', 430, 62, ...WH); on(wt('E-Platz'), T.mk, 'NUR FÜR E-AUTOS', 430, 68, GR); on(T.mk, T.pie, '„Merkt doch keiner.“', 418, 52, ...WH);
  on(T.pie + .25, T.kab, 'PIEP! PIEP!', 440, 96, RD); on(T.ausp + .1, T.lae, 'PLOPP!', 440, 110, ...GE); on(T.lae + .1, wt('wirklich'), 'BZZZT!', 440, 116, BL); on(T.leu + .7, T.mag, '„Oh!“', 440, 96, ...WH);
  on(T.magn, T.kle, 'KLAPPER!', 440, 96, ...GE); on(T.kle + .3, T.ekw, 'WUSCH!', 440, 110, BL); on(T.ekw + .1, wt('dran'), 'KLONK! KLONK!', 440, 82, ...GE); on(wt('dran') + .05, T.wei, '„Meine!“', 440, 88, ...WH); on(wt('weiter'), T.heb, 'WUMMM …', 440, 96, RD); on(wt('ab', T.heb), T.strom, 'ER FLIEGT!', 440, 96, ...GE);
  on(T.strom + .15, T.irg, '„Äh …“', 440, 90, ...WH); on(T.stadt + .3, T.rac, 'KLICK! KLICK! KLICK!', 440, 68, ...GE); on(T.racl, T.viel, 'BRUTZEL!', 440, 100, '#ff7a12'); on(T.zuv, T.roll, 'BLUBB! BLUBB!', 440, 86, ...GE); on(T.kwe, T.ex, 'SCHWAPP!', 440, 104, RD);
  on(T.ex + .1, T.von, 'KÄSE-KRAFTWERK', 440, 74, ...GE); on(T.von, T.dein2, '„Nachschlag?“', 440, 76, ...WH); on(T.surf, T.und2, 'JUHUUU!', 440, 106, BL); on(T.und2 + .35, T.schw, '„Merkt … doch keiner?“', 418, 50, ...WH); on(T.zet + .4, T.kommt, 'SURRR …', 440, 88, BL);
  if (p >= T.q && p < T.ch) label('PRÜFUNGSFRAGE', W / 2, 388, 62, Math.min(1, (p - T.q) / .18), '#ffd33d', '#1a1a1a');
  if ((al = popA(p, T.ch, T.like)) > 0) { label('CHAOS-LEVEL 3', W / 2, 322, 66 * popS(p, T.ch), al, '#ff7a12'); label('Noch 759 Punkte bis Level 4 · Stand 29.12.', W / 2, 430, 36, al, ...WH); }
  if ((al = popA(p, T.like, PE + 1)) > 0) { label('Morgen: Chaos-Level 4?', W / 2, 322, 54 * popS(p, T.like), al, '#ff7a12'); label('👍 Like · 💬 Kommentar · ➕ Abo', W / 2, 420, 38, al, ...WH); }
  if (p < T.A - .02 || p > T.mach) return; let oy = 770;
  for (const [ts, k, txt] of [[T.A, 'A', '55 Euro'], [T.B, 'B', 'Eine Kugel Strom'], [T.C, 'C', '15 Euro'], [T.D, 'D', 'Frag Rüdiger']]) {
    if (p < ts) { oy += 112; continue; } const a = Math.min(1, (p - ts) / .18); ctx.save(); ctx.globalAlpha = a; const x0 = 90, w = W - 260, h = 96, yy = oy + (1 - a) * 20;
    roundRect(x0, yy, w, h, 26); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 4; ctx.fillStyle = 'rgba(255,255,255,0.97)'; ctx.fill(); ctx.shadowColor = 'transparent'; roundRect(x0 + 14, yy + 14, 68, 68, 18); ctx.fillStyle = '#ff7a12'; ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = `900 46px ${FONT}`; ctx.textBaseline = 'middle'; ctx.textAlign = 'center'; ctx.fillText(k, x0 + 48, yy + h / 2 + 2); ctx.textAlign = 'left'; ctx.fillStyle = '#1a1a1a'; ctx.font = `800 40px ${FONT}`; ctx.fillText(txt, x0 + 104, yy + h / 2 + 2, w - 124); ctx.restore(); oy += 112; }
}


window.renderFrame = function (t) {
  const p = t * SPEED, s = shotAt(p), opt = s[3] || {}, w = opt.w ? opt.w(p) : p;
  hemi.intensity = 1.25; sun.intensity = 1.9;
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