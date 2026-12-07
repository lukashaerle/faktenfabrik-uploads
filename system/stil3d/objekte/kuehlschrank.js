// Kühlschrank-Innenraum als Bühne (offen, Licht innen) + weitere Kühlwaren: Fischschale, Salatbeutel, Milchkarton, Butter.
// Maße in Metern wie echt. Fantasie-Aufdrucke ohne Marken. Innenraum: x −0.27…0.27, Fachboden-Oberkante y = 0 (Mitte),
// Fach oben y = 0.27, Gemüsefach unten (y −0.30…−0.02), Rückwand z = −0.46, Öffnung vorn z = 0.04.
import * as THREE from 'three';
import { fillet, revolveX, canvasTex, mulberry32 } from '../core/util.js';
import { M, aufdruck, schrift, RoundedBoxGeometry } from '../core/kit.js';

export const FACH = { mitte: 0.0, oben: 0.27, unten: -0.3 };

// ---------- Bühne: offener Kühlschrank in dunkler Küche. Gibt { scene, lights, setLicht(k) } zurück.
export function kuehlschrank({ seed = 11 } = {}) {
  const rnd = mulberry32(seed);
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x050608);
  const weiss = M.plastik(0x949ca6, { roughness: 0.5, clearcoat: 0.15 });
  const add = (geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.receiveShadow = true; m.castShadow = true; scene.add(m); return m; };
  const IW = 0.54, ZB = -0.46, ZF = 0.04, Y0 = -0.62, Y1 = 0.62;
  // Innenwände (leicht gerippte Seitenwände für die Fachauflagen)
  const back = add(new THREE.PlaneGeometry(IW, Y1 - Y0), weiss, 0, (Y0 + Y1) / 2, ZB); back.castShadow = false;
  for (const s of [-1, 1]) {
    const w = add(new THREE.PlaneGeometry(ZF - ZB, Y1 - Y0), weiss, s * IW / 2, (Y0 + Y1) / 2, (ZB + ZF) / 2); w.rotation.y = -s * Math.PI / 2; w.castShadow = false;
    for (const y of [FACH.oben - 0.012, FACH.mitte - 0.012, FACH.unten + 0.27, 0.5, -0.5]) add(new THREE.BoxGeometry(0.008, 0.006, ZF - ZB - 0.04), weiss, s * (IW / 2 - 0.004), y - 0.004, (ZB + ZF) / 2 - 0.01);
  }
  const top = add(new THREE.PlaneGeometry(IW, ZF - ZB), weiss, 0, Y1, (ZB + ZF) / 2); top.rotation.x = Math.PI / 2;
  // Gehäuse vorn: Rahmen mit Türdichtung (grau)
  const rahmen = M.lack(0xdfe2e6, { roughness: 0.42 }), dicht = M.gummi(0x9aa0a8, { roughness: 0.8 });
  for (const s of [-1, 1]) { add(new RoundedBoxGeometry(0.05, 1.4, 0.06, 2, 0.01), rahmen, s * (IW / 2 + 0.025), 0, ZF + 0.02); add(new RoundedBoxGeometry(0.014, 1.3, 0.016, 2, 0.006), dicht, s * (IW / 2 + 0.006), 0, ZF + 0.05); }
  add(new RoundedBoxGeometry(IW + 0.1, 0.05, 0.06, 2, 0.01), rahmen, 0, Y1 + 0.025, ZF + 0.02);
  // Glas-Fachböden (halbdurchsichtig, mit weißer Vorderkante)
  const glas = new THREE.MeshPhysicalMaterial({ color: 0xdbe9ee, roughness: 0.4, transparent: true, opacity: 0.32, clearcoat: 1, clearcoatRoughness: 0.15, depthWrite: false });
  for (const y of [FACH.oben, FACH.mitte]) {
    const g = add(new THREE.BoxGeometry(IW - 0.004, 0.005, ZF - ZB - 0.03), glas, 0, y - 0.0025, (ZB + ZF) / 2 - 0.015); g.castShadow = false;
    add(new RoundedBoxGeometry(IW - 0.004, 0.016, 0.012, 2, 0.004), M.plastik(0xf6f7f8), 0, y - 0.005, ZF - 0.03);
  }
  // Gemüsefach: Schublade mit klarer Front, Salat darin angedeutet
  const fach = new THREE.Group(); fach.position.set(0, FACH.unten, -0.2); scene.add(fach);
  const boden = new THREE.Mesh(new THREE.BoxGeometry(IW - 0.02, 0.006, 0.44), weiss); fach.add(boden);
  const front = new THREE.Mesh(new RoundedBoxGeometry(IW - 0.02, 0.24, 0.012, 2, 0.006), new THREE.MeshPhysicalMaterial({ color: 0xe6f0f2, roughness: 0.4, transparent: true, opacity: 0.45, clearcoat: 1, depthWrite: false }));
  front.position.set(0, 0.12, 0.22); fach.add(front);
  const blattTex = canvasTex(512, 512, (c, W, H) => { c.fillStyle = '#3f7a2e'; c.fillRect(0, 0, W, H); for (let i = 0; i < 260; i++) { const v = rnd(); c.fillStyle = v < 0.4 ? 'rgba(140,200,90,0.6)' : v < 0.7 ? 'rgba(40,90,30,0.6)' : 'rgba(190,220,140,0.5)'; c.beginPath(); c.ellipse(rnd() * W, rnd() * H, 18 + rnd() * 40, 10 + rnd() * 22, rnd() * 3, 0, 6.3); c.fill(); } });
  for (let i = 0; i < 5; i++) { const k = new THREE.Mesh(new THREE.SphereGeometry(0.06 + rnd() * 0.02, 20, 14), new THREE.MeshStandardMaterial({ map: blattTex, roughness: 0.6 })); k.scale.y = 0.7; k.position.set(-0.19 + i * 0.095, 0.06, -0.02 + (rnd() - 0.5) * 0.1); k.castShadow = true; fach.add(k); }
  // Licht: LED-Leiste oben vorn (leuchtend) + kühles Spotlicht innen (einziger Schatten), schwaches warmes Küchenlicht von vorn
  add(new THREE.BoxGeometry(IW * 0.7, 0.008, 0.02), M.leucht(0xf2f7ff, 0.5), 0, Y1 - 0.008, ZF - 0.04).castShadow = false;
  const key = new THREE.SpotLight(0xf1f6ff, 1.1, 0, 0.75, 0.7, 2);
  key.position.set(-0.08, 0.24, 0.2); key.target.position.set(0.02, -0.02, -0.2); scene.add(key, key.target);
  key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.camera.near = 0.1; key.shadow.camera.far = 2.5; key.shadow.bias = -0.0001; key.shadow.normalBias = 0.0012; key.shadow.radius = 5;
  const vorn = new THREE.DirectionalLight(0xffd9b0, 0.4); vorn.position.set(-0.6, 0.3, 1.5); vorn.target.position.set(0, 0, -0.1); scene.add(vorn, vorn.target);
  const fill = new THREE.HemisphereLight(0xdfe9f5, 0x40464e, 0.12); scene.add(fill);
  return { scene, lights: { key, vorn, fill } };
}

