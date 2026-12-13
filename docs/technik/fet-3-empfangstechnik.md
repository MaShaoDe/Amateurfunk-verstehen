---
title: "FET 3: Empfangstechnik (Beta)"
description: "Beta: Konverter und Spiegelfrequenz, HF-Aufbau und Abgleich, Vorverstärker, Tonverstärker und hochohmiges Messen mit dem Feldeffekttransistor. Mit Übungen am Bildschirm."
kennung: FET-3
---

# FET 3: Empfangstechnik (Beta)

<small>Kennung FET-3 · Kapitel 10 bis 14 · Elektronik am Funkplatz, Ausgabe 2027</small>

!!! warning "Beta, erste Lesefassung"
    Das ist eine freiwillige Vertiefung über den Prüfungsstoff hinaus. Einzelne Grundlagen daraus (Spiegelfrequenz, Innenwiderstand, Filter, Dezibel) kommen auch im Fragenkatalog und in der Formelsammlung vor. Die Übungen sind vereinfachte Lernmodelle mit Beispielwerten. Wo ein Aufbau auf dem Breadboard oder ein Projekt vorkommt, steht es in der [Werkstatt](fet-werkstatt.md) (Beta, noch nicht erprobt).

Vom 2-m-Signal an der Antenne bis zum Ton im Kopfhörer: Diese Seite folgt dem Signal durch einen Empfänger und fragt bei jeder Stufe, was dort passiert und wie man es misst. Vorwissen: [FET 1](fet-1-grundlagen.md) und [FET 2](fet-2-kenngroessen.md). Die Übung F10 «Warum wird der Empfang leiser?» steht in FET 1, Kapitel 1.

!!! tip "So arbeitest du mit dieser Seite"
    Halte bei jeder Messaufgabe kurz inne. Schreib zuerst auf, was du erwartest und zwischen welchen Punkten du messen würdest. Vergleiche erst danach mit der Erklärung. Alle Zahlenbeispiele sind Rechenbeispiele oder Modellwerte.

## 10 · Vom 2-m-Signal zur Zwischenfrequenz { #fet-10 }

<small>Kennung FET-10</small>

Ein älterer Empfänger reicht bis 30 MHz. Du möchtest ein Signal auf 145 MHz beobachten. Ein Empfangskonverter setzt es in einen Frequenzbereich um, den das Gerät bereits verarbeiten kann. Er verändert dabei die Trägerfrequenz und lässt die darin enthaltene Information im Idealfall erhalten.

### 10.01 · Konverter als Signalkette

Stell dir die Empfangsaufgabe als Reise eines schmalen Signalpakets vor. An der Antenne treffen viele Signale gleichzeitig ein. Der **Vorkreis** lässt den gewünschten Bereich bevorzugt passieren. Im historischen 2-m-Konverter folgen zwei Hochfrequenzstufen. Zwischen ihnen liegt ein weiterer abgestimmter Kreis. Er begrenzt die Zahl der Signale, die bis zum Mischer gelangen.

Der Mischer erhält einen zweiten Eingang vom lokalen Oszillator. Am Ausgang entstehen neue Frequenzanteile. Das folgende Filter wählt daraus die gewünschte **Zwischenfrequenz**, kurz ZF. Der vorhandene Empfänger übernimmt die weitere Auswahl und Demodulation.

Die Reihenfolge hat einen praktischen Grund. Ein sehr starkes Signal kann eine frühe Stufe überfordern. Entfernt ein Filter diesen Störer erst hinter der überforderten Stufe, können die dort schon entstandenen Mischprodukte weiterhin hörbar sein. Deshalb beginnt die Auswahl bereits am Eingang.

### 10.02 · Neutralisation und parasitäre Rückkopplung

Jeder Verstärker braucht einen Weg vom Eingang zum Ausgang. Manchmal besitzt er ungewollt auch einen Weg zurück. Beim FET kann die Gate-Drain-Kapazität einen kleinen Teil des Ausgangssignals zum Eingang bringen. Zwei benachbarte Spulen können dasselbe über ihre Magnetfelder tun.

Ob die Rückwirkung verstärkt oder abschwächt, hängt von der Phasenlage ab. Stell dir eine Schaukel vor. Ein kleiner Schubs im richtigen Moment vergrössert ihre Bewegung. Ein Schubs im entgegengesetzten Moment bremst sie. Eine HF-Stufe kann bei ausreichend starker Rückwirkung und passender Phase selbst schwingen.

