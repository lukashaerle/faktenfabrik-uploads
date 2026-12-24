// INHALT DER LISTE – Folge vom 25.12.2026 (Drohne geschenkt). Erklärung der Felder: system/t14/liste/daten.js
export default {
  chip: 'Kleingedruckt',
  auftakt: ['NEUE DROHNE:', 'BIS 50.000 €'],
  titel: ['8 DROHNEN-REGELN', 'SONST BIS 50.000 €'],
  titelKarte: ['NEUE DROHNE:', 'BIS 50.000 € STRAFE'],
  frage: ['WELCHE NUMMER', 'KANNTEST DU NICHT?'],
  quelle: 'QUELLEN: ADAC · LUFTVO § 21H — STAND 24.12.2026',
  merk: 'SPEICHERN VOR DEM ERSTEN FLUG',
  farben: ['#060d1c', '#0c1c38', '#17335b', '#2b5078'],
  einstieg: { zaehlwort: 'Acht', kernwort: '50.000' },
  ersterAbsatz: 3, quelleAbsatz: 11, frageAbsatz: 12, bitteWort: 'Schreib',
  zeilen: [
    { fall: 'ab 250 g oder Kamera', wert: 'ANMELDEN', art: 'geld', wort: 'registrieren', zusatz: [['BEIM LUFTFAHRT-BUNDESAMT', 'Luftfahrt-Bundesamt']] },
    { fall: 'Deine Nummer (e-ID)', wert: 'DRAUF', art: 'geld', wort: 'auf', geheim: ['klebt drauf …', 'Nummer'], zusatz: [['AUF JEDE DEINER DROHNEN', 'jede']] },
    { fall: 'Führerschein ab 250 g', wert: '25 €', art: 'geld', wort: ['25', 1], zusatz: [['DER KLEINE (A1/A3)', 'kleinen'], ['AB 16 JAHRE', '16']] },
    { fall: 'Haftpflicht', wert: 'PFLICHT', art: 'geld', wort: 'nicht', zusatz: [['EGAL, WIE KLEIN SIE IST', 'Egal']] },
    { fall: 'Flughöhe', wert: '120 m', art: 'geld', wort: '120', zusatz: [['HÖHER IST VERBOTEN', 'verboten']] },
    { fall: 'Sichtweite', wert: 'IMMER', art: 'geld', wort: 'immer', zusatz: [['HINTER DEM HAUS IST SCHLUSS', 'Hinter']] },
    { fall: 'Über Menschenmengen', wert: 'VERBOTEN', art: 'rot', wort: 'verboten', zusatz: [['AUCH DIE KLEINSTE DROHNE', 'Auch']] },
    { fall: 'Nachbars Garten', wert: 'VERBOTEN', art: 'rot', wort: 'Verboten', zusatz: [['MIT KAMERA', 'Kamera'], ['OHNE ERLAUBNIS', 'erlaubt']] },
  ],
};
