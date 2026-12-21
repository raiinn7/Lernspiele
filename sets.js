// Fragensätze für alle Lernspiele.
// Jede Karte: t = Thema, q = Frage/Erklärung, a = Antwort/Begriff.
// Optional: g = Gruppe für passende Ablenker, img = Bildfrage («Welches … ist markiert?»; Markierung = Linienende aus IMGS.pts oder m),
// loc: true = «Wo ist …?»: die SuS tippen im Bild auf den richtigen Punkt (nur Quiz Live, nicht Memory).
// w = eigene falsche Antworten (Auswahlfrage, 1–9 Stück; pro Frage werden höchstens 3 zufällig gezeigt), x = Erklärung nach dem Auflösen.
//   Karten mit w kommen nur in den Quizspielen vor (Quiz Live, Tauziehen, Angelfieber), nicht in Memory und Domino.
// Gleiche Antworten dürfen mehrmals vorkommen (z. B. Bild- und Textfrage zur Leber); pro Runde kommt jede Antwort nur einmal.
// Bilder für Bildfragen: Karte mit img (Schlüssel) und m (Markierung in Bildpixeln)
window.IMGS = {
  // pts: Punkt am äusseren Ende der Beschriftungslinie (Bildpixel)
  organe: { src: 'img/organe.png', w: 890, h: 1100, pts: { Gehirn: [18, 82], Lunge: [18, 407], Herz: [18, 499], Leber: [18, 577], Nieren: [18, 652], Magen: [870, 577], Dickdarm: [870, 701], 'Dünndarm': [870, 785] } },
  haut: { src: 'img/haut.png', w: 942, h: 897, pts: { Oberhaut: [14, 285], Lederhaut: [14, 440], Unterhaut: [14, 680] } },
  gelenk: { src: 'img/gelenk.png', w: 1228, h: 652, pts: { Knochen: [10, 74], Knorpel: [10, 230], Gelenkspalt: [10, 333], 'Gelenkflüssigkeit': [10, 411], 'Bänder': [1218, 73], Muskel: [1218, 138], Sehnen: [1218, 413] } },
  knochen: { src: 'img/knochen.png', w: 760, h: 721, pts: { 'Knochenbälkchen': [185, 175], Knochengewebe: [368, 355], Knochenmark: [153, 553], 'Blutgefässe': [143, 598], Knochenhaut: [148, 659] } },
  knie: { src: 'img/knie.png', w: 460, h: 756, pts: { Kniestrecker: [28, 76], Kniebeuger: [28, 167] } },
  arm: { src: 'img/arm.png', w: 524, h: 312, pts: { Armbeuger: [12, 120], Armstrecker: [12, 205] } },
  mikroskop: { src: 'img/mikroskop.webp', w: 1006, h: 834, pts: { Okular: [749, 46], Objektivrevolver: [965, 300], Objektive: [965, 488], Objekttisch: [965, 558], Blende: [965, 652], Lampe: [965, 718], Grobtrieb: [31, 585], Feintrieb: [31, 676] } },
  samen: { src: 'img/samen.webp', w: 697, h: 365, pts: { Samenhaut: [539, 76], Keimblatt: [539, 150], 'kleine Pflanze': [539, 218] } },
  keimung: { src: 'img/keimung.webp', w: 1390, h: 562, pts: { Samenhaut: [249, 138], 'Stängel': [706, 138], 'Blätter': [1033, 138], Wurzel: [393, 497], 'Seitenwürzelchen': [758, 497] } },
  muskel: { src: 'img/muskel.png', w: 1386, h: 714, pts: { Muskel: [1114, 107], 'Muskelfaserbündel': [1114, 180], Muskelfaser: [566, 654] } },
};

