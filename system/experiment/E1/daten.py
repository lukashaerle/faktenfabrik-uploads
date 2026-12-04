# -*- coding: utf-8 -*-
"""FAKTENFABRIK – Experiment E1 (7 Tage, 21 Videos, 3 Formate x 7 Themen).

Einzige Quelle für Skripte, Szenen, Quellen und Rotation. `python3 bauen.py` prüft alles und schreibt
videos.json, plan.json, messwerte.csv und brief.md. Nichts hier ist live, solange in system/experiment/aktiv.json
kein Starttermin steht.
"""

GEPRUEFT = '2026-12-04'

# ---------------------------------------------------------------- Quellen (alle am GEPRUEFT-Tag geöffnet, außer vermerkt)
QUELLEN = {
    'S1': dict(publisher='Bundesamt für Justiz – Gesetze im Internet', titel='BGB § 556 Vereinbarungen über Betriebskosten',
               url='https://www.gesetze-im-internet.de/bgb/__556.html', locator='Abs. 3 Satz 2, 3, 5 und 6'),
    'S2': dict(publisher='Bundesamt für Justiz – Gesetze im Internet', titel='Fahrerlaubnis-Verordnung, Anlage 8e (zu § 24a Abs. 2 Satz 1)',
               url='https://www.gesetze-im-internet.de/fev_2010/anlage_8e.html', locator='Tabelle II (Ausstellungsjahr) und Sternchen-Anmerkung'),
    'S3': dict(publisher='Bundesregierung', titel='Diese Führerscheine müssen umgetauscht werden (FAQ, Stand 21.09.2026)',
               url='https://www.bundesregierung.de/breg-de/aktuelles/faq-fuehrerschein-umtausch-1842574',
               locator='Fristen, Feld 4a, Unterlagen (Ausweis, Foto, Führerschein, ggf. Karteikartenabschrift), rund 25 Euro, 10 Euro Verwarnungsgeld, keine Prüfung, früh Termin buchen, neue Karte 15 Jahre gültig'),
    'S4': dict(publisher='Umweltbundesamt', titel='Richtig heizen (zuletzt aktualisiert 04.11.2026)',
               url='https://www.umweltbundesamt.de/themen/richtig-heizen', locator='Wohnbereich möglichst nicht über 20 °C; mittlere Stufe (meist 3) etwa 20 °C; Ventil drosselt die Wärmezufuhr; Abwesenheit 18 °C (Stunden) und 15 °C (wenige Tage); zu wenig heizen erhöht die Schimmelgefahr. Kein Prozentwert je Grad.'),
    'S5': dict(publisher='Verbraucherzentrale Hamburg', titel='Gas und Fernwärme: So senken Sie Ihre Heizkosten (Stand 06.11.2026)',
               url='https://www.vzhh.de/print/pdf/node/988', locator='Stufe 3 etwa 20 °C, je Stufe ca. 4 Grad; voll aufdrehen heizt nicht schneller; 1 Grad weniger etwa 6 Prozent; bei längerer Abwesenheit nicht kälter als 16 °C'),
    'S7': dict(publisher='EU (Text über gesetze.legal geöffnet)', titel='Verordnung (EU) Nr. 1169/2011, Artikel 24',
               url='https://gesetze.legal/eu/vo_eu_2011_1169/24', locator='Art. 24 Abs. 1 (Verbrauchsdatum, „gilt als nicht sicher“)'),
    'S8': dict(publisher='Verbraucherzentrale', titel='Mindesthaltbarkeitsdatum (MHD) ist nicht gleich Verbrauchsdatum (Stand 01.12.2026)',
               url='https://www.verbraucherzentrale.de/wissen/lebensmittel/auswaehlen-zubereiten-aufbewahren/mindesthaltbarkeitsdatum-mhd-ist-nicht-gleich-verbrauchsdatum-13452',
               locator='Geruch, Geschmack, Nährwert bis zum MHD; Verkauf nach Ablauf erlaubt; Verbrauchsdatum bei Hackfleisch, frischem Fisch, vorgeschnittenen Salaten; Warnzeichen; MHD gilt nur ungeöffnet'),
    'S9': dict(publisher='Bundesministerium für Landwirtschaft, Ernährung und Heimat – Zu gut für die Tonne', titel='Flyer „Tipps zum Mindesthaltbarkeitsdatum“ (Stand 11/2025)',
               url='https://www.zugutfuerdietonne.de/fileadmin/zgfdt/inhalt/Service/Materialdatein/25_BMEL_0097_ZGFDT-2025_MHD-Flyer_105x210_barrierefrei_WEB_final.pdf',
               locator='„Das MHD ist ein Qualitäts- und kein Wegwerfdatum“; Hersteller garantiert Geschmack, Geruch, Aussehen, Nährwert; nach Verbrauchsdatum nicht mehr verzehren'),
    'S10': dict(publisher='Deutsche Bundesbank', titel='Rechtliche Rahmenbedingungen des Münzwesens',
                url='https://www.bundesbank.de/de/aufgaben/bargeld/euro-muenzen/rechtliche-rahmenbedingungen-des-muenzwesens-599848',
                locator='Art. 11 VO (EG) Nr. 974/98 (50 Umlaufmünzen); § 3 Abs. 1 und 2 Münzgesetz'),
    'S12': dict(publisher='Deutsche Bundesbank', titel='Dienstleistungsangebot für andere als Bargeldgeschäftspartner (Jedermann)',
                url='https://www.bundesbank.de/de/aufgaben/bargeld/dienstleistungsangebot/fuer-andere-jedermann-',
                locator='Umwechslung von Münzen in Banknoten „in kleinen Mengen“; größere Mengen gegen vorläufige Quittung; keine Angabe zu Gebühren'),
    'S14': dict(publisher='Bundesamt für Justiz – Gesetze im Internet', titel='Personalausweisgesetz § 1 Ausweispflicht; Ausweisrecht',
                url='https://www.gesetze-im-internet.de/pauswg/__1.html', locator='Abs. 1 Satz 1 und 2, Abs. 2 Satz 3'),
    'S15': dict(publisher='Bundesamt für Justiz – Gesetze im Internet', titel='Personalausweisgesetz § 32 Bußgeldvorschriften',
                url='https://www.gesetze-im-internet.de/pauswg/__32.html', locator='Abs. 1 Nr. 1 (kein Ausweis) und Nr. 2 (nicht oder nicht rechtzeitig vorgelegt), Abs. 3 (Höchstbetrag 3.000 €)'),
    'S16': dict(publisher='Bundesamt für Justiz – Gesetze im Internet', titel='Straßenverkehrs-Ordnung § 22 Ladung',
                url='https://www.gesetze-im-internet.de/stvo_2013/__22.html', locator='Abs. 3 (nach vorn), Abs. 4 Satz 1, 3, 4 und 5 (nach hinten, Kennzeichnung)'),
    'S17': dict(publisher='ADAC Nordbayern (Pressemitteilung 09.12.2021)', titel='Weihnachtsbaumtransport: So kommt die Tanne unfallfrei heim',
                url='https://presse.adac.de/regionalclubs/nordbayern/weihnachtsbaumtransport-so-kommt-die-tanne-unfallfrei-heim.html',
                locator='Bußgelder: 25 € fehlende Kennzeichnung, 35 € unzureichende Sicherung'),
    'S18': dict(publisher='Bundesamt für Justiz – Gesetze im Internet', titel='Fahrerlaubnis-Verordnung, Anlage 8 (Muster des Führerscheins)',
                url='https://www.gesetze-im-internet.de/fev_2010/anlage_8.html', locator='Felder 4a (Ausstellungsdatum), 4b (Datum des Ablaufs der Gültigkeit), 4c (Ausstellungsbehörde)'),
    'S19': dict(publisher='Bundesamt für Justiz – Gesetze im Internet', titel='Fahrerlaubnis-Verordnung § 24a Gültigkeit von Führerscheinen',
                url='https://www.gesetze-im-internet.de/fev_2010/__24a.html', locator='Abs. 1 (ab 19.01.2013 ausgestellte Führerscheine: 15 Jahre), Abs. 2 (Umtausch nach Anlage 8e; nach Fristablauf verliert der Führerschein seine Gültigkeit)'),
    'S20': dict(publisher='Bundesamt für Justiz – Gesetze im Internet', titel='Schwarzarbeitsbekämpfungsgesetz § 2a Mitführungs- und Vorlagepflicht von Ausweispapieren',
                url='https://www.gesetze-im-internet.de/schwarzarbg_2004/__2a.html', locator='Abs. 1 (Branchenliste, Mitführen und Vorlage beim Zoll)'),
    'S21': dict(publisher='ADAC Nordrhein (Pressemitteilung 05.12.2025)', titel='So kommt der Weihnachtsbaum sicher nach Hause: ADAC Nordrhein gibt Tipps zum Transport',
                url='https://presse.adac.de/regionalclubs/nordrhein-westfalen/weihnachtsbaum-sicher-nach-hause-adac-nordrhein-gibt-tipps-zum-transport.html',
                locator='25 Euro bei fehlender Kennzeichnung des Überstands; 60 Euro und ein Punkt bei fehlender Ladungssicherung'),
}

