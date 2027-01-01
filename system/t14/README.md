# T14 – Bauanleitung für die drei Test-Formate (23.12.2026 bis 05.01.2027)

Gilt für Slots mit `"test": "T14"` in `themen.json`. Die Rahmen-Regeln (welche Datei wohin, Log, Auswertung) stehen im Block „14-TAGE-TEST T14“ oben in `system/WORKFLOW.md`. Hier steht, wie die drei Formate gebaut werden. Vorbild sind die drei Videos vom 23.12.2026, die Lukas abgenommen hat.

| Slot | `format_test` | Vorlage zum Kopieren | Skript | Ergebnis |
|---|---|---|---|---|
| 11:30 | `liste` | `system/t14/liste/` (Mechanik fertig, nur Inhalt und Bild neu; **Muster mit Auftakt: `system/t14/liste_drohne/`**) | 12 Absätze, rund 150 Wörter | 61–70 s + stumme Karte 8,5 s |
| 17:30 | `recht` | `system/t14/recht/` (Beispiel „Zwei Radfahrer“) | 14 Absätze, rund 150 Wörter | 61–70 s |
| 20:00 | `pruefung` | `system/ruediger/ep_vorlage_pruefung/` (Folge Spielstraße) | 10 Absätze, rund 145 Wörter | 61–70 s |

## 0. Der Anfang (neu ab 25.12.2026, WORKFLOW T13) – zuerst bauen, zuerst prüfen

Die ersten drei Sekunden entscheiden: Dort gehen auf TikTok rund 60 von 100 Leuten, danach nur noch wenige pro Sekunde. Eigene Werte (33 Videos, 8.–24.12.2026):

| Anfang | YouTube: bleibt | TikTok: noch da nach 3 s |
|---|---|---|
| erster Satz ist eine Aussage | 56 % | 48 % |
| erster Satz ist eine Frage | 44 % | 38 % |
| ein großer Gegenstand, dem etwas passiert | 56 % (Unterschied nicht gesichert) | 50 % |
| Landschaft, wartende Person oder Texttafel | 51 % | 41 % |

Stärkste Anfänge: „Eine Kanne heißes Wasser rettet deine Eisscheibe.“ (Wasser läuft über die vereiste Scheibe, 69 %), „Dein Weihnachtsbaum aus dem Wald kann dreihundert Euro kosten.“ (Säge im Stamm, Baum kippt, 68 %), „Ab Februar kannst du jeden Handy-Akku selbst tauschen.“ (63 %). Schwächste: „Geschenk kaputt? Acht Regeln, die dein Geld retten.“ (Texttafel, 23 %), „Kfz-Versicherung wird teurer?“ (Auto steht, 34 %).

**Satz:** `einstieg` aus dem Slot wörtlich, höchstens 10 Wörter, sagt eine Folge für dich. Der Satz muss auch allein stimmen.
**Bild:** `auftakt` aus dem Slot. Der Gegenstand ist mindestens ein Drittel des Bildes breit, steht in der Mitte (y 480–1250) und ist in Bild 0 schon in Bewegung. Bis Sekunde 1,5 ist sichtbar etwas passiert (gebrochen, gekippt, geplatzt, gerissen, gestempelt), bis Sekunde 3 kommt ein zweiter Schlag auf das stärkste Wort.
**Takt (Beispiel Drohne):** 0–0,7 s Anlauf, 0,7 s Einschlag, auf dem stärksten Wort (rund 1,9 s) der zweite Schlag mit der Zahl, danach läuft etwas weiter, bis der Satz zu Ende ist (dort fliegen Geldscheine weg). Du-Sicht, wo es geht: Deine Hände halten die Fernbedienung.
**Prüfen:** Zuerst nur den Auftakt bauen und ansehen (`bilder.py … --zeiten 0,0.3,0.7,1,1.5,2,2.5,3 --blatt auftakt`): Versteht man ohne Ton in einer Sekunde, worum es geht? Erst dann den Rest. Am fertigen Video `python3 system/t14/anfang.py <Video.mp4> "<erster Satz>"`, muss „ANFANG OK“ melden.

