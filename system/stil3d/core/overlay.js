// Alles, was über dem 3D-Bild liegt: Untertitel, Überschriften, Anzeigen, Etiketten mit Linie, Ring, Kreuz, Stempel.
// Text ist heilig: Er liegt immer im HTML (nie im 3D-Bild), damit tools/bilder.py ihn auf Lage und Überdeckung prüfen kann.
import * as THREE from 'three';
import { clamp, pr, eo3, back } from './util.js';
import { W, H } from './look.js';

export const SAFE = { x0: 112, x1: 900, top: 320, capTop: 1290, capBottom: 1430 };   // Text nur in x 112–900 (rechts die TikTok-Knöpfe)
const NS = 'http://www.w3.org/2000/svg';
const $ = (id) => document.getElementById(id);

export const ICON = {
  check: '<svg width="34" height="34" viewBox="0 0 34 34"><path d="M5 18 L14 27 L30 8" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  up: '<svg width="30" height="34" viewBox="0 0 30 34"><path d="M15 31 V6 M4 16 L15 4 L26 16" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  down: '<svg width="30" height="34" viewBox="0 0 30 34"><path d="M15 3 V28 M4 18 L15 30 L26 18" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  cross: '<svg width="30" height="30" viewBox="0 0 30 30"><path d="M5 5 L25 25 M25 5 L5 25" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/></svg>',
};

export class Overlay {
  constructor(data, { chip = '', folge = null } = {}) {
    this.data = data; this.v = new THREE.Vector3(); this.svg = $('lines');
    this.blocks = []; this.tags = []; this.rings = []; this.crosses = []; this.stamps = [];
    $('chip').textContent = chip.toUpperCase() + (folge ? ' ' + String(folge).padStart(2, '0') : '');
    this._captions();
  }

  project(o, camera) { o.getWorldPosition(this.v); this.v.project(camera); return { x: (this.v.x * 0.5 + 0.5) * W, y: (0.5 - this.v.y * 0.5) * H }; }

  // ---------- Untertitel: 1–2 Wörter, jedes Wort ploppt beim Sprechen rein, das gesprochene ist gelb
  _captions() {
    const D = this.data;
    this.groups = D.groups.map((g) => {
      const el = document.createElement('div'); el.className = 'cg';
      const spans = g.map((wi, i) => { const s = document.createElement('span'); s.className = 'w'; s.textContent = D.words[wi].t; el.appendChild(s); if (i < g.length - 1) el.appendChild(document.createTextNode(' ')); return s; });
      $('cap').appendChild(el);
      const r = document.createRange(); r.selectNodeContents(el); const w = r.getBoundingClientRect().width;
      if (w > 700) el.style.fontSize = ((96 * 700) / w).toFixed(2) + 'px';
      el.style.display = 'none';
      return { el, spans, ws: g.map((i) => D.words[i]) };
    });
  }
  _updCaptions(t) {
    const G = this.groups;
    for (let k = 0; k < G.length; k++) {
      const g = G[k], ws = g.ws, nx = G[k + 1];
      const t0 = ws[0].s - 0.06, t1 = nx && nx.ws[0].s - ws[ws.length - 1].e < 0.9 ? nx.ws[0].s - 0.06 : ws[ws.length - 1].e + 0.3;
      if (!(t >= t0 && t < t1)) { g.el.style.display = 'none'; continue; }
      g.el.style.display = 'block';
      let akt = -1; for (let i = 0; i < ws.length; i++) if (t >= ws[i].s - 0.03) akt = i;
      for (let i = 0; i < ws.length; i++) {
        const s = g.spans[i], ta = ws[i].s - 0.05;
        if (t < ta) { s.style.visibility = 'hidden'; continue; }
        const kk = clamp((t - ta) / 0.12);
        s.style.visibility = 'visible'; s.style.opacity = eo3(kk).toFixed(3); s.style.transform = `scale(${(0.7 + 0.3 * back(kk, 2.2)).toFixed(4)})`;
        s.style.color = i === akt ? '#FFD33D' : '#F5F2E9';
      }
    }
  }

