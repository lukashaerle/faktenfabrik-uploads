// Baukasten: Bühnen (Studio, Wohnzimmer), Materialien, Röntgen-Hülle, Aufdrucke, LCD-Ziffern, Kontaktschatten.
// Regeln für echte Wirkung: Rauheit ≥ 0.4 (sonst Plastik/Chrom-Streifen), Umgebungslicht 0.2–0.35,
// warmes Hauptlicht schräg von vorne-oben-links, kühles Kantenlicht von hinten-rechts, Schatten an.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { canvasTex, mulberry32, sstep } from './util.js';
export { RoundedBoxGeometry };

export const FARBE = { gelb: 0xffd33d, rot: 0xff4b33, marke: 0x0a2f5c, markeHell: 0x1e8fe0 };

// ---------- Materialien
export const M = {
  plastik: (color = 0xeceae2, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.44, clearcoat: 0.22, clearcoatRoughness: 0.45, ...o }),
  lack: (color = 0xf3f2ee, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.3, clearcoat: 0.55, clearcoatRoughness: 0.22, ...o }),
  metall: (color = 0xc7cacf, o = {}) => new THREE.MeshStandardMaterial({ color, metalness: 1.0, roughness: 0.32, ...o }),
  messing: (o = {}) => new THREE.MeshStandardMaterial({ color: 0xd2ad55, metalness: 1.0, roughness: 0.36, ...o }),
  kupfer: (o = {}) => new THREE.MeshStandardMaterial({ color: 0xc98a5e, metalness: 1.0, roughness: 0.38, ...o }),
  gummi: (color = 0x15161a, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.88, ...o }),
  papier: (color = 0xf4f1e8, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.92, ...o }),
  karton: (color = 0xc9a77a, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.95, ...o }),
  glas: (o = {}) => new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.08, transmission: 0.9, thickness: 0.004, ior: 1.45, ...o }),
  leucht: (color = 0xffd33d, k = 0.6) => new THREE.MeshStandardMaterial({ color, roughness: 0.45, emissive: color, emissiveIntensity: k }),
  bild: (map, o = {}) => new THREE.MeshStandardMaterial({ map, roughness: 0.6, ...o }),
};

// Röntgen-Hülle: nur die Kanten leuchten (Fresnel). Mit xray.uniforms.uOpacity.value = 0..1 ein-/ausblenden.
export function xrayMaterial(color = 0x9fc6ff) {
  return new THREE.ShaderMaterial({
    uniforms: { uColor: { value: new THREE.Color(color) }, uOpacity: { value: 0 }, uPower: { value: 2.4 } },
    vertexShader: 'varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }',
    fragmentShader: 'uniform vec3 uColor; uniform float uOpacity; uniform float uPower; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(clamp(1.0 - abs(dot(normalize(vN), normalize(vV))), 0.0, 1.0), uPower); gl_FragColor = vec4(uColor*(0.05 + 1.45*f)*uOpacity, 1.0); }',
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
  });
}

// ---------- Aufdruck / Etikett auf einer Fläche: draw(g, w, h) zeichnet in ein Canvas (Schrift: 'FF Inter Display', 'FF Plex Mono').
export function aufdruck(wM, hM, pxW, draw, o = {}) {
  const pxH = Math.round((pxW * hM) / wM);
  const tex = canvasTex(pxW, pxH, (g, w, h) => { g.clearRect(0, 0, w, h); draw(g, w, h); });
  const mat = new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: o.roughness ?? 0.7, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, side: o.side ?? THREE.FrontSide, envMapIntensity: o.env ?? 0.5 });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(wM, hM), mat); m.userData.tex = tex; return m;
}

// Text zentriert in ein Canvas schreiben, Schriftgröße so, dass er in maxW passt
export function schrift(g, text, x, y, { size = 60, weight = 900, family = "'FF Inter Display'", color = '#111318', align = 'center', maxW = 1e9, track = 0 } = {}) {
  g.save(); g.fillStyle = color; g.textAlign = align; g.textBaseline = 'middle';
  let s = size; g.font = `${weight} ${s}px ${family}`;
  if (track) g.letterSpacing = track + 'px';
  const w = g.measureText(text).width; if (w > maxW) { s = (s * maxW) / w; g.font = `${weight} ${s}px ${family}`; }
  g.fillText(text, x, y); g.restore();
}