// ---------- Fischschale (17 × 12 × 3 cm), helles Filet, Folie, Etikett „zu verbrauchen bis“
export function fischschale({ datum = '08.12.' } = {}) {
  const g = new THREE.Group(); const rnd = mulberry32(41);
  const W = 0.17, D = 0.12, H = 0.03;
  const tray = new THREE.Mesh(new RoundedBoxGeometry(W, H, D, 4, 0.008), M.plastik(0xe9ecef, { roughness: 0.5 })); tray.position.y = H / 2; g.add(tray);
  const fTex = canvasTex(512, 256, (c, Wt, Ht) => {
    const gr = c.createLinearGradient(0, 0, 0, Ht); gr.addColorStop(0, '#f2c7b4'); gr.addColorStop(1, '#e8a98f'); c.fillStyle = gr; c.fillRect(0, 0, Wt, Ht);
    c.strokeStyle = 'rgba(255,240,230,0.75)'; for (let i = 0; i < 26; i++) { c.lineWidth = 3 + rnd() * 3; const x = 20 + i * 18 + rnd() * 6; c.beginPath(); c.moveTo(x, 0); c.bezierCurveTo(x - 20, Ht * 0.4, x + 20, Ht * 0.6, x - 6, Ht); c.stroke(); }
  });
  const s = new THREE.Shape(); s.moveTo(-0.065, 0); s.bezierCurveTo(-0.06, 0.04, 0.04, 0.045, 0.07, 0.012); s.bezierCurveTo(0.075, -0.01, 0.04, -0.038, -0.01, -0.035); s.bezierCurveTo(-0.05, -0.03, -0.068, -0.02, -0.065, 0);
  const fg = new THREE.ExtrudeGeometry(s, { depth: 0.008, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, bevelSegments: 3, curveSegments: 24 });
  fg.computeBoundingBox(); const bb = fg.boundingBox, uv = fg.attributes.uv, p = fg.attributes.position;
  for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - bb.min.x) / (bb.max.x - bb.min.x), (p.getY(i) - bb.min.y) / (bb.max.y - bb.min.y));
  const filet = new THREE.Mesh(fg, new THREE.MeshPhysicalMaterial({ map: fTex, roughness: 0.42, clearcoat: 0.4, clearcoatRoughness: 0.3 }));
  filet.rotation.x = -Math.PI / 2; filet.position.set(-0.005, H + 0.0, 0.0); filet.castShadow = true; g.add(filet);
  const foil = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.004, D - 0.004), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.15, transparent: true, opacity: 0.16, clearcoat: 1, clearcoatRoughness: 0.1 }));
  foil.rotation.x = -Math.PI / 2; foil.position.y = H + 0.014; g.add(foil);
  const lab = aufdruck(0.07, 0.045, 800, (c, w, h) => {
    c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = '#1f6fb2'; c.fillRect(0, 0, w, h * 0.24);
    schrift(c, 'FISCHFILET', w / 2, h * 0.12, { size: 64, weight: 900, color: '#ffffff', maxW: w * 0.9 });
    schrift(c, 'zu verbrauchen bis:', w / 2, h * 0.45, { size: 54, weight: 700, color: '#1c2a40', maxW: w * 0.9 });
    schrift(c, datum, w / 2, h * 0.7, { size: 110, weight: 900, family: "'FF Plex Mono'", color: '#111318', maxW: w * 0.8 });
  }, { roughness: 0.75 });
  lab.rotation.x = -Math.PI / 2; lab.rotation.z = 0.06; lab.position.set(0.04, H + 0.0155, 0.022); g.add(lab);
  g.traverse((o) => { if (o.isMesh) o.receiveShadow = true; });
  g.userData = { W, D, H }; return g;
}