# ---------------------------------------------------------------- Themenpakete
THEMEN = {
    'T1': dict(kurz='Nebenkosten-Frist', hashtag='#nebenkosten #miete #mietrecht',
               fakt='Der Vermieter muss die Betriebskostenabrechnung spätestens zwölf Monate nach Ende des Abrechnungszeitraums mitteilen; danach ist eine Nachforderung ausgeschlossen, außer er hat die Verspätung nicht zu vertreten.',
               gilt='geltendes Recht; für das Abrechnungsjahr 2025 (Kalenderjahr) endet die Frist am 31.12.2026', quellen=['S1'],
               grenze='Nur Wohnraummiete mit Vorauszahlungen. Der Stichtag hängt vom eigenen Abrechnungszeitraum ab. Ausnahme: Vermieter hat die Verspätung nicht zu vertreten. „Guthaben bleibt“ ist eine Schlussfolgerung aus dem Wortlaut (ausgeschlossen ist nur die Nachforderung). Keine Einzelfallberatung.',
               teilen='jemand, der zur Miete wohnt'),
    'T2': dict(kurz='Führerschein-Umtausch', hashtag='#führerschein #frist2027 #auto',
               fakt='Kartenführerscheine mit Ausstellungsjahr 2002 bis 2004 müssen bis 19.01.2027 umgetauscht sein; das Ausstellungsdatum steht in Feld 4a.',
               gilt='geltendes Recht; nächster Stichtag 19.01.2027', quellen=['S2', 'S3', 'S18', 'S19'],
               grenze='Vor 1953 Geborene: Frist 19.01.2033, unabhängig vom Ausstellungsjahr. Karten von 1999 bis 2001: Frist 19.01.2026 ist schon vorbei. Die Fahrerlaubnis selbst bleibt unverändert. Gebühr „rund 25 Euro“ und Verwarnungsgeld 10 Euro laut Bundesregierung. Feld 4b ist laut Anlage 8 FeV das Ablaufdatum; Karten ab 19.01.2013 gelten 15 Jahre. Nach Fristablauf verliert der alte Führerschein seine Gültigkeit (§ 24a Abs. 2 FeV). Stammt der alte Führerschein von einer anderen Behörde, ist eine Karteikartenabschrift nötig.',
               teilen='Eltern oder Großeltern'),
    'T3': dict(kurz='Thermostat-Zahlen', hashtag='#heizen #heizkosten #thermostat',
               fakt='Stufe 3 am Thermostat entspricht etwa 20 °C, eine Stufe macht ungefähr 4 Grad aus; voll aufdrehen heizt nicht schneller; jedes Grad weniger spart etwa 6 Prozent Heizenergie.',
               gilt='Richtwerte, Stand November 2026', quellen=['S4', 'S5'],
               grenze='Die Stufenwerte sind Richtwerte und hängen vom Ventil ab. 6 Prozent ist eine Faustregel. Bei Abwesenheit nennt das Umweltbundesamt 15 °C für wenige Tage, die Verbraucherzentrale Hamburg rät bei längerer Abwesenheit, nicht unter 16 °C zu gehen. Die 6 Prozent und „voll aufdrehen heizt nicht schneller“ stehen bei der Verbraucherzentrale Hamburg; das Umweltbundesamt nennt keinen Prozentwert je Grad. Die Werte für Stufe 4 und 5 und „etwa ein Viertel“ sind aus „Stufe 3 ≈ 20 °C“ und „ca. 4 Grad je Stufe“ gerechnet.',
               teilen='die Person, die immer auf 5 dreht'),
    'T4': dict(kurz='Haltbar oder verbrauchen', hashtag='#mhd #lebensmittel #küche',
               fakt='„Mindestens haltbar bis“ ist ein Qualitätsdatum, kein Wegwerfdatum. „Zu verbrauchen bis“ ist eine echte Grenze: Danach gilt das Lebensmittel als nicht sicher.',
               gilt='geltendes EU-Recht (seit 13.12.2014)', quellen=['S7', 'S8', 'S9'],
               grenze='Das Mindesthaltbarkeitsdatum gilt nur ungeöffnet und bei richtiger Lagerung. Nach dem Verbrauchsdatum nicht mehr essen. Kein Gesundheitsrat für den Einzelfall.',
               teilen='jemand, der alles am Stichtag wegwirft'),
    'T5': dict(kurz='Tannenbaum-Transport', hashtag='#weihnachtsbaum #auto #stvo',
               fakt='Ladung darf nach hinten bis 1,50 m hinausragen (auf Strecken bis 100 km bis 3 m); ragt sie mehr als 1 m über die Rückstrahler hinaus, braucht sie eine hellrote Fahne von mindestens 30 x 30 cm.',
               gilt='geltendes Recht', quellen=['S16', 'S21', 'S17'],
               grenze='Gemessen wird ab den Rückstrahlern. Statt der Fahne sind auch ein gleich großes Schild oder ein Zylinder erlaubt. Bei Dunkelheit zusätzlich rote Leuchte und Rückstrahler. Sichern muss man den Baum immer. Der Betrag 25 Euro steht in ADAC-Mitteilungen vom 09.12.2021 und vom 05.12.2025; der amtliche Bußgeldkatalog selbst wurde nicht geöffnet. „Dunkelheit“ steht für „wenn nötig (§ 17 Abs. 1 StVO)“.',
               teilen='die Person, die den Baum holt'),
    'T6': dict(kurz='50-Münzen-Regel', hashtag='#bargeld #kleingeld #geld',
               fakt='Niemand außer der ausgebenden Behörde ist verpflichtet, bei einer Zahlung mehr als 50 Münzen anzunehmen; die Bundesbank muss Münzen in unbegrenzter Zahl annehmen oder umtauschen.',
               gilt='geltendes EU-Recht (Verordnung (EG) Nr. 974/98, Art. 11) und Münzgesetz § 3', quellen=['S10', 'S12'],
               grenze='Die Regel sagt nur etwas über mehr als 50 Münzen. Ob ein Laden Bargeld überhaupt annehmen muss, ist eine andere Frage. Die Bundesbank wechselt kleine Mengen sofort, größere gegen Quittung. Ob das Wechseln nichts kostet, steht auf den geöffneten Seiten nicht ausdrücklich: nicht behaupten.',
               teilen='jemand mit vollem Sparschwein'),
    'T7': dict(kurz='Ausweis-Pflicht', hashtag='#personalausweis #recht #alltag',
               fakt='Deutsche müssen ab 16 einen gültigen Ausweis besitzen und ihn auf Verlangen einer berechtigten Behörde vorlegen; eine Pflicht, ihn bei sich zu tragen, steht nicht im Gesetz. Ein gültiger Reisepass erfüllt die Pflicht ebenfalls.',
               gilt='geltendes Recht', quellen=['S14', 'S15', 'S20'],
               grenze='3.000 Euro ist der gesetzliche Höchstbetrag, nicht die übliche Höhe. In einzelnen Branchen (z. B. Bau, Gastronomie) müssen Beschäftigte bei der Arbeit ein Ausweispapier mitführen (§ 2a SchwarzArbG). Wer den Ausweis auf Verlangen nicht oder nicht rechtzeitig vorlegt, handelt ordnungswidrig (§ 32 Abs. 1 Nr. 2 PAuswG). Gilt für Deutsche ab 16.',
               teilen='jemand, der das nicht glaubt'),
}

