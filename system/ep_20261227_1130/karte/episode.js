// Stumme Karte zur Liste (8,5 s): alles aufgedeckt, ohne Stimme und ohne Untertitel.
import D from '../daten.js';
import KULISSE from '../kulisse.js';
import { starte } from '../liste.js';
starte({ words: [], groups: [], paras: [], dur: 8.5 }, D, KULISSE, { karte: true });
