// Geld-Gegenstände: Kassenband (Supermarkt-Kasse), Bankgebäude (neutral, ohne Logo), Banknote (Fantasie-Muster, KEINE Euro-Nachbildung),
// Quittung, Stempel, Münzzählmaschine mit LCD, Gesetzblatt (Amtsblatt-Seite mit Titel).
import * as THREE from 'three';
import { canvasTex, mulberry32, revolveX, fillet } from '../core/util.js';
import { M, aufdruck, schrift, seg7, RoundedBoxGeometry } from '../core/kit.js';

const sh = (o) => { o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return o; };

// ---------- Kassentisch mit Förderband (Band läuft entlang x, Oberkante y = 0.9). setBand(s) verschiebt die Rillen.
export function kassentisch({ laenge = 1.6 } = {}) {
  const g = new THREE.Group(); const rnd = mulberry32(9);
  const korpus = new THREE.Mesh(new RoundedBoxGeometry(laenge, 0.86, 0.62, 3, 0.01), M.lack(0x3a3e45, { roughness: 0.5 })); korpus.position.set(0, 0.43, 0); g.add(korpus);
  const deck = new THREE.Mesh(new RoundedBoxGeometry(laenge + 0.02, 0.03, 0.64, 3, 0.008), M.metall(0xaeb3b9, { roughness: 0.45 })); deck.position.set(0, 0.875, 0); g.add(deck);
  const rillen = canvasTex(256, 1024, (c, W, H) => { c.fillStyle = '#202226'; c.fillRect(0, 0, W, H); for (let y = 0; y < H; y += 16) { c.fillStyle = 'rgba(255,255,255,0.05)'; c.fillRect(0, y, W, 5); c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(0, y + 6, W, 3); } for (let i = 0; i < 3000; i++) { const v = 30 + rnd() * 40; c.fillStyle = `rgba(${v},${v},${v},0.4)`; c.fillRect(rnd() * W, rnd() * H, 2, 2); } }, { repeat: [1, 6] });
  rillen.rotation = Math.PI / 2; rillen.center.set(0.5, 0.5);
  const band = new THREE.Mesh(new THREE.PlaneGeometry(laenge - 0.06, 0.42), new THREE.MeshStandardMaterial({ map: rillen, color: 0x9a9da3, roughness: 0.82 }));
  band.rotation.x = -Math.PI / 2; band.position.set(0, 0.892, 0); band.receiveShadow = true; g.add(band);
  for (const z of [-0.235, 0.235]) { const r = new THREE.Mesh(new RoundedBoxGeometry(laenge, 0.022, 0.05, 2, 0.006), M.metall(0xc4c8cd, { roughness: 0.4 })); r.position.set(0, 0.9, z); g.add(r); }
  // Warentrenner
  const prof = new THREE.Shape(); prof.moveTo(-0.02, 0); prof.lineTo(0.02, 0); prof.lineTo(0.005, 0.03); prof.lineTo(-0.005, 0.03); prof.closePath();
  const tg = new THREE.ExtrudeGeometry(prof, { depth: 0.34, bevelEnabled: true, bevelSize: 0.002, bevelThickness: 0.002, bevelSegments: 2 }); tg.translate(0, 0, -0.17);
  const trenner = new THREE.Mesh(tg, M.plastik(0x2f6fd0, { roughness: 0.45 })); trenner.position.set(-0.42, 0.893, 0.02); trenner.rotation.y = 0.12; g.add(trenner);
  // Kassen-Terminal hinten rechts
  const term = new THREE.Group(); term.position.set(0.52, 0.9, -0.24);
  const fuss = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.03, 0.16, 24), M.metall(0x50545a)); fuss.position.y = 0.08; term.add(fuss);
  const kopf = new THREE.Mesh(new RoundedBoxGeometry(0.26, 0.18, 0.03, 3, 0.008), M.plastik(0x1b1d21, { roughness: 0.5 })); kopf.position.set(0, 0.24, 0); kopf.rotation.x = -0.25; term.add(kopf);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.23, 0.15), M.leucht(0x1d3550, 0.5)); scr.position.set(0, 0.243, 0.0165); scr.rotation.x = -0.25; term.add(scr);
  g.add(term);
  // Scanner-Glas
  const scan = new THREE.Mesh(new RoundedBoxGeometry(0.2, 0.01, 0.2, 2, 0.004), new THREE.MeshPhysicalMaterial({ color: 0x1a1f24, roughness: 0.2, clearcoat: 1 })); scan.position.set(0.7, 0.885, 0.04); g.add(scan);
  sh(g); band.castShadow = false;
  g.userData = { band, setBand: (s) => { rillen.offset.set(0, s * 6); } };
  return g;
}

