// INHALT DER LISTE – Folge vom 01.01.2027 (Brückentage 2027). Erklärung der Felder: system/t14/liste/daten.js
export default {
  chip: 'Kleingedruckt',
  auftakt: ['2027 KLAUT DIR', '4 FEIERTAGE'],
  titel: ['8 BRÜCKEN 2027:', 'SO HAST DU FREI'],
  titelKarte: ['BRÜCKENTAGE 2027:', 'BIS 30 TAGE FREI'],
  frage: ['WELCHE BRÜCKE', 'NIMMST DU?'],
  quelle: 'KALENDER 2027 BEI MO–FR · § 7 BURLG — STAND 31.12.',
  merk: 'SPEICHERN FÜR DEN ANTRAG',
  farben: ['#04121f', '#08283c', '#0d4258', '#125a6e'],
  einstieg: { zaehlwort: 'Acht', kernwort: '4' },
  ersterAbsatz: 3, quelleAbsatz: 11, frageAbsatz: 12, bitteWort: 'Schreib',
  zeilen: [
    { fall: 'Neujahr, ab heute', wert: '3 TAGE', art: 'geld', wort: '3', zusatz: [['0 URLAUBSTAGE', '0']] },
    { fall: 'Ostern', wert: '10 TAGE', art: 'geld', wort: '10', zusatz: [['4 URLAUBSTAGE', '4'], ['30.3.–2.4.', 'Urlaubstage']] },
    { fall: 'Ostern lang', wert: '16 TAGE', art: 'geld', wort: '16', zusatz: [['8 URLAUBSTAGE', '8'], ['22.3.–2.4.', 'hast']] },
    { fall: 'Himmelfahrt', wert: '4 TAGE', art: 'geld', wort: '4', zusatz: [['1 URLAUBSTAG', 'ein'], ['7.5.', 'Tag']] },
    { fall: '1. Mai + Himmelfahrt', wert: '9 TAGE', art: 'geld', wort: '9', zusatz: [['4 URLAUBSTAGE', '4'], ['3.–7.5.', 'danach']] },
    { fall: 'Himmelfahrt + Pfingsten', wert: '12 TAGE', art: 'geld', wort: '12', zusatz: [['6 URLAUBSTAGE', '6'], ['7.–14.5.', 'Urlaubstage']] },
    { fall: 'Fronleichnam', wert: '4 TAGE', art: 'geld', wort: '4', zusatz: [['BW BY HE NW RP SL', 'nicht'], ['1 TAG: 28.5.', 'Urlaubstag']] },
    { fall: 'Mai, 1. bis 30.', wert: '30 TAGE', art: 'gruen', wort: '30', geheim: ['haut den Chef um …', 'alles'], zusatz: [['17 URLAUBSTAGE', '17'], ['MIT NR. 7', 'Urlaubstage']] },
  ],
};
