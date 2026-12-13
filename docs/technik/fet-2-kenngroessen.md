---
title: "FET 2: Kenngrössen und Arbeitspunkt (Beta)"
description: "Beta: Dünnschichttransistoren, Steilheit, Einschaltwiderstand, Arbeitspunkt, Temperatur und Verlustleistung beim Feldeffekttransistor. Mit Übungen am Bildschirm."
kennung: FET-2
---

# FET 2: Kenngrössen und Arbeitspunkt (Beta)

<small>Kennung FET-2 · Kapitel 06 bis 09 · Elektronik am Funkplatz, Ausgabe 2027</small>

!!! warning "Beta, erste Lesefassung"
    Das ist eine freiwillige Vertiefung über den Prüfungsstoff hinaus. Einzelne Grundlagen daraus (Spiegelfrequenz, Innenwiderstand, Filter, Dezibel) kommen auch im Fragenkatalog und in der Formelsammlung vor. Die Übungen sind vereinfachte Lernmodelle mit Beispielwerten. Wo ein Aufbau auf dem Breadboard oder ein Projekt vorkommt, steht es in der [Werkstatt](fet-werkstatt.md) (Beta, noch nicht erprobt).

Auf dem Bildschirm deines Empfängers bleibt ein heller Punkt sichtbar, während die Elektronik längst die nächste Bildzeile ansteuert. Ein winziger Transistor und eine gespeicherte Ladung machen das möglich. Diese Seite führt von dort zu den Kenngrössen, die ein FET beschreiben, und zum Arbeitspunkt. Vorwissen: [FET 1: Grundlagen](fet-1-grundlagen.md).

!!! tip "So arbeitest du mit dieser Seite"
    Halte bei jeder Messaufgabe kurz inne. Schreib zuerst auf, was du erwartest und zwischen welchen Punkten du messen würdest. Vergleiche erst danach mit der Erklärung. Alle Zahlenbeispiele sind Rechenbeispiele oder Modellwerte, sofern sie nicht ausdrücklich als Datenblattangaben bezeichnet sind.

## 06 · Dünnschichttransistoren auf neuen Trägern { #fet-06 }

<small>Kennung FET-06</small>

Auf dem Bildschirm deines Empfängers bleibt ein heller Punkt sichtbar, während die Elektronik längst die nächste Bildzeile ansteuert. Ein winziger Transistor und eine gespeicherte Ladung machen das möglich.

### 06.01 · Aufbau eines TF-FET

Im bisherigen Schnittbild bildete ein Stück Halbleitermaterial den Grundkörper. Bei einem **Dünnschichttransistor**, englisch Thin Film Transistor oder TFT, entsteht die aktive Halbleiterschicht auf einem Träger. Dieser Träger kann beispielsweise Glas sein. Er sorgt für mechanischen Halt und muss selbst keinen Kanal bereitstellen.

Suche in Gedanken die bekannten drei Anschlüsse. Source und Drain berühren die aktive Schicht. Das Gate ist durch ein Dielektrikum, eine elektrisch isolierende Schicht, von ihr getrennt. Je nach Fertigungsverfahren liegt es oberhalb oder unterhalb des Kanals. Für die Funktion bleibt entscheidend, dass sein Feld die Ladungsverteilung in der dünnen Schicht verändert.

Damit lässt sich eine grosse Fläche mit vielen kleinen Schaltern versehen. Ein Display braucht diese Schalter an genau festgelegten Stellen, möglichst dicht bei den einzelnen Bildpunkten.

### 06.02 · Schichtdicke, Haftstellen und Kontakte

Zwei gleich grosse Transistoren können bei gleicher Steuerspannung verschiedene Ströme liefern. Ein Grund liegt in der Beweglichkeit der Ladungsträger. Ein weiterer sind **Haftstellen**. An solchen Stellen können Ladungsträger vorübergehend gebunden werden. Während dieser Zeit fehlen sie für den Transport.