window.SETS = [
  {
    id: 'nt-k1',
    title: 'NaTech 7 · Kapitel 1 – Naturwissenschaften erkunden',
    fach: 'Natur und Technik',
    topics: { mik: 'Mikroskop', ver: 'Gesamtvergrösserung', exp: 'Experimentierprozess', prot: 'Zeichnung und Protokoll', sam: 'Samen und Keimung', erf: 'Entdeckungen und Fachbereiche' },
    cards: [
    { t: 'mik', q: 'Welcher Teil des Mikroskops ist markiert?', a: 'Okular', g: 'mikteil', img: 'mikroskop', ga: 'das' },
    { t: 'mik', q: 'Welcher Teil des Mikroskops ist markiert?', a: 'Objektivrevolver', g: 'mikteil', img: 'mikroskop', ga: 'der' },
    { t: 'mik', q: 'Welcher Teil des Mikroskops ist markiert?', a: 'Objektive', g: 'mikteil', img: 'mikroskop', ga: 'pl' },
    { t: 'mik', q: 'Welcher Teil des Mikroskops ist markiert?', a: 'Objekttisch', g: 'mikteil', img: 'mikroskop', ga: 'der' },
    { t: 'mik', q: 'Welcher Teil des Mikroskops ist markiert?', a: 'Blende', g: 'mikteil', img: 'mikroskop', ga: 'die' },
    { t: 'mik', q: 'Welcher Teil des Mikroskops ist markiert?', a: 'Lampe', g: 'mikteil', img: 'mikroskop', ga: 'die' },
    { t: 'mik', q: 'Welcher Teil des Mikroskops ist markiert?', a: 'Grobtrieb', g: 'mikteil', img: 'mikroskop', ga: 'der' },
    { t: 'mik', q: 'Welcher Teil des Mikroskops ist markiert?', a: 'Feintrieb', g: 'mikteil', img: 'mikroskop', ga: 'der' },
    { t: 'mik', q: 'Wo ist das Okular? Tippe auf den richtigen Punkt.', a: 'Okular', g: 'mikteil', img: 'mikroskop', loc: true },
    { t: 'mik', q: 'Wo ist der Objektivrevolver? Tippe auf den richtigen Punkt.', a: 'Objektivrevolver', g: 'mikteil', img: 'mikroskop', loc: true },
    { t: 'mik', q: 'Wo sind die Objektive? Tippe auf den richtigen Punkt.', a: 'Objektive', g: 'mikteil', img: 'mikroskop', loc: true },
    { t: 'mik', q: 'Wo ist der Objekttisch? Tippe auf den richtigen Punkt.', a: 'Objekttisch', g: 'mikteil', img: 'mikroskop', loc: true },
    { t: 'mik', q: 'Wo ist die Blende? Tippe auf den richtigen Punkt.', a: 'Blende', g: 'mikteil', img: 'mikroskop', loc: true },
    { t: 'mik', q: 'Wo ist die Lampe? Tippe auf den richtigen Punkt.', a: 'Lampe', g: 'mikteil', img: 'mikroskop', loc: true },
    { t: 'mik', q: 'Wo ist der Grobtrieb? Tippe auf den richtigen Punkt.', a: 'Grobtrieb', g: 'mikteil', img: 'mikroskop', loc: true },
    { t: 'mik', q: 'Wo ist der Feintrieb? Tippe auf den richtigen Punkt.', a: 'Feintrieb', g: 'mikteil', img: 'mikroskop', loc: true },
    { t: 'ver', q: 'Okular 10× und Objektiv 4×: Wie gross ist die Gesamtvergrösserung?', a: '40×', ga: 'zahl' },
    { t: 'ver', q: 'Okular 10× und Objektiv 10×: Wie gross ist die Gesamtvergrösserung?', a: '100×', ga: 'zahl' },
    { t: 'ver', q: 'Okular 10× und Objektiv 40×: Wie gross ist die Gesamtvergrösserung?', a: '400×', ga: 'zahl' },
    { t: 'ver', q: 'Okular 15× und Objektiv 4×: Wie gross ist die Gesamtvergrösserung?', a: '60×', ga: 'zahl' },
    { t: 'ver', q: 'Okular 15× und Objektiv 10×: Wie gross ist die Gesamtvergrösserung?', a: '150×', ga: 'zahl' },
    { t: 'ver', q: 'Okular 15× und Objektiv 40×: Wie gross ist die Gesamtvergrösserung?', a: '600×', ga: 'zahl' },
    { t: 'ver', q: 'Okularvergrösserung · Objektivvergrösserung = ?', a: 'Gesamtvergrösserung', ga: 'die', frei: 1, d: ['Bildschärfe', 'Lichtstärke', 'Brennweite'] },
    { t: 'ver', q: 'Mit diesem Objektiv beginnst du beim Scharfstellen immer.', a: 'Objektiv 4×', ga: 'das', d: ['Objektiv 10×', 'Objektiv 40×', 'Okular 10×'] },
    { t: 'exp', q: 'Am Anfang steht eine Forschungsfrage.', a: 'Fragen stellen', ga: 'tun' },
    { t: 'exp', q: 'Du überlegst, was beim Experiment herauskommen könnte.', a: 'Vermutungen sammeln', ga: 'tun' },
    { t: 'exp', q: 'Du legst fest, welches Material du brauchst und wie du vorgehst.', a: 'Experimente planen', ga: 'tun' },
    { t: 'exp', q: 'Du machst das Experiment und beobachtest genau.', a: 'Experimente durchführen', ga: 'tun' },
    { t: 'exp', q: 'Du ordnest deine Beobachtungen und Messungen.', a: 'Experimente auswerten', ga: 'tun' },
    { t: 'exp', q: 'Du tauschst deine Ergebnisse mit anderen aus.', a: 'Ergebnisse diskutieren', ga: 'tun' },
    { t: 'exp', q: 'Aus den Ergebnissen entstehen neue Fragen.', a: 'Über Ergebnisse nachdenken', ga: 'tun' },
    { t: 'exp', q: 'Hier schreibst du Frage, Vermutung, Beobachtung und Ergebnis auf.', a: 'Protokoll', ga: 'das', frei: 1, d: ['Arbeitsblatt', 'Lexikon', 'Inhaltsverzeichnis'] },
    { t: 'sam', q: 'Der Samen nimmt Wasser auf und wird grösser.', a: 'Quellung', ga: 'die', frei: 1, d: ['Keimung', 'Bestäubung', 'Befruchtung'] },
    { t: 'sam', q: 'Die kleine Pflanze im Samen beginnt zu wachsen.', a: 'Keimung', ga: 'die', frei: 1, d: ['Quellung', 'Bestäubung', 'Fotosynthese'] },
    { t: 'sam', q: 'Sie schützt den Samen von aussen.', a: 'Samenhaut', ga: 'die' },
    { t: 'sam', q: 'Sie versorgen die junge Pflanze mit Nährstoffen.', a: 'Keimblätter', ga: 'pl', d: ['Laubblätter', 'Wurzelhaare', 'Samenhäute'] },
    { t: 'sam', q: 'Sie wächst bei der Keimung als Erstes und zeigt nach unten.', a: 'Wurzel', ga: 'die' },
    { t: 'sam', q: 'Er wächst nach der Wurzel nach oben.', a: 'Spross', ga: 'der', d: ['Samen', 'Ast', 'Dorn'] },
    { t: 'sam', q: 'Die ersten richtigen grünen Blätter der jungen Pflanze.', a: 'Laubblätter', ga: 'pl', d: ['Keimblätter', 'Blütenblätter', 'Kelchblätter'] },
    { t: 'sam', q: 'Das braucht ein Samen, damit er quellen kann.', a: 'Wasser', ga: 'das', frei: 1, d: ['Licht', 'Dünger', 'Erde'] },
    { t: 'sam', q: 'Welcher Teil des Samens ist markiert?', a: 'Samenhaut', g: 'samenteil', img: 'samen', ga: 'die' },
    { t: 'sam', q: 'Welcher Teil des Samens ist markiert?', a: 'Keimblatt', g: 'samenteil', img: 'samen', ga: 'das' },
    { t: 'sam', q: 'Welcher Teil des Samens ist markiert?', a: 'kleine Pflanze', g: 'samenteil', img: 'samen', ga: 'die' },
    { t: 'sam', q: 'Was ist bei der Keimung markiert?', a: 'Samenhaut', g: 'keimteil', img: 'keimung', ga: 'die' },
    { t: 'sam', q: 'Was ist bei der Keimung markiert?', a: 'Wurzel', g: 'keimteil', img: 'keimung', ga: 'die' },
    { t: 'sam', q: 'Was ist bei der Keimung markiert?', a: 'Seitenwürzelchen', g: 'keimteil', img: 'keimung', ga: 'pl' },
    { t: 'sam', q: 'Was ist bei der Keimung markiert?', a: 'Stängel', g: 'keimteil', img: 'keimung', ga: 'der' },
    { t: 'sam', q: 'Was ist bei der Keimung markiert?', a: 'Blätter', g: 'keimteil', img: 'keimung', ga: 'pl' },
    { t: 'sam', q: 'Wo ist die Samenhaut? Tippe auf den richtigen Punkt.', a: 'Samenhaut', g: 'samenteil', img: 'samen', loc: true },
    { t: 'sam', q: 'Wo ist das Keimblatt? Tippe auf den richtigen Punkt.', a: 'Keimblatt', g: 'samenteil', img: 'samen', loc: true },
    { t: 'sam', q: 'Wo ist die kleine Pflanze? Tippe auf den richtigen Punkt.', a: 'kleine Pflanze', g: 'samenteil', img: 'samen', loc: true },
    { t: 'sam', q: 'Wo ist die Samenhaut? Tippe auf den richtigen Punkt.', a: 'Samenhaut', g: 'keimteil', img: 'keimung', loc: true },
    { t: 'sam', q: 'Wo ist die Wurzel? Tippe auf den richtigen Punkt.', a: 'Wurzel', g: 'keimteil', img: 'keimung', loc: true },
    { t: 'sam', q: 'Wo sind die Seitenwürzelchen? Tippe auf den richtigen Punkt.', a: 'Seitenwürzelchen', g: 'keimteil', img: 'keimung', loc: true },
    { t: 'sam', q: 'Wo ist der Stängel? Tippe auf den richtigen Punkt.', a: 'Stängel', g: 'keimteil', img: 'keimung', loc: true },
    { t: 'sam', q: 'Wo sind die Blätter? Tippe auf den richtigen Punkt.', a: 'Blätter', g: 'keimteil', img: 'keimung', loc: true },
    { t: 'erf', q: 'Er entdeckte durch Zufall das Penicillin.', a: 'Alexander Fleming', ga: 'name', d: ['Louis Pasteur', 'Robert Koch', 'Isaac Newton'] },
    { t: 'erf', q: 'Das erste Antibiotikum: Es tötet Bakterien.', a: 'Penicillin', ga: 'das', d: ['Aspirin', 'Insulin', 'Vitamin C'] },
    { t: 'erf', q: 'Er wuchs in Flemings Schälchen und tötete die Bakterien.', a: 'Schimmelpilz', ga: 'der', d: ['Hefepilz', 'Fliegenpilz', 'Steinpilz'] },
    { t: 'erf', q: 'Dieser Fachbereich erforscht Lebewesen.', a: 'Biologie', ga: 'die', frei: 1, g: 'fach', d: ['Geografie'] },
    { t: 'erf', q: 'Dieser Fachbereich erforscht Stoffe und wie sie sich verändern.', a: 'Chemie', ga: 'die', frei: 1, g: 'fach', d: ['Geografie'] },
    { t: 'erf', q: 'Dieser Fachbereich erforscht Kräfte, Licht, Strom und Wärme.', a: 'Physik', ga: 'die', frei: 1, g: 'fach', d: ['Geografie'] },
    { t: 'erf', q: 'Damit kannst du Zellen und Bakterien sehen.', a: 'Mikroskop', ga: 'das', frei: 1, g: 'geraet', d: ['Fernglas', 'Teleskop'] },
    { t: 'erf', q: 'Sie vergrössert nur wenig und hat keine eigene Lampe.', a: 'Lupe', ga: 'die', g: 'geraet', d: ['Brille', 'Kamera', 'Pinzette'] },
    // ---- Aus dem NT Lerntrainer: Auswahlfragen mit eigenen falschen Antworten (w) und Erklärung (x) ----
    { t: 'mik', q: 'Welches Teil ist gemeint? «Auf dieser durchsichtigen Glasplatte liegt das Objekt.»', a: 'Objektträger', w: ['Lampe', 'Okular', 'Deckglas', 'Grobtrieb', 'Objektive', 'Objektivrevolver', 'Objekttisch', 'Blende', 'Feintrieb'] },
    { t: 'mik', q: 'Welches Teil ist gemeint? «Dieses kleine, durchsichtige Glas deckt das Objekt ab.»', a: 'Deckglas', w: ['Feintrieb', 'Objektivrevolver', 'Grobtrieb', 'Blende', 'Lampe', 'Objekttisch', 'Objektträger', 'Okular', 'Objektive'] },
    { t: 'mik', q: 'Was ist die Funktion von: Feintrieb?', a: 'Damit stellst du das Bild am Schluss ganz genau scharf.', w: ['Dieses kleine, durchsichtige Glas deckt das Objekt ab.', 'Durch Drehen wählst du aus, wie stark vergrössert wird.', 'Sie leuchtet von unten durch das Objekt.', 'Hier schaust du hinein. Es enthält eine Linse und vergrössert das Bild.', 'Darauf legst du den Objektträger mit dem Objekt.', 'Damit stellst du ein, wie stark das Objekt von unten durchleuchtet wird.', 'Sie enthalten Linsen und vergrössern das Bild verschieden stark (z. B. 4×, 10×, 40×).', 'Damit bewegst du den Objekttisch und stellst das Bild zuerst grob scharf.', 'Auf dieser durchsichtigen Glasplatte liegt das Objekt.'] },
    { t: 'mik', q: 'Was ist die Funktion von: Objektive?', a: 'Sie enthalten Linsen und vergrössern das Bild verschieden stark (z. B. 4×, 10×, 40×).', w: ['Durch Drehen wählst du aus, wie stark vergrössert wird.', 'Dieses kleine, durchsichtige Glas deckt das Objekt ab.', 'Hier schaust du hinein. Es enthält eine Linse und vergrössert das Bild.', 'Auf dieser durchsichtigen Glasplatte liegt das Objekt.', 'Damit stellst du das Bild am Schluss ganz genau scharf.', 'Damit stellst du ein, wie stark das Objekt von unten durchleuchtet wird.', 'Darauf legst du den Objektträger mit dem Objekt.', 'Sie leuchtet von unten durch das Objekt.', 'Damit bewegst du den Objekttisch und stellst das Bild zuerst grob scharf.'] },
    { t: 'mik', q: 'Was ist die Funktion von: Deckglas?', a: 'Dieses kleine, durchsichtige Glas deckt das Objekt ab.', w: ['Damit stellst du das Bild am Schluss ganz genau scharf.', 'Sie enthalten Linsen und vergrössern das Bild verschieden stark (z. B. 4×, 10×, 40×).', 'Sie leuchtet von unten durch das Objekt.', 'Darauf legst du den Objektträger mit dem Objekt.', 'Damit stellst du ein, wie stark das Objekt von unten durchleuchtet wird.', 'Damit bewegst du den Objekttisch und stellst das Bild zuerst grob scharf.', 'Auf dieser durchsichtigen Glasplatte liegt das Objekt.', 'Hier schaust du hinein. Es enthält eine Linse und vergrössert das Bild.', 'Durch Drehen wählst du aus, wie stark vergrössert wird.'] },
    { t: 'mik', q: 'Was ist die Funktion von: Objektträger?', a: 'Auf dieser durchsichtigen Glasplatte liegt das Objekt.', w: ['Damit stellst du das Bild am Schluss ganz genau scharf.', 'Hier schaust du hinein. Es enthält eine Linse und vergrössert das Bild.', 'Sie enthalten Linsen und vergrössern das Bild verschieden stark (z. B. 4×, 10×, 40×).', 'Sie leuchtet von unten durch das Objekt.', 'Damit stellst du ein, wie stark das Objekt von unten durchleuchtet wird.', 'Damit bewegst du den Objekttisch und stellst das Bild zuerst grob scharf.', 'Darauf legst du den Objektträger mit dem Objekt.', 'Durch Drehen wählst du aus, wie stark vergrössert wird.', 'Dieses kleine, durchsichtige Glas deckt das Objekt ab.'] },
    { t: 'mik', q: 'Was ist die Funktion von: Objekttisch?', a: 'Darauf legst du den Objektträger mit dem Objekt.', w: ['Sie enthalten Linsen und vergrössern das Bild verschieden stark (z. B. 4×, 10×, 40×).', 'Damit stellst du das Bild am Schluss ganz genau scharf.', 'Damit stellst du ein, wie stark das Objekt von unten durchleuchtet wird.', 'Hier schaust du hinein. Es enthält eine Linse und vergrössert das Bild.', 'Auf dieser durchsichtigen Glasplatte liegt das Objekt.', 'Durch Drehen wählst du aus, wie stark vergrössert wird.', 'Sie leuchtet von unten durch das Objekt.', 'Damit bewegst du den Objekttisch und stellst das Bild zuerst grob scharf.', 'Dieses kleine, durchsichtige Glas deckt das Objekt ab.'] },
    { t: 'mik', q: 'Warum braucht man für Zellen ein Mikroskop?', a: 'Die meisten Zellen sind nur 0.01 bis 0.1 mm gross – zu klein für Auge und Lupe.', w: ['Zellen leuchten nur unter dem Mikroskop.', 'Zellen sind durchsichtig und man sieht sie nie.', 'Zellen sind etwa 1 cm gross.'] },
    { t: 'mik', q: 'Welcher Unterschied zwischen Lupe und Mikroskop stimmt?', a: 'Beim Mikroskop kann man verschiedene Vergrösserungen wählen und es hat eine Lampe.', w: ['Die Lupe hat mehrere Objektive.', 'Die Lupe vergrössert stärker als das Mikroskop.', 'Das Mikroskop hat keine Linsen.'] },
    { t: 'mik', q: 'Was kann ein Mikroskop besser als eine Lupe?', a: 'Es vergrössert viel stärker.', w: ['Es ist kleiner und leichter.', 'Man braucht kein Licht.', 'Es vergrössert weniger stark.'], x: 'Mit einer Lupe sieht man schon mehr als mit dem Auge – mit dem Mikroskop noch viel mehr.' },
    { t: 'mik', q: 'Was ist die Funktion von: Blende?', a: 'Damit stellst du ein, wie stark das Objekt von unten durchleuchtet wird.', w: ['Dieses kleine, durchsichtige Glas deckt das Objekt ab.', 'Damit stellst du das Bild am Schluss ganz genau scharf.', 'Durch Drehen wählst du aus, wie stark vergrössert wird.', 'Hier schaust du hinein. Es enthält eine Linse und vergrössert das Bild.', 'Damit bewegst du den Objekttisch und stellst das Bild zuerst grob scharf.', 'Sie enthalten Linsen und vergrössern das Bild verschieden stark (z. B. 4×, 10×, 40×).', 'Darauf legst du den Objektträger mit dem Objekt.', 'Auf dieser durchsichtigen Glasplatte liegt das Objekt.', 'Sie leuchtet von unten durch das Objekt.'] },
    { t: 'mik', q: 'Was ist die Funktion von: Grobtrieb?', a: 'Damit bewegst du den Objekttisch und stellst das Bild zuerst grob scharf.', w: ['Sie leuchtet von unten durch das Objekt.', 'Hier schaust du hinein. Es enthält eine Linse und vergrössert das Bild.', 'Darauf legst du den Objektträger mit dem Objekt.', 'Durch Drehen wählst du aus, wie stark vergrössert wird.', 'Damit stellst du das Bild am Schluss ganz genau scharf.', 'Dieses kleine, durchsichtige Glas deckt das Objekt ab.', 'Damit stellst du ein, wie stark das Objekt von unten durchleuchtet wird.', 'Sie enthalten Linsen und vergrössern das Bild verschieden stark (z. B. 4×, 10×, 40×).', 'Auf dieser durchsichtigen Glasplatte liegt das Objekt.'] },
    { t: 'mik', q: 'Was ist die Funktion von: Okular?', a: 'Hier schaust du hinein. Es enthält eine Linse und vergrössert das Bild.', w: ['Sie leuchtet von unten durch das Objekt.', 'Damit stellst du ein, wie stark das Objekt von unten durchleuchtet wird.', 'Damit stellst du das Bild am Schluss ganz genau scharf.', 'Durch Drehen wählst du aus, wie stark vergrössert wird.', 'Sie enthalten Linsen und vergrössern das Bild verschieden stark (z. B. 4×, 10×, 40×).', 'Damit bewegst du den Objekttisch und stellst das Bild zuerst grob scharf.', 'Darauf legst du den Objektträger mit dem Objekt.', 'Auf dieser durchsichtigen Glasplatte liegt das Objekt.', 'Dieses kleine, durchsichtige Glas deckt das Objekt ab.'] },
    { t: 'mik', q: 'Was ist die Funktion von: Lampe?', a: 'Sie leuchtet von unten durch das Objekt.', w: ['Damit stellst du das Bild am Schluss ganz genau scharf.', 'Sie enthalten Linsen und vergrössern das Bild verschieden stark (z. B. 4×, 10×, 40×).', 'Darauf legst du den Objektträger mit dem Objekt.', 'Damit bewegst du den Objekttisch und stellst das Bild zuerst grob scharf.', 'Damit stellst du ein, wie stark das Objekt von unten durchleuchtet wird.', 'Dieses kleine, durchsichtige Glas deckt das Objekt ab.', 'Durch Drehen wählst du aus, wie stark vergrössert wird.', 'Hier schaust du hinein. Es enthält eine Linse und vergrössert das Bild.', 'Auf dieser durchsichtigen Glasplatte liegt das Objekt.'] },
    { t: 'mik', q: 'Braucht man dafür ein Mikroskop? «Einen Marienkäfer auf einem Blatt anschauen»', a: 'Nein, dafür reichen die Augen oder eine Lupe.', w: ['Ja, dafür braucht man ein Mikroskop.'], x: 'Das ist gross genug, um es mit blossem Auge oder mit einer Lupe zu sehen.' },
    { t: 'mik', q: 'Braucht man dafür ein Mikroskop? «Die Blattgrünkörner in einer Pflanzenzelle beobachten»', a: 'Ja, dafür braucht man ein Mikroskop.', w: ['Nein, dafür reichen die Augen oder eine Lupe.'], x: 'Das ist so klein, dass man es nur stark vergrössert erkennt.' },
    { t: 'mik', q: 'Braucht man dafür ein Mikroskop? «Eine Zwiebelhaut genau untersuchen»', a: 'Ja, dafür braucht man ein Mikroskop.', w: ['Nein, dafür reichen die Augen oder eine Lupe.'], x: 'Das ist so klein, dass man es nur stark vergrössert erkennt.' },
    { t: 'mik', q: 'Wozu braucht man ein Mikroskop?', a: 'Um winzig kleine Objekte stark vergrössert anzuschauen.', w: ['Um weit entfernte Sterne zu beobachten.', 'Um Gegenstände zu wägen.', 'Um die Temperatur zu messen.'] },
    { t: 'mik', q: 'Braucht man dafür ein Mikroskop? «Den Aufbau eines Haares genau untersuchen»', a: 'Ja, dafür braucht man ein Mikroskop.', w: ['Nein, dafür reichen die Augen oder eine Lupe.'], x: 'Das ist so klein, dass man es nur stark vergrössert erkennt.' },
    { t: 'mik', q: 'Was ist die Funktion von: Objektivrevolver?', a: 'Durch Drehen wählst du aus, wie stark vergrössert wird.', w: ['Darauf legst du den Objektträger mit dem Objekt.', 'Auf dieser durchsichtigen Glasplatte liegt das Objekt.', 'Damit stellst du ein, wie stark das Objekt von unten durchleuchtet wird.', 'Damit bewegst du den Objekttisch und stellst das Bild zuerst grob scharf.', 'Sie enthalten Linsen und vergrössern das Bild verschieden stark (z. B. 4×, 10×, 40×).', 'Dieses kleine, durchsichtige Glas deckt das Objekt ab.', 'Damit stellst du das Bild am Schluss ganz genau scharf.', 'Hier schaust du hinein. Es enthält eine Linse und vergrössert das Bild.', 'Sie leuchtet von unten durch das Objekt.'] },
    { t: 'mik', q: 'Braucht man dafür ein Mikroskop? «Die Zellen in einem Spinatblatt anschauen»', a: 'Ja, dafür braucht man ein Mikroskop.', w: ['Nein, dafür reichen die Augen oder eine Lupe.'], x: 'Das ist so klein, dass man es nur stark vergrössert erkennt.' },
    { t: 'mik', q: 'Braucht man dafür ein Mikroskop? «Einen Kieselstein betrachten»', a: 'Nein, dafür reichen die Augen oder eine Lupe.', w: ['Ja, dafür braucht man ein Mikroskop.'], x: 'Das ist gross genug, um es mit blossem Auge oder mit einer Lupe zu sehen.' },
    { t: 'mik', q: 'Braucht man dafür ein Mikroskop? «Bakterien sehen»', a: 'Ja, dafür braucht man ein Mikroskop.', w: ['Nein, dafür reichen die Augen oder eine Lupe.'], x: 'Das ist so klein, dass man es nur stark vergrössert erkennt.' },
    { t: 'mik', q: 'Braucht man dafür ein Mikroskop? «Die Zahl auf einer Münze lesen»', a: 'Nein, dafür reichen die Augen oder eine Lupe.', w: ['Ja, dafür braucht man ein Mikroskop.'], x: 'Das ist gross genug, um es mit blossem Auge oder mit einer Lupe zu sehen.' },
    { t: 'mik', q: 'Braucht man dafür ein Mikroskop? «Die Farbe einer Blüte erkennen»', a: 'Nein, dafür reichen die Augen oder eine Lupe.', w: ['Ja, dafür braucht man ein Mikroskop.'], x: 'Das ist gross genug, um es mit blossem Auge oder mit einer Lupe zu sehen.' },
    { t: 'mik', q: 'Braucht man dafür ein Mikroskop? «Den Flügel einer Fliege genau anschauen»', a: 'Ja, dafür braucht man ein Mikroskop.', w: ['Nein, dafür reichen die Augen oder eine Lupe.'], x: 'Das ist so klein, dass man es nur stark vergrössert erkennt.' },
    { t: 'mik', q: 'Braucht man dafür ein Mikroskop? «Eine Ameise krabbeln sehen»', a: 'Nein, dafür reichen die Augen oder eine Lupe.', w: ['Ja, dafür braucht man ein Mikroskop.'], x: 'Das ist gross genug, um es mit blossem Auge oder mit einer Lupe zu sehen.' },
    { t: 'mik', q: 'Braucht man dafür ein Mikroskop? «Vögel im Wald beobachten»', a: 'Nein, dafür reichen die Augen oder eine Lupe.', w: ['Ja, dafür braucht man ein Mikroskop.'], x: 'Das ist gross genug, um es mit blossem Auge oder mit einer Lupe zu sehen.' },
    { t: 'ver', q: 'Wie berechnet man die Gesamtvergrösserung?', a: 'Okularvergrösserung · Objektivvergrösserung', w: ['Okularvergrösserung + Objektivvergrösserung', 'Objektivvergrösserung − Okularvergrösserung', 'Okularvergrösserung: Objektivvergrösserung'] },
    { t: 'ver', q: 'Auf dem Okular steht «10×». Wie heisst diese Zahl?', a: 'Okularvergrösserung', w: ['Objektivvergrösserung', 'Gesamtvergrösserung', 'Objektgrösse'] },
    { t: 'ver', q: 'Auf einem Objektiv steht «40×». Wie heisst diese Zahl?', a: 'Objektivvergrösserung', w: ['Okularvergrösserung', 'Gesamtvergrösserung', 'Blendenzahl'] },
    { t: 'ver', q: 'Was bedeutet eine Gesamtvergrösserung von 400×?', a: 'Du siehst das Objekt 400-mal grösser, als es in Wirklichkeit ist.', w: ['Das Objekt ist 400 mm gross.', 'Das Mikroskop ist 400-mal grösser als das Objekt.', 'Du siehst 400 Objekte gleichzeitig.'] },
    { t: 'ver', q: 'Okular 5× und Objektiv 4×. Wie gross ist die Gesamtvergrösserung?', a: '20×', w: ['10×', '9×', '25×', '200×'], x: '5 · 4 = 20' },
    { t: 'ver', q: 'Okular 5× und Objektiv 40×. Wie gross ist die Gesamtvergrösserung?', a: '200×', w: ['100×', '205×', '45×', '2000×'], x: '5 · 40 = 200' },
    { t: 'ver', q: 'Okular 15× und Objektiv 20×. Wie gross ist die Gesamtvergrösserung?', a: '300×', w: ['315×', '3000×', '35×', '150×'], x: '15 · 20 = 300' },
    { t: 'ver', q: 'Okular 5× und Objektiv 10×. Wie gross ist die Gesamtvergrösserung?', a: '50×', w: ['25×', '15×', '500×', '55×'], x: '5 · 10 = 50' },
    { t: 'ver', q: 'Okular 10× und Objektiv 10×. Wie gross ist die Gesamtvergrösserung?', a: '100×', w: ['50×', '110×', '1000×', '20×'], x: '10 · 10 = 100' },
    { t: 'ver', q: 'Okular 15× und Objektiv 10×. Wie gross ist die Gesamtvergrösserung?', a: '150×', w: ['25×', '1500×', '75×', '165×'], x: '15 · 10 = 150' },
    { t: 'ver', q: 'Okular 15× und Objektiv 4×. Wie gross ist die Gesamtvergrösserung?', a: '60×', w: ['600×', '75×', '30×', '19×'], x: '15 · 4 = 60' },
    { t: 'ver', q: 'Okular 10× und Objektiv 40×. Wie gross ist die Gesamtvergrösserung?', a: '400×', w: ['200×', '50×', '4000×', '410×'], x: '10 · 40 = 400' },
    { t: 'ver', q: 'Okular 5× und Objektiv 20×. Wie gross ist die Gesamtvergrösserung?', a: '100×', w: ['1000×', '50×', '25×', '105×'], x: '5 · 20 = 100' },
    { t: 'ver', q: 'Okular 15× und Objektiv 40×. Wie gross ist die Gesamtvergrösserung?', a: '600×', w: ['300×', '55×', '615×', '6000×'], x: '15 · 40 = 600' },
    { t: 'ver', q: 'Okular 10× und Objektiv 20×. Wie gross ist die Gesamtvergrösserung?', a: '200×', w: ['100×', '2000×', '30×', '210×'], x: '10 · 20 = 200' },
    { t: 'ver', q: 'Okular 10× und Objektiv 4×. Wie gross ist die Gesamtvergrösserung?', a: '40×', w: ['400×', '14×', '20×', '50×'], x: '10 · 4 = 40' },
    { t: 'exp', q: 'Was machst du in der Phase «Experimente auswerten»?', a: 'Ich schaue meine Beobachtungen an und prüfe, ob meine Vermutung richtig war.', w: ['Ich überlege, was die Antwort auf die Forschungsfrage sein könnte: «Ich vermute, dass …»', 'Ich lege fest, welches Material ich brauche und wie ich beim Experiment vorgehe.', 'Ich überlege, was ich gelernt habe und welche neuen Fragen und Vermutungen entstehen.', 'Ich bespreche mit anderen, was wir herausgefunden haben, und vergleiche unsere Ergebnisse.', 'Ich mache das Experiment und schreibe genau auf, was ich beobachte und messe.', 'Ich überlege, was ich herausfinden will, und schreibe eine Forschungsfrage auf.'] },
    { t: 'exp', q: 'Welche Phase ist das? «Ich lege fest, welches Material ich brauche und wie ich beim Experiment vorgehe.»', a: 'Experimente planen', w: ['Experimente auswerten', 'Experimente durchführen', 'Ergebnisse diskutieren', 'Fragen stellen', 'Über Ergebnisse nachdenken', 'Vermutungen sammeln'] },
    { t: 'exp', q: 'Was machst du in der Phase «Über Ergebnisse nachdenken»?', a: 'Ich überlege, was ich gelernt habe und welche neuen Fragen und Vermutungen entstehen.', w: ['Ich lege fest, welches Material ich brauche und wie ich beim Experiment vorgehe.', 'Ich überlege, was ich herausfinden will, und schreibe eine Forschungsfrage auf.', 'Ich bespreche mit anderen, was wir herausgefunden haben, und vergleiche unsere Ergebnisse.', 'Ich schaue meine Beobachtungen an und prüfe, ob meine Vermutung richtig war.', 'Ich überlege, was die Antwort auf die Forschungsfrage sein könnte: «Ich vermute, dass …»', 'Ich mache das Experiment und schreibe genau auf, was ich beobachte und messe.'] },
    { t: 'exp', q: 'Welche Phase ist das? «Ich überlege, was ich herausfinden will, und schreibe eine Forschungsfrage auf.»', a: 'Fragen stellen', w: ['Über Ergebnisse nachdenken', 'Experimente durchführen', 'Experimente planen', 'Experimente auswerten', 'Ergebnisse diskutieren', 'Vermutungen sammeln'] },
    { t: 'exp', q: 'Welcher Schritt kommt direkt nach «Experimente planen»?', a: 'Experimente durchführen', w: ['Experimente auswerten', 'Ergebnisse diskutieren', 'Vermutungen sammeln', 'Über Ergebnisse nachdenken', 'Fragen stellen'] },
    { t: 'exp', q: 'Was machst du in der Phase «Ergebnisse diskutieren»?', a: 'Ich bespreche mit anderen, was wir herausgefunden haben, und vergleiche unsere Ergebnisse.', w: ['Ich schaue meine Beobachtungen an und prüfe, ob meine Vermutung richtig war.', 'Ich mache das Experiment und schreibe genau auf, was ich beobachte und messe.', 'Ich überlege, was ich herausfinden will, und schreibe eine Forschungsfrage auf.', 'Ich lege fest, welches Material ich brauche und wie ich beim Experiment vorgehe.', 'Ich überlege, was die Antwort auf die Forschungsfrage sein könnte: «Ich vermute, dass …»', 'Ich überlege, was ich gelernt habe und welche neuen Fragen und Vermutungen entstehen.'] },
    { t: 'exp', q: 'Was machst du in der Phase «Fragen stellen»?', a: 'Ich überlege, was ich herausfinden will, und schreibe eine Forschungsfrage auf.', w: ['Ich überlege, was ich gelernt habe und welche neuen Fragen und Vermutungen entstehen.', 'Ich mache das Experiment und schreibe genau auf, was ich beobachte und messe.', 'Ich lege fest, welches Material ich brauche und wie ich beim Experiment vorgehe.', 'Ich schaue meine Beobachtungen an und prüfe, ob meine Vermutung richtig war.', 'Ich bespreche mit anderen, was wir herausgefunden haben, und vergleiche unsere Ergebnisse.', 'Ich überlege, was die Antwort auf die Forschungsfrage sein könnte: «Ich vermute, dass …»'] },
    { t: 'exp', q: 'Welche Phase ist das? «Ich bespreche mit anderen, was wir herausgefunden haben, und vergleiche unsere Ergebnisse.»', a: 'Ergebnisse diskutieren', w: ['Fragen stellen', 'Experimente planen', 'Experimente auswerten', 'Vermutungen sammeln', 'Experimente durchführen', 'Über Ergebnisse nachdenken'] },
    { t: 'exp', q: 'Welche Phase ist das? «Ich mache das Experiment und schreibe genau auf, was ich beobachte und messe.»', a: 'Experimente durchführen', w: ['Ergebnisse diskutieren', 'Experimente auswerten', 'Fragen stellen', 'Über Ergebnisse nachdenken', 'Experimente planen', 'Vermutungen sammeln'] },
    { t: 'exp', q: 'Welcher Schritt kommt direkt nach «Fragen stellen»?', a: 'Vermutungen sammeln', w: ['Ergebnisse diskutieren', 'Experimente auswerten', 'Über Ergebnisse nachdenken', 'Experimente durchführen', 'Experimente planen'] },
    { t: 'exp', q: 'Was machst du in der Phase «Vermutungen sammeln»?', a: 'Ich überlege, was die Antwort auf die Forschungsfrage sein könnte: «Ich vermute, dass …»', w: ['Ich schaue meine Beobachtungen an und prüfe, ob meine Vermutung richtig war.', 'Ich überlege, was ich gelernt habe und welche neuen Fragen und Vermutungen entstehen.', 'Ich bespreche mit anderen, was wir herausgefunden haben, und vergleiche unsere Ergebnisse.', 'Ich überlege, was ich herausfinden will, und schreibe eine Forschungsfrage auf.', 'Ich mache das Experiment und schreibe genau auf, was ich beobachte und messe.', 'Ich lege fest, welches Material ich brauche und wie ich beim Experiment vorgehe.'] },
    { t: 'exp', q: 'Was machst du in der Phase «Experimente durchführen»?', a: 'Ich mache das Experiment und schreibe genau auf, was ich beobachte und messe.', w: ['Ich überlege, was ich herausfinden will, und schreibe eine Forschungsfrage auf.', 'Ich bespreche mit anderen, was wir herausgefunden haben, und vergleiche unsere Ergebnisse.', 'Ich schaue meine Beobachtungen an und prüfe, ob meine Vermutung richtig war.', 'Ich überlege, was ich gelernt habe und welche neuen Fragen und Vermutungen entstehen.', 'Ich überlege, was die Antwort auf die Forschungsfrage sein könnte: «Ich vermute, dass …»', 'Ich lege fest, welches Material ich brauche und wie ich beim Experiment vorgehe.'] },
    { t: 'exp', q: 'Welcher Schritt kommt direkt nach «Vermutungen sammeln»?', a: 'Experimente planen', w: ['Über Ergebnisse nachdenken', 'Experimente auswerten', 'Experimente durchführen', 'Ergebnisse diskutieren', 'Fragen stellen'] },
    { t: 'exp', q: 'Was machst du in der Phase «Experimente planen»?', a: 'Ich lege fest, welches Material ich brauche und wie ich beim Experiment vorgehe.', w: ['Ich mache das Experiment und schreibe genau auf, was ich beobachte und messe.', 'Ich überlege, was die Antwort auf die Forschungsfrage sein könnte: «Ich vermute, dass …»', 'Ich überlege, was ich gelernt habe und welche neuen Fragen und Vermutungen entstehen.', 'Ich überlege, was ich herausfinden will, und schreibe eine Forschungsfrage auf.', 'Ich schaue meine Beobachtungen an und prüfe, ob meine Vermutung richtig war.', 'Ich bespreche mit anderen, was wir herausgefunden haben, und vergleiche unsere Ergebnisse.'] },
    { t: 'exp', q: 'Welche Phase ist das? «Ich überlege, was ich gelernt habe und welche neuen Fragen und Vermutungen entstehen.»', a: 'Über Ergebnisse nachdenken', w: ['Experimente planen', 'Vermutungen sammeln', 'Experimente auswerten', 'Experimente durchführen', 'Fragen stellen', 'Ergebnisse diskutieren'] },
    { t: 'exp', q: 'Welcher Schritt kommt direkt nach «Experimente durchführen»?', a: 'Experimente auswerten', w: ['Vermutungen sammeln', 'Experimente planen', 'Fragen stellen', 'Über Ergebnisse nachdenken', 'Ergebnisse diskutieren'] },
    { t: 'exp', q: 'Welche Phase ist das? «Ich überlege, was die Antwort auf die Forschungsfrage sein könnte: «Ich vermute, dass …»»', a: 'Vermutungen sammeln', w: ['Experimente auswerten', 'Fragen stellen', 'Ergebnisse diskutieren', 'Experimente durchführen', 'Über Ergebnisse nachdenken', 'Experimente planen'] },
    { t: 'exp', q: 'Welcher Schritt kommt direkt nach «Über Ergebnisse nachdenken»?', a: 'Fragen stellen', w: ['Ergebnisse diskutieren', 'Vermutungen sammeln', 'Experimente auswerten', 'Experimente durchführen', 'Experimente planen'] },
    { t: 'exp', q: 'Welcher Schritt kommt direkt nach «Ergebnisse diskutieren»?', a: 'Über Ergebnisse nachdenken', w: ['Fragen stellen', 'Experimente durchführen', 'Experimente planen', 'Experimente auswerten', 'Vermutungen sammeln'] },
    { t: 'exp', q: 'Welche Phase ist das? «Ich schaue meine Beobachtungen an und prüfe, ob meine Vermutung richtig war.»', a: 'Experimente auswerten', w: ['Fragen stellen', 'Ergebnisse diskutieren', 'Über Ergebnisse nachdenken', 'Vermutungen sammeln', 'Experimente durchführen', 'Experimente planen'] },
    { t: 'exp', q: 'Welcher Schritt kommt direkt nach «Experimente auswerten»?', a: 'Ergebnisse diskutieren', w: ['Über Ergebnisse nachdenken', 'Experimente durchführen', 'Experimente planen', 'Vermutungen sammeln', 'Fragen stellen'] },
    { t: 'prot', q: 'Zu welchem Teil des Protokolls gehört dieser Eintrag? «Nach wie vielen Tagen beginnt der Samen zu keimen?»', a: 'Forschungsfrage', w: ['Beobachtungen', 'Vermutung', 'Meine Erklärung', 'Skizze', 'Entsorgung', 'Material', 'Erklärung der Klasse'] },
    { t: 'prot', q: 'Zu welchem Teil des Protokolls gehört dieser Eintrag? «Glas, Feuerbohnensamen, Watte, Wasser»', a: 'Material', w: ['Erklärung der Klasse', 'Entsorgung', 'Beobachtungen', 'Vermutung', 'Forschungsfrage', 'Skizze', 'Meine Erklärung'] },
    { t: 'prot', q: 'Zu welchem Teil des Protokolls gehört dieser Eintrag? «Eine einfache Zeichnung vom Glas mit der Bohne auf der Watte»', a: 'Skizze', w: ['Erklärung der Klasse', 'Vermutung', 'Material', 'Forschungsfrage', 'Beobachtungen', 'Meine Erklärung', 'Entsorgung'] },
    { t: 'prot', q: 'Zu welchem Teil des Protokolls gehört dieser Eintrag? «Die Watte kommt in den Abfall, das Wasser in den Ausguss.»', a: 'Entsorgung', w: ['Skizze', 'Forschungsfrage', 'Beobachtungen', 'Material', 'Vermutung', 'Erklärung der Klasse', 'Meine Erklärung'] },
    { t: 'prot', q: 'Mit welchem Satzanfang beginnt der Teil Vermutung?', a: 'Ich vermute, dass …', w: ['Ich sehe / höre / rieche / spüre / messe …', 'Aufgrund meiner Beobachtung denke ich, …, weil …', 'Wir haben herausgefunden, dass …'] },
    { t: 'prot', q: 'Mit welchem Satzanfang beginnt der Teil Beobachtungen?', a: 'Ich sehe / höre / rieche / spüre / messe …', w: ['Ich vermute, dass …', 'Aufgrund meiner Beobachtung denke ich, …, weil …', 'Wir haben herausgefunden, dass …'] },
    { t: 'prot', q: 'Mit welchem Satzanfang beginnt der Teil Meine Erklärung?', a: 'Aufgrund meiner Beobachtung denke ich, …, weil …', w: ['Ich vermute, dass …', 'Ich sehe / höre / rieche / spüre / messe …', 'Wir haben herausgefunden, dass …'] },
    { t: 'prot', q: 'Was gehört NICHT zur Checkliste einer naturwissenschaftlichen Zeichnung?', a: 'Die Zeichnung ist farbig ausgemalt.', w: ['Ein Titel ist vorhanden.', 'Es sind deutliche Linien gezeichnet.', 'Die Zeichnung ist beschriftet.'] },
    { t: 'prot', q: 'Womit erstellst du eine naturwissenschaftliche Zeichnung?', a: 'mit spitzem Bleistift', w: ['mit Filzstift', 'mit Farbstiften', 'mit Kugelschreiber'] },
    { t: 'prot', q: 'Was gilt für die Beschriftungslinien?', a: 'Sie kreuzen sich nicht.', w: ['Sie sind farbig.', 'Sie sind möglichst lang.', 'Es braucht keine Beschriftungslinien.'] },
    { t: 'prot', q: 'Was schreibst du bei der Forschungsfrage auf?', a: 'Was ich herausfinden will.', w: ['Was ich vermute.', 'Was ich beobachtet habe.', 'Was mit dem Material passiert.'] },
    { t: 'prot', q: 'Mit welchem Satzanfang beginnt die Vermutung?', a: 'Ich vermute, dass …', w: ['Ich sehe / höre / rieche …', 'Aufgrund meiner Beobachtung denke ich, …', 'Wir haben herausgefunden, dass …'] },
    { t: 'prot', q: 'Was schreibst du bei der Entsorgung auf?', a: 'Was am Schluss mit dem Material passiert.', w: ['Welches Material ich brauche.', 'Was die Klasse herausgefunden hat.', 'Wie der Versuch aufgebaut ist.'] },
    { t: 'prot', q: 'Zu welchem Teil des Protokolls gehört dieser Eintrag? «Ich sehe, dass die Samenhaut aufplatzt.»', a: 'Beobachtungen', w: ['Vermutung', 'Material', 'Entsorgung', 'Meine Erklärung', 'Erklärung der Klasse', 'Forschungsfrage', 'Skizze'] },
    { t: 'prot', q: 'Zu welchem Teil des Protokolls gehört dieser Eintrag? «Ich messe: Der Samen ist 3 mm länger geworden.»', a: 'Beobachtungen', w: ['Vermutung', 'Meine Erklärung', 'Entsorgung', 'Forschungsfrage', 'Material', 'Skizze', 'Erklärung der Klasse'] },
    { t: 'prot', q: 'Zu welchem Teil des Protokolls gehört dieser Eintrag? «Gemeinsam haben wir herausgefunden: Ein Samen braucht Wasser, damit er keimen kann.»', a: 'Erklärung der Klasse', w: ['Meine Erklärung', 'Forschungsfrage', 'Vermutung', 'Skizze', 'Material', 'Entsorgung', 'Beobachtungen'] },
    { t: 'prot', q: 'Zu welchem Teil des Protokolls gehört dieser Eintrag? «Ich vermute, dass der Samen nach drei Tagen keimt.»', a: 'Vermutung', w: ['Skizze', 'Material', 'Entsorgung', 'Erklärung der Klasse', 'Forschungsfrage', 'Meine Erklärung', 'Beobachtungen'] },
    { t: 'prot', q: 'Zu welchem Teil des Protokolls gehört dieser Eintrag? «Ich vermute, dass der kurze Draht am wärmsten wird.»', a: 'Vermutung', w: ['Beobachtungen', 'Skizze', 'Erklärung der Klasse', 'Forschungsfrage', 'Material', 'Meine Erklärung', 'Entsorgung'] },
    { t: 'prot', q: 'Zu welchem Teil des Protokolls gehört dieser Eintrag? «Alles kann in den Müll entsorgt werden.»', a: 'Entsorgung', w: ['Skizze', 'Erklärung der Klasse', 'Beobachtungen', 'Material', 'Forschungsfrage', 'Meine Erklärung', 'Vermutung'] },
    { t: 'prot', q: 'Zu welchem Teil des Protokolls gehört dieser Eintrag? «1 Batterie, 3 Drähte, 1 Kerze»', a: 'Material', w: ['Entsorgung', 'Erklärung der Klasse', 'Meine Erklärung', 'Beobachtungen', 'Forschungsfrage', 'Vermutung', 'Skizze'] },
    { t: 'prot', q: 'Zu welchem Teil des Protokolls gehört dieser Eintrag? «Aufgrund meiner Beobachtung denke ich, dass der Samen gequollen ist, weil er Wasser aufgenommen hat.»', a: 'Meine Erklärung', w: ['Forschungsfrage', 'Erklärung der Klasse', 'Beobachtungen', 'Entsorgung', 'Vermutung', 'Skizze', 'Material'] },
    { t: 'prot', q: 'Zu welchem Teil des Protokolls gehört dieser Eintrag? «Welcher Draht wird am wärmsten, wenn Strom hindurchfliesst?»', a: 'Forschungsfrage', w: ['Erklärung der Klasse', 'Material', 'Vermutung', 'Entsorgung', 'Meine Erklärung', 'Skizze', 'Beobachtungen'] },
    { t: 'sam', q: 'Was ist die Quellung?', a: 'Der Samen nimmt Wasser auf und wird dadurch grösser.', w: ['Die kleine Pflanze beginnt zu wachsen.', 'Die Pflanze bildet Blüten.', 'Der Samen trocknet aus.'] },
    { t: 'sam', q: 'Was ist die Keimung?', a: 'Die kleine Pflanze im Samen beginnt zu wachsen.', w: ['Der Samen nimmt Wasser auf.', 'Der Samen wird von der Pflanze abgeworfen.', 'Die Blätter werden gelb.'] },
    { t: 'sam', q: 'Was kommt zuerst?', a: 'Zuerst die Quellung, dann die Keimung.', w: ['Zuerst die Keimung, dann die Quellung.', 'Beides passiert gleichzeitig.', 'Es braucht nur die Keimung.'] },
    { t: 'erf', q: 'Aus wie vielen Fachbereichen besteht Natur und Technik?', a: '4', w: ['2', '3', '5'] },
    { t: 'erf', q: 'Welche drei Fachbereiche nennt man Naturwissenschaften?', a: 'Biologie, Chemie und Physik', w: ['Biologie, Chemie und Technik', 'Physik, Technik und Chemie', 'Biologie, Physik und Technik'] },
    { t: 'erf', q: 'Was untersucht die Biologie?', a: 'Lebewesen wie Pflanzen, Tiere und Menschen', w: ['Stoffe und wie sie sich verändern', 'Licht, Schall und Wärme', 'Geräte und Maschinen'] },
    { t: 'erf', q: 'Was passiert bei einer chemischen Reaktion?', a: 'Aus Stoffen entstehen neue Stoffe.', w: ['Ein Lebewesen wächst.', 'Ein Lichtstrahl wird gebrochen.', 'Ein Gerät wird gebaut.'] },
    { t: 'erf', q: 'Was macht man in der Technik?', a: 'Man nutzt das Wissen der Naturwissenschaften, um Geräte und Maschinen zu entwickeln.', w: ['Man untersucht nur Pflanzen und Tiere.', 'Man misst nur Temperaturen.', 'Man mischt nur Stoffe.'] },
    { t: 'erf', q: 'Zu welchem Fachbereich gehört die Frage «Was passiert mit einem Lichtstrahl, wenn er auf Wasser trifft?»', a: 'Physik', w: ['Biologie', 'Chemie', 'Technik'] },
    { t: 'erf', q: 'Wer hat das Penicillin entdeckt?', a: 'Alexander Fleming', w: ['Albert Einstein', 'Marie Curie', 'Isaac Newton'] },
    { t: 'erf', q: 'Wie wurde das Penicillin entdeckt?', a: 'Durch Zufall: Fleming liess Schälchen mit Bakterien über die Ferien stehen.', w: ['Mit einem genau geplanten Experiment nach dem Experimentierkreislauf.', 'Fleming hat es in einem alten Buch gelesen.', 'Fleming suchte gezielt nach einem Schimmelpilz im Wald.'] },
    { t: 'erf', q: 'Was hat der Schimmelpilz mit den Bakterien gemacht?', a: 'Er hat die Bakterien in seiner Umgebung abgetötet.', w: ['Er hat die Bakterien vermehrt.', 'Er hat die Bakterien grün gefärbt.', 'Er hat nichts mit den Bakterien gemacht.'] },
    { t: 'erf', q: 'Wofür braucht man Penicillin?', a: 'Als Medikament gegen Krankheiten, die Bakterien auslösen.', w: ['Als Kleber für Zettel.', 'Als Dünger für Pflanzen.', 'Als Putzmittel für das Labor.'] },
    { t: 'erf', q: 'Was zeigt die Geschichte vom Post-it?', a: 'Auch ein «Fehler» kann zu einer nützlichen Erfindung führen.', w: ['Ein Kleber muss immer stark sein.', 'Erfindungen funktionieren nur beim ersten Versuch.', 'Post-its wurden im Mittelalter erfunden.'] },
    { t: 'erf', q: 'Welche Erfindung hat das verändert? Früher: Viele Menschen starben an Krankheiten wie einer Lungenentzündung. Heute: Diese Krankheiten kann man mit einem Antibiotikum behandeln.', a: 'Penicillin', w: ['Mikroskop', 'Fieberthermometer', 'Pflaster'] },
    { t: 'erf', q: 'Welche Erfindung hat das verändert? Früher: Man erhitzte das Wasser in einem Kessel über dem Feuer. Heute: Aus dem Wasserhahn kommt jederzeit warmes Wasser.', a: 'Boiler', w: ['Wasserleitung', 'Elektrische Herdplatte', 'Waschmaschine'] },
    { t: 'erf', q: 'Welche Erfindung hat das verändert? Früher: Nachrichten schickte man per Brief. Das dauerte oft Tage oder Wochen. Heute: Man kann sofort mit Menschen auf der ganzen Welt sprechen.', a: 'Telefon', w: ['Radio', 'Buchdruck', 'Eisenbahn'] },
    { t: 'erf', q: 'Stimmt das? «Alle Entdeckungen laufen genau nach dem Experimentierkreislauf ab.»', a: 'Falsch', w: ['Richtig'], x: 'Manche Entdeckungen passieren durch Zufall, zum Beispiel das Penicillin.' },
    { t: 'erf', q: 'Stimmt das? «Erfindungen und Entdeckungen verändern das Leben der Menschen.»', a: 'Richtig', w: ['Falsch'], x: 'Zum Beispiel kommt das Wasser dank der Wasserleitung direkt ins Haus.' },
    { t: 'erf', q: 'Stimmt das? «Fleming hatte geplant, ein Medikament aus einem Schimmelpilz herzustellen.»', a: 'Falsch', w: ['Richtig'], x: 'Er liess die Schälchen nur zufällig über die Ferien stehen.' },
    { t: 'erf', q: '❄️ Kühlschrank – früher: Man musste Lebensmittel salzen, räuchern oder im kühlen Keller lagern. Was hat sich bis heute verändert?', a: 'Lebensmittel bleiben im Kalten lange frisch.', w: ['Man muss jeden Tag frisch einkaufen, weil nichts lange hält.', 'Man lagert alle Lebensmittel im Keller.', 'Man salzt alle Lebensmittel noch stärker.'] },
    { t: 'erf', q: '📱 Telefon – früher: Nachrichten schickte man per Brief. Das dauerte oft Tage oder Wochen. Was hat sich bis heute verändert?', a: 'Man kann sofort mit Menschen auf der ganzen Welt sprechen.', w: ['Briefe kommen heute schon am gleichen Tag an.', 'Man schickt Nachrichten mit Brieftauben.', 'Man muss für jedes Gespräch zur Post gehen.'] },
    { t: 'erf', q: '💊 Penicillin – früher: Viele Menschen starben an Krankheiten wie einer Lungenentzündung. Was hat sich bis heute verändert?', a: 'Diese Krankheiten kann man mit einem Antibiotikum behandeln.', w: ['Gegen diese Krankheiten hilft nur Bettruhe.', 'Diese Krankheiten gibt es heute gar nicht mehr.', 'Man kann sich gegen alle Krankheiten impfen.'] },
    { t: 'erf', q: 'War die Entdeckung des Penicillins geplant?', a: 'Nein, sie passierte durch Zufall.', w: ['Ja, Fleming hat genau nach dem Experimentierkreislauf geplant.', 'Ja, Fleming wollte einen Schimmelpilz züchten.', 'Das weiss man nicht.'] },
    { t: 'erf', q: 'Warum ist der Schimmelpilz auf Flemings Schälchen gewachsen?', a: 'Fleming liess die Schälchen mit Bakterien stehen und ging in die Ferien.', w: ['Fleming hat den Schimmelpilz absichtlich gesät.', 'Ein Kollege hat den Schimmelpilz gebracht.', 'Der Schimmelpilz kam aus dem Kühlschrank.'] },
    { t: 'erf', q: 'Was hat Fleming entdeckt?', a: 'Der Schimmelpilz bildet einen Stoff, der Bakterien tötet.', w: ['Der Schimmelpilz macht Bakterien grösser.', 'Bakterien fressen Schimmelpilze.', 'Der Schimmelpilz ist giftig für Menschen.'] },
    { t: 'erf', q: 'Laufen alle Entdeckungen genau nach dem Experimentierkreislauf ab?', a: 'Nein, manche Entdeckungen passieren durch Zufall.', w: ['Ja, immer.', 'Ja, sonst gilt es nicht als Entdeckung.', 'Nein, nur Erfindungen aus der Technik passieren durch Zufall.'] },
    { t: 'erf', q: 'Wie entstand der Post-it?', a: 'Ein Forscher wollte einen starken Kleber herstellen, aber sein Kleber war zu schwach. Genau das war später praktisch.', w: ['Ein Forscher wollte von Anfang an einen schwachen Kleber erfinden.', 'Man brauchte Zettel für die Schule und plante deshalb den Post-it.', 'Ein Forscher hat ihn genau nach dem Experimentierkreislauf geplant.'] },
    { t: 'erf', q: 'Was hat die Wasserleitung verändert?', a: 'Früher holte man das Wasser beim Brunnen, heute fliesst es direkt ins Haus.', w: ['Früher gab es gar kein Trinkwasser, heute schon.', 'Das Wasser kommt dadurch warm aus dem Hahn.', 'Man braucht heute weniger Wasser zum Kochen.'] },
    { t: 'erf', q: 'Welche Erfindung hat das verändert? Früher: Man kochte über einem offenen Feuer. Heute: Man kocht mit Strom und stellt die Hitze mit einem Knopf ein.', a: 'Elektrische Herdplatte', w: ['Boiler', 'Kühlschrank', 'Toaster'] },
    { t: 'erf', q: 'Welche Erfindung hat das verändert? Früher: Man holte das Wasser zu Fuss beim Brunnen oder am Bach. Heute: Das Wasser fliesst durch Rohre direkt ins Haus.', a: 'Wasserleitung', w: ['Boiler', 'Waschmaschine', 'Kühlschrank'] },
    { t: 'erf', q: 'Welche Erfindung hat das verändert? Früher: Man wusch die Wäsche von Hand auf einem Waschbrett. Heute: Eine Maschine wäscht die Wäsche, während man etwas anderes macht.', a: 'Waschmaschine', w: ['Boiler', 'Wasserleitung', 'Kühlschrank'] },
    { t: 'erf', q: 'Stimmt das? «Penicillin war das erste Antibiotikum.»', a: 'Richtig', w: ['Falsch'], x: 'Penicillin war das erste Antibiotikum und wird heute noch verwendet.' },
    { t: 'erf', q: 'Stimmt das? «Der Kleber der Post-its war zuerst ein Fehler, weil er zu schwach war.»', a: 'Richtig', w: ['Falsch'], x: 'Genau der schwache Kleber war später praktisch für Post-its.' },
    { t: 'erf', q: '🚰 Wasserleitung – früher: Man holte das Wasser zu Fuss beim Brunnen oder am Bach. Was hat sich bis heute verändert?', a: 'Das Wasser fliesst durch Rohre direkt ins Haus.', w: ['Man fährt mit dem Auto zum Brunnen und holt dort das Wasser.', 'Das Wasser wird jeden Tag in Flaschen vor die Haustür gebracht.', 'Man sammelt Regenwasser in Fässern auf dem Dach.'] },
    { t: 'erf', q: '💡 Glühbirne – früher: Am Abend gab es nur das Licht von Kerzen und Öllampen. Was hat sich bis heute verändert?', a: 'Man drückt auf einen Schalter und die Lampe macht den Raum hell.', w: ['Kerzen brennen heute viel länger als früher.', 'Öllampen leuchten heute heller als früher.', 'Man geht schlafen, sobald es dunkel wird.'] },
    { t: 'erf', q: 'Welche Erfindung hat das verändert? Früher: Man musste Lebensmittel salzen, räuchern oder im kühlen Keller lagern. Heute: Lebensmittel bleiben im Kalten lange frisch.', a: 'Kühlschrank', w: ['Boiler', 'Waschmaschine', 'Elektrische Herdplatte'] },
    { t: 'erf', q: 'Welche Erfindung hat das verändert? Früher: Man reiste zu Fuss oder mit Pferd und Kutsche. Heute: Man kann schnell weite Strecken zurücklegen.', a: 'Eisenbahn', w: ['Kompass', 'Telefon', 'Strassenkarte'] },
    { t: 'erf', q: '📚 Buchdruck – früher: Bücher wurden von Hand abgeschrieben. Sie waren selten und teuer. Was hat sich bis heute verändert?', a: 'Bücher können schnell und günstig in grosser Zahl hergestellt werden.', w: ['Bücher werden schneller von Hand abgeschrieben.', 'Es gibt nur noch wenige, sehr teure Bücher.', 'Man lernt alles auswendig und braucht keine Bücher.'] },
    { t: 'erf', q: '🚿 Boiler – früher: Man erhitzte das Wasser in einem Kessel über dem Feuer. Was hat sich bis heute verändert?', a: 'Aus dem Wasserhahn kommt jederzeit warmes Wasser.', w: ['Man erhitzt das Wasser in einem Kessel auf der Herdplatte.', 'Das Wasser kommt kalt aus dem Hahn und man wärmt es in einer Pfanne.', 'Man holt warmes Wasser aus einer heissen Quelle.'] },
    { t: 'erf', q: 'Welche Erfindung hat das verändert? Früher: Bücher wurden von Hand abgeschrieben. Sie waren selten und teuer. Heute: Bücher können schnell und günstig in grosser Zahl hergestellt werden.', a: 'Buchdruck', w: ['Bleistift', 'Telefon', 'Glühbirne'] },
    { t: 'erf', q: 'Welche Erfindung hat das verändert? Früher: Am Abend gab es nur das Licht von Kerzen und Öllampen. Heute: Man drückt auf einen Schalter und die Lampe macht den Raum hell.', a: 'Glühbirne', w: ['Batterie', 'Telefon', 'Elektrische Herdplatte'] },
    { t: 'erf', q: '🍲 Elektrische Herdplatte – früher: Man kochte über einem offenen Feuer. Was hat sich bis heute verändert?', a: 'Man kocht mit Strom und stellt die Hitze mit einem Knopf ein.', w: ['Man kocht mit einem Holzfeuer im Ofen in der Küche.', 'Man wärmt das Essen nur noch mit heissem Wasser auf.', 'Man kocht mit der Wärme der Sonne.'] },
    { t: 'erf', q: '🧺 Waschmaschine – früher: Man wusch die Wäsche von Hand auf einem Waschbrett. Was hat sich bis heute verändert?', a: 'Eine Maschine wäscht die Wäsche, während man etwas anderes macht.', w: ['Man wäscht die Wäsche am Fluss.', 'Man wäscht mit einem besseren Waschbrett von Hand.', 'Man trägt die Kleider länger und wäscht sie seltener.'] },
    { t: 'erf', q: '🚂 Eisenbahn – früher: Man reiste zu Fuss oder mit Pferd und Kutsche. Was hat sich bis heute verändert?', a: 'Man kann schnell weite Strecken zurücklegen.', w: ['Man reist mit schnelleren Pferden.', 'Man reist bequemer mit der Kutsche.', 'Man reist kaum noch, weil es zu teuer ist.'] },
    ]
  },
  {
    id: 'natech7-k2',
    title: 'NaTech 7 · Kapitel 2 – Den Körper analysieren',
    fach: 'Natur und Technik',
    topics: { org: 'Organe', haut: 'Haut', bew: 'Knochen, Muskeln, Gelenke', gegen: 'Gegenspielerprinzip', stw: 'Stoffwechsel und Stoffabgabe', atm: 'Atmung und Lunge', blut: 'Blut', kreis: 'Blutkreislauf und Herz' },
    cards: [
    { t: 'org', q: 'Ein Körperteil aus verschiedenen Geweben, das eine bestimmte Aufgabe im Körper erfüllt.', a: 'Organ', ga: 'das', d: ['Gewebe', 'Organsystem'] },
    { t: 'haut', q: 'Unser grösstes Organ: etwa 2 m² gross und rund 10 kg schwer.', a: 'Haut', ga: 'die', frei: 1, g: 'organ' },
    { t: 'haut', q: 'Die äusserste Hautschicht: die Grenze zwischen dir und der Umwelt.', a: 'Oberhaut', g: 'schicht', ga: 'die' },
    { t: 'haut', q: 'In dieser Hautschicht liegen Tastkörperchen, Wärme- und Kältekörperchen.', a: 'Lederhaut', g: 'schicht', ga: 'die' },
    { t: 'haut', q: 'Die dickste Hautschicht: Hier wird Fett eingelagert.', a: 'Unterhaut', g: 'schicht', ga: 'die' },
    { t: 'haut', q: 'Zuäusserst in der Oberhaut: abgestorbene, verhornte Hautzellen.', a: 'Hornschicht', g: 'schicht', ga: 'die' },
    { t: 'haut', q: 'Durch sie nehmen wir Druck und Berührungen wahr.', a: 'Tastkörperchen', ga: 'pl', d: ['Wärmekörperchen', 'Kältekörperchen', 'Schweissdrüsen'] },
    { t: 'haut', q: 'Die Ausgänge der Schweissdrüsen: etwa 100 auf einem Quadratzentimeter Haut.', a: 'Poren', ga: 'pl', d: ['Hautleisten', 'Haarwurzeln', 'Talgdrüsen'] },
    { t: 'haut', q: 'Er kühlt die Hautoberfläche, wenn er verdunstet.', a: 'Schweiss', ga: 'der', d: ['Talg', 'Urin', 'Speichel'] },
    { t: 'haut', q: 'Das Muster der Hautleisten an den Fingerspitzen – bei jedem Menschen anders.', a: 'Fingerabdruck', ga: 'der', frei: 1, d: ['Muttermal', 'Handlinien', 'Hautfarbe'] },
    { t: 'org', q: 'In diesem Organ werden die Speisen nach dem Schlucken verdaut, bevor sie in den Darm kommen.', a: 'Magen', ga: 'der', frei: 1, g: 'organ' },
    { t: 'org', q: 'Diese Steuerzentrale lenkt auch alle Bewegungen deines Körpers.', a: 'Gehirn', ga: 'das', frei: 1, g: 'organ' },
    { t: 'org', q: 'Welches Organ ist markiert?', a: 'Gehirn', g: 'organ', img: 'organe', ga: 'das' },
    { t: 'org', q: 'Welches Organ ist markiert?', a: 'Lunge', g: 'organ', img: 'organe', ga: 'die' },
    { t: 'org', q: 'Welches Organ ist markiert?', a: 'Herz', g: 'organ', img: 'organe', ga: 'das' },
    { t: 'org', q: 'Welches Organ ist markiert?', a: 'Leber', g: 'organ', img: 'organe', ga: 'die' },
    { t: 'org', q: 'Welches Organ ist markiert?', a: 'Nieren', g: 'organ', img: 'organe', ga: 'pl' },
    { t: 'org', q: 'Welches Organ ist markiert?', a: 'Magen', g: 'organ', img: 'organe', ga: 'der' },
    { t: 'org', q: 'Welches Organ ist markiert?', a: 'Dickdarm', g: 'organ', img: 'organe', ga: 'der' },
    { t: 'org', q: 'Welches Organ ist markiert?', a: 'Dünndarm', g: 'organ', img: 'organe', ga: 'der' },
    { t: 'haut', q: 'Welche Hautschicht ist markiert?', a: 'Oberhaut', g: 'schicht', img: 'haut', ga: 'die' },
    { t: 'haut', q: 'Welche Hautschicht ist markiert?', a: 'Lederhaut', g: 'schicht', img: 'haut', ga: 'die' },
    { t: 'haut', q: 'Welche Hautschicht ist markiert?', a: 'Unterhaut', g: 'schicht', img: 'haut', ga: 'die' },
    { t: 'org', q: 'Wo ist das Gehirn? Tippe auf den richtigen Punkt.', a: 'Gehirn', g: 'organ', img: 'organe', loc: true },
    { t: 'org', q: 'Wo ist die Lunge? Tippe auf den richtigen Punkt.', a: 'Lunge', g: 'organ', img: 'organe', loc: true },
    { t: 'org', q: 'Wo ist das Herz? Tippe auf den richtigen Punkt.', a: 'Herz', g: 'organ', img: 'organe', loc: true },
    { t: 'org', q: 'Wo ist die Leber? Tippe auf den richtigen Punkt.', a: 'Leber', g: 'organ', img: 'organe', loc: true },
    { t: 'org', q: 'Wo sind die Nieren? Tippe auf den richtigen Punkt.', a: 'Nieren', g: 'organ', img: 'organe', loc: true },
    { t: 'org', q: 'Wo ist der Magen? Tippe auf den richtigen Punkt.', a: 'Magen', g: 'organ', img: 'organe', loc: true },
    { t: 'org', q: 'Wo ist der Dickdarm? Tippe auf den richtigen Punkt.', a: 'Dickdarm', g: 'organ', img: 'organe', loc: true },
    { t: 'org', q: 'Wo ist der Dünndarm? Tippe auf den richtigen Punkt.', a: 'Dünndarm', g: 'organ', img: 'organe', loc: true },
    { t: 'haut', q: 'Wo ist die Oberhaut? Tippe auf den richtigen Punkt.', a: 'Oberhaut', g: 'schicht', img: 'haut', loc: true },
    { t: 'haut', q: 'Wo ist die Lederhaut? Tippe auf den richtigen Punkt.', a: 'Lederhaut', g: 'schicht', img: 'haut', loc: true },
    { t: 'haut', q: 'Wo ist die Unterhaut? Tippe auf den richtigen Punkt.', a: 'Unterhaut', g: 'schicht', img: 'haut', loc: true },
    { t: 'bew', q: 'Sie stützen den Körper und geben ihm Stabilität.', a: 'Knochen', ga: 'pl' },
    { t: 'bew', q: 'Alle Knochen zusammen bilden dieses stabile Gerüst.', a: 'Skelett', ga: 'das' },
    { t: 'bew', q: 'Eine bewegliche Verbindung zwischen zwei Knochen.', a: 'Gelenk', ga: 'das' },
    { t: 'bew', q: 'Weicher Überzug an den Knochenenden im Gelenk.', a: 'Knorpel', ga: 'der' },
    { t: 'bew', q: 'Zähflüssig, füllt den Gelenkspalt und schützt die Knochenenden.', a: 'Gelenkflüssigkeit', ga: 'die', d: ['Gelenkkapsel', 'Lymphe'] },
    { t: 'bew', q: 'Sie umgeben das Gelenk und stabilisieren es.', a: 'Bänder', ga: 'pl' },
    { t: 'bew', q: 'Sie verbinden die Muskeln fest mit den Knochen.', a: 'Sehnen', ga: 'pl' },
    { t: 'bew', q: 'Hier im Inneren des Knochens werden Blutzellen gebildet.', a: 'Knochenmark', ga: 'das', frei: 1, g: 'knochenteil' },
    { t: 'bew', q: 'Sie machen den Knochen innen leicht und trotzdem stabil.', a: 'Knochenbälkchen', ga: 'pl', g: 'knochenteil' },
    { t: 'bew', q: 'Ein Muskel besteht aus Bündeln von diesen langen Fasern.', a: 'Muskelfasern', ga: 'pl' },
    { t: 'gegen', q: 'Der Muskel, der sich bei einer Bewegung zusammenzieht.', a: 'Agonist', ga: 'der' },
    { t: 'gegen', q: 'Der Muskel, der bei einer Bewegung gedehnt wird.', a: 'Antagonist', ga: 'der' },
    { t: 'gegen', q: 'Muskeln arbeiten immer paarweise: Einer zieht sich zusammen, der andere wird gedehnt. Wie heisst dieses Prinzip?', a: 'Gegenspielerprinzip', ga: 'das', frei: 1, g: 'prinzip', d: ['Schlüssel-Schloss-Prinzip', 'Gegenstromprinzip'] },
    { t: 'gegen', q: 'Dieser Muskel zieht sich zusammen, wenn du dein Bein streckst.', a: 'Kniestrecker', g: 'muskel', ga: 'der' },
    { t: 'gegen', q: 'Dieser Muskel zieht sich zusammen, wenn du dein Knie beugst.', a: 'Kniebeuger', g: 'muskel', ga: 'der' },
    { t: 'gegen', q: 'Dieser Muskel zieht sich zusammen, wenn du deinen Arm beugst.', a: 'Armbeuger', g: 'muskel', ga: 'der' },
    { t: 'gegen', q: 'Dieser Muskel zieht sich zusammen, wenn du deinen Arm streckst.', a: 'Armstrecker', g: 'muskel', ga: 'der' },
    { t: 'bew', q: 'Welcher Teil des Gelenks ist markiert?', a: 'Knochen', g: 'gelenk', img: 'gelenk', ga: 'der' },
    { t: 'bew', q: 'Welcher Teil des Gelenks ist markiert?', a: 'Knorpel', g: 'gelenk', img: 'gelenk', ga: 'der' },
    { t: 'bew', q: 'Welcher Teil des Gelenks ist markiert?', a: 'Gelenkspalt', g: 'gelenk', img: 'gelenk', ga: 'der' },
    { t: 'bew', q: 'Welcher Teil des Gelenks ist markiert?', a: 'Gelenkflüssigkeit', g: 'gelenk', img: 'gelenk', ga: 'die' },
    { t: 'bew', q: 'Welcher Teil des Gelenks ist markiert?', a: 'Bänder', g: 'gelenk', img: 'gelenk', ga: 'pl' },
    { t: 'bew', q: 'Welcher Teil des Gelenks ist markiert?', a: 'Muskel', g: 'gelenk', img: 'gelenk', ga: 'der' },
    { t: 'bew', q: 'Welcher Teil des Gelenks ist markiert?', a: 'Sehnen', g: 'gelenk', img: 'gelenk', ga: 'pl' },
    { t: 'bew', q: 'Welcher Teil des Knochens ist markiert?', a: 'Knochenbälkchen', g: 'knochenteil', img: 'knochen', ga: 'pl' },
    { t: 'bew', q: 'Welcher Teil des Knochens ist markiert?', a: 'Knochengewebe', g: 'knochenteil', img: 'knochen', ga: 'das' },
    { t: 'bew', q: 'Welcher Teil des Knochens ist markiert?', a: 'Knochenmark', g: 'knochenteil', img: 'knochen', ga: 'das' },
    { t: 'bew', q: 'Welcher Teil des Knochens ist markiert?', a: 'Blutgefässe', g: 'knochenteil', img: 'knochen', ga: 'pl' },
    { t: 'bew', q: 'Welcher Teil des Knochens ist markiert?', a: 'Knochenhaut', g: 'knochenteil', img: 'knochen', ga: 'die' },
    { t: 'bew', q: 'Welcher Teil des Muskels ist markiert?', a: 'Muskel', g: 'muskelteil', img: 'muskel', ga: 'der' },
    { t: 'bew', q: 'Welcher Teil des Muskels ist markiert?', a: 'Muskelfaserbündel', g: 'muskelteil', img: 'muskel', ga: 'das' },
    { t: 'bew', q: 'Welcher Teil des Muskels ist markiert?', a: 'Muskelfaser', g: 'muskelteil', img: 'muskel', ga: 'die' },
    { t: 'gegen', q: 'Welcher Muskel ist markiert?', a: 'Kniestrecker', g: 'muskel', img: 'knie', ga: 'der' },
    { t: 'gegen', q: 'Welcher Muskel ist markiert?', a: 'Kniebeuger', g: 'muskel', img: 'knie', ga: 'der' },
    { t: 'gegen', q: 'Welcher Muskel ist markiert?', a: 'Armbeuger', g: 'muskel', img: 'arm', ga: 'der' },
    { t: 'gegen', q: 'Welcher Muskel ist markiert?', a: 'Armstrecker', g: 'muskel', img: 'arm', ga: 'der' },
    { t: 'bew', q: 'Wo ist der Knochen? Tippe auf den richtigen Punkt.', a: 'Knochen', g: 'gelenk', img: 'gelenk', loc: true },
    { t: 'bew', q: 'Wo ist der Knorpel? Tippe auf den richtigen Punkt.', a: 'Knorpel', g: 'gelenk', img: 'gelenk', loc: true },
    { t: 'bew', q: 'Wo ist der Gelenkspalt? Tippe auf den richtigen Punkt.', a: 'Gelenkspalt', g: 'gelenk', img: 'gelenk', loc: true },
    { t: 'bew', q: 'Wo ist die Gelenkflüssigkeit? Tippe auf den richtigen Punkt.', a: 'Gelenkflüssigkeit', g: 'gelenk', img: 'gelenk', loc: true },
    { t: 'bew', q: 'Wo sind die Bänder? Tippe auf den richtigen Punkt.', a: 'Bänder', g: 'gelenk', img: 'gelenk', loc: true },
    { t: 'bew', q: 'Wo ist der Muskel? Tippe auf den richtigen Punkt.', a: 'Muskel', g: 'gelenk', img: 'gelenk', loc: true },
    { t: 'bew', q: 'Wo sind die Sehnen? Tippe auf den richtigen Punkt.', a: 'Sehnen', g: 'gelenk', img: 'gelenk', loc: true },
    { t: 'bew', q: 'Wo sind die Knochenbälkchen? Tippe auf den richtigen Punkt.', a: 'Knochenbälkchen', g: 'knochenteil', img: 'knochen', loc: true },
    { t: 'bew', q: 'Wo ist das Knochengewebe? Tippe auf den richtigen Punkt.', a: 'Knochengewebe', g: 'knochenteil', img: 'knochen', loc: true },
    { t: 'bew', q: 'Wo ist das Knochenmark? Tippe auf den richtigen Punkt.', a: 'Knochenmark', g: 'knochenteil', img: 'knochen', loc: true },
    { t: 'bew', q: 'Wo sind die Blutgefässe? Tippe auf den richtigen Punkt.', a: 'Blutgefässe', g: 'knochenteil', img: 'knochen', loc: true },
    { t: 'bew', q: 'Wo ist die Knochenhaut? Tippe auf den richtigen Punkt.', a: 'Knochenhaut', g: 'knochenteil', img: 'knochen', loc: true },
    { t: 'bew', q: 'Wo ist ein Muskelfaserbündel? Tippe auf den richtigen Punkt.', a: 'Muskelfaserbündel', g: 'muskelteil', img: 'muskel', loc: true },
    { t: 'bew', q: 'Wo ist eine einzelne Muskelfaser? Tippe auf den richtigen Punkt.', a: 'Muskelfaser', g: 'muskelteil', img: 'muskel', loc: true },
    { t: 'gegen', q: 'Wo ist der Kniestrecker? Tippe auf den richtigen Punkt.', a: 'Kniestrecker', g: 'muskel', img: 'knie', loc: true },
    { t: 'gegen', q: 'Wo ist der Kniebeuger? Tippe auf den richtigen Punkt.', a: 'Kniebeuger', g: 'muskel', img: 'knie', loc: true },
    { t: 'gegen', q: 'Wo ist der Armbeuger? Tippe auf den richtigen Punkt.', a: 'Armbeuger', g: 'muskel', img: 'arm', loc: true },
    { t: 'gegen', q: 'Wo ist der Armstrecker? Tippe auf den richtigen Punkt.', a: 'Armstrecker', g: 'muskel', img: 'arm', loc: true },
    { t: 'stw', q: 'Die vier Vorgänge aufnehmen – transportieren – umwandeln – abgeben heissen zusammen …', a: 'Stoffwechsel', ga: 'der', frei: 1, g: 'vorgang' },
    { t: 'stw', q: 'Wie kommt etwas in den Körper hinein?', a: 'Stoffaufnahme', ga: 'die', frei: 1, g: 'vorgang' },
    { t: 'stw', q: 'Wie gelangt es überall im Körper hin?', a: 'Stofftransport', ga: 'der', frei: 1, g: 'vorgang' },
    { t: 'stw', q: 'Was macht der Körper in den Zellen damit?', a: 'Stoffumwandlung', ga: 'die', frei: 1, g: 'vorgang' },
    { t: 'stw', q: 'Was passiert mit den Resten?', a: 'Stoffabgabe', ga: 'die', frei: 1, g: 'vorgang' },
    { t: 'stw', q: 'Gas aus der Luft: Damit gewinnen die Zellen aus den Nährstoffen Energie.', a: 'Sauerstoff', ga: 'der', frei: 1, g: 'gas', d: ['Wasserstoff'] },
    { t: 'stw', q: 'Dieses Abfallgas atmen wir aus.', a: 'Kohlenstoffdioxid', ga: 'das', frei: 1, g: 'gas', d: ['Wasserstoff'] },
    { t: 'stw', q: 'Der grösste Bestandteil der Luft (rund 78 %).', a: 'Stickstoff', ga: 'der', frei: 1, g: 'gas', d: ['Wasserstoff'] },
    { t: 'stw', q: 'Damit weist man Kohlenstoffdioxid nach: Es wird trüb.', a: 'Kalkwasser', ga: 'das', d: ['Leitungswasser', 'Salzwasser', 'Zuckerwasser'] },
    { t: 'stw', q: 'Bausteine und Energiequelle für den Körper, die wir mit der Nahrung aufnehmen.', a: 'Nährstoffe', ga: 'pl', d: ['Ballaststoffe', 'Abfallstoffe', 'Verdauungssäfte'] },
    { t: 'stw', q: 'Hier werden die Nährstoffe aus der Nahrung ins Blut aufgenommen.', a: 'Dünndarm', ga: 'der', frei: 1, g: 'organ' },
    { t: 'stw', q: 'Unsere Kläranlagen: Sie filtern Wasser und flüssige Abfallstoffe aus dem Blut.', a: 'Nieren', ga: 'pl', g: 'organ', d: ['Lungen', 'Schweissdrüsen', 'Harnleiter'] },
    { t: 'stw', q: 'Die Entgiftungsstation: Sie macht Gifte, Drogen und Alkohol unschädlich.', a: 'Leber', ga: 'die', g: 'organ' },
    { t: 'stw', q: 'Über dieses Organ werden feste Abfallstoffe als Kot ausgeschieden.', a: 'Dickdarm', ga: 'der', frei: 1, g: 'organ' },
    { t: 'stw', q: 'Hier sammelt sich der Urin, bevor er ausgeschieden wird.', a: 'Harnblase', ga: 'die', frei: 1, g: 'organ' },
    { t: 'atm', q: 'Atmung mit dem Zwerchfell: Der Bauch wölbt sich beim Einatmen nach aussen.', a: 'Bauchatmung', ga: 'die', frei: 1, g: 'atmung', d: ['Nasenatmung', 'Mundatmung'] },
    { t: 'atm', q: 'Atmung mit der Zwischenrippen-Muskulatur: Der Brustkorb hebt sich beim Einatmen.', a: 'Brustatmung', ga: 'die', frei: 1, g: 'atmung', d: ['Nasenatmung', 'Mundatmung'] },
    { t: 'atm', q: 'Dieser Muskel trennt Brust- und Bauchraum und ist bei der Bauchatmung wichtig.', a: 'Zwerchfell', ga: 'das', frei: 1, g: 'atemmuskel', d: ['Bauchmuskel', 'Brustmuskel'] },
    { t: 'atm', q: 'Sie zieht sich bei der Brustatmung zusammen und hebt den Brustkorb.', a: 'Zwischenrippen-Muskulatur', ga: 'die', g: 'atemmuskel', d: ['Bauchmuskulatur', 'Rückenmuskulatur', 'Nackenmuskulatur'] },
    { t: 'atm', q: 'Hier strömt die Luft nach Nase oder Mund vorbei, bevor sie zum Kehlkopf kommt.', a: 'Rachenraum', ga: 'der', frei: 1, g: 'atemweg' },
    { t: 'atm', q: 'Er sorgt dafür, dass die Luft in die Luftröhre und die Nahrung in die Speiseröhre gelangt.', a: 'Kehlkopfdeckel', ga: 'der', g: 'atemweg', d: ['Kehlkopf', 'Gaumen'] },
    { t: 'atm', q: 'Durch diese Röhre strömt die Luft vom Kehlkopf Richtung Lunge.', a: 'Luftröhre', ga: 'die', frei: 1, g: 'atemweg', d: ['Speiseröhre'] },
    { t: 'atm', q: 'In diese zwei Röhrensysteme verzweigt sich die Luftröhre.', a: 'Bronchien', ga: 'pl', g: 'atemweg' },
    { t: 'atm', q: 'Winzige Bläschen am Ende der Bronchien – du hast Millionen davon.', a: 'Lungenbläschen', ga: 'pl', g: 'atemweg' },
    { t: 'atm', q: 'Hier gelangt Sauerstoff aus der Luft ins Blut – dieses Organ hat selbst keine Muskeln.', a: 'Lunge', ga: 'die', frei: 1, g: 'organ' },
    { t: 'atm', q: 'Diese feinsten Blutgefässe umgeben die Lungenbläschen.', a: 'Kapillaren', ga: 'pl', g: 'gefaess' },
    { t: 'atm', q: 'So gross ist die Oberfläche aller Lungenbläschen zusammen.', a: 'etwa 100 m²', ga: 'zahl', d: ['etwa 1 m²', 'etwa 10 m²', 'etwa 1000 m²'] },
    { t: 'atm', q: 'So viel Luft atmest du in Ruhe pro Minute ein.', a: 'etwa 8 Liter', ga: 'zahl', d: ['etwa 0,5 Liter', 'etwa 30 Liter', 'etwa 80 Liter'] },
    { t: 'atm', q: 'Viele kleine Bläschen ergeben zusammen eine riesige Fläche. Wie heisst dieses Prinzip?', a: 'Oberflächenvergrösserung', ga: 'die', frei: 1, g: 'prinzip', d: ['Schlüssel-Schloss-Prinzip', 'Gegenstromprinzip'] },
    { t: 'blut', q: 'Der flüssige Bestandteil des Blutes: mehr als die Hälfte, hauptsächlich Wasser.', a: 'Blutplasma', ga: 'das', frei: 1, g: 'blutteil' },
    { t: 'blut', q: 'Runde Scheiben, die Sauerstoff und Kohlenstoffdioxid transportieren.', a: 'Rote Blutzellen', ga: 'pl', g: 'blutteil', d: ['Fresszellen'] },
    { t: 'blut', q: 'Sie wehren Krankheitserreger ab und können dafür die Blutgefässe verlassen.', a: 'Weisse Blutzellen', ga: 'pl', g: 'blutteil' },
    { t: 'blut', q: 'Bruchstücke von Zellen, die bei einer Wunde die Gerinnung in Gang setzen.', a: 'Blutplättchen', ga: 'pl', g: 'blutteil', d: ['Eiweissfäden'] },
    { t: 'blut', q: 'Sie sorgt dafür, dass verletzte Blutgefässe rasch abgedichtet werden.', a: 'Blutgerinnung', ga: 'die', d: ['Blutbildung', 'Entzündung', 'Blutgruppe'] },
    { t: 'blut', q: 'So viel Blut hat ein erwachsener Mensch.', a: '5 bis 6 Liter', ga: 'zahl', d: ['1 bis 2 Liter', '10 bis 12 Liter', '20 bis 25 Liter'] },
    { t: 'blut', q: 'So gross ist der Anteil der flüssigen Bestandteile am Blut.', a: 'ca. 55 %', ga: 'zahl', d: ['ca. 45 %', 'ca. 25 %', 'ca. 90 %'] },
    { t: 'blut', q: 'Aus dem Netz aus Eiweissfäden entsteht bei einer Wunde später diese feste Schicht.', a: 'Kruste', ga: 'die', frei: 1, d: ['Narbe', 'Blase', 'Hornschicht'] },
    { t: 'kreis', q: 'Der Weg des Blutes vom Herzen zu den Lungenbläschen und wieder zurück.', a: 'Lungenkreislauf', ga: 'der', g: 'kreislauf', d: ['Wasserkreislauf', 'Herzschlag'] },
    { t: 'kreis', q: 'Sauerstoffreiches Blut wird zu allen Zellen im Körper gepumpt und kommt zurück.', a: 'Körperkreislauf', ga: 'der', g: 'kreislauf', d: ['Wasserkreislauf', 'Herzschlag'] },
    { t: 'kreis', q: 'Diese Blutgefässe führen das Blut vom Herzen weg – sie haben dicke, dehnbare Wände.', a: 'Arterien', ga: 'pl', g: 'gefaess' },
    { t: 'kreis', q: 'Diese Blutgefässe führen das Blut zum Herzen zurück – in ihnen ist der Druck niedrig.', a: 'Venen', ga: 'pl', g: 'gefaess' },
    { t: 'kreis', q: 'Die grösste Arterie: Sie beginnt am Herzen.', a: 'Aorta', ga: 'die', g: 'gefaess', d: ['Hohlvene'] },
    { t: 'kreis', q: 'Die grössten Venen: Sie führen das Blut aus dem Körper zurück zum Herzen.', a: 'Hohlvenen', ga: 'pl', g: 'gefaess' },
    { t: 'kreis', q: 'Sie verhindern, dass das Blut in den Venen zurückfliesst.', a: 'Venenklappen', ga: 'pl', g: 'klappe' },
    { t: 'kreis', q: 'Sie verhindern, dass das Blut im Herzen zurückfliesst.', a: 'Herzklappen', ga: 'pl', g: 'klappe' },
    { t: 'kreis', q: 'Eine Pumpe mit vier Hohlräumen.', a: 'Herz', ga: 'das', frei: 1, g: 'organ' },
    { t: 'kreis', q: 'Diese zwei Hohlräume des Herzens ziehen sich zusammen und pressen das Blut heraus.', a: 'Herzkammern', ga: 'pl', g: 'herzteil' },
    { t: 'kreis', q: 'In diese zwei Hohlräume des Herzens fliesst das Blut zuerst hinein.', a: 'Vorhöfe', ga: 'pl', g: 'herzteil' },
    { t: 'kreis', q: 'Sie pumpt sauerstoffarmes Blut zur Lunge.', a: 'Rechte Herzhälfte', ga: 'die', g: 'herzteil' },
    { t: 'kreis', q: 'Sie pumpt sauerstoffreiches Blut in den Körper.', a: 'Linke Herzhälfte', ga: 'die', g: 'herzteil' },
    { t: 'kreis', q: 'Er zeigt, wie oft das Herz pro Minute schlägt.', a: 'Puls', ga: 'der', d: ['Blutdruck', 'Atem', 'Blutzucker'] },
    { t: 'kreis', q: 'Sie führt das Blut vom Herzen zur Lunge.', a: 'Lungenarterie', ga: 'die', g: 'gefaess' },
    { t: 'kreis', q: 'Sie führt das sauerstoffreiche Blut von der Lunge zum Herzen.', a: 'Lungenvene', ga: 'die', g: 'gefaess' },
    // ---- Aus dem NT Lerntrainer: Auswahlfragen mit eigenen falschen Antworten (w) und Erklärung (x) ----
    { t: 'org', q: 'Welches Organ ist gemeint? «Atmung: Sie nimmt Sauerstoff aus der Luft auf.»', a: 'Lunge', w: ['Magen', 'Darm', 'Herz', 'Leber', 'Nieren', 'Gehirn'] },
    { t: 'org', q: 'Welches Organ ist gemeint? «Bewusstsein und Steuerung: Es steuert den ganzen Körper.»', a: 'Gehirn', w: ['Leber', 'Nieren', 'Magen', 'Herz', 'Lunge', 'Darm'] },
    { t: 'org', q: 'Welches Organ ist gemeint? «Entgiftung: Sie macht Giftstoffe unschädlich und stellt Verdauungssäfte her.»', a: 'Leber', w: ['Lunge', 'Magen', 'Herz', 'Nieren', 'Gehirn', 'Darm'] },
    { t: 'org', q: 'Was ist die Aufgabe von Darm?', a: 'Verdauung und Aufnahme: Er zerlegt die Nahrung in Nährstoffe und gibt sie ins Blut ab.', w: ['Entgiftung: Sie macht Giftstoffe unschädlich und stellt Verdauungssäfte her.', 'Bewusstsein und Steuerung: Es steuert den ganzen Körper.', 'Verdauung: Er zerkleinert und mischt die Nahrung und tötet gefährliche Bakterien.', 'Blutpumpe: Es versorgt alle Körperteile mit lebenswichtigen Stoffen.', 'Atmung: Sie nimmt Sauerstoff aus der Luft auf.', 'Ausscheidung: Sie scheiden flüssige Abfallstoffe mit dem Urin aus.'] },
    { t: 'org', q: 'Was ist die Aufgabe von Magen?', a: 'Verdauung: Er zerkleinert und mischt die Nahrung und tötet gefährliche Bakterien.', w: ['Blutpumpe: Es versorgt alle Körperteile mit lebenswichtigen Stoffen.', 'Entgiftung: Sie macht Giftstoffe unschädlich und stellt Verdauungssäfte her.', 'Ausscheidung: Sie scheiden flüssige Abfallstoffe mit dem Urin aus.', 'Verdauung und Aufnahme: Er zerlegt die Nahrung in Nährstoffe und gibt sie ins Blut ab.', 'Atmung: Sie nimmt Sauerstoff aus der Luft auf.', 'Bewusstsein und Steuerung: Es steuert den ganzen Körper.'] },
    { t: 'org', q: 'Welches Organ kann man NICHT ersetzen?', a: 'das Gehirn', w: ['das Herz', 'die Nieren', 'die Leber'] },
    { t: 'org', q: 'Was ist ein Organ?', a: 'Ein Körperteil aus verschiedenen Geweben, das eine bestimmte Aufgabe erfüllt.', w: ['Ein einzelner Knochen im Skelett.', 'Eine Flüssigkeit im Körper, zum Beispiel Blut.', 'Ein Muskel, der sich zusammenzieht.'] },
    { t: 'org', q: 'Welches Organ nimmt Sauerstoff aus der Luft auf?', a: 'die Lunge', w: ['das Herz', 'die Leber', 'der Magen'] },
    { t: 'org', q: 'Welches Organ ist die Entgiftungsstation des Körpers?', a: 'die Leber', w: ['die Nieren', 'die Lunge', 'das Gehirn'] },
    { t: 'org', q: 'Welches Organ ist gemeint? «Blutpumpe: Es versorgt alle Körperteile mit lebenswichtigen Stoffen.»', a: 'Herz', w: ['Leber', 'Gehirn', 'Lunge', 'Magen', 'Darm', 'Nieren'] },
    { t: 'org', q: 'Welches Organ ist gemeint? «Verdauung: Er zerkleinert und mischt die Nahrung und tötet gefährliche Bakterien.»', a: 'Magen', w: ['Darm', 'Leber', 'Lunge', 'Nieren', 'Herz', 'Gehirn'] },
    { t: 'org', q: 'Was ist die Aufgabe von Leber?', a: 'Entgiftung: Sie macht Giftstoffe unschädlich und stellt Verdauungssäfte her.', w: ['Blutpumpe: Es versorgt alle Körperteile mit lebenswichtigen Stoffen.', 'Verdauung und Aufnahme: Er zerlegt die Nahrung in Nährstoffe und gibt sie ins Blut ab.', 'Bewusstsein und Steuerung: Es steuert den ganzen Körper.', 'Atmung: Sie nimmt Sauerstoff aus der Luft auf.', 'Ausscheidung: Sie scheiden flüssige Abfallstoffe mit dem Urin aus.', 'Verdauung: Er zerkleinert und mischt die Nahrung und tötet gefährliche Bakterien.'] },
    { t: 'org', q: 'Welches Organ ist gemeint? «Ausscheidung: Sie scheiden flüssige Abfallstoffe mit dem Urin aus.»', a: 'Nieren', w: ['Magen', 'Darm', 'Herz', 'Gehirn', 'Leber', 'Lunge'] },
    { t: 'org', q: 'Was ist die Aufgabe von Gehirn?', a: 'Bewusstsein und Steuerung: Es steuert den ganzen Körper.', w: ['Verdauung und Aufnahme: Er zerlegt die Nahrung in Nährstoffe und gibt sie ins Blut ab.', 'Ausscheidung: Sie scheiden flüssige Abfallstoffe mit dem Urin aus.', 'Atmung: Sie nimmt Sauerstoff aus der Luft auf.', 'Entgiftung: Sie macht Giftstoffe unschädlich und stellt Verdauungssäfte her.', 'Blutpumpe: Es versorgt alle Körperteile mit lebenswichtigen Stoffen.', 'Verdauung: Er zerkleinert und mischt die Nahrung und tötet gefährliche Bakterien.'] },
    { t: 'org', q: 'Welches Organ ist gemeint? «Verdauung und Aufnahme: Er zerlegt die Nahrung in Nährstoffe und gibt sie ins Blut ab.»', a: 'Darm', w: ['Gehirn', 'Lunge', 'Nieren', 'Magen', 'Leber', 'Herz'] },
    { t: 'org', q: 'Was ist die Aufgabe von Herz?', a: 'Blutpumpe: Es versorgt alle Körperteile mit lebenswichtigen Stoffen.', w: ['Entgiftung: Sie macht Giftstoffe unschädlich und stellt Verdauungssäfte her.', 'Ausscheidung: Sie scheiden flüssige Abfallstoffe mit dem Urin aus.', 'Bewusstsein und Steuerung: Es steuert den ganzen Körper.', 'Verdauung: Er zerkleinert und mischt die Nahrung und tötet gefährliche Bakterien.', 'Atmung: Sie nimmt Sauerstoff aus der Luft auf.', 'Verdauung und Aufnahme: Er zerlegt die Nahrung in Nährstoffe und gibt sie ins Blut ab.'] },
    { t: 'org', q: 'Was ist die Aufgabe von Lunge?', a: 'Atmung: Sie nimmt Sauerstoff aus der Luft auf.', w: ['Bewusstsein und Steuerung: Es steuert den ganzen Körper.', 'Verdauung und Aufnahme: Er zerlegt die Nahrung in Nährstoffe und gibt sie ins Blut ab.', 'Verdauung: Er zerkleinert und mischt die Nahrung und tötet gefährliche Bakterien.', 'Ausscheidung: Sie scheiden flüssige Abfallstoffe mit dem Urin aus.', 'Entgiftung: Sie macht Giftstoffe unschädlich und stellt Verdauungssäfte her.', 'Blutpumpe: Es versorgt alle Körperteile mit lebenswichtigen Stoffen.'] },
    { t: 'org', q: 'Was ist die Aufgabe von Nieren?', a: 'Ausscheidung: Sie scheiden flüssige Abfallstoffe mit dem Urin aus.', w: ['Entgiftung: Sie macht Giftstoffe unschädlich und stellt Verdauungssäfte her.', 'Bewusstsein und Steuerung: Es steuert den ganzen Körper.', 'Atmung: Sie nimmt Sauerstoff aus der Luft auf.', 'Verdauung: Er zerkleinert und mischt die Nahrung und tötet gefährliche Bakterien.', 'Blutpumpe: Es versorgt alle Körperteile mit lebenswichtigen Stoffen.', 'Verdauung und Aufnahme: Er zerlegt die Nahrung in Nährstoffe und gibt sie ins Blut ab.'] },
    { t: 'haut', q: 'Welche Hautschicht ist gemeint? «Die dickste Schicht. Hier wird Fett eingelagert: Schutz vor Kälte und Stössen und Energiereserve.»', a: 'Unterhaut', w: ['Oberhaut', 'Lederhaut', 'Hornschicht'] },
    { t: 'haut', q: 'Welche Hautschicht ist gemeint? «Etwa 1 mm dick, reissfest und elastisch. Hier liegen Tastkörperchen, Wärme- und Kältekörperchen.»', a: 'Lederhaut', w: ['Oberhaut', 'Unterhaut', 'Hornschicht'] },
    { t: 'haut', q: 'Warum sind die Fingerspitzen besonders empfindlich?', a: 'Dort hat es sehr viele Tastkörperchen.', w: ['Dort ist die Hornschicht besonders dick.', 'Dort hat es keine Lederhaut.', 'Dort wird viel Fett eingelagert.'] },
    { t: 'haut', q: 'Zu welcher Hautschicht gehört das? «dickste Hautschicht»', a: 'Unterhaut', w: ['Oberhaut', 'Lederhaut'] },
    { t: 'haut', q: 'Zu welcher Hautschicht gehört das? «Tastkörperchen»', a: 'Lederhaut', w: ['Oberhaut', 'Unterhaut'] },
    { t: 'haut', q: 'Zu welcher Hautschicht gehört das? «Grenze zwischen Körper und Umwelt»', a: 'Oberhaut', w: ['Lederhaut', 'Unterhaut'] },
    { t: 'haut', q: 'Zu welcher Hautschicht gehört das? «reissfest und elastisch, etwa 1 mm dick»', a: 'Lederhaut', w: ['Oberhaut', 'Unterhaut'] },
    { t: 'haut', q: 'Zu welcher Hautschicht gehört das? «Energiereserve»', a: 'Unterhaut', w: ['Oberhaut', 'Lederhaut'] },
    { t: 'haut', q: 'Zu welcher Hautschicht gehört das? «äusserste Hautschicht»', a: 'Oberhaut', w: ['Lederhaut', 'Unterhaut'] },
    { t: 'haut', q: 'Zu welcher Hautschicht gehört das? «Hornschicht aus abgestorbenen Hautzellen»', a: 'Oberhaut', w: ['Lederhaut', 'Unterhaut'] },
    { t: 'haut', q: 'Zu welcher Hautschicht gehört das? «Schutz vor Kälte und Stössen»', a: 'Unterhaut', w: ['Oberhaut', 'Lederhaut'] },
    { t: 'haut', q: 'Stimmt das? «Die Hornschicht besteht aus lebenden Hautzellen.»', a: 'Falsch', w: ['Richtig'], x: 'Die Hornschicht besteht aus abgestorbenen, verhornten Hautzellen.' },
    { t: 'haut', q: 'Stimmt das? «Die Haut schützt den Körper vor der Umwelt und hilft, die Umwelt wahrzunehmen.»', a: 'Richtig', w: ['Falsch'] },
    { t: 'haut', q: 'Stimmt das? «Die Unterhaut speichert Fett und schützt vor Kälte.»', a: 'Richtig', w: ['Falsch'] },
    { t: 'haut', q: 'Wie schwer ist die Haut ungefähr?', a: 'etwa 10 kg', w: ['etwa 1 kg', 'etwa 100 g', 'etwa 30 kg'] },
    { t: 'haut', q: 'Welches ist unser grösstes Organ?', a: 'die Haut', w: ['die Leber', 'die Lunge', 'der Darm'] },
    { t: 'haut', q: 'Aus welchen drei Schichten besteht die Haut?', a: 'Oberhaut, Lederhaut, Unterhaut', w: ['Hornschicht, Fettschicht, Muskelschicht', 'Oberhaut, Mittelhaut, Unterhaut', 'Lederhaut, Knochenhaut, Unterhaut'] },
    { t: 'haut', q: 'In welcher Hautschicht wird Fett eingelagert?', a: 'in der Unterhaut', w: ['in der Oberhaut', 'in der Lederhaut', 'in der Hornschicht'] },
    { t: 'haut', q: 'Welche Hautschicht ist gemeint? «Die äusserste Schicht: die Grenze zwischen dir und der Umwelt. Zuäusserst liegt die Hornschicht.»', a: 'Oberhaut', w: ['Lederhaut', 'Unterhaut', 'Hornschicht'] },
    { t: 'haut', q: 'Zu welcher Hautschicht gehört das? «Fett wird eingelagert»', a: 'Unterhaut', w: ['Oberhaut', 'Lederhaut'] },
    { t: 'haut', q: 'Zu welcher Hautschicht gehört das? «Wärme- und Kältekörperchen»', a: 'Lederhaut', w: ['Oberhaut', 'Unterhaut'] },
    { t: 'haut', q: 'Stimmt das? «Schweiss besteht zu 100 % aus Wasser.»', a: 'Falsch', w: ['Richtig'], x: 'Schweiss besteht aus 99 % Wasser und 1 % Kochsalz und Abfallstoffen.' },
    { t: 'haut', q: 'Stimmt das? «In der Lederhaut befinden sich Tastkörperchen.»', a: 'Richtig', w: ['Falsch'] },
    { t: 'haut', q: 'Was passiert, wenn du oft in der Sonne bist?', a: 'In den Hautzellen wird mehr Pigment gebildet: Die Haut wird braun und schützt sich.', w: ['Die Haut wird dünner.', 'Die Unterhaut lagert mehr Fett ein.', 'Die Hornschicht bekommt Nerven.'] },
    { t: 'haut', q: 'Wie gross ist die Haut eines erwachsenen Menschen ungefähr?', a: 'etwa 2 m²', w: ['etwa 20 cm²', 'etwa 20 m²', 'etwa 0.2 m²'] },
    { t: 'haut', q: 'Wofür kann man den Fingerabdruck nutzen?', a: 'Um Menschen zu erkennen, z. B. bei der Polizei, im Pass oder beim Handy.', w: ['Um die Körpertemperatur zu messen.', 'Um den Blutdruck zu messen.', 'Um Schweiss zu bilden.'] },
    { t: 'haut', q: 'Stimmt das? «Die Haut ist das kleinste Organ des Körpers.»', a: 'Falsch', w: ['Richtig'], x: 'Die Haut ist unser grösstes Organ: etwa 2 m² gross und 10 kg schwer.' },
    { t: 'haut', q: 'Stimmt das? «Die Haut eines erwachsenen Menschen hat eine Fläche von etwa 2 m².»', a: 'Richtig', w: ['Falsch'] },
    { t: 'haut', q: 'Wie kühlt die Haut den Körper ab?', a: 'Der Schweiss verdunstet und kühlt die Hautoberfläche.', w: ['Die Haut wird dicker.', 'Die Hornschicht fällt ab.', 'Das Fett in der Unterhaut schmilzt.'] },
    { t: 'haut', q: 'Welche Aufgabe hat die Haut?', a: 'Sie reguliert die Körpertemperatur.', w: ['Sie pumpt das Blut durch den Körper.', 'Sie verdaut die Nahrung.', 'Sie bildet Blutzellen.'] },
    { t: 'haut', q: 'Stimmt das? «Die Haut besteht aus Oberhaut, Lederhaut und Unterhaut.»', a: 'Richtig', w: ['Falsch'] },
    { t: 'haut', q: 'Stimmt das? «Jeder Mensch hat einen anderen Fingerabdruck.»', a: 'Richtig', w: ['Falsch'], x: 'Das Muster der Hautleisten ist bei jedem Menschen anders und verändert sich ein Leben lang nicht.' },
    { t: 'haut', q: 'Stimmt das? «Die Hornschicht spürt Schmerzen, weil sie viele Nerven hat.»', a: 'Falsch', w: ['Richtig'], x: 'Die Hornschicht ist gefühllos, weil sie keine Nerven enthält.' },
    { t: 'bew', q: 'Was ist gemeint? «Sie ist zähflüssig, füllt den Gelenkspalt und schützt die Knochenenden.»', a: 'Gelenkflüssigkeit', w: ['Muskeln', 'Bänder', 'Knochen', 'Knochenbälkchen', 'Knorpel', 'Sehnen', 'Knochenmark', 'Gelenke', 'Muskelfasern'] },
    { t: 'bew', q: 'Was ist gemeint? «Weicher Überzug an den Knochenenden: Er schützt die Knochen vor Beschädigung.»', a: 'Knorpel', w: ['Muskeln', 'Gelenke', 'Bänder', 'Knochenmark', 'Knochenbälkchen', 'Sehnen', 'Gelenkflüssigkeit', 'Knochen', 'Muskelfasern'] },
    { t: 'bew', q: 'Was ist gemeint? «Sie ziehen sich zusammen und entspannen sich. Dadurch bewegen sie die Knochen.»', a: 'Muskeln', w: ['Gelenkflüssigkeit', 'Bänder', 'Sehnen', 'Knochenbälkchen', 'Knochenmark', 'Muskelfasern', 'Knorpel', 'Gelenke', 'Knochen'] },
    { t: 'bew', q: 'Stimmt das? «Knochen sind so hart wie Glas.»', a: 'Falsch', w: ['Richtig'], x: 'Knochen sind fest, aber nicht zu hart: Sie enthalten ein Netz aus biegsamen Proteinen mit harten Kristallen. Sonst würden sie bei einem Schlag brechen.' },
    { t: 'bew', q: 'Stimmt das? «Knochen schützen Organe wie das Gehirn, die Lunge und das Herz.»', a: 'Richtig', w: ['Falsch'] },
    { t: 'bew', q: 'Was ist die Aufgabe von: Gelenkflüssigkeit?', a: 'Sie ist zähflüssig, füllt den Gelenkspalt und schützt die Knochenenden.', w: ['Hier im Inneren des Knochens werden Blutzellen gebildet.', 'Aus Bündeln von diesen langen Fasern besteht ein Muskel.', 'Sie umgeben das Gelenk und stabilisieren es.', 'Sie verbinden die Muskeln fest mit den Knochen.', 'Sie ziehen sich zusammen und entspannen sich. Dadurch bewegen sie die Knochen.', 'Weicher Überzug an den Knochenenden: Er schützt die Knochen vor Beschädigung.', 'Sie machen den Knochen innen leicht und trotzdem stabil.', 'Sie stützen den Körper, bilden ein stabiles Gerüst und schützen wichtige Organe.', 'Sie verbinden zwei Knochen beweglich und ermöglichen das Beugen und Strecken.'] },
    { t: 'bew', q: 'Was ist die Aufgabe von: Knochenbälkchen?', a: 'Sie machen den Knochen innen leicht und trotzdem stabil.', w: ['Sie verbinden zwei Knochen beweglich und ermöglichen das Beugen und Strecken.', 'Sie verbinden die Muskeln fest mit den Knochen.', 'Sie ziehen sich zusammen und entspannen sich. Dadurch bewegen sie die Knochen.', 'Aus Bündeln von diesen langen Fasern besteht ein Muskel.', 'Sie stützen den Körper, bilden ein stabiles Gerüst und schützen wichtige Organe.', 'Sie umgeben das Gelenk und stabilisieren es.', 'Hier im Inneren des Knochens werden Blutzellen gebildet.', 'Weicher Überzug an den Knochenenden: Er schützt die Knochen vor Beschädigung.', 'Sie ist zähflüssig, füllt den Gelenkspalt und schützt die Knochenenden.'] },
    { t: 'bew', q: 'Warum besitzt ein Knochen Blutgefässe?', a: 'Sie versorgen ihn mit Sauerstoff und Nährstoffen und transportieren Abfallstoffe ab.', w: ['Damit der Knochen rot aussieht.', 'Damit der Knochen schwerer wird.', 'Damit sich der Knochen biegen kann.'] },
    { t: 'bew', q: 'Warum bestehen Knochen innen aus Knochenbälkchen und nicht aus massivem Knochen?', a: 'So ist der Knochen leicht und trotzdem stabil.', w: ['So kann der Knochen schneller wachsen.', 'So ist der Knochen weicher.', 'So passt mehr Blut hinein.'] },
    { t: 'bew', q: 'Stimmt das? «Die Sehnen verbinden die Muskeln mit den Knochen.»', a: 'Richtig', w: ['Falsch'] },
    { t: 'bew', q: 'Wie heisst die bewegliche Verbindung zwischen zwei Knochen?', a: 'Gelenk', w: ['Sehne', 'Knorpel', 'Band'] },
    { t: 'bew', q: 'Woraus besteht ein Muskel?', a: 'aus Bündeln von langen Muskelfasern', w: ['aus vielen kleinen Knochen', 'aus Knorpel und Gelenkflüssigkeit', 'aus Fettgewebe'] },
    { t: 'bew', q: 'Wie bewegt ein Muskel einen Knochen?', a: 'Er zieht sich zusammen und zieht über die Sehne den Knochen mit.', w: ['Er stösst den Knochen weg.', 'Er wird länger und drückt den Knochen.', 'Er dreht den Knochen im Gelenk.'] },
    { t: 'bew', q: 'Was verbindet die Muskeln mit den Knochen?', a: 'die Sehnen', w: ['die Bänder', 'der Knorpel', 'die Gelenkflüssigkeit'] },
    { t: 'bew', q: 'Was ist gemeint? «Sie machen den Knochen innen leicht und trotzdem stabil.»', a: 'Knochenbälkchen', w: ['Muskeln', 'Knorpel', 'Knochen', 'Gelenkflüssigkeit', 'Sehnen', 'Muskelfasern', 'Gelenke', 'Bänder', 'Knochenmark'] },
    { t: 'bew', q: 'Was ist gemeint? «Sie umgeben das Gelenk und stabilisieren es.»', a: 'Bänder', w: ['Knorpel', 'Gelenke', 'Knochenmark', 'Muskelfasern', 'Knochenbälkchen', 'Knochen', 'Muskeln', 'Sehnen', 'Gelenkflüssigkeit'] },
    { t: 'bew', q: 'Stimmt das? «Die Bänder lösen die Bewegung aus.»', a: 'Falsch', w: ['Richtig'], x: 'Die Bewegung löst der Muskel aus. Die Bänder stabilisieren das Gelenk.' },
    { t: 'bew', q: 'Was ist die Aufgabe von: Sehnen?', a: 'Sie verbinden die Muskeln fest mit den Knochen.', w: ['Sie machen den Knochen innen leicht und trotzdem stabil.', 'Aus Bündeln von diesen langen Fasern besteht ein Muskel.', 'Sie ist zähflüssig, füllt den Gelenkspalt und schützt die Knochenenden.', 'Sie verbinden zwei Knochen beweglich und ermöglichen das Beugen und Strecken.', 'Weicher Überzug an den Knochenenden: Er schützt die Knochen vor Beschädigung.', 'Sie umgeben das Gelenk und stabilisieren es.', 'Sie ziehen sich zusammen und entspannen sich. Dadurch bewegen sie die Knochen.', 'Sie stützen den Körper, bilden ein stabiles Gerüst und schützen wichtige Organe.', 'Hier im Inneren des Knochens werden Blutzellen gebildet.'] },
    { t: 'bew', q: 'Was steuert alle Bewegungen deines Körpers?', a: 'das Gehirn', w: ['die Muskeln selbst', 'das Herz', 'die Gelenke'] },
    { t: 'bew', q: 'Was ist gemeint? «Sie verbinden die Muskeln fest mit den Knochen.»', a: 'Sehnen', w: ['Muskeln', 'Gelenkflüssigkeit', 'Knorpel', 'Knochenbälkchen', 'Muskelfasern', 'Knochen', 'Knochenmark', 'Gelenke', 'Bänder'] },
    { t: 'bew', q: 'Stimmt das? «Knorpel und Gelenkflüssigkeit schützen die Knochenenden.»', a: 'Richtig', w: ['Falsch'] },
    { t: 'bew', q: 'Stimmt das? «Im Knochenmark werden Blutzellen gebildet.»', a: 'Richtig', w: ['Falsch'] },
    { t: 'bew', q: 'Was ist die Aufgabe von: Knochen?', a: 'Sie stützen den Körper, bilden ein stabiles Gerüst und schützen wichtige Organe.', w: ['Sie umgeben das Gelenk und stabilisieren es.', 'Sie ziehen sich zusammen und entspannen sich. Dadurch bewegen sie die Knochen.', 'Sie machen den Knochen innen leicht und trotzdem stabil.', 'Sie verbinden zwei Knochen beweglich und ermöglichen das Beugen und Strecken.', 'Hier im Inneren des Knochens werden Blutzellen gebildet.', 'Aus Bündeln von diesen langen Fasern besteht ein Muskel.', 'Sie verbinden die Muskeln fest mit den Knochen.', 'Weicher Überzug an den Knochenenden: Er schützt die Knochen vor Beschädigung.', 'Sie ist zähflüssig, füllt den Gelenkspalt und schützt die Knochenenden.'] },
    { t: 'bew', q: 'Was ist die Aufgabe von: Bänder?', a: 'Sie umgeben das Gelenk und stabilisieren es.', w: ['Sie ist zähflüssig, füllt den Gelenkspalt und schützt die Knochenenden.', 'Sie verbinden die Muskeln fest mit den Knochen.', 'Sie machen den Knochen innen leicht und trotzdem stabil.', 'Hier im Inneren des Knochens werden Blutzellen gebildet.', 'Weicher Überzug an den Knochenenden: Er schützt die Knochen vor Beschädigung.', 'Sie stützen den Körper, bilden ein stabiles Gerüst und schützen wichtige Organe.', 'Sie verbinden zwei Knochen beweglich und ermöglichen das Beugen und Strecken.', 'Sie ziehen sich zusammen und entspannen sich. Dadurch bewegen sie die Knochen.', 'Aus Bündeln von diesen langen Fasern besteht ein Muskel.'] },
    { t: 'bew', q: 'Welche Aufgabe haben Knochen NICHT?', a: 'Sie ziehen sich zusammen und bewegen den Körper.', w: ['Sie stützen den Körper.', 'Sie schützen Organe wie das Gehirn und das Herz.', 'Im Knochenmark werden Blutzellen gebildet.'] },
    { t: 'bew', q: 'Stimmt das? «Muskeln bestehen vor allem aus Fett.»', a: 'Falsch', w: ['Richtig'], x: 'Muskeln bestehen vor allem aus Wasser und Proteinen.' },
    { t: 'bew', q: 'Was ist gemeint? «Hier im Inneren des Knochens werden Blutzellen gebildet.»', a: 'Knochenmark', w: ['Gelenke', 'Knorpel', 'Bänder', 'Gelenkflüssigkeit', 'Muskeln', 'Knochenbälkchen', 'Muskelfasern', 'Sehnen', 'Knochen'] },
    { t: 'bew', q: 'Was ist gemeint? «Sie stützen den Körper, bilden ein stabiles Gerüst und schützen wichtige Organe.»', a: 'Knochen', w: ['Knorpel', 'Bänder', 'Gelenke', 'Muskeln', 'Knochenmark', 'Knochenbälkchen', 'Gelenkflüssigkeit', 'Sehnen', 'Muskelfasern'] },
    { t: 'bew', q: 'Was ist die Aufgabe von: Muskeln?', a: 'Sie ziehen sich zusammen und entspannen sich. Dadurch bewegen sie die Knochen.', w: ['Hier im Inneren des Knochens werden Blutzellen gebildet.', 'Sie stützen den Körper, bilden ein stabiles Gerüst und schützen wichtige Organe.', 'Sie machen den Knochen innen leicht und trotzdem stabil.', 'Sie verbinden zwei Knochen beweglich und ermöglichen das Beugen und Strecken.', 'Sie umgeben das Gelenk und stabilisieren es.', 'Aus Bündeln von diesen langen Fasern besteht ein Muskel.', 'Sie ist zähflüssig, füllt den Gelenkspalt und schützt die Knochenenden.', 'Sie verbinden die Muskeln fest mit den Knochen.', 'Weicher Überzug an den Knochenenden: Er schützt die Knochen vor Beschädigung.'] },
    { t: 'bew', q: 'Was braucht es, damit du dich bewegen kannst?', a: 'Muskeln, Knochen und Gelenke arbeiten zusammen.', w: ['Nur die Muskeln.', 'Nur die Knochen und die Bänder.', 'Nur das Herz und die Lunge.'] },
    { t: 'bew', q: 'Was ist gemeint? «Aus Bündeln von diesen langen Fasern besteht ein Muskel.»', a: 'Muskelfasern', w: ['Gelenke', 'Gelenkflüssigkeit', 'Sehnen', 'Bänder', 'Knochenmark', 'Knochen', 'Knochenbälkchen', 'Muskeln', 'Knorpel'] },
    { t: 'bew', q: 'Stimmt das? «Knochen bestehen aus lebenden Zellen.»', a: 'Richtig', w: ['Falsch'] },
    { t: 'bew', q: 'Was ist gemeint? «Sie verbinden zwei Knochen beweglich und ermöglichen das Beugen und Strecken.»', a: 'Gelenke', w: ['Sehnen', 'Gelenkflüssigkeit', 'Bänder', 'Muskelfasern', 'Knochenbälkchen', 'Knochen', 'Muskeln', 'Knochenmark', 'Knorpel'] },
    { t: 'bew', q: 'Was ist die Aufgabe von: Knochenmark?', a: 'Hier im Inneren des Knochens werden Blutzellen gebildet.', w: ['Sie machen den Knochen innen leicht und trotzdem stabil.', 'Sie verbinden zwei Knochen beweglich und ermöglichen das Beugen und Strecken.', 'Sie stützen den Körper, bilden ein stabiles Gerüst und schützen wichtige Organe.', 'Sie ist zähflüssig, füllt den Gelenkspalt und schützt die Knochenenden.', 'Sie ziehen sich zusammen und entspannen sich. Dadurch bewegen sie die Knochen.', 'Aus Bündeln von diesen langen Fasern besteht ein Muskel.', 'Sie verbinden die Muskeln fest mit den Knochen.', 'Weicher Überzug an den Knochenenden: Er schützt die Knochen vor Beschädigung.', 'Sie umgeben das Gelenk und stabilisieren es.'] },
    { t: 'bew', q: 'Was ist die Aufgabe von: Muskelfasern?', a: 'Aus Bündeln von diesen langen Fasern besteht ein Muskel.', w: ['Sie verbinden zwei Knochen beweglich und ermöglichen das Beugen und Strecken.', 'Hier im Inneren des Knochens werden Blutzellen gebildet.', 'Sie ist zähflüssig, füllt den Gelenkspalt und schützt die Knochenenden.', 'Sie machen den Knochen innen leicht und trotzdem stabil.', 'Sie stützen den Körper, bilden ein stabiles Gerüst und schützen wichtige Organe.', 'Weicher Überzug an den Knochenenden: Er schützt die Knochen vor Beschädigung.', 'Sie umgeben das Gelenk und stabilisieren es.', 'Sie verbinden die Muskeln fest mit den Knochen.', 'Sie ziehen sich zusammen und entspannen sich. Dadurch bewegen sie die Knochen.'] },
    { t: 'bew', q: 'Was ist die Aufgabe von: Knorpel?', a: 'Weicher Überzug an den Knochenenden: Er schützt die Knochen vor Beschädigung.', w: ['Hier im Inneren des Knochens werden Blutzellen gebildet.', 'Aus Bündeln von diesen langen Fasern besteht ein Muskel.', 'Sie stützen den Körper, bilden ein stabiles Gerüst und schützen wichtige Organe.', 'Sie verbinden die Muskeln fest mit den Knochen.', 'Sie verbinden zwei Knochen beweglich und ermöglichen das Beugen und Strecken.', 'Sie ziehen sich zusammen und entspannen sich. Dadurch bewegen sie die Knochen.', 'Sie machen den Knochen innen leicht und trotzdem stabil.', 'Sie umgeben das Gelenk und stabilisieren es.', 'Sie ist zähflüssig, füllt den Gelenkspalt und schützt die Knochenenden.'] },
    { t: 'bew', q: 'Was ist die Aufgabe von: Gelenke?', a: 'Sie verbinden zwei Knochen beweglich und ermöglichen das Beugen und Strecken.', w: ['Aus Bündeln von diesen langen Fasern besteht ein Muskel.', 'Sie ziehen sich zusammen und entspannen sich. Dadurch bewegen sie die Knochen.', 'Hier im Inneren des Knochens werden Blutzellen gebildet.', 'Sie stützen den Körper, bilden ein stabiles Gerüst und schützen wichtige Organe.', 'Sie ist zähflüssig, füllt den Gelenkspalt und schützt die Knochenenden.', 'Sie umgeben das Gelenk und stabilisieren es.', 'Weicher Überzug an den Knochenenden: Er schützt die Knochen vor Beschädigung.', 'Sie machen den Knochen innen leicht und trotzdem stabil.', 'Sie verbinden die Muskeln fest mit den Knochen.'] },
    { t: 'gegen', q: 'Ergänze die Lücke: «Wenn du dein Bein streckst, spannst du den ___ an.»', a: 'Kniestrecker', w: ['Kniebeuger', 'Armbeuger', 'Armstrecker'] },
    { t: 'gegen', q: 'Ergänze die Lücke: «Um einen Muskel wieder zu strecken, braucht es einen anderen Muskel als ___.»', a: 'Gegenspieler', w: ['Sehne', 'Knochen', 'Gelenk'] },
    { t: 'gegen', q: 'Ergänze die Lücke: «Für eine Bewegung arbeiten Muskeln immer ___.»', a: 'paarweise', w: ['alleine', 'zu dritt', 'abwechselnd mit dem Herz'] },
    { t: 'gegen', q: 'Ergänze die Lücke: «Muskeln können sich ___, aber nicht selbst wieder strecken.»', a: 'zusammenziehen', w: ['dehnen', 'verlängern', 'teilen'] },
    { t: 'gegen', q: 'Du streckst dein Bein im Knie. Welcher Muskel ist der Agonist (zieht sich zusammen)?', a: 'Kniestrecker', w: ['Armbeuger', 'Armstrecker', 'Kniebeuger'] },
    { t: 'gegen', q: 'Du beugst dein Knie. Welcher Muskel ist der Agonist (zieht sich zusammen)?', a: 'Kniebeuger', w: ['Armbeuger', 'Armstrecker', 'Kniestrecker'] },
    { t: 'gegen', q: 'Du beugst deinen Arm. Welcher Muskel ist der Agonist (zieht sich zusammen)?', a: 'Armbeuger', w: ['Armstrecker', 'Kniestrecker', 'Kniebeuger'] },
    { t: 'gegen', q: 'Du streckst deinen Arm. Welcher Muskel ist der Antagonist (wird gedehnt)?', a: 'Armbeuger', w: ['Armstrecker', 'Kniestrecker', 'Kniebeuger'] },
    { t: 'gegen', q: 'Du beugst dein Knie. Welcher Muskel ist der Antagonist (wird gedehnt)?', a: 'Kniestrecker', w: ['Armbeuger', 'Armstrecker', 'Kniebeuger'] },
    { t: 'gegen', q: 'Stimmt das? «Beim Strecken des Beines wird der Kniebeuger gedehnt.»', a: 'Richtig', w: ['Falsch'] },
    { t: 'gegen', q: 'Stimmt das? «Der Kniestrecker ist immer der Antagonist.»', a: 'Falsch', w: ['Richtig'], x: 'Das hängt von der Bewegung ab: Beim Strecken des Beins ist der Kniestrecker der Agonist.' },
    { t: 'gegen', q: 'Stimmt das? «Ein Muskel kann sich selbst wieder strecken.»', a: 'Falsch', w: ['Richtig'], x: 'Kein Muskel kann sich selbst strecken. Dafür braucht es den Gegenspieler.' },
    { t: 'gegen', q: 'Max behauptet: «Der Armbeuger ist immer der Agonist und der Armstrecker ist immer der Antagonist.» Hat Max recht?', a: 'Nein. Es kommt auf die Bewegung an: Beim Strecken ist der Armstrecker der Agonist.', w: ['Ja, der Armbeuger zieht sich immer zusammen.', 'Ja, weil der Armbeuger stärker ist.', 'Nein, der Armbeuger ist immer der Antagonist.'] },
    { t: 'gegen', q: 'Stimmt das? «Muskeln arbeiten paarweise nach dem Gegenspielerprinzip.»', a: 'Richtig', w: ['Falsch'] },
    { t: 'gegen', q: 'Ergänze die Lücke: «Der Muskel, der sich bei einer Bewegung zusammenzieht, heisst ___.»', a: 'Agonist', w: ['Antagonist', 'Gegenspieler', 'Sehne'] },
    { t: 'gegen', q: 'Ergänze die Lücke: «Der Muskel, der bei einer Bewegung gedehnt wird, heisst ___.»', a: 'Antagonist', w: ['Agonist', 'Beuger', 'Knorpel'] },
    { t: 'gegen', q: 'Ergänze die Lücke: «Wenn du das Knie beugst, zieht sich der ___ zusammen.»', a: 'Kniebeuger', w: ['Kniestrecker', 'Armstrecker', 'Armbeuger'] },
    { t: 'gegen', q: 'Du streckst deinen Arm. Welcher Muskel ist der Agonist (zieht sich zusammen)?', a: 'Armstrecker', w: ['Armbeuger', 'Kniestrecker', 'Kniebeuger'] },
    { t: 'gegen', q: 'Stimmt das? «Der Agonist wird bei einer Bewegung gedehnt.»', a: 'Falsch', w: ['Richtig'], x: 'Der Agonist zieht sich zusammen. Der Antagonist wird gedehnt.' },
    { t: 'gegen', q: 'Du beugst deinen Arm. Welcher Muskel ist der Antagonist (wird gedehnt)?', a: 'Armstrecker', w: ['Armbeuger', 'Kniestrecker', 'Kniebeuger'] },
    { t: 'gegen', q: 'Stimmt das? «Beim Beugen des Arms zieht sich der Armbeuger zusammen.»', a: 'Richtig', w: ['Falsch'] },
    { t: 'gegen', q: 'Du streckst dein Bein im Knie. Welcher Muskel ist der Antagonist (wird gedehnt)?', a: 'Kniebeuger', w: ['Armbeuger', 'Armstrecker', 'Kniestrecker'] },
    { t: 'stw', q: 'Welcher Vorgang des Stoffwechsels passt zur Frage? «Wie gelangt es überall im Körper hin?»', a: 'Stofftransport', w: ['Stoffaufnahme', 'Stoffumwandlung', 'Stoffabgabe'] },
    { t: 'stw', q: 'Welcher Vorgang des Stoffwechsels passt zur Frage? «Wie kommt etwas in den Körper hinein?»', a: 'Stoffaufnahme', w: ['Stofftransport', 'Stoffumwandlung', 'Stoffabgabe'] },
    { t: 'stw', q: 'Welcher Vorgang des Stoffwechsels passt zur Frage? «Was macht der Körper in den Zellen damit?»', a: 'Stoffumwandlung', w: ['Stoffaufnahme', 'Stofftransport', 'Stoffabgabe'] },
    { t: 'stw', q: 'Welcher Vorgang des Stoffwechsels passt zur Frage? «Was passiert mit den Resten?»', a: 'Stoffabgabe', w: ['Stoffaufnahme', 'Stofftransport', 'Stoffumwandlung'] },
    { t: 'stw', q: 'Zu welchem Vorgang gehört das? «In den Zellen entstehen aus Nährstoffen und Sauerstoff energiereiche Stoffe.»', a: 'Stoffumwandlung', w: ['Stoffaufnahme', 'Stofftransport', 'Stoffabgabe'] },
    { t: 'stw', q: 'Zu welchem Vorgang gehört das? «Die Zellen gewinnen Energie.»', a: 'Stoffumwandlung', w: ['Stoffaufnahme', 'Stofftransport', 'Stoffabgabe'] },
    { t: 'stw', q: 'Zu welchem Vorgang gehört das? «Urin verlässt den Körper.»', a: 'Stoffabgabe', w: ['Stoffaufnahme', 'Stofftransport', 'Stoffumwandlung'] },
    { t: 'stw', q: 'Womit kann man Kohlenstoffdioxid nachweisen?', a: 'mit Kalkwasser: Es wird trüb.', w: ['mit Kalkwasser: Es wird blau.', 'mit einem Ballon: Er wird grösser.', 'mit einem Thermometer: Es wird wärmer.'] },
    { t: 'stw', q: 'Warum enthält die Ausatmungsluft weniger Sauerstoff?', a: 'Die Zellen brauchen den Sauerstoff, um aus Nährstoffen Energie zu gewinnen.', w: ['Der Sauerstoff verwandelt sich in der Lunge in Stickstoff.', 'Die Lunge speichert den Sauerstoff für später.', 'Der Sauerstoff wird im Magen verdaut.'] },
    { t: 'stw', q: 'Zu welchem Vorgang gehört das? «Das Blut bringt Sauerstoff von der Lunge zu den Zellen.»', a: 'Stofftransport', w: ['Stoffaufnahme', 'Stoffumwandlung', 'Stoffabgabe'] },
    { t: 'stw', q: 'Zu welchem Vorgang gehört das? «Im Dünndarm gelangen die Nährstoffe ins Blut.»', a: 'Stoffaufnahme', w: ['Stofftransport', 'Stoffumwandlung', 'Stoffabgabe'] },
    { t: 'stw', q: 'Zu welchem Vorgang gehört das? «Sauerstoff gelangt in die Lunge.»', a: 'Stoffaufnahme', w: ['Stofftransport', 'Stoffumwandlung', 'Stoffabgabe'] },
    { t: 'stw', q: 'Zu welchem Vorgang gehört das? «Die Zellen bauen neue Zellteile auf.»', a: 'Stoffumwandlung', w: ['Stoffaufnahme', 'Stofftransport', 'Stoffabgabe'] },
    { t: 'stw', q: 'Zu welchem Vorgang gehört das? «Nahrung gelangt in den Magen.»', a: 'Stoffaufnahme', w: ['Stofftransport', 'Stoffumwandlung', 'Stoffabgabe'] },
    { t: 'stw', q: 'Welche Aussage über die Stoffumwandlung stimmt?', a: 'Die Stoffe werden in den Zellen auseinandergenommen und neu zusammengesetzt.', w: ['Sauerstoff verwandelt sich direkt in Kohlenstoffdioxid.', 'Nährstoffe verwandeln sich direkt in Muskelfasern.', 'In den Zellen verschwinden die Stoffe einfach.'] },
    { t: 'stw', q: 'Was ist der Unterschied zwischen Nährstoffen und Sauerstoff?', a: 'Nährstoffe kommen aus der Nahrung, Sauerstoff ist ein Gas aus der Luft.', w: ['Nährstoffe sind ein Gas, Sauerstoff kommt aus der Nahrung.', 'Es gibt keinen Unterschied.', 'Beides kommt nur aus dem Wasser.'] },
    { t: 'stw', q: 'Woraus besteht Luft hauptsächlich?', a: 'aus Stickstoff (78 %)', w: ['aus Sauerstoff (78 %)', 'aus Kohlenstoffdioxid (78 %)', 'aus Wasserdampf (78 %)'] },
    { t: 'stw', q: 'Was passiert, wenn das Gehirn länger als etwa 3 Minuten keinen Sauerstoff bekommt?', a: 'Es entstehen starke Schäden und man stirbt.', w: ['Nichts, das Gehirn braucht keinen Sauerstoff.', 'Man wird nur etwas müde.', 'Die Lunge übernimmt die Arbeit des Gehirns.'] },
    { t: 'stw', q: 'Jemand kann keinen Sauerstoff mehr aufnehmen. Welcher Vorgang funktioniert dann nicht?', a: 'Stoffaufnahme', w: ['Stoffabgabe', 'Stofftransport', 'Stoffumwandlung'] },
    { t: 'stw', q: 'Was ist in der Ausatmungsluft anders als in der Einatmungsluft?', a: 'Sie enthält weniger Sauerstoff und mehr Kohlenstoffdioxid.', w: ['Sie enthält mehr Sauerstoff und weniger Kohlenstoffdioxid.', 'Sie enthält mehr Stickstoff und keinen Sauerstoff.', 'Es gibt keinen Unterschied.'] },
    { t: 'stw', q: 'Zu welchem Vorgang gehört das? «Du trinkst ein Glas Wasser.»', a: 'Stoffaufnahme', w: ['Stofftransport', 'Stoffumwandlung', 'Stoffabgabe'] },
    { t: 'stw', q: 'Zu welchem Vorgang gehört das? «Kohlenstoffdioxid wird ausgeatmet.»', a: 'Stoffabgabe', w: ['Stoffaufnahme', 'Stofftransport', 'Stoffumwandlung'] },
    { t: 'stw', q: 'Wie viel Sauerstoff enthält die Luft, die wir einatmen?', a: '21 %', w: ['78 %', '4 %', '0.04 %'] },
    { t: 'stw', q: 'Zu welchem Vorgang gehört das? «Kot wird über den Darm ausgeschieden.»', a: 'Stoffabgabe', w: ['Stoffaufnahme', 'Stofftransport', 'Stoffumwandlung'] },
    { t: 'stw', q: 'Wofür brauchen die Zellen Energie?', a: 'Zum Bewegen, Denken, Wachsen, Reparieren und um den Körper warm zu halten.', w: ['Nur zum Schlafen.', 'Nur zum Atmen.', 'Die Zellen brauchen keine Energie.'] },
    { t: 'stw', q: 'Was entsteht als Abfall, wenn die Zellen Energie gewinnen?', a: 'Kohlenstoffdioxid und Wasser', w: ['Sauerstoff und Stickstoff', 'Nährstoffe und Vitamine', 'Blut und Urin'] },
    { t: 'stw', q: 'Zu welchem Vorgang gehört das? «Das Blut bringt Kohlenstoffdioxid zur Lunge.»', a: 'Stofftransport', w: ['Stoffaufnahme', 'Stoffumwandlung', 'Stoffabgabe'] },
    { t: 'stw', q: 'Zu welchem Vorgang gehört das? «Das Blut bringt Nährstoffe zu den Muskeln.»', a: 'Stofftransport', w: ['Stoffaufnahme', 'Stoffumwandlung', 'Stoffabgabe'] },
    { t: 'stw', q: 'Welches Organ ist gemeint? «Über sie atmest du Kohlenstoffdioxid und Wasserdampf aus.»', a: 'Lunge', w: ['Leber', 'Dickdarm', 'Harnblase', 'Nieren', 'Harnleiter'] },
    { t: 'stw', q: 'Welches Organ ist gemeint? «Über ihn werden feste Abfallstoffe als Kot ausgeschieden.»', a: 'Dickdarm', w: ['Harnleiter', 'Leber', 'Lunge', 'Harnblase', 'Nieren'] },
    { t: 'stw', q: 'Welches Organ ist gemeint? «Sie macht Gifte, Drogen und Alkohol unschädlich, baut defekte Zellen ab und stellt Gallensaft her.»', a: 'Leber', w: ['Nieren', 'Harnblase', 'Dickdarm', 'Lunge', 'Harnleiter'] },
    { t: 'stw', q: 'Was machen die Bakterien im Dickdarm?', a: 'Sie helfen bei der Verdauung und liefern wichtige Vitamine.', w: ['Sie machen uns immer krank.', 'Sie bilden den Urin.', 'Sie transportieren Sauerstoff.'] },
    { t: 'stw', q: 'Wie kann die Leber selbst stark geschädigt werden?', a: 'durch lang andauernden Alkohol- oder Drogenmissbrauch', w: ['durch viel Wassertrinken', 'durch Sport', 'durch genügend Schlaf'] },
    { t: 'stw', q: 'Was ist die Aufgabe von: Nieren?', a: 'Sie filtern Wasser und flüssige Abfallstoffe aus dem Blut und bilden daraus Urin.', w: ['Über ihn werden feste Abfallstoffe als Kot ausgeschieden.', 'Über sie atmest du Kohlenstoffdioxid und Wasserdampf aus.', 'Sie macht Gifte, Drogen und Alkohol unschädlich, baut defekte Zellen ab und stellt Gallensaft her.', 'Hier wird der Urin gesammelt, bevor er ausgeschieden wird.', 'Durch sie gelangt der Urin von den Nieren in die Harnblase.'] },
    { t: 'stw', q: 'Was ist die Aufgabe von: Harnleiter?', a: 'Durch sie gelangt der Urin von den Nieren in die Harnblase.', w: ['Über sie atmest du Kohlenstoffdioxid und Wasserdampf aus.', 'Sie filtern Wasser und flüssige Abfallstoffe aus dem Blut und bilden daraus Urin.', 'Hier wird der Urin gesammelt, bevor er ausgeschieden wird.', 'Über ihn werden feste Abfallstoffe als Kot ausgeschieden.', 'Sie macht Gifte, Drogen und Alkohol unschädlich, baut defekte Zellen ab und stellt Gallensaft her.'] },
    { t: 'stw', q: 'Was ist die Aufgabe von: Harnblase?', a: 'Hier wird der Urin gesammelt, bevor er ausgeschieden wird.', w: ['Sie macht Gifte, Drogen und Alkohol unschädlich, baut defekte Zellen ab und stellt Gallensaft her.', 'Über ihn werden feste Abfallstoffe als Kot ausgeschieden.', 'Sie filtern Wasser und flüssige Abfallstoffe aus dem Blut und bilden daraus Urin.', 'Durch sie gelangt der Urin von den Nieren in die Harnblase.', 'Über sie atmest du Kohlenstoffdioxid und Wasserdampf aus.'] },
    { t: 'stw', q: 'Wie heissen die winzigen Filteranlagen in den Nieren?', a: 'Nierenkörperchen', w: ['Lungenbläschen', 'Venenklappen', 'Blutplättchen'] },
    { t: 'stw', q: 'Was passiert, wenn du zu wenig Blutflüssigkeit hast?', a: 'Die Nieren behalten Wasser zurück und dein Gehirn meldet Durst.', w: ['Die Nieren scheiden mehr Wasser aus.', 'Der Urin wird farblos.', 'Die Lunge atmet mehr Wasserdampf aus.'] },
    { t: 'stw', q: 'Welche Stoffe gibt die Lunge ab?', a: 'Kohlenstoffdioxid und Wasserdampf', w: ['Sauerstoff und Stickstoff', 'Urin', 'Gallensaft'] },
    { t: 'stw', q: 'Welches Organ ist gemeint? «Sie filtern Wasser und flüssige Abfallstoffe aus dem Blut und bilden daraus Urin.»', a: 'Nieren', w: ['Dickdarm', 'Lunge', 'Leber', 'Harnblase', 'Harnleiter'] },
    { t: 'stw', q: 'Warum fliesst das Blut vom Darm zuerst zur Leber?', a: 'Damit es entgiftet wird, bevor es in den Blutkreislauf gelangt.', w: ['Damit es sich dort ausruhen kann.', 'Damit es dort Sauerstoff bekommt.', 'Damit es dort zu Urin wird.'] },
    { t: 'stw', q: 'Welches Organ ist gemeint? «Durch sie gelangt der Urin von den Nieren in die Harnblase.»', a: 'Harnleiter', w: ['Harnblase', 'Lunge', 'Dickdarm', 'Nieren', 'Leber'] },
    { t: 'stw', q: 'Was ist die Aufgabe von: Lunge?', a: 'Über sie atmest du Kohlenstoffdioxid und Wasserdampf aus.', w: ['Hier wird der Urin gesammelt, bevor er ausgeschieden wird.', 'Über ihn werden feste Abfallstoffe als Kot ausgeschieden.', 'Sie macht Gifte, Drogen und Alkohol unschädlich, baut defekte Zellen ab und stellt Gallensaft her.', 'Sie filtern Wasser und flüssige Abfallstoffe aus dem Blut und bilden daraus Urin.', 'Durch sie gelangt der Urin von den Nieren in die Harnblase.'] },
    { t: 'stw', q: 'Warum ist der Urin manchmal fast farblos und manchmal dunkelgelb?', a: 'Bei viel Blutflüssigkeit scheiden die Nieren mehr Wasser aus (heller Urin), bei wenig behalten sie Wasser zurück (dunkler Urin).', w: ['Das hängt nur davon ab, was man gegessen hat.', 'Dunkler Urin bedeutet immer, dass man krank ist.', 'Die Leber färbt den Urin je nach Tageszeit.'] },
    { t: 'stw', q: 'Woraus besteht Kot?', a: 'aus unverdaulichen Teilen der Nahrung, Teilen von kaputten Zellen und vielen Darmbakterien', w: ['nur aus Wasser und Salz', 'aus gefiltertem Blut', 'aus Kohlenstoffdioxid in fester Form'] },
    { t: 'stw', q: 'Was ist die Aufgabe von: Leber?', a: 'Sie macht Gifte, Drogen und Alkohol unschädlich, baut defekte Zellen ab und stellt Gallensaft her.', w: ['Durch sie gelangt der Urin von den Nieren in die Harnblase.', 'Hier wird der Urin gesammelt, bevor er ausgeschieden wird.', 'Über ihn werden feste Abfallstoffe als Kot ausgeschieden.', 'Sie filtern Wasser und flüssige Abfallstoffe aus dem Blut und bilden daraus Urin.', 'Über sie atmest du Kohlenstoffdioxid und Wasserdampf aus.'] },
    { t: 'stw', q: 'Was ist die Aufgabe von: Dickdarm?', a: 'Über ihn werden feste Abfallstoffe als Kot ausgeschieden.', w: ['Durch sie gelangt der Urin von den Nieren in die Harnblase.', 'Sie macht Gifte, Drogen und Alkohol unschädlich, baut defekte Zellen ab und stellt Gallensaft her.', 'Sie filtern Wasser und flüssige Abfallstoffe aus dem Blut und bilden daraus Urin.', 'Hier wird der Urin gesammelt, bevor er ausgeschieden wird.', 'Über sie atmest du Kohlenstoffdioxid und Wasserdampf aus.'] },
    { t: 'stw', q: 'Was haben die Nieren mit dem Blutdruck zu tun?', a: 'Sie regulieren die Menge der Blutflüssigkeit und damit auch den Blutdruck.', w: ['Gar nichts.', 'Sie pumpen das Blut wie das Herz.', 'Sie bilden die roten Blutzellen.'] },
    { t: 'stw', q: 'Welches Organ ist gemeint? «Hier wird der Urin gesammelt, bevor er ausgeschieden wird.»', a: 'Harnblase', w: ['Lunge', 'Dickdarm', 'Harnleiter', 'Nieren', 'Leber'] },
    { t: 'atm', q: 'Bauchatmung oder Brustatmung? «Das Zwerchfell drückt den Bauchraum nach unten.»', a: 'Bauchatmung', w: ['Brustatmung'] },
    { t: 'atm', q: 'Bauchatmung oder Brustatmung? «Beim Ausatmen sinkt der Brustkorb nach unten.»', a: 'Brustatmung', w: ['Bauchatmung'] },
    { t: 'atm', q: 'Bauchatmung oder Brustatmung? «Das Zwerchfell zieht sich zusammen.»', a: 'Bauchatmung', w: ['Brustatmung'] },
    { t: 'atm', q: 'Bauchatmung oder Brustatmung? «Der Brustkorb hebt sich.»', a: 'Brustatmung', w: ['Bauchatmung'] },
    { t: 'atm', q: 'Bauchatmung oder Brustatmung? «Der Bauch wölbt sich nach aussen.»', a: 'Bauchatmung', w: ['Brustatmung'] },
    { t: 'atm', q: 'Bauchatmung oder Brustatmung? «Die Rippen werden angehoben.»', a: 'Brustatmung', w: ['Bauchatmung'] },
    { t: 'atm', q: 'Was passiert bei der Bauchatmung beim Einatmen?', a: 'Das Zwerchfell zieht sich zusammen, der Brustraum wird grösser und Luft strömt in die Lunge.', w: ['Das Zwerchfell entspannt sich und drückt die Luft hinaus.', 'Die Rippen werden zusammengedrückt.', 'Der Bauch wird flach und der Brustraum kleiner.'] },
    { t: 'atm', q: 'Welche Muskeln sind bei der Brustatmung wichtig?', a: 'die Zwischenrippen-Muskulatur', w: ['das Zwerchfell', 'die Bauchmuskeln', 'die Armbeuger'] },
    { t: 'atm', q: 'Warum kann sich die Lunge nicht selbst ausdehnen?', a: 'Die Lunge besitzt keine Muskeln.', w: ['Die Lunge ist zu klein.', 'Die Lunge besteht aus Knochen.', 'Die Lunge ist immer voller Luft.'] },
    { t: 'atm', q: 'Wie gross ist die Oberfläche aller Lungenbläschen zusammen?', a: 'etwa 100 m² – ein halber Tennisplatz', w: ['etwa 1 m² – eine Tischplatte', 'etwa 10 m² – ein kleines Zimmer', 'etwa 1 km² – ein ganzes Dorf'] },
    { t: 'atm', q: 'Wie viel Luft atmest du in Ruhe pro Minute ein?', a: 'etwa 8 Liter', w: ['etwa 0.5 Liter', 'etwa 80 Liter', 'etwa 1 Liter'] },
    { t: 'atm', q: 'Was ist das Residualvolumen?', a: 'Die Luft, die nach dem vollständigen Ausatmen noch in der Lunge bleibt.', w: ['Die Luft, die man nach tiefem Einatmen ausatmen kann.', 'Die Luft bei einem normalen Atemzug.', 'Das ganze Volumen der Lunge.'] },
    { t: 'atm', q: 'Welcher Muskel ist bei der Bauchatmung besonders wichtig?', a: 'das Zwerchfell', w: ['die Zwischenrippen-Muskulatur', 'der Kniestrecker', 'der Herzmuskel'] },
    { t: 'atm', q: 'Was macht der Kehlkopfdeckel?', a: 'Er sorgt dafür, dass die Luft in die Luftröhre und die Nahrung in die Speiseröhre gelangt.', w: ['Er filtert Staub aus der Luft.', 'Er pumpt die Luft in die Lunge.', 'Er verschliesst die Lunge beim Ausatmen.'] },
    { t: 'atm', q: 'Wo gelangt der Sauerstoff ins Blut?', a: 'in den Lungenbläschen', w: ['in der Luftröhre', 'im Kehlkopf', 'im Rachenraum'] },
    { t: 'atm', q: 'Bauchatmung oder Brustatmung? «Die Zwischenrippen-Muskulatur zieht sich zusammen.»', a: 'Brustatmung', w: ['Bauchatmung'] },
    { t: 'atm', q: 'Was passiert bei der Brustatmung beim Einatmen?', a: 'Die Zwischenrippen-Muskulatur zieht sich zusammen und der Brustkorb hebt sich.', w: ['Der Brustkorb sinkt nach unten.', 'Das Zwerchfell zieht den Bauch nach oben.', 'Die Lunge zieht sich selbst zusammen.'] },
    { t: 'atm', q: 'Wie viel Luft atmest du bei einem normalen Atemzug ungefähr aus?', a: 'etwa 0.5 Liter', w: ['etwa 5 Liter', 'etwa 50 Liter', 'etwa 0.05 Liter'] },
    { t: 'atm', q: 'Bauchatmung oder Brustatmung? «Beim Ausatmen entspannt sich das Zwerchfell.»', a: 'Bauchatmung', w: ['Brustatmung'] },
    { t: 'atm', q: 'Was bedeutet Vitalkapazität?', a: 'Das Volumen, das man nach tiefem Einatmen ganz ausatmen kann.', w: ['Die Luft, die nach dem Ausatmen in der Lunge bleibt.', 'Die Luft bei einem normalen Atemzug.', 'Wie schnell man atmet.'] },
    { t: 'atm', q: 'Warum kann der Sauerstoff aus den Lungenbläschen ins Blut gelangen?', a: 'Die Wände der Lungenbläschen und der Kapillaren sind sehr dünn.', w: ['Die Lungenbläschen haben grosse Löcher.', 'Das Herz saugt den Sauerstoff an.', 'Die Bronchien pumpen den Sauerstoff ins Blut.'] },
    { t: 'atm', q: 'Welche Gase werden in der Lunge ausgetauscht?', a: 'Sauerstoff geht ins Blut, Kohlenstoffdioxid aus dem Blut in die Luft.', w: ['Kohlenstoffdioxid geht ins Blut, Sauerstoff aus dem Blut.', 'Stickstoff geht ins Blut, Sauerstoff aus dem Blut.', 'Es werden keine Gase ausgetauscht.'] },
    { t: 'blut', q: 'Welcher Bestandteil des Blutes ist gemeint? «Bruchstücke von Zellen, gefüllt mit Botenstoffen: Sie sind wichtig für die Blutgerinnung.»', a: 'Blutplättchen', w: ['Weisse Blutzellen', 'Blutplasma', 'Rote Blutzellen'] },
    { t: 'blut', q: 'Welcher Bestandteil des Blutes ist gemeint? «Sie wehren Krankheitserreger ab. Dafür können sie ihre Form verändern und sogar die Blutgefässe verlassen.»', a: 'Weisse Blutzellen', w: ['Rote Blutzellen', 'Blutplättchen', 'Blutplasma'] },
    { t: 'blut', q: 'Welcher Bestandteil des Blutes ist gemeint? «Runde Scheiben, gefüllt mit einem roten Protein: Sie transportieren Sauerstoff und Kohlenstoffdioxid.»', a: 'Rote Blutzellen', w: ['Weisse Blutzellen', 'Blutplasma', 'Blutplättchen'] },
    { t: 'blut', q: 'Stimmt das? «Blutplättchen sind für die Blutgerinnung wichtig.»', a: 'Richtig', w: ['Falsch'] },
    { t: 'blut', q: 'Stimmt das? «Weisse Blutzellen helfen bei der Abwehr von Krankheitserregern.»', a: 'Richtig', w: ['Falsch'] },
    { t: 'blut', q: 'Was ist die Aufgabe von: Rote Blutzellen?', a: 'Runde Scheiben, gefüllt mit einem roten Protein: Sie transportieren Sauerstoff und Kohlenstoffdioxid.', w: ['Der flüssige Teil des Blutes, vor allem Wasser mit Zucker, Fetten, Proteinen und Salzen: wichtig für den Stofftransport und die Körpertemperatur.', 'Sie wehren Krankheitserreger ab. Dafür können sie ihre Form verändern und sogar die Blutgefässe verlassen.', 'Bruchstücke von Zellen, gefüllt mit Botenstoffen: Sie sind wichtig für die Blutgerinnung.'] },
    { t: 'blut', q: 'Was ist die Aufgabe von: Blutplättchen?', a: 'Bruchstücke von Zellen, gefüllt mit Botenstoffen: Sie sind wichtig für die Blutgerinnung.', w: ['Sie wehren Krankheitserreger ab. Dafür können sie ihre Form verändern und sogar die Blutgefässe verlassen.', 'Der flüssige Teil des Blutes, vor allem Wasser mit Zucker, Fetten, Proteinen und Salzen: wichtig für den Stofftransport und die Körpertemperatur.', 'Runde Scheiben, gefüllt mit einem roten Protein: Sie transportieren Sauerstoff und Kohlenstoffdioxid.'] },
    { t: 'blut', q: 'Stimmt das? «Blutplasma ist der feste Bestandteil des Blutes.»', a: 'Falsch', w: ['Richtig'], x: 'Das Blutplasma ist der flüssige Bestandteil. Fest sind die Blutzellen und die Blutplättchen.' },
    { t: 'blut', q: 'Stimmt das? «Rote Blutzellen verschliessen als Erste die Wunde.»', a: 'Falsch', w: ['Richtig'], x: 'Zuerst heften sich die Blutplättchen an die verletzte Stelle.' },
    { t: 'blut', q: 'Stimmt das? «Die Blutgerinnung verhindert, dass wir bei einer Verletzung zu viel Blut verlieren.»', a: 'Richtig', w: ['Falsch'] },
    { t: 'blut', q: 'Welche Aufgabe hat das Blut NICHT?', a: 'Es bewegt die Knochen.', w: ['Es transportiert Sauerstoff und Nährstoffe.', 'Es schützt vor Krankheiten.', 'Es hilft, die Körpertemperatur gleich zu halten.'] },
    { t: 'blut', q: 'Was passiert zuerst bei einer Verletzung?', a: 'Das verletzte Blutgefäss zieht sich zusammen.', w: ['Es bildet sich eine Kruste.', 'Die roten Blutzellen verschliessen die Wunde.', 'Das Blutgefäss erweitert sich.'] },
    { t: 'blut', q: 'Wie viel Blut hat ein erwachsener Mensch ungefähr?', a: '5 bis 6 Liter', w: ['1 bis 2 Liter', '10 bis 12 Liter', 'etwa 0.5 Liter'] },
    { t: 'blut', q: 'Woraus besteht das Blutplasma hauptsächlich?', a: 'aus Wasser', w: ['aus roten Blutzellen', 'aus Fett', 'aus Sauerstoff'] },
    { t: 'blut', q: 'Wie gross ist der Anteil der flüssigen Bestandteile (Blutplasma) am Blut?', a: 'etwa 55 %', w: ['etwa 10 %', 'etwa 90 %', 'etwa 25 %'] },
    { t: 'blut', q: 'Stimmt das? «Blutplättchen setzen Botenstoffe frei, die weitere Proteine anlocken.»', a: 'Richtig', w: ['Falsch'] },
    { t: 'blut', q: 'Stimmt das? «Aus dem Netz aus Eiweissfäden entsteht später eine feste Kruste.»', a: 'Richtig', w: ['Falsch'] },
    { t: 'blut', q: 'Was ist die Aufgabe von: Weisse Blutzellen?', a: 'Sie wehren Krankheitserreger ab. Dafür können sie ihre Form verändern und sogar die Blutgefässe verlassen.', w: ['Der flüssige Teil des Blutes, vor allem Wasser mit Zucker, Fetten, Proteinen und Salzen: wichtig für den Stofftransport und die Körpertemperatur.', 'Runde Scheiben, gefüllt mit einem roten Protein: Sie transportieren Sauerstoff und Kohlenstoffdioxid.', 'Bruchstücke von Zellen, gefüllt mit Botenstoffen: Sie sind wichtig für die Blutgerinnung.'] },
    { t: 'blut', q: 'Was ist die Aufgabe von: Blutplasma?', a: 'Der flüssige Teil des Blutes, vor allem Wasser mit Zucker, Fetten, Proteinen und Salzen: wichtig für den Stofftransport und die Körpertemperatur.', w: ['Sie wehren Krankheitserreger ab. Dafür können sie ihre Form verändern und sogar die Blutgefässe verlassen.', 'Runde Scheiben, gefüllt mit einem roten Protein: Sie transportieren Sauerstoff und Kohlenstoffdioxid.', 'Bruchstücke von Zellen, gefüllt mit Botenstoffen: Sie sind wichtig für die Blutgerinnung.'] },
    { t: 'blut', q: 'Stimmt das? «Rote Blutzellen transportieren Sauerstoff.»', a: 'Richtig', w: ['Falsch'] },
    { t: 'blut', q: 'Welcher Bestandteil des Blutes ist gemeint? «Der flüssige Teil des Blutes, vor allem Wasser mit Zucker, Fetten, Proteinen und Salzen: wichtig für den Stofftransport und die Körpertemperatur.»', a: 'Blutplasma', w: ['Blutplättchen', 'Rote Blutzellen', 'Weisse Blutzellen'] },
    { t: 'blut', q: 'Stimmt das? «Ein erwachsener Mensch hat etwa 5 bis 6 Liter Blut.»', a: 'Richtig', w: ['Falsch'] },
    { t: 'blut', q: 'Was sind Blutplättchen?', a: 'Bruchstücke von Zellen mit vielen Botenstoffen', w: ['Runde Scheiben mit einem roten Protein', 'Zellen, die Krankheitserreger abwehren', 'Der flüssige Teil des Blutes'] },
    { t: 'blut', q: 'Wie gelangen weisse Blutzellen zu den Krankheitserregern?', a: 'Sie bewegen sich selbstständig und können ihre Form verändern – so verlassen sie sogar die Blutgefässe.', w: ['Sie werden vom Herzen direkt zu den Erregern gepumpt.', 'Sie lösen sich im Blutplasma auf.', 'Sie warten, bis die Erreger zu ihnen kommen.'] },
    { t: 'blut', q: 'Stimmt das? «Echtes sauerstoffarmes Blut ist blau.»', a: 'Falsch', w: ['Richtig'], x: 'Blut ist immer rötlich. Rot und Blau zeigen in Bildern nur, ob das Blut sauerstoffreich oder sauerstoffarm ist.' },
    { t: 'blut', q: 'Stimmt das? «Das verletzte Blutgefäss erweitert sich, damit mehr Blut zur Wunde fliesst.»', a: 'Falsch', w: ['Richtig'], x: 'Das verletzte Blutgefäss zieht sich zusammen. So fliesst weniger Blut aus.' },
    { t: 'kreis', q: 'Lungenkreislauf oder Körperkreislauf? «Nach einem Sprint bringt das Blut Kohlenstoffdioxid aus den Beinmuskeln zurück zum Herzen.»', a: 'Körperkreislauf', w: ['Lungenkreislauf'] },
    { t: 'kreis', q: 'Lungenkreislauf oder Körperkreislauf? «Sauerstoffarmes Blut fliesst vom Herzen zur Lunge.»', a: 'Lungenkreislauf', w: ['Körperkreislauf'] },
    { t: 'kreis', q: 'Lungenkreislauf oder Körperkreislauf? «Die roten Blutzellen versorgen die Muskeln eines Athleten mit sauerstoffreichem Blut.»', a: 'Körperkreislauf', w: ['Lungenkreislauf'] },
    { t: 'kreis', q: 'Lungenkreislauf oder Körperkreislauf? «In der Lunge nehmen die roten Blutzellen Sauerstoff auf und geben Kohlenstoffdioxid ab.»', a: 'Lungenkreislauf', w: ['Körperkreislauf'] },
    { t: 'kreis', q: 'Lungenkreislauf oder Körperkreislauf? «Nach dem Essen transportiert das Blut Nährstoffe vom Darm zu den Körperzellen.»', a: 'Körperkreislauf', w: ['Lungenkreislauf'] },
    { t: 'kreis', q: 'Lungenkreislauf oder Körperkreislauf? «Die Zellen im Gehirn erhalten Sauerstoff und Nährstoffe aus dem Blut.»', a: 'Körperkreislauf', w: ['Lungenkreislauf'] },
    { t: 'kreis', q: 'Was unterscheidet Arterien von Venen?', a: 'Arterien führen das Blut vom Herzen weg, Venen zum Herzen zurück.', w: ['Arterien führen immer sauerstoffarmes Blut.', 'Venen haben dickere Wände als Arterien.', 'In Venen ist der Druck höher.'] },
    { t: 'kreis', q: 'Was ist der Lungenkreislauf?', a: 'Der Weg des Blutes vom Herzen zur Lunge und zurück zum Herzen.', w: ['Der Weg des Blutes vom Herzen in die Beine.', 'Der Weg der Luft durch die Bronchien.', 'Der Weg der Nahrung durch den Körper.'] },
    { t: 'kreis', q: 'Arterien, Venen oder Kapillaren? «mehr als zehnmal dünner als ein Haar»', a: 'Kapillaren', w: ['Arterien', 'Venen'] },
    { t: 'kreis', q: 'Arterien, Venen oder Kapillaren? «hoher Druck»', a: 'Arterien', w: ['Venen', 'Kapillaren'] },
    { t: 'kreis', q: 'Arterien, Venen oder Kapillaren? «Klappen verhindern, dass das Blut zurückfliesst»', a: 'Venen', w: ['Arterien', 'Kapillaren'] },
    { t: 'kreis', q: 'Arterien, Venen oder Kapillaren? «führen das Blut zum Herzen zurück»', a: 'Venen', w: ['Arterien', 'Kapillaren'] },
    { t: 'kreis', q: 'Arterien, Venen oder Kapillaren? «die grösste heisst Aorta»', a: 'Arterien', w: ['Venen', 'Kapillaren'] },
    { t: 'kreis', q: 'Arterien, Venen oder Kapillaren? «die kleinsten Blutgefässe»', a: 'Kapillaren', w: ['Arterien', 'Venen'] },
    { t: 'kreis', q: 'Arterien, Venen oder Kapillaren? «führen das Blut vom Herzen weg»', a: 'Arterien', w: ['Venen', 'Kapillaren'] },
    { t: 'kreis', q: 'Arterien, Venen oder Kapillaren? «niedriger Druck»', a: 'Venen', w: ['Arterien', 'Kapillaren'] },
    { t: 'kreis', q: 'Arterien, Venen oder Kapillaren? «dicke, dehnbare Wände mit Muskeln»', a: 'Arterien', w: ['Venen', 'Kapillaren'] },
    { t: 'kreis', q: 'Stimmt das? «Der Puls zeigt, wie oft das Herz pro Minute schlägt.»', a: 'Richtig', w: ['Falsch'] },
    { t: 'kreis', q: 'Stimmt das? «Die Herzkammern ziehen sich zusammen und pressen das Blut aus dem Herzen.»', a: 'Richtig', w: ['Falsch'] },
    { t: 'kreis', q: 'Stimmt das? «Arterien führen immer sauerstoffreiches Blut.»', a: 'Falsch', w: ['Richtig'], x: 'Entscheidend ist die Richtung: Arterien führen vom Herzen weg. Die Lungenarterie führt sauerstoffarmes Blut zur Lunge.' },
    { t: 'kreis', q: 'Was passiert in der Austreibungsphase?', a: 'Die Kammern ziehen sich zusammen und pumpen das Blut in die Arterien.', w: ['Die Kammern entspannen sich und füllen sich mit Blut.', 'Die Vorhöfe pumpen das Blut in die Venen.', 'Das Herz ruht sich aus.'] },
    { t: 'kreis', q: 'Was zeigen die Farben Rot und Blau in Bildern des Blutkreislaufs?', a: 'Rot = sauerstoffreiches Blut, Blau = sauerstoffarmes Blut', w: ['Rot = Blut im Kopf, Blau = Blut in den Beinen', 'Rot = warmes Blut, Blau = kaltes Blut', 'Rot = Blut, Blau = Wasser'] },
    { t: 'kreis', q: 'Stimmt das? «Das Herz besteht aus zwei Herzkammern und zwei Vorhöfen.»', a: 'Richtig', w: ['Falsch'] },
    { t: 'kreis', q: 'Warum ist das Herz durch die Herzscheidewand getrennt?', a: 'Damit sich sauerstoffreiches und sauerstoffarmes Blut nicht vermischen.', w: ['Damit das Herz leichter ist.', 'Damit das Herz schneller schlägt.', 'Damit die Lunge Platz hat.'] },
    { t: 'kreis', q: 'Wo findet der Stoffaustausch zwischen Blut und Zellen statt?', a: 'in den Kapillaren', w: ['in der Aorta', 'in den Hohlvenen', 'im Herzen'] },
    { t: 'kreis', q: 'Wie viele Hohlräume hat das Herz?', a: 'vier: zwei Vorhöfe und zwei Kammern', w: ['zwei: einen Vorhof und eine Kammer', 'drei Kammern', 'sechs Hohlräume'] },
    { t: 'kreis', q: 'Lungenkreislauf oder Körperkreislauf? «Sauerstoffreiches Blut fliesst von der Lunge zurück zum Herzen.»', a: 'Lungenkreislauf', w: ['Körperkreislauf'] },
    { t: 'kreis', q: 'Was passiert im Körperkreislauf?', a: 'Sauerstoffreiches Blut wird zu allen Zellen gepumpt, die Zellen geben Kohlenstoffdioxid ans Blut ab.', w: ['Das Blut nimmt in der Lunge Sauerstoff auf.', 'Die Luft wird in die Lungenbläschen gepumpt.', 'Das Blut bleibt immer im Herzen.'] },
    { t: 'kreis', q: 'Arterien, Venen oder Kapillaren? «rote Blutzellen fliessen eine hinter der anderen»', a: 'Kapillaren', w: ['Arterien', 'Venen'] },
    { t: 'kreis', q: 'Arterien, Venen oder Kapillaren? «die grössten heissen Hohlvenen»', a: 'Venen', w: ['Arterien', 'Kapillaren'] },
    { t: 'kreis', q: 'Arterien, Venen oder Kapillaren? «dünnere Wände mit wenig Muskeln»', a: 'Venen', w: ['Arterien', 'Kapillaren'] },
    { t: 'kreis', q: 'Stimmt das? «Die Aorta ist die grösste Arterie des menschlichen Körpers.»', a: 'Richtig', w: ['Falsch'] },
    { t: 'kreis', q: 'Stimmt das? «Die Herzklappen verhindern, dass das Blut im Herzen zurückfliesst.»', a: 'Richtig', w: ['Falsch'] },
    { t: 'kreis', q: 'Stimmt das? «Die Blutgefässe, die Blut vom Herzen wegführen, nennt man Arterien.»', a: 'Richtig', w: ['Falsch'] },
    { t: 'kreis', q: 'Stimmt das? «Bei körperlicher Anstrengung schlägt das Herz meistens langsamer.»', a: 'Falsch', w: ['Richtig'], x: 'Bei Anstrengung schlägt das Herz meistens schneller.' },
    { t: 'kreis', q: 'Welche Klappen liegen zwischen den Vorhöfen und den Kammern?', a: 'die Segelklappen', w: ['die Taschenklappen', 'die Venenklappen', 'die Herzscheidewand'] },
    { t: 'kreis', q: 'Arterien, Venen oder Kapillaren? «Stoffaustausch zwischen Blut und Zellen»', a: 'Kapillaren', w: ['Arterien', 'Venen'] },
    { t: 'kreis', q: 'Stimmt das? «Die rechte Herzhälfte pumpt sauerstoffreiches Blut in den Körper.»', a: 'Falsch', w: ['Richtig'], x: 'Die rechte Herzhälfte pumpt sauerstoffarmes Blut zur Lunge.' },
    { t: 'kreis', q: 'Warum bewegt sich das Blut in den Venen, obwohl der Druck dort niedrig ist?', a: 'Die pulsierenden Arterien drücken die Venen zusammen, und Venenklappen verhindern, dass das Blut zurückfliesst.', w: ['Die Venen haben sehr starke Muskeln.', 'Das Blut fliesst in den Venen immer bergab.', 'Die Lunge saugt das Blut an.'] },
    { t: 'kreis', q: 'Was passiert in der Füllphase?', a: 'Die Kammern entspannen sich, Blut fliesst aus den Vorhöfen in die Kammern.', w: ['Die Kammern ziehen sich zusammen und pumpen Blut hinaus.', 'Die Taschenklappen öffnen sich und Blut fliesst in die Aorta.', 'Das Blut fliesst aus den Kammern zurück in die Vorhöfe.'] },
    { t: 'kreis', q: 'Warum ist eine verletzte Arterie gefährlicher als eine verletzte Vene?', a: 'In der Arterie fliesst das Blut mit hohem Druck – man verliert schnell viel Blut.', w: ['Arterien sind grösser als alle Venen.', 'In Venen hat es keine Blutzellen.', 'Arterien liegen direkt unter der Haut.'] },
    ],
  },
];

