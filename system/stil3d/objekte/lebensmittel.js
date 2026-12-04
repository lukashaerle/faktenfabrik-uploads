// Lebensmittel-Packungen mit Datums-Aufdruck: Joghurtbecher (MHD), Hackfleisch-Schale (Verbrauchsdatum), Mülleimer, Regalbrett.
// Maße in Metern wie echt. Fantasie-Marken ohne Logos. Aufdrucke per Canvas (schrift()).
import * as THREE from 'three';
import { revolveX, fillet, canvasTex, mulberry32 } from '../core/util.js';
import { M, aufdruck, schrift, RoundedBoxGeometry } from '../core/kit.js';

// ---------- Joghurtbecher (Ø oben 7,5 cm, unten 5,5 cm, Höhe 7 cm) mit Alu-Deckel. Datum steht auf dem Deckel.
export function joghurt({ datum = '12.12.', farbe = '#f3efe4', akzent = '#3d7fd6', sorte = 'NATUR' } = {}) {
  const g = new THREE.Group();
  // Becher als Rotationskörper um die Hochachse: revolveX dreht um x, deshalb danach drehen
  const prof = fillet([[0, 0.0], [0, 0.0262], [0.0035, 0.0275, 0.002], [0.064, 0.0368, 0.001], [0.067, 0.0376, 0.0008], [0.0702, 0.0392, 0.0005], [0.0702, 0.0], ], 0.0012, 5);
  // Etikett-Textur rund um den Becher
  const tex = canvasTex(1024, 512, (c, W, H) => {
    c.fillStyle = farbe; c.fillRect(0, 0, W, H);
    c.fillStyle = akzent; c.fillRect(0, H * 0.62, W, H * 0.38);
    for (let k = 0; k < 2; k++) {
      const x0 = W * (0.25 + k * 0.5);
      schrift(c, 'Joghurt', x0, H * 0.32, { size: 120, weight: 900, color: '#1c2a40', maxW: 420 });
      schrift(c, sorte + ' · 3,5 %', x0, H * 0.48, { size: 48, weight: 700, color: '#1c2a40', maxW: 420 });
      schrift(c, '150 g', x0, H * 0.8, { size: 64, weight: 900, color: '#ffffff', maxW: 300 });
    }
  });
  tex.wrapS = THREE.RepeatWrapping;
  const cupGeo = revolveX(prof, 96);
  cupGeo.rotateZ(Math.PI / 2);   // x-Achse -> y-Achse (Becher steht)
  // uv: u = Winkel, v = Höhe – revolveX setzt v nach Profilindex; Höhe besser: neu berechnen
  const pos = cupGeo.attributes.position, uv = cupGeo.attributes.uv;
  for (let i = 0; i < pos.count; i++) uv.setY(i, pos.getY(i) / 0.0702);
  const cup = new THREE.Mesh(cupGeo, M.plastik(0xffffff, { map: tex, roughness: 0.5, clearcoat: 0.3 }));
  cup.castShadow = cup.receiveShadow = true; g.add(cup);
  // Rand und Alu-Deckel
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.0396, 0.0012, 10, 96), M.plastik(0xf6f4ee)); rim.rotation.x = Math.PI / 2; rim.position.y = 0.0704; g.add(rim);
  const lidTex = canvasTex(1024, 1024, (c, W, H) => {
    const r = c.createRadialGradient(W * 0.4, H * 0.35, 0, W / 2, H / 2, W * 0.6); r.addColorStop(0, '#e9ebee'); r.addColorStop(1, '#b9bec6');
    c.fillStyle = r; c.beginPath(); c.arc(W / 2, H / 2, W / 2, 0, 6.3); c.fill();
    c.fillStyle = akzent; c.beginPath(); c.arc(W / 2, H / 2, W * 0.46, 0, 6.3); c.fill();
    schrift(c, 'Joghurt', W / 2, H * 0.3, { size: 130, weight: 900, color: '#ffffff', maxW: 640 });
    c.fillStyle = '#ffffff'; c.fillRect(W * 0.16, H * 0.47, W * 0.68, H * 0.24);
    schrift(c, 'mindestens haltbar bis:', W / 2, H * 0.53, { size: 50, weight: 700, color: '#1c2a40', maxW: 640 });
    schrift(c, datum, W / 2, H * 0.635, { size: 110, weight: 900, family: "'FF Plex Mono'", color: '#111318', maxW: 600 });
  });
  const lid = new THREE.Mesh(new THREE.CircleGeometry(0.0398, 96), new THREE.MeshStandardMaterial({ map: lidTex, metalness: 0.55, roughness: 0.42 }));
  lid.rotation.x = -Math.PI / 2; lid.position.y = 0.0712; lid.castShadow = true; g.add(lid);
  const datumAnker = new THREE.Object3D(); datumAnker.position.set(0, 0.0715, 0.005); g.add(datumAnker);
  g.userData = { datumAnker, hoehe: 0.072 };
  return g;
}

