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

Verwende ein Breadboard mit 63 nummerierten Reihen. A bis E einer Nummer sind intern verbunden, F bis J bilden eine zweite Gruppe. Prüfe die Trennung in der Mitte. Die langen Stromschienen bleiben frei. Setze die Anschlüsse in aufsteigender Pinfolge ein. J bezeichnet die Enden der externen Leitungen. Die angegebenen Löcher gelten nur für das Steckbrett. Bauteile mit zu kurzen Anschlüssen erhalten isolierte Verlängerungen.

<figure markdown="span">
  ![Steckfeld](../assets/images/fet/p15-steckplan.svg){ loading=lazy }
  <figcaption>Steckfeld</figcaption>
</figure>

| Bauteil | Löcher ab Pin 1 |
|---|---|
| J1 · Quelle|B2, B3 |
| J2 · Taste|B5, B6 |
| J3 · Piezo|B8, B9 |
| J4 · LDR|B11, B12 |
| Q1 · 2N7000|B14, B15, B16 |
| Q2 · 2N7000|B18, B19, B20 |
| R1 · 2k2|B22, B25 |
| R2 · 2k2|B27, B30 |
| R3 · 68k|B32, B35 |
| R4 · 33k|B37, B40 |
| R5 · 470k|B42, B45 |
| C1 · 10n|B47, B49 |
| C2 · 10n|B51, B53 |

Stecke pro Zahl genau ein Kabel. Prüfe nach jeder Netzgruppe den Durchgang bei abgeschalteter Quelle.

| Nr. und Netz | Kabel |
|---|---|
| 1 · V5|E2 nach F8 |
| 2 · V5|E5 nach G8 |
| 3 · V5|E11 nach H8 |
| 4 · V5|E22 nach I8 |
| 5 · V5|E27 nach J8 |
| 6 · GND|E3 nach F9 |
| 7 · GND|E9 nach G9 |
| 8 · GND|E14 nach H9 |
| 9 · GND|E18 nach I9 |
| 10 · GND|E45 nach J9 |
| 11 · KEY|E6 nach F10 |
| 12 · KEY|E32 nach G10 |
| 13 · DA|E8 nach F11 |
| 14 · DA|E16 nach G11 |
| 15 · DA|E25 nach H11 |
| 16 · DA|E47 nach I11 |
| 17 · LUX|E12 nach F12 |
| 18 · LUX|E37 nach G12 |
| 19 · GA|E15 nach F13 |
| 20 · GA|E35 nach G13 |
| 21 · GA|E42 nach H13 |
| 22 · GA|E53 nach I13 |
| 23 · GB|E19 nach F14 |
| 24 · GB|E40 nach G14 |
| 25 · GB|E49 nach H14 |
| 26 · DB|E20 nach F15 |
| 27 · DB|E30 nach G15 |
| 28 · DB|E51 nach H15 |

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
