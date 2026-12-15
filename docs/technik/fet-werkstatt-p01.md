---
title: "P01 · Eine Stationsanzeige auf dem Breadboard (Beta)"
description: "Beta, ungetestet: LED über einen MOSFET schalten, Steuerkabel abziehen und die Anzeige erklären. Mit Steckplan und Gerber-Dateien zum Bestellen der Leiterplatte."
kennung: FET-W-P01
---

# P01 · Eine Stationsanzeige auf dem Breadboard (Beta)

<small>Kennung FET-W-P01 · Probeaufbau · Elektronik am Funkplatz, Ausgabe 2027</small>

!!! warning "Beta: noch nicht praktisch getestet"
    Probeaufbau, noch nicht praktisch getestet. Nur mit strombegrenzter Gleichspannungsquelle arbeiten. Vor dem Umstecken ausschalten. Beachte die [Hinweise vor dem ersten Versuch](fet-werkstatt.md#vorher).

[Gerber-Dateien und Beschreibung (ZIP, 17 kB)](../assets/downloads/FET-P01-Stationsanzeige.zip){ .md-button }

Die Leiterplatte kannst du mit den Gerber-Dateien selbst bestellen. Den fertigen Bausatz mit Leiterplatte und Bauteilen kannst du bei uns online bestellen.

**Ziel** · Du schaltest eine rote LED über einen Transistor. Dann ziehst du das Steuerkabel ab und prüfst, weshalb die Anzeige von selbst erlischt. Der Versuch verwendet eine eigene 5-V-Quelle. Er ist ein Vorversuch für eine spätere 12-V-Anwendung.

## Erst am Bildschirm

Falls du den Kurs zur Hand hast, öffne F07. Sonst beginne direkt mit dem Material. Wähle «5 V», danach «Offen». Wiederhole den Versuch ohne R2 im Modell. Was ist nach dem Abziehen noch vorhersagbar?

## Material

Für den Tasterversuch einen Schliesser zwischen J1.1 (+5 V) und J1.2 (CTRL) anschliessen. J1.3 ist GND.

- Ein Breadboard mit 830 Kontakten und Steckkabeln mit Stiften an beiden Enden
- Eine geregelte 5-V-Gleichspannungsquelle, für diesen Versuch auf 20 mA Strombegrenzung eingestellt, und ein Multimeter
- Q1, ein onsemi 2N7000 im bedrahteten TO-92-Gehäuse. Pin 1 ist Source, Pin 2 Gate, Pin 3 Drain. Prüfe die Gehäuseansicht im Datenblatt. Die Reihenfolge im Steckplan folgt den Pinnummern. Der 2N7002 hat ein anderes Gehäuse.
- D1, eine bedrahtete rote 5-mm-LED, die schon bei 3 mA gut sichtbar ist. Das lange Bein einer ungekürzten LED ist üblicherweise die Anode. Kontrolliere die Markierung der Kathode.
- R1 mit 1 kΩ und R2 mit 100 kΩ, je ¼ W. Bei vier Farbringen sind die ersten drei bei R1 braun, schwarz, rot und bei R2 braun, schwarz, gelb.

## Schaltbild

<figure markdown="span">
  ![Schaltung der Stationsanzeige](../assets/images/fet/p01-schema.svg){ loading=lazy }
  <figcaption>Schaltung der Stationsanzeige</figcaption>
</figure>

J1 bezeichnet die spätere Stiftleiste. Auf dem Breadboard genügen Kabel. Gleich beschriftete Anschlüsse sind elektrisch verbunden. CTRL ist der Steuereingang. GND ist unser gemeinsamer Nullpunkt.

Verfolge den Weg vom Pluspol über R1, die LED und den leitenden Transistor zurück zu GND. R1 begrenzt den Strom durch die LED. R2 verbindet das Gate hochohmig mit Source und entlädt es, wenn du die Steuerleitung löst.

## Steckplan

<figure markdown="span">
  ![Breadboard von oben mit allen Bauteilen und Kabeln von P01 Stationsanzeige](../assets/images/fet/p01-steckplan.svg){ loading=lazy }
  <figcaption>Steckplan P01 Stationsanzeige: so sieht dein Breadboard am Ende aus</figcaption>
</figure>

Hellblaue Balken zeigen, welche Löcher miteinander verbunden sind: oben A bis E einer Spalte, unten F bis J. Die Mitte trennt oben und unten. Rote und schwarze Kabel führen zu den Stromschienen. Stecke zuerst die Bauteile, dann die Kabel und schliesse das Netzteil zuletzt an. Mehr dazu: [So liest du den Steckplan](fet-werkstatt.md#steckplan-lesen).

1. Schalte die Versorgung aus. Lass das grüne Kabel zunächst weg.
2. Setze Q1 mit Source in B2, Gate in B3 und Drain in B4. Spreize die Drähte bei Bedarf vorsichtig mit Abstand zum Gehäuse.
3. Stecke R2 senkrecht über die Mitte von E3 nach F3. Damit liegt das Gate über 100 kΩ an Masse.
4. Stecke R1 senkrecht von F7 nach E7. Stecke die Anode (langes Bein) der LED in C7 und die Kathode in C4.
5. Stecke die schwarzen und roten Kabel zu den Stromschienen wie im Bild und in der Kabelliste. Verbinde obere und untere Schiene.
6. Schliesse die Quelle an: Plus an die rote, Minus an die schwarze Schiene. Kontrolliere die Anschlüsse vor dem Einschalten. Die LED sollte aus bleiben.
7. Schalte aus. Stecke das grüne Kabel von A3 zur roten Schiene (+5 V). Schalte wieder ein. Die LED sollte leuchten.
8. Ziehe das grüne Kabel an der Schiene ab, halte den freien Stift von anderen Kontakten fern und beobachte die LED. R2 zieht das Gate wieder auf 0 V. Schalte danach aus.

??? note steckplan "Lochtabelle: welches Bauteil in welches Loch"

    | Bauteil | Anschlüsse und Löcher |
    |---|---|
    | Q1 · 2N7000 | Pin 1 (S): B2, Pin 2 (G): B3, Pin 3 (D): B4 |
    | D1 · LED rot | Pin 1 (Kathode, kurzes Bein): C4, Pin 2 (Anode, langes Bein): C7 |
    | R1 · 1k | Pin 1: F7, Pin 2: E7 |
    | R2 · 100k | Pin 1: E3, Pin 2: F3 |

??? note steckplan "Kabelliste"

    | Kabel | Von Loch | Nach | Bemerkung |
    |---|---|---|---|
    | schwarz | A2 | Schiene − (schwarz) |  |
    | schwarz | J3 | Schiene − (schwarz) |  |
    | grün, gestrichelt | A3 | Schiene + (rot) | J2 zuerst weglassen |
    | rot | J7 | Schiene + (rot) |  |

    Verbinde zusätzlich die obere mit der unteren Schiene: rotes Kabel zwischen den beiden roten Schienen, schwarzes Kabel zwischen den beiden schwarzen Schienen (rechts im Bild). Bei Breadboards mit durchgehenden Schienen entfällt das.

## Messen

Schwarz in COM, Rot in die Spannungsbuchse. Wähle Gleichspannung. Lass die schwarze Spitze an der schwarzen Schiene. Nutze freie Kontakte der angegebenen Gruppe. Alle Zahlen sind Modellwerte, keine Messungen an einem Prototyp.

| Messpunkt | Steuerkabel offen | Steuerkabel an +5 V |
|---|---|---|
| Rote Schiene, Versorgung | 5 V | 5 V |
| B2, Source | 0 V | 0 V |
| B3, Gate | etwa 0 V | etwa 5 V |
| B4, Drain | kein fester Sollwert wegen des kleinen, messgeräteabhängigen LED-Stroms ableitbar | näherungsweise 0 V |
| C7, LED-Anode | etwa 5 V | bei angenommener LED-Spannung 2 V ungefähr 2 V |

Für den Strom messen wir direkt über R1. Rot an C2, Schwarz an C6. Beispiel bei leuchtender LED mit 3 V über R1. Teile 3 V durch 1000 Ω. Das ergibt 0,003 A oder 3 mA. Du brauchst dafür keinen Strommessbereich.

## Wenn die Anzeige dunkel bleibt

- Fehlen an C2 die 5 V? Schalte aus und prüfe die Quelle und A2/A4. Bei aktiver Strombegrenzung erst nach Kurzschlüssen suchen.
- Liegen bei gesteckter Brücke an B9 gegen B8 keine 5 V an? Kontrolliere D9 und E2.
- Stimmen Versorgung und Steuerspannung? Prüfe spannungslos die LED-Polung, die Pinfolge von Q1 und den Wert von R1.
- Bleibt die Anzeige nach Entfernen der Brücke an? Prüfe R2 und die Verbindung zwischen D4 und D8.

## Erkläre es selbst

Warum leuchtet die LED, obwohl R2 an Masse liegt? Die Brücke hält das Gate auf 5 V. Durch R2 fliessen dabei nur 5 V geteilt durch 100 kΩ, also 50 µA. Der LED-Strom fliesst in einem anderen Zweig.

Warum ist ein niedriger Wert am Drain bei leuchtender LED plausibel? Der leitende MOSFET verbindet Drain über einen kleinen Widerstand mit Source. Ein grosser Teil der Versorgungsspannung fällt an R1 und der LED ab.

## Stand

Entwurf für das Lernlabor. Der 2N7000 ist hier für eine kleine LED-Last mit 5 V am Gate gewählt. Die Schaltung ist nicht als allgemeiner Lastschalter für Stationszubehör ausgelegt. Vor einer Kursfreigabe sind ein Probeaufbau und Messungen erforderlich. Datenblattgrundlage ist onsemi NDS7002A/D, Seiten 1 und 3.


## Die Platine richtig anschliessen

Halte die Platine mit der Beschriftung zu dir und J1 links. Pin 1 hat ein quadratisches Lötauge. Schalte die Versorgung vor dem Stecken aus.

| J1 | Aufdruck | Funktion |
|---|---|---|
| 1 | +5V | Pluspol der geregelten 5-V-Versorgung |
| 2 | CTRL | Steuereingang. Mit Pin 1 verbunden leuchtet die LED. Mit Pin 3 verbunden oder offen bleibt sie aus. |
| 3 | GND | Minuspol und gemeinsamer Bezugspunkt für die Messungen |

Verbinde Pin 1 und 3 niemals direkt miteinander. Stecke zum Testen jeweils nur eine Brücke zwischen 1 und 2 oder zwischen 2 und 3.

D1 hat eine Kathode (K, Minuszeichen, abgeflachte Gehäuseseite) und eine Anode (A, Pluszeichen). Bei Q1 steht S für Source, G für Gate und D für Drain. Prüfe die Anschlussfolge am Datenblatt. R1 (1 kΩ) begrenzt den LED-Strom. R2 (100 kΩ) zieht das offene Gate auf Masse. Beide Widerstände kannst du in beliebiger Richtung einsetzen.

## Zusatzversuch mit Sprechtaste

Die LED zeigt an, dass die Taste gedrückt ist. Damit simulierst du am Tisch die Sprechtaste (PTT) einer Funkstation. Die Anzeige bestätigt keine tatsächliche HF-Aussendung. Ein Funkgerät bleibt während des gesamten Versuchs abgetrennt.

1. Schalte die 5-V-Quelle aus. Entferne die Steuerbrücke. Verwende einen potentialfreien Taster mit zwei Anschlüssen, der beim Drücken schliesst.
2. Auf dem Breadboard ersetzt du das grüne Kabel durch den Taster mit zwei Leitungen zwischen A3 und der roten Schiene.
3. Auf der Platine verwendest du stattdessen eine dreipolige Buchsenleiste mit abgezweigten Leitungen. Verbinde +5 V mit Pin 1 und Masse mit Pin 3. Verbinde eine Seite des Tasters mit derselben +5-V-Leitung und die andere mit Pin 2 (CTRL). Pin 1 muss dabei weiterhin die Platine versorgen. Entferne jede Brücke von CTRL nach GND.
4. Schalte ein. Die LED bleibt dunkel. Drücke den Taster. Die LED leuchtet. Lass los. R2 zieht das Gate wieder auf 0 V und die LED erlischt.
5. Miss die Spannung zwischen CTRL und GND beim Drücken und Loslassen. Erwartet werden abwechselnd rund 5 V und 0 V.

**Variante mit bleibender Anzeige** · Ersetze den Taster bei abgeschalteter Versorgung durch einen rastenden Ein/Aus-Schalter. Die LED zeigt jetzt die gewählte Schalterstellung an. Beide Varianten verwenden einen externen Kontakt.

## Bestückungsseite

<figure markdown="span">
  ![Platinenansicht](../assets/images/fet/p01-platine.svg){ loading=lazy }
  <figcaption>Platinenansicht</figcaption>
</figure>

## Rückseite

<figure markdown="span">
  ![Rückseite mit Copyright](../assets/images/fet/p01-rueckseite.svg){ loading=lazy }
  <figcaption>Rückseite mit Copyright</figcaption>
</figure>

Zurück zur [FET Werkstatt](fet-werkstatt.md#projekte) und zur [Übersicht der Freiwilligen Vertiefungen](vertiefungen.md).