Bei der **Neutralisation** führt man einen zweiten, gezielt bemessenen Anteil zurück. Am empfindlichen Eingang soll er die unerwünschte Rückwirkung möglichst aufheben. Das gelingt meist nur über einen begrenzten Frequenzbereich. Eine gute räumliche Trennung der Stufen bleibt deshalb wichtig.

### 10.03 · Quarzoszillator und Frequenzverdreifachung

Der historische Konverter gewinnt seine Mischfrequenz aus einem Quarzoszillator und einer Verdreifacherstufe. Ein Quarz bevorzugt bestimmte mechanische Resonanzen. Die umgebende Schaltung sorgt dafür, dass der Oszillator auf der vorgesehenen Resonanz arbeitet.

Eine exakt sinusförmige Schwingung enthält nur eine Frequenz. Eine nichtlineare Stufe verformt die Schwingung. In der neuen Kurvenform stecken Anteile bei ganzzahligen Vielfachen. Ein abgestimmtes Filter kann die dritte Harmonische auswählen. Bei einer angenommenen Oszillatorfrequenz von 38,66 MHz liegt sie bei 115,98 MHz.

Die gerundete Angabe 116 MHz ist zum Verständnis bequem. Für das Ablesen einer realen Empfangsfrequenz wären die fehlenden 20 kHz erheblich. Ein Oberton des Quarzes und eine nachträglich in einer Verstärkerstufe erzeugte Harmonische haben überdies verschiedene physikalische Ursachen.

### 10.04 · Mischung und ZF-Filter

Mit den gerundeten Zahlen 145 MHz und 116 MHz erhältst du die Differenz 29 MHz und die Summe 261 MHz. Ein ZF-Filter für 29 MHz kann beide leicht auseinanderhalten. Ein anderes Problem bleibt.

Auch ein Signal bei 87 MHz ergibt zusammen mit 116 MHz eine Differenz von 29 MHz. Wenn beide Eingangssignale ungehindert den einfachen Mischer erreichen, liegen beide im selben ZF-Kanal. Hinter dem Mischer lässt sich ihre Herkunft anhand dieser Frequenz allein nicht mehr feststellen. 87 MHz ist hier die **Spiegelfrequenz**.

| Eingang | Lokaler Oszillator | Betrag der Differenz |
|---|---|---|
| 145,000 MHz | 116,000 MHz | 29,000 MHz |
| 87,000 MHz | 116,000 MHz | 29,000 MHz |
| 145,000 MHz | 115,980 MHz | 29,020 MHz |

Eine saubere Vorselektion lässt das 145-MHz-Signal möglichst ungeschwächt passieren und dämpft den unerwünschten Bereich um 87 MHz. Das Zahlenbeispiel erklärt den Zweck der beiden Eingangskreise besser als das blosse Zählen der Spulen im Plan.

<figure markdown="span">
  ![Signalweg im Empfangskonverter. LO steht für den lokalen Oszillator am zweiten Mischereingang.](../assets/images/fet/10.svg){ loading=lazy }

  <figcaption>Abb. 10 · Signalweg im Empfangskonverter. LO steht für den lokalen Oszillator am zweiten Mischereingang.</figcaption>
</figure>

!!! question "Selbsttest"
    Ein einfacher Mischer arbeitet mit 116 MHz. Du hörst auf 28 MHz Zwischenfrequenz eine Station. Welche beiden Eingangsfrequenzen kommen für die Differenzmischung infrage?

??? success "Lösung anzeigen"
    116 MHz plus 28 MHz ergibt 144 MHz. 116 MHz minus 28 MHz ergibt 88 MHz. Ob wirklich die 2-m-Station ankommt, entscheidet unter anderem die Vorselektion.


## 11 · HF-Aufbau und Abgleich { #fet-11 }

<small>Kennung FET-11</small>

Auf dem Schaltplan treffen zwei Massezeichen am selben Bezugspunkt zusammen. Auf der Leiterplatte können mehrere Zentimeter Kupfer zwischen ihnen liegen. Bei 145 MHz wird dieser Unterschied Teil der Schaltung.

### 11.01 · Stückliste, Wickeldaten und Sockelbilder

Eine Stückliste ist mehr als eine Einkaufsliste. Das Kennzeichen neben jedem Symbol verbindet vier Ansichten miteinander. Es bezeichnet die Funktion im Schaltplan, die Zeile in der Stückliste, den Platz auf der Leiterplatte und das Bauteil auf dem Tisch.

Bei einer Spule genügt die Windungszahl allein nicht. Durchmesser, Länge, Abstand der Windungen und Kernmaterial bestimmen die Induktivität mit. Bei einem Anzapfpunkt muss zusätzlich klar sein, von welchem Ende aus gezählt wird. In älteren Unterlagen bedeutet CuL lackisolierten Kupferdraht. CuAg bezeichnet in diesem Zusammenhang versilberten Kupferdraht.

