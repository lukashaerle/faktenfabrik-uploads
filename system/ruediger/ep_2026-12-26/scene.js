// Rüdiger als Prüfungsfrage (T14), Folge 11 für den 26.12.2026: Tempo mit Anhänger (Kloß-Express). Figuren v5. Vorlage: ep_vorlage_pruefung.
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
const EP = new URLSearchParams(location.search).get('ep') || 'ep_2026-12-26';
const WD = (await (await fetch(`./${EP}/words.json`)).json()).words.filter(w => !/[\[\]]/.test(w.text));
const nrm = s => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const wt = (w, ab = 0, n = 0) => { let k = 0; for (const q of WD) if (q.start >= ab && nrm(q.text).startsWith(nrm(w)) && k++ === n) return q.start; throw new Error('Wort fehlt: ' + w); };
const wx = (w, ab = 0) => { for (const q of WD) if (q.start >= ab && nrm(q.text) === nrm(w)) return q.start; throw new Error('Wort fehlt: ' + w); };
const SPEED = 1.06, HALT = 2.0, PV = WD[WD.length - 1].end, DUR = Math.round((PV / SPEED + HALT) * 30) / 30, PE = DUR * SPEED;
const T = {};
T.zw = wt('Zweiter'); T.se = wt('sechzehn'); T.aut = wt('Autobahn'); T.du = wx('Du'); T.und = wx('Und', T.du); T.r1 = wt('Rüdiger', T.und); T.sr1 = wt('Scheiß'); T.ruh = wt('Rüdiger', T.sr1, 1);
T.kl = wt('fünfhundert'); T.anh = wt('Anhänger'); T.aber = wx('Aber', T.anh); T.also = wx('Also', T.aber); T.voll = wt('Vollgas'); T.merkt = wt('Merkt'); T.a2 = wx('Aber', T.merkt); T.es = wt('merkt', T.a2);
T.ueb = wx('Also', T.a2); T.ueb2 = wt('überholt'); T.noch = wx('Aber', T.ueb); T.haengt = wt('hängt'); T.heb = wx('Also', T.noch); T.ab = wt('hebt'); T.mitr = wx('Mit', T.heb); T.unten = wt('Unten'); T.stau = wt('Stau'); T.mit = wx('Also', T.stau); T.alle = wt('alle', T.mit);
T.wohn = wx('Also', T.mit + .1); T.dran = wt('dran', T.wohn); T.zug = wx('Also', T.dran); T.zu2 = wx('Zug', T.zug); T.fahr = wx('Aber', T.zug); T.scha = wx('Also', T.fahr); T.schaf = wt('Schaffner'); T.stadt = wx('Also', T.schaf); T.bahn = wt('Bahnhof'); T.luft = wt('Luft');
T.ex = wx('Das', T.luft); T.kx = wt('Kloß', T.ex); T.von = wx('von', T.kx); T.kloe = wx('Und', T.von); T.land = wt('Landen'); T.dir = wx('dir', T.land); T.warm = wt('Noch', T.land); T.und2 = wx('Und', T.warm); T.sitzt = wt('Sitzt'); T.ohne = wt('Ohne', T.sitzt); T.sechs = wt('Sechzehn', T.ohne);
T.q = wx('Also', T.sechs); T.A = wx('A', T.q); T.B = wx('B', T.A); T.C = wx('C', T.B); T.D = wx('D', T.C); T.ch = wt('Chaos'); T.dank = wt('Dank'); T.like = wt('Jeder', T.ch);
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

// ---------- Autobahn bei Sonnenuntergang (Fahrtrichtung +x; rechts = +z). Unsere Fahrbahn z 0.6..9.0, Gegenfahrbahn z -0.6..-9.0
const LZ = { L: 2.5, R: 6.2 }, HOCH = 11;
{ const asph = lam('#5a5a60'), m = new THREE.Matrix4();
  for (const s of [1, -1]) { const a = new THREE.Mesh(new THREE.BoxGeometry(2900, .1, 8.6), asph); a.position.set(1150, .01, s * 4.8); a.receiveShadow = true; scene.add(a);
    const sh = new THREE.Mesh(new THREE.BoxGeometry(2900, .08, 1.6), lam('#6c6c70')); sh.position.set(1150, .005, s * 9.9); sh.receiveShadow = true; scene.add(sh);
    for (const z of [.85, 8.85]) { const l = new THREE.Mesh(new THREE.BoxGeometry(2900, .02, .18), new THREE.MeshBasicMaterial({ color: '#f2eee6' })); l.position.set(1150, .07, s * z); scene.add(l); } }
  const dash = new THREE.InstancedMesh(new THREE.BoxGeometry(6, .02, .16), new THREE.MeshBasicMaterial({ color: '#f2eee6' }), 330); let k = 0;
  for (let x = -300; x < 2600; x += 18) for (const s of [1, -1]) { if (k >= 330) break; m.makeTranslation(x, .07, s * 4.35); dash.setMatrixAt(k++, m); } dash.count = k; scene.add(dash);
  const mg = new THREE.Mesh(new THREE.BoxGeometry(2900, .12, 1.1), lam('#7f8a50')); mg.position.set(1150, .03, 0); scene.add(mg);
  for (const z of [.25, -.25]) { const pl = mesh(new THREE.BoxGeometry(2900, .32, .06), new THREE.MeshStandardMaterial({ color: '#c7ccd2', metalness: .7, roughness: .35 })); pl.position.set(1150, .62, z); scene.add(pl); }
  const pf = new THREE.InstancedMesh(new THREE.BoxGeometry(.1, .7, .1), lam('#8b9097'), 740); k = 0; for (let x = -300; x < 2600 && k < 740; x += 4) { m.makeTranslation(x, .4, 0); pf.setMatrixAt(k++, m); } pf.count = k; scene.add(pf);
  const N = 1300, tg = new THREE.InstancedMesh(new THREE.ConeGeometry(1.6, 4.2, 9), lam('#ffffff'), N), kr = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1.25, 1), lam('#ffffff'), N), st = new THREE.InstancedMesh(new THREE.CylinderGeometry(.16, .22, 2.4, 7), lam('#6b4a30'), N * 2), q = new THREE.Quaternion(), z0 = new THREE.Matrix4().makeScale(0, 0, 0), GR = ['#2f5a3c', '#3b6a3a', '#47703a', '#2b5046'], BR = ['#8a6a4c', '#9a7448', '#7b5d48', '#a08458'];
  for (let i = 0; i < N * 2; i++) { const s = 1.0 + 1.0 * rnd(), side = i % 2 ? 1 : -1, z = side * (21 + Math.pow(rnd(), 1.3) * 95), x = -300 + rnd() * 2900, nd = i < N, im = nd ? tg : kr, j = nd ? i : i - N; m.compose(V(x, (nd ? 3.1 : 2.9) * s, z), q, V(s, s, s)); im.setMatrixAt(j, m); im.setColorAt(j, new THREE.Color((nd ? GR : BR)[i % 4])); m.compose(V(x, 1.1 * s, z), q, V(s, s, s)); st.setMatrixAt(i, m); }
  tg.castShadow = kr.castShadow = true; scene.add(tg, kr, st);
  // Stadt am Horizont
  const ft = canvasTex(128, 256, (g, w, h) => { g.fillStyle = '#d3b0a4'; g.fillRect(0, 0, w, h); for (let y = 0; y < 14; y++) for (let x = 0; x < 6; x++) { g.fillStyle = (x * 7 + y * 13 + x * y) % 5 < 2 ? '#ffe39a' : '#8f7f92'; g.fillRect(9 + x * 20, 10 + y * 17, 12, 10); } });
  const hs = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial({ map: ft, emissive: '#ffffff', emissiveMap: ft, emissiveIntensity: .42 }), 260); for (let i = 0; i < 260; i++) { const w = 14 + rnd() * 14, h = 16 + rnd() * 52; m.compose(V(-200 + rnd() * 2700, h / 2, (i % 2 ? 1 : -1) * (170 + rnd() * 120)), q, V(w, h, w)); hs.setMatrixAt(i, m); hs.setColorAt(i, new THREE.Color(['#ffd9c0', '#f1c2b4', '#e8cdb0', '#d9b8c8'][i % 4])); } scene.add(hs);
  for (let i = 0; i < 90; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, color: ['#ffd8c4', '#ffe9d6', '#f7bfae'][i % 3], transparent: true, opacity: .8, depthWrite: false, fog: false })); const w = 26 + rnd() * 40; s.scale.set(w, w * .34, 1); s.position.set(-250 + Math.floor(i / 3) * 90 + (i % 3) * 16, 40 + rnd() * 45 + (i % 3) * 3, (Math.floor(i / 3) % 2 ? 1 : -1) * (90 + rnd() * 80)); scene.add(s); } }