  // ---------- Textblock (Überschrift, Anzeige, Zahl). html darf <span class="y">gelb</span> enthalten.
  // cls: 'hl' (groß, 2 Zeilen max.), 'hl s' (mittel), 'ro' (Anzeige mit Etikett/Wert/Zeile), eigene Klassen aus index.html.
  block({ html, cls = 'hl', top = 330, tIn = 0, tOut = 1e9, fade = 0.16, out = 0.18, blur = 8, scene = null, id = null }) {
    const el = document.createElement('div'); el.className = 'blk ' + cls; el.innerHTML = html; el.style.top = top + 'px'; if (id) el.id = id;
    $('blocks').appendChild(el);
    const b = { el, tIn, tOut, fade, out, blur, scene }; this.blocks.push(b); return b;
  }

  // ---------- Etikett mit Linie zu einem Punkt am Gegenstand (anchor = Object3D). off = Versatz des Etiketts in Pixeln.
  // cls: 'dark' (Name eines Teils), 'yel' (Kernaussage), 'red' (falsch / Gegenteil)
  tag({ html, cls = 'dark', anchor, off = [0, 120], tIn, tOut = 1e9, scene = null }) {
    const el = document.createElement('div'); el.className = 'tag ' + cls; el.innerHTML = html; $('tags').appendChild(el);
    const d = { el, cls, anchor, off, tIn, tOut, scene, w: el.offsetWidth, h: el.offsetHeight };
    const colr = cls === 'yel' ? '#ffd33d' : cls === 'red' ? '#ff4b33' : 'rgba(255,255,255,0.82)';
    d.ln = document.createElementNS(NS, 'line'); d.ln.setAttribute('stroke', colr); d.ln.setAttribute('stroke-width', '3'); d.ln.setAttribute('stroke-linecap', 'round');
    d.dot = document.createElementNS(NS, 'circle'); d.dot.setAttribute('r', '7'); d.dot.setAttribute('fill', colr);
    this.svg.append(d.ln, d.dot); el.style.opacity = '0'; el.style.visibility = 'hidden';
    this.tags.push(d); return d;
  }

  ring({ anchor, tIn, tOut, r0 = 92, r1 = 68, color = '#ffd33d', scene = null }) {
    const c = document.createElementNS(NS, 'circle'); c.setAttribute('fill', 'none'); c.setAttribute('stroke', color); c.setAttribute('stroke-width', '7'); c.setAttribute('opacity', '0');
    this.svg.append(c); const r = { c, anchor, tIn, tOut, r0, r1, scene }; this.rings.push(r); return r;
  }

  cross({ anchor, tIn, tOut, size = 118, scene = null }) {
    const l1 = document.createElementNS(NS, 'line'), l2 = document.createElementNS(NS, 'line');
    for (const l of [l1, l2]) { l.setAttribute('stroke', '#ff4b33'); l.setAttribute('stroke-width', '24'); l.setAttribute('stroke-linecap', 'round'); l.setAttribute('opacity', '0'); this.svg.append(l); }
    const x = { l1, l2, anchor, tIn, tOut, size, scene }; this.crosses.push(x); return x;
  }

  // Stempel (Urteil): text z. B. 'MYTHOS' (rot) oder 'FAKT' (grün) oder 'HALB WAHR' (gelb). Knallt bei tIn rein.
  stamp({ text, kind = 'rot', top = 520, tIn, tOut = 1e9, rot = -8, scene = null }) {
    const el = document.createElement('div'); el.className = 'stamp ' + kind; el.textContent = text; el.style.top = top + 'px'; $('blocks').appendChild(el);
    const s = { el, tIn, tOut, rot, scene }; el.style.opacity = '0'; el.style.visibility = 'hidden'; this.stamps.push(s); return s;
  }

