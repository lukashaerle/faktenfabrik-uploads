// INHALT DER LISTE – Folge vom 26.12.2026 (Bahn zu spät). Erklärung der Felder: system/t14/liste/daten.js
export default {
  chip: 'Kleingedruckt',
  auftakt: ['ZUG ZU SPÄT:', 'GELD ZURÜCK'],
  titel: ['8 BAHN-RECHTE', 'BEI VERSPÄTUNG'],
  titelKarte: ['ZUG ZU SPÄT:', 'BIS 50 % ZURÜCK'],
  frage: ['DEIN REKORD', 'IN MINUTEN?'],
  quelle: 'QUELLE: EU 2021/782 · BAHN.DE — STAND 25.12.2026',
  merk: 'SPEICHERN FÜR DIE RÜCKREISE',
  farben: ['#071226', '#0d2140', '#183a63', '#2a557f'],
  einstieg: { zaehlwort: 'Acht', kernwort: 'Geld' },
  ersterAbsatz: 3, quelleAbsatz: 11, frageAbsatz: 12, bitteWort: 'Schreib',
  zeilen: [
    { fall: 'Zugbindung ab 20 Min.', wert: 'WEG', art: 'gruen', wort: 'weg', zusatz: [['ANDERER ZUG ERLAUBT', 'anderen']] },
    { fall: 'ab 60 Minuten', wert: '25 %', art: 'geld', wort: '25', zusatz: [['VOM FAHRPREIS ZURÜCK', 'zurück']] },
    { fall: 'Warten ab 60 Min.', wert: 'ESSEN', art: 'gruen', wort: 'Essen', zusatz: [['+ GETRÄNKE, WENN VERFÜGBAR', 'Getränke']] },
    { fall: 'ab 120 Minuten', wert: '50 %', art: 'geld', wort: '50', zusatz: [['VOM FAHRPREIS ZURÜCK', 'Prozent']] },
    { fall: 'Heute kein Zug mehr', wert: 'HOTEL', art: 'gruen', wort: 'Hotel', zusatz: [['DIE BAHN ZAHLT', 'Hotel']] },
    { fall: 'Letzter Zug fällt aus', wert: 'TAXI', art: 'gruen', wort: 'Taxi', geheim: ['fährt dich heim …', 'letzte'], zusatz: [['BIS 120 €', '120'], ['OHNE ERSATZ DER BAHN', 'Euro']] },
    { fall: 'Deutschlandticket', wert: '1,50 €', art: 'geld', wort: '50', zusatz: [['JE FALL AB 60 MINUTEN', 'Fall']] },
    { fall: 'Unter 4 €', wert: '0 €', art: 'rot', wort: 'nichts', zusatz: [['DEUTSCHLANDTICKET: SAMMELN', 'dreimal']] },
  ],
};