// 7-Segment-Ziffern (LCD-Anzeigen, Zähler)
export function seg7(g, x, y, w, h, digit, on, off) {
  const t = w * 0.19, hh = h / 2;
  const S = { a: [x + t, y, w - 2 * t, t], b: [x + w - t, y + t * 0.6, t, hh - t * 1.1], c: [x + w - t, y + hh + t * 0.5, t, hh - t * 1.1], d: [x + t, y + h - t, w - 2 * t, t], e: [x, y + hh + t * 0.5, t, hh - t * 1.1], f: [x, y + t * 0.6, t, hh - t * 1.1], g: [x + t, y + hh - t / 2, w - 2 * t, t] };
  const map = ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcdfg'][digit];
  for (const k in S) { g.fillStyle = map.includes(k) ? on : off; const r = S[k]; g.fillRect(r[0], r[1], r[2], r[3]); }
}

// weicher Schatten unter einem Gegenstand, wenn kein Boden Schatten fängt
export function kontaktschatten(w, d, opacity = 0.55) {
  const tex = canvasTex(256, 256, (g, W, H) => { const r = g.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, W / 2); r.addColorStop(0, 'rgba(0,0,0,1)'); r.addColorStop(0.55, 'rgba(0,0,0,0.45)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, W, H); });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.renderOrder = -1; return m;
}

// ---------- Bühne STUDIO: dunkle Rückwand mit feinem Punkteraster, warmes Haupt-, kühles Kantenlicht.
// Gegenstände um den Ursprung bauen (Größe ca. 0.05–0.4 m). setTon('marke') färbt die Wand im Profilbild-Blau (Bitte-Einstellung).
export function studio({ wand = 0x404752, abstand = 0.42, key = 4.3, ziel = [0.03, -0.03, 0] } = {}) {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x060709);
  const grid = canvasTex(256, 256, (g, W, H) => {          // helle Vorlage, die Wandfarbe kommt aus material.color (umfärbbar)
    g.fillStyle = '#9a9a9a'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#ffffff';
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.beginPath(); g.arc(32 + x * 64, 32 + y * 64, 3.2, 0, 6.3); g.fill(); }
  }, { repeat: [26, 26] });
  const wandMat = new THREE.MeshStandardMaterial({ color: wand, map: grid, roughness: 0.95 });
  const back = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), wandMat); back.position.set(0, 0, -abstand); back.receiveShadow = true; scene.add(back);
  const keyL = new THREE.SpotLight(0xffe9cf, key, 0, 0.42, 0.9, 2);
  keyL.position.set(-0.55, 0.62, 1.05); keyL.target.position.set(...ziel); scene.add(keyL, keyL.target);
  keyL.castShadow = true; keyL.shadow.mapSize.set(2048, 2048); keyL.shadow.camera.near = 0.4; keyL.shadow.camera.far = 3; keyL.shadow.bias = -0.00008; keyL.shadow.normalBias = 0.0012; keyL.shadow.radius = 6; keyL.shadow.focus = 0.5;
  const rim = new THREE.DirectionalLight(0x9cc3ff, 1.5); rim.position.set(0.9, 0.35, -0.25); rim.target.position.set(...ziel); scene.add(rim, rim.target);
  const fill = new THREE.HemisphereLight(0x93a7c2, 0x1c1814, 0.3); scene.add(fill);
  const TOENE = { null: wand, marke: 0x1f5fb0, urteil: 0x6a3236, geld: 0x2f6447, zeit: 0x6a5a30, beleg: 0x2f4a72 };   // Werte vor der Rasterkarte (×0.33)
  return {
    scene, back, wandMat, lights: { key: keyL, rim, fill },
    setTon(ton = null, k = 1) { const a = new THREE.Color(wand), b = new THREE.Color(TOENE[ton] ?? wand); wandMat.color.copy(a.lerp(b, k)); },
  };
}

