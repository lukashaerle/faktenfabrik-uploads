// INHALT für die Liste am 24.12.2026 (Geschenk kaputt). wort/zusatz-Wörter nach der Aufnahme mit words.json abgleichen.
export default {
  chip: 'Kleingedruckt',
  titel: ['GESCHENK KAPUTT?', '8 REGELN FÜR DICH'],
  frage: ['WAS WUSSTEST', 'DU NOCH NICHT?'],
  quelle: 'QUELLEN: VERBRAUCHERZENTRALE · TEST.DE — 12/2026',
  merk: 'SPEICHERN FÜR NACH DEN FEIERTAGEN',
  farben: ['#0a0716', '#17123a', '#2a1f55', '#101a33'],
  einstieg: { zaehlwort: 'Acht', kernwort: 'Laden' },
  ersterAbsatz: 3, frageAbsatz: 11, bitteWort: 'Schreib',
  zeilen: [
    { fall: 'Defekt gekauft', wert: '2 JAHRE', art: 'geld', wort: 'zwei', zusatz: [['GEWÄHRLEISTUNG', 'Gewährleistung']] },
    { fall: 'Reparieren statt neu', wert: '3 JAHRE', art: 'geld', wort: 'drei', zusatz: [['GEKAUFT AB 31. JULI 2026', '31']] },
    { fall: 'Wer muss es beweisen?', wert: 'HÄNDLER', art: 'gruen', wort: 'Händler', zusatz: [['IM ERSTEN JAHR', 'ersten']] },
    { fall: 'Kassenbon weg', wert: 'GEHT', art: 'gruen', wort: 'geht', zusatz: [['KONTOAUSZUG ODER ZEUGE', 'Kontoauszug']] },
    { fall: 'Verpackung weg', wert: 'EGAL', art: 'gruen', wort: 'egal', zusatz: [['BEI EINEM DEFEKT', 'Defekt']] },
    { fall: '„Geh zum Hersteller!“', wert: 'FALSCH', art: 'rot', wort: 'Falsch', zusatz: [['DER LADEN IST ZUSTÄNDIG', 'Laden']] },
    { fall: 'Online bestellt', wert: '14 TAGE', art: 'geld', wort: '14', zusatz: [['WIDERRUF OHNE GRUND', 'ohne']] },
    { fall: 'Gefällt nur nicht', wert: 'KULANZ', art: 'rot', wort: 'Kulanz', zusatz: [['IM LADEN KEIN RECHT DARAUF', 'Laden']] },
  ],
};