// ---------- Bankgebäude (neutral, Säulen, Giebel), Breite 0,32 m. Tür vorne bei z = +D/2, Boden y = 0.
export function bankgebaeude() {
  const g = new THREE.Group();
  const stein = canvasTex(512, 512, (c, W, H) => { const rnd = mulberry32(21); c.fillStyle = '#d9d4c8'; c.fillRect(0, 0, W, H); for (let i = 0; i < 9000; i++) { const v = 170 + rnd() * 70; c.fillStyle = `rgba(${v},${v - 4},${v - 12},0.35)`; c.fillRect(rnd() * W, rnd() * H, 2, 2); } c.strokeStyle = 'rgba(80,70,60,0.25)'; c.lineWidth = 2; for (let y = 0; y < H; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } }, { repeat: [2, 2] });
  const mat = new THREE.MeshStandardMaterial({ map: stein, color: 0xbdb7ab, roughness: 0.72 });
  const B = 0.32, D = 0.2;
  const sockel = new THREE.Mesh(new RoundedBoxGeometry(B + 0.03, 0.016, D + 0.04, 2, 0.003), mat); sockel.position.y = 0.008; g.add(sockel);
  const korpus = new THREE.Mesh(new THREE.BoxGeometry(B - 0.03, 0.15, D - 0.06), mat); korpus.position.set(0, 0.016 + 0.075, -0.03); g.add(korpus);
  const n = 6;
  for (let i = 0; i < n; i++) {
    const x = -B / 2 + 0.03 + (i * (B - 0.06)) / (n - 1);
    const sg = revolveX(fillet([[0, 0], [0, 0.011], [0.006, 0.011], [0.008, 0.0085], [0.142, 0.0075], [0.144, 0.0105], [0.15, 0.0105], [0.15, 0]], 0.001, 2), 32); sg.rotateZ(Math.PI / 2);
    const s = new THREE.Mesh(sg, mat); s.position.set(x, 0.016, D / 2 - 0.03); g.add(s);
  }
  const gebaelk = new THREE.Mesh(new THREE.BoxGeometry(B + 0.01, 0.022, D), mat); gebaelk.position.set(0, 0.177, 0); g.add(gebaelk);
  const gs = new THREE.Shape(); gs.moveTo(-B / 2 - 0.005, 0); gs.lineTo(B / 2 + 0.005, 0); gs.lineTo(0, 0.06); gs.closePath();
  const gg = new THREE.ExtrudeGeometry(gs, { depth: D, bevelEnabled: false }); gg.translate(0, 0, -D / 2);
  const giebel = new THREE.Mesh(gg, mat); giebel.position.y = 0.188; g.add(giebel);
  const tuer = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 0.1), new THREE.MeshStandardMaterial({ color: 0x0b0c0e, roughness: 0.9 })); tuer.position.set(0, 0.016 + 0.05, D / 2 - 0.0595); g.add(tuer);
  // Rampe vor der Tür (Münzen rollen hinein)
  const rampe = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.004, 0.06), mat); rampe.position.set(0, 0.014, D / 2 - 0.03); rampe.rotation.x = 0.0; g.add(rampe);
  sh(g);
  g.userData = { tuerZ: D / 2 - 0.06, tuerY: 0.016, B, D };
  return g;
}

// ---------- Banknote: Fantasie-Schein „MUSTER“ (14 × 7 cm), keine Nachbildung echter Banknoten
export function banknote() {
  const tex = canvasTex(1400, 700, (c, W, H) => {
    const gr = c.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#9fc3b4'); gr.addColorStop(1, '#6f9c8c'); c.fillStyle = gr; c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(255,255,255,0.22)'; c.lineWidth = 2;
    for (let k = 0; k < 40; k++) { c.beginPath(); for (let x = 0; x <= W; x += 10) { const y = H * 0.5 + Math.sin(x / 70 + k * 0.4) * (60 + k * 6) * 0.5; if (x === 0) c.moveTo(x, y); else c.lineTo(x, y); } c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,0.35)'; c.beginPath(); c.ellipse(W * 0.78, H * 0.5, 170, 210, 0, 0, 6.3); c.fill();
    c.strokeStyle = 'rgba(30,60,50,0.6)'; c.lineWidth = 10; c.strokeRect(24, 24, W - 48, H - 48);
    schrift(c, 'MUSTER', W * 0.36, H * 0.5, { size: 190, weight: 900, color: 'rgba(25,55,45,0.75)', maxW: W * 0.55 });
  });
  const m = new THREE.Mesh(new RoundedBoxGeometry(0.14, 0.0006, 0.07, 1, 0.0002), M.papier(0xffffff, { map: tex, roughness: 0.75 }));
  m.castShadow = true; m.receiveShadow = true; return m;
}

