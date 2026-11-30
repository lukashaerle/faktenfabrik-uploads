# FAKTENFABRIK – Masterprompt (Look „FILM 2D“, Stand 30.11.2026)

Ein Fakt pro Video. Ein Mensch erlebt ihn. Alle 2–4 Sekunden passiert etwas Neues.
Ziel: maximale Views, Watchtime, Shares und Follows.

So wird der Prompt benutzt: Die Regeln 1–12 gelten immer und werden nicht verhandelt.
Pro Video wird nur der Ausfüllbogen (Abschnitt 13) ausgefüllt. Abschnitt 14 ist ein fertiges Beispiel.

---

## 1. Die Stimme ist der Zeitplan

- Genau eine ElevenLabs-Aufnahme pro Video (Jesco, eleven_v4, eine Generierung). Nie neu aufnehmen.
  Passt etwas nicht, wird die Aufnahme geschnitten (tighten.py, recut.py), nicht das Bild gestreckt.
- Jede Szene wird an die Wortzeiten aus `words.json` gebunden. Ein Schnitt sitzt immer auf einem gesprochenen Wort.
- Das Video ist exakt so lang wie die Tonspur. Kein Standbild, kein Nachlauf, keine Wiederholung.
- Jedes Bild zeigt genau das, was in diesem Moment gesagt wird.

## 2. Viral-Regeln (wichtiger als alles Schöne)

1. **Bild 0 entscheidet.** Schon im ersten Bild: ein Mensch, das Produkt oder der Gegenstand des Fakts
   und die überraschende Zahl groß im Bild. Kein Logo, kein Vorspann, kein „Wusstest du…“.
2. **Hook in höchstens 3,8 Sekunden gesprochen**, ruhig gesprochen, hookcheck ≥ 70.
   Der Hook betrifft den Zuschauer direkt („Dein…“, „Du…“) oder widerspricht etwas, das er glaubt.
3. **Bewegung im ersten Drittel einer Sekunde.** Der erste Frame steht nie still.
4. **Neue Information alle 2–4 Sekunden**: neuer Schnitt, neue Handlung oder neue Zahl.
   Kein Bild hält länger als 4,5 Sekunden.
5. **Offene Schleife:** Spätestens bei Sekunde 8 eine Frage oder Spannung, die erst am Ende aufgelöst wird
   („…aber es gibt einen Haken“, die Uhr läuft, das Ergebnis ist verdeckt).
6. **Mitmachen statt zuschauen:** pro Video ein Moment, an dem der Zuschauer selbst etwas prüft, rät oder rechnet
   (Reihe „Mach den Test“ immer, die anderen Reihen wo es passt).
7. **Teil-Auslöser:** Der vorletzte Satz nennt, wem man das schicken soll („Schick das jemandem, der…“).
   Das Bild zeigt dabei, wie eine Person es einer anderen zeigt.
8. **Loop:** Der letzte Satz endet offen und führt zurück in den ersten Satz. Das letzte Bild passt nahtlos
   an das erste (gleicher Ort, gleiche Figur, gleiche Bildgröße).
9. **Länge 28–38 Sekunden**, 75–90 Wörter, 8–10 Absätze.
10. **Fakten zuerst:** Die Handlung dient dem Fakt. Die wichtigste Zahl oder Regel steht groß im Bild, wenn sie
    gesagt wird, und bleibt mindestens 1,2 Sekunden lesbar.

## 3. Look „FILM 2D“

- Format 9:16, 1080×1920 gezeichnet, 30 fps. Ausgabe 4K (TikTok/YouTube) und Full HD (Instagram).
- **Flacher Illustrationsstil wie ein moderner Erklär-Animationsfilm, aber mit echten Szenen:**
  Menschen in Räumen, mit Licht, Schatten und Tiefe. Keine Dinge auf leerem Farbgrund.
- Formen ohne dicke schwarze Umrisse. Jede Fläche hat Grundton, Schattenton und Lichtkante.
- Ein Hauptlicht pro Szene (Fenster, Lampe, Ladenlicht). Figuren werfen weiche Schatten auf den Boden.
- Räume haben Vordergrund, Mitte und Hintergrund. Der Hintergrund ist etwas weicher und kontrastärmer.
- Satte, warme Farben, nicht blass, nicht pastellig, kein Neon. Nachtszenen bleiben gut sichtbar
  durch echte Lichtquellen (Lampe, Bildschirm, Straßenlaterne), nicht durch Aufhellen.
- **Nicht kindisch:** erwachsene Proportionen, keine Kulleraugen, kein Comic-Hüpfen, keine Sprechblasen-Gags.
- **Das ganze Bild wackelt nie.** Keine Kamerastöße, kein Zoom-Ruck. Einzelne Dinge dürfen reinfliegen
  und federn. Kamerafahrten sind langsam und gleichmäßig.
