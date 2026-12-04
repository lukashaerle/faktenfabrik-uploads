import * as THREE from 'three';

// ---- deterministic randomness (no Math.random at render time)
export function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---- easing
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, k) => a + (b - a) * k;
export const pr = (t, t0, d) => clamp((t - t0) / d);
export const sstep = (a, b, x) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
export const eo3 = (k) => 1 - Math.pow(1 - k, 3);
export const eo5 = (k) => 1 - Math.pow(1 - k, 5);
export const ei3 = (k) => k * k * k;
export const eio = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
export const eio2 = (k) => (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
export const back = (k, s = 1.7) => 1 + (s + 1) * Math.pow(k - 1, 3) + s * Math.pow(k - 1, 2);

// ---- 2D profile helpers: points are [x, r]
export function fillet(pts, rad = 0.001, steps = 5) {
  const out = [[pts[0][0], pts[0][1]]];
  for (let i = 1; i < pts.length - 1; i++) {
    const p0 = pts[i - 1], p1 = pts[i], p2 = pts[i + 1];
    const r = p1[2] !== undefined ? p1[2] : rad;
    const v1 = [p0[0] - p1[0], p0[1] - p1[1]], v2 = [p2[0] - p1[0], p2[1] - p1[1]];
    const l1 = Math.hypot(v1[0], v1[1]), l2 = Math.hypot(v2[0], v2[1]);
    if (l1 < 1e-9 || l2 < 1e-9) { out.push([p1[0], p1[1]]); continue; }
    const u1 = [v1[0] / l1, v1[1] / l1], u2 = [v2[0] / l2, v2[1] / l2];
    const ang = Math.acos(clamp(u1[0] * u2[0] + u1[1] * u2[1], -1, 1));
    if (r <= 0 || ang > Math.PI - 1e-3 || ang < 1e-3) { out.push([p1[0], p1[1]]); continue; }
    let d = r / Math.tan(ang / 2); d = Math.min(d, l1 * 0.49, l2 * 0.49);
    const a = [p1[0] + u1[0] * d, p1[1] + u1[1] * d], b = [p1[0] + u2[0] * d, p1[1] + u2[1] * d];
    for (let s = 0; s <= steps; s++) {
      const k = s / steps;
      out.push([(1 - k) * (1 - k) * a[0] + 2 * k * (1 - k) * p1[0] + k * k * b[0], (1 - k) * (1 - k) * a[1] + 2 * k * (1 - k) * p1[1] + k * k * b[1]]);
    }
  }
  const l = pts[pts.length - 1]; out.push([l[0], l[1]]);
  return out;
}

export function densify(pts, maxLen) {
  const out = [pts[0]];
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i];
    const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / maxLen));
    for (let s = 1; s <= n; s++) out.push([lerp(a[0], b[0], s / n), lerp(a[1], b[1], s / n)]);
  }
  return out;
}

// Surface of revolution about the X axis. profile runs "up, along +x, down" so normals point outward.
export function revolveX(profile, segs = 96, opt = {}) {
  const { mod = null, col = null, uvx = null, th0 = 0, th1 = Math.PI * 2 } = opt;
  const n = profile.length, m = segs + 1;
  const pos = new Float32Array(n * m * 3), uv = new Float32Array(n * m * 2);
  const colors = col ? new Float32Array(n * m * 3) : null;
  let p = 0, q = 0, c = 0;
  for (let i = 0; i < n; i++) {
    const x = profile[i][0], r = profile[i][1];
    for (let j = 0; j < m; j++) {
      const th = th0 + (j / segs) * (th1 - th0);
      const rr = Math.max(0, r + (mod && r > 1e-6 ? mod(x, th, r) : 0));
      pos[p++] = x; pos[p++] = rr * Math.cos(th); pos[p++] = rr * Math.sin(th);
      uv[q++] = j / segs; uv[q++] = uvx ? (x - uvx[0]) / (uvx[1] - uvx[0]) : i / (n - 1);
      if (colors) { const k = col(x, th, r); colors[c++] = k; colors[c++] = k; colors[c++] = k; }
    }
  }
  const idx = [];
  for (let i = 0; i < n - 1; i++) for (let j = 0; j < segs; j++) { const a = i * m + j, b = a + 1, cc = a + m, d = cc + 1; idx.push(a, b, cc, b, d, cc); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  if (colors) g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  if (Math.abs(th1 - th0 - Math.PI * 2) < 1e-6) {       // close the seam
    const nrm = g.attributes.normal;
    for (let i = 0; i < n; i++) {
      const a = i * m, b = a + segs;
      const x = nrm.getX(a) + nrm.getX(b), y = nrm.getY(a) + nrm.getY(b), z = nrm.getZ(a) + nrm.getZ(b);
      const l = Math.hypot(x, y, z) || 1;
      nrm.setXYZ(a, x / l, y / l, z / l); nrm.setXYZ(b, x / l, y / l, z / l);
    }
  }
  return g;
}

export function canvasTex(w, h, draw, opt = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  if (opt.srgb !== false) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (opt.repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(opt.repeat[0], opt.repeat[1]); }
  return t;
}

// hexagonal nut along +Z (extrude), centered on the axis, from z=0 to z=h
export function hexNut(rAcross, h, bevel = 0.0007) {
  const s = new THREE.Shape();
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 + Math.PI / 6; const x = rAcross * Math.cos(a), y = rAcross * Math.sin(a); if (i === 0) s.moveTo(x, y); else s.lineTo(x, y); }
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: h - 2 * bevel, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, curveSegments: 1 });
  g.translate(0, 0, bevel);
  return g;
}