- **Liste:** Der Auftakt ist eine eigene Szene über das ganze Bild (`KULISSE.auftakt` in `kulisse.js`, Titel dazu in `daten.js` → `auftakt`). Mit Satz 2 (`zweiter_satz`) wischt sie nach oben weg und die Zeilen der Tafel ploppen nacheinander auf; das macht `liste.js` von selbst. Beispiel: `system/t14/liste_drohne/` (`auftakt.jpg` zeigt den Ablauf). Die stumme Karte hat keinen Auftakt; ihr Titel (`titelKarte`) nennt ebenfalls zuerst die Folge („NEUE DROHNE: / BIS 50.000 € STRAFE“ statt „8 REGELN …“). Bausteine:
  - `bau({ svg, defs, ctx })` zeichnet einmal alles und gibt die Teile zurück, `bild(t, c, ctx)` bewegt sie; `ctx.tKern` = Zeitpunkt von `einstieg.kernwort` (zweiter Schlag), `ctx.tAuf` = Ende der Szene.
  - `toene(ctx)` gibt `[Zeit, Ton, Lautstärke]` zurück, `schnitte(ctx)` die Zeitpunkte der Kamera-Stöße, `texte({ ov, ctx, mitte })` optional einen Stempel oder eine Zahl.
  - Untertitel-Band (y 1290–1420) und Titel (y 300–530) freihalten: Was dort nur durchfliegt, ist in Ordnung, stehen bleiben darf dort nichts.
- **Wer hat recht?:** Der Streit ist in Bild 0 schon in vollem Gang, das Streitobjekt groß in der Mitte. Erst mit Absatz 3 weitet die Kamera auf. Der erste Satz (`einstieg`, steht in jedem Slot) sagt, was dir gerade passiert, und verrät nie, wer recht hat.
- **Rüdiger:** „Prüfungsfrage.“ bleibt das erste Wort. Das verrückteste Bild bleibt rund drei Sekunden stehen (zwei bis drei Kamerawinkel derselben Szene, `w` vorgezogen), während Tag und Ort gesprochen werden. Erst mit „Du …“ kommt der ruhige Anfang. Unter „PRÜFUNGSFRAGE“ steht von Bild 0 an die Frage aus `pruefungsfrage` (`frageSchild` in der Vorlage). `hookcheck.py` hier nicht anwenden, der Wortlaut steht in Abschnitt 4 fest.

## 1. Für alle drei gleich

- **Zuerst WORKFLOW T15 lesen („Nicht trocken“):** „Aber … also …“ statt Aufzählung, jede Stufe größer, bis zur letzten Sekunde neue Bilder, Pointe am Schluss. Die Absatz-Pläne unten sagen, WAS vorkommt; T15 sagt, WIE es verbunden wird.

- **Länge:** 145–155 Wörter und 950–1.100 Zeichen mit Regie-Tags ergeben 64–68 s. Unter 61 s nicht abgeben (TikTok zählt erst Videos über einer Minute), über 70 s kürzen. Vor der Aufnahme Wörter zählen.
- **Stimme:** genau EINE Aufnahme, wie immer (11:30 und 17:30 Jesco, 20:00 Christian Plasa). Ein Video hat rund 1.000 Zeichen, das kostet rund 500 ElevenLabs-Credits. Abkürzungen lautschriftlich („Em-Pe-U“), Zahlen als Wörter; danach in `words.json` zurück auf Ziffern (`fix.json` für `tighten.py`).
- **`hookcheck.py`:** Steht `einstieg` im Slot, ist der erste Satz entschieden. Sonst zählt für T14 nur `--hooks` (drei Varianten, die beste mit mindestens 70 Punkten). Die Skript-Prüfung (10 Zeilen, 750 Zeichen, Schleife) passt nicht zu diesen Formaten, ihre Meldungen ignorieren.
- **Fakten:** Jede Zahl, jede Regel vor der Aufnahme an der Quelle aus dem Slot prüfen (Feld `quellen`, `pruefen`). Was sich nicht belegen lässt, fliegt raus. Bei Recht und Geld informieren, nie beraten; in die Caption „Nur zur Information, keine Rechtsberatung.“
- **Kein** Kaltstart, kein gesprochener Vorspann, kein „Mehr Fakten frisch aus der Fabrik“, keine Folgen-Aufforderung (Ausnahme: der feste Like-Satz bei Rüdiger).
- **Alle 3 Sekunden passiert sichtbar etwas.** Jede Bewegung startet auf dem gesprochenen Wort.
- **Jede Folge ist ein Einzelstück:** eigenes Bild zum Thema, nie nur neuer Text auf der Kulisse vom Vortag.

