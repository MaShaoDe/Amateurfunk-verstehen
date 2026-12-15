---
title: "FET 6: Auswahl und Fehlersuche (Beta)"
description: "Beta: den passenden Transistor für Anzeige, Detektor und Empfängereingang auswählen, systematisch Fehler suchen und Messungen nachvollziehbar dokumentieren. Mit Übungen am Bildschirm."
kennung: FET-6
---

# FET 6: Auswahl und Fehlersuche (Beta)

<small>Kennung FET-6 · Kapitel 23 · Elektronik am Funkplatz, Ausgabe 2027</small>

!!! warning "Beta, erste Lesefassung"
    Das ist eine freiwillige Vertiefung über den Prüfungsstoff hinaus. Einzelne Grundlagen daraus (Spiegelfrequenz, Innenwiderstand, Filter, Dezibel) kommen auch im Fragenkatalog und in der Formelsammlung vor. Die Übungen sind vereinfachte Lernmodelle mit Beispielwerten. Der Aufbau [P01](fet-werkstatt-p01.md) in der Fehlersuche ist noch nicht auf dem Breadboard erprobt.

Zum Schluss der Reihe geht es um das Handwerk: Welchen Transistor nimmst du für welche Aufgabe, wie suchst du einen Fehler, ohne auf Verdacht Teile zu tauschen, und wie hältst du eine Messung so fest, dass jemand anderes sie nachvollziehen kann? Vorwissen: [FET 1](fet-1-grundlagen.md) bis [FET 5](fet-5-schalten-logik.md).

!!! tip "So arbeitest du mit dieser Seite"
    Sage vor jeder Messung, was sie klären soll und welche zwei Möglichkeiten sie voneinander unterscheidet. Erst dann misst du.

## 23 · Die richtige Schaltung für den Funkplatz { #fet-23 }

<small>Kennung FET-23</small>

Ein Karton auf dem Arbeitstisch enthält mehrere Transistoren. Auf einem steht ein eindrücklich hoher Stromwert. Ein anderer hat eine besonders kleine Eingangskapazität. Welchen würdest du für die Stationsanzeige verwenden? Und welchen für den Detektor?

### 23.01 · Kanalwiderstand und Schaltzeit

Beginne mit der Aufgabe. Für eine Leuchtdiode mit 3 mA ist selbst ein Widerstand von 5 Ω im eingeschalteten Kanal oft unbedeutend. Der Spannungsabfall beträgt 15 mV. Bei 2 A wären es rechnerisch 10 V und 20 W. Schon die Rechnung zeigt, dass wir für die zweite Anwendung eine andere Auslegung brauchen.

Bei häufigem Schalten kommt eine weitere Eigenschaft hinzu. Während des Übergangs können am Transistor gleichzeitig Spannung und Strom anliegen. Je länger diese Überlappung dauert und je häufiger sie sich wiederholt, desto mehr Energie wird in Wärme umgesetzt. Eine grosse Gate-Ladung kann einen schwachen Treiber überfordern.

Vergleiche daher für eine langsam geschaltete Anzeige zuerst die verfügbare Gatespannung und das Gehäuse. Für eine schnelle Leistungsstufe kommen die Ladungsdaten, der Treiber, die Stromwege und die Kühlung hinzu. Der grösste aufgedruckte Stromwert ist selten das entscheidende Auswahlkriterium.

### 23.02 · Spannungsfestigkeit und Rauschen

Ein Empfängereingang braucht eine andere Reihenfolge. Welche Impedanz hat die Quelle im Nutzbereich? Wie stark sind die grössten gleichzeitig auftretenden Signale? Welche Bandbreite soll durchgelassen werden? Erst mit diesen Informationen kannst du die Rauschdaten zweier Bauteile sinnvoll gegenüberstellen.

Bei einer hochohmigen Quelle kann schon ein kleiner Rauschstrom eine merkliche Rauschspannung verursachen. Bei einer niederohmigen Quelle fällt dieselbe Wirkung geringer aus. Ein Bauteil mit sehr kleinem Spannungsrauschen ist deshalb nicht automatisch an jeder Quelle überlegen.

Halte die zugesicherte Betriebsspannung, die zulässige Gate-Source-Spannung und den Schutz des Eingangs getrennt auseinander. Eine hohe erlaubte Drainspannung sagt wenig darüber aus, welche Spannung das Gate verträgt. In historischen Schaltungen findest du häufig nur eine Typenbezeichnung. Für einen Ersatz brauchst du die Bedingungen am Einbauort.

### 23.03 · Systematisch Fehler suchen

Zurück zur Stationsanzeige. Die LED ist dunkel. Du erwartest 5 V Versorgung und einen Einschaltbefehl. Statt den Transistor auf Verdacht zu wechseln, sag vor jeder Messung, welche zwei Möglichkeiten das Ergebnis voneinander unterscheiden soll.

