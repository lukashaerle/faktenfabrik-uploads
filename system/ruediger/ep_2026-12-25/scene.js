// Rüdiger als Prüfungsfrage (T14), Folge 10 für den 25.12.2026: Umweltzone ohne Plakette. Figuren v5. Vorlage: ep_vorlage_pruefung.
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
const EP = new URLSearchParams(location.search).get('ep') || 'ep_2026-12-25';
const WD = (await (await fetch(`./${EP}/words.json`)).json()).words.filter(w => !/[\[\]]/.test(w.text));
const nrm = s => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const wt = (w, ab = 0, n = 0) => { let k = 0; for (const q of WD) if (q.start >= ab && nrm(q.text).startsWith(nrm(w)) && k++ === n) return q.start; throw new Error('Wort fehlt: ' + w); };
const SPEED = 1.06, HALT = 2.0, PV = WD[WD.length - 1].end, DUR = Math.round((PV / SPEED + HALT) * 30) / 30, PE = DUR * SPEED;
const T = {}; T.erst = wt('Erster'); T.vz = wt('vierzehn'); T.eine = wt('Eine'); T.du = wt('Du'); T.gruen = wt('grüne'); T.vor = wt('vor', T.du); T.sr1 = wt('Scheiß'); T.will = wt('will'); T.gans = wt('Gänsebraten'); T.aber = wt('Aber'); T.weg = wt('Weg');
T.also = wt('Also'); T.malt = wt('malt'); T.merkt = wt('Merkt'); T.rot = wt('Rot'); T.tom = wt('Also', T.rot); T.verl = wt('Aber', T.tom); T.lauf = wt('verläuft'); T.kleb = wt('Also', T.lauf); T.wst = wt('Weihnachtssticker'); T.kin = wt('Die', T.wst); T.begei = wt('begeistert');
T.kombi = wt('Also', T.begei); T.sam = wt('Sammelalbum'); T.fehlt = wt('Aber', T.sam); T.tausch = wt('tauschen'); T.opa = wt('Also', T.tausch); T.boerse = wt('Börse'); T.tv = wt('Also', T.boerse); T.fern = wt('Fernsehen'); T.gp = wt('Das', T.fern); T.alb = wt('Plakettenalbum');
T.wer = wt('Und', T.alb); T.selt = wt('seltenste'); T.du2 = wt('Du', T.selt); T.echt = wt('echte'); T.und = wt('Und', T.echt); T.klebt = wt('Klebt', T.und); T.wisch = wt('Hinterm'); T.zet = wt('Strafzettel'); T.q = wt('Also', T.zet); T.was = wt('Was', T.q);
T.A = wt('A', T.was + .5); T.B = wt('B', T.A + .3); T.C = wt('C', T.B + .8); T.D = wt('D', T.C + 1.2); T.ch = wt('Chaos'); T.like = wt('Jeder');
window.TT = T;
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

