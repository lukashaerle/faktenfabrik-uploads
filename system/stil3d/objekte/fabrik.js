// DIE FAKTENFABRIK (Signatur seit 07.12.2026, Lukas: „wir müssen uns abheben“): Jede Folge spielt in unserer Fabrik.
// Fließband mit Warnstreifen, Fabrikhalle mit Hängelampen, Prüfmaschine, die am Ende MYTHOS / FAKT stempelt.
// Bandoberkante bei y = 0 (Objekte stehen darauf wie auf dem Tisch), Band läuft entlang x. Maßstab = Objekt-Bibliothek (0,1–0,3).
//
//   const F = fabrik({ pal: 'rot' }); look.prepare(F.scene, 0.3);
//   F.scene.add(obj); F.aufsBand(obj, t, t0, xZiel)     – Objekt fährt auf dem Band von links an seinen Platz (bremst weich)
//   F.update(t, { band: laufend 0..1 })                  – Bandtextur, Rollen, Lampen
//   F.stempel(t, t0, 'MYTHOS' | 'FAKT' | 'TEILS')        – Prüfmaschine fährt herunter, stempelt, fährt hoch (t0 = Aufschlag)
//   F.maschine.position.x = …                            – wo die Prüfmaschine steht (Standard x = 0.0)
//   F.setPal(a, b, k)                                    – Hallenfarbe je Kapitel (PALETTEN aus kit.js)
import * as THREE from 'three';
import { buehne, RoundedBoxGeometry, bokehLichter } from '../core/kit.js';
import { canvasTex, mulberry32 } from '../core/util.js';

const warnTex = (rep = [8, 1]) => canvasTex(256, 64, (c, W, H) => { c.fillStyle = '#ffc61a'; c.fillRect(0, 0, W, H); c.fillStyle = '#141414';
  for (let x = -H; x < W + H; x += 48) { c.beginPath(); c.moveTo(x, H); c.lineTo(x + 24, H); c.lineTo(x + 24 + H, 0); c.lineTo(x + H, 0); c.fill(); } }, { repeat: rep });

