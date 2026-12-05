// Kartenführerschein (EU-Muster, Anlage 8 FeV) mit Fantasie-Daten, Geldbörse, Verwarnungs-Zettel.
// Maße wie echt: Karte 85,6 × 54 × 0,76 mm (ID-1). Kein Foto einer Person – nur ein grauer Platzhalter mit Umriss.
// Karte liegt in der x/y-Ebene (Vorderseite schaut nach +z), Mittelpunkt im Ursprung.
import * as THREE from 'three';
import { canvasTex, mulberry32 } from '../core/util.js';
import { M, schrift, anker, RoundedBoxGeometry } from '../core/kit.js';

export const KARTE = { w: 0.0856, h: 0.054, d: 0.00076 };

// Feldpositionen auf der Vorderseite in Kartenkoordinaten (Meter, Ursprung Kartenmitte)
const FX = 0.0856, FY = 0.054;
const px = (u) => (u - 0.5) * FX, py = (v) => (0.5 - v) * FY;     // u, v = 0..1 im Bild (v nach unten)

// stil: 'alt' (rosa Karte 1999–2013) oder 'neu' (Karte ab 2013, hellblau-grün)
export function fuehrerschein({ stil = 'alt', datum4a = '14.05.2003', datum4b = '', name = 'MUSTERMANN', vorname = 'ERIKA', hl4a = false } = {}) {
  const g = new THREE.Group();
  const neu = stil === 'neu';
  const tex = canvasTex(1712, 1080, (c, W, H) => {
    // Grund: zarter Verlauf mit Guillochen-Linien
    const gr = c.createLinearGradient(0, 0, W, H);
    if (neu) { gr.addColorStop(0, '#dfeef2'); gr.addColorStop(0.55, '#e9f1e4'); gr.addColorStop(1, '#f4e9ef'); }
    else { gr.addColorStop(0, '#f6d7df'); gr.addColorStop(0.5, '#f2e1e6'); gr.addColorStop(1, '#ead2dc'); }
    c.fillStyle = gr; c.fillRect(0, 0, W, H);
    c.strokeStyle = neu ? 'rgba(60,120,140,0.10)' : 'rgba(170,70,100,0.10)'; c.lineWidth = 2;
    for (let k = 0; k < 46; k++) { c.beginPath(); for (let x = 0; x <= W; x += 16) { const y = H * 0.1 + k * 24 + 18 * Math.sin(x / 90 + k * 0.7); x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }
    // EU-Feld oben links (blau mit Sternkreis + „D“)
    c.fillStyle = '#1f3f94'; c.beginPath(); c.roundRect(60, 56, 200, 190, 18); c.fill();
    c.fillStyle = '#ffd33d';
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; c.beginPath(); c.arc(160 + 62 * Math.cos(a), 128 + 62 * Math.sin(a), 9, 0, 6.3); c.fill(); }
    schrift(c, 'D', 160, 132, { size: 76, weight: 900, color: '#ffffff' });
    // Titel
    schrift(c, 'FÜHRERSCHEIN', 300, 104, { size: 92, weight: 900, color: neu ? '#24525e' : '#8a2b4c', align: 'left', maxW: 1000 });
    schrift(c, 'BUNDESREPUBLIK DEUTSCHLAND', 304, 186, { size: 40, weight: 700, color: neu ? '#3e6d78' : '#9c4a66', align: 'left', maxW: 1000, track: 3 });
    // Foto-Platzhalter (keine echte Person)
    c.fillStyle = neu ? '#c9d6da' : '#dcc4cc'; c.beginPath(); c.roundRect(70, 300, 420, 540, 14); c.fill();
    c.fillStyle = neu ? '#aebfc4' : '#c7a9b3';
    c.beginPath(); c.arc(280, 500, 92, 0, 6.3); c.fill();
    c.beginPath(); c.ellipse(280, 790, 170, 150, 0, Math.PI, 0); c.fill();
    // Felder
    const L = 560, lab = { size: 40, weight: 700, color: '#3a3f4a', align: 'left' }, val = { size: 52, weight: 600, color: '#1b1e25', align: 'left', family: "'FF Plex Mono'" };
    const rows = [['1.', name], ['2.', vorname], ['3.', '01.01.1985'], ['4a.', datum4a], ['4c.', 'STADT MUSTERHAUSEN'], ['5.', 'B 072 X 9 4711'], ['9.', 'AM / B / L']];
    if (datum4b) rows.splice(4, 0, ['4b.', datum4b]);
    let y = 330;
    for (const [k, v] of rows) {
      const is4a = k === '4a.';
      if (is4a && hl4a) { c.fillStyle = 'rgba(255,211,61,0.55)'; c.beginPath(); c.roundRect(L - 18, y - 42, 1010, 84, 12); c.fill(); }
      schrift(c, k, L, y, { ...lab, size: is4a ? 46 : 40, weight: is4a ? 900 : 700 });
      schrift(c, v, L + 110, y, { ...val, maxW: 960 });
      y += 96;
    }
    // Unterschrift (Schnörkel)
    c.strokeStyle = '#26314a'; c.lineWidth = 4; c.beginPath();
    for (let x = 0; x < 300; x += 4) { const yy = 990 + 18 * Math.sin(x / 22) * Math.exp(-x / 260); x ? c.lineTo(110 + x, yy) : c.moveTo(110, yy); } c.stroke();
    schrift(c, '7.', 70, 990, { size: 34, weight: 700, color: '#3a3f4a', align: 'left' });
  });
  const back = canvasTex(512, 324, (c, W, H) => { c.fillStyle = neu ? '#e4eeee' : '#f0dbe2'; c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(0,0,0,0.12)'; c.lineWidth = 2; for (let y = 30; y < H; y += 26) { c.beginPath(); c.moveTo(20, y); c.lineTo(W - 20, y); c.stroke(); } });
  const body = new THREE.Mesh(new RoundedBoxGeometry(KARTE.w, KARTE.h, KARTE.d, 2, 0.00033), M.plastik(neu ? 0xe4eeee : 0xf1dbe2, { roughness: 0.5, clearcoat: 0.35 }));
  body.castShadow = body.receiveShadow = true; g.add(body);
  const front = new THREE.Mesh(new THREE.PlaneGeometry(KARTE.w - 0.0012, KARTE.h - 0.0012), new THREE.MeshPhysicalMaterial({ map: tex, color: 0xd2d2d2, roughness: 0.58, clearcoat: 0.18, clearcoatRoughness: 0.45, envMapIntensity: 0.5, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
  front.position.z = KARTE.d / 2 + 0.00002; front.receiveShadow = true; g.add(front);
  const rueck = new THREE.Mesh(new THREE.PlaneGeometry(KARTE.w - 0.0012, KARTE.h - 0.0012), new THREE.MeshStandardMaterial({ map: back, roughness: 0.5 }));
  rueck.rotation.y = Math.PI; rueck.position.z = -KARTE.d / 2 - 0.00002; g.add(rueck);
  // Anker: Feld 4a (Wert), Feld 4a (Bezeichnung), Mitte
  const y4a = 330 + 3 * 96;
  g.userData.a4a = anker(g, px((560 + 110 + 180) / 1712), py(y4a / 1080), 0.001);
  g.userData.a4aLabel = anker(g, px(570 / 1712), py(y4a / 1080), 0.001);
  g.userData.mitte = anker(g, 0, 0, 0.001);
  g.userData.oben = anker(g, 0, KARTE.h / 2, 0.001);
  return g;
}

// Geldbörse aus Leder (zugeklappt, 11 × 9 × 2 cm), Öffnung oben (y+). Karte steckt bei Bedarf darin.
export function geldboerse() {
  const g = new THREE.Group();
  const rnd = mulberry32(42);
  const leder = canvasTex(512, 512, (c, W, H) => { c.fillStyle = '#5b3a26'; c.fillRect(0, 0, W, H); for (let i = 0; i < 9000; i++) { const v = rnd() < 0.5 ? 'rgba(0,0,0,0.12)' : 'rgba(255,220,180,0.05)'; c.fillStyle = v; c.fillRect(rnd() * W, rnd() * H, 2, 2); } });
  const mat = new THREE.MeshStandardMaterial({ color: 0x8a5a3c, map: leder, roughness: 0.62 });
  const hinten = new THREE.Mesh(new RoundedBoxGeometry(0.11, 0.09, 0.008, 3, 0.003), mat); hinten.position.z = -0.006; g.add(hinten);
  const vorne = new THREE.Mesh(new RoundedBoxGeometry(0.11, 0.07, 0.006, 3, 0.0025), mat); vorne.position.set(0, -0.01, 0.004); g.add(vorne);
  // Naht
  const naht = new THREE.Mesh(new THREE.TorusGeometry(0.001, 0.0003, 4, 8), M.papier(0xd9c7a8));
  for (let i = 0; i < 26; i++) { const n = naht.clone(); n.scale.set(1.6, 0.6, 1); n.position.set(-0.05 + i * 0.004, 0.0215, 0.0072); g.add(n); }
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}

// Verwarnungs-Zettel (A6-Streifen, 7 × 10 cm) mit Betrag
export function zettel({ betrag = '10 €' } = {}) {
  const tex = canvasTex(700, 1000, (c, W, H) => {
    c.fillStyle = '#f7f3e6'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#d23a2a'; c.fillRect(0, 0, W, 120);
    schrift(c, 'VERWARNUNG', W / 2, 62, { size: 72, weight: 900, color: '#ffffff' });
    c.strokeStyle = 'rgba(0,0,0,0.18)'; c.lineWidth = 3; for (let y = 200; y < 760; y += 70) { c.beginPath(); c.moveTo(50, y); c.lineTo(W - 50, y); c.stroke(); }
    schrift(c, betrag, W / 2, 860, { size: 170, weight: 900, color: '#1b1e25' });
  });
  const m = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.1, 0.0003), [M.papier(), M.papier(), M.papier(), M.papier(), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }), M.papier()]);
  m.castShadow = m.receiveShadow = true; return m;
}