// ---------- Salatbeutel (20 × 26 cm, gefüllt ca. 5 cm hoch): Kissenform, durchsichtig grün gefüllt, Etikett
export function salatbeutel({ datum = '09.12.' } = {}) {
  const g = new THREE.Group(); const rnd = mulberry32(57);
  const W = 0.2, D = 0.26, H = 0.05;
  const geo = new THREE.BoxGeometry(W, H, D, 40, 6, 50); const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) / (W / 2), y = p.getY(i), z = p.getZ(i) / (D / 2);
    const f = Math.max(0, (1 - x ** 6) * (1 - z ** 8)); const lump = 1 + 0.12 * Math.sin(x * 9 + 1) * Math.cos(z * 7) + 0.05 * (rnd() - 0.5);
    p.setY(i, (y > 0 ? 1 : -0.35) * Math.abs(y) * 2 * f * lump * 0.5 + H * 0.36 * f);
  }
  geo.computeVertexNormals();
  const tex = canvasTex(1024, 1024, (c, Wt, Ht) => {
    c.fillStyle = '#4c8a34'; c.fillRect(0, 0, Wt, Ht);
    for (let i = 0; i < 900; i++) { const v = rnd(); c.fillStyle = v < 0.35 ? 'rgba(160,215,100,0.55)' : v < 0.65 ? 'rgba(35,85,30,0.55)' : v < 0.85 ? 'rgba(210,235,160,0.45)' : 'rgba(150,40,60,0.4)'; c.beginPath(); c.ellipse(rnd() * Wt, rnd() * Ht, 18 + rnd() * 50, 8 + rnd() * 24, rnd() * 3, 0, 6.3); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,0.14)'; c.fillRect(0, 0, Wt, Ht * 0.06); c.fillRect(0, Ht * 0.94, Wt, Ht * 0.06);
  });
  const bag = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ map: tex, roughness: 0.4, clearcoat: 1, clearcoatRoughness: 0.18 }));
  bag.castShadow = bag.receiveShadow = true; g.add(bag);
  const lab = aufdruck(0.1, 0.06, 900, (c, w, h) => {
    c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = '#3a8a2c'; c.fillRect(0, 0, w, h * 0.26);
    schrift(c, 'SALATMIX', w / 2, h * 0.13, { size: 84, weight: 900, color: '#ffffff', maxW: w * 0.9 });
    schrift(c, 'gewaschen · verzehrfertig', w / 2, h * 0.37, { size: 44, weight: 700, color: '#1c2a40', maxW: w * 0.9 });
    schrift(c, 'zu verbrauchen bis:', w / 2, h * 0.55, { size: 52, weight: 700, color: '#1c2a40', maxW: w * 0.9 });
    schrift(c, datum, w / 2, h * 0.77, { size: 120, weight: 900, family: "'FF Plex Mono'", color: '#111318', maxW: w * 0.8 });
  }, { roughness: 0.6 });
  lab.rotation.x = -Math.PI / 2; lab.position.set(0, H * 0.36 + H * 0.5 + 0.004, 0.02); g.add(lab);
  g.userData = { W, D, H }; return g;
}