// ---------- Hackfleisch-Schale (19 × 13 × 3,5 cm), Folie, Etikett mit „zu verbrauchen bis“
export function hackschale({ datum = '06.12.' } = {}) {
  const g = new THREE.Group(); const rnd = mulberry32(31);
  const W = 0.19, D = 0.13, H = 0.035;
  // Schale: abgerundeter Kasten, oben offen angedeutet durch dunklen Rand
  const tray = new THREE.Mesh(new RoundedBoxGeometry(W, H, D, 4, 0.008), M.plastik(0x26292e, { roughness: 0.5, clearcoat: 0.15 }));
  tray.position.y = H / 2; g.add(tray);
  // Fleisch: unebene Fläche mit Hack-Struktur
  const meatTex = canvasTex(512, 512, (c, Wt, Ht) => {
    c.fillStyle = '#b4413c'; c.fillRect(0, 0, Wt, Ht);
    for (let i = 0; i < 9000; i++) {
      const v = rnd(); c.fillStyle = v < 0.2 ? 'rgba(240,200,190,0.55)' : v < 0.55 ? 'rgba(150,40,40,0.5)' : 'rgba(200,80,70,0.45)';
      c.beginPath(); c.ellipse(rnd() * Wt, rnd() * Ht, 2 + rnd() * 5, 1.5 + rnd() * 3, rnd() * 3, 0, 6.3); c.fill();
    }
  });
  const mg = new THREE.PlaneGeometry(W - 0.016, D - 0.016, 60, 40); const p = mg.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, 0.006 * Math.cos(x * 30) * Math.cos(y * 40) * 0.4 + 0.004 * (rnd() - 0.5) + 0.006 * (1 - (x / (W / 2)) ** 4) * (1 - (y / (D / 2)) ** 4)); }
  mg.computeVertexNormals();
  const meat = new THREE.Mesh(mg, new THREE.MeshStandardMaterial({ map: meatTex, roughness: 0.62 })); meat.rotation.x = -Math.PI / 2; meat.position.y = H + 0.002; meat.castShadow = true; g.add(meat);
  // Folie: leicht glänzend, durchsichtig
  const foil = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.004, D - 0.004), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.15, transparent: true, opacity: 0.18, clearcoat: 1, clearcoatRoughness: 0.1 }));
  foil.rotation.x = -Math.PI / 2; foil.position.y = H + 0.011; g.add(foil);
  // Etikett
  const lab = aufdruck(0.085, 0.055, 900, (c, w, h) => {
    c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#c2371a'; c.fillRect(0, 0, w, h * 0.22);
    schrift(c, 'HACKFLEISCH', w / 2, h * 0.11, { size: 70, weight: 900, color: '#ffffff', maxW: w * 0.9 });
    schrift(c, 'gemischt · 500 g', w / 2, h * 0.32, { size: 46, weight: 700, color: '#1c2a40', maxW: w * 0.9 });
    schrift(c, 'zu verbrauchen bis:', w / 2, h * 0.52, { size: 56, weight: 700, color: '#1c2a40', maxW: w * 0.9 });
    schrift(c, datum, w / 2, h * 0.7, { size: 120, weight: 900, family: "'FF Plex Mono'", color: '#111318', maxW: w * 0.8 });
    schrift(c, 'bei max. +2 °C lagern', w / 2, h * 0.9, { size: 40, weight: 500, color: '#5d636c', maxW: w * 0.9 });
  }, { roughness: 0.75 });
  lab.rotation.x = -Math.PI / 2; lab.position.set(0.035, H + 0.0125, 0.012); lab.rotation.z = -0.05; g.add(lab);
  const datumAnker = new THREE.Object3D(); datumAnker.position.set(0.035, H + 0.013, 0.004); g.add(datumAnker);
  g.traverse((o) => { if (o.isMesh) o.receiveShadow = true; });
  g.userData = { datumAnker, W, D, H };
  return g;
}

