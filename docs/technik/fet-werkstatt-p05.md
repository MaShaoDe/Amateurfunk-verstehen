---
title: "P05 · Elektronische Kleinlast mit Konstantstrom (Beta)"
description: "Beta, ungetestet: Kleinlast mit Operationsverstärker und 2N7000, die bei 0 bis 5 V etwa 10 mA aufnimmt, mit Steckplan, Messprotokoll und KiCad-Paket zum Download."
kennung: FET-W-P05
---

# P05 · Elektronische Kleinlast mit Konstantstrom (Beta)

<small>Kennung FET-W-P05 · Entwurfsstand 0.1 · Elektronik am Funkplatz, Ausgabe 2027</small>

Eine Last soll auch bei veränderlicher Prüfspannung etwa 10 mA aufnehmen. U1 vergleicht den Spannungsabfall an R5 mit REF und korrigiert das Gate. C2 bremst schnelle Änderungen in der Regelschleife. Die Kleinlast dient zum Lernen und ist auf maximal 5 V am Prüfeingang ausgelegt.

!!! warning "Beta: Entwurfsstand 0.1, nicht aufgebaut"
    Ungeprüft am realen Aufbau. Alle Messangaben sind Sollwerte oder Rechenbeispiele. Beim Umstecken ausschalten. Beachte die [Hinweise vor dem ersten Versuch](fet-werkstatt.md#vorher).

[KiCad-Paket P05 (ZIP, 119 kB)](../assets/downloads/FET-P05-Kleinlast.zip){ .md-button }

## Material und Vorbereitung

Zwei strombegrenzte Gleichspannungsquellen mit gemeinsamer Masse, Multimeter, möglichst Oszilloskop. Regler 5 V mit 20 mA Grenze, Prüfeingang 0 bis 5 V mit 15 mA Grenze. Für den ersten Test darf dieselbe 5-V-Quelle beide Eingänge speisen, dann 20 mA Gesamtgrenze verwenden.

Je Zeile ein Bauteil. Widerstände 1 %, 0,25 W, Kondensatoren ungepolt ab 25 V. 1k bedeutet 1 kΩ, 2k2 bedeutet 2,2 kΩ, 1R bedeutet 1 Ω, 1u bedeutet 1 µF. J steht für eine einreihige 2,54-mm-Stiftleiste oder direkte Anschlussdrähte. Für die Steckversuche brauchst du zusätzlich ein Breadboard und Steckkabel.

| Pos. | Wert oder Typ | Netze ab Pin 1 |
|---|---|---|
| U1 | MCP6002 | DRIVE, FB, REF, GND, REF, BUF, BUF, V5 |
| C1 | 100n | V5, GND |
| R1 | 39k | V5, REF |
| R2 | 10k | REF, GND |
| R3 | 1k | DRIVE, GATE |
| R4 | 10k | SENSE, FB |
| C2 | 10n | DRIVE, FB |
| Q1 | 2N7000 | SENSE, GATE, DRAIN |
| R5 | 100R | SENSE, GND |
| R6 | 150R | TEST, DRAIN |
| J1 | Regler | V5, GND |
| J2 | Last | TEST, GND |

## Schaltschema

Gleiche Netznamen sind elektrisch verbunden. GND ist der gemeinsame Messbezug. Bei Dioden ist Pin 1 die Kathode. Bei einem IC im DIP-Gehäuse zählst du von der Kerbe links oben gegen den Uhrzeigersinn. Beim vorgesehenen 2N7000 sind die Anschlüsse 1, 2 und 3 Source, Gate und Drain. Vor dem Einstecken mit dem Datenblatt der gelieferten Variante abgleichen.

<figure markdown="span">
  ![Netzschema P05](../assets/images/fet/p05-schema.svg){ loading=lazy }
  <figcaption>Netzschema P05 (KiCad)</figcaption>
</figure>

## Steckplan

Du brauchst ein Breadboard mit 63 nummerierten Reihen. Die Löcher A bis E einer Reihe sind miteinander verbunden, ebenso F bis J. Zwischen E und F ist die Mitte getrennt. Die langen Stromschienen bleiben frei. Bauteile mit zu kurzen Anschlüssen erhalten isolierte Verlängerungen.

### Schritt 1: Bauteile einsetzen

Stecke die Anschlüsse in aufsteigender Pinfolge in die angegebenen Löcher. J bezeichnet die Enden der externen Leitungen.

| Bauteil | Steckt in Loch (Pin 1, 2, 3 …) |
|---|---|
| U1 · MCP6002 | E2, E3, E4, E5, F5, F4, F3, F2 |
| C1 · 100n | B8, B10 |
| R1 · 39k | B12, B15 |
| R2 · 10k | B17, B20 |
| R3 · 1k | B22, B25 |
| R4 · 10k | B27, B30 |
| C2 · 10n | B32, B34 |
| Q1 · 2N7000 | B36, B37, B38 |
| R5 · 100R | B40, B43 |
| R6 · 150R | B45, B48 |
| J1 · Regler | B50, B51 |
| J2 · Last | B53, B54 |

Bei U1 liegt die Kerbe oben. Ist C1 ein Abblockkondensator an U1, stecke zusätzlich 100 nF direkt zwischen D5 und G2 für möglichst kurze Versorgungswege.

### Schritt 2: Was gehört zusammen

Alle Anschlüsse eines Netzes müssen am Ende elektrisch verbunden sein. Das ist dieselbe Information wie im Schaltschema.

| Netz | Diese Anschlüsse verbinden |
|---|---|
| DRIVE | U1 Pin 1, R3 Pin 1, C2 Pin 1 |
| FB | U1 Pin 2, R4 Pin 2, C2 Pin 2 |
| REF | U1 Pin 3, U1 Pin 5, R1 Pin 2, R2 Pin 1 |
| GND | U1 Pin 4, C1 Pin 2, R2 Pin 2, R5 Pin 2, J1 Pin 2, J2 Pin 2 |
| BUF | U1 Pin 6, U1 Pin 7 |
| V5 | U1 Pin 8, C1 Pin 1, R1 Pin 1, J1 Pin 1 |
| GATE | R3 Pin 2, Q1 Pin 2 |
| SENSE | R4 Pin 1, Q1 Pin 1, R5 Pin 1 |
| DRAIN | Q1 Pin 3, R6 Pin 2 |
| TEST | R6 Pin 1, J2 Pin 1 |

### Schritt 3: Kabel stecken

Stecke diese 21 Kabel. Pins, die schon in derselben Reihe sitzen, brauchen keins. Prüfe nach jedem Netz den Durchgang bei abgeschalteter Quelle.

| Netz | Verbinde | Löcher |
|---|---|---|
| DRIVE | U1 Pin 1 mit R3 Pin 1 | A2 nach A22 |
| DRIVE | R3 Pin 1 mit C2 Pin 1 | C22 nach A32 |
| FB | U1 Pin 2 mit R4 Pin 2 | A3 nach A30 |
| FB | R4 Pin 2 mit C2 Pin 2 | C30 nach A34 |
| REF | U1 Pin 3 mit U1 Pin 5 | A4 nach I5 |
| REF | U1 Pin 5 mit R1 Pin 2 | H5 nach A15 |
| REF | R1 Pin 2 mit R2 Pin 1 | C15 nach A17 |
| GND | U1 Pin 4 mit C1 Pin 2 | A5 nach A10 |
| GND | C1 Pin 2 mit R2 Pin 2 | C10 nach A20 |
| GND | R2 Pin 2 mit R5 Pin 2 | C20 nach A43 |
| GND | R5 Pin 2 mit J1 Pin 2 | C43 nach A51 |
| GND | J1 Pin 2 mit J2 Pin 2 | C51 nach A54 |
| BUF | U1 Pin 6 mit U1 Pin 7 | I4 nach I3 |
| V5 | U1 Pin 8 mit C1 Pin 1 | I2 nach A8 |
| V5 | C1 Pin 1 mit R1 Pin 1 | C8 nach A12 |
| V5 | R1 Pin 1 mit J1 Pin 1 | C12 nach A50 |
| GATE | R3 Pin 2 mit Q1 Pin 2 | A25 nach A37 |
| SENSE | R4 Pin 1 mit Q1 Pin 1 | A27 nach A36 |
| SENSE | Q1 Pin 1 mit R5 Pin 1 | C36 nach A40 |
| DRAIN | Q1 Pin 3 mit R6 Pin 2 | A38 nach A48 |
| TEST | R6 Pin 1 mit J2 Pin 1 | A45 nach A53 |

## Aufbau und erste Messung

1. Setze U1 und den Abblockkondensator ein. Prüfe bei ausgeschalteter Versorgung, dass SENSE über 100 Ω an Masse liegt. R6 begrenzt den Strom im Fehlerfall zusätzlich.
2. Verbinde beide Massen. Speise zunächst J1, dann J2 mit 5 V. Miss REF und SENSE gegen GND. Das Messgerät bleibt im Spannungsbereich.
3. Miss die Spannung über R6. Teile sie durch 150 Ω und vergleiche mit dem aus R5 berechneten Strom. Prüfe SENSE mit einer kurzen Oszilloskopmasse auf Schwingungen.
4. Senke nur TEST auf 4 V, 3 V und 2 V. Notiere den Punkt, ab dem SENSE deutlich fällt. Schalte zuerst TEST ab. Bei Schwingungen oder unerwartetem Strom abbrechen.

## Messprotokoll

| Messpunkt | Erwartung |
|---|---|
| REF|5 · 10 / 49 = 1,020 V. Im Regelbereich folgt SENSE. Daraus ergeben sich 10,2 mA. |
| Bei TEST = 5 V|R6 übernimmt 1,53 V. DRAIN liegt bei 3,47 V, Source bei 1,02 V. Q1 setzt ungefähr 25 mW um. Die verfügbare Gatespannung kann bei einzelnen Exemplaren ungenügend sein. |

Notiere Messwert, Einheit, Bezugspunkt und Abweichung in Messblatt.csv. Öffne die Datei in LibreOffice Calc mit UTF-8 und Semikolon als Trennzeichen.

## Fehlersuche

| Beobachtung | Nächster Prüfschritt |
|---|---|
| SENSE bleibt null|Miss TEST und GATE. Bei hohem Gate kontrolliere Q1, R6 und die gemeinsame Masse. |
| Strom schwankt|Prüfe C1, C2 und kurze Leitungen. Ein ruhiger Mittelwert am Multimeter schliesst Schwingen nicht aus. |

## Zum Weiterdenken

**Kann die Schaltung bei TEST = 2 V noch 10,2 mA liefern?**

??? success "Lösung anzeigen"
    Schon R5 und R6 bräuchten zusammen 2,55 V. Der Regelbereich ist verlassen. Für Q1 muss zusätzlich Spannung übrig bleiben.

## Platine

Ansicht von oben mit oberer Kupferlage. Die untere Lage findest du im KiCad-Layout. Das quadratische Pad einer Stiftleiste bezeichnet Anschluss 1. Vor der Fertigung die tatsächlich beschafften Gehäuse prüfen. Die Widerstände haben 7,62 mm Raster und die Kondensatoren 5 mm Raster.

<figure markdown="span">
  ![Platinenansicht](../assets/images/fet/p05-platine.svg){ loading=lazy width=480 }
  <figcaption>Platine, Ansicht von oben</figcaption>
</figure>

Zurück zur [FET Werkstatt](fet-werkstatt.md#projekte) und zur [Übersicht der Freiwilligen Vertiefungen](vertiefungen.md).