# ---------------------------------------------------------------- 21 Videos
# z = Zeilen: (gesprochener Text, Bild/Aktion). pause = (nach Zeile n, Sekunden) – stilles Testfenster, per recut.json eingefügt.
V = []
def v(tid, f, titel, hooktext, z, caption, pause=None):
    V.append(dict(id=f'E1-{tid}-{f}', t=tid, f=f, titel=titel, hooktext=hooktext, z=z, caption=caption, pause=pause))

# ---- T1 Nebenkosten
v('T1', 'A', 'Nebenkosten: Dieses Datum entscheidet, ob du nachzahlst', 'DEIN STICHTAG?', [
    ('Prüf deine Nebenkosten: Ein Datum entscheidet, ob du zahlst.', 'Abrechnungsblatt fliegt ein, Zeile „Zeitraum“ leuchtet gelb'),
    ('Such die letzte Abrechnung. Welcher Zeitraum steht oben?', 'Lupe fährt auf „01.01.–31.12.“, Countdown-Ring startet'),
    ('Ist es das Kalenderjahr, endet er am einunddreißigsten Dezember.', 'Kalenderblatt 31.12. klappt um'),
    ('Ab diesem Enddatum hat dein Vermieter genau zwölf Monate Zeit.', 'Zeitleiste: 12 Monatskästchen füllen sich'),
    ('Die Abrechnung für zweitausendfünfundzwanzig muss dich also bis Silvester erreichen.', 'Stempel „31.12.2026“ knallt auf die Leiste'),
    ('Kommt sie später, musst du in der Regel nichts nachzahlen.', 'Brief landet hinter der Linie, Betrag wird durchgestrichen'),
    ('Ein Guthaben steht dir trotzdem zu.', 'grüner Betrag bleibt stehen, Haken'),
    ('Schreib in die Kommentare: Ist deine Abrechnung schon da?', 'zwei Ergebnis-Karten „SCHON DA“ und „NOCH NICHT“'),
    ('Und bevor im Januar ein Brief kommt:', 'Briefkasten, Blatt fliegt zurück ins Startbild'),
], 'Ende des Abrechnungszeitraums plus zwölf Monate: Bis dahin muss die Abrechnung bei dir sein (§ 556 Abs. 3 BGB). Gilt für Wohnraum mit Vorauszahlungen; Ausnahme, wenn der Vermieter die Verspätung nicht zu vertreten hat.', pause=(2, 2.5))

v('T1', 'B', 'Nachzahlung weg? Was nach Silvester im Mietrecht gilt', 'FRIST: 31.12.', [
    ('Kommt die Abrechnung nach Silvester, ist deine Nachzahlung weg.', 'Brief mit Betrag, rote Linie „31.12.“, Betrag zerfällt'),
    ('Klingt zu schön? Schau ins Gesetz.', 'Beweis-Karte „BGB“ dreht sich ins Bild'),
    ('Paragraf fünfhundertsechsundfünfzig im Bürgerlichen Gesetzbuch, Absatz drei.', 'Kopfzeile „§ 556 Abs. 3 BGB“ wird getippt'),
    ('Dort steht: Der Vermieter hat zwölf Monate für die Abrechnung.', 'Satz 2 wird gelb markiert, Zähler 12'),
    ('Gezählt wird ab dem Ende des Abrechnungszeitraums.', 'Zeitleiste, Startpunkt „Ende Zeitraum“ blinkt'),
    ('Endete der an Silvester zweitausendfünfundzwanzig, ist diesen Silvester Schluss.', 'Leiste 31.12.2025 bis 31.12.2026, Stempel'),
    ('Danach ist eine Nachforderung ausgeschlossen – ein Guthaben bleibt dir.', 'Satz 3 markiert; rot durchgestrichen, grün bleibt'),
    ('Ausnahme: Der Vermieter kann nichts für die Verspätung.', 'kleine Karte „Ausnahme“ schiebt sich daneben'),
    ('Schick das jemandem, der zur Miete wohnt.', 'Handy mit Teilen-Pfeil, Karte fliegt hinein'),
    ('Und merk dir für den Januar:', 'Kalender Januar, zurück zum Brief'),
], 'Zwölf Monate nach Ende des Abrechnungszeitraums ist Schluss: Danach kann der Vermieter keine Nachzahlung mehr verlangen, außer er hat die Verspätung nicht zu vertreten (§ 556 Abs. 3 BGB).')