// ---------- Mülleimer (Treteimer, Ø 26 cm, Höhe 40 cm) mit Klappdeckel (userData.deckel drehen)
export function muelleimer() {
  const g = new THREE.Group();
  const prof = fillet([[0, 0], [0, 0.12, 0.004], [0.006, 0.13, 0.002], [0.39, 0.133, 0.002], [0.395, 0.0]], 0.002, 4);
  const geo = revolveX(prof, 96); geo.rotateZ(Math.PI / 2);
  const body = new THREE.Mesh(geo, M.metall(0xb9bdc3, { roughness: 0.42 })); body.castShadow = body.receiveShadow = true; g.add(body);
  const deckel = new THREE.Group(); deckel.position.set(0, 0.398, -0.13); g.add(deckel);
  const lidGeo = revolveX(fillet([[0, 0], [0, 0.136, 0.004], [0.012, 0.136, 0.006], [0.022, 0.0]], 0.003, 4), 96); lidGeo.rotateZ(Math.PI / 2);
  const lid = new THREE.Mesh(lidGeo, M.metall(0xc8ccd2, { roughness: 0.4 })); lid.position.z = 0.13; lid.castShadow = true; deckel.add(lid);
  const pedal = new THREE.Mesh(new RoundedBoxGeometry(0.07, 0.012, 0.04, 2, 0.004), M.gummi(0x1a1b1f)); pedal.position.set(0, 0.012, 0.145); g.add(pedal);
  g.userData = { deckel };
  return g;
}

// ---------- Regalbrett mit Preiskante (für „reduziert“)
export function regal({ breite = 0.8, tiefe = 0.4 } = {}) {
  const g = new THREE.Group();
  const brett = new THREE.Mesh(new RoundedBoxGeometry(breite, 0.022, tiefe, 2, 0.003), M.lack(0xe6e4de, { roughness: 0.45 })); brett.receiveShadow = true; brett.castShadow = true; g.add(brett);
  const kante = new THREE.Mesh(new THREE.BoxGeometry(breite, 0.04, 0.006), M.plastik(0xd9dde2)); kante.position.set(0, -0.004, tiefe / 2 + 0.003); g.add(kante);
  const rueck = new THREE.Mesh(new THREE.PlaneGeometry(breite, 0.5), M.lack(0xcfd3d8, { roughness: 0.6 })); rueck.position.set(0, 0.25, -tiefe / 2); rueck.receiveShadow = true; g.add(rueck);
  return g;
}

export function preisschild({ alt = '1,29', neu = '0,65' } = {}) {
  return aufdruck(0.09, 0.05, 900, (c, w, h) => {
    c.fillStyle = '#ffd33d'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#c2371a'; c.fillRect(0, 0, w, h * 0.3);
    schrift(c, 'REDUZIERT', w / 2, h * 0.15, { size: 90, weight: 900, color: '#ffffff', maxW: w * 0.9 });
    schrift(c, alt + ' €', w * 0.3, h * 0.62, { size: 70, weight: 700, color: '#5d636c', maxW: w * 0.4 });
    c.strokeStyle = '#c2371a'; c.lineWidth = 8; c.beginPath(); c.moveTo(w * 0.1, h * 0.7); c.lineTo(w * 0.5, h * 0.52); c.stroke();
    schrift(c, neu + ' €', w * 0.72, h * 0.64, { size: 130, weight: 900, color: '#111318', maxW: w * 0.5 });
  }, { roughness: 0.6 });
}
