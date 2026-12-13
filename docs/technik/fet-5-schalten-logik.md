---
title: "FET 5: Schalten und Logik (Beta)"
description: "Beta: Schwellwertschalter und Hysterese, Logikgatter aus Transistoren, CMOS-Inverter, Miller-Effekt und dynamische Speicher. Mit Übung am Bildschirm."
kennung: FET-5
---

# FET 5: Schalten und Logik (Beta)

<small>Kennung FET-5 · Kapitel 19 bis 22 · Elektronik am Funkplatz, Ausgabe 2027</small>

!!! warning "Beta, erste Lesefassung"
    Das ist eine freiwillige Vertiefung über den Prüfungsstoff hinaus. Einzelne Grundlagen daraus (Spiegelfrequenz, Innenwiderstand, Filter, Dezibel) kommen auch im Fragenkatalog und in der Formelsammlung vor. Die Übung ist ein vereinfachtes Lernmodell mit Beispielwerten. Die Pegel und Datenblattangaben in den Beispielen sind erfunden. Wo ein Aufbau auf dem Breadboard oder ein Projekt vorkommt, steht es in der [Werkstatt](fet-werkstatt.md) (Beta, noch nicht erprobt).

Eine Lampe flackert an der Empfangsgrenze, zwei Bedingungen sollen eine Anzeige steuern, ein Chip trägt Tausende solcher Schalter: Diese Seite führt vom einzelnen Schaltbefehl über Logikgatter zum CMOS-Inverter und zum Speichern von Ladung. Vorwissen: [FET 1](fet-1-grundlagen.md) bis [FET 4](fet-4-zeit-audio-netzteil.md).

!!! tip "So arbeitest du mit dieser Seite"
    Gehe die Tabellen Zeile für Zeile durch und sage jeweils zuerst voraus, was am Ausgang geschieht. Rechne die Zahlenbeispiele selbst nach und notiere die Einheiten.

## 19 · Aus einem verrauschten Signal wird ein Schaltbefehl { #fet-19 }

<small>Kennung FET-19</small>

Am Ausgang eines Empfängers steigt eine Spannung mit der Signalstärke. Eine Lampe soll bei ausreichendem Empfang leuchten. Genau an der Grenze beginnt sie zu flackern. Der Schalter reagiert auf jede kleine Störung.

### 19.01 · Impulsformung

Ein einfacher Schwellwertschalter vergleicht die Eingangsspannung mit einer Grenze. Darüber meldet er EIN, darunter AUS. Eine langsam steigende Spannung wird so zu einem klaren Schaltbefehl. Das gelingt gut, solange das Eingangssignal jede Grenze nur einmal überquert.

Nimm eine Folge von 1,9 V, 2,1 V, 1,95 V und 2,05 V. Bei einer einzigen Schwelle von 2 V ergibt sich AUS, EIN, AUS, EIN. Für eine Anzeige ist das lästig. Ein digitaler Zähler könnte aus demselben Vorgang mehrere Ereignisse machen.

Der Schmitt-Trigger verarbeitet die Vorgeschichte mit. Er verwendet für den Wechsel nach oben eine andere Spannung als für den Wechsel nach unten.

### 19.02 · Hysterese

Wir vereinbaren eine nichtinvertierende Anzeige. Sie schaltet ab 2,2 V ein und bei 1,8 V oder darunter wieder aus. Dazwischen behält sie ihren bisherigen Zustand. Diesen Unterschied der Schaltschwellen nennen wir **Hysterese**. Seine Breite beträgt 2,2 V minus 1,8 V, also 0,4 V.

| Eingang in zeitlicher Reihenfolge | Anzeige | Begründung |
|---|---|---|
| 1,5 V | AUS | unter der unteren Schwelle |
| 2,0 V | AUS | obere Schwelle noch nicht erreicht |
| 2,3 V | EIN | obere Schwelle überschritten |
| 2,0 V | EIN | untere Schwelle noch nicht erreicht |
| 1,7 V | AUS | untere Schwelle unterschritten |

Bei 2,0 V erscheinen in der Tabelle beide Zustände. Das ist beabsichtigt. Ohne den vorherigen Zustand oder einen bekannten Startpunkt lässt sich die Anzeige in diesem Bereich nicht eindeutig vorhersagen.

<figure markdown="span">
  ![Zweimal 2 V, zwei verschiedene Zustände. Der letzte Schwellenübertritt entscheidet.](../assets/images/fet/19.svg){ loading=lazy }

  <figcaption>Abb. 19 · Zweimal 2 V, zwei verschiedene Zustände. Der letzte Schwellenübertritt entscheidet.</figcaption>