v('T1', 'C', 'Nebenkosten-Nachzahlung im Januar: zahlen oder nicht?', 'ZAHLEN ODER NICHT?', [
    ('Nachzahlung im Januar? Zahl nicht, bevor du ein Datum prüfst.', 'Brief mit Betrag, Hand stoppt vor dem Überweisen'),
    ('Die Lage: Der Vermieter will Geld für das Jahr zweitausendfünfundzwanzig.', 'Abrechnung „2025“ groß, Betrag pulsiert'),
    ('Schau, wann die Abrechnung bei dir angekommen ist.', 'Eingangsstempel mit Datum erscheint'),
    ('Fall eins: bis Silvester. Dann prüfst du sie ganz normal.', 'Weiche links „bis 31.12.“, Lupe'),
    ('Für Einwände hast du zwölf Monate ab Zugang.', 'Zähler 12 läuft unter dem linken Weg'),
    ('Fall zwei: erst nach Silvester. Dann ist die Nachforderung in der Regel ausgeschlossen.', 'Weiche rechts „nach 31.12.“, Betrag durchgestrichen'),
    ('Zahl nicht vorschnell. Weis schriftlich auf die Frist hin.', 'Stift schreibt kurzen Brief, „§ 556“ erscheint'),
    ('Das gilt, wenn dein Abrechnungsjahr das Kalenderjahr ist.', 'Kalenderblatt Januar bis Dezember, Haken'),
    ('Speicher dir das für den Januar.', 'Lesezeichen klappt über die zwei Wege'),
    ('Denn die Frage kommt jedes Jahr:', 'Jahreszahlen laufen, zurück zum Brief'),
], 'Kam die Abrechnung für 2025 bis 31.12.2026 an: prüfen, Einwände binnen zwölf Monaten. Kam sie später: Nachforderung in der Regel ausgeschlossen (§ 556 Abs. 3 BGB). Gilt, wenn das Abrechnungsjahr das Kalenderjahr ist.')

# ---- T2 Führerschein
v('T2', 'A', 'Führerschein: Schau in Feld 4a – hier läuft eine Frist', 'FELD 4a?', [
    ('Hol deinen Führerschein raus – in Feld vier a läuft eine Frist.', 'gezeichnete Führerscheinkarte dreht sich, Feld 4a leuchtet'),
    ('Feld vier a steht vorn: das Ausstellungsdatum. Welches Jahr steht bei dir?', 'Lupe auf 4a, Jahreszahl als „????“, Countdown-Ring'),
    ('Zwischen zweitausendzwei und zweitausendvier? Dann musst du bis zum neunzehnten Januar umtauschen.', 'Ergebnis-Karte „2002–2004: 19.01.2027“, Stempel'),
    ('Zweitausendfünf bis zweitausendsieben? Dann hast du ein Jahr länger.', 'zweite Karte „2005–2007: 19.01.2028“'),
    ('Deine Fahrerlaubnis bleibt. Getauscht wird nur die Karte, für rund fünfundzwanzig Euro.', 'alte Karte wandert in neue Karte, Preisschild 25 €'),
    ('Wer die Frist verpasst, riskiert zehn Euro Verwarnungsgeld.', 'Zettel „10 €“ klemmt hinter der Karte'),
    ('Schreib dein Jahr in die Kommentare.', 'Leiste mit allen Jahren 1999 bis 2012 und ihren Fristen'),
    ('Und falls du gerade nicht nachgeschaut hast:', 'Karte dreht sich zurück ins Startbild'),
], 'Kartenführerscheine von 2002 bis 2004 müssen bis 19.01.2027 getauscht sein, 2005 bis 2007 bis 19.01.2028. Das Jahr steht in Feld 4a. Vor 1953 Geborene haben Zeit bis 2033.', pause=(2, 2.5))

v('T2', 'B', 'Läuft dein Führerschein am 19. Januar ab? Der Beleg', 'GÜLTIG BIS 19.01.?', [
    ('Dein Führerschein gilt vielleicht nur bis zum neunzehnten Januar.', 'Führerscheinkarte, darüber tickt das Datum 19.01.'),
    ('Stimmt das wirklich? Der Beleg steht in der Fahrerlaubnis-Verordnung.', 'Beweis-Karte „FeV“ fährt ein'),
    ('Anlage acht e listet alle Fristen nach Ausstellungsjahr.', 'Tabelle baut sich Zeile für Zeile auf'),
    ('Für Karten aus zweitausendzwei bis zweitausendvier steht dort: neunzehnter Januar.', 'Zeile „2002 bis 2004 – 19. Januar 2027“ gelb markiert'),
    ('Das Jahr findest du vorn in Feld vier a.', 'Karte neben der Tabelle, Linie von 4a zur Zeile'),
    ('Wichtig: Getauscht wird nur das Dokument – deine Fahrerlaubnis bleibt.', 'Karte wird ersetzt, Symbol „Fahrerlaubnis“ bleibt stehen'),
    ('Keine Prüfung, kein Test. Du brauchst Foto, Ausweis und rund fünfundzwanzig Euro.', 'drei Symbole reihen sich: Foto, Ausweis, 25 €'),
    ('Wer zu spät tauscht, riskiert zehn Euro Verwarnungsgeld.', 'Zettel „10 €“'),
    ('Schick das deinen Eltern oder Großeltern.', 'Handy mit Teilen-Pfeil, zwei Kontakt-Kreise'),
    ('Und frag sie gleich:', 'Sprechblase, zurück zur Karte'),
], 'Fahrerlaubnis-Verordnung, Anlage 8e: Führerscheine mit Ausstellungsjahr 2002 bis 2004 sind bis 19.01.2027 umzutauschen. Die Fahrerlaubnis bleibt, nur das Dokument wird erneuert.')

v('T2', 'C', 'Führerschein jetzt tauschen oder warten? Drei Regeln', 'JETZT TAUSCHEN?', [
    ('Musst du deinen Führerschein jetzt tauschen? Ein Feld sagt es dir.', 'Karte in der Mitte, Weiche „JETZT“ und „SPÄTER“'),
    ('Schau vorn auf Feld vier a: das Ausstellungsjahr.', 'Lupe auf 4a'),
    ('Wenn dort zweitausendzwei bis zweitausendvier steht: jetzt handeln.', 'Weg links leuchtet rot „2002–2004“'),
    ('Deine Frist endet am neunzehnten Januar – buch früh einen Termin.', 'Kalender 19.01., Termin-Symbol'),
    ('Wenn dort zweitausendfünf bis zweitausendsieben steht: Du hast Zeit bis Januar zweitausendachtundzwanzig.', 'Weg Mitte gelb „2005–2007: 2028“'),
    ('Karte ab zweitausenddreizehn? Das Ablaufdatum steht in Feld vier b.', 'Weg rechts grün, Feld 4b leuchtet'),
    ('Mitbringen: Ausweis, biometrisches Foto, alter Führerschein.', 'Checkliste, drei Haken nacheinander'),
    ('Kosten: rund fünfundzwanzig Euro.', 'Preisschild 25 €'),
    ('Speicher dir die drei Regeln.', 'Lesezeichen klappt über die drei Wege'),
    ('Denn die Frage kommt wieder:', 'Jahreszahlen 2027, 2028, 2029 laufen durch'),
], 'Feld 4a zeigt das Ausstellungsjahr: 2002 bis 2004 bis 19.01.2027 tauschen, 2005 bis 2007 bis 19.01.2028. Mitbringen: Ausweis, biometrisches Foto, alter Führerschein; rund 25 Euro. Stammt der alte Führerschein von einer anderen Behörde, kommt eine Karteikartenabschrift dazu.')