Auch die Kontaktstellen verdienen Aufmerksamkeit. Stell dir einen gut leitenden Kanal mit zwei schlechten Kontakten vor. Du misst von aussen die gesamte Reihenschaltung. Selbst wenn das Gate den Kanal sehr gut leitend macht, bleiben die beiden Kontaktwiderstände bestehen. Ein schwacher Anstieg der Stromkurve kann daher mehrere Ursachen haben.

Diese Überlegung hilft später am Breadboard. Dort kann schon ein lockerer Steckkontakt einen scheinbaren Bauteilfehler erzeugen. Eine Messung über den Kontakt selbst trennt die beiden Ursachen.

### 06.03 · Maskierung, Aufdampfen und Beschichten

Wie kommen so viele kleine Transistoren auf eine Glasfläche? Man bringt Material in dünnen Schichten auf und legt mit einem Muster fest, welche Bereiche bleiben sollen. Eine Schicht kann beispielsweise aus der Gasphase abgeschieden werden. Bei einer anschliessenden Strukturierung bleiben voneinander getrennte Leiterbahnen und Elektroden zurück.

In der historischen Dünnschichttechnik wurden unter anderem aufgedampfte Kontakte, Masken und aufgesprühte Halbleiterschichten untersucht. Für das Verständnis genügt es, drei verschiedene Aufgaben zu unterscheiden. Eine Schicht trägt den Strom, eine trennt elektrisch, eine weitere stellt den Kontakt nach aussen her.

Wenn zwei Elektroden in der Draufsicht übereinanderliegen, kann zwischen ihnen trotzdem ein Isolator liegen. Genau deshalb ist neben der Draufsicht ein Querschnitt so nützlich.

### 06.04 · Dünnschichtkennlinien und Displaypixel

Betrachte ein vereinfachtes Flüssigkristalldisplay. Eine Zeilenleitung schaltet die Gates einer ganzen Zeile frei. Über die Spaltenleitungen gelangen die gewünschten Spannungen an die einzelnen Bildpunkte. Der leitende TFT lädt die jeweilige Pixelkapazität. Danach sperrt er wieder. Die Elektronik kann zur nächsten Zeile wechseln.

Ein höherer Einschaltstrom lädt die Kapazität in kürzerer Zeit. Ein kleiner Sperrstrom hilft, die erreichte Spannung bis zur nächsten Aktualisierung zu halten. Für denselben Transistor interessieren uns damit zwei weit auseinanderliegende Teile der Kennlinie.

Bei 1000 Zeilen und 50 vollständigen Bildern je Sekunde stehen im stark vereinfachten Modell 20 Millisekunden für ein Bild und nur 20 Mikrosekunden je Zeile zur Verfügung. Der Schalter muss schnell genug schreiben und anschliessend vergleichsweise lange sperren.

<figure markdown="span">
  ![Vier Schritte der Pixelansteuerung im vereinfachten Aktivmatrixmodell.](../assets/images/fet/06.svg){ loading=lazy }

  <figcaption>Abb. 6 · Vier Schritte der Pixelansteuerung im vereinfachten Aktivmatrixmodell.</figcaption>
</figure>

!!! question "Selbsttest"
    Ein Pixel lädt sich während der Zeilenauswahl richtig auf, verliert seine Spannung danach aber rasch. Wo suchst du zuerst?

??? success "Lösung anzeigen"
    Untersuche die Haltephase. Ein Leckstrom am gesperrten Transistor oder an der Speicherkapazität kann die Spannung verändern. Eine Messung nur während der Auswahl würde diesen Fehler übersehen.


## 07 · Welche Kenngrösse zählt? { #fet-07 }

<small>Kennung FET-07</small>

Für einen Detektor suchst du einen Eingang, der möglichst wenig Strom aufnimmt. Für einen Lüfter suchst du einen Schalter, durch den viel Strom fliessen darf. In beiden Fällen kann auf der Verpackung MOSFET stehen. Welche Daten entscheiden?

### 07.01 · Eingangswiderstand und Eingangsimpedanz

Ein Widerstand von 10 MΩ belastet eine Gleichspannungsquelle mit 1 V um gerade 0,1 µA. An einem Funkempfänger kommt eine zweite Wirkung hinzu. Über dem Eingang liegt immer eine kleine Kapazität. Bei jeder Spannungsänderung muss Ladung hin und her bewegt werden.

