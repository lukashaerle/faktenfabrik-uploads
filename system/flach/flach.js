// STIL FLACH (Test seit 07.12.2026): flache, gezeichnete 2D-Welt als SVG – statt 3D. Kopfzeile, Untertitel, Blöcke, Stempel und
// Etiketten kommen unverändert aus stil3d/core/overlay.js (Text bleibt HTML und wird von tools/bilder.py geprüft).
// Grundsätze: dunkle Bühne (Graphit), Signalgelb, Warnstreifen; keine Umrisslinien, zwei Farbtöne pro Fläche; alles bewegt sich
// aus der Zeit t (reproduzierbar), nichts hüpft. Eine Kamera (Schwenk + Zoom) fährt über eine „Welt“-Gruppe.
import * as THREE from 'three';
import { clamp, lerp, mulberry32 } from '../stil3d/core/util.js';

export const NS = 'http://www.w3.org/2000/svg';
export const F = { graphit: '#14171f', tafel: '#1c212b', linie: '#2a303c', gelb: '#ffd33d', papier: '#f5f2e9', rot: '#ff4b33', gruen: '#2fc27b', tinte: '#111318', marke: '#1f5fb0' };

export function S(tag, attrs = {}, parent = null, text = null) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (text != null) e.textContent = text;
  if (parent) parent.appendChild(e);
  return e;
}
export const A = (el, attrs) => { for (const k in attrs) el.setAttribute(k, attrs[k]); return el; };
// Lage: verschieben, drehen (Grad), skalieren
export const T = (el, x, y, s = 1, r = 0) => el.setAttribute('transform', `translate(${x.toFixed(2)},${y.toFixed(2)})${r ? ` rotate(${r.toFixed(2)})` : ''}${s !== 1 ? ` scale(${s.toFixed(4)})` : ''}`);
// Deckkraft; 0 nimmt das Element ganz aus dem Bild
export const O = (el, o) => { o = clamp(o); if (o <= 0.002) { el.style.display = 'none'; } else { el.style.display = ''; el.setAttribute('opacity', o.toFixed(3)); } };

// Bühne: SVG unter die Text-Ebene legen, die 3D-Abdunklungen ausblenden. Liefert {svg, defs}.
export function buehne2d({ bg = F.graphit, punkte = true } = {}) {
  const root = document.getElementById('root'), ov = document.getElementById('ov');
  for (const id of ['shadeTop', 'shadeBot']) { const e = document.getElementById(id); if (e) e.style.display = 'none'; }
  const svg = S('svg', { id: 'fl', width: 1080, height: 1920, viewBox: '0 0 1080 1920' }); svg.style.cssText = 'position:absolute;left:0;top:0';
  root.insertBefore(svg, ov);
  const defs = S('defs', {}, svg);
  const grund = S('rect', { width: 1080, height: 1920, fill: bg }, svg);
  const pp = S('pattern', { id: 'fl-punkte', width: 54, height: 54, patternUnits: 'userSpaceOnUse' }, defs); S('circle', { cx: 27, cy: 27, r: 2.2, fill: '#ffffff', opacity: 0.055 }, pp);
  if (punkte) S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, svg);
  const wp = S('pattern', { id: 'fl-warn', width: 44, height: 44, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, defs);
  S('rect', { width: 22, height: 44, fill: F.gelb }, wp); S('rect', { x: 22, width: 22, height: 44, fill: '#15171c' }, wp);
  return { svg, defs, grund };
}

// Etiketten aus overlay.js (ov.tag) brauchen einen 3D-Anker und eine Kamera. Für 2D: Anker mit Bildschirm-Koordinaten.
export const KAM2D = { matrixWorldInverse: new THREE.Matrix4(), projectionMatrix: new THREE.Matrix4() };
export function anker2d(x = 0, y = 0) { const a = { x, y, getWorldPosition(v) { return v.set(a.x / 540 - 1, 1 - a.y / 960, 0); } }; return a; }