// ---------- Wege. X des Kombis, Höhe H(x) auf der „Schiene in der Luft“
const OFF = [[0, -52], [T.und, -34], [T.sr1, -22], [T.ruh, -16], [T.also, -11], [T.merkt, 16], [T.a2, 22]];
const off = w => { for (let i = 1; i < OFF.length; i++) if (w < OFF[i][0]) return lerp(OFF[i - 1][1], OFF[i][1], ease((w - OFF[i - 1][0]) / (OFF[i][0] - OFF[i - 1][0]))); return 22; };
const VF = 26, BD = T.ex + .8 - T.bahn, XBR0 = 20 * T.bahn + 22 + (VF - 20) * (T.bahn - T.a2), XB = XBR0 + VF * BD / 2;
const xr = w => { if (w < T.a2) return 20 * w + off(w); if (w < T.bahn) return 20 * w + 22 + (VF - 20) * (w - T.a2); if (w < T.bahn + BD) { const t = w - T.bahn; return XBR0 + VF * (t - t * t / (2 * BD)); } if (w < T.q) return XB; const t = w - T.q; return XB + (t < 2 ? VF / 4 * t * t : VF + VF * (t - 2)); };
const XT = xr(T.heb) + 9.2, VOR = 9.5;
const Hf = (x, w) => w < T.heb - .05 ? 0 : HOCH * ease((x - XT) / 34), Pf = (x, w) => Math.atan((Hf(x + .4, w) - Hf(x - .4, w)) / .8);
const flug = w => ease((w - T.heb) / 1.5), bob = (w, s) => flug(w) * (.16 * Math.sin(w * 2.1 + s * .35) + .06 * Math.sin(w * 4.7 + s));
const xdu = w => w < T.kloe - 1 ? 20 * w : XB + VOR - 1.2 + 5 * (w - T.land - .5);

// ---------- Fahrzeuge
const rCar = FIG.kombi(); scene.add(rCar);
{ const R = new FIG.Bau(), pw = [[.72, .375, .02], [.86, .445, .06], [1.02, .465, .08], [1.18, .425, .04], [1.32, .335, 0], [1.42, .235, -.02]]; R.add('stoff', FIG.mantel(pw, { zs: 1.12, gap: .95, nh: 48, np: 60, farbe: h => (h > .3 && h < .42) || (h > .58 && h < .7) ? '#eef4f2' : '#d6f51e' }), null); const g = new THREE.Group(); R.fertig(g); g.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.side = THREE.DoubleSide; } }); rCar.userData.rued.add(g); }   // Level 3: zweite Warnweste
const duCar = FIG.wagen({ farbe: '#b8140e', dach: -1.15, holz: false, traeger: false, kz: 'DU 1', lehne: .4, kopfst: false }); scene.add(duCar);
{ const d = FIG.person({ i: 6 }); d.scale.setScalar(.9); d.position.set(0, .04, -.35); d.userData.leg.forEach(l => l.visible = false); d.userData.arm.forEach(a => a.rotation.z = 1.25); duCar.add(d); duCar.userData.du = d; }
const NS = 64, VK = FIG.verkehr(NS + 10);
scene.add(VK.g); const FARB = ['#d9483b', '#2f6fd6', '#e9ebee', '#3a3f46', '#e8a13a', '#8d949c', '#1f7a5a', '#f4f4f2', '#7d1f2a', '#24406b'];

// ---------- Anhänger voller Klöße (Deichsel zeigt nach +x, Achse bei x 0)
const kloMat = new THREE.MeshStandardMaterial({ color: '#f6dfa4', roughness: .55 }), KR = .185, kloGeo = new THREE.SphereGeometry(KR, 18, 14);
const HAUF = []; for (const [nx, nz, y] of [[7, 4, 1.06], [6, 4, 1.3], [6, 3, 1.54], [4, 3, 1.77], [3, 2, 1.98], [1, 1, 2.16]]) for (let a = 0; a < nx; a++) for (let b = 0; b < nz; b++) HAUF.push([(a - (nx - 1) / 2) * .345 + (rnd() - .5) * .06, y + (rnd() - .5) * .05, (b - (nz - 1) / 2) * .34 + (rnd() - .5) * .06]);
function makeAnh() { const g = new THREE.Group(), B = new FIG.Bau(), RB = (a, b, c, r = .03) => new RoundedBoxGeometry(a, b, c, 2, r), ZN = '#b9c2ca', RO = '#c4342b';
  B.add('metall', RB(2.6, .08, 1.6), '#8f979f', { p: V(0, .6, 0) }); for (const s of [1, -1]) { B.add('lack', RB(2.6, .56, .06), RO, { p: V(0, .92, s * .8) }).add('metall', RB(2.66, .07, .1), ZN, { p: V(0, 1.21, s * .8) }); B.add('lack', RB(.06, .56, 1.6), RO, { p: V(s * 1.3, .92, 0) }).add('metall', RB(.1, .07, 1.66), ZN, { p: V(s * 1.3, 1.21, 0) }); for (const x of [1.28, -1.28]) B.add('metall', RB(.09, .66, .09), ZN, { p: V(x, .9, s * .8) });
    B.add('matt', new THREE.CylinderGeometry(.36, .36, .22, 26), '#1b1c20', { p: V(0, .36, s * .98), r: [Math.PI / 2, 0, 0] }).add('metall', new THREE.CylinderGeometry(.2, .2, .24, 18), '#dfe4e8', { p: V(0, .36, s * .98), r: [Math.PI / 2, 0, 0] }); B.add('matt', RB(.95, .06, .26), '#2a2d32', { p: V(0, .78, s * .99) });
    B.add('glanz', RB(.05, .14, .24), '#c5161f', { p: V(-1.35, .66, s * .62) }).add('metall', FIG.schlauch([V(1.25, .56, s * .55), V(1.95, .54, s * .12), V(2.2, .54, s * .04)], [.05], { n: 8, m: 8 }), ZN); }
  B.add('metall', RB(.34, .14, .14), '#6e767e', { p: V(2.28, .55, 0) }).add('matt', RB(.5, .12, .03), '#f4f5f6', { p: V(-1.345, .84, 0), r: [0, Math.PI / 2, 0] }); B.fertig(g);
  const t = schild('MUTTIS KLÖSSE', 1100, 210, 128, '#fff6da', '#7a1f16', '#c4342b'); for (const s of [1, -1]) { const f = tafel(t, 2.3, .44); f.position.set(0, .93, s * .845); if (s < 0) f.rotation.y = Math.PI; g.add(f); }
  const kl = new THREE.InstancedMesh(kloGeo, kloMat, HAUF.length), m = new THREE.Matrix4(); HAUF.forEach((p, i) => { m.makeTranslation(...p); kl.setMatrixAt(i, m); }); kl.castShadow = kl.receiveShadow = true; kl.frustumCulled = false; g.add(kl); g.userData.kl = kl;
  // Lok-Teile (ab „Zug“): Schornstein, Lampe, Kuhfänger am Heck, das jetzt vorn ist
  const lok = new THREE.Group(), L = new FIG.Bau(); L.add('lack', new THREE.CylinderGeometry(.2, .16, 1.0, 22), '#22252b', { p: V(-.95, 2.0, 0) }).add('lack', new THREE.CylinderGeometry(.34, .2, .3, 22), '#22252b', { p: V(-.95, 2.6, 0) }).add('metall', new THREE.TorusGeometry(.3, .05, 10, 26), '#e0a92a', { p: V(-.95, 2.74, 0), r: [Math.PI / 2, 0, 0] }).add('metall', new THREE.CylinderGeometry(.2, .24, .16, 22), '#e0a92a', { p: V(-1.4, 1.42, 0), r: [0, 0, Math.PI / 2] }).add('glanz', new THREE.SphereGeometry(.17, 16, 12), '#fff3c0', { p: V(-1.47, 1.42, 0) }); for (let i = -3; i <= 3; i++) L.add('lack', new RoundedBoxGeometry(.75, .07, .07, 2, .02), '#c4342b', { p: V(-1.55, .32, i * .2), r: [0, 0, .75] }); L.fertig(lok); g.add(lok); g.userData.lok = lok; lok.visible = false; return g; }
const anh = makeAnh(), anh2 = makeAnh(); scene.add(anh, anh2);
const kette = new THREE.InstancedMesh(new THREE.TorusGeometry(.15, .042, 8, 16), new THREE.MeshStandardMaterial({ color: '#c3cad1', metalness: .8, roughness: .3 }), 34); kette.frustumCulled = false; kette.castShadow = true; scene.add(kette);

// ---------- Wohnwagen mit winkenden Leuten
const WF = ['#e8a13a', '#2f9ab0', '#c74f8a', '#3aa35b', '#7d5bd0'];
const ww = WF.map((f, i) => { const g = new THREE.Group(), B = new FIG.Bau(), RB = (a, b, c, r = .05) => new RoundedBoxGeometry(a, b, c, 3, r), WS = '#f6f3ea';
  B.add('lack', RB(4.5, .95, 2.1, .16), v => v.y > -.02 && v.y < .3 ? f : WS, { p: V(0, .98, 0) }).add('lack', RB(4.4, .5, 2.06, .2), WS, { p: V(0, 2.42, 0) }).add('lack', RB(4.4, 1.5, .08), WS, { p: V(0, 1.75, 1.0) }); for (const x of [-2.0, -.78, 1.98]) B.add('lack', RB(.5, 1.0, .1), WS, { p: V(x, 1.8, -1.0) }); for (const x of [2.16, -2.16]) B.add('lack', RB(.1, 1.2, 2.0), WS, { p: V(x, 1.8, 0) });
  B.add('lack', RB(4.52, .14, 2.14, .06), f, { p: V(0, 2.2, 0) }).add('matt', RB(4.2, .05, 1.9), '#c9a878', { p: V(0, 1.42, .05) }).add('metall', RB(.6, .3, .7), '#dfe4e8', { p: V(.6, 2.75, 0) }); for (const s of [1, -1]) B.add('matt', new THREE.CylinderGeometry(.36, .36, .22, 24), '#1b1c20', { p: V(-.2, .36, s * .95), r: [Math.PI / 2, 0, 0] }).add('metall', new THREE.CylinderGeometry(.2, .2, .24, 16), '#dfe4e8', { p: V(-.2, .36, s * .95), r: [Math.PI / 2, 0, 0] }).add('metall', FIG.schlauch([V(2.1, .55, s * .5), V(2.75, .55, s * .05)], [.05], { n: 8, m: 4 }), '#9aa1a9'); B.fertig(g);
  const leute = [-1.38, 1.0].map((x, k) => { const p = FIG.person({ i: 11 + i * 3 + k * 7, kind: (i + k) % 3 === 0, q: .5 }); p.position.set(x, (i + k) % 3 === 0 ? .55 : .02, -.62); p.rotation.y = Math.PI / 2; p.userData.leg.forEach(l => l.visible = false); g.add(p); return p; }); g.userData.leute = leute;
  for (let k = 0; k < 9; k++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.07, 8, 6), new THREE.MeshBasicMaterial({ color: PAL[k % 8] })); b.position.set(-2 + k * .5, 2.62 - .1 * Math.abs(Math.sin(k * 1.3)), -1.08); g.add(b); } scene.add(g); return g; });
