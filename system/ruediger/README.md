# Rüdiger – Bauanleitung (Slot 20:00 ab 17.12.2026)

Reihe „Rüdiger“ (Lukas, 16.12.2026): Die erfundene Figur Rüdiger (Glatze, grauer Haarkranz, Schnauzer, orange Warnweste, blaues Shirt, olivgrüner Kombi) bricht mit voller Überzeugung eine echte Alltags- oder Verkehrsregel. Die Folge eskaliert absurd, am Ende kommt eine Prüfungsfrage mit A, B, C oder D. Vorbild: `ep_2026-12-16/` = **Fassung v4b**, so am 16.12.2026 um 20:00 gesendet und von Lukas freigegeben („sonst gut“). Aufbau, Stimme, Schnitt, Musik und Effekte dieser Fassung sind der Standard für jede Folge (Lukas, 16.12., 15:36: „ja unbedingt“). **Für Figuren, Autos, Mimik und Kamera auf Gesichter gilt seit 23.12.2026 der Abschnitt „FIGUREN v5“; er geht älteren Angaben in dieser Datei vor.**

## 14-TAGE-TEST (23.12.2026 bis mindestens 05.01.2027): Rüdiger als Prüfungsfrage – geht allem Folgenden vor

Steht im Slot `"test": "T14"`, gilt zuerst `system/t14/README.md`, Abschnitt 4: Die Folge beginnt mit „Prüfungsfrage.“ statt „Das ist Rüdiger.“, spielt aus der Du-Sicht, dauert 61–70 s (rund 145 Wörter, rund 35 Einstellungen) und nutzt die Vorlage `ep_vorlage_pruefung/`. Kein Chaos-Level am Anfang, dafür die Ansage am Ende und das Abzeichen im Bild. Alles andere in dieser Datei gilt weiter: Figuren v5, Mimik, Kamera, Musik, Effekte, Stimme, Chaos-Regeln, Ausweichweg. Die Zahlen fürs Chaos-Level kommen aus dem nächtlichen Abruf (WORKFLOW, T11).

**Anfang seit 25.12.2026 (WORKFLOW T13):** Bis zum ersten „Du“ (rund 4 s) läuft der Höhepunkt der Folge (`auftakt` im Slot) in Zeitlupe weiter: vier Einstellungen, je rund 1 s, alle mit `{ w: AUF }`, Rüdigers Gesicht zuerst. Darüber werden Tag, Ort und Lage gesprochen. Kein Schnitt mehr auf eine leere Straße: Bei Folge 8 fiel die Haltekurve auf TikTok genau dort von 53 auf 41 %. `FRAGE` in `scene.js` = `pruefungsfrage` aus dem Slot, sie steht von Bild 0 an unter dem Schild (`frageSchild`). Alles fertig in `ep_vorlage_pruefung/scene.js`; dort `AUF` auf den eigenen Höhepunkt und die vier Winkel auf die eigene Szene setzen. Der Höhepunkt darf die Lösung nicht verraten.

## FIGUREN v5 – gilt ab der Folge für Mi 23.12.2026 (Lukas, 22.12.2026, 17:42: „ja“ zum Einbau in die tägliche Produktion)

Lukas wollte, „dass mehr in die Figuren investiert wird“. Deshalb kommen alle sichtbaren Menschen und die nahen Autos jetzt aus **`figuren.js`** (modellierte Gesichter mit Mimik, Hände mit Fingern, Haare, Kleidung). **Vorlage: `ep_vorlage_v5/`** (Folge 7 mit den neuen Figuren, komplett gerendert und geprüft). Diesen Ordner kopieren, nicht mehr `ep_2026-12-16` oder die letzte Folge.

**Unverändert bleiben:** erster Satz „Das ist Rüdiger.“, Skript-Aufbau, höchstens 80 Wörter, Stimme, Schnitt-Tempo, Musik, Effekte, Chaos-Level, Texte. Requisiten und Bauten aus älteren Folgen (Müllauto, Riesenrad, Kran …) dürfen weiter kopiert werden, nur Menschen und Autos daraus nicht.

### Was ersetzt was

| Alt (nicht mehr benutzen) | Neu |
|---|---|
| `glasAuto('#7d8f55')` + `makeRuediger(false)` + Arme + `sonnenbrille` | `const rCar = FIG.kombi(); scene.add(rCar);` – `rCar.userData`: `fahrer` (zum Aussteigen `.visible = false`), `rued`, `mimik`, `rad[]` (Räder drehen: `rotation.z = -weg / 0.39`) |
| `makeRuediger(true)` zu Fuß | `const walk = FIG.ruedigerZuFuss(); scene.add(walk);` |
| `makePerson({coat, hat, hair, skin, pants})` | `FIG.leute({...gleiche Felder, kind: true für Kinder, koch: true mit Kochmütze})`, danach `scene.add`; Griffe `userData.leg[]`, `userData.arm[]` und `walkP` wie bisher |
| Oma Erna `oma` | `FIG.erna()` (mit Rollator; `erna({ roll: false })` ohne), `userData.mimik({ mund, braue, lid, blick, kopf })` |
| Fremde Autos in Nahaufnahme | `FIG.wagen({ farbe, dach: -1.15, holz: false, traeger: false, kz: 'TEXT', lehne: .4, kopfst: false })` + `FIG.setzeFahrer(wagen, figur)` oder `FIG.dameAmSteuer(wagen)` |
| `iBody`, `iCab`, `iWh`, `iHead`, `iTail` | `const VK = FIG.verkehr(anzahl)`: `VK.farbe(i, c)`, je Bild `VK.setze(i, x, y, z, drehung, groesse)` für alle Autos, dann einmal `VK.zeichne(cam.pos)` – die 26 nächsten sind fein, der Rest einfach |

