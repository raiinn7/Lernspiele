# Fehlerliste Lernarena V2

Stand: Test vom 25.12.2026 mit einer lokalen Kopie (Commit a42d692). Zeilennummern beziehen sich auf diesen Stand.

## Auftrag

Behebe die Fehler unter «Beheben», zuerst die wichtigen. Stelle jeden Fehler vorher selbst nach. Danach Qualitätskontrolle gemäss CLAUDE.md. Bei den Punkten unter «Entscheiden» zuerst die Lehrperson fragen.

## Beheben: wichtig

1. **Bildfragen am Laptop springen.** Quiz alleine und Blitz-Quiz, Fenster breiter als 860 px: Während der 4 s Lesesperre stehen die Antworten unter dem Bild und springen danach nach rechts. Ursache: `readLock` in `net.js:103` setzt den Balken als zusätzliches Element ins Raster `.split` (Aufrufe `quiz-live.html:284`, `:819`). Erwartet: Antworten stehen von Anfang an rechts.
2. **Team-Rennen wertet richtige Antwort als falsch.** Bei Themen mit fast nur Auswahlfragen haben mehrere Karten dieselbe Antwort, z. B. «Richtig». Nur eine Karte zählt, die andere setzt das Team auf 0. Nachstellen: Kapitel 4, nur «Geschwindigkeit berechnen». Ursache: `startRace` und `racePick` in `quiz-live.html` (ab Zeilen 439 und 480). Erwartet: Gleicher Antworttext zählt als richtig, kein Text kommt doppelt vor, und Antworten wie «Richtig» ohne Aussage dazu kommen im Team-Rennen nicht vor.
3. **Zweite Übersicht bei offener Lobby.** «← Alle Lernspiele» in Memory und Domino sowie «← Lehrpersonen-Seite» im Fragen-Editor öffnen die Übersicht nochmals im Spielrahmen. Ursache: `memory.html`, `domino.html` und `lehrperson/fragen.html` laden `net.js` nicht.
4. **Fragen-Editor bei offener Lobby.** Ungespeicherte Änderungen gehen mit «🏠 Übersicht» ohne Warnung verloren. Bei 1366x768 verdeckt die Code-Leiste (`#gamePill`) den Knopf «Speichern». Ursache: `closeGame` in `lehrperson/index.html`.

## Beheben: mittel

5. **Gleiche Vornamen in der Lobby** zählen als eine Person, und ✕ entfernt beide. `lehrperson/index.html:121`, `:160`, `:170`.
6. **Falsche Adresse in der Quiz-Lobby:** Es steht die passwortgeschützte Adresse `/lehrperson/quiz-live.html` statt der Startseite für SuS. `quiz-live.html:293`, `:393`.
7. **«Quiz alleine» hängt**, wenn im gleichen Tab noch ein altes Spiel gespeichert ist. `quiz-live.html:842`: gespeichertes Spiel wird vor `solo=1` geprüft.
8. **Handy: Antworten rechts abgeschnitten** in Tauziehen, Angelfieber und Blitz-Quiz mit Bild. Raster `1fr 1fr` ohne `minmax(0,1fr)`: `tauziehen.html:97`, `angeln.html:129`, `quiz-live.html:128`, gleiches Muster `sets.js:1695`.
9. **Mehrdeutige Fragen Kapitel 3:** «Er leitet die Nervenimpulse zum Gehirn.» (Sehnerv) und «… ins Gehirn.» (Hörnerv) passen zu beiden Antworten. `sets.js:689`, `:709`. Frage präzisieren, z. B. «vom Auge» und «vom Ohr». Regeln für Fragensätze beachten.

## Beheben: klein

10. **Quiz alleine:** Nach einer falschen Antwort sofort «← Zurück» wirft einen nach 2 bis 3 s ins Spiel zurück. `quiz-live.html:268`, `:279`.
11. **Domino Klassenmodus:** gleiches Verhalten bei «← Einstellungen» kurz nach einem Fehler. `domino.html:179`.
12. **PDF-Auswertung:** Lange Antworten werden im Detailteil abgeschnitten. `quiz-live.html:119`.
13. **Vorzeitig beendetes Rennen:** Jemand sieht «Gewonnen!», auch bei 0 von 12. `quiz-live.html:775`.
14. **Angelfieber am Beamer:** «Neueste Fänge» flackert bei vielen SuS. `angeln.html:71`, `:1045`.
15. **«Lobby schliessen»:** Die Rückfrage verschwindet nach höchstens 5 s. `lehrperson/index.html:179`.