# ---- T3 Thermostat
v('T3', 'B', 'Heizung auf 5 heizt nicht schneller – der Beweis', 'STUFE 5 = SCHNELLER?', [
    ('Stufe fünf heizt nicht schneller – sie kostet dich nur mehr.', 'Thermostatkopf dreht auf 5, Euro-Münzen steigen auf'),
    ('Der Beweis: Ein Thermostat ist ein Regler, kein Gaspedal.', 'Gaspedal wird durchgestrichen, Regler-Symbol'),
    ('Er hält eine Temperatur und drosselt, sobald sie erreicht ist.', 'Schnitt durchs Ventil, Stift drosselt den Zufluss'),
    ('Stufe drei heißt rund zwanzig Grad.', 'Skala: 3 = 20 °C rastet ein'),
    ('Jede Stufe mehr bedeutet etwa vier Grad dazu.', 'Skala wächst: 4 = 24 °C, 5 = 28 °C'),
    ('Stufe fünf steht also rechnerisch für etwa achtundzwanzig Grad.', 'Feld „5 = 28 °C“ färbt sich rot'),
    ('Schneller warm wird der Raum dadurch nicht, sagt die Verbraucherzentrale.', 'zwei Heizkörper nebeneinander, Stufe 3 und 5, Stoppuhr läuft gleich schnell'),
    ('Und jedes Grad mehr kostet rund sechs Prozent Heizenergie.', 'Zähler plus 6 % je Grad'),
    ('Schick das dem, der bei euch immer auf fünf dreht.', 'Handy mit Teilen-Pfeil, Hand am Thermostat'),
    ('Und sag dazu:', 'Sprechblase, Thermostat dreht zurück'),
], 'Ein Thermostat regelt die Zieltemperatur, nicht die Geschwindigkeit: Stufe 3 sind etwa 20 Grad, jede Stufe rund 4 Grad. Jedes Grad mehr kostet etwa 6 Prozent Heizenergie.')

v('T3', 'A', 'Schau auf deine Heizung: Was deine Zahl bedeutet', 'DEINE ZAHL?', [
    ('Schau auf deine Heizung: Eine Zahl kostet dich Geld.', 'Thermostatkopf groß, Zahlen 1 bis 5 drehen vorbei'),
    ('Am Thermostat stehen die Zahlen eins bis fünf.', 'Zahlen leuchten nacheinander auf'),
    ('Welche ist bei dir gerade eingestellt?', 'Zeiger wandert, „?“, Countdown-Ring'),
    ('Drei bedeutet rund zwanzig Grad.', 'Ergebnis-Karte „3 = 20 °C“'),
    ('Jede Stufe sind etwa vier Grad: Vier heißt also vierundzwanzig, fünf achtundzwanzig.', 'Karten „4 = 24 °C“ und „5 = 28 °C“ klappen auf'),
    ('Und jedes Grad mehr kostet rund sechs Prozent Heizenergie.', 'Zähler plus 6 % je Grad'),
    ('Von vier zurück auf drei sparst du also etwa ein Viertel.', 'Zeiger von 4 auf 3, Balken schrumpft um ein Viertel'),
    ('Im Wohnzimmer reichen laut Umweltbundesamt zwanzig Grad.', 'Wohnzimmer-Symbol, 20 °C, Haken'),
    ('Schreib deine Zahl in die Kommentare.', 'fünf Karten 1 bis 5 mit Temperaturen als Leiste'),
    ('Und bevor du weiterscrollst:', 'Thermostat dreht zurück ins Startbild'),
], 'Stufe 3 sind etwa 20 Grad, jede Stufe rund 4 Grad mehr oder weniger. Jedes Grad weniger spart etwa 6 Prozent Heizenergie. Richtwerte, je nach Ventil.', pause=(3, 2.5))

v('T3', 'C', 'Ein paar Tage weg: Heizung aus oder runter?', 'AUS ODER RUNTER?', [
    ('Du fährst zwei Tage weg: Heizung aus? Besser nicht ganz.', 'Koffer an der Tür, Hand am Thermostat zögert'),
    ('Hier ist die Regel vom Umweltbundesamt.', 'Beweis-Karte „Umweltbundesamt“'),
    ('Wenn du nur ein paar Stunden weg bist: runter auf achtzehn Grad.', 'Weiche links „Stunden: 18 °C“'),
    ('Das liegt zwischen Stufe zwei und drei.', 'Zeiger zwischen 2 und 3'),
    ('Wenn du ein paar Tage weg bist: runter auf etwa fünfzehn Grad.', 'Weiche rechts „Tage: 15 °C“'),
    ('Das ist knapp unter Stufe zwei.', 'Zeiger knapp unter 2'),
    ('Ganz aus ist keine gute Idee: In ausgekühlten Räumen droht Schimmel.', 'Thermostat auf Stern, Wand bekommt graue Flecken'),
    ('Und laut Verbraucherzentrale spart jedes Grad weniger rund sechs Prozent Heizenergie.', 'Zähler minus 6 % je Grad'),
    ('Speicher dir die zwei Zahlen: achtzehn und fünfzehn.', 'Lesezeichen, „18“ und „15“ groß'),
    ('Und beim nächsten Kofferpacken gilt wieder:', 'Koffer klappt zu, zurück zur Tür'),
], 'Umweltbundesamt: einige Stunden weg oder nachts etwa 18 Grad, wenige Tage weg etwa 15 Grad; zu wenig heizen erhöht die Schimmelgefahr. Die Verbraucherzentrale Hamburg rät bei längerer Abwesenheit, nicht unter 16 Grad zu gehen.')

# ---- T4 Haltbarkeit
v('T4', 'B', 'Abgelaufen? Nur ein Datum heißt wirklich wegwerfen', '2 DATEN – 1 ZÄHLT', [
    ('Nur ein Datum auf deinem Essen heißt wirklich: wegwerfen.', 'Joghurtbecher und Hackfleisch-Schale, zwei Datums-Etiketten'),
    ('Datum eins: mindestens haltbar bis.', 'Etikett 1 groß, Wortlaut wird getippt'),
    ('Bis dahin garantiert der Hersteller Geschmack, Geruch und Aussehen.', 'drei Symbole Zunge, Nase, Auge mit Haken'),
    ('Das Ernährungsministerium nennt es: Qualitätsdatum, kein Wegwerfdatum.', 'Beweis-Karte Ministerium, Zeile gelb markiert'),
    ('Abgelaufene Ware darf der Handel sogar weiter verkaufen.', 'Regal mit Preisschild „reduziert“'),
    ('Datum zwei: zu verbrauchen bis. Es steht auf Hackfleisch und frischem Fisch.', 'Etikett 2 groß, Schale und Fisch'),
    ('Nach diesem Tag gilt das Lebensmittel laut Verordnung als nicht sicher.', 'Beweis-Karte „EU 1169/2011 Art. 24“, Stempel rot'),
    ('Also: mindestens haltbar – prüfen. Zu verbrauchen bis – weg damit.', 'zwei Spalten: Lupe links, Tonne rechts'),
    ('Schick das jemandem, der alles am Stichtag wegwirft.', 'Handy mit Teilen-Pfeil, Mülleimer mit Fragezeichen'),
    ('Und beim nächsten Blick in den Kühlschrank:', 'Kühlschranktür geht auf, zurück zu den Etiketten'),
], '„Mindestens haltbar bis“ ist ein Qualitätsdatum: danach prüfen. „Zu verbrauchen bis“ ist eine Grenze: Danach gilt die Ware laut EU-Verordnung 1169/2011 als nicht sicher.')