Einmal nach dem Anlegen der Szene: `FIG.umgebung(renderer, scene);` (Spiegelungen, Pflicht). Licht: `hemi.intensity = 1.2; sun.intensity = 2.0`.

### Rüdiger zu Fuß (`walk.userData`)

- `geh(phase, weite)` läuft mit Knien und Armen, `steh()` setzt alles zurück (in jedem Bild zuerst aufrufen).
- `halte(i, gegenstand, radius)` gibt etwas in die Hand (0 = rechts, 1 = links), `aufrecht(gegenstand, kipp)` hält es gerade, `griff(i, 'locker' | 'greifen' | 'zeigen')`.
- `fuehre(i, [x, y, z], k)` führt die Hand zu einem Punkt vor dem Körper (k 0..1 weich): Werte für die linke Hand (1), für die rechte (0) z mit Plus: Mund `[.43, 1.73, -.06]`, Ohr `[.06, 1.96, -.36]`, nach vorn zeigen `[.75, 1.62, -.32]`, Tasse vor dem Bauch `[.52, 1.34, -.3]`.
- Kopfmitte y 1,99, Sohlen y 0, Blickrichtung +x. Gegenstände am Kopf (Helm, Mütze für spätere Level) an `userData.oben.userData.kopf` hängen (Kopfmitte = 0,0,0, Halbmesser rund 0,28).

### Mimik – Pflicht in jeder Einstellung, in der man ihn sieht

`FIG.mimikSpur(p, [[von, bis, { … }], …])` liefert die Werte für `mimik()` und blendet weich (Zeiten in P, auf die Wörter gelegt; Beispiel in `updateRuedi`). Werte: `mund` 0..1 oder `'rede'`, `braue` −1 böse … 1 hoch, `brauen: [rechts, links]`, `lidL`/`lidR` 0 zu … 1 weit (Zwinkern: ein Lid 0 für 0,35 s), `blick: [seitlich, hoch]`, `brille` 0 auf den Augen … 1 auf der Nasenspitze (dann sieht man die Augen; die Sonnenbrille von Level 2 ist eingebaut), `kopf: [neigen, drehen, kippen]`, `bart` (Flattern).
Bewährt: „Scheiß Rüdiger.“ böse (`braue −.95, brille 1, lid .66`) · „Merkt doch keiner.“ redet und zwinkert · Fahrt und Eskalation lacht (`mund .85, braue 1`) · Schreck (`lid 1, braue 1, mund .85`) · „crazier.“ reißt den Mund auf.

### Kamera für Gesichter

- `FIG.kameraGesicht(figur, { D, fov, seite, px })` stellt die Kamera vor das Gesicht; `px` = so viele Pixel sitzt es unter der Bildmitte. Im Auto durchs Fahrerfenster: `figur = rCar.userData.rued`, `seite: 1.2`, `D: 3.2`, `fov: 40`, Kopf mit `kopf: [.., .95, ..]` zur Kamera drehen. Von vorn durch die Scheibe: `near(V(3.35, 2.06, -.86), V(.1, 1.56, -.34), 31)`. Zu Fuß: `figur = walk`, `seite` 0 bis .3, `D` 2,7–3,2, `fov` 38–44.
- **Das erste Bild zeigt Rüdigers Gesicht groß** (in v5 die erste Einstellung). Mindestens fünf weitere Einstellungen zeigen sein Gesicht nah.
- **Schilder nie spiegelverkehrt (24.12., Folge 9):** Text-Tafeln nur mit `tafel(tex, w, h)` aus `ep_vorlage_pruefung/` bauen: vorn Schrift, hinten graues Blech. Banner, die man von beiden Seiten sieht: `tafel(tex, w, h, true, 'text')`. Den Strafzettel ausblenden, sobald seine Einstellung vorbei ist (`zettel.visible = w >= T.ko - .15 && w < T.q - .02`). Beim Kontaktbogen jede Einstellung, in der die Kamera gegen die Fahrtrichtung schaut, auf Spiegelschrift prüfen.
- **Einzelne Einstellung nachbessern:** neu rendern (`node segmente.mjs 13,14`) und mit `python3 system/ruediger/tausch.py <Hauptvideo> <EP>/segs <Ziel> 13,14 <Startzeiten>` verlustfrei einsetzen, statt alles neu zu rendern. Danach `_IG`- und `_TT`-Datei neu ableiten.
- **Quiz und Like-Satz:** Rüdiger steht unter den Antworten im Bild (`px: 430`, Like-Satz 500 → 445) und reagiert auf Frage, Antworten, Like, Kommentar, Abo. Dafür sitzen Schild „Prüfungsfrage“ bei y 388, Frage bei 0,305·H, Antworten ab y 770, im Like-Satz „Morgen: Chaos-Level …?“ bei y 322, Symbole bei y 420, Untertitel bei 0,32·H.

### Vor dem Rendern alle Standbilder ansehen

`EP=ep_<datum> PORT=8781 node schnitte.mjs x 0.1,0.5,0.9` macht drei Bilder je Einstellung (nur bestimmte: Nummern dahinter, z. B. `4,7`), `sh kontakt.sh ep_<datum> 0.1,0.5,0.9 /tmp/bogen.jpg 0 1 2 3` legt sie nebeneinander. So soll es aussehen: `ep_vorlage_v5/vorschau.jpg`.

Diese Fehler kamen beim Bau vor: Dachholm quer über dem Gesicht (dann `seite` ändern) · Untertitel oder Schild über Gesicht oder Text im Bild · parkendes Auto vor Rüdiger · Gegenstand hinter dem Kopf, der wie angewachsen aussieht · Fahrersitz leer · Hand ohne Gegenstand, obwohl er etwas halten soll · Konfetti oder Schnee im Auto · Figur springt beim Wortwechsel (Bewegungen mit `ease` anlaufen lassen).

