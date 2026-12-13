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

Verwende ein Breadboard mit 63 nummerierten Reihen. A bis E einer Nummer sind intern verbunden, F bis J bilden eine zweite Gruppe. Prüfe die Trennung in der Mitte. Die langen Stromschienen bleiben frei. Setze die Anschlüsse in aufsteigender Pinfolge ein. J bezeichnet die Enden der externen Leitungen. Die angegebenen Löcher gelten nur für das Steckbrett. Bauteile mit zu kurzen Anschlüssen erhalten isolierte Verlängerungen.

<figure markdown="span">
  ![Steckfeld](../assets/images/fet/p03-steckplan.svg){ loading=lazy }
  <figcaption>Steckplan: Bauteile und Kabel</figcaption>
</figure>

| Bauteil | Löcher ab Pin 1 |
|---|---|
| U1 · MCP6002|E2, E3, E4, E5, F5, F4, F3, F2 |
| C1 · 100n|B8, B10 |
| R1 · NTC_10k|B12, B15 |
| R2 · 10k|B17, B20 |
| R3 · 15k|B22, B25 |
| R4 · 22k|B27, B30 |
| R5 · 100k|B32, B35 |
| R6 · 100R|B37, B40 |
| R7 · 100k|B42, B45 |
| Q1 · IRLZ44N|B47, B48, B49 |
| D1 · 1N5819|B51, B54 |
| J1 · Quelle|B56, B57 |
| J2 · Motor|B59, B60 |

Stecke pro Zahl genau ein Kabel. Prüfe nach jeder Netzgruppe den Durchgang bei abgeschalteter Quelle. Bei U1 liegt die Kerbe oben. Ist C1 ein Abblockkondensator an U1, stecke zusätzlich 100 nF direkt zwischen D5 und G2 für möglichst kurze Versorgungswege.

| Nr. und Netz | Kabel |
|---|---|
| 1 · OUT|B2 nach F8 |
| 2 · OUT|E32 nach G8 |
| 3 · OUT|E37 nach H8 |
| 4 · REF|B3 nach F9 |
| 5 · REF|I5 nach G9 |
| 6 · REF|E25 nach H9 |
| 7 · REF|E27 nach I9 |
| 8 · TEMP|B4 nach F10 |
| 9 · TEMP|E15 nach G10 |
| 10 · TEMP|E17 nach H10 |
| 11 · TEMP|E35 nach I10 |
| 12 · GND|B5 nach F11 |
| 13 · GND|E10 nach G11 |
| 14 · GND|E20 nach H11 |
| 15 · GND|E30 nach I11 |
| 16 · GND|J11 nach F12 |
| 17 · GND|E45 nach G12 |
| 18 · GND|E49 nach H12 |
| 19 · GND|E57 nach I12 |
| 20 · BUF|I4 nach F13 |
| 21 · BUF|I3 nach G13 |
| 22 · V5|I2 nach F14 |
| 23 · V5|E8 nach G14 |
| 24 · V5|E12 nach H14 |
| 25 · V5|E22 nach I14 |
| 26 · V5|J14 nach F15 |
| 27 · V5|E51 nach G15 |
| 28 · V5|E56 nach H15 |
| 29 · V5|E59 nach I15 |
| 30 · GATE|E40 nach F16 |
| 31 · GATE|E42 nach G16 |
| 32 · GATE|E47 nach H16 |
| 33 · FAN|E48 nach F17 |
| 34 · FAN|E54 nach G17 |
| 35 · FAN|E60 nach H17 |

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