### Übergabe (nach `fertig.py`)

```
python3 system/lib/tiktok_klein.py <EP>/FAKTENFABRIK_<Name>.mp4 <EP>/FAKTENFABRIK_<Name>_TT.mp4     # TikTok, höchstens 3,7 MB
```
Branch „freigabe“, Ordner `<Datum>/`:

| Datei dort | `liste` | `recht`, `pruefung` |
|---|---|---|
| Video für Lukas (`video`) | `1130.mp4` = gesprochene Liste (die `_IG`-Datei aus `<EP>`) | `<slot>_IG.mp4` |
| Instagram (`ig_upload_id`) | `1130_IG.mp4` = **Karte** (die `_IG`-Datei aus `<EP>/karte`), Feld `video_ig` | `<slot>_IG.mp4` |
| TikTok (`video_tiktok`) | `1130_TT.mp4` = gesprochene Liste | `<slot>_TT.mp4` |
| YouTube (vidIQ-Entwurf) | gesprochene Liste; bei `"karte_youtube": true` die Karte (`FAKTENFABRIK_<Name>_Karte.mp4`) | Hauptvideo |

Alle Dateien vor dem Hochladen kurz mit `ffprobe` prüfen (Länge, 1080×1920; `_TT` 720×1280 ist richtig).

### Captions (TikTok und Instagram gleich; YouTube mit allen Quellen-Links, der Musik-Lizenz und „ #shorts“ im Titel)

```
LISTE                                   WER HAT RECHT?                              RÜDIGER
<Hook-Satz>                             <Hook-Satz>                                 <Vorhaben mit Witz> 🚗
Kleingedruckt #<folge>                  Wer hat recht? #<folge>                     Chaos-Level <n>: Jeder Like, jeder Kommentar und jedes Abo macht Rüdiger morgen noch crazier. 👀
<Suchfrage> Die Liste:                  <Suchfrage> Erst tippen, dann weiterlesen. 👇  Prüfungsfrage: <Frage> A, B, C oder D? 👇
1. <Fall>: <Folge>  (alle Zeilen)       <Team A> oder <Team B>?                     Rüdigers Strafzettel: <Betrag + Quelle, ohne Lösung>
<Schlussfrage>                          Die Regel: <Regel, Betrag, Paragraf>        KI-Zeile
Nur zur Information, keine Rechtsberatung. (alle drei außer Rüdiger)                Je mehr Likes, Kommentare und Abos, desto crazier wird Rüdiger in der nächsten Folge.
Quellen: <kurz, mit Abrufdatum>         Quellen: …                                  Musikzeile mit den benutzten Stücken
KI-Zeile · Musikzeile · 4 Hashtags      KI-Zeile · Musikzeile · 4 Hashtags          5 Hashtags
```
Muster zum Abschreiben: `texte.json` in den Branches `fertig-2026-12-23-1130`, `-1730`, `-2000`. Titel: Suchfrage oder Suchbegriff vorn, höchstens 60 Zeichen; die Reihe („ | Kleingedruckt“, „ | Wer hat recht?“, „ | Rüdiger“) nur, wenn sie noch passt. Der Titel verrät bei „Wer hat recht?“ und Rüdiger nie die Antwort.