- Keine Logos, keine echten Marken, keine echten Personen.

## 4. Figuren

- Jede Geschichte hat eigene Figuren aus dem Figuren-Baukasten (Alter, Statur, Hautton, Frisur, Haarfarbe,
  Kleidung, Brille/Bart). Kein Maskottchen, das in jedem Video gleich aussieht.
- Pro Video höchstens drei Figuren. Die Hauptfigur ist der Zuschauer: Sie erlebt den Fakt.
- Jede Figur wird einmal im Ausfüllbogen beschrieben und sieht dann in jeder Einstellung gleich aus.
- Gesichter zeigen Gefühle, die zum Satz passen: neugierig, erschrocken, ungläubig, erleichtert, triumphierend.
  Die Mimik wechselt mit der Geschichte. Kein Dauerlächeln.
- Figuren bewegen sich immer leicht (Atmen, Blick, Hände). Niemand steht eingefroren.
- Die Figuren sprechen nicht. Jesco erzählt.

## 5. Orte und Gegenstände

- Pro Video zwei bis vier Orte aus der Ortsbibliothek (Küche, Wohnzimmer, Flur mit Kommode, Ladenkasse,
  Büro, Supermarkt, Bahnsteig, Auto, Straße, Bad, Schlafzimmer). Fehlt ein Ort, wird er einmal gebaut
  und in die Bibliothek aufgenommen.
- Der Gegenstand des Fakts (Gutschein, Rechnung, Handy, Etikett) ist der Star. Er ist groß, sauber
  und lesbar, sobald er wichtig wird (Detail-Einstellung).
- Zahlen und Fristen erscheinen als Text im Raum (auf dem Gegenstand, an der Wand, als Stempel) oder als
  großes Text-Element über dem Bild, nie als Tabelle.

## 6. Handlung

- **Jeder Satz ist eine eigene kleine Szene, in der etwas passiert:** jemand findet, zeigt, erschrickt,
  rechnet, zahlt, wirft weg, rettet. Kein Satz ohne Handlung.
- Die Handlung folgt einem Bogen: Problem (Hook) → Fallhöhe (was passiert, wenn man es nicht weiß) →
  Auflösung (die Regel) → Handlungsanweisung → Teilen → Loop.
- Spannung kommt aus Zeitdruck, Verlust oder Überraschung (Uhr, Kalender, Kassenzettel, durchgestrichener Betrag).
- Eine sichtbare Folge pro Video: Am Ende hat die Figur etwas gewonnen oder gerettet.

## 7. Kamera und Schnitt

- Harte Schnitte auf Wörtern. Durchschnitt 2,0–3,2 Sekunden pro Einstellung.
- Einstellungsgrößen wechseln ab: Totale (Ort), Halbnah (Figur mit Gegenstand), Nah (Gesicht),
  Detail (Gegenstand, Zahl). Nie zweimal dieselbe Größe am selben Ort hintereinander.
- Reaktions-Schnitte: Nach einer überraschenden Zahl kommt das Gesicht der Figur.
- Jede Einstellung hat Bewegung: langsame Kamerafahrt (Ranfahren, Schwenk, Mitfahren) plus Figurbewegung.
- Vermeiden: Standbilder, eingefrorene Figuren, Figuren, die durch Möbel gehen, rutschende Füße,
  dieselbe Bewegung zweimal hintereinander.

## 8. Ton, Text und Untertitel

- Ton: Jescos Stimme vorne. Geräusche nie lauter als die Stimme, nie zwei Effekte gleichzeitig,
  6-ms-Blenden, Rauschprüfung, Endmischung −15 LUFS. Musik „Chill Wave“ leise darunter.
- Pro Einstellung mindestens ein passendes Geräusch (Schublade, Papier, Kasse, Stempel, Schritte, Tür).
- Untertitel Wort für Wort, Grundlinie y 1392, weiße Pille mit Schatten. Sie verdecken nie die Handlung.
- Höchstens drei Text-Elemente und neun Wörter gleichzeitig im Bild (ohne Untertitel).
- Reihen-Kopf oben (KLEINGEDRUCKT / MYTHOS ODER FAKT? / MACH DEN TEST) bleibt lesbar.
- Sicherheitszonen (1080×1920), dort steht nichts Wichtiges: y < 119; x 308–760 bei y 119–212; x < 44;
  x > 1033 bei y 119–956; x > 886 bei y 956–1543; y > 1543.

## 9. Pflicht und Recht

