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
const p = await b.newPage(); const KQ = process.env.K ? '&k=' + process.env.K : '';
p.on('console', m => console.log('PAGE', m.text()));
p.on('pageerror', e => console.log('ERR', e.message));
await p.setViewport({ width: 1080, height: 1920 });
await p.goto(`http://localhost:${PORT}/index.html?ep=${EP}${KQ}`);
await p.waitForFunction('window.ready', { timeout: 60000 });
await p.evaluate('window.ready');


const sh = await p.evaluate('window.SHOTS'), SP = await p.evaluate('window.SPEED || 1.06'); const ks = (process.argv[3] || '0.55').split(',').map(Number), nur = process.argv[4] ? process.argv[4].split(',').map(Number) : null;
console.log('DUR', await p.evaluate('window.DUR')); fs.mkdirSync(`${EP}/stills`, { recursive: true });
for (let i = 0; i < sh.length; i++) { if (nur && !nur.includes(i)) continue; for (const k of ks) { const e = Math.min(sh[i][1], (await p.evaluate('window.DUR')) * SP), t = (sh[i][0] + k * (e - sh[i][0])) / SP; const d = await p.evaluate(t => window.renderFrame(t), t); fs.writeFileSync(`${EP}/stills/s${String(i).padStart(2, '0')}_${k}.jpg`, Buffer.from(d.split(',')[1], 'base64')); } console.log(i, (sh[i][0] / SP).toFixed(2), ((sh[i][1] - sh[i][0]) / SP).toFixed(2), 's'); }
await b.close();
srv.close();
