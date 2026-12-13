---
title: "FET 4: Zeit, Audio und Netzteil (Beta)"
description: "Beta: Zeitkonstante mit Kondensator, Audioendstufe einschätzen, Spannungsregelung und Restwelligkeit am Funkplatz. Mit Rechenbeispielen."
kennung: FET-4
---

# FET 4: Zeit, Audio und Netzteil (Beta)

<small>Kennung FET-4 · Kapitel 15 bis 18 · Elektronik am Funkplatz, Ausgabe 2027</small>

!!! warning "Beta, erste Lesefassung"
    Das ist eine freiwillige Vertiefung über den Prüfungsstoff hinaus. Einzelne Grundlagen daraus (Spiegelfrequenz, Innenwiderstand, Filter, Dezibel) kommen auch im Fragenkatalog und in der Formelsammlung vor. Die Rechenbeispiele sind vereinfachte Modelle mit Beispielwerten. Die historische 220-V-Schaltung in Kapitel 16 dient nur als Lesebeispiel, nicht zum Nachbauen. Wo ein Aufbau auf dem Breadboard oder ein Projekt vorkommt, steht es in der [Werkstatt](fet-werkstatt.md) (Beta, noch nicht erprobt).

Eine Anzeige, die nach dem Empfang noch ein paar Sekunden leuchtet, ein Lautsprecher, der trotz sauberer Spannung leise bleibt, ein Netzteil, das den Empfänger zum Brummen bringt: Diese Seite behandelt die Zeit, den Strom und die Versorgung. Vorwissen: [FET 1](fet-1-grundlagen.md) bis [FET 3](fet-3-empfangstechnik.md).

!!! tip "So arbeitest du mit dieser Seite"
    Rechne jedes Zahlenbeispiel zuerst selbst nach, bevor du die Erklärung liest. Notiere dabei immer die Einheit. Die Selbsttests am Ende der Abschnitte haben aufklappbare Lösungen.

## 15 · Zeit mit einem Kondensator messen { #fet-15 }

<small>Kennung FET-15</small>

Eine grüne Anzeige soll nach einer kurzen Aussendung der Gegenstation noch ein paar Sekunden sichtbar bleiben. Damit erkennst du selbst dann, auf welchem Empfänger etwas zu hören war, wenn du gerade zum Logbuch geschaut hast.

### 15.01 · Laden und Entladen

Ein Kondensator speichert elektrische Ladung. Verbinden wir ihn über einen Widerstand mit einer Spannungsquelle, ist der Ladestrom zu Beginn gross. Mit wachsender Kondensatorspannung bleibt weniger Spannung über dem Widerstand. Der Strom wird kleiner. Die Spannung nähert sich ihrem Endwert immer langsamer.

Das Produkt aus Widerstand und Kapazität heisst **Zeitkonstante**. Wir schreiben \(\tau = R \cdot C\). Bei 100 kΩ und 10 µF beträgt sie eine Sekunde. Nach einer Zeitkonstante sind beim Laden aus dem entladenen Zustand ungefähr 63 Prozent des Wegs geschafft. Beim Entladen über denselben Widerstand bleiben rund 37 Prozent der Anfangsspannung.

Ein mit 5 V geladener Kondensator hat nach einer Sekunde noch etwa 1,84 V. Nach einer weiteren Sekunde sind es rund 0,68 V. In jeder gleich langen Zeitspanne verschwindet derselbe Anteil des noch vorhandenen Werts.

<figure markdown="span">
  ![Entladung eines Kondensators von 10 µF über 100 kΩ bei einer Anfangsspannung von 5 V.](../assets/images/fet/15.svg){ loading=lazy }

  <figcaption>Abb. 15 · Entladung eines Kondensators von 10 µF über 100 kΩ bei einer Anfangsspannung von 5 V.</figcaption>
</figure>

### 15.02 · Maschenregel und Vorzeichen

Beim Nachverfolgen einer Schaltung geraten Vorzeichen leicht durcheinander. Gehe einmal vollständig um einen geschlossenen Weg. Wenn du wieder am Ausgangspunkt angekommen bist, müssen alle Potentialänderungen zusammen null ergeben. Das ist die **Maschenregel**.

Beginne an Masse. Von dort gehst du zum Gate auf 1,8 V. Der Source liegt auf 2,5 V. Auf dem Weg vom Gate zum Source steigst du um weitere 0,7 V. Vom Source zurück zur Masse geht es um 2,5 V hinunter. Die Summe lautet +1,8 V + 0,7 V − 2,5 V = 0 V.