// ---------- Welt: Folge 10, Umweltzone ohne Plakette. Rüdiger hält vor dem Schild, malt sich eine Plakette, Kinder bekleben den Kombi, Sammelalbum, Börse, Fernsehen.
const XS = 13, FINISH = XS + 3.5;                                              // Halteplatz Rüdiger, Banner
const rued = rCar.userData.rued, haupt = rued.userData.haupt;
const duCar = FIG.wagen({ farbe: '#b8140e', dach: -1.15, holz: false, traeger: false, kz: 'DU 1', lehne: .4, kopfst: false }); scene.add(duCar);
{ const d = FIG.person({ i: 6 }); d.scale.setScalar(.9); d.position.set(0, .04, -.35); d.userData.leg.forEach(l => l.visible = false); d.userData.arm.forEach(a => a.rotation.z = 1.25); duCar.add(d); duCar.userData.du = d; }
function lehnen(k) { const r = rued, th = -.92 * k, h = .855; r.rotation.set(th, 1.0 * k, 0); r.position.set(0, .19 + h - h * Math.cos(th), -.35 - h * Math.sin(th)); }
function tafel(tex, w, h, basic = true, hinten = 'blech') { const g = new THREE.PlaneGeometry(w, h), m = new THREE.Mesh(g, basic ? new THREE.MeshBasicMaterial({ map: tex }) : new THREE.MeshLambertMaterial({ map: tex })), r = new THREE.Mesh(g, hinten === 'text' ? m.material : new THREE.MeshLambertMaterial({ color: '#a3a9b0' })); r.rotation.y = Math.PI; r.position.z = -.012; m.add(r); return m; }
// Windschutzscheibe (Wagen-Koordinaten): Unterkante x 1.0 / y 1.28, nach oben entlang WS_D, Normale WS_N
const WS_N = V(.797, .605, 0), WS_D = V(-.604, .797, 0);
const aufScheibe = (z, hoch, ab = .016) => V(1.0, 1.28, z).addScaledVector(WS_D, hoch).addScaledVector(WS_N, ab);
function scheibenFlaeche(car, tex, w, h, z, hoch, ab) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: .45, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); const p = aufScheibe(z, hoch, ab); m.position.copy(p); m.lookAt(p.clone().add(WS_N)); car.add(m); return m; }
// Sticker-Motive (eigene Zeichnungen)
const MOTIV = ['stern', 'baum', 'herz', 'smiley', 'frage', 'flocke', 'sonne', 'tomate', 'xl', 'blitz', 'blume', 'mond', 'kirsche', 'eins', 'muetze', 'gans'];
const FARBE = { stern: '#ffd33d', baum: '#3aa35b', herz: '#e8312a', smiley: '#ffcf1f', frage: '#2f6fd6', flocke: '#7db8ff', sonne: '#ff9a1f', tomate: '#e8312a', xl: '#7d5bd0', blitz: '#1f9ab0', blume: '#c74f8a', mond: '#24305e', kirsche: '#ffffff', eins: '#ff7a12', muetze: '#ffffff', gans: '#9ad3f0' };
function stern(g, cx, cy, R, r, n = 5) { g.beginPath(); for (let i = 0; i < n * 2; i++) { const a = -Math.PI / 2 + i * Math.PI / n, q = i % 2 ? r : R; g.lineTo(cx + q * Math.cos(a), cy + q * Math.sin(a)); } g.closePath(); }
function motivTex(n) { return canvasTex(256, 256, (g, w) => { const c = w / 2; g.fillStyle = '#ffffff'; g.beginPath(); g.arc(c, c, 126, 0, 7); g.fill(); g.fillStyle = FARBE[n]; g.beginPath(); g.arc(c, c, 112, 0, 7); g.fill(); g.lineCap = g.lineJoin = 'round';
  const ink = '#1a1a1a', W2 = (t, f, col = '#fff') => { g.fillStyle = col; g.font = `900 ${f}px ${FF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, c, c + 8); };
  if (n === 'stern') { g.fillStyle = '#fff6c2'; stern(g, c, c + 6, 86, 36); g.fill(); g.strokeStyle = '#c99a00'; g.lineWidth = 8; g.stroke(); }
  if (n === 'baum') { g.fillStyle = '#e9ffe0'; for (const [y, s] of [[60, 50], [100, 70], [140, 90]]) { g.beginPath(); g.moveTo(c, y); g.lineTo(c - s, y + 60); g.lineTo(c + s, y + 60); g.fill(); } g.fillStyle = '#8a5a2b'; g.fillRect(c - 14, 200, 28, 26); }
  if (n === 'herz') { g.fillStyle = '#fff'; g.beginPath(); g.moveTo(c, 200); g.bezierCurveTo(30, 130, 60, 50, c, 95); g.bezierCurveTo(196, 50, 226, 130, c, 200); g.fill(); }
  if (n === 'smiley') { g.fillStyle = ink; for (const x of [-34, 34]) { g.beginPath(); g.arc(c + x, c - 22, 14, 0, 7); g.fill(); } g.strokeStyle = ink; g.lineWidth = 14; g.beginPath(); g.arc(c, c + 6, 54, .25, Math.PI - .25); g.stroke(); }
  if (n === 'frage') W2('?', 170); if (n === 'xl') W2('XL', 120); if (n === 'eins') W2('1A', 112);
  if (n === 'flocke') { g.strokeStyle = '#fff'; g.lineWidth = 14; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; g.beginPath(); g.moveTo(c, c); g.lineTo(c + 82 * Math.cos(a), c + 82 * Math.sin(a)); g.stroke(); } }
  if (n === 'sonne') { g.fillStyle = '#fff3b0'; g.beginPath(); g.arc(c, c, 46, 0, 7); g.fill(); g.strokeStyle = '#fff3b0'; g.lineWidth = 12; for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; g.beginPath(); g.moveTo(c + 62 * Math.cos(a), c + 62 * Math.sin(a)); g.lineTo(c + 92 * Math.cos(a), c + 92 * Math.sin(a)); g.stroke(); } }
  if (n === 'tomate') { g.fillStyle = '#ff6b5a'; g.beginPath(); g.ellipse(c, c + 14, 78, 66, 0, 0, 7); g.fill(); g.fillStyle = '#2f8f3a'; stern(g, c, c - 50, 40, 14, 5); g.fill(); }
  if (n === 'blitz') { g.fillStyle = '#ffe14d'; g.beginPath(); g.moveTo(150, 30); g.lineTo(80, 140); g.lineTo(125, 140); g.lineTo(100, 230); g.lineTo(180, 110); g.lineTo(135, 110); g.closePath(); g.fill(); }
  if (n === 'blume') { g.fillStyle = '#ffe1f0'; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; g.beginPath(); g.arc(c + 50 * Math.cos(a), c + 50 * Math.sin(a), 34, 0, 7); g.fill(); } g.fillStyle = '#ffd33d'; g.beginPath(); g.arc(c, c, 30, 0, 7); g.fill(); }
  if (n === 'mond') { g.fillStyle = '#ffe9a0'; g.beginPath(); g.arc(c, c, 72, 0, 7); g.fill(); g.fillStyle = FARBE.mond; g.beginPath(); g.arc(c + 34, c - 20, 62, 0, 7); g.fill(); }
  if (n === 'kirsche') { g.strokeStyle = '#2f8f3a'; g.lineWidth = 10; g.beginPath(); g.moveTo(90, 160); g.quadraticCurveTo(120, 70, 160, 50); g.moveTo(170, 160); g.quadraticCurveTo(160, 90, 160, 50); g.stroke(); g.fillStyle = '#d61f2b'; for (const x of [90, 170]) { g.beginPath(); g.arc(x, 175, 40, 0, 7); g.fill(); } }
  if (n === 'muetze') { g.fillStyle = '#e8312a'; g.beginPath(); g.moveTo(60, 170); g.quadraticCurveTo(110, 30, 200, 70); g.lineTo(196, 170); g.fill(); g.fillStyle = '#fff'; g.fillRect(52, 160, 156, 34); g.beginPath(); g.arc(200, 70, 22, 0, 7); g.fill(); }
  if (n === 'gans') { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(c + 10, c + 30, 70, 46, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(c - 52, c - 38, 22, 22, 0, 0, 7); g.fill(); g.fillRect(c - 62, c - 30, 22, 50); g.fillStyle = '#ff9a1f'; g.beginPath(); g.moveTo(c - 74, c - 44); g.lineTo(c - 104, c - 34); g.lineTo(c - 74, c - 28); g.fill(); }
}); }
const MTX = Object.fromEntries(MOTIV.map(n => [n, motivTex(n)])), MMAT = Object.fromEntries(MOTIV.map(n => [n, new THREE.MeshStandardMaterial({ map: MTX[n], roughness: .42, metalness: 0, polygonOffset: true, polygonOffsetFactor: -2 })]));
const KREIS = new THREE.CircleGeometry(1, 28);
function sticker(n, r) { const m = new THREE.Mesh(KREIS, MMAT[n]); m.scale.setScalar(r); m.castShadow = false; m.receiveShadow = true; return m; }
// Sticker auf dem Kombi: Treffer per Strahl auf die Karosserie (nicht auf Scheiben, nicht auf Räder)
const rc = new THREE.Raycaster(); rCar.updateMatrixWorld(true);
const karo = []; rCar.traverse(o => { if (o.isMesh) { let p = o, in_ = false; while (p) { if (p === rCar.userData.fahrer) in_ = true; p = p.parent; } if (!in_) karo.push(o); } });
const LUECKE = (() => { rc.set(V(1.65, 4, .25), V(0, -1, 0)); const h = rc.intersectObjects(karo, false)[0]; return { p: h.point.clone(), n: h.face.normal.clone().transformDirection(h.object.matrixWorld) }; })();
const KLEB = []; { const rr2 = zufall2(77); let tries = 0;
  while (KLEB.length < 270 && tries++ < 6000) { const side = rr2(); let o, d; if (side < .38) { const s = rr2() < .5 ? 1 : -1; o = V(-2.3 + 4.6 * rr2(), .45 + .85 * rr2(), s * 3); d = V(0, 0, -s); } else if (side < .55) { o = V(-2 + 3.9 * rr2(), 4, -.8 + 1.6 * rr2()); d = V(0, -1, 0); } else if (side < .7) { o = V(4, .5 + .75 * rr2(), -.8 + 1.6 * rr2()); d = V(-1, 0, 0); } else if (side < .82) { o = V(-4, .5 + .75 * rr2(), -.8 + 1.6 * rr2()); d = V(1, 0, 0); } else { const s = rr2() < .5 ? 1 : -1; o = V(-2.2 + 4.4 * rr2(), 2.6, s * 2.4); d = V(0, -.45, -s * .9).normalize(); }
    rc.set(o, d); const h = rc.intersectObjects(karo, false)[0]; if (!h) continue; const p = h.point, n = h.face.normal.clone().transformDirection(h.object.matrixWorld);
    if (p.y > 1.25 && p.y < 2.1) continue; if (p.y < .5) continue; if (Math.min(...[1.45, -1.45].map(x => Math.hypot(p.x - x, p.y - .39))) < .6) continue; if (p.distanceTo(LUECKE.p) < .42) continue; if (KLEB.some(q => q.p.distanceTo(p) < .16)) continue;
    const r = .075 + .05 * rr2(), m = sticker(MOTIV[Math.floor(rr2() * MOTIV.length)], r); m.position.copy(p).addScaledVector(n, .008); m.lookAt(p.clone().add(n)); m.rotateZ(rr2() * 6.28); rCar.add(m); KLEB.push({ m, p: p.clone() }); } }
function zufall2(s) { let a = s; return () => { a = (a * 16807) % 2147483647; return (a - 1) / 2147483646; }; }
KLEB.forEach((k, i) => { const f = i / KLEB.length; k.t = f < .72 ? lerp(T.begei - .3, T.sam + .1, f / .72) : lerp(T.sam + .1, T.gp + .2, (f - .72) / .28); });
// Lücke im Album: gestrichelter Rahmen mit Fragezeichen auf der Motorhaube
const luecke = (() => { const t = canvasTex(256, 256, (g, w) => { g.fillStyle = 'rgba(255,255,255,0.92)'; rr(g, 8, 8, w - 16, w - 16, 26); g.fill(); g.setLineDash([26, 16]); g.strokeStyle = '#1a1a1a'; g.lineWidth = 12; rr(g, 22, 22, w - 44, w - 44, 20); g.stroke(); g.setLineDash([]); g.fillStyle = '#e8312a'; g.font = `900 160px ${FF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('?', w / 2, w / 2 + 10); }); const m = new THREE.Mesh(new THREE.PlaneGeometry(.5, .5), new THREE.MeshStandardMaterial({ map: t, roughness: .5, polygonOffset: true, polygonOffsetFactor: -2 })); m.position.copy(LUECKE.p).addScaledVector(LUECKE.n, .01); m.lookAt(LUECKE.p.clone().add(LUECKE.n)); m.rotateZ(-Math.PI / 2); rCar.add(m); return m; })();
// gemalte Plakette -> Tomate -> verläuft (Bild wird bei Bedarf neu gezeichnet)
const malC = document.createElement('canvas'); malC.width = malC.height = 256; const malG = malC.getContext('2d'), malT = new THREE.CanvasTexture(malC); malT.colorSpace = THREE.SRGBColorSpace; let malKey = '';
function malen(k, voll, lauf) { const key = [Math.round(k * 40), voll ? 1 : 0, Math.round(lauf * 30)].join(); if (key === malKey) return; malKey = key; const g = malG; g.clearRect(0, 0, 256, 256); g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = g.fillStyle = '#d4140f';
  if (k > 0) { g.lineWidth = 16; g.beginPath(); for (let i = 0; i <= 60 * k; i++) { const a = -1.4 + i / 60 * 6.6, r = 74 + 6 * Math.sin(i * .7); g.lineTo(128 + r * Math.cos(a), 120 + r * .92 * Math.sin(a)); } g.stroke(); }
  if (voll) { g.beginPath(); g.ellipse(128, 124, 70, 62, 0, 0, 7); g.fill(); g.lineWidth = 12; for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * .5; g.beginPath(); g.moveTo(128, 64); g.lineTo(128 + 40 * Math.cos(a), 64 + 26 * Math.sin(a) - 8); g.stroke(); } g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(100, 98, 16, 10, -.6, 0, 7); g.fill(); g.fillStyle = '#d4140f'; }
  if (lauf > 0) for (const [x, l] of [[84, .9], [112, .6], [146, .95], [172, .7]]) { const y0 = 170, y1 = y0 + 84 * l * lauf; g.lineWidth = 11; g.beginPath(); g.moveTo(x, y0 - 10); g.lineTo(x, y1); g.stroke(); g.beginPath(); g.arc(x, y1, 9, 0, 7); g.fill(); }
  malT.needsUpdate = true; }