## 2. LISTE (11:30)

**Skript (`script.txt`, ein Absatz pro Zeile):**
1. Hook = `einstieg` aus dem Slot: die eine Folge, die weh tut oder überrascht (Abschnitt 0). Sein stärkstes Wort kommt in `einstieg.kernwort`.
2. `zweiter_satz`: kündigt die Liste an und nennt die Zahl („Acht Regeln vor dem ersten Flug.“ → `einstieg.zaehlwort`), dazu nach Möglichkeit ein halber Satz, der auf eine Zeile weiter unten neugierig macht. Das muss stimmen.
3. bis 10. je Zeile ein Absatz: „Eins. <Fall>: <Folge>.“ Zuerst der Fall, dann die Folge – die Zahl springt genau auf ihr Wort auf. Die überraschendste Zeile nicht an den Anfang, sondern auf Platz 6 bis 8.
11. optional: „Alle Beträge stehen im …“ (Quelle).
12. Schlussfrage, auf die man mit einer Nummer antworten kann, plus „Schreib sie in die Kommentare.“

**Bauen:**
```
cp -r system/t14/liste system/ep_<datum>_1130          # immer zuerst kopieren (die Pfade ../stil3d stimmen nur dort)
cp system/t14/liste_drohne/kulisse.js system/ep_<datum>_1130/   # Kulisse MIT Auftakt als Ausgangspunkt, dann alles neu zeichnen
# voice_orig.mp3 und words_raw.json ablegen, script.txt schreiben
cd system/ep_<datum>_1130 && python3 ../lib/tighten.py && python3 ../lib/hookvoice.py && cd ../..
python3 system/stil3d/tools/neu.py system/ep_<datum>_1130
# daten.js ausfüllen (Titel, Zeilen, Wörter), kulisse.js zeichnen – liste.js bleibt unverändert
sh system/stil3d/tools/bauen.sh system/ep_<datum>_1130 && sh system/stil3d/tools/bauen.sh system/ep_<datum>_1130/karte
python3 system/stil3d/tools/bilder.py system/ep_<datum>_1130 --alle 0.5 --blatt pruef          # bis PRUEFUNG OK, Bogen ansehen
python3 system/stil3d/tools/bilder.py system/ep_<datum>_1130/karte --zeiten 0,4,8                # einzige erlaubte Meldung: „SPEICHERN …“ im Untertitel-Band
python3 system/stil3d/tools/render.py system/ep_<datum>_1130 --fps 60 && python3 system/stil3d/tools/fertig.py system/ep_<datum>_1130 <Name>
python3 system/stil3d/tools/render.py system/ep_<datum>_1130/karte --fps 60 && python3 system/stil3d/tools/fertig.py system/ep_<datum>_1130/karte <Name>_Karte
```
- `daten.js` sagt bei jedem Feld, wie lang es sein darf. `auftakt` (Titel über der Auftakt-Szene) und `titelKarte` (Titel nur auf der stummen Karte) sind seit 25.12. dabei. `such`-Wörter treffen auch Wortanfänge: „25“ findet zuerst „250“, dann hilft `['25', 1]`. `wort` muss so in `words.json` stehen, wie es dort geschrieben ist (Zahlen als Ziffern). Findet die Mechanik ein Wort nicht, nennt die Fehlermeldung die Zeile.
- Macht Satz 2 auf eine bestimmte Zeile neugierig, bekommt sie `geheim`: Dann leuchtet genau diese Zeile auf (Beispiel: Zeile 2 in `system/t14/liste_geschenk/daten.js`).
- 6 bis 8 Zeilen. Farben (`art`): gelb = Betrag oder Frist, rot = verboten oder Strafe, grün = erlaubt oder gut für dich, weiß = neutral.
- **Kulisse:** Platz oben y 0–230 und unten y 1480–1900, dazwischen bleibt es ruhig und dunkel. Bei jeder Zeile passiert unten etwas, das zu dieser Zeile gehört; der Höhepunkt liegt auf `ctx.tW[i]`. Drei fertige Beispiele: `system/t14/liste_drohne/kulisse.js` (Garten: Drohne macht zu jeder Zeile etwas anderes, mit Auftakt), `system/t14/liste/kulisse.js` (Straße: Fahrzeug fährt ein, Polizei stoppt es) und `system/t14/liste_geschenk/kulisse.js` (Fließband: Gegenstand fährt ein, Presse stempelt ihn, oben geht eine Lampe an; dort nur `GEGENSTAENDE` neu zeichnen; lief am 24.12.). Neuestes Muster (27.12.2026): `system/ep_20261227_1130/kulisse.js` (Haus im Schnitt mit acht Stockwerken: Kamera fährt mit jeder Zeile einen Stock höher, Figuren von vorn, Zähler als Schlüsselbrett oben). Dazu (28.12.2026) `system/ep_20261228_1130/kulisse.js`: Kalender-Monster „31“ (`monster()`, exportiert: Maul, Augen, Bauch und Arme steuerbar), frisst zu jeder Zeile etwas und wächst durch vier Welten (Wohnzimmer, Straße, Stadt, Weltall), oben brennt eine Lunte bis zur Rakete ab. Dazu (29.12.2026) `system/ep_20261229_1130/kulisse.js`: Böller-Figur (`boeller()`, exportiert: Gesicht, Arme, Lunte mit Funke, Farbe, Hut und Sonnenbrille steuerbar), Kamerafahrt durch sechs Orte (Laden, Garten, Straße, Reetdachhaus, Hinterhof, Wache), oben acht Raketen mit Schlössern; Auftakt mit Knall, Rauch und Handschellen in Du-Sicht. Dazu (30.12.2026) `system/ep_20261230_1130/kulisse.js`: Tankstelle mit Zapfsäule als Gegenspielerin (Figuren in `flach/tanken.js`), Kamerafahrt durch sieben Orte und Rückspulen zum Anfang, oben acht Kanister, die leerlaufen. Dazu (31.12.2026) `system/ep_20261231_1130/kulisse.js`: Nachtschicht in der Backstube mit lebender Stechuhr (Figuren in `flach/nacht.js`), vier Orte (Backstube, Park, Weihnachtszimmer, Straße), Uhr und Fenster zeigen die Zeit der Zeile, oben sieben Sektgläser, die sich füllen. Dazu (01.01.2027) `system/ep_20270101_1130/kulisse.js`: der Boden ist der Kalender (Figuren in `flach/bruecke.js`), jeder Urlaubstag fällt als Brett ins Loch, fünf Orte (Neujahrsnacht, Ostern, Mai, Büro/Garten, Strand), oben acht Brücken, über die ein Koffer wandert; Auftakt mit gestreifter Diebeshand am Kalender. Dazu (02.01.2027) `system/ep_20270102_1130/kulisse.js`: Aktenvernichter mit Gesicht läuft dem Fahrer nach (Figuren in `flach/schredder.js`), jede Zeile ist eine eigene Szene (Amt, Schlange, Grenze, Gehweg, Alpen, Windschutzscheibe, Abschleppwagen, Autohaus), oben acht Schilder an einer Straße; Auftakt in Du-Sicht mit Händen am Schein. Dazu (03.01.2027) `system/ep_20270103_1130/kulisse.js`: eine durchgehende Straße mit acht falschen Parkplätzen, ein Strafzettel mit Gesicht läuft dem Auto nach und wächst mit der Summe auf seinem Bauch (Figuren in `flach/knolle.js`), oben acht Parkuhren, die aufwachen; Auftakt: Strafzettel klatscht auf die Scheibe, aus 100 wird 10. Nicht zwei Tage hintereinander dieselbe Kulisse. Weitere Ideen: Bahnsteig mit einfahrenden Zügen, Schreibtisch mit Aktenstapel, Kalenderwand, Ladentheke, Himmel mit Drohne.
- Die Karte entsteht aus denselben Dateien (Ordner `karte/`), dort ist nichts anzupassen.