// ---------- Milchkarton (7 × 7 × 19,5 cm, Giebel) und Butterstück (Papier, 12 × 6,5 × 3 cm)
export function milchkarton() {
  const g = new THREE.Group();
  const tex = canvasTex(512, 1024, (c, W, H) => { c.fillStyle = '#f7f7f4'; c.fillRect(0, 0, W, H); c.fillStyle = '#2c6fc0'; c.fillRect(0, H * 0.55, W, H * 0.45); schrift(c, 'MILCH', W / 2, H * 0.35, { size: 120, weight: 900, color: '#1c2a40', maxW: W * 0.9 }); schrift(c, '1 L', W / 2, H * 0.72, { size: 110, weight: 900, color: '#ffffff' }); });
  const body = new THREE.Mesh(new RoundedBoxGeometry(0.07, 0.17, 0.07, 2, 0.003), M.papier(0xffffff, { map: tex, roughness: 0.6 })); body.position.y = 0.085; g.add(body);
  const s = new THREE.Shape(); s.moveTo(-0.035, 0); s.lineTo(0.035, 0); s.lineTo(0.0, 0.022); s.closePath();
  const gg = new THREE.ExtrudeGeometry(s, { depth: 0.07, bevelEnabled: false }); gg.translate(0, 0, -0.035);
  const giebel = new THREE.Mesh(gg, M.papier(0xf2f2ee, { roughness: 0.6 })); giebel.position.y = 0.17; g.add(giebel);
  const kamm = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.012, 0.07), M.papier(0xf2f2ee)); kamm.position.y = 0.196; g.add(kamm);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; } });
  return g;
}

export function butter() {
  const tex = canvasTex(512, 256, (c, W, H) => { c.fillStyle = '#e9d27a'; c.fillRect(0, 0, W, H); schrift(c, 'BUTTER', W / 2, H / 2, { size: 90, weight: 900, color: '#6b4f12' }); });
  const m = new THREE.Mesh(new RoundedBoxGeometry(0.12, 0.03, 0.065, 3, 0.006), M.papier(0xffffff, { map: tex, roughness: 0.55 }));
  m.position.y = 0.015; m.castShadow = m.receiveShadow = true; const g = new THREE.Group(); g.add(m); return g;
}