| Beobachtung am Modell [P01](fet-werkstatt-p01.md) | Was damit geklärt ist | Nächste Gegenprobe |
|---|---|---|
| Zwischen roter und schwarzer Schiene liegen 5 V | Die Quelle erreicht das Breadboard | B2 gegen die schwarze Schiene messen |
| B2 liegt auf 0 V | Source hat das erwartete Potential | B3 direkt gegen B2 messen |
| B3 gegen B2 zeigt 0 V trotz Befehl | Die Ansteuerung fehlt am Gate | Beide Enden des grünen Kabels prüfen |
| B3 gegen B2 zeigt 5 V | Die Steuerspannung liegt an | Spannung über R1 messen |
| Über R1 liegen rund 3 V | Durch 1 kΩ fliessen etwa 3 mA | Prüfen, ob der Strom tatsächlich durch die LED fliesst |

Ein einzelner Messwert kann zu mehreren Fehlern passen. Bei 0 V über dem Vorwiderstand könnte die LED falsch herum stecken, ein Kontakt offen sein oder der Transistor sperren. Die nächste Messung soll die Liste verkürzen. Für Durchgangsmessungen am abgezogenen Kabel schaltest du den Aufbau vorher aus.

<figure markdown="span">
  ![Messfolge für die Stationsanzeige P01. Der letzte Schritt erfasst den Spannungsabfall am LED-Vorwiderstand.](../assets/images/fet/23.svg){ loading=lazy }

  <figcaption>Abb. 23 · Messfolge für die Stationsanzeige P01. Der letzte Schritt erfasst den Spannungsabfall am LED-Vorwiderstand.</figcaption>
</figure>

### 23.04 · Eine Entscheidung dokumentieren

Am Ende eines guten Versuchs kann eine zweite Person deine Schlussfolgerung nachvollziehen. Ein kurzer Eintrag genügt, wenn er die Bedingungen festhält. Hier ist ein vollständig ausgerechnetes Beispiel mit Modellwerten.

**Fragestellung.** Warum geht die Spannung am Detektor beim Anschliessen des Aufnahmegeräts zurück?

**Aufbau.** Sinus mit 1 kHz, Quellenspannung 100 mV effektiv, Innenwiderstand 10 kΩ. Die Last beträgt 10 kΩ. Alle Wechselspannungen beziehen sich auf denselben Massepunkt. Der zusätzliche Einfluss des Messgeräts wird im Modell vernachlässigt.

**Vergleich.** Ohne Last 100 mV. Mit direkter Last 50 mV. Mit einem Puffer von 990 kΩ Eingangswiderstand liegen am Detektor 99 mV. An derselben Last hinter dem Puffer ergeben sich bei einer Übertragung von 0,9 genau 89,1 mV.

**Entscheidung.** Der Puffer vermindert die Belastung. Als nächste Gegenprobe wiederholen wir die Messung am unteren und oberen Ende des gewünschten Tonbereichs. Bleibt das Ergebnis nur bei 1 kHz gut, untersuchen wir den Frequenzgang.

Damit kennen wir die Ursache für das leiser gewordene Signal aus dem [ersten Kapitel](fet-1-grundlagen.md#fet-01) im betrachteten Modell. Am realen Gerät ist die Erklärung eine prüfbare Vermutung. Der Unterschied zwischen beidem gehört zum Handwerk.

#### Lernlabor F09 · Die Anzeige bleibt dunkel

<div class="fet-lab" data-lab="F09"></div>

#### Lernlabor F15 · Kann jemand deine Messung wiederholen?

<div class="fet-lab" data-lab="F15"></div>

!!! question "Selbsttest"
    Ein Kollege nennt als einzigen Messwert «am Gate 3 V». Welche drei Angaben brauchst du zuerst?

??? success "Lösung anzeigen"
    Frage nach dem Bezugspunkt, dem Sourcepotential und dem eingesetzten FET-Typ. Damit kannst du \(U_{GS}\) bestimmen und die Bedeutung des Werts einordnen. Für eine Aussage über den Laststrom brauchst du zusätzlich die Beschaltung und den Betriebszustand.

## Weiter

Das war die letzte Seite der Reihe. Weiter zur [Werkstatt](fet-werkstatt.md) mit dem Versuch P01 und den sieben weiteren Bausätzen. Zurück zu [FET 5](fet-5-schalten-logik.md) oder zur [Übersicht der Freiwilligen Vertiefungen](vertiefungen.md).

!!! question "Deine Meinung zählt"
    Hilft dir diese Form des Lernens? Schreib mir: [hamradio@sauder.ch](mailto:hamradio@sauder.ch?subject=R%C3%BCckmeldung%20FET%206%20(Beta)).