const WS0 = 7.6, WSD = 6.6;

// ---------- Schaffner auf dem Trittbrett (am hinteren Seitenfenster des Kombis)
const schaff = new THREE.Group(); rCar.add(schaff);
{ const p = FIG.person({ i: 4, jacke: '#1f3f86', hose: '#1b2a4a', muetze: false, haar: '#5a3a22', glatt: true, schal: false }); schaff.add(p); schaff.userData.p = p; const K = p.userData.kopf, c = new FIG.Bau(); c.add('matt', new THREE.CylinderGeometry(.31, .285, .17, 30), '#c4211d', { p: V(-.02, .25, 0) }).add('matt', new THREE.CylinderGeometry(.34, .33, .05, 30), '#c4211d', { p: V(-.02, .35, 0) }).add('metall', new THREE.TorusGeometry(.29, .022, 8, 30), '#e0a92a', { p: V(-.02, .19, 0), r: [Math.PI / 2, 0, 0] }).add('lack', new RoundedBoxGeometry(.2, .025, .4, 2, .01), '#16181c', { p: V(.33, .17, 0), r: [0, 0, -.2] }); c.fertig(K);
  const b = mesh(new RoundedBoxGeometry(1.1, .07, .6, 2, .03), '#8e5c2a'); b.position.set(0, -.04, 0); schaff.add(b); const tk = tafel(schild('FAHRKARTE?', 700, 300, 116, '#fff3c9', '#1a1a1a', '#e0a92a'), .62, .27); tk.position.set(.74, 1.62, .27); tk.rotation.y = Math.PI / 2 + .25; p.add(tk); schaff.userData.tk = tk; }

// ---------- Bahnhof in der Luft (rechts neben der „Schiene“), fällt Stück für Stück vom Himmel
const bhf = []; { const t = schild('KLOSSHAUSEN', 1400, 230, 150, '#1b4fa0', '#ffffff', '#ffffff');
  for (let k = 0; k < 8; k++) { const g = new THREE.Group(), B = new FIG.Bau(), RB = (a, b, c, r = .04) => new RoundedBoxGeometry(a, b, c, 2, r); B.add('matt', RB(8.9, .5, 7.2), '#cfc4b4', { p: V(0, HOCH - .05, 8.1) }).add('matt', RB(8.9, .06, .5), '#ffffff', { p: V(0, HOCH + .22, 4.9) }).add('lack', RB(8.9, .34, 6.2, .1), '#b5392c', { p: V(0, HOCH + 4.5, 8.7) }).add('lack', RB(8.9, .5, .14), '#f3ead8', { p: V(0, HOCH + 4.4, 5.6) }); for (const x of [-3.2, 3.2]) B.add('metall', new THREE.CylinderGeometry(.11, .13, 4.3, 14), '#2f6b4a', { p: V(x, HOCH + 2.3, 7.4) }).add('metall', FIG.schlauch([V(x, HOCH + 3.5, 7.4), V(x, HOCH + 4.1, 7.1), V(x, HOCH + 4.35, 6.2)], [.07], { n: 8, m: 8 }), '#2f6b4a'); B.add('matt', RB(.9, HOCH, .9, .08), '#b9b0a4', { p: V(0, HOCH / 2 - .2, 11.0) }).add('matt', RB(.6, .6, 6.4, .08), '#b9b0a4', { p: V(0, HOCH - .5, 8.3) }); B.fertig(g);
    if (k === 2 || k === 5) { const s = tafel(t, 6.4, 1.05); s.rotation.y = Math.PI; s.position.set(0, HOCH + 3.3, 5.45); g.add(s); } for (let j = 0; j < 9; j++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.11, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffe39a' })); b.position.set(-4 + j, HOCH + 4.02 - .12 * (j % 2), 5.5); g.add(b); }
    g.position.x = XB - 31 + k * 9; scene.add(g); bhf.push(g); } }
const uhr = new THREE.Group(); scene.add(uhr); { const t = canvasTex(400, 400, (g, w) => { g.fillStyle = '#fff'; g.beginPath(); g.arc(w / 2, w / 2, 190, 0, 7); g.fill(); g.lineWidth = 18; g.strokeStyle = '#1a1a1a'; g.stroke(); for (let i = 0; i < 12; i++) { g.save(); g.translate(w / 2, w / 2); g.rotate(i * Math.PI / 6); g.fillStyle = '#1a1a1a'; g.fillRect(-7, -172, 14, 36); g.restore(); } g.lineCap = 'round'; g.lineWidth = 20; const z = (a, l) => { g.beginPath(); g.moveTo(w / 2, w / 2); g.lineTo(w / 2 + Math.sin(a) * l, w / 2 - Math.cos(a) * l); g.stroke(); }; z(4.27 / 12 * 2 * Math.PI, 95); g.lineWidth = 13; z(16 / 60 * 2 * Math.PI, 145); }); const d = new THREE.Mesh(new THREE.CircleGeometry(.75, 40), new THREE.MeshBasicMaterial({ map: t })); d.rotation.y = Math.PI; d.position.set(0, 0, -.12); uhr.add(d); const r = mesh(new THREE.CylinderGeometry(.82, .82, .2, 40), '#22252b'); r.rotation.x = Math.PI / 2; uhr.add(r); uhr.position.set(XB + .5, HOCH + 3.2, 6.6); }
const gross = new THREE.Group(); scene.add(gross); { const s = tafel(schild('KLOSS-EXPRESS', 2000, 380, 236, '#ffd33d', '#7a1f16', '#c4342b'), 15, 2.85); s.rotation.y = Math.PI; gross.add(s); for (let i = 0; i < 30; i++) for (const y of [1.55, -1.55]) { const b = new THREE.Mesh(new THREE.SphereGeometry(.13, 8, 6), new THREE.MeshBasicMaterial({ color: '#fff3c0' })); b.position.set(-7.4 + i * .51, y, -.1); gross.add(b); } gross.position.set(XB + 1, HOCH + 6.2, 5.7); }
const leute = Array.from({ length: 13 }, (_, i) => { const g = FIG.person({ i: 40 + i, kind: i % 5 === 2, q: .5 }); scene.add(g); return g; });
const erna = new THREE.Group(); scene.add(erna); { const e = FIG.erna({ roll: false }); e.position.y = .55; erna.add(e); const k = mesh(new THREE.SphereGeometry(.72, 26, 20), kloMat); k.position.y = 0; erna.add(k); erna.userData.e = e; }

const zettel = new THREE.Group(); scene.add(zettel); { const t = canvasTex(1024, 760, (g, w, h) => { g.fillStyle = '#fffdf6'; g.fillRect(0, 0, w, h); g.fillStyle = '#e8312a'; g.fillRect(0, 40, w, 170); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.font = `900 104px ${FF}`; g.fillText('STRAFZETTEL', w / 2, 130); g.fillStyle = '#1a1a1a'; g.font = `800 56px ${FF}`; g.fillText('Mit Anhänger 16 km/h zu schnell', w / 2, 280, 960); g.font = `900 210px ${FF}`; g.fillStyle = '#e8312a'; g.fillText('140 € + 1', w / 2, 480, 960); g.fillStyle = '#1a1a1a'; g.font = `800 46px ${FF}`; g.fillText('Punkt in Flensburg · außerorts', w / 2, 640); }); const f = tafel(t, 1.7, 1.26); zettel.add(f); }
const KN = 300, konf = new THREE.InstancedMesh(new THREE.PlaneGeometry(.2, .12), new THREE.MeshBasicMaterial({ color: '#fff', side: THREE.DoubleSide }), KN), kB = Array.from({ length: KN }, (_, i) => { konf.setColorAt(i, new THREE.Color(PAL[i % 8])); return [-16 + rnd() * 34, rnd() * 12, -4 + rnd() * 12, rnd() * 6.3, .8 + rnd()]; }); konf.frustumCulled = false; scene.add(konf);
// lose Klöße: purzeln auf DU, hüpfen aus dem Anhänger, fallen im Quiz
const LK = 34, lose = new THREE.InstancedMesh(kloGeo, kloMat, LK + 26); lose.frustumCulled = false; lose.castShadow = true; scene.add(lose);
const ZIEL = Array.from({ length: LK }, (_, i) => i < 20 ? V(1.05 + (i % 5) * .27, 1.33 + Math.floor(i / 15) * .26 + .02 * (i % 3), -.52 + (Math.floor(i / 5) % 3) * .42 + (i > 14 ? .2 : 0)) : V(-1.0 + (i - 20) % 5 * .3, 2.06 + Math.floor((i - 20) / 10) * .26, -.45 + Math.floor((i - 20) / 5) % 2 * .5));
const tLand = i => T.land + .1 + i * .045;
const dampf = Array.from({ length: 34 }, (_, i) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, color: '#ffffff', transparent: true, depthWrite: false })); scene.add(s); return s; });
const dampfDu = Array.from({ length: 12 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, color: '#ffffff', transparent: true, depthWrite: false })); scene.add(s); return s; });

