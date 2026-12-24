#!/usr/bin/env python3
"""Episodenordner für STIL 3D vorbereiten (nach Stimme, Wortzeiten und tighten.py).

  python3 system/stil3d/tools/neu.py system/ep_<datum>_<slot>

Liest words.json (Wortzeiten der gestrafften Aufnahme) und paras.json (Absätze des Skripts) im Episodenordner und schreibt:
  data.json   – Wörter {t, s, e}, Untertitel-Gruppen (1–2 Wörter, wie Stil A), Absatz-Anfänge, Länge (letztes Wort + 0,3 s)
  index.html  – Seite mit Kopfzeile/Untertiteln (aus vorlage/, falls noch nicht da)
  episode.js  – Gerüst (aus vorlage/episode.js, falls noch nicht da)
"""
import json, os, re, shutil, sys

S3D = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TAIL = 0.30
GW, GZ = 2, 16          # höchstens 2 Wörter / 16 Zeichen pro Untertitel (Stil A)


def norm(s):
    return re.sub(r'[^\wäöüÄÖÜß]', '', s).lower()


def main():
    ep = os.path.abspath(sys.argv[1])
    raw = json.load(open(os.path.join(ep, 'words.json'), encoding='utf-8')); raw = raw['words'] if isinstance(raw, dict) else raw
    W = [w for w in raw if w.get('type', 'word') == 'word' and not w['text'].startswith('[') and not w['text'].endswith(']') and w['text'] not in ('—', '-', '–')]
    paras = json.load(open(os.path.join(ep, 'paras.json'), encoding='utf-8'))
    fp = os.path.join(ep, 'fix.json'); fix = {norm(k): v for k, v in json.load(open(fp, encoding='utf-8')).items()} if os.path.exists(fp) else {}   # „zweihundertfünfzig“ steht in words.json schon als „250“
    PI, i = [], 0
    for p in paras:
        first = [norm(fix.get(norm(x), x)) for x in p.split() if norm(x)][:3]; found = None
        for k in range(i, len(W)):
            if [norm(W[j]['text']) for j in range(k, min(k + len(first), len(W)))] == first:
                found = k; break
        if found is None:
            sys.exit('Absatz-Anfang nicht in den Wortzeiten gefunden: ' + p[:40])
        PI.append(found); i = found + 1
    ln = lambda g: len(' '.join(W[x]['text'] for x in g))
    groups = []
    for pn in range(len(PI)):
        a, b = PI[pn], (PI[pn + 1] if pn + 1 < len(PI) else len(W))
        clauses, cur = [], []
        for x in range(a, b):
            cur.append(x)
            gap = W[x + 1]['start'] - W[x]['end'] if x + 1 < b else 9
            if W[x]['text'][-1:] in '.,:;!?–' or gap >= 0.30:
                clauses.append(cur); cur = []
        if cur: clauses.append(cur)
        G = []
        for cl in clauses:
            gs, g = [], []
            for x in cl:
                if g and (len(g) >= GW or ln(g + [x]) > GZ):
                    gs.append(g); g = []
                g.append(x)
            if g: gs.append(g)
            G.append(gs)
        flat = []
        for ci, gs in enumerate(G):
            if len(gs) == 1 and len(gs[0]) == 1:
                nxt = G[ci + 1] if ci + 1 < len(G) else None
                if nxt and len(nxt[0]) <= GW - 1 and ln(gs[0] + nxt[0]) <= GZ:
                    nxt[0] = gs[0] + nxt[0]; continue
                if flat and len(flat[-1]) <= GW - 1 and ln(flat[-1] + gs[0]) <= GZ:
                    flat[-1] = flat[-1] + gs[0]; continue
            flat += gs
        groups += flat
    dur = round(W[-1]['end'] + TAIL, 3)
    data = {'words': [{'t': w['text'], 's': round(w['start'], 3), 'e': round(w['end'], 3)} for w in W], 'groups': groups, 'paras': PI, 'dur': dur}
    json.dump(data, open(os.path.join(ep, 'data.json'), 'w', encoding='utf-8'), ensure_ascii=False)
    for f in ('index.html', 'episode.js'):
        if not os.path.exists(os.path.join(ep, f)):
            shutil.copy(os.path.join(S3D, 'vorlage', f), os.path.join(ep, f))
    print(f'data.json: {len(W)} Wörter, {len(groups)} Untertitel, {len(PI)} Absätze, Länge {dur:.2f} s')
    for pn, x in enumerate(PI):
        print(f'  Absatz {pn + 1} ab {W[x]["start"]:.2f} s: {paras[pn][:60]}')


if __name__ == '__main__':
    main()