const malFl = scheibenFlaeche(rCar, malT, .34, .34, .5, .2, .02);
const xmas = [['stern', .44, .17], ['baum', .56, .24], ['muetze', .5, .13]].map(([n, z, h], i) => { const m = sticker(n, .085); const p = aufScheibe(z, h, .03 + i * .004); m.position.copy(p); m.lookAt(p.clone().add(WS_N)); m.rotateZ((i - 1) * .4); rCar.add(m); return m; });
// roter Stift (innen an der Scheibe)
const stift = new THREE.Group(); { const a = mesh(new THREE.CylinderGeometry(.022, .022, .26, 14), '#f4f4f4'), b = mesh(new THREE.CylinderGeometry(.024, .024, .07, 14), '#d4140f'), c = mesh(new THREE.ConeGeometry(.016, .045, 12), '#d4140f'); a.position.y = .14; b.position.y = .29; c.rotation.x = Math.PI; c.position.y = -.0; stift.add(a, b, c); } rCar.add(stift);
// echte grüne Plakette am roten Auto
const plakTex = canvasTex(256, 256, (g, w) => { const c = w / 2; g.fillStyle = '#ffffff'; g.beginPath(); g.arc(c, c, 126, 0, 7); g.fill(); g.fillStyle = '#1e9a3c'; g.beginPath(); g.arc(c, c, 116, 0, 7); g.fill(); g.fillStyle = '#ffffff'; rr(g, 40, 150, 176, 52, 10); g.fill(); g.fillStyle = '#1a1a1a'; g.font = `900 40px ${FF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('DU 1', c, 178); g.fillStyle = '#ffffff'; g.font = `900 110px ${FF}`; g.fillText('4', c, 90); });
const plak = scheibenFlaeche(duCar, plakTex, .2, .2, .5, .14, .012);
const glanz = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, color: '#ffe27a', transparent: true, depthWrite: false, opacity: 0 })); glanz.scale.set(.45, .45, 1); glanz.position.copy(aufScheibe(.5, .14, .06)); duCar.add(glanz);
// Strafzettel hinterm Wischer (nur Fundstelle, kein Betrag)
const zettel = (() => { const t = canvasTex(512, 380, (g, w, h) => { g.fillStyle = '#fffdf6'; g.fillRect(0, 0, w, h); g.fillStyle = '#e8312a'; g.fillRect(0, 22, w, 92); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.font = `900 58px ${FF}`; g.fillText('STRAFZETTEL', w / 2, 70); g.fillStyle = '#1a1a1a'; g.font = `800 36px ${FF}`; g.fillText('Umweltzone ohne Plakette', w / 2, 160, 470); g.font = `900 84px ${FF}`; g.fillStyle = '#e8312a'; g.fillText('Nr. 153', w / 2, 248); g.fillStyle = '#1a1a1a'; g.font = `800 30px ${FF}`; g.fillText('Bußgeldkatalog', w / 2, 328); }); const m = new THREE.Mesh(new THREE.PlaneGeometry(.42, .31), new THREE.MeshStandardMaterial({ map: t, roughness: .7, side: THREE.FrontSide, polygonOffset: true, polygonOffsetFactor: -3 })); const p = aufScheibe(-.42, .12, .03); m.position.copy(p); m.lookAt(p.clone().add(WS_N)); m.rotateZ(.08); rCar.add(m); return m; })();
// Sticker im Gesicht: Strahl auf den Kopf, am Kopf (bzw. an der Brille) befestigt
rCar.updateMatrixWorld(true);
const brilleGr = (() => { let b = null; haupt.traverse(o => { if (o.isMesh && o.material === FIG.M.linse && !b) b = o.parent; }); return b; })();
const kopfMesh = []; haupt.traverse(o => { if (o.isMesh) kopfMesh.push(o); });
const kopfMitte = new THREE.Box3().setFromObject(haupt).getCenter(V(0, 0, 0));
function gesichtsSticker(dir, n, r, nur = null, an = haupt) { const o = kopfMitte.clone().addScaledVector(dir.clone().normalize(), 1.2); rc.set(o, kopfMitte.clone().sub(o).normalize()); const hs = rc.intersectObjects(nur || kopfMesh, false); const h = hs[0]; if (!h) { console.log('kein Treffer', n); return null; } const nn = h.face.normal.clone().transformDirection(h.object.matrixWorld); const m = sticker(n, r); m.position.copy(h.point).addScaledVector(nn, .006); m.lookAt(h.point.clone().add(nn)); scene.add(m); an.attach(m); return m; }
const linsen = []; brilleGr && brilleGr.traverse(o => { if (o.isMesh && o.material === FIG.M.linse) linsen.push(o); });
const FS = [[T.gp + .55, gesichtsSticker(V(1, .1, -.33), 'stern', .052, linsen, brilleGr || haupt)], [T.gp + 1.25, gesichtsSticker(V(1, -.12, 0), 'herz', .04)], [T.klebt + .1, gesichtsSticker(V(.75, .62, -.12), 'tomate', .055)], [T.B + .05, gesichtsSticker(V(.55, -.2, -.8), 'smiley', .05)], [T.C + .05, gesichtsSticker(V(.1, 1, -.1), 'baum', .06)], [T.D + .05, gesichtsSticker(V(.6, .3, -.75), 'eins', .045)]].filter(q => q[1]);
// Schild Umweltzone (Zeichen 270.1, eigene vereinfachte Zeichnung) mit Zusatzzeichen grüne Plakette
{ const t = canvasTex(640, 900, (g, w, h) => { g.fillStyle = '#ffffff'; rr(g, 0, 0, w, h, 34); g.fill(); g.strokeStyle = '#1a1a1a'; g.lineWidth = 12; rr(g, 14, 14, w - 28, 610, 26); g.stroke(); g.strokeStyle = '#d4140f'; g.lineWidth = 46; g.beginPath(); g.arc(w / 2, 250, 170, 0, 7); g.stroke(); g.fillStyle = '#1a1a1a'; g.font = `900 92px ${FF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Umwelt', w / 2, 256); g.font = `900 120px ${FF}`; g.fillText('ZONE', w / 2, 532);
    g.lineWidth = 10; rr(g, 14, 646, w - 28, 240, 24); g.stroke(); g.fillStyle = '#1e9a3c'; g.beginPath(); g.arc(200, 766, 86, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = `900 92px ${FF}`; g.fillText('4', 200, 760); g.fillStyle = '#1a1a1a'; g.font = `900 100px ${FF}`; g.fillText('frei', 440, 770); });
  const p = mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.6, 10), '#9aa1a9'); p.position.set(XS + 5.67, 1.8, 5.7); scene.add(p); const s = tafel(t, 1.3, 1.83); s.rotation.y = -Math.PI / 2 - 0.25; s.position.set(XS + 5.6, 2.75, 5.68); scene.add(s); }
