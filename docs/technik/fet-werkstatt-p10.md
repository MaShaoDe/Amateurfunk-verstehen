---
title: "P10 · Morsen mit zwei MOSFETs (Beta)"
description: "Beta, ungetestet: Morseton mit zwei MOSFETs, Tonhöhe über zwei Kondensatoren. Mit Steckplan und Gerber-Dateien zum Bestellen der Leiterplatte."
kennung: FET-W-P10
---

# P10 · Morsen mit zwei MOSFETs (Beta)

<small>Kennung FET-W-P10 · Probeaufbau · Elektronik am Funkplatz, Ausgabe 2027</small>

!!! warning "Beta: noch nicht praktisch getestet"
    Probeaufbau, noch nicht praktisch getestet. Nur mit strombegrenzter Gleichspannungsquelle arbeiten. Vor dem Umstecken ausschalten. Beachte die [Hinweise vor dem ersten Versuch](fet-werkstatt.md#vorher).

[Gerber-Dateien und Beschreibung (ZIP, 22 kB)](../assets/downloads/FET-P10-Morsen-2-MOSFET.zip){ .md-button }

Die Leiterplatte kannst du mit den Gerber-Dateien selbst bestellen. Den fertigen Bausatz mit Leiterplatte und Bauteilen kannst du bei uns online bestellen.


Aus zwei elektronischen Schaltern wird ein Tongenerator. Schliesse einen Taster an und gib ein kurzes E und ein langes T. Du brauchst weder Funkgerät noch Computer.

**Vor dem Stecken** · Beide 2N7000 haben Source an Pin 1, Gate an Pin 2 und Drain an Pin 3. Prüfe die Gehäuseansicht. J1.1 ist +5 V und J1.2 ist Masse. Schliesse einen potentialfreien Schliesser oder eine Morsetaste zwischen J2.1 und J2.2 an. Verbinde J3.1 und J3.2 mit einer passiven Piezo-Scheibe mit zwei Drähten. Ein aktiver Summer hat einen eigenen Tongeber und verfälscht den Versuch. Verwende keinen niederohmigen Lautsprecher.

**Warum entsteht ein Ton?** · Ohne Tastendruck hält R5 das Gate von Q1 nahe 0 V. Q2 leitet. Drückst du die Taste, lädt sich das Gate von Q1 über R3 auf. Sobald Q1 leitet, fällt die Spannung an seinem Drain. C1 gibt diesen Sprung an das Gate von Q2 weiter. Q2 sperrt kurz. Über R4 steigt seine Gatespannung wieder. Beim Einschalten von Q2 gibt C2 den nächsten Spannungssprung an Q1 weiter. Dieses Hin und Her bringt die Piezo-Scheibe zum Schwingen.

## Material und Anschlüsse

Alle Widerstände sind bedrahtet, ¼ W. 2k2 bedeutet 2,2 kΩ. Gleiche Netznamen gehören zusammen. Die Reihenfolge in der letzten Spalte beginnt mit Pin 1.

| Position | Bauteil | Anschlüsse |
|---|---|---|
| J1 | Quelle | V5, GND |
| J2 | Taste | V5, KEY |
| J3 | Piezo | DA, GND |
| Q1 | 2N7000 | GND, GA, DA |
| Q2 | 2N7000 | GND, GB, DB |
| R1 | 2k2 | V5, DA |
| R2 | 2k2 | V5, DB |
| R3 | 68k | KEY, GA |
| R4 | 68k | V5, GB |
| R5 | 470k | GA, GND |
| C1 | 10n | DA, GB |
| C2 | 10n | DB, GA |

<figure markdown="span">
  ![Schaltbild](../assets/images/fet/p10-schema.svg){ loading=lazy }
  <figcaption>Schaltbild</figcaption>
</figure>

## Steckplan

<figure markdown="span">
  ![Breadboard von oben mit allen Bauteilen und Kabeln von P10 Morsen mit zwei MOSFETs](../assets/images/fet/p10-steckplan.svg){ loading=lazy }
  <figcaption>Steckplan P10 Morsen mit zwei MOSFETs: so sieht dein Breadboard am Ende aus</figcaption>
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
    | R4 · 68k | Pin 1: I9, Pin 2: I6 |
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
    | rot | J9 | Schiene + (rot) |  |
    | braun | A2 | Schiene + (rot) | J2 Taster dazwischen |

    Verbinde zusätzlich die obere mit der unteren Schiene: rotes Kabel zwischen den beiden roten Schienen, schwarzes Kabel zwischen den beiden schwarzen Schienen (rechts im Bild). Bei Breadboards mit durchgehenden Schienen entfällt das.

## Ausprobieren

1. Stelle 5 V und 15 mA Strombegrenzung ein. Ohne Tastendruck sollte es ruhig sein. Drücke die Taste eine Sekunde. Lass den Rand der Piezo-Scheibe frei schwingen.
2. Taste E (ein Punkt), T (ein Strich) und A (Punkt, Strich). Ein Strich dauert drei Punkte. Die Pause innerhalb eines Buchstabens dauert einen Punkt, zwischen Buchstaben drei Punkte.
3. Schalte aus. Tausche auf dem Breadboard beide 10-nF-Kondensatoren gegen 22 nF. Was erwartest du? Schalte ein und höre hin. Die längere Ladezeit sollte einen tieferen Ton ergeben. Wähle vor dem Löten das bevorzugte Paar.
4. Prüfe zehn kurze Tastendrücke. Notiere, wie oft der Ton sofort einsetzt. Die Tonhöhe hängt vom Transistor und der angeschlossenen Piezo-Scheibe ab.

**Falls es still bleibt** · Prüfe bei ausgeschalteter Speisung die Taste mit dem Durchgangsprüfer. Kontrolliere dann die Kreuzverbindungen. C1 verbindet DA mit GB, C2 verbindet DB mit GA. Prüfe, ob die Scheibe mechanisch frei ist. Der Ausgang bleibt vom Funkgerät getrennt.

## Vom Steckbrett zum Print

Beginne mit den Widerständen. Löte dann die übrigen Teile nach dem Aufdruck ein. Biege die äusseren Beinchen der Transistoren vorsichtig auf 2,54 mm Abstand. Das quadratische Lötauge der Stiftleisten bezeichnet Pin 1. Prüfe die Lötstellen mit einer Lupe. Wiederhole den Versuch.

<figure markdown="span">
  ![Bestückungsseite](../assets/images/fet/p10-platine.svg){ loading=lazy }
  <figcaption>Bestückungsseite</figcaption>
</figure>

<figure markdown="span">
  ![Rückseite](../assets/images/fet/p10-rueckseite.svg){ loading=lazy }
  <figcaption>Rückseite</figcaption>
</figure>

Zurück zur [FET Werkstatt](fet-werkstatt.md#projekte) und zur [Übersicht der Freiwilligen Vertiefungen](vertiefungen.md).
