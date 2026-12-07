// Post & Papierkram: Nebenkosten-Abrechnung (A4, Fantasie-Daten, „MUSTER“), Briefumschlag DIN lang mit Eingangsstempel-Abdruck,
// Smartphone mit Überweisungs-Maske (ohne Bank-Logo), Tisch-Abreißkalender mit Umblättern, Lupe, Kugelschreiber,
// Notizblatt A5 mit Schreib-Fortschritt, Monatstafel JAN–DEZ, Lesezeichen. Maße in Metern wie echt.
// Alle liegenden Blätter: Ursprung Mitte, liegen flach in der x-z-Ebene, Oberkante zeigt nach -z.
import * as THREE from 'three';
import { M, aufdruck, schrift, RoundedBoxGeometry } from '../core/kit.js';

const sh = (g) => { g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g; };
const MONATE = ['JAN', 'FEB', 'MÄR', 'APR', 'MAI', 'JUN', 'JUL', 'AUG', 'SEP', 'OKT', 'NOV', 'DEZ'];

function blatt(w, h, px, draw, farbe = 0xf3f0e7) {
  const g = new THREE.Group();
  const p = aufdruck(w, h, px, draw, { roughness: 0.9, side: THREE.DoubleSide });
  p.rotation.x = -Math.PI / 2; p.position.y = 0.0007; p.receiveShadow = true; g.add(p);
  const basis = new THREE.Mesh(new THREE.BoxGeometry(w, 0.0005, h), M.papier(farbe)); basis.position.y = 0.0002; g.add(basis);
  sh(g); p.castShadow = false;
  return g;
}

// ---------- Betriebskosten-Abrechnung (A4). userData: betragAnker, jahrAnker, kopfAnker
export function abrechnung({ jahr = '2025', betrag = '318,40 €', akzent = '#c8322a' } = {}) {
  const W = 0.21, H = 0.297;
  const g = blatt(W, H, 1200, (c, w, h) => {
    c.fillStyle = '#f7f5ef'; c.fillRect(0, 0, w, h);
    schrift(c, 'Hausverwaltung Muster · Musterstraße 1', w * 0.08, h * 0.045, { size: 30, weight: 600, color: '#5a6170', align: 'left' });
    c.fillStyle = '#2b3a55'; c.fillRect(w * 0.08, h * 0.065, w * 0.84, 6);
    schrift(c, 'BETRIEBSKOSTEN-', w * 0.08, h * 0.11, { size: 92, weight: 900, color: '#15181e', align: 'left', maxW: w * 0.84 });
    schrift(c, 'ABRECHNUNG ' + jahr, w * 0.08, h * 0.16, { size: 92, weight: 900, color: '#15181e', align: 'left', maxW: w * 0.84 });
    schrift(c, 'Zeitraum 01.01.–31.12.' + jahr, w * 0.08, h * 0.205, { size: 44, weight: 600, family: "'FF Plex Mono'", color: '#2b3a55', align: 'left', maxW: w * 0.84 });
    const rows = ['Heizung', 'Wasser', 'Müll', 'Hausstrom', 'Grundsteuer', 'Versicherung', 'Hauswart'];
    rows.forEach((r, i) => {
      const y = h * (0.27 + i * 0.052);
      schrift(c, r, w * 0.1, y, { size: 40, weight: 600, color: '#2a2f3a', align: 'left' });
      c.fillStyle = 'rgba(30,35,45,0.28)'; c.fillRect(w * 0.6, y - 8, w * (0.18 + ((i * 7) % 5) / 50), 16);
      c.fillStyle = 'rgba(30,35,45,0.12)'; c.fillRect(w * 0.08, y + 30, w * 0.84, 2);
    });
    c.fillStyle = 'rgba(30,35,45,0.22)'; c.fillRect(w * 0.08, h * 0.655, w * 0.84, 5);
    c.fillStyle = 'rgba(200,50,42,0.10)'; c.fillRect(w * 0.08, h * 0.68, w * 0.84, h * 0.11);
    c.strokeStyle = akzent; c.lineWidth = 6; c.strokeRect(w * 0.08, h * 0.68, w * 0.84, h * 0.11);
    schrift(c, 'NACHZAHLUNG', w * 0.12, h * 0.735, { size: 58, weight: 900, color: akzent, align: 'left' });
    schrift(c, betrag, w * 0.88, h * 0.735, { size: 84, weight: 900, family: "'FF Plex Mono'", color: '#15181e', align: 'right' });
    c.fillStyle = 'rgba(30,35,45,0.2)';
    for (let i = 0; i < 4; i++) c.fillRect(w * 0.08, h * (0.83 + i * 0.03), w * (0.6 + ((i * 11) % 9) / 40), 10);
    c.save(); c.translate(w * 0.5, h * 0.47); c.rotate(-0.5);
    schrift(c, 'MUSTER', 0, 0, { size: 230, weight: 900, color: 'rgba(40,60,110,0.07)' }); c.restore();
  });
  const a = (x, z) => { const o = new THREE.Object3D(); o.position.set(x, 0.001, z); g.add(o); return o; };
  g.userData = { betragAnker: a(0.045, H * (0.735 - 0.5)), jahrAnker: a(0.02, H * (0.16 - 0.5)), kopfAnker: a(-0.02, H * (0.13 - 0.5)), W, H };
  return g;
}

