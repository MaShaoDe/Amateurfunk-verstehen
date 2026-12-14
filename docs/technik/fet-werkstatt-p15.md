---
title: "P15 · Die unsichtbare Saite (Beta)"
description: "Beta, ungetestet: Lichtsensor und MOSFET erzeugen einen Ton, den die Hand per Schatten formt. Mit Steckplan und Gerber-Dateien zum Bestellen der Leiterplatte."
kennung: FET-W-P15
---

# P15 · Die unsichtbare Saite (Beta)

<small>Kennung FET-W-P15 · Probeaufbau · Elektronik am Funkplatz, Ausgabe 2027</small>

!!! warning "Beta: noch nicht praktisch getestet"
    Probeaufbau, noch nicht praktisch getestet. Nur mit strombegrenzter Gleichspannungsquelle arbeiten. Vor dem Umstecken ausschalten. Beachte die [Hinweise vor dem ersten Versuch](fet-werkstatt.md#vorher).

[Gerber-Dateien und Beschreibung (ZIP, 23 kB)](../assets/downloads/FET-P15-Lichtsaite.zip){ .md-button }

Die Leiterplatte kannst du mit den Gerber-Dateien selbst bestellen. Den fertigen Bausatz mit Leiterplatte und Bauteilen kannst du bei uns online bestellen.


Kannst du einen Ton verändern, ohne die Schaltung anzufassen? Baue zuerst P10 oder lies dort nach, wie sich die beiden MOSFETs abwechseln.

**Vor dem Stecken** · Stelle 5 V Gleichspannung ein. J1.1 ist Plus, J1.2 ist GND (0 V). Stecke die Versorgung zuletzt an. Verwende den onsemi 2N7000 im TO-92-Gehäuse. Pin 1 ist Source, Pin 2 Gate und Pin 3 Drain. Vergleiche die Ansicht im Datenblatt mit deinem Exemplar. Die Nummern auf dem Steckplan bezeichnen die Anschlüsse, nicht die Ansicht des Gehäuses.

**Anschlüsse** · J2 bekommt einen Schliesser, J3 eine passive Piezo-Scheibe ohne eigene Elektronik. An J4 kommt ein bedrahteter Fotowiderstand (LDR) über zwei kurze Leitungen. Seine Polung ist beliebig. Verwende einen Typ mit etwa 10 bis 20 kΩ bei 10 Lux. Halte die Piezo-Scheibe am Rand und lasse sie frei schwingen.

**Was ändert die Hand?** R4 und der Fotowiderstand liegen in Reihe. Sie bestimmen gemeinsam, wie schnell sich das Gate von Q2 über diesen Pfad wieder auflädt. Bei mehr Licht sinkt der Widerstand. Q2 kann früher umschalten. Bei Schatten wird der Ton meist tiefer und kann bei starker Verdunkelung in einzelne Klicks übergehen. Anders als bei P14 verändert das Licht hier die Tonhöhe.

## Material und Anschlüsse

Alle Widerstände sind bedrahtet, ¼ W. 2k2 bedeutet 2,2 kΩ. Gleiche Netznamen gehören zusammen. Die Reihenfolge in der letzten Spalte beginnt mit Pin 1.

| Position | Bauteil | Anschlüsse |
|---|---|---|
| J1 | Quelle | V5, GND |
| J2 | Taste | V5, KEY |
| J3 | Piezo | DA, GND |
| J4 | LDR | V5, LUX |
| Q1 | 2N7000 | GND, GA, DA |
| Q2 | 2N7000 | GND, GB, DB |
| R1 | 2k2 | V5, DA |
| R2 | 2k2 | V5, DB |
| R3 | 68k | KEY, GA |
| R4 | 33k | LUX, GB |
| R5 | 470k | GA, GND |
| C1 | 10n | DA, GB |
| C2 | 10n | DB, GA |

<figure markdown="span">
  ![Schaltbild](../assets/images/fet/p15-schema.svg){ loading=lazy }
  <figcaption>Schaltbild</figcaption>
</figure>

## Steckplan

Du brauchst ein Breadboard mit 63 nummerierten Reihen. Die Löcher A bis E einer Reihe sind miteinander verbunden, ebenso F bis J. Zwischen E und F ist die Mitte getrennt. Die langen Stromschienen bleiben frei. J bezeichnet die Enden der externen Leitungen. Bauteile mit zu kurzen Anschlüssen erhalten isolierte Verlängerungen.

### Schritt 1: Bauteile einsetzen

Stecke die Anschlüsse in aufsteigender Pinfolge in die angegebenen Löcher.

| Bauteil | Steckt in Loch (Pin 1, 2, 3 …) |
|---|---|
| J1 · Quelle | B2, B3 |
| J2 · Taste | B5, B6 |
| J3 · Piezo | B8, B9 |
| J4 · LDR | B11, B12 |
| Q1 · 2N7000 | B14, B15, B16 |
| Q2 · 2N7000 | B18, B19, B20 |
| R1 · 2k2 | B22, B25 |
| R2 · 2k2 | B27, B30 |
| R3 · 68k | B32, B35 |
| R4 · 33k | B37, B40 |
| R5 · 470k | B42, B45 |
| C1 · 10n | B47, B49 |
| C2 · 10n | B51, B53 |

### Schritt 2: Was gehört zusammen

Alle Anschlüsse eines Netzes müssen am Ende elektrisch verbunden sein. Das ist dieselbe Information wie im Schaltschema.

| Netz | Diese Anschlüsse verbinden |
|---|---|
| V5 | J1 Pin 1, J2 Pin 1, J4 Pin 1, R1 Pin 1, R2 Pin 1 |
| GND | J1 Pin 2, J3 Pin 2, Q1 Pin 1, Q2 Pin 1, R5 Pin 2 |
| KEY | J2 Pin 2, R3 Pin 1 |
| DA | J3 Pin 1, Q1 Pin 3, R1 Pin 2, C1 Pin 1 |
| LUX | J4 Pin 2, R4 Pin 1 |
| GA | Q1 Pin 2, R3 Pin 2, R5 Pin 1, C2 Pin 2 |
| GB | Q2 Pin 2, R4 Pin 2, C1 Pin 2 |
| DB | Q2 Pin 3, R2 Pin 2, C2 Pin 1 |

### Schritt 3: Kabel stecken

Stecke diese 20 Kabel. Pins, die schon in derselben Reihe sitzen, brauchen keins. Prüfe nach jedem Netz den Durchgang bei abgeschalteter Quelle.

| Netz | Verbinde | Löcher |
|---|---|---|
| V5 | J1 Pin 1 mit J2 Pin 1 | A2 nach A5 |
| V5 | J2 Pin 1 mit J4 Pin 1 | C5 nach A11 |
| V5 | J4 Pin 1 mit R1 Pin 1 | C11 nach A22 |
| V5 | R1 Pin 1 mit R2 Pin 1 | C22 nach A27 |
| GND | J1 Pin 2 mit J3 Pin 2 | A3 nach A9 |
| GND | J3 Pin 2 mit Q1 Pin 1 | C9 nach A14 |
| GND | Q1 Pin 1 mit Q2 Pin 1 | C14 nach A18 |
| GND | Q2 Pin 1 mit R5 Pin 2 | C18 nach A45 |
| KEY | J2 Pin 2 mit R3 Pin 1 | A6 nach A32 |
| DA | J3 Pin 1 mit Q1 Pin 3 | A8 nach A16 |
| DA | Q1 Pin 3 mit R1 Pin 2 | C16 nach A25 |
| DA | R1 Pin 2 mit C1 Pin 1 | C25 nach A47 |
| LUX | J4 Pin 2 mit R4 Pin 1 | A12 nach A37 |
| GA | Q1 Pin 2 mit R3 Pin 2 | A15 nach A35 |
| GA | R3 Pin 2 mit R5 Pin 1 | C35 nach A42 |
| GA | R5 Pin 1 mit C2 Pin 2 | C42 nach A53 |
| GB | Q2 Pin 2 mit R4 Pin 2 | A19 nach A40 |
| GB | R4 Pin 2 mit C1 Pin 2 | C40 nach A49 |
| DB | Q2 Pin 3 mit R2 Pin 2 | A20 nach A30 |
| DB | R2 Pin 2 mit C2 Pin 1 | C30 nach A51 |

## Ausprobieren

1. Miss den abgetrennten Fotowiderstand im Licht und im Schatten mit dem Ohmmeter. Welcher Wert ist grösser? Schliesse ihn danach an J4 an.
2. Stelle die Strombegrenzung auf 15 mA. Schalte ein und drücke die Taste. Beleuchte den Sensor gleichmässig mit einer Tischlampe.
3. Halte die Taste gedrückt und bewege deine Hand langsam zwischen Lampe und Sensor. Finde zwei Positionen mit gut unterscheidbaren Tönen. Markiere sie und spiele abwechselnd hoch, tief, hoch.
4. Schalte aus. Ersetze den Sensor an J4 durch einen festen 33-kΩ-Widerstand. Zusammen mit R4 ergeben sich 66 kΩ, also fast die 68 kΩ aus P10. Wiederhole den Versuch. Sollte deine Hand jetzt noch etwas bewirken?

**Fehlersuche** · Bleibt der Ton aus, teste zuerst mit dem festen Widerstand und prüfe die Taste sowie C1 zwischen DA und GB und C2 zwischen DB und GA. Ändert sich der Ton kaum, kontrolliere den Unterschied zwischen den beiden gemessenen Widerstandswerten. Bei flackerndem Licht versuche Tageslicht.

## Vom Steckbrett zum Print

Beginne mit den Widerständen. Löte dann die übrigen Teile nach dem Aufdruck ein. Biege die äusseren Beinchen der Transistoren vorsichtig auf 2,54 mm Abstand. Das quadratische Lötauge der Stiftleisten bezeichnet Pin 1. Prüfe die Lötstellen mit einer Lupe. Wiederhole den Versuch.

<figure markdown="span">
  ![Bestückungsseite](../assets/images/fet/p15-platine.svg){ loading=lazy }
  <figcaption>Bestückungsseite</figcaption>
</figure>

<figure markdown="span">
  ![Rückseite](../assets/images/fet/p15-rueckseite.svg){ loading=lazy }
  <figcaption>Rückseite</figcaption>
</figure>

Zurück zur [FET Werkstatt](fet-werkstatt.md#projekte) und zur [Übersicht der Freiwilligen Vertiefungen](vertiefungen.md).
