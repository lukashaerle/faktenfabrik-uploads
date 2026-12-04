// Start einer Episode. build() baut einmal alles auf, frame(t) zeichnet ein Bild NUR aus der Zeit t.
// Keine Uhr, kein requestAnimationFrame, keine echte Zufallszahl: jedes Bild ist für sich reproduzierbar.
import { mulberry32, clamp } from './util.js';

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
    window.__ffReady = true;
  })();
  window.__hf.buildReady.ff3d = p; window.__ffBoot = p;
  p.catch((err) => { console.error('FF3D', err); window.__ffError = String((err && err.stack) || err); document.title = 'ERR ' + (err && err.message); });
}