v('T4', 'A', 'Kühlschrank-Test: Welches Datum steht auf deiner Packung?', 'NOCH ESSBAR?', [
    ('Nimm eine Packung aus dem Kühlschrank: Darfst du das noch essen?', 'Kühlschrank geht auf, Packung springt in die Hand'),
    ('Such das Datum. Lies die zwei, drei Wörter davor.', 'Lupe auf Etikett, Wörter als „… … bis“, Countdown-Ring'),
    ('Steht da: mindestens haltbar bis? Dann ist das kein Wegwerfdatum.', 'Ergebnis-Karte 1 grün'),
    ('Danach gilt: anschauen, riechen, probieren.', 'Auge, Nase, Löffel nacheinander'),
    ('Steht da: zu verbrauchen bis? Dann ist es eine echte Grenze.', 'Ergebnis-Karte 2 rot'),
    ('Nach diesem Tag gilt die Ware laut EU-Verordnung als nicht sicher.', 'Beweis-Karte „Art. 24“, Stempel'),
    ('Typisch dafür: Hackfleisch, frischer Fisch, vorgeschnittener Salat.', 'drei Schalen reihen sich auf'),
    ('Schreib in die Kommentare, was auf deiner Packung stand.', 'beide Ergebnis-Karten nebeneinander'),
    ('Und beim nächsten Griff ins Fach:', 'Hand greift erneut in den Kühlschrank'),
], 'Steht „mindestens haltbar bis“ drauf: nach dem Datum anschauen, riechen, probieren. Steht „zu verbrauchen bis“ drauf: danach nicht mehr essen. Das Mindesthaltbarkeitsdatum gilt nur ungeöffnet.', pause=(2, 2.5))

v('T4', 'C', 'Datum abgelaufen: essen oder wegwerfen? Die Regel', 'ESSEN ODER WEG?', [
    ('Essen oder weg? Zwei Wörter auf deiner Packung entscheiden.', 'Joghurtbecher über dem Mülleimer, Hand stoppt'),
    ('Die Lage: Das Datum war gestern.', 'Etikett mit gestrigem Datum, Kalenderblatt'),
    ('Wenn dort mindestens haltbar bis steht: nicht wegwerfen.', 'Weiche links grün'),
    ('Drei Schritte: anschauen, riechen, probieren.', 'Auge, Nase, Löffel'),
    ('Schimmel, unangenehmer Geruch oder Prickeln auf der Zunge: Dann weg.', 'drei Warnzeichen, Tonne klappt auf'),
    ('Wenn dort zu verbrauchen bis steht: nicht mehr essen.', 'Weiche rechts rot'),
    ('Das gilt für Hackfleisch, frischen Fisch und vorgeschnittenen Salat.', 'drei Schalen'),
    ('Laut EU-Verordnung gilt solche Ware nach dem Tag als nicht sicher.', 'Beweis-Karte „Art. 24“'),
    ('Speicher dir die zwei Regeln: mindestens – prüfen, verbrauchen – weg.', 'Lesezeichen über zwei Spalten'),
    ('Denn morgen stehst du wieder vor dem Kühlschrank:', 'Kühlschranktür, zurück zum Becher'),
], '„Mindestens haltbar bis“ abgelaufen: prüfen (Schimmel, unangenehmer Geruch, säuerlicher Geschmack oder Prickeln auf der Zunge sind Warnzeichen). „Zu verbrauchen bis“ abgelaufen: nicht mehr essen.')

# ---- T5 Tannenbaum
v('T5', 'C', 'Tannenbaum ragt aus dem Auto: Fahne ja oder nein?', 'MEHR ALS 1 METER?', [
    ('Dein Baum ragt über einen Meter raus? Ohne Fahne zahlst du.', 'Auto von der Seite, Baumspitze ragt hinten raus, Maßband'),
    ('Die Lage: Die Spitze schaut hinten aus dem Kofferraum.', 'Kofferraumklappe offen, Gurt'),
    ('Wenn sie höchstens einen Meter übersteht: keine Fahne nötig.', 'Maßband bis 1 m grün, Haken'),
    ('Wenn es mehr als ein Meter ist: Eine hellrote Fahne muss dran.', 'Maßband über 1 m rot, Fahne klappt auf'),
    ('Mindestens dreißig mal dreißig Zentimeter.', 'Fahne mit Maßpfeilen 30 x 30'),
    ('Ohne Fahne: fünfundzwanzig Euro.', 'Zettel „25 €“'),
    ('Wenn es dunkel ist: dazu eine rote Leuchte und ein Rückstrahler.', 'Bild wird dunkel, rote Leuchte geht an'),
    ('Und mehr als eineinhalb Meter gehen nur auf Strecken bis hundert Kilometer.', 'Maßband 1,50 m, Streckenleiste „bis 100 km: bis 3 m“'),
    ('Speicher dir das vor dem Baumkauf.', 'Lesezeichen über dem Maßband'),
    ('Denn an der Verkaufsstelle fragst du dich wieder:', 'Baumverkauf, zurück zum Auto'),
], 'Mehr als 1 Meter Überstand nach hinten: hellrote Fahne, mindestens 30 x 30 cm (§ 22 StVO). Höchstens 1,50 m, auf Strecken bis 100 km bis 3 m. Im Dunkeln zusätzlich rote Leuchte und Rückstrahler.')

v('T5', 'B', 'Tannenbaum im Auto: Zwei Zahlen aus der StVO', '1 m · 1,50 m', [
    ('Zwei Zahlen entscheiden, ob dein Tannenbaum-Transport Geld kostet.', 'Auto mit Baum, zwei leere Zahlenfelder'),
    ('Sie stehen in der Straßenverkehrs-Ordnung, Paragraf zweiundzwanzig.', 'Beweis-Karte „§ 22 StVO“'),
    ('Zahl eins: ein Meter.', 'Feld 1 füllt sich „1 m“, Maßband'),
    ('Ragt die Ladung weiter über die Rückstrahler hinaus, muss eine hellrote Fahne dran.', 'Satz markiert, Rückstrahler blinkt, Fahne erscheint'),
    ('Mindestens dreißig mal dreißig Zentimeter. Fehlt sie: fünfundzwanzig Euro.', 'Fahne 30 x 30, Zettel „25 €“'),
    ('Zahl zwei: ein Meter fünfzig.', 'Feld 2 füllt sich „1,50 m“'),
    ('Weiter darf der Baum nicht rausschauen – außer auf Strecken bis hundert Kilometer.', 'Maßband rot ab 1,50 m, Zusatz „bis 100 km: 3 m“'),
    ('Nach vorn darf er beim Auto gar nicht überstehen.', 'Baum vorn über Motorhaube, durchgestrichen'),
    ('Schick das dem, der bei euch den Baum holt.', 'Handy mit Teilen-Pfeil, Autoschlüssel'),
    ('Und gib ihm mit auf den Weg:', 'Auto fährt los, zurück zu den Zahlenfeldern'),
], '§ 22 StVO: Ladung darf hinten bis 1,50 m überstehen (bis 100 km Strecke bis 3 m). Ab mehr als 1 m über die Rückstrahler hinaus braucht sie eine hellrote Fahne, 30 x 30 cm.')