// Kamera über einer Welt-Gruppe: Schlüsselbilder {t, cx, cy, z, e}. (cx, cy) = Weltpunkt in der Bildmitte der Bühne (mx, my).
export function kamera2d(keys, { mx = 540, my = 935 } = {}) {
  const at = (t) => {
    if (t <= keys[0].t) return keys[0];
    for (let i = 1; i < keys.length; i++) if (t <= keys[i].t) {
      const a = keys[i - 1], b = keys[i], k = (b.e || ((x) => x * x * (3 - 2 * x)))((t - a.t) / Math.max(1e-6, b.t - a.t));
      return { cx: lerp(a.cx, b.cx, k), cy: lerp(a.cy, b.cy, k), z: Math.exp(lerp(Math.log(a.z), Math.log(b.z), k)) };
    }
    return keys[keys.length - 1];
  };
  const xf = (k) => ({ z: k.z, tx: mx - k.cx * k.z, ty: my - k.cy * k.z });
  return { at, xf, setze(g, k) { const f = xf(k); g.setAttribute('transform', `translate(${f.tx.toFixed(2)},${f.ty.toFixed(2)}) scale(${f.z.toFixed(5)})`); return f; },
    // Weltpunkt -> Bildschirm
    schirm(k, wx, wy) { const f = xf(k); return [wx * f.z + f.tx, wy * f.z + f.ty]; } };
}

// Auto von der Seite, fährt nach rechts. Ursprung = vordere Stoßstange auf Bodenhöhe. Länge 112, Höhe 50 (Welt-Einheiten).
// set({x, y, weg, nick, bremse, sichtbar}): weg = gefahrene Strecke (dreht die Räder), nick = Eintauchen beim Bremsen (Grad).
let AUTO_NR = 0;
export function auto(parent, { farbe = '#3b7be0', schatten = '#2a5cb0', glas = '#bfe6ff', licht = true } = {}) {
  const g = S('g', {}, parent);
  S('ellipse', { cx: -56, cy: 1.5, rx: 61, ry: 4.5, fill: '#000', opacity: 0.26 }, g);
  let beam = null;
  if (licht) { const id = 'fl-licht-' + (AUTO_NR++), lg = S('linearGradient', { id, x1: 0, y1: 0, x2: 1, y2: 0 }, S('defs', {}, g));
    S('stop', { offset: 0, 'stop-color': '#fff3c4', 'stop-opacity': 0.5 }, lg); S('stop', { offset: 1, 'stop-color': '#fff3c4', 'stop-opacity': 0 }, lg);
    beam = S('path', { d: 'M -3 -25 L 175 -54 L 175 3 L -3 -19 Z', fill: `url(#${id})` }, g); }
  const body = S('g', {}, g);
  S('path', { d: 'M -94 -28 L -82 -47 Q -80 -50 -76 -50 L -45 -50 Q -40 -50 -37 -46 L -21 -28 Z', fill: farbe }, body);
  S('rect', { x: -112, y: -31, width: 112, height: 23, rx: 9, fill: farbe }, body);
  S('rect', { x: -112, y: -17, width: 112, height: 9, rx: 4.5, fill: schatten }, body);
  S('path', { d: 'M -88 -30 L -79 -45 L -62 -45 L -62 -30 Z', fill: glas }, body);
  S('path', { d: 'M -58 -45 L -45 -45 Q -42.5 -45 -41 -43 L -30 -30 L -58 -30 Z', fill: glas }, body);
  S('path', { d: 'M -84 -30 L -77 -42 L -73 -42 L -80 -30 Z M -54 -30 L -47 -45 L -44 -45 L -51 -30 Z', fill: '#ffffff', opacity: 0.35 }, body);
  S('rect', { x: -8.5, y: -28, width: 8.5, height: 6.5, rx: 2.5, fill: '#fff3c4' }, body);
  const brGlow = S('circle', { cx: -110, cy: -24, r: 12, fill: '#ff3b2a', opacity: 0 }, body);
  const br = S('rect', { x: -112.5, y: -28, width: 6, height: 7.5, rx: 2.5, fill: '#b3261a' }, body);
  S('rect', { x: -60.6, y: -29, width: 1.2, height: 12, fill: schatten, opacity: 0.8 }, body);
  S('rect', { x: -53, y: -24.5, width: 7, height: 2, rx: 1, fill: schatten }, body);
  const rad = (cx) => { const w = S('g', { transform: `translate(${cx},-11)` }, g); S('circle', { r: 11, fill: '#15171c' }, w); S('circle', { r: 5.8, fill: '#c9d1d9' }, w);
    const sp = S('g', {}, w); S('rect', { x: -5.8, y: -0.9, width: 11.6, height: 1.8, fill: '#7d8791' }, sp); S('rect', { x: -0.9, y: -5.8, width: 1.8, height: 11.6, fill: '#7d8791' }, sp); S('circle', { r: 1.9, fill: '#15171c' }, w); return sp; };
  const w1 = rad(-88), w2 = rad(-24);
  return { g, body, beam,
    set({ x = 0, y = 0, weg = 0, nick = 0, bremse = 0, sichtbar = 1 }) {
      if (sichtbar <= 0) { g.style.display = 'none'; return; }
      g.style.display = ''; g.setAttribute('transform', `translate(${x.toFixed(2)},${y.toFixed(2)})`);
      body.setAttribute('transform', `rotate(${nick.toFixed(3)} -56 -8)`);
      const a = ((weg / 11) * 57.2958) % 360; w1.setAttribute('transform', `rotate(${a.toFixed(1)})`); w2.setAttribute('transform', `rotate(${a.toFixed(1)})`);
      brGlow.setAttribute('opacity', (0.6 * bremse).toFixed(3)); br.setAttribute('fill', bremse > 0.5 ? '#ff4b33' : '#b3261a');
      if (sichtbar < 1) g.setAttribute('opacity', sichtbar.toFixed(3)); else g.removeAttribute('opacity');
    } };
}
// Umriss eines Autos (gestrichelt) – „hier könnte es stehen“
export function geist(parent, farbe = '#ffffff') {
  const g = S('g', {}, parent);
  S('path', { d: 'M -112 -22 Q -112 -31 -103 -31 L -95 -31 L -82 -47 Q -80 -50 -76 -50 L -45 -50 Q -40 -50 -37 -46 L -23 -31 L -9 -31 Q 0 -31 0 -22 L 0 -17 Q 0 -8 -9 -8 L -103 -8 Q -112 -8 -112 -17 Z',
    fill: farbe, 'fill-opacity': 0.1, stroke: farbe, 'stroke-width': 1.6, 'stroke-dasharray': '5 4', 'stroke-linejoin': 'round' }, g);
  S('circle', { cx: -88, cy: -11, r: 10, fill: 'none', stroke: farbe, 'stroke-width': 1.6, 'stroke-dasharray': '4 3.5' }, g);
  S('circle', { cx: -24, cy: -11, r: 10, fill: 'none', stroke: farbe, 'stroke-width': 1.6, 'stroke-dasharray': '4 3.5' }, g);
  return g;
}