// ---------- Briefumschlag DIN lang (22 × 11 cm) mit Sichtfenster; userData.abdruck = Eingangsstempel (material.opacity 0..1)
export function umschlag() {
  const W = 0.22, H = 0.11;
  const g = blatt(W, H, 1100, (c, w, h) => {
    c.fillStyle = '#ece6d6'; c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(255,255,255,0.55)'; c.fillRect(w * 0.08, h * 0.42, w * 0.42, h * 0.36);
    c.strokeStyle = 'rgba(80,80,80,0.25)'; c.lineWidth = 3; c.strokeRect(w * 0.08, h * 0.42, w * 0.42, h * 0.36);
    c.fillStyle = 'rgba(30,35,45,0.45)';
    for (let i = 0; i < 3; i++) c.fillRect(w * 0.11, h * (0.5 + i * 0.08), w * (0.3 - i * 0.04), 9);
    schrift(c, 'Hausverwaltung Muster', w * 0.08, h * 0.16, { size: 34, weight: 700, color: '#4a5060', align: 'left' });
    c.strokeStyle = 'rgba(60,60,60,0.35)'; c.lineWidth = 3; c.strokeRect(w * 0.82, h * 0.1, w * 0.12, h * 0.28);
    schrift(c, 'Entgelt', w * 0.88, h * 0.2, { size: 22, weight: 600, color: '#5a6170' });
    schrift(c, 'bezahlt', w * 0.88, h * 0.29, { size: 22, weight: 600, color: '#5a6170' });
  }, 0xe6e0cf);
  const ab = aufdruck(0.075, 0.034, 700, (c, w, h) => {
    c.strokeStyle = '#c22a1e'; c.lineWidth = 14; c.strokeRect(9, 9, w - 18, h - 18);
    schrift(c, 'EINGANG', w / 2, h * 0.36, { size: 104, weight: 900, color: '#c22a1e', maxW: w * 0.84 });
    c.fillStyle = '#c22a1e'; c.fillRect(w * 0.14, h * 0.68, w * 0.72, 8);
  }, { roughness: 0.9 });
  ab.rotation.x = -Math.PI / 2; ab.rotation.z = 0.1; ab.position.set(0.03, 0.0012, -0.022); ab.material.opacity = 0; g.add(ab);
  const anker = new THREE.Object3D(); anker.position.set(0.03, 0.001, -0.022); g.add(anker);
  g.userData = { abdruck: ab, stempelAnker: anker, W, H };
  return g;
}