// ---------- Bewegung (w = Weltzeit)
function rState(w) { const x = xr(w), y = Hf(x, w) + bob(w, 0), ruck = .05 * ease((w - T.haengt - .1) / .08) * (1 - ease((w - T.haengt - .25) / .4)); return { x: x + ruck * 6, z: LZ.L, y, rot: flug(w) * .05 * Math.sin(w * 1.3), nick: Pf(x, w) + .006 * Math.sin(w * 31) * (1 - flug(w)) + flug(w) * .04 * Math.sin(w * 1.9) }; }
function aState(w) { const s = rState(w); if (w < T.ueb) { const h = Math.max(0, w - T.a2) > 0 ? 1 : 0, zap = h * ease((w - T.es) / .15); return { x: s.x - 4.62, y: h * .16 * Math.abs(Math.sin((w - T.a2) * 11)) * (.4 + zap), z: s.z + h * .22 * Math.sin((w - T.a2) * 13), rot: h * .12 * Math.sin((w - T.a2) * 13), nick: h * .07 * Math.sin((w - T.a2) * 11) }; }
  if (w < T.noch + .1) { const k = ease((w - T.ueb) / (T.noch - T.ueb - .1)); return { x: s.x + lerp(-4.62, VOR, k), y: .1 * Math.abs(Math.sin(w * 12)) * (1 - k), z: s.z + 3.7 * Math.sin(Math.PI * Math.min(1, k * 1.0)), rot: -Math.PI * ease((k - .35) / .6), nick: 0 }; }
  const x = xr(w) + VOR, tipp = ease((w - T.kloe) / .5) * (1 - ease((w - T.und2) / .5)); return { x, y: Hf(x, w) + bob(w, VOR), z: s.z + flug(w) * .5 * Math.sin(w * 1.1), rot: -Math.PI + flug(w) * .08 * Math.sin(w * 1.7), nick: -Pf(x, w) - .05 * Math.sin(w * 2.3) * flug(w) + .62 * tipp }; }
