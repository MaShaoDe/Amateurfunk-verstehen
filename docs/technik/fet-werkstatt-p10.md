---
title: "P10 · CW-Übungsgenerator mit Morsetaste (Beta)"
description: "Beta, ungetestet: TLC555 als Tongenerator für Morseübungen mit Steckplan, Messprotokoll und KiCad-Paket zum Download."
kennung: FET-W-P10
---

# P10 · CW-Übungsgenerator mit Morsetaste (Beta)

<small>Kennung FET-W-P10 · Entwurfsstand 0.1 · Elektronik am Funkplatz, Ausgabe 2027</small>

Mit einer Morsetaste startest du einen lokalen Ton. C2 lädt sich über R1 und R2 und entlädt sich über R2. Der TLC555 schaltet bei zwei internen Schwellen um. J2 gibt den Oszillator über RESET frei.

!!! warning "Beta: Entwurfsstand 0.1, nicht aufgebaut"
    Ungeprüft am realen Aufbau. Alle Messangaben sind Sollwerte oder Rechenbeispiele. Beim Umstecken ausschalten. Beachte die [Hinweise vor dem ersten Versuch](fet-werkstatt.md#vorher).

[KiCad-Paket P10 (ZIP, 102 kB)](../assets/downloads/FET-P10-CW-Generator.zip){ .md-button }

## Material und Vorbereitung

TLC555CP im DIP-8-Gehäuse, passive Piezo-Scheibe ohne eingebauten Oszillator, potentialfreier Schliesskontakt oder Morsetaste, 5 V mit 20 mA Grenze, Multimeter, optional Frequenzzähler oder Oszilloskop. Keine Verbindung zu einem Funkgerät.

Je Zeile ein Bauteil. Widerstände 1 %, 0,25 W, Kondensatoren ungepolt ab 25 V. 1k bedeutet 1 kΩ, 2k2 bedeutet 2,2 kΩ, 1R bedeutet 1 Ω, 1u bedeutet 1 µF. J steht für eine einreihige 2,54-mm-Stiftleiste oder direkte Anschlussdrähte. Für die Steckversuche brauchst du zusätzlich ein Breadboard und Steckkabel.

| Pos. | Wert oder Typ | Netze ab Pin 1 |
|---|---|---|
| U1 | TLC555 | GND, TIME, TONE, KEY, CTRL, TIME, DIS, V5 |
| C1 | 100n | V5, GND |
| R1 | 10k | V5, DIS |
| R2 | 100k | DIS, TIME |
| C2 | 10n | TIME, GND |
| C3 | 10n | CTRL, GND |
| R3 | 10k | KEY, GND |
| R4 | 1k | TONE, PIEZO |
| J1 | Quelle | V5, GND |
| J2 | Taste | V5, KEY |
| J3 | Schall | PIEZO, GND |

## Schaltschema

Gleiche Netznamen sind elektrisch verbunden. GND ist der gemeinsame Messbezug. Bei Dioden ist Pin 1 die Kathode. Bei einem IC im DIP-Gehäuse zählst du von der Kerbe links oben gegen den Uhrzeigersinn. 

<figure markdown="span">
  ![Netzschema P10](../assets/images/fet/p10-schema.svg){ loading=lazy }
  <figcaption>Netzschema P10 (KiCad)</figcaption>
</figure>

## Steckplan

Du brauchst ein Breadboard mit 63 nummerierten Reihen. Die Löcher A bis E einer Reihe sind miteinander verbunden, ebenso F bis J. Zwischen E und F ist die Mitte getrennt. Die langen Stromschienen bleiben frei. Bauteile mit zu kurzen Anschlüssen erhalten isolierte Verlängerungen.

### Schritt 1: Bauteile einsetzen

Stecke die Anschlüsse in aufsteigender Pinfolge in die angegebenen Löcher. J bezeichnet die Enden der externen Leitungen.

| Bauteil | Steckt in Loch (Pin 1, 2, 3 …) |
|---|---|
| U1 · TLC555 | E2, E3, E4, E5, F5, F4, F3, F2 |
| C1 · 100n | B8, B10 |
| R1 · 10k | B12, B15 |
| R2 · 100k | B17, B20 |
| C2 · 10n | B22, B24 |
| C3 · 10n | B26, B28 |
| R3 · 10k | B30, B33 |
| R4 · 1k | B35, B38 |
| J1 · Quelle | B40, B41 |
| J2 · Taste | B43, B44 |
| J3 · Schall | B46, B47 |

Bei U1 liegt die Kerbe oben. Ist C1 ein Abblockkondensator an U1, stecke zusätzlich 100 nF direkt zwischen D5 und G2 für möglichst kurze Versorgungswege.

### Schritt 2: Was gehört zusammen

Alle Anschlüsse eines Netzes müssen am Ende elektrisch verbunden sein. Das ist dieselbe Information wie im Schaltschema.

| Netz | Diese Anschlüsse verbinden |
|---|---|
| GND | U1 Pin 1, C1 Pin 2, C2 Pin 2, C3 Pin 2, R3 Pin 2, J1 Pin 2, J3 Pin 2 |
| TIME | U1 Pin 2, U1 Pin 6, R2 Pin 2, C2 Pin 1 |
| TONE | U1 Pin 3, R4 Pin 1 |
| KEY | U1 Pin 4, R3 Pin 1, J2 Pin 2 |
| CTRL | U1 Pin 5, C3 Pin 1 |
| DIS | U1 Pin 7, R1 Pin 2, R2 Pin 1 |
| V5 | U1 Pin 8, C1 Pin 1, R1 Pin 1, J1 Pin 1, J2 Pin 1 |
| PIEZO | R4 Pin 2, J3 Pin 1 |

### Schritt 3: Kabel stecken

Stecke diese 20 Kabel. Pins, die schon in derselben Reihe sitzen, brauchen keins. Prüfe nach jedem Netz den Durchgang bei abgeschalteter Quelle.

| Netz | Verbinde | Löcher |
|---|---|---|
| GND | U1 Pin 1 mit C1 Pin 2 | A2 nach A10 |
| GND | C1 Pin 2 mit C2 Pin 2 | C10 nach A24 |
| GND | C2 Pin 2 mit C3 Pin 2 | C24 nach A28 |
| GND | C3 Pin 2 mit R3 Pin 2 | C28 nach A33 |
| GND | R3 Pin 2 mit J1 Pin 2 | C33 nach A41 |
| GND | J1 Pin 2 mit J3 Pin 2 | C41 nach A47 |
| TIME | U1 Pin 2 mit U1 Pin 6 | A3 nach I4 |
| TIME | U1 Pin 6 mit R2 Pin 2 | H4 nach A20 |
| TIME | R2 Pin 2 mit C2 Pin 1 | C20 nach A22 |
| TONE | U1 Pin 3 mit R4 Pin 1 | A4 nach A35 |
| KEY | U1 Pin 4 mit R3 Pin 1 | A5 nach A30 |
| KEY | R3 Pin 1 mit J2 Pin 2 | C30 nach A44 |
| CTRL | U1 Pin 5 mit C3 Pin 1 | I5 nach A26 |
| DIS | U1 Pin 7 mit R1 Pin 2 | I3 nach A15 |
| DIS | R1 Pin 2 mit R2 Pin 1 | C15 nach A17 |
| V5 | U1 Pin 8 mit C1 Pin 1 | I2 nach A8 |
| V5 | C1 Pin 1 mit R1 Pin 1 | C8 nach A12 |
| V5 | R1 Pin 1 mit J1 Pin 1 | C12 nach A40 |
| V5 | J1 Pin 1 mit J2 Pin 1 | C40 nach A43 |
| PIEZO | R4 Pin 2 mit J3 Pin 1 | A38 nach A46 |

## Aufbau und erste Messung

1. Setze U1 ein. Pin 1 ist GND, Pin 8 V5. Stecke C1 direkt zwischen diese Versorgungsanschlüsse. Pin 5 erhält C3 nach Masse.
2. Verbinde Pin 2 und Pin 6 über TIME. Setze R1 und R2 ein. Prüfe die 10 nF von C2. 100 nF würden die Frequenz auf etwa ein Zehntel senken.
3. Verbinde J2 mit der Taste und J3 mit dem passiven Piezoelement. R3 hält RESET bei offener Taste tief. R4 begrenzt die Umladespitzen.
4. Schalte ein. Taste dreimal kurz, dreimal lang und nochmals dreimal kurz. Beobachte bei gedrückter Taste Pin 3 und anschliessend TIME. Variiere nach dem Abschalten R2.

## Messprotokoll

| Messpunkt | Erwartung |
|---|---|
| KEY|Offen nahe 0 V und gedrückt nahe 5 V. TONE ist bei offener Taste tief. |
| TIME und TONE|Beim Tasten pendelt TIME ungefähr zwischen 1,67 und 3,33 V. Die Frequenz beträgt näherungsweise 1,44 / ((10 kΩ + 2 · 100 kΩ) · 10 nF) = 686 Hz. |

Notiere Messwert, Einheit, Bezugspunkt und Abweichung in Messblatt.csv. Öffne die Datei in LibreOffice Calc mit UTF-8 und Semikolon als Trennzeichen.

## Fehlersuche

| Beobachtung | Nächster Prüfschritt |
|---|---|
| Ton läuft ständig|Prüfe die Taste mit dem Durchgangsprüfer bei abgezogenem J2 und kontrolliere R3. |
| Zeitspannung schwingt, kein Ton|Prüfe Pin 3, R4 und das Piezoelement. Ein passiver Schallwandler kann bei 686 Hz leise sein. |

## Zum Weiterdenken

**Welche Frequenz ergibt sich bei R2 = 82 kΩ?**

??? success "Lösung anzeigen"
    Rund 828 Hz. Ein kleinerer Ladewiderstand verkürzt den Zyklus.

## Platine

Ansicht von oben mit oberer Kupferlage. Die untere Lage findest du im KiCad-Layout. Das quadratische Pad einer Stiftleiste bezeichnet Anschluss 1. Vor der Fertigung die tatsächlich beschafften Gehäuse prüfen. Die Widerstände haben 7,62 mm Raster und die Kondensatoren 5 mm Raster.

<figure markdown="span">
  ![Platinenansicht](../assets/images/fet/p10-platine.svg){ loading=lazy width=480 }
  <figcaption>Platine, Ansicht von oben</figcaption>
</figure>

Zurück zur [FET Werkstatt](fet-werkstatt.md#projekte) und zur [Übersicht der Freiwilligen Vertiefungen](vertiefungen.md).
