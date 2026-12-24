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
# ---------- Summen
S = lambda art, von, bis, *peg, **k: dict(art=art, von=round(von, 3), bis=round(bis, 3), pegel=[[round(a, 3), b] for a, b in peg], **k)
summen = [
  S('riese', 0, c['s3'], (0, .05), (c['s1'], .05), (c['s2'], .032), (c['s3'] - .12, .03), (c['s3'], 0)),
  S('eine', c['s3'] + .12, FALL + .42, (c['s3'] + .12, 0), (c['s3'] + .5, .032), (c['s4'], .026), (c['s5'], .03), (c['s7'], .036), (FALL, .042), (FALL + .3, .03), (FALL + .42, 0),
    hoehe=[[c['s3'] + .12, .35], [c['s3'] + .55, 1.0], [v(g181) - .1, 1.0], [v(g181) + .5, 1.13], [c['s6'], 1.1], [c['s7'], 1.12], [v(zw) + .2, 1.2], [FALL, 1.05], [FALL + .4, .3]]),
  S('viele', c['s9'] + .1, c['s13'], (c['s9'] + .1, 0), (c['s9'] + 1.0, .02), (v(v442) + .5, .046), (c['s10'], .04), (c['s11'], .026), (c['s12'], .016), (c['s13'], .01)),
  S('viele', c['s13'], c['s17'] + .05, (c['s13'], .03), (c['s14'] - .1, .046), (c['s14'], .016), (c['s15'] - .05, .016), (c['s15'], .044), (c['s16'] - .05, .04), (c['s16'], .015), (c['s17'], .015), (c['s17'] + .05, 0), hoehe=[[c['s13'], .72], [c['s13'] + 1, .84], [c['s17'], .84]]),
  S('riese', c['s17'], c['s20'], (c['s17'], .02), (c['s18'], .045), (c['s19'], .05), (c['s20'] - .1, .045), (c['s20'], 0), hoehe=[[c['s17'], .75], [c['s18'], 1.0], [c['s20'], 1.06]]),
  S('riese', c['s23'], c['s31'], (c['s23'], .055), (c['s24'] - .05, .045), (c['s24'], .008), (v(dunkel) - .3, .045), (c['s26'], .03), (c['s28'], .03), (c['s29'], .034), (c['s30'], .046), (c['s31'], .04), hoehe=[[c['s23'], .8], [c['s23'] + 1, 1.05], [c['s24'], 1.0], [c['s31'], 1.0]]),
  S('riese', c['s31'], RUMMS + .1, (c['s31'], .05), (v(ak), .055), (c['s33'], .05), (c['s34'], .02), (c['s35'], .03), (RUMMS, .045), (RUMMS + .1, 0), hoehe=[[c['s31'], 1.0], [v(ak) + .1, 1.0], [v(ak) + .5, .82], [c['s33'], .6], [RUMMS, .34]]),
]
json.dump({'dauer': D, 'summen': summen}, open('summen.json', 'w'), indent=1)
# ---------- Effekte
fx = []
KURZ = {'stinger': .95, 'chaching': 1.6, 'reveal': 1.5, 'gasp': 1.2}
def e(name, t, g, rate=1.0, wozu=''): fx.append(dict(name=name, t=round(t, 3), g=g, rate=rate, wozu=wozu, **({'d': KURZ[name]} if name in KURZ else {})))
def ticks(a, b, n, g, r0=1.3, r1=1.9, hoch=1.7):
    for i in range(n): u = i / n; e('click', a + (b - a) * u ** (1 / hoch), g, r0 + (r1 - r0) * u, 'Zähler')