// ---------- Smartphone (71,5 × 147 × 7,8 mm), liegt flach, Display oben. Überweisungs-Maske ohne Bank-Logo. userData.knopfAnker
export function handy({ betrag = '318,40 €' } = {}) {
  const g = new THREE.Group();
  const w = 0.0715, l = 0.147, d = 0.0078;
  const body = new THREE.Mesh(new RoundedBoxGeometry(w, d, l, 6, 0.0035), M.metall(0x3a3f47, { roughness: 0.42 })); body.position.y = d / 2; g.add(body);
  const glas = new THREE.Mesh(new RoundedBoxGeometry(w - 0.0012, 0.0006, l - 0.0012, 4, 0.0003), M.plastik(0x05060a, { roughness: 0.4, clearcoat: 0.9, clearcoatRoughness: 0.08 })); glas.position.y = d + 0.0001; g.add(glas);
  const scr = aufdruck(w - 0.006, l - 0.012, 720, (c, W, H) => {
    c.fillStyle = '#f2f4f7'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#1d3f72'; c.fillRect(0, 0, W, H * 0.13);
    schrift(c, 'Überweisung', W * 0.08, H * 0.085, { size: 62, weight: 800, color: '#ffffff', align: 'left' });
    const feld = (y, l1, l2) => { c.fillStyle = '#ffffff'; c.fillRect(W * 0.06, y, W * 0.88, H * 0.1); c.strokeStyle = '#d4d9e1'; c.lineWidth = 3; c.strokeRect(W * 0.06, y, W * 0.88, H * 0.1);
      schrift(c, l1, W * 0.1, y + H * 0.03, { size: 30, weight: 600, color: '#6b7380', align: 'left' }); schrift(c, l2, W * 0.1, y + H * 0.068, { size: 46, weight: 800, color: '#15181e', align: 'left', maxW: W * 0.78 }); };
    feld(H * 0.17, 'Empfänger', 'Vermieter');
    feld(H * 0.3, 'Betrag', betrag);
    feld(H * 0.43, 'Verwendungszweck', 'Nachzahlung 2025');
    c.fillStyle = '#1e6fd9'; const by = H * 0.74; c.beginPath(); c.roundRect(W * 0.08, by, W * 0.84, H * 0.1, 40); c.fill();
    schrift(c, 'JETZT ÜBERWEISEN', W / 2, by + H * 0.05, { size: 54, weight: 900, color: '#ffffff', maxW: W * 0.76 });
  }, { roughness: 0.35, env: 0.3 });
  scr.material.emissive = new THREE.Color(0xffffff); scr.material.emissiveMap = scr.material.map; scr.material.emissiveIntensity = 0.42;
  scr.rotation.x = -Math.PI / 2; scr.position.y = d + 0.0005; g.add(scr);
  sh(g); scr.castShadow = false;
  const knopf = new THREE.Object3D(); knopf.position.set(0, d + 0.001, (l - 0.012) * (0.79 - 0.5)); g.add(knopf);
  g.userData = { knopfAnker: knopf, screen: scr };
  return g;
}

// ---------- Tisch-Abreißkalender (12 × 14 × 4 cm) auf Fuß. setBlatt(i) zeigt Seite i, flip(k, von, nach) blättert um (k 0..1).
export function tischkalender(seiten = [['DEZEMBER', '31', '2026'], ['JANUAR', '1', '2027']]) {
  const g = new THREE.Group();
  const bw = 0.12, bh = 0.14, bd = 0.04;
  const fuss = new THREE.Mesh(new RoundedBoxGeometry(bw + 0.02, 0.012, bd + 0.03, 3, 0.004), M.lack(0x23262c, { roughness: 0.45 })); fuss.position.y = 0.006; g.add(fuss);
  const block = new THREE.Mesh(new RoundedBoxGeometry(bw, bh, bd, 3, 0.002), M.papier(0xe9e5da)); block.position.y = 0.012 + bh / 2; g.add(block);
  const ring = new THREE.Mesh(new RoundedBoxGeometry(bw + 0.004, 0.012, bd + 0.004, 3, 0.003), M.metall(0x9aa0a8, { roughness: 0.4 })); ring.position.y = 0.012 + bh - 0.004; g.add(ring);
  const tex = seiten.map(([mon, tag, jahr]) => aufdruck(bw - 0.006, bh - 0.02, 600, (c, w, h) => {
    c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#c8322a'; c.fillRect(0, 0, w, h * 0.22);
    schrift(c, mon, w / 2, h * 0.115, { size: 86, weight: 900, color: '#ffffff', maxW: w * 0.86, track: 2 });
    schrift(c, tag, w / 2, h * 0.56, { size: 380, weight: 900, color: '#15181e', maxW: w * 0.86 });
    schrift(c, jahr, w / 2, h * 0.9, { size: 76, weight: 700, family: "'FF Plex Mono'", color: '#4a5060' });
  }, { roughness: 0.85 }));
  const yTop = 0.012 + bh - 0.012, zF = bd / 2 + 0.0008;
  const unten = tex[1]; unten.position.set(0, yTop - (bh - 0.02) / 2, zF); g.add(unten);
  const piv = new THREE.Group(); piv.position.set(0, yTop, zF + 0.0006); g.add(piv);
  const oben = tex[0]; oben.position.set(0, -(bh - 0.02) / 2, 0); piv.add(oben);
  const rueck = new THREE.Mesh(new THREE.PlaneGeometry(bw - 0.006, bh - 0.02), M.papier(0xdedad0, { side: THREE.BackSide })); rueck.position.copy(oben.position); piv.add(rueck);
  sh(g); oben.castShadow = unten.castShadow = false;
  const flip = (k) => { piv.rotation.x = -Math.PI * 0.92 * k; piv.visible = k < 0.999; };
  const anker = new THREE.Object3D(); anker.position.set(0, 0.012 + bh * 0.45, zF); g.add(anker);
  g.userData = { flip, anker, hoehe: 0.012 + bh };
  return g;
}