// Schneewall am Gehweg
{ const n = 90, im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.62, 10, 8), lam('#ffffff'), n), m = new THREE.Matrix4(), q = new THREE.Quaternion(); for (let i = 0; i < n; i++) { const s = 0.75 + 0.5 * rnd(); m.compose(V(-2 + i * 0.15 + (rnd() - .5) * .3, 0.45 + 0.22 * (i % 3), 5.75 + (rnd() - .5) * .35), q, V(s, s * .8, s)); im.setMatrixAt(i, m); } im.castShadow = im.receiveShadow = true; scene.add(im); }
// Kinder (5 = Klebekind am Fenster)
const KSP = [[XS + 2.75, LANE + .15, Math.PI], [XS + 1.0, LANE + 1.55, -Math.PI / 2], [XS - .7, LANE + 1.55, -Math.PI / 2], [XS - 2.75, LANE + .1, 0], [XS - 1.2, LANE - 1.55, Math.PI / 2], [XS + 1.12, LANE - 1.3, Math.PI / 2]];
const kids = [0, 1, 2, 3, 4, 5].map(i => { const g = FIG.person({ kind: true, i }); scene.add(g); const hs = sticker(MOTIV[(i * 5 + 2) % MOTIV.length], .09); hs.position.set(.35, 1.45, 0); hs.rotation.y = Math.PI / 2; g.add(hs); g.userData.hs = hs; return g; });
// Bude „Börse“ mit Opa Heinz, Kurstafel, Schlange
function bude2(x, z, text, c1) { const g = new THREE.Group(); g.position.set(x, 0.35, z); scene.add(g);
  const b = mesh(new THREE.BoxGeometry(2.9, 1.05, 1.5), '#8e5c2a'); b.position.y = 0.52; g.add(b); const bk = mesh(new THREE.BoxGeometry(2.9, 1.3, 0.1), '#6f4520'); bk.position.set(0, 1.65, 0.7); g.add(bk);
  for (const q of [-1.38, 1.38]) { const p = mesh(new THREE.BoxGeometry(0.12, 1.4, 0.12), '#6f4520'); p.position.set(q, 1.7, -0.66); g.add(p); } const co = mesh(new THREE.BoxGeometry(3.1, 0.1, 0.45), '#c99350'); co.position.set(0, 1.08, -0.85); g.add(co);
  const tx = canvasTex(512, 128, (q, w, h) => { for (let i = 0; i < 8; i++) { q.fillStyle = i % 2 ? '#ffffff' : c1; q.fillRect(i * 64, 0, 64, h); } }); for (const s of [1, -1]) { const r = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.1, 1.2), new THREE.MeshLambertMaterial({ map: tx })); r.position.set(0, 2.68, s * 0.5); r.rotation.x = s * 0.5; r.castShadow = true; g.add(r); }
  const sg = canvasTex(768, 150, (q, w, h) => { q.fillStyle = '#10243e'; q.fillRect(0, 0, w, h); q.fillStyle = '#ffd33d'; q.font = `900 104px ${FF}`; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(text, w / 2, h / 2 + 6, 730); }); const s = tafel(sg, 2.9, 0.57); s.rotation.y = Math.PI; s.position.set(0, 2.63, -1.17); g.add(s);
  const v = FIG.person({ i: 3, haar: '#d9d9d9', muetze: '#4a4f5a', jacke: '#7a4a2a' }); scene.remove(v); v.position.set(0, 0.06, 0.12); v.rotation.y = Math.PI / 2; g.add(v); v.userData.arm[0].rotation.z = 1.2; g.userData.opa = v;
  const kt = canvasTex(512, 440, (q, w, h) => { q.fillStyle = '#14181f'; rr(q, 0, 0, w, h, 24); q.fill(); q.textBaseline = 'middle'; q.font = `900 46px ${FF}`; q.fillStyle = '#ffd33d'; q.textAlign = 'center'; q.fillText('KURSE HEUTE', w / 2, 56); q.textAlign = 'left'; [['TOMATE', '+300 %', '#4be37a'], ['STERN', '+12 %', '#4be37a'], ['HERZ', '−5 %', '#ff5a4a'], ['GRÜN ECHT', '???', '#ffd33d']].forEach(([a, b, c], i) => { q.fillStyle = '#ffffff'; q.font = `800 44px ${FF}`; q.fillText(a, 34, 140 + i * 82); q.fillStyle = c; q.textAlign = 'right'; q.fillText(b, w - 34, 140 + i * 82); q.textAlign = 'left'; }); }); const k = tafel(kt, .95, .82); k.rotation.y = Math.PI; k.position.set(.85, 1.65, .58); g.add(k);
  return g; }
