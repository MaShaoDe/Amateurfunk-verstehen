---
title: "P06 · Hochohmiger Audio-Messverstärker (Beta)"
description: "Beta, ungetestet: Hochohmiger Messverstärker mit künstlichem Mittelpunkt für Tonsignale, mit Steckplan, Messprotokoll und KiCad-Paket zum Download."
kennung: FET-W-P06
---

# P06 · Hochohmiger Audio-Messverstärker (Beta)

<small>Kennung FET-W-P06 · Entwurfsstand 0.1 · Elektronik am Funkplatz, Ausgabe 2027</small>

Warum wird ein schwaches Tonsignal beim Messen leiser? Hier sieht die Quelle etwa 1 MΩ. Ein zweiter Verstärker im selben Gehäuse erzeugt den künstlichen Mittelpunkt MID. Dadurch können beide Halbwellen trotz einfacher Versorgung verarbeitet werden.

!!! warning "Beta: Entwurfsstand 0.1, nicht aufgebaut"
    Ungeprüft am realen Aufbau. Alle Messangaben sind Sollwerte oder Rechenbeispiele. Beim Umstecken ausschalten. Beachte die [Hinweise vor dem ersten Versuch](fet-werkstatt.md#vorher).

[KiCad-Paket P06 (ZIP, 117 kB)](../assets/downloads/FET-P06-Audio-Messverstaerker.zip){ .md-button }

## Material und Vorbereitung

5 V mit 20 mA Grenze, Tongenerator mit 1 kHz und 100 mV Spitze zu Spitze, Oszilloskop mit 10-fach-Tastkopf, je ein zusätzlicher Widerstand 100 kΩ und 10 kΩ. Nur an galvanisch sicheren Kleinspannungssignalen üben.

Je Zeile ein Bauteil. Widerstände 1 %, 0,25 W, Kondensatoren ungepolt ab 25 V. 1k bedeutet 1 kΩ, 2k2 bedeutet 2,2 kΩ, 1R bedeutet 1 Ω, 1u bedeutet 1 µF. J steht für eine einreihige 2,54-mm-Stiftleiste oder direkte Anschlussdrähte. Für die Steckversuche brauchst du zusätzlich ein Breadboard und Steckkabel.

| Pos. | Wert oder Typ | Netze ab Pin 1 |
|---|---|---|
| U1 | MCP6002 | MID, MID, HALF, GND, SIG, NEG, OUT, V5 |
| C1 | 100n | V5, GND |
| R1 | 10k | V5, HALF |
| R2 | 10k | HALF, GND |
| C2 | 100n | IN, SIG |
| R3 | 1M | SIG, MID |
| R4 | 10k | NEG, MID |
| R5 | 10k | NEG, OUT |
| R6 | 1k | OUT, AC |
| C3 | 1u | AC, LINE |
| R7 | 100k | LINE, GND |
| J1 | Quelle | V5, GND |
| J2 | Eingang | IN, GND |
| J3 | Ausgang | LINE, GND |

## Schaltschema

Gleiche Netznamen sind elektrisch verbunden. GND ist der gemeinsame Messbezug. Bei Dioden ist Pin 1 die Kathode. Bei einem IC im DIP-Gehäuse zählst du von der Kerbe links oben gegen den Uhrzeigersinn. 

<figure markdown="span">
  ![Netzschema P06](../assets/images/fet/p06-schema.svg){ loading=lazy }
  <figcaption>Netzschema P06 (KiCad)</figcaption>
</figure>

## Steckplan

Verwende ein Breadboard mit 63 nummerierten Reihen. A bis E einer Nummer sind intern verbunden, F bis J bilden eine zweite Gruppe. Prüfe die Trennung in der Mitte. Die langen Stromschienen bleiben frei. Setze die Anschlüsse in aufsteigender Pinfolge ein. J bezeichnet die Enden der externen Leitungen. Die angegebenen Löcher gelten nur für das Steckbrett. Bauteile mit zu kurzen Anschlüssen erhalten isolierte Verlängerungen.

<figure markdown="span">
  ![Steckfeld](../assets/images/fet/p06-steckplan.svg){ loading=lazy }
  <figcaption>Steckplan: Bauteile und Kabel</figcaption>
</figure>

| Bauteil | Löcher ab Pin 1 |
|---|---|
| U1 · MCP6002|E2, E3, E4, E5, F5, F4, F3, F2 |
| C1 · 100n|B8, B10 |
| R1 · 10k|B12, B15 |
| R2 · 10k|B17, B20 |
| C2 · 100n|B22, B24 |
| R3 · 1M|B26, B29 |
| R4 · 10k|B31, B34 |
| R5 · 10k|B36, B39 |
| R6 · 1k|B41, B44 |
| C3 · 1u|B46, B48 |
| R7 · 100k|B50, B53 |
| J1 · Quelle|B55, B56 |
| J2 · Eingang|B58, B59 |
| J3 · Ausgang|B61, B62 |

Stecke pro Zahl genau ein Kabel. Prüfe nach jeder Netzgruppe den Durchgang bei abgeschalteter Quelle. Bei U1 liegt die Kerbe oben. Ist C1 ein Abblockkondensator an U1, stecke zusätzlich 100 nF direkt zwischen D5 und G2 für möglichst kurze Versorgungswege.

| Nr. und Netz | Kabel |
|---|---|
| 1 · MID|B2 nach F8 |
| 2 · MID|B3 nach G8 |
| 3 · MID|E29 nach H8 |
| 4 · MID|E34 nach I8 |
| 5 · HALF|B4 nach F9 |
| 6 · HALF|E15 nach G9 |
| 7 · HALF|E17 nach H9 |
| 8 · GND|B5 nach F10 |
| 9 · GND|E10 nach G10 |
| 10 · GND|E20 nach H10 |
| 11 · GND|E53 nach I10 |
| 12 · GND|J10 nach F11 |
| 13 · GND|E56 nach G11 |
| 14 · GND|E59 nach H11 |
| 15 · GND|E62 nach I11 |
| 16 · SIG|I5 nach F12 |
| 17 · SIG|E24 nach G12 |
| 18 · SIG|E26 nach H12 |
| 19 · NEG|I4 nach F13 |
| 20 · NEG|E31 nach G13 |
| 21 · NEG|E36 nach H13 |
| 22 · OUT|I3 nach F14 |
| 23 · OUT|E39 nach G14 |
| 24 · OUT|E41 nach H14 |
| 25 · V5|I2 nach F15 |
| 26 · V5|E8 nach G15 |
| 27 · V5|E12 nach H15 |
| 28 · V5|E55 nach I15 |
| 29 · IN|E22 nach F16 |
| 30 · IN|E58 nach G16 |
| 31 · AC|E44 nach F17 |
| 32 · AC|E46 nach G17 |
| 33 · LINE|E48 nach F18 |
| 34 · LINE|E50 nach G18 |
| 35 · LINE|E61 nach H18 |

## Aufbau und erste Messung

1. Stecke U1 und baue zuerst den Teiler aus R1 und R2 sowie C1 auf. Prüfe MID gegen Masse. Schalte wieder aus und ergänze den Signalweg.
2. Verbinde Generator und J2 über den zusätzlichen 100-kΩ-Serienwiderstand. Lege die Generatormasse an GND. Schliesse den 10-kΩ-Lastwiderstand zwischen LINE und GND an.
3. Prüfe bei 1 kHz zuerst die Spannung vor dem Serienwiderstand und danach an SIG, OUT und LINE. Miss den Wechselanteil jeweils Spitze zu Spitze. Lege die Masseklemme ausschliesslich an GND.
4. Trenne den Verstärker vom Generator. Verbinde dieselbe Last direkt über den 100-kΩ-Serienwiderstand mit dem Generator. Vergleiche beide Ergebnisse.

## Messprotokoll

| Messpunkt | Erwartung |
|---|---|
| HALF, MID, SIG und OUT ohne Ton|Rund 2,5 V gegen GND. LINE liegt nach dem Einschwingen bei 0 V. |
| 100 mVss vor 100 kΩ|Direkt an 10 kΩ rund 9,1 mVss. Am Verstärkereingang etwa 91 mVss, an OUT 182 mVss und an LINE mit Last etwa 164 mVss. |

Notiere Messwert, Einheit, Bezugspunkt und Abweichung in Messblatt.csv. Öffne die Datei in LibreOffice Calc mit UTF-8 und Semikolon als Trennzeichen.

## Fehlersuche

| Beobachtung | Nächster Prüfschritt |
|---|---|
| OUT steht an einer Versorgungsschiene|Kontrolliere die Rückkopplung von Pin 7 über R5 zu Pin 6 und den Bezug von R4 auf MID. |
| Ton nur vor dem Ausgang vorhanden|Prüfe C3 und den angeschlossenen Eingang. Ein niederohmiger Lautsprecher überlastet die Stufe. |

## Zum Weiterdenken

**Was ändert sich bei R5 = 22 kΩ?**

??? success "Lösung anzeigen"
    Die Verstärkung steigt von 1 + 10/10 auf 1 + 22/10 = 3,2. Die maximal unverzerrte Eingangsspannung wird kleiner.

## Platine

Ansicht von oben mit oberer Kupferlage. Die untere Lage findest du im KiCad-Layout. Das quadratische Pad einer Stiftleiste bezeichnet Anschluss 1. Vor der Fertigung die tatsächlich beschafften Gehäuse prüfen. Die Widerstände haben 7,62 mm Raster und die Kondensatoren 5 mm Raster.

<figure markdown="span">
  ![Platinenansicht](../assets/images/fet/p06-platine.svg){ loading=lazy width=480 }
  <figcaption>Platine, Ansicht von oben</figcaption>
</figure>

Zurück zur [FET Werkstatt](fet-werkstatt.md#projekte) und zur [Übersicht der Freiwilligen Vertiefungen](vertiefungen.md).
