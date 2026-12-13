---
title: "FET 1: Grundlagen (Beta)"
description: "Beta: Feldeffekttransistoren von Grund auf. Spannung messen, Gate, Drain und Source, JFET und MOSFET, Kennlinien lesen. Mit Übungen am Bildschirm."
kennung: FET-1
---

# FET 1: Grundlagen (Beta)

<small>Kennung FET-1 · Kapitel 01 bis 05 · Elektronik am Funkplatz, Ausgabe 2027</small>

!!! warning "Beta, erste Lesefassung"
    Das ist eine freiwillige Vertiefung über den Prüfungsstoff hinaus. Einzelne Grundlagen daraus (Spiegelfrequenz, Innenwiderstand, Filter, Dezibel) kommen auch im Fragenkatalog und in der Formelsammlung vor. Die Übungen sind vereinfachte Lernmodelle mit Beispielwerten. Wo ein Aufbau auf dem Breadboard vorkommt, steht er in der [Werkstatt](fet-werkstatt.md) (Beta, noch nicht erprobt).

Wie kann ein Empfänger leiser werden, obwohl du nur ein Kabel eingesteckt hast? Mit dieser Frage beginnt der Weg vom ersten Spannungsvergleich bis zur Auswahl einer passenden Schaltung. Diese Seite deckt die ersten fünf Kapitel ab. Vorwissen: [HB3 Lektion 4, Spannung, Strom, Widerstand](../hb3/kurs/04-spannung-strom-widerstand.md) und [HB3 Lektion 12, Der Transistor](../hb3/kurs/12-transistor.md).

!!! tip "So arbeitest du mit dieser Seite"
    Halte bei jeder Messaufgabe kurz inne. Schreib zuerst auf, was du erwartest und zwischen welchen Punkten du messen würdest. Vergleiche erst danach mit der Erklärung. Alle Zahlenbeispiele sind Rechenbeispiele oder Modellwerte, sofern sie nicht ausdrücklich als Datenblattangaben bezeichnet sind.

## 01 · Warum ein FET am Funkplatz? { #fet-01 }

<small>Kennung FET-01</small>

Auf dem Tisch steht ein kleiner Empfänger. An einer Buchse soll sich der Ton aufnehmen lassen. Du steckst das Kabel ein, und auf einmal hörst du die Station kaum noch. Beim Herausziehen ist sie sofort wieder da. Was hat das Kabel mit dem Empfang zu tun?

### 01.01 · Die ersten zwei Messpunkte

Bevor wir das Gehäuse öffnen, üben wir eine Messung, die uns durch die ganze Reihe begleitet. Stell dir eine Batterie mit 5 Volt vor. An ihrem Minuspol befestigst du die schwarze Spitze des Voltmeters. Die rote berührt den Pluspol. Auf der Anzeige steht 5 V. Nun lässt du die rote Spitze liegen und setzt die schwarze ebenfalls an den Pluspol. Die Anzeige fällt auf null. Die Batterie hat sich dabei keineswegs entladen.

Das Gerät vergleicht zwei Punkte. Es zeigt an, um wie viel das elektrische Potential am roten Anschluss höher ist als am schwarzen. Vertauschst du die Anschlüsse, wird aus +5 V der Wert −5 V. Die Zahl beschreibt also auch eine Richtung.

In einem Schaltbild wählen wir einen gemeinsamen Bezugspunkt, die **Masse**. Wir geben ihm den Wert 0 V. Die Aussage «Hier liegen 3 V» meint gewöhnlich «zwischen diesem Punkt und Masse». An einem batteriebetriebenen Gerät kann diese Masse ohne Verbindung zum Erdboden auskommen.

### 01.02 · Geschichte des Feldeffekts

Das Problem an der Tonbuchse hätten Funkbegeisterte schon vor hundert Jahren verstanden. Ein empfindlicher Detektor liefert eine kleine Spannung. Sobald der Kopfhörer viel Strom fordert, bricht sie ein. Die frühen Röhrenempfänger zeigten einen Ausweg. Am Steuergitter konnte ein schwaches Signal einen wesentlich grösseren Strom beeinflussen. Die Energie für den Lautsprecher kam aus der Versorgung.

In den 1920er-Jahren beschrieb Julius Edgar Lilienfeld in Patenten, wie ein elektrisches Feld die Leitfähigkeit eines festen Materials beeinflussen könnte. Zwischen einer Idee auf Papier und einem zuverlässigen Bauteil lag eine schwierige Aufgabe. Die Oberfläche des Halbleiters musste so beherrschbar werden, dass das Feld im gewünschten Bereich wirkte.

