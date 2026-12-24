// „Kleingedruckt“ als Aufdeck-Liste – Inhalt in daten.js, Bild in kulisse.js, Mechanik in liste.js.
import DATA from './data.json';
import D from './daten.js';
import KULISSE from './kulisse.js';
import { starte } from './liste.js';
starte(DATA, D, KULISSE);
