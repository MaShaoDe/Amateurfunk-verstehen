/* SPDX-FileCopyrightText: Marcel Sauder aka FerienBSD
   SPDX-License-Identifier: GPL-3.0-only */
/* Lernlabor-Übungen der FET-Seiten (Technik, Freiwillige Vertiefungen): Ausprobieren, Verstehen, Selbstkontrolle.
   Jede Übung ist ein Element <div class="fet-lab" data-lab="F01">. Es sind vereinfachte Lernmodelle mit Beispielwerten.
   Es wird nichts gespeichert oder gesendet. */
(function () {
  "use strict";
  var LABS = {
 "F01": {
  "titel": "Wo liegen die 5 Volt?",
  "ziel": "Die Messrichtung sicher bestimmen",
  "aufgabe": "Halte gedanklich eine Batterie in der Hand. Dein Messgerät braucht zwei Kontakte. Was zeigt es, wenn du beide Spitzen an denselben Pol hältst?",
  "verstehen": "Spannung beschreibt einen Unterschied. Ein Voltmeter zieht den Wert an der schwarzen Spitze vom Wert an der roten ab. Wir geben dem Minuspol hier den Wert 0 V. Die Einheit Volt kürzen wir mit V ab.",
  "wahl": "Messspitzen",
  "optionen": [
   "Rot an Plus, Schwarz an Minus",
   "Beide an Plus",
   "Rot an Minus, Schwarz an Plus"
  ],
  "ergebnis": [
   "5 V",
   "0 V",
   "−5 V"
  ],
  "warum": [
   "5 − 0 ergibt 5. Das ist die Spannung der Quelle.",
   "Die beiden Punkte haben denselben Wert. Die Batterie kann trotzdem voll sein.",
   "Das Minus zeigt die vertauschte Messrichtung."
  ],
  "frage": "Wie erkennst du eine verpolte Messung an einer bekannten Gleichspannungsquelle?",
  "antworten": [
   "An der Zahl 0",
   "Am unerwarteten Minuszeichen",
   "An einer grösseren Zahl"
  ],
  "richtig": 1,
  "rueck": "Bei vertauschten Spitzen wechselt das Vorzeichen. Der Betrag bleibt gleich.",
  "vertiefung": "Lege für jede spätere Messung zuerst den Bezugspunkt fest. An einer Funkstation ist das häufig die gemeinsame Masse. Sie muss nicht mit der Erde verbunden sein."
 },
 "F02": {
  "titel": "Wer schaltet die Anzeige?",
  "ziel": "Den Steueranschluss vom Laststromweg unterscheiden",
  "aufgabe": "Eine rote Leuchtdiode, kurz LED, soll anzeigen, dass eine Empfangsstation bereit ist. Welche Leitung gibt den Befehl, welche liefert die Energie?",
  "verstehen": "Ein Feldeffekttransistor, kurz FET, kann wie ein Schalter wirken. Beim hier betrachteten n-Kanal-MOSFET steuert das Gate den Stromweg zwischen Drain und Source. Source liegt in diesem Beispiel am Minuspol. Ein Widerstand begrenzt den LED-Strom.",
  "wahl": "Was möchtest du verfolgen?",
  "optionen": [
   "Steuerung",
   "Laststrom bei EIN",
   "Laststrom bei AUS"
  ],
  "ergebnis": [
   "Gate",
   "Drain → Source",
   "Fast 0 mA"
  ],
  "warum": [
   "Die Spannung am Gate gegenüber Source verändert die Leitfähigkeit des Kanals.",
   "Vom Pluspol fliesst der technische Strom durch Widerstand, LED, Drain und Source zum Minuspol.",
   "Der Kanal sperrt. Die Anzeige bleibt dunkel. Kleine Restströme vernachlässigen wir."
  ],
  "frage": "Wo fliesst der LED-Strom durch den eingeschalteten FET?",
  "antworten": [
   "Durch das Gate",
   "Zwischen Drain und Source",
   "Vom Gate zur LED"
  ],
  "richtig": 1,
  "rueck": "Das Gate beeinflusst den Kanal über ein elektrisches Feld. Beim Umschalten wird das Gate kurz geladen oder entladen.",
  "vertiefung": "Das Gate eines MOSFET ist isoliert. Es verhält sich ähnlich wie ein kleiner Kondensator, der elektrische Ladung speichern kann."
 },
 "F04": {
  "titel": "Sind alle FET bei null Volt aus?",
  "ziel": "Zwei FET-Typen bei 0 V unterscheiden",
  "aufgabe": "Du tauschst einen Transistor aus und plötzlich fliesst schon ohne Steuerspannung Strom. Kann das normal sein?",
  "verstehen": "Wir verbinden Gate und Source miteinander. Damit ist die Steuerspannung genau null. Drain liegt über einen Widerstand an einer positiven Spannung. Beide Beispiele haben einen n-Kanal. Der eine bildet erst bei positiver Steuerspannung einen gut leitenden Kanal. Der andere hat bereits einen Kanal.",
  "wahl": "Bauteil bei 0 V zwischen Gate und Source",
  "optionen": [
   "Selbstsperrender MOSFET",
   "n-Kanal-JFET"
  ],
  "ergebnis": [
   "Sperrt",
   "Leitet"
  ],
  "warum": [
   "Beim Anreicherungstyp fehlt bei 0 V der leitfähige Kanal. Er eignet sich als Schalter mit definiertem Ruhezustand.",
   "Beim Sperrschicht-FET, kurz JFET, ist der Kanal schon vorhanden. Eine gegenüber Source negative Gatespannung verengt ihn."
  ],
  "frage": "Welches Beispiel lässt schon bei 0 V Steuerspannung Strom fliessen?",
  "antworten": [
   "Der JFET",
   "Beide sperren",
   "Jeder MOSFET"
  ],
  "richtig": 0,
  "rueck": "Entscheidend ist der Bauteiltyp. Ein offenes Gate wäre kein verlässlicher Versuch für 0 V.",
  "vertiefung": "Auch MOSFET gibt es als selbstleitende Typen. Lies deshalb die Typbezeichnung und achte im Datenblatt auf die Betriebsart."
 },
 "F05": {
  "titel": "Eine Kennlinie lesen",
  "ziel": "Einen Drainstrom ablesen",
  "aufgabe": "Wie viel Strom fliesst, wenn du die Steuerspannung erhöhst? Verändere sie schrittweise und lies den Strom an der linken Achse ab.",
  "verstehen": "Eine Kennlinie zeigt, wie zwei Grössen zusammenhängen. Waagrecht steht die Gate-Source-Spannung, senkrecht der Drainstrom. Ein Milliampere, kurz mA, ist ein Tausendstel Ampere. Im Beispiel bleiben die Temperatur und die Drain-Source-Spannung konstant.",
  "wahl": "Steuerspannung",
  "optionen": [
   "0 V",
   "1 V",
   "2 V",
   "3 V",
   "4 V"
  ],
  "ergebnis": [
   "0 mA",
   "0 mA",
   "1 mA",
   "4 mA",
   "9 mA"
  ],
  "warum": [
   "Im Modell sperrt der Kanal.",
   "Die Kurve liegt noch auf der Nulllinie.",
   "Hier ist der erste gut erkennbare Strom eingezeichnet.",
   "Lies vom markierten Punkt nach links. Du kommst bei 4 mA an.",
   "Der letzte Schritt bringt 5 mA zusätzlich. Die Kurve wird steiler."
  ],
  "frage": "Wie stark wächst der Modellstrom von 2 V auf 3 V?",
  "antworten": [
   "1 mA",
   "4 mA",
   "3 mA"
  ],
  "richtig": 2,
  "rueck": "Der Endwert ist 4 mA. Ziehe den Anfangswert 1 mA ab.",
  "vertiefung": "Die Kurve ist ein frei gewähltes Lehrbeispiel. Bei einem echten Bauteil können zwei Exemplare bei derselben Spannung unterschiedliche Ströme führen."
 },
 "F06": {
  "titel": "Passt der FET zu 3,3 Volt?",
  "ziel": "Eine Datenblattangabe beurteilen",
  "aufgabe": "Ein Mikrocontroller soll die Stationsanzeige schalten. Welche Angabe gibt dir Vertrauen, dass der Schalter bei 3,3 V am Gate ausreichend leitet?",
  "verstehen": "Der Einschaltwiderstand beschreibt, wie stark der leitende Kanal den Strom noch behindert. Die Einheit heisst Ohm, Zeichen Ω. Ein kleiner Widerstand bedeutet bei gleichem Strom weniger Spannungsverlust. Vergleiche die Bedingungen zweier erfundener Datenblätter bei 100 mA und 25 °C.",
  "wahl": "Datenblattstelle",
  "optionen": [
   "A · Schwelle",
   "A · Widerstand",
   "B · Widerstand"
  ],
  "ergebnis": [
   "1,2 V",
   "0,1 Ω bei 10 V",
   "0,2 Ω bei 3,3 V"
  ],
  "warum": [
   "Bei diesem Prüfpunkt fliesst erst ein kleiner Strom von 0,25 mA. Das sagt wenig über 100 mA aus.",
   "Der garantierte Maximalwert gehört zu 10 V Ansteuerung. Für 3,3 V fehlt die Zusage.",
   "Für genau unsere Ansteuerung liegt ein maximaler Wert vor. Bei 0,1 A fallen höchstens 0,02 V am Kanal ab."
  ],
  "frage": "Welcher Auszug belegt einen niedrigen Widerstand bei 3,3 V?",
  "antworten": [
   "A wegen der Schwelle",
   "B wegen der Prüfbedingung",
   "A wegen 0,1 Ω"
  ],
  "richtig": 1,
  "rueck": "Ein Zahlenwert gilt zusammen mit seinen Prüfbedingungen. Vergleiche immer auch Strom und Temperatur.",
  "vertiefung": "In Datenblättern findest du die Schwelle als VGS(th) und den Einschaltwiderstand als RDS(on). Der reale Versuch P01 verwendet eine separate 5-V-Steuerung."
 },
 "F07": {
  "titel": "Warum braucht das Gate einen Widerstand?",
  "ziel": "Die Aufgabe des Pull-down-Widerstands erkennen",
  "aufgabe": "Du ziehst die grüne Steuerleitung der Anzeige ab. Erlischt die LED immer sofort? Probiere zuerst den Aufbau mit R2 aus.",
  "verstehen": "R1 begrenzt den LED-Strom. R2 verbindet das Gate mit Source. Er heisst Pull-down, weil er das Gate bei offener Steuerleitung auf den unteren Spannungswert zieht. Ein offenes Gate ohne diesen Widerstand kann Ladung behalten.",
  "wahl": "Steuerkabel und R2",
  "optionen": [
   "5 V mit R2",
   "Offen mit R2",
   "0 V mit R2",
   "Offen ohne R2"
  ],
  "ergebnis": [
   "EIN · etwa 3 mA",
   "AUS · 0 V am Gate",
   "AUS · 0 V am Gate",
   "Unbestimmt"
  ],
  "warum": [
   "Bei 5 V Versorgung und angenommenen 2 V an der roten LED bleiben etwa 3 V am Widerstand von 1 kΩ.",
   "R2 entlädt das Gate. Nach kurzer Zeit sperrt der MOSFET.",
   "Die Steuerleitung stellt selbst die Verbindung zu Masse her.",
   "Die vorherige Ladung und äussere Einflüsse bestimmen den Zustand. Deshalb gibt das Modell hier keinen festen Messwert an."
  ],
  "frage": "Welcher Widerstand sorgt nach dem Abziehen für AUS?",
  "antworten": [
   "R1 in Reihe zur LED",
   "Ein kleinerer LED-Widerstand",
   "R2 zwischen Gate und Source"
  ],
  "richtig": 2,
  "rueck": "Durch R2 kann die Ladung des Gates abfliessen. R1 liegt im Lastzweig.",
  "vertiefung": "Ein kleinerer Pull-down entlädt das Gate schneller, belastet aber die eingeschaltete Steuerquelle stärker. Bei 5 V und 100 kΩ fliessen durch R2 genau 50 µA."
 },
 "F08": {
  "titel": "Wohin geht die verlorene Leistung?",
  "ziel": "Die Verlustleistung abschätzen",
  "aufgabe": "Ein Schalter wird warm, obwohl er eingeschaltet ist. Was passiert, wenn sich der Strom verdoppelt?",
  "verstehen": "Wir betrachten ein anderes Bauteil mit konstant angenommenen 0,2 Ω. Strom mal Widerstand ergibt den Spannungsabfall. Multipliziere diesen nochmals mit dem Strom, um die Wärmeleistung in Watt zu erhalten. Die Bezeichnung dafür ist P = I² · R.",
  "wahl": "Strom im Rechenmodell",
  "optionen": [
   "0,25 A",
   "0,5 A",
   "1 A",
   "2 A"
  ],
  "ergebnis": [
   "0,0125 W",
   "0,05 W",
   "0,2 W",
   "0,8 W"
  ],
  "warum": [
   "0,25 A mal 0,2 Ω ergibt 0,05 V. Mal 0,25 A ergibt 0,0125 W.",
   "0,5 A mal 0,2 Ω ergibt 0,1 V. Mal 0,5 A ergibt 0,05 W.",
   "Am Kanal fallen 0,2 V ab. Bei 1 A entstehen 0,2 W.",
   "Am Kanal fallen 0,4 V ab. Bei 2 A entstehen 0,8 W."
  ],
  "frage": "Der Strom verdoppelt sich. Wie verändert sich die Leistung bei gleichem Widerstand?",
  "antworten": [
   "Vierfach",
   "Doppelt",
   "Sie bleibt gleich"
  ],
  "richtig": 0,
  "rueck": "Strom und Spannungsabfall verdoppeln sich beide. Zwei mal zwei ergibt vier.",
  "vertiefung": "Die Zahlen sind reine Rechenwerte für einen Leistungsschalter. Sie sind keine Belastungsangaben für P01. In einem realen Gerät kommen Temperaturabhängigkeit und Schaltverluste hinzu."
 },
 "F09": {
  "titel": "Die Anzeige bleibt dunkel",
  "ziel": "Einen Fehler Schritt für Schritt eingrenzen",
  "aufgabe": "Der Einschaltbefehl liegt an. Die LED bleibt aus. Bevor du ein Bauteil tauschst, prüfe die Punkte in der angegebenen Reihenfolge.",
  "verstehen": "Als Fehlerbeispiel verwenden wir eine unterbrochene Steuerleitung. Der Widerstand R2 ist intakt. Schwarz bleibt an Masse. Vergleiche die Spannung auf beiden Seiten des Kabels.",
  "wahl": "Messpunkt",
  "optionen": [
   "1 · Versorgung",
   "2 · Source",
   "3 · Gate",
   "4 · Anfang des Steuerkabels"
  ],
  "ergebnis": [
   "5 V",
   "0 V",
   "0 V",
   "5 V"
  ],
  "warum": [
   "Die Versorgung ist vorhanden. Prüfe als Nächstes den Bezugspunkt.",
   "Source liegt auf Masse. Damit kannst du den Gatewert direkt verwenden.",
   "Das Gate erhält keinen Einschaltpegel. Prüfe die andere Seite des Kabels.",
   "Vorne 5 V und hinten 0 V. Kontrolliere Kabel und Steckkontakte bei abgeschalteter Versorgung."
  ],
  "frage": "Welche Prüfung grenzt den Fehler jetzt am besten ein?",
  "antworten": [
   "LED ersetzen",
   "Grünes Kabel ausbauen und Durchgang prüfen",
   "Versorgung erhöhen"
  ],
  "richtig": 1,
  "rueck": "Die Spannung geht zwischen zwei Punkten verloren, die verbunden sein sollten. Prüfe genau diese Verbindung.",
  "vertiefung": "Eine Spannungsmessung allein kann einen losen Kontakt und einen gebrochenen Draht nicht unterscheiden. Prüfe beides einzeln."
 },
 "F10": {
  "titel": "Warum wird der Empfang leiser?",
  "ziel": "Die Belastung einer Signalquelle abschätzen",
  "aufgabe": "Ein Detektor gewinnt den hörbaren Ton aus einem Funksignal. Beim Anschliessen eines Messgeräts wird das Signal kleiner. Hat sich der Sender verändert?",
  "verstehen": "Das Modell liefert unbelastet 100 mV. Ein Millivolt ist ein Tausendstel Volt. Im Innern der Quelle denken wir uns einen Widerstand von 10 kΩ. Zusammen mit dem Eingangswiderstand des Messgeräts teilt er die Spannung auf.",
  "wahl": "Angeschlossener Eingang",
  "optionen": [
   "Keiner",
   "10 kΩ",
   "90 kΩ",
   "990 kΩ"
  ],
  "ergebnis": [
   "100 mV",
   "50 mV",
   "90 mV",
   "99 mV"
  ],
  "warum": [
   "Kein Laststrom, kein Verlust am Innenwiderstand.",
   "Zwei gleich grosse Widerstände teilen die Spannung je zur Hälfte.",
   "90 von insgesamt 100 kΩ liegen am Eingang. Dort bleiben 90 Prozent der Spannung.",
   "Der Eingang belastet die Quelle nur wenig. Ein Prozent der Spannung geht verloren."
  ],
  "frage": "Welcher angeschlossene Eingang verändert das Signal am wenigsten?",
  "antworten": [
   "10 kΩ",
   "90 kΩ",
   "990 kΩ"
  ],
  "richtig": 2,
  "rueck": "Je grösser der Eingangswiderstand gegenüber dem Innenwiderstand ist, desto näher liegt der Messwert am Leerlaufwert.",
  "vertiefung": "Für diese rein ohmsche Näherung gilt U = U₀ · R_Last / (R_innen + R_Last). Bei höheren Frequenzen kann die Eingangskapazität entscheidend werden."
 },
 "F11": {
  "titel": "Ein Puffer für den Detektor",
  "ziel": "Eine Quelle durch einen Puffer entlasten",
  "aufgabe": "Kann ein Verstärker nützlich sein, wenn seine Ausgangsspannung etwas kleiner ist als seine Eingangsspannung? Vergleiche dieselbe Last mit und ohne Puffer.",
  "verstehen": "Ein Sourcefolger nimmt das Signal am Gate auf und gibt es an Source weiter. Er belastet die Quelle wenig und kann aus seiner Versorgung mehr Strom an die Last liefern. Wir betrachten nur den wechselnden Anteil des Tonsignals.",
  "wahl": "Messung mit 10 kΩ Last",
  "optionen": [
   "Direkt",
   "Mit Puffer am Eingang",
   "Mit Puffer am Ausgang"
  ],
  "ergebnis": [
   "50 mV",
   "99 mV",
   "89,1 mV"
  ],
  "warum": [
   "Die 10 kΩ der Quelle und 10 kΩ der Last teilen das Signal.",
   "Der Eingang des Puffers hat im Modell 990 kΩ. Die Quelle behält 99 mV.",
   "Der belastete Puffer überträgt im Modell 90 Prozent von 99 mV. Das ergibt 89,1 mV an derselben Last."
  ],
  "frage": "Weshalb hilft der Puffer?",
  "antworten": [
   "Er entlastet den Detektor",
   "Er erzeugt Energie aus dem Signal",
   "Er macht die Antenne länger"
  ],
  "richtig": 0,
  "rueck": "Vergleiche 50 mV direkt mit 89,1 mV über den Puffer. Die Last erhält mehr Signal, weil sie die Quelle weniger belastet.",
  "vertiefung": "Der Gleichspannungswert an Source kann vom Gatewert abweichen. Die Aussagen über die Signalhöhe beziehen sich hier auf die Wechselspannung."
 },
 "F12": {
  "titel": "Warum kratzt der Ton?",
  "ziel": "Verzerrungen erkennen",
  "aufgabe": "Verändere die Ruhelage der Kurve. Beobachte, wo eine Signalspitze an die Grenze stösst.",
  "verstehen": "Der Arbeitspunkt ist der Zustand ohne Tonsignal. Unser idealisierter Ausgang kann zwischen 0 und 5 V liegen. Das Tonsignal möchte abwechselnd um 2 V steigen und fallen. Wo der Platz fehlt, wird die Kurve abgeschnitten.",
  "wahl": "Ruhelage",
  "optionen": [
   "1 V",
   "2,5 V",
   "4 V"
  ],
  "ergebnis": [
   "Unten begrenzt",
   "Unverzerrt",
   "Oben begrenzt"
  ],
  "warum": [
   "Die untere Spitze möchte auf −1 V. Das Modell stoppt bei 0 V.",
   "Der Ton bewegt sich zwischen 0,5 und 4,5 V. Beide Spitzen passen hinein.",
   "Die obere Spitze möchte auf 6 V. Das Modell stoppt bei 5 V."
  ],
  "frage": "Wo liegt im Modell genug Platz für beide Spitzen?",
  "antworten": [
   "Bei 1 V",
   "Bei 2,5 V",
   "Bei 4 V"
  ],
  "richtig": 1,
  "rueck": "Die mittlere Lage bietet zu beiden Grenzen genügend Abstand.",
  "vertiefung": "Reale Verstärker erreichen die Versorgungsschienen oft nicht. Die im Diagramm gezeigte harte Begrenzung ist eine Vereinfachung."
 },
 "F13": {
  "titel": "Wenn die Messspitze den Empfangskreis verstimmt",
  "ziel": "Eine verschobene Resonanz erklären",
  "aufgabe": "Am Empfangsschwingkreis wandert das Maximum, sobald du den Tastkopf aufsetzt. Was hat sich verändert?",
  "verstehen": "Spule und Kondensator bestimmen gemeinsam die Resonanzfrequenz. Dort reagiert der Kreis besonders stark. Ein Tastkopf fügt parallel eine kleine Kapazität hinzu. Wir halten die Spule bei 5 µH und starten mit 100 pF. pF bedeutet Pikofarad.",
  "wahl": "Zusätzliche Kapazität",
  "optionen": [
   "0 pF",
   "10 pF",
   "25 pF",
   "100 pF"
  ],
  "ergebnis": [
   "7,12 MHz",
   "6,79 MHz",
   "6,37 MHz",
   "5,03 MHz"
  ],
  "warum": [
   "Der unbelastete Kreis liegt im Bereich des 40-m-Bands.",
   "Nun sind es insgesamt 110 pF. Das Maximum wandert nach links.",
   "Bei 125 pF ist die Verschiebung deutlicher.",
   "Die Kapazität verdoppelt sich. Die Frequenz sinkt auf etwa 71 Prozent."
  ],
  "frage": "Was passiert durch zusätzliche Parallelkapazität?",
  "antworten": [
   "Die Resonanz sinkt",
   "Sie steigt",
   "Sie bleibt gleich"
  ],
  "richtig": 0,
  "rueck": "Bei unveränderter Spule ergibt eine grössere Kapazität eine tiefere Resonanzfrequenz.",
  "vertiefung": "Rechnung mit Henry und Farad als Einheiten. f = 1 / (2π · √(L · C)). Die Form der dargestellten Kurve ist schematisch."
 },
 "F14": {
  "titel": "Welche Stufe fehlt?",
  "ziel": "Die Ursache eines Signaleinbruchs eingrenzen",
  "aufgabe": "Am Ausgang eines Detektors misst du unbelastet 100 mV. Mit dem angeschlossenen Gerät bleiben 20 mV. Entscheide, welche Stufe du zuerst untersuchen willst.",
  "verstehen": "Ein Puffer schützt eine empfindliche Quelle vor starker Belastung. Eine Spannungsverstärkerstufe vergrössert ein Signal. Ein Filter bevorzugt bestimmte Frequenzen. Eine einzige Stufe kann mehrere dieser Eigenschaften besitzen.",
  "wahl": "Versuchsaufbau",
  "optionen": [
   "Direkt anschliessen",
   "Puffer einsetzen",
   "Spannungsverstärker mit demselben niedrigen Eingangswiderstand"
  ],
  "ergebnis": [
   "20 mV am Detektor",
   "Etwa 99 mV am Detektor",
   "20 mV am Detektor"
  ],
  "warum": [
   "Die Last beträgt hier 2,5 kΩ bei 10 kΩ Innenwiderstand.",
   "Der Puffer bietet wieder 990 kΩ am Eingang. Miss anschliessend auch an der Last.",
   "Der Ausgang kann grösser sein. Die Belastung des Detektors bleibt dieselbe."
  ],
  "frage": "Was prüfst du zuerst, wenn die Detektorspannung einbricht?",
  "antworten": [
   "Antennenlänge",
   "Lautsprecherfarbe",
   "Eingangswiderstand der Folgestufe"
  ],
  "richtig": 2,
  "rueck": "Die Änderung tritt genau beim Anschliessen der Folgestufe auf. Vergleiche ihre Belastung mit der eines hochohmigen Eingangs.",
  "vertiefung": "Für einen fairen Vergleich bleiben Eingangssignal, Messgerät, Messpunkt und Frequenz gleich. Ändere jeweils nur eine Bedingung."
 },
 "F15": {
  "titel": "Kann jemand deine Messung wiederholen?",
  "ziel": "Eine Messung nachvollziehbar dokumentieren",
  "aufgabe": "Eine Notiz lautet «3 V, alles in Ordnung». Was fehlt, damit eine andere Person das Ergebnis prüfen kann?",
  "verstehen": "Dokumentiere die Schaltung, den Betriebszustand, beide Messpunkte, das Gerät, den erwarteten Wert und den Messwert mit Einheit. Eine Abweichung ist ein Anlass für eine weitere Messung.",
  "wahl": "Notiz vergleichen",
  "optionen": [
   "Kurz",
   "Nachvollziehbar",
   "Mit Gegenprobe"
  ],
  "ergebnis": [
   "3 V",
   "3 V über R1",
   "3 mA berechnet"
  ],
  "warum": [
   "Messpunkte und Zustand fehlen.",
   "P01, Versorgung 5 V, Steuerung EIN, Multimeter auf DC, Rot C2 und Schwarz C6. Erwartet etwa 3 V, Beispielwert 3,0 V.",
   "3,0 V geteilt durch 1 kΩ ergeben 3 mA. Der Strom ist aus dem Spannungswert berechnet."
  ],
  "frage": "Was macht den Vergleich aussagekräftig?",
  "antworten": [
   "Nur das Datum",
   "Gleicher Zustand und dieselben Messpunkte",
   "Viele Nachkommastellen"
  ],
  "richtig": 1,
  "rueck": "Damit lässt sich prüfen, ob beide Personen dieselbe Grösse gemessen haben.",
  "vertiefung": "Schlussaufgabe. Erkläre einer zweiten Person, wie sie bei dunkler LED zwischen fehlender Versorgung und fehlender Gateansteuerung unterscheidet. Vergleiche deine Antwort mit F09."
 }
};

  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt !== undefined) e.textContent = txt;
    return e;
  }
  function mark(box, k) {
    Array.prototype.forEach.call(box.children, function (b, j) { b.setAttribute("aria-pressed", String(j === k)); });
  }

  /* Bilder zu den Übungen. Es kommen nur feste Zeichen und Zahlen vor. */
  function bild(id, k) {
    var p = "", z, j;
    if (id === "F02" || id === "F07") {
      var an = id === "F02" ? k === 1 : k === 0;
      var offen = id === "F07" && k === 3;
      var t2 = id === "F02" && k === 0 ? "Gate als Steueranschluss" : offen ? "Zustand offen" : an ? "LED leuchtet" : "LED dunkel";
      p = '<rect class="bg" x="5" y="10" width="490" height="112" rx="14"/><circle class="' + (offen ? "led-offen" : an ? "led-an" : "led-aus") + '" cx="69" cy="66" r="33"/>' +
          '<text x="125" y="53">Stationsanzeige</text><text x="125" y="84">' + t2 + "</text>";
      return '<svg aria-hidden="true" viewBox="0 0 500 135">' + p + "</svg>";
    }
    if (id === "F05") {
      for (z = 0; z <= 5; z++) {
        var y = 212 - z * 34;
        p += '<path class="g" d="M58 ' + y + "L475 " + y + '"/><text x="21" y="' + (y + 5) + '">' + (2 * z) + "</text>";
      }
      p += '<text x="58" y="23">Strom in mA</text><text x="215" y="263">Steuerspannung in V</text>';
      for (j = 0; j <= 4; j++) p += '<text x="' + (53 + j * 102) + '" y="235">' + j + "</text>";
      var c = "";
      for (z = 0; z <= 400; z++) {
        var x = z / 100, yy = Math.pow(Math.max(x - 1, 0), 2) / 10;
        c += (z ? "L" : "M") + (58 + x * 102) + " " + (212 - yy * 170).toFixed(1);
      }
      p += '<path class="kurve" d="' + c + '"/>';
      var mx = 58 + k * 102, my = 212 - [0, 0, 1, 4, 9][k] * 17;
      p += '<path class="mk" d="M' + mx + " 212L" + mx + " " + my + '"/><path class="mk" d="M58 ' + my + "L" + mx + " " + my + '"/><circle class="mkp" cx="' + mx + '" cy="' + my + '" r="7"/>';
      return '<svg aria-hidden="true" viewBox="0 0 500 280">' + p + "</svg>";
    }
    if (id === "F12") {
      for (z = 0; z <= 5; z++) {
        var yy = 212 - z * 34;
        p += '<path class="g" d="M58 ' + yy + "L475 " + yy + '"/><text x="30" y="' + (yy + 5) + '">' + z + "</text>";
      }
      p += '<text x="58" y="23">Ausgang in V</text><text x="215" y="263">Zeit im Modell</text>';
      var base = [1, 2.5, 4][k], c2 = "";
      for (z = 0; z <= 400; z++) {
        var x2 = z / 100, v = Math.min(5, Math.max(0, base + 2 * Math.sin(Math.PI * x2))) / 5;
        c2 += (z ? "L" : "M") + (58 + x2 * 102) + " " + (212 - v * 170).toFixed(1);
      }
      p += '<path class="kurve" d="' + c2 + '"/>';
      return '<svg aria-hidden="true" viewBox="0 0 500 280">' + p + "</svg>";
    }
    if (id === "F13") {
      for (z = 0; z <= 5; z++) {
        var y3 = 212 - z * 34;
        p += '<path class="g" d="M58 ' + y3 + "L475 " + y3 + '"/><text x="21" y="' + (y3 + 5) + '">' + (z * 20) + "</text>";
      }
      p += '<text x="58" y="23">Relative Antwort in %</text><text x="215" y="263">Frequenz in MHz</text>';
      for (j = 0; j <= 4; j++) p += '<text x="' + (53 + j * 102) + '" y="235">' + (4 + j) + "</text>";
      var f0 = [7.12, 6.79, 6.37, 5.03][k], c3 = "";
      for (z = 0; z <= 400; z++) {
        var x3 = z / 100, v3 = 1 / Math.sqrt(1 + Math.pow((4 + x3 - f0) * 6, 2));
        c3 += (z ? "L" : "M") + (58 + x3 * 102) + " " + (212 - v3 * 170).toFixed(1);
      }
      p += '<path class="kurve" d="' + c3 + '"/>';
      return '<svg aria-hidden="true" viewBox="0 0 500 280">' + p + "</svg>";
    }
    return "";
  }

  function bauLab(host) {
    var d = LABS[host.getAttribute("data-lab")];
    if (!d || host.dataset.fet) return;
    host.dataset.fet = "1";
    var ziel = el("p"), zs = el("strong", null, "Dein Ziel");
    ziel.appendChild(zs); ziel.appendChild(document.createTextNode(" \u00b7 " + d.ziel));
    host.appendChild(ziel);
    host.appendChild(el("p", null, d.aufgabe));

    var h1 = el("p"), s1 = el("strong", null, "Ausprobieren");
    h1.appendChild(s1); h1.appendChild(document.createTextNode(" \u00b7 " + d.wahl));
    host.appendChild(h1);
    var wahl = el("div", "fet-wahl"), plot = el("div", "fet-plot"), erg = el("div", "fet-ergebnis"), res = el("strong"), warum = el("p");
    erg.setAttribute("aria-live", "polite");
    erg.appendChild(res); erg.appendChild(warum);
    function pick(k) {
      mark(wahl, k);
      res.textContent = d.ergebnis[k];
      warum.textContent = d.warum[k];
      plot.innerHTML = bild(host.getAttribute("data-lab"), k);
    }
    d.optionen.forEach(function (o, k) {
      var b = el("button", "fet-btn", o);
      b.type = "button";
      b.setAttribute("aria-pressed", "false");
      b.addEventListener("click", function () { pick(k); });
      wahl.appendChild(b);
    });
    host.appendChild(wahl); host.appendChild(plot); host.appendChild(erg);
    var hint = el("p", "fet-klein", "Vereinfachtes Lernmodell. W\u00e4hle eine andere Einstellung und vergleiche.");
    host.appendChild(hint);

    var ver = el("div", "admonition note");
    ver.appendChild(el("p", "admonition-title", "Verstehen"));
    ver.appendChild(el("p", null, d.verstehen));
    host.appendChild(ver);

    var sk = el("p"), s3 = el("strong", null, "Selbstkontrolle");
    sk.appendChild(s3); sk.appendChild(document.createTextNode(" \u00b7 " + d.frage));
    host.appendChild(sk);
    var ant = el("div", "fet-wahl"), fb = el("div", "fet-text");
    fb.hidden = true;
    fb.setAttribute("aria-live", "polite");
    d.antworten.forEach(function (a, k) {
      var b = el("button", "fet-btn", a);
      b.type = "button";
      b.setAttribute("aria-pressed", "false");
      b.addEventListener("click", function () {
        mark(ant, k);
        var ok = k === d.richtig;
        fb.hidden = false;
        fb.className = "fet-text " + (ok ? "fet-ok" : "fet-nein");
        fb.textContent = ok ? "Richtig. " + d.rueck : "Noch einmal. Vergleiche die Einstellungen im Versuch. " + d.rueck + " W\u00e4hle dann erneut.";
      });
      ant.appendChild(b);
    });
    host.appendChild(ant); host.appendChild(fb);

    var det = el("details", "info"), sum = el("summary", null, "Freiwillige Vertiefung");
    det.appendChild(sum); det.appendChild(el("p", null, d.vertiefung));
    host.appendChild(det);
    pick(0);
  }

  function start() {
    Array.prototype.forEach.call(document.querySelectorAll(".fet-lab"), bauLab);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  if (typeof document$ !== "undefined" && document$.subscribe) document$.subscribe(start);
})();
