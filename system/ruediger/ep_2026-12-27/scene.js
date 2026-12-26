// Rüdiger als Prüfungsfrage (T14), Folge 12 für den 27.12.2026: Parken auf dem Standstreifen (Standstreifen-Fest). Figuren v5. Vorlage: ep_vorlage_pruefung.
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
{ const c = document.createElement('canvas'); c.width = 8; c.height = 512; const g = c.getContext('2d'), v = g.createLinearGradient(0, 0, 0, 512); for (const [q, f] of [[0, '#5f8fd0'], [.32, '#a9b6e0'], [.52, '#f3c0ae'], [.66, '#ffc58c'], [1, '#ffdca8']]) v.addColorStop(q, f); g.fillStyle = v; g.fillRect(0, 0, 8, 512); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; scene.background = t; }
scene.fog = new THREE.Fog('#f6c7a4', 130, 620);
const camera = new THREE.PerspectiveCamera(38, W / H, 0.5, 3000);
const hemi = new THREE.HemisphereLight('#ffe9dc', '#a89a86', 1.45); scene.add(hemi);
const sun = new THREE.DirectionalLight('#ffd2a0', 2.8);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.4; sun.shadow.radius = 3;
scene.add(sun); scene.add(sun.target);

const C = buildCityFns(THREE, scene);
const { lam, rnd } = C;
C.buildGround(1000, 0, 6000);
scene.traverse(o => { const c = o.material && o.material.color; if (c && c.getHexString() === '8fbf5a') c.set('#97a05a'); });
FIG.umgebung(renderer, scene, .5);
// ---------- Zeiten: P = Sekunde in der Aufnahme (vo.mp3), Videozeit = P / SPEED
const EP = new URLSearchParams(location.search).get('ep') || 'ep_2026-12-27';
const WD = (await (await fetch(`./${EP}/words.json`)).json()).words.filter(w => !/[\[\]]/.test(w.text));
const nrm = s => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const wt = (w, ab = 0, n = 0) => { let k = 0; for (const q of WD) if (q.start >= ab && nrm(q.text).startsWith(nrm(w)) && k++ === n) return q.start; throw new Error('Wort fehlt: ' + w); };
const wx = (w, ab = 0) => { for (const q of WD) if (q.start >= ab && nrm(q.text) === nrm(w)) return q.start; throw new Error('Wort fehlt: ' + w); };
const SPEED = 1.06, HALT = 2.0, PV = WD[WD.length - 1].end, DUR = Math.round((PV / SPEED + HALT) * 30) / 30, PE = DUR * SPEED;
const T = {};
T.so = wt('Sonntag'); T.se = wt('sechzehn'); T.aut = wt('Autobahn'); T.du = wx('Du'); T.und = wx('Und', T.du); T.r1 = wt('Rüdiger', T.und); T.sr1 = wt('Scheiß'); T.ruh = wt('Rüdiger', T.sr1, 1); T.hu = wt('Hunger'); T.ra = wx('Aber', T.hu); T.weit = wt('weit');
T.pa = wx('Also', T.ra); T.sts = wt('Standstreifen', T.pa); T.gr = wx('Und', T.sts); T.mk = wt('Merkt'); T.rauch = wx('Aber', T.mk); T.dein = wx('dein', T.rauch); T.best = wx('Also', T.dein); T.wu = wt('Wurst'); T.alle = wx('Also', T.wu); T.stau = wt('Stau', T.alle);
T.wo = wx('Aber', T.stau); T.holt = wx('Also', T.wo); T.bb = wt('Bierbänke', T.holt); T.mus = wx('Aber', T.bb); T.kap = wx('Also', T.mus); T.bk = wt('Blaskapelle'); T.ki = wx('Aber', T.bk); T.rad = wx('Also', T.ki); T.rr = wt('Riesenrad'); T.pol = wx('Aber', T.rr); T.po2 = wt('Polizei'); T.schn = wx('Und', T.po2); T.band = wx('Band', T.schn);
T.ex = wx('Das', T.band); T.fest = wt('Standstreifen', T.ex); T.von = wx('von', T.fest); T.st2 = wx('Und', T.von); T.weg = wx('Ist', T.st2); T.kein = wx('Aber', T.weg); T.und2 = wx('Und', T.kein); T.hg = wt('Hängt', T.und2); T.zet = wx('Mit', T.hg); T.ohn = wx('Ohne', T.zet);
T.q = wx('Also', T.ohn); T.A = wx('A', T.q); T.B = wx('B', T.A); T.C = wx('C', T.B); T.D = wx('D', T.C); T.ch = wt('Chaos'); T.like = wt('Jeder', T.ch); T.mach = wt('macht', T.like); T.cr = wt('crazier');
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
const X0 = 200;   // Rüdigers Grillplatz
// ---------- Autobahn bei Sonnenuntergang (Fahrtrichtung +x; rechts = +z). Unsere Fahrbahn z 0.6..9.0, Gegenfahrbahn z -0.6..-9.0
const LZ = { L: 2.5, R: 6.2 }, HOCH = 11;
{ const asph = lam('#5a5a60'), m = new THREE.Matrix4();
  for (const s of [1, -1]) { const a = new THREE.Mesh(new THREE.BoxGeometry(2900, .1, 8.6), asph); a.position.set(1150, .01, s * 4.8); a.receiveShadow = true; scene.add(a);
    const sh = new THREE.Mesh(new THREE.BoxGeometry(2900, .08, s > 0 ? 3.8 : 1.6), lam('#6c6c70')); sh.position.set(1150, .005, s > 0 ? 10.8 : -9.9); sh.receiveShadow = true; scene.add(sh);
    for (const z of [.85, 8.85]) { const l = new THREE.Mesh(new THREE.BoxGeometry(2900, .02, .18), new THREE.MeshBasicMaterial({ color: '#f2eee6' })); l.position.set(1150, .07, s * z); scene.add(l); } }
  const dash = new THREE.InstancedMesh(new THREE.BoxGeometry(6, .02, .16), new THREE.MeshBasicMaterial({ color: '#f2eee6' }), 330); let k = 0;
  for (let x = -300; x < 2600; x += 18) for (const s of [1, -1]) { if (k >= 330) break; m.makeTranslation(x, .07, s * 4.35); dash.setMatrixAt(k++, m); } dash.count = k; scene.add(dash);
  const mg = new THREE.Mesh(new THREE.BoxGeometry(2900, .12, 1.1), lam('#7f8a50')); mg.position.set(1150, .03, 0); scene.add(mg);
  for (const z of [.25, -.25]) { const pl = mesh(new THREE.BoxGeometry(2900, .32, .06), new THREE.MeshStandardMaterial({ color: '#c7ccd2', metalness: .7, roughness: .35 })); pl.position.set(1150, .62, z); scene.add(pl); }
  const pf = new THREE.InstancedMesh(new THREE.BoxGeometry(.1, .7, .1), lam('#8b9097'), 740); k = 0; for (let x = -300; x < 2600 && k < 740; x += 4) { m.makeTranslation(x, .4, 0); pf.setMatrixAt(k++, m); } pf.count = k; scene.add(pf);
  const N = 1300, tg = new THREE.InstancedMesh(new THREE.ConeGeometry(1.6, 4.2, 9), lam('#ffffff'), N), kr = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1.25, 1), lam('#ffffff'), N), st = new THREE.InstancedMesh(new THREE.CylinderGeometry(.16, .22, 2.4, 7), lam('#6b4a30'), N * 2), q = new THREE.Quaternion(), z0 = new THREE.Matrix4().makeScale(0, 0, 0), GR = ['#2f5a3c', '#3b6a3a', '#47703a', '#2b5046'], BR = ['#8a6a4c', '#9a7448', '#7b5d48', '#a08458'];
  for (let i = 0; i < N * 2; i++) { const s = 1.0 + 1.0 * rnd(), side = i % 2 ? 1 : -1, x = -300 + rnd() * 2900, z = side * (21 + Math.pow(rnd(), 1.3) * 95 + (side > 0 && x > X0 - 45 && x < X0 + 75 ? 14 : 0)), nd = i < N, im = nd ? tg : kr, j = nd ? i : i - N; m.compose(V(x, (nd ? 3.1 : 2.9) * s, z), q, V(s, s, s)); im.setMatrixAt(j, m); im.setColorAt(j, new THREE.Color((nd ? GR : BR)[i % 4])); m.compose(V(x, 1.1 * s, z), q, V(s, s, s)); st.setMatrixAt(i, m); }
  tg.castShadow = kr.castShadow = true; scene.add(tg, kr, st);
  // Stadt am Horizont
  const ft = canvasTex(128, 256, (g, w, h) => { g.fillStyle = '#d3b0a4'; g.fillRect(0, 0, w, h); for (let y = 0; y < 14; y++) for (let x = 0; x < 6; x++) { g.fillStyle = (x * 7 + y * 13 + x * y) % 5 < 2 ? '#ffe39a' : '#8f7f92'; g.fillRect(9 + x * 20, 10 + y * 17, 12, 10); } });
  const hs = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial({ map: ft, emissive: '#ffffff', emissiveMap: ft, emissiveIntensity: .42 }), 260); for (let i = 0; i < 260; i++) { const w = 14 + rnd() * 14, h = 16 + rnd() * 52; m.compose(V(-200 + rnd() * 2700, h / 2, (i % 2 ? 1 : -1) * (170 + rnd() * 120)), q, V(w, h, w)); hs.setMatrixAt(i, m); hs.setColorAt(i, new THREE.Color(['#ffd9c0', '#f1c2b4', '#e8cdb0', '#d9b8c8'][i % 4])); } scene.add(hs);
  for (let i = 0; i < 90; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, color: ['#ffd8c4', '#ffe9d6', '#f7bfae'][i % 3], transparent: true, opacity: .8, depthWrite: false, fog: false })); const w = 26 + rnd() * 40; s.scale.set(w, w * .34, 1); s.position.set(-250 + Math.floor(i / 3) * 90 + (i % 3) * 16, 40 + rnd() * 45 + (i % 3) * 3, (Math.floor(i / 3) % 2 ? 1 : -1) * (90 + rnd() * 80)); scene.add(s); } }
