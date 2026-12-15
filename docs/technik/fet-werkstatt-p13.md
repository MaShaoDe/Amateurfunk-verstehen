---
title: "P13 · Das Gate erinnert sich (Beta)"
description: "Beta, ungetestet: Ein Kondensator am Gate hält die LED nach dem Loslassen der Taste an. Mit Steckplan und Gerber-Dateien zum Bestellen der Leiterplatte."
kennung: FET-W-P13
---

# P13 · Das Gate erinnert sich (Beta)

<small>Kennung FET-W-P13 · Probeaufbau · Elektronik am Funkplatz, Ausgabe 2027</small>

!!! warning "Beta: noch nicht praktisch getestet"
    Probeaufbau, noch nicht praktisch getestet. Nur mit strombegrenzter Gleichspannungsquelle arbeiten. Vor dem Umstecken ausschalten. Beachte die [Hinweise vor dem ersten Versuch](fet-werkstatt.md#vorher).

[Gerber-Dateien und Beschreibung (ZIP, 22 kB)](../assets/downloads/FET-P13-Gate-Speicher.zip){ .md-button }

Die Leiterplatte kannst du mit den Gerber-Dateien selbst bestellen. Den fertigen Bausatz mit Leiterplatte und Bauteilen kannst du bei uns online bestellen.


Drücke kurz auf «Laden» und lass los. Warum bleibt die LED an, obwohl du die Taste schon losgelassen hast?

**Vor dem Stecken** · Stelle 5 V Gleichspannung ein. J1.1 ist Plus, J1.2 ist GND (0 V). Stecke die Versorgung zuletzt an. Verwende den onsemi 2N7000 im TO-92-Gehäuse. Pin 1 ist Source, Pin 2 Gate und Pin 3 Drain. Vergleiche die Ansicht im Datenblatt mit deinem Exemplar. Die Nummern auf dem Steckplan bezeichnen die Anschlüsse, nicht die Ansicht des Gehäuses. Bei der roten LED D1 gehört das kurze Bein an Pin 1 (K, Kathode) und das lange an Pin 2 (A, Anode). Die abgeflachte Gehäuseseite kennzeichnet die Kathode.

**Anschlüsse** · Je einen Schliesser zwischen die beiden Pins von J2 und J3 setzen. J4 bleibt zunächst offen. C1 ist ein ungepolter Keramikkondensator mit 1 µF, R4 mit Aufdruck 4M7 hat 4,7 MΩ.

**Was speichert die Ladung?** Der Taster an J2 lädt C1 über R2. Weil das Gate kaum Strom benötigt, bleibt seine Spannung nach dem Loslassen zunächst hoch. Q1 leitet und die LED erhält weiterhin Strom aus der Versorgung. Die Ladung von C1 steuert nur das Gate. R4 entlädt C1 langsam. Über J3 und R3 kannst du ihn sofort entladen.

## Material und Anschlüsse

Alle Widerstände sind bedrahtet, ¼ W. 2k2 bedeutet 2,2 kΩ. Gleiche Netznamen gehören zusammen. Die Reihenfolge in der letzten Spalte beginnt mit Pin 1.

| Position | Bauteil | Anschlüsse |
|---|---|---|
| J1 | Quelle | V5, GND |
| J2 | Laden | V5, SET |
| J3 | Reset | CLR, GND |
| J4 | Schnell | FAST, GND |
| Q1 | 2N7000 | GND, MEM, DR |
| R1 | 1k | V5, AN |
| D1 | LED_rot | DR, AN |
| R2 | 10k | SET, MEM |
| R3 | 1k | MEM, CLR |
| C1 | 1u | MEM, GND |
| R4 | 4M7 | MEM, GND |
| R5 | 470k | MEM, FAST |

<figure markdown="span">
  ![Schaltbild](../assets/images/fet/p13-schema.svg){ loading=lazy }
  <figcaption>Schaltbild</figcaption>
</figure>

## Steckplan

<figure markdown="span">
  ![Breadboard von oben mit allen Bauteilen und Kabeln von P13 Gate-Speicher](../assets/images/fet/p13-steckplan.svg){ loading=lazy }
  <figcaption>Steckplan P13 Gate-Speicher: so sieht dein Breadboard am Ende aus</figcaption>
</figure>

Hellblaue Balken zeigen, welche Löcher miteinander verbunden sind: oben A bis E einer Spalte, unten F bis J. Die Mitte trennt oben und unten. Rote und schwarze Kabel führen zu den Stromschienen. Stecke zuerst die Bauteile, dann die Kabel und schliesse das Netzteil zuletzt an. Mehr dazu: [So liest du den Steckplan](fet-werkstatt.md#steckplan-lesen).

??? note steckplan "Lochtabelle: welches Bauteil in welches Loch"

    | Bauteil | Anschlüsse und Löcher |
    |---|---|
    | Q1 · 2N7000 | Pin 1 (S): I2, Pin 2 (G): I3, Pin 3 (D): I4 |
    | R1 · 1k | Pin 1: B1, Pin 2: B4 |
    | D1 · LED rot | Pin 1 (Kathode, kurzes Bein): F4, Pin 2 (Anode, langes Bein): E4 |
    | R2 · 10k | Pin 1: E3, Pin 2: F3 |
    | R3 · 1k | Pin 1: F5, Pin 2: E5 |
    | C1 · 1u | Pin 1: H5, Pin 2: H2 |
    | R4 · 4M7 | Pin 1: G5, Pin 2: G2 |
    | R5 · 470k | Pin 1: I5, Pin 2: I8 |

??? note steckplan "Kabelliste"

    | Kabel | Von Loch | Nach | Bemerkung |
    |---|---|---|---|
    | schwarz | J2 | Schiene − (schwarz) |  |
    | violett | J3 | J5 | Netz MEM |
    | rot | A1 | Schiene + (rot) |  |
    | braun | A3 | Schiene + (rot) | J2 Taster dazwischen |
    | braun | A5 | Schiene − (schwarz) | J3 Taster dazwischen |
    | grün, gestrichelt | J8 | Schiene − (schwarz) | J4 zuerst weglassen |

    Verbinde zusätzlich die obere mit der unteren Schiene: rotes Kabel zwischen den beiden roten Schienen, schwarzes Kabel zwischen den beiden schwarzen Schienen (rechts im Bild). Bei Breadboards mit durchgehenden Schienen entfällt das.

## Ausprobieren

1. Begrenze den Strom auf 20 mA. Schalte ein. Drücke zuerst «Reset» an J3. Die LED sollte dunkel sein.
2. Drücke «Laden» eine Sekunde lang. Starte beim Loslassen eine Stoppuhr. Stoppe, wenn die LED für dich dunkel ist. Wiederhole dreimal.
3. Lade erneut. Drücke kurz «Reset», solange die LED noch leuchtet. Was ändert sich?
4. Schalte aus. Verbinde die beiden Pins von J4 mit einer Steckbrücke, auf dem Breadboard mit einem Kabel. Wiederhole den Zeitversuch. R5 liegt jetzt parallel zu R4. Die Ladung fliesst schneller ab.

**Optional nachrechnen** · R4 mal C1 ergibt 4,7 Sekunden. Mit R5 sind es rund 0,43 Sekunden. Das ist jeweils die Zeit, bis die Spannung auf rund 37 Prozent gefallen ist. Die sichtbare Leuchtdauer hängt auch vom Transistor ab.

**Fehlersuche** · Bleibt die LED aus, prüfe zuerst die Polung und die Tasterkontakte. Erlischt sie zu schnell, prüfe J4 und den Wert von C1. Ein Messgerät oder ein Finger am Gate kann die Entladung beschleunigen. Vergleiche die Zeiten zuerst ohne Messgerät.

## Vom Steckbrett zum Print

Beginne mit den Widerständen. Löte dann die übrigen Teile nach dem Aufdruck ein. Biege die äusseren Beinchen der Transistoren vorsichtig auf 2,54 mm Abstand. Das quadratische Lötauge der Stiftleisten bezeichnet Pin 1. Prüfe die Lötstellen mit einer Lupe. Wiederhole den Versuch.

<figure markdown="span">
  ![Bestückungsseite](../assets/images/fet/p13-platine.svg){ loading=lazy }
  <figcaption>Bestückungsseite</figcaption>
</figure>

<figure markdown="span">
  ![Rückseite](../assets/images/fet/p13-rueckseite.svg){ loading=lazy }
  <figcaption>Rückseite</figcaption>
</figure>

Zurück zur [FET Werkstatt](fet-werkstatt.md#projekte) und zur [Übersicht der Freiwilligen Vertiefungen](vertiefungen.md).
