---
title: "P05 · Konstanter LED-Strom (Beta)"
description: "Beta, ungetestet: Konstanter LED-Strom mit Operationsverstärker und MOSFET bei 5 und 9 V. Mit Steckplan und Gerber-Dateien zum Bestellen der Leiterplatte."
kennung: FET-W-P05
---

# P05 · Konstanter LED-Strom (Beta)

<small>Kennung FET-W-P05 · Probeaufbau · Elektronik am Funkplatz, Ausgabe 2027</small>

!!! warning "Beta: noch nicht praktisch getestet"
    Probeaufbau, noch nicht praktisch getestet. Nur mit strombegrenzter Gleichspannungsquelle arbeiten. Vor dem Umstecken ausschalten. Beachte die [Hinweise vor dem ersten Versuch](fet-werkstatt.md#vorher).

[Gerber-Dateien und Beschreibung (ZIP, 19 kB)](../assets/downloads/FET-P05-LED-Konstantstrom.zip){ .md-button }

Die Leiterplatte kannst du mit den Gerber-Dateien selbst bestellen. Den fertigen Bausatz mit Leiterplatte und Bauteilen kannst du bei uns online bestellen.


Die rote LED soll bei 5 V und 9 V ähnlich hell leuchten. Q1 regelt, wie viel Strom durch die LED fliesst. Q2 hilft ihm dabei.

**Vor dem Stecken** · Q1 ist ein 2N7000 mit Source, Gate und Drain an Pin 1, 2 und 3. Q2 ist ein BC547B mit Kollektor, Basis und Emitter an Pin 1, 2 und 3. Prüfe die Gehäuseansicht vor dem Einstecken. Bei D1 kommt die Kathode (kurzes Bein) an Pin 1, die Anode an Pin 2. J1.1 ist Plus und J1.2 ist Masse.

**So fliesst der Strom** · Von Plus fliesst er durch R3, die LED, Q1 und R2 zurück zur Masse. R1 zieht das Gate nach oben. Nimmt der Strom zu, steigt die Spannung an R2. Q2 leitet stärker und zieht das Gate herunter. Q1 lässt dadurch weniger Strom durch. Diese Gegenwirkung heisst Gegenkopplung.

## Material und Anschlüsse

Alle Widerstände sind bedrahtet, ¼ W. 2k2 bedeutet 2,2 kΩ. Gleiche Netznamen gehören zusammen. Die Reihenfolge in der letzten Spalte beginnt mit Pin 1.

| Position | Bauteil | Anschlüsse |
|---|---|---|
| J1 | Quelle | VCC, GND |
| R3 | 100R | VCC, AN |
| D1 | LED_rot | DR, AN |
| Q1 | 2N7000 | SENSE, GATE, DR |
| R1 | 47k | VCC, GATE |
| Q2 | BC547B | GATE, SENSE, GND |
| R2 | 150R | SENSE, GND |

<figure markdown="span">
  ![Schaltbild](../assets/images/fet/p05-schema.svg){ loading=lazy }
  <figcaption>Schaltbild</figcaption>
</figure>

## Steckplan

Verwende ein Breadboard mit 63 nummerierten Reihen. A bis E einer Nummer sind intern verbunden, F bis J bilden eine zweite Gruppe. Prüfe die Trennung in der Mitte. Die langen Stromschienen bleiben frei. Setze die Anschlüsse in aufsteigender Pinfolge ein. J bezeichnet die Enden der externen Leitungen. Die angegebenen Löcher gelten nur für das Steckbrett. Bauteile mit zu kurzen Anschlüssen erhalten isolierte Verlängerungen.

<figure markdown="span">
  ![Steckfeld](../assets/images/fet/p05-steckplan.svg){ loading=lazy }
  <figcaption>Steckfeld</figcaption>
</figure>

| Bauteil | Löcher ab Pin 1 |
|---|---|
| J1 · Quelle|B2, B3 |
| R3 · 100R|B5, B8 |
| D1 · LED_rot|B10, B12 |
| Q1 · 2N7000|B14, B15, B16 |
| R1 · 47k|B18, B21 |
| Q2 · BC547B|B23, B24, B25 |
| R2 · 150R|B27, B30 |

Stecke pro Zahl genau ein Kabel. Prüfe nach jeder Netzgruppe den Durchgang bei abgeschalteter Quelle.

| Nr. und Netz | Kabel |
|---|---|
| 1 · VCC|E2 nach F8 |
| 2 · VCC|E5 nach G8 |
| 3 · VCC|E18 nach H8 |
| 4 · GND|E3 nach F9 |
| 5 · GND|E25 nach G9 |
| 6 · GND|E30 nach H9 |
| 7 · AN|E8 nach F10 |
| 8 · AN|E12 nach G10 |
| 9 · DR|E10 nach F11 |
| 10 · DR|E16 nach G11 |
| 11 · SENSE|E14 nach F12 |
| 12 · SENSE|E24 nach G12 |
| 13 · SENSE|E27 nach H12 |
| 14 · GATE|E15 nach F13 |
| 15 · GATE|E21 nach G13 |
| 16 · GATE|E23 nach H13 |

## Ausprobieren

1. Stelle die Quelle auf 5 V und die Strombegrenzung auf 15 mA. Schalte ein. Die LED sollte leuchten.
2. Wähle Gleichspannung am Multimeter. Miss mit Schwarz an GND und Rot am oberen Ende von R2 (SENSE). Trage den Wert ein.
3. Schalte aus. Stelle 9 V ein und wiederhole die Messung. Bleibt die Spannung an R2 ungefähr gleich?
4. Rechne beide Werte um. Teile die Millivolt durch 150 Ω und du erhältst Milliampere. Beispiel: 600 mV geteilt durch 150 Ω ergeben 4 mA. Durch die LED fliesst wegen des kleinen Basisstroms von Q2 geringfügig mehr Strom.

**Wenn etwas nicht passt** · Bei dunkler LED zuerst ihre Polung und die beiden unterschiedlichen Transistortypen prüfen. Bei deutlich mehr als 0,8 V an R2 abschalten und die Anschlüsse von Q2 kontrollieren. Ist der Strom nur bei 5 V kleiner, kann Q1 bei diesem Exemplar noch zu wenig Gatespannung erhalten. Ein exakter Strom ist kein Lernziel.

## Vom Steckbrett zum Print

Beginne mit den Widerständen. Löte dann die übrigen Teile nach dem Aufdruck ein. Biege die äusseren Beinchen der Transistoren vorsichtig auf 2,54 mm Abstand. Das quadratische Lötauge der Stiftleisten bezeichnet Pin 1. Prüfe die Lötstellen mit einer Lupe. Wiederhole den Versuch.

<figure markdown="span">
  ![Bestückungsseite](../assets/images/fet/p05-platine.svg){ loading=lazy }
  <figcaption>Bestückungsseite</figcaption>
</figure>

<figure markdown="span">
  ![Rückseite](../assets/images/fet/p05-rueckseite.svg){ loading=lazy }
  <figcaption>Rückseite</figcaption>
</figure>

Zurück zur [FET Werkstatt](fet-werkstatt.md#projekte) und zur [Übersicht der Freiwilligen Vertiefungen](vertiefungen.md).