// ---------- Fahrzeuge und Rüdiger
const rCar = FIG.kombi(); scene.add(rCar);
const walk = FIG.ruedigerZuFuss(); scene.add(walk);
{ const R = new FIG.Bau(), pw = [[.72, .375, .02], [.86, .445, .06], [1.02, .465, .08], [1.18, .425, .04], [1.32, .335, 0], [1.42, .235, -.02]]; R.add('stoff', FIG.mantel(pw, { zs: 1.12, gap: .95, nh: 48, np: 60, farbe: h => (h > .3 && h < .42) || (h > .58 && h < .7) ? '#eef4f2' : '#d6f51e' }), null); const g = new THREE.Group(); R.fertig(g); g.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.side = THREE.DoubleSide; } }); rCar.userData.rued.add(g); walk.userData.oben.add(g.clone()); }   // Level 3: zweite Warnweste
const duCar = FIG.wagen({ farbe: '#b8140e', dach: -1.15, holz: false, traeger: false, kz: 'DU 1', lehne: .4, kopfst: false }); scene.add(duCar);
{ const d = FIG.person({ i: 6 }); d.scale.setScalar(.9); d.position.set(0, .04, -.35); d.userData.leg.forEach(l => l.visible = false); d.userData.arm.forEach(a => a.rotation.z = 1.25); duCar.add(d); duCar.userData.du = d; }
const NS = 124, VK = FIG.verkehr(NS + 12);
scene.add(VK.g); const FARB = ['#d9483b', '#2f6fd6', '#e9ebee', '#3a3f46', '#e8a13a', '#8d949c', '#1f7a5a', '#f4f4f2', '#7d1f2a', '#24406b'];
const KN = 300, konf = new THREE.InstancedMesh(new THREE.PlaneGeometry(.2, .12), new THREE.MeshBasicMaterial({ color: '#fff', side: THREE.DoubleSide }), KN), kB = Array.from({ length: KN }, (_, i) => { konf.setColorAt(i, new THREE.Color(PAL[i % 8])); return [-16 + rnd() * 34, rnd() * 12, -4 + rnd() * 12, rnd() * 6.3, .8 + rnd()]; }); konf.frustumCulled = false; scene.add(konf);
// ---------- Orte auf dem Fest
const XD = X0 - 1, ZS = 10.7, XK = X0 + 7.6, GX = X0 + 1.5, GZ = 10.15;   // DU, Standstreifen, Kombi geparkt, Grill
const RX = X0 + 17, RZ = 18, RW = .72, RAD = 8.6, HUB = 11.7;   // Riesenrad (RW = Drehung der Radebene)
const RB = (a, b, c, r = .04) => new RoundedBoxGeometry(a, b, c, 2, r), CY = (a, b, h, n = 20) => new THREE.CylinderGeometry(a, b, h, n);
const HOLZ = '#c58a4a', RO = '#d8322a', WS = '#f6f3ea', GELB = '#ffcf1f', MESS = '#e6b43a';
// Leitplanke rechts, am Fest offen
{ const m = new THREE.MeshStandardMaterial({ color: '#c7ccd2', metalness: .7, roughness: .35 }); for (const [a, b] of [[-300, X0 - 7.5], [X0 + 34, 2600]]) { const p = mesh(new THREE.BoxGeometry(b - a, .32, .06), m); p.position.set((a + b) / 2, .62, 12.95); scene.add(p); } for (let x = X0 - 120; x < X0 + 160; x += 4) { if (x > X0 - 7.5 && x < X0 + 34) continue; const p = mesh(new THREE.BoxGeometry(.1, .7, .1), '#8b9097'); p.position.set(x, .35, 13.02); scene.add(p); } }
// Schild „Raststätte 40 km“
const raste = new THREE.Group(); scene.add(raste); { const t = canvasTex(1000, 760, (g, w, h) => { g.fillStyle = '#1450a8'; rr(g, 0, 0, w, h, 60); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 18; rr(g, 26, 26, w - 52, h - 52, 44); g.stroke(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 132px ${FF}`; g.fillText('Raststätte', w / 2, 180); g.font = `900 250px ${FF}`; g.fillText('40 km', w / 2, 400); g.save(); g.translate(w / 2, 615); g.lineCap = 'round'; g.strokeStyle = '#fff'; g.lineWidth = 22; for (const s of [-60, 60]) { g.beginPath(); g.moveTo(s, -80); g.lineTo(s, 80); g.stroke(); } g.lineWidth = 12; for (const s of [-86, -60, -34]) { g.beginPath(); g.moveTo(s, -84); g.lineTo(s, -34); g.stroke(); } g.beginPath(); g.ellipse(72, -40, 26, 46, 0, 0, 7); g.fill(); g.restore(); }); const s = tafel(t, 5.4, 4.1); s.position.y = 4.9; s.rotation.y = -Math.PI / 2; raste.add(s); for (const z of [-1.9, 1.9]) { const p = mesh(CY(.12, .12, 5, 12), '#9aa1a9'); p.position.set(.12, 2.5, z); raste.add(p); } raste.position.set(X0 + 46, 0, 16.5); }
// Warndreieck
const dreieck = new THREE.Group(); scene.add(dreieck); { const B = new FIG.Bau(), e = [0, 1, 2].map(i => V(0, .5 + .5 * Math.sin(Math.PI / 2 + i * 2.0944), .5 * Math.cos(Math.PI / 2 + i * 2.0944))); for (let i = 0; i < 3; i++) B.add('glanz', FIG.schlauch([e[i], e[(i + 1) % 3]], [.075], { n: 6, m: 2 }), '#e8231c'); B.add('metall', RB(.5, .04, .5, .01), '#8b9097', { p: V(0, .05, 0) }); B.fertig(dreieck); dreieck.scale.setScalar(1.15); dreieck.position.set(X0 - 16.5, 0, 11.7); }
// Bratwurst im Brötchen
function wurst(k = 1) { const g = new THREE.Group(), B = new FIG.Bau(); B.add('matt', new THREE.CapsuleGeometry(.075, .2, 6, 14), '#e2b06a', { p: V(0, -.03, 0), r: [0, 0, Math.PI / 2], s: [1, 1, 1.1] }).add('lack', FIG.schlauch([V(-.23, .02, 0), V(-.12, .012, 0), V(.12, .012, 0), V(.23, .02, 0)], [.02, .05, .05, .02], { n: 12, m: 16 }), '#9a4a22').add('lack', FIG.schlauch(Array.from({ length: 9 }, (_, i) => V(-.17 + i * .0425, .066, i % 2 ? .02 : -.02)), [.013], { n: 6, m: 24 }), '#f4c21c'); B.fertig(g); g.scale.setScalar(k); return g; }
// ---------- Grill
const grill = new THREE.Group(); scene.add(grill); { const B = new FIG.Bau(), pr = []; for (let i = 0; i <= 10; i++) { const a = i / 10 * Math.PI / 2; pr.push(new THREE.Vector2(.62 * Math.sin(a), -.42 * Math.cos(a))); } B.add('lack', new THREE.LatheGeometry(pr, 36), '#23262c', { p: V(0, .98, 0) }).add('metall', new THREE.TorusGeometry(.62, .035, 10, 40), '#c9ced4', { p: V(0, .98, 0), r: [Math.PI / 2, 0, 0] }); for (let i = -6; i <= 6; i++) { const l = 2 * Math.sqrt(.36 - (i * .09) ** 2); B.add('metall', CY(.01, .01, l, 6), '#aab0b7', { p: V(i * .09, .99, 0), r: [Math.PI / 2, 0, 0] }); } for (let i = 0; i < 3; i++) { const a = i * 2.094 + .5; B.add('metall', FIG.schlauch([V(.3 * Math.cos(a), .64, .3 * Math.sin(a)), V(.6 * Math.cos(a), 0, .6 * Math.sin(a))], [.03], { n: 8, m: 3 }), '#9aa1a9'); } B.add('metall', RB(.5, .04, .4), HOLZ, { p: V(.88, .96, 0) }); B.fertig(grill); const W = new FIG.Bau(); for (let i = 0; i < 7; i++) { const x = -.42 + i * .14, l = .16; W.add('lack', FIG.schlauch([V(x, 1.04, -l - .05), V(x, 1.055, -l + .06), V(x, 1.055, l - .06), V(x, 1.04, l + .05)], [.02, .05, .05, .02], { n: 12, m: 14 }), i % 2 ? '#a14e24' : '#8a3f1c'); } grill.userData.w = W.fertig(); grill.add(grill.userData.w); const glut = new THREE.Mesh(new THREE.CircleGeometry(.56, 30), new THREE.MeshBasicMaterial({ color: '#ff6a1a' })); glut.rotation.x = -Math.PI / 2; glut.position.y = .9; grill.add(glut); grill.position.set(GX, 0, GZ); }
const flamTex = canvasTex(128, 192, g => { const f = (k, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(64, 190 - 180 * k); g.bezierCurveTo(64 + 24 * k, 190 - 110 * k, 64 + 62 * k, 190 - 90 * k, 64 + 44 * k, 190 - 24 * k); g.bezierCurveTo(64 + 30 * k, 194, 64 - 30 * k, 194, 64 - 44 * k, 190 - 24 * k); g.bezierCurveTo(64 - 62 * k, 190 - 70 * k, 64 - 14 * k, 190 - 100 * k, 64, 190 - 180 * k); g.fill(); }; g.filter = 'blur(2px)'; f(1, '#ff5a12'); f(.74, '#ff9a1f'); f(.46, '#ffe06a'); });
const flammen = Array.from({ length: 16 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: flamTex, transparent: true, depthWrite: false, fog: false })); s.center.set(.5, .04); scene.add(s); return s; });
const rauch = Array.from({ length: 46 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, color: '#f2f0ee', transparent: true, depthWrite: false })); scene.add(s); return s; });
const stapel = new THREE.Group(); { const B = new FIG.Bau(); for (let i = 0; i < 4; i++) B.add('matt', RB(3.4, .07, .5), i % 2 ? '#e9a13c' : '#d98f2c', { p: V(0, .06 + i * .13, 0) }).add('metall', RB(.08, .06, .42), '#2f6b4a', { p: V(1.2, .12 + i * .13, 0) }).add('metall', RB(.08, .06, .42), '#2f6b4a', { p: V(-1.2, .12 + i * .13, 0) }); B.fertig(stapel); } scene.add(stapel);
const zange = new THREE.Group(); { const B = new FIG.Bau(); for (const s of [1, -1]) B.add('metall', FIG.schlauch([V(-.08, s * .012, 0), V(.2, s * .05, 0), V(.44, s * .02, 0)], [.014, .012, .02], { n: 8, m: 10 }), '#dfe4e8'); B.fertig(zange); } walk.userData.halte(0, zange, .03);
const rWurst = wurst(1.15); scene.add(rWurst); const duWurst = wurst(1.1); duCar.add(duWurst);
// ---------- „1 WURST“-Schilder über dem Stau
const wTex = schild('1 WURST!', 700, 260, 150, '#fff6da', '#b3271e', '#d8322a'), WN = 44, wS = Array.from({ length: WN }, () => { const g = new THREE.Group(), t = tafel(wTex, 1.75, .65); t.position.y = 1.15; g.add(t); const p = mesh(CY(.035, .035, 1.0, 8), HOLZ); p.position.y = .4; g.add(p); scene.add(g); return g; });
// ---------- Bierbänke mit Gästen
const SETS = [[-5.2, 15.6], [0.2, 15.6], [5.6, 15.6], [-2.6, 19.6], [2.9, 19.6], [8.3, 19.8]], sets = [], gast = [];
SETS.forEach(([x, z], k) => { const g = new THREE.Group(), B = new FIG.Bau(); B.add('matt', RB(4.2, .07, .8), '#e9a13c', { p: V(0, .92, 0) }); for (const s of [1, -1]) B.add('matt', RB(4.2, .07, .36), '#e9a13c', { p: V(0, .5, s * .92) }); for (const x2 of [-1.6, 1.6]) { B.add('metall', RB(.06, .9, .6), '#2f6b4a', { p: V(x2, .46, 0) }); for (const s of [1, -1]) B.add('metall', RB(.06, .48, .28), '#2f6b4a', { p: V(x2, .25, s * .92) }); } for (let i = 0; i < 3; i++) B.add('glanz', CY(.085, .075, .2, 16), '#f0a92a', { p: V(-1.3 + i * 1.2, 1.06, -.12) }).add('matt', CY(.088, .088, .05, 16), '#ffffff', { p: V(-1.3 + i * 1.2, 1.18, -.12) }).add('matt', CY(.17, .15, .03, 20), '#ffffff', { p: V(-.8 + i * 1.2, .97, .08) }); B.fertig(g); g.position.set(X0 + x, 0, z); scene.add(g); sets.push(g);
  for (let j = 0; j < 4; j++) { const vorn = j === 3, i = gast.length, p = FIG.person({ i: 40 + i * 3 + k, q: .5 }); p.userData.sitz = [X0 + x + (vorn ? -.9 + .9 * (k % 3) : -1.35 + j * 1.3), z + (vorn ? -.95 : .95), vorn ? -Math.PI / 2 : Math.PI / 2]; const w = wurst(1.05); w.position.set(.1, -.72, .02); w.rotation.set(0, Math.PI / 2, 0); p.userData.arm[0].add(w); p.userData.w = w; p.userData.set = k; scene.add(p); gast.push(p); } });
const erna = FIG.erna({ roll: false }); scene.add(erna); const eWurst = wurst(1.35); erna.add(eWurst); eWurst.position.set(.5, 1.45, .02); eWurst.rotation.y = .5;
const kinder = [0, 1, 2].map(k => { const p = FIG.person({ i: 5 + k * 4, kind: true, q: 1, mund: { hoch: -.16, w: .26, h: .1 }, braue: .35 }); scene.add(p); return p; }); const kBank = mesh(RB(3, .09, .4), '#e9a13c'); kBank.position.set(X0 + 9.2, .38, 14.6); scene.add(kBank);
// ---------- Blaskapelle
const kap = [], buehne = new THREE.Group(); scene.add(buehne); { const B = new FIG.Bau(); B.add('matt', RB(8.6, .5, 3.6, .06), HOLZ, { p: V(0, .25, 0) }).add('matt', RB(8.7, .52, .1), RO, { p: V(0, .25, -1.82) }); B.fertig(buehne); buehne.position.set(X0 - 13.5, 0, 17); const t = tafel(schild('BLASKAPELLE STAU', 1300, 170, 116, RO, '#ffffff'), 4.4, .46); t.rotation.y = Math.PI; t.position.set(0, .26, -1.9); buehne.add(t);
  const trichter = (g, p, r, h, R0, d) => { const pr = []; for (let i = 0; i <= 14; i++) { const u = i / 14; pr.push(new THREE.Vector2(R0 + (r - R0) * Math.pow(u, 3.2), h * u)); } g.add('metall', new THREE.LatheGeometry(pr, 30), MESS, { m: new THREE.Matrix4().compose(p, new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize()), V(1, 1, 1)) }); };
  for (let k = 0; k < 5; k++) { const p = FIG.person({ i: 60 + k * 7, jacke: RO, hose: '#22252b', muetze: false, schal: false, glatt: true, q: 1 }), I = new THREE.Group(), B = new FIG.Bau(), H = new FIG.Bau(); H.add('matt', CY(.3, .3, .16, 26), '#2f6b4a', { p: V(-.03, .24, 0) }).add('matt', CY(.42, .42, .03, 28), '#2f6b4a', { p: V(-.03, .17, 0) }).add('matt', FIG.schlauch([V(-.1, .3, -.28), V(-.2, .55, -.34), V(-.3, .72, -.3)], [.03, .07, .015], { n: 8, m: 10 }), '#ffffff'); H.fertig(p.userData.kopf);
    if (k === 2) { trichter(B, V(.32, 1.35, .28), .62, 1.0, .1, V(.15, 1, .12)); B.add('metall', FIG.schlauch(Array.from({ length: 13 }, (_, i) => { const a = i / 12 * Math.PI * 1.9; return V(.42 + .05 * Math.sin(i), 1.15 + .34 * Math.sin(a), .34 * Math.cos(a)); }), [.075], { n: 12, m: 44 }), MESS).add('metall', FIG.schlauch([V(.42, 1.4, -.1), V(.44, 1.62, -.06), V(.3, 1.74, 0)], [.035], { n: 8, m: 12 }), MESS); }
    else if (k === 4) { B.add('lack', CY(.55, .55, .42, 30), '#2f6fd6', { p: V(.6, 1.12, 0), r: [Math.PI / 2, 0, 0] }).add('matt', CY(.53, .53, .44, 30), '#fbf6e8', { p: V(.6, 1.12, 0), r: [Math.PI / 2, 0, 0] }).add('metall', new THREE.TorusGeometry(.55, .025, 8, 30), MESS, { p: V(.6, 1.12, .21) }).add('metall', new THREE.TorusGeometry(.55, .025, 8, 30), MESS, { p: V(.6, 1.12, -.21) }); }
    else { B.add('metall', FIG.schlauch([V(.28, 1.76, 0), V(.72, 1.78, 0)], [.022], { n: 8, m: 6 }), MESS).add('metall', FIG.schlauch([V(.5, 1.78, 0), V(.66, 1.68, .05), V(.5, 1.6, .06), V(.4, 1.7, .04)], [.022], { n: 8, m: 24, zu: true }), MESS); trichter(B, V(.7, 1.78, 0), .19, .36, .022, V(1, .04, 0)); }
    B.fertig(I); p.add(I); p.userData.inst = I; scene.add(p); kap.push(p); } }
const noten = Array.from({ length: 10 }, (_, i) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: canvasTex(128, 128, g => { g.fillStyle = PAL[i % 8]; g.strokeStyle = '#fff'; g.lineWidth = 8; g.font = `900 110px ${FF}, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.strokeText(i % 2 ? '♪' : '♫', 64, 64); g.fillText(i % 2 ? '♪' : '♫', 64, 64); }), transparent: true, depthWrite: false })); scene.add(s); return s; });
// ---------- Riesenrad auf Rollen
const rad = new THREE.Group(), turn = new THREE.Group(), gond = []; scene.add(rad); turn.position.y = HUB; rad.add(turn); { const B = new FIG.Bau(), F = new FIG.Bau(), NG = 10;
  for (const z of [.75, -.75]) { B.add('lack', new THREE.TorusGeometry(RAD, .12, 8, 70), RO, { p: V(0, 0, z) }).add('lack', new THREE.TorusGeometry(RAD * .55, .08, 8, 50), WS, { p: V(0, 0, z) }); for (let i = 0; i < NG; i++) { const a = (i + .5) * 2 * Math.PI / NG; B.add('lack', RB(RAD, .13, .09, .02), WS, { p: V(Math.cos(a) * RAD / 2, Math.sin(a) * RAD / 2, z), r: [0, 0, a] }); } } for (let i = 0; i < NG; i++) { const a = i * 2 * Math.PI / NG; B.add('metall', CY(.06, .06, 1.6, 10), '#c9ced4', { p: V(Math.cos(a) * RAD, Math.sin(a) * RAD, 0), r: [Math.PI / 2, 0, 0] }); } B.add('lack', CY(.85, .85, 1.9, 30), GELB, { r: [Math.PI / 2, 0, 0] }).add('lack', CY(.4, .4, 2.0, 24), RO, { r: [Math.PI / 2, 0, 0] }); B.fertig(turn);
  for (const z of [1.35, -1.35]) { for (const s of [1, -1]) F.add('lack', FIG.schlauch([V(0, HUB, z), V(s * 3.4, .7, z)], [.2], { n: 10, m: 3 }), '#2f6fd6'); F.add('lack', RB(8, .4, .3), '#2f6fd6', { p: V(0, .75, z) }); for (const s of [1, -1]) F.add('matt', CY(.5, .5, .3, 26), '#1b1c20', { p: V(s * 3.2, .5, z * 1.25), r: [Math.PI / 2, 0, 0] }).add('metall', CY(.27, .27, .32, 18), '#dfe4e8', { p: V(s * 3.2, .5, z * 1.25), r: [Math.PI / 2, 0, 0] }); } F.fertig(rad);
  for (let i = 0; i < NG; i++) { const g = new THREE.Group(), G = new FIG.Bau(), c = ['#2f6fd6', GELB, '#3aa35b', '#c74f8a', '#1f9ab0'][i % 5]; if (i === 0) c; const pr = [[0, -2.62], [.7, -2.6], [.95, -2.3], [1.02, -1.52]].map(q => new THREE.Vector2(...q)); G.add('lack', new THREE.LatheGeometry(pr, 32), c).add('lack', new THREE.TorusGeometry(1.02, .06, 10, 36), WS, { p: V(0, -1.52, 0), r: [Math.PI / 2, 0, 0] }).add('lack', new THREE.ConeGeometry(1.2, .55, 32), RO, { p: V(0, .3, 0) }).add('lack', CY(1.2, 1.2, .1, 32), WS, { p: V(0, 0, 0) }); for (const x of [1, -1]) G.add('metall', CY(.035, .035, 1.55, 8), '#dfe4e8', { p: V(x * 1.0, -.76, .12) }); G.fertig(g); rad.add(g); gond.push(g); }
  for (const [i, k] of [[2, 1], [4, 0], [6, 1], [8, 0]]) { const p = FIG.person({ i: 21 + i * 5, kind: !!k, q: .6 }); p.position.set(0, k ? -2.25 : -2.55, 0); p.rotation.y = Math.PI / 2; p.userData.leg.forEach(l => l.visible = false); gond[i].add(p); gond[i].userData.p = p; } }