const setz = (g, s) => { g.position.set(s.x, s.y, s.z); g.rotation.set(0, s.rot, s.nick, 'YXZ'); };
const wirf = (a, b, k, h) => a.clone().lerp(b, k).add(V(0, h * 4 * k * (1 - k), 0));
function updateWelt(w) {
  const R0 = rState(w), A0 = aState(w); setz(rCar, R0); setz(anh, A0); rCar.updateMatrixWorld(true); anh.updateMatrixWorld(true);
  { const wr = (Math.min(R0.x, xr(T.heb)) / .39) % 6.283; for (const r of rCar.userData.rad) r.rotation.z = -wr - flug(w) * w * 3; }
  rueGesicht(w, R0);
  const xd = xdu(w), zd = w < T.kloe - 1 ? LZ.R : LZ.L; duCar.position.set(xd, 0, zd); duCar.rotation.set(0, 0, .004 * Math.sin(w * 27) + (w > T.land ? .02 * Math.sin(w * 30) * (1 - ease((w - T.warm) / .3)) : 0)); for (const r of duCar.userData.rad) r.rotation.z = -(xd / .39) % 6.283; duCar.visible = w < T.a2 || (w > T.kloe - .5 && w < T.und2);
  anh.userData.lok.visible = w > T.zug; anh.userData.lok.scale.setScalar(Math.max(.01, ease((w - T.zug) / .25) + .18 * Math.sin(Math.min(1, Math.max(0, w - T.zug) / .4) * Math.PI)));
  // Kette
  { const vis = w >= T.ueb && !(w < T.ueb); kette.visible = vis; if (vis) { const vorn = w >= T.noch, a = rCar.localToWorld(V(vorn ? 2.28 : -2.3, .55, 0)), b = anh.localToWorld(V(2.42, .55, 0)), L = a.distanceTo(b), sag = vorn ? .9 * (1 - ease((w - T.noch) / .7)) + .06 : .25, n = Math.min(34, Math.max(4, Math.round(L / .22))), d = b.clone().sub(a).normalize(), q = new THREE.Quaternion().setFromUnitVectors(V(1, 0, 0), d), q2 = new THREE.Quaternion(), m = new THREE.Matrix4(); for (let i = 0; i < n; i++) { const k = (i + .5) / n, p = a.clone().lerp(b, k); p.y = Math.max(.12, p.y - sag * 4 * k * (1 - k)); q2.copy(q).multiply(new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), i % 2 ? Math.PI / 2 : 0)); m.compose(p, q2, V(1.15, .8, 1)); kette.setMatrixAt(i, m); } kette.count = n; kette.instanceMatrix.needsUpdate = true; } }
  ww.forEach((g, i) => { const t0 = T.wohn + .25 + i * .24, k = ease((w - t0) / .55); g.visible = w > t0; const x = xr(w) - WS0 - i * WSD; g.position.set(x, lerp(0, Hf(x, w), 1) - 10.5 * (1 - k) + bob(w, -WS0 - i * WSD), LZ.L + flug(w) * .35 * Math.sin(w * 1.1 - i * .8)); g.rotation.set(0, .05 * Math.sin(w * 1.3 - i), .5 * (1 - k) + .05 * Math.sin(w * 1.9 - i * .9), 'YXZ'); g.userData.leute.forEach((p, j) => { p.userData.arm[0].rotation.z = 2.5 + .45 * Math.sin(w * 9 + i + j * 2); p.userData.arm[1].rotation.z = j ? 2.2 : 2.4 + .4 * Math.sin(w * 8 + i); }); });
  { const da = w > T.scha, k = ease((w - T.scha) / .4), rein = w > T.B && w < T.ch ? ease((w - T.B) / .3) * (1 - ease((w - T.C) / .3)) : 0, p = schaff.userData.p; schaff.visible = da; schaff.position.set(-1.05 + .5 * rein, -.12 + 2.4 * (1 - k) + .5 * rein, -1.3); schaff.scale.setScalar(.94); schaff.rotation.y = .62 + .12 * Math.sin(w * 2.3); const zeig = w < T.stadt || (w > T.ohne - .1 && w < T.q) || w > T.B; const wink = (w > T.schaf && w < T.kloe) || w > T.like; p.userData.arm[0].rotation.set(0, 0, zeig ? 1.75 + .08 * Math.sin(w * 7) : .3); p.userData.arm[1].rotation.set(0, 0, wink ? 2.7 + .4 * Math.sin(w * 10) : .5); p.userData.kopf.rotation.set(0, -.15 + .3 * Math.sin(w * 2), .08 * Math.sin(w * 6)); schaff.userData.tk.visible = zeig && w < T.q; }
  bhf.forEach((g, k) => { const t0 = T.stadt + .12 + k * .14, q = ease((w - t0) / .34); g.visible = w > t0; g.position.y = 26 * (1 - q) + .35 * Math.max(0, Math.sin((w - t0 - .34) * 16)) * Math.exp(-Math.max(0, w - t0 - .34) * 7) * (w > t0 + .34 ? 1 : 0); }); uhr.visible = w > T.bahn;
  { const k = w > T.kx - .1 ? ease((w - T.kx + .1) / .22) + .15 * Math.sin(clamp((w - T.kx + .1) / .4, 0, 1) * Math.PI) : 0; gross.visible = k > .01; gross.scale.setScalar(Math.max(.01, k * .76)); }
  // Leute: erst im Stau, dann auf dem Bahnsteig
  { const imBhf = w > T.stadt, XJ = xr(T.mit) + 9; leute.forEach((g, i) => { g.visible = w > T.heb && (!imBhf || w > T.bahn - .3); const hp = .22 * Math.abs(Math.sin(w * 6 + i * 1.3)); if (imBhf) { g.position.set(XB - 14 + i * 2.25 + .4 * Math.sin(i * 5), HOCH + .2 + hp, 6.3 + (i % 3) * .95); g.rotation.y = Math.PI / 2 + .3 * Math.sin(i * 3); } else { g.position.set(XJ - 12 + i * 2.3, .07 + hp, i % 2 ? 4.35 : 9.7); g.rotation.y = Math.PI / 2 + .5 * Math.sin(i * 2.1); } g.userData.arm[0].rotation.z = 2.7 + .35 * Math.sin(w * 9 + i); g.userData.arm[1].rotation.z = 2.6 + .35 * Math.sin(w * 8 + i * 2); }); }
  // Gäste im Quiz: ein zweiter Anhänger überholt, dann Oma Erna auf einem Kloß
  { const k = clamp((w - T.C - .35) / 1.9, 0, 1); anh2.visible = w > T.C && k < 1; anh2.position.set(R0.x + lerp(-9, 9, k), R0.y + .9 + .3 * Math.sin(w * 3), R0.z + 4.2); anh2.rotation.set(0, 0, .08 * Math.sin(w * 4)); }
  { const k = clamp((w - T.D - .1) / 2.0, 0, 1); erna.visible = w > T.D && k < 1; erna.position.set(R0.x - 4.5 + 3.75 * ease((w - T.D - .1) / .55) + 5 * ease((w - T.D - 1.25) / .6), R0.y - .72 + .3 * Math.sin(w * 4), R0.z + 3.0); erna.rotation.set(0, .9, 0); if (erna.userData.e.userData.mimik) erna.userData.e.userData.mimik({ mund: .7, braue: .8, lid: .9, blick: [0, 0], kopf: [0, .3, .05 * Math.sin(w * 5)] }); }
  const kf = (w > T.ex && w < T.kloe) || w > T.ch; konf.visible = kf; if (kf) { const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), one = V(1, 1, 1); kB.forEach((b, i) => { const y = (((b[1] - w * b[4] * 1.5) % 12) + 12) % 12; e.set(w * 3 + b[3], w * 2 + i, b[3]); q.setFromEuler(e); m.compose(V(R0.x + b[0] + .5 * Math.sin(w + b[3]), R0.y - 2 + y, R0.z + b[2]), q, one); konf.setMatrixAt(i, m); }); konf.instanceMatrix.needsUpdate = true; }
  // lose Klöße
  { const m = new THREE.Matrix4(), weg = new THREE.Matrix4().makeScale(0, 0, 0); for (let i = 0; i < LK; i++) { const tl = tLand(i), a = w - (tl - 1.15); if (a < 0 || w > T.und2) { lose.setMatrixAt(i, weg); continue; } const ziel = duCar.position.clone().add(ZIEL[i]); if (a < 1.15) { const s = V(A0.x + 1.1 + .25 * Math.sin(i * 3), A0.y + 1.9, A0.z + .5 * Math.sin(i * 7)), k = a / 1.15; ziel.lerpVectors(s, ziel, k); ziel.y = lerp(A0.y + 1.9, duCar.position.y + ZIEL[i].y, k * k) + .7 * Math.sin(Math.PI * k) * (1 - k); ziel.z += .5 * Math.sin(i * 11) * Math.sin(Math.PI * k); } else ziel.y += .28 * Math.abs(Math.sin((a - 1.15) * 12)) * Math.exp(-(a - 1.15) * 7); m.makeTranslation(ziel.x, ziel.y, ziel.z); lose.setMatrixAt(i, m); }
    for (let j = 0; j < 26; j++) { const fahrt = (w > T.voll - .3 && w < T.kloe - .6) || (w > T.q + 1 && w < T.A), regen = w > T.ch, per = 1.5, a = ((w + j * .37) % per) / per; let p = null; if (regen) p = V(R0.x - 5 + (j * 1.37) % 9, R0.y + 7 - 11 * a, R0.z - 1.8 + (j * .83) % 6); else if (fahrt && j < 9) p = V(A0.x - 1.2 - a * 9, A0.y + 1.9 + 1.1 * Math.sin(a * 3.1) - 2.4 * a * a, A0.z + (((j * .61) % 1) - .5) * (1 + 2 * a)); if (p) m.makeTranslation(p.x, p.y, p.z); lose.setMatrixAt(LK + j, p ? m : weg); }
    { const k = clamp((w - T.A - .25) / .45, 0, 1), k2 = clamp((w - T.A - .7) / .8, 0, 1); if (w > T.A + .25 && k2 < 1) { const auf = rCar.localToWorld(V(-.1, 2.15, -.55)), weit = rCar.localToWorld(V(-1.9, -1.5, -2.4)), p = k < 1 ? wirf(auf.clone().add(V(1.2, 4, .5)), auf, k, 0) : wirf(auf, weit, k2, .9); m.makeTranslation(p.x, p.y, p.z); lose.setMatrixAt(LK, m); } }
    lose.instanceMatrix.needsUpdate = true; }
  // Dampf
  const kalt = ease((w - T.aber) / .9) * (1 - ease((w - T.also) / .3)); kloMat.color.set('#f6dfa4').lerp(new THREE.Color('#8fb9e6'), .85 * kalt);
  { const lokk = w > T.zug, tempo = w < T.bahn ? 1 : w < T.q ? .1 : 1, q = anh.localToWorld(lokk ? V(-.95, 2.85, 0) : V(0, 2.1, 0)); dampf.forEach((s, i) => { const a = (w * (lokk ? .8 : .7) + i / 34) % 1, g = lokk ? 1 : .55; s.visible = true; s.position.set(q.x - a * 9 * tempo * g + (lokk ? 0 : (((i * .37) % 1) - .5) * 1.8), q.y + (lokk ? 3.4 : 1.9) * a, q.z + (((i * .73) % 1) - .5) * (lokk ? .5 : 1.1) * (1 + a)); const k = (lokk ? .5 : .45) + a * (lokk ? 2.6 : 1.1); s.scale.set(k, k, 1); s.material.opacity = (lokk ? .8 : .42) * (1 - a) * (1 - .95 * kalt) * Math.min(1, a * 8); }); }
  dampfDu.forEach((s, i) => { const a = (w * .6 + i / 12) % 1; s.visible = w > T.land + .5 && w < T.und2; s.position.set(duCar.position.x + (i % 3 ? 1.6 : -.4) + .5 * Math.sin(i * 5), (i % 3 ? 1.6 : 2.4) + a * 1.3, duCar.position.z + .5 * Math.sin(i * 9)); const k = .35 + a * .9; s.scale.set(k, k, 1); s.material.opacity = .4 * (1 - a) * ease((w - T.land - .5) / .5); });
  zettel.visible = w >= T.sechs - .1 && w < T.q - .02; zettel.position.copy(rCar.position).add(V(2.6, 1.75, -1.6));
}
function nah(w, cpos) {
  const stau = (w > T.heb - .3 && w < T.kloe - .6) || w > T.q, c0 = Math.floor(cpos.x / 7.4) - NS / 4;
  for (let i = 0; i < NS; i++) { const sl = ((i >> 1) - (c0 % (NS / 2)) + NS * 9) % (NS / 2) + c0, spur = i & 1, h = Math.abs(Math.sin(sl * 12.9 + spur * 78.2) * 43758.5) % 1, x = sl * 7.4 + spur * 3.1 + h * 1.6; VK.farbe(i, FARB[Math.floor(h * 9.99)]); VK.setze(i, x, 0, spur ? LZ.R : LZ.L, 0, stau && x > XT + 12 ? 1 : 0); }
  for (let i = 0; i < 10; i++) { const x = cpos.x + 260 - ((w * 34 + i * 57) % 520), z = i % 2 ? -2.6 : -6.2; VK.farbe(NS + i, FARB[(i * 3) % 10]); VK.setze(NS + i, x, 0, z, Math.PI, cpos.y < 8 && cpos.z < 2 && Math.abs(x - cpos.x) < 26 ? 0 : 1); } VK.zeichne(cpos);
}
function rueGesicht(w, R0) {
  const red = (.35 + .5 * Math.abs(Math.sin(w * 13.5))), an = (a, b, d = .22) => ease((w - a) / d) * (1 - ease((w - b) / d)), bl = ((w + .3) % 2.6) < .11 ? 0 : 1; const m = { mund: .06, braue: .1, lidL: .75, lidR: .75, blick: [0, 0], brille: 0, kopf: [.02 * Math.sin(w * 3), 0, .03 * Math.sin(w * 1.7)], bart: 0 };
  const zeig = (k, o) => { if (k <= 0) return; for (const q in o) m[q] = Array.isArray(o[q]) ? o[q].map((v, i) => lerp((m[q] || [m.braue, m.braue])[i], v, k)) : lerp(m[q], o[q], k); };
  zeig(an(T.und - .2, T.sr1 - .1, .3), { brille: .7, braue: .8, lidL: .8, lidR: .8, blick: [0, .05], kopf: [-.06, .2, .05], mund: .45 + .12 * Math.sin(w * 9) });
  zeig(an(T.sr1 + .05, T.ruh - .05), { brille: 1, braue: -.95, lidL: .66, lidR: .66, blick: [.02, -.03], kopf: [-.05, .13, .03], mund: .02 });
  zeig(an(T.ruh, T.aber - .05), { braue: .9, brille: .7, lidL: .8, lidR: .8, mund: red, blick: [.05, .05], kopf: [.02, .8, .06 * Math.sin(w * 6)] });
  zeig(an(T.aber, T.also - .05), { braue: 1, brille: .9, lidL: 1, lidR: 1, mund: .5, kopf: [.06, .5, .1], blick: [.2, 0] });
  zeig(an(T.also - .05, T.merkt - .1), { braue: -1, brille: 0, mund: .9, kopf: [-.08, .2, .03 * Math.sin(w * 20)], blick: [0, 0] });
  const zw = w > T.merkt + .45 && w < T.merkt + .85; zeig(an(T.merkt - .05, T.a2 - .05), { brille: 1, braue: .75, lidL: .8, lidR: zw ? 0 : .8, blick: [.02, -.02], mund: w < T.merkt + 1.0 ? red : .3, kopf: [-.03, .95, zw ? .14 : .03] });
  zeig(an(T.ueb, T.noch + .1), { brille: 1, braue: 1, lidL: 1, lidR: 1, mund: .4 + .4 * ease((w - T.ueb2) / .4), blick: [w < T.ueb2 + .3 ? -.4 : .1, 0], kopf: [0, .75, -.05] });
  zeig(an(T.noch + .1, T.heb), { brille: .9, braue: .8, lidL: 1, lidR: 1, mund: .25, kopf: [0, .15, 0] });
  zeig(an(T.heb, T.unten + .1), { brille: .9, braue: 1, lidL: 1, lidR: 1, mund: .95, kopf: [-.12, .55, .08 * Math.sin(w * 14)], blick: [0, -.2], bart: Math.sin(w * 28) });
  zeig(an(T.unten + .1, T.fahr - .1), { braue: 1, mund: .85 + .15 * Math.sin(w * 17), brille: .15, bart: Math.sin(w * 28) * .6, kopf: [.05 + .03 * Math.sin(w * 24), .6, .05 * Math.sin(w * 11)] });
  zeig(an(T.fahr - .05, T.scha), { braue: .9, brille: 1, lidL: .9, lidR: .9, mund: .12, blick: [.35 * Math.sin(w * 5), -.1], kopf: [.03, .85 + .15 * Math.sin(w * 3), .14] });
  zeig(an(T.scha, T.ex - .1), { braue: .9, brille: .9, lidL: .9, lidR: .9, blick: [.3, .1], mund: .3 + .2 * Math.sin(w * 8), kopf: [-.02, 1.05, .06] });
  zeig(an(T.ex - .05, T.und2 - .1), { braue: 1, mund: .85 + .15 * Math.sin(w * 17), brille: .15, bart: Math.sin(w * 28) * .5, kopf: [.03, .8, .06 * Math.sin(w * 11)] });
  if (w >= T.und2 - .02) Object.assign(m, { brille: .85, braue: .95, lidL: .6 * bl, lidR: .6 * bl, blick: [w > T.und2 + .75 ? .25 : -.35, .05], mund: w > T.und2 + .3 && w < T.sitzt ? red * .6 : .1, kopf: [-.03, .95 * ease((w - T.und2 - .1) / .3), .06] });
  if (w >= T.A - .1) { Object.assign(m, { brille: .85, lidL: .85 * bl, lidR: .85 * bl, blick: [.05, .42], kopf: [.14, .98, .05], mund: .1, braue: .5 }); m.brauen = [.5, .5];
    const kn = .05 * Math.sin((w - T.C) * 9); { const k = an(T.A + .65, T.A + 1.2, .08); zeig(k, { lidL: 0, lidR: 0, mund: .6, kopf: [.3, .95, .1], brauen: [1, 1] }); }
    zeig(an(T.B - .02, T.C - .1), { brauen: [1.1, -.7], kopf: [.1, .9, .2], blick: [-.05, .4], mund: .05 });
    zeig(an(T.C + .1, T.D - .1), { brauen: [1, 1], kopf: [.1 + kn, 1.0, -.04], mund: .72 });
    const z2 = w > T.D + .75 && w < T.D + 1.25; zeig(an(T.D - .02, T.ch - .1), { brille: 1, brauen: z2 ? [1, -.3] : [.9, .9], lidL: .85, lidR: z2 ? 0 : .85, blick: [.03, .02], kopf: [-.04, .98, z2 ? .16 : .02], mund: .34 });
    if (w >= T.ch - .1) { const mach = wt('macht', T.like), cr = wt('crazier'), nk = [wt('Like', T.like), wt('Kommentar', T.like), wt('Abo', T.like)].reduce((q, x) => q + (w > x && w < x + .34 ? Math.sin((w - x) / .34 * Math.PI) : 0), 0), k = ease((w - mach) / .5), k2 = ease((w - cr) / .35); Object.assign(m, { brille: 1, blick: [.03, .02], lidL: lerp(.8, 1, k2), lidR: lerp(.8, 1, k2), kopf: [-.04 - .11 * nk + .05 * k2, .98, .03 + .1 * k2 * Math.sin(w * 10) * (1 - ease((w - PV) / .5))], mund: .18 + .3 * k + .5 * k2, bart: k2 * Math.sin(w * 20) }); m.brauen = [lerp(.4, 1.15, k2), lerp(.4, 1.15, k2)]; } }
  if (w < T.sr1 || (w > T.ruh && w < T.also)) { m.lidL *= bl; m.lidR *= bl; } rCar.userData.mimik(m);
}
// ---------- Kamera
const mix = (a, b, u) => a.clone().lerp(b, ease(u));
const fix = (a0, a1, b0, b1, fov) => u => ({ pos: mix(a0, a1, u), tgt: mix(b0, b1, u), fov });
const an = st => (a, b, fov, a2 = null, b2 = null) => (u, p, w) => { const s = st(w), o = V(s.x, s.y, s.z); return { pos: o.clone().add(a2 ? a.clone().lerp(a2, ease(u)) : a.clone().lerp(b, .06 * u)), tgt: o.add(b2 ? b.clone().lerp(b2, ease(u)) : b), fov }; };
const mit = an(rState), anhMit = an(aState), duMit = an(w => ({ x: xdu(w), y: 0, z: w < T.kloe - 1 ? LZ.R : LZ.L }));
const auto = (a, b, fov, a2 = null) => u => { rCar.updateMatrixWorld(true); return { pos: rCar.localToWorld(a2 ? a.clone().lerp(a2, ease(u)) : a.clone().lerp(b, .05 * u)), tgt: rCar.localToWorld(b.clone()), fov }; };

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