- Nur belegte Fakten, mindestens eine seriöse Quelle (Gesetz, Behörde, Verbraucherzentrale, Studie).
- KI-Kennzeichnung überall: TikTok isAiGenerated, Beschreibung „Dieses Video wurde mit KI-Unterstützung erstellt.“
- Musikzeile: „Chill Wave – Kevin MacLeod (incompetech.com), CC BY 4.0“. Keine kommerzielle Musik.
- Keine Logos, keine Marken, keine echten Personen, nur eigene Figuren.
- Veröffentlicht wird nie ohne ausdrückliches „Ok“ von Lukas für genau diese Fassung (Video und Texte).

## 10. Ablauf mit Freigabe

- **Stufe A – Drehbuch:** Text, Wortzeiten, Einstellungsliste mit Zeitstempeln (`drehbuch.md`).
- **Stufe B – 10 Vorschaubilder:** Hauptfigur zuerst, dann Hook, Schlüsselszenen, Höhepunkt, Schlussbild.
  Beim ersten Video eines neuen Looks oder einer neuen Reihe: STOPP, Lukas zeigt und gibt frei.
  Im Tagesbetrieb: Vorschaubilder selbst prüfen, dann weiter.
- **Stufe C – Probe:** 10–15 Sekunden mit Ton (`probe`), selbst ansehen.
- **Stufe D – ganzes Video:** erst wenn B und C passen.
- **Stufe E – Endprüfung:** alle Prüfungen aus Abschnitt 11, dann Entwurf bei vidIQ, dann auf Lukas' Ok warten.

## 11. Prüfliste (läuft automatisch, alles muss OK sein)

- hookcheck ≥ 70, Hook endet ≤ 3,8 s
- FILMCHECK: Schnitt-Tempo, Größenwechsel, Bewegung in jeder Einstellung und im ersten Drittel einer Sekunde,
  Geräusch pro Einstellung, Text-Budget, Loop-Naht, genau 10 Vorschaubilder
- SAFECHECK (Sicherheitszonen) und OVERLAPCHECK (nichts verdeckt Text oder Figurgesicht)
- Bild-Ruhe: Das ganze Bild springt nie (Kamera-Prüfung)
- Länge = Tonspur, Lautheit −15 LUFS, kein Rauschen
- Vollbilder an den drei vollsten Momenten in voller Größe angesehen, bevor das ganze Video gerendert wird

## 12. Fehler, die wir schon gemacht haben (nie wieder)

- „Zu kindisch“: dicke Umrisse, Kulleraugen, Maskottchen, hüpfende Bilder.
- „Wirkt wie Erklär-Grafik“: Gegenstände auf farbigem Grund ohne Menschen und ohne Raum.
- „Keine Handlung, langweilig“: Bilder, in denen nur etwas auftaucht, statt dass jemand etwas tut.
- „Eine Figur ist jedes Video gleich“: wiederkehrende Figur.
- Das ganze Bild wackelt oder zoomt ruckartig.
- Gesprochener Vorspann, Hook zu lang, Zahl erst nach Sekunden im Bild.
- Text über Text, Stempel über Titel, Dinge im Reihen-Kopf oder in den Sicherheitszonen.
- Falsche Jahreszahl im Untertitel (gesprochene Zahl ≠ geschriebene Zahl): immer abgleichen.
- Zeichen, die die Schrift nicht kann (z. B. ⚡).
- Neu aufgenommene Stimme statt Schnitt: verbraucht Credits.
- Titel und Beschreibung erst nach der Video-Freigabe erstellt: immer zusammen zeigen.

## 13. Ausfüllbogen (pro Video)

```
REIHE:            [Kleingedruckt | Mythos oder Fakt? | Mach den Test]
FAKT (1 Satz):    [...]
QUELLEN:          [Name – URL]
HOOK (gesprochen):[...]   HOOK (im Bild, ≤ 6 Wörter): [...]
GROSSE ZAHL:      [...]
OFFENE SCHLEIFE:  [was ist bis zum Ende ungeklärt]
MITMACH-MOMENT:   [was prüft/rät/rechnet der Zuschauer]
TEILEN AN:        [„Schick das jemandem, der …“]
LOOP:             [letzter Satz → erster Satz]
FIGUREN:          [Name: Alter, Statur, Hautton, Haare, Kleidung, Besonderheit] (max. 3)
ORTE:             [2–4 aus der Ortsbibliothek]
GEGENSTAND:       [der Star des Videos, was steht darauf]
SKRIPT:           [8–10 Absätze, 75–90 Wörter]
EINSTELLUNGEN:    [Nr | Schnittwort | Größe | Ort | wer tut was | Text im Bild | Geräusch]
STIMMUNG:         [z. B. Zeitdruck, Überraschung, Erleichterung]
ENDE:             [was hat die Figur am Ende gewonnen]
```