### Rendern mit den neuen Figuren (dauert länger)

- Neu: `segmente.mjs` rendert Einstellung für Einstellung nach `ep_<datum>/segs/sNN.mp4`. Zwei Läufe nebeneinander teilen sich die Arbeit, fertige Stücke werden übersprungen. Ist eine Einstellung fehlerhaft: nur `segs/sNN.mp4` löschen und noch einmal starten.
- Nahaufnahmen brauchen 3–4 s pro Bild, Totalen rund 1 s; ein Video von 36 s dauert mit zwei Läufen **rund 20 Minuten**. **Rendern spätestens 04:00 starten.** Höchstens rund 45 Personen in der Szene; Menschenmengen mit `q: .5`.
- Grafiktreiber und Chrome-Schalter nicht ändern (breitere Rechenwerke liefern schwarze Bilder).
- **Ausweichweg:** Sind die Standbilder bis 04:00 nicht in Ordnung oder wäre das Video bis 06:30 nicht fertig, die Folge mit den alten Figuren bauen (Vorlage `ep_2026-12-22/`, Rest wie bisher) und das in der Freigabe-Nachricht dazuschreiben. Eine fertige Folge ist wichtiger als die neuen Figuren.
- In `themen_log.json` zusätzlich `"figuren": "v5"` eintragen (beim Ausweichweg `"alt"`), damit wir später sehen, ob sie etwas bringen.

## Feste Regeln (Lukas' Entscheidungen vom 16.12.2026)

1. **Erster Satz immer „Das ist Rüdiger.“** (im 14-Tage-Test T14: „Prüfungsfrage.“). Kein Kaltstart (K8 gilt nicht für Rüdiger).
2. **„Scheiß Rüdiger“ kommt mehrmals vor** (3–5×), z. B. „[sighs] Scheiß Rüdiger.“, „Und Scheiß Rüdiger macht seinen scheiß …“, „Wegen Scheiß Rüdiger.“. Nie im YouTube-Titel, nie im Titelbild, nie in der Kopfzeile (kostet Werbeeinnahmen).
3. **Rüdigers fester Spruch: „Merkt doch keiner.“** – einmal pro Folge, bevor es eskaliert (als Sprechblase/Einblendung und vom Erzähler zitiert).
4. **Länge:** Ziel 32–38 Sekunden fertiges Video (Folge 1 hatte 43 s, weil sie das Chaos-Level erklären musste). Höchstens 80 Wörter Text (ohne Ton-Tags, mit Schlusssatz) bei 1,06-facher Geschwindigkeit, danach 2 s Halt auf Frage und Abo-Hinweis. Folge 2 hatte 102 Wörter und kam auf 43 s. Vor der Aufnahme Wörter zählen; sind es mehr als 80, kürzen (Eskalation straffen, nicht den Schlusssatz).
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

## Was Lukas am 16.12. an v3 bemängelt hat – und was seitdem Pflicht ist

„Das ist aber sehr ruhig, der Sprecher ist nicht ganz passend und die Musik erst recht nicht, Soundeffekte kannst du auch noch dazu packen“ und „denk an … Schnitte, Kamerawinkel“. Deshalb:

## Skript-Aufbau

1. „Das ist Rüdiger. [annoyed] Scheiß Rüdiger. [fast] Chaos-Level <n>.“
2. Was Rüdiger will (kurze Sätze, je 2–5 Wörter: „Kein Parkplatz. Also? [sarcastic] Zweite Reihe.“)
3. Die Regel, die er bricht: „[annoyed] Und Scheiß Rüdiger macht seinen scheiß …“ + „[mocking] „Merkt doch keiner.““
4. Eskalation in 3–4 Stufen, jede größer, Tempo steigt: „[fast] …“ → „[building intensity] …“ → Höhepunkt „[shouting] Wegen Scheiß Rüdiger!“
5. Absurder Gipfel (Folge 1: Raumstation) mit „[excited]“
6. Rückfall auf Rüdiger, trocken: „[deadpan] Und Scheiß Rüdiger? …“ + Strafe mit belegtem Betrag
7. „[curious] Prüfungsfrage: <Frage>? A, B, C oder D? Ab in die Kommentare.“
8. „[excited] Jeder Like, jeder Kommentar und jedes Abo macht Rüdiger morgen noch crazier.“
Antworten (nur im Bild): eine richtige, zwei plausible falsche, eine Rüdiger-Antwort.

## Stimme (ab 16.12.2026)

Erzähler **Christian Plasa – Social Media** (`nsFsExJHz4xV1sOX6Kdn`), Modell `eleven_v4`, genau EINE Aufnahme mit `creative_generate_speech` (generations_count 1), Tags: `[annoyed] [fast] [sarcastic] [mocking] [building intensity] [shouting] [excited] [deadpan] [curious]`. Enno ist abgelöst (zu ruhig). Rund 380 Credits.
Die Aufnahme wird NICHT gekürzt, sondern beim Abspielen um den Faktor **1,06** beschleunigt (`SPEED` in scene.js, `speed` in ton.json). Wortzeiten (`words` aus `creative_get_flow_run_status`) unverändert als P-Zeiten in scene.js eintragen; Videozeit t = P / 1,06.

## Schnitt und Kamera (Pflicht)

