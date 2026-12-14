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

Du brauchst ein Breadboard mit 63 nummerierten Reihen. Die Löcher A bis E einer Reihe sind miteinander verbunden, ebenso F bis J. Zwischen E und F ist die Mitte getrennt. Die langen Stromschienen bleiben frei. J bezeichnet die Enden der externen Leitungen. Bauteile mit zu kurzen Anschlüssen erhalten isolierte Verlängerungen.

### Schritt 1: Bauteile einsetzen

Stecke die Anschlüsse in aufsteigender Pinfolge in die angegebenen Löcher.

| Bauteil | Steckt in Loch (Pin 1, 2, 3 …) |
|---|---|
| J1 · Quelle | B2, B3 |
| R3 · 100R | B5, B8 |
| D1 · LED_rot | B10, B12 |
| Q1 · 2N7000 | B14, B15, B16 |
| R1 · 47k | B18, B21 |
| Q2 · BC547B | B23, B24, B25 |
| R2 · 150R | B27, B30 |

### Schritt 2: Was gehört zusammen

Alle Anschlüsse eines Netzes müssen am Ende elektrisch verbunden sein. Das ist dieselbe Information wie im Schaltschema.

| Netz | Diese Anschlüsse verbinden |
|---|---|
| VCC | J1 Pin 1, R3 Pin 1, R1 Pin 1 |
| GND | J1 Pin 2, Q2 Pin 3, R2 Pin 2 |
| AN | R3 Pin 2, D1 Pin 2 |
| DR | D1 Pin 1, Q1 Pin 3 |
| SENSE | Q1 Pin 1, Q2 Pin 2, R2 Pin 1 |
| GATE | Q1 Pin 2, R1 Pin 2, Q2 Pin 1 |

### Schritt 3: Kabel stecken

Stecke diese 10 Kabel. Pins, die schon in derselben Reihe sitzen, brauchen keins. Prüfe nach jedem Netz den Durchgang bei abgeschalteter Quelle.

| Netz | Verbinde | Löcher |
|---|---|---|
| VCC | J1 Pin 1 mit R3 Pin 1 | A2 nach A5 |
| VCC | R3 Pin 1 mit R1 Pin 1 | C5 nach A18 |
| GND | J1 Pin 2 mit Q2 Pin 3 | A3 nach A25 |
| GND | Q2 Pin 3 mit R2 Pin 2 | C25 nach A30 |
| AN | R3 Pin 2 mit D1 Pin 2 | A8 nach A12 |
| DR | D1 Pin 1 mit Q1 Pin 3 | A10 nach A16 |
| SENSE | Q1 Pin 1 mit Q2 Pin 2 | A14 nach A24 |
| SENSE | Q2 Pin 2 mit R2 Pin 1 | C24 nach A27 |
| GATE | Q1 Pin 2 mit R1 Pin 2 | A15 nach A21 |
| GATE | R1 Pin 2 mit Q2 Pin 1 | C21 nach A23 |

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