// Schneefall in einem Rechteck (Welt-Einheiten). update(t).
export function schnee(parent, { n = 60, x0 = 0, y0 = 0, w = 1000, h = 190, seed = 3, r = [0.7, 2.0], farbe = '#ffffff' } = {}) {
  const rnd = mulberry32(seed), g = S('g', {}, parent), P = [];
  for (let i = 0; i < n; i++) { const rr = lerp(r[0], r[1], rnd()); P.push({ c: S('circle', { r: rr.toFixed(2), fill: farbe, opacity: (0.35 + 0.55 * rnd()).toFixed(2) }, g), bx: rnd() * w, by: rnd() * h, v: 14 + 26 * rnd() + rr * 6, d: -8 - 14 * rnd(), ph: rnd() * 6.3 }); }
  return { g, update(t) { for (const p of P) { const x = (((p.bx + p.d * t + 6 * Math.sin(t * 0.9 + p.ph)) % w) + w) % w, y = (((p.by + p.v * t) % h) + h) % h; p.c.setAttribute('cx', (x0 + x).toFixed(1)); p.c.setAttribute('cy', (y0 + y).toFixed(1)); } } };
}

// Tannen-Reihe und Hügel als Silhouetten (Kulisse). Liefert eine Gruppe; zum Parallax-Verschieben translate setzen.
export function tannen(parent, { x0, x1, y, seed = 7, farbe = '#1c3a4a', kappe = '#dfe9f2', abstand = [34, 90], hoehe = [22, 44] } = {}) {
  const rnd = mulberry32(seed), g = S('g', {}, parent);
  for (let x = x0; x < x1; x += lerp(abstand[0], abstand[1], rnd())) { const h = lerp(hoehe[0], hoehe[1], rnd()), b = h * 0.34;
    S('path', { d: `M ${x - b} ${y} L ${x} ${y - h} L ${x + b} ${y} Z`, fill: farbe }, g);
    if (kappe) S('path', { d: `M ${x - b * 0.42} ${y - h * 0.58} L ${x} ${y - h} L ${x + b * 0.42} ${y - h * 0.58} L ${x + b * 0.2} ${y - h * 0.52} L ${x} ${y - h * 0.6} L ${x - b * 0.2} ${y - h * 0.52} Z`, fill: kappe }, g); }
  return g;
}
export function huegel(parent, { x0, x1, y, seed = 5, farbe = '#22304a', breite = [180, 340], hoehe = [16, 40] } = {}) {
  const rnd = mulberry32(seed), g = S('g', {}, parent);
  for (let x = x0; x < x1;) { const w = lerp(breite[0], breite[1], rnd()), h = lerp(hoehe[0], hoehe[1], rnd()); S('ellipse', { cx: x + w / 2, cy: y, rx: w / 2 + 20, ry: h, fill: farbe }, g); x += w * 0.8; }
  return g;
}

