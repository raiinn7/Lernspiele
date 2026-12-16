// Fragensätze für alle Lernspiele.
// Jede Karte: t = Thema, q = Frage/Erklärung, a = Antwort/Begriff.
// Optional: g = Gruppe für passende Ablenker, img = Bildfrage («Welches … ist markiert?»; Markierung = Linienende aus IMGS.pts oder m),
// loc: true = «Wo ist …?»: die SuS tippen im Bild auf den richtigen Punkt (nur Quiz Live, nicht Memory).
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
};

window.SETS = [
  {
    id: 'nt-k1',
    title: 'NaTech 7 · Kapitel 1 – Naturwissenschaften erkunden',
    fach: 'Natur und Technik',
    topics: { mik: 'Mikroskop', ver: 'Gesamtvergrösserung', exp: 'Experimentierprozess', sam: 'Samen und Keimung', erf: 'Entdeckungen und Fachbereiche' },
    cards: [
    { t: 'mik', q: 'Durch diese Linse schaust du ins Mikroskop hinein.', a: 'Okular' },
    { t: 'mik', q: 'Durch Drehen wählst du damit ein anderes Objektiv aus.', a: 'Objektivrevolver' },
    { t: 'mik', q: 'Sie sitzen am Revolver und vergrössern 4×, 10× oder 40×.', a: 'Objektive' },
    { t: 'mik', q: 'Darauf legst du den Objektträger.', a: 'Objekttisch' },
    { t: 'mik', q: 'Damit stellst du ein, wie stark das Präparat von unten durchleuchtet wird.', a: 'Blende' },
    { t: 'mik', q: 'Mit diesem grossen Rad stellst du das Bild grob scharf.', a: 'Grobtrieb' },
    { t: 'mik', q: 'Mit diesem kleinen Rad stellst du das Bild genau scharf.', a: 'Feintrieb' },
    { t: 'mik', q: 'Sie beleuchtet das Präparat von unten.', a: 'Lampe' },
    { t: 'ver', q: 'Okular 10× und Objektiv 4×: Wie gross ist die Gesamtvergrösserung?', a: '40×' },
    { t: 'ver', q: 'Okular 10× und Objektiv 10×: Wie gross ist die Gesamtvergrösserung?', a: '100×' },
    { t: 'ver', q: 'Okular 10× und Objektiv 40×: Wie gross ist die Gesamtvergrösserung?', a: '400×' },
    { t: 'ver', q: 'Okular 15× und Objektiv 4×: Wie gross ist die Gesamtvergrösserung?', a: '60×' },
    { t: 'ver', q: 'Okular 15× und Objektiv 10×: Wie gross ist die Gesamtvergrösserung?', a: '150×' },
    { t: 'ver', q: 'Okular 15× und Objektiv 40×: Wie gross ist die Gesamtvergrösserung?', a: '600×' },
    { t: 'ver', q: 'Okularvergrösserung · Objektivvergrösserung = ?', a: 'Gesamtvergrösserung' },
    { t: 'ver', q: 'Mit diesem Objektiv beginnst du beim Scharfstellen immer.', a: 'Objektiv 4×' },
    { t: 'exp', q: 'Am Anfang steht eine Forschungsfrage.', a: 'Fragen stellen' },
    { t: 'exp', q: 'Du überlegst, was beim Experiment herauskommen könnte.', a: 'Vermutungen sammeln' },
    { t: 'exp', q: 'Du legst fest, welches Material du brauchst und wie du vorgehst.', a: 'Experimente planen' },
    { t: 'exp', q: 'Du machst das Experiment und beobachtest genau.', a: 'Experimente durchführen' },
    { t: 'exp', q: 'Du ordnest deine Beobachtungen und Messungen.', a: 'Experimente auswerten' },
    { t: 'exp', q: 'Du tauschst deine Ergebnisse mit anderen aus.', a: 'Ergebnisse diskutieren' },
    { t: 'exp', q: 'Aus den Ergebnissen entstehen neue Fragen.', a: 'Über Ergebnisse nachdenken' },
    { t: 'exp', q: 'Hier schreibst du Frage, Vermutung, Beobachtung und Ergebnis auf.', a: 'Protokoll' },
    { t: 'sam', q: 'Der Samen nimmt Wasser auf und wird grösser.', a: 'Quellung' },
    { t: 'sam', q: 'Die kleine Pflanze im Samen beginnt zu wachsen.', a: 'Keimung' },
    { t: 'sam', q: 'Sie schützt den Samen von aussen.', a: 'Samenhaut' },
    { t: 'sam', q: 'Sie versorgen die junge Pflanze mit Nährstoffen.', a: 'Keimblätter' },
    { t: 'sam', q: 'Sie wächst bei der Keimung als Erstes und zeigt nach unten.', a: 'Wurzel' },
    { t: 'sam', q: 'Er wächst nach der Wurzel nach oben.', a: 'Spross' },
    { t: 'sam', q: 'Die ersten richtigen grünen Blätter der jungen Pflanze.', a: 'Laubblätter' },
    { t: 'sam', q: 'Das braucht ein Samen, damit er quellen kann.', a: 'Wasser' },
    { t: 'erf', q: 'Er entdeckte durch Zufall das Penicillin.', a: 'Alexander Fleming' },
    { t: 'erf', q: 'Das erste Antibiotikum: Es tötet Bakterien.', a: 'Penicillin' },
    { t: 'erf', q: 'Er wuchs in Flemings Schälchen und tötete die Bakterien.', a: 'Schimmelpilz' },
    { t: 'erf', q: 'Dieser Fachbereich erforscht Lebewesen.', a: 'Biologie' },
    { t: 'erf', q: 'Dieser Fachbereich erforscht Stoffe und wie sie sich verändern.', a: 'Chemie' },
    { t: 'erf', q: 'Dieser Fachbereich erforscht Kräfte, Licht, Strom und Wärme.', a: 'Physik' },
    { t: 'erf', q: 'Damit kannst du Zellen und Bakterien sehen.', a: 'Mikroskop' },
    { t: 'erf', q: 'Sie vergrössert nur wenig und hat keine eigene Lampe.', a: 'Lupe' },
    ]
  },
  {
    id: 'natech7-k2',
    title: 'NaTech 7 · Kapitel 2 – Den Körper analysieren',
    fach: 'Natur und Technik',
    topics: { org: 'Organe', haut: 'Haut', bew: 'Knochen, Muskeln, Gelenke', gegen: 'Gegenspielerprinzip', stw: 'Stoffwechsel und Stoffabgabe', atm: 'Atmung und Lunge', blut: 'Blut', kreis: 'Blutkreislauf und Herz' },
    cards: [
    { t: 'org', q: 'Ein Körperteil aus verschiedenen Geweben, das eine bestimmte Aufgabe im Körper erfüllt.', a: 'Organ' },
    { t: 'haut', q: 'Unser grösstes Organ: etwa 2 m² gross und rund 10 kg schwer.', a: 'Haut' },
    { t: 'haut', q: 'Die äusserste Hautschicht: die Grenze zwischen dir und der Umwelt.', a: 'Oberhaut', g: 'schicht' },
    { t: 'haut', q: 'In dieser Hautschicht liegen Tastkörperchen, Wärme- und Kältekörperchen.', a: 'Lederhaut', g: 'schicht' },
    { t: 'haut', q: 'Die dickste Hautschicht: Hier wird Fett eingelagert.', a: 'Unterhaut', g: 'schicht' },
    { t: 'haut', q: 'Zuäusserst in der Oberhaut: abgestorbene, verhornte Hautzellen.', a: 'Hornschicht', g: 'schicht' },
    { t: 'haut', q: 'Durch sie nehmen wir Druck und Berührungen wahr.', a: 'Tastkörperchen' },
    { t: 'haut', q: 'Die Ausgänge der Schweissdrüsen: etwa 100 auf einem Quadratzentimeter Haut.', a: 'Poren' },
    { t: 'haut', q: 'Er kühlt die Hautoberfläche, wenn er verdunstet.', a: 'Schweiss' },
    { t: 'haut', q: 'Das Muster der Hautleisten an den Fingerspitzen – bei jedem Menschen anders.', a: 'Fingerabdruck' },
    { t: 'org', q: 'In diesem Organ werden die Speisen nach dem Schlucken verdaut, bevor sie in den Darm kommen.', a: 'Magen' },
    { t: 'org', q: 'Diese Steuerzentrale lenkt auch alle Bewegungen deines Körpers.', a: 'Gehirn' },
    { t: 'org', q: 'Welches Organ ist markiert?', a: 'Gehirn', g: 'organ', img: 'organe' },
    { t: 'org', q: 'Welches Organ ist markiert?', a: 'Lunge', g: 'organ', img: 'organe' },
    { t: 'org', q: 'Welches Organ ist markiert?', a: 'Herz', g: 'organ', img: 'organe' },
    { t: 'org', q: 'Welches Organ ist markiert?', a: 'Leber', g: 'organ', img: 'organe' },
    { t: 'org', q: 'Welches Organ ist markiert?', a: 'Nieren', g: 'organ', img: 'organe' },
    { t: 'org', q: 'Welches Organ ist markiert?', a: 'Magen', g: 'organ', img: 'organe' },
    { t: 'org', q: 'Welches Organ ist markiert?', a: 'Dickdarm', g: 'organ', img: 'organe' },
    { t: 'org', q: 'Welches Organ ist markiert?', a: 'Dünndarm', g: 'organ', img: 'organe' },
    { t: 'haut', q: 'Welche Hautschicht ist markiert?', a: 'Oberhaut', g: 'schicht', img: 'haut' },
    { t: 'haut', q: 'Welche Hautschicht ist markiert?', a: 'Lederhaut', g: 'schicht', img: 'haut' },
    { t: 'haut', q: 'Welche Hautschicht ist markiert?', a: 'Unterhaut', g: 'schicht', img: 'haut' },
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
    { t: 'bew', q: 'Sie stützen den Körper und geben ihm Stabilität.', a: 'Knochen' },
    { t: 'bew', q: 'Alle Knochen zusammen bilden dieses stabile Gerüst.', a: 'Skelett' },
    { t: 'bew', q: 'Eine bewegliche Verbindung zwischen zwei Knochen.', a: 'Gelenk' },
    { t: 'bew', q: 'Weicher Überzug an den Knochenenden im Gelenk.', a: 'Knorpel' },
    { t: 'bew', q: 'Zähflüssig, füllt den Gelenkspalt und schützt die Knochenenden.', a: 'Gelenkflüssigkeit' },
    { t: 'bew', q: 'Sie umgeben das Gelenk und stabilisieren es.', a: 'Bänder' },
    { t: 'bew', q: 'Sie verbinden die Muskeln fest mit den Knochen.', a: 'Sehnen' },
    { t: 'bew', q: 'Hier im Inneren des Knochens werden Blutzellen gebildet.', a: 'Knochenmark' },
    { t: 'bew', q: 'Sie machen den Knochen innen leicht und trotzdem stabil.', a: 'Knochenbälkchen' },
    { t: 'bew', q: 'Ein Muskel besteht aus Bündeln von diesen langen Fasern.', a: 'Muskelfasern' },
    { t: 'gegen', q: 'Der Muskel, der sich bei einer Bewegung zusammenzieht.', a: 'Agonist' },
    { t: 'gegen', q: 'Der Muskel, der bei einer Bewegung gedehnt wird.', a: 'Antagonist' },
    { t: 'gegen', q: 'Muskeln arbeiten immer paarweise: Einer zieht sich zusammen, der andere wird gedehnt. Wie heisst dieses Prinzip?', a: 'Gegenspielerprinzip' },
    { t: 'gegen', q: 'Dieser Muskel zieht sich zusammen, wenn du dein Bein streckst.', a: 'Kniestrecker', g: 'muskel' },
    { t: 'gegen', q: 'Dieser Muskel zieht sich zusammen, wenn du dein Knie beugst.', a: 'Kniebeuger', g: 'muskel' },
    { t: 'gegen', q: 'Dieser Muskel zieht sich zusammen, wenn du deinen Arm beugst.', a: 'Armbeuger', g: 'muskel' },
    { t: 'gegen', q: 'Dieser Muskel zieht sich zusammen, wenn du deinen Arm streckst.', a: 'Armstrecker', g: 'muskel' },
    { t: 'bew', q: 'Welcher Teil des Gelenks ist markiert?', a: 'Knochen', g: 'gelenk', img: 'gelenk' },
    { t: 'bew', q: 'Welcher Teil des Gelenks ist markiert?', a: 'Knorpel', g: 'gelenk', img: 'gelenk' },
    { t: 'bew', q: 'Welcher Teil des Gelenks ist markiert?', a: 'Gelenkspalt', g: 'gelenk', img: 'gelenk' },
    { t: 'bew', q: 'Welcher Teil des Gelenks ist markiert?', a: 'Gelenkflüssigkeit', g: 'gelenk', img: 'gelenk' },
    { t: 'bew', q: 'Welcher Teil des Gelenks ist markiert?', a: 'Bänder', g: 'gelenk', img: 'gelenk' },
    { t: 'bew', q: 'Welcher Teil des Gelenks ist markiert?', a: 'Muskel', g: 'gelenk', img: 'gelenk' },
    { t: 'bew', q: 'Welcher Teil des Gelenks ist markiert?', a: 'Sehnen', g: 'gelenk', img: 'gelenk' },
    { t: 'bew', q: 'Welcher Teil des Knochens ist markiert?', a: 'Knochenbälkchen', g: 'knochenteil', img: 'knochen' },
    { t: 'bew', q: 'Welcher Teil des Knochens ist markiert?', a: 'Knochengewebe', g: 'knochenteil', img: 'knochen' },
    { t: 'bew', q: 'Welcher Teil des Knochens ist markiert?', a: 'Knochenmark', g: 'knochenteil', img: 'knochen' },
    { t: 'bew', q: 'Welcher Teil des Knochens ist markiert?', a: 'Blutgefässe', g: 'knochenteil', img: 'knochen' },
    { t: 'bew', q: 'Welcher Teil des Knochens ist markiert?', a: 'Knochenhaut', g: 'knochenteil', img: 'knochen' },
    { t: 'gegen', q: 'Welcher Muskel ist markiert?', a: 'Kniestrecker', g: 'muskel', img: 'knie' },
    { t: 'gegen', q: 'Welcher Muskel ist markiert?', a: 'Kniebeuger', g: 'muskel', img: 'knie' },
    { t: 'gegen', q: 'Welcher Muskel ist markiert?', a: 'Armbeuger', g: 'muskel', img: 'arm' },
    { t: 'gegen', q: 'Welcher Muskel ist markiert?', a: 'Armstrecker', g: 'muskel', img: 'arm' },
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
    { t: 'gegen', q: 'Wo ist der Kniestrecker? Tippe auf den richtigen Punkt.', a: 'Kniestrecker', g: 'muskel', img: 'knie', loc: true },
    { t: 'gegen', q: 'Wo ist der Kniebeuger? Tippe auf den richtigen Punkt.', a: 'Kniebeuger', g: 'muskel', img: 'knie', loc: true },
    { t: 'gegen', q: 'Wo ist der Armbeuger? Tippe auf den richtigen Punkt.', a: 'Armbeuger', g: 'muskel', img: 'arm', loc: true },
    { t: 'gegen', q: 'Wo ist der Armstrecker? Tippe auf den richtigen Punkt.', a: 'Armstrecker', g: 'muskel', img: 'arm', loc: true },
    { t: 'stw', q: 'Die vier Vorgänge aufnehmen – transportieren – umwandeln – abgeben heissen zusammen …', a: 'Stoffwechsel' },
    { t: 'stw', q: 'Wie kommt etwas in den Körper hinein?', a: 'Stoffaufnahme' },
    { t: 'stw', q: 'Wie gelangt es überall im Körper hin?', a: 'Stofftransport' },
    { t: 'stw', q: 'Was macht der Körper in den Zellen damit?', a: 'Stoffumwandlung' },
    { t: 'stw', q: 'Was passiert mit den Resten?', a: 'Stoffabgabe' },
    { t: 'stw', q: 'Gas aus der Luft: Damit gewinnen die Zellen aus den Nährstoffen Energie.', a: 'Sauerstoff' },
    { t: 'stw', q: 'Dieses Abfallgas atmen wir aus.', a: 'Kohlenstoffdioxid' },
    { t: 'stw', q: 'Der grösste Bestandteil der Luft (rund 78 %).', a: 'Stickstoff' },
    { t: 'stw', q: 'Damit weist man Kohlenstoffdioxid nach: Es wird trüb.', a: 'Kalkwasser' },
    { t: 'stw', q: 'Bausteine und Energiequelle für den Körper, die wir mit der Nahrung aufnehmen.', a: 'Nährstoffe' },
    { t: 'stw', q: 'Hier werden die Nährstoffe aus der Nahrung ins Blut aufgenommen.', a: 'Dünndarm' },
    { t: 'stw', q: 'Unsere Kläranlagen: Sie filtern Wasser und flüssige Abfallstoffe aus dem Blut.', a: 'Nieren' },
    { t: 'stw', q: 'Die Entgiftungsstation: Sie macht Gifte, Drogen und Alkohol unschädlich.', a: 'Leber' },
    { t: 'stw', q: 'Über dieses Organ werden feste Abfallstoffe als Kot ausgeschieden.', a: 'Dickdarm' },
    { t: 'stw', q: 'Hier sammelt sich der Urin, bevor er ausgeschieden wird.', a: 'Harnblase' },
    { t: 'atm', q: 'Atmung mit dem Zwerchfell: Der Bauch wölbt sich beim Einatmen nach aussen.', a: 'Bauchatmung' },
    { t: 'atm', q: 'Atmung mit der Zwischenrippen-Muskulatur: Der Brustkorb hebt sich beim Einatmen.', a: 'Brustatmung' },
    { t: 'atm', q: 'Dieser Muskel trennt Brust- und Bauchraum und ist bei der Bauchatmung wichtig.', a: 'Zwerchfell' },
    { t: 'atm', q: 'Sie zieht sich bei der Brustatmung zusammen und hebt den Brustkorb.', a: 'Zwischenrippen-Muskulatur' },
    { t: 'atm', q: 'Hier strömt die Luft nach Nase oder Mund vorbei, bevor sie zum Kehlkopf kommt.', a: 'Rachenraum' },
    { t: 'atm', q: 'Er sorgt dafür, dass die Luft in die Luftröhre und die Nahrung in die Speiseröhre gelangt.', a: 'Kehlkopfdeckel' },
    { t: 'atm', q: 'Durch diese Röhre strömt die Luft vom Kehlkopf Richtung Lunge.', a: 'Luftröhre' },
    { t: 'atm', q: 'In diese zwei Röhrensysteme verzweigt sich die Luftröhre.', a: 'Bronchien' },
    { t: 'atm', q: 'Winzige Bläschen am Ende der Bronchien – du hast Millionen davon.', a: 'Lungenbläschen' },
    { t: 'atm', q: 'Hier gelangt Sauerstoff aus der Luft ins Blut – dieses Organ hat selbst keine Muskeln.', a: 'Lunge' },
    { t: 'atm', q: 'Diese feinsten Blutgefässe umgeben die Lungenbläschen.', a: 'Kapillaren' },
    { t: 'atm', q: 'So gross ist die Oberfläche aller Lungenbläschen zusammen.', a: 'etwa 100 m²' },
    { t: 'atm', q: 'So viel Luft atmest du in Ruhe pro Minute ein.', a: 'etwa 8 Liter' },
    { t: 'atm', q: 'Viele kleine Bläschen ergeben zusammen eine riesige Fläche. Wie heisst dieses Prinzip?', a: 'Oberflächenvergrösserung' },
    { t: 'blut', q: 'Der flüssige Bestandteil des Blutes: mehr als die Hälfte, hauptsächlich Wasser.', a: 'Blutplasma' },
    { t: 'blut', q: 'Runde Scheiben, die Sauerstoff und Kohlenstoffdioxid transportieren.', a: 'Rote Blutzellen' },
    { t: 'blut', q: 'Sie wehren Krankheitserreger ab und können dafür die Blutgefässe verlassen.', a: 'Weisse Blutzellen' },
    { t: 'blut', q: 'Bruchstücke von Zellen, die bei einer Wunde die Gerinnung in Gang setzen.', a: 'Blutplättchen' },
    { t: 'blut', q: 'Sie sorgt dafür, dass verletzte Blutgefässe rasch abgedichtet werden.', a: 'Blutgerinnung' },
    { t: 'blut', q: 'So viel Blut hat ein erwachsener Mensch.', a: '5 bis 6 Liter' },
    { t: 'blut', q: 'So gross ist der Anteil der flüssigen Bestandteile am Blut.', a: 'ca. 55 %' },
    { t: 'blut', q: 'Aus dem Netz aus Eiweissfäden entsteht bei einer Wunde später diese feste Schicht.', a: 'Kruste' },
    { t: 'kreis', q: 'Der Weg des Blutes vom Herzen zu den Lungenbläschen und wieder zurück.', a: 'Lungenkreislauf' },
    { t: 'kreis', q: 'Sauerstoffreiches Blut wird zu allen Zellen im Körper gepumpt und kommt zurück.', a: 'Körperkreislauf' },
    { t: 'kreis', q: 'Diese Blutgefässe führen das Blut vom Herzen weg – sie haben dicke, dehnbare Wände.', a: 'Arterien' },
    { t: 'kreis', q: 'Diese Blutgefässe führen das Blut zum Herzen zurück – in ihnen ist der Druck niedrig.', a: 'Venen' },
    { t: 'kreis', q: 'Die grösste Arterie: Sie beginnt am Herzen.', a: 'Aorta' },
    { t: 'kreis', q: 'Die grössten Venen: Sie führen das Blut aus dem Körper zurück zum Herzen.', a: 'Hohlvenen' },
    { t: 'kreis', q: 'Sie verhindern, dass das Blut in den Venen zurückfliesst.', a: 'Venenklappen' },
    { t: 'kreis', q: 'Sie verhindern, dass das Blut im Herzen zurückfliesst.', a: 'Herzklappen' },
    { t: 'kreis', q: 'Eine Pumpe mit vier Hohlräumen.', a: 'Herz' },
    { t: 'kreis', q: 'Diese zwei Hohlräume des Herzens ziehen sich zusammen und pressen das Blut heraus.', a: 'Herzkammern' },
    { t: 'kreis', q: 'In diese zwei Hohlräume des Herzens fliesst das Blut zuerst hinein.', a: 'Vorhöfe' },
    { t: 'kreis', q: 'Sie pumpt sauerstoffarmes Blut zur Lunge.', a: 'Rechte Herzhälfte' },
    { t: 'kreis', q: 'Sie pumpt sauerstoffreiches Blut in den Körper.', a: 'Linke Herzhälfte' },
    { t: 'kreis', q: 'Er zeigt, wie oft das Herz pro Minute schlägt.', a: 'Puls' },
    { t: 'kreis', q: 'Sie führt das Blut vom Herzen zur Lunge.', a: 'Lungenarterie' },
    { t: 'kreis', q: 'Sie führt das sauerstoffreiche Blut von der Lunge zum Herzen.', a: 'Lungenvene' },
    ],
  },
];

