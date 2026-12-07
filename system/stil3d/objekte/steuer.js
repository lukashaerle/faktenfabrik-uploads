// Steuer-Papierkram: Ausdruck der Lohnsteuerbescheinigung (A4, Fantasie-Daten, „MUSTER“), Smartphone mit Steuer-Formular
// (ohne Behörden-Logo). Liegende Blätter: Ursprung Mitte, flach in der x-z-Ebene, Oberkante nach -z.
import * as THREE from 'three';
import { M, aufdruck, schrift, RoundedBoxGeometry } from '../core/kit.js';

const sh = (g) => { g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g; };

// ---------- Lohnsteuerbescheinigung (A4). userData: jahrAnker, lohnAnker, steuerAnker, kopfAnker
export function lohnsteuerbescheinigung({ jahr = '2022' } = {}) {
  const W = 0.21, H = 0.297;
  const g = new THREE.Group();
  const p = aufdruck(W, H, 1200, (c, w, h) => {
    c.fillStyle = '#f7f5ef'; c.fillRect(0, 0, w, h);
    schrift(c, 'Arbeitgeber Muster GmbH · Musterweg 2', w * 0.08, h * 0.045, { size: 30, weight: 600, color: '#5a6170', align: 'left' });
    c.fillStyle = '#2b3a55'; c.fillRect(w * 0.08, h * 0.065, w * 0.84, 6);
    schrift(c, 'Ausdruck der elektronischen', w * 0.08, h * 0.1, { size: 44, weight: 700, color: '#2b3a55', align: 'left', maxW: w * 0.84 });
    schrift(c, 'LOHNSTEUER-', w * 0.08, h * 0.15, { size: 96, weight: 900, color: '#15181e', align: 'left', maxW: w * 0.84 });
    schrift(c, 'BESCHEINIGUNG', w * 0.08, h * 0.2, { size: 96, weight: 900, color: '#15181e', align: 'left', maxW: w * 0.84 });
    c.fillStyle = '#ffd33d'; c.beginPath(); c.roundRect(w * 0.62, h * 0.235, w * 0.3, h * 0.055, 14); c.fill();
    schrift(c, 'für ' + jahr, w * 0.77, h * 0.263, { size: 64, weight: 900, family: "'FF Plex Mono'", color: '#15181e' });
    schrift(c, 'Name: Max Mustermann · Steuerklasse 1', w * 0.08, h * 0.263, { size: 30, weight: 600, color: '#2a2f3a', align: 'left', maxW: w * 0.52 });
    const rows = [['3.', 'Bruttoarbeitslohn', '27.400,00'], ['4.', 'Einbehaltene Lohnsteuer', '3.012,00'], ['5.', 'Solidaritätszuschlag', '0,00'],
      ['6.', 'Kirchensteuer', '0,00'], ['22.', 'Rentenversicherung (AN)', '2.548,20'], ['25.', 'Krankenversicherung (AN)', '2.233,10'], ['27.', 'Pflegeversicherung (AN)', '417,85']];
    rows.forEach(([n, r, v], i) => {
      const y = h * (0.34 + i * 0.058);
      if (i < 2) { c.fillStyle = 'rgba(255,211,61,0.22)'; c.fillRect(w * 0.08, y - 34, w * 0.84, 62); }
      schrift(c, n, w * 0.1, y, { size: 38, weight: 700, family: "'FF Plex Mono'", color: '#5a6170', align: 'left' });
      schrift(c, r, w * 0.18, y, { size: 40, weight: 600, color: '#2a2f3a', align: 'left', maxW: w * 0.46 });
      schrift(c, v, w * 0.9, y, { size: 44, weight: 800, family: "'FF Plex Mono'", color: '#15181e', align: 'right' });
      c.fillStyle = 'rgba(30,35,45,0.12)'; c.fillRect(w * 0.08, y + 32, w * 0.84, 2);
    });
    c.fillStyle = 'rgba(30,35,45,0.2)';
    for (let i = 0; i < 5; i++) c.fillRect(w * 0.08, h * (0.79 + i * 0.03), w * (0.55 + ((i * 11) % 9) / 40), 10);
    c.save(); c.translate(w * 0.5, h * 0.55); c.rotate(-0.5);
    schrift(c, 'MUSTER', 0, 0, { size: 230, weight: 900, color: 'rgba(40,60,110,0.07)' }); c.restore();
  }, { roughness: 0.9, side: THREE.DoubleSide });
  p.rotation.x = -Math.PI / 2; p.position.y = 0.0007; p.receiveShadow = true; g.add(p);
  const basis = new THREE.Mesh(new THREE.BoxGeometry(W, 0.0005, H), M.papier(0xf3f0e7)); basis.position.y = 0.0002; g.add(basis);
  sh(g); p.castShadow = false;
  const a = (fx, fy) => { const o = new THREE.Object3D(); o.position.set(W * (fx - 0.5), 0.001, H * (fy - 0.5)); g.add(o); return o; };
  g.userData = { jahrAnker: a(0.77, 0.263), lohnAnker: a(0.5, 0.34), steuerAnker: a(0.5, 0.398), kopfAnker: a(0.4, 0.17), W, H };
  return g;
}