Beim Austausch eines historischen Transistors lohnt sich eine kleine Skizze. Schreibe neben jedes Bein zuerst die Funktion. Verbinde danach gleichnamige Funktionen zwischen alter und neuer Skizze. So werden vertauschte Pins sichtbar, bevor du über eine geeignete Leiterplattenform nachdenkst.

### 11.02 · Leiterplatte und Abschirmkammern

Der frühere 2-m-Konverter teilte den Aufbau mit Metallwänden in Kammern. Jede Kammer begrenzte die Kopplung zu den Nachbarstufen. Besonders der Oszillator sollte möglichst wenig Energie in die empfindliche Eingangsstufe übertragen.

Eine moderne Platine lässt sich mit derselben Frage planen. Wo fliesst der Strom zurück? Ein kurzer Hinweg allein ergibt noch keine kleine Stromschleife. Muss der Rückstrom einen Schlitz in der Massefläche umlaufen, wächst die eingeschlossene Fläche. Die Schaltung koppelt dann leichter an andere Teile des Geräts.

Eine zusätzliche Induktivität von nur 10 nH besitzt bei 145 MHz einen Blindwiderstand von ungefähr 9,1 Ω. Das folgt aus 2π mal Frequenz mal Induktivität. Im Vergleich zu einer 50-Ω-Schnittstelle ist das bereits eine merkliche Grösse. Die langen Steckbrücken eines Breadboards eignen sich deshalb für die LED-Übung, für den fertigen 2-m-Eingang wählen wir einen definierten HF-Aufbau.

### 11.03 · Neutralisationsspule und Resonanz

Ein Schwingkreis zeigt bei einer bestimmten Frequenz eine besonders ausgeprägte Reaktion. Beim historischen Dipmeter entzieht ein lose angekoppelter Kreis dem Messoszillator in der Nähe der Resonanz Energie. Das Instrument zeigt einen Einbruch. Je nach Messanordnung kann ein heutiges Messgerät an derselben Resonanz auch ein Maximum anzeigen. Entscheidend ist, welche Grösse gemessen wird.

Für eine ideale Spule L und eine Kapazität C gilt:

\[
f_0 = \frac{1}{2\pi \cdot \sqrt{L \cdot C}}
\]

Setze Henry und Farad ein. Bei 5 µH und 100 pF erhältst du rund 7,12 MHz. Der Tastkopf fügt angenommen 10 pF hinzu. Mit 110 pF sinkt die Resonanz auf ungefähr 6,79 MHz.

Der Messaufbau hat den Kreis um rund 330 kHz verschoben. Würdest du ihn jetzt mit aufgesetzter Spitze auf 7,12 MHz zurückstellen, läge er nach dem Entfernen zu hoch. Vergleiche daher zwei verschieden starke Kopplungen, bevor du eine Resonanz als Eigenschaft der Schaltung protokollierst.

<figure markdown="span">
  ![Schematische Resonanzkurven bei 5 µH. Nur die Lage der Maxima ist aus dem LC-Modell berechnet.](../assets/images/fet/11.svg){ loading=lazy }

  <figcaption>Abb. 11 · Schematische Resonanzkurven bei 5 µH. Nur die Lage der Maxima ist aus dem LC-Modell berechnet.</figcaption>
</figure>

### 11.04 · Stufenweiser Abgleich

Ein Konverter liefert kein brauchbares Signal. Drehe zunächst an keinem Kern. Überlege, welche Beobachtung an welcher Stelle überhaupt möglich ist. Ein ZF-Empfänger kann den 29-MHz-Ausgang prüfen, aber ohne weiteres Zubehör kaum das 145-MHz-Eingangssignal beurteilen.

Im digitalen Versuch beginnen wir hinten. Erkennt die letzte Stufe ein vorgegebenes ZF-Signal? Falls ja, prüfen wir die Frequenz des lokalen Oszillators. Danach stellen wir am Mischereingang ein bekanntes Signal ein und vergleichen das Ergebnis mit der Differenzrechnung. Erst dann kommt die Vorstufe hinzu.

Bleibt der Pegel bis zum Mischer plausibel und fehlt die ZF, prüfe beide Mischereingänge. Ein fehlendes Oszillatorsignal kann wie ein ausgefallener Mischer wirken. Ändere bei jeder Gegenprobe nur eine Einstellung und notiere den Ausgangswert. So bleibt der Weg zurück erhalten.