Das Voltmeter mit Rot am Gate und Schwarz am Source zeigt hingegen −0,7 V. Die Rechnung beschreibt denselben Aufbau aus zwei Blickrichtungen. Notiere die beiden Anschlüsse in der Reihenfolge des Messgeräts. So bleibt auch bei mehreren Spannungsquellen klar, welches Vorzeichen du erwartest.

### 15.03 · Zeitverzögerung und Bauteiltoleranz

Die historische Schaltung sollte ungefähr 13 Minuten warten. Solche langen Zeiten machen eine Eigenschaft kleiner Ströme sichtbar. Bei 1 V über 10 MΩ fliesst nur 0,1 µA. Ein zusätzlicher Leckstrom in vergleichbarer Grössenordnung kann den geplanten Zeitverlauf grundlegend verändern.

Nehmen wir für eine kurze Anzeige 100 kΩ und einen Kondensator mit nominell 10 µF an. Hat das konkrete Exemplar 8 µF, beträgt die Zeitkonstante 0,8 s. Bei 12 µF sind es 1,2 s. Selbst mit identischen Widerständen ergibt sich ein gut sichtbarer Unterschied.

Die Anzeigedauer hängt ausserdem von der Schaltschwelle ab. Endet die Anzeige bereits bei halber Anfangsspannung, dauert die Entladung bis dahin rund 0,69 Zeitkonstanten. Eine Zeitkonstante ist also keine universelle Wartezeit.

### 15.04 · Empfangsanzeige mit Nachlauf