const RBN = 60, radB = new THREE.InstancedMesh(new THREE.SphereGeometry(.17, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffffff' }), RBN); { const m = new THREE.Matrix4(); for (let i = 0; i < RBN; i++) { const a = i / RBN * 2 * Math.PI; m.makeTranslation(Math.cos(a) * RAD, Math.sin(a) * RAD, -.92); if (Math.abs(((i + 3) % 6) - 3) < 1) m.makeScale(0, 0, 0); radB.setMatrixAt(i, m); radB.setColorAt(i, new THREE.Color(['#ffe27a', '#ffffff', '#ff8a5a'][i % 3])); } turn.add(radB); }
// ---------- Polizei, Band, Schere
const pol = FIG.wagen({ farbe: '#2a62c9', dach: -1.15, holz: false, traeger: false, kz: 'RUHE 1', lehne: .4, kopfst: false }); scene.add(pol); const blau = []; { const t = schild('POLIZEI', 700, 160, 128, '#ffffff', '#1b4fa0'); for (const s of [1, -1]) { const f = tafel(t, 1.7, .39); f.position.set(-.1, .86, s * .96); if (s < 0) f.rotation.y = Math.PI; pol.add(f); } const b = mesh(RB(.3, .1, 1.2), '#dfe4e8'); b.position.set(-.2, 2.04, 0); pol.add(b); for (const s of [1, -1]) { const l = new THREE.Mesh(new THREE.SphereGeometry(.2, 16, 12), new THREE.MeshBasicMaterial({ color: '#2f7bff' })); l.position.set(-.2, 2.16, s * .42); pol.add(l); const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, color: '#4f8dff', transparent: true, depthWrite: false })); h.position.copy(l.position); pol.add(h); blau.push([l, h]); } }
function polizist(i) { const p = FIG.person({ i, jacke: '#22386e', hose: '#1b2440', muetze: false, haar: '#5a3a22', glatt: true, schal: false }), c = new FIG.Bau(); c.add('matt', CY(.35, .29, .15, 30), '#f7f7f4', { p: V(-.02, .29, 0) }).add('matt', CY(.29, .285, .1, 30), '#1b2440', { p: V(-.02, .19, 0) }).add('metall', CY(.05, .05, .03, 6), MESS, { p: V(.29, .25, 0), r: [0, 0, Math.PI / 2] }).add('lack', RB(.2, .025, .4, .01), '#16181c', { p: V(.32, .14, 0), r: [0, 0, -.2] }); c.fertig(p.userData.kopf); return p; }
const cop = polizist(4), cop2 = polizist(12); scene.add(cop, cop2); pol.add(cop2); cop2.scale.setScalar(.9); cop2.position.set(0, .04, -.35); cop2.userData.leg.forEach(l => l.visible = false); cop2.userData.arm.forEach(a => a.rotation.z = 1.25);
const schere = new THREE.Group(), klinge = [1, -1].map(s => { const g = new THREE.Group(), B = new FIG.Bau(); B.add('metall', RB(.95, .1, .025, .01), '#e8edf2', { p: V(.45, 0, s * .014) }).add('lack', new THREE.TorusGeometry(.15, .04, 10, 26), RO, { p: V(-.3, -s * .14, 0) }).add('lack', FIG.schlauch([V(0, 0, 0), V(-.18, -s * .06, 0)], [.045], { n: 8, m: 3 }), RO); B.fertig(g); schere.add(g); return g; }); scene.add(schere);
const BX = X0 + 13.2, bandG = new THREE.Group(); scene.add(bandG); { const B = new FIG.Bau(); for (const x of [-2.2, 2.2]) B.add('metall', CY(.06, .06, 1.3, 12), MESS, { p: V(x, .65, 0) }).add('metall', new THREE.SphereGeometry(.12, 14, 10), MESS, { p: V(x, 1.35, 0) }).add('metall', CY(.28, .3, .08, 20), MESS, { p: V(x, .04, 0) }); B.fertig(bandG); bandG.position.set(BX, 0, 13.4); } const bandT = [1, -1].map(s => { const g = new THREE.Group(), m = mesh(RB(2.2, .26, .03, .01), new THREE.MeshLambertMaterial({ color: '#e8231c' })); m.position.x = -s * 1.1; g.add(m); g.position.set(s * 2.2, 1.12, 0); bandG.add(g); return g; });
// ---------- Festschild, Lichterketten
const gross = new THREE.Group(); scene.add(gross); { const s = tafel(schild('STANDSTREIFEN-FEST', 2400, 380, 210, '#ffd33d', '#b3271e', '#d8322a'), 15, 2.4); s.rotation.y = Math.PI; gross.add(s); for (let i = 0; i < 30; i++) for (const y of [1.35, -1.35]) { const b = new THREE.Mesh(new THREE.SphereGeometry(.14, 8, 6), new THREE.MeshBasicMaterial({ color: '#fff3c0' })); b.position.set(-7.4 + i * .51, y, -.1); gross.add(b); } for (const x of [-6.6, 6.6]) { const p = mesh(CY(.16, .18, 8, 12), '#2f6b4a'); p.position.set(x, -4.2, .25); gross.add(p); } gross.position.set(X0 + .5, 7.6, 23); }
const kette = new THREE.Group(); scene.add(kette); { const P = [[-9, 13.6], [-9, 21.8], [12, 13.6], [12, 21.8]].map(([x, z]) => V(X0 + x, 4.4, z)); for (const p of P) { const s = mesh(CY(.07, .08, 4.4, 10), '#2f6b4a'); s.position.set(p.x, 2.2, p.z); kette.add(s); } for (const [a, b, n] of [[0, 2, 30], [1, 3, 30], [0, 3, 34], [1, 2, 34]]) for (let i = 0; i < n; i++) { const u = (i + .5) / n, q = P[a].clone().lerp(P[b], u); q.y -= 1.1 * 4 * u * (1 - u) * .6; const l = new THREE.Mesh(new THREE.SphereGeometry(.1, 8, 6), new THREE.MeshBasicMaterial({ color: ['#ffe39a', '#ff9a6a', '#fff6d8', '#9fd3ff'][i % 4] })); l.position.copy(q); kette.add(l); } }
// ---------- Steppenhexe, Strafzettel, Ballons, Feuerwerk
const hexe = new THREE.Group(); scene.add(hexe); { const B = new FIG.Bau(); for (let i = 0; i < 16; i++) { const e = new THREE.Euler(rnd() * 6, rnd() * 6, rnd() * 6); B.add('matt', new THREE.TorusGeometry(.5 + .12 * rnd(), .02, 6, 26), i % 2 ? '#b08a4a' : '#8f6c38', { r: [e.x, e.y, e.z] }); } B.fertig(hexe); }
const zettel = new THREE.Group(); scene.add(zettel); { const t = canvasTex(1024, 820, (g, w, h) => { g.fillStyle = '#fffdf6'; g.fillRect(0, 0, w, h); g.fillStyle = '#e8312a'; g.fillRect(0, 40, w, 170); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.font = `900 104px ${FF}`; g.fillText('STRAFZETTEL', w / 2, 130); g.fillStyle = '#1a1a1a'; g.font = `800 60px ${FF}`; g.fillText('Parken auf dem Standstreifen', w / 2, 290, 960); g.font = `900 220px ${FF}`; g.fillStyle = '#e8312a'; g.fillText('??? €', w / 2, 490, 960); g.fillStyle = '#1a1a1a'; g.font = `800 52px ${FF}`; g.fillText('§ 18 Abs. 8 StVO', w / 2, 690); }); zettel.add(tafel(t, 1.7, 1.36)); }
function ballon(farben, inhalt) { const g = new THREE.Group(), B = new FIG.Bau(); farben.forEach((f, i) => { const a = i * 2.4, r = farben.length > 1 ? .42 : 0, p = V(Math.cos(a) * r, 2.3 + .25 * (i % 2), Math.sin(a) * r); B.add('lack', new THREE.SphereGeometry(.4, 22, 18), f, { p, s: [1, 1.18, 1] }).add('matt', FIG.schlauch([p.clone().add(V(0, -.46, 0)), V(0, .35, 0)], [.01], { n: 5, m: 4 }), '#ffffff'); }); B.fertig(g); g.add(inhalt); scene.add(g); return g; }
const bWurst = ballon([RO], (() => { const w = wurst(1.3); w.position.y = .1; return w; })());
const bSalat = ballon([GELB], (() => { const g = new THREE.Group(), B = new FIG.Bau(), pr = [[0, 0], [.3, .02], [.52, .28], [.58, .42]].map(q => new THREE.Vector2(...q)); B.add('lack', new THREE.LatheGeometry(pr, 32), '#2f9ab0'); for (let i = 0; i < 80; i++) { const a = rnd() * 6.28, r = Math.sqrt(rnd()) * .48; B.add('matt', new THREE.TorusGeometry(.07, .024, 6, 10, 3.6), ['#ffe39a', '#f7d27c', '#fff0c0'][i % 3], { p: V(Math.cos(a) * r, .42 + (.5 - r) * .42 + .03 * rnd(), Math.sin(a) * r), r: [rnd() * 6, rnd() * 6, 0] }); if (i % 6 === 0) B.add('matt', new THREE.SphereGeometry(.045, 8, 6), i % 12 ? '#3fae4d' : '#e8412f', { p: V(Math.cos(a) * r, .5 + (.5 - r) * .42, Math.sin(a) * r) }); } B.fertig(g); g.position.y = -.1; g.scale.setScalar(.62); return g; })());
const bErna = ballon([RO, GELB, '#2f6fd6', '#3aa35b', '#c74f8a'], (() => { const e = FIG.erna({ roll: false }), w = wurst(1.5); w.position.set(.5, 1.45, .05); w.rotation.y = .5; e.add(w); e.position.y = -1.6; const g = new THREE.Group(); g.add(e); g.userData.e = e; return g; })());
const FN = 7, FP = 46, feuer = new THREE.InstancedMesh(new THREE.SphereGeometry(.17, 7, 5), new THREE.MeshBasicMaterial({ color: '#ffffff', fog: false }), FN * FP), fD = Array.from({ length: FN * FP }, (_, i) => { feuer.setColorAt(i, new THREE.Color(['#ffd33d', '#ff5a4a', '#ffffff', '#6fe08a', '#ff8ad0', '#8fd0ff', '#ffb040'][Math.floor(i / FP)])); const u = rnd() * 2 - 1, a = rnd() * 6.283, s = Math.sqrt(1 - u * u); return V(s * Math.cos(a), u, s * Math.sin(a)).multiplyScalar(.85 + .3 * rnd()); }); feuer.frustumCulled = false; scene.add(feuer);