// Kleines Schild in Bildschirm-Koordinaten (Name der Spur usw.). Breite aus der Zeichenzahl geschätzt (Plex Mono).
export function schildchen(parent, text, { farbe = '#f5f2e9', bg = 'rgba(10,12,16,0.86)', punkt = null, groesse = 24 } = {}) {
  const g = S('g', {}, parent), w = text.length * groesse * 0.74 + (punkt ? 50 : 30), h = groesse + 20;
  S('rect', { width: w, height: h, rx: 9, fill: bg }, g);
  if (punkt) S('circle', { cx: 20, cy: h / 2, r: 7, fill: punkt }, g);
  S('text', { x: punkt ? 36 : 15, y: h / 2 + groesse * 0.35, 'font-family': 'FF Plex Mono', 'font-weight': 600, 'font-size': groesse, 'letter-spacing': 3, fill: farbe }, g, text);
  return { g, w, h };
}

// Berge als Silhouetten mit Schattenflanke und (optional) Schneekappe. y = Fußlinie.
export function berge(parent, { x0, x1, y, seed = 11, farben = ['#1c335c', '#25406f'], kappe = '#b9cfe8', breite = [260, 460], hoehe = [140, 260] } = {}) {
  const rnd = mulberry32(seed), g = S('g', {}, parent); let i = 0;
  for (let x = x0; x < x1;) { const w = lerp(breite[0], breite[1], rnd()), h = lerp(hoehe[0], hoehe[1], rnd()), sp = x + w / 2 + (rnd() - 0.5) * w * 0.2, l = x - 40, r = x + w + 40;
    S('path', { d: `M ${l.toFixed(1)} ${y} L ${sp.toFixed(1)} ${(y - h).toFixed(1)} L ${r.toFixed(1)} ${y} Z`, fill: farben[i++ % farben.length] }, g);
    S('path', { d: `M ${sp.toFixed(1)} ${(y - h).toFixed(1)} L ${r.toFixed(1)} ${y} L ${(sp + w * 0.1).toFixed(1)} ${y} Z`, fill: '#000', opacity: 0.13 }, g);
    if (kappe) { const k = 0.24 + 0.1 * rnd(), ly = y - h * (1 - k), a = sp - (sp - l) * k, b = sp + (r - sp) * k, m = (a + b) / 2;
      S('path', { d: `M ${sp.toFixed(1)} ${(y - h).toFixed(1)} L ${b.toFixed(1)} ${ly.toFixed(1)} L ${lerp(m, b, 0.45).toFixed(1)} ${(ly - h * 0.05).toFixed(1)} L ${m.toFixed(1)} ${(ly + h * 0.045).toFixed(1)} L ${lerp(a, m, 0.5).toFixed(1)} ${(ly - h * 0.04).toFixed(1)} L ${a.toFixed(1)} ${ly.toFixed(1)} Z`, fill: kappe }, g); }
    x += w * (0.55 + 0.3 * rnd()); }
  return g;
}

// Farbflut als Szenenwechsel: schräger Farbbalken fährt von links nach rechts über das Bild. k = 0..1 (bei 0,5 ist alles bedeckt).
export function flut(svg) {
  const g = S('g', {}, svg), a = S('polygon', {}, g), b = S('polygon', {}, g); g.style.display = 'none';
  return (k, farbe, akzent) => { if (k <= 0 || k >= 1) { g.style.display = 'none'; return; } g.style.display = '';
    const p = lerp(-2100, 1200, k), q = p + 1700;
    a.setAttribute('points', `${p},1920 ${p + 200},0 ${p + 1900},0 ${p + 1700},1920`); a.setAttribute('fill', farbe);
    b.setAttribute('points', `${q - 2},1920 ${q + 198},0 ${q + 290},0 ${q + 90},1920`); b.setAttribute('fill', akzent); };
}