// ---------- Lupe (Glas Ø 8 cm, Griff 10 cm). Liegt in der x-z-Ebene, Glasmitte im Ursprung.
export function lupe() {
  const g = new THREE.Group();
  const r = 0.04;
  const rand = new THREE.Mesh(new THREE.TorusGeometry(r, 0.0042, 16, 96), M.metall(0x2a2d33, { roughness: 0.4 })); rand.rotation.x = Math.PI / 2; g.add(rand);
  const glas = new THREE.Mesh(new THREE.CircleGeometry(r, 64), new THREE.MeshPhysicalMaterial({ color: 0xdfeeff, roughness: 0.05, transparent: true, opacity: 0.16, clearcoat: 1, clearcoatRoughness: 0.05, side: THREE.DoubleSide, depthWrite: false }));
  glas.rotation.x = -Math.PI / 2; g.add(glas);
  const hals = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.02, 16), M.metall(0x2a2d33)); hals.rotation.z = Math.PI / 2; hals.position.set(r + 0.012, 0, 0); g.add(hals);
  const griff = new THREE.Mesh(new RoundedBoxGeometry(0.1, 0.013, 0.016, 3, 0.006), M.gummi(0x1a1c20, { roughness: 0.6 })); griff.position.set(r + 0.07, 0, 0); g.add(griff);
  g.traverse((o) => { if (o.isMesh && o !== glas) o.castShadow = true; });
  return g;
}

// ---------- Kugelschreiber (14 cm), liegt entlang x, Spitze bei x = 0
export function stift() {
  const g = new THREE.Group();
  const schaft = new THREE.Mesh(new THREE.CylinderGeometry(0.0048, 0.0048, 0.115, 32), M.plastik(0x1f4fa8, { roughness: 0.42 })); schaft.rotation.z = Math.PI / 2; schaft.position.x = 0.0135 + 0.0575; g.add(schaft);
  const kegel = new THREE.Mesh(new THREE.CylinderGeometry(0.0048, 0.0008, 0.0135, 32), M.metall(0xc7cacf)); kegel.rotation.z = Math.PI / 2; kegel.position.x = 0.00675; g.add(kegel);
  const kappe = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.012, 32), M.metall(0xc7cacf)); kappe.rotation.z = Math.PI / 2; kappe.position.x = 0.135; g.add(kappe);
  const clip = new THREE.Mesh(new RoundedBoxGeometry(0.045, 0.0015, 0.003, 2, 0.0006), M.metall(0xc7cacf)); clip.position.set(0.11, 0.0058, 0); g.add(clip);
  sh(g); return g;
}

