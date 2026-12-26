# Lernarena

Lernspiele für die Klasse. Die Spiele funktionieren mit jedem Fragensatz.

| Spiel | Datei | Spielarten |
|---|---|---|
| Quiz Live | `quiz-live.html` | Team-Rennen, Einzel-Rennen, Blitz-Quiz (alle Laptops verbunden), Alleine üben |
| Memory | `memory.html` | Alleine spielen, Klassenmodus am Beamer (Teams abwechselnd) |

## Fragensätze

Alle Fragensätze stehen in `sets.js`. Jede Karte hat ein Thema (`t`), eine Frage oder Erklärung (`q`) und eine Antwort oder einen Begriff (`a`).
Optional: `g` (Gruppe für passende falsche Antworten) und `img` (Bildfrage, Bilder im Ordner `img/`, registriert in `window.IMGS`).
In `window.IMGS` stehen bei `pts` die Punkte am Ende der Beschriftungslinien (Bildpixel).
- «Welches … ist markiert?»: Karte mit `img`; die Markierung steht automatisch am Linienende der Antwort (oder selbst gesetzt mit `m`).
- «Wo ist …?»: Karte mit `img` und `loc: true`; die SuS tippen im Bild auf den richtigen Punkt. Nur in Quiz Live, nicht im Memory.
Gleiche Antworten dürfen mehrmals vorkommen, pro Runde kommt jede Antwort aber nur einmal.

Aktuell: NaTech 7 Kapitel 1 (`nt-k1`) und Kapitel 2 – Den Körper analysieren (`natech7-k2`).

Ein Link mit `?set=nt-k1` öffnet ein Spiel direkt mit diesem Fragensatz.

## Auswertung

Nach dem Blitz-Quiz erstellt «📄 Auswertung als PDF» eine Übersicht: zuerst eine Tabelle, wer welche Frage richtig hatte, danach pro Frage die Statistik und die Namen.
Die Auswertung entsteht im Browser über den Druckdialog («Als PDF speichern») und wird nirgends hochgeladen.

## Daten

Es gibt keine Datenbank und kein Login. Namen und Antworten im Quiz Live existieren nur während des Spiels im Browser der Lehrperson.
Die Geräte verbinden sich über PeerJS direkt und verschlüsselt miteinander.

## Spielverbindung (Quiz Live)

- Standard: über die eigene Vercel-Seite. `api/ws.js` ist eine Vercel Function mit WebSocket, die Nachrichten zwischen Lehrer-Laptop und SuS-Geräten weiterleitet. Das geht durch Schulfilter, weil es die gleiche Adresse wie die Seite ist.
- Damit sich alle Geräte finden, auch wenn Vercel mehrere Instanzen startet, braucht es eine Redis-Datenbank (Vercel → Storage → Upstash for Redis, Gratis-Plan). Die Adresse kommt automatisch als Umgebungsvariable (`REDIS_URL` oder `KV_URL`).
- Prüfen: `https://<deine-seite>/api/ws?ping=1` zeigt `"ws":true` und `"redis":true`.
- Reserve: Läuft die Seite ohne Server (lokal, GitHub Pages), nimmt Quiz Live automatisch PeerJS (direkte Verbindung über 0.peerjs.com).
- `verbindungstest.html` zeigt den SuS nur «Klappt» oder «Klappt nicht». Alle Schritte einzeln stehen zugeklappt unter «Details für die Lehrperson».
- Lokal testen: `npm install`, dann `QL_PORT=3001 node api/ws.js` und die Seite mit `?wsurl=ws://127.0.0.1:3001/api/ws` öffnen.

## Seiten für SuS und Lehrpersonen

