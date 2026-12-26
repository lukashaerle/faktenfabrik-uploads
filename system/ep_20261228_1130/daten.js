// INHALT DER LISTE – Folge vom 28.12.2026 (Das verfällt an Silvester). Erklärung der Felder: system/t14/liste/daten.js
export default {
  chip: 'Kleingedruckt',
  auftakt: ['BIS DONNERSTAG:', 'DEIN GELD WEG?'],
  titel: ['DAS VERFÄLLT', 'AN SILVESTER'],
  titelKarte: ['GELD WEG NACH', 'DEM 31. DEZEMBER'],
  frage: ['WAS HAST DU', 'NOCH OFFEN?'],
  quelle: 'QUELLEN: IHK · VERBRAUCHERZENTRALE — STAND 27.12.26',
  merk: 'SPEICHERN BIS SILVESTER',
  farben: ['#0b0a22', '#17133c', '#251c56', '#32256c'],
  einstieg: { zaehlwort: 'Acht', kernwort: 'verlierst' },
  ersterAbsatz: 3, quelleAbsatz: 11, frageAbsatz: 12, bitteWort: 'Schreib',
  zeilen: [
    { fall: 'Gutscheine aus 2023', wert: 'VERJÄHREN', art: 'rot', wort: 'verjähren', zusatz: [['NACH 3 JAHREN', '2023']] },
    { fall: 'Geld, fällig seit 2023', wert: 'VERJÄHRT', art: 'rot', wort: 'stoppt', zusatz: [['MAHNUNG REICHT NICHT', 'Mahnung']] },
    { fall: 'Steuererklärung 2022', wert: '31.12.', art: 'geld', wort: 'Donnerstag', zusatz: [['FREIWILLIG', 'Freiwillige'], ['EINGANG ZÄHLT', 'Nur']] },
    { fall: 'Riester-Zulage 2024', wert: '175 €', art: 'geld', wort: '175', zusatz: [['+ BIS 300 € JE KIND', 'Kind']] },
    { fall: 'Wohnungsbauprämie 2024', wert: 'BIS 70 €', art: 'geld', wort: '70', zusatz: [['PAARE: BIS 140 €', 'Euro']] },
    { fall: 'VL-Sparzulage 2022', wert: 'BIS 80 €', art: 'geld', wort: '80', zusatz: [['ARBEITNEHMERSPARZULAGE', 'Arbeitnehmersparzulage']] },
    { fall: 'Nebenkosten 2025', wert: 'MEIST 0 €', art: 'gruen', wort: 'nichts', geheim: ['hilft dir …', 'Nebenkostenabrechnung'], zusatz: [['ABRECHNUNG ERST 2027 DA', 'später']] },
    { fall: 'Resturlaub 2026', wert: 'BLEIBT', art: 'gruen', wort: 'nicht', zusatz: [['MEIST', 'meist'], ['OHNE WARNUNG VOM CHEF', 'meist']] },
  ],
};
