// Sichert die Fragen, die die Lehrperson im Fragen-Editor geändert hat (sie liegen nur in der Datenbank, nicht in sets.js).
// Aufgerufen von der wöchentlichen Backup-Aufgabe. Einspielen: siehe FRAGEN-EINSPIELEN.md.
//
//   node scripts/fragen-sichern.mjs --url https://<seite>/api/sets --ziel <Ordner> --vorher "<Dateiname der letzten Sicherung>"
//   (gibt es noch keine Sicherung: --vorher keine)
//
// Der Zielordner muss ausserhalb des Repos liegen: Das Repo ist öffentlich, die Sicherung gehört nur nach Google Drive.
// Schreibt Lernarena-Fragen_JJJJ-MM-TT_<n>-Kapitel_<m>-Karten_(<Reihe>~<Kapitel>=<Karten>,…)[_PRUEFEN].json (zum Einspielen) und Lernarena-Fragen_Gesamt.txt
// (alle Fragen zum Nachlesen). Letzte Ausgabezeile: JSON mit ergebnis OK, PRUEFEN (gesichert, aber auffällig) oder FEHLER (nichts gesichert).
// Ausgegeben werden nur Kapitelnamen und Zahlen, nie Fragentexte.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = n => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : undefined; };
const name = id => (/^[\w-]{1,40}$/.test(id) ? id : '(unlesbarer Name)');
const gruende = [], loesungen = [];
function ende(ergebnis, mehr = {}) {
  console.log(JSON.stringify({ ergebnis, ...mehr, gruende, loesungen: [...new Set(loesungen)].slice(0, 3) }));
  process.exit(ergebnis === 'OK' ? 0 : ergebnis === 'PRUEFEN' ? 2 : 1);
}
function fehler(grund, ...tipps) { gruende.push(grund); loesungen.push(...tipps); ende('FEHLER'); }

process.on('uncaughtException', e => { gruende.push('Beim Sichern ist ein technischer Fehler aufgetreten (' + (e.code || e.name) + ').'); loesungen.push(NOCHMALS, 'Claude in einer neuen Sitzung nach der Ursache suchen lassen.'); ende('FEHLER'); });
const NOCHMALS = 'Das Backup von Hand nochmals starten (empfohlen bei einer kurzen Störung).';
const url = arg('url'), ziel = arg('ziel') && path.resolve(arg('ziel')), vorher = arg('vorher');
if (!url || !ziel) fehler('Aufruf unvollständig: --url und --ziel sind nötig.', 'Den Auftragstext der Backup-Aufgabe korrigieren.');
if (ziel === REPO || ziel.startsWith(REPO + path.sep)) fehler('Der Zielordner liegt im öffentlichen Repo.', 'Einen Ordner ausserhalb des Repos angeben.');
fs.mkdirSync(ziel, { recursive: true });