// ---------- Bewegung (w = Weltzeit)
const plopp = (w, t0, d = .34) => { const k = clamp((w - t0) / d, 0, 1); return w < t0 ? 0 : k < 1 ? ease(k) + .22 * Math.sin(k * Math.PI) * k : 1; };
const xk = w => { const a = X0 - 15, b = X0 - 1.6; if (w < T.r1) return lerp(a, b, ease((w - T.und + .5) / (T.r1 - T.und - .1))); if (w < T.pa) return b + .35 * (w - T.r1); const c = b + .35 * (T.pa - T.r1); return lerp(c, XK, ease((w - T.pa) / (T.sts - T.pa + .15))); };
const rState = w => ({ x: xk(w), y: 0, z: ZS });
const radRoll = w => { const t = w - T.cr + .25; return t < 0 ? 0 : 3.2 * t * t; };   // am Ende rollt das ganze Rad davon
const radW = w => { const t1 = T.und2 - .02, om = .42; return Math.PI / 2 + (w < t1 ? om * (w - t1) : 0) + (w > t1 ? .035 * Math.sin((w - t1) * 5.5) * Math.exp(-(w - t1) * .55) + .012 * Math.sin(w * 1.9) : 0); };
const inGondel = w => w >= T.st2 - .02, amGrill = w => w >= T.gr - .06 && !(w >= T.holt && w < T.mus) && !inGondel(w);
function updateWelt(w, opt = {}) {
  const x = xk(w), brems = w > T.pa && w < T.gr ? .05 * Math.sin(clamp((w - T.sts + .2) / .7, 0, 1) * Math.PI) : 0; rCar.position.set(x, 0, ZS); rCar.rotation.set(0, 0, -brems + .003 * Math.sin(w * 29) * (w < T.gr ? 1 : 0)); for (const r of rCar.userData.rad) r.rotation.z = -(x / .39) % 6.283; rCar.userData.fahrer.visible = w < T.gr - .06;
  duCar.position.set(XD, 0, LZ.R); duCar.rotation.z = .003 * Math.sin(w * 27); duCar.userData.du.visible = !opt.innen; { const d = duCar.userData.du, sn = ease((w - T.dein) / .3) * (1 - ease((w - T.best) / .3)), isst = w > T.wu + .75; d.userData.kopf.rotation.set(0, (w > T.und && w < T.r1 ? -1.0 : 0) + (w > T.rauch && w < T.alle ? -.55 : 0), .14 * sn * Math.sin(w * 9) + (isst ? .1 * Math.sin(w * 11) : 0)); d.userData.arm[0].rotation.set(w > T.best && w < T.alle ? -.9 * ease((w - T.best) / .3) : 0, 0, 1.25); duWurst.visible = isst; duWurst.position.set(.36, 1.62, -.3); duWurst.rotation.y = 1.2; }
  raste.visible = w < T.pa; dreieck.visible = w > T.gr;
  // Rüdiger zu Fuß
  const u = walk.userData; walk.visible = w >= T.gr - .06; u.steh(); walk.rotation.set(0, Math.PI / 2, 0); walk.scale.setScalar(1); zange.visible = amGrill(w);
  stapel.visible = w >= T.holt && w < T.mus; stapel.position.set(X0 - 6 + (w - T.holt) * 2.9, 2.5 + .04 * Math.sin(w * 18), 13.0); stapel.rotation.set(0, Math.PI / 2 - .12, .05 * Math.sin(w * 9));
  if (inGondel(w)) { u.griff(0, 'greifen'); }
  else if (w >= T.holt && w < T.mus) { const s = w - T.holt; walk.position.set(X0 - 6 + s * 2.9, 0, 13.1); walk.rotation.y = -.12; u.geh(w * 9, .55); u.fuehre(0, [.12, 2.45, .5]); u.fuehre(1, [.12, 2.45, -.5]); }
  else { walk.position.set(GX, .02 * Math.abs(Math.sin(w * 5)), GZ + 1.02); const jub = (w > T.ex - .1 && !opt.auf) ? ease((w - T.ex + .1) / .25) : 0, gib = ease((w - T.best - .15) / .4) * (1 - ease((w - T.wu - .7) / .3)); u.fuehre(0, [.72 + .05 * Math.sin(w * 6), 1.26 + .1 * Math.max(0, Math.sin(w * 6)), .16 + .16 * Math.sin(w * 2.3)], 1 - jub); u.fuehre(1, [.62, 1.5 + .06 * Math.sin(w * 5), -.42], 1 - jub); if (gib > 0) u.fuehre(1, [.86, 1.55, -.3], gib); if (jub > 0) { u.fuehre(0, [.3, 2.3 + .12 * Math.sin(w * 11), .5], jub); u.fuehre(1, [.3, 2.3 + .12 * Math.sin(w * 11 + 1), -.5], jub); } u.griff(1, 'greifen'); }
  grill.visible = w >= T.gr - .3; { const auf = plopp(w, T.gr - .3); grill.scale.setScalar(Math.max(.01, auf)); }
  { const st = opt.auf ? 1.5 * opt.auf : w > T.gr && w < T.gr + 1.0 ? 1.5 : w > T.ex ? 1.0 : .42; flammen.forEach((s, i) => { const a = (w * (opt.auf ? 5 : 1.9) + i * .37) % 1, r = .4 * Math.sqrt((i * .618) % 1), th = i * 2.4; s.visible = grill.visible; const h = st * (.75 + .5 * Math.sin(i * 7 + w * 13)) * (1 - .55 * r / .4); s.position.set(GX + r * Math.cos(th), .93 + .05 * a, GZ + r * Math.sin(th)); s.scale.set(.36 * (.7 + .4 * st) * (1 + .15 * Math.sin(w * 17 + i)), Math.max(.05, h), 1); s.material.opacity = .95; }); }
  { const da = w > T.gr + .3, dicht = w > T.rauch && w < T.alle ? 1 : .35; rauch.forEach((s, i) => { const a = (w * .33 + i / 46) % 1; s.visible = da && (i % 3 === 0 || dicht === 1); const zd = dicht === 1 ? -1 : .3; s.position.set(GX - 2.6 * a * (dicht === 1 ? 1 : .2) + .5 * Math.sin(i * 5) * (.3 + a), 1.5 + (dicht === 1 ? .7 * Math.sin(a * 2.6) + .2 : 4.6 * a) + .25 * Math.sin(i * 3), GZ + zd * 6.2 * a * (dicht === 1 ? 1 : .3)); const k = .45 + 1.7 * a; s.scale.set(k, k, 1); s.material.opacity = .5 * dicht * Math.min(1, a * 7) * (1 - a) + .06; }); }
  // Die Wurst für dich
  { const k = clamp((w - T.wu + .1) / .55, 0, 1), a = V(GX - .55, 1.62, GZ - .1), b = V(XD + .35, 1.62, LZ.R + .62); rWurst.visible = w > T.best + .2 && w < T.wu + .75; rWurst.position.copy(a).lerp(b, ease(k)); rWurst.position.y += .5 * Math.sin(k * Math.PI); rWurst.rotation.set(0, .2 + 7.6 * ease(k), .15); }
  { const an = w > T.alle && w < T.holt; wS.forEach((g, i) => { const k0 = i >> 1, sp = i & 1, t0 = T.alle + .08 + k0 * .05, q = plopp(w, t0); g.visible = an && q > 0; g.position.set(autoX(k0 - 6, sp), 1.75, sp ? LZ.R : LZ.L); g.scale.setScalar(Math.max(.01, q)); g.rotation.set(0, -Math.PI / 2 + .18 * Math.sin(i * 2.3), .1 * Math.sin(w * 7 + i)); g.position.y += .1 * Math.sin(w * 8 + i); }); }
  // Bänke und Gäste
  sets.forEach((g, k) => { const t0 = T.bb - .15 + k * .15; g.visible = w > t0; const q = clamp((w - t0) / .28, 0, 1), n = Math.max(0, w - t0 - .28); g.position.y = 7 * (1 - q * q) + .25 * Math.abs(Math.sin(n * 14)) * Math.exp(-n * 8) * (q >= 1 ? 1 : 0); });
  const mus = w > T.bk, jub = w > T.band; gast.forEach((p, i) => { const s = p.userData.sitz, t0 = T.bb + .2 + p.userData.set * .15, sitzt = w > t0; p.visible = w > T.wo - .02; const st = !sitzt; p.position.set(s[0], st ? .03 * Math.abs(Math.sin(w * 3 + i)) : -.33 + (mus ? .05 * Math.abs(Math.sin(w * 7 + i * .4)) : 0), st ? s[1] - .4 : s[1]); p.rotation.set(mus && !st ? .09 * Math.sin(w * 3.5 + s[1]) : 0, st ? Math.PI / 2 + .9 * Math.sin(i * 7 + w * 1.1) : s[2], 0); p.userData.leg.forEach(l => l.rotation.z = st ? 0 : 1.5); const kau = Math.sin(w * 4 + i * 1.7); p.userData.arm[0].rotation.set(0, 0, st ? 1.35 : mus && i % 2 ? 1.75 + .5 * kau : 1.5 + .75 * Math.max(0, kau)); p.userData.arm[1].rotation.set(0, 0, st ? .2 : jub && i % 3 === 0 ? 2.7 + .3 * Math.sin(w * 9 + i) : 1.1); p.userData.kopf.rotation.set(0, st ? .7 * Math.sin(w * 2.4 + i * 2) : .12 * Math.sin(w * 2 + i), 0); });
  { erna.visible = w > T.mus - .1 && w < T.D; erna.position.set(X0 + 2.4, -.2, 14.35); erna.rotation.set(0, Math.PI / 2 + .1 * Math.sin(w * 3), 0); erna.userData.mimik({ mund: .25 + .4 * Math.abs(Math.sin(w * 7)), braue: .7, lid: .8, blick: [0, 0], kopf: [.05 * Math.sin(w * 7), 0, .05 * Math.sin(w * 3)] }); eWurst.position.y = 1.5 + .1 * Math.sin(w * 3.5); }
  { const da = w > T.ki - .02 && w < T.rad + .5; kBank.visible = da; kinder.forEach((p, k) => { p.visible = da; const froh = ease((w - T.rad - .05) / .2); p.position.set(X0 + 8.45 + k * .75, -.17 + .3 * froh * Math.abs(Math.sin(w * 9 + k)), 14.62); p.rotation.set(.12 * (k - 1), Math.PI / 2, 0); p.userData.leg.forEach((l, j) => l.rotation.z = 1.35 + .25 * Math.sin(w * 3.4 + k + j * 3)); p.userData.arm[0].rotation.set(0, 0, lerp(k === 1 ? 2.1 : .3, 2.8, froh)); p.userData.arm[1].rotation.set(0, 0, lerp(.35, 2.8, froh)); p.userData.kopf.rotation.set(.32 * (k - 1) * (1 - froh), 0, (k === 1 ? -.12 : -.3) * (1 - froh) + .04 * Math.sin(w * 2 + k)); }); }
  // Kapelle
  buehne.visible = w > T.kap - .05; buehne.position.y = -.6 * (1 - ease((w - T.kap) / .25)); kap.forEach((p, k) => { const t0 = T.kap - .06 + k * .07, q = plopp(w, t0, .25), sp = w > T.bk - .05; p.visible = w > t0; p.position.set(X0 - 13.5 + (2 - k) * 1.65, .5 + .5 * Math.sin(Math.min(1, Math.max(0, w - t0) / .4) * Math.PI) + (sp ? .09 * Math.abs(Math.sin(w * 7 + k * .5)) : 0), 16.9); p.scale.setScalar(Math.max(.01, q)); p.rotation.set(0, Math.PI / 2 + .25 * (k - 2) * -.4 + (sp ? .16 * Math.sin(w * 3.5) : 0), 0); const tr = k === 4; p.userData.arm[0].rotation.set(0, 0, tr ? 1.2 + .5 * Math.max(0, Math.sin(w * 14)) : k === 2 ? 1.2 : 2.05); p.userData.arm[1].rotation.set(0, 0, tr ? 1.2 + .5 * Math.max(0, -Math.sin(w * 14)) : k === 2 ? 1.35 : 2.0); p.userData.leg[0].rotation.z = sp ? .35 * Math.max(0, Math.sin(w * 7)) : 0; });
  noten.forEach((s, i) => { const a = (w * .55 + i / 10) % 1; s.visible = w > T.bk; s.position.set(X0 - 13.2 + (i % 5 - 2) * 1.5 + .5 * Math.sin(w * 3 + i), 2.9 + 2.6 * a, 16.3); s.scale.setScalar(.75); s.material.opacity = Math.min(1, a * 6) * (1 - a); });
  // Riesenrad
  { const t0 = T.rad + .1, q = clamp((w - t0) / .42, 0, 1), n = Math.max(0, w - t0 - .42), a = radW(w), ro = radRoll(w); rad.visible = w > t0; rad.position.set(RX + ro * Math.cos(RW * 0), 26 * (1 - q * q) + (q >= 1 ? .5 * Math.abs(Math.sin(n * 11)) * Math.exp(-n * 6) : 0), RZ); rad.rotation.set(0, RW, .02 * Math.sin(w * 9) * (ro > 0 ? 1 : 0)); turn.rotation.z = a; gond.forEach((g, i) => { const b = a + i * Math.PI / 5; g.position.set(Math.cos(b) * RAD, HUB + Math.sin(b) * RAD, 0); g.rotation.z = .07 * Math.sin(w * 2.1 + i * 1.3) + (ro > 0 ? .16 * Math.sin(w * 6) : 0); if (g.userData.p) { g.userData.p.userData.arm[0].rotation.z = 2.7 + .4 * Math.sin(w * 9 + i); g.userData.p.userData.arm[1].rotation.z = 2.6 + .4 * Math.sin(w * 8 + i); } });
    if (inGondel(w)) { rad.updateMatrixWorld(true); const g = gond[0]; walk.position.copy(g.localToWorld(V(0, -2.42, -.05))); walk.rotation.set(0, Math.PI / 2 + RW, 0); walk.rotation.z = g.rotation.z * -.0; const zg = w >= T.q; if (w > T.ohn - .1 && w < T.q) u.fuehre(1, [.55, 1.1, -.35]); else { u.fuehre(0, [.62, 1.12, .4]); u.fuehre(1, [.62, 1.12, -.4]); }
      if (zg) { const greif = (t, i, d = .9) => { const k = ease((w - t) / .25) * (1 - ease((w - t - d) / .3)); if (k > 0) u.fuehre(i, [.95, 2.0 + .12 * Math.sin(w * 14), i ? -.35 : .35], k); }; greif(T.A + .5, 0, 1.0); greif(T.A + .5, 1, 1.0); greif(T.C + .55, 0, .8); greif(T.D + .5, 1, .9); if (w > T.cr - .2) { u.fuehre(0, [.45, 2.35, .6], ease((w - T.cr + .2) / .2)); u.fuehre(1, [.45, 2.35, -.6], ease((w - T.cr + .2) / .2)); } } } }
  // Polizei
  { pol.visible = w > T.pol - .1; const k = ease((w - T.pol + .1) / (T.po2 - T.pol + .25)); pol.position.set(lerp(X0 - 62, X0 - 20.5, k), 0, ZS); for (const r of pol.userData.rad) r.rotation.z = -(pol.position.x / .39) % 6.283; blau.forEach(([l, h], i) => { const on = Math.sin(w * 16 + i * Math.PI) > 0; l.material.color.set(on ? '#bfe0ff' : '#1b46b8'); h.scale.setScalar(on ? 1.9 : .5); h.material.opacity = on ? .85 : .2; }); }
  { const ts = T.band - .02, auf = 1 - ease((w - ts + .12) / .12), da = w > T.po2 - .05; cop.visible = da; cop.position.set(BX, .05 * (w > ts ? Math.abs(Math.sin(w * 8)) : 0), 14.15); cop.rotation.set(0, Math.PI / 2, 0); cop.userData.arm[0].rotation.set(w > ts + .5 ? .45 : -.3, 0, w > ts + .5 ? 2.6 + .2 * Math.sin(w * 9) : 1.5); cop.userData.arm[1].rotation.set(w > ts + .5 ? -.45 : .3, 0, w > ts + .5 ? 2.6 + .2 * Math.sin(w * 9 + 1) : 1.5); cop.userData.kopf.rotation.set(0, 0, w < ts ? -.12 : .1); schere.visible = da && w < T.ex; { const hoch = w > ts + .5 ? ease((w - ts - .5) / .2) : 0; schere.position.set(BX + .95 * hoch, 1.3 + .06 * Math.sin(w * 5) + .35 * hoch, 13.2); schere.rotation.set(0, 0, -Math.PI / 2 + .12 + .3 * hoch); schere.scale.setScalar(1.05); } klinge[0].rotation.z = .06 + .42 * auf; klinge[1].rotation.z = -.06 - .42 * auf; bandG.visible = w > T.rad + 1 && w < T.st2; bandT.forEach((g, i) => { const f = ease((w - ts) / .45); g.rotation.z = (i ? -1 : 1) * 1.35 * f; }); }
  // Festschild, Lichter
  { const k = plopp(w, T.fest - .1, .3); gross.visible = k > 0; gross.scale.setScalar(Math.max(.01, k)); gross.position.y = 7.6 * Math.max(.2, k); } kette.visible = w > T.bk;
  { const t = w - T.weg; hexe.visible = w > T.st2 && w < T.und2; hexe.position.set(X0 + 30 - 4.5 * t, .6 + .35 * Math.abs(Math.sin(w * 5)), 3 + 1.6 * t); hexe.rotation.set(w * 5, w, w * 4); }
  // Quiz-Gäste: Ballons vor der Gondel
  { rad.updateMatrixWorld(true); const g = gond[0], P = (x, y, z) => g.localToWorld(V(x, y, z)), flug = (b, t0, d, x0, x1, z, hoch) => { const k = (w - t0) / d; b.visible = k > 0 && k < 1; if (b.visible) { const e = k; b.position.copy(P(lerp(x0, x1, e), lerp(hoch - 2.1, hoch, e), z)); b.rotation.set(0, .5 * Math.sin(w * 2), .08 * Math.sin(w * 4)); } };
    flug(bWurst, T.A + .1, 1.9, .5, .42, -1.15, -.15); flug(bSalat, T.C + .1, 2.0, -.5, -.42, -1.15, -.3); flug(bErna, T.D + .02, 3.4, 1.0, .92, -1.35, .15); bErna.rotation.y = Math.PI / 2 + RW + .1; const e = bErna.children[bErna.children.length - 1].userData.e; e.userData.mimik({ mund: .3 + .4 * Math.abs(Math.sin(w * 9)), braue: .8, lid: .85, blick: [0, 0], kopf: [.04 * Math.sin(w * 9), .3, 0] }); }
  { const an = w > T.B - .1, m = new THREE.Matrix4(), weg = new THREE.Matrix4().makeScale(0, 0, 0); feuer.visible = an; if (an) for (let f = 0; f < FN; f++) { const per = 1.75, t = w * 1.0 + f * .31, n = Math.floor(t / per), a = (t % per) / per, vis = w - a * per > T.B - .1, h = (k) => Math.abs(Math.sin(n * 12.9 + f * 78.2 + k * 37.7) * 43758.5) % 1, c = V(rad.position.x + 4 + 28 * (h(1) - .32), 17 + 13 * h(2), RZ + 13 + 10 * h(3)); for (let i = 0; i < FP; i++) { if (!vis) { feuer.setMatrixAt(f * FP + i, weg); continue; } const r = 5.2 * (1 - Math.pow(1 - a, 3)), d = fD[f * FP + i], s = 1.25 * (1 - a * a); m.makeScale(s, s, s).setPosition(c.x + d.x * r, c.y + d.y * r - 1.8 * a * a, c.z + d.z * r); feuer.setMatrixAt(f * FP + i, m); } } feuer.instanceMatrix.needsUpdate = true; }
  { const kf = (w > T.band && w < T.st2) || w > T.ch; konf.visible = kf; if (kf) { const Z = w > T.q ? walk.position.clone().add(V(0, -1, 0)) : opt.auf || w > T.ex ? V(GX + 2, 0, 16) : V(BX, 0, 13), m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), one = V(1, 1, 1); kB.forEach((b, i) => { const y = (((b[1] - w * b[4] * 1.5) % 12) + 12) % 12; e.set(w * 3 + b[3], w * 2 + i, b[3]); q.setFromEuler(e); m.compose(V(Z.x + b[0] + .5 * Math.sin(w + b[3]), Z.y - 2 + y, Z.z + b[2]), q, one); konf.setMatrixAt(i, m); }); konf.instanceMatrix.needsUpdate = true; } }
  zettel.visible = w >= T.zet - .001 && w < T.ohn; if (zettel.visible) { zettel.position.copy(gond[0].localToWorld(V(0, -1.95, -1.32))); zettel.rotation.set(0, Math.PI + RW, .05 * Math.sin(w * 3)); }
  rueGesicht(w, opt);
}
// Autos im Stau: feste Plätze, DU steht auf Platz 0 der rechten Spur
const autoX = (k, sp) => sp ? XD + k * 7.3 + (k ? .8 * Math.sin(k * 7.1) : 0) : X0 + 2.4 + k * 7.3 + .9 * Math.sin(k * 5.3);
let sichtS = null, sichtK = null;
function nah(w, cpos, s) {
  if (sichtS !== s) { sichtS = s; const p1 = Math.min(s[1], PE), wf = (s[3] || {}).w || (q => q); sichtK = [0, .5, 1].map(u => { const p = lerp(s[0], p1, u); return s[2](u, p, wf(p)); }); s[2](0, s[0], wf(s[0])); }
  const frei = (x, z) => sichtK.every(c => { if (c.pos.y > 5.5) return true; const d = c.tgt.clone().sub(c.pos), L = Math.min(d.length() * .8, 9); d.normalize(); for (let q = 0; q <= L; q += .8) { const px = c.pos.x + d.x * q, pz = c.pos.z + d.z * q, py = c.pos.y + d.y * q; if (py < 3 && Math.abs(px - x) < 2.9 && Math.abs(pz - z) < 1.45) return false; } return true; });
  const leer = w > T.st2;
  for (let i = 0; i < NS; i++) { const k = (i >> 1) - 26, sp = i & 1, x = autoX(k, sp) + (w < T.und ? .5 * Math.sin(w * .8 + k) * .3 : 0), z = sp ? LZ.R : LZ.L, h = Math.abs(Math.sin(k * 12.9 + sp * 78.2) * 43758.5) % 1; VK.farbe(i, FARB[Math.floor(h * 9.99)]); const weg = (sp && k === 0) || (leer && (!sp || k > 2)) || !frei(x, z); VK.setze(i, x, 0, z, 0, weg ? 0 : 1); }
  for (let i = 0; i < 12; i++) { const x = cpos.x + 240 - ((w * 34 + i * 41) % 480), z = i % 2 ? -2.6 : -6.2; VK.farbe(NS + i, FARB[(i * 3) % 10]); VK.setze(NS + i, x, 0, z, Math.PI, cpos.y < 8 && cpos.z < 2 && Math.abs(x - cpos.x) < 30 ? 0 : 1); } VK.zeichne(cpos);
}
function rueGesicht(w, opt) {
  const zw = w > T.mk + .45 && w < T.mk + .85, nk = [wt('Like', T.like), wt('Kommentar', T.like), wt('Abo', T.like)].reduce((q, x) => q + (w > x && w < x + .34 ? Math.sin((w - x) / .34 * Math.PI) : 0), 0), lach = { mund: .85 + .12 * Math.sin(w * 15), brauen: [1, 1], lidL: .95, lidR: .95, brille: .5, bart: Math.sin(w * 26) * .6 };
  const m = FIG.mimikSpur(w, [
    [T.und - .2, T.sr1 - .1, { brille: .7, braue: .8, mund: .4, kopf: [-.04, .2, .05] }], [T.sr1, T.ruh - .05, { brille: 1, braue: -.95, lidL: .66, lidR: .66, kopf: [-.05, .13, .03], mund: .02 }],
    [T.ruh, T.hu, { brille: .7, braue: .5, mund: 'rede', kopf: [.02, .85, .05] }], [T.hu, T.ra, { brille: 1, brauen: [.9, .9], mund: .3, lidL: .9, lidR: .9, blick: [0, -.6], kopf: [.22, .8, .05] }], [T.ra, T.pa, { braue: .9, mund: .3, brille: .9, kopf: [0, .3, .1] }], [T.pa, T.gr - .05, { braue: -.8, mund: .7, brille: .4, kopf: [-.05, .15, 0] }],
    [T.gr, T.mk - .05, { ...lach, kopf: [.02, 0, .06 * Math.sin(w * 6)] }], [T.mk, T.rauch - .05, { brille: 1, braue: .75, lidL: .8, lidR: zw ? 0 : .8, mund: w < T.mk + 1 ? 'rede' : .3, kopf: [-.03, 0, zw ? .14 : .03] }], [T.rauch, T.wo, { ...lach, kopf: [.05, .1, .05 * Math.sin(w * 5)] }],
    [T.wo, T.holt, { braue: .9, brille: 1, mund: .15, blick: [.3 * Math.sin(w * 4), .1], kopf: [0, .2, .15] }], [T.holt, T.mus, { ...lach, kopf: [-.05, .2, .05 * Math.sin(w * 9)] }], [T.mus, T.pol, { ...lach, kopf: [.03, 0, .06 * Math.sin(w * 7)] }],
    [T.pol, T.schn, { brille: 1, brauen: [1.1, 1.1], lidL: 1, lidR: 1, mund: .9, kopf: [-.08, .25, .03 * Math.sin(w * 22)], blick: [.2, 0] }], [T.schn, T.st2, { ...lach, kopf: [-.03, 0, .08 * Math.sin(w * 8)] }], [T.st2, T.und2 - .1, { ...lach }],
    [T.und2, T.hg, { brille: 1, brauen: [.9, .4], lidL: .75, lidR: .75, mund: .12, blick: [w > T.und2 + .8 ? .4 : -.4, -.1], kopf: [.02, w > T.und2 + .8 ? .35 : -.35, .05] }], [T.hg, T.ohn - .05, { brille: 1, braue: 1, lidL: 1, lidR: 1, mund: .5, blick: [0, -.5], kopf: [.2, 0, 0] }], [T.ohn, T.q, { brille: 1, brauen: [1.1, 1.1], lidL: .6, lidR: .6, mund: .05, blick: [0, -.5], kopf: [.26, .1, .12] }],
    [T.q, T.A - .1, { brille: .9, braue: .6, mund: .2, kopf: [0, 0, .05] }], [T.A, T.B - .1, { brille: 1, braue: 1, lidL: 1, lidR: 1, mund: .8, blick: [-.3, .3], kopf: [-.08, -.35, .05] }], [T.B, T.C - .1, { brille: .9, brauen: [1.1, -.7], mund: .06, blick: [0, .4], kopf: [-.1, .1, .16] }], [T.C, T.D - .1, { brille: 1, braue: 1, lidL: 1, lidR: 1, mund: .6, blick: [.3, .2], kopf: [-.04, .4, -.05] }],
    [T.D, T.ch - .1, { brille: 1, brauen: [.2, 1.1], mund: w > T.D + .8 ? .7 : .25, blick: [-.4, 0], kopf: [0, -.45, .1] }], [T.ch, T.like, lach], [T.like, T.cr - .15, { brille: 1, brauen: [.6, .6], mund: .25 + .3 * ease((w - T.mach) / .5), kopf: [-.04 + .12 * nk, 0, .03] }], [T.cr - .1, 1e3, { brille: 1, brauen: [1.2, 1.2], lidL: 1, lidR: 1, mund: .95, bart: Math.sin(w * 30), kopf: [-.1, 0, .08 * Math.sin(w * 18)] }]], { grund: { braue: .3 } });
  if (opt.auf) Object.assign(m, lach, { brille: .8, kopf: [-.03 + .04 * Math.sin(w * 30), .1, .07 * Math.sin(w * 17)] }); rCar.userData.mimik(m); if (walk.visible) walk.userData.mimik(m);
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
const vK = (a, b, fov, a2 = null, b2 = null) => u => ({ pos: V(X0, 0, 0).add(a2 ? mix(a, a2, u) : a.clone().lerp(b, .06 * u)), tgt: V(X0, 0, 0).add(b2 ? mix(b, b2, u) : b), fov });   // feste Kamera, x ab Grillplatz
const mit = (a, b, fov, a2 = null) => (u, p, w) => { const o = V(xk(w), 0, ZS); return { pos: o.clone().add(a2 ? mix(a, a2, u) : a.clone().lerp(b, .06 * u)), tgt: o.add(b), fov }; };
const ges = (D, fov, px = 0, seite = 0, D2 = D, hoch = .16) => u => FIG.kameraGesicht(walk, { D: lerp(D, D2, ease(u)), fov, px, seite, hoch });
const gKam = (a, b, fov, a2 = null) => u => { rad.updateMatrixWorld(true); const g = gond[0]; return { pos: g.localToWorld(a2 ? mix(a, a2, u) : a.clone().lerp(b, .05 * u)), tgt: g.localToWorld(b.clone()), fov }; };   // vor Rüdigers Gondel (vorn = -z)
const AUF = p => T.ex + .55 + p * .3;   // AUFTAKT: das Fest in Zeitlupe, vier Winkel
const FRAGE = 'Was kostet Parken auf dem Standstreifen?';   // = pruefungsfrage aus dem Slot

const shots = [
  [0, T.so, vK(V(-1.5, 1.75, 8.0), V(2.1, 2.0, 11.6), 44, V(-1.2, 1.75, 8.3)), { w: AUF, auf: 1 }],
  [T.so, T.se, vK(V(-22, 7.5, -3), V(8, 6.0, 15), 48, V(-20, 7.2, -2)), { w: AUF, auf: 1, whip: 1 }],
  [T.se, T.aut, vK(V(.1, 1.15, 8.3), V(2.0, 2.15, 11.6), 50, V(.3, 1.15, 8.4)), { w: AUF, auf: .45 }],
  [T.aut, T.du, ges(2.9, 40, -150, .28, 2.65), { w: AUF, auf: 1 }],
  [T.du, wt('Stau', T.du), vK(V(-11, 3.0, 4.6), V(0, 1.2, 6), 42, V(-9.8, 2.7, 4.8)), {}],
  [wt('Stau', T.du), T.und, vK(V(-28, 13, -3), V(20, 0, 5), 46, V(-26, 12, -3)), { whip: 1 }],
  [T.und, T.r1 - .05, vK(V(-.75, 1.62, 5.75), V(-1.5, 1.35, 10), 62), { innen: 1 }],
  [T.r1 - .05, T.sr1, mit(V(3.35, 2.06, -.86), V(.1, 1.56, -.34), 31), {}],
  [T.sr1, T.ruh, mit(V(2.75, 2.06, -.7), V(.1, 1.63, -.34), 36), {}],
  [T.ruh, T.hu, mit(V(1.45, 1.95, -2.85), V(.1, 1.606, -.33), 38), {}],
  [T.hu, T.ra, mit(V(.85, 1.85, -3.0), V(.1, 1.72, -.3), 40), {}],
  [T.ra, T.pa, vK(V(26, 2.4, 9.5), V(46, 3.5, 16.2), 36, V(29, 2.4, 10)), { whip: 1 }],
  [T.pa, T.sts, vK(V(17.5, .8, 9.4), V(3, 1.1, 10.7), 38, V(16.5, .8, 9.4)), { sunB: 1 }],
  [T.sts, T.gr, vK(V(-4, 7.5, -2), V(5.5, .6, 10.6), 42, V(-3, 7, -1)), {}],
  [T.gr, T.mk, vK(V(-.6, 1.8, 7.4), V(1.6, 1.62, 11), 46, V(-.2, 1.8, 7.7)), { whip: 1 }],
  [T.mk, T.rauch, ges(2.9, 38, -170, .2, 2.7), {}],
  [T.rauch, T.dein, vK(V(8.5, 4.4, 2.4), V(.2, .9, 8.2), 54, V(8, 4.2, 2.3)), {}],
  [T.dein, T.best, vK(V(2.0, 1.95, 5.15), V(-1.1, 1.62, 5.95), 36), {}],
  [T.best, T.wu, vK(V(-.4, 1.7, 7.5), V(1.25, 1.42, 11.2), 46, V(-.2, 1.7, 7.75)), {}],
  [T.wu, T.alle, vK(V(2.6, 2.1, 5.2), V(-.9, 1.55, 6.6), 40, V(2.2, 2.0, 5.2)), {}],
  [T.alle, T.stau, vK(V(-30, 3.2, 4.3), V(-6, 2.0, 4.6), 38, V(-29, 3.1, 4.3)), { whip: 1 }],
  [T.stau, T.wo, vK(V(-34, 17, -8), V(2, 0, 6), 44, V(-30, 16, -7)), {}],
  [T.wo, T.holt, vK(V(-3.5, 2.9, 9.3), V(1.4, 1.3, 16), 46, V(-3, 2.8, 9.5)), {}],
  [T.holt, T.bb, vK(V(3.0, 1.7, 11.9), V(-3.4, 1.35, 13.2), 46, V(3.8, 1.7, 11.9)), { whip: 1 }],
  [T.bb, T.mus, vK(V(-9.5, 5.2, 7.5), V(1, .6, 16.8), 48, V(-8.5, 5, 8)), {}],
  [T.mus, T.kap, vK(V(3.0, 2.05, 11.2), V(.3, 1.2, 16), 42, V(2.8, 2.0, 11.6)), {}],
  [T.kap, T.bk, vK(V(-12.6, 2.6, 7.4), V(-13.5, 1.2, 17), 50, V(-12.7, 2.5, 8.2)), { whip: 1 }],
  [T.bk, T.bk + .75, vK(V(-12.7, 2.5, 12.9), V(-13.4, 2.0, 16.9), 38), {}],
  [T.bk + .75, T.ki, vK(V(-20.5, 3.3, 17.6), V(-2, .7, 16.6), 50, V(-19.8, 3.2, 17.8)), {}],
  [T.ki, T.rad, vK(V(9.1, 1.5, 11.75), V(9.2, 1.0, 14.6), 56, V(9.2, 1.45, 12.0)), { whip: 1 }],
  [T.rad, T.rr - .1, vK(V(-6, 2.2, 2.5), V(15, 8.0, 17.5), 58, V(-5, 2.2, 3)), { whip: 1 }],
  [T.rr - .1, T.pol, u => { rad.updateMatrixWorld(true); return { pos: rad.localToWorld(V(-6 + u, 6, -19)), tgt: rad.localToWorld(V(-1.5, 11.0, 0)), fov: 56 }; }, {}],
  [T.pol, T.po2, vK(V(-13.2, .9, 9.6), V(-22, 1.0, 10.8), 44, V(-13.6, .9, 9.6)), { whip: 1, sunB: 1 }],
  [T.po2, T.schn, ges(2.9, 40, -170, -.2, 2.7), {}],
  [T.schn, T.band, vK(V(12.3, 1.85, 9.4), V(13.2, 1.15, 14), 42, V(12.6, 1.8, 9.9)), {}],
  [T.band, T.ex, vK(V(12.6, 1.75, 9.9), V(13.2, 1.62, 14), 48), {}],
  [T.ex, T.von, vK(V(-.5, 7, -13), V(.7, 4.6, 19), 52, V(0, 6.6, -10)), { whip: 1 }],
  [T.von, T.st2, vK(V(-1.4, 1.9, 7.7), V(2.0, 1.5, 11.6), 46, V(-1.0, 1.9, 8.0)), {}],
  [T.st2, T.weg, vK(V(16, 2.4, 5.6), V(70, 1.2, 4.4), 42, V(18, 2.3, 5.4)), { whip: 1 }],
  [T.weg, T.kein, vK(V(17, 1.0, 1.7), V(29, .8, 5), 42, V(17.6, 1.0, 1.9)), {}],
  [T.kein, T.und2, vK(V(-15, 10, 3), V(2, .5, 16), 48, V(-13, 9.5, 4)), {}],
  [T.und2, T.hg, gKam(V(.5, -.2, -3.9), V(0, -.85, 0), 42, V(.35, -.25, -3.5)), { whip: 1 }],
  [T.hg, T.zet, vK(V(-4, 2.0, 2), V(17, 13.4, 18), 48, V(-3, 2, 3)), {}],
  [T.zet, T.ohn, gKam(V(.5, -1.7, -7.0), V(.03, -2.45, -1.3), 40, V(.4, -1.7, -6.6)), {}],
  [T.ohn, T.q, gKam(V(-.7, .1, -3.7), V(0, -.85, 0), 42, V(-.55, .1, -3.3)), {}],
  [T.q, wx('Parken', T.q), vK(V(-6, 11, -9), V(13, 11.5, 18), 50, V(-5, 11.5, -8)), { whip: 1 }],
  [wx('Parken', T.q), T.A - .03, u => { rad.updateMatrixWorld(true); return { pos: rad.localToWorld(V(5 - 2 * u, 22, -13)), tgt: rad.localToWorld(V(0, 17.6, 0)), fov: 46 }; }, {}],
  [T.A - .03, T.B, u => ges(4.4, 42, 400, -.06, 4.2)(u), { whip: 1 }],
  [T.B, T.C, u => ges(3.7, 42, 410, .2, 3.4)(u), {}],
  [T.C, T.D, u => ges(4.4, 42, 400, .06, 4.2)(u), {}],
  [T.D, T.ch, u => ges(5.2, 52, 380, -.12, 4.9)(u), {}],
  [T.ch, T.like, vK(V(-12, 9, -12), V(10, 6.5, 18), 50, V(-10, 9.5, -11)), { whip: 1 }],
  [T.like, T.cr - .15, u => ges(4.6, 42, lerp(480, 430, u), .1, 3.4)(u), { whip: 1 }],
  [T.cr - .15, PE + 1, u => { rad.updateMatrixWorld(true); return { pos: V(rad.position.x - 15, 8 + 2 * u, RZ - 30), tgt: V(rad.position.x + 1, 17, RZ), fov: 56 }; }, {}],
];

for (let i = 1; i < shots.length; i++) if (shots[i][0] <= shots[i - 1][0]) console.log('SCHNITTFOLGE', i, shots[i - 1][0], shots[i][0]);
window.SHOTS = shots.map(s => [s[0], s[1], !!(s[3] || {}).whip]);
function shotAt(p) { for (const s of shots) if (p >= s[0] && p < s[1]) return s; return shots[shots.length - 1]; }

const caps = [
  [T.so, T.aut, 'SONNTAG, 16:30 UHR.', ['16:30', 'UHR.']], [T.aut, T.du, 'AUTOBAHN.', ['AUTOBAHN.']], [T.du, T.und, 'DU STEHST IM STAU.', ['DU', 'STAU.']], [T.und, T.r1 - .05, 'UND RECHTS NEBEN DIR:', ['RECHTS']], [T.r1 - .05, T.sr1, 'RÜDIGER.', ['RÜDIGER.']], [T.sr1, T.ruh, 'SCHEISS RÜDIGER.', ['SCHEISS']],
  [T.ruh, T.ra, 'RÜDIGER HAT HUNGER.', ['HUNGER.']], [T.ra, T.pa, 'ABER DIE RASTSTÄTTE IST NOCH WEIT.', ['RASTSTÄTTE', 'WEIT.']], [T.pa, T.sts - .3, 'ALSO PARKT SCHEISS RÜDIGER', ['SCHEISS']], [T.sts - .3, T.gr, 'AUF DEM STAND&shy;STREIFEN.', ['STANDSTREIFEN.', 'STAND&shy;STREIFEN.']], [T.gr, T.mk, 'UND GRILLT.', ['GRILLT.']], [T.mk, T.rauch, 'MERKT DOCH KEINER.', ['KEINER.']],
  [T.rauch, T.best, 'ABER DER RAUCH ZIEHT IN DEIN AUTO.', ['RAUCH', 'DEIN']], [T.best, T.alle, 'ALSO BESTELLST DU EINE WURST.', ['DU', 'WURST.']], [T.alle, T.wo, 'ALSO BESTELLT DER GANZE STAU.', ['GANZE', 'STAU.']], [T.wo, T.holt, 'ABER WO SOLLEN DIE ALLE SITZEN?', ['SITZEN?']], [T.holt, T.mus, 'ALSO HOLT RÜDIGER BIERBÄNKE.', ['BIERBÄNKE.']],
  [T.mus, T.kap, 'ABER BIERBÄNKE OHNE MUSIK?', ['MUSIK?']], [T.kap, T.ki, 'ALSO KOMMT EINE BLASKAPELLE.', ['BLASKAPELLE.']], [T.ki, T.rad, 'ABER DIE KINDER LANGWEILEN SICH.', ['KINDER']], [T.rad, T.pol, 'ALSO KOMMT EIN RIESENRAD.', ['RIESENRAD.']], [T.pol, T.schn, 'ABER JETZT KOMMT DIE POLIZEI.', ['POLIZEI.']], [T.schn, T.ex, 'UND SCHNEIDET DAS BAND DURCH!', ['BAND', 'DURCH!']],
  [T.ex, T.st2, 'DAS IST DAS STANDSTREIFEN&shy;FEST VON RÜDIGER!', ['STANDSTREIFEN&shy;FEST']], [T.st2, T.weg, 'UND DER STAU?', ['STAU?']], [T.weg, T.kein, 'IST SEIT EINER STUNDE WEG.', ['WEG.']], [T.kein, T.und2, 'ABER KEINER FÄHRT.', ['KEINER']],
  [T.und2, T.hg, 'UND SCHEISS RÜDIGER?', ['SCHEISS']], [T.hg, T.zet, 'HÄNGT OBEN IM RIESENRAD FEST.', ['RIESENRAD', 'FEST.']], [T.zet, T.ohn, 'MIT STRAFZETTEL.', ['STRAFZETTEL.']], [T.ohn, T.q, 'OHNE WURST.', ['OHNE']],
  [T.q, T.ch, 'WAS KOSTET PARKEN AUF DEM STANDSTREIFEN?', ['KOSTET', 'STANDSTREIFEN?']], [T.ch, T.like, 'CHAOS-LEVEL 3.', ['CHAOS-LEVEL', '3.']], [T.like, PE + 1, 'JEDER LIKE, JEDER KOMMENTAR UND JEDES ABO MACHT RÜDIGER MORGEN NOCH CRAZIER.', ['LIKE,', 'KOMMENTAR', 'ABO', 'CRAZIER.']],
];

function brand() { ctx.save(); ctx.font = `900 30px ${FONT}`; ctx.textBaseline = 'middle'; const a = 'FAKTENFABRIK', b = 'RÜDIGER'; const wa = ctx.measureText(a).width, wb = ctx.measureText(b).width; const x = W / 2 - (wa + wb + 70) / 2, y = 205;
  roundRect(x - 18, y - 26, wa + 36, 52, 14); ctx.fillStyle = 'rgba(20,23,31,0.82)'; ctx.fill(); ctx.fillStyle = '#ffd33d'; ctx.fillText(a, x, y + 1); roundRect(x + wa + 34, y - 26, wb + 36, 52, 14); ctx.fillStyle = '#ff7a12'; ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillText(b, x + wa + 52, y + 1); ctx.restore(); }

function drawLabels(p, w) {
  let al; const WH = ['#ffffff', '#1a1a1a'], RD = '#e8312a', BL = '#1b4fa0', GE = ['#ffd33d', '#1a1a1a'], on = (a, b, txt, y, s, ...c) => { if ((al = popA(p, a, b)) > 0) label(txt, W / 2, y, s * popS(p, a), al, ...c); };
  if (p < T.ruh) frageSchild(p, T.du);
  if (p >= T.ruh && p < T.ch) label('CHAOS-LEVEL 3', 210, 290, 34, Math.min(1, (p - T.ruh) / .3), '#ff7a12');
  if ((al = popA(p, T.du + .15, wt('Stau', T.du))) > 0) { const [x, y] = project(duCar.position.clone().add(V(-.5, 2.2, 0))); label('DU', x, clamp(y, 480, 1050), 60 * popS(p, T.du + .15), al, RD); }
  on(T.hu + .1, T.ra, 'KNURRR!', 440, 96, ...GE); on(T.sts, T.gr, 'STANDSTREIFEN', 440, 76, RD); on(T.gr + .1, T.mk, 'ZISCH!', 440, 96, '#ff7a12'); on(T.mk, T.rauch, '„Merkt doch keiner.“', 418, 52, ...WH);
  on(T.dein + .1, T.best, '„Mmmh!“', 440, 84, ...WH); on(T.best + .15, T.alle, '„Eine Wurst, bitte!“', 430, 56, ...WH);
  if (p > T.alle + .05 && p < T.wo) label(`BESTELLUNGEN: ${Math.round(lerp(1, 312, ease((p - T.alle) / (T.wo - T.alle - .3))))}`, W / 2, 430, 62, 1, ...GE);
  on(T.wo + .15, T.holt, '„Und wohin jetzt?“', 430, 60, ...WH); on(T.mus + .1, T.kap, '…', 430, 90, ...WH); on(T.bk, T.ki, 'UMTATA!', 440, 96, ...GE); on(T.ki + .15, T.rad, '„Wie lange noch?“', 430, 60, ...WH); on(T.rad + .5, T.rr + .9, 'RUMMS!', 440, 96, RD);
  on(T.pol + .05, T.po2, 'TATÜTATA!', 440, 88, BL); on(T.band + .02, T.ex, 'SCHNIPP!', 440, 96, RD);
  on(T.weg, T.kein, 'FREIE FAHRT', 440, 84, '#2fa35b'); on(T.kein + .1, T.und2, '„Noch eine Wurst!“', 430, 58, ...WH); on(T.und2 + .3, T.hg, '„Merkt … doch keiner?“', 418, 50, ...WH); on(T.ohn + .05, T.q, 'KNURRR!', 440, 84, ...GE);
  if (p >= T.q && p < T.ch) label('PRÜFUNGSFRAGE', W / 2, 388, 62, Math.min(1, (p - T.q) / .18), '#ffd33d', '#1a1a1a');
  if ((al = popA(p, T.ch, T.like)) > 0) { label('CHAOS-LEVEL 3', W / 2, 322, 66 * popS(p, T.ch), al, '#ff7a12'); label('Noch 908 Punkte bis Level 4 · Stand 26.12.', W / 2, 430, 36, al, ...WH); }
  if ((al = popA(p, T.like, PE + 1)) > 0) { label('Morgen: Chaos-Level 4?', W / 2, 322, 54 * popS(p, T.like), al, '#ff7a12'); label('👍 Like · 💬 Kommentar · ➕ Abo', W / 2, 420, 38, al, ...WH); }
  if (p < T.A - .02 || p > T.cr - .15) return; let oy = 770;
  for (const [ts, k, txt] of [[T.A, 'A', '70 Euro'], [T.B, 'B', '20 Euro'], [T.C, 'C', 'Einen Nudelsalat'], [T.D, 'D', 'Frag Rüdiger']]) {
    if (p < ts) { oy += 112; continue; } const a = Math.min(1, (p - ts) / .18); ctx.save(); ctx.globalAlpha = a; const x0 = 90, w = W - 260, h = 96, yy = oy + (1 - a) * 20;
    roundRect(x0, yy, w, h, 26); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 4; ctx.fillStyle = 'rgba(255,255,255,0.97)'; ctx.fill(); ctx.shadowColor = 'transparent'; roundRect(x0 + 14, yy + 14, 68, 68, 18); ctx.fillStyle = '#ff7a12'; ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = `900 46px ${FONT}`; ctx.textBaseline = 'middle'; ctx.textAlign = 'center'; ctx.fillText(k, x0 + 48, yy + h / 2 + 2); ctx.textAlign = 'left'; ctx.fillStyle = '#1a1a1a'; ctx.font = `800 40px ${FONT}`; ctx.fillText(txt, x0 + 104, yy + h / 2 + 2, w - 124); ctx.restore(); oy += 112; }
}

window.renderFrame = function (t) {
  const p = t * SPEED, s = shotAt(p), opt = s[3] || {}, w = opt.w ? opt.w(p) : p;
  hemi.intensity = 1.2; sun.intensity = 2.0;
  updateWelt(w, opt); const u = clamp((p - s[0]) / (Math.min(s[1], PE) - s[0]), 0, 1), cam = s[2](u, p, w);
  nah(w, cam.pos, s); if (opt.nach) opt.nach(u, p, w, cam);
  camera.position.copy(cam.pos); camera.fov = cam.fov; camera.near = .08; camera.far = 3000; camera.updateProjectionMatrix(); camera.lookAt(cam.tgt); camera.updateMatrixWorld();
  const half = clamp(cam.pos.distanceTo(cam.tgt) * .9, 11, 420), c2 = sun.shadow.camera; c2.left = c2.bottom = -half; c2.right = c2.top = half; c2.near = 1; c2.far = half * 4 + 200; c2.updateProjectionMatrix(); sun.shadow.normalBias = half * .0035;
  sun.target.position.copy(cam.tgt); sun.position.copy(cam.tgt).add((opt.sunB ? V(-.75, 1, -.3) : V(.45, 1, -.6)).normalize().multiplyScalar(half * 1.6 + 80)); renderer.render(scene, camera);
  const age = (p - s[0]) / SPEED; if (opt.whip && age < .16) { const k = 1 - age / .16; ctx.filter = `blur(${(14 * k).toFixed(1)}px)`; const dx = 60 * k * k; ctx.drawImage(glc, -dx, 0, W + 2 * dx, H); ctx.filter = 'none'; } else ctx.drawImage(glc, 0, 0);
  if (!window.__vig) { const g = ctx.createRadialGradient(W / 2, H * .46, H * .32, W / 2, H * .5, H * .78); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,14,30,0.42)'); window.__vig = g; } ctx.fillStyle = window.__vig; ctx.fillRect(0, 0, W, H);
  brand(); drawLabels(p, w); drawCaption(p); return out.toDataURL('image/jpeg', .92);
};
window.DUR = DUR; window.__R = renderer; window.__S = scene; window.__T = THREE; window.ready = Promise.resolve(true);