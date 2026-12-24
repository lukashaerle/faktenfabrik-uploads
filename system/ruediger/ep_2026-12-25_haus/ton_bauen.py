#!/usr/bin/env python3
"""Schreibt summen.json und ton.json aus den Wortzeiten (words.json). Danach: python3 ../klang_haus.py . und python3 ../mix2.py ."""
import json, re
W = json.load(open('words.json'))['words']; SP = 1.06; HALT = 1.9
def P(w, ab=0):
    n = lambda s: re.sub(r'[^\wäöüß]', '', s.lower())
    for q in W:
        if q['start'] >= ab - .001 and n(q['text']) == n(w): return q['start']
    raise SystemExit('fehlt ' + w)
v = lambda p: round(p / SP, 3)
D = round((W[-1]['end'] / SP + HALT) * 30) / 30
an, ang, einer, die, sie, g181, eine, zw, du, kilo, holst, v442, flieg, dez, kalt = P('An'), P('Angefangen'), P('einer'), P('Die'), P('Sie'), P('hunderteinundachtzig'), P('Eine', 9), P('zweite'), P('Du', 13), P('Kilo'), P('Also', 14), P('vierhundertzweiundvierzig'), P('Und', 17), P('Aber', 18), P('Da', 20)
auto, sitz, acht, klo, k2, hm, t500, kel, num, nr, vor, kleb, juni, ab = P('Also', 22), P('Das', 23), P('Achttausenddreihundert'), P('Aber', 26), P('Klo'), P('Also', 29), P('Fünfhundert'), P('Mit', 31.5), P('Aber', 32), P('Nummer'), P('Ist', 34), P('Du', 35), P('Juni'), P('Dann')
stadt, dunkel, mit, zwoelf, sr, ruft, mess, erl, h119, n119, akku, ak, land, da, auf, rue, und, ver, miete = P('Und', 38), P('dunkel'), P('Mittags'), P('zwölf'), P('Scheiß', 41), P('ruft'), P('Die', 43.5), P('Erlaubt'), P('Du', 46), P('hundertneunzehn'), P('Aber', 48), P('Akku'), P('Also', 50), P('Da', 51), P('Auf', 53), P('Rüdiger', 53), P('Und', 55), P('Verlangt'), P('Miete')
c = dict(s1=v(an-.45), s2=v(an+1.35), s3=v(ang-.12), s4=v(die-.08), s5=v(sie-.06), s6=v(eine-.06), s7=v(zw-.42), s8=v(du-.1), s9=v(holst-.08), s10=v(flieg-.1), s11=v(dez-.08), s12=v(kalt-.06), s13=v(auto-.08), s14=v(sitz-.06), s15=v(acht-.06), s16=v(klo-.08), s17=v(hm-.1), s18=v(t500-.06), s19=v(kel-.1), s20=v(num-.06), s21=v(vor-.1), s22=v(kleb-.08), s23=v(ab-.08), s24=v(stadt-.08), s25=v(mit-.06), s26=v(sr-.08), s27=v(ruft-.06), s28=v(mess-.08), s29=v(erl-.06), s30=v(h119-.08), s31=v(akku-.1), s32=v(ak+.75), s33=v(land-.08), s34=v(da-.06), s35=v(auf-.06), s36=v(und-.1), s37=v(ver-.1))
RUMMS = round(c['s35'] + .9, 3); FALL = v(zw + .55)
# ---------- Summen: nur an den Höhepunkten hörbar, sonst fast weg; dumpf, damit die Stimme frei bleibt
S = lambda art, von, bis, *peg, **k: dict(art=art, von=round(von, 3), bis=round(bis, 3), pegel=[[round(a, 3), b] for a, b in peg], dumpf=.75, **k)
summen = [
  S('riese', 0, c['s3'], (0, .04), (c['s1'], .03), (c['s2'], .012), (c['s3'] - .12, .008), (c['s3'], 0)),
  S('eine', c['s3'] + .12, FALL + .42, (c['s3'] + .12, 0), (c['s3'] + .5, .02), (c['s4'], .011), (c['s5'], .012), (c['s6'], .012), (c['s7'], .016), (FALL, .032), (FALL + .3, .02), (FALL + .42, 0),
    hoehe=[[c['s3'] + .12, .35], [c['s3'] + .55, 1.0], [v(g181) - .1, 1.0], [v(g181) + .5, 1.13], [c['s6'], 1.1], [c['s7'], 1.12], [v(zw) + .2, 1.24], [FALL, 1.05], [FALL + .4, .3]]),
  S('viele', c['s9'] + .1, c['s13'], (c['s9'] + .1, 0), (c['s9'] + 1.0, .016), (v(v442) + .5, .03), (c['s10'], .018), (c['s11'], .012), (c['s12'], .005), (c['s13'], .004)),
  S('viele', c['s13'], c['s17'] + .05, (c['s13'], .014), (c['s14'] - .1, .024), (c['s14'], .005), (c['s15'] - .05, .005), (c['s15'], .026), (c['s16'] - .05, .02), (c['s16'], .005), (c['s17'], .005), (c['s17'] + .05, 0), hoehe=[[c['s13'], .72], [c['s13'] + 1, .84], [c['s17'], .84]]),
  S('riese', c['s17'], c['s20'], (c['s17'], .012), (c['s18'] - .05, .018), (c['s18'], .036), (c['s19'], .022), (c['s20'] - .1, .018), (c['s20'], 0), hoehe=[[c['s17'], .75], [c['s18'], 1.0], [c['s20'], 1.06]]),
  S('riese', c['s23'], c['s31'], (c['s23'], .042), (c['s24'] - .05, .026), (c['s24'], .003), (v(dunkel) - .3, .024), (c['s25'], .012), (c['s26'], .006), (c['s28'], .006), (c['s29'], .012), (c['s30'], .024), (c['s31'], .018), hoehe=[[c['s23'], .8], [c['s23'] + 1, 1.05], [c['s24'], 1.0], [c['s31'], 1.0]]),
  S('riese', c['s31'], RUMMS + .02, (c['s31'], .022), (v(ak), .034), (c['s33'], .026), (c['s34'], .006), (c['s35'], .01), (RUMMS, .02), (RUMMS + .02, 0), hoehe=[[c['s31'], 1.0], [v(ak) + .1, 1.0], [v(ak) + .5, .82], [c['s33'], .6], [RUMMS, .34]]),
]
json.dump({'dauer': D, 'summen': summen}, open('summen.json', 'w'), indent=1)
# ---------- Effekte: nur, was man im Bild auch sieht; Wischer nur bei den großen Sprüngen
fx = []
KURZ = {'stinger': .95, 'chaching': 1.6, 'reveal': 1.5, 'gasp': 1.2}
def e(name, t, g, rate=1.0, wozu=''): fx.append(dict(name=name, t=round(t, 3), g=g, rate=rate, wozu=wozu, **({'d': KURZ[name]} if name in KURZ else {})))
def ticks(a, b, n, g, r0=1.3, r1=1.9, hoch=1.7):
    for i in range(n): u = i / n; e('click', a + (b - a) * u ** (1 / hoch), g, r0 + (r1 - r0) * u, 'Zähler')
