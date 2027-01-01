// Notfall: Kapitel aus einer Sicherung (fragen-sichern.mjs) in sets.js übernehmen. Anleitung: FRAGEN-EINSPIELEN.md
//   node scripts/fragen-einspielen.mjs <Sicherung.json>              zeigt nur, was darin steht
//   node scripts/fragen-einspielen.mjs <Sicherung.json> <id> [<id>]  ersetzt die Karten dieser Kapitel in sets.js
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const SETS = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'sets.js');
const [datei, ...ids] = process.argv.slice(2);
const sets = JSON.parse(fs.readFileSync(datei, 'utf8')).sets;
const laden = code => { const c = { location: { protocol: 'file:', pathname: '/', search: '' }, console, setTimeout, clearTimeout, URLSearchParams }; c.window = c; vm.createContext(c); vm.runInContext(code, c); return c; };
let code = fs.readFileSync(SETS, 'utf8');
const c = laden(code), da = new Set(c.SETS.map(s => s.id));
if (!ids.length) { Object.entries(sets).forEach(([id, e]) => console.log(id, '–', e.cards.length, 'Karten, gespeichert', e.savedAt, da.has(id) ? '' : '(gibt es in sets.js nicht)')); process.exit(0); }
// Alte Texte bekommen die gleichen Korrekturen wie im Spiel (applySetEdits)
c.EIN = JSON.stringify(Object.fromEntries(ids.map(id => { if (!sets[id] || !da.has(id)) throw new Error('Kapitel fehlt in der Sicherung oder in sets.js: ' + id); return [id, sets[id]]; })));
vm.runInContext('applySetEdits(JSON.parse(EIN))', c);
const soll = {};
for (const id of ids) {
  const cards = JSON.parse(JSON.stringify(c.SETS.find(s => s.id === id).cards)); soll[id] = JSON.stringify(cards);
  const start = code.indexOf("    id: '" + id + "',"), a = code.indexOf('\n    cards: [\n', start) + '\n    cards: [\n'.length, z = code.slice(a).search(/^ {4}\],?\r?$/m) + a;
  if (start < 0 || a < start || z < a) throw new Error('Kapitel in sets.js nicht gefunden: ' + id);
  code = code.slice(0, a) + cards.map(k => '      ' + JSON.stringify(k) + ',\n').join('') + code.slice(z);
}
const neu = laden(code); // Kontrolle, bevor geschrieben wird
neu.SETS.forEach(s => { const ist = JSON.stringify(s.cards), alt = JSON.stringify(c.SETS_ORIG.find(x => x.id === s.id).cards); if (ist !== (soll[s.id] || alt)) throw new Error('Kontrolle misslungen: ' + s.id); });
fs.writeFileSync(SETS, code);
ids.forEach(id => console.log(id, 'übernommen:', JSON.parse(soll[id]).length, 'Karten'));
