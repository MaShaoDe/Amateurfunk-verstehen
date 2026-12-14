---
title: "P02 · Verpolschutz für 12 V (Beta)"
description: "Beta, ungetestet: P-Kanal-MOSFET als Verpolschutz für 12 V an einer LED untersuchen. Mit Steckplan und Gerber-Dateien zum Bestellen der Leiterplatte."
kennung: FET-W-P02
---

# P02 · Verpolschutz für 12 V (Beta)

<small>Kennung FET-W-P02 · Probeaufbau · Elektronik am Funkplatz, Ausgabe 2027</small>

!!! warning "Beta: noch nicht praktisch getestet"
    Probeaufbau, noch nicht praktisch getestet. Nur mit strombegrenzter Gleichspannungsquelle arbeiten. Vor dem Umstecken ausschalten. Beachte die [Hinweise vor dem ersten Versuch](fet-werkstatt.md#vorher).

[Gerber-Dateien und Beschreibung (ZIP, 17 kB)](../assets/downloads/FET-P02-Verpolschutz.zip){ .md-button }

Die Leiterplatte kannst du mit den Gerber-Dateien selbst bestellen. Den fertigen Bausatz mit Leiterplatte und Bauteilen kannst du bei uns online bestellen.

Warum liegt am Ausgang eine positive Spannung, obwohl das Gate fast auf Masse liegt? Beim P-Kanal-MOSFET ist die Spannung gegenüber Source entscheidend. Die interne Diode hebt beim richtigen Anschluss zuerst PLUS an. Dadurch wird das Gate gegenüber Source negativ und der Kanal übernimmt den Strom. Beim Vertauschen sperrt die Diode.

> Laborentwurf 0.1 · Ungeprüft am realen Aufbau. Alle Messangaben sind Sollwerte oder Rechenbeispiele. Beim Umstecken ausschalten.

## Material und Vorbereitung

12-V-Labornetzgerät mit 20 mA Stromgrenze, Multimeter, rote 5-mm-LED. Nur die eingebaute LED verwenden. Die Schaltung ist ein Lehrmodell ohne Absicherung für den Betrieb an einer Autobatterie.

Je Zeile ein Bauteil. Widerstände 1 %, 0,25 W, Kondensatoren ungepolt ab 25 V. 1k bedeutet 1 kΩ, 2k2 bedeutet 2,2 kΩ, 1R bedeutet 1 Ω, 1u bedeutet 1 µF. J steht für eine einreihige 2,54-mm-Stiftleiste oder direkte Anschlussdrähte. Für die Steckversuche brauchst du zusätzlich ein Breadboard und Steckkabel.

| Pos. | Wert oder Typ | Netze ab Pin 1 |
|---|---|---|
| J1 | Eingang | IN, GND |
| Q1 | IRF4905 | GATE, IN, PLUS |
| R1 | 100k | GATE, GND |
| R2 | 2k2 | PLUS, A |
| D1 | LED_rot | GND, A |
| J2 | Ausgang | PLUS, GND |

## Schaltschema

Gleiche Netznamen sind elektrisch verbunden. GND ist der gemeinsame Messbezug. Bei Dioden ist Pin 1 die Kathode. Bei einem IC im DIP-Gehäuse zählst du von der Kerbe links oben gegen den Uhrzeigersinn. 

<figure markdown="span">
  ![Netzschema P02](../assets/images/fet/p02-schema.svg){ loading=lazy }
  <figcaption>Netzschema P02</figcaption>
</figure>

## Steckplan

Du brauchst ein Breadboard mit 63 nummerierten Reihen. Die Löcher A bis E einer Reihe sind miteinander verbunden, ebenso F bis J. Zwischen E und F ist die Mitte getrennt. Die langen Stromschienen bleiben frei. J bezeichnet die Enden der externen Leitungen. Bauteile mit zu kurzen Anschlüssen erhalten isolierte Verlängerungen.

### Schritt 1: Bauteile einsetzen

Stecke die Anschlüsse in aufsteigender Pinfolge in die angegebenen Löcher.

| Bauteil | Steckt in Loch (Pin 1, 2, 3 …) |
|---|---|
| J1 · Eingang | B2, B3 |
| Q1 · IRF4905 | B5, B6, B7 |
| R1 · 100k | B9, B12 |
| R2 · 2k2 | B14, B17 |
| D1 · LED_rot | B19, B21 |
| J2 · Ausgang | B23, B24 |

### Schritt 2: Was gehört zusammen

Alle Anschlüsse eines Netzes müssen am Ende elektrisch verbunden sein. Das ist dieselbe Information wie im Schaltschema.

| Netz | Diese Anschlüsse verbinden |
|---|---|
| IN | J1 Pin 1, Q1 Pin 2 |
| GND | J1 Pin 2, R1 Pin 2, D1 Pin 1, J2 Pin 2 |
| GATE | Q1 Pin 1, R1 Pin 1 |
| PLUS | Q1 Pin 3, R2 Pin 1, J2 Pin 1 |
| A | R2 Pin 2, D1 Pin 2 |

### Schritt 3: Kabel stecken

Stecke diese 8 Kabel. Pins, die schon in derselben Reihe sitzen, brauchen keins. Prüfe nach jedem Netz den Durchgang bei abgeschalteter Quelle.

| Netz | Verbinde | Löcher |
|---|---|---|
| IN | J1 Pin 1 mit Q1 Pin 2 | A2 nach A6 |
| GND | J1 Pin 2 mit R1 Pin 2 | A3 nach A12 |
| GND | R1 Pin 2 mit D1 Pin 1 | C12 nach A19 |
| GND | D1 Pin 1 mit J2 Pin 2 | C19 nach A24 |
| GATE | Q1 Pin 1 mit R1 Pin 1 | A5 nach A9 |
| PLUS | Q1 Pin 3 mit R2 Pin 1 | A7 nach A14 |
| PLUS | R2 Pin 1 mit J2 Pin 1 | C14 nach A23 |
| A | R2 Pin 2 mit D1 Pin 2 | A17 nach A21 |

## Aufbau und erste Messung { #versuche }

1. Prüfe Q1 mit der Schrift zu dir und den Beinen nach unten. Von links liegen Gate, Drain und Source. Die Metallfahne ist mit Drain verbunden. Sie darf kein Gehäuse berühren.
2. Stecke Q1 bewusst mit Drain zum Eingang und Source zum Ausgang. Lege den Gatewiderstand an Masse. Der kurze LED-Anschluss gehört an GND.
3. Lass J2 frei. Speise J1 mit 12 V und prüfe die LED. Miss zuerst J2, dann direkt zwischen Drain und Source im Millivoltbereich.
4. Schalte ab, vertausche nur die beiden isolierten Versorgungsleitungen an J1 und schalte kurz wieder ein. Es darf keine weitere Masseverbindung bestehen. Stelle anschliessend die richtige Polung wieder her.

## Messprotokoll

| Messpunkt | Erwartung |
|---|---|
| J2 richtig gepolt|Nahe 12 V. Bei 2 V an der LED ergeben sich (12 − 2) / 2200 = 4,55 mA. Dazu kommen rund 0,12 mA über R1. |
| Rot am Gate, schwarz an Source|Bei normaler Polung etwa −12 V. Bei Verpolung bleibt die LED dunkel. Die Spannung am unbelasteten Ausgang kann wegen Leckstrom vom Nullpunkt abweichen. |

Notiere Messwert, Einheit, Bezugspunkt und Abweichung in Messblatt.csv. Öffne die Datei in LibreOffice Calc mit UTF-8 und Semikolon als Trennzeichen.

## Fehlersuche

| Beobachtung | Nächster Prüfschritt |
|---|---|
| LED bei richtiger Polung dunkel|Prüfe zuerst IN, dann PLUS. Liegen beide bei 12 V, prüfe die LED-Polung. Liegt nur IN hoch, kontrolliere Q1 und R1. |
| Spannungsabfall nahe einer Diodenspannung|Miss U_GS. Ein offenes Gate kann den Kanal gesperrt lassen. Dann trägt nur die interne Diode den Strom. |

## Zum Weiterdenken

**Wie gross wäre der Verlust an einer Schutzdiode mit 0,6 V bei 5 mA?**

**Lösung** · 0,6 V mal 0,005 A ergibt 3 mW. Der Kanalverlust ist bei diesem kleinen Strom oft unter der Messauflösung.

## Platine

Ansicht der Bestückungsseite mit Bauteilwerten. Das quadratische Pad einer Stiftleiste bezeichnet Anschluss 1. Vor der Fertigung die tatsächlich beschafften Gehäuse prüfen. Die Widerstände haben 7,62 mm Raster und die Kondensatoren 5 mm Raster.

<figure markdown="span">
  ![Platinenansicht](../assets/images/fet/p02-platine.svg){ loading=lazy }
  <figcaption>Platinenansicht</figcaption>
</figure>

## Rückseite

<figure markdown="span">
  ![Rückseite mit Copyright](../assets/images/fet/p02-rueckseite.svg){ loading=lazy }
  <figcaption>Rückseite mit Copyright</figcaption>
</figure>

Zurück zur [FET Werkstatt](fet-werkstatt.md#projekte) und zur [Übersicht der Freiwilligen Vertiefungen](vertiefungen.md).