## 3. WER HAT RECHT? (17:30)

**Skript (14 Absätze):**

| Absatz | Inhalt | Beispiel |
|---|---|---|
| 1 | Lage als Hook, Du-Form, höchstens 12 Wörter | „Zwei Radfahrer nebeneinander – und du kommst nicht vorbei.“ |
| 2 | Streitfrage | „Dürfen die das? Oder müssen sie Platz machen?“ |
| 3–4 | Ort, Zahl, Zuspitzung | „Landstraße. Hundert sind erlaubt. Du rollst mit fünfundzwanzig hinterher.“ |
| 5 | der verbreitete Irrtum | „Dein Gefühl sagt: Radfahrer müssen hintereinander fahren.“ |
| 6–7 | warum das plausibel klingt oder was sich geändert hat, ohne das Urteil zu verraten | „Das war auch lange die Grundregel. Bis zweitausendzwanzig.“ |
| 8 | Frage noch einmal, endet mit „Ja oder nein?“ | danach **2,0–2,3 s Stille** für den Countdown 3-2-1 |
| 9 | Urteil und Regel in einem Satz, bei 50–60 % der Länge | „Ja. Nebeneinander fahren ist erlaubt – solange niemand behindert wird.“ |
| 10 | Fundstelle (Paragraf oder Urteil mit Gericht) | „So steht es in Paragraf zwei der Straßenverkehrsordnung.“ |
| 11 | die Grenze der Regel, als Vergleich links/rechts im Bild | „an einem kämst du vorbei, an zweien nicht“ |
| 12–13 | Betrag oder Folge, dazu der häufigste eigene Fehler | „zwanzig Euro“, „dreißig Euro“ |
| 14 | Schlussfrage mit zwei Lagern | „Team Auto oder Team Fahrrad?“ |