export function fabrik({ pal = 'rot', laenge = 3.2, breite = 0.34, maschineX = 0.0, lampen = true } = {}) {
  const B = buehne({ pal, boden: -0.32 });
  const S = B.scene;
  const stahl = new THREE.MeshStandardMaterial({ color: 0x8c949e, metalness: 0.85, roughness: 0.38 });
  const dunkel = new THREE.MeshStandardMaterial({ color: 0x23262b, metalness: 0.6, roughness: 0.5 });
  // Band: Gummi mit Querrillen, Textur läuft mit der Bandposition
  const gummi = canvasTex(256, 256, (c, W, H) => { c.fillStyle = '#1b1c1f'; c.fillRect(0, 0, W, H); const r = mulberry32(9);
    for (let i = 0; i < 3000; i++) { const v = 20 + r() * 25; c.fillStyle = `rgba(${v},${v},${v + 3},0.6)`; c.fillRect(r() * W, r() * H, 1.5, 1.5); }
    c.fillStyle = 'rgba(0,0,0,0.55)'; for (let x = 0; x < W; x += 32) c.fillRect(x, 0, 5, H); c.fillStyle = 'rgba(255,255,255,0.05)'; for (let x = 5; x < W; x += 32) c.fillRect(x, 0, 2, H); }, { repeat: [laenge / 0.12, 1] });
  const band = new THREE.Mesh(new THREE.BoxGeometry(laenge, 0.012, breite), new THREE.MeshStandardMaterial({ map: gummi, roughness: 0.75 }));
  band.position.set(0, -0.006, 0); band.receiveShadow = true; S.add(band);
  // Seitenwangen mit Warnstreifen
  const wt = warnTex([laenge / 0.05, 1]);
  const wange = new THREE.MeshStandardMaterial({ map: wt, roughness: 0.45, metalness: 0.15 });
  for (const z of [-1, 1]) { const w = new THREE.Mesh(new RoundedBoxGeometry(laenge, 0.05, 0.022, 2, 0.004), wange);
    w.position.set(0, -0.012, z * (breite / 2 + 0.011)); w.castShadow = true; w.receiveShadow = true; S.add(w);
    const kante = new THREE.Mesh(new THREE.BoxGeometry(laenge, 0.006, 0.026), stahl); kante.position.set(0, 0.016, z * (breite / 2 + 0.011)); S.add(kante); }
  // Beine + Querstreben
  for (let x = -laenge / 2 + 0.2; x < laenge / 2; x += 0.55) for (const z of [-1, 1]) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.3, 0.025), dunkel); b.position.set(x, -0.18, z * (breite / 2 + 0.005)); b.castShadow = true; S.add(b); }
  // Rollen sichtbar an der Vorderkante (drehen sich mit dem Band)
  const rollen = []; for (let x = -laenge / 2 + 0.05; x < laenge / 2; x += 0.07) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, breite + 0.01, 16), stahl); r.rotation.x = Math.PI / 2; r.position.set(x, -0.03, 0); S.add(r); rollen.push(r); }

  // Prüfmaschine: Portal über dem Band, Kolben mit Stempelkopf
  const maschine = new THREE.Group(); maschine.position.x = maschineX; S.add(maschine);
  const gelb = new THREE.MeshStandardMaterial({ color: 0xffc61a, roughness: 0.35, metalness: 0.2 });
  const saeule = new THREE.Mesh(new RoundedBoxGeometry(0.07, 0.66, 0.07, 2, 0.008), gelb); saeule.position.set(0, 0.0, -(breite / 2 + 0.08)); saeule.castShadow = true; maschine.add(saeule);
  const balken = new THREE.Mesh(new RoundedBoxGeometry(0.1, 0.075, breite / 2 + 0.12, 2, 0.01), new THREE.MeshStandardMaterial({ map: warnTex([1, 3]), roughness: 0.4 }));
  balken.position.set(0, 0.32, -(breite / 2 + 0.12) / 2 + 0.01); balken.castShadow = true; maschine.add(balken);
  const lampe = new THREE.Mesh(new THREE.SphereGeometry(0.012, 12, 8), new THREE.MeshBasicMaterial({ color: 0xff3b30, toneMapped: false })); lampe.position.set(0.055, 0.34, -0.1); maschine.add(lampe);
  const kolben = new THREE.Group(); maschine.add(kolben);
  const stange = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.2, 20), stahl); stange.position.y = 0.2; kolben.add(stange);
  const kopf = new THREE.Mesh(new RoundedBoxGeometry(0.16, 0.035, 0.12, 2, 0.006), dunkel); kopf.position.y = 0.09; kopf.castShadow = true; kolben.add(kopf);
  // Stempelplatten: jedes Wort möglich (MYTHOS rot, FAKT grün, sonst gelb oder eigene Farbe), werden bei Bedarf erzeugt
  const FARBEN = { MYTHOS: '#ff3b30', FAKT: '#20bf6b', TEILS: '#ffc61a', 'TEILWEISE': '#ffc61a', VERBOTEN: '#ff3b30', ERLAUBT: '#20bf6b', 'GEPRÜFT': '#20bf6b', TEUER: '#ff3b30' };
  const platten = {}, abdruck = {};
  const platte = (wort, farbe) => { if (platten[wort]) return; const f = farbe || FARBEN[wort] || '#ffc61a';
    const tx = canvasTex(512, 384, (c, W, H) => { c.fillStyle = f; c.fillRect(0, 0, W, H); c.strokeStyle = '#fff'; c.lineWidth = 14; c.strokeRect(18, 18, W - 36, H - 36);
      c.fillStyle = '#fff'; let fs = 130; c.font = `900 ${fs}px 'FF Inter Display', sans-serif`; while (c.measureText(wort).width > W - 70 && fs > 40) { fs -= 6; c.font = `900 ${fs}px 'FF Inter Display', sans-serif`; }
      c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(wort, W / 2, H / 2 + 6); });
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.11), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.5, emissive: new THREE.Color(f), emissiveIntensity: 0.25, emissiveMap: tx }));
    pl.rotation.x = Math.PI / 2; pl.position.y = 0.071; pl.visible = false; kolben.add(pl); platten[wort] = pl;
    const a = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.11), new THREE.MeshBasicMaterial({ map: tx, transparent: true, opacity: 0, toneMapped: false }));
    a.rotation.x = -Math.PI / 2; a.position.set(0, 0.0015, 0); a.visible = false; maschine.add(a); abdruck[wort] = a; };
  for (const w of ['MYTHOS', 'FAKT']) platte(w);

  // Fabrikhalle: Hängelampen + Säulen im Hintergrund (unscharf durch Schärfentiefe)
  const hl = []; if (lampen) { const rnd = mulberry32(31);
    for (let i = 0; i < 7; i++) { const x = -1.3 + i * 0.43 + (rnd() - 0.5) * 0.1, z = -0.45 - rnd() * 0.25, y = 0.42 + rnd() * 0.12;
      const schirm = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.04, 20, 1, true), new THREE.MeshStandardMaterial({ color: 0x2b2f36, metalness: 0.7, roughness: 0.4, side: THREE.DoubleSide })); schirm.position.set(x, y, z); S.add(schirm);
      const gl = new THREE.Mesh(new THREE.CircleGeometry(0.03, 20), new THREE.MeshBasicMaterial({ color: 0xffd9a0, toneMapped: false })); gl.rotation.x = Math.PI / 2; gl.position.set(x, y - 0.019, z); S.add(gl); hl.push(gl);
      const kabel = new THREE.Mesh(new THREE.CylinderGeometry(0.0015, 0.0015, 0.6), dunkel); kabel.position.set(x, y + 0.32, z); S.add(kabel); }
    for (let i = 0; i < 4; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.4, 0.06), dunkel); s.position.set(-1.2 + i * 0.8, 0.3, -0.58); S.add(s); } }
  const bok = bokehLichter(S, { n: 26, mitte: [0, 0.3, -0.62], breite: 2.2, hoehe: 0.5, tiefe: 0.1, farben: [0xffc77a, 0xffe2b0, 0xff8a5a], staerke: 2.0 });

  const f = {
    ...B, scene: S, band, maschine, kolben, bok,
    // Objekt fährt auf dem Band von weit links (x - 1.4) an xZiel, bremst ab t0 + dauer ab (Band läuft dann sichtbar mit)
    aufsBand(obj, t, t0, xZiel, { dauer = 0.9, weg = 1.4 } = {}) { const k = Math.min(1, Math.max(0, (t - t0) / dauer)), e = 1 - Math.pow(1 - k, 3);
      obj.position.x = xZiel - weg * (1 - e); obj.visible = t >= t0 - 0.001; return 1 - k; },
    // Objekt fährt vom Platz nach rechts weg (Übergang zum nächsten Kapitel)
    wegBand(obj, t, t0, xStart, { dauer = 0.7, weg = 1.4 } = {}) { const k = Math.min(1, Math.max(0, (t - t0) / dauer)), e = k * k * k;
      if (t >= t0) obj.position.x = xStart + weg * e; return k; },
    // band = Bandgeschwindigkeit 0..1 (aus aufsBand/wegBand); bandPos wird aus t integriert – hier vereinfacht: Position = Summe der Fahrten
    update(t, { weg = null } = {}) {
      const pos = weg ?? t * 0.06; gummi.offset.x = -pos / 0.12 * 1; wt.offset.x = 0;
      for (const r of rollen) r.rotation.set(Math.PI / 2, pos / 0.009, 0);
      bok.userData.update(t); lampe.material.color.setHex(Math.sin(t * 6) > 0 ? 0xff3b30 : 0x5a1410);
    },
    // Wort vorher anmelden, falls nicht MYTHOS/FAKT: F.platte('VERBOTEN') im build (Textur braucht geladene Schrift)
    platte,
    stempel(t, t0, wort = 'MYTHOS') {
      for (const [w, pl] of Object.entries(platten)) pl.visible = w === wort;
      // runter in 0,18 s (beschleunigt), 0,25 s halten, hoch in 0,5 s
      let d = 0; if (t >= t0 - 0.18 && t < t0) { const k = (t - (t0 - 0.18)) / 0.18; d = k * k; } else if (t >= t0 && t < t0 + 0.25) d = 1; else if (t >= t0 + 0.25 && t < t0 + 0.75) { const k = (t - t0 - 0.25) / 0.5; d = 1 - k * k * (3 - 2 * k); }
      kolben.position.y = -0.071 * d;
      for (const [w, a] of Object.entries(abdruck)) { a.visible = w === wort && t >= t0; a.material.opacity = w === wort && t >= t0 ? Math.min(1, (t - t0) / 0.05) * 0.9 : 0; }
    },
  };
  return f;
}
