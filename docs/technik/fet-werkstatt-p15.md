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

<figure markdown="span">
  ![Breadboard von oben mit allen Bauteilen und Kabeln von P15 Die unsichtbare Saite](../assets/images/fet/p15-steckplan.svg){ loading=lazy }
  <figcaption>Steckplan P15 Die unsichtbare Saite: so sieht dein Breadboard am Ende aus</figcaption>
</figure>

Hellblaue Balken zeigen, welche Löcher miteinander verbunden sind: oben A bis E einer Spalte, unten F bis J. Die Mitte trennt oben und unten. Rote und schwarze Kabel führen zu den Stromschienen. Stecke zuerst die Bauteile, dann die Kabel und schliesse das Netzteil zuletzt an. Mehr dazu: [So liest du den Steckplan](fet-werkstatt.md#steckplan-lesen).

??? note steckplan "Lochtabelle: welches Bauteil in welches Loch"

    | Bauteil | Anschlüsse und Löcher |
    |---|---|
    | Q1 · 2N7000 | Pin 1 (S): D4, Pin 2 (G): D5, Pin 3 (D): D6 |
    | Q2 · 2N7000 | Pin 1 (S): G7, Pin 2 (G): G6, Pin 3 (D): G5 |
    | R1 · 2k2 | Pin 1: B9, Pin 2: B6 |
    | R2 · 2k2 | Pin 1: I2, Pin 2: I5 |
    | R3 · 68k | Pin 1: B2, Pin 2: B5 |
    | R4 · 33k | Pin 1: I9, Pin 2: I6 |
    | R5 · 470k | Pin 1: C5, Pin 2: C8 |
    | C1 · 10n | Pin 1: E6, Pin 2: F6 |
    | C2 · 10n | Pin 1: F5, Pin 2: E5 |

??? note steckplan "Kabelliste"

    | Kabel | Von Loch | Nach | Bemerkung |
    |---|---|---|---|
    | schwarz | A4 | Schiene − (schwarz) |  |
    | schwarz | J7 | Schiene − (schwarz) |  |
    | schwarz | A8 | Schiene − (schwarz) |  |
    | braun | A6 | Schiene − (schwarz) | J3 Piezo-Scheibe dazwischen |
    | rot | J2 | Schiene + (rot) |  |
    | rot | A9 | Schiene + (rot) |  |
    | braun | A2 | Schiene + (rot) | J2 Taster dazwischen |
    | braun | J9 | Schiene + (rot) | J4 Fotowiderstand LDR dazwischen |

    Verbinde zusätzlich die obere mit der unteren Schiene: rotes Kabel zwischen den beiden roten Schienen, schwarzes Kabel zwischen den beiden schwarzen Schienen (rechts im Bild). Bei Breadboards mit durchgehenden Schienen entfällt das.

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