Die **Impedanz** beschreibt, wie sich Spannung und Strom bei Wechselgrössen zueinander verhalten. Neben dem Betrag gehört dazu auch, wie weit beide zeitlich gegeneinander verschoben sind. Für einen ersten Vergleich genügt der Betrag des kapazitiven Blindwiderstands.

\[
X_C = \frac{1}{2\pi \cdot f \cdot C}
\]

Bei 10 pF und 1 kHz ergibt sich ungefähr 15,9 MΩ. Bei 7,1 MHz bleiben rund 2,24 kΩ. Es ist dieselbe Kapazität. Der grosse Gleichstromwiderstand hilft der hochohmigen Signalquelle bei dieser Frequenz nur noch wenig. Das erklärt, weshalb selbst ein guter Tastkopf einen Empfangskreis verstimmen kann.

### 07.02 · Steilheit am Arbeitspunkt

Wähle einen Punkt auf der Übertragungskennlinie. Er steht für den Zustand ohne Tonsignal. Verändere \(U_{GS}\) ein kleines Stück nach oben und unten. Wie viel ändert sich der Drainstrom dabei?

Bei −1,1 V messen wir beispielhaft 2,0 mA. Bei −0,9 V messen wir 2,6 mA. Die Drain-Source-Spannung und die Temperatur bleiben gleich. Das Zeichen Δ bedeutet, dass wir die Differenz zweier Werte bilden.

\[
g_m \approx \frac{\Delta I_D}{\Delta U_{GS}} = \frac{0{,}6\ \mathrm{mA}}{0{,}2\ \mathrm{V}} = 3\ \mathrm{mS}
\]

Die Einheit Siemens bedeutet Ampere pro Volt. Das kleine m davor steht für ein Tausendstel. Ein kleines Eingangssignal von 10 mV verursacht in dieser Umgebung ungefähr 30 µA Stromänderung. An einem Drainwiderstand von 10 kΩ ergeben sich daraus etwa 0,3 V Spannungsänderung, sofern die übrige Schaltung den Ausgang wenig belastet.

Die Steilheit beschreibt die unmittelbare Umgebung des gewählten Punkts. Der Quotient aus dem gesamten Drainstrom und der gesamten Gatespannung würde eine Gerade vom Koordinatenursprung her beschreiben. Das ist bei einer gekrümmten Kennlinie eine andere Grösse.

<figure markdown="span">
  ![Die Steigung zwischen den beiden markierten Messpunkten beträgt rund 3 mS.](../assets/images/fet/07.svg){ loading=lazy }

  <figcaption>Abb. 7 · Die Steigung zwischen den beiden markierten Messpunkten beträgt rund 3 mS.</figcaption>
</figure>

### 07.03 · Ausgangswiderstand und Rückwirkung