// Bildfragen: Markierung = Punkt am Linienende (aus IMGS[..].pts), falls nicht selbst gesetzt
window.normalizeSets = function () {
  // Karten aus älteren Speicherständen des Editors: Angaben für die Ablenker (ga, frei, g, d) aus dem Original übernehmen
  const O = {}; (window.SETS_ORIG || []).forEach(S => S.cards.forEach(c => { O[S.id + '|' + c.q + '|' + c.a] = c; }));
  window.SETS.forEach(S => S.cards.forEach(c => {
    if (c.img && !c.m && !c.loc && window.IMGS[c.img] && window.IMGS[c.img].pts) c.m = window.IMGS[c.img].pts[c.a];
    const o = O[S.id + '|' + c.q + '|' + c.a];
    if (o && !c.w && c.ga === undefined) ['ga', 'frei', 'g', 'd'].forEach(k => { if (o[k] !== undefined && c[k] === undefined) c[k] = o[k]; });
  }));
  // Wörterbuch Antwort → Form, für die Auswahlfragen (w) aus dem NT-Trainer
  const F = window.FORM = Object.assign({}, FORM_EXTRA);
  window.SETS.forEach(S => S.cards.forEach(c => { if (c.ga && !c.img && !F[c.a]) F[c.a] = c.ga; }));
  window.SETS.forEach(S => S.cards.forEach(c => { if (c.ga && !F[c.a]) F[c.a] = c.ga; }));
};
/* Form der Antwort (ga): der · die · das · pl (Mehrzahl) · zahl · tun (Tätigkeit) · name · name_f
   Damit nicht schon der Artikel bzw. Einzahl/Mehrzahl in der Frage («Er …», «Sie stützen …») die Lösung verrät,
   bekommen Begriffe nur Ablenker derselben Form. frei: Die Frage verrät die Form nicht → Ablenker nach Gruppe/Thema.
   d: eigene falsche Antworten (nur als Ablenker, die Karte bleibt ein Begriff für Memory/Domino). */
