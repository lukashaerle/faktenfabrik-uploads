# Rüdiger – Bauanleitung (Slot 20:00 ab 17.12.2026)

Reihe „Rüdiger“ (Lukas, 16.12.2026): Die erfundene Figur Rüdiger (Glatze, grauer Haarkranz, Schnauzer, orange Warnweste, blaues Shirt, olivgrüner Kombi) bricht mit voller Überzeugung eine echte Alltags- oder Verkehrsregel. Die Folge eskaliert absurd, am Ende kommt eine Prüfungsfrage mit A, B, C oder D. Pilot: `ep_2026-12-16/` (Warnblinker in zweiter Reihe) – das ist das Vorbild für Aufbau, Kamera, Untertitel und Einblendungen.

## Feste Regeln (Lukas' Entscheidungen vom 16.12.2026)

1. **Erster Satz immer „Das ist Rüdiger.“** Kein Kaltstart (K8 gilt nicht für Rüdiger).
2. **„Scheiß Rüdiger“ kommt mehrmals vor** (3–5×), z. B. „[sighs] Scheiß Rüdiger.“, „Und Scheiß Rüdiger macht seinen scheiß …“, „Wegen Scheiß Rüdiger.“. Nie im YouTube-Titel, nie im Titelbild, nie in der Kopfzeile (kostet Werbeeinnahmen).
3. **Rüdigers fester Spruch: „Merkt doch keiner.“** – einmal pro Folge, bevor es eskaliert (als Sprechblase/Einblendung und vom Erzähler zitiert).
4. **Länge 30–35 Sekunden** gesprochener Text (rund 70–80 Wörter), plus 2,5 s Halt auf der Frage.
5. **Lösung wird nicht verraten** – weder im Video noch in Caption/Beschreibung. Die Quelle steht in der Beschreibung (die Leute dürfen selbst nachlesen).
6. **Kein fester Schluss-Gag**, jede Eskalation ist neu (die Raumstation war nur in Folge 1).
7. **Kein Begleiter**, Rüdiger allein.
8. **Themen-Mix** aus Verkehr (mit echter Führerschein-Prüfungsfrage) und Alltagsrecht (Nachbarn, Müll, Silvester, Einkaufen). Nicht dasselbe Thema wie Kleingedruckt am selben Tag. `python3 system/lib/themen_check.py` Pflicht.
9. **Fakten:** Regel und richtige Antwort mit seriöser Quelle (Gesetz, ADAC, Bußgeldkatalog-Seiten mit Datum) belegen; die Eskalation ist erkennbar erfunden. Beträge nur, wenn belegt.
10. **Kommentar-Bot:** Fragt jemand nach der Lösung, antwortet der Bot witzig, ohne Lösung (z. B. „Rüdiger tippt auf D. Merkt doch keiner.“).

## Chaos-Level (Lukas, 16.12.2026, 14:14): Likes und Abos machen Rüdiger crazier

- Jede Folge zeigt oben links ein Abzeichen **„CHAOS-LEVEL <n>“** (orange, gleiche Schrift wie die Kopfzeile; nicht über der Kopfzeile, nicht im Untertitel-Band).
- **Level berechnen – nur wahrheitsgemäß** (Lukas, 16.12., 14:18: „das muss wahrheitsgetreu sein“): Das Level steigt NIE automatisch. Es ergibt sich ausschließlich aus echten, gerade abgelesenen Zahlen:
  - Punkte = Summe über ALLE bisher erschienenen Rüdiger-Folgen auf allen drei Plattformen: Likes + 3 × Kommentare, dazu 10 × Abos/Follower, die seit dem Start von Rüdiger (16.12.2026, 20:00) dazugekommen sind. Die Schwellen steigen steil (Lukas, 16.12., 14:19). Punkte, die insgesamt erreicht sein müssen:

    | Level | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
    | Punkte | 150 | 500 | 1.500 | 4.000 | 10.000 | 25.000 | 60.000 | 150.000 | 400.000 |

  - Geprüft wird einmal pro Tag beim Bau der Folge. Ist die nächste Schwelle erreicht, steigt Rüdiger um GENAU EIN Level (auch wenn die Punkte für mehr reichen würden – der Rest zählt für die nächsten Tage). Ist sie nicht erreicht, bleibt das Level des Vortags stehen.
  - Das Video sagt ehrlich, was fehlt: Einblendung „Noch <Schwelle − Punkte> Punkte bis Level <n+1>“ (echte Zahl, Stand-Uhrzeit). Bei einem Aufstieg: „Level <n> geschafft!“
  - Weil die Summe nur wachsen kann, fällt das Level nie, ohne dass etwas geschönt wird.
  - Zahlen frisch beim Bau ablesen (vidIQ-Werkzeuge, YouTube Studio über Chrome, `stats_log.json` nur, wenn der Eintrag vom selben Tag ist) und mit Uhrzeit in `themen_log.json` speichern (`"chaos_level"`, `"chaos_punkte"`, `"chaos_zahlen": {likes, kommentare, neue_abos, stand}`).
  - Fehlt eine Zahl oder ist sie nicht sicher: Level bleibt, wie es war, und im Video wird KEINE Zahl gezeigt. Nie schätzen, nie runden nach oben, nie „vorziehen“.
  - Die Einblendung „… Likes · … Kommentare · … neue Abos → Level n“ zeigt genau diese Zahlen, mit „Stand <Uhrzeit>“.
  - Der Ausblick am Ende ist immer eine Frage („Morgen Level 4?“), nie eine Behauptung.