Wir wechseln die Blickrichtung. Nun bleibt \(U_{GS}\) fest und \(U_{DS}\) steigt von 5 auf 7 V. Der Strom nimmt wie im Beispiel aus Kapitel 3 (siehe [FET 1](fet-1-grundlagen.md#fet-03)) von 3,0 auf 3,1 mA zu. Der kleine Stromzuwachs entspricht einem Ausgangswiderstand von ungefähr 2 V geteilt durch 0,1 mA, also 20 kΩ.

Dieser Widerstand begrenzt die erreichbare Spannungsverstärkung. Liegen für das Wechselsignal 10 kΩ Drainwiderstand und 20 kΩ Ausgangswiderstand parallel, wirken zusammen etwa 6,67 kΩ. Aus den 30 µA des vorherigen Beispiels werden damit nur noch rund 0,20 V.

Ein weiterer Weg verbindet den Ausgang mit dem Eingang. Zwischen Drain und Gate besteht eine Kapazität. Ändert sich die Drainspannung schnell, fliesst darüber ein kleiner Verschiebungsstrom. An einer hochohmigen Quelle kann er die Gatespannung merklich beeinflussen. Auf diesen Rückweg kommen wir in der Hochfrequenztechnik zurück.

### 07.04 · Rauschen, Verzerrung und Exemplarstreuung

Du hörst im Lautsprecher ein gleichmässiges Zischen. Ohne eingespeisten Ton bleibt es bestehen. Das ist ein Hinweis auf Rauschen. Speist du einen einzelnen sauberen Ton ein und siehst im Spektrum zusätzliche Linien bei der doppelten und dreifachen Frequenz, deutet das auf nichtlineare Verzerrungen hin.

Für einen fairen Vergleich zweier Vorverstärker müssen Signalquelle, Messbandbreite und Ausgangspegel vergleichbar sein. Ein engeres Filter lässt weniger breitbandiges Rauschen durch. Ein leiseres Zischen allein beweist deshalb noch keinen besseren Transistor.

Miss ausserdem die Ruheströme. Zwei JFET desselben Typs können bei gleicher Gatespannung verschieden viel Strom führen. Wandert beim Austausch auch der Arbeitspunkt, vergleichst du zwei Veränderungen zugleich. Stelle zuerst vergleichbare Betriebsbedingungen her und wiederhole den Versuch.

### 07.05 · Moderne Leistungsschalter

Nun wechseln wir vom Empfängereingang zur Stromversorgung. Ein eingeschalteter MOSFET habe bei ausreichender Ansteuerung einen Kanalwiderstand von 0,05 Ω. Bei 2 A fallen daran 0,1 V ab. Die Wärmeleistung beträgt 0,2 W. Verdoppeln wir den Strom bei gleichem Widerstand, steigen die Verluste auf 0,8 W.

Bei vielen diskreten Leistungs-MOSFET ist im Innern eine Diode zwischen den Leistungsanschlüssen wirksam. Diese **Body-Diode** kann auch bei gesperrtem Kanal in einer Richtung Strom führen. Ein abgeschalteter einzelner MOSFET trennt also nicht zwangsläufig in beiden Richtungen.

Für den Verpolschutz [P02](fet-werkstatt-p02.md) zeichnen wir zuerst diese Diode allein ein. Prüfe beide Polungen der Quelle. Erst danach kommt der gesteuerte Kanal hinzu. So erkennst du, wie die Schaltung beim ersten Anlegen der Versorgung überhaupt Strom erhalten kann und weshalb die Einbaurichtung zählt.

### 07.06 · Silizium, GaN und SiC

Silizium ist der Ausgangspunkt für unsere Versuche. Es gibt eine grosse Auswahl an Schaltern, die sich bei niedrigen Spannungen gut einsetzen lassen. In anderen Anwendungen werden auch Galliumnitrid, kurz GaN, und Siliziumkarbid, kurz SiC, eingesetzt. Beide Materialien besitzen eine grössere elektronische Bandlücke als Silizium.

Bei schnellen Wandlern können geeignete GaN-Transistoren durch geringe umzuladende Ladungen Vorteile bringen. SiC-MOSFET begegnen uns unter anderem bei höheren Sperrspannungen und grossen Leistungen. Die erreichbaren Vorteile hängen stark vom einzelnen Bauteil und seinem Umfeld ab. Ein sehr schneller Schaltvorgang macht auch kleinste Leitungsinduktivitäten und ungewollte Kopplungen bemerkbar.

An unserer gelegentlich geschalteten LED ist der Gewinn verschwindend klein. Hier zählt, dass die Anschlüsse eindeutig sind, ein Datenblatt die Ansteuerung abdeckt und das Gehäuse auf das Steckbrett passt.

#### Lernlabor F06 · Passt der FET zu 3,3 Volt?

<div class="fet-lab" data-lab="F06"></div>

!!! question "Selbsttest"
    Eine Stufe mit 4 mS Steilheit erhält ein kleines Signal von 5 mV. Welche Stromänderung erwartest du? Wie viel Spannung entsteht an einer wirksamen Last von 5 kΩ?

??? success "Lösung anzeigen"
    4 mS mal 5 mV ergibt 20 µA. Multipliziert mit 5 kΩ ergibt das 0,10 V. Bei einem Drainabgriff an der Sourceschaltung sinkt die Ausgangsspannung, wenn der Strom steigt.


## 08 · Der Arbeitspunkt { #fet-08 }

<small>Kennung FET-08</small>

Die Stimme einer Gegenstation klingt bei geringer Lautstärke sauber. Bei kräftigen Silben kratzt sie. Am Ausgang erkennst du auf einer Seite flache Spitzen. Oft lässt sich die Ursache schon mit einer Gleichspannungsmessung finden.

### 08.01 · Feste Vorspannung

Wir beginnen ohne Tonsignal. Eine Versorgung liefert 9 V. Zwischen Versorgung und Drain sitzt ein Widerstand von 2,2 kΩ. Source liegt auf Masse. Eine getrennte Quelle hält das Gate des n-Kanal-JFET auf einer einstellbaren negativen Spannung.

Stellen wir den Drainstrom auf 2 mA ein, fallen am Widerstand 2 mA mal 2,2 kΩ ab. Das ergibt 4,4 V. Am Drain bleiben 9 V minus 4,4 V, also 4,6 V. Diesen Satz von Spannungen und Strömen nennen wir den **Arbeitspunkt**.

Ein schwacher Ton verändert die Gatespannung jetzt ein wenig um den eingestellten Wert. Wird sie weniger negativ, steigt der Strom. Am Widerstand fällt mehr Spannung ab. Der Drain bewegt sich dadurch nach unten. Eine positive Änderung am Eingang erzeugt eine negative Änderung am Ausgang.

### 08.02 · Eigenvorspannung und Gegenkopplung

Eine zweite Spannungsquelle ist unpraktisch. Wir verbinden das Gate über einen grossen Widerstand mit Masse und fügen zwischen Source und Masse einen Widerstand von 470 Ω ein. Bei angenommenen 2 mA steigt das Sourcepotential auf 0,94 V. Das Gate bleibt nahe 0 V. Damit entsteht \(U_{GS}\) von ungefähr −0,94 V.

Diese Rechnung ist ein Vorschlag für einen Arbeitspunkt. Ob der konkrete JFET bei −0,94 V tatsächlich 2 mA führt, muss seine Kennlinie zeigen. Der Strom und die Spannung am Sourcewiderstand stellen sich gemeinsam ein.

Nimmt der Strom zu, steigt das Sourcepotential. Dadurch wird \(U_{GS}\) negativer. Diese Veränderung bremst den ursprünglichen Stromanstieg. Wir nennen das **Gegenkopplung**. Sie hilft bei der Streuung zwischen Exemplaren, auch wenn sie die Unterschiede nicht vollständig beseitigt.

Mit dem neuen Sourcewiderstand liegt der Drain bei 2 mA weiterhin auf 4,6 V gegen Masse. Zwischen Drain und Source bleiben aber nur 3,66 V. Für das Kennlinienfeld brauchen wir genau diesen zweiten Wert.

### 08.03 · Differenzverstärker und gemeinsame Stromquelle

Zwei ähnliche n-Kanal-FET teilen sich eine gemeinsame Stromquelle an ihren Sourceanschlüssen. Nehmen wir idealisiert insgesamt 2 mA an. Bei gleichen Gatespannungen teilen zwei identische Transistoren den Strom zu je 1 mA auf.

Hebst du nur das erste Gate an, übernimmt der erste Transistor einen grösseren Anteil. Fliessen durch ihn 1,3 mA, bleiben für den zweiten 0,7 mA. Die Summe ändert sich im idealen Modell nicht. Zwei gleiche Drainwiderstände setzen diese Verschiebung in entgegengesetzte Spannungsänderungen um.

Bei einer gemeinsamen Erhöhung beider Gatespannungen kann sich der Sourcepunkt mitbewegen. Die Stromaufteilung bleibt im zulässigen Arbeitsbereich weitgehend gleich. Darin liegt der Nutzen eines Differenzverstärkers. Er kann auf den Unterschied zweier Signale empfindlich reagieren und gleichzeitig eine gemeinsame Störung abschwächen.

### 08.04 · Aussteuerbereich und Verstärkung

Ein Ausgang mit einer 9-V-Versorgung kann ohne zusätzliche Energiequelle nicht beliebig über 9 V steigen. Auch am unteren Ende braucht der Transistor noch Spannung für seinen vorgesehenen Betrieb. Nehmen wir an, unser nutzbarer Bereich reiche von 2 bis 8 V.

Bei einem Ruhewert von 7 V bleibt nach oben nur 1 V Platz. Nach unten wären es 5 V. Ein Sinus mit 2 V Spitzenwert wird deshalb oben abgeschnitten. Verschieben wir den Ruhewert auf 5 V, stehen nach beiden Seiten je 3 V zur Verfügung.

Diese Betrachtung unterscheidet Spitzenwert und Spitze-zu-Spitze-Wert. Bei einem symmetrischen Sinus mit 2 V Spitzenwert liegen tiefster und höchster Punkt 4 V auseinander. Wenn du ein Oszilloskopbild mit dem Datenblatt vergleichst, prüfe zuerst, welcher Wert gemeint ist.

<figure markdown="span">
  ![Gleicher Signalhub, anderer Arbeitspunkt. Bei 7 V Ruhewert wird die obere Spitze abgeschnitten.](../assets/images/fet/08.svg){ loading=lazy }

  <figcaption>Abb. 8 · Gleicher Signalhub, anderer Arbeitspunkt. Bei 7 V Ruhewert wird die obere Spitze abgeschnitten.</figcaption>
</figure>

### 08.05 · Drei Grundschaltungen im Vergleich

Die drei Grundschaltungen tragen den Namen des Anschlusses, den Eingang und Ausgang für das Wechselsignal gemeinsam nutzen. Ein Anschluss kann über einen Kondensator für Wechselspannung nahezu auf Masse liegen und dabei eine von null verschiedene Gleichspannung führen.

| Schaltung | Eingang | Ausgang | Verhalten bei kleinen Signalen |
|---|---|---|---|
| Sourceschaltung | Gate | Drain | Häufig deutliche Spannungsverstärkung mit umgekehrtem Vorzeichen |
| Drainschaltung | Gate | Source | Ausgang folgt dem Eingang mit meist etwas kleinerem Hub |
| Gateschaltung | Source | Drain | Niedriger Eingangswiderstand, keine Vorzeichenumkehr im üblichen Modell |

Bei der Drainschaltung bleibt der Drain an einer gut abgeblockten Versorgung für das Wechselsignal praktisch ruhig. Daher heisst dieselbe Schaltung nach ihrem Ausgang auch **Sourcefolger**. Die Gateschaltung ist interessant, wenn eine Quelle einen relativ niedrigen Eingangswiderstand sehen soll. Sie wäre selten die erste Wahl für unseren empfindlichen Detektor.

#### Lernlabor F12 · Warum kratzt der Ton?

<div class="fet-lab" data-lab="F12"></div>

!!! question "Selbsttest"
    Am Drain liegen 6,8 V gegen Masse. Die Versorgung beträgt 9 V, der Drainwiderstand 2,2 kΩ. Welcher Strom fliesst bei unbelastetem Ausgang?

??? success "Lösung anzeigen"
    Über dem Widerstand liegen 2,2 V. Durch 2,2 kΩ fliessen damit 1 mA. Die 6,8 V liegen zwischen Drain und Masse und dürfen hier nicht anstelle der Widerstandsspannung eingesetzt werden.


## 09 · Temperatur und selbsterzeugte Vorspannung { #fet-09 }

<small>Kennung FET-09</small>

Ein Empfänger läuft am kalten Morgen einwandfrei. Nach einer Stunde im warmen Fahrzeug verschiebt sich der Arbeitspunkt. Wir verfolgen, welche Rolle dabei das Bauteil selbst und welche die umgebende Schaltung spielt.

### 09.01 · Temperaturabhängigkeit

Mit der Temperatur verändern sich mehrere Eigenschaften des Halbleiters. Die Beweglichkeit der Ladungsträger kann abnehmen, während sich zugleich die für einen bestimmten Strom nötige Gatespannung verschiebt. Je nach Arbeitspunkt wirken diese Einflüsse gemeinsam oder gegeneinander.

Zeichnest du die Übertragungskennlinien eines Exemplars bei mehreren Temperaturen, findest du möglicherweise eine Stelle, an der die Kurven dicht beieinanderliegen. In ihrer Nähe ändert sich der Strom bei festem Gatepotential relativ wenig. Bei einem anderen Exemplar kann diese Stelle anders liegen.

Für eine robuste Empfangsstufe messen wir deshalb den Ruhestrom beim Einschalten und nochmals im thermisch eingeschwungenen Zustand. Notiere auch die Versorgungsspannung. Sonst könnte ein nachgebendes Netzgerät wie eine Temperaturänderung des Transistors aussehen.

### 09.02 · Hartley-Oszillator und Gleichrichtung

Ein Schwingkreis aus Spule und Kondensator kann Energie zwischen elektrischem und magnetischem Feld austauschen. Seine Verluste lassen die Schwingung allmählich abklingen. Ein Oszillator führt im richtigen Augenblick Energie nach. Beim Hartley-Oszillator liefert eine angezapfte Spule oder eine Anordnung aus zwei Spulenteilen einen Teil der Schwingung zurück an die Verstärkerstufe.

Im historischen JFET-Beispiel wird der Gateübergang an positiven Spitzen kurz leitend. Der Strom lädt den Koppelkondensator. Zwischen den Spitzen fliesst ein Teil der Ladung über den Gatewiderstand ab. Dadurch verschiebt sich der mittlere Gatewert gegenüber Source ins Negative.

Wächst die Schwingungsamplitude, kann auch die negative Vorspannung wachsen. Die Verstärkung nimmt ab und begrenzt das weitere Anwachsen. Das Modell erklärt einen speziellen Einsatz des pn-Übergangs am JFET. Ein isoliertes MOS-Gate besitzt diesen Gleichrichtungsmechanismus nicht in derselben Form.

### 09.03 · Frequenzabhängige Vorspannung

Ein Kondensator von 10 nF liegt parallel zum Sourcewiderstand von 470 Ω. Bei Gleichspannung lädt er sich auf. Im eingeschwungenen Zustand fliesst durch einen idealen Kondensator kein Gleichstrom. Der Widerstand bestimmt weiterhin die Eigenvorspannung.

Bei 1 kHz hat der Kondensator einen Blindwiderstand von ungefähr 15,9 kΩ. Er verändert die Wirkung der 470 Ω nur wenig. Bei 1 MHz sind es im idealen Modell noch rund 15,9 Ω. Ein grosser Teil des Wechselstroms nimmt jetzt den kapazitiven Weg. Die Sourcespannung folgt dem Signal weniger stark und die Gegenkopplung für diese Frequenz wird schwächer.

So kann eine Stufe für den Gleichstrom stabilisiert bleiben und für ihr Nutzsignal stärker verstärken. In einer echten HF-Schaltung begrenzen Anschlussleitungen, Bauform und Eigenresonanz die Gültigkeit der einfachen Rechnung.

### 09.04 · Ruhestrom und Klasse A

Der **Ruhestrom** fliesst auch in Sprechpausen. Bei einem Verstärker in Klasse A bleibt das aktive Bauteil während der ganzen Signalperiode leitend. Bei 2 mA Ruhestrom und einer sinusförmigen Stromänderung mit 1,5 mA Spitzenwert reicht der Momentanstrom von 0,5 bis 3,5 mA.

Soll die Stromänderung 2,5 mA erreichen, müsste der Strom in der unteren Spitze rechnerisch −0,5 mA werden. Die betrachtete Stufe kann diesen Verlauf nicht liefern. Sie gerät an eine Grenze. Auch die verfügbare Spannung kann das Signal schon früher begrenzen.

Eine Klasse-A-Stufe setzt bereits ohne Tonsignal Leistung um. In einer kleinen Vorstufe kann das vertretbar sein. Bei einem batteriebetriebenen Lautsprecherverstärker prägt derselbe Effekt die mögliche Betriebsdauer deutlich stärker.

### 09.05 · Den sicheren Arbeitsbereich lesen

Bei einer elektronischen Last soll der Transistor einen einstellbaren Strom aufnehmen. Er trägt dabei gleichzeitig Strom und eine erhebliche Spannung. Bei 10 V am Transistor und 1 A setzt er 10 W in Wärme um. Der kleine Einschaltwiderstand hilft bei dieser Rechnung kaum, weil der Transistor absichtlich nur teilweise durchgesteuert wird.

Das Datenblattdiagramm **Safe Operating Area**, kurz SOA, zeigt zulässige Kombinationen von Spannung, Strom und Belastungsdauer unter festgelegten Bedingungen. Suche auf der waagrechten Achse die Spannung, auf der senkrechten den Strom. Prüfe dann die Kurve für die wirkliche Dauer. Eine Kurve für einen einzelnen kurzen Impuls belegt keinen Dauerbetrieb.

Zu den Randbedingungen gehört die Temperatur am angegebenen Bezugspunkt. Selbst eine scheinbar passende Gesamtverlustleistung schliesst örtliche Überhitzung im Chip nicht aus. Für das Projekt [P05](fet-werkstatt-p05.md) bleiben 20 W ein Entwicklungsziel. Ohne geeignete Gleichstromkennlinie und geprüften Wärmeweg gibt es dafür keine Freigabe.

### 09.06 · Temperatur und PWM

Bei der Pulsweitenmodulation, kurz PWM, wird ein Schalter periodisch ein- und ausgeschaltet. Der Anteil der Einschaltzeit an einer ganzen Periode heisst Tastgrad. Bei 2 ms EIN und 8 ms AUS dauert eine Periode 10 ms. Das entspricht 100 Perioden pro Sekunde und einem Tastgrad von 20 Prozent.

Ein Lüfter muss aus dem Stillstand erst anlaufen. Ein Tastgrad, bei dem er nach dem Start weiterdreht, kann zum Anlaufen zu klein sein. Eine Steuerung kann daher zunächst einen Startbefehl geben und erst anschliessend auf den gewünschten Wert zurückgehen. Wie der Befehl übertragen wird, hängt vom Lüftertyp ab. Ein eigener PWM-Steuereingang und eine gepulste Versorgung sind unterschiedliche Schnittstellen.

Für die Temperaturregelung kommt später eine weitere Frage hinzu. Wenn der Lüfter bei 40 °C einschaltet, soll er bei 39,9 °C schon wieder abschalten? [Kapitel 19](fet-5-schalten-logik.md#fet-19) zeigt, wie zwei Schaltschwellen unnötige Wechsel vermeiden.

<figure markdown="span">
  ![Drei Perioden von je 10 ms. In jeder Periode ist der Schalter während 2 ms geschlossen.](../assets/images/fet/09.svg){ loading=lazy }

  <figcaption>Abb. 9 · Drei Perioden von je 10 ms. In jeder Periode ist der Schalter während 2 ms geschlossen.</figcaption>
</figure>

#### Lernlabor F08 · Wohin geht die verlorene Leistung?

<div class="fet-lab" data-lab="F08"></div>

!!! question "Selbsttest"
    Ein Transistor trägt 4 V und 0,5 A gleichzeitig. Ein zweiter hat im eingeschalteten Zustand bei 0,5 A nur 0,1 V Spannungsabfall. Wie viel Wärmeleistung entsteht jeweils?

??? success "Lösung anzeigen"
    Der erste setzt 2 W um, der zweite 0,05 W. Der Strom ist gleich, die Verlustleistung unterscheidet sich um den Faktor 40. Bei beiden Rechnungen betrachten wir nur den angegebenen Zustand.

## Weiter

Die Reihe geht weiter mit der Empfangstechnik: [FET 3: Empfangstechnik](fet-3-empfangstechnik.md). Zurück zu [FET 1: Grundlagen](fet-1-grundlagen.md) oder zur [Übersicht der Freiwilligen Vertiefungen](vertiefungen.md).

!!! question "Deine Meinung zählt"
    Hilft dir diese Form des Übens? Schreib mir: [hamradio@sauder.ch](mailto:hamradio@sauder.ch?subject=R%C3%BCckmeldung%20FET%202%20(Beta)).