- **Neue Einstellung alle 1–2 Sekunden**, mindestens 16 Einstellungen pro Folge, jede auf ein Wort geschnitten. Kein Bild länger als 3,5 s, außer Weltraum/Stadt-Totale und Quiz.
- **Winkel-Katalog** (aus v4b, frei kombinieren): Frontal 3/4 auf Rüdigers Auto · Nahaufnahme Rüdigers Gesicht durch die Scheibe (fov 30–36) · senkrecht von oben (Drohne) · seitlich mitfahrend · Luftbild die Straße entlang · Bodenhöhe von vorn (y 0,7–0,8) · durchs Seitenfenster · Nahaufnahme des Objekts der Regel (Blinker, Handy, Schild …) · schräg von oben auf Rüdiger zu Fuß · hinter dem nächsten Opfer (Bus, Laster) · Kran hoch über die Straße · Stadt-Totale · harter Schnitt zurück auf Rüdigers Auto beim „Scheiß Rüdiger!“-Höhepunkt · Nahaufnahme Strafzettel/Betrag · Quiz von schräg oben.
- **Wisch-Übergang** (`whip: 1` im Shot): bei jedem Wechsel in eine neue Welt (Straße → Luft, Stadt → Weltraum, → Quiz). Sonst harte Schnitte. Kein Wackeln, kein Zoom-Ruck (Lukas mag das nicht).
- **Rüdiger nie durch Autos laufen lassen** (Lukas, 16.12.: „verbuggt“): Fußwege als Wegpunkte (`PATH` in scene.js) durch eine Lücke zwischen parkenden Autos legen; parkende Autos bei Bedarf verschieben. In jeder Einstellung, in der er läuft, ein Standbild prüfen.
- Sprechblasen und Schilder mit `clamp` im Bild halten (nie über den Rand).
- **Schutzzonen 1080×1920:** nichts Wichtiges über y 168 (Kopfzeile sitzt bei y 205) und unter y 1330 (Beschreibung/Buttons der Apps). Antworten A–D ab y 770, Untertitel im Quiz bei 0,305·H (seit FIGUREN v5, damit Rüdiger darunter zu sehen ist).

## Musik und Effekte (Pflicht)

Alles frei nutzbar, liegt im Repo:
- Musik `system/assets/musik/ruediger/` (Kevin MacLeod, incompetech.com, CC BY 4.0): Sneaky_Snitch (schleichend-komisch, Aufbau), Volatile_Reaction (treibend, Eskalation), Monkeys_Spinning_Monkeys (Quiz), dazu zum Abwechseln Investigations, Hitman, Five_Armies, Fluffing_a_Duck.
- **Dramaturgie wie v4b:** Aufbau mit schleichender Musik → bei der ersten großen Eskalation harter Wechsel auf treibende Musik → beim trockenen „Und Scheiß Rüdiger?“ Plattenkratzer, Musik bricht ab → leise schleichend → Quiz mit fröhlicher Musik. Keine „Chill Wave“ bei Rüdiger.
- Effekte `system/assets/sfx/ruediger/` (vidIQ-Effektbibliothek, kostenlos): whoosh1–3 (Wisch-Schnitte, abwechseln), pop1–3 (Schilder, Zähler, A–D), clownhorn (erstes „Scheiß Rüdiger“), reveal (Chaos-Level, Prüfungsfrage), click (Schalter, Blinker-Ticken), airhorn (Bus/Laster), boom (Stadt), stinger (Höhepunkt), gasp (Raunen), zap/beeps (Weltraum, Signale), scratch (Musikabbruch), gavel (Strafzettel), chaching (Betrag), ding (Abo-Satz). Jeder Effekt braucht einen Anlass im Bild; denselben Effekt nicht zweimal hintereinander.
- Alles steht in `ep_<datum>/ton.json` (Zeiten in Videosekunden, Vorlage: `ep_2026-12-16/ton.json`), Mischen mit `python3 mix2.py ep_<datum>` (Stimme 0,13 RMS, Musik etwa 10–13 dB darunter und unter der Stimme abgesenkt, −14 LUFS).
- Optional `"blinker"` für sich vervielfachendes Ticken (nur bei Blinker-Themen; sonst ein passendes Geräusch, das sich mit der Eskalation vervielfacht, z. B. Hupen, Klingeln, Handy-Töne).

## Bauen

```
cd system/ruediger && npm ci --no-audit --no-fund     # einmal
cp -r ep_vorlage_v5 ep_<datum>                          # Vorlage mit den neuen Figuren (22.12.2026)
# vo.mp3 (Plasa, ungekürzt) ablegen; scene.js anpassen:
#   T (P-Zeiten), QUIZ, LIKE, DUR, Fahrzeuge/Figuren/Orte, PATH, Mimik-Spur in updateRuedi, shots [p0,p1,fn,{whip}], caps, drawLabels, Kopfzeile „RÜDIGER #<n>“, Chaos-Level
#   Die letzten Zeilen (window.DUR, window.SPEED, window.SHOTS) stehen lassen, segmente.mjs und schnitte.mjs brauchen sie
# ton.json anpassen
EP=ep_<datum> PORT=8781 node schnitte.mjs x 0.1,0.5,0.9      # drei Standbilder je Einstellung: ALLE ansehen (Kontaktbogen), Fehler beheben
EP=ep_<datum> PORT=8781 node segmente.mjs alle > w1.log 2>&1 &   # zwei Läufe nebeneinander, im Hintergrund
EP=ep_<datum> PORT=8782 node segmente.mjs alle > w2.log 2>&1 &   # fertig, wenn in beiden Protokollen „FERTIG“ steht
python3 mix2.py ep_<datum>
# zusammenfügen: Liste aller segs/s*.mp4 der Reihe nach (concat, -c copy), mix.wav dazu (-map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart)
# Bildzahl prüfen: ffprobe -count_packets muss Dauer × 30 ergeben; segs/, stills/, mix.wav und Protokolle nicht committen
# IG-Fassung: -b:v 3400k -maxrate 4000k; Titelbild = Bild bei 0,5 s
```