// 1. Holen (mit curl, weil es den Proxy der Cloud-Umgebung von selbst benutzt). Weiterleitungen gelten als Fehler.
const roh = path.join(ziel, '.antwort.tmp');
let code = '000', text = '';
try {
  code = execFileSync('curl', ['-sS', '--max-time', '40', '--retry', '3', '--retry-delay', arg('pause') || '5', '--retry-all-errors', '-o', roh, '-w', '%{http_code}', url], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  text = fs.existsSync(roh) ? fs.readFileSync(roh, 'utf8') : '';
} catch (e) { code = String(e.stdout || '').trim() || '000'; } finally { fs.rmSync(roh, { force: true }); }
if (code === '000') fehler('Die Lernarena-Seite ist nicht erreichbar.', NOCHMALS, 'Prüfen, ob die Adresse in der Claude-Umgebung noch freigegeben ist.', 'Prüfen, ob sich die Adresse der Lernarena geändert hat.');
if (code !== '200') fehler('Die Lernarena-Seite antwortet mit Fehler ' + code + '.', NOCHMALS, code === '403' ? 'Prüfen, ob die Adresse in der Claude-Umgebung noch freigegeben ist.' : 'Prüfen, ob sich die Adresse der Lernarena geändert hat.', 'In Vercel nachschauen, ob die Lernarena läuft.');
let j = null; try { j = JSON.parse(text); } catch (e) { }
if (!j || typeof j !== 'object' || !j.sets || typeof j.sets !== 'object' || Array.isArray(j.sets)) fehler('Die Antwort der Lernarena-Seite ist leer oder unlesbar.', NOCHMALS, 'In Vercel nachschauen, ob die Lernarena läuft.');
if (j.redis !== true) fehler('Die Lernarena ist nicht mit ihrer Datenbank verbunden.', 'In Vercel unter Storage nachschauen, ob die Datenbank noch verbunden ist (empfohlen).', 'Claude in einer neuen Sitzung nach der Ursache suchen lassen.');

// 2. Prüfen. Auffälliges wird trotzdem gesichert.
const ids = Object.keys(j.sets), karten = id => (j.sets[id] && Array.isArray(j.sets[id].cards) ? j.sets[id].cards : []);
const ganz = c => c && ['q', 'a', 't'].every(k => typeof c[k] === 'string' && c[k].trim()) && !(Array.isArray(c.w) && !c.w.length);
const NACHSEHEN = 'Im Fragen-Editor nachschauen, ob die Fragen stimmen (empfohlen).', ALT = 'Falls etwas fehlt: Claude eine ältere Sicherung einspielen lassen.';
const auffaellig = (g, ...t) => { gruende.push(g); loesungen.push(...t); };
if (Array.isArray(j.kaputt) && j.kaputt.length) auffaellig('In der Datenbank nicht lesbar und darum nicht gesichert: ' + j.kaputt.map(name).join(', ') + '.', NACHSEHEN, ALT);
ids.forEach(id => {
  const n = karten(id).length, schlecht = karten(id).filter(c => !ganz(c)).length;
  if (!n) auffaellig('Kapitel ' + name(id) + ' enthält keine Karten.', NACHSEHEN, ALT);
  else if (schlecht) auffaellig('Kapitel ' + name(id) + ': ' + schlecht + ' von ' + n + ' Karten sind unvollständig.', NACHSEHEN, ALT);
});
const nK = ids.length, nC = ids.reduce((s, id) => s + karten(id).length, 0);
if (!vorher || vorher.startsWith('--')) auffaellig('Der Vergleich mit der letzten Sicherung fehlt (kein Dateiname angegeben).', NACHSEHEN, 'Den Auftragstext der Backup-Aufgabe korrigieren.');
else if (vorher !== 'keine') {
  const m = vorher.match(/_(\d+)-Kapitel_(\d+)-Karten/);
  if (!m) auffaellig('Der Vergleich mit der letzten Sicherung war nicht möglich (Dateiname unbekannt).', NACHSEHEN);
  const alt = m && vorher.match(/_\(([^)]*)\)/), weniger = [];
  if (alt) alt[1].split('+').filter(Boolean).flatMap(g => { const [v, k] = g.split('~'); return k.split(',').map(x => v + x); }).forEach(x => { const [id, n] = x.split('='), jetzt = karten(id).length; if (jetzt < +n) weniger.push(name(id) + ' (jetzt ' + jetzt + ' Karten, vorher ' + +n + ')'); });
  if (weniger.length) auffaellig('Weniger geänderte Fragen als in der letzten Sicherung: ' + weniger.join(', ') + '.', 'Nichts tun, falls du selbst Karten gelöscht oder das Original wiederhergestellt hast.', NACHSEHEN, ALT);
  else if (m && (nK < +m[1] || nC < +m[2])) auffaellig('Weniger geänderte Fragen als in der letzten Sicherung: jetzt ' + nK + ' Kapitel mit ' + nC + ' Karten, vorher ' + m[1] + ' Kapitel mit ' + m[2] + ' Karten.', 'Nichts tun, falls du selbst Karten gelöscht oder das Original wiederhergestellt hast.', NACHSEHEN, ALT);
} else if (!nK) auffaellig('In der Datenbank liegen keine geänderten Fragen.', 'Nichts tun, falls du im Fragen-Editor noch nie etwas gespeichert hast.', NACHSEHEN);