**Stille für den Countdown:** nach `tighten.py` mit `recut.json` einsetzen, z. B. `{"order": [[0, 64], [65, 154]], "gaps": [2.3], "lead": 0.02}` (Wort 64 = „nein?“), dann `python3 ../lib/recut.py recut.json`.

**Bild** (STIL FLACH, Beispiel `recht/episode.js` komplett lesen, Ablauf wie jede flache Folge: `neu.py` → `episode.js` → `bauen.sh` → `bilder.py` → `render.py` → `fertig.py`):
- Kopfzeile `new Overlay(DATA, { chip: 'Wer hat recht?' })`. Ab Bild 0 stehen die Szene und die Streitfrage im Bild („DÜRFEN DIE / DAS?“, Block `hl s`, y 330).
- Eine Szene, die sich durch das ganze Video zieht, möglichst von oben oder klar von der Seite; die Kamera fährt, es gibt keine Folien. Verkehr: Draufsicht wie im Beispiel. Streit zwischen zwei Menschen: links und rechts die Personen, das Streitobjekt in der Mitte; mit jedem Argument rutscht es zu einer Seite, beim Urteil springt es zum Gewinner.
- „JA“ und „NEIN“ als zwei Tafeln (y 1130), Countdown groß in der Mitte (y 880), jede Zahl mit `tick`.
- Urteil als Stempel auf das Wort: „ERLAUBT“ grün oder „VERBOTEN“ rot (bei Geldfragen „JA“ / „NEIN“), Ton `thud` + `ding`. Vorher deuten weder Farben noch Bilder die Antwort an.
- Beträge als Anzeige-Block (`ro`): Etikett, große Zahl, Zeile mit Fundstelle und Stand.
- Vergleichsbild für Absatz 11: zwei Felder nebeneinander, darunter „PASST“ grün und „ZU ENG“ rot (oder passende Wörter).