function quizKam(D, fov, px, dreh = 0) { rCar.updateMatrixWorld(true); const h = rCar.localToWorld(V(.05, 1.81, -.33)), c = rCar.localToWorld(V(1.05, 1.81, -2.75)), d = c.sub(h); d.y = 0; d.normalize(); d.applyAxisAngle(V(0, 1, 0), dreh); return { pos: h.clone().addScaledVector(d, D).add(V(0, .16, 0)), tgt: h.clone().add(V(0, px / 1920 * 2 * D * Math.tan(fov * Math.PI / 360), 0)), fov }; }

// AUFTAKT: bis zum ersten „Du“ läuft der Höhepunkt in Zeitlupe (vier Winkel), FRAGE steht von Bild 0 an im Schild.
const AUF = p => T.scha + .55 + p * .3;
const FRAGE = 'Wie schnell darfst du mit Anhänger auf der Autobahn fahren?';   // = pruefungsfrage aus dem Slot
const lacht = p => rCar.userData.mimik({ mund: .82 + .12 * Math.sin(p * 11), braue: 1, lidL: .95, lidR: .95, blick: [.02, .02], brille: .8, kopf: [-.02 + .03 * Math.sin(p * 9), .92, .07 * Math.sin(p * 5 + 1)], bart: Math.sin(p * 26) });

