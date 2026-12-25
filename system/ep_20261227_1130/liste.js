// AUFDECK-LISTE (14-Tage-Test T14) – die Mechanik. NICHT anpassen: Inhalt steht in daten.js, das Bild oben und unten in kulisse.js.
// starte(DATA, D, KULISSE) = gesprochene Liste · starte(DATA, D, KULISSE, { karte: true }) = stumme Karte (alles aufgedeckt).
// Satz 1 = AUFTAKT (seit 25.12.2026, README Abschnitt 0): eine Szene über das ganze Bild aus KULISSE.auftakt, Titel aus D.auftakt.
// Mit Satz 2 wischt sie nach oben weg, Titel und 6–8 Zeilen ploppen nacheinander auf (links der Fall, rechts die Folge verdeckt). Die Stimme geht
// Zeile für Zeile durch, die Folge springt auf das gesprochene Wort auf. Unten die Quelle, darunter die Untertitel im Hausstil.
import { boot } from '../stil3d/core/boot.js';
import { Overlay } from '../stil3d/core/overlay.js';
import { zeiten } from '../stil3d/core/zeit.js';
import { lerp, pr, eo3, back } from '../stil3d/core/util.js';
import { S, buehne2d, KAM2D } from '../flach/flach.js';
import { puls, zeig, verlauf } from '../flach/objekte.js';

const FARBE = { geld: '#ffd33d', rot: '#ff5a40', gruen: '#3fd68a', weiss: '#f5f2e9' };
const Y0 = 508, PLATZ = 736, ZX = 96, ZW = 820;        // Liste: x 96–916 (unter y 900 bleibt rechts Platz für die Plattform-Knöpfe)
const MX = ZX + ZW / 2;                                // 506 = Mittelachse der Karte

const css = (ZH, O) => `
.zl { position: absolute; left: ${ZX}px; width: ${ZW}px; height: ${ZH}px; border-radius: 20px; background: rgba(255,255,255,0.075); transform-origin: 50% 50%; }
.zl .rand { position: absolute; left: 0; top: 0; width: 100%; height: 100%; border-radius: 20px; box-shadow: inset 0 0 0 3px #ffd33d, 0 10px 34px rgba(0,0,0,0.45); }
.zl .blk { left: auto; width: auto; text-align: left; visibility: inherit; }
.zl .nr { left: 16px; top: ${16 + O}px; width: 52px; height: 52px; border-radius: 26px; background: #ffd33d; color: #111318; font: 900 32px/52px "FF Inter Display"; text-align: center; }
.zl .lb { left: 86px; top: ${22 + O}px; font: 700 36px/40px "FF Inter Display"; color: #f5f2e9; }
.zl .lb.geh { color: #ffd33d; }
.zl .sb { left: 87px; top: ${50 + O}px; font: 600 24px/28px "FF Plex Mono"; letter-spacing: 1.5px; color: rgba(245,242,233,0.74); }
.zl .wt { left: auto; right: 22px; top: ${18 + O}px; font: 900 38px/48px "FF Inter Display"; color: #f5f2e9; text-align: right; font-variant-numeric: tabular-nums; transform-origin: 100% 50%; text-shadow: 0 4px 18px rgba(0,0,0,0.5); }
.zl .wt.zahl { font-size: 46px; }
.zl .fz { left: auto; right: 22px; top: ${15 + O}px; width: 66px; height: 54px; border-radius: 14px; box-shadow: inset 0 0 0 3px rgba(255,211,61,0.75); color: #ffd33d; font: 600 34px/54px "FF Plex Mono"; text-align: center; transform-origin: 50% 50%; }
.qu { font: 600 22px/26px "FF Plex Mono"; letter-spacing: 2px; color: rgba(245,242,233,0.62); }
.merk { font: 600 28px/34px "FF Plex Mono"; letter-spacing: 3px; color: #111318; }
.merk span { display: inline-block; background: #ffd33d; border-radius: 10px; padding: 9px 18px 9px 20px; box-shadow: 0 6px 22px rgba(0,0,0,0.45); }
`;

