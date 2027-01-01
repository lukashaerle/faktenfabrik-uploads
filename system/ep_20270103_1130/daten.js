// INHALT DER LISTE – Folge vom 03.01.2027 (Falschparken: Was kostet was?). Erklärung der Felder: system/t14/liste/daten.js
export default {
  chip: 'Kleingedruckt',
  auftakt: ['EINFAHRT ZU?', 'IST BILLIGER'],
  titel: ['FALSCHPARKEN:', 'WAS KOSTET WAS?'],
  titelKarte: ['EINFAHRT ZUGEPARKT:', 'NUR 10 €?'],
  frage: ['WAS SOLLTE AM', 'TEUERSTEN SEIN?'],
  quelle: 'BUSSGELDKATALOG (BKATV) — STAND 01.01.2027',
  merk: 'SPEICHERN',
  farben: ['#0a1430', '#12234a', '#1c3566', '#274579'],
  einstieg: { zaehlwort: 'Acht', kernwort: 'billiger' },
  ersterAbsatz: 3, quelleAbsatz: 11, frageAbsatz: 12, bitteWort: 'Schreib',
  zeilen: [
    { fall: 'Einfahrt zugeparkt', wert: 'AB 10 €', art: 'geld', wort: '10' },
    { fall: 'Ohne Parkschein', wert: '20–40 €', art: 'geld', wort: '20', zusatz: [['BIS 30 MIN. / ÜBER 3 STD.', '40']] },
    { fall: 'Im Halteverbot', wert: '25 €', art: 'geld', wort: '25' },
    { fall: 'Auf dem Gehweg', wert: '55 €', art: 'rot', wort: '55', zusatz: [['RADWEG GENAUSO', 'Euro']] },
    { fall: 'In zweiter Reihe', wert: '55 €', art: 'rot', wort: '55' },
    { fall: 'Behindertenparkplatz', wert: '55 €', art: 'rot', wort: '55', zusatz: [['OHNE AUSWEIS', 'Wieder']] },
    { fall: 'E-Auto-Platz', wert: '55 €', art: 'rot', wort: '55', zusatz: [['MIT VERBRENNER', 'Diesel']] },
    { fall: 'Feuerwehrzufahrt', wert: '100 €', art: 'rot', wort: '100', geheim: ['die Feuerwehr …', 'Feuerwehrzufahrt'], zusatz: [['SONST 55 €', '55'], ['BEI EINSATZ: + 1 PUNKT', 'Einsatz']] },
  ],
};