  update(t, scene, camera) {
    this._updCaptions(t);
    const live = (o) => (o.scene == null || o.scene === scene) && t >= o.tIn && t < o.tOut + 0.25;
    for (const b of this.blocks) {
      if (!live(b)) { b.el.style.visibility = 'hidden'; b.el.style.opacity = '0'; continue; }
      const a = eo3(pr(t, b.tIn, b.fade)) * (1 - pr(t, b.tOut, b.out));
      b.el.style.visibility = a > 0 ? 'visible' : 'hidden'; b.el.style.opacity = a.toFixed(3);
      b.el.style.filter = b.blur ? `blur(${(b.blur * (1 - eo3(pr(t, b.tIn, b.fade)))).toFixed(2)}px)` : 'none';
    }
    for (const d of this.tags) {
      if (!live(d)) { d.el.style.opacity = '0'; d.el.style.visibility = 'hidden'; d.ln.setAttribute('opacity', '0'); d.dot.setAttribute('opacity', '0'); continue; }
      const a = eo3(pr(t, d.tIn, 0.2)) * (1 - pr(t, d.tOut, 0.15));
      const p = this.project(d.anchor, camera);
      const cx = clamp(p.x + d.off[0], SAFE.x0 + d.w / 2, SAFE.x1 - d.w / 2), cy = p.y + d.off[1];
      const sc = 0.88 + 0.12 * back(pr(t, d.tIn, 0.24), 1.8);
      d.el.style.visibility = 'visible'; d.el.style.opacity = a.toFixed(3);
      d.el.style.transform = `translate(${(cx - d.w / 2).toFixed(1)}px, ${(cy - d.h / 2).toFixed(1)}px) scale(${sc.toFixed(4)})`;
      const dx = p.x - cx, dy = p.y - cy;
      const kk = Math.min(dx !== 0 ? (d.w / 2 + 5) / Math.abs(dx) : 9, dy !== 0 ? (d.h / 2 + 5) / Math.abs(dy) : 9, 1);
      const ex = cx + dx * kk, ey = cy + dy * kk, g = eo3(pr(t, d.tIn + 0.05, 0.22));
      line(d.ln, ex, ey, ex + (p.x - ex) * g, ey + (p.y - ey) * g, a);
      d.dot.setAttribute('cx', p.x.toFixed(1)); d.dot.setAttribute('cy', p.y.toFixed(1)); d.dot.setAttribute('opacity', (a * pr(t, d.tIn + 0.2, 0.1)).toFixed(3));
    }
    for (const r of this.rings) {
      const k = live(r) ? eo3(pr(t, r.tIn, 0.22)) * (1 - pr(t, r.tOut, 0.16)) : 0;
      if (k > 0) { const p = this.project(r.anchor, camera); r.c.setAttribute('cx', p.x.toFixed(1)); r.c.setAttribute('cy', p.y.toFixed(1)); r.c.setAttribute('r', (r.r0 + (r.r1 - r.r0) * eo3(pr(t, r.tIn, 0.3))).toFixed(1)); }
      r.c.setAttribute('opacity', k.toFixed(3));
    }
    for (const x of this.crosses) {
      const o = live(x) ? 1 - pr(t, x.tOut, 0.14) : 0;
      if (o > 0) {
        const p = this.project(x.anchor, camera), s = x.size, k1 = eo3(pr(t, x.tIn, 0.15)), k2 = eo3(pr(t, x.tIn + 0.12, 0.15));
        line(x.l1, p.x - s, p.y - s, p.x - s + 2 * s * k1, p.y - s + 2 * s * k1, k1 > 0 ? o : 0);
        line(x.l2, p.x + s, p.y - s, p.x + s - 2 * s * k2, p.y - s + 2 * s * k2, k2 > 0 ? o : 0);
      } else { x.l1.setAttribute('opacity', '0'); x.l2.setAttribute('opacity', '0'); }
    }
    for (const s of this.stamps) {
      if (!live(s)) { s.el.style.visibility = 'hidden'; s.el.style.opacity = '0'; continue; }
      const k = pr(t, s.tIn, 0.18), a = (k > 0 ? 1 : 0) * (1 - pr(t, s.tOut, 0.15));
      s.el.style.visibility = a > 0 ? 'visible' : 'hidden'; s.el.style.opacity = a.toFixed(3);
      s.el.style.transform = `translateX(-50%) rotate(${s.rot}deg) scale(${(1.9 - 0.9 * eo3(k)).toFixed(4)})`;
    }
  }
}

function line(l, x1, y1, x2, y2, o) { l.setAttribute('x1', x1.toFixed(1)); l.setAttribute('y1', y1.toFixed(1)); l.setAttribute('x2', x2.toFixed(1)); l.setAttribute('y2', y2.toFixed(1)); l.setAttribute('opacity', o.toFixed(3)); }