// ---------- Smartphone mit Steuer-Formular „Einkommensteuererklärung 2022“ (ohne Logo). userData.knopfAnker, screen
export function handySteuer({ jahr = '2022' } = {}) {
  const g = new THREE.Group();
  const w = 0.0715, l = 0.147, d = 0.0078;
  const body = new THREE.Mesh(new RoundedBoxGeometry(w, d, l, 6, 0.0035), M.metall(0x3a3f47, { roughness: 0.42 })); body.position.y = d / 2; g.add(body);
  const glas = new THREE.Mesh(new RoundedBoxGeometry(w - 0.0012, 0.0006, l - 0.0012, 4, 0.0003), M.plastik(0x05060a, { roughness: 0.4, clearcoat: 0.9, clearcoatRoughness: 0.08 })); glas.position.y = d + 0.0001; g.add(glas);
  const scr = aufdruck(w - 0.006, l - 0.012, 720, (c, W, H) => {
    c.fillStyle = '#f2f4f7'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#2f5d3a'; c.fillRect(0, 0, W, H * 0.13);
    schrift(c, 'Steuererklärung', W * 0.08, H * 0.085, { size: 58, weight: 800, color: '#ffffff', align: 'left', maxW: W * 0.86 });
    schrift(c, 'Einkommensteuer ' + jahr, W * 0.08, H * 0.19, { size: 44, weight: 800, color: '#15181e', align: 'left', maxW: W * 0.86 });
    const feld = (y, l1, l2, ok) => { c.fillStyle = '#ffffff'; c.fillRect(W * 0.06, y, W * 0.88, H * 0.09); c.strokeStyle = '#d4d9e1'; c.lineWidth = 3; c.strokeRect(W * 0.06, y, W * 0.88, H * 0.09);
      schrift(c, l1, W * 0.1, y + H * 0.028, { size: 28, weight: 600, color: '#6b7380', align: 'left' }); schrift(c, l2, W * 0.1, y + H * 0.063, { size: 40, weight: 800, color: '#15181e', align: 'left', maxW: W * 0.62 });
      if (ok) { c.fillStyle = '#2f9e5a'; c.beginPath(); c.arc(W * 0.86, y + H * 0.045, 22, 0, 6.3); c.fill(); } };
    feld(H * 0.25, 'Lohnsteuerbescheinigung', 'übernommen', true);
    feld(H * 0.36, 'Anlage N', 'ausgefüllt', true);
    feld(H * 0.47, 'Werbungskosten', 'Fahrtkosten …', false);
    c.fillStyle = '#2f9e5a'; const by = H * 0.74; c.beginPath(); c.roundRect(W * 0.08, by, W * 0.84, H * 0.1, 40); c.fill();
    schrift(c, 'ABSENDEN', W / 2, by + H * 0.05, { size: 56, weight: 900, color: '#ffffff', maxW: W * 0.76 });
  }, { roughness: 0.35, env: 0.3 });
  scr.material.emissive = new THREE.Color(0xffffff); scr.material.emissiveMap = scr.material.map; scr.material.emissiveIntensity = 0.42;
  scr.rotation.x = -Math.PI / 2; scr.position.y = d + 0.0005; g.add(scr);
  sh(g); scr.castShadow = false;
  const knopf = new THREE.Object3D(); knopf.position.set(0, d + 0.001, (l - 0.012) * (0.79 - 0.5)); g.add(knopf);
  g.userData = { knopfAnker: knopf, screen: scr };
  return g;
}