const FORM_EXTRA = { 'Objektträger': 'der', 'Deckglas': 'das', 'Muskeln': 'pl', 'Gelenke': 'pl', 'Darm': 'der', 'Harnleiter': 'pl', 'Sehne': 'die', 'Technik': 'die',
  'Albert Einstein': 'name', 'Isaac Newton': 'name', 'Marie Curie': 'name_f', 'Fieberthermometer': 'das', 'Pflaster': 'das', 'Band': 'das', 'Gegenspieler': 'der', 'Beuger': 'der',
  'Okularvergrösserung': 'die', 'Objektivvergrösserung': 'die', 'Forschungsfrage': 'die', 'Vermutung': 'die', 'Skizze': 'die', 'Beobachtungen': 'pl', 'Nierenkörperchen': 'pl' };
for (const k of ['50×', '1000×', '20×', '25×', '75×', '110×', '1500×', '165×', '30×', '19×', '200×', '4000×', '410×', '105×', '300×', '55×', '615×', '6000×', '14×',
  'etwa 0.5 Liter', 'etwa 80 Liter', 'etwa 1 Liter', '1 bis 2 Liter', '10 bis 12 Liter', 'etwa 10 kg', 'etwa 2 m²', '21 %', 'etwa 55 %']) FORM_EXTRA[k] = 'zahl';