1960 stellten Mohamed Atalla und Dawon Kahng einen funktionsfähigen MOS-Transistor öffentlich vor. Ein Einsatzgebiet des Feldeffekttransistors ist die Eingangsstufe eines Empfängers. Heute begegnet er dir zusätzlich im Display, in der Stromversorgung und zu Millionen in digitalen Schaltungen.

### 01.03 · Steuerleistung und Eingangsbelastung

Was geschieht an unserer Buchse? Denk dir im Empfänger eine ideale Signalquelle und einen Widerstand in Reihe. Dieser **Innenwiderstand** ist ein Modell dafür, dass die Quelle unter Last nachgibt. Du wirst ihn im geöffneten Gerät oft vergeblich als einzelnes Bauteil suchen.

Ein Empfänger liefert ohne Last 100 Millivolt. Das sind 0,1 Volt. Sein Innenwiderstand beträgt 10 Kiloohm, also 10 000 Ohm. Schliesst du einen Eingang mit ebenfalls 10 Kiloohm an, teilen sich die zwei gleichen Widerstände die Spannung. An der Buchse bleiben 50 Millivolt. Das Gerät, das den Ton aufnehmen soll, hat das Signal selbst verändert.

Ein FET kann mit sehr wenig Eingangsstrom auskommen. Als erste Stufe eines **Puffers** nimmt er dem Detektor einen grossen Teil dieser Belastung ab. Woher der Strom für den nachfolgenden Eingang kommt, untersuchen wir in [Kapitel 14](fet-3-empfangstechnik.md#fet-14).

<figure markdown="span">
  ![Zwei gleiche Widerstände teilen die Tonspannung. Zwischen Ausgang und Rückleitung bleiben 50 mV.](../assets/images/fet/01.svg){ loading=lazy }

  <figcaption>Abb. 1 · Zwei gleiche Widerstände teilen die Tonspannung. Zwischen Ausgang und Rückleitung bleiben 50 mV.</figcaption>
</figure>

### 01.04 · Elektrisches Feld und Leitfähigkeit

Eine Spannung zwischen zwei Elektroden erzeugt ein elektrisches Feld. Bewegliche elektrische Ladungen erfahren darin eine Kraft. Mit der passenden Anordnung lässt sich ihre Verteilung in einem dünnen Stück Halbleitermaterial verändern. Dieser Bereich ist der **Kanal**.

Bei derselben Spannung entlang des Kanals fliesst mehr Strom, wenn sich darin mehr bewegliche Ladungsträger am Transport beteiligen können. Werden sie aus einem Teil des Kanals verdrängt, wird der leitende Querschnitt kleiner. Genau darin steckt der Name Feldeffekttransistor, kurz FET.

Für den Anfang genügt ein Vergleich. Ein mechanischer Schalter kennt zwei vorgesehene Stellungen. Die Leitfähigkeit eines Transistors lässt sich über einen weiten Bereich verändern. Nutzen wir nur die beiden Enden, entsteht ein elektronischer Schalter. Nutzen wir kleine Änderungen dazwischen, kann eine Verstärkerstufe entstehen.

### 01.05 · Gate, Drain und Source

**Gate** heisst die Steuerelektrode. **Source** und **Drain** sind die beiden Anschlüsse des Kanals. In dieser Reihe schreiben wir dafür G, S und D. Ein tiefgestelltes Buchstabenpaar liest du wie die beiden Farben am Voltmeter. Bei \(U_{GS}\) gehört Rot ans Gate und Schwarz an Source.

Nimm die Stationsanzeige, die du später in der Werkstatt aufbaust. Vom Pluspol führt der Weg über einen Widerstand und die Leuchtdiode zum Drain. Vom Source geht es zurück zum Minuspol. Das ist der Weg des technischen Stroms bei eingeschalteter Anzeige. Die Steuerleitung kommt von der Seite ans Gate. Sie führt den LED-Strom nicht.

Bei einem konkreten Bauteil musst du zwei Zeichnungen lesen. Das Schaltzeichen erklärt die elektrische Funktion. Die Gehäusezeichnung sagt, welches Bein du anfassen musst. Prüfe insbesondere, ob du von oben oder von unten auf das Gehäuse blickst. Ein spiegelverkehrt gelesener Anschlussplan ist eine häufige Ursache für einen stummen Versuchsaufbau.

#### Lernlabor F01 · Wo liegen die 5 Volt?

<div class="fet-lab" data-lab="F01"></div>

#### Lernlabor F10 · Warum wird der Empfang leiser?

<div class="fet-lab" data-lab="F10"></div>

!!! question "Selbsttest"
    An Gate und Source misst du je 4 V gegen Masse. Wie viel zeigt ein Voltmeter mit Rot an G und Schwarz an S?

??? success "Lösung anzeigen"
    4 V minus 4 V ergibt 0 V. Ob der FET dabei leitet, hängt vom Typ ab. Genau das untersuchen wir als Nächstes.


## 02 · Vom Atom zum steuerbaren Kanal { #fet-02 }

<small>Kennung FET-02</small>

Warum kann man Strom durch ein Stück Silizium steuern, während ein Kupferdraht daneben kaum auf dieselbe Steuerspannung reagiert? Betrachte zuerst, was sich im Material überhaupt bewegen kann.

### 02.01 · Dotierung und Ladungsträger

In einem reinen Siliziumkristall teilen sich benachbarte Atome Elektronen. Bei Raumtemperatur kann sich gelegentlich ein Elektron aus einer Bindung lösen. Zurück bleibt eine freie Stelle. Springt ein benachbartes Elektron hinein, entsteht die Lücke einen Platz weiter. Die Lücke bewegt sich scheinbar entgegen der Bewegung der Elektronen. Wir behandeln sie als positiven Ladungsträger und nennen sie **Loch**.

Mit kleinen Mengen gezielt ausgewählter Fremdatome lässt sich die Zahl der verfügbaren Ladungsträger ändern. Das nennt man **Dotierung**. Phosphor stellt im Silizium leicht ein zusätzliches Elektron zur Verfügung. Es entsteht n-leitendes Material. Bor begünstigt die Entstehung von Löchern. Es entsteht p-leitendes Material.

Das n bedeutet keineswegs, dass ein ganzes Stück Silizium am Minuspol hängt. Die ortsfesten Ladungen der eingebauten Atome und die beweglichen Ladungen gleichen sich im Innern weitgehend aus.

### 02.02 · p-Kanal und Schichtfolge

Stell dir einen schmalen p-leitenden Streifen vor. An den beiden Enden sitzen Kontakte für Source und Drain. Von den Seiten reichen n-leitende Gebiete an den Streifen heran. Sie bilden das Gate eines vereinfachten p-Kanal-Sperrschichttransistors.

Der Name **p-Kanal** bezieht sich auf den Streifen zwischen Source und Drain. Die seitlichen Gategebiete sind entgegengesetzt dotiert. Diese Unterscheidung hilft, wenn du später eine Schnittzeichnung vor dir hast. Suche zuerst die Strecke, die den Laststrom tragen soll. Erst danach fragst du nach dem Gate.

Im üblichen Betrieb dieses JFET liegt Drain negativer als Source. Ein gegenüber Source positives Gate kann den leitenden Bereich einengen. Beim n-Kanal-Typ drehen wir die Vorzeichen um.

### 02.03 · n-Kanal und Polarität

Beim n-Kanal-JFET besteht die Strombahn aus n-leitendem Material. Die seitlichen Gategebiete sind p-leitend. Wir verbinden Source mit Masse und legen Drain über einen Widerstand an eine positive Versorgung. Elektronen wandern im Kanal in Richtung Drain. Die technische Stromrichtung verläuft von Drain nach Source.

Warum verwenden wir zwei Richtungen? Die technische Stromrichtung wurde als Bewegungsrichtung positiver Ladung festgelegt. Ein negatives Elektron transportiert bei Bewegung in Gegenrichtung denselben elektrischen Strom. Wenn du mit Spannungspfeilen und Widerständen rechnest, bleib durchgehend bei der technischen Stromrichtung.

Für die nächsten Kapitel merken wir uns nur eine Polarität. Beim n-Kanal-JFET machen wir das Gate gegenüber Source negativer, um den Strom zu verringern.

### 02.04 · Sperrschicht und Raumladungszone

An der Grenze zwischen p- und n-Material bewegen sich zunächst Elektronen und Löcher über die Grenze und rekombinieren. In der Umgebung bleiben elektrisch geladene, ortsfeste Atome zurück. Ihr Feld wirkt der weiteren Ausbreitung entgegen. In dieser **Raumladungszone** gibt es nur wenige frei bewegliche Ladungsträger.

Wie bei einer Diode können wir den Übergang in Sperrrichtung betreiben. Das äussere Feld verstärkt dann das innere Feld. Die Raumladungszone wird breiter. Beim JFET ragt sie von den Seiten in den Kanal hinein. Für den Strom bleibt weniger leitendes Material übrig.

Beachte, was sich an der Zeichnung verändert. Die Grenze zwischen den beiden Dotierungen bleibt an derselben Stelle. Die Grenze des gut leitenden Bereichs verschiebt sich. Ein Transistor kommt dabei ohne bewegliche mechanische Teile aus.

<figure markdown="span">
  ![Vereinfachter n-Kanal-JFET. Der leitende Bereich zwischen den Sperrschichten wird enger.](../assets/images/fet/02.svg){ loading=lazy }

  <figcaption>Abb. 2 · Vereinfachter n-Kanal-JFET. Der leitende Bereich zwischen den Sperrschichten wird enger.</figcaption>
</figure>

#### Lernlabor F02 · Wer schaltet die Anzeige?

<div class="fet-lab" data-lab="F02"></div>

!!! question "Selbsttest"
    Ein n-Kanal-JFET hat Source auf 2 V und Gate auf 0 V. In welcher Richtung wirkt das Gate?

??? success "Lösung anzeigen"
    \(U_{GS}\) beträgt −2 V. Der Gateübergang ist in Sperrrichtung vorgespannt. Gegenüber \(U_{GS}\) gleich null wird der leitende Kanal enger.


## 03 · Den JFET verstehen { #fet-03 }

<small>Kennung FET-03</small>

Du drehst die Drainspannung höher. Zunächst wächst der Strom deutlich. Dann bewegt sich die Stromanzeige kaum noch, obwohl weiterhin mehrere Milliampere fliessen. Der Ausdruck «Abschnürung» führt hier leicht auf eine falsche Spur.

### 03.01 · Wirkung der Drainspannung

Wir verbinden das Gate eines n-Kanal-JFET mit Source. Beide liegen bei 0 V. Am Drain stellen wir zunächst eine kleine positive Spannung ein. Entlang des Kanals steigt das Potential von Source nach Drain. Das Gate behält überall seine 0 V.

Denke dir zwei Messpunkte direkt im Kanal. Am ersten liegt das Material auf 0,2 V, am zweiten auf 1,8 V. Gegenüber dem ersten Punkt hat das Gate −0,2 V, gegenüber dem zweiten bereits −1,8 V. Nahe Drain ist die Sperrwirkung also stärker. Der Kanal verjüngt sich zum Drain hin.

Damit lässt sich ein scheinbarer Widerspruch erklären. Die äussere Gate-Source-Spannung hat sich nicht geändert. Trotzdem hat die Erhöhung der Drainspannung die Form des leitenden Kanals verändert.

### 03.02 · Abschnürung und Sättigung

Bei einer bestimmten Drainspannung wird der gut leitende Kanal am drainseitigen Ende sehr schmal. Die zusätzliche Spannung fällt nun vor allem an einer kurzen Zone mit starkem Feld ab. Ladungsträger, die dort ankommen, werden durch diese Zone zum Drain transportiert. Der Strom bleibt erhalten.

Auf dem Diagramm steigt die Kurve zuerst steil. Hinter dem Knick verläuft sie viel flacher. Wir sprechen vom **Sättigungsbereich**. Ein realer JFET zeigt meist noch einen kleinen Anstieg. Genau deshalb hat eine reale Stromquelle mit FET einen endlichen Ausgangswiderstand.

Stell dir zwei Messungen vor. Bei 5 V fliessen 3,0 mA, bei 7 V sind es 3,1 mA. Die Änderung beträgt nur 0,1 mA. Die Stromanzeige selbst steht aber deutlich über null. Wer nur auf die kleine Änderung achtet, verwechselt einen nahezu konstanten Strom mit einem ausgeschalteten Transistor.

<figure markdown="span">
  ![Idealisiertes JFET-Modell. Die flachen Kurvenstücke liegen bei unterschiedlichen Strömen. Nur die unterste Kurve zeigt den gesperrten Kanal.](../assets/images/fet/03.svg){ loading=lazy }

  <figcaption>Abb. 3 · Idealisiertes JFET-Modell. Die flachen Kurvenstücke liegen bei unterschiedlichen Strömen. Nur die unterste Kurve zeigt den gesperrten Kanal.</figcaption>
</figure>

### 03.03 · Sperren durch das Gate

Jetzt ändern wir den Versuch. Die Drainspannung bleibt konstant. Das Gate wird gegenüber Source schrittweise negativer. Die Sperrschichten wachsen nun auch dort, wo der Kanal beginnt. Immer weniger Ladungsträger gelangen in die Strombahn. Bei ausreichend negativer Gatespannung sinkt der Drainstrom bis auf einen kleinen Rest.

Das Datenblatt bezeichnet eine unter festgelegten Bedingungen gemessene Abschaltspannung häufig mit **\(V_{GS(off)}\)**. Die Angabe gehört zu einem kleinen Prüfstrom. Wo genau dieser Punkt liegt, kann selbst bei Bauteilen mit gleicher Aufschrift merklich schwanken.

Zwei Kurven erzählen also verschiedene Geschichten. Auf der Ausgangskennlinie veränderst du die Drainspannung. Auf der Übertragungskennlinie veränderst du die Gatespannung. Lies vor jeder Deutung die waagrechte Achse und suche die Grösse, die konstant gehalten wurde.

### 03.04 · Ohmscher Bereich und Durchbruch

Ganz links im Kennlinienfeld verhält sich der JFET bei kleinen Drainspannungen ungefähr wie ein Widerstand. Verdoppeln wir dort die Spannung, verdoppelt sich näherungsweise der Strom. Ein anderes Gatepotential verändert die Steigung und damit den Widerstand. Bei kleinen Tonsignalen lässt sich das beispielsweise für einen einstellbaren Abschwächer nutzen.

Am anderen Ende des zulässigen Spannungsbereichs wird das elektrische Feld so gross, dass der gesperrte Übergang in den Durchbruch geraten kann. Dann steigt der Strom stark. Diese Grenze markieren wir in der Theorie. Für den Lernversuch endet die Kurve vorher.

Eine sprachliche Falle bleibt. In der Verstärkertechnik ist der Sättigungsbereich des FET oft erwünscht. Beim vollständig eingeschalteten MOSFET als verlustarmem Schalter suchen wir dagegen einen kleinen Spannungsabfall im ohmschen Bereich. Das Wort Sättigung hat beim Bipolartransistor im Schaltbetrieb eine andere Bedeutung.

#### Lernlabor F04 · Sind alle FET bei null Volt aus?

<div class="fet-lab" data-lab="F04"></div>

!!! question "Selbsttest"
    Du hältst \(U_{GS}\) konstant und erhöhst \(U_{DS}\). Der Strom bleibt bei ungefähr 4 mA. Welche zweite Messung zeigt, wie der JFET sperrt?

??? success "Lösung anzeigen"
    Halte nun \(U_{DS}\) konstant und mache \(U_{GS}\) beim n-Kanal-JFET negativer. Beobachte den Strom selbst. Erst wenn er auf einen kleinen Rest sinkt, ist der Kanal praktisch gesperrt.


## 04 · Was das isolierte Gate verändert { #fet-04 }

<small>Kennung FET-04</small>

Das Kabel am Gate ist abgezogen. Die LED brennt trotzdem weiter. Ein zweiter Aufbau mit demselben Transistortyp verhält sich anders. Die Erklärung liegt in einer sehr dünnen Isolationsschicht.

### 04.01 · MOSFET, Anreicherung und Verarmung

Ein n-Kanal-JFET führt bei \(U_{GS}\) gleich null bereits Strom, sofern eine passende Drainspannung anliegt. Bei einem häufig verwendeten n-Kanal-MOSFET für Schaltaufgaben musst du erst eine positive Gate-Source-Spannung anlegen. Der leitfähige Kanal entsteht mit zunehmender Ansteuerung. Dieser Typ heisst **Anreicherungstyp** oder selbstsperrender MOSFET.

Es gibt auch MOSFET mit einem bereits vorhandenen Kanal. Bei einem n-Kanal-Verarmungstyp kannst du ihn durch eine negative Gatespannung schwächen oder durch eine positive verstärken. Die Angabe MOSFET beschreibt also noch nicht, was bei null Volt geschieht.

| Bauteil mit n-Kanal | Bei \(U_{GS}\) = 0 V und positiver Drainspannung | Weniger Strom durch |
|---|---|---|
| JFET | leitend | negativeres Gate |
| MOSFET, Verarmungstyp | leitend | negativeres Gate |
| MOSFET, Anreicherungstyp | praktisch gesperrt | Rückkehr von positiver Ansteuerung zu 0 V |

### 04.02 · Substrat, Oxid und Gateelektrode

Ein vereinfachter n-Kanal-MOSFET besitzt zwei stark n-dotierte Gebiete in einem p-leitenden Grundkörper. Dazwischen liegt an der Oberfläche ein isolierender Film. Darüber sitzt die leitende Gateelektrode. Der historische Name MOS steht für Metall, Oxid und Halbleiter. Die tatsächlichen Materialien moderner Bauelemente können davon abweichen.

Ein positives Gate verdrängt zunächst Löcher von der Oberfläche. Bei genügend starkem Feld sammeln sich dort Elektronen. Es bildet sich eine dünne n-leitende Verbindung zwischen Source und Drain. Weil sich der vorherrschende Ladungsträgertyp an der Oberfläche umkehrt, heisst dieser Vorgang **Inversion**.

Der Isolator trennt das Gate elektrisch vom Kanal. Das Feld wirkt durch ihn hindurch. Eine dauernde Zufuhr von Elektronen durch die Isolationsschicht ist für die Steuerung nicht erforderlich.

<figure markdown="span">
  ![Schnittmodell eines leitenden n-Kanal-MOSFET. Unter dem dunkelblauen Gate liegen Isolator (gelb) und Inversionskanal (orange).](../assets/images/fet/04.svg){ loading=lazy }

  <figcaption>Abb. 4 · Schnittmodell eines leitenden n-Kanal-MOSFET. Unter dem dunkelblauen Gate liegen Isolator (gelb) und Inversionskanal (orange).</figcaption>
</figure>

### 04.03 · Kontaktierung, Diffusion und Kanalbildung

Wie entstehen nebeneinander Bereiche mit verschiedenen Eigenschaften? Eine lichtempfindliche Schicht wird durch ein Muster belichtet. Nach der Entwicklung liegen ausgewählte Flächen frei. Durch solche Fenster können beispielsweise Fremdatome eingebracht werden. Bei der Diffusion verteilen sie sich durch Wärmebewegung. Bei der Ionenimplantation werden geladene Atome gezielt ins Material eingebracht.

Kontaktflächen verbinden die Halbleitergebiete mit der Metallverdrahtung. Eine Isolationsschicht an der richtigen Stelle ermöglicht die Steuerung. Eine unerwünschte Schicht unter einem Kontakt würde dagegen den Stromweg behindern. Darum sind die Lage der Schichten und die Behandlung der Oberfläche so wichtig.

In älteren Texten begegnet dir MNS für Metall, Nitrid und Halbleiter. Die Buchstaben beschreiben einen anderen Schichtaufbau. Für die erste Orientierung fragst du auch dort, welche Elektrode das Feld erzeugt und wo sich der Kanal bildet.

### 04.04 · Spannung zwischen Gate und Source

Eine Kollegin misst am Gate 3 V. Du misst am Source 2 V. Beide benutzen denselben Massepunkt. Die Steuerspannung ist die Differenz.

\[
U_{GS} = U_G - U_S = 3\ \mathrm{V} - 2\ \mathrm{V} = 1\ \mathrm{V}
\]

Hebst du beide Potentiale um 1 V an, erhältst du 4 V minus 3 V. Der Unterschied bleibt derselbe. Genau das kannst du direkt messen, indem du die schwarze Spitze an Source setzt.

Ein p-Kanal-MOSFET auf der positiven Versorgungsseite macht den Nutzen dieser Rechnung besonders deutlich. Liegt Source auf 5 V und das Gate ebenfalls auf 5 V, beträgt \(U_{GS}\) null. Ziehst du das Gate auf 0 V, beträgt \(U_{GS}\) jetzt −5 V. Ob dies zum gewünschten Strom passt, klärt das Datenblatt des gewählten Typs.

### 04.05 · Gate-Ladung und Pull-down

Zwei leitende Flächen mit einer isolierenden Schicht dazwischen bilden einen Kondensator. Am MOSFET muss die Steuerquelle Ladung auf das Gate bringen, bevor sich die gewünschte Spannung einstellt. Beim Abschalten muss sie diese Ladung wieder abführen.

Ein abgezogener Draht lässt das Gate elektrisch offen. Ladung kann zunächst zurückbleiben. Schon die Nähe deiner Hand oder der Anschluss eines Messgeräts kann den Zustand verändern. Eine zuverlässig ausgeschaltete Anzeige braucht einen definierten Weg zurück zum Sourcepotential.

Im Versuch [P01 der Werkstatt](fet-werkstatt.md#p01) übernimmt ein Widerstand von 100 kΩ diese Aufgabe. Beim Einschalten liegen 5 V über ihm. Der Strom beträgt 5 V geteilt durch 100 000 Ω, also 50 µA. Beim Abziehen der Steuerleitung entlädt er das Gate. Dieser **Pull-down** gehört zum Steuerzweig. Der zweite Widerstand im Aufbau schützt die LED vor zu viel Strom.

#### Lernlabor F03 · Die Steuerspannung richtig messen

Diese Übung steht auf einer eigenen Seite: [FET: Steuerspannung messen (Beta)](fet-steuerspannung.md). Dort misst du mit einem virtuellen Voltmeter und liest einen Datenblattauszug.

!!! question "Selbsttest"
    Die Anzeige geht genau dann aus, wenn du das Messgerät zwischen Gate und Source anschliesst. Was könnte fehlen?

??? success "Lösung anzeigen"
    Der Eingangswiderstand des Messgeräts kann ein zuvor offenes Gate entladen. Prüfe zuerst, ob der Pull-down tatsächlich Gate und Source verbindet. Das beobachtete Verhalten ist ein Hinweis, kein Beweis für einen defekten FET.


## 05 · Kennlinien am Bildschirm und am Messplatz { #fet-05 }

<small>Kennung FET-05</small>

Das Datenblatt verspricht einen kleinen Widerstand. Im eigenen Aufbau wird der Transistor warm. Bevor du ein anderes Bauteil bestellst, lies die kleinen Angaben rechts neben dem Zahlenwert.

### 05.01 · Ausgangskennlinienfeld

Lege in Gedanken fünf Übertragungsversuche übereinander. Für jede feste Steuerspannung veränderst du \(U_{DS}\) und notierst den Drainstrom. So erhältst du ein **Ausgangskennlinienfeld**. Jede Linie gehört zu einem anderen Wert von \(U_{GS}\).

Willst du wissen, wie der Strom bei 4 V Drainspannung von der Ansteuerung abhängt, ziehst du eine senkrechte Linie bei 4 V. An jedem Schnittpunkt liest du den Strom und die Beschriftung der betreffenden Kurve ab. Überträgst du diese Werte in ein neues Diagramm mit \(U_{GS}\) auf der waagrechten Achse, entsteht die Übertragungskennlinie.

Das ist dieselbe Sammlung von Messwerten, aus zwei Richtungen betrachtet. Dieser Zusammenhang ist hilfreich, wenn ein Datenblatt nur eines der beiden Diagramme enthält. Bleib beim Ablesen innerhalb des tatsächlich gezeichneten Bereichs.

### 05.02 · Kapazität als Funktion der Spannung

Wie viel Ladung muss die Steuerung bewegen? Ein Kondensator mit unveränderlicher Kapazität von 1 nF benötigt für eine Spannungsänderung von 5 V eine Ladung von 5 nC. Das kleine n steht für ein Milliardstel. C ist hier die Einheit Coulomb.

Bei einem MOSFET verändern sich die elektrischen Verhältnisse im Halbleiter während des Schaltens. Besonders die Kopplung zwischen Gate und Drain kann stark von der Drainspannung abhängen. In einer Kapazitätskurve ist die waagrechte Achse deshalb oft eine Spannung. Auf der senkrechten Achse stehen Pikofarad oder Nanofarad.

Für die Auswahl eines Treibers ist die **Gateladung** \(Q_{G}\) unter vergleichbaren Betriebsbedingungen häufig hilfreicher. Müssen 10 nC in 1 µs übertragen werden, braucht es im Mittel 10 mA während dieses Vorgangs. Das erklärt, warum eine langsame Anzeige weniger anspruchsvoll ist als ein schnell getakteter Wandler.

### 05.03 · Gateoxid, statische Ladung und Schutzdioden

Die Isolationsschicht am Gate ist sehr dünn. Eine geringe Ladungsmenge kann an einer kleinen Kapazität eine hohe Spannung erzeugen. Rechne das ideale Beispiel rückwärts. 10 nC auf 100 pF ergeben 100 V. Das ist eine Modellrechnung für einen isolierten Knoten und keine zulässige Gatespannung.

Auf dem Arbeitstisch hilft eine geeignete Arbeitsfläche für elektrostatisch empfindliche Bauteile. Lass den Transistor bis zum Einsatz in seiner vorgesehenen Verpackung und fasse ihn am Gehäuse an. Stecke ihn bei abgeschalteter Versorgung ein. Eingebaute Schutzstrukturen haben begrenzte Fähigkeiten.

Ein historischer Doppelgate-MOSFET hat zwei Steuerelektroden. Ein Empfangssignal kann an der ersten anliegen, während die zweite die Verstärkung beeinflusst. Für jede Elektrode sind die zulässigen Potentiale separat zu prüfen. Die beiden Gates erfüllen eine andere Aufgabe als zwei parallel angeschlossene Gehäusepins.

### 05.04 · Vom Grenzwert zum garantierten Betrieb

Die Zeile **\(V_{GS(th)}\)** nennt die Schwellspannung. Suche daneben den Prüfstrom. Wenn dort beispielsweise 250 µA stehen, weisst du, unter welcher Bedingung der Hersteller das beginnende Leiten erfasst hat. Eine Lampe mit 100 mA benötigt bereits das Vierhundertfache dieses Prüfstroms.

Vergleiche zwei fiktive Angebote. Typ A verspricht höchstens 0,10 Ω bei 10 V Gateansteuerung. Typ B verspricht höchstens 0,20 Ω bei 3,3 V. Dein Steuerausgang liefert unter den betrachteten Bedingungen 3,3 V. Nur für B liegt hier eine passende Zusicherung vor. Beim gewünschten Strom von 0,1 A ergeben sich mit 0,20 Ω höchstens 0,02 V Spannungsabfall unter diesen Prüfbedingungen.

Prüfe anschliessend, ob die Ansteuerung im ungünstigsten Fall wirklich diesen Wert erreicht. Achte auf die Temperatur, das Gehäuse und den zulässigen Betriebsbereich. Die fetten Zahlen auf der ersten Seite können zu ganz verschiedenen Prüfbedingungen gehören.

### 05.05 · Bauteile vermessen statt abschreiben

Beim ersten eigenen Kennlinienversuch reicht eine kleine Tabelle. Sie zwingt dich zu einer Entscheidung, die ein automatisches Messgerät leicht verbirgt. Welche Grösse hältst du wirklich konstant?

| \(U_{GS}\) | Gemessenes \(U_{DS}\) | \(I_{D}\) im Lehrmodell | Beobachtung |
|---|---|---|---|
| 1 V | 5 V | 0 mA | unter der Modellschwelle |
| 2 V | 5 V | 1 mA | erster sichtbarer Punkt |
| 3 V | 5 V | 4 mA | Zuwachs um 3 mA |
| 4 V | 5 V | 9 mA | Zuwachs um 5 mA |

Bei einer realen Reihenschaltung mit einem Drainwiderstand sinkt die Drainspannung, sobald der Strom wächst. Die konstante Einstellung am Netzgerät genügt also noch nicht für diese Messreihe. Miss \(U_{DS}\) direkt am Transistor. Wenn sich der Wert ändert, notiere ihn. Du hast dann wertvolle Messpunkte des gesamten Aufbaus gewonnen.

Das ist die Ausgangsfrage für das Projekt [P04 in der Werkstatt](fet-werkstatt-p04.md). Ein späterer Kennlinienschreiber muss die tatsächlichen Spannungen und den Strom gemeinsam erfassen. Die Software darf eine Sollspannung nicht ungeprüft als Messwert eintragen.

<figure markdown="span">
  ![Übertragungskennlinie des MOSFET-Lehrmodells bei fester Drainspannung. Die Punkte entsprechen der Tabelle.](../assets/images/fet/05.svg){ loading=lazy }

  <figcaption>Abb. 5 · Übertragungskennlinie des MOSFET-Lehrmodells bei fester Drainspannung. Die Punkte entsprechen der Tabelle.</figcaption>
</figure>

#### Lernlabor F05 · Eine Kennlinie lesen

<div class="fet-lab" data-lab="F05"></div>

!!! question "Selbsttest"
    Aus den Tabellenwerten wächst der Strom erst um 3 mA und dann um 5 mA. Ist das ein Widerspruch, obwohl die Spannung jeweils um 1 V steigt?

??? success "Lösung anzeigen"
    Die Kennlinie ist gekrümmt. Gleiche Spannungsschritte erzeugen an verschiedenen Arbeitspunkten unterschiedliche Stromänderungen. Kapitel 7 in [FET 2](fet-2-kenngroessen.md#fet-07) gibt diesem Verhalten eine messbare Grösse.

## Weiter

Die Reihe geht weiter mit den Kenngrössen, dem Arbeitspunkt und der Temperatur: [FET 2: Kenngrössen und Arbeitspunkt](fet-2-kenngroessen.md). Zurück zur [Übersicht der Freiwilligen Vertiefungen](vertiefungen.md).

!!! question "Deine Meinung zählt"
    Hilft dir diese Form des Übens? Schreib mir: [hamradio@sauder.ch](mailto:hamradio@sauder.ch?subject=R%C3%BCckmeldung%20FET%201%20(Beta)).