v('T5', 'A', 'Drei Tannenbäume im Auto: Welcher braucht eine Fahne?', 'WELCHER KOSTET 25 €?', [
    ('Drei Tannenbäume im Auto: Erkennst du, welcher Geld kostet?', 'drei Autos untereinander, Bäume ragen verschieden weit raus'),
    ('Baum eins ragt achtzig Zentimeter raus. Baum zwei: ein Meter zwanzig.', 'Maßpfeile 0,80 m und 1,20 m erscheinen'),
    ('Baum drei: ein Meter achtzig. Wer braucht eine Fahne?', 'Maßpfeil 1,80 m, drei „?“, Countdown-Ring'),
    ('Baum eins ist in Ordnung: Bis ein Meter geht es ohne Fahne.', 'Auto 1 grüner Haken'),
    ('Baum zwei braucht eine hellrote Fahne – sonst fünfundzwanzig Euro.', 'Auto 2: Fahne klappt auf, Zettel „25 €“'),
    ('Baum drei geht nur auf Strecken bis hundert Kilometer – und nur mit Fahne.', 'Auto 3: Fahne und Streckenleiste „bis 100 km“'),
    ('Schreib in die Kommentare: Wie viele hattest du richtig?', 'Ergebnis-Karten „0“, „1“, „2“, „3“'),
    ('Und bevor du deinen Baum holst:', 'drei Autos fahren ab, zurück ins Startbild'),
], 'Bis 1 Meter Überstand keine Fahne, darüber hellrote Fahne (30 x 30 cm), mehr als 1,50 m nur auf Strecken bis 100 km (§ 22 StVO).', pause=(3, 3.0))

# ---- T6 Münzen
v('T6', 'C', 'Mit Kleingeld zahlen: Ab wann darf die Kasse ablehnen?', 'ÜBER 50 MÜNZEN?', [
    ('Zahlst du mit Münzen? Über fünfzig darf die Kasse ablehnen.', 'Münzglas kippt auf Kassenband, Zähler läuft'),
    ('Die Lage: Dein Glas mit Münzen ist voll.', 'volles Glas, Münzen bis zum Rand'),
    ('Wenn du höchstens fünfzig Münzen hinlegst: Die Regel greift nicht.', 'Weiche links, Zähler stoppt bei 50, grün'),
    ('Wenn es mehr sind: Niemand muss sie annehmen, egal bei welchem Betrag.', 'Weiche rechts, Zähler 51 rot, Hand hebt sich'),
    ('Das steht in der Euro-Verordnung der EU.', 'Beweis-Karte „VO (EG) 974/98, Art. 11“'),
    ('Dann lieber zur Bundesbank: Sie muss Münzen in jeder Menge annehmen.', 'Gebäude-Symbol, Münzen fließen hinein'),
    ('Ihre Filialen wechseln kleine Mengen direkt in Scheine.', 'Münzstapel wird zu Schein'),
    ('Größere Mengen nimmt sie gegen Quittung an und zählt später.', 'Quittung wird gestempelt, Zählmaschine läuft'),
    ('Speicher dir die Zahl fünfzig.', 'Lesezeichen, große „50“'),
    ('Denn beim nächsten vollen Glas gilt wieder:', 'Glas füllt sich erneut, zurück zur Kasse'),
], 'Mehr als 50 Münzen bei einer Zahlung muss niemand annehmen (Art. 11 Verordnung (EG) Nr. 974/98). Die Bundesbank nimmt Münzen in unbegrenzter Zahl; ihre Filialen wechseln kleine Mengen direkt.')

v('T6', 'B', '50 Münzen: Mehr muss keine Kasse annehmen – der Beleg', 'MAX. 50 MÜNZEN', [
    ('Fünfzig Münzen – mehr muss keine Kasse von dir annehmen.', 'Münzen stapeln sich, Zähler stoppt hart bei 50'),
    ('Kein Scherz der Kassiererin. Das ist EU-Recht.', 'Kassen-Symbol, EU-Sternenkranz als Skizze'),
    ('Der Beleg: die Euro-Verordnung von neunzehnhundertachtundneunzig, Artikel elf.', 'Beweis-Karte „VO (EG) Nr. 974/98, Art. 11“'),
    ('Dort steht: Niemand ist verpflichtet, mehr als fünfzig Münzen pro Zahlung anzunehmen.', 'Satz gelb markiert, „fünfzig“ groß'),
    ('Es zählt die Anzahl, nicht der Betrag.', 'Waage: Stückzahl schlägt Eurobetrag'),
    ('Schon bei einundfünfzig Ein-Cent-Stücken darf die Kasse Nein sagen.', '51 Cent-Münzen, Summe „0,51 €“, rotes Kreuz'),
    ('Eine Ausnahme nennt das deutsche Münzgesetz: die Bundesbank.', 'zweite Karte „Münzgesetz § 3“'),
    ('Sie muss Münzen in jeder Menge annehmen oder umtauschen.', 'Münzen fließen ins Gebäude, Schein kommt heraus'),
    ('Schick das jemandem mit einem vollen Sparschwein.', 'Handy mit Teilen-Pfeil, Sparschwein'),
    ('Und nenn ihm gleich die Regel:', 'Sparschwein wackelt, zurück zum Zähler'),
], 'Art. 11 der Euro-Verordnung (EG) Nr. 974/98: Niemand außer der ausgebenden Behörde muss mehr als 50 Münzen bei einer Zahlung annehmen. Es zählt die Stückzahl, nicht der Betrag.')

v('T6', 'A', 'Zähl dein Kleingeld: Wo liegt die Grenze an der Kasse?', 'ZÄHL NACH!', [
    ('Zähl die Münzen in deinem Geldbeutel: Mehr als fünfzig?', 'Geldbeutel klappt auf, Münzen rollen heraus, Zähler'),
    ('Dann rate: Bei wie vielen Münzen liegt die Grenze an der Kasse?', 'Kasse, Schranke senkt sich, „?“'),
    ('Zwanzig, fünfzig oder hundert?', 'drei Antwort-Karten, Countdown-Ring'),
    ('Die Antwort: fünfzig.', 'Karte „50“ springt nach vorn, Blitz'),
    ('Mehr Münzen muss bei einer Zahlung niemand annehmen.', 'Schranke fällt bei Münze 51'),
    ('Es zählt die Anzahl, nicht der Betrag – das regelt die EU.', 'Beweis-Karte „VO (EG) 974/98, Art. 11“'),
    ('Einundfünfzig Ein-Cent-Stücke darf die Kasse also ablehnen.', '51 Cent-Münzen, „0,51 €“, rotes Kreuz'),
    ('Der Rest? Die Bundesbank nimmt Münzen in jeder Menge.', 'Münzen fließen ins Gebäude-Symbol'),
    ('Schreib in die Kommentare: Wie viele Münzen hast du gezählt?', 'Zähler mit „??“'),
    ('Und falls du noch nicht gezählt hast:', 'Geldbeutel klappt wieder auf'),
], 'Die Grenze liegt bei 50 Münzen pro Zahlung: Mehr muss niemand annehmen (Art. 11 Verordnung (EG) Nr. 974/98). Die Bundesbank nimmt Münzen in unbegrenzter Zahl.', pause=(3, 2.5))