- `/` – Seite für SuS: Spiel beitreten, Quiz alleine, Memory alleine.
- `/lehrperson/` – Seite für Lehrpersonen, mit Passwort geschützt (`middleware.js`, Passwort in der Vercel-Umgebungsvariable `LEHRER_PASSWORD`). Die alte Adresse `/lehrperson/…` leitet auf `/lehrperson/…` weiter.
  - `/lehrperson/quiz-live.html`, `/lehrperson/memory.html`: die gleichen Dateien wie für SuS; unter `/lehrperson/` zeigen sie zusätzlich «Spiel leiten» und den Klassenmodus.
  - `/lehrperson/fragen.html`: Fragen-Editor. Änderungen werden über `api/sets.js` in Redis gespeichert und ersetzen die Karten aus `sets.js` (für alle). «Original wiederherstellen» löscht die Änderungen wieder.

## Weitere Spiele

- `tauziehen.html` – Tauziehen: Die Lehrperson leitet unter `/lehrperson/tauziehen.html` (Fragensatz oder Mathe-Kopfrechnen, Spielzeit, Figuren). Die SuS treten wie bei Quiz Live über «Spiel beitreten» bei und werden automatisch auf die Tauziehen-Seite weitergeleitet. Jede richtige Antwort zieht das Seil (Schritt geteilt durch die Teamgrösse, damit ungleich grosse Teams fair sind).
- `domino.html` – Lerndomino: Stein = links Antwort, rechts nächste Frage. Alleine (SuS) oder Klassenmodus mit Teams (nur Lehrperson).
- `angeln.html` – Angelfieber: Auswerfen → Frage → bei richtiger Antwort ein zufälliger Fisch (14 Arten, Stufen F bis S, Gewicht Glückssache). Live (Lehrperson leitet unter `/lehrperson/angeln.html`, SuS über «Spiel beitreten») oder alleine (Rekord im Browser).
- Tower Defense: Platzhalter-Kachel «In Arbeit» auf beiden Startseiten.

## Spielleitung mit bleibender Lobby

- `lehrperson/index.html` hält den Raum (Code) offen. Spiele werden darin im Rahmen (iframe, `?embed=1&code=…`) geöffnet und bekommen die SuS über eine Brücke (`BridgePeer` in `net.js`).
- Beim Spielwechsel schickt die Spielleitung alle SuS mit `{t:'go'}` auf die passende Seite (`quiz-live.html`, `tauziehen.html`, `angeln.html`) oder in den Warteraum `lobby.html`.
- Üben im Warteraum (`ueben.js`): Solange die SuS warten, üben sie die Fragen, die die Lehrperson gerade gewählt hat (Fragensatz und Themen oder Kopfrechnen). Die Spielleitung schickt nur die Auswahl mit (`prac` in `{t:'lobby'}`), die Karten holt sich das Gerät aus `sets.js`. Im allgemeinen Warteraum `lobby.html` gilt die zuletzt gewählte Auswahl (Nachricht `prac` aus dem Rahmen); wurde noch nichts gewählt, erscheint der normale Wartebildschirm. Bei Memory und Domino am Beamer wird nicht geübt. Hat ein Gerät einen anderen Stand der bearbeiteten Fragen als die Lehrperson (`prac.v`), holt es sie zuerst neu. Eine Frage wiederholt sich erst, wenn alle gewählten Fragen dran waren (auch falsch beantwortete; gemerkt in `sessionStorage`). Geübtes zählt nicht fürs Spiel.
- Im Spiel zeigt eine schmale Leiste ganz oben den Code, die Anzahl SuS und «🏠 Übersicht». Der Knopf führt zurück zur Übersicht; die Lobby bleibt offen.
- Lädt die Lehrperson die Seite neu (F5), öffnet sich die Lobby mit dem gleichen Code wieder und die SuS melden sich von selbst neu an. Ein laufendes Spiel geht dabei verloren. Code und Namen liegen dafür höchstens 30 Minuten im Browser-Tab der Lehrperson (`sessionStorage`).
- Namen: Jedes Browserfenster hat eine Kennung (`playerId` in `net.js`), die in der Lobby und in allen Spielen gleich bleibt. Gleiche Vornamen werden nummeriert («Lena», «Lena 2»).
- Interne Bezeichnungen wie `lernspiele-quiz-` oder `lernspiele-set` heissen absichtlich noch gleich: Sie sind unsichtbar, und eine Änderung würde Anmeldung und gespeicherte Auswahl zurücksetzen.