const shots = [
  [0, T.zw, auto(V(1.5, 1.8, -5.0), V(-.5, 1.62, -.5), 40, V(1.35, 1.8, -4.6)), { w: AUF, nach: (u, p) => lacht(p) }],
  [T.zw, T.se, mit(V(24, 3.4, -11), V(3.6, -.2, 0), 46, V(25, 3.2, -12)), { w: AUF, whip: 1 }],
  [T.se, T.aut, mit(V(9, -8.6, -7.5), V(2.2, -1.6, 0), 60), { w: AUF }],
  [T.aut, T.du, auto(V(1.0, 1.75, -4.4), V(-.7, 1.55, -.9), 40), { w: AUF, nach: (u, p) => lacht(p) }],
  [T.du, T.und, duMit(V(-9.5, 2.9, -1.6), V(0, 1.25, -.2), 42, V(-8.4, 2.6, -1.4)), {}],
  [T.und, T.r1 - .05, duMit(V(.62, 1.62, .25), V(9, 1.05, .1), 62), { spiegel: 1 }],
  [T.r1 - .05, T.sr1, mit(V(3.35, 2.06, -.86), V(.1, 1.56, -.34), 31), {}],
  [T.sr1, T.ruh, mit(V(2.75, 2.06, -.7), V(.1, 1.63, -.34), 36), {}],
  [T.ruh, T.kl, mit(V(-12.5, 3.8, -5.6), V(-3.2, .5, -.1), 42, V(-11.5, 3.5, -5.8)), {}],
  [T.kl, T.anh, anhMit(V(-1.7, 3.3, -3.1), V(0, 1.45, 0), 40, V(-1.2, 3.0, -2.8)), {}],
  [T.anh, T.aber, anhMit(V(-4.6, 1.7, -2.6), V(.3, 1.25, 0), 42, V(-4.0, 1.8, -2.8)), {}],
  [T.aber, T.also, anhMit(V(1.1, 2.5, -2.7), V(.05, 1.75, 0), 34, V(.8, 2.4, -2.2)), {}],
  [T.also, T.voll, (u, p, w) => ({ pos: V(xdu(w) - 9, 3.0, 4.6), tgt: V(xdu(w) + 2 + 5 * u, 1.1, 4.0), fov: 50 }), {}],
  [T.voll, T.merkt, mit(V(9.5, .75, 1.6), V(0, 1.15, 0), 40, V(7.4, .7, 1.4)), { sunB: 1 }],
  [T.merkt, T.a2, mit(V(1.4, 1.95, -2.8), V(.1, 1.606, -.33), 38), {}],
  [T.a2, T.ueb, anhMit(V(-3.4, 1.7, -4.6), V(.5, .75, 0), 44), {}],
  [T.ueb, T.ueb2 + .35, mit(V(-9, 19, .8), V(2.6, 0, 1.0), 46, V(-7, 20, .8)), { whip: 1 }],
  [T.ueb2 + .35, T.noch, mit(V(3.1, 2.2, -3.9), V(.35, 1.5, .1), 46), {}],
  [T.noch, T.heb, mit(V(18.5, 2.7, -4.6), V(4.2, .45, .1), 38, V(17, 2.5, -5)), {}],
  [T.heb, T.mitr, (u, p, w) => { const s = rState(w); return { pos: V(s.x + 20, 1.6, -7.6), tgt: V(s.x + 5.8, 1.0 + aState(w).y * .7, 2.5), fov: 52 }; }, { whip: 1 }],
  [T.mitr, T.unten, auto(V(2.0, 2.1, -3.1), V(.12, 1.55, -.34), 40), {}],
  [T.unten, T.mit, mit(V(-10, 9.5, -5), V(7, -5, 1.5), 54, V(-9, 9, -5)), { whip: 1 }],
  [T.mit, T.wohn, (u, p, w) => { const X = xr(T.mit) + 9; return { pos: V(X - 15 + u, 2.9, -.6), tgt: V(X - 3 + u, 5.7, 3.3), fov: 60 }; }, {}],
  [T.wohn, T.dran, mit(V(9.5, 4.6, -10), V(-7, -3.6, 0), 52, V(8, 4.4, -10.5)), { whip: 1 }],
  [T.dran, T.zug, mit(V(-4.8, 1.7, -7.2), V(-8.0, .55, 0), 44), {}],
  [T.zug, T.zu2, anhMit(V(4.6, 2.4, -4.4), V(-.2, 1.5, 0), 44), {}],
  [T.zu2 - .001, T.fahr, mit(V(27, 6.4, -15), V(4.0, -1.5, 0), 45, V(26, 6.1, -15)), { whip: 1 }],
  [T.fahr, T.scha, auto(V(1.45, 1.95, -2.85), V(.1, 1.606, -.33), 38), {}],
  [T.scha, T.schaf, auto(V(1.6, 2.7, -5.6), V(-.5, 1.25, -.8), 44), {}],
  [T.schaf, T.stadt, auto(V(1.5, 1.8, -5.0), V(-.6, 1.02, -.9), 40), {}],
  [T.stadt, T.bahn, fix(V(XB - 38, 16.5, -13), V(XB - 36, 16.0, -14), V(XB - 9, 10.0, 7), V(XB - 7, 10.6, 7), 54), { whip: 1 }],
  [T.bahn, T.ex, fix(V(XB + 23, 13.4, -2.8), V(XB + 22, 13.6, -3.2), V(XB - 6, 10.6, 4.5), V(XB, 11.0, 4.0), 50), {}],
  [T.ex, T.von, fix(V(XB + 5, 13.2, -27), V(XB + 4, 13.4, -24), V(XB + 1.6, 12.6, 4), V(XB + 1.6, 12.9, 4), 50), { whip: 1 }],
  [T.von, T.kloe, fix(V(XB + 7.4, 13.9, -.4), V(XB + 6.6, 13.8, -.8), V(XB - 3, 11.0, 4.0), V(XB - 3, 11.1, 4.0), 52), {}],
  [T.kloe, T.land, anhMit(V(-5.5, 4.4, -5.5), V(1.4, -3.4, 0), 56, V(-5, 4.2, -5.2)), { whip: 1 }],
  [T.land, T.warm, duMit(V(6.4, 2.7, -3.6), V(.6, 1.5, 0), 44, V(5.6, 2.5, -3.2)), {}],
  [T.warm, T.und2, duMit(V(4.2, 2.45, -1.6), V(.6, 1.45, -.15), 36, V(3.9, 2.4, -1.4)), {}],
  [T.und2, T.sitzt, auto(V(1.15, 2.0, -2.85), V(.1, 1.594, -.3), 42, V(1.05, 2.0, -2.73)), { whip: 1 }],
  [T.sitzt, T.ohne, fix(V(XB + 16, 13.4, -10), V(XB + 15, 13.2, -9.6), V(XB + 1.5, 12.0, 3), V(XB + 1.2, 12.0, 3), 46), {}],
  [T.ohne, T.sechs, auto(V(1.3, 1.8, -5.0), V(-.5, 1.02, -.85), 40), {}],
  [T.sechs, T.q, u => { const z = zettel.position; zettel.rotation.y = Math.PI + .1; return { pos: V(z.x + .3, z.y - .05, z.z - 5.0 + .35 * u), tgt: V(z.x + .02, z.y - .55, z.z), fov: 42 }; }, {}],
  [T.q, T.A - .03, mit(V(13, 4.2, -10.5), V(-1, .6, 0), 50, V(16, 4.6, -11)), { whip: 1 }],
  [T.A - .03, T.B, u => quizKam(lerp(3.15, 2.95, ease(u)), 40, 425), { whip: 1 }],
  [T.B, T.C, u => quizKam(lerp(3.35, 3.2, ease(u)), 42, 425, .12), {}],
  [T.C, T.D, u => quizKam(lerp(3.3, 3.1, ease(u)), 44, 425, .1), {}],
  [T.D, T.ch, u => quizKam(lerp(3.2, 3.0, ease(u)), 44, 430, -.05), {}],
  [T.ch, T.like, mit(V(17, 7.5, -13), V(-2, 4.6, 0), 50, V(14, 7, -12)), { whip: 1 }],
  [T.like, PE + 1, u => quizKam(lerp(4.6, 3.0, ease(u * 1.15)), 40, lerp(500, 445, ease(u * 1.15))), { whip: 1 }],
];
for (let i = 1; i < shots.length; i++) if (shots[i][0] <= shots[i - 1][0]) console.log('SCHNITTFOLGE', i, shots[i - 1][0], shots[i][0]);
window.SHOTS = shots.map(s => [s[0], s[1], !!(s[3] || {}).whip]);
function shotAt(p) { for (const s of shots) if (p >= s[0] && p < s[1]) return s; return shots[shots.length - 1]; }
const caps = [
  [T.zw, T.aut, 'ZWEITER FEIERTAG, 16 UHR.', ['16', 'UHR.']], [T.aut, T.du, 'AUTOBAHN.', ['AUTOBAHN.']], [T.du, T.und, 'DU ROLLST GEMÜTLICH NACH HAUSE.', ['DU', 'GEMÜTLICH']], [T.und, T.r1 - .05, 'UND IM RÜCKSPIEGEL:', ['RÜCKSPIEGEL:']], [T.r1 - .05, T.sr1, 'RÜDIGER.', ['RÜDIGER.']], [T.sr1, T.ruh, 'SCHEISS RÜDIGER.', ['SCHEISS']],
  [T.ruh, T.anh - .2, 'RÜDIGER HAT 500 KLÖSSE VON MUTTI', ['500', 'KLÖSSE']], [T.anh - .2, T.aber, 'IM ANHÄNGER.', ['ANHÄNGER.']], [T.aber, T.also, 'ABER DIE WERDEN KALT.', ['KALT.']], [T.also, T.merkt, 'ALSO GIBT SCHEISS RÜDIGER VOLLGAS.', ['SCHEISS', 'VOLLGAS.']], [T.merkt, T.a2, 'MERKT DOCH KEINER.', ['KEINER.']],
  [T.a2, T.ueb, 'ABER DER ANHÄNGER MERKT ES.', ['MERKT']], [T.ueb, T.noch, 'ALSO ÜBERHOLT ER RÜDIGER.', ['ÜBERHOLT']], [T.noch, T.heb, 'ABER ER HÄNGT NOCH DRAN.', ['HÄNGT']], [T.heb, T.mitr, 'ALSO HEBT ER AB.', ['AB.']], [T.mitr, T.unten, 'MIT RÜDIGER.', ['RÜDIGER.']],
  [T.unten, T.mit, 'UNTEN IST STAU.', ['STAU.']], [T.mit, T.wohn, 'ALSO WOLLEN ALLE MIT.', ['ALLE']], [T.wohn, T.zug, 'ALSO HÄNGEN SIE WOHNWAGEN DRAN.', ['WOHNWAGEN']], [T.zug, T.fahr, 'ALSO IST ES EIN ZUG.', ['ZUG.']], [T.fahr, T.scha, 'ABER OHNE FAHRKARTEN?', ['FAHRKARTEN?']], [T.scha, T.stadt, 'ALSO KOMMT EIN SCHAFFNER.', ['SCHAFFNER.']],
  [T.stadt, T.bahn - .24, 'ALSO BAUT DIE STADT', ['STADT']], [T.bahn - .24, T.ex, 'EINEN BAHNHOF IN DIE LUFT.', ['BAHNHOF', 'LUFT.']], [T.ex, T.kloe, 'DAS IST DER KLOSS-EXPRESS VON RÜDIGER!', ['KLOSS-EXPRESS']], [T.kloe, T.land, 'UND DIE KLÖSSE?', ['KLÖSSE?']], [T.land, T.warm, 'LANDEN BEI DIR.', ['DIR.']], [T.warm, T.und2, 'NOCH WARM.', ['WARM.']],
  [T.und2, T.sitzt, 'UND SCHEISS RÜDIGER?', ['SCHEISS']], [T.sitzt, T.ohne, 'SITZT IM EIGENEN ZUG.', ['EIGENEN']], [T.ohne, T.sechs, 'OHNE FAHRKARTE.', ['OHNE']], [T.sechs, T.sechs + 1.17, '16 ZU VIEL:', ['16']], [T.sechs + 1.17, T.q, '140 EURO UND EIN PUNKT.', ['140', 'EURO', 'PUNKT.']],
  [T.q, T.ch, 'WIE SCHNELL DARFST DU MIT ANHÄNGER AUF DER AUTOBAHN FAHREN?', ['SCHNELL', 'ANHÄNGER']], [T.ch, T.dank, 'CHAOS-LEVEL 3!', ['CHAOS-LEVEL', '3!']], [T.dank, T.like, 'DANK EUCH.', ['EUCH.']], [T.like, PE + 1, 'JEDER LIKE, JEDER KOMMENTAR UND JEDES ABO MACHT RÜDIGER MORGEN NOCH CRAZIER.', ['LIKE,', 'KOMMENTAR', 'ABO', 'CRAZIER.']],
];
function brand() { ctx.save(); ctx.font = `900 30px ${FONT}`; ctx.textBaseline = 'middle'; const a = 'FAKTENFABRIK', b = 'RÜDIGER'; const wa = ctx.measureText(a).width, wb = ctx.measureText(b).width; const x = W / 2 - (wa + wb + 70) / 2, y = 205;
  roundRect(x - 18, y - 26, wa + 36, 52, 14); ctx.fillStyle = 'rgba(20,23,31,0.82)'; ctx.fill(); ctx.fillStyle = '#ffd33d'; ctx.fillText(a, x, y + 1); roundRect(x + wa + 34, y - 26, wb + 36, 52, 14); ctx.fillStyle = '#ff7a12'; ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillText(b, x + wa + 52, y + 1); ctx.restore(); }