window.normalizeSets();
// Karten für die Quizspiele: Die eigenen falschen Antworten (w) werden zu Zusatzkarten (ghost), die nur als Ablenker
// dieser einen Frage dienen (gleiche Gruppe g, Thema '§' → werden nie selbst gefragt).
window.playCards = function (S) {
  const out = S.cards.map(c => ({ ...c })), extra = [];
  out.forEach((c, i) => {
    if (Array.isArray(c.w) && c.w.length) { c.g = '§' + i; c.w.forEach(a => extra.push({ t: '§', g: c.g, q: '', a, ghost: true })); }
    else if (Array.isArray(c.d) && c.d.length) { c.dg = '§d' + i; c.d.forEach(a => extra.push({ t: '§', g: c.dg, q: '', a, ghost: true })); } // eigene Ablenker eines Begriffs
  });
  return out.concat(extra);
};
// Falsche Antworten für die Karte id (Kartennummern, höchstens n, alle mit verschiedenem Text).
// Auswahlfragen (w): nur die eigenen, zuerst die mit derselben Form wie die Lösung.
// Begriffe: zuerst eigene (d), dann gleiche Gruppe, gleiches Thema, Rest – mit ga und ohne frei nur Antworten derselben Form.
window.wrongIds = function (CARDS, id, n = 3) {
  const c = CARDS[id], all = CARDS.map((x, i) => i), F = window.FORM || {};
  const mix = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  let order;
  if (c.w) {
    const f = F[c.a], rank = i => { const x = F[CARDS[i].a]; return !f || x === f ? 0 : !x ? 1 : 2; };
    order = mix(all.filter(i => CARDS[i].ghost && CARDS[i].g === c.g)).sort((a, b) => rank(a) - rank(b));
  } else {
    const own = c.dg ? mix(all.filter(i => CARDS[i].ghost && CARDS[i].g === c.dg)) : [];
    const pool = all.filter(i => i !== id && !CARDS[i].loc && !CARDS[i].ghost && !CARDS[i].w);
    const byRel = L => [...mix(L.filter(i => c.g && CARDS[i].g === c.g)), ...mix(L.filter(i => CARDS[i].t === c.t && !(c.g && CARDS[i].g === c.g))), ...mix(L.filter(i => CARDS[i].t !== c.t))];
    const strict = c.ga && !c.frei && !c.img;
    order = strict ? [...own, ...byRel(pool.filter(i => CARDS[i].ga === c.ga)), ...byRel(pool.filter(i => CARDS[i].ga !== c.ga))] : [...own, ...byRel(pool)];
  }
  // keine Einzahl/Mehrzahl-Variante der Lösung als falsche Antwort (z. B. Keimblatt ↔ Keimblätter)
  const nrm = x => String(x).toLowerCase().replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u');
  const twin = (x, y) => { x = nrm(x); y = nrm(y); const [k, l] = x.length <= y.length ? [x, y] : [y, x]; return k.length >= 4 && l.startsWith(k) && l.length - k.length <= 2; };
  const seen = new Set([c.a]);
  return order.filter(i => !seen.has(CARDS[i].a) && (c.w || !twin(CARDS[i].a, c.a)) && seen.add(CARDS[i].a)).slice(0, n);
};
window.SETS_ORIG = JSON.parse(JSON.stringify(window.SETS)); // Originalfassung (für den Editor)

