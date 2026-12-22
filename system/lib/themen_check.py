#!/usr/bin/env python3
"""Dubletten-Prüfer für Themen (Regel „Themen wiederholen sich nicht“, KURS AB 16.12.2026, K2.1).

  python3 system/lib/themen_check.py "<Thema>" ["<Kernfakt oder Hook>"] [--ab JJJJ-MM-TT] [--ohne JJJJ-MM-TT/SLOT]

Vergleicht das Thema mit allen Einträgen in system/themen_log.json (gelaufene Videos) und system/themen.json
(geplante Videos) und meldet ähnliche Einträge. Gleicher Mythos, gleiches Tier/Phänomen oder gleicher Kernfakt
unter anderem Titel zählt als Wiederholung.

  Ausgabe:  „THEMEN-CHECK OK“ (Rückgabewert 0)  oder  „ÄHNLICH: …“ je Treffer (Rückgabewert 1).
  --alle    prüft stattdessen jeden geplanten Eintrag aus themen.json gegen Log und übrigen Plan.
  Steht im geplanten Eintrag "dubletten_geprueft", hat die Zentrale ihn schon von Hand geprüft: Treffer erscheinen dann nur
  als „INFO“, das Ergebnis bleibt „THEMEN-CHECK OK“ (mit --ohne <Datum>/<Slot> und unverändertem Thema, ebenso bei --alle).
Ein Treffer heißt: ansehen. Ist es wirklich dasselbe Thema -> anderes Thema wählen. Bei „ÄHNLICH“ nie einfach bauen.
"""
import json, os, re, sys

SYS = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STOP = set("""der die das den dem des ein eine einen einem einer eines und oder aber auch nur noch schon nicht kein keine ist sind war
wird werden hat haben kann darf muss soll im in am an auf aus bei mit von vor nach für über unter zu zum zur als wie was wer wo wann
warum wenn dann doch mehr sehr dein deine deinen deiner dich dir du er es sie wir ihr man sich so bis ab pro je um ob dass denn
mythos fakt kleingedruckt mach test teil folge wirklich immer nie alle alles viele wetten prozent euro cent jahr jahre tag tage
uhr neu neue neuen ändert 2026 2027 heute jetzt gibt geht kommt macht sagen sagt laut mal ganz diese dieser dieses diesen
erlaubt verboten droht strafe kostet kosten zahlt zahlen wieviel viel wenig schnell langsam groß klein
rüdiger rüdigers fährt fahren rast durch regel regeln teuer retten geld seit drei vier sieben acht wochen holst zurück dinge""".split())

def stamm(w):
    w = w.lower().replace('ä', 'a').replace('ö', 'o').replace('ü', 'u').replace('ß', 'ss')
    for end in ('ungen', 'heit', 'keit', 'lich', 'isch', 'ung', 'en', 'er', 'es', 'em', 'st', 'te', 'e', 'n', 's', 't'):
        if len(w) - len(end) >= 4 and w.endswith(end):
            w = w[:-len(end)]; break
    return w[:7]

def toks(*texte):
    out = set()
    for t in texte:
        for w in re.findall(r"[A-Za-zÄÖÜäöüß]{4,}", t or ''):
            if w.lower() not in STOP:
                out.add(stamm(w))
    return out

def eintraege(ohne=None, ab=None):
    E = []
    try:
        log = json.load(open(os.path.join(SYS, 'themen_log.json'), encoding='utf-8'))
        log = log if isinstance(log, list) else log.get('eintraege', [])
        for e in log:
            E.append(('gelaufen', e.get('datum', ''), (e.get('slot') or '')[:5], e.get('thema') or '', e.get('titel') or ''))
    except FileNotFoundError:
        pass
    try:
        plan = json.load(open(os.path.join(SYS, 'themen.json'), encoding='utf-8'))
        for d in plan.get('tage', []):
            for s in ('11:30', '17:30', '20:00'):
                e = d.get(s)
                if e and e.get('thema'):
                    E.append(('geplant', d['datum'], s, e['thema'], e.get('titelidee') or ''))
    except FileNotFoundError:
        pass
    seen, out = set(), []
    for art, dat, slot, thema, titel in E:
        k = (dat, slot)
        if ohne and f'{dat}/{slot}' == ohne: continue
        if ab and dat < ab: continue
        if art == 'geplant' and k in seen: continue      # schon gelaufen -> Log-Eintrag reicht
        if art == 'gelaufen': seen.add(k)
        out.append((art, dat, slot, thema, titel))
    return out