// Bildfragen: Markierung = Punkt am Linienende (aus IMGS[..].pts), falls nicht selbst gesetzt
window.normalizeSets = function () {
  window.SETS.forEach(S => S.cards.forEach(c => { if (c.img && !c.m && !c.loc && window.IMGS[c.img] && window.IMGS[c.img].pts) c.m = window.IMGS[c.img].pts[c.a]; }));
};
window.normalizeSets();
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
.fp-cls button{border:0;border-radius:9px;padding:8px 6px;background:transparent;font:700 15px "Segoe UI",system-ui,sans-serif;color:#343a40;cursor:pointer}.fp-cls button.on{background:#0b7285;color:#fff}
.fp-sub{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px}
.fp-sub button{display:flex;align-items:center;gap:10px;text-align:left;border:2px solid #dee2e6;border-radius:12px;padding:10px 12px;background:#fff;font:inherit;cursor:pointer}
.fp-sub button .ic{font-size:26px}.fp-sub button b{display:block;font-size:16px}.fp-sub button small{color:#868e96}.fp-sub button.on{border-color:#0b7285;background:#e3f2f4}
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
    box.innerHTML = `<div class="fp-cls">${Object.keys(CAT).map(k => `<button type="button" data-kl="${k}" class="${k === P.kl ? 'on' : ''}">${k}. Klasse</button>`).join('')}</div>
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