## Entscheiden

- Lädt die Lehrperson mitten im Spiel neu, ist die Lobby weg, und die SuS erfahren nicht, dass es einen neuen Code gibt.
- Bei 5 SuS und automatischer Teamgrösse gibt es nur ein Team, also kein Rennen.
- Auf dem Handy überlappen bei «Wo ist …?» einzelne Punkte.
- Die Code-Leiste unten links verdeckt auch in Spielen einen Teil des Inhalts.
- Tauziehen gegen den Computer bei 1366x768: Antworten 3 und 4 liegen unter dem Bildrand.
- Namen in der Lobby-Übersicht ohne farbigen Hintergrund, vermutlich fehlt die Farbe `--acc2`.

## Übersichtlichkeit: Vorschläge

Nur umsetzen, was die Lehrperson freigibt. Sortiert nach Nutzen.

1. **Lehrpersonen-Seite, «Selber ausprobieren»:** Dieselben fünf Spiele stehen zweimal auf der Seite. Lösung: fünf Kacheln streichen, dafür in jeder Spielkachel ein kleiner Knopf «Ausprobieren».
2. **Drei Wege zurück im Spiel:** «← Zurück», «Beenden» und «🏠 Übersicht» stehen gleichzeitig da, und die Code-Leiste verdeckt Inhalt. Lösung: eine schmale Leiste ganz oben mit Code, Anzahl SuS und «Übersicht», dazu höchstens ein Knopf «Spiel beenden».
3. **Spiel einrichten (Tauziehen, Angelfieber):** Zu viele Einstellungen auf einmal. Sichtbar bleiben Fragen, Spielzeit und bei Tauziehen die Figuren. «Wartezeit nach falscher Antwort», «Vorsprung zum Sieg», «Rangliste am Beamer» und Ähnliches zugeklappt unter «Weitere Einstellungen», mit guter Voreinstellung.
4. **Startknopf immer sichtbar:** In Quiz Live und Angelfieber muss man auf dem Laptop bis zum Start scrollen. Lösung: Startknopf fest am unteren Rand.
5. **Tauziehen am Beamer:** Das Spielfeld nutzt nur einen Teil der Breite, Schrift klein. Lösung: Spielfeld gross über die ganze Breite. Text «Sofort-Sieg: Fahne über die weisse Linie (9 richtige Antworten Vorsprung pro Person) …» ersetzen durch «Zieht die Fahne über eure Linie!».
6. **Lehrpersonen-Seite, Texte:**
   - «Lobby eröffnen – die SuS treten bei und warten, bis du ein Spiel wählst» → «Lobby eröffnen»
   - «Spiele am Beamer leiten und Fragen bearbeiten. Die SuS benutzen die Seite für SuS.» → streichen
   - Fusszeile «Quiz Live, Memory und Domino zeigen hier zusätzlich …» → streichen
7. **Offene Lobby, Hinweistext:** Drei Zeilen Erklärung → «Wähle unten ein Spiel.» Das ✕ zum Entfernen dauerhaft neben dem Namen zeigen, dann braucht es keine Erklärung.
8. **Leere Auswahl:** «0 verfügbar», «Noch keine Fragen» und leere Kapitel in allen Fragensatz-Auswahlen ausblenden. Die Gesamtzahl der Fragen unter den Themen streichen, sie steht schon bei den Themen.
9. **Verbindungstest:** Für SuS zu technisch. Zuerst gross «Klappt» oder «Klappt nicht, melde dich bei deiner Lehrperson». Alles andere zugeklappt unter «Details für die Lehrperson».
10. **Handy, Tauziehen:** Legende «Mitte = unentschieden bei Zeitende» streichen. **Angelfieber:** Knopf «Fangtagebuch» schwebt über den Themen, besser oben neben den Titel.

## Nicht geprüft

Echtes Schulnetz, Live-Seite auf Vercel, Microsoft Edge, echte Handys, ganze Lektion am Stück, Inhalt aller rund 1500 Karten.
