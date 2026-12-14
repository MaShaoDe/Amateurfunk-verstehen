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

Du brauchst ein Breadboard mit 63 nummerierten Reihen. Die Löcher A bis E einer Reihe sind miteinander verbunden, ebenso F bis J. Zwischen E und F ist die Mitte getrennt. Die langen Stromschienen bleiben frei. Bauteile mit zu kurzen Anschlüssen erhalten isolierte Verlängerungen.

### Schritt 1: Bauteile einsetzen

Stecke die Anschlüsse in aufsteigender Pinfolge in die angegebenen Löcher. J bezeichnet die Enden der externen Leitungen.

| Bauteil | Steckt in Loch (Pin 1, 2, 3 …) |
|---|---|
| U1 · MCP6002 | E2, E3, E4, E5, F5, F4, F3, F2 |
| C1 · 100n | B8, B10 |
| R1 · 10k | B12, B15 |
| R2 · 10k | B17, B20 |
| C2 · 100n | B22, B24 |
| R3 · 1M | B26, B29 |
| R4 · 10k | B31, B34 |
| R5 · 10k | B36, B39 |
| R6 · 1k | B41, B44 |
| C3 · 1u | B46, B48 |
| R7 · 100k | B50, B53 |
| J1 · Quelle | B55, B56 |
| J2 · Eingang | B58, B59 |
| J3 · Ausgang | B61, B62 |

Bei U1 liegt die Kerbe oben. Ist C1 ein Abblockkondensator an U1, stecke zusätzlich 100 nF direkt zwischen D5 und G2 für möglichst kurze Versorgungswege.

### Schritt 2: Was gehört zusammen

Alle Anschlüsse eines Netzes müssen am Ende elektrisch verbunden sein. Das ist dieselbe Information wie im Schaltschema.

| Netz | Diese Anschlüsse verbinden |
|---|---|
| MID | U1 Pin 1, U1 Pin 2, R3 Pin 2, R4 Pin 2 |
| HALF | U1 Pin 3, R1 Pin 2, R2 Pin 1 |
| GND | U1 Pin 4, C1 Pin 2, R2 Pin 2, R7 Pin 2, J1 Pin 2, J2 Pin 2, J3 Pin 2 |
| SIG | U1 Pin 5, C2 Pin 2, R3 Pin 1 |
| NEG | U1 Pin 6, R4 Pin 1, R5 Pin 1 |
| OUT | U1 Pin 7, R5 Pin 2, R6 Pin 1 |
| V5 | U1 Pin 8, C1 Pin 1, R1 Pin 1, J1 Pin 1 |
| IN | C2 Pin 1, J2 Pin 1 |
| AC | R6 Pin 2, C3 Pin 1 |
| LINE | C3 Pin 2, R7 Pin 1, J3 Pin 1 |

### Schritt 3: Kabel stecken

Stecke diese 24 Kabel. Pins, die schon in derselben Reihe sitzen, brauchen keins. Prüfe nach jedem Netz den Durchgang bei abgeschalteter Quelle.

| Netz | Verbinde | Löcher |
|---|---|---|
| MID | U1 Pin 1 mit U1 Pin 2 | A2 nach A3 |
| MID | U1 Pin 2 mit R3 Pin 2 | B3 nach A29 |
| MID | R3 Pin 2 mit R4 Pin 2 | C29 nach A34 |
| HALF | U1 Pin 3 mit R1 Pin 2 | A4 nach A15 |
| HALF | R1 Pin 2 mit R2 Pin 1 | C15 nach A17 |
| GND | U1 Pin 4 mit C1 Pin 2 | A5 nach A10 |
| GND | C1 Pin 2 mit R2 Pin 2 | C10 nach A20 |
| GND | R2 Pin 2 mit R7 Pin 2 | C20 nach A53 |
| GND | R7 Pin 2 mit J1 Pin 2 | C53 nach A56 |
| GND | J1 Pin 2 mit J2 Pin 2 | C56 nach A59 |
| GND | J2 Pin 2 mit J3 Pin 2 | C59 nach A62 |
| SIG | U1 Pin 5 mit C2 Pin 2 | I5 nach A24 |
| SIG | C2 Pin 2 mit R3 Pin 1 | C24 nach A26 |
| NEG | U1 Pin 6 mit R4 Pin 1 | I4 nach A31 |
| NEG | R4 Pin 1 mit R5 Pin 1 | C31 nach A36 |
| OUT | U1 Pin 7 mit R5 Pin 2 | I3 nach A39 |
| OUT | R5 Pin 2 mit R6 Pin 1 | C39 nach A41 |
| V5 | U1 Pin 8 mit C1 Pin 1 | I2 nach A8 |
| V5 | C1 Pin 1 mit R1 Pin 1 | C8 nach A12 |
| V5 | R1 Pin 1 mit J1 Pin 1 | C12 nach A55 |
| IN | C2 Pin 1 mit J2 Pin 1 | A22 nach A58 |
| AC | R6 Pin 2 mit C3 Pin 1 | A44 nach A46 |
| LINE | C3 Pin 2 mit R7 Pin 1 | A48 nach A50 |
| LINE | R7 Pin 1 mit J3 Pin 1 | C50 nach A61 |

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
