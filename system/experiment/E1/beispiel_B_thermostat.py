"""E1-T3-B · Format B „Beweis“ · Thermostat: Stufe 5 heizt nicht schneller (Experiment E1, Fr 04.12.2026 17:30).
Stil A, Vorlage beispiele/episode_a_goldfisch.py. Quellen: Verbraucherzentrale Hamburg (Stand 06.11.2026,
Stufe 3 ≈ 20 °C, je Stufe ca. 4 Grad, voll aufdrehen heizt nicht schneller, 1 Grad ≈ 6 % Heizenergie);
Umweltbundesamt „Richtig heizen“ (04.11.2026). Werte für Stufe 4 und 5 gerechnet.
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib'))
import studio as S              # noqa
from studio import *            # noqa
import beweis as B              # noqa
from beweis import GRAPHIT, FLAECHE, FLAECHE_L, PAPIER, GELB, ROT, CYAN, GRUEN   # noqa

SERIE, NAME = ('beweis', None), 'Thermostat_E1'
B.setup()
T = total()

T_SCHNELLER = wt('schneller', 1)
T_KOSTET1 = wt('kostet', 1)
T_BEWEIS = wt('Beweis', 2)
T_REGLER, T_GAS = wt('Regler', 2), wt('Gaspedal', 2)
T_HAELT, T_DROSSELT, T_ERREICHT = wt('hält', 3), wt('drosselt', 3), wt('erreicht', 3)
T_DREI4, T_ZWANZIG = wt('drei', 4), wt('zwanzig', 4)
T_JEDE, T_VIER5 = wt('Jede', 5), wt('vier', 5)
T_FUENF6, T_ACHTZ = wt('fünf', 6), wt('achtundzwanzig', 6)
T_SCHN7, T_NICHT7 = wt('Schneller', 7), wt('nicht', 7)
T_SAGT, T_VZ = wt('sagt', 7), wt('Verbraucherzentrale', 7)
T_GRAD8, T_SECHS = wt('Grad', 8), wt('sechs', 8)
T_SCHICK, T_FUENF9 = wt('Schick', 9), wt('fünf', 9)


# ---------------------------------------------------------------- eigene Gegenstände
def thermostat(c, cx, cy, r, stufe, glut=0.0, a=1.0, name='Thermostat'):
    """Thermostatkopf von vorn: Ziffernring dreht sich, die feste Marke oben zeigt die eingestellte Stufe."""
    c.drawCircle(cx + 10, cy + 16, r * 1.02, P('#000000', 0.35 * a))
    c.drawCircle(cx, cy, r, P('#e9e6df', a))
    c.drawCircle(cx, cy, r * 0.97, P('#d9d5cc', a, stroke=6))
    for i in range(36):                                               # Griffrillen
        ang = radians(i * 10)
        c.drawLine(cx + cos(ang) * r * 0.86, cy + sin(ang) * r * 0.86, cx + cos(ang) * r * 0.95, cy + sin(ang) * r * 0.95, P('#c4bfb4', a, stroke=4))
    if glut > 0:
        c.drawCircle(cx, cy, r * 0.8, P(ROT, 0.22 * glut * a))
    c.drawCircle(cx, cy, r * 0.62, P('#f4f2ec', a))
    rot = -(stufe - 3) * 42
    for i in range(1, 6):
        ang = radians(-90 + rot + (i - 3) * 42)
        x, y = cx + cos(ang) * r * 0.74, cy + sin(ang) * r * 0.74
        on = abs(i - stufe) < 0.5
        f = font('black', r * (0.26 if on else 0.19))
        text(c, str(i), x, y + r * (0.09 if on else 0.065), f, P(ROT if (on and i == 5) else (GRAPHIT if on else '#8a857b'), a), 'c')
    c.drawPath(B._poly([(cx - r * 0.09, cy - r * 1.13), (cx + r * 0.09, cy - r * 1.13), (cx, cy - r * 0.99)]), P(GELB, a))
    B.obj(name, cx - r, cy - r * 1.15, cx + r, cy + r)


def heizkoerper(c, x, y, w, h, hitze=0.0, a=1.0, name='Heizkörper'):
    """Rippen-Heizkörper; hitze 0..1 färbt ihn rot und lässt Wärmewellen aufsteigen."""
    n = 7; gap = 10; rw = (w - gap * (n - 1)) / n
    col = _mix('#c9c5bc', '#e0574a', hitze)
    for i in range(n):
        rrect(c, x + i * (rw + gap), y, rw, h, rw / 2, P(col, a))
        rrect(c, x + i * (rw + gap) + rw * 0.25, y + 16, rw * 0.18, h - 32, rw * 0.09, P('#ffffff', 0.25 * a))
    c.drawRect(skia.Rect.MakeXYWH(x - 8, y + h * 0.12, w + 16, 14), P('#8f8a80', a))
    c.drawRect(skia.Rect.MakeXYWH(x - 8, y + h * 0.82, w + 16, 14), P('#8f8a80', a))
    B.obj(name, x - 8, y, x + w + 8, y + h)


def wellen(c, x, y, w, t, k, col=ROT):
    for j in range(3):
        p = skia.Path(); xx = x + (j + 0.5) * w / 3
        for i in range(12):
            yy = y - i * 9; dx = 10 * sin(i * 0.9 + t * 6 + j)
            (p.moveTo if i == 0 else p.lineTo)(xx + dx, yy)
        c.drawPath(p, P(col, 0.7 * k, stroke=6))


def muenze(c, x, y, r, a=1.0):
    c.drawCircle(x + 4, y + 6, r, P('#000000', 0.3 * a))
    c.drawCircle(x, y, r, P(GELB, a)); c.drawCircle(x, y, r * 0.78, P('#e0b52e', a, stroke=4))
    text(c, '€', x, y + r * 0.36, font('black', r * 1.0), P(GRAPHIT, a), 'c')


def _mix(c1, c2, k):
    k = clamp(k)
    a = [int(c1[i:i + 2], 16) for i in (1, 3, 5)]; b = [int(c2[i:i + 2], 16) for i in (1, 3, 5)]
    return '#%02x%02x%02x' % tuple(int(lerp(a[i], b[i], k)) for i in range(3))


# ---------------------------------------------------------------- 1 + 12: Startbild = Loop-Ziel (Knopf auf 5, Münzen steigen)
def start_szene(c, s, tt):
    t = s.t
    B.grund(c, s.t, ton=None, licht=(470, 880))
    if tt >= 0:
        st = lerp(3.0, 5.0, eo3(pr(t, 0.05, 0.7)))
    else:
        st = lerp(3.0, 5.0, eio(clamp((-tt) / 1.2)))                     # im Loop dreht der Knopf zurück auf 3 = Bild 0
    z = 1.0 + 0.05 * (eio(clamp(tt / 0.8)) if tt >= 0 else eio(clamp(-tt / 1.2)))
    c.save(); c.translate(470, 960); c.scale(z, z); c.translate(-470, -960)
    glut = clamp((st - 3) / 2)
    thermostat(c, 400, 960, 250, st, glut=glut)
    # (die Zoom-Ebene schließt B.ende)
    for i in range(5):                                                  # Münzen steigen rechts auf, sobald die 5 erreicht ist
        ti = (tt * 0.9 + i * 0.37) % 1.8 if tt >= 0 else (i * 0.37) % 1.8
        kk = clamp(glut * 1.4 - 0.3)
        muenze(c, 780 + 40 * sin(i * 2.1), 1240 - ti * 300, 46, a=kk * (1 - ti / 1.8))
    B.obj('Münzen', 720, 640, 840, 1300)
    B.ende(c, s)
    if tt >= 0:
        B.burst(c, t, T_KOSTET1, 780, 1050, ROT, r0=60, r1=200)
        B.blitz(c, t, T_KOSTET1, ROT, 0.25, 0.35)
    B.hook(c, ['STUFE 5 =', 'SCHNELLER?'], k=1.0, y=430, size=118, akzent='5')


def e01(s):
    snd(0.05, 'swipe', 0.6); snd(T_KOSTET1, 'hit', 0.8)
    start_szene(s.c, s, s.lt)


def e12(s):
    snd(s.t1 - 0.6, 'swipe', 0.6)
    start_szene(s.c, s, s.t - s.t1)


# ---------------------------------------------------------------- 2: DER BEWEIS – Beweis-Karte fliegt ein
def e02(s):
    c = s.c; k = eo3(pr(s.t, s.t0, 0.4))
    B.grund(c, s.t, ton='beleg', licht=(470, 900)); B.push(c, s, 470, 950)
    c.save(); c.translate(0, (1 - k) * 320)
    B.karte(c, 130, 700, 680, 520, PAPIER, 24)
    B.label(c, 'THERMOSTAT', 470, 800, 44, '#5a5a60', track=6)
    for i in range(5):
        c.drawRect(skia.Rect.MakeXYWH(200, 860 + i * 58, 540 - (i % 2) * 120, 18), P('#c9c4b8'))
    c.restore()
    thermostat(c, 640, 1150, 110, 3, name='Thermostat klein')
    snd(s.t0 + 0.02, 'whoosh', 0.6)
    B.ende(c, s)
    B.titel(c, 'DER BEWEIS', 470, 520, 130, k=pop(s.t, T_BEWEIS - 0.1, 0.3, None), col=GELB)


# ---------------------------------------------------------------- 3: Regler, kein Gaspedal
def e03(s):
    c = s.c
    B.grund(c, s.t, ton='urteil', licht=(470, 900)); B.push(c, s, 470, 950)
    ka = eo3(pr(s.t, s.t0, 0.35))
    B.karte(c, 70, 700, 390, 520, '#16282a', a=ka)
    B.karte(c, 490, 700, 390, 520, '#2a1a1c', a=ka)
    thermostat(c, 265, 940, 120, 3 + 0.4 * sin(s.t * 3), a=ka, name='Regler')
    # Gaspedal
    c.save(); c.translate(685, 960); c.rotate(-18)
    rrect(c, -70, -130, 140, 240, 20, P('#55575e', ka));
    for i in range(5):
        c.drawRect(skia.Rect.MakeXYWH(-50, -100 + i * 44, 100, 14), P('#3a3c42', ka))
    c.restore()
    B.obj('Gaspedal', 590, 800, 780, 1110)
    kx = eo3(pr(s.t, T_GAS, 0.25))
    if kx > 0:
        c.drawLine(590, 830, 590 + 190 * kx, 830 + 260 * kx, P(ROT, stroke=22))
        c.drawLine(780, 830, 780 - 190 * kx, 830 + 260 * kx, P(ROT, stroke=22))
    snd(T_GAS, 'thud', 0.7)
    B.label(c, 'REGLER', 265, 1150, 60, CYAN, ka, fnt='black', track=0)
    B.label(c, 'GASPEDAL', 685, 1150, 60, ROT, ka, fnt='black', track=0)
    B.ende(c, s)
    B.titel(c, 'REGLER ≠ GASPEDAL', 470, 520, 96, k=pop(s.t, T_REGLER - 0.1, 0.3, 'pop', 0.5))


# ---------------------------------------------------------------- 4: das Ventil drosselt, sobald die Temperatur erreicht ist
def e04(s):
    c = s.c
    B.grund(c, s.t, ton='wasser', licht=(470, 900)); B.push(c, s, 470, 950)
    zu = eio(pr(s.t, T_DROSSELT - 0.1, max(0.4, T_ERREICHT - T_DROSSELT + 0.3)))
    temp = lerp(15, 20, eio(pr(s.t, s.t0, max(0.5, T_ERREICHT + 0.2 - s.t0))))
    # Rohr und Ventil im Schnitt
    rrect(c, 90, 1000, 760, 110, 30, P('#3a3f47'))
    fl = 1 - 0.85 * zu
    for i in range(8):
        xx = 110 + ((s.t * 240 * fl + i * 95) % 740)
        c.drawCircle(xx, 1055, 14 * (0.5 + 0.5 * fl), P(_mix('#4aa3ff', '#e0574a', 0.6), 0.9))
    stift = 860 + 130 * zu
    c.drawRect(skia.Rect.MakeXYWH(440, 760, 60, stift - 760), P('#b9b4aa'))
    rrect(c, 410, stift - 10, 120, 40, 10, P(GELB))
    rrect(c, 380, 700, 180, 80, 16, P('#e9e6df'))
    B.obj('Ventil', 90, 700, 850, 1110)
    snd(T_DROSSELT, 'thud', 0.6); snd(T_ERREICHT + 0.1, 'ding', 0.8)
    B.burst(c, s.t, T_ERREICHT + 0.1, 470, 1050, GELB, r0=60, r1=200)
    B.label(c, 'VENTIL', 470, 1190, 50, PAPIER, 0.8, fnt='black', track=0)
    B.ende(c, s)
    B.zaehler(c, 15, 20, clamp((temp - 15) / 5), 470, 560, 150, suffix=' °C', col=GELB if temp >= 19.9 else PAPIER)
    B.stempel(c, 'ZU', 720, 870, pop(s.t, T_ERREICHT, 0.2, None), GELB, 100, -8)


# ---------------------------------------------------------------- 5: Stufe 3 = rund 20 Grad
def skala(c, s, bis, hl=None, y=1010):
    """Fünf Stufen-Kacheln mit Temperatur; bis = wie viele schon aufgedeckt sind (float)."""
    for i in range(5):
        x = 90 + i * 155
        kk = clamp(bis - i)
        on = hl is not None and i + 1 == hl
        rrect(c, x, y, 135, 200, 18, P(GELB if on else FLAECHE, 1.0))
        B.label(c, str(i + 1), x + 67, y + 95, 80, GRAPHIT if on else PAPIER, fnt='black', track=0)
        if kk > 0:
            B.label(c, '%d°' % (8 + 4 * (i + 1)), x + 67, y + 170, 44, GRAPHIT if on else (ROT if i == 4 else PAPIER), eo3(kk), fnt='black', track=0)


def e05(s):
    c = s.c
    B.grund(c, s.t, ton='zeit', licht=(470, 900)); B.push(c, s, 470, 950)
    skala(c, s, 3.0 * eo3(pr(s.t, s.t0, 0.5)) if s.t < T_ZWANZIG else 3.0, hl=3)
    B.burst(c, s.t, T_ZWANZIG, 470, 640, GELB, r0=90, r1=230)
    B.ende(c, s)
    B.zaehler(c, 0, 20, pr(s.t, T_DREI4, max(0.3, T_ZWANZIG - T_DREI4 + 0.2)), 470, 700, 190, suffix=' °C')
    pop(s.t, T_ZWANZIG, 0.3, 'ding', 0.8)
    B.titel(c, 'STUFE 3', 470, 470, 120, k=pop(s.t, s.t0 + 0.05, 0.3, None), col=GELB)


# ---------------------------------------------------------------- 6: jede Stufe etwa 4 Grad
def e06(s):
    c = s.c
    B.grund(c, s.t, ton='zeit', licht=(470, 900)); B.push(c, s, 470, 950)
    bis = lerp(3.0, 5.0, eio(pr(s.t, s.t0 + 0.2, max(0.6, T_VIER5 + 0.4 - s.t0))))
    skala(c, s, bis, hl=3)
    for i in range(3, 5):
        if bis > i:
            kk = eo3(clamp(bis - i))
            B.label(c, '+4°', 90 + i * 155 + 67, 980 - 30 * kk, 46, GELB, kk, fnt='black', track=0)
            snd(s.t0 + 0.2 + (i - 3) * 0.5, 'tick', 0.6)
    B.ende(c, s)
    B.titel(c, 'JE STUFE +4 °C', 470, 560, 120, k=pop(s.t, T_VIER5 - 0.1, 0.3, 'pop', 0.6), col=GELB)


# ---------------------------------------------------------------- 7: Stufe 5 ≈ 28 Grad
def e07(s):
    c = s.c
    B.grund(c, s.t, ton='urteil', licht=(470, 900)); B.push(c, s, 470, 950)
    st = lerp(3, 5, eo3(pr(s.t, T_FUENF6 - 0.1, 0.5)))
    thermostat(c, 470, 1040, 210, st, glut=clamp((st - 3) / 2))
    B.burst(c, s.t, T_ACHTZ, 470, 760, ROT, r0=120, r1=260)
    B.ende(c, s)
    B.blitz(c, s.t, T_ACHTZ, ROT, 0.25, 0.4)
    B.zaehler(c, 20, 28, pr(s.t, T_FUENF6, max(0.3, T_ACHTZ - T_FUENF6 + 0.3)), 470, 640, 170, suffix=' °C', col=ROT if s.t > T_ACHTZ else PAPIER)
    pop(s.t, T_ACHTZ, 0.3, 'hit', 0.8)
    B.titel(c, 'STUFE 5', 470, 450, 110, k=pop(s.t, s.t0 + 0.05, 0.3, None), col=GELB)


# ---------------------------------------------------------------- 8: gleich schnell warm
def e08(s):
    c = s.c
    B.grund(c, s.t, ton='wasser', licht=(470, 900)); B.push(c, s, 470, 950)
    f = pr(s.t, s.t0 + 0.1, max(0.6, T_SAGT - s.t0 - 0.2))
    for j, (x, st) in enumerate(((95, '3'), (505, '5'))):
        heizkoerper(c, x, 870, 340, 300, hitze=eio(f) * (0.8 if j else 0.6), name='Heizkörper %d' % j)
        wellen(c, x, 850, 340, s.t, eio(f))
        B.uhr(c, x + 170, 700, 76, f, col=GELB)
        B.label(c, 'STUFE ' + st, x + 170, 1245, 52, GELB if j == 0 else ROT, fnt='black', track=0)
    for i in range(0, 4):
        snd(s.t0 + 0.1 + i * 0.6, 'tick', 0.4)
    B.ende(c, s)
    B.titel(c, 'GLEICH SCHNELL', 470, 470, 120, k=pop(s.t, T_NICHT7 - 0.1, 0.3, 'thud', 0.6), col=GELB)


# ---------------------------------------------------------------- 9: Beleg Verbraucherzentrale
def e09(s):
    c = s.c; k = eo3(pr(s.t, s.t0, 0.35))
    B.grund(c, s.t, ton='beleg', licht=(470, 900)); B.push(c, s, 470, 950)
    c.save(); c.translate(0, (1 - k) * 300)
    B.beleg(c, 150, 640, 640, 560, 'VERBRAUCHERZENTRALE', [('Thermostat: voll aufdrehen', None), ('heizt nicht schneller', GRAPHIT), ('Stand 06.11.2026', None)], rot=-2)
    c.restore()
    snd(s.t0 + 0.02, 'swipe', 0.6)
    B.ende(c, s)
    B.stempel(c, 'BELEGT', 600, 1270, pop(s.t, T_VZ + 0.3, 0.2, 'hit', 0.8), CYAN, 86, -8)


# ---------------------------------------------------------------- 10: jedes Grad mehr ≈ 6 % Heizenergie
def e10(s):
    c = s.c
    B.grund(c, s.t, ton='geld', licht=(470, 900)); B.push(c, s, 470, 950)
    n = int(clamp((s.t - s.t0 - 0.1) / max(0.5, T_SECHS + 0.4 - s.t0)) * 8)
    for i in range(8):
        if i < n:
            muenze(c, 150 + (i % 4) * 190, 1180 - (i // 4) * 120, 62)
    B.obj('Münzen', 80, 1000, 900, 1250)
    for i in range(n):
        snd(s.t0 + 0.1 + i * max(0.5, T_SECHS + 0.4 - s.t0) / 8, 'tick', 0.3) if i % 2 == 0 else None
    B.ende(c, s)
    B.zaehler(c, 0, 6, pr(s.t, T_GRAD8, max(0.3, T_SECHS - T_GRAD8 + 0.3)), 470, 760, 200, fmt='+%d', suffix=' %')
    pop(s.t, T_SECHS, 0.3, 'thud', 0.7)
    B.titel(c, 'PRO GRAD MEHR', 470, 470, 110, k=pop(s.t, s.t0 + 0.05, 0.3, None), col=GELB)


# ---------------------------------------------------------------- 11: teilen – Fließband (Marke)
def e11(s):
    c = s.c
    B.grund(c, s.t, ton='marke', licht=(470, 900)); B.push(c, s, 470, 950)
    B.fliessband(c, s.t, y=1120, k=pr(s.t, s.t0, 0.6), fakt='28 °C')
    snd(s.t0 + 0.1, 'whoosh', 0.6); snd(s.t0 + 0.7, 'pop', 0.5)
    B.ende(c, s)
    B.titel(c, 'SCHICK DAS', 470, 470, 120, k=pop(s.t, s.t0 + 0.05, 0.3, None), col=GELB)
    B.titel(c, 'AN DEN 5-DREHER', 470, 600, 72, k=pop(s.t, T_FUENF9 - 0.2, 0.3, None))


FILM = [
    E(e01, groesse='nah', ort='Thermostat', verb='Der Knopf dreht auf 5, er glüht rot, Münzen steigen auf', text='STUFE 5 = SCHNELLER?', ton='swipe · hit', bild=0.0),
    E(e02, 'Der', 2, groesse='halbnah', ort='Beweis-Karte', verb='Die Beweis-Karte fliegt ein', text='DER BEWEIS', ton='whoosh', bild=0.8),
    E(e03, 'Regler', 2, groesse='halbnah', ort='Urteil', verb='Regler links, Gaspedal rechts wird rot durchgekreuzt', text='REGLER ≠ GASPEDAL', ton='pop · thud', bild=0.85),
    E(e04, 'Er', 3, groesse='nah', ort='Ventil im Schnitt', verb='Der Ventilstift senkt sich, der Wasserfluss wird langsam', text='20 °C · ZU', ton='thud · ding', bild=0.9),
    E(e05, 'Stufe', 4, groesse='totale', ort='Skala', verb='Stufen 1–3 decken auf, Zähler läuft auf 20 °C', text='STUFE 3 · 20 °C', ton='ding', bild=0.85),
    E(e06, 'Jede', 5, groesse='nah', ort='Stufen +4', verb='Stufen 4 und 5 decken auf, +4° springt hoch', text='JE STUFE +4 °C', ton='tick · pop', bild=0.9),
    E(e07, 'Stufe', 6, groesse='nah', ort='Thermostat', verb='Der Knopf dreht auf 5, Zähler 28 °C wird rot', text='STUFE 5 · 28 °C', ton='hit', bild=0.9),
    E(e08, 'Schneller', 7, groesse='totale', ort='zwei Heizkörper', verb='Stufe 3 und 5 nebeneinander, beide Uhren laufen gleich', text='GLEICH SCHNELL', ton='tick · thud', bild=0.8),
    E(e09, 'sagt', 7, groesse='nah', ort='Beleg', verb='Die Karte der Verbraucherzentrale fliegt ein, Stempel BELEGT', text='BELEGT', ton='swipe · hit', bild=0.85),
    E(e10, 'Und', 8, groesse='halbnah', ort='Geld', verb='Münzen stapeln sich, Zähler +6 %', text='PRO GRAD MEHR +6 %', ton='tick · thud', bild=0.9),
    E(e11, 'Schick', 9, groesse='halbnah', ort='Fließband (Marke)', verb='Fließband wie im Profilbild', text='SCHICK DAS', ton='whoosh · pop'),
    E(e12, 'Und', 10, groesse='nah', ort='Thermostat', verb='zurück zum Startbild (Loop)', text='STUFE 5 = SCHNELLER?', ton='swipe'),
]

if __name__ == '__main__':
    main(FILM, SERIE, NAME)
