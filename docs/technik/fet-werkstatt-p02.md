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

Verwende ein Breadboard mit 63 nummerierten Reihen. A bis E einer Nummer sind intern verbunden, F bis J bilden eine zweite Gruppe. Prüfe die Trennung in der Mitte. Die langen Stromschienen bleiben frei. Setze die Anschlüsse in aufsteigender Pinfolge ein. J bezeichnet die Enden der externen Leitungen. Die angegebenen Löcher gelten nur für das Steckbrett. Bauteile mit zu kurzen Anschlüssen erhalten isolierte Verlängerungen.

<figure markdown="span">
  ![Steckfeld](../assets/images/fet/p02-steckplan.svg){ loading=lazy }
  <figcaption>Steckfeld</figcaption>
</figure>

| Bauteil | Löcher ab Pin 1 |
|---|---|
| J1 · Eingang|B2, B3 |
| Q1 · IRF4905|B5, B6, B7 |
| R1 · 100k|B9, B12 |
| R2 · 2k2|B14, B17 |
| D1 · LED_rot|B19, B21 |
| J2 · Ausgang|B23, B24 |

Stecke pro Zahl genau ein Kabel. Prüfe nach jeder Netzgruppe den Durchgang bei abgeschalteter Quelle.

| Nr. und Netz | Kabel |
|---|---|
| 1 · IN|E2 nach F8 |
| 2 · IN|E6 nach G8 |
| 3 · GND|E3 nach F9 |
| 4 · GND|E12 nach G9 |
| 5 · GND|E19 nach H9 |
| 6 · GND|E24 nach I9 |
| 7 · GATE|E5 nach F10 |
| 8 · GATE|E9 nach G10 |
| 9 · PLUS|E7 nach F11 |
| 10 · PLUS|E14 nach G11 |
| 11 · PLUS|E23 nach H11 |
| 12 · A|E17 nach F12 |
| 13 · A|E21 nach G12 |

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
