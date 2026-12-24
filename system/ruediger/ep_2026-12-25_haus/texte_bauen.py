#!/usr/bin/env python3
"""Schreibt texte.json und music_credit.txt für „Dein Haus fliegt“ (Nachgerechnet #1)."""
import json
T = 'Wie viele Drohnen braucht dein Haus, um zu fliegen?'
assert len(T) <= 60
MUS = 'Volatile Reaction, Fluffing a Duck, Monkeys Spinning Monkeys, Sneaky Snitch, Five Armies'
rech = ['1 kleine Drohne (249 g) trägt 181 g: eine Tafel Schokolade', 'Du (80 kg): 442 Drohnen', 'Dein Auto (1,5 t): 8.288 Drohnen', 'Dein Haus mit Keller (500 t): 2.762.431 Drohnen', 'Deine Nummer auf jede kleben, 5 Sekunden pro Stück: rund 160 Tage']
echt = 'Gedankenspiel, bitte nicht nachmachen. In echt gilt für private Drohnen: unter 25 kg, höchstens 120 m hoch, keine Menschen als Fracht. Und deine Nummer (e-ID) muss wirklich auf jede Drohne.'
cap = '\n'.join(['Dein Haus fliegt. Wie viele Drohnen braucht das?', 'Nachgerechnet #1', *rech, 'Was lässt du zuerst fliegen?', 'Suchbild: Wie oft siehst du die Katze?', echt, 'Quellen: Tragkraft-Test über DroneDJ (2020); Hausgewicht: Land Oberösterreich, Beispielhaus 507,5 t; Regeln: ADAC, Bundesministerium für Verkehr (Abruf 24.12.2026)', 'Dieses Video wurde mit KI-Unterstützung erstellt (KI-Stimme, Grafik per Code).', 'Musik: Kevin MacLeod (incompetech.com), CC BY 4.0', '#faktenfabrik #drohne #weihnachten #waswärewenn'])
yt = '\n'.join(['Wie viele Drohnen braucht dein Haus, um zu fliegen? Nachgerechnet:', *['– ' + r for r in rech], 'Was lässt du zuerst fliegen?', 'Suchbild: Wie oft siehst du die Katze?', '', echt, '', 'Quellen:',
 '– Tragkraft 181 g bei 249 g Eigengewicht: Test von PhotographyTalk, berichtet von DroneDJ (01.06.2020): https://dronedj.com/2020/06/01/dji-mavic-air-2-can-lift-a-lot-more-than-its-body-weight/',
 '– Gewicht Haus mit Keller, Beispielrechnung 507.500 kg: Land Oberösterreich: https://www.land-oberoesterreich.gv.at/Mediendateien/Formulare/Dokumente%20UWD%20Abt_WW/Beispiel_Gebaeudelast.pdf',
 '– 120 m und Nummer auf jeder Drohne: ADAC (Abruf 24.12.2026): https://www.adac.de/verkehr/recht/verkehrsvorschriften-deutschland/drohnen-fuehrerschein-registrierung/',
 '– offene Kategorie unter 25 kg, Personentransport nur mit Zulassung: Bundesministerium für Verkehr (Abruf 24.12.2026): https://www.bmv.de/SharedDocs/DE/Artikel/LF/drohnen.html',
 '– Auto 1,5 t, 80 kg und 5 Sekunden pro Aufkleber: Beispielwerte', '',
 f'Musik: {MUS} von Kevin MacLeod (incompetech.com), lizenziert unter Creative Commons: Namensnennung 4.0, https://creativecommons.org/licenses/by/4.0/', 'Dieses Video wurde mit KI-Unterstützung erstellt (KI-Stimme, Grafik per Code).', '#faktenfabrik #drohne #waswärewenn #weihnachten #shorts'])
qa = 'So ist gerechnet: 181 g Tragkraft pro Drohne (Test über DroneDJ, 2020: https://dronedj.com/2020/06/01/dji-mavic-air-2-can-lift-a-lot-more-than-its-body-weight/). 500 t Haus mit Keller (Beispiel des Landes Oberösterreich: 507,5 t). 500.000 kg ÷ 0,181 kg = 2.762.431. Regeln (120 m, Nummer auf jede Drohne): ADAC, Abruf 24.12.2026.'
json.dump({'titel': T, 'yt_titel': T + ' #shorts', 'caption': cap, 'yt_text': yt, 'quellen_antwort': qa, 'hook': 'Dein Haus fliegt.', 'hook_formel': 'unmoeglich', 'laenge': 56.5, 'look': 'figuren', 'serie': 'nachgerechnet', 'folge': 1, 'format_test': 'nachgerechnet', 'schlussfrage': 'Was lässt du zuerst fliegen?', 'datum': '2026-12-25', 'slot': '11:30', 'test': 'T14', 'anfang': 'v2', 'karte_youtube': False}, open('texte.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
open('music_credit.txt', 'w', encoding='utf-8').write('Musik: ' + ', '.join(f'„{m}“' for m in MUS.split(', ')) + ' – Kevin MacLeod (incompetech.com) · Licensed under Creative Commons: By Attribution 4.0 · https://creativecommons.org/licenses/by/4.0/\n')
print(len(T), 'Titel ·', len(cap), 'Caption ·', len(yt), 'YouTube'); print(cap)
r = 181 / 1000
import math
for n, kg in [('Du', 80), ('Auto', 1500), ('Haus', 500000)]: print(n, math.ceil(kg / r))
print('Tage', 2762431 * 5 / 86400)
