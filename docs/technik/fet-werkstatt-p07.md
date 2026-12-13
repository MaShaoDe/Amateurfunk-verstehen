---
title: "P07 · Aktive Kurzwellenantenne für den Innenraum (Beta)"
description: "Beta, ungetestet: Versorgungs- und Messplatine für eine aktive Kurzwellen-Empfangsantenne mit fertigem HF-Modul, mit Steckplan, Messprotokoll und KiCad-Paket zum Download."
kennung: FET-W-P07
---

# P07 · Aktive Kurzwellenantenne für den Innenraum (Beta)

<small>Kennung FET-W-P07 · Entwurfsstand 0.1 · Elektronik am Funkplatz, Ausgabe 2027</small>

Eine kurze Empfangsantenne im Zimmer liefert oft viel Störsignal. Prüfe, ob ein Verstärker direkt am Speisepunkt das Verhältnis zwischen Station und Rauschen verbessert. Die aktive Einheit besteht aus einem Drahtdipol, einem Übertrager und einem fertigen HF-Verstärker. Die Platine versorgt das Modul und misst seinen Strom.

!!! warning "Beta: Entwurfsstand 0.1, nicht aufgebaut"
    Ungeprüft am realen Aufbau. Alle Messangaben sind Sollwerte oder Rechenbeispiele. Beim Umstecken ausschalten. Beachte die [Hinweise vor dem ersten Versuch](fet-werkstatt.md#vorher).

[KiCad-Paket P07 (ZIP, 65 kB)](../assets/downloads/FET-P07-Aktive-KW-Antenne.zip){ .md-button }

## Material und Vorbereitung

Nooelec LaNA HF mit zugänglichem DC-Anschluss, passiver 1:1-Strombalun für 7 MHz mit zwei Drahtklemmen und 50-Ω-Ausgang, zwei isolierte Drähte zu je 3 m, kurze passende 50-Ω-Koaxkabel und Adapter, Empfänger, 50-Ω-Abschluss, regelbare 4,8 V mit 60 mA Grenze. Nur innen, fern von Netzleitungen und Sendeantennen. Keine Aussenleitung.

Je Zeile ein Bauteil. Widerstände 1 %, 0,25 W, Kondensatoren ungepolt ab 25 V. 1k bedeutet 1 kΩ, 2k2 bedeutet 2,2 kΩ, 1R bedeutet 1 Ω, 1u bedeutet 1 µF. J steht für eine einreihige 2,54-mm-Stiftleiste oder direkte Anschlussdrähte. Für die Steckversuche brauchst du zusätzlich ein Breadboard und Steckkabel.

| Pos. | Wert oder Typ | Netze ab Pin 1 |
|---|---|---|
| J1 | Eingang | V5, GND |
| R1 | 1R | V5, DC |
| C1 | 100n | DC, GND |
| C2 | 1u | DC, GND |
| J2 | LNA | DC, GND |
| R2 | 2k2 | V5, A |
| D1 | LED_rot | GND, A |

## Schaltschema

Gleiche Netznamen sind elektrisch verbunden. GND ist der gemeinsame Messbezug. Bei Dioden ist Pin 1 die Kathode. Bei einem IC im DIP-Gehäuse zählst du von der Kerbe links oben gegen den Uhrzeigersinn. 

<figure markdown="span">
  ![Netzschema P07](../assets/images/fet/p07-schema.svg){ loading=lazy }
  <figcaption>Netzschema P07 (KiCad)</figcaption>
</figure>

## Empfangsweg

<figure markdown="span">
  ![Empfangsweg](../assets/images/fet/p07-signalweg.svg){ loading=lazy }
  <figcaption>Empfangsweg, HF ausserhalb der Platine</figcaption>
</figure>

Die HF-Leitungen bleiben ausserhalb des Steckbretts. Die Platine dient ausschliesslich der DC-Versorgung und Strommessung.

## Steckplan

Verwende ein Breadboard mit 63 nummerierten Reihen. A bis E einer Nummer sind intern verbunden, F bis J bilden eine zweite Gruppe. Prüfe die Trennung in der Mitte. Die langen Stromschienen bleiben frei. Setze die Anschlüsse in aufsteigender Pinfolge ein. J bezeichnet die Enden der externen Leitungen. Die angegebenen Löcher gelten nur für das Steckbrett. Bauteile mit zu kurzen Anschlüssen erhalten isolierte Verlängerungen.

<figure markdown="span">
  ![Steckfeld](../assets/images/fet/p07-steckplan.svg){ loading=lazy }
  <figcaption>Steckplan: Bauteile und Kabel</figcaption>
</figure>

| Bauteil | Löcher ab Pin 1 |
|---|---|
| J1 · Eingang|B2, B3 |
| R1 · 1R|B5, B8 |
| C1 · 100n|B10, B12 |
| C2 · 1u|B14, B16 |
| J2 · LNA|B18, B19 |
| R2 · 2k2|B21, B24 |
| D1 · LED_rot|B26, B28 |

Stecke pro Zahl genau ein Kabel. Prüfe nach jeder Netzgruppe den Durchgang bei abgeschalteter Quelle.

| Nr. und Netz | Kabel |
|---|---|
| 1 · V5|E2 nach F8 |
| 2 · V5|E5 nach G8 |
| 3 · V5|E21 nach H8 |
| 4 · GND|E3 nach F9 |
| 5 · GND|E12 nach G9 |
| 6 · GND|E16 nach H9 |
| 7 · GND|E19 nach I9 |
| 8 · GND|E26 nach J9 |
| 9 · DC|E8 nach F10 |
| 10 · DC|E10 nach G10 |
| 11 · DC|E14 nach H10 |
| 12 · DC|E18 nach I10 |
| 13 · A|E24 nach F11 |
| 14 · A|E28 nach G11 |

## Aufbau und erste Messung

1. Baue die Speiseplatine und miss bei offenem J2 die Spannung. R1 ist ein Messwiderstand von genau 1 Ω. Er liegt nur im Strompfad zum Modul. Die LED wird vor ihm gespeist.
2. Befestige die Drahtenden an den beiden Balunklemmen. Spanne die beiden Drähte in entgegengesetzte Richtungen unter der Zimmerdecke. Isoliere die freien Enden. Halte den Speisepunkt mechanisch zugentlastet.
3. Schalte Fernspeisung am Empfänger aus. Verbinde Balun, HF IN, HF OUT und Empfänger in dieser Reihenfolge. Führe J2.1 an den ausgewiesenen DC-Pluspol und J2.2 an Masse des Moduls. Prüfe die Beschriftung der vorhandenen Modulrevision. USB bleibt frei.
4. Schalte ein. Miss über R1 und beobachte bei festem Empfängergewinn einen stabilen Sender und eine ruhige Nachbarfrequenz. Schalte ab und ersetze das Modul für die Kontrollmessung durch eine passende Kupplung. Wiederhole die Messung mit 50 Ω statt Antenne.

## Messprotokoll

| Messpunkt | Erwartung |
|---|---|
| Spannung über R1|Bei typisch 25 mA rund 25 mV. Das Modul erhält dann etwa 4,78 V. Kontrolliere die Polung bei negativem Messwert. |
| Beispiel für den Vergleich|Ohne Verstärker −90 und −105 dBFS, mit Verstärker −75 und −90 dBFS. Beide Abstände betragen 15 dB. Der Empfang ist hier nur lauter. |

Notiere Messwert, Einheit, Bezugspunkt und Abweichung in Messblatt.csv. Öffne die Datei in LibreOffice Calc mit UTF-8 und Semikolon als Trennzeichen.

## Fehlersuche

| Beobachtung | Nächster Prüfschritt |
|---|---|
| Neue Signale überall|Überbrücke die aktive Stufe und reduziere den Empfängergewinn. Verschwinden die Signale, prüfe Übersteuerung mit einem vorgeschalteten Bandfilter. |
| Kein Empfang|Teste den Empfänger direkt am Balun. Kontrolliere danach die Richtung des Moduls und den Spannungsabfall an R1. |

## Zum Weiterdenken

**Ist der 6-m-Dipol bei 7 MHz ein Halbwellendipol?**

??? success "Lösung anzeigen"
    Nein. Eine halbe Freiraumwellenlänge misst etwa 21,4 m. Der kurze Dipol ist fehlangepasst. Der Balun erzwingt keine 50 Ω. Für den Versuch zählt der gemessene Signalabstand.

## Platine

Ansicht von oben mit oberer Kupferlage. Die untere Lage findest du im KiCad-Layout. Das quadratische Pad einer Stiftleiste bezeichnet Anschluss 1. Vor der Fertigung die tatsächlich beschafften Gehäuse prüfen. Die Widerstände haben 7,62 mm Raster und die Kondensatoren 5 mm Raster.

<figure markdown="span">
  ![Platinenansicht](../assets/images/fet/p07-platine.svg){ loading=lazy width=480 }
  <figcaption>Platine, Ansicht von oben</figcaption>
</figure>

Zurück zur [FET Werkstatt](fet-werkstatt.md#projekte) und zur [Übersicht der Freiwilligen Vertiefungen](vertiefungen.md).