**So wird der Streit nicht trocken (ab 25.12.2026, T15):** Zwischen Absatz 2 und dem Countdown eskaliert der Streit in drei Stufen, jede größer und jede die Folge der vorigen. Beispiel Ohrringe: Er will sie zurück. **Also** nimmst du sie nicht mehr ab, nicht mal beim Schlafen. **Aber** er kommt mit dem Anwalt. **Also** kommst du mit deiner Oma. Die Absätze 6–7 (warum das falsche Gefühl plausibel klingt) stecken in diesen Stufen, nicht als eigene Erklärung. Die Fundstelle (Absatz 10) steht nur als Tafel im Bild; ihre Zeit bekommt die Eskalation. Nach dem Urteil kippt der Streit noch einmal, der letzte Satz vor der Schlussfrage ist eine Pointe. Die Regel, ihre Grenze und der Betrag müssen trotzdem vorkommen und stimmen.

## 4. RÜDIGER ALS PRÜFUNGSFRAGE (20:00)

Es gilt `system/ruediger/README.md` (Figuren v5, Schnitt, Musik, Chaos-Level, Kamera, Rendern) mit diesen Änderungen:

- **Erste Worte „Prüfungsfrage.“** statt „Das ist Rüdiger.“, und keine Chaos-Level-Ansage am Anfang. Das Schild „PRÜFUNGSFRAGE“ steht von Bild 0 bis zu Rüdigers Auftritt oben im Bild.
- **Erstes Bild = das verrückteste Bild der Folge** (`auftakt`) mit Rüdigers Gesicht groß, `w`-Weltzeit vorgezogen. Seit 25.12. bleibt diese Szene rund 3 s mit zwei bis drei Winkeln stehen, erst mit „Du …“ kommt der harte Schnitt an den ruhigen Anfang (Abschnitt 0).
- **Du-Sicht:** Du sitzt im roten Auto (Schild „DU“) oder stehst als Nachbar daneben, Rüdiger ist vor dir.
- **Länge 61–70 s, rund 35 Einstellungen,** 5 bis 6 Stufen der Eskalation.

**Skript (10 Absätze, 140–150 Wörter, höchstens 1.100 Zeichen mit Tags):**
```
[curious] Prüfungsfrage. <Tag>, <Uhrzeit>. <Ort in 2–5 Wörtern>. Du <deine Lage, ein Satz>. [annoyed] Und vor dir: Rüdiger. Scheiß Rüdiger.
[fast] <Was er will und warum es eilt – ein konkretes, komisches Detail>. [annoyed] Also <macht> Scheiß Rüdiger <den Regelbruch>. [mocking] „Merkt doch keiner.“
[fast] <Stufe 1: etwas Kleines geht schief>. <Stufe 2: noch einmal, größer>. <Stufe 3>.
<Zeugen reagieren unerwartet, z. B. halten sie Punktetafeln hoch>.
[building intensity] <Stufe 4: jemand macht ein Geschäft daraus>. <Stufe 5: es wird ein Ereignis>. <Stufe 6: Fernsehen, Behörde, ganze Stadt>
[shouting] <Der Name dafür, mit „von Rüdiger!“>
[excited] <Umkehrung: jemand Harmloses gewinnt>.
[deadpan] Und Scheiß Rüdiger? <Wo er jetzt steckt>. Kostet <belegter Betrag>.
[curious] Also: <Prüfungsfrage>? A: <…>. B: <…>. C: <…>. D: Frag Rüdiger.
Chaos-Level <n>. [excited] Jeder Like, jeder Kommentar und jedes Abo macht Rüdiger morgen noch crazier.
```
- Antworten: eine richtige, eine glaubhafte falsche, ein Witz, D ist immer „Frag Rüdiger“. Die richtige Antwort wechselt den Platz (steht im Feld `richtig`).
- **Jede Stufe folgt aus der vorigen (ab 25.12.2026, T15):** Zwischen den Stufen steht „Aber …“ oder „Also …“, nie „Dann“. Beispiel: Die Plakette fehlt. **Also** malt er eine. **Aber** die Farbe tropft. **Also** klebt er noch eine drüber. Fällt eine Stufe weg und niemand merkt es, war sie überflüssig.
- **Das Ende läuft weiter (ab 25.12.2026, T15):** Frage, Antworten und Like-Satz dauern bei Folge 9 rund 20 s, und dort passierte nichts Neues mehr. Jetzt: Frage und Antworten höchstens 10 s, Like-Satz höchstens 5 s, und hinter der Schrift geht die Eskalation weiter, mit einem neuen Winkel oder Ereignis alle zwei Sekunden (auf jede Antwort eines). Die Schrift bleibt, wo sie ist.
- **Nichts verraten:** Fragt die Folge nach der Regel, darf der Betrag gesprochen werden. Fragt sie nach dem Betrag, zeigt der Strafzettel nur den Paragrafen, und Absatz 8 endet ohne Zahl.
- Niemand wird verletzt, kein Unfall mit Menschen, nichts, was zum Nachmachen einlädt. Die Übertreibung ist auf den ersten Blick erfunden.
- „Merkt doch keiner.“ einmal, „Scheiß Rüdiger“ drei- bis fünfmal, nie im Titel.