# ---- T7 Ausweis
v('T7', 'C', 'Ausweis abgelaufen: Was du jetzt tun musst', 'ABGELAUFEN?', [
    ('Dein Ausweis ist abgelaufen? Dann droht dir ein Bußgeld.', 'gezeichneter Ausweis, Feld „gültig bis“ rot, Bußgeld-Zettel'),
    ('Die Lage: Auf deinem Personalausweis steht ein Datum von gestern.', 'Datum rot, Kalenderblatt'),
    ('Wenn du keinen gültigen Reisepass hast: Beantrag sofort einen neuen.', 'Weiche links rot, Antrags-Symbol'),
    ('Denn ab sechzehn musst du einen gültigen Ausweis besitzen.', 'Beweis-Karte „PAuswG § 1“, „16“'),
    ('Wer keinen hat, begeht eine Ordnungswidrigkeit.', 'Stempel „§ 32“'),
    ('Dreitausend Euro sind der gesetzliche Höchstbetrag – die Behörde entscheidet.', 'Skala 0 bis 3.000 €, Zeiger pendelt'),
    ('Wenn dein Reisepass noch gilt: Die Pflicht ist erfüllt.', 'Weiche rechts grün, Reisepass mit Haken'),
    ('Und dabeihaben musst du den Ausweis laut Gesetz nicht.', 'Ausweis bleibt in der Schublade, Haken'),
    ('Speicher dir das und prüf dein Datum.', 'Lesezeichen über beiden Wegen'),
    ('Denn die Frage stellt sich alle paar Jahre:', 'Jahreszahlen laufen, zurück zum Ausweis'),
], 'Ab 16 musst du einen gültigen Ausweis besitzen (§ 1 Personalausweisgesetz); ein gültiger Reisepass reicht auch. Ohne gültigen Ausweis droht ein Bußgeld, der Höchstbetrag liegt bei 3.000 Euro (§ 32).')

v('T7', 'B', 'Ausweis immer dabeihaben? Das steht wirklich im Gesetz', 'DABEIHABEN? NEIN.', [
    ('Du musst deinen Ausweis nicht dabeihaben – nur besitzen.', 'Ausweis in der Hosentasche, wandert in die Schublade'),
    ('Muss er wirklich immer in der Tasche stecken?', 'Sprechblase „immer dabei?“'),
    ('Der Beleg steht im Personalausweisgesetz, Paragraf eins.', 'Beweis-Karte „PAuswG § 1“'),
    ('Dort steht: Ab sechzehn musst du einen gültigen Ausweis besitzen.', '„besitzen“ gelb markiert'),
    ('Und ihn vorlegen, wenn eine berechtigte Behörde es verlangt.', '„vorlegen“ markiert, Behörden-Symbol'),
    ('Vom ständigen Mitführen steht dort nichts.', 'Lupe sucht im Text, findet nichts, „0 Treffer“'),
    ('Ein gültiger Reisepass erfüllt die Pflicht übrigens auch.', 'Reisepass neben Ausweis, Gleichheitszeichen'),
    ('Aber Achtung: Wer ihn auf Verlangen nicht rechtzeitig vorlegt, riskiert ein Bußgeld.', 'Behörden-Symbol, Uhr, Stempel „§ 32“'),
    ('Schick das jemandem, der dir das nicht glaubt.', 'Handy mit Teilen-Pfeil'),
    ('Und für alle Zweifler noch einmal:', 'Beweis-Karte dreht sich, zurück zur Schublade'),
], '§ 1 Personalausweisgesetz verlangt, einen gültigen Ausweis zu besitzen und auf Verlangen vorzulegen. Von Mitführen steht dort nichts. Ausnahme bei der Arbeit: In Branchen wie Bau oder Gastronomie müssen Beschäftigte ein Ausweispapier mitführen (§ 2a Schwarzarbeitsbekämpfungsgesetz).')

v('T7', 'A', 'Wetten, du kennst das Ablaufdatum deines Ausweises nicht?', 'GÜLTIG BIS …?', [
    ('Wetten, du kennst das Ablaufdatum deines Ausweises nicht?', 'Ausweis verdeckt, Feld „gültig bis“ als „??.??.????“'),
    ('Sag es laut: Monat und Jahr.', 'Sprechblase mit leerem Datum'),
    ('Jetzt hol ihn raus: Feld gültig bis.', 'Ausweis dreht sich um, Feld leuchtet, Countdown-Ring'),
    ('Richtig gelegen – oder daneben?', 'zwei Ergebnis-Karten „RICHTIG“ und „DANEBEN“'),
    ('Ab sechzehn musst du einen gültigen Ausweis besitzen.', 'Beweis-Karte „PAuswG § 1“'),
    ('Abgelaufen und kein gültiger Reisepass? Das ist eine Ordnungswidrigkeit.', 'Datum rot, Stempel „§ 32“'),
    ('Die Obergrenze fürs Bußgeld: dreitausend Euro.', 'Skala bis 3.000 €'),
    ('Läuft er bald ab? Dann kümmere dich rechtzeitig um einen neuen.', 'Kalender, Antrags-Symbol vor dem Ablaufdatum'),
    ('Schreib in die Kommentare: richtig geraten oder daneben?', 'beide Ergebnis-Karten'),
    ('Und frag gleich den Nächsten:', 'Ausweis wird weitergereicht, zurück ins Startbild'),
], 'Ab 16 musst du einen gültigen Ausweis besitzen; ein gültiger Reisepass reicht auch (§ 1 Personalausweisgesetz). Der Höchstbetrag fürs Bußgeld liegt bei 3.000 Euro (§ 32).', pause=(3, 3.0))

# ---------------------------------------------------------------- Rotation (zyklisch): Tag d -> A: Thema d, B: Thema d+2, C: Thema d+4; Slots rotieren täglich
SLOTS = ['11:30', '17:30', '20:00']
SLOT_FOLGE = [('A', 'B', 'C'), ('B', 'C', 'A'), ('C', 'A', 'B')]   # Tag 1, 2, 3, dann von vorn


def rotation():
    out = []
    for d in range(1, 8):
        thema = {'A': f'T{(d - 1) % 7 + 1}', 'B': f'T{(d + 1) % 7 + 1}', 'C': f'T{(d + 3) % 7 + 1}'}
        for slot, f in zip(SLOTS, SLOT_FOLGE[(d - 1) % 3]):
            out.append(dict(tag=d, slot=slot, format=f, thema=thema[f], id=f'E1-{thema[f]}-{f}'))
    return out


# Start am Fr 04.12.2026 erst ab 17:30 (Lukas, 04.12. 09:19: 11:30 lief schon im alten Format).
# Alles rückt einen Tag vor; das Video aus Slot Tag 1 11:30 wandert in den frei gewordenen Slot Tag 8 11:30 (gleicher Slot, Abstand zum Thema ≥ 2 Tage).
VERSCHIEBUNG = {'E1-T1-A': (8, '11:30')}