// Änderungen aus dem Fragen-Editor der Lehrperson: liegen auf dem Server (api/sets) und ersetzen die Karten hier.
// Die Spiele warten mit «SETS_READY» darauf (höchstens 2.5 Sekunden, sonst gelten die Karten aus dieser Datei).
window.SETS_EDITED = {};
window.applySetEdits = function (sets) {
  Object.entries(sets || {}).forEach(([id, e]) => {
    const S = window.SETS.find(x => x.id === id);
    if (!S || !e || !Array.isArray(e.cards)) return;
    S.cards = e.cards; window.SETS_EDITED[id] = e.savedAt || true;
  });
  window.normalizeSets();
};
window.SETS_READY = (/^https?:$/.test(location.protocol)
  ? Promise.race([
    fetch('/api/sets', { cache: 'no-store' }).then(r => r.ok ? r.json() : null).catch(() => null),
    new Promise(r => setTimeout(() => r(null), 2500)),
  ]) : Promise.resolve(null)).then(j => { if (j && j.sets) window.applySetEdits(j.sets); });

/* ---------- Auswahl der Fragensätze: Klasse → Fach (NT / Mathe) → Kapitel bzw. Lernumgebung ----------
   Neuen Fragensatz verknüpfen: beim passenden Eintrag  set: '<id aus SETS>'  ergänzen.
   math: 'kopf' = Kopfrechnen-Generator (nur Spiele, die das können: Tauziehen, Angelfieber). */