// ---------- Notizblatt A5 mit Brief „Hinweis auf die Frist“; setFortschritt(k) lässt die Schreibzeilen entstehen. userData.spitze(k) = Stiftposition
export function notiz({ zeilen = 6 } = {}) {
  const W = 0.148, H = 0.21;
  const g = blatt(W, H, 900, (c, w, h) => {
    c.fillStyle = '#fbfaf5'; c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(80,120,190,0.25)'; c.lineWidth = 2;
    for (let i = 0; i < 16; i++) { const y = h * (0.12 + i * 0.055); c.beginPath(); c.moveTo(w * 0.06, y); c.lineTo(w * 0.94, y); c.stroke(); }
    c.strokeStyle = 'rgba(200,60,60,0.35)'; c.beginPath(); c.moveTo(w * 0.12, 0); c.lineTo(w * 0.12, h); c.stroke();
    schrift(c, 'An die Hausverwaltung', w * 0.15, h * 0.09, { size: 46, weight: 700, color: '#1c2a55', align: 'left', maxW: w * 0.8 });
  }, 0xf0eee6);
  const lines = [];
  const z0 = -H / 2 + H * 0.175, dz = H * 0.055, x0 = -W / 2 + W * 0.15, lmax = W * 0.74;
  for (let i = 0; i < zeilen; i++) {
    const len = lmax * (i === zeilen - 1 ? 0.45 : 0.82 + ((i * 13) % 7) / 40);
    const m = new THREE.Mesh(new THREE.BoxGeometry(1, 0.0002, 0.0016), new THREE.MeshStandardMaterial({ color: 0x1c2f6e, roughness: 0.7 }));
    m.position.set(x0, 0.0011, z0 + i * dz); m.userData.len = len; m.scale.x = 0.0001; g.add(m); lines.push(m);
  }
  const setFortschritt = (k) => {
    const f = k * zeilen;
    lines.forEach((m, i) => { const q = Math.min(1, Math.max(0, f - i)); m.scale.x = Math.max(0.0001, q * m.userData.len); m.position.x = x0 + (q * m.userData.len) / 2; m.visible = q > 0; });
  };
  const spitze = (k) => {
    const f = Math.min(zeilen - 1e-4, Math.max(0, k * zeilen)), i = Math.floor(f), q = f - i;
    return new THREE.Vector3(x0 + q * lines[i].userData.len, 0.0012, z0 + i * dz);
  };
  setFortschritt(0);
  g.userData = { setFortschritt, spitze, W, H };
  return g;
}

// ---------- Monatstafel: 12 Kärtchen JAN–DEZ (je 6 × 4,5 cm) auf einer Tafel, steht aufrecht (Vorderseite +z). setMonat(i, k) lässt Kärtchen i aufploppen.
export function monatstafel() {
  const g = new THREE.Group();
  const tafel = new THREE.Mesh(new RoundedBoxGeometry(0.235, 0.29, 0.012, 3, 0.004), new THREE.MeshStandardMaterial({ color: 0x8a6a48, roughness: 0.85 })); tafel.position.set(0, 0.155, 0); g.add(tafel);
  const karten = MONATE.map((mon, i) => {
    const k = new THREE.Group();
    const box = new THREE.Mesh(new RoundedBoxGeometry(0.06, 0.045, 0.004, 2, 0.0015), M.papier(0xf7f5ef, { roughness: 0.8 })); k.add(box);
    const t = aufdruck(0.056, 0.041, 360, (c, w, h) => {
      c.fillStyle = i === 0 || i === 11 ? '#c8322a' : '#2b3a55'; c.fillRect(0, 0, w, h * 0.2);
      schrift(c, mon, w / 2, h * 0.6, { size: 120, weight: 900, color: '#15181e', maxW: w * 0.84 });
    }, { roughness: 0.8 });
    t.position.z = 0.0021; k.add(t);
    const col = i % 3, row = Math.floor(i / 3);
    k.position.set(-0.072 + col * 0.072, 0.25 - row * 0.064, 0.009); g.add(k); return k;
  });
  sh(g);
  const setMonat = (i, s) => { const k = karten[i]; k.scale.setScalar(Math.max(0.0001, s)); k.visible = s > 0.002; };
  const anker = (i) => karten[i];
  g.userData = { setMonat, anker };
  return g;
}

// ---------- Lesezeichen (Stoffband 3,5 × 16 cm mit Kerbe), liegt flach in x-z, Ursprung am oberen Ende
export function lesezeichen(farbe = 0xffd33d) {
  const s = new THREE.Shape(); const w = 0.035, l = 0.16;
  s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, l); s.lineTo(0, l - 0.018); s.lineTo(-w / 2, l); s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.0012, bevelEnabled: false }); geo.rotateX(Math.PI / 2);
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: farbe, roughness: 0.82 })); m.position.y = 0.0012;
  const g = new THREE.Group(); g.add(m); sh(g); return g;
}
