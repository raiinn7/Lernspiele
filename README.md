# Lernspiele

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