// ---------- Quittung (8 × 12 cm) mit Stempel-Abdruck (userData.abdruck: Deckkraft 0..1)
export function quittung() {
  const g = new THREE.Group();
  const p = aufdruck(0.08, 0.12, 800, (c, w, h) => {
    c.fillStyle = '#f6f3ea'; c.fillRect(0, 0, w, h);
    schrift(c, 'QUITTUNG', w / 2, h * 0.09, { size: 92, weight: 900, color: '#1c2230', maxW: w * 0.85 });
    c.fillStyle = 'rgba(28,34,48,0.35)';
    for (let i = 0; i < 9; i++) c.fillRect(w * 0.1, h * (0.22 + i * 0.065), w * (0.5 + ((i * 37) % 30) / 100), 10);
    c.strokeStyle = 'rgba(28,34,48,0.5)'; c.lineWidth = 4; c.beginPath(); c.moveTo(w * 0.1, h * 0.86); c.lineTo(w * 0.55, h * 0.86); c.stroke();
  }, { roughness: 0.9, side: THREE.DoubleSide });
  p.rotation.x = -Math.PI / 2; p.position.y = 0.0008; p.receiveShadow = true; g.add(p);
  const basis = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.0008, 0.12), M.papier(0xf2efe6)); basis.position.y = 0.0003; basis.receiveShadow = true; g.add(basis);
  const ab = aufdruck(0.05, 0.026, 600, (c, w, h) => {
    c.strokeStyle = '#c22a1e'; c.lineWidth = 16; c.strokeRect(10, 10, w - 20, h - 20);
    schrift(c, 'ERHALTEN', w / 2, h / 2 + 4, { size: 120, weight: 900, color: '#c22a1e', maxW: w * 0.82 });
  }, { roughness: 0.9 });
  ab.rotation.x = -Math.PI / 2; ab.rotation.z = 0.12; ab.position.set(0.006, 0.0014, 0.026); ab.material.opacity = 0; g.add(ab);
  g.userData = { abdruck: ab };
  return g;
}

// ---------- Handstempel (Holzgriff, Gummiplatte). Ursprung = Unterseite der Platte.
export function stempel() {
  const g = new THREE.Group();
  const platte = new THREE.Mesh(new RoundedBoxGeometry(0.056, 0.012, 0.032, 2, 0.002), M.lack(0x2b2f36, { roughness: 0.45 })); platte.position.y = 0.009; g.add(platte);
  const gummi = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.003, 0.028), M.gummi(0xa3241a)); gummi.position.y = 0.0015; g.add(gummi);
  const hg = revolveX(fillet([[0, 0], [0, 0.007], [0.03, 0.006], [0.05, 0.013, 0.006], [0.072, 0.012, 0.004], [0.075, 0]], 0.002, 4), 48); hg.rotateZ(Math.PI / 2);
  const griff = new THREE.Mesh(hg, new THREE.MeshStandardMaterial({ color: 0x8a5a36, roughness: 0.55 })); griff.position.y = 0.015; g.add(griff);
  sh(g); return g;
}