e('boom', 0, .5, 1, 'Haus am Himmel'); e('wind', 0, .16, 1, 'Höhe'); e('whoosh1', c['s1'] - .04, .3, 1, 'zurück'); ticks(v(an + .1), v(an + 1.45), 20, .15); e('ding', v(an + 1.45), .26, 1, 'Zähler steht'); e('schluerf', c['s2'] + .3, .3, 1, 'Kaffee')
e('whoosh2', c['s3'] - .05, .3); e('pop2', c['s3'] + .16, .5, .8, 'Deckel'); e('rutsch', v(einer - .3), .14, 1.7, 'Zähler zurück'); e('ding', v(einer), .3, 1.2, 'eine Drohne'); e('schellen', c['s4'], .16, 1, 'Weihnachten'); e('pop1', v(g181), .34, 1, '181 g'); e('whoosh3', c['s6'] + .15, .2); e('gasp', c['s6'] + .55, .16, 1.2)
e('pop1', v(zw - .15), .34, .8, '200 g'); e('rutsch', FALL - .12, .2, 1.25, 'Absturz'); e('klonk', FALL + .42, .34, 1.35, 'Kiste')
e('whoosh1', c['s8'] - .04, .3); e('klonk', c['s8'] + .1, .16, 1.9, 'Waage'); e('ding', v(kilo - .35), .3, .9, '80 kg'); ticks(v(holst + .15), v(v442 + .5), 18, .14); e('pop1', v(v442 + .2), .26, 1.2); e('whoosh3', c['s10'] - .55, .34, .8, 'hebt ab')
e('whoosh2', c['s10'] - .03, .34); e('wind', c['s10'], .26); e('rutsch', c['s10'] + .5, .2, 1.1, 'Hausschuh'); e('hupe2', c['s10'] + 1.12, .12, 1.1, 'Hausschuh trifft'); e('wind', c['s11'], .3, .9); e('zaehne', c['s12'] + .1, .34, 1, 'Zähne'); e('coo', c['s12'] + .75, .2, 1.3, 'Krähe'); e('pop1', v(P('scheißkalt')), .26, 1.3)
e('whoosh1', c['s13'] - .04, .3); e('hupe', c['s13'] + .1, .16); e('hupe3', c['s13'] + .42, .12); e('whoosh3', c['s13'] + .3, .34, .7, 'Auto hebt ab'); e('sizzle', c['s14'] + .15, .2, 1, 'Sitzheizung'); e('pop1', v(sitz + .35), .3); ticks(v(auto + .2), v(acht + .5), 24, .09); e('whoosh2', c['s15'] - .03, .24); e('ding', v(acht + .55), .28)
for i in range(7): e('pop3', c['s16'] + .3 + i * .21, .1, 1.5 + .1 * (i % 2), 'Zappeln')
e('beeps', v(k2 - .15), .24, 1.1, 'dringend')
e('whoosh1', c['s17'] - .04, .3)
for i in range(9): e('schritt', c['s17'] + .08 + i * .085, .34, 1.3 + .15 * (i % 2), 'rennt')
e('klonk', c['s17'] + .86, .2, 1.5, 'Tür'); e('pop1', v(hm + .95), .34, .9, 'besetzt'); e('beben', c['s17'] + .75, .26, 1); e('boom', c['s18'], .4, .9, '500 t'); e('beben', c['s18'] + .05, .22, .9); ticks(v(hm + .3), v(t500 + 1.0), 24, .1); e('ding', v(t500 + 1.05), .26); e('klonk', c['s19'], .24, .8, 'Keller')
e('whoosh2', c['s20'] - .03, .26); e('patsch', v(num + .72), .8, 1, 'Aufkleber'); e('pop1', v(num + .95), .3, .9, 'noch'); e('gavel', c['s21'] + .04, .5, 1, 'Vorschrift')
for i in range(34): u = i / 34; e('patsch', v(kleb - .05) + 1.37 * u ** .8, .22, 1.2 + .5 * u, 'kleben')
e('ding', v(kleb + 1.42), .3, 1.1, 'Juni')
e('whoosh1', c['s23'] - .04, .36, .8); e('boom', c['s23'], .42, .8, 'hebt ab'); e('beben', c['s23'] + .05, .24); e('coo', c['s24'] + .15, .12, 1.6, 'Sommer'); e('heulen', v(dunkel + .1), .24, 1, 'Hunde: Nacht')
for i in range(2): e('glocke', c['s25'] + .06 + i * .62, .3, 1, 'zwölf Uhr')
e('stinger', c['s26'], .4, 1, 'Rüdiger'); e('ring', c['s27'] + .04, .24, 1, 'Telefon'); e('whoosh2', c['s28'] - .03, .3); 
for i in range(5): e('klonk', c['s28'] + .06 + i * .13, .12, 2.1 + .2 * i, 'Zollstock')
for i in range(26): u = i / 25; e('click', c['s29'] + .1 + 1.5 * (u ** 1.0), .16, 1.0 + .9 * u, 'Meter')
e('whoosh3', c['s29'] + .3, .22, .7); e('coo', c['s30'] - .32, .3, 1.35, 'Krähe'); e('klonk', c['s30'], .3, 1.1, 'stößt an'); e('reveal', v(n119), .36, 1, '119 m'); e('chaching', v(n119 + .4), .3, 1, 'erlaubt')
e('zap', v(ak + .08), .3, 1, 'Akku leer')
for i in range(7): e('piep', v(ak + .1) + i * .38, .13, 1.15, 'Alarm')
for i in range(8): e('klonk', c['s32'] + .15 + i * .14, .07 + .01 * i, 1.6 + .2 * (i % 3), 'Drohnen fallen')
e('wind', c['s32'], .22, 1.1); e('rutsch', c['s33'], .2, .62, 'fällt'); e('whoosh3', c['s33'] + .35, .3, .6)
e('quietsch', v(da + .22), .34, 1, 'Ente'); e('pop1', v(da + .72), .32, .9); e('ding', v(da + .8), .3, 1.1, 'frei')
e('rutsch', c['s35'] + .02, .24, .82, 'fällt'); e('whoosh1', c['s35'] + .5, .42, .7, 'von oben'); e('rumms', RUMMS - .01, .95, 1, 'AUF RÜDIGER'); e('boom', RUMMS, .6, .8)
for i, (t, r) in enumerate([(.2, 1.7), (.29, 2.1), (.36, 1.5), (.43, 1.9), (.5, 2.3), (.56, 1.6), (.63, 2.0)]): e('klonk', RUMMS + t, .13, r, 'Drohnen regnen')
e('gasp', c['s36'] + .05, .26, .8, 'Rüdiger'); e('ding', v(und + .66), .36, .8, 'Idee'); e('whoosh2', c['s37'] - .03, .3); e('pop2', c['s37'] + .2, .34, .8, 'taucht auf'); e('chaching', v(miete), .5, 1, 'Miete'); e('ding', v(miete + .55), .2, 1.6, 'zwinkert'); e('pop1', v(miete + .75), .34, 1, 'Frage')
# ---------- Musik
M = lambda d, ab_, von, bis, peg, fi=.03, fo=.12: dict(datei=d, ab=ab_, von=round(von, 3), bis=round(bis, 3), pegel=peg, fi=fi, fo=fo)
musik = [M('Volatile_Reaction.mp3', 30, 0, c['s3'], .05), M('Fluffing_a_Duck.mp3', 0, c['s3'] + .1, c['s13'], .05), M('Monkeys_Spinning_Monkeys.mp3', 29, c['s13'], c['s20'], .052), M('Sneaky_Snitch.mp3', 5, c['s20'], c['s23'], .052, .05, .1), M('Five_Armies.mp3', 14, c['s23'], c['s26'], .06, .02, .08), M('Sneaky_Snitch.mp3', 50, c['s26'], c['s31'], .054, .02, .08), M('Volatile_Reaction.mp3', 44, c['s31'], RUMMS, .054, .02, .02), M('Sneaky_Snitch.mp3', 5, v(und + .66), D, .056, .05, .7)]
json.dump({'dauer': D, 'speed': SP, 'musik': musik, 'spuren': [{'datei': 'summen.wav', 'g': .8, 'unter_stimme': .5}], 'sfx_unter_stimme': .42, 'sfx': sorted(fx, key=lambda q: q['t'])}, open('ton.json', 'w'), indent=1, ensure_ascii=False)
print('Dauer', D, '| Schnitte', {k: x for k, x in c.items()}, '| Aufprall', RUMMS, '| Effekte', len(fx))
