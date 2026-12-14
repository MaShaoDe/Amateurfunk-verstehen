---
title: "P11 · Aktives NF-Filter für CW-Empfang (Beta)"
description: "Beta, ungetestet: Passives RC-Filter mit Pufferverstärker, das einen CW-Ton um 720 Hz hervorhebt, mit Steckplan, Messprotokoll und KiCad-Paket zum Download."
kennung: FET-W-P11
---

# P11 · Aktives NF-Filter für CW-Empfang (Beta)

<small>Kennung FET-W-P11 · Entwurfsstand 0.1 · Elektronik am Funkplatz, Ausgabe 2027</small>

Ein CW-Ton um 720 Hz soll sich vom tiefen Brummen und hohen Rauschen abheben. Das passive RC-Netzwerk zwischen IN und BP bevorzugt mittlere Frequenzen. U1B puffert das Signal. Der Filter ist breit und eignet sich für einen ersten Hörvergleich.

!!! warning "Beta: Entwurfsstand 0.1, nicht aufgebaut"
    Ungeprüft am realen Aufbau. Alle Messangaben sind Sollwerte oder Rechenbeispiele. Beim Umstecken ausschalten. Beachte die [Hinweise vor dem ersten Versuch](fet-werkstatt.md#vorher).

[KiCad-Paket P11 (ZIP, 115 kB)](../assets/downloads/FET-P11-NF-Filter.zip){ .md-button }

## Material und Vorbereitung

5 V mit 20 mA Grenze, Generator mit 200 mVss, Oszilloskop mit hochohmigem Eingang, optional Aktivlautsprecher mit Line-Eingang. Für den Vergleich mit P10 zusätzlich 47 kΩ und 1 kΩ als Abschwächer.

Je Zeile ein Bauteil. Widerstände 1 %, 0,25 W, Kondensatoren ungepolt ab 25 V. 1k bedeutet 1 kΩ, 2k2 bedeutet 2,2 kΩ, 1R bedeutet 1 Ω, 1u bedeutet 1 µF. J steht für eine einreihige 2,54-mm-Stiftleiste oder direkte Anschlussdrähte. Für die Steckversuche brauchst du zusätzlich ein Breadboard und Steckkabel.

| Pos. | Wert oder Typ | Netze ab Pin 1 |
|---|---|---|
| U1 | MCP6002 | MID, MID, HALF, GND, BP, OUT, OUT, V5 |
| C1 | 100n | V5, GND |
| R1 | 10k | V5, HALF |
| R2 | 10k | HALF, GND |
| C2 | 10n | IN, HP |
| R3 | 22k | HP, MID |
| R4 | 22k | HP, BP |
| C3 | 10n | BP, MID |
| R5 | 1k | OUT, AC |
| C4 | 1u | AC, LINE |
| R6 | 100k | LINE, GND |
| J1 | Quelle | V5, GND |
| J2 | Eingang | IN, GND |
| J3 | Ausgang | LINE, GND |

## Schaltschema

Gleiche Netznamen sind elektrisch verbunden. GND ist der gemeinsame Messbezug. Bei Dioden ist Pin 1 die Kathode. Bei einem IC im DIP-Gehäuse zählst du von der Kerbe links oben gegen den Uhrzeigersinn. 

<figure markdown="span">
  ![Netzschema P11](../assets/images/fet/p11-schema.svg){ loading=lazy }
  <figcaption>Netzschema P11 (KiCad)</figcaption>
</figure>

## Steckplan

Du brauchst ein Breadboard mit 63 nummerierten Reihen. Die Löcher A bis E einer Reihe sind miteinander verbunden, ebenso F bis J. Zwischen E und F ist die Mitte getrennt. Die langen Stromschienen bleiben frei. Bauteile mit zu kurzen Anschlüssen erhalten isolierte Verlängerungen.

### Schritt 1: Bauteile einsetzen

Stecke die Anschlüsse in aufsteigender Pinfolge in die angegebenen Löcher. J bezeichnet die Enden der externen Leitungen.

| Bauteil | Steckt in Loch (Pin 1, 2, 3 …) |
|---|---|
| U1 · MCP6002 | E2, E3, E4, E5, F5, F4, F3, F2 |
| C1 · 100n | B8, B10 |
| R1 · 10k | B12, B15 |
| R2 · 10k | B17, B20 |
| C2 · 10n | B22, B24 |
| R3 · 22k | B26, B29 |
| R4 · 22k | B31, B34 |
| C3 · 10n | B36, B38 |
| R5 · 1k | B40, B43 |
| C4 · 1u | B45, B47 |
| R6 · 100k | B49, B52 |
| J1 · Quelle | B54, B55 |
| J2 · Eingang | B57, B58 |
| J3 · Ausgang | B60, B61 |

Bei U1 liegt die Kerbe oben. Ist C1 ein Abblockkondensator an U1, stecke zusätzlich 100 nF direkt zwischen D5 und G2 für möglichst kurze Versorgungswege.

### Schritt 2: Was gehört zusammen

Alle Anschlüsse eines Netzes müssen am Ende elektrisch verbunden sein. Das ist dieselbe Information wie im Schaltschema.

| Netz | Diese Anschlüsse verbinden |
|---|---|
| MID | U1 Pin 1, U1 Pin 2, R3 Pin 2, C3 Pin 2 |
| HALF | U1 Pin 3, R1 Pin 2, R2 Pin 1 |
| GND | U1 Pin 4, C1 Pin 2, R2 Pin 2, R6 Pin 2, J1 Pin 2, J2 Pin 2, J3 Pin 2 |
| BP | U1 Pin 5, R4 Pin 2, C3 Pin 1 |
| OUT | U1 Pin 6, U1 Pin 7, R5 Pin 1 |
| V5 | U1 Pin 8, C1 Pin 1, R1 Pin 1, J1 Pin 1 |
| IN | C2 Pin 1, J2 Pin 1 |
| HP | C2 Pin 2, R3 Pin 1, R4 Pin 1 |
| AC | R5 Pin 2, C4 Pin 1 |
| LINE | C4 Pin 2, R6 Pin 1, J3 Pin 1 |

### Schritt 3: Kabel stecken

Stecke diese 24 Kabel. Pins, die schon in derselben Reihe sitzen, brauchen keins. Prüfe nach jedem Netz den Durchgang bei abgeschalteter Quelle.

| Netz | Verbinde | Löcher |
|---|---|---|
| MID | U1 Pin 1 mit U1 Pin 2 | A2 nach A3 |
| MID | U1 Pin 2 mit R3 Pin 2 | B3 nach A29 |
| MID | R3 Pin 2 mit C3 Pin 2 | C29 nach A38 |
| HALF | U1 Pin 3 mit R1 Pin 2 | A4 nach A15 |
| HALF | R1 Pin 2 mit R2 Pin 1 | C15 nach A17 |
| GND | U1 Pin 4 mit C1 Pin 2 | A5 nach A10 |
| GND | C1 Pin 2 mit R2 Pin 2 | C10 nach A20 |
| GND | R2 Pin 2 mit R6 Pin 2 | C20 nach A52 |
| GND | R6 Pin 2 mit J1 Pin 2 | C52 nach A55 |
| GND | J1 Pin 2 mit J2 Pin 2 | C55 nach A58 |
| GND | J2 Pin 2 mit J3 Pin 2 | C58 nach A61 |
| BP | U1 Pin 5 mit R4 Pin 2 | I5 nach A34 |
| BP | R4 Pin 2 mit C3 Pin 1 | C34 nach A36 |
| OUT | U1 Pin 6 mit U1 Pin 7 | I4 nach I3 |
| OUT | U1 Pin 7 mit R5 Pin 1 | H3 nach A40 |
| V5 | U1 Pin 8 mit C1 Pin 1 | I2 nach A8 |
| V5 | C1 Pin 1 mit R1 Pin 1 | C8 nach A12 |
| V5 | R1 Pin 1 mit J1 Pin 1 | C12 nach A54 |
| IN | C2 Pin 1 mit J2 Pin 1 | A22 nach A57 |
| HP | C2 Pin 2 mit R3 Pin 1 | A24 nach A26 |
| HP | R3 Pin 1 mit R4 Pin 1 | C26 nach A31 |
| AC | R5 Pin 2 mit C4 Pin 1 | A43 nach A45 |
| LINE | C4 Pin 2 mit R6 Pin 1 | A47 nach A49 |
| LINE | R6 Pin 1 mit J3 Pin 1 | C49 nach A60 |

## Aufbau und erste Messung

1. Prüfe die Versorgung und den Mittelpunkt MID wie bei P06. Baue anschliessend den Hochpass aus C2 und R3 auf. R3 liegt an MID.
2. Ergänze R4 von HP nach BP und C3 von BP nach MID. Verbinde Pin 6 direkt mit Pin 7. Der zweite Verstärker arbeitet als Spannungsfolger.
3. Speise J2 mit 200 mVss. Miss bei 72, 360, 720, 1440 und 7200 Hz an LINE. Halte den Eingang konstant und bilde Ausgang geteilt durch Eingang.
4. Für den Hörversuch führe P10 Pin 3 über 47 kΩ zum Eingang J2.1. Stecke 1 kΩ von dort nach Masse. Verbinde beide GND. Beginne am Aktivlautsprecher mit kleiner Lautstärke. Vergleiche gefilterten Ton und abgeschwächten Eingang.

## Messprotokoll

| Messpunkt | Erwartung |
|---|---|
| MID und OUT|Beide liegen ohne Signal bei etwa 2,5 V. LINE liegt hinter C4 bei rund 0 V. |
| Bei 200 mVss und hochohmiger Last|Mit R = 22 kΩ und C = 10 nF liegt das Maximum bei 1 / (2πRC) ≈ 723 Hz. Bei 720 Hz rund 67 mVss, bei 72 und 7200 Hz etwa 19 mVss. Die RC-Stufen belasten sich gegenseitig. |

Notiere Messwert, Einheit, Bezugspunkt und Abweichung in Messblatt.csv. Öffne die Datei in LibreOffice Calc mit UTF-8 und Semikolon als Trennzeichen.

## Fehlersuche

| Beobachtung | Nächster Prüfschritt |
|---|---|
| Tiefe Töne überwiegen|Prüfe C2 und C3 auf unterschiedliche Werte. Der Aufdruck 103 bedeutet 10 nF. |
| Ausgang kratzt|Kontrolliere MID und die direkte Verbindung von Pin 6 zu 7. Reduziere den Pegel und verwende einen hochohmigen Eingang. |

## Zum Weiterdenken

**Wie verschiebst du das Maximum auf etwa 590 Hz?**

??? success "Lösung anzeigen"
    Ersetze R3 und R4 gemeinsam durch 27 kΩ. Das Maximum liegt dann bei rund 589 Hz.

## Platine

Ansicht von oben mit oberer Kupferlage. Die untere Lage findest du im KiCad-Layout. Das quadratische Pad einer Stiftleiste bezeichnet Anschluss 1. Vor der Fertigung die tatsächlich beschafften Gehäuse prüfen. Die Widerstände haben 7,62 mm Raster und die Kondensatoren 5 mm Raster.

<figure markdown="span">
  ![Platinenansicht](../assets/images/fet/p11-platine.svg){ loading=lazy width=480 }
  <figcaption>Platine, Ansicht von oben</figcaption>
</figure>

Zurück zur [FET Werkstatt](fet-werkstatt.md#projekte) und zur [Übersicht der Freiwilligen Vertiefungen](vertiefungen.md).
