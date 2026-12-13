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

Verwende ein Breadboard mit 63 nummerierten Reihen. A bis E einer Nummer sind intern verbunden, F bis J bilden eine zweite Gruppe. Prüfe die Trennung in der Mitte. Die langen Stromschienen bleiben frei. Setze die Anschlüsse in aufsteigender Pinfolge ein. J bezeichnet die Enden der externen Leitungen. Die angegebenen Löcher gelten nur für das Steckbrett. Bauteile mit zu kurzen Anschlüssen erhalten isolierte Verlängerungen.

<figure markdown="span">
  ![Steckfeld](../assets/images/fet/p11-steckplan.svg){ loading=lazy }
  <figcaption>Steckplan: Bauteile und Kabel</figcaption>
</figure>

| Bauteil | Löcher ab Pin 1 |
|---|---|
| U1 · MCP6002|E2, E3, E4, E5, F5, F4, F3, F2 |
| C1 · 100n|B8, B10 |
| R1 · 10k|B12, B15 |
| R2 · 10k|B17, B20 |
| C2 · 10n|B22, B24 |
| R3 · 22k|B26, B29 |
| R4 · 22k|B31, B34 |
| C3 · 10n|B36, B38 |
| R5 · 1k|B40, B43 |
| C4 · 1u|B45, B47 |
| R6 · 100k|B49, B52 |
| J1 · Quelle|B54, B55 |
| J2 · Eingang|B57, B58 |
| J3 · Ausgang|B60, B61 |

Stecke pro Zahl genau ein Kabel. Prüfe nach jeder Netzgruppe den Durchgang bei abgeschalteter Quelle. Bei U1 liegt die Kerbe oben. Ist C1 ein Abblockkondensator an U1, stecke zusätzlich 100 nF direkt zwischen D5 und G2 für möglichst kurze Versorgungswege.

| Nr. und Netz | Kabel |
|---|---|
| 1 · MID|B2 nach F8 |
| 2 · MID|B3 nach G8 |
| 3 · MID|E29 nach H8 |
| 4 · MID|E38 nach I8 |
| 5 · HALF|B4 nach F9 |
| 6 · HALF|E15 nach G9 |
| 7 · HALF|E17 nach H9 |
| 8 · GND|B5 nach F10 |
| 9 · GND|E10 nach G10 |
| 10 · GND|E20 nach H10 |
| 11 · GND|E52 nach I10 |
| 12 · GND|J10 nach F11 |
| 13 · GND|E55 nach G11 |
| 14 · GND|E58 nach H11 |
| 15 · GND|E61 nach I11 |
| 16 · BP|I5 nach F12 |
| 17 · BP|E34 nach G12 |
| 18 · BP|E36 nach H12 |
| 19 · OUT|I4 nach F13 |
| 20 · OUT|I3 nach G13 |
| 21 · OUT|E40 nach H13 |
| 22 · V5|I2 nach F14 |
| 23 · V5|E8 nach G14 |
| 24 · V5|E12 nach H14 |
| 25 · V5|E54 nach I14 |
| 26 · IN|E22 nach F15 |
| 27 · IN|E57 nach G15 |
| 28 · HP|E24 nach F16 |
| 29 · HP|E26 nach G16 |
| 30 · HP|E31 nach H16 |
| 31 · AC|E43 nach F17 |
| 32 · AC|E45 nach G17 |
| 33 · LINE|E47 nach F18 |
| 34 · LINE|E49 nach G18 |
| 35 · LINE|E60 nach H18 |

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
