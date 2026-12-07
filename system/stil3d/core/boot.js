// Start einer Episode. build() baut einmal alles auf, frame(t) zeichnet ein Bild NUR aus der Zeit t.
// Keine Uhr, kein requestAnimationFrame, keine echte Zufallszahl: jedes Bild ist für sich reproduzierbar.
import { mulberry32, clamp } from './util.js';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Blender-Brücke: Szene als GLB + pro Bild Lage aller Objekte und der Kamera (für system/stil3d/blender/)
function blenderBruecke(ctx) {
  const scene = () => ctx.look.renderPass.scene;
  const benennen = () => { let i = 0; scene().traverse((o) => { o.userData.__bn = o.userData.__bn || ('n' + String(i++).padStart(4, '0') + (o.name ? '_' + o.name.replace(/[^A-Za-z0-9]/g, '') : '')); o.name = o.userData.__bn; }); };
  window.__ffGLB = async () => { benennen(); const ex = new GLTFExporter();
    const lichter = []; scene().traverse((o) => { if (o.isLight) lichter.push(o); }); lichter.forEach((l) => (l.userData.__vis = l.visible, l.visible = false));
    // InstancedMesh -> eine normale Mesh mit allen Kopien (Blender zeigt sonst die Grundform in voller Größe)
    const inst = []; scene().traverse((o) => { if (o.isInstancedMesh) inst.push(o); });
    const ersatz = inst.map((o) => { const geos = []; const m = new THREE.Matrix4();
      for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, m); const g = o.geometry.clone(); for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k); g.applyMatrix4(m); geos.push(g.index ? g.toNonIndexed() : g); }
      const mesh = new THREE.Mesh(geos.length ? mergeGeometries(geos) : new THREE.BufferGeometry(), o.material); mesh.name = o.name; mesh.userData.__bn = o.userData.__bn;
      mesh.position.copy(o.position); mesh.quaternion.copy(o.quaternion); mesh.scale.copy(o.scale); mesh.visible = o.visible; const p = o.parent; p.add(mesh); p.remove(o); return [o, mesh, p]; });
    const buf = await ex.parseAsync(scene(), { binary: true, onlyVisible: false, maxTextureSize: 1024 });
    ersatz.forEach(([o, mesh, p]) => { p.remove(mesh); p.add(o); });
    lichter.forEach((l) => (l.visible = l.userData.__vis));
    let bin = ''; const u = new Uint8Array(buf); for (let i = 0; i < u.length; i += 0x8000) bin += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(bin); };
  window.__ffBake = (t) => { window.__ffRenderAt(t); const out = { t, objekte: {} }; const cam = ctx.look.camera; cam.updateMatrixWorld();
    out.kamera = { m: cam.matrixWorld.elements.slice(), fov: cam.fov, fokus: ctx.look.bokeh.uniforms.focus.value };
    scene().traverse((o) => { if (!o.userData.__bn || o.isLight) return; let v = true; for (let p = o; p; p = p.parent) if (!p.visible) { v = false; break; }
      const e = { m: o.matrixWorld.elements.map((x) => +x.toFixed(6)), v }; if (o.userData.pal) e.pal = o.userData.pal; out.objekte[o.userData.__bn] = e; });
    return out; };
}

export function boot({ DUR, build, frame }) {
  Math.random = mulberry32(20261204);            // three.js-uuids u. ä.; sichtbar darf nichts davon abhängen
  const dev = /[?&]dev/.test(location.search);
  let t0 = 0; const lap = (n) => { if (dev) { const t = performance.now(); console.log('LAP ' + n + ' ' + (t - t0).toFixed(0) + ' ms'); t0 = t; } };
  window.__hf = window.__hf || {}; window.__hf.buildReady = window.__hf.buildReady || {};
  const p = (async () => {
    if (dev) t0 = performance.now();
    await Promise.all(["900 96px 'FF Inter Display'", "700 40px 'FF Inter Display'", "500 40px 'FF Inter Display'", "600 30px 'FF Plex Mono'", "500 30px 'FF Plex Mono'"].map((f) => document.fonts.load(f)));
    lap('Schriften');
    const ctx = await build(lap);
    lap('Aufbau');
    let last = -1;
    const renderAt = (t) => { t = clamp(t, 0, DUR); if (t === last) return; last = t; frame(t, ctx); };
    window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
    renderAt(0); lap('erstes Bild');
    window.__ffRenderAt = renderAt; window.__ffDur = DUR; window.__ffSounds = ctx.sounds || [];
    blenderBruecke(ctx);
    window.__ffReady = true;
  })();
  window.__hf.buildReady.ff3d = p; window.__ffBoot = p;
  p.catch((err) => { console.error('FF3D', err); window.__ffError = String((err && err.stack) || err); document.title = 'ERR ' + (err && err.message); });
}