Für unsere Anzeige trennen wir drei Aufgaben. Ein kurzer Empfangsimpuls lädt einen Kondensator. Ein Widerstand lässt dessen Spannung anschliessend abfallen. Eine Auswertestufe entscheidet, wann die LED erlischt. Einen geeigneten Schwellwertschalter lernen wir in [Kapitel 19](fet-5-schalten-logik.md#fet-19) kennen.

Im Modell beginnt die Entladung bei 5 V. Die Auswertung schaltet bei 1,84 V ab. Mit 100 kΩ und 47 µF ergeben sich etwa 4,7 Sekunden Nachlauf. Ein weiterer Empfangsimpuls soll den Kondensator wieder vollständig laden. Kommt er nach drei Sekunden, bleibt die Anzeige vom letzten Impuls an nochmals rund 4,7 Sekunden aktiv.

Für einen späteren Vergleich notierst du bei fünf Durchläufen die kleinste und die grösste Zeit. Unterscheide dabei zwei Fragen. Wiederholt dieselbe Schaltung ihre Zeit zuverlässig? Und treffen fünf verschiedene Aufbauten denselben Zielwert?

!!! question "Selbsttest"
    Du verdoppelst den Widerstand und halbierst die Kapazität. Welche Anzeigedauer erwartest du bei gleicher Anfangsspannung und Schwelle?

??? success "Lösung anzeigen"
    Das Produkt R · C bleibt gleich. Im idealen Modell bleibt daher auch die Zeit gleich. Bei einem hohen Widerstand können Leckströme die Übereinstimmung verschlechtern.


## 16 · Eine Audioendstufe einschätzen { #fet-16 }

<small>Kennung FET-16</small>

Ein Oszilloskop zeigt am Ausgang eine saubere Tonspannung. Der angeschlossene Lautsprecher bleibt trotzdem leise. Für eine hörbare Wiedergabe muss die Stufe auch genügend Strom liefern können.

### 16.01 · Vorstufe, Endstufe und Arbeitspunkt

Die historische 220-V-Schaltung verband eine hochohmige Vorstufe mit einer Transistorendstufe und einem Übertrager. Wir übernehmen die Funktionsfolge als Lesebeispiel. Die Rechnungen dieses Kapitels beziehen sich auf ein getrenntes Kleinspannungsmodell. Die alte Hochspannungsschaltung bleibt ausserhalb des praktischen Aufbaus.

Eine Vorstufe soll ein kleines Signal möglichst unverzerrt aufnehmen. Die Endstufe muss es in eine Last treiben, deren Impedanz viel niedriger sein kann als der Eingangswiderstand eines Messgeräts. Ein einfaches Zahlenpaar macht den Unterschied sichtbar. 1 V Effektivwert an 10 kΩ erfordert 0,1 mA. An einem als 8 Ω angenommenen Lautsprecher sind es bereits 125 mA.

Beide Male könnte das Voltmeter 1 V anzeigen. Die Stromanforderung unterscheidet sich um den Faktor 1250. Ein Test ohne Last kann die Fähigkeit der Endstufe deshalb nur unvollständig zeigen.

<figure markdown="span">
  ![Aufgabenverteilung im historischen Audioverstärker. Die Versorgungszweige sind ausgeblendet.](../assets/images/fet/16.svg){ loading=lazy }

  <figcaption>Abb. 16 · Aufgabenverteilung im historischen Audioverstärker. Die Versorgungszweige sind ausgeblendet.</figcaption>
</figure>

### 16.02 · Emitterwiderstand und Gegenkopplung

Beim Bipolartransistor übernimmt der Emitterwiderstand eine ähnliche Aufgabe wie der Sourcewiderstand beim FET. Steigt der Strom, nimmt die Spannung am Emitterwiderstand zu. Bleibt das Basispotential zunächst gleich, wird die Spannung zwischen Basis und Emitter kleiner. Das wirkt dem Stromanstieg entgegen.

Nehmen wir einen Widerstand von 10 Ω und einen Ruhestrom von 20 mA an. Am Widerstand liegen 0,20 V. Bei 25 mA wären es 0,25 V. Schon diese Änderung um 50 mV kann die Ansteuerung eines Bipolartransistors deutlich beeinflussen.

Eine zweite Gegenkopplung kann vom Ausgang über mehrere Stufen zurück an den Eingang führen. Markiere die lokale Rückführung und die gemeinsame Rückführung getrennt. So erkennst du leichter, welcher Widerstand den Ruhestrom einer einzelnen Stufe beeinflusst und welcher das Verhalten der ganzen Schaltung mitbestimmt.

### 16.03 · Übertrager und Lautsprecher

Ein Übertrager koppelt zwei Wicklungen über ein gemeinsames Magnetfeld. Bei zehnmal so vielen Windungen auf der Primärseite wie auf der Sekundärseite beträgt die Sekundärspannung im idealen Modell ein Zehntel der Primärspannung. Dafür steht auf der Sekundärseite der zehnfache Strom zur Verfügung.

Eine Last von 8 Ω erscheint der Primärseite dadurch wie 800 Ω. Die Spannung wird mit dem Windungsverhältnis umgerechnet, der Strom mit seinem Kehrwert. Aus beiden Wirkungen entsteht das Quadrat in der Impedanzrechnung.

Bei einem realen Lautsprecher hängt die Impedanz von der Frequenz ab. Der Aufdruck 8 Ω ist ein Nennwert. Ein mit Gleichstrom gemessener Widerstand kann davon abweichen. Für eine erste Leistungsrechnung ist eine bekannte ohmsche Ersatzlast deshalb leichter zu beurteilen.

### 16.04 · Wärme und Wirkungsgrad

Für eine sinusförmige Wechselspannung verwenden wir beim Berechnen der mittleren Leistung den Effektivwert. Er ist der Wert einer Gleichspannung, die am gleichen ohmschen Widerstand dieselbe mittlere Wärmeleistung erzeugen würde.

Bei 2 V effektiv an 8 Ω erhalten wir 2² / 8 = 0,5 W. Nimmt die gesamte Verstärkerschaltung gleichzeitig 2 W Gleichstromleistung auf, gelangen 25 Prozent zur Last. Die übrigen 1,5 W verteilen sich auf die Bauteile. Welches davon am wärmsten wird, hängt zusätzlich davon ab, wie es Wärme an seine Umgebung abgibt.

Werden bei gleichem Aufbau stattdessen 2 V Spitze-zu-Spitze gemessen, beträgt der Spitzenwert nur 1 V. Der Effektivwert des Sinus liegt bei rund 0,707 V und die Leistung bei 0,0625 W. Die Art der Spannungsangabe ändert das Ergebnis hier um den Faktor acht.

!!! question "Selbsttest"
    Ein Audioausgang zeigt am unbelasteten Messgerät 2 V effektiv. Darfst du daraus auf 0,5 W an 8 Ω schliessen?

??? success "Lösung anzeigen"
    Erst eine Messung unter der vorgesehenen Last zeigt, ob die Spannung dabei erhalten bleibt. Für die Leistungsrechnung brauchst du den belasteten Effektivwert und eine bekannte Last.


## 17 · Wie ein Netzgerät Spannung hält { #fet-17 }

<small>Kennung FET-17</small>

Die Beleuchtung des Empfängers geht an. Für einen Augenblick sinkt die Versorgungsspannung. Ein Regler soll diese Änderung erkennen und ausgleichen. Was muss er dazu messen, und welches Bauteil kann die Spannung beeinflussen?

### 17.01 · Parallelregelung

Bei einer Parallelregelung speist ein Vorwiderstand zwei Zweige. Einer versorgt die Last. Der zweite nimmt den Strom auf, den die Last gerade nicht benötigt. Beide Zweige liegen an derselben Ausgangsspannung.

Im Modell liegen am Eingang 9 V, am Ausgang 5 V. Über dem Vorwiderstand von 200 Ω fallen 4 V ab. Er liefert insgesamt 20 mA. Die Last nimmt 6 mA auf. Damit bleiben 14 mA für den Regelzweig. Steigt die Last auf 15 mA, kann der Regelzweig seinen Anteil auf 5 mA verkleinern.

Fordert die Last bei 5 V mehr als 20 mA, geht die Rechnung nicht mehr auf. Der Regelzweig kann seinen Strom höchstens bis auf null vermindern. Die Ausgangsspannung sinkt. Bei fast abgeschalteter Last muss der Regelzweig dagegen nahezu den ganzen Strom übernehmen.

### 17.02 · Serienregelung und Regelkreis

Bei der Serienregelung liegt ein veränderliches Stellglied im Stromweg zur Last. Es kann einen grösseren oder kleineren Teil der Eingangsspannung aufnehmen. Drei Grössen bestimmen, was als Nächstes geschieht. Der **Sollwert** beschreibt das Ziel. Der **Istwert** stammt aus der Messung am Ausgang. Ihre Abweichung steuert das Stellglied.

Wir wollen 5 V erhalten. Eine zusätzliche Last lässt die Spannung auf 4,8 V sinken. Der Vergleich meldet eine zu kleine Ausgangsspannung. Die Steuerung lässt das Stellglied stärker leiten. An ihm fällt weniger Spannung ab. Der Ausgang bewegt sich wieder in Richtung 5 V.

Die Eingangsspannung muss dafür genügend Reserve bieten. Ist das Stellglied schon so weit geöffnet wie möglich, bleibt keine weitere Korrekturmöglichkeit. Ein Regler kann daher bei kleiner Last einwandfrei arbeiten und bei grösserem Strom aus der Regelung fallen.

<figure markdown="span">
  ![Geschlossener Regelkreis. Das Stellglied muss einer Abweichung vom Sollwert entgegenwirken.](../assets/images/fet/17.svg){ loading=lazy }

  <figcaption>Abb. 17 · Geschlossener Regelkreis. Das Stellglied muss einer Abweichung vom Sollwert entgegenwirken.</figcaption>
</figure>

### 17.03 · Zenerreferenz und Kennlinienknick

Ein Regler braucht eine Vergleichsgrösse, die sich möglichst wenig mit der Versorgung ändert. Im historischen Beispiel übernehmen Zenerdioden diese Aufgabe. In Sperrrichtung steigt der Strom ab einem bestimmten Bereich stark an, während sich die Spannung nur noch wenig ändert.

Die Kennlinie besitzt einen Knick. Darunter ist die Spannung für eine Referenz oft zu stark vom Strom abhängig. Oberhalb davon bleibt immer noch eine kleine Steigung. Die Spannung ist daher weder für jeden Strom gleich noch unabhängig von der Temperatur.

Im Parallelbeispiel aus diesem Kapitel ergeben 5 V und 14 mA eine Verlustleistung von 70 mW im Regelzweig. Ohne Last wären es 100 mW. Diese einfache Bilanz erklärt, weshalb für die Auswahl einer Referenz sowohl der kleinste als auch der grösste erwartete Strom wichtig sind.

### 17.04 · FET als Fehlerverstärker

Ein FET kann im Regler als empfindlicher Vergleicher arbeiten. Liegt am Gate ein Anteil der Ausgangsspannung und am Source eine Referenz, verändert sich \(U_{GS}\) bei jeder Abweichung. Die resultierende Drainstromänderung lässt sich über weitere Transistoren auf das Stellglied übertragen.

Um die Wirkungsrichtung zu prüfen, nimm eine kleine Erhöhung der Ausgangsspannung an. Verfolge, welcher Transistor dadurch mehr Strom führt, welche Spannung an seinem Ausgang sinkt und wie die folgende Stufe reagiert. Am Ende muss die ursprüngliche Erhöhung abgeschwächt werden. Sonst wirkt die Schleife in die falsche Richtung.

Auch bei korrekter Richtung kann eine verzögerte Reaktion zu Überschwingen führen. Eine geeignete Frequenzkompensation begrenzt die schnelle Verstärkung der Schleife. Im Zeitdiagramm erkennst du den Unterschied daran, ob der Ausgang nach einem Lastwechsel ruhig zurückkehrt oder mehrfach über das Ziel hinausschiesst.

!!! question "Selbsttest"
    Der Parallelregler liefert bei 9 V Eingang und 5 V Ausgang durch 200 Ω insgesamt 20 mA. Der Referenzzweig braucht mindestens 3 mA. Welche Last bleibt maximal übrig?

??? success "Lösung anzeigen"
    20 mA minus 3 mA ergeben 17 mA. Danach verlässt der Referenzzweig den angenommenen Arbeitsbereich. Eine echte Auslegung berücksichtigt zusätzlich Toleranzen und Eingangsschwankungen.


## 18 · Restwelligkeit am Funkplatz { #fet-18 }

<small>Kennung FET-18</small>

Ein Empfänger summt bei leisen Signalen. Mit einer Batterie verschwindet der Ton. Auf dem Multimeter haben beide Quellen beinahe dieselbe Spannung. Welche Information hat die Anzeige verschluckt?

### 18.01 · Netzteilschema und Masseführung

Eine Versorgungsspannung kann einen gleichbleibenden Mittelwert und eine kleine periodische Änderung zugleich besitzen. Im klassischen Netzteil richtet eine Diodenschaltung die Wechselspannung gleich. Ein Kondensator speichert Energie zwischen den Ladespitzen. Ein Regler vermindert die verbleibenden Schwankungen. Wir betrachten diese Folge hier mit vorgegebenen Spannungsverläufen.

Beim Nachladen des Kondensators können kurze Stromspitzen entstehen. Fliessen diese über einen gemeinsamen Leiter mit dem empfindlichen Eingang, erzeugen sie dort eine zusätzliche Spannung. Der Regler kann dabei an seinen eigenen Anschlüssen vollkommen korrekt arbeiten. Der Empfänger sieht trotzdem eine Störung.

Zeichne deshalb im Analysebild den Kreis des Ladestroms und den Bezugspunkt der Ausgangsmessung getrennt ein. Das erklärt, weshalb ein geänderter Masseanschluss mitunter mehr bewirkt als ein grösserer Kondensator.

### 18.02 · Regelwirkung messen

Im historischen Rechenbeispiel sinkt der Eingang von 36 auf 30 V, während der Ausgang von 20 auf 19,95 V fällt. Wir betrachten die Beträge. Am Eingang sind das 6 V von 36 V, also rund 16,67 Prozent. Am Ausgang sind es 0,05 V von 20 V, also 0,25 Prozent.

Teilen wir die relative Ausgangsänderung durch die relative Eingangsänderung, erhalten wir 0,015. Der umgekehrte Quotient beträgt rund 66,7. Beide Zahlen beschreiben dasselbe Wertepaar. Die eine beschreibt, welcher Anteil der relativen Änderung durchkommt, die andere, um welchen Faktor sie kleiner geworden ist.

Eine wichtige Einschränkung steckt im Messverfahren. Wenn beim Zuschalten einer Last zugleich die Eingangsspannung sinkt, haben sich zwei Bedingungen verändert. Für die reine Eingangsregelung halten wir die Last konstant. Für die Lastregelung halten wir den Eingang konstant. Ein einziges Wertepaar aus dem kombinierten Versuch trennt beide Effekte nicht.

### 18.03 · Gleichwert und Wechselanteil

Stell dir vor, die Spannung pendelt gleichmässig zwischen 4,96 und 5,04 V. Der Mittelwert beträgt bei symmetrischem Verlauf 5 V. Der Abstand zwischen tiefstem und höchstem Punkt ist 0,08 V, also 80 mV Spitze zu Spitze. Die Abweichung vom Mittelwert in eine Richtung beträgt nur 40 mV.

Rechne Volt und Millivolt sorgfältig um: 1 V sind 1000 mV, also sind 0,08 V gleich 80 mV. Der Wert 0,015 aus Abschnitt 18.02 ist dagegen ein Verhältnis ohne Einheit. Er darf nicht als Spannung in Volt gelesen werden.

Noch wichtiger ist die Bedeutung der Messung. Aus dem Verhältnis zweier relativer Gleichspannungsänderungen folgt keine allgemeine Unterdrückung einer Wechselspannung. Dazu muss die Restwelligkeit bei der betreffenden Frequenz gemessen werden. Eine statische Regelkennzahl reicht dafür nicht aus.

### 18.04 · Siebung und Brummspannung

Zwischen zwei Ladespitzen liefert der Kondensator Strom an die Last. Bei annähernd konstantem Strom I verliert er in der Zeit Δt die Ladung I · Δt. Die Spannung sinkt näherungsweise um:

\[
\Delta U = \frac{I \cdot \Delta t}{C}
\]

Ein Modell mit 10 mA Laststrom und 1000 µF Kapazität überbrückt 10 ms. Das sind 0,010 A mal 0,010 s geteilt durch 0,001 F. Die Spannung sinkt um ungefähr 0,10 V. Bei doppelter Kapazität halbiert sich dieser Wert unter denselben Annahmen.

Ein grösserer Kondensator ändert auch den Nachladevorgang. Im echten Netzteil spielen Innenwiderstand, Leitungen und der Serienwiderstand des Kondensators mit. Die einfache Gleichung beschreibt die Entladung zwischen zwei Zeitpunkten. Sie sagt wenig darüber aus, wie hoch die kurzen Nachladespitzen werden.

<figure markdown="span">
  ![Vereinfachter Nachladeverlauf mit 100 mV Spitze zu Spitze. Die gestrichelte Linie zeigt den ungefähren Mittelwert.](../assets/images/fet/18.svg){ loading=lazy }

  <figcaption>Abb. 18 · Vereinfachter Nachladeverlauf mit 100 mV Spitze zu Spitze. Die gestrichelte Linie zeigt den ungefähren Mittelwert.</figcaption>
</figure>

### 18.05 · Störungen aus dem Stationsnetzteil

Ein Schaltnetzteil kann Störlinien erzeugen, deren Abstand mit seiner Schaltfrequenz zusammenhängt. Die Störung kann auf der Versorgungsleitung zum Empfänger gelangen oder über ein Kabel abgestrahlt und von der Antenne aufgenommen werden.

Für eine aussagekräftige Gegenprobe müssen Frequenz, Filterbreite und Empfängerverstärkung gleich bleiben. Notiere zuerst, an welchen Stellen im Spektrum die Linien erscheinen. Vergleiche dann Batteriebetrieb und Betrieb an der untersuchten Kleinspannungsquelle. Bleibt die andere Quelle eingeschaltet in der Nähe, kann sie weiterhin über die Antenne einwirken.

Verschwindet ein Störsignal erst, wenn das betreffende Gerät vollständig ausgeschaltet ist, spricht das für eine Kopplung über einen weiteren Weg. Aus dem Verschwinden allein lässt sich der genaue Weg noch nicht bestimmen. Ein gutes Protokoll trennt Beobachtung und Vermutung.

!!! question "Selbsttest"
    Eine Gleichspannungsanzeige steht ruhig auf 5,00 V. Kann dennoch eine periodische Störung von 50 mV Spitze zu Spitze vorhanden sein?

??? success "Lösung anzeigen"
    Ja. Ein Messgerät kann über viele Perioden mitteln. Zur Beurteilung brauchst du eine geeignete Darstellung des zeitlichen Verlaufs oder eine Messung des Wechselanteils mit bekannter Bandbreite.

## Weiter

Die Reihe geht weiter mit Schalten und Logik: [FET 5](fet-5-schalten-logik.md). Zurück zu [FET 3](fet-3-empfangstechnik.md) oder zur [Übersicht der Freiwilligen Vertiefungen](vertiefungen.md).

!!! question "Deine Meinung zählt"
    Hilft dir diese Form des Lernens? Schreib mir: [hamradio@sauder.ch](mailto:hamradio@sauder.ch?subject=R%C3%BCckmeldung%20FET%204%20(Beta)).
