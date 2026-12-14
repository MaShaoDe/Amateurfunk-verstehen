---
title: "P14 · Morsen mit Licht (Beta)"
description: "Beta, ungetestet: Morsezeichen mit Taschenlampe, MOSFET schaltet Licht- und Tonanzeige. Mit Steckplan und Gerber-Dateien zum Bestellen der Leiterplatte."
kennung: FET-W-P14
---

# P14 · Morsen mit Licht (Beta)

<small>Kennung FET-W-P14 · Probeaufbau · Elektronik am Funkplatz, Ausgabe 2027</small>

!!! warning "Beta: noch nicht praktisch getestet"
    Probeaufbau, noch nicht praktisch getestet. Nur mit strombegrenzter Gleichspannungsquelle arbeiten. Vor dem Umstecken ausschalten. Beachte die [Hinweise vor dem ersten Versuch](fet-werkstatt.md#vorher).

[Gerber-Dateien und Beschreibung (ZIP, 19 kB)](../assets/downloads/FET-P14-Morsen-Licht.zip){ .md-button }

Die Leiterplatte kannst du mit den Gerber-Dateien selbst bestellen. Den fertigen Bausatz mit Leiterplatte und Bauteilen kannst du bei uns online bestellen.


Schicke einen Buchstaben mit der Taschenlampe über den Tisch. Auf der anderen Seite soll die LED blinken und der Summer die Zeichen hörbar machen.

**Vor dem Stecken** · Stelle 5 V Gleichspannung ein. J1.1 ist Plus, J1.2 ist GND (0 V). Stecke die Versorgung zuletzt an. Verwende den onsemi 2N7000 im TO-92-Gehäuse. Pin 1 ist Source, Pin 2 Gate und Pin 3 Drain. Vergleiche die Ansicht im Datenblatt mit deinem Exemplar. Die Nummern auf dem Steckplan bezeichnen die Anschlüsse, nicht die Ansicht des Gehäuses. Bei der roten LED D1 gehört das kurze Bein an Pin 1 (K, Kathode) und das lange an Pin 2 (A, Anode). Die abgeflachte Gehäuseseite kennzeichnet die Kathode.

**Anschlüsse** · Der externe Fototransistor Vishay TEPT4400 sitzt an J2. Verbinde den Kollektor mit J2.1 (C, +5 V), den Emitter mit J2.2 (E, SIG). Prüfe C und E an der Gehäusezeichnung im Vishay-Datenblatt 81341. Kennzeichne die Leitungen vor dem Kürzen. Der aktive 5-V-Piezosummer mit eigener Tonerzeugung und höchstens 10 mA kommt mit Plus an J3.1 und Minus an J3.2. Verwende hier keine passive Piezo-Scheibe.

**Was macht der MOSFET?** Licht lässt Strom durch den Fototransistor fliessen. Dadurch steigt die Spannung an R1. Über R2 erreicht sie das Gate. Q1 schaltet dann den Strom für LED und Summer. Die Taschenlampe überträgt das Zeichen. Die Energie für den Ton liefert die 5-V-Quelle.

## Material und Anschlüsse

Alle Widerstände sind bedrahtet, ¼ W. 2k2 bedeutet 2,2 kΩ. Gleiche Netznamen gehören zusammen. Die Reihenfolge in der letzten Spalte beginnt mit Pin 1.

| Position | Bauteil | Anschlüsse |
|---|---|---|
| J1 | Quelle | V5, GND |
| J2 | Foto | V5, SIG |
| J3 | Summer | V5, NEG |
| Q1 | 2N7000 | GND, GA, NEG |
| R1 | 10k | SIG, GND |
| R2 | 1k | SIG, GA |
| R3 | 1k | V5, AN |
| D1 | LED_rot | NEG, AN |

<figure markdown="span">
  ![Schaltbild](../assets/images/fet/p14-schema.svg){ loading=lazy }
  <figcaption>Schaltbild</figcaption>
</figure>

## Steckplan

Du brauchst ein Breadboard mit 63 nummerierten Reihen. Die Löcher A bis E einer Reihe sind miteinander verbunden, ebenso F bis J. Zwischen E und F ist die Mitte getrennt. Die langen Stromschienen bleiben frei. J bezeichnet die Enden der externen Leitungen. Bauteile mit zu kurzen Anschlüssen erhalten isolierte Verlängerungen.

### Schritt 1: Bauteile einsetzen

Stecke die Anschlüsse in aufsteigender Pinfolge in die angegebenen Löcher.

| Bauteil | Steckt in Loch (Pin 1, 2, 3 …) |
|---|---|
| J1 · Quelle | B2, B3 |
| J2 · Foto | B5, B6 |
| J3 · Summer | B8, B9 |
| Q1 · 2N7000 | B11, B12, B13 |
| R1 · 10k | B15, B18 |
| R2 · 1k | B20, B23 |
| R3 · 1k | B25, B28 |
| D1 · LED_rot | B30, B32 |

### Schritt 2: Was gehört zusammen

Alle Anschlüsse eines Netzes müssen am Ende elektrisch verbunden sein. Das ist dieselbe Information wie im Schaltschema.

| Netz | Diese Anschlüsse verbinden |
|---|---|
| V5 | J1 Pin 1, J2 Pin 1, J3 Pin 1, R3 Pin 1 |
| GND | J1 Pin 2, Q1 Pin 1, R1 Pin 2 |
| SIG | J2 Pin 2, R1 Pin 1, R2 Pin 1 |
| NEG | J3 Pin 2, Q1 Pin 3, D1 Pin 1 |
| GA | Q1 Pin 2, R2 Pin 2 |
| AN | R3 Pin 2, D1 Pin 2 |

### Schritt 3: Kabel stecken

Stecke diese 11 Kabel. Pins, die schon in derselben Reihe sitzen, brauchen keins. Prüfe nach jedem Netz den Durchgang bei abgeschalteter Quelle.

| Netz | Verbinde | Löcher |
|---|---|---|
| V5 | J1 Pin 1 mit J2 Pin 1 | A2 nach A5 |
| V5 | J2 Pin 1 mit J3 Pin 1 | C5 nach A8 |
| V5 | J3 Pin 1 mit R3 Pin 1 | C8 nach A25 |
| GND | J1 Pin 2 mit Q1 Pin 1 | A3 nach A11 |
| GND | Q1 Pin 1 mit R1 Pin 2 | C11 nach A18 |
| SIG | J2 Pin 2 mit R1 Pin 1 | A6 nach A15 |
| SIG | R1 Pin 1 mit R2 Pin 1 | C15 nach A20 |
| NEG | J3 Pin 2 mit Q1 Pin 3 | A9 nach A13 |
| NEG | Q1 Pin 3 mit D1 Pin 1 | C13 nach A30 |
| GA | Q1 Pin 2 mit R2 Pin 2 | A12 nach A23 |
| AN | R3 Pin 2 mit D1 Pin 2 | A28 nach A32 |

## Ausprobieren

1. Begrenze den Strom auf 25 mA. Lasse J3 beim ersten Test frei. Stecke eine etwa 3 cm lange dunkle Papierhülse um den Sensor. Richte sie von D1 weg.
2. Schalte ein. Decke die Öffnung ab. D1 sollte dunkel sein. Leuchte dann aus etwa 20 cm Entfernung direkt in die Hülse. D1 sollte aufleuchten.
3. Schalte aus und schliesse den Summer an. Schalte wieder ein. Halte eine Karte vor die eingeschaltete Taschenlampe. Gib den Lichtweg für einen kurzen und einen dreimal so langen Impuls frei. Das ist der Buchstabe A.
4. Lass dein Gegenüber E (kurz), T (lang), A (kurz, lang) oder N (lang, kurz) senden. Notiere zuerst, was du gehört hast. Vergleicht dann eure Zeichen.

**Fehlersuche** · Bei Dauerton zuerst den Sensor vollständig abdecken. Verstummt der Ton, schirme das Umgebungslicht besser ab. Bleibt die LED nach einem Lichtblitz an, kann sie selbst den Sensor beleuchten. Prüfe ohne Hülse und mit Hülse. Bei fehlender Reaktion die Anschlüsse C und E prüfen und die Lichtquelle näher bringen. Miss J2.2 gegen GND. Bei mehr Licht sollte die Spannung steigen.

## Vom Steckbrett zum Print

Beginne mit den Widerständen. Löte dann die übrigen Teile nach dem Aufdruck ein. Biege die äusseren Beinchen der Transistoren vorsichtig auf 2,54 mm Abstand. Das quadratische Lötauge der Stiftleisten bezeichnet Pin 1. Prüfe die Lötstellen mit einer Lupe. Wiederhole den Versuch.

<figure markdown="span">
  ![Bestückungsseite](../assets/images/fet/p14-platine.svg){ loading=lazy }
  <figcaption>Bestückungsseite</figcaption>
</figure>

<figure markdown="span">
  ![Rückseite](../assets/images/fet/p14-rueckseite.svg){ loading=lazy }
  <figcaption>Rückseite</figcaption>
</figure>

Zurück zur [FET Werkstatt](fet-werkstatt.md#projekte) und zur [Übersicht der Freiwilligen Vertiefungen](vertiefungen.md).
