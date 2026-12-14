---
title: "P03 · Temperaturschalter für den Stationslüfter (Beta)"
description: "Beta, ungetestet: NTC, Komparator mit Hysterese und Logic-Level-MOSFET schalten einen 5-V-Lüfter, mit Steckplan, Messprotokoll und KiCad-Paket zum Download."
kennung: FET-W-P03
---

# P03 · Temperaturschalter für den Stationslüfter (Beta)

<small>Kennung FET-W-P03 · Entwurfsstand 0.1 · Elektronik am Funkplatz, Ausgabe 2027</small>

Ein warmer Fühler soll einen Lüfter einschalten. Der NTC wird bei Erwärmung niederohmiger. TEMP steigt. U1A vergleicht diese Spannung mit REF. R5 verschiebt nach dem Umschalten die Rückschaltschwelle. Der Lüfter flattert so weniger am Grenzwert. Dies ist ein Zweipunktregler.

!!! warning "Beta: Entwurfsstand 0.1, nicht aufgebaut"
    Ungeprüft am realen Aufbau. Alle Messangaben sind Sollwerte oder Rechenbeispiele. Beim Umstecken ausschalten. Beachte die [Hinweise vor dem ersten Versuch](fet-werkstatt.md#vorher).

[KiCad-Paket P03 (ZIP, 122 kB)](../assets/downloads/FET-P03-Temperaturschalter.zip){ .md-button }

## Material und Vorbereitung

5 V mit 150 mA Grenze, kleiner zweipoliger 5-V-Gleichstromlüfter mit höchstens 100 mA Anlaufstrom, isolierter NTC 10 kΩ bei 25 °C mit B etwa 3950 K, Multimeter. Zwei Prüfwiderstände 10 kΩ und 5,6 kΩ ersetzen zunächst den Fühler. Keine sicherheitsrelevante Kühlung.

Je Zeile ein Bauteil. Widerstände 1 %, 0,25 W, Kondensatoren ungepolt ab 25 V. 1k bedeutet 1 kΩ, 2k2 bedeutet 2,2 kΩ, 1R bedeutet 1 Ω, 1u bedeutet 1 µF. J steht für eine einreihige 2,54-mm-Stiftleiste oder direkte Anschlussdrähte. Für die Steckversuche brauchst du zusätzlich ein Breadboard und Steckkabel.

| Pos. | Wert oder Typ | Netze ab Pin 1 |
|---|---|---|
| U1 | MCP6002 | OUT, REF, TEMP, GND, REF, BUF, BUF, V5 |
| C1 | 100n | V5, GND |
| R1 | NTC_10k | V5, TEMP |
| R2 | 10k | TEMP, GND |
| R3 | 15k | V5, REF |
| R4 | 22k | REF, GND |
| R5 | 100k | OUT, TEMP |
| R6 | 100R | OUT, GATE |
| R7 | 100k | GATE, GND |
| Q1 | IRLZ44N | GATE, FAN, GND |
| D1 | 1N5819 | V5, FAN |
| J1 | Quelle | V5, GND |
| J2 | Motor | V5, FAN |

## Schaltschema

Gleiche Netznamen sind elektrisch verbunden. GND ist der gemeinsame Messbezug. Bei Dioden ist Pin 1 die Kathode. Bei einem IC im DIP-Gehäuse zählst du von der Kerbe links oben gegen den Uhrzeigersinn. 

<figure markdown="span">
  ![Netzschema P03](../assets/images/fet/p03-schema.svg){ loading=lazy }
  <figcaption>Netzschema P03 (KiCad)</figcaption>
</figure>

## Steckplan

Du brauchst ein Breadboard mit 63 nummerierten Reihen. Die Löcher A bis E einer Reihe sind miteinander verbunden, ebenso F bis J. Zwischen E und F ist die Mitte getrennt. Die langen Stromschienen bleiben frei. Bauteile mit zu kurzen Anschlüssen erhalten isolierte Verlängerungen.

### Schritt 1: Bauteile einsetzen

Stecke die Anschlüsse in aufsteigender Pinfolge in die angegebenen Löcher. J bezeichnet die Enden der externen Leitungen.

| Bauteil | Steckt in Loch (Pin 1, 2, 3 …) |
|---|---|
| U1 · MCP6002 | E2, E3, E4, E5, F5, F4, F3, F2 |
| C1 · 100n | B8, B10 |
| R1 · NTC_10k | B12, B15 |
| R2 · 10k | B17, B20 |
| R3 · 15k | B22, B25 |
| R4 · 22k | B27, B30 |
| R5 · 100k | B32, B35 |
| R6 · 100R | B37, B40 |
| R7 · 100k | B42, B45 |
| Q1 · IRLZ44N | B47, B48, B49 |
| D1 · 1N5819 | B51, B54 |
| J1 · Quelle | B56, B57 |
| J2 · Motor | B59, B60 |

Bei U1 liegt die Kerbe oben. Ist C1 ein Abblockkondensator an U1, stecke zusätzlich 100 nF direkt zwischen D5 und G2 für möglichst kurze Versorgungswege.

### Schritt 2: Was gehört zusammen

Alle Anschlüsse eines Netzes müssen am Ende elektrisch verbunden sein. Das ist dieselbe Information wie im Schaltschema.

| Netz | Diese Anschlüsse verbinden |
|---|---|
| OUT | U1 Pin 1, R5 Pin 1, R6 Pin 1 |
| REF | U1 Pin 2, U1 Pin 5, R3 Pin 2, R4 Pin 1 |
| TEMP | U1 Pin 3, R1 Pin 2, R2 Pin 1, R5 Pin 2 |
| GND | U1 Pin 4, C1 Pin 2, R2 Pin 2, R4 Pin 2, R7 Pin 2, Q1 Pin 3, J1 Pin 2 |
| BUF | U1 Pin 6, U1 Pin 7 |
| V5 | U1 Pin 8, C1 Pin 1, R1 Pin 1, R3 Pin 1, D1 Pin 1, J1 Pin 1, J2 Pin 1 |
| GATE | R6 Pin 2, R7 Pin 1, Q1 Pin 1 |
| FAN | Q1 Pin 2, D1 Pin 2, J2 Pin 2 |

### Schritt 3: Kabel stecken

Stecke diese 25 Kabel. Pins, die schon in derselben Reihe sitzen, brauchen keins. Prüfe nach jedem Netz den Durchgang bei abgeschalteter Quelle.

| Netz | Verbinde | Löcher |
|---|---|---|
| OUT | U1 Pin 1 mit R5 Pin 1 | A2 nach A32 |
| OUT | R5 Pin 1 mit R6 Pin 1 | C32 nach A37 |
| REF | U1 Pin 2 mit U1 Pin 5 | A3 nach I5 |
| REF | U1 Pin 5 mit R3 Pin 2 | H5 nach A25 |
| REF | R3 Pin 2 mit R4 Pin 1 | C25 nach A27 |
| TEMP | U1 Pin 3 mit R1 Pin 2 | A4 nach A15 |
| TEMP | R1 Pin 2 mit R2 Pin 1 | C15 nach A17 |
| TEMP | R2 Pin 1 mit R5 Pin 2 | C17 nach A35 |
| GND | U1 Pin 4 mit C1 Pin 2 | A5 nach A10 |
| GND | C1 Pin 2 mit R2 Pin 2 | C10 nach A20 |
| GND | R2 Pin 2 mit R4 Pin 2 | C20 nach A30 |
| GND | R4 Pin 2 mit R7 Pin 2 | C30 nach A45 |
| GND | R7 Pin 2 mit Q1 Pin 3 | C45 nach A49 |
| GND | Q1 Pin 3 mit J1 Pin 2 | C49 nach A57 |
| BUF | U1 Pin 6 mit U1 Pin 7 | I4 nach I3 |
| V5 | U1 Pin 8 mit C1 Pin 1 | I2 nach A8 |
| V5 | C1 Pin 1 mit R1 Pin 1 | C8 nach A12 |
| V5 | R1 Pin 1 mit R3 Pin 1 | C12 nach A22 |
| V5 | R3 Pin 1 mit D1 Pin 1 | C22 nach A51 |
| V5 | D1 Pin 1 mit J1 Pin 1 | C51 nach A56 |
| V5 | J1 Pin 1 mit J2 Pin 1 | C56 nach A59 |
| GATE | R6 Pin 2 mit R7 Pin 1 | A40 nach A42 |
| GATE | R7 Pin 1 mit Q1 Pin 1 | C42 nach A47 |
| FAN | Q1 Pin 2 mit D1 Pin 2 | A48 nach A54 |
| FAN | D1 Pin 2 mit J2 Pin 2 | C54 nach A60 |

## Aufbau und erste Messung

1. Setze U1 mit Kerbe zu den kleinen Reihennummern ein. Pin 1 liegt links oben. Pin 8 erhält 5 V, Pin 4 Masse. Der zweite Verstärker folgt der Referenz und bleibt unbelastet.
2. Setze Q1 mit Gate, Drain, Source in dieser Reihenfolge ein. Der Ring von D1 gehört an V5. Eine umgekehrte Diode würde beim Einschalten einen Kurzschluss bilden.
3. Lass den Lüfter abgezogen. Setze 10 kΩ anstelle des NTC ein, miss REF und OUT. Schalte ab und tausche gegen 5,6 kΩ. OUT muss nun hoch werden. Bei jeder Änderung abschalten.
4. Setze den NTC ein. Verbinde Lüfterplus mit J2.1 und Minus mit J2.2. Halte den Rotor frei. Erwärme den Fühler zwischen den Fingern oder mit einem handwarmen, trockenen Wärmekissen. Beobachte beim Abkühlen den Rückschaltpunkt.

## Messprotokoll

| Messpunkt | Erwartung |
|---|---|
| REF an Pin 2|5 · 22 / 37 = 2,97 V. BUF an Pin 7 folgt dieser Spannung. |
| TEMP vor dem Einschalten|Mit 10 kΩ und OUT nahe 0 V rund 2,38 V. Mit 5,6 kΩ bereits vor dem Umschalten rund 3,09 V, danach rund 3,27 V. |
| GATE und FAN|Bei Wärme fast 5 V am Gate, FAN nahe Masse. Im kalten Zustand liegt FAN über den angeschlossenen Lüfter nahe 5 V. |

Notiere Messwert, Einheit, Bezugspunkt und Abweichung in Messblatt.csv. Öffne die Datei in LibreOffice Calc mit UTF-8 und Semikolon als Trennzeichen.

## Fehlersuche

| Beobachtung | Nächster Prüfschritt |
|---|---|
| OUT hoch, Lüfter steht|Miss zwischen den beiden Pins von J2. Bei knapp 5 V prüfe Polung und Anlaufstrom, sonst Q1 und R6. |
| Lüfter läuft ständig|Prüfe, ob R1 und R2 vertauscht sind. Miss REF, bevor du den Fühler wechselst. |

## Zum Weiterdenken

**Bei welchem NTC-Widerstand kippt die Stufe beim Erwärmen?**

??? success "Lösung anzeigen"
    Bei OUT = 0 V liegen 10 kΩ und 100 kΩ parallel. Aus 9,09 kΩ · (5 / 2,97 − 1) folgen etwa 6,2 kΩ. Beim Abkühlen mit OUT = 5 V ergeben sich etwa 7,3 kΩ. Das sind Modellwerte für ideale Ausgangspegel.

## Platine

Ansicht von oben mit oberer Kupferlage. Die untere Lage findest du im KiCad-Layout. Das quadratische Pad einer Stiftleiste bezeichnet Anschluss 1. Vor der Fertigung die tatsächlich beschafften Gehäuse prüfen. Die Widerstände haben 7,62 mm Raster und die Kondensatoren 5 mm Raster.

<figure markdown="span">
  ![Platinenansicht](../assets/images/fet/p03-platine.svg){ loading=lazy width=480 }
  <figcaption>Platine, Ansicht von oben</figcaption>
</figure>

Zurück zur [FET Werkstatt](fet-werkstatt.md#projekte) und zur [Übersicht der Freiwilligen Vertiefungen](vertiefungen.md).
