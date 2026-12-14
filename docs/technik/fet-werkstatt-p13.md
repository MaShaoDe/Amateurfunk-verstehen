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

Verwende ein Breadboard mit 63 nummerierten Reihen. A bis E einer Nummer sind intern verbunden, F bis J bilden eine zweite Gruppe. Prüfe die Trennung in der Mitte. Die langen Stromschienen bleiben frei. Setze die Anschlüsse in aufsteigender Pinfolge ein. J bezeichnet die Enden der externen Leitungen. Die angegebenen Löcher gelten nur für das Steckbrett. Bauteile mit zu kurzen Anschlüssen erhalten isolierte Verlängerungen.

<figure markdown="span">
  ![Steckfeld](../assets/images/fet/p13-steckplan.svg){ loading=lazy }
  <figcaption>Steckfeld</figcaption>
</figure>

| Bauteil | Löcher ab Pin 1 |
|---|---|
| J1 · Quelle|B2, B3 |
| J2 · Laden|B5, B6 |
| J3 · Reset|B8, B9 |
| J4 · Schnell|B11, B12 |
| Q1 · 2N7000|B14, B15, B16 |
| R1 · 1k|B18, B21 |
| D1 · LED_rot|B23, B25 |
| R2 · 10k|B27, B30 |
| R3 · 1k|B32, B35 |
| C1 · 1u|B37, B39 |
| R4 · 4M7|B41, B44 |
| R5 · 470k|B46, B49 |

Stecke pro Zahl genau ein Kabel. Prüfe nach jeder Netzgruppe den Durchgang bei abgeschalteter Quelle.

| Nr. und Netz | Kabel |
|---|---|
| 1 · V5|E2 nach F8 |
| 2 · V5|E5 nach G8 |
| 3 · V5|E18 nach H8 |
| 4 · GND|E3 nach F9 |
| 5 · GND|E9 nach G9 |
| 6 · GND|E12 nach H9 |
| 7 · GND|E14 nach I9 |
| 8 · GND|J9 nach F10 |
| 9 · GND|E39 nach G10 |
| 10 · GND|E44 nach H10 |
| 11 · SET|E6 nach F11 |
| 12 · SET|E27 nach G11 |
| 13 · CLR|E8 nach F12 |
| 14 · CLR|E35 nach G12 |
| 15 · FAST|E11 nach F13 |
| 16 · FAST|E49 nach G13 |
| 17 · MEM|E15 nach F14 |
| 18 · MEM|E30 nach G14 |
| 19 · MEM|E32 nach H14 |
| 20 · MEM|E37 nach I14 |
| 21 · MEM|J14 nach F15 |
| 22 · MEM|E41 nach G15 |
| 23 · MEM|E46 nach H15 |
| 24 · DR|E16 nach F16 |
| 25 · DR|E23 nach G16 |
| 26 · AN|E21 nach F17 |
| 27 · AN|E25 nach G17 |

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