def geprueft(ohne, thema=None):
    """Datum der Hand-Prüfung, wenn der geplante Eintrag <Datum>/<Slot> sie trägt und das Thema noch dasselbe ist."""
    try:
        dat, slot = ohne.split('/'); plan = json.load(open(os.path.join(SYS, 'themen.json'), encoding='utf-8'))
        e = next(d for d in plan.get('tage', []) if d['datum'] == dat).get(slot) or {}
    except Exception:
        return None
    if thema is not None and toks(thema) and len(toks(thema) & toks(e.get('thema'), e.get('titelidee'), e.get('suchfrage'))) < 0.5 * len(toks(thema)):
        return None
    return e.get('dubletten_geprueft')

def aehnlich(thema, extra='', ohne=None, ab=None):
    q_kern, q_all = toks(thema), toks(thema, extra)
    treffer = []
    for art, dat, slot, th, ti in eintraege(ohne, ab):
        e_kern, e_all = toks(th), toks(th, ti)
        gem = q_all & e_all
        kern = q_kern & e_kern
        klein = min(len(q_kern), len(e_kern)) or 1
        anteil = len(kern) / klein
        if len(kern) >= 2 and anteil >= 0.5 or len(gem) >= 4:
            treffer.append((len(gem) + anteil, art, dat, slot, th, sorted(gem)))
    return sorted(treffer, reverse=True)

def main():
    a = sys.argv[1:]
    ab = a[a.index('--ab') + 1] if '--ab' in a else None
    ohne = a[a.index('--ohne') + 1] if '--ohne' in a else None
    if '--alle' in a:
        plan = json.load(open(os.path.join(SYS, 'themen.json'), encoding='utf-8')); n = 0
        gel = {(d, s) for art, d, s, _, _ in eintraege() if art == 'gelaufen'}
        for d in plan.get('tage', []):
            for s in ('11:30', '17:30', '20:00'):
                e = d.get(s)
                if not e or (d['datum'], s) in gel or e.get('dubletten_geprueft'): continue
                for _, art, dat, slot, th, gem in aehnlich(e['thema'], e.get('hook') or '', ohne=f"{d['datum']}/{s}"):
                    n += 1; print(f"ÄHNLICH: {d['datum']} {s} „{e['thema'][:60]}“  <->  {art} {dat} {slot} „{th[:60]}“  ({', '.join(gem)})")
        print('THEMEN-CHECK OK' if not n else f'{n} Treffer – ansehen'); sys.exit(1 if n else 0)
    words = [x for i, x in enumerate(a) if not x.startswith('--') and (i == 0 or a[i - 1] not in ('--ab', '--ohne'))]
    if not words:
        sys.exit(__doc__)
    T = aehnlich(words[0], ' '.join(words[1:]), ohne, ab)
    hand = geprueft(ohne, words[0]) if ohne else None
    if hand:
        for _, art, dat, slot, th, gem in T: print(f"INFO: {art} {dat} {slot} „{th[:90]}“  (gemeinsam: {', '.join(gem)})")
        print(f'THEMEN-CHECK OK (von der Zentrale am {hand} von Hand geprüft)'); sys.exit(0)
    for _, art, dat, slot, th, gem in T:
        print(f"ÄHNLICH: {art} {dat} {slot} „{th[:90]}“  (gemeinsam: {', '.join(gem)})")
    print('THEMEN-CHECK OK' if not T else f'{len(T)} Treffer – ansehen; ist es dasselbe Thema, ein anderes wählen')
    sys.exit(1 if T else 0)

if __name__ == '__main__':
    main()