window.SET_CATALOG = {
  7: {
    nt: [{ k: 'Kapitel 1', n: 'Naturwissenschaften erkunden', set: 'nt-k1' }, { k: 'Kapitel 2', n: 'Den Körper analysieren', set: 'natech7-k2' }, { k: 'Kapitel 3' }, { k: 'Kapitel 4' }, { k: 'Kapitel 5' }],
    mathe: [['0', 'Grundoperationen', 'kopf'], ['A', 'Funktionen'], ['B', 'Grössen'], ['C', 'Brüche'], ['D', 'Zahlen'], ['E', 'Dezimalzahlen'], ['F', 'Konstruktionen'], ['G', 'Koordinaten'], ['H', 'Terme'],
      ['J', 'Terme umformen'], ['K', 'Diagramme'], ['L', 'Zufall'], ['M', 'Zweidimensional'], ['N', 'Dreidimensional'], ['O', 'Strecken, Flächen, Volumen'], ['P', 'Einführung Gleichung'], ['Q', 'Gleichungen bearbeiten'], ['R', 'Prozente']]
      .map(([k, n, m]) => ({ k: 'LU ' + k, n, math: m })),
  },
  8: { nt: [1, 2, 3, 4, 5].map(i => ({ k: 'Kapitel ' + i })), mathe: [] },
  9: { nt: [1, 2, 3, 4, 5].map(i => ({ k: 'Kapitel ' + i })), mathe: [] },
};
// opts: { current: Set-ID oder 'math', math: true wenn das Spiel Kopfrechnen kann, onPick(id) mit id = Set-ID oder 'math' }
window.fragenPicker = function (opts) {
  if (!document.getElementById('fpStyle')) { const st = document.createElement('style'); st.id = 'fpStyle'; st.textContent = `
.fp{margin-bottom:12px}.fp-cls{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;padding:5px;background:#f1f3f5;border-radius:12px;margin-bottom:10px}
.fp-cls button{border:0;border-radius:9px;padding:8px 6px;background:transparent;font:700 15px "Segoe UI",system-ui,sans-serif;color:#343a40;cursor:pointer}.fp-cls button.on{background:var(--acc,#0b7285);color:#fff}
@media (max-width:480px){.fp-cls button{font-size:13px;padding:8px 2px;white-space:nowrap}}
.fp-sub{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px}
.fp-sub button{display:flex;align-items:center;gap:10px;text-align:left;border:2px solid #dee2e6;border-radius:12px;padding:10px 12px;background:#fff;font:inherit;cursor:pointer}
.fp-sub button .ic{font-size:26px}.fp-sub button b{display:block;font-size:16px}.fp-sub button small{color:#868e96}.fp-sub button.on{border-color:var(--acc,#0b7285);background:var(--acc2,#e3f2f4)}
.fp select{width:100%;font:inherit;font-size:16px;padding:9px 10px;border:1px solid #ced4da;border-radius:10px;background:#fff}`; document.head.appendChild(st); }
  const CAT = window.SET_CATALOG, has = id => (window.SETS || []).some(s => s.id === id);
  const usable = it => (it.set && has(it.set)) || (it.math === 'kopf' && opts.math);
  // Ausgangslage aus dem aktuellen Fragensatz ableiten
  let P = (() => { try { return JSON.parse(localStorage.getItem('lernspiele-pick')) || {}; } catch (e) { return {}; } })();
  for (const kl of Object.keys(CAT)) for (const f of ['nt', 'mathe']) CAT[kl][f].forEach(it => { if ((opts.current === 'math' && it.math === 'kopf') || (it.set && it.set === opts.current)) P = { kl, f }; });
  P.kl = CAT[P.kl] ? P.kl : '7'; P.f = P.f === 'mathe' ? 'mathe' : 'nt';
  const box = document.createElement('div'); box.className = 'fp';
  const draw = () => {
    try { localStorage.setItem('lernspiele-pick', JSON.stringify(P)); } catch (e) { }
    const list = CAT[P.kl][P.f], cnt = f => CAT[P.kl][f].filter(usable).length;
    box.innerHTML = `<div class="fp-cls">${Object.keys(CAT).map(k => `<button type="button" data-kl="${k}" class="${k === P.kl ? 'on' : ''}">${+k - 6}. Oberstufe</button>`).join('')}</div>
      <div class="fp-sub">${[['nt', '🔬', 'Natur und Technik', 'NaTech ' + P.kl], ['mathe', '📐', 'Mathematik', 'Lernumgebungen']].map(([f, ic, t, s]) => `<button type="button" data-f="${f}" class="${f === P.f ? 'on' : ''}"><span class="ic">${ic}</span><span><b>${t}</b><small>${s} · ${cnt(f)} verfügbar</small></span></button>`).join('')}</div>`;
    const sel = document.createElement('select');
    if (!list.length) sel.innerHTML = '<option>Noch keine Einträge</option>', sel.disabled = true;
    else sel.innerHTML = (list.some(it => usable(it) && (it.set === opts.current || (it.math === 'kopf' && opts.current === 'math'))) ? '' : '<option value="" selected disabled>– auswählen –</option>') +
      list.map((it, i) => `<option value="${i}" ${usable(it) ? '' : 'disabled'} ${usable(it) && (it.set === opts.current || (it.math === 'kopf' && opts.current === 'math')) ? 'selected' : ''}>${it.k}${it.n ? ' – ' + it.n : ''}${usable(it) ? '' : ' (folgt)'}</option>`).join('');
    sel.onchange = () => { const it = list[+sel.value]; if (!it) return; opts.onPick(it.set && has(it.set) ? it.set : 'math'); };
    box.appendChild(sel);
    box.querySelectorAll('[data-kl]').forEach(b => b.onclick = () => { P.kl = b.dataset.kl; draw(); });
    box.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { P.f = b.dataset.f; draw(); });
  };
  draw(); return box;
};

