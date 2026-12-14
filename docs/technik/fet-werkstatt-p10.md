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

Du brauchst ein Breadboard mit 63 nummerierten Reihen. Die Löcher A bis E einer Reihe sind miteinander verbunden, ebenso F bis J. Zwischen E und F ist die Mitte getrennt. Die langen Stromschienen bleiben frei. J bezeichnet die Enden der externen Leitungen. Bauteile mit zu kurzen Anschlüssen erhalten isolierte Verlängerungen.

### Schritt 1: Bauteile einsetzen

Stecke die Anschlüsse in aufsteigender Pinfolge in die angegebenen Löcher.

| Bauteil | Steckt in Loch (Pin 1, 2, 3 …) |
|---|---|
| J1 · Quelle | B2, B3 |
| J2 · Taste | B5, B6 |
| J3 · Piezo | B8, B9 |
| Q1 · 2N7000 | B11, B12, B13 |
| Q2 · 2N7000 | B15, B16, B17 |
| R1 · 2k2 | B19, B22 |
| R2 · 2k2 | B24, B27 |
| R3 · 68k | B29, B32 |
| R4 · 68k | B34, B37 |
| R5 · 470k | B39, B42 |
| C1 · 10n | B44, B46 |
| C2 · 10n | B48, B50 |

### Schritt 2: Was gehört zusammen

Alle Anschlüsse eines Netzes müssen am Ende elektrisch verbunden sein. Das ist dieselbe Information wie im Schaltschema.

| Netz | Diese Anschlüsse verbinden |
|---|---|
| V5 | J1 Pin 1, J2 Pin 1, R1 Pin 1, R2 Pin 1, R4 Pin 1 |
| GND | J1 Pin 2, J3 Pin 2, Q1 Pin 1, Q2 Pin 1, R5 Pin 2 |
| KEY | J2 Pin 2, R3 Pin 1 |
| DA | J3 Pin 1, Q1 Pin 3, R1 Pin 2, C1 Pin 1 |
| GA | Q1 Pin 2, R3 Pin 2, R5 Pin 1, C2 Pin 2 |
| GB | Q2 Pin 2, R4 Pin 2, C1 Pin 2 |
| DB | Q2 Pin 3, R2 Pin 2, C2 Pin 1 |

### Schritt 3: Kabel stecken

Stecke diese 19 Kabel. Pins, die schon in derselben Reihe sitzen, brauchen keins. Prüfe nach jedem Netz den Durchgang bei abgeschalteter Quelle.

| Netz | Verbinde | Löcher |
|---|---|---|
| V5 | J1 Pin 1 mit J2 Pin 1 | A2 nach A5 |
| V5 | J2 Pin 1 mit R1 Pin 1 | C5 nach A19 |
| V5 | R1 Pin 1 mit R2 Pin 1 | C19 nach A24 |
| V5 | R2 Pin 1 mit R4 Pin 1 | C24 nach A34 |
| GND | J1 Pin 2 mit J3 Pin 2 | A3 nach A9 |
| GND | J3 Pin 2 mit Q1 Pin 1 | C9 nach A11 |
| GND | Q1 Pin 1 mit Q2 Pin 1 | C11 nach A15 |
| GND | Q2 Pin 1 mit R5 Pin 2 | C15 nach A42 |
| KEY | J2 Pin 2 mit R3 Pin 1 | A6 nach A29 |
| DA | J3 Pin 1 mit Q1 Pin 3 | A8 nach A13 |
| DA | Q1 Pin 3 mit R1 Pin 2 | C13 nach A22 |
| DA | R1 Pin 2 mit C1 Pin 1 | C22 nach A44 |
| GA | Q1 Pin 2 mit R3 Pin 2 | A12 nach A32 |
| GA | R3 Pin 2 mit R5 Pin 1 | C32 nach A39 |
| GA | R5 Pin 1 mit C2 Pin 2 | C39 nach A50 |
| GB | Q2 Pin 2 mit R4 Pin 2 | A16 nach A37 |
| GB | R4 Pin 2 mit C1 Pin 2 | C37 nach A46 |
| DB | Q2 Pin 3 mit R2 Pin 2 | A17 nach A27 |
| DB | R2 Pin 2 mit C2 Pin 1 | C27 nach A48 |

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