// Kartenzahl pro Kapitel für den Dateinamen: Damit vergleicht die nächste Sicherung, ohne diese Datei zu öffnen.
// Kapitel der gleichen Reihe stehen zusammen: natech7-~k2=389,k3=297+nt-~k1=196
const reihen = {}; ids.filter(id => name(id) === id).forEach(id => { const p = id.lastIndexOf('-') + 1, v = id.slice(0, p); (reihen[v] = reihen[v] || []).push(id.slice(p) + '=' + karten(id).length); });
let je = '_(' + Object.entries(reihen).map(([v, l]) => v + '~' + l.join(',')).join('+') + ')';
if (je.length > 180) { je = ''; auffaellig('Zu viele Kapitel für den genauen Vergleich: Nächstes Mal werden nur noch die Gesamtzahlen verglichen.', 'Claude das Sicherungsskript anpassen lassen (empfohlen).'); }

// 3. Schreiben: zuerst die Sicherung, danach die Gesamtfassung (ein Fehler dort ändert nichts an der Sicherung)
const tag = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Zurich' });
const inhalt = JSON.stringify({ art: 'Lernarena-Fragen aus dem Editor', gesichert: new Date().toISOString(), sets: j.sets }, null, 1);
const halb = path.join(ziel, '.sicherung.tmp');
try { fs.writeFileSync(halb, inhalt); } catch (e) { fs.rmSync(halb, { force: true }); throw e; }
const gesamt = path.join(ziel, 'Lernarena-Fragen_Gesamt.txt'); fs.rmSync(gesamt, { force: true });
let gesamtOk = false;
try {
  const c = { location: { protocol: 'file:', pathname: '/', search: '' }, console: { log() { }, error() { }, warn() { } }, setTimeout, clearTimeout, URLSearchParams }; c.window = c;
  vm.createContext(c); vm.runInContext(fs.readFileSync(path.join(REPO, 'sets.js'), 'utf8'), c, { timeout: 20000 });
  const lesbar = Object.fromEntries(ids.filter(id => karten(id).length && karten(id).every(ganz)).map(id => [id, j.sets[id]]));
  c.EIN = JSON.stringify(lesbar); vm.runInContext('applySetEdits(JSON.parse(EIN))', c, { timeout: 20000 });
  const out = ['Lernarena – alle Fragen, Stand ' + tag, ''];
  c.SETS.forEach(s => {
    out.push('', '==== ' + s.title + ' (' + s.id + ')' + (lesbar[s.id] ? ' – im Editor bearbeitet' : '') + ' ====');
    s.cards.forEach(k => { out.push('', '[' + (s.topics[k.t] || k.t) + '] ' + k.q + (k.img ? ' (Bild: ' + k.img + ')' : ''), '  Richtig: ' + k.a); if (k.w) out.push('  Falsch: ' + k.w.join(' | ')); if (k.d) out.push('  Eigene falsche Antworten: ' + k.d.join(' | ')); if (k.x) out.push('  Erklärung: ' + k.x); });
  });
  ids.filter(id => karten(id).length && !c.SETS.some(s => s.id === id)).forEach(id => { // in sets.js unbekannt: trotzdem aufführen
    out.push('', '==== Kapitel ' + id + ' – in der Lernarena nicht (mehr) verwendet ====');
    karten(id).forEach(k => out.push('', String(k && k.q), '  Richtig: ' + (k && k.a)));
  });
  fs.writeFileSync(gesamt, out.join('\n') + '\n'); gesamtOk = true;
} catch (e) { fs.rmSync(gesamt, { force: true }); auffaellig('Die Gesamtfassung zum Nachlesen konnte nicht erstellt werden. Die Sicherung zum Einspielen ist vollständig.', 'Claude in einer neuen Sitzung nach der Ursache suchen lassen.'); }
const datei = path.join(ziel, `Lernarena-Fragen_${tag}_${nK}-Kapitel_${nC}-Karten${je}${gruende.length ? '_PRUEFEN' : ''}.json`);
fs.renameSync(halb, datei);
if (JSON.stringify(JSON.parse(fs.readFileSync(datei, 'utf8')).sets) !== JSON.stringify(j.sets)) fehler('Die Sicherung liess sich nicht richtig schreiben.', NOCHMALS);
ende(gruende.length ? 'PRUEFEN' : 'OK', { datei, gesamt: gesamtOk ? gesamt : null, kapitel: nK, karten: nC });