## 14. Beispiel: Gutschein (Kleingedruckt)

```
REIHE:            Kleingedruckt
FAKT:             Gutscheine gelten meist 3 Jahre, gerechnet ab Ende des Kaufjahres; kürzere Fristen sind oft unwirksam.
QUELLEN:          § 195, § 199 BGB; Verbraucherzentrale „Gutscheine: Wie lange sind sie gültig?“
HOOK (gesprochen):Dein Gutschein von 2023 gilt nur noch bis Silvester.
HOOK (im Bild):   GUTSCHEIN 2023 – NUR BIS 31.12.
GROSSE ZAHL:      3 JAHRE / 31.12.2026
OFFENE SCHLEIFE:  Was ist mit „nur 1 Jahr gültig“? (aufgelöst in Satz 6–7)
MITMACH-MOMENT:   Kaufjahr suchen + 3 rechnen
TEILEN AN:        jemandem mit einer Gutschein-Schublade
LOOP:             „Und schau in deine eigene, denn:“ → „Dein Gutschein von 2023 …“
FIGUREN:          Mia: ca. 30, schlank, heller Hautton, braune Haare im Dutt, senfgelber Pullover, Jeans
                  Kassierer Tom: ca. 50, kräftig, dunkler Hautton, kurze graue Haare, Bart, dunkelgrünes Ladenhemd
ORTE:             Flur mit Kommode (Abend, Lampe), Laden mit Kasse (Tag)
GEGENSTAND:       Geschenkgutschein, „GUTSCHEIN · 50 € · gekauft 03/2023 · gültig 1 Jahr“
ENDE:             Mia bezahlt mit dem Gutschein, Tom nickt.
EINSTELLUNGEN:
 1 | Dein        | Detail | Flur  | Mia zieht den Gutschein aus der Schublade, „2023“ groß       | Hook-Text   | Schublade
 2 | Gutschein   | Nah    | Flur  | Mias Gesicht: Erschrecken, Kalender „DEZ“ im Hintergrund     | 31.12.      | Ticken
 3 | Gutscheine  | Halbnah| Flur  | Mia hält Gutschein hoch, „3 JAHRE“ fliegt ein               | 3 JAHRE     | Woosh
 4 | Und         | Totale | Flur  | Mia blättert im Wandkalender bis Ende 2023                  | ab 31.12.   | Papier
 5 | Gekauft     | Detail | Flur  | Kassenbon „03/2023“, Pfeil springt auf 31.12.2023           | 03/2023     | Klick
 6 | Drei        | Halbnah| Flur  | Mia zählt an den Fingern 2024 – 2025 – 2026                 | 2026        | Zählen
 7 | Steht       | Detail | Flur  | Aufdruck „gültig 1 Jahr“, Lupe darüber                      | 1 JAHR?     | Lupe
 8 | So          | Halbnah| Laden | Tom tippt an der Kasse, Stempel „UNWIRKSAM“ auf „1 Jahr“     | UNWIRKSAM   | Stempel
 9 | Also        | Nah    | Laden | Mia schiebt den Gutschein über den Tresen, lächelt           | bis 31.12.  | Kasse
10 | Schick      | Halbnah| Flur  | Mia zeigt einer Freundin das Handy, beide lachen             | –           | Nachricht
11 | Und schau   | Detail | Flur  | Schublade geht wieder auf (= Bild 1)                        | –           | Schublade
```

## 15. Feedback-Sätze (für Lukas, einfach kopieren)

- „Szene [Nr] ist zu statisch – die Figur soll [Handlung] und die Kamera langsam ranfahren.“
- „Szene [Nr] passt nicht zum Text – bei ‚[Wort]‘ soll man [was] sehen.“
- „Szene [Nr] ist zu dunkel – füge eine Lichtquelle hinzu (Lampe, Fenster), nicht einfach aufhellen.“
- „Die Zahl in Szene [Nr] ist zu klein / zu kurz – größer und mindestens 1,5 Sekunden.“
- „[Figur] sieht in Szene [Nr] anders aus als vorher – Kleidung/Haare wie in Szene 1.“
- „Der Anfang ist zu langsam – die Zahl muss schon im ersten Bild stehen.“
- „Das ganze Bild wackelt in Szene [Nr] – Kamera ruhig, nur [Element] darf sich bewegen.“
- „Zu viel Text in Szene [Nr] – nur [Text] behalten.“
- „Die Mimik passt nicht – bei ‚[Wort]‘ soll [Figur] [Gefühl] schauen.“
- „Das Ende springt beim Loop – das letzte Bild soll aussehen wie das erste.“