Weltraum-, Luft- und Stadtaufnahmen sind teuer (bis 4 s pro Bild). Mit den neuen Figuren spätestens 04:00 mit dem Rendern beginnen. Ist nur ein Stück fehlerhaft: nur diese Einstellungen neu rendern (Schnittgrenzen auf Bildnummern legen) und einsetzen.

## Texte

- **YouTube-Titel:** Suchfrage zuerst, ≤ 60 Zeichen, endet mit „ | Rüdiger“ (plus „#shorts“), nie „Scheiß“.
- **Caption:** Zeile 1 Rüdigers Vorhaben mit Witz; Zeile 2 „Chaos-Level <n>: Jeder Like, jeder Kommentar und jedes Abo macht Rüdiger morgen noch crazier. 👀“; Zeile 3 „Prüfungsfrage: … A, B, C oder D? 👇“; belegter Fakt mit Quelle (ohne Lösung); KI-Zeile („KI-Stimme, Grafik per Code“, YouTube zusätzlich „Rüdiger ist eine erfundene Figur.“); **Musikzeile mit den tatsächlich benutzten Stücken**, z. B. „Musik: Sneaky Snitch, Volatile Reaction, Monkeys Spinning Monkeys – Kevin MacLeod (incompetech.com), CC BY 4.0“ (YouTube ausführlich mit Lizenz-Link); Hashtags `#faktenfabrik #rüdiger` + 3 Themen-Tags.
- `themen_log.json`: `"serie": "ruediger"`, `"look": "ruediger_3d"`, `"figuren": "v5"`, `"stimme": "Christian Plasa nsFsExJHz4xV1sOX6Kdn"`, `"musik": [...]`.
- Rechte-Check-Zeile: „Musik Kevin MacLeod CC BY 4.0 mit Namensnennung, Effekte vidIQ-Bibliothek, Grafik per Code, Stimme ElevenLabs bezahlt, KI gekennzeichnet“.

## Bausteine aus Folge 2 (`ep_2026-12-17/`, Handy am Steuer)

- Welt-Zeit = P (keine MAP-Liste mehr) – als Vorlage für neue Folgen einfacher als Folge 1.
- Wiederverwendbar in `scene.js`: Rüdiger am Steuer mit Innenraum und Armen (`ruedSeat`, `armEar`, `armLook`), Handy mit Bildschirm, Symbole über allen Autos (`iIco`/`iWave`), Busfahrer und Fahrgäste, Funkmast mit Glut/Rauch/Funken, Taubenschwarm (`updatePigeons`) und Nahaufnahme-Taube mit Brief (`hero`), Kamera-Hilfe `near()` (fährt mit Rüdiger mit).
- Licht: Sonne steht jetzt auf der Kameraseite (`sunB: 1` im Shot dreht sie um), Autoglas klarer, Dach wirft keinen Schatten aufs Gesicht – Rüdiger ist so deutlich besser zu sehen.
- Untertitel: Zeilenumbruch wird mit der Endgröße berechnet (kein Springen beim Aufploppen).
- Eigene Geräusche aus `klang.py`: `ring` (Handy), `coo` (Gurren), `flap` (Flügel), `sizzle` (Knistern).
- Effekte gegen die Stimme prüfen: Klingel-Chaos höchstens so laut wie die Stimme.
- Länge: rund 100 Wörter ergaben 43 s. Für das Ziel 32–38 s höchstens 80 Wörter inkl. Schlusssatz schreiben.

## Bausteine aus Folge 3 (`ep_2026-12-18/`, Parken an der Kreuzung)

- 80 Wörter ergaben 34,4 s Aufnahme und 34,5 s Video: Die Wortgrenze passt.
- Wiederverwendbar in `scene.js`: offener Platz statt zweier Häuserblöcke (freie Sicht aus Norden auf die Kreuzung bei x=44), Müllauto (`muG`), zwei Feuerwehrautos mit Drehleiter und Blaulicht (`makeFW`), Feuerwehrleute (`makeFM`), Bäckerei mit 3D-Brezel (`pretzel`), Brücke aus Einzelteilen (`brParts`, Höhenprofil `hBr`), Verkehr über die Brücke (`kind: 'over'`), Rüdiger zu Fuß mit Gelenken (`walk`, `legs`, `arms`), Brötchentüte, Strafzettel hinter dem Wischer (`zettel`), Maßband.
- Eigene Geräusche aus `klang.py`: `siren` (Martinshorn), `klonk` (Metallteil), `piep` (Müllauto).
- Rendern: zwei Hälften parallel, zusammen rund 8 Minuten.

## Bausteine aus Folge 4 (`ep_2026-12-19/`, Halten auf dem Zebrastreifen)

- **Chaos-Level 2 erreicht** (178 Likes, 2 Kommentare, abgelesen 19.12.2026, 01:15 Uhr). Level-Detail ab jetzt immer dabei: Rüdigers Sonnenbrille (`brille`; fällt ihm bei „Dank euch!“ auf die Nase). Level 3 braucht 500 Punkte.
- 79 Wörter ergaben 35,9 s Aufnahme und 36,0 s Video.
- Wiederverwendbar in `scene.js`: Zebrastreifen mit Schild (Zeichen 350), Café mit Riesentasse und Dampf, Kaffeebecher mit beweglichem linken Arm (`setLimb`, `sip`), Menschen-Baukasten (`makePerson`, `walkP`), Oma Erna (`oma`), Treppe, Rutsche (`slide`), Riesenrad (`rad`), Weihnachtsmarkt mit Buden (`bude`), Baum, Lichterketten und Schnee.
- Rüdiger bleibt beim Thema „Halten“ im Auto sitzen: Wer aussteigt oder länger als 3 Minuten steht, parkt (§ 12 Abs. 2 StVO) – dann gelten andere Beträge.
- Eigene Geräusche aus `klang.py`: `schluerf`, `rutsch`, `schellen`. Quiz-Musik zur Abwechslung „Fluffing a Duck“ (Musikzeile angepasst).
- Untertitel: Sehr lange Wörter werden automatisch kleiner gesetzt, damit sie im Bild bleiben.

## Bausteine aus Folge 5 (`ep_2026-12-20/`, Hupen an der grünen Ampel)

- Chaos-Level bleibt 2 (216 Likes, 8 Kommentare, abgelesen 20.12.2026, 01:20 Uhr = 240 Punkte; neue Abos nicht sicher messbar, deshalb keine Zahl im Video). Level 3 braucht 500 Punkte.
- 80 Wörter ergaben 34,8 s Aufnahme und 35,0 s Video.
- Richtige Antworten bisher: C, C, B, C, A – weiter abwechseln (die Lösung nie veröffentlichen).
- Wiederverwendbar in `scene.js`: Ampeln mit Schaltzeiten (`ampel`, `updateAmpel`), Fahrschulauto mit Schüler Jonas und Lehrer (`fCar`), Hunde mit Heul-Bewegung (`makeDog`), Kirche mit schwingenden Glocken, wackelnde Häuserzeile (`wack`), Kreuzfahrtschiff „Merkt Keiner“ (`ship`, passt genau zwischen die Häuser der Querstraße), „TÜÜT“-Schilder über allen Autos (`iTut`), Anzeige der Erdbebenwarte (`erdbeben`).
- Kameras mit Blick nach Norden brauchen `sunB: 1`, sonst liegt alles im Schatten.
- Eigene Geräusche aus `klang.py`: `hupe`, `hupe2`, `hupe3`, `heulen`, `glocke`, `schiffshorn`, `beben`.
- Rendern: zwei Hälften parallel, zusammen rund 6 Minuten.

## Bausteine aus Folge 6 (`ep_2026-12-21/`, Nebelschlussleuchte bei Nieselregen)

- Chaos-Level bleibt 2 (Zahlen am 21.12.2026, 01:30 Uhr nicht frisch und sicher ablesbar – keine Zahl im Video). Level 3 braucht 500 Punkte.
- 80 Wörter ergaben 37,5 s Aufnahme und 36,3 s Video.
- Richtige Antworten bisher: C, C, B, C, A, B.
- Achtung Fakt: § 17 Abs. 3 StVO erlaubt die Nebelschlussleuchte nur, „wenn durch Nebel die Sichtweite weniger als 50 m beträgt“ – nicht bei Regen oder Schnee.
- Wiederverwendbar in `scene.js`: Rüdiger fährt durchgehend (`xr(p)`), Hintermann mit eigenem Wagen und geblendetem Fahrer (`hCar`, `xh`), Nebelschlussleuchte mit Glühen, Lichtkegel und rotem Punktlicht (`GL`, `ROTWELT` färbt Himmel, Nebel und Licht rot), Schalter mit Symbol im Armaturenbrett (`knopf`), Scheibenwischer, Regen um die Kamera (`rain`), graue Wolkendecke und Regenbogen, Nachbarn mit Sonnenbrillen (`sonnenbrille()`), Regenschirme (`makePerson({schirm})`), Weihnachtsmann-Schlitten mit vier Rentieren (`schlitten`, `makeDeer`, `sleighPos`), Sichtweiten-Balken (`sichtLeiste`).
- Quiz-Musik zur Abwechslung „Fluffing a Duck“.

## Bausteine aus Folge 7 (`ep_2026-12-22/`, Behindertenparkplatz „nur kurz“)

- Chaos-Level bleibt 2 (Zahlen am 22.12.2026 nachts nicht frisch und sicher ablesbar – keine Zahl im Video). Level 3 braucht 500 Punkte.
- 80 Wörter ergaben 35,9 s Aufnahme und 35,9 s Video (mit 2 s Halt).
- Richtige Antworten bisher: C, C, B, C, A, B, A.
- Achtung Fakt: Kurzes Halten (höchstens 3 Minuten, Fahrer bleibt im Auto) gilt nach bussgeldkatalog.org nicht als Parken – Rüdiger steigt deshalb aus und geht weg (= Parken, 55 €, Abschleppen möglich).
- Wiederverwendbar in `scene.js`: Behindertenparkplatz (blaue Bucht mit Rollstuhl-Piktogramm `rolli()`, Schild Zeichen 314 + Zusatzzeichen), Kombi parkt seitlich in eine Bucht ein (`kind: 'park'`), Auto-Baukasten mit Glas (`glasAuto`), Frau Berg am Steuer mit Parkausweis hinter der Scheibe (Fantasie-Muster), Abschleppwagen mit Rundumleuchten (`absG`), Mobilkran mit Ausleger, Seil und Haken, der ein Auto anhebt (`kranState`, `liftY`), Riesen-Weihnachtsbaum mit Auto als „Kugel“ am Seil (`TB`, `AST`, `HANG`), Glühwein-Bude mit Dampf, Glühweintasse in Rüdigers Hand (`mug`), „TÜT!“-Schilder über dem Stau, Untertitel mit Trennstelle (`&shy;` im Wort).
- Quiz-Musik zur Abwechslung wieder „Monkeys Spinning Monkeys“.

## Bausteine aus Folge 11 (`ep_2026-12-26/`, Tempo mit Anhänger)

- **Chaos-Level 3 erreicht** (534 Punkte: 453 Likes, 27 Kommentare, Stand 25.12.2026). Level-Detail ab jetzt immer dabei: zweite, gelbe Warnweste über der orangen (Block „Level 3: zweite Warnweste“ in `scene.js`). Level 4 braucht 1.500 Punkte.
- 160 Wörter ergaben 67,7 s Aufnahme und 65,9 s Video. Richtige Antwort: siehe `themen_log`.
- Wiederverwendbar in `scene.js`: Autobahn bei Sonnenuntergang mit Stadt am Horizont, Rückspiegel-Einstellung (`spiegel: 1` rendert ein zweites Bild nach hinten), Anhänger mit Klößen (`makeAnh`, wird zur Lok), Kette aus Gliedern, fliegender Zug auf einer Höhenlinie (`Hf`), Wohnwagen mit winkenden Leuten (`ww`), Schaffner auf dem Trittbrett (`schaff`), Bahnhof in der Luft (`bhf`), stehender Stau, der mit der Kamera mitwandert (`nah`).
- `FIG.verkehr()` muss mit `scene.add(VK.g)` in die Szene, sonst sind die Autos unsichtbar (fehlte in Folge 9).
- `ton_bauen.py` im Folgenordner legt alle Effekte aus `words.json` auf die Wörter.

## Bausteine aus Folge 12 (`ep_2026-12-27/`, Parken auf dem Standstreifen)

- Chaos-Level bleibt 3 (592 Punkte: 508 Likes, 28 Kommentare, Stand 26.12.2026). Level 4 braucht 1.500 Punkte. Quiz-Musik „Monkeys Spinning Monkeys“, Aufbau „Investigations“.
- 163 Wörter ergaben 69,4 s Aufnahme und 67,5 s Video. Richtige Antwort: siehe `themen_log`.
- Wiederverwendbar in `scene.js`: stehender Stau mit festen Plätzen (`autoX`, `nah` blendet Autos zwischen Kamera und Ziel von selbst aus), Grill mit Flammen und Rauch, Bratwurst (`wurst(k)`), „1 WURST“-Schilder, Bierbänke mit 24 sitzenden Gästen (`sets`, `gast`), Blaskapelle mit Tuba, Trompeten, Trommel (`kap`), Riesenrad auf Rollen mit Gondeln (`rad`, `turn`, `gond`; Rüdiger steht in `gond[0]`), Polizeiauto mit Blaulicht (`pol`, `polizist(i)`), Schere und Band, Festschild, Lichterketten, Steppenhexe, Ballons mit Fracht (`ballon`), Feuerwerk (`feuer`).
- Traurige Kinder: `FIG.person({ kind: true, mund: { hoch: -.16, w: .26, h: .1 }, braue: .35 })`.
- Fragt die Folge nach dem Betrag: Strafzettel zeigt „??? €“ und nur den Paragrafen, Caption ohne Betrag.
- Bau von der Stimme bis zum fertigen Video rund 45 Minuten, davon Rendern rund 28 Minuten (54 Einstellungen, zwei Läufe).

## Bausteine aus Folge 13 (`ep_2026-12-28/`, Schnee auf dem Autodach)

- Chaos-Level bleibt 3 (670 Punkte: 553 Likes, 39 Kommentare, YouTube abgelesen 27.12.2026, 01:20 Uhr). Level 4 braucht 1.500 Punkte. Aufbau-Musik „Sneaky Snitch“, Quiz „Fluffing a Duck“.
- 168 Wörter ergaben 72,0 s Aufnahme; mit `SPEED` 1,08 (statt 1,06) 68,7 s Video. `window.SPEED` am Ende von `scene.js` setzen, sonst rechnen `segmente.mjs` und `schnitte.mjs` mit 1,06.
- Antwort „80 Euro“ aus dem Plan durch „10 Euro“ ersetzt: Bei Gefährdung wird es teurer als der Grundbetrag, 80 Euro wäre nicht sicher falsch gewesen.
- Wiederverwendbar in `scene.js`: Winterstraße am Morgen (Häuser mit Schneedächern, Schneewälle, Tannen, Laternen, Alpen), Schneeklotz-Baukasten (`schneeklotz`), Eisplatte mit Ufo-Lichtern (`platte`), Schneeball auf der Scheibe (`batz`), Piste vom Dach (`setPiste`, `pP`), Kinder auf Schlitten (`kids`), Sessellift (`lift`, `sessel`), Blockhütte (`huette`), Brücke mit Höhenschild, Sprungschanze und Springer (`SX`, `SY`, `springer`), Skier (`ski`), Chef mit Krawatte und Aktentasche (`anz`), Teelöffel, Skipass, Schneefall um die Kamera.
- Falle: `sichtbar = a && b || opt.auf` liefert `undefined`, und three.js zeigt das Objekt dann an. Immer `!!opt.auf` schreiben.
- Rendern: 61 Einstellungen, rund 45 Minuten mit zwei Läufen.

## Bausteine aus Folge 14 (`ep_2026-12-29/`, Maske am Steuer)

- Chaos-Level bleibt 3 (706 Punkte: 589 Likes, 39 Kommentare, TikTok abgelesen 28.12.2026, 01:20 Uhr). Level 4 braucht 1.500 Punkte. Aufbau-Musik „Investigations“, Quiz „Monkeys Spinning Monkeys“.
- 158 Wörter ergaben 68,9 s Aufnahme und 67,1 s Video (`SPEED` 1,06).
- Antwort „10 Euro“ aus dem Plan durch „25 Euro“ ersetzt: ERGO nennt 10 Euro, wenn eine Maske die Sicht einschränkt, 10 Euro wäre also nicht sicher falsch gewesen.
- Wiederverwendbar in `scene.js`: `loft()` (Querschnitte entlang einer Linie, für Körper aller Art), `pferd()` mit `lauf` (Galopp), `trab`, `steh` und beweglichem Hals, Kopf, Kiefer, Ohren, `reiten(p, figur)`, Gummimaske `maske()` mit Glubschaugen, Klappkiefer und Einhorn-Fassung (sitzt auf `userData.kopf`, Sonnenbrille darunter ausblenden: `brillen`), Reitstall, Traktor mit Kipper, 460 Karotten (`karo`), Hufschmied mit Hammer und Funken, Hufeisen an den Rädern, Rennbahn mit Startboxen, Tribüne (640 Zuschauer), Zielbogen und Flutlicht, Siegerpodest, Pokal, Blumenkranz, Straße am Winterabend.
- Orte liegen weit auseinander in derselben Welt (`RX0` Rennbahn, `SX0` Reitstall), `xk(w)` springt beim Schnitt dorthin. Podest mit Kamera von -z: +x liegt im Bild LINKS.
- Kamera `ges(…, quer)`: `quer` negativ rückt Rüdiger nach links und zeigt rechts, was neben ihm steht.
- Eigene Geräusche aus `klang.py`: `wiehern`, `galopp`, `kauen`.

## Bausteine aus Folge 15 (`ep_2026-12-30/`, Diesel an der Ladesäule)

- Chaos-Level bleibt 3 (741 Punkte: 624 Likes, 39 Kommentare, Instagram abgelesen 29.12.2026, 01:20 Uhr). Level 4 braucht 1.500 Punkte. Aufbau-Musik „Sneaky Snitch“, Quiz „Fluffing a Duck“.
- 165 Wörter ergaben 71,4 s Aufnahme; mit `SPEED` 1,08 sind es 68,1 s Video. Wortzeiten kamen diesmal nicht mit `creative_get_flow_run_status`, sondern kostenlos über `creative_transcribe_audio` (eleven_scribe_v1).
- Richtige Antwort von C auf einen anderen Platz gelegt (Folge 14 hatte auch C): siehe `themen_log`.
- Wiederverwendbar in `scene.js`: Supermarkt-Parkplatz bei Nacht, Ladesäule mit Gesicht im Bildschirm (`sTex`, `sFace`), Kabel, das in jedem Bild neu gelegt wird (`kab`, `FIG.schlauch`), Stecker, Blitze (`blitz`, `bolt(a, b, streuung, zufall)`), bunte Lichter am Kombi (`led`, `LEDS`), Einkaufswagen (`ekw()`), die auf den Kombi fliegen (`WAG`), schwebender Kombi (`pose(w).y`), Stadt mit Fenstern, die ringweise angehen (`ringe`), Raclette-Stube, Käsewelle (`kf`, `kh`, `welle`), Leute auf Balkonen mit Gabeln (`balk`), Drohne mit Strafzettel, Kugel Strom in der Waffel (`eis`), Feuerwerk (`feu`), Rüdiger bückt sich (Hüfte bleibt stehen, siehe `T.st` in `updateWelt`).
- Lade-Zähler oben rechts (`ladung(w)`) läuft ab dem Einstecken durch die ganze Folge.
- Orte liegen 2000 Einheiten auseinander (`STR`, `RAC`), nichts muss ein- oder ausgeblendet werden.
- Fallen: `wx('Also', T.x)` findet auch das Wort, das genau bei `T.x` beginnt (deshalb `T.x + .1`). Was der Witz ist, gehört über die Untertitel (Bildhöhe unter 0,5): Der Auspuff lag zuerst genau dahinter. Schaut die Kamera nach +z, liegt +x im Bild LINKS.

## Bausteine aus Folge 16 (`ep_2026-12-31/`, Böllern vor dem Altenheim)

- Chaos-Level bleibt 3 (846 Punkte: 666 Likes, 60 Kommentare, YouTube abgelesen 30.12.2026, 01:20 Uhr). Level 4 braucht 1.500 Punkte. Aufbau-Musik „Investigations“, Quiz „Monkeys Spinning Monkeys“.
- 168 Wörter ergaben 72,0 s Aufnahme; mit `SPEED` 1,08 sind es 68,7 s Video. Wortzeiten wieder kostenlos über `creative_transcribe_audio`.
- Wunderkerze aus dem Plan durch eine Taschenlampe ersetzt: Auch eine Wunderkerze ist ein pyrotechnischer Gegenstand (Kategorie F1), Oma Erna hätte sonst selbst gegen § 23 Abs. 1 verstoßen. Das Schild am Haus heißt „Haus Abendrot“, damit die Antwort nicht schon in Bild 0 steht.
- Wiederverwendbar in `scene.js`: Altenheim mit 15 aufklappbaren Fenstern und Bewohnern (`FEN`, `fluegel`), Vordach mit Uhr, Senioren mit Rollator, Lichtern und Tutu (`sen`, `senOrt`: Löschkette, Anrollen, Kreis, Tanzreihe), Feuerwehrhelm (`feuerhelm()`), Astronautenhelm (`astro`), Taschenlampe mit Lichtstrahl (`lampe`, `strahl`), Himmelsschrift aus Punkten (`PRO`, Buchstaben P R O S I T), Wasserbomben mit Spritzern (`wurf`), Regenschirm, der umklappt (`schirm`, `kuppel`), Gebisse im Glas (`GLAS`), Eimer, Planschbecken mit Enten (`pool`, `enten`), Wasserfontäne, Einkaufswagen voll Raketen (`rakG` trocken, `rakN` nass), Suchscheinwerfer (`schein`).
- Untertitel in zwei Teile schneiden (auf den Einstellungswechsel), statt drei bis vier Zeilen auf einmal: Dann verdecken sie den Witz im Bild nicht.
- Läuft eine Gruppe im Kreis um Rüdiger, ist die Nahaufnahme sonst zeitweise verdeckt: `{ frei: 1 }` in der Einstellung blendet die Senioren davor aus. Das fällt in drei Standbildern nicht auf, deshalb nach den ersten fertigen Stücken einen Kontaktbogen mit 6 Bildern pro Sekunde ansehen.
- Rendern: 65 Einstellungen, rund 40 Minuten mit zwei Läufen.