</figure>

### 19.03 · Gekoppelte Transistorstufen

In einer diskreten Schaltung können zwei Transistorstufen so gekoppelt werden, dass eine Änderung der ersten die zweite beeinflusst und deren Reaktion die erste Änderung verstärkt. Ein gemeinsamer Sourcewiderstand kann beispielsweise das Bezugspotential beider Stufen verschieben.

Der entscheidende Moment liegt nahe der Schwelle. Eine kleine Änderung bringt das Kräfteverhältnis aus dem Gleichgewicht. Die Rückwirkung treibt die Schaltung in den anderen stabilen Zustand. Dort liegen andere interne Spannungen an. Für den Rückweg muss das Eingangssignal deshalb eine andere Grenze erreichen.

In [Kapitel 8](fet-2-kenngroessen.md#fet-08) wirkte die Gegenkopplung einer Änderung entgegen. Hier unterstützt die Mitkopplung den Zustandswechsel. Ob eine Rückwirkung erwünscht ist, hängt also davon ab, ob wir einen linearen Verstärker oder einen entschlossenen Schalter bauen wollen.

### 19.04 · Störfeste Empfangsanzeige

Bei einer Empfangsanzeige soll der Abstand der Schwellen gross genug sein, damit kleine Schwankungen keine unnötigen Wechsel auslösen. Ein zu grosser Abstand kann dagegen ein schwaches, aber gewünschtes Signal verbergen oder die Anzeige zu lange eingeschaltet halten.

Die Nachlaufschaltung aus [Kapitel 15](fet-4-zeit-audio-netzteil.md#fet-15) erfüllt eine andere Aufgabe. Der Kondensator bestimmt, wie schnell die Eingangsspannung sinkt. Die Hysterese entscheidet, an welchen Spannungen geschaltet wird. In einer Anzeige kann beides zusammenarbeiten.

Beim Lüfter aus [P03](fet-werkstatt-p03.md) können wir statt Volt direkt die Temperaturwerte des Sensors betrachten. Ein Modell startet bei 40 °C und stoppt bei 35 °C. Bei 38 °C läuft der Lüfter nach einer warmen Phase weiter. Beim Aufwärmen aus einem kalten Zustand bleibt er bei derselben Temperatur noch aus.

#### Lernlabor F07 · Warum braucht das Gate einen Widerstand?

<div class="fet-lab" data-lab="F07"></div>

!!! question "Selbsttest"
    Die Anzeige startet unterhalb von 1,8 V. Danach folgen 2,1 V, 2,4 V, 1,9 V und 1,6 V. Wie oft wechselt sie den Zustand?

??? success "Lösung anzeigen"
    Zweimal. Bei 2,4 V schaltet sie ein, bei 1,6 V wieder aus. Die Zwischenwerte liegen innerhalb der Hysterese.


## 20 · Wie Transistoren entscheiden { #fet-20 }

<small>Kennung FET-20</small>

Zwei Bedingungen sollen die Aufnahmeanzeige steuern. Der Empfänger muss ein Signal melden und die Aufnahme muss freigegeben sein. Aus dieser einfachen Forderung lassen sich vier wichtige Logikfunktionen entwickeln.

### 20.01 · UND durch Reihenschaltung

Wir nennen die Signalmeldung A und die Freigabe B. Die Zahl 1 bedeutet hier «Bedingung erfüllt», die Zahl 0 «Bedingung nicht erfüllt». Stell dir zwei Schalter in Reihe mit einer kleinen Anzeige vor. Der Stromkreis schliesst sich erst, wenn beide Schalter geschlossen sind. Für die leuchtende Anzeige gilt **A UND B**.

Jetzt ersetzen wir die Schalter im Gedankenversuch durch leitende oder sperrende Transistoren. Behalte die Frage im Auge, die wir beantworten wollen. Beobachten wir, ob Strom durch die Anzeige fliesst? Oder messen wir an einem bestimmten Punkt die Spannung gegen Masse?

Ein Transistor kann eine LED einschalten, indem er ihren unteren Anschluss auf fast 0 V zieht. Dann ist die Lampe an, obwohl ein Spannungsmesser am Schaltpunkt einen niedrigen Wert anzeigt. Das ist der Schlüssel zum Verständnis der folgenden Gatter.

### 20.02 · ODER durch Parallelschaltung

Für eine Sammelanzeige möchtest du wissen, ob einer von zwei Empfängern ein Signal meldet. Lege die beiden Schalter parallel. Jeder kann für sich den Weg schliessen. Auch wenn beide schliessen, bleibt der Weg geschlossen. Das ist das einschliessende **ODER**.

Prüfe besonders den Fall A = 1 und B = 1. In der Alltagssprache verwenden wir «oder» manchmal für eine Auswahl, bei der nur eine Möglichkeit erlaubt ist. Diese besondere Verknüpfung heisst in der Digitaltechnik exklusives ODER, kurz XOR. Bei zwei gleichzeitig erfüllten Bedingungen ergibt XOR eine 0.

Bei der Sammelanzeige wäre das unpraktisch. Gerade wenn beide Empfänger aktiv sind, soll die Lampe nicht erlöschen. Die Bedeutung der Anzeige entscheidet also, welches Gatter wir wählen.

<figure markdown="span">
  ![Schaltermodell. Für Durchgang links müssen beide Schalter schliessen. Rechts genügt ein geschlossener Zweig.](../assets/images/fet/20.svg){ loading=lazy }

  <figcaption>Abb. 20 · Schaltermodell. Für Durchgang links müssen beide Schalter schliessen. Rechts genügt ein geschlossener Zweig.</figcaption>
</figure>

### 20.03 · Negation und NAND

Eine Negation kehrt den Wahrheitswert um. Aus 1 wird 0 und umgekehrt. Bei **NAND** negieren wir das gemeinsame Ergebnis von A UND B. Nur die Kombination 1 und 1 ergibt am Ausgang eine 0.

So lässt sich die Funktion am Spannungsmesspunkt nachvollziehen. Ein Widerstand zieht den Ausgang zum positiven Pol. Zwei n-Kanal-Schalter in Reihe führen vom Ausgang zur Masse. Solange wenigstens einer offen ist, bleibt der Ausgang hoch. Erst wenn beide leiten, wird er niedrig.

Achte auf den sprachlichen Unterschied. «Es sind nicht beide eingeschaltet» lässt den Fall zu, dass einer eingeschaltet ist. «Beide sind ausgeschaltet» meint nur den Fall 0 und 0. Ein verlorener Negationsstrich kann also die Funktion einer Schaltung verändern.

### 20.04 · NOR und logische Äquivalenz

Verbinden wir die beiden Schalter nach Masse parallel, genügt schon ein aktiver Eingang, um den Ausgang herunterzuziehen. Nur bei zwei inaktiven Eingängen bleibt er hoch. Diese Funktion heisst **NOR**.

| A | B | UND | ODER | NAND | NOR |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 1 | 1 | 0 |
| 1 | 0 | 0 | 1 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 |

Lies die letzte Spalte nochmals als Satz. Der Ausgang ist nur dann aktiv, wenn A inaktiv **und** B inaktiv ist. Bei NAND genügt es dagegen, dass A inaktiv **oder** B inaktiv ist. Das sind die beiden Regeln von De Morgan für zwei Eingänge. Du kannst sie direkt aus den vier Zeilen gewinnen, ohne zuerst eine Formel auswendig zu lernen.

!!! question "Selbsttest"
    Eine rote Lampe soll immer dann warnen, wenn mindestens eine von zwei nötigen Freigaben fehlt. Welche Spalte beschreibt die leuchtende Lampe mit dem Wert 1?

??? success "Lösung anzeigen"
    NAND. Nur bei zwei vorhandenen Freigaben bleibt die Warnung aus. Prüfe beim Anschliessen zusätzlich, ob die echte Anzeige auf einen hohen oder einen niedrigen Pegel reagiert.


## 21 · Vom Einzelbauteil zum CMOS-Inverter { #fet-21 }

<small>Kennung FET-21</small>

Auf dem Steckbrett braucht ein Inverter nur wenige Bauteile. Auf einem Chip teilen sich viele solcher Stufen dieselbe Fläche. Was verändert sich, wenn sie so dicht nebeneinander liegen und einander in schneller Folge ansteuern?

### 21.01 · Planartechnik und integrierte Bauteile

Bei einem diskreten Widerstand erkennst du den Körper und die beiden Anschlussdrähte. In einer integrierten Schaltung kann ein schmaler leitender Streifen zwischen zwei Kontakten die gleiche Aufgabe übernehmen. Bei gleicher Breite und Schichtdicke erhöht ein längerer Weg den Widerstand. Ein breiterer Streifen bietet mehr parallele Wege.

Der Streifen muss elektrisch von seiner Umgebung getrennt sein. Je nach Herstellungsverfahren geschieht dies durch Isoliermaterial oder durch gesperrte Halbleiterübergänge. Kontakte und Metallschichten verbinden die einzelnen Elemente. Zwischen benachbarten Leitern entstehen dabei kleine Kapazitäten.

Ein grosser Widerstand kann viel Chipfläche beanspruchen. Deshalb übernehmen Transistoren in integrierten Schaltungen häufig auch Aufgaben, für die wir auf dem Steckbrett Widerstände verwenden würden. Die günstigste Schaltung auf einer Leiterplatte kann auf einem Chip eine andere sein.

### 21.02 · Statische, dynamische und komplementäre Logik

Ein Inverter mit einem Widerstand nach Plus und einem n-Kanal-Transistor nach Masse hat einen Nachteil. Bei niedrigem Ausgang fliesst fortlaufend Strom durch Widerstand und Transistor. Bei hohem Ausgang muss der Widerstand die nachfolgende Kapazität aufladen. Ein grosser Widerstand spart im ersten Fall Strom, verlangsamt aber den zweiten Vorgang.

Ein **CMOS-Inverter** verwendet oben einen p-Kanal-MOSFET und unten einen n-Kanal-MOSFET. Beide Gates liegen am Eingang. Die beiden Drains bilden den Ausgang. Bei niedrigem Eingang leitet der obere Schalter und der Ausgang steigt. Bei hohem Eingang leitet der untere Schalter und der Ausgang sinkt.

In beiden stabilen Zuständen sperrt idealerweise jeweils einer der beiden Transistoren. Beim Übergang können für kurze Zeit beide leiten. Zusätzlich muss die Ausgangskapazität geladen oder entladen werden. Darum benötigt ein schnell schaltender CMOS-Baustein auch dann Leistung, wenn die ruhende Schaltung sehr wenig Strom aufnimmt.

<figure markdown="span">
  ![CMOS-Inverter als Funktionsbild. Links ist der Eingang niedrig, rechts hoch. Der jeweils leitende Zweig ist grün.](../assets/images/fet/21.svg){ loading=lazy }

  <figcaption>Abb. 21 · CMOS-Inverter als Funktionsbild. Links ist der Eingang niedrig, rechts hoch. Der jeweils leitende Zweig ist grün.</figcaption>
</figure>

### 21.03 · Ersatzschaltbild und Miller-Effekt

Zwischen Gate und Drain besteht eine kleine Kapazität. Warum kann sie am Eingang stärker wirken als ihr Zahlenwert erwarten lässt? Betrachte die Spannungen auf beiden Seiten gleichzeitig.

Während das Gate um 0,1 V steigt, fällt der Drain in einem kleinen annähernd linearen Bereich um 0,5 V. Der Unterschied zwischen beiden Anschlüssen ändert sich dadurch um 0,6 V. Eine Kapazität von 2 pF benötigt dafür eine Ladungsänderung von 1,2 pC. Vom Eingang aus betrachtet wurden diese 1,2 pC schon bei einer Eingangsänderung von 0,1 V bewegt. Das entspricht in diesem Beispiel 12 pF.

Diese scheinbare Vergrösserung heisst **Miller-Effekt**. Die Bauteilgeometrie ist gleich geblieben. Die gegenläufige Bewegung des Ausgangs verursacht die zusätzliche Ladungsbewegung. Die Rechnung gilt für die angenommene lokale Verstärkung. Für einen vollständigen digitalen Schaltvorgang müssen die verschiedenen Phasen getrennt betrachtet werden.

### 21.04 · Anstiegszeit und angeschlossene Gatter

Jeder weitere Eingang, der am Ausgang hängt, bringt Kapazität mit. Hinzu kommen Leiterbahnen und Messspitzen. Der Ausgangstreiber muss für alle gemeinsam die nötige Ladung bereitstellen. Deshalb kann ein Ausgang, der im langsamen Versuch zehn Eingänge sicher schaltet, bei hohem Tempo zu spät ankommen.

Für ein einfaches RC-Modell beträgt die Anstiegszeit von 10 auf 90 Prozent ungefähr 2,2 · R · C. Bei 100 Ω wirksamem Treiberwiderstand und 50 pF Last sind das rund 11 ns. Verdoppeln wir die Kapazität, erhalten wir rund 22 ns.

Die Anstiegszeit ist etwas anderes als die Laufzeit durch ein Gatter. Die eine beschreibt den Übergang einer Flanke. Die andere beschreibt, wann die Reaktion am Ausgang gegenüber dem Eingang eintritt. In einem Zeitdiagramm brauchst du für beide Messungen genau definierte Bezugspunkte.

### 21.05 · CMOS an 3,3 V und 5 V

Ein Mikrocontroller mit 3,3 V soll einen Eingang an einer 5-V-Schaltung steuern. Ob das zuverlässig funktioniert, entscheidet ein Vergleich der garantierten Pegel. \(V_{OH(min)}\) ist der kleinste zugesicherte hohe Ausgangspegel. \(V_{IH(min)}\) bezeichnet die untere Grenze für einen sicher erkannten hohen Eingang.

In einem erfundenen Datenblatt garantiert der Ausgang mindestens 2,9 V. Der Eingang verlangt mindestens 3,5 V. Es fehlen 0,6 V Reserve. Ein einzelnes Exemplar könnte im Versuch trotzdem schalten. Die geforderte Funktion ist damit über alle zulässigen Bedingungen noch nicht belegt.

Prüfe ebenso den niedrigen Pegel. Der höchste zugesicherte niedrige Ausgangswert muss unter dem maximal zulässigen niedrigen Eingangswert liegen. Für die Gegenrichtung prüfst du zusätzlich die zulässige Eingangsspannung. Ein 5-V-Ausgang kann einen 3,3-V-Eingang überfordern. Ein geeigneter Pegelwandler berücksichtigt Richtung und Signalart.

!!! question "Selbsttest"
    Ein Ausgang garantiert mindestens 3,0 V für hoch. Der Eingang braucht 2,0 V. Welche Reserve bleibt, und welche Frage ist damit noch offen?

??? success "Lösung anzeigen"
    Die Reserve für hoch beträgt 1,0 V. Für eine vollständige Beurteilung fehlen noch der niedrige Pegel, die zulässigen Spannungen sowie Strom- und Zeitbedingungen.


## 22 · Ladung als Speicher { #fet-22 }

<small>Kennung FET-22</small>

Der nächste Gedanke verbindet die offen gelassene Gateleitung aus [Kapitel 4](fet-1-grundlagen.md#fet-04) mit der Anzeige aus [Kapitel 6](fet-2-kenngroessen.md#fet-06). Eine Ladung, die uns beim Schalter Schwierigkeiten machte, kann für kurze Zeit eine Information speichern.

### 22.01 · Dynamischer Speicher und Leckstrom

Ein geschlossener Schalter verbindet einen kleinen Kondensator mit einer Signalquelle. Nach dem Öffnen bleibt am Kondensator zunächst die zuletzt erreichte Spannung. Eine nachfolgende hochohmige Stufe kann diese Spannung auswerten. Genau dieses Prinzip nutzen Abtast- und Halteschaltungen.

Über abgeschaltete Transistoren, Isolationsschichten und Leiterbahnen fliessen kleine Leckströme. Bei 10 pF Speicherkapazität und einem angenommenen konstanten Leckstrom von 1 nA verändert sich die Spannung in 1 ms um 0,1 V. Die Rechnung folgt derselben Beziehung wie die Restwelligkeit eines Netzteils.

Ob 0,1 V schon zu viel sind, hängt von der Anwendung ab. Für eine digitale Entscheidung kann der Wert noch innerhalb der zulässigen Reserve liegen. Bei einer genauen analogen Abtastung könnte er das Ergebnis unbrauchbar machen. Temperatur und Haltezeit gehören deshalb zu jeder brauchbaren Angabe.

### 22.02 · Getaktete Inverter

Ein dynamischer Inverter kann zunächst einen internen Knoten aufladen. Danach trennt ein Taktsignal die Ladequelle ab. In der Auswertephase entscheidet das Eingangssignal, ob ein leitender Weg den Knoten entlädt. Bleibt der Weg gesperrt, hält die vorhandene Ladung den Pegel zunächst oben.

Beim Lesen historischer Schaltungen mit mehreren getakteten Transistoren hilft ein Blatt Papier. Zeichne für jede Phase nur die gerade leitenden Wege ein. Markiere anschliessend jeden Knoten, der in dieser Phase keine niederohmige Verbindung mehr hat. Dort kann die vorherige Ladung entscheidend sein.

| Phase des vereinfachten Modells | Ladeweg | Entladeweg | Beobachtung |
|---|---|---|---|
| Vorladen | offen für Strom | gesperrt | der Knoten erreicht hoch |
| Auswerten bei Eingang 0 | gesperrt | gesperrt | der Knoten bleibt vorläufig hoch |
| Auswerten bei Eingang 1 | gesperrt | leitend | der Knoten fällt auf niedrig |

Die letzten beiden Zeilen sind alternative Ergebnisse derselben Phase. Gerade diese Unterscheidung verhindert, dass man beim Lesen des Zeitdiagramms einen zusätzlichen Takt erfindet.

### 22.03 · Schieberegister und Taktphasen

Ein Schieberegister gibt gespeicherte Bits in einer festen Reihenfolge weiter. Stell dir zwei Speicherstellen vor. Während der ersten Taktphase übernimmt die erste Stelle den Eingangswert. Die zweite bleibt geschlossen. In der nächsten Phase hält die erste ihren Wert und die zweite übernimmt ihn.

Sind beide Stellen gleichzeitig durchsichtig, kann eine Änderung mehrere Stufen auf einmal durchlaufen. Zeitlich getrennte Taktphasen mit einer kleinen Pause dazwischen verhindern das in diesem Modell. Bei einer Vierphasenanordnung lassen sich Vorladen und Übertragen auf weitere Zeitfenster verteilen. Die Zahl der Phasen sagt allein noch nichts über die Zahl gespeicherter Bits aus.

Schreibe drei Spalten für Eingang, erste und zweite Stelle. Trage am Eingang nacheinander 1, 0 und 1 ein. Kopiere in jeder Phase nur den freigegebenen Wert. Bei einer invertierenden Stufe musst du beim Kopieren zusätzlich den Wert umkehren. Zwei aufeinanderfolgende Inversionen ergeben wieder das ursprüngliche Bit.

<figure markdown="span">
  ![Nicht überlappende Takte. Die Pausen trennen die Übernahme in die erste und die zweite Speicherstelle.](../assets/images/fet/22.svg){ loading=lazy }

  <figcaption>Abb. 22 · Nicht überlappende Takte. Die Pausen trennen die Übernahme in die erste und die zweite Speicherstelle.</figcaption>
</figure>

### 22.04 · Fläche und Leistungsbedarf im Vergleich

Die frühe Integration profitierte davon, dass sich viele MOS-Strukturen auf kleiner Fläche unterbringen liessen. Die historischen Flächenangaben gehören zu den damaligen Fertigungsverfahren. Für eine heutige Schaltung ist oft eine andere Frage ergiebiger. Wie häufig wird welche Kapazität umgeladen?

Für einen idealisierten CMOS-Knoten gilt bei vollständigen Lade- und Entladezyklen näherungsweise:

\[
P = C \cdot U^2 \cdot f
\]

Hier zählt \(f\) die tatsächlichen vollständigen Zyklen dieses Knotens pro Sekunde. Bei 20 pF, 3,3 V und einer Million Zyklen pro Sekunde ergeben sich rund 0,218 mW. Die gleiche Kapazität bei 5 V benötigt rund 0,5 mW.

Das ist die dynamische Leistung dieses einen Knotens. Zum ganzen Chip gehören weitere Knoten, Leckströme und kurzzeitige Ströme während der Übergänge. Ein langsamer getaktetes Display und ein Funkprozessor mit ständig aktiver Signalverarbeitung nutzen ihre Energie deshalb auf ganz unterschiedliche Weise.

!!! question "Selbsttest"
    Du halbierst die Betriebsspannung im idealisierten Modell bei gleicher Kapazität und gleicher Schalthäufigkeit. Wie ändert sich die dynamische Leistung?

??? success "Lösung anzeigen"
    Sie sinkt auf ein Viertel, weil die Spannung quadratisch eingeht. Ob ein konkreter Baustein bei der kleineren Spannung noch funktioniert, ist eine eigene Datenblattfrage.

## Weiter

Die Reihe geht weiter mit der Auswahl der passenden Schaltung und der Fehlersuche: [FET 6](fet-6-auswahl-fehlersuche.md). Zurück zu [FET 4](fet-4-zeit-audio-netzteil.md) oder zur [Übersicht der Freiwilligen Vertiefungen](vertiefungen.md).

!!! question "Deine Meinung zählt"
    Hilft dir diese Form des Lernens? Schreib mir: [hamradio@sauder.ch](mailto:hamradio@sauder.ch?subject=R%C3%BCckmeldung%20FET%205%20(Beta)).