function drawLabels(p, w) {
  let al; const WH = ['#ffffff', '#1a1a1a'], RD = '#e8312a', BL = '#1b4fa0', on = (a, b, txt, y, s, ...c) => { if ((al = popA(p, a, b)) > 0) label(txt, W / 2, y, s * popS(p, a), al, ...c); };
  if (p < T.ruh) frageSchild(p, T.du);
  if (p >= T.ruh && p < T.ch) label('CHAOS-LEVEL 3', 210, 290, 34, Math.min(1, (p - T.ruh) / .3), '#ff7a12');
  if ((al = popA(p, T.du + .15, T.und)) > 0) { const [x, y] = project(duCar.position.clone().add(V(-.5, 2.2, 0))); label('DU', x, clamp(y, 480, 1050), 60 * popS(p, T.du + .15), al, RD); }
  on(T.kl + .1, T.anh - .1, '500 KLÖSSE', 430, 84, '#ffd33d', '#1a1a1a');
  if ((al = popA(p, T.aber + .1, T.also)) > 0) label(`${Math.round(lerp(63, 31, ease((p - T.aber - .1) / .95)))} °C`, W / 2, 440, 104, al, '#2f7fd6');
  on(T.voll, T.merkt, 'VOLLGAS', 440, 96, RD); on(T.merkt, T.a2, '„Merkt doch keiner.“', 418, 52, ...WH);
  on(T.es - .1, T.ueb, '!', 420, 96, RD); on(T.ueb2, T.noch, 'ÜBERHOLT!', 440, 84, RD);
  on(T.unten + .3, T.mit, 'STAU', 440, 96, RD); on(T.alle - .1, T.wohn, '„Nehmt uns mit!“', 430, 60, ...WH);
  if (p > T.wohn + .3 && p < T.zug) { const n = clamp(Math.floor((w - T.wohn - .25) / .24) + 1, 1, 5); label(`WOHNWAGEN: ${n}`, W / 2, 430, 62, Math.min(1, (p - T.wohn - .3) / .15), '#ffffff', '#1a1a1a'); }
  on(T.zu2, T.fahr, 'TUUUT!', 440, 96, '#ffd33d', '#1a1a1a'); on(T.schaf, T.stadt, '„Die Fahrkarten, bitte!“', 430, 52, BL);
  on(T.warm, T.und2, '63 °C', 440, 104, '#ff7a12'); on(T.und2 + .3, T.sitzt, '„Merkt … doch keiner?“', 418, 50, ...WH); on(T.ohne + .1, T.sechs, '„Und Ihre Fahrkarte?“', 430, 54, BL);
  if (p >= T.q && p < T.ch) label('PRÜFUNGSFRAGE', W / 2, 388, 62, Math.min(1, (p - T.q) / .18), '#ffd33d', '#1a1a1a');
  if ((al = popA(p, T.ch, T.like)) > 0) { label('LEVEL 3 GESCHAFFT!', W / 2, 322, 66 * popS(p, T.ch), al, '#ff7a12'); label('453 Likes · 27 Kommentare · Stand 25.12.', W / 2, 430, 38, al, ...WH); }
  if ((al = popA(p, T.like, PE + 1)) > 0) { label('Morgen: Chaos-Level 4?', W / 2, 322, 54 * popS(p, T.like), al, '#ff7a12'); label('👍 Like · 💬 Kommentar · ➕ Abo', W / 2, 420, 38, al, ...WH); }
  if (p < T.A - .02) return; let oy = 770;
  for (const [ts, k, txt] of [[T.A, 'A', '80 km/h'], [T.B, 'B', '90 km/h'], [T.C, 'C', 'Bis der Anhänger überholt'], [T.D, 'D', 'Frag Rüdiger']]) {
    if (p < ts) { oy += 112; continue; } const a = Math.min(1, (p - ts) / .18); ctx.save(); ctx.globalAlpha = a; const x0 = 90, w = W - 260, h = 96, yy = oy + (1 - a) * 20;
    roundRect(x0, yy, w, h, 26); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 4; ctx.fillStyle = 'rgba(255,255,255,0.97)'; ctx.fill(); ctx.shadowColor = 'transparent'; roundRect(x0 + 14, yy + 14, 68, 68, 18); ctx.fillStyle = '#ff7a12'; ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = `900 46px ${FONT}`; ctx.textBaseline = 'middle'; ctx.textAlign = 'center'; ctx.fillText(k, x0 + 48, yy + h / 2 + 2); ctx.textAlign = 'left'; ctx.fillStyle = '#1a1a1a'; ctx.font = `800 40px ${FONT}`; ctx.fillText(txt, x0 + 104, yy + h / 2 + 2, w - 124); ctx.restore(); oy += 112; }
}
window.renderFrame = function (t) {
  const p = t * SPEED, s = shotAt(p), opt = s[3] || {}, w = opt.w ? opt.w(p) : p;
  hemi.intensity = 1.2; sun.intensity = 2.0;
  updateWelt(w); const u = clamp((p - s[0]) / (Math.min(s[1], PE) - s[0]), 0, 1), cam = s[2](u, p, w);
  nah(w, cam.pos); if (opt.nach) opt.nach(u, p, w, cam);
  camera.position.copy(cam.pos); camera.fov = cam.fov; camera.near = .08; camera.far = 3000; camera.updateProjectionMatrix(); camera.lookAt(cam.tgt); camera.updateMatrixWorld();
  const half = clamp(cam.pos.distanceTo(cam.tgt) * .9, 11, 420), c2 = sun.shadow.camera; c2.left = c2.bottom = -half; c2.right = c2.top = half; c2.near = 1; c2.far = half * 4 + 200; c2.updateProjectionMatrix(); sun.shadow.normalBias = half * .0035;
  sun.target.position.copy(cam.tgt); sun.position.copy(cam.tgt).add((opt.sunB ? V(-.75, 1, -.3) : V(.45, 1, -.6)).normalize().multiplyScalar(half * 1.6 + 80)); renderer.render(scene, camera);
  const age = (p - s[0]) / SPEED; if (opt.whip && age < .16) { const k = 1 - age / .16; ctx.filter = `blur(${(14 * k).toFixed(1)}px)`; const dx = 60 * k * k; ctx.drawImage(glc, -dx, 0, W + 2 * dx, H); ctx.filter = 'none'; } else ctx.drawImage(glc, 0, 0);
  if (opt.spiegel) {   // Innenspiegel: zweites Bild nach hinten, groß eingesetzt
    const x = xdu(w); camera.position.set(x - 2.4, 1.75, LZ.R - .1); camera.fov = 27; camera.updateProjectionMatrix(); camera.lookAt(x - 30, .95, 3.2); camera.updateMatrixWorld(); nah(w, camera.position); renderer.render(scene, camera);
    const mx = 70, my = 560, mw = W - 140, mh = 470, sh = W * mh / mw; ctx.save(); roundRect(mx - 26, my - 26, mw + 52, mh + 52, 120); ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 40; ctx.fillStyle = '#17191e'; ctx.fill(); ctx.shadowColor = 'transparent'; ctx.fillRect(W / 2 - 34, 440, 68, 110); roundRect(mx, my, mw, mh, 98); ctx.clip(); ctx.drawImage(glc, 0, H / 2 - sh / 2, W, sh, mx, my, mw, mh); const g = ctx.createLinearGradient(mx, my, mx + mw, my + mh); g.addColorStop(0, 'rgba(255,255,255,.22)'); g.addColorStop(.3, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(mx, my, mw, mh); ctx.restore(); }
  if (!window.__vig) { const g = ctx.createRadialGradient(W / 2, H * .46, H * .32, W / 2, H * .5, H * .78); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,14,30,0.42)'); window.__vig = g; } ctx.fillStyle = window.__vig; ctx.fillRect(0, 0, W, H);
  brand(); drawLabels(p, w); drawCaption(p); return out.toDataURL('image/jpeg', .92);
};
window.DUR = DUR; window.__R = renderer; window.__S = scene; window.__T = THREE; window.ready = Promise.resolve(true);