- **Was das Level ändert:** die Größe der Eskalation, nicht die Regel oder die Fakten. Level 1–2: Straße/Viertel. 3–4: ganze Stadt. 5–6: ganz Deutschland. 7–8: Europa/Weltraum. 9–10: Rüdiger verändert die Weltgeschichte (Mondlandung, Dinosaurier …). Zusätzlich pro Level ein sichtbares Detail an Rüdiger (Level 2 Sonnenbrille, 3 zweite Warnweste, 4 Megafon, 5 Anhänger, 6 Schaufelbagger statt Kombi … frei erfinden, aber fortlaufend behalten).
- **Die Zuschauer müssen das Prinzip verstehen** (Lukas, 16.12., 14:16) – deshalb wird es GESPROCHEN:
  - Am Anfang direkt nach „Das ist Rüdiger.“: „Chaos-Level <n>.“ (ab Level 2 mit Grund, z. B. „Chaos-Level drei. Dank euch.“). Abzeichen springt dabei groß ins Bild und rutscht dann nach oben links.
  - Ganz am Ende, nach „A, B, C oder D?“: „[calm] Jeder Like, jeder Kommentar und jedes Abo macht Rüdiger morgen noch crazier.“ (rund 3,5 s; Gesamtlänge darf dafür bis 38 s gehen). Dazu im Bild ein Zähler „Morgen: Level <n+1>?“ mit Like-, Kommentar- und Abo-Symbol.
  - Caption Zeile 1 beginnt mit „Chaos-Level <n>:“; vorletzte Zeile: „Je mehr Likes, Kommentare und Abos, desto crazier wird Rüdiger in der nächsten Folge.“
  - In der nächsten Folge kurz auf den Grund zeigen, z. B. Einblendung „1.240 Likes · 85 Kommentare · 31 neue Abos → Level 3“ in den ersten 3 Sekunden (nur echte Zahlen).
- Nie „Like für Like“, „Folge für Folge“ oder Ähnliches (Plattformen werten Engagement-Tausch als Fake-Engagement).

## Skript-Aufbau

Absatz 1: „[deadpan] Das ist Rüdiger. [sighs] Scheiß Rüdiger.“ → Absatz 2: was Rüdiger will → Absatz 3: die Regel, die er bricht + „Merkt doch keiner.“ → Absätze 4–6: Eskalation in 3–4 Stufen, jede größer (Straße → Stadt → Land …), dazwischen „Scheiß Rüdiger“ → Absatz 7: Folge für Rüdiger (Strafe mit belegtem Betrag) → Absatz 8: „[calm] Prüfungsfrage: <Frage>? A, B, C oder D?“
Antworten (im Bild, nicht gesprochen): eine richtige, zwei plausible falsche, eine Rüdiger-Antwort (z. B. „Immer, wenn Rüdiger …“).

## Stimme

Erzähler **Enno** (`0ZCNS8ylUzwSNXteStas`), Modell `eleven_v4`, genau EINE Aufnahme mit `creative_generate_speech` (generations_count 1), Ton-Tags auf Englisch in eckigen Klammern: `[deadpan]`, `[sighs]`, `[annoyed]`, `[exasperated]`, `[building intensity]`, `[calm]`. Wortzeiten kommen mit `creative_get_flow_run_status` (Feld `words`) – damit die Zeiten in `scene.js` setzen. Kosten rund 300 Credits.

## Bauen

```
cd system/ruediger && npm ci --no-audit --no-fund     # einmal
cp -r ep_2026-12-16 ep_<datum>                          # Vorlage
# vo.mp3 ablegen, scene.js anpassen: Zeitplan T, Fahrzeuge/Figuren/Orte der Eskalation, shots, caps, drawLabels, Kopfzeile „RÜDIGER #<n>“
EP=ep_<datum> PORT=8781 node render.mjs stills 1 5 12 20 27 33 40      # Standbilder ANSEHEN (Kamera nie in einem Haus: über Fahrbahn |x|/|z|<4 oder über Dächern y>18)
EP=ep_<datum> PORT=8781 node render.mjs seg a 0 <hälfte> &               # zwei Abschnitte parallel, je ~10–20 min
EP=ep_<datum> PORT=8782 node render.mjs seg b <hälfte> <dauer>
python3 mix.py ep_<datum> <dauer> --ticks <von>,<bis> --dings <A>,<B>,<C>,<D>
# zusammenfügen: concat segs/a.mp4 segs/b.mp4 (-c copy), Ton mix.wav dazu (-c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart)
# IG-Fassung: -crf 21; Titelbild = Bild bei 0,5 s
```

Weltraum-, Luft- und Stadtaufnahmen sind teuer (bis 4 s pro Bild). Rendern rechtzeitig starten (spätestens 04:30).

## Texte

- **YouTube-Titel:** Suchfrage zuerst, ≤ 60 Zeichen, endet mit „ | Rüdiger“, z. B. „Warnblinker in zweiter Reihe: Was droht? | Rüdiger“ (plus „#shorts“ nach WORKFLOW).
- **Caption:** Zeile 1 Rüdigers Vorhaben mit Witz, Zeile 2 „Prüfungsfrage: … A, B, C oder D? 👇“, Zeile 3 belegter Fakt mit Quelle (ohne die Lösung), KI-Zeile („KI-Stimme, Grafik per Code“, „Rüdiger ist eine erfundene Figur“), Musikzeile, Hashtags `#faktenfabrik #rüdiger` + 3 Themen-Tags.
- `themen_log.json`: `"serie": "ruediger"`, `"look": "ruediger_3d"`, `"stimme": "Enno"`.