const boerse = bude2(XS + 8.5, 10.2, 'PLAKETTEN-BÖRSE', '#2f6fd6');
const schl = Array.from({ length: 5 }, (_, i) => { const g = mk(i * 2 + 1); g.position.set(XS + 7.2 + i * .78, .35, 8.5); g.rotation.y = i < 2 ? -Math.PI / 2 : Math.PI; return g; });
// Zuschauer am Gehweg
const fans = Array.from({ length: 14 }, (_, i) => { const g = mk(i * 3 + 2); g.userData.i = i; g.userData.p0 = V(XS - 4.5 + (i % 7) * 1.25 + (i > 6 ? .6 : 0), .35, i > 6 ? 8.6 : 7.4); return g; });
// Banner über der Straße
const ziel = new THREE.Group(); scene.add(ziel);
{ const t = canvasTex(1600, 260, (g, w, h) => { g.fillStyle = '#ffd33d'; g.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { g.fillStyle = PAL[i % 8]; g.beginPath(); g.arc(i * 40 + 20, 24, 14, 0, 7); g.fill(); g.beginPath(); g.arc(i * 40 + 20, h - 24, 14, 0, 7); g.fill(); } g.fillStyle = '#111'; g.font = `900 112px ${FF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('PLAKETTENALBUM VON RÜDIGER', w / 2, h / 2 + 6, 1520); });
  const s = tafel(t, 10.6, 1.72, true, 'text'); s.rotation.y = -Math.PI / 2; s.position.set(FINISH, 5.6, 0); ziel.add(s); for (const z of [-5.35, 5.35]) { const p = mesh(new THREE.BoxGeometry(.3, 6.5, .3), '#e8312a'); p.position.set(FINISH + .1, 3.25, z); ziel.add(p); } }
// fliegende Tausch-Sticker
const tauschS = [sticker('tomate', .12), sticker('stern', .12)]; tauschS.forEach(m => { m.material = m.material.clone(); m.material.side = THREE.DoubleSide; scene.add(m); });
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
const KN = 260, konf = new THREE.InstancedMesh(new THREE.PlaneGeometry(.2, .12), new THREE.MeshBasicMaterial({ color: '#fff', side: THREE.DoubleSide }), KN), kB = Array.from({ length: KN }, (_, i) => { konf.setColorAt(i, new THREE.Color(PAL[i % 8])); return [FINISH - 9 + rnd() * 14, 2 + rnd() * 8, -5 + rnd() * 11, rnd() * 6.3, .8 + rnd()]; }); konf.frustumCulled = false; scene.add(konf);
const SNN = 800, snow = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ map: puffTex, color: '#ffffff', size: .26, transparent: true, opacity: .9, depthWrite: false })), snB = Array.from({ length: SNN }, () => [-6 + rnd() * 60, rnd() * 26, -16 + rnd() * 46, rnd() * 6.3, 1.1 + rnd()]); snow.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(SNN * 3), 3)); snow.frustumCulled = false; snow.material.onBeforeCompile = q => { q.vertexShader = q.vertexShader.replace('#include <logdepthbuf_vertex>', 'gl_PointSize = min(gl_PointSize, 22.0);\n#include <logdepthbuf_vertex>'); }; scene.add(snow);  // keine riesigen Flocken direkt vor der Linse

// ---------- Bewegung (w = Weltzeit)
const xR = w => w >= T.also - .2 ? XS : lerp(-4, XS, ease(clamp(w / (T.also - .2), 0, 1)) * .35 + .65 * clamp(w / (T.also - .2), 0, 1));
function rState(w) { const x = xR(w), v = w < T.also - .2 ? 1 : 0; return { x, z: LANE, y: 0, rot: 0, nick: v * .006 * Math.sin(w * 20) }; }
const xDu = w => Math.min(xR(w) - 8.2, XS - 8.6);
const an = (w, a, b, d = .22) => ease((w - a) / d) * (1 - ease((w - b) / d));
const AUFZ = { on: false };                                                    // im Auftakt immer der Höhepunkt
function updateWelt(w) {
  lehnen(0);
  const R0 = rState(w); rCar.position.set(R0.x, R0.y, R0.z); rCar.rotation.set(0, R0.rot, R0.nick, 'YXZ'); rueGesicht(w, R0); { const wr = (R0.x / .39) % 6.283; for (const r of rCar.userData.rad) r.rotation.z = -wr; for (const r of duCar.userData.rad) r.rotation.z = -(duCar.position.x / .39) % 6.283; }
  duCar.position.set(xDu(w), 0, LANE);
  // gemalte Plakette
  const k = ease((w - T.malt) / (T.merkt - T.malt - .1)), voll = w > T.tom + .25, lauf = ease((w - T.lauf + .45) / .75); malen(w > T.malt ? k : 0, voll, lauf); malFl.visible = w > T.malt;
  { const st = w > T.malt - .4 && w < T.tom + .5; stift.visible = st; const a = -1.4 + 6.6 * (voll ? 1 : k), c = aufScheibe(.5, .2, -.05), r = .095; stift.position.copy(c).add(V(0, 0, -r * Math.cos(a))).addScaledVector(WS_D, r * .92 * Math.sin(a)); if (voll) stift.position.addScaledVector(WS_N, -.1 * ease((w - T.tom - .25) / .2)); stift.quaternion.setFromUnitVectors(V(0, -1, 0), WS_N); stift.rotateX(.25); }
  xmas.forEach((m, i) => { const t0 = T.wst + .12 + i * .2, q = clamp((w - t0) / .12, 0, 1); m.visible = q > 0; m.scale.setScalar(.085 * (q < 1 ? 1.5 - .5 * q : 1)); });
  // Sticker auf dem Kombi
  let n = 0; for (const s of KLEB) { const q = (w - s.t) / .1; s.m.visible = q > 0; if (q > 0) { n++; s.m.scale.setScalar(s.m.userData.r0 || (s.m.userData.r0 = s.m.scale.x)); if (q < 1) s.m.scale.setScalar(s.m.userData.r0 * (1.6 - .6 * q)); } } window.__n = n + (w > T.wst + .5 ? 3 : 0);
  luecke.visible = w > T.fehlt - .15;
  FS.forEach(([t0, m]) => { const q = clamp((w - t0) / .1, 0, 1); m.visible = q > 0; m.scale.setScalar((m.userData.r0 || (m.userData.r0 = m.scale.x)) * (q < 1 ? 1.6 - .6 * q : 1)); });
  zettel.visible = w > T.wisch - .1;
  // Plakette am roten Auto leuchtet bei „Du“
  glanz.material.opacity = .85 * an(w, T.du2 - .05, 999, .3) * (.8 + .2 * Math.sin(w * 6)); plak.scale.setScalar(1 + .25 * an(w, T.du2, T.und, .25));
  // Kinder
  kids.forEach((g, i) => { const [sx, sz, sr] = KSP[i], hx = XS - 3.2 + i * 1.6, hz = 7.0, u = ease((w - T.kin - .05 - i * .08) / .75); let x = lerp(hx, sx, u), z = lerp(hz, sz, u), ry = u > .02 && u < .98 ? Math.atan2(-(sz - hz), sx - hx) : (u >= .98 ? sr : -Math.PI / 2);
    const lauf = u > .02 && u < .98, kl = w > T.begei - .3 && w < T.gp + .3; walkP(g, lauf ? w * 11 + i : 0, lauf ? .7 : 0);
    let arm = lauf ? 0 : 1.1 + .25 * Math.sin(w * 4 + i); if (kl && !lauf) arm = 1.9 + .55 * Math.sin(w * 13 + i * 1.7);
    if (i < 2 && w > T.tausch - .5 && w < T.opa + .4) { const v = ease((w - T.tausch + .5) / .45); x = lerp(sx, XS + 7.0 + i * 1.3, v); z = lerp(sz, 6.4, v); ry = i ? Math.PI : 0; arm = 1.5; }
    if (i === 5 && w > T.gp - .9 && w < T.wer) { x = sx; z = sz; ry = sr; arm = 2.2 + .35 * ease((w - T.gp - .2) / .3) - .5 * ease((w - T.gp - .8) / .25) + .5 * ease((w - T.gp - 1.0) / .2); }
    if (w > T.du2 - .1) { const v = ease((w - T.du2 + .1) / .9); x = lerp(x, xDu(w) + 1.6 + (i % 3) * .7, v); z = lerp(z, LANE + (i < 3 ? 1.5 : -1.5), v); ry = lerp(ry, i < 3 ? Math.PI * .85 : -Math.PI * .85, v); arm = 2.4 + .3 * Math.sin(w * 9 + i); }
    g.position.set(x, .06 + (lauf ? Math.abs(Math.sin(w * 11 + i)) * .07 : 0), z); g.rotation.y = ry; g.userData.arm[0].rotation.z = arm; g.userData.arm[1].rotation.z = arm * (i === 5 ? .3 : 1); g.userData.hs.visible = w > T.kin - .3 && w < T.du2; });
  // Tausch: zwei Sticker fliegen hin und her
  { const v = w > T.tausch && w < T.opa + .3; tauschS.forEach((m, j) => { m.visible = v; const ph = ((w - T.tausch) * 1.6 + j * .5) % 1, a = V(XS + 7.35, 1.35, 6.4), b = V(XS + 7.95, 1.35, 6.4), [p, q] = j ? [b, a] : [a, b]; m.position.copy(p).lerp(q, ph); m.position.y += Math.sin(ph * Math.PI) * .7; m.rotation.set(0, 0, ph * 6); }); }
  boerse.visible = w > T.opa - .2; { const k = ease((w - T.opa + .2) / .4); boerse.position.y = .35 - 3 * (1 - k); boerse.userData.opa.userData.arm[0].rotation.z = 1.2 + .8 * Math.max(0, Math.sin(w * 7)); }
  schl.forEach((g, i) => { g.visible = w > T.boerse - .1; walkP(g, 0); g.userData.arm[i % 2].rotation.z = 1.4 + .5 * Math.sin(w * 8 + i); });
  fans.forEach(g => { const i = g.userData.i, v = w > T.gp - .4; g.visible = v; g.position.copy(g.userData.p0); g.rotation.y = -Math.PI / 2 + .3 * Math.sin(i); if (w > T.du2) { const k = ease((w - T.du2 - .1 * (i % 4)) / 1.2); g.position.x = lerp(g.userData.p0.x, XS - 8.6 + (i % 7) * .55, k); g.rotation.y = lerp(-Math.PI / 2, Math.PI * .95, k); }
    g.position.y += Math.abs(Math.sin(w * 6 + i * 1.3)) * .16; g.userData.arm[0].rotation.z = 2.5 + .4 * Math.sin(w * 9 + i); g.userData.arm[1].rotation.z = 2.5 - .4 * Math.sin(w * 9 + i); });
  heli.visible = w > T.tv - .2; { const k = ease((w - T.tv + .2) / 1.3); heli.position.set(lerp(XS - 10, XS + 3, k) + Math.sin(w) * .8, lerp(18, 10.5, k) + .25 * Math.sin(w * 2), -2.5); heli.rotation.set(0, -.35, -.12); rotor.rotation.y = w * 27; heli.userData.ka.rotation.y = Math.PI / 2 + .12 * Math.sin(w * 2.2); rotor2.rotation.z = w * 31; }
  { const k = ease((w - T.gp + .1) / .45); ziel.visible = w > T.gp - .15; ziel.position.y = -6.5 * (1 - k); }
  const kf = w > T.gp - .2 && w < T.du2; konf.visible = kf; if (kf) { const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), one = V(1, 1, 1); kB.forEach((b, i) => { const y = (((b[1] - w * b[4] * 1.5) % 9) + 9) % 9; e.set(w * 3 + b[3], w * 2 + i, b[3]); q.setFromEuler(e); m.compose(V(b[0] + .5 * Math.sin(w + b[3]), y, b[2]), q, one); konf.setMatrixAt(i, m); }); konf.instanceMatrix.needsUpdate = true; }
  const a = snow.geometry.attributes.position.array; snB.forEach((b, i) => { a[i * 3] = b[0] + .4 * Math.sin(w + b[3]); a[i * 3 + 1] = (((b[1] - w * b[4] * 1.2) % 26) + 26) % 26; a[i * 3 + 2] = b[2]; }); snow.geometry.attributes.position.needsUpdate = true;
}
// Rüdigers Mimik auf die Wörter
function rueGesicht(w, R0) {
  const red = (.35 + .5 * Math.abs(Math.sin(w * 13.5))), bl = ((w * 1 + .3) % 2.6) < .11 ? 0 : 1; const m = { mund: .06, braue: .1, lidL: .75, lidR: .75, blick: [0, 0], brille: 0, kopf: [.02 * Math.sin(w * 3), 0, .03 * Math.sin(w * 1.7)], bart: 0 };
  const zeig = (k, o) => { if (k <= 0) return; for (const q in o) m[q] = Array.isArray(o[q]) ? o[q].map((v, i) => lerp((m[q] || [m.braue, m.braue])[i], v, k)) : lerp(m[q], o[q], k); };
  zeig(an(w, T.vor + .15, T.sr1 - .1, .35), { brille: .75, braue: .85, lidL: .8, lidR: .8, blick: [0, .1], kopf: [-.1, 1.75, .1], mund: .5 + .12 * Math.sin(w * 9) });
  zeig(an(w, T.sr1 + .15, T.will - .05), { brille: 1, braue: -.95, lidL: .66, lidR: .66, blick: [.02, -.03], kopf: [-.05, .13, .03], mund: .02 });
  zeig(an(w, T.will, T.aber - .05), { brille: .6, braue: .9, lidL: .45, lidR: .45, blick: [.1, .4], mund: .45 + .1 * Math.sin(w * 7), kopf: [.12, .55, .06 * Math.sin(w * 3)] });
  zeig(an(w, T.aber, T.also - .05), { braue: 1, lidL: 1, lidR: 1, mund: .8, blick: [.3, -.2], kopf: [-.12, .1, 0] });
  zeig(an(w, T.also - .05, T.merkt - .05), { braue: -.7, brille: .3, lidL: .6, lidR: .6, blick: [.35, -.35], mund: .05, kopf: [-.2, .35, .05 * Math.sin(w * 5)] });
  const zw = w > T.merkt + .4 && w < T.merkt + .8; zeig(an(w, T.merkt - .05, T.rot - .05), { brille: 1, braue: .75, lidL: .8, lidR: zw ? 0 : .8, blick: [.02, -.02], mund: w < T.merkt + .9 ? red : .3, kopf: [-.03, .1, zw ? .14 : .03] });
  zeig(an(w, T.rot - .05, T.kin - .05), { braue: -.4, brauen: [.8, -.6], blick: [.35, -.3], mund: .25, kopf: [-.15, .3, .05] });
  if (w >= T.kin && w < T.und) Object.assign(m, { braue: 1, mund: .85 + .15 * Math.sin(w * 17), brille: .15, bart: Math.sin(w * 28), kopf: [.05 + .03 * Math.sin(w * 24), .22 + .5 * an(w, T.gp - .9, T.wer), .05 * Math.sin(w * 11)] });
  if (w >= T.und) Object.assign(m, { brille: .0, schief: .55, braue: .95, lidL: .6 * bl, lidR: .6 * bl, blick: [-.25, .05], mund: w > T.und + .3 && w < T.klebt ? red * .6 : .1, kopf: [-.03, .95 * ease((w - T.und - .15) / .35), .06] });
  if (w >= T.A - .1) { const auf = { schief: .4, brille: 0, lidL: .85 * bl, lidR: .85 * bl, blick: [.05, .42], kopf: [.14, .98, .05], mund: .1, braue: .5 }; Object.assign(m, auf); m.brauen = [.5, .5];
    const kn = .05 * Math.sin((w - T.C) * 9);
    zeig(an(w, T.B - .02, T.C - .1), { brauen: [1.1, -.7], kopf: [.1, .9, .2], blick: [-.05, .4], mund: .05 });
    zeig(an(w, T.C + .1, T.D - .1), { brauen: [1, 1], kopf: [.1 + kn, 1.0, -.04], mund: .72 });
    const z2 = w > T.D + .75 && w < T.D + 1.25; zeig(an(w, T.D - .02, T.ch - .1), { schief: .15, brauen: z2 ? [1, -.3] : [.9, .9], lidL: .85, lidR: z2 ? 0 : .85, blick: [.03, .02], kopf: [-.04, .98, z2 ? .16 : .02], mund: .34 });
    if (w >= T.ch - .1) { const mach = wt('macht', T.like), cr = wt('crazier'), nk = [wt('Like', T.like), wt('Kommentar', T.like), wt('Abo', T.like)].reduce((q, x) => q + (w > x && w < x + .34 ? Math.sin((w - x) / .34 * Math.PI) : 0), 0), k = ease((w - mach) / .5), k2 = ease((w - cr) / .35); Object.assign(m, { schief: .15, brille: 0, blick: [.03, .02], lidL: lerp(.8, 1, k2) * (w > PV + .35 && w < PV + .47 ? 0 : 1), lidR: lerp(.8, 1, k2) * (w > PV + .35 && w < PV + .47 ? 0 : 1), kopf: [-.04 - .11 * nk + .05 * k2, .98, .03 + .1 * k2 * Math.sin(w * 10) * (1 - ease((w - PV) / .5))], mund: .18 + .3 * k + .5 * k2, bart: k2 * Math.sin(w * 20) }); m.brauen = [lerp(.4, 1.15, k2), lerp(.4, 1.15, k2)]; } }
  if (w < T.sr1 || (w > T.will && w < T.aber)) { m.lidL *= bl; m.lidR *= bl; } rCar.userData.mimik(m);
}
// ---------- Kamera
const amDu = (a, b, fov) => (u, p, w) => { const x = xDu(w); return { pos: V(x, 0, LANE).add(a.clone().lerp(b, .05 * u)), tgt: V(x, 0, LANE).add(b), fov }; };
function quizKam(D, fov, px, dreh = 0) { rCar.updateMatrixWorld(true); const h = rCar.localToWorld(V(.05, 1.81, -.33)), c = rCar.localToWorld(V(1.05, 1.81, -2.75)), d = c.sub(h); d.y = 0; d.normalize(); d.applyAxisAngle(V(0, 1, 0), dreh); return { pos: h.clone().addScaledVector(d, D).add(V(0, .16, 0)), tgt: h.clone().add(V(0, px / 1920 * 2 * D * Math.tan(fov * Math.PI / 360), 0)), fov }; }
function blickZu(ziel, k, kipp = 0) { if (k <= 0) return; const h = haupt; rCar.updateMatrixWorld(true); const d = ziel.clone().sub(h.getWorldPosition(new THREE.Vector3())).normalize(), z = new THREE.Vector3().crossVectors(d, V(0, 1, 0)).normalize(), y = new THREE.Vector3().crossVectors(z, d), q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(d, y, z)).multiply(new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), kipp)); h.quaternion.slerp(h.parent.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(q), k); }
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



// AUFTAKT: bis zum ersten „Du“ läuft der Höhepunkt in Zeitlupe (vier Winkel), FRAGE steht von Bild 0 an im Schild.
const AUF = p => T.gp + .35 + p * .28;
const FRAGE = 'Was kostet die Umweltzone ohne Plakette?';   // = pruefungsfrage aus dem Slot
const lacht = p => rCar.userData.mimik({ mund: .82 + .12 * Math.sin(p * 11), braue: 1, lidL: .95, lidR: .95, blick: [.02, .02], brille: 0, schief: .1, kopf: [-.02 + .03 * Math.sin(p * 9), .92, .07 * Math.sin(p * 5 + 1)], bart: Math.sin(p * 26) });
const S0 = V(XS, 0, LANE);
const shots = [
  [0, T.erst, mit(V(1.05, 1.98, -3.45), V(.12, 1.66, -.3), 37), { w: AUF, nach: (u, p) => { heli.visible = false; lacht(p); } }],
  [T.erst, T.vz, mit(V(7.2, 1.25, -4.6), V(.2, 1.35, .2), 46), { w: AUF, whip: 1 }],
  [T.vz, T.eine, mit(V(.6, 12.5, -3.2), V(0, .4, .4), 40), { w: AUF }],
  [T.eine, T.du, fix(V(XS + 3.1, 1.9, 2.9), V(XS + 3.3, 1.95, 3.05), V(XS + 5.6, 2.6, 5.68), V(XS + 5.6, 2.6, 5.68), 44), { w: AUF, sunB: 1 }],
  [T.du, T.gruen, (u, p, w) => { const x = xDu(w); return { pos: V(x - 4.6 + .4 * u, 2.05, LANE - 2.7), tgt: V(x + 3.6, 1.0, LANE + .35), fov: 48 }; }, { sunB: 1 }],
  [T.gruen, T.vor - .15, amDu(V(2.75, 1.7, 1.25), V(.9, 1.4, .5), 32), {}],
  [T.vor - .15, T.sr1, mit(V(-3.35, 1.98, -3.75), V(.12, 1.5, -.62), 41), { nach: (u, p, w, cam) => { const k = ease((w - T.vor - .2) / .45); lehnen(k); blickZu(cam.pos, .95 * k, .16 + .06 * Math.sin(w * 4)); } }],
  [T.sr1, T.will, mit(V(3.35, 2.06, -.86), V(.1, 1.56, -.34), 31), {}],
  [T.will, T.aber, mit(V(1.45, 1.95, -2.85), V(.1, 1.606, -.33), 38), {}],
  [T.aber, T.also, mit(V(2.35, 1.72, 1.15), V(.9, 1.42, .48), 32), {}],
  [T.also, T.merkt, mit(V(2.05, 1.62, .9), V(.88, 1.44, .5), 28), {}],
  [T.merkt, T.rot, mit(V(2.75, 2.06, -.7), V(.1, 1.63, -.34), 38), {}],
  [T.rot, T.tom, mit(V(1.75, 1.5, .62), V(.86, 1.45, .5), 26), {}],
  [T.tom, T.verl, mit(V(2.6, 1.42, .62), V(.88, 1.5, .5), 30), {}],
  [T.verl, T.kleb, mit(V(2.3, 1.36, .56), V(.88, 1.42, .5), 30), {}],
  [T.kleb, T.kin, mit(V(2.2, 1.62, .78), V(.88, 1.44, .5), 31), {}],
  [T.kin, T.begei, fix(V(XS + 4.5, 1.4, 9.5), V(XS + 3.8, 1.5, 9.2), V(XS - .5, .9, LANE + .5), V(XS - .5, .9, LANE), 50), { whip: 1 }],
  [T.begei, T.kombi, mit(V(-1.3, 2.5, 5.6), V(-.3, .9, 0), 44), {}],
  [T.kombi, T.sam, mit(V(.3, 10.5, 1.8), V(0, 0, .3), 42), {}],
  [T.sam, T.fehlt, mit(V(6.2, .95, 3.6), V(0, .95, 0), 42), { whip: 1 }],
  [T.fehlt, T.tausch, mit(V(3.0, 2.35, .9), V(1.65, 1.15, .25), 34), {}],
  [T.tausch, T.opa, fix(V(XS + 7.7, 1.35, 2.7), V(XS + 7.7, 1.4, 2.9), V(XS + 7.65, 1.55, 6.4), V(XS + 7.65, 1.55, 6.4), 44), { whip: 1, sunB: 1 }],
  [T.opa, T.tv, fix(V(XS + 7.4, 1.9, 3.8), V(XS + 7.9, 1.95, 4.1), V(XS + 8.5, 2.0, 10), V(XS + 8.5, 2.0, 10), 50), { sunB: 1 }],
  [T.tv, T.gp, (u, p, w) => ({ pos: V(lerp(XS + 9, XS + 10, u), 6.0, -11), tgt: heli.position.clone().add(V(-.6, -.2, 0)), fov: 46 }), { whip: 1 }],
  [T.gp, T.wer, fix(V(XS + 19.5, 3.0, -5.5), V(XS + 18, 3.2, -5.2), V(XS + 1.5, 3.2, 1.0), V(XS + 1.7, 3.3, .9), 50), { whip: 1 }],
  [T.wer, T.du2, fix(V(XS + 1.4, 2.7, 3.3), V(XS + 1.8, 2.75, 3.5), V(XS - 1, 1.7, 8.4), V(XS - .6, 1.7, 8.4), 54), { sunB: 1 }],
  [T.du2, T.echt, fix(V(XS - 2, 2.8, -3.8), V(XS - 2.5, 2.9, -3.6), V(XS - 8.2, 1.2, LANE), V(XS - 8.4, 1.2, LANE), 48), {}],
  [T.echt, T.und, amDu(V(2.7, 1.72, 1.2), V(.9, 1.4, .5), 32), {}],
  [T.und, T.klebt, mit(V(3.35, 2.06, -.86), V(.1, 1.56, -.34), 30), { whip: 1 }],
  [T.klebt, T.wisch, mit(V(1.25, 1.92, -2.6), V(.1, 1.62, -.33), 34), {}],
  [T.wisch, T.q, mit(V(2.4, 1.9, -.5), V(.93, 1.38, -.42), 30), {}],
  [T.q, T.A - .03, mit(V(9, 4.2, -2.5), V(0, 1.6, 1.2), 46), { whip: 1 }],
  [T.A - .03, T.B, u => quizKam(lerp(3.15, 2.9, ease(u)), 40, 425), { whip: 1 }],
  [T.B, T.C, u => quizKam(lerp(2.85, 2.75, ease(u)), 40, 430, .15), {}],
  [T.C, T.D, u => quizKam(lerp(3.3, 3.1, ease(u)), 42, 425, .3), {}],
  [T.D, T.ch, u => quizKam(lerp(2.9, 2.75, ease(u)), 40, 430, -.15), {}],
  [T.ch, T.like, fix(V(XS + 10, 3.6, -6.5), V(XS + 10.6, 3.7, -6.2), V(XS, 2.2, 2.4), V(XS, 2.3, 2.4), 46), { sunB: 1 }],
  [T.like, PE + 1, u => quizKam(lerp(4.6, 3.0, ease(u * 1.15)), 40, lerp(500, 445, ease(u * 1.15))), { whip: 1 }],
];
for (let i = 1; i < shots.length; i++) if (shots[i][0] <= shots[i - 1][0]) console.log('SCHNITTFOLGE', i, shots[i - 1][0], shots[i][0]);
window.SHOTS = shots.map(s => [s[0], s[1], !!(s[3] || {}).whip]);
function shotAt(p) { for (const s of shots) if (p >= s[0] && p < s[1]) return s; return shots[shots.length - 1]; }
const caps = [
  [T.erst, T.eine, 'ERSTER FEIERTAG, 14 UHR.', ['14', 'UHR.']], [T.eine, T.du, 'EINE DER LETZTEN UMWELTZONEN.', ['UMWELTZONEN.']],
  [T.du, T.vor - .15, 'DU HAST DEINE GRÜNE PLAKETTE.', ['DU', 'GRÜNE']], [T.vor - .15, T.sr1, 'UND VOR DIR: RÜDIGER.', ['RÜDIGER.']], [T.sr1, T.will, 'SCHEISS RÜDIGER.', ['SCHEISS']],
  [T.will, T.aber, 'RÜDIGER WILL ZUM GÄNSEBRATEN.', ['GÄNSEBRATEN.']], [T.aber, T.weg, 'ABER SEINE PLAKETTE?', ['PLAKETTE?']], [T.weg, T.also, 'WEG.', ['WEG.']],
  [T.also, T.merkt, 'ALSO MALT SCHEISS RÜDIGER SICH EINE.', ['SCHEISS', 'MALT']], [T.merkt, T.rot - .1, 'MERKT DOCH KEINER.', ['KEINER.']],
  [T.rot - .1, T.tom, 'ABER ER HAT NUR ROT.', ['ROT.']], [T.tom, T.verl, 'ALSO WIRD ES EINE TOMATE.', ['TOMATE.']], [T.verl, T.kleb, 'ABER DIE TOMATE VERLÄUFT.', ['VERLÄUFT.']], [T.kleb, T.kin, 'ALSO KLEBT ER WEIHNACHTS&shy;STICKER DRÜBER.', ['WEIHNACHTS&shy;STICKER']],
  [T.kin, T.kombi, 'DIE KINDER AM STRASSENRAND KLEBEN BEGEISTERT MIT.', ['KLEBEN', 'BEGEISTERT']], [T.kombi, T.fehlt, 'ALSO IST DER KOMBI BALD EIN SAMMELALBUM.', ['SAMMELALBUM.']], [T.fehlt, T.tausch, 'ABER EIN BILD FEHLT NOCH.', ['FEHLT']],
  [T.tausch, T.opa, 'ALSO TAUSCHEN DIE KINDER.', ['TAUSCHEN']], [T.opa, T.tv, 'ALSO ERÖFFNET OPA HEINZ EINE BÖRSE.', ['BÖRSE.']], [T.tv, T.gp, 'ALSO KOMMT DAS FERNSEHEN.', ['FERNSEHEN.']],
  [T.gp, T.wer, 'DAS IST JETZT DAS PLAKETTENALBUM VON RÜDIGER!', ['PLAKETTENALBUM']], [T.wer, T.du2, 'UND WER HAT DAS SELTENSTE BILD?', ['SELTENSTE']], [T.du2, T.echt, 'DU.', ['DU.']], [T.echt, T.und, 'DEINE ECHTE GRÜNE PLAKETTE.', ['ECHTE', 'GRÜNE']],
  [T.und, T.klebt, 'UND SCHEISS RÜDIGER?', ['SCHEISS']], [T.klebt, T.wisch, 'KLEBT JETZT SELBST AM AUTO.', ['KLEBT']], [T.wisch, T.q, 'HINTERM WISCHER: EIN STRAFZETTEL.', ['STRAFZETTEL.']],
  [T.q, T.ch, 'WAS KOSTET DIE UMWELTZONE OHNE PLAKETTE?', ['KOSTET']], [T.ch, T.like, 'CHAOS-LEVEL 2.', ['CHAOS-LEVEL']], [T.like, PE + 1, 'JEDER LIKE, JEDER KOMMENTAR UND JEDES ABO MACHT RÜDIGER MORGEN NOCH CRAZIER.', ['LIKE,', 'KOMMENTAR', 'ABO', 'CRAZIER.']],
];
function brand() { ctx.save(); ctx.font = `900 30px ${FONT}`; ctx.textBaseline = 'middle'; const a = 'FAKTENFABRIK', b = 'RÜDIGER'; const wa = ctx.measureText(a).width, wb = ctx.measureText(b).width; const x = W / 2 - (wa + wb + 70) / 2, y = 205;
  roundRect(x - 18, y - 26, wa + 36, 52, 14); ctx.fillStyle = 'rgba(20,23,31,0.82)'; ctx.fill(); ctx.fillStyle = '#ffd33d'; ctx.fillText(a, x, y + 1); roundRect(x + wa + 34, y - 26, wb + 36, 52, 14); ctx.fillStyle = '#ff7a12'; ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillText(b, x + wa + 52, y + 1); ctx.restore(); }
function drawLabels(p) {
  let al; const WH = ['#ffffff', '#1a1a1a'], RD = '#e8312a', GR = '#1e9a3c', on = (a, b, txt, y, s, ...c) => { if ((al = popA(p, a, b)) > 0) label(txt, W / 2, y, s * popS(p, a), al, ...c); };
  if (p < T.will) frageSchild(p, T.du);
  if (p >= T.will && p < T.ch) label('CHAOS-LEVEL 2', 210, 290, 34, Math.min(1, (p - T.will) / .3), '#ff7a12');
  if (p >= T.wst + .3 && p < T.q) label('STICKER: ' + (window.__n || 0), 850, 290, 34, Math.min(1, (p - T.wst - .3) / .3), '#ffd33d', '#1a1a1a');
  if ((al = popA(p, T.du + .2, T.gruen)) > 0) { const [x, y] = project(duCar.position.clone().add(V(-.5, 2.22, 0))); label('DU', x, clamp(y, 460, 1050), 60 * popS(p, T.du + .2), al, RD); }
  on(T.gruen + .1, T.vor - .15, 'GRÜNE PLAKETTE', 478, 58, GR);
  on(T.vor + .3, T.sr1, 'Rüdiger', 480, 62);
  on(T.gans, T.aber, '„Mutti wartet!“', 418, 54, ...WH);
  on(T.aber + .25, T.weg, 'PLAKETTE?', 440, 72, ...WH); on(T.weg, T.also, 'WEG!', 440, 104, RD);
  on(T.merkt, T.rot - .1, '„Merkt doch keiner.“', 418, 52, ...WH);
  on(T.rot + .05, T.tom, 'NUR ROT', 440, 88, RD); on(T.tom + .3, T.verl, 'TOMATE', 440, 92, RD); on(T.lauf, T.kleb, 'VERLÄUFT', 440, 86, RD);
  on(T.sam, T.fehlt, 'SAMMELALBUM', 440, 92, '#ffd33d', '#1a1a1a'); on(T.fehlt + .2, T.tausch, '1 BILD FEHLT', 440, 80, RD);
  on(T.tausch + .1, T.opa, 'TOMATE GEGEN STERN?', 430, 54, ...WH); on(T.opa + .25, T.tv, 'Opa Heinz', 430, 62);
  on(T.echt, T.und, 'ECHT!', 440, 110, GR); on(T.und + .3, T.klebt, '„Merkt … doch keiner?“', 418, 50, ...WH); on(T.klebt + .1, T.wisch, 'KLEBT FEST', 440, 84);
  if (p >= T.q && p < T.ch) label('PRÜFUNGSFRAGE', W / 2, 388, 62, Math.min(1, (p - T.q) / .18), '#ffd33d', '#1a1a1a');
  if ((al = popA(p, T.ch, PE + 1)) > 0) { label('Morgen: Chaos-Level 3?', W / 2, 322, 54 * popS(p, T.ch), al, '#ff7a12'); label('👍 Like · 💬 Kommentar · ➕ Abo', W / 2, 420, 38, al, ...WH); }
  if (p < T.A - .02) return; let oy = 770;
  for (const [ts, k, txt] of [[T.A, 'A', '20 Euro'], [T.B, 'B', 'Einen Baum'], [T.C, 'C', '100 Euro'], [T.D, 'D', 'Frag Rüdiger']]) {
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
