// Rendert ein Video Einstellung für Einstellung: EP=… PORT=… node segmente.mjs <reihenfolge, z. B. 0,3,6-9,alle>
// K=1.5 rechnet größer und verkleinert (ruhigere Kanten, etwa doppelte Zeit), nur wenn die Szene ?k= kennt.
// Mehrere Läufe nebeneinander teilen sich die Arbeit (Sperrdatei je Einstellung). Fertige Segmente werden übersprungen.
import puppeteer from 'puppeteer-core';
import http from 'http';
import fs from 'fs';
import path from 'path';
import { spawn } from 'child_process';
const root = path.resolve('.'), EP = process.env.EP, PORT = +(process.env.PORT || 8765);
const srv = http.createServer((q, r) => { fs.readFile(path.join(root, decodeURIComponent(q.url.split('?')[0])), (e, d) => { if (e) { r.writeHead(404); r.end(); return; } const x = path.extname(q.url.split('?')[0]); r.writeHead(200, { 'Content-Type': x === '.js' ? 'text/javascript' : x === '.html' ? 'text/html' : x === '.otf' ? 'font/otf' : 'application/octet-stream' }); r.end(d); }); }).listen(PORT);
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', protocolTimeout: 600000, args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--window-size=1080,1920'] });
const p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
await p.setViewport({ width: 1080, height: 1920 });
await p.goto(`http://localhost:${PORT}/index.html?ep=${EP}${process.env.K ? '&k=' + process.env.K : ''}`); await p.waitForFunction('window.ready', { timeout: 120000 }); await p.evaluate('window.ready');
const info = await p.evaluate(() => ({ shots: window.SHOTS, dur: window.DUR, speed: window.SPEED || 1.06 }));
const N = Math.round(info.dur * 30), starts = info.shots.map((s, i) => i ? Math.ceil(s[0] / info.speed * 30 - 1e-6) : 0), ende = i => i + 1 < starts.length ? Math.min(N, starts[i + 1]) : N;
fs.mkdirSync(`${EP}/segs`, { recursive: true });
let liste = []; for (const q of (process.argv[2] || 'alle').split(',')) { if (q === 'alle') starts.forEach((_, i) => liste.push(i)); else if (q.includes('-')) { const [a, z] = q.split('-').map(Number); for (let i = a; i <= z; i++) liste.push(i); } else liste.push(+q); }
liste = [...new Set(liste)];
for (const i of liste) {
  const nm = 's' + String(i).padStart(2, '0'), aus = `${EP}/segs/${nm}.mp4`, lock = `${EP}/segs/${nm}.lock`;
  if (fs.existsSync(aus)) continue; try { fs.mkdirSync(lock); } catch { continue; }
  const a = starts[i], z = ende(i), T0 = Date.now();
  if (z > a) {
    const tmp = `${EP}/segs/${nm}.part.mp4`, ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', '30', tmp]);
    for (let f = a; f < z; f++) { const d = await p.evaluate(t => window.renderFrame(t), f / 30); if (!ff.stdin.write(Buffer.from(d.split(',')[1], 'base64'))) await new Promise(r => ff.stdin.once('drain', r)); }
    ff.stdin.end(); const c = await new Promise(r => ff.on('close', r)); if (c === 0) fs.renameSync(tmp, aus);
    console.log(nm, 'Bilder', a, '-', z - 1, 'code', c, ((Date.now() - T0) / (z - a)).toFixed(0), 'ms/Bild');
  } else console.log(nm, 'leer');
  fs.rmdirSync(lock);
}
console.log('FERTIG'); await b.close(); srv.close();