// ---------- Münzzählmaschine mit Trichter und LCD (setZahl(n))
export function zaehlmaschine() {
  const g = new THREE.Group();
  const kor = new THREE.Mesh(new RoundedBoxGeometry(0.16, 0.09, 0.13, 4, 0.012), M.plastik(0xe4e5e2, { roughness: 0.45 })); kor.position.y = 0.045; g.add(kor);
  const front = new THREE.Mesh(new RoundedBoxGeometry(0.15, 0.035, 0.01, 2, 0.004), M.plastik(0x26292e)); front.position.set(0, 0.05, 0.063); front.rotation.x = -0.15; g.add(front);
  const tr = revolveX(fillet([[0, 0.03], [0.004, 0.032], [0.035, 0.06], [0.037, 0.058], [0.006, 0.026], [0.0, 0.024]], 0.001, 2), 64); tr.rotateZ(Math.PI / 2);
  const trichter = new THREE.Mesh(tr, M.plastik(0x9aa0a8, { roughness: 0.45, side: THREE.DoubleSide })); trichter.position.set(0, 0.09, -0.01); g.add(trichter);
  const lcdC = document.createElement('canvas'); lcdC.width = 512; lcdC.height = 128; const lg = lcdC.getContext('2d');
  const lt = new THREE.CanvasTexture(lcdC); lt.colorSpace = THREE.SRGBColorSpace;
  const lcd = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.0175), new THREE.MeshStandardMaterial({ map: lt, emissive: 0xffffff, emissiveMap: lt, emissiveIntensity: 0.55, roughness: 0.4 }));
  lcd.position.set(-0.02, 0.0505, 0.0686); lcd.rotation.x = -0.15; g.add(lcd);
  const knopf = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.006, 24), M.plastik(0x2fc27b)); knopf.rotation.x = Math.PI / 2 - 0.15; knopf.position.set(0.045, 0.05, 0.069); g.add(knopf);
  let last = -1;
  const setZahl = (n) => {
    n = Math.max(0, Math.min(9999, Math.round(n))); if (n === last) return; last = n;
    lg.fillStyle = '#0e1a12'; lg.fillRect(0, 0, 512, 128);
    const s = String(n).padStart(4, ' ');
    for (let i = 0; i < 4; i++) { const ch = s[i]; const x = 40 + i * 112; if (ch === ' ') { for (let d = 8; d <= 8; d++) seg7(lg, x, 16, 80, 96, 8, 'rgba(0,0,0,0)', 'rgba(120,255,160,0.07)'); continue; } seg7(lg, x, 16, 80, 96, +ch, '#7dffa0', 'rgba(120,255,160,0.07)'); }
    lt.needsUpdate = true;
  };
  setZahl(0); sh(g);
  g.userData = { setZahl, trichterY: 0.15 };
  return g;
}

// ---------- Gesetzblatt (A4), Titel als Aufdruck (kopf, titel, nr, art, zeile wählbar; Standard = VO (EG) 974/98 Art. 11). Ursprung Mitte, liegt flach.
export function gesetzblatt({ kopf = 'AMTSBLATT', titel = 'VERORDNUNG', nr = '(EG) Nr. 974/98', art = 'Artikel 11', zeile = 'höchstens 50 Münzen' } = {}) {
  const p = aufdruck(0.21, 0.297, 1200, (c, w, h) => {
    c.fillStyle = '#f7f5ef'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#1f3d7a'; c.fillRect(w * 0.08, h * 0.05, w * 0.84, h * 0.012);
    schrift(c, kopf, w / 2, h * 0.1, { size: 64, weight: 700, color: '#1f3d7a', maxW: w * 0.8, track: 6 });
    schrift(c, titel, w / 2, h * 0.19, { size: 110, weight: 900, color: '#15181e', maxW: w * 0.84 });
    schrift(c, nr, w / 2, h * 0.245, { size: 70, weight: 700, color: '#15181e', maxW: w * 0.84 });
    c.fillStyle = 'rgba(21,24,30,0.32)';
    for (let i = 0; i < 6; i++) c.fillRect(w * 0.1, h * (0.31 + i * 0.03), w * (0.7 + ((i * 13) % 10) / 50), 9);
    c.fillStyle = 'rgba(255,211,61,0.75)'; c.fillRect(w * 0.08, h * 0.5, w * 0.84, h * 0.085);
    schrift(c, art, w * 0.1, h * 0.523, { size: 76, weight: 900, color: '#15181e', align: 'left' });
    schrift(c, zeile, w * 0.1, h * 0.565, { size: 56, weight: 700, color: '#15181e', align: 'left' });
    c.fillStyle = 'rgba(21,24,30,0.32)';
    for (let i = 0; i < 9; i++) c.fillRect(w * 0.1, h * (0.62 + i * 0.03), w * (0.68 + ((i * 17) % 12) / 50), 9);
  }, { roughness: 0.92, side: THREE.DoubleSide });
  p.rotation.x = -Math.PI / 2; p.receiveShadow = true; p.castShadow = true;
  const g = new THREE.Group(); g.add(p);
  const unter = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.0006, 0.297), M.papier(0xefece4)); unter.position.y = -0.0004; unter.receiveShadow = true; unter.castShadow = true; g.add(unter);
  return g;
}
