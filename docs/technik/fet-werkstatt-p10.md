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

Verwende ein Breadboard mit 63 nummerierten Reihen. A bis E einer Nummer sind intern verbunden, F bis J bilden eine zweite Gruppe. Prüfe die Trennung in der Mitte. Die langen Stromschienen bleiben frei. Setze die Anschlüsse in aufsteigender Pinfolge ein. J bezeichnet die Enden der externen Leitungen. Die angegebenen Löcher gelten nur für das Steckbrett. Bauteile mit zu kurzen Anschlüssen erhalten isolierte Verlängerungen.

<figure markdown="span">
  ![Steckfeld](../assets/images/fet/p10-steckplan.svg){ loading=lazy }
  <figcaption>Steckplan: Bauteile und Kabel</figcaption>
</figure>

| Bauteil | Löcher ab Pin 1 |
|---|---|
| U1 · TLC555|E2, E3, E4, E5, F5, F4, F3, F2 |
| C1 · 100n|B8, B10 |
| R1 · 10k|B12, B15 |
| R2 · 100k|B17, B20 |
| C2 · 10n|B22, B24 |
| C3 · 10n|B26, B28 |
| R3 · 10k|B30, B33 |
| R4 · 1k|B35, B38 |
| J1 · Quelle|B40, B41 |
| J2 · Taste|B43, B44 |
| J3 · Schall|B46, B47 |

Stecke pro Zahl genau ein Kabel. Prüfe nach jeder Netzgruppe den Durchgang bei abgeschalteter Quelle. Bei U1 liegt die Kerbe oben. Ist C1 ein Abblockkondensator an U1, stecke zusätzlich 100 nF direkt zwischen D5 und G2 für möglichst kurze Versorgungswege.

| Nr. und Netz | Kabel |
|---|---|
| 1 · GND|B2 nach F8 |
| 2 · GND|E10 nach G8 |
| 3 · GND|E24 nach H8 |
| 4 · GND|E28 nach I8 |
| 5 · GND|J8 nach F9 |
| 6 · GND|E33 nach G9 |
| 7 · GND|E41 nach H9 |
| 8 · GND|E47 nach I9 |
| 9 · TIME|B3 nach F10 |
| 10 · TIME|I4 nach G10 |
| 11 · TIME|E20 nach H10 |
| 12 · TIME|E22 nach I10 |
| 13 · TONE|B4 nach F11 |
| 14 · TONE|E35 nach G11 |
| 15 · KEY|B5 nach F12 |
| 16 · KEY|E30 nach G12 |
| 17 · KEY|E44 nach H12 |
| 18 · CTRL|I5 nach F13 |
| 19 · CTRL|E26 nach G13 |
| 20 · DIS|I3 nach F14 |
| 21 · DIS|E15 nach G14 |
| 22 · DIS|E17 nach H14 |
| 23 · V5|I2 nach F15 |
| 24 · V5|E8 nach G15 |
| 25 · V5|E12 nach H15 |
| 26 · V5|E40 nach I15 |
| 27 · V5|E43 nach J15 |
| 28 · PIEZO|E38 nach F16 |
| 29 · PIEZO|E46 nach G16 |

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