e('boom', 0, .5, 1, 'Haus am Himmel'); e('wind', 0, .12, 1, 'Höhe'); e('ding', v(an + 1.45), .2, 1, 'Zähler steht'); e('schluerf', c['s2'] + .3, .34, 1, 'Kaffee')
e('whoosh2', c['s3'] - .05, .26); e('pop2', c['s3'] + .16, .5, .8, 'Deckel'); e('ding', v(einer), .28, 1.2, 'eine Drohne'); e('schellen', c['s4'], .13, 1, 'Weihnachten')
e('rutsch', FALL - .12, .22, 1.25, 'Absturz'); e('klonk', FALL + .42, .4, 1.35, 'Kiste')
e('klonk', c['s8'] + .1, .16, 1.9, 'Waage'); e('ding', v(kilo - .35), .26, .9, '80 kg'); ticks(v(holst + .15), v(v442 + .5), 12, .1); e('whoosh3', c['s10'] - .55, .3, .8, 'hebt ab')
e('wind', c['s10'], .24); e('rutsch', c['s10'] + .5, .18, 1.1, 'Hausschuh'); e('hupe2', c['s10'] + 1.12, .14, 1.1, 'Hausschuh trifft'); e('zaehne', c['s12'] + .1, .36, 1, 'Zähne'); e('coo', c['s12'] + .75, .2, 1.3, 'Krähe')
e('hupe', c['s13'] + .1, .14, 1, 'Stau'); e('whoosh3', c['s13'] + .3, .3, .7, 'Auto hebt ab'); e('sizzle', c['s14'] + .15, .2, 1, 'Sitzheizung'); e('ding', v(acht + .55), .24)
e('beeps', v(k2 - .15), .22, 1.1, 'dringend')
for i in range(8): e('schritt', c['s17'] + .08 + i * .095, .34, 1.3 + .15 * (i % 2), 'rennt')
e('klonk', c['s17'] + .86, .22, 1.5, 'Tür'); e('beben', c['s17'] + .8, .22, 1); e('boom', c['s18'], .42, .9, '500 t'); e('beben', c['s18'] + .05, .2, .9); e('pop2', c['s18'] + .22, .32, 1.3, 'Schneemann'); e('patsch', c['s18'] + .97, .5, .7, 'Kopf im Schnee'); e('ding', v(t500 + 1.05), .22); e('klonk', c['s19'], .24, .8, 'Keller')
e('patsch', v(num + .72), .8, 1, 'Aufkleber'); e('gavel', c['s21'] + .04, .5, 1, 'Vorschrift')
for i in range(20): u = i / 20; e('patsch', v(kleb - .05) + 1.37 * u ** .8, .16, 1.2 + .5 * u, 'kleben')
e('ding', v(kleb + 1.42), .28, 1.1, 'Juni')
e('boom', c['s23'], .46, .8, 'hebt ab'); e('beben', c['s23'] + .05, .22); e('coo', c['s24'] + .15, .1, 1.6, 'Sommer'); e('heulen', v(dunkel + .1), .22, 1, 'Hunde: Nacht')
for i in range(2): e('glocke', c['s25'] + .06 + i * .62, .28, 1, 'zwölf Uhr')
e('stinger', c['s26'], .34, 1, 'Rüdiger'); e('ring', c['s27'] + .04, .22, 1, 'Telefon')
for i in range(4): e('klonk', c['s28'] + .06 + i * .15, .12, 2.1 + .2 * i, 'Zollstock')
for i in range(12): u = i / 11; e('click', c['s29'] + .1 + 1.45 * u, .13, 1.0 + .9 * u, 'Meter')
e('coo', c['s30'] - .32, .26, 1.35, 'Krähe'); e('klonk', c['s30'], .28, 1.1, 'stößt an'); e('chaching', v(n119 + .4), .3, 1, 'erlaubt')
e('zap', v(ak + .08), .28, 1, 'Akku leer')
for i in range(5): e('piep', v(ak + .1) + i * .5, .12, 1.15, 'Alarm')
for i in range(5): e('klonk', c['s32'] + .2 + i * .2, .08, 1.6 + .2 * (i % 3), 'Drohnen fallen')
e('rutsch', c['s33'], .2, .62, 'fällt'); e('quietsch', v(da + .22), .34, 1, 'Ente'); e('ding', v(da + .74), .3, 1.1, 'frei')
e('whoosh1', c['s35'] + .5, .42, .7, 'von oben'); e('rumms', RUMMS - .01, .95, 1, 'AUF RÜDIGER'); e('boom', RUMMS, .6, .8)
for i, (t, r) in enumerate([(.24, 1.7), (.36, 2.1), (.47, 1.5), (.56, 1.9)]): e('klonk', RUMMS + t, .13, r, 'Drohnen regnen')
e('ding', v(und + .66), .36, .8, 'Idee'); e('pop2', c['s37'] + .2, .34, .8, 'taucht auf'); e('chaching', v(miete), .5, 1, 'Miete'); e('ding', v(miete + .55), .2, 1.6, 'zwinkert'); e('patsch', v(miete) + 1.13, .5, .85, 'Katze landet'); e('quietsch', v(miete) + 1.16, .13, 1.5, 'Katze')
# ---------- Musik
M = lambda d, ab_, von, bis, peg, fi=.03, fo=.12: dict(datei=d, ab=ab_, von=round(von, 3), bis=round(bis, 3), pegel=peg, fi=fi, fo=fo)
musik = [M('Volatile_Reaction.mp3', 30, 0, c['s3'], .046, .03, .22), M('Fluffing_a_Duck.mp3', 0, c['s3'] + .1, c['s13'], .046, .05, .25), M('Monkeys_Spinning_Monkeys.mp3', 29, c['s13'], c['s23'], .047, .05, .3), M('Five_Armies.mp3', 14, c['s23'], c['s26'], .056, .02, .12), M('Sneaky_Snitch.mp3', 50, c['s26'], c['s31'], .05, .03, .25), M('Volatile_Reaction.mp3', 44, c['s31'], RUMMS, .048, .05, .02), M('Sneaky_Snitch.mp3', 5, v(und + .66), D, .088, .05, .6)]
json.dump({'dauer': D, 'speed': SP, 'musik': musik, 'spuren': [{'datei': 'summen.wav', 'g': .8, 'unter_stimme': .5}], 'sfx_unter_stimme': .42, 'stimme_af': 'highpass=f=75,equalizer=f=250:t=q:w=1:g=-1.5,equalizer=f=3400:t=q:w=1:g=2.5,acompressor=threshold=0.09:ratio=2.2:attack=6:release=90:makeup=1.3', 'sfx': sorted(fx, key=lambda q: q['t'])}, open('ton.json', 'w'), indent=1, ensure_ascii=False)
print('Dauer', D, '| Schnitte', {k: x for k, x in c.items()}, '| Aufprall', RUMMS, '| Effekte', len(fx))