### 11.05 · Vom Breadboard zu KiCad

Das Breadboard zeigt physische Steckplätze. KiCad beschreibt zuerst elektrische Verbindungen, die sogenannten Netze. Im Versuch [P01](fet-werkstatt.md#p01) liegen E9, C9 und D9 in derselben Kontaktgruppe. Im Schaltbild haben diese drei Punkte zusammen den Namen CTRL. Eine räumliche Strecke auf dem Steckbrett wird im Schema zu einer einzigen elektrischen Beziehung.

Der nächste Schritt ordnet jedem Bauteil ein Lötflächenmuster zu, den **Footprint**. Am gewählten 2N7000 müssen die Funktionen Source, Gate und Drain jeweils auf der richtigen Lötfläche landen. Das Gehäuse allein garantiert die Reihenfolge nicht.

Die elektrische Regelprüfung ERC sucht im Schaltplan nach Auffälligkeiten. Die Layoutprüfung DRC kontrolliert unter anderem Abstände und Verbindungen auf der Platine. Beide können ein korrekt gezeichnetes, aber falsch verstandenes Bauteil übersehen. Deshalb gehört die Gegenprobe mit Gehäusezeichnung und Messung zum Entwurf.

#### Lernlabor F13 · Wenn die Messspitze den Empfangskreis verstimmt

<div class="fet-lab" data-lab="F13"></div>

!!! question "Selbsttest"
    Ein Empfänger reagiert bei stärkerer Kopplung der Messschleife mit einem grösseren Ausschlag. Gleichzeitig wandert die Resonanz. Welche Beobachtung ist für den Abgleich wichtiger?

??? success "Lösung anzeigen"
    Die wandernde Resonanz zeigt, dass die Messung den Kreis beeinflusst. Verringere die Kopplung im Modell, bis sich die Lage kaum noch ändert. Ein grosser Ausschlag allein ist kein Qualitätsmerkmal.


## 12 · Ein Vorverstärker für den Empfang { #fet-12 }

<small>Kennung FET-12</small>

Eine Station ist eben noch im Rauschen zu hören. Du schaltest den Vorverstärker ein. Der Zeiger steigt, das Rauschen wird lauter und die Stimme bleibt unverständlich. Hat die Stufe ihren Zweck erfüllt?

### 12.01 · Anzapfung und induktive Kopplung

Ein Schwingkreis am Gate kann eine hohe Impedanz besitzen. Eine direkt angeschlossene niederohmige Leitung belastet ihn und verbreitert die Resonanz. An einer Anzapfung der Spule steht nur ein Teil der gesamten Spannung zur Verfügung. Zugleich erscheint die angeschlossene Last vom oberen Spulenende aus unter einer anderen Impedanz.

Im idealen Transformatorbild wächst die umgerechnete Impedanz mit dem Quadrat des Windungsverhältnisses. Eine Last von 50 Ω, die an einem Fünftel der Windungen liegt, erscheint über der Gesamtwicklung näherungsweise als 25 mal 50 Ω, also 1250 Ω. Die tatsächliche HF-Spule hat Verluste und verteilte Kapazitäten. Die Rechnung gibt eine erste Richtung vor.

Eine getrennte Koppelwicklung ermöglicht zusätzlich die galvanische Trennung. Ihre Lage beeinflusst die magnetische Kopplung. Ein Abstand lässt sich leichter ändern als die Zahl einer fest eingelöteten Anzapfung.

### 12.02 · Entkopplung und Schwingneigung

Im Schaltbild sind Eingangs- und Ausgangsspule getrennt. Auf dem Tisch erkennt das Magnetfeld diese Trennung nicht. Ein Teil des Feldes der Ausgangsspule kann die Eingangsspule durchsetzen. Darin entsteht eine Spannung, die zum ursprünglichen Signal hinzukommt.

Stehen zwei kleine Spulen mit ihren Achsen dicht nebeneinander und parallel, kann die Kopplung gross sein. Eine Drehung um 90 Grad vermindert sie bei geeigneter Geometrie. Leitungen, Gehäuse und Massewege schaffen weitere Kopplungen. Eine bestimmte Stellung allein garantiert deshalb keine stabile Stufe.

Ein auffälliges Zeichen ist ein schmaler, kräftiger Empfangston, der mit der Verstärkereinstellung wandert und auch bei einem abgeschlossenen Eingang bleibt. Das ist Anlass, im abgeschirmten Messaufbau nach einer Eigenschwingung zu suchen. Es ist noch kein Beweis für deren Ursache.

### 12.03 · HF-Layout für das 2-m-Band

Folge dem Signal im historischen 2-m-Beispiel von links nach rechts. Der Eingangskreis wählt einen Bereich aus. Am Gate liegt die ausgewählte Spannung. Im Drainkreis entsteht eine verstärkte Wechselspannung. Eine Koppelwicklung übergibt sie an den nächsten Eingang.

Ein neuer Entwurf erhält getrennte Bereiche für Ein- und Ausgang. Die Versorgung braucht nahe an der Stufe einen kurzen Rückweg für HF-Ströme. Jede Messbuchse und selbst ein unbestückter Lötpunkt kann zusätzliche Kapazität einbringen. Deshalb markieren wir Messstellen bereits beim Platzieren der Bauteile.

Das Projekt [P08](fet-werkstatt-p08.md) verwendet für das 70-cm-Band um 435 MHz ein fertiges Verstärkermodul mit vorgeschaltetem Bandfilter. Die Platine enthält nur die Stromversorgung und die Strommessung, das HF-Signal bleibt im geschirmten 50-Ω-Pfad. Einen eigenen Kreisaufbau musst du dafür nicht entwerfen. Wer eine eigene Stufe baut, bestimmt Kreise, Kopplung, Bauteilauswahl und Stabilität neu. Eine vergrösserte Kopie der alten Platine würde diese Arbeit nicht leisten.

### 12.04 · Verstärkung, Rauschen und Überbrückung

Betrachte zwei Pegel am Empfänger. Das Signal liegt bei −100 dBm, der Rauschgrund in derselben Messbandbreite bei −110 dBm. Der Abstand beträgt 10 dB. dBm bezeichnet eine Leistung bezogen auf 1 mW. Für den Abstand genügt die Differenz der beiden Zahlen.

Mit Vorverstärker liegt das Signal bei −85 dBm, der Rauschgrund bei −95 dBm. Beide Werte sind um 15 dB gestiegen. Der Abstand bleibt bei 10 dB. Die Verstärkung ist klar messbar. Eine Verbesserung der Verständlichkeit lässt sich aus diesen Werten nicht ableiten.

Eine rauscharme erste Stufe kann helfen, wenn das Eigenrauschen der nachfolgenden Elektronik den Empfang begrenzt. Ist dagegen der von der Antenne gelieferte Störgrund bereits hoch, kann zusätzlicher Gewinn kaum helfen. Starke Nachbarstationen können die Folgestufe sogar übersteuern. Deshalb ist eine Überbrückung für den Vergleich wertvoll.

<figure markdown="span">
  ![Der Pegel steigt, der Abstand bleibt gleich. Für beide Beobachtungen gilt dieselbe Messbandbreite.](../assets/images/fet/12.svg){ loading=lazy }

  <figcaption>Abb. 12 · Der Pegel steigt, der Abstand bleibt gleich. Für beide Beobachtungen gilt dieselbe Messbandbreite.</figcaption>
</figure>

### 12.05 · Empfangsantenne und Rauschabstand

Eine kurze aktive Empfangsantenne kann besonders dann praktisch sein, wenn wenig Raum für einen langen Draht vorhanden ist. Ihre Elektronik sitzt möglichst nahe am Antennenelement. Bei einer kurzen elektrischen Sonde ist eine geringe Eingangsbelastung wichtig. Am Ausgang muss die Stufe die Zuleitung zum Empfänger treiben können.

Ein Vergleich an zwei Standorten kann täuschen. Eine kleine Antenne an einer ruhigen Stelle kann bessere Ergebnisse liefern als eine grosse neben einem störenden Netzgerät. Gehe für den Vergleich schrittweise vor. Halte Frequenz, Filterbreite, Empfangsart und Verstärkung konstant. Notiere Signal und Rauschgrund. Wechsle zügig zwischen beiden Zuständen, damit Schwankungen der Funkstrecke das Ergebnis möglichst wenig verändern.

Im Projekt [P07](fet-werkstatt-p07.md) wird deshalb die Kontrollmessung mit 50 Ω statt Antenne wiederholt. Erst wenn wir Belastung und Ausgangspegel verstehen, lohnt sich die Beurteilung eines Antennensystems.

#### Lernlabor F14 · Welche Stufe fehlt?

<div class="fet-lab" data-lab="F14"></div>

!!! question "Selbsttest"
    Mit Vorverstärker steigt das Signal um 12 dB, der Rauschgrund um 16 dB. Wie verändert sich der Abstand?

??? success "Lösung anzeigen"
    Der Abstand verschlechtert sich um 4 dB. Prüfe die Messbandbreite, automatische Verstärkungsregelung und mögliche Übersteuerung, bevor du die Ursache einer einzelnen Stufe zuschreibst.


## 13 · Kleine Tonsignale verstärken { #fet-13 }

<small>Kennung FET-13</small>

Wir verlassen den Antenneneingang. Hinter dem Demodulator liegt die Sprache bereits als elektrische Schwingung im hörbaren Frequenzbereich vor. Von hier bis zum Kopfhörer zählt neben der Signalhöhe auch, wie sauber die Stufe schwache Töne weitergibt.

### 13.01 · FET und Bipolartransistor in zwei Stufen

In der historischen Vorstufe arbeiten ein FET und ein Bipolartransistor zusammen. Der FET nimmt das Signal an seinem hochohmigen Gate entgegen. Eine Veränderung seines Drainstroms verschiebt das Potential an einem Widerstand. Diese Spannungsänderung steuert die nächste Stufe.

Bei einer **galvanischen Kopplung** gibt es zwischen den Stufen einen leitenden Gleichstromweg. Das erspart einen Koppelkondensator. Sehr langsame Änderungen gelangen ebenfalls zur zweiten Stufe. Darin liegt zugleich eine Schwierigkeit. Wenn sich mit der Erwärmung der Gleichspannungswert der ersten Stufe verschiebt, wandert auch der Arbeitspunkt der zweiten.

Markiere in einem Schema zunächst alle Punkte, an denen eine Gleichspannung anliegt. Zeichne danach den kleinen Signalanteil dazu. Der gleiche Draht kann beides führen. Du brauchst für jede Fragestellung eine andere Betrachtung des gleichen Aufbaus.

### 13.02 · Rückführung und Arbeitspunktstabilität

Ein Teil des Ausgangssignals gelangt über einen Widerstand zurück zur ersten Stufe. Wenn er dort der ursprünglichen Eingangsänderung entgegenwirkt, sinkt die Gesamtverstärkung. Weshalb gibt man freiwillig einen Teil der Verstärkung auf?

Nehmen wir einen idealisierten Verstärker mit dem Faktor 100 und einer Rückführung von 9 Prozent an. Von 1 V am Ausgang gelangen 0,09 V an den Vergleichspunkt. Damit der Verstärker 1 V liefert, braucht er intern noch 0,01 V Differenz. Von aussen sind folglich 0,10 V erforderlich. Die gesamte Schaltung verstärkt zehnfach.

Steigt die innere Verstärkung auf 200, genügen intern 0,005 V. Die äussere Eingangsspannung für 1 V beträgt nun 0,095 V. Die Gesamtverstärkung steigt nur auf etwa 10,53. Die Rückführung hat die Wirkung der Bauteilstreuung stark verkleinert.

### 13.03 · Vom Schaltbild zum Audioaufbau

Auf dem Tisch kann ein wenige Millivolt grosses Signal einen langen Weg durch eine Schaltung nehmen. In der Nähe fliesst gleichzeitig der wesentlich grössere Strom eines Lautsprechers. Benutzen beide denselben dünnen Rückleiter, erzeugt der Lautsprecherstrom dort eine kleine Spannung. Für den empfindlichen Eingang kann sie bereits gross sein.

Ein Beispiel macht die Grössenordnung sichtbar. Durch 0,1 Ω gemeinsamen Leitungswiderstand fliessen 100 mA Wechselstrom. Der Spannungsabfall beträgt 10 mV. Das ist so viel wie das gesamte Eingangssignal mancher Vorstufen.

Verfolge deshalb auf der Leiterplatte immer Hin- und Rückweg. Lege beim Planen der Audioübung [P06](fet-werkstatt-p06.md) fest, an welchem Punkt die Quelle (im Versuch der Tongenerator), der Messverstärker und das Messgerät ihre Spannung vergleichen. Eine Aufnahme mit kurzgeschlossenem Signaleingang kann später helfen, eingekoppelten Brumm von einer Störung der Quelle zu unterscheiden.

### 13.04 · Bandbreite und Frequenzgang

Ein tiefer Ton, ein Sprachsignal und ein hoher Pfeifton können dieselbe Eingangsspannung besitzen und trotzdem mit unterschiedlichen Ausgangspegeln erscheinen. Den Zusammenhang zwischen Frequenz und Verstärkung nennt man **Frequenzgang**.

Wir legen gedanklich bei jeder Frequenz 10 mV an. In der Mitte des Durchlassbereichs erhalten wir 1 V. Die Spannungsverstärkung beträgt 100. Bei einer tiefen Frequenz messen wir noch 0,707 V. Das Verhältnis zur mittleren Ausgangsspannung ist 0,707. Mit 20 · log₁₀(0,707) ergibt sich ungefähr −3 dB. An einer gleich grossen ohmschen Last wäre die Leistung etwa halbiert.

Ein Koppelkondensator kann den unteren Bereich begrenzen. Am oberen Ende wirken oft Bauteil- und Leitungskapazitäten. Eine gleichmässig kleiner werdende Sinuskurve ist von einer Kurve mit abgeschnittenen Spitzen zu unterscheiden. Für eine Frequenzgangmessung muss das Signal klein genug bleiben, damit die Stufe nicht begrenzt.

<figure markdown="span">
  ![Beispiel eines Bandpasses mit Grenzen um 100 Hz und 10 kHz. Die gestrichelte Linie markiert −3 dB.](../assets/images/fet/13.svg){ loading=lazy }

  <figcaption>Abb. 13 · Beispiel eines Bandpasses mit Grenzen um 100 Hz und 10 kHz. Die gestrichelte Linie markiert −3 dB.</figcaption>
</figure>

!!! question "Selbsttest"
    Der Ausgang liefert bei 1 kHz 2 V und bei 100 Hz 1 V. Beide Male ist das Eingangssignal gleich. Ist die untere −3-dB-Grenze genau bei 100 Hz?

??? success "Lösung anzeigen"
    Der Spannungsfaktor 0,5 entspricht etwa −6 dB. Für −3 dB wären ungefähr 1,41 V nötig. Bei einem gleichmässig fallenden Verlauf liegt die gesuchte Grenze zwischen 100 Hz und 1 kHz.


## 14 · Messen, ohne das Signal zu verlieren { #fet-14 }

<small>Kennung FET-14</small>

Wir kehren zur Tonbuchse aus dem ersten Kapitel zurück (siehe [FET 1](fet-1-grundlagen.md#fet-01), dort auch Übung F10). Diesmal haben wir ein Messgerät, drei bekannte Lasten und einen Puffer. Jetzt lässt sich mit Zahlen begründen, was beim Einstecken des Kabels geschieht.

### 14.01 · Hochohmige Eingänge

Die Quelle liefert im Leerlauf 100 mV. Ihr Innenwiderstand beträgt 10 kΩ. Ein angeschlossener Eingang bildet mit ihm einen Spannungsteiler. Derselbe Strom fliesst durch beide Widerstände. Der grössere Anteil der Gesamtspannung entfällt auf den grösseren Widerstand.

\[
U_{Last} = U_0 \cdot \frac{R_{Last}}{R_{innen} + R_{Last}}
\]

| Eingang | Anteil an der Gesamtspannung | Spannung am Eingang |
|---|---|---|
| 2,5 kΩ | 2,5 / 12,5 | 20 mV |
| 10 kΩ | 10 / 20 | 50 mV |
| 90 kΩ | 90 / 100 | 90 mV |
| 990 kΩ | 990 / 1000 | 99 mV |

Das erste Ergebnis erklärt einen besonders starken Einbruch. Der kleine Eingangswiderstand des angeschlossenen Geräts beansprucht so viel Strom, dass vier Fünftel der Leerlaufspannung im Modell am Innenwiderstand abfallen. Der Sender draussen hat seine Leistung nicht verändert.

### 14.02 · Impedanzwandler und Sourcefolger

Beim Sourcefolger gelangt das Signal ans Gate. Steigt die Gatespannung ein wenig, nimmt der Strom zu. Am Sourcewiderstand fällt dadurch mehr Spannung ab. Das Sourcepotential steigt mit. Damit wird ein Teil der ursprünglichen Änderung von \(U_{GS}\) wieder aufgehoben.

Diese starke Gegenkopplung hat eine nützliche Folge. Die Wechselspannung am Source folgt der Gatespannung annähernd. Gleichzeitig kann der Ausgang aus der Versorgung den Strom bereitstellen, den das angeschlossene Gerät benötigt.

Mit 10 kΩ Last direkt am Detektor hatten wir 50 mV. Der Puffer hat im Beispiel einen Eingangswiderstand von 990 kΩ. An seinem Eingang bleiben 99 mV. Überträgt er unter derselben Last 90 Prozent, erscheinen am Ausgang 89,1 mV. Der Puffer selbst hat eine Spannungsverstärkung von nur 0,9. Das ganze System liefert der Last trotzdem fast das 1,8-Fache der vorherigen Spannung.

<figure markdown="span">
  ![Vergleiche den ersten und den letzten Balken. Beide zeigen die Spannung an derselben Last.](../assets/images/fet/14.svg){ loading=lazy }

  <figcaption>Abb. 14 · Vergleiche den ersten und den letzten Balken. Beide zeigen die Spannung an derselben Last.</figcaption>
</figure>

### 14.03 · Bootstrap-Schaltung

Ein sehr grosser Eingangswiderstand ist technisch anspruchsvoll. Eine elegante Lösung besteht darin, das untere Ende eines Gatewiderstands für die Wechselspannung mit dem Eingang mitzubewegen. Diese Schaltung heisst **Bootstrap**.

Stell dir einen Widerstand von 22 MΩ vor. Das Eingangssignal am oberen Ende ändert sich um 100 mV. Das untere Ende folgt über einen Puffer und einen Kondensator um 99 mV in derselben Richtung. Über dem Widerstand ändern sich damit nur 1 mV. Entsprechend klein bleibt der Wechselstrom durch ihn.

Aus Sicht der Quelle sind 100 mV nötig, um den Strom hervorzurufen, der sonst schon bei 1 mV fliessen würde. Für diesen Zweig wirkt der Widerstand im Modell hundertfach vergrössert, also wie 2,2 GΩ. Das setzt die angenommene Amplitude und Phasenlage voraus. Bei Gleichspannung entfällt die Wirkung des Koppelkondensators.

### 14.04 · Leckströme und Aufbaugrenzen

Bei einem Widerstand von 1 GΩ genügt ein Strom von 1 nA für einen Spannungsabfall von 1 V. Schon kleine Leckströme über verschmutzte Oberflächen können die Messung stark verfälschen. Feuchtigkeit und Flussmittelreste sind bei solchen Versuchen elektrische Bestandteile des Aufbaus.

Dazu kommt das Messgerät. Ein Voltmeter mit 10 MΩ Eingangswiderstand parallel zu einem 1-GΩ-Eingang ergibt zusammen knapp 9,9 MΩ. Der Messwert sagt dann viel über das Voltmeter und wenig über die ursprüngliche Eingangsimpedanz aus.

Für den ersten Versuch auf dem Breadboard verwenden wir deshalb überschaubare Widerstände. Den extrem hochohmigen Aufbau behandeln wir als eigenes Messproblem. Eine spätere Platine kann empfindliche Knoten kurz führen und gegebenenfalls mit einer auf ähnliches Potential getriebenen Schutzbahn umgeben.

### 14.05 · Puffer oder Spannungsverstärker?

Drei Beobachtungen genügen oft für die erste Wahl. Miss am Detektor ohne nachfolgende Last. Wiederhole die Messung mit Last. Miss dann hinter dem Puffer mit derselben Last. Halte das eingespeiste Signal und die Messmethode konstant.

Bleibt die Spannung am Detektor schon beim direkten Anschluss fast gleich und ist der Ton trotzdem zu leise, fehlt wahrscheinlich Spannungsverstärkung. Bricht die Spannung bereits am Detektor ein, lohnt sich zuerst eine hochohmige Eingangsstufe. Wird der Ton vor allem bei lauten Silben unsauber, untersuche zusätzlich den Aussteuerbereich.

Diese drei Fälle können gemeinsam auftreten. Beginne dort, wo sich die erste deutliche Abweichung zeigt. Ein späterer Verstärker kann eine durch Übersteuerung verlorene Signalform nicht wiederherstellen.

#### Lernlabor F11 · Ein Puffer für den Detektor

<div class="fet-lab" data-lab="F11"></div>

!!! question "Selbsttest"
    Eine Quelle mit 10 kΩ Innenwiderstand soll mindestens 95 Prozent ihrer Leerlaufspannung behalten. Wie gross muss der rein ohmsche Eingang mindestens sein?

??? success "Lösung anzeigen"
    Von 100 Spannungsteilen dürfen 5 am Innenwiderstand abfallen. Die Last braucht daher das 95/5-Fache, also das 19-Fache von 10 kΩ. Mit 190 kΩ erreichst du genau 95 Prozent.

## Weiter

Die Reihe geht weiter mit Zeit, Audio und Netzteil: [FET 4](fet-4-zeit-audio-netzteil.md). Zurück zu [FET 2](fet-2-kenngroessen.md) oder zur [Übersicht der Freiwilligen Vertiefungen](vertiefungen.md).

!!! question "Deine Meinung zählt"
    Hilft dir diese Form des Übens? Schreib mir: [hamradio@sauder.ch](mailto:hamradio@sauder.ch?subject=R%C3%BCckmeldung%20FET%203%20(Beta)).
