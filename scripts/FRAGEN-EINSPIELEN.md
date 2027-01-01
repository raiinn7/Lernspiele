# Fragen aus dem Backup einspielen (Notfall, macht Claude)

Jede Woche legt die Backup-Aufgabe die im Fragen-Editor geänderten Fragen in Google Drive ab: `Lernarena-Fragen_<Datum>_<n>-Kapitel_<m>-Karten_(<Kapitel>=<Karten>,…).json`.
Mit `PRUEFEN` im Namen war beim Sichern etwas auffällig, dann eher eine ältere Datei nehmen.

1. Mit der Lehrperson klären: welche Sicherung, welche Kapitel. **Wichtig:** `sets.js` ist öffentlich auf GitHub, die geänderten Fragen mit Lösungen sind danach dort sichtbar (wie die Originalfragen schon heute). Zuerst ihr Ja holen.
2. Datei aus Google Drive ausserhalb des Repos ablegen, nie committen.
3. Inhalt ansehen: `node scripts/fragen-einspielen.mjs <Datei>`
4. Kapitel übernehmen: `node scripts/fragen-einspielen.mjs <Datei> natech7-k2 natech7-k3`. Das Skript ersetzt nur die Karten dieser Kapitel in `sets.js` und kontrolliert das Ergebnis, bevor es schreibt.
5. Kurz lokal anschauen, dann wie üblich Pull Request und live schalten.
6. Liegt für ein Kapitel noch eine Fassung in der Datenbank, gilt weiterhin diese. Die Lehrperson klickt dann im Fragen-Editor bei diesem Kapitel auf «Original wiederherstellen». Das «Original» ist jetzt die eingespielte Sicherung. Vorher sicherstellen, dass die Fassung in der Datenbank wirklich weg darf.