export function starte(DATA, D, KULISSE, { karte = false } = {}) {
  const Z = karte ? null : zeiten(DATA), DUR = DATA.dur, ZEILEN = D.zeilen, N = ZEILEN.length;
  if (N < 6 || N > 8) throw new Error('Die Liste braucht 6 bis 8 Zeilen, hier sind es ' + N);
  const DY = Math.min(104, PLATZ / N), ZH = DY - 8, O = (ZH - 84) / 2;
  // ---------- Zeitplan: alles liegt auf gesprochenen Wörtern
  const tA = [], tW = [], tS = [], tL = [];
  let tH2 = 0, tZaehl = 0, tKern = 0, tQ = 1e9, tFrage = 1e9, tBitte = 1e9, tLe = 1e9;
  if (!karte) {
    const { wt, absatz } = Z, A1 = D.ersterAbsatz || 3;
    const such = (w, ab, wo) => { try { return Array.isArray(w) ? wt(w[0], w[1] || 0, { ab }) : wt(w, 0, { ab }); } catch (e) { throw new Error(wo + ': ' + e.message); } };
    ZEILEN.forEach((z, i) => { const ab = absatz(A1 + i), wo = 'daten.js, Zeile ' + (i + 1); tA.push(ab - 0.05); tW.push(such(z.wort, ab, wo)); tS.push((z.zusatz || []).map(([, w]) => (w ? such(w, ab, wo) : tW[i] + 0.25))); tL.push(z.geheim ? such(z.geheim[1], ab, wo) : -9); });
    tH2 = A1 > 2 ? absatz(2) - 0.04 : tA[0]; tZaehl = such(D.einstieg.zaehlwort, 0, 'einstieg'); tKern = such(D.einstieg.kernwort, 0, 'einstieg');
    tFrage = absatz(D.frageAbsatz) - 0.05; tQ = D.quelleAbsatz ? absatz(D.quelleAbsatz) - 0.05 : tFrage; tBitte = D.bitteWort ? such(D.bitteWort, tFrage, 'bitteWort') : tFrage + 1.5;
    if (D.leuchte) tLe = such(D.leuchte.wort, absatz(D.leuchte.absatz), 'leuchte');
  } else {
    const st = 6.9 / N; for (let i = 0; i < N; i++) { tA.push(0.7 + i * st); tW.push(-9); tS.push((ZEILEN[i].zusatz || []).map(() => -9)); tL.push(-9); }
  }
  const AUF = !karte && !!KULISSE.auftakt, tAuf = AUF ? tH2 : -9;                          // Ende des Auftakts = Beginn von Satz 2
  if (!karte && !AUF) console.log('AUFTAKT FEHLT: KULISSE.auftakt = { bau, bild, toene } und D.auftakt anlegen (README, Abschnitt 0)');
  if (AUF && !D.auftakt) throw new Error('daten.js: auftakt: [Zeile 1, Zeile 2] fehlt (Titel über der Auftakt-Szene)');
  if (AUF && tAuf < 1.6) throw new Error('Der Auftakt ist nur ' + tAuf.toFixed(1) + ' s lang: Satz 1 und Satz 2 müssen eigene Absätze sein (ersterAbsatz: 3)');
  const tEnde = (i) => (i < N - 1 ? tA[i + 1] : karte ? tA[N - 1] + 0.86 : tQ);
  const aktiv = (t) => { let a = -1; for (let i = 0; i < N; i++) if (t >= tA[i] && t < tEnde(i)) a = i; return a; };
  const rotZ = (i) => ZEILEN[i].art === 'rot';
  const ctx = { DUR, N, karte, tA, tW, tEnde, aktiv, tAuf, tH2, tZaehl, tKern, tQ, tFrage, tBitte, extra: [], art: (i) => ZEILEN[i].art };

  // ---------- Töne
  const SOUNDS = [], ton = (t, art, g = 0.6) => SOUNDS.push([+Math.max(0, t).toFixed(3), art, g]);
  if (!karte) {
    if (!AUF) ton(0.05, 'pop', 0.45); for (let i = 0; i < N; i++) ton(tZaehl + 0.07 * i, 'tick', 0.28); if (!AUF) ton(tKern, 'ding', 0.45);
    if (tH2 < tA[0]) { ton(tH2 - 0.1, 'whoosh', 0.5); ton(tH2 + 0.3, 'pop', 0.5); }
    for (let i = 0; i < N; i++) { ton(tA[i] - 0.05, 'swipe', 0.42);
      if (rotZ(i)) { ton(tW[i] - 0.08, 'whoosh', 0.45); ton(tW[i] + 0.04, 'thud', 0.85); ton(tW[i] + 0.22, 'hit', 0.5); } else { ton(tW[i] + 0.02, 'pop', 0.6); ton(tW[i] + 0.16, 'ding', 0.55); }
      tS[i].forEach((ts) => { if (Math.abs(ts - tW[i]) > 0.3) ton(ts + 0.02, 'tick', 0.32); }); if (tL[i] > 0) ton(tL[i], 'pop', 0.5); }
    if (tLe < 1e8) { ton(tLe, 'swipe', 0.4); ton(tLe + 0.25, 'ding', 0.4); }
    if (tQ < tFrage) { ton(tQ, 'swipe', 0.4); ton(tQ + 0.5, 'ding', 0.4); }
    ton(tFrage - 0.08, 'whoosh', 0.55); ton(tFrage + 0.15, 'pop', 0.55); ton(tBitte, 'pop', 0.45);
    if (AUF && KULISSE.auftakt.toene) for (const [a, b, g] of KULISSE.auftakt.toene(ctx)) ton(a, b, g);
    const sch = [...(AUF && KULISSE.auftakt.schnitte ? KULISSE.auftakt.schnitte(ctx) : []), tZaehl, tKern, tH2, tH2 + 1.4, tQ, tFrage, tBitte, tBitte + 1.2, tLe];
    for (let i = 0; i < N; i++) sch.push(tA[i], tW[i], ...tS[i], tL[i], tW[i] - 1.0, tEnde(i) - 0.7, (tA[i] + tW[i]) / 2);   // lange Zeilen: die Kulisse liefert die Bewegung dazwischen
    let sl = [0, ...sch.filter((x) => x > 0.2 && x < DUR), DUR].sort((a, b) => a - b);
    for (let k = 1; k < sl.length; k++) if (sl[k] - sl[k - 1] > 2.9) { const m = (sl[k] + sl[k - 1]) / 2; ctx.extra.push(m); ton(m, 'pop', 0.3); }   // lange Strecke: Wert und Kulisse (ctx.extra) melden sich noch einmal
    window.__ffSchnitte = sl.concat(ctx.extra).filter((x) => x > 0.2 && x < DUR).sort((a, b) => a - b);
  } else window.__ffSchnitte = tA.concat([0.3, tA[N - 1] + 0.86]);

  async function build() {
    const { svg, defs } = buehne2d({ bg: (D.farben || ['#050814'])[0] }), c = {}, f = D.farben || ['#050814', '#0b1430', '#172a55', '#22386a'];
    S('rect', { width: 1080, height: 1920, fill: verlauf(defs, 'li-himmel', [[0, f[0]], [0.5, f[1]], [0.82, f[2]], [1, f[3]]]) }, svg);
    S('rect', { width: 1080, height: 1920, fill: 'url(#fl-punkte)' }, svg);
    c.k = KULISSE.bau({ svg, defs, ctx }); c.sounds = SOUNDS.concat(karte ? [] : (KULISSE.toene ? KULISSE.toene(ctx) : []));
    if (AUF) { c.aufG = S('g', {}, svg); c.auf = KULISSE.auftakt.bau({ svg: c.aufG, defs, ctx }); }
    c.blitz = S('rect', { width: 1080, height: 1920, fill: '#fff8e0', opacity: 0 }, svg); c.rot = S('rect', { width: 1080, height: 1920, fill: '#ff3b2a', opacity: 0 }, svg);

    const sty = document.createElement('style'); sty.textContent = css(ZH, O); document.head.appendChild(sty);
    const ov = (c.ov = new Overlay(DATA, { chip: D.chip || 'Kleingedruckt' }));
    const mitte = (b) => { b.el.style.left = (MX - 540) + 'px'; return b; }, zwei = ([a, b]) => `${a}<br><span class="y">${b}</span>`;
    if (AUF) mitte(ov.block({ cls: 'hl s', top: 326, tIn: -1, tOut: tAuf - 0.02, out: 0.05, blur: 0, html: zwei(D.auftakt) }));
    mitte(ov.block({ cls: 'hl xs', top: 334, tIn: AUF ? tAuf + 0.06 : -1, tOut: tFrage - 0.1, out: 0.05, blur: 0, html: zwei((karte && D.titelKarte) || D.titel) }));
    if (AUF && KULISSE.auftakt.texte) KULISSE.auftakt.texte({ ov, ctx, mitte });
    if (!karte) mitte(ov.block({ cls: 'hl xs', top: 334, tIn: tFrage + 0.05, tOut: 1e9, html: zwei(D.frage) }));
    c.quelle = mitte(ov.block({ cls: 'qu', top: Y0 + N * DY + 3, tIn: AUF ? tAuf + 0.5 : -1, tOut: 1e9, blur: 0, html: D.quelle }));
    if (karte) mitte(ov.block({ cls: 'merk', top: 1322, tIn: 0.9, tOut: 1e9, html: `<span>${D.merk}</span>` }));
    const blocks = document.getElementById('blocks'), E = (cls, html, par) => { const e = document.createElement('div'); e.className = cls; if (html != null) e.innerHTML = html; par.appendChild(e); return e; };
    c.z = ZEILEN.map((z, i) => {
      const el = E('zl', null, blocks); el.style.top = (Y0 + i * DY) + 'px';
      const rand = E('rand', null, el), nr = E('blk nr', String(i + 1), el), lb = E('blk lb', z.fall, el), geh = z.geheim ? E('blk lb geh', z.geheim[0], el) : null;
      const sb = E('blk sb', (z.zusatz || []).map(([s], k) => `<span>${k ? '&nbsp;· ' : ''}${s}</span>`).join(''), el);
      const wt = E('blk wt' + (/\d/.test(z.wert) ? ' zahl' : ''), z.wert, el), fz = E('blk fz', '?', el); wt.style.color = FARBE[z.art] || FARBE.geld;
      return { el, rand, nr, lb, geh, sb, sp: [...sb.children], wt, fz };
    });
    return c;
  }

  function frame(t, c) {
    const a = aktiv(t); let blk = 0, rot = 0;
    c.z.forEach((z, i) => {
      const auf = karte || t >= tW[i], dran = i === a, fertig = karte || t >= tEnde(i);
      const kA = dran ? eo3(pr(t, tA[i], 0.22)) * (1 - pr(t, tEnde(i) - 0.12, 0.12)) : 0, geheim = !!ZEILEN[i].geheim;
      const kE = AUF ? eo3(pr(t, tAuf + 0.02 + 0.045 * i, 0.32)) : 1;                                   // nach dem Auftakt ploppen die Zeilen nacheinander auf (höchstens 36 px Weg: das Untertitel-Band bleibt frei)
      let o = 1, dx = 0, sc = 1 + 0.028 * kA + 0.035 * puls(t, tW[i], 0.3) * (karte ? 0 : 1);
      if (!karte && t >= tA[0] && t < tQ) o = lerp(fertig ? 0.9 : 0.62, 1, kA);                          // wartend gedimmt, aktiv hell, erledigt ruhig
      if (!karte) {
        if (t < tA[0]) { sc += 0.02 * puls(t, tZaehl + 0.07 * i, 0.3);                                   // Zählwort: die Zeilen zählen durch
          if (D.geheimZeigen !== false && ZEILEN.some((q) => q.geheim)) { if (geheim) { const k = eo3(pr(t, tH2 + 0.25, 0.25)); sc += 0.03 * k * (0.6 + 0.4 * Math.sin((t - tH2) * 9 + i)); } else if (t >= tH2 + 0.2) o = lerp(1, 0.5, eo3(pr(t, tH2 + 0.2, 0.3))); } }
        if (t >= tFrage) sc += 0.03 * puls(t, tFrage + 0.12 + 0.07 * i, 0.3);                            // Frage: alle Zeilen leuchten nacheinander auf
        if (rotZ(i) && t >= tW[i] && t < tW[i] + 0.4) dx = 7 * Math.sin((t - tW[i]) * 60) * (1 - pr(t, tW[i], 0.4));
      }
      const kX = !karte && D.leuchte && i === D.leuchte.zeile - 1 ? eo3(pr(t, tLe, 0.2)) * (1 - pr(t, tLe + 1.7, 0.3)) : 0; o = lerp(o, 1, kX); sc += 0.02 * kX;
      z.el.style.opacity = (o * Math.min(1, kE * 1.6)).toFixed(3); z.el.style.transform = `translate(${dx.toFixed(1)}px, ${(36 * (1 - kE)).toFixed(1)}px) scale(${(sc * (0.9 + 0.1 * kE)).toFixed(4)})`;
      z.el.style.visibility = kE > 0.001 ? '' : 'hidden';
      z.el.style.background = `rgba(255,255,255,${(0.075 + 0.085 * kA).toFixed(3)})`;
      const gehK = !karte && z.geh && t < tA[0] && t >= tH2 + 0.2 ? 1 : 0; z.rand.style.opacity = Math.max(kA, gehK * 0.9, kX).toFixed(3);
      z.nr.style.background = auf && ZEILEN[i].art !== 'weiss' ? FARBE[ZEILEN[i].art] || FARBE.geld : auf || dran ? '#ffd33d' : 'rgba(255,211,61,0.82)';
      const offen = karte || !z.geh || t >= tL[i]; z.lb.style.display = offen ? '' : 'none'; if (z.geh) z.geh.style.display = offen ? 'none' : '';
      if (z.geh && offen && !karte) z.lb.style.transform = `scale(${(1 + 0.12 * puls(t, tL[i], 0.3)).toFixed(4)})`; z.lb.style.transformOrigin = '0 50%';
      const kS = !tS[i].length ? 0 : karte ? 1 : eo3(pr(t, Math.min(...tS[i]) - 0.02, 0.14));            // Zusatz erscheint auf sein Wort, die Fall-Zeile rückt dafür hoch
      z.sp.forEach((sp, k) => { const ts = tS[i][k] + (k === 0 ? 0.12 : 0), an = karte || t >= ts; sp.style.visibility = an ? 'inherit' : 'hidden'; if (an) sp.style.opacity = (karte ? 1 : eo3(pr(t, ts, 0.18))).toFixed(3); });
      z.lb.style.top = (O + lerp(22, 9, kS)).toFixed(1) + 'px';
      z.fz.style.display = auf ? 'none' : ''; z.wt.style.display = auf ? '' : 'none';
      if (!auf) z.fz.style.transform = `scale(${(1 + 0.12 * puls(t, tKern + 0.05 * i, 0.3) + (dran ? 0.06 * Math.sin((t - tA[i]) * 7) : 0)).toFixed(4)}) rotate(${(dran ? 5 * Math.sin((t - tA[i]) * 7) : 0).toFixed(2)}deg)`;
      else z.wt.style.transform = `scale(${((dran ? ctx.extra.reduce((m, x) => m + 0.12 * puls(t, x, 0.4), 1) : 1) * (karte ? 1 + 0.06 * puls(t, tA[i], 0.5) : 0.55 + 0.45 * back(pr(t, tW[i], 0.3), 2.4))).toFixed(4)})`;
      if (!karte && t >= tW[i] && t < tW[i] + 0.3) { if (rotZ(i)) rot = Math.max(rot, 0.2 * (1 - pr(t, tW[i], 0.28))); else blk = Math.max(blk, 0.16 * (1 - pr(t, tW[i], 0.22))); }
    });
    c.blitz.setAttribute('opacity', blk.toFixed(3)); zeig(c.blitz, blk > 0.002); c.rot.setAttribute('opacity', rot.toFixed(3)); zeig(c.rot, rot > 0.002);
    { const k = karte || tQ >= tFrage ? 0 : eo3(pr(t, tQ + 0.1, 0.3)) * (1 - pr(t, tFrage - 0.2, 0.3)), m = (x, y) => Math.round(lerp(x, y, k));   // Quelle leuchtet, wenn sie genannt wird
      c.quelle.el.style.color = `rgba(${m(245, 255)},${m(242, 211)},${m(233, 61)},${lerp(0.62, 1, k).toFixed(3)})`; c.quelle.el.style.transform = `scale(${(1 + 0.05 * k).toFixed(4)})`; }
    KULISSE.bild(t, c.k, ctx);
    if (AUF) { const k = Math.pow(pr(t, tAuf - 0.1, 0.34), 2); zeig(c.aufG, k < 1); if (k < 1) { KULISSE.auftakt.bild(t, c.auf, ctx); c.aufG.setAttribute('transform', `translate(0,${(-2050 * k).toFixed(1)})`); } }
    c.ov.update(t, null, KAM2D);
  }

  boot({ DUR, build, frame });
}