// ---------- Bühne WOHNZIMMER: Wand mit Putz, Dielenboden, Sockelleiste, Licht von einer Lampe vorne links.
// Wand liegt bei z = 0 (Gegenstände davor bei z > 0), Boden bei y = 0.
export function wohnzimmer({ wand = 0x4d5561, seed = 1204, keyAt = [-0.9, 2.5, 2.9], keyZiel = [0.28, 0.55, 0.05], key = 34 } = {}) {
  const rnd = mulberry32(seed);
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x07080a);
  const plaster = canvasTex(512, 512, (g, W, H) => {
    g.fillStyle = '#808080'; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 26000; i++) { const v = 96 + Math.floor(rnd() * 64); g.fillStyle = `rgba(${v},${v},${v},0.35)`; const r = 0.6 + rnd() * 1.8; g.beginPath(); g.arc(rnd() * W, rnd() * H, r, 0, 6.3); g.fill(); }
  }, { srgb: false, repeat: [14, 6] });
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(9, 3.6), new THREE.MeshStandardMaterial({ color: wand, roughness: 0.94, bumpMap: plaster, bumpScale: 0.6 }));
  wall.position.set(0, 1.8, 0); wall.receiveShadow = true; scene.add(wall);
  const planks = canvasTex(2048, 1024, (g, W, H) => {
    const rows = 8, rh = H / rows;
    for (let r = 0; r < rows; r++) {
      let x = -rnd() * 500;
      while (x < W) {
        const len = 520 + rnd() * 520; const l = 26 + rnd() * 9, s = 30 + rnd() * 10, hue = 27 + rnd() * 6;
        g.fillStyle = `hsl(${hue},${s}%,${l}%)`; g.fillRect(x, r * rh, len, rh);
        for (let k = 0; k < 46; k++) { g.strokeStyle = `rgba(${rnd() < 0.5 ? '20,12,6' : '255,220,170'},${0.03 + rnd() * 0.06})`; g.lineWidth = 0.6 + rnd() * 1.6; const yy = r * rh + rnd() * rh; g.beginPath(); g.moveTo(x, yy); g.bezierCurveTo(x + len * 0.3, yy + (rnd() - 0.5) * 10, x + len * 0.6, yy + (rnd() - 0.5) * 10, x + len, yy + (rnd() - 0.5) * 6); g.stroke(); }
        g.fillStyle = 'rgba(8,5,3,0.75)'; g.fillRect(x + len - 2, r * rh, 3, rh);
        x += len;
      }
      g.fillStyle = 'rgba(8,5,3,0.8)'; g.fillRect(0, r * rh, W, 3);
    }
  }, { repeat: [3.2, 3.2] });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(9, 6), new THREE.MeshStandardMaterial({ map: planks, roughness: 0.52 }));
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, 3); floor.receiveShadow = true; scene.add(floor);
  const base = new THREE.Mesh(new RoundedBoxGeometry(9, 0.07, 0.016, 2, 0.004), new THREE.MeshStandardMaterial({ color: 0xdedcd5, roughness: 0.5 }));
  base.position.set(0, 0.035, 0.008); base.castShadow = true; base.receiveShadow = true; scene.add(base);
  const keyL = new THREE.SpotLight(0xffe6c8, key, 0, 0.46, 0.85, 2);
  keyL.position.set(...keyAt); keyL.target.position.set(...keyZiel); scene.add(keyL, keyL.target);
  keyL.castShadow = true; keyL.shadow.mapSize.set(2048, 2048); keyL.shadow.camera.near = 1.5; keyL.shadow.camera.far = 6; keyL.shadow.bias = -0.00012; keyL.shadow.normalBias = 0.0025; keyL.shadow.radius = 5; keyL.shadow.focus = 0.42;
  const rim = new THREE.DirectionalLight(0x9cc3ff, 0.9); rim.position.set(3.2, 1.6, 0.9); rim.target.position.set(0.4, 0.6, 0.1); scene.add(rim, rim.target);
  const fill = new THREE.HemisphereLight(0x8fa3bd, 0x2a1f15, 0.34); scene.add(fill);
  return { scene, wall, floor, base, lights: { key: keyL, rim, fill } };
}

export function schatten(obj, cast = true, receive = true) { obj.traverse((o) => { if (o.isMesh) { o.castShadow = cast; o.receiveShadow = receive; } }); return obj; }
export function anker(parent, x, y, z) { const o = new THREE.Object3D(); o.position.set(x, y, z); parent.add(o); return o; }
export { sstep };
