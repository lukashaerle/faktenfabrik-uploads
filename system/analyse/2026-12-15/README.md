# Auswertung vom 15.12.2026 (Head of Content)

Grundlage des Abschnitts „KURS AB 16.12.2026“ in `system/WORKFLOW.md`. Der Bericht steht im Dokument
„Faktenfabrik – Analyse und Optimierungsplan (15.12.2026)“.

## Daten
- Lebenszeit-Werte je Video, abgelesen am 15.12.2026 gegen 14:30 Uhr: YouTube Studio (Aufrufe, Engaged Views,
  Bleibequote, Ø-Anteil angesehen, Abos, Suchaufrufe), TikTok Studio, Instagram.
- `system/themen_log.json` (Reihe, Säule, Hook-Formel, Länge, Hook-Text) und `system/stats_log.json` (Abend-Schnappschüsse).
- Die abgelesenen Rohdaten (`yt_top.txt`, `yt_bottom.txt`, `yt_days.txt`, `yt_search.txt`, `tt.txt`, `ig.txt`, daraus `df.json`)
  liegen nicht in diesem öffentlichen Repo, sondern bei der Zentrale.

## Skripte (Reihenfolge)
| Datei | Zweck |
|---|---|
| `merge.py`, `prep.py`, `tags.py`, `label.py` | Quellen zusammenführen, Phasen und Merkmale bilden, Themenfeld und Hook-Rahmen einordnen → `df.json` |
| `a1.py`–`a5.py` | Verteilung, Uhrzeit und Reihe, Stil-Phasen, Zusammenhänge, Länge, Hook-Merkmale, Top 10 % |
| `a6.py` | dieselben Vergleiche bereinigt um die Stil-Phase |
| `a7.py` | Haltedauer und Aufrufe, Instagram-Stufe 2 je Reihe, stärkste und schwächste Videos |
| `a8.py` | Säule, Hook-Formel, Abos je Themengruppe |
| `snap.py`, `snap2.py` | Abend-Schnappschuss gegen Lebenszeit (warum 17:30 schwächer aussah) |
| `motion.py` | Bildbewegung und Gegenstandsgröße in den ersten 2 Sekunden gegen die Bleibequote |

## Wichtigste Ergebnisse
- YouTube: Median 1.038 Aufrufe je Video, 70 % zwischen 800 und 1.300. Uhrzeiten gleich (1.003 / 1.048 / 1.012, p = 0,94).
- Flacher Stil gegen FINN und Stil A: Bleibequote 55,5 % statt 45,8 %, Abos je Video 1,72 statt 0,46.
- Ausreißer nur bei Such-Themen: Huss (61 % der YouTube-Aufrufe über Suche und Google), Böller.
- Im flachen Stil: Aufrufe steigen mit dem Ø-Anteil angesehen (rho 0,60).
- Abos je 1.000 Aufrufe: Wissen 1,81, Strafe/Verbot 1,26, Fristen und Preise 0,43, Mach den Test 0,61.
- Bildbewegung, Gegenstandsgröße, Frage oder Zahl im Hook: kein messbarer Zusammenhang mit der Bleibequote (18 flache Videos).

## Kaltstart-Beispiel (K8, nicht aktiv)

`kaltstart_beispiel.patch` zeigt die Bauweise an der Folge vom 10.12.2026, 11:30 („Gehweg nicht geräumt“): Die bisherige `frame`-Funktion heißt `frameSzene(t, c, tEcht)`, eine neue `frame` zeigt in den ersten 0,8 s das stärkste Bild der Folge (hier der Sturz aus Szene E) und läuft danach normal weiter. Titel und Untertitel bleiben in echter Zeit, die Stimme startet unverändert bei 0,0 s. Das Vergleichsvideo alt gegen neu ging am 15.12.2026 an Lukas. Der Test startet erst nach seinem Ok (WORKFLOW, K8).