**Bauen:** `cp -r system/ruediger/ep_vorlage_pruefung system/ruediger/ep_<datum>`. `scene.js` liest `words.json` aus dem eigenen Ordner und holt sich die Zeiten selbst (`T.xy = wt('Wort')`); nach der Aufnahme also zuerst `words.json` (Wörter aus `creative_get_flow_run_status`, ungekürzt) ablegen und die `T`-Zeile auf die neuen Wörter umschreiben. Dann Welt, `rState`, `rueGesicht`, `shots`, `caps`, `drawLabels`, `ton.json`. Wiederverwendbar: Kinder mit Tafeln, Schneemänner, Bude mit Schlange, Tribüne, Zielbogen, Hubschrauber mit Kameramann, Oma Erna, Riesen-Schneemann, Strafzettel, Konfetti. Höchstens die Hälfte davon in einer neuen Folge zeigen, der Rest ist neu.

**Zeitplan der Nacht:** Skript bis 01:45, Stimme bis 02:00, Szene bis 03:30, alle Standbilder geprüft bis 04:15, dann rendern (rund 35 Minuten mit zwei Läufen), Übergabe bis 05:30.

## 5. Kurze Fassungen (nur, wenn es sonst nicht fertig wird)

- Liste: 6 Zeilen, rund 110 Wörter. Karte trotzdem mit allen belegten Zeilen.
- Wer hat recht?: Absätze 3–4, 6–7 und 12–13 je auf einen Satz, rund 90 Wörter, Countdown bleibt.
- Rüdiger: Standbilder um 04:15 nicht in Ordnung → 80 Wörter, 35 s, Vorlage `ep_vorlage_v5`, aber mit „Prüfungsfrage.“ als erstem Wort und derselben Frage.
- Im `hinweis` der Freigabe vermerken: „kurze Fassung, Grund: …“.

## 6. Prüfliste vor der Übergabe

0. Anfang nach Abschnitt 0 geprüft (Aussage, großer Gegenstand, Bewegung ab Bild 0). 1. Länge 61–70 s, Karte 8,5 s. 2. Bild 0 zeigt Titel oder Frage und die Szene. 3. Jede Zahl im Bild stimmt mit Stimme, Caption und Quelle überein. 4. Bei „Wer hat recht?“ und Rüdiger verrät nichts vor der Zeit die Antwort. 5. `bilder.py` meldet PRUEFUNG OK, Kontaktbogen angesehen. 6. Ton −14 bis −15 LUFS. 7. `_TT`-Datei höchstens 3,7 MB. 8. Freigabe-Eintrag mit `video`, `video_tiktok`, bei der Liste `video_ig`, dazu `test`, `format_test`.
