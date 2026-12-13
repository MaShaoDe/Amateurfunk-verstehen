---
title: "P09 · Passiver HF-Tastkopf für Kurzwelle (Beta)"
description: "Beta, ungetestet: Passiver Tastkopf mit Schottky-Diode, der die Stärke eines HF-Signals mit dem Multimeter vergleichbar macht, mit Messprotokoll und KiCad-Paket zum Download."
kennung: FET-W-P09
---

# P09 · Passiver HF-Tastkopf für Kurzwelle (Beta)

<small>Kennung FET-W-P09 · Entwurfsstand 0.1 · Elektronik am Funkplatz, Ausgabe 2027</small>

Ein gewöhnliches Multimeter zeigt bei hoher Frequenz oft wenig an. D1 lädt C2 während positiver Spitzen auf. R2 entlädt den Kondensator. So lässt sich die Stärke zweier HF-Signale bei gleicher Frequenz vergleichen. Der Tastkopf ist kein kalibrierter Leistungsmesser.

!!! warning "Beta: Entwurfsstand 0.1, nicht aufgebaut"
    Ungeprüft am realen Aufbau. Alle Messangaben sind Sollwerte oder Rechenbeispiele. Beim Umstecken ausschalten. Beachte die [Hinweise vor dem ersten Versuch](fet-werkstatt.md#vorher).

[KiCad-Paket P09 (ZIP, 57 kB)](../assets/downloads/FET-P09-HF-Tastkopf.zip){ .md-button }

## Material und Vorbereitung

BAT43 im DO-35-Gehäuse, C1 und C2 möglichst C0G, Multimeter mit 10 MΩ Eingang, Funktionsgenerator, BNC-T-Stück mit 50-Ω-Abschluss und kurzer Massefeder, optional Oszilloskop. Ausschliesslich am Generator bis 2 Vss ohne Gleichspannung arbeiten.

Je Zeile ein Bauteil. Widerstände 1 %, 0,25 W, Kondensatoren ungepolt ab 25 V. 1k bedeutet 1 kΩ, 2k2 bedeutet 2,2 kΩ, 1R bedeutet 1 Ω, 1u bedeutet 1 µF. J steht für eine einreihige 2,54-mm-Stiftleiste oder direkte Anschlussdrähte. Für die Steckversuche brauchst du zusätzlich ein Breadboard und Steckkabel.

| Pos. | Wert oder Typ | Netze ab Pin 1 |
|---|---|---|
| J1 | Spitze | HF, GND |
| C1 | 1n | HF, DET |
| R1 | 100k | DET, GND |
| D1 | BAT43 | PLUS, DET |
| C2 | 10n | PLUS, GND |
| R2 | 1M | PLUS, GND |
| J2 | Meter | PLUS, GND |

## Schaltschema

Gleiche Netznamen sind elektrisch verbunden. GND ist der gemeinsame Messbezug. Bei Dioden ist Pin 1 die Kathode. Bei einem IC im DIP-Gehäuse zählst du von der Kerbe links oben gegen den Uhrzeigersinn. 

<figure markdown="span">
  ![Netzschema P09](../assets/images/fet/p09-schema.svg){ loading=lazy }
  <figcaption>Netzschema P09 (KiCad)</figcaption>
</figure>

## Aufbau und erste Messung

1. Bestücke die Platine oder löte den Gleichrichter auf eine kleine Kupferinsel mit Massefläche. Halte Spitze und Masseanschluss unmittelbar nebeneinander. Verzichte für die HF-Messung auf lange Steckleitungen.
2. Führe die Spitze über C1 zu DET. D1 trägt den Ring am Ausgang PLUS. Löte C2 zwischen PLUS und Masse und ergänze die Widerstände. Verbinde das Multimeter im Gleichspannungsbereich mit J2.
3. Schliesse den Generator mit 50 Ω ab und greife das Signal parallel ab. Stelle 1 MHz Sinus ein. Prüfe die reale Spannung am Abschluss. Miss zuerst bei ausgeschaltetem Signal und danach bei 0,5, 1 und 2 Vss.
4. Wiederhole bei 7 MHz. Trage die Anzeige für jede Frequenz getrennt auf. Verwende die Kurve nur mit demselben Tastkopf, Messgerät und Abschluss.

## Messprotokoll

| Messpunkt | Erwartung |
|---|---|
| J2 ohne Signal|Nach kurzer Entladung nahe 0 V. Die Zeitkonstante mit 10 MΩ Messgerät beträgt etwa 9,1 ms. |
| J2 mit 2 Vss Sinus|Der positive Scheitel beträgt 1 V. Die Anzeige sollte positiv sein und darunter liegen. Der Diodenabfall ist stromabhängig. Es gibt keinen universellen Korrekturwert. |

Notiere Messwert, Einheit, Bezugspunkt und Abweichung in Messblatt.csv. Öffne die Datei in LibreOffice Calc mit UTF-8 und Semikolon als Trennzeichen.

## Fehlersuche

| Beobachtung | Nächster Prüfschritt |
|---|---|
| Negativer Ausschlag|Prüfe zuerst die Messleitungen, danach die Ringseite von D1. |
| Ausschlag kaum sichtbar|Kontrolliere den Generator am Abschluss und verkürze den Masseweg. Prüfe C1 auf eine unterbrochene Lötstelle. |

## Zum Weiterdenken

**Weshalb ist eine Verdopplung der Anzeige kein sicherer Beleg für doppelte HF-Spannung?**

??? success "Lösung anzeigen"
    Der Gleichrichter arbeitet bei kleinen Signalen stark nichtlinear. Erst eine Vergleichskurve mit bekannten Eingangsspannungen erlaubt eine Zuordnung.

## Platine

Ansicht von oben mit oberer Kupferlage. Die untere Lage findest du im KiCad-Layout. Das quadratische Pad einer Stiftleiste bezeichnet Anschluss 1. Vor der Fertigung die tatsächlich beschafften Gehäuse prüfen. Die Widerstände haben 7,62 mm Raster und die Kondensatoren 5 mm Raster.

<figure markdown="span">
  ![Platinenansicht](../assets/images/fet/p09-platine.svg){ loading=lazy width=480 }
  <figcaption>Platine, Ansicht von oben</figcaption>
</figure>

Zurück zur [FET Werkstatt](fet-werkstatt.md#projekte) und zur [Übersicht der Freiwilligen Vertiefungen](vertiefungen.md).