/* ---------- Lange Antworten (ganze Sätze aus dem NT-Trainer) etwas kleiner darstellen ---------- */
(function () {
  if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') return;
  const SEL = '.opts button,.term,.ktile', st = document.createElement('style');
  st.textContent = '.opts button.long,.term.long{font-size:16px!important;line-height:1.3}.ktile.long{font-size:18px!important;line-height:1.3}';
  const mark = el => { if (el && el.querySelectorAll) el.querySelectorAll(SEL).forEach(b => b.classList.toggle('long', b.textContent.trim().length > 55)); };
  const start = () => {
    document.head.append(st); mark(document.body);
    new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1) mark(n.matches(SEL) ? n.parentNode : n); }))).observe(document.body, { childList: true, subtree: true });
  };
  document.body ? start() : document.addEventListener('DOMContentLoaded', start);
})();

/* ---------- Themenauswahl für alle Spiele: Kacheln in zwei Spalten, mit Anzahl Fragen, «Alle»/«Keine» ----------
   o = { topics: { key: 'Name' }, selected: [keys], count: key => Anzahl (Themen mit 0 werden ausgeblendet), onChange: neueAuswahl => … } */
window.topicGrid = function (o) {
  if (!document.getElementById('tgStyle')) { const st = document.createElement('style'); st.id = 'tgStyle'; st.textContent = `
.tg{margin:6px 0 10px}
.tg-head{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0 0 8px}
.tg-head b{font-size:17px}.tg-n{color:#868e96;font-size:14px;margin-right:auto}
.tg-head button{border:1px solid #ced4da;background:#fff;border-radius:999px;padding:4px 12px;font:600 13px "Segoe UI",system-ui,sans-serif;color:#495057;cursor:pointer}
.tg-head button:hover{border-color:var(--acc,#0b7285);color:var(--acc,#0b7285)}
.tg-grid{columns:2 230px;column-gap:8px}
.tg-it{position:relative;display:flex;align-items:center;gap:10px;break-inside:avoid;margin:0 0 8px;padding:8px 10px 8px 12px;border:2px solid #dee2e6;border-radius:10px;background:#fff;cursor:pointer;user-select:none;font-size:15px;line-height:1.25}
.tg-it:hover{border-color:#adb5bd}.tg-it:focus-within{outline:2px solid var(--acc,#66c2cf);outline-offset:1px}
.tg-it input{position:absolute;opacity:0;width:1px;height:1px;pointer-events:none}
.tg-box{flex:none;width:22px;height:22px;border-radius:6px;border:2px solid #adb5bd;display:grid;place-items:center;font-size:14px;font-weight:900;color:transparent;background:#fff}
.tg-it.on{border-color:var(--acc,#0b7285);background:var(--acc2,#e3f2f4)}.tg-it.on .tg-box{background:var(--acc,#0b7285);border-color:var(--acc,#0b7285);color:#fff}
.tg-name{flex:1;font-weight:600}
.tg-cnt{flex:none;font-size:12px;color:#868e96;background:#f1f3f5;border-radius:999px;padding:2px 0;width:42px;text-align:center;font-variant-numeric:tabular-nums}.tg-it.on .tg-cnt{background:#fff}`; document.head.appendChild(st); }
  const mk = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const keys = Object.keys(o.topics).filter(k => !o.count || o.count(k) > 0);
  const sel = new Set((o.selected || []).filter(k => keys.includes(k)));
  const fire = () => o.onChange && o.onChange(keys.filter(k => sel.has(k)));
  const root = mk('div', 'tg'), head = mk('div', 'tg-head'), grid = mk('div', 'tg-grid');
  const nInfo = mk('span', 'tg-n');
  const upd = () => { nInfo.textContent = sel.size + ' von ' + keys.length + ' gewählt'; grid.querySelectorAll('.tg-it').forEach(l => { const on = sel.has(l.dataset.k); l.classList.toggle('on', on); l.querySelector('input').checked = on; }); };
  const all = mk('button', '', 'Alle'), none = mk('button', '', 'Keine'); all.type = none.type = 'button';
  all.onclick = () => { keys.forEach(k => sel.add(k)); upd(); fire(); }; none.onclick = () => { sel.clear(); upd(); fire(); };
  head.append(mk('b', '', o.title || 'Themen'), nInfo, all, none);
  keys.forEach(k => {
    const l = mk('label', 'tg-it'); l.dataset.k = k;
    const cb = mk('input'); cb.type = 'checkbox';
    cb.onchange = () => { cb.checked ? sel.add(k) : sel.delete(k); upd(); fire(); };
    const n = o.count ? o.count(k) : null;
    l.append(cb, mk('span', 'tg-box', '✓'), mk('span', 'tg-name', o.topics[k]), n != null ? mk('span', 'tg-cnt', String(n)) : '');
    if (n != null) l.title = n + (n === 1 ? ' Frage' : ' Fragen');
    grid.append(l);
  });
  root.append(head, grid); upd();
  return root;
};
