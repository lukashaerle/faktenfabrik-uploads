import puppeteer from 'puppeteer-core';
import http from 'http';
import fs from 'fs';
import path from 'path';
import { spawn } from 'child_process';

const root = path.resolve('.');
const EP = process.env.EP || 'ep';
const PORT = +(process.env.PORT || 8765);
const srv = http.createServer((req, res) => {
  const p = path.join(root, decodeURIComponent(req.url.split('?')[0]));
  fs.readFile(p, (e, d) => {
    if (e) { res.writeHead(404); res.end(); return; }
    const ext = path.extname(p);
    res.writeHead(200, { 'Content-Type': ext === '.js' ? 'text/javascript' : ext === '.html' ? 'text/html' : ext === '.otf' ? 'font/otf' : 'application/octet-stream' });
    res.end(d);
  });
}).listen(PORT);

const mode = process.argv[2];
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--window-size=1080,1920'] });
const p = await b.newPage();
p.on('console', m => console.log('PAGE', m.text()));
p.on('pageerror', e => console.log('ERR', e.message));
await p.setViewport({ width: 1080, height: 1920 });
await p.goto(`http://localhost:${PORT}/index.html?ep=${EP}`);
await p.waitForFunction('window.ready', { timeout: 60000 });
await p.evaluate('window.ready');

if (mode === 'stills') {
  const times = process.argv.slice(3).map(Number);
  fs.mkdirSync(`${EP}/stills`, { recursive: true });
  for (const t of times) {
    const t0 = Date.now();
    const d = await p.evaluate(t => window.renderFrame(t), t);
    fs.writeFileSync(`${EP}/stills/t${t.toFixed(2)}.jpg`, Buffer.from(d.split(',')[1], 'base64'));
    console.log('still', t, Date.now() - t0, 'ms');
  }
} else if (mode === 'seg') {
  // seg <name> <t0> <t1>
  const [name, a, z] = [process.argv[3], +process.argv[4], +process.argv[5]];
  const n = Math.round((z - a) * 30);
  const tmp = `${EP}/segs/${name}.part.mp4`;
  fs.mkdirSync(`${EP}/segs`, { recursive: true });
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', '30', tmp]);
  const t0 = Date.now();
  for (let i = 0; i < n; i++) {
    const t = a + i / 30;
    const d = await p.evaluate(t => window.renderFrame(t), t);
    const buf = Buffer.from(d.split(',')[1], 'base64');
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 60 === 0) console.log(name, i, '/', n, ((Date.now() - t0) / (i + 1)).toFixed(0), 'ms/frame');
  }
  ff.stdin.end();
  const code = await new Promise(r => ff.on('close', r));
  if (code === 0) fs.renameSync(tmp, `${EP}/segs/${name}.mp4`);
  console.log('done', name, code, ((Date.now() - t0) / 1000).toFixed(0), 's');
}
await b.close();
srv.close();
