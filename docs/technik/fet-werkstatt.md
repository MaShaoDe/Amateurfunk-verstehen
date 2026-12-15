---
title: "FET Werkstatt: acht Bausätze (Beta)"
description: "Beta, ungetestet: acht Versuche mit dem MOSFET (P01, P02, P03, P05, P10, P13, P14, P15) auf dem Breadboard und als Platine. Gerber-Dateien zum Bestellen oder fertiger Bausatz, dazu eine Übersicht der wichtigsten Grössen."
kennung: FET-W
---

# FET Werkstatt: acht Bausätze (Beta)

<small>Kennung FET-W · Teil B und C · Elektronik am Funkplatz, Ausgabe 2027</small>

!!! warning "Beta: noch nicht praktisch getestet"
    Alle acht Versuche sind Entwürfe im Probeaufbau. Aufbau und Messungen stehen aus, die Zahlen in den Messtabellen sind gerechnet. Schliesse keine Funkgeräte, Fahrzeugbatterien oder Netzspannung an.

Hier setzt du um, was du am Bildschirm geübt hast. Beginne mit den Übungen in [FET 1](fet-1-grundlagen.md) bis [FET 6](fet-6-auswahl-fehlersuche.md). Zurück zur [Übersicht der Freiwilligen Vertiefungen](vertiefungen.md).

## B · Acht Bausätze { #projekte }

<small>Kennung FET-W-B</small>

Wähle aus acht Versuchen. Die Nummern bleiben auf den Platinen erhalten. Jeder Versuch beginnt auf dem Breadboard und lässt sich danach auf einer Platine aufbauen. Beginne mit P01 und probiere danach P10.

**Platine und Bauteile.** Zu jedem Versuch findest du auf der Seite ein ZIP mit den Gerber-Dateien, der Materialliste und einer Beschreibung zum Bestellen der Leiterplatte bei einem Leiterplattenhersteller. Den fertigen Bausatz mit Leiterplatte und Bauteilen kannst du bei uns online bestellen.

### Vor dem ersten Versuch { #vorher }

Baue nur mit strombegrenzter, isolierter Kleinspannung auf. Schalte zum Umstecken ab. Schliesse keine Sender, Fahrzeugbatterien oder Netzspannung an. Die Schaltungen sind Entwürfe, die Sollwerte sind gerechnet oder stammen aus Datenblättern. Kein Versuch wurde hier physisch aufgebaut. Prüfe vor einer Fertigung Gehäuse, Pinfolgen, Bohrungen und Abmessungen. Die Bauteilwerte sind Spezifikationen, die Lieferbarkeit einzelner Varianten wurde nicht überprüft.

### So liest du den Steckplan { #steckplan-lesen }

Das Breadboard hat Spalten mit den Nummern 1, 2, 3 und so weiter. In jeder Spalte sind die fünf oberen Löcher A bis E miteinander verbunden, ebenso die fünf unteren F bis J. Die Mitte trennt oben und unten. Was in dieselbe Spalte und Hälfte gesteckt wird, ist elektrisch verbunden.

Im Bild zeigen hellblaue Balken diese Verbindungen. Zwei Anschlüsse im selben Balken brauchen kein Kabel. Kabel gibt es nur zu den Stromschienen (rot Plus, schwarz Minus), zum Verbinden zweier Balken (violett) und für Taster, Steckbrücken (grün gestrichelt) und externe Teile (braun). Unter dem Bild nennen zwei aufklappbare Tabellen jedes Loch und jedes Kabel. Stecke zuerst die Bauteile, dann die Kabel und schliesse das Netzteil zuletzt an.

### P01 · LED-Stationsanzeige { #p01 }

Schalte die LED mit einem Taster. Ziehe das Steuerkabel ab. Warum geht die LED aus?

**Vorbereitung:** F02, F03, F07, F09 · **Bauanleitung:** [P01 · LED-Stationsanzeige](fet-werkstatt-p01.md) (Entwurf, ungetestet)

### P10 · Morsen mit zwei MOSFETs { #p10 }

Taste deinen ersten Morsebuchstaben. Tausche zwei Kondensatoren und höre, wie der Ton sich verändert.

**Bauanleitung:** [P10 · Morsen mit zwei MOSFETs](fet-werkstatt-p10.md) (Entwurf, ungetestet)

### P02 · Verpolschutz für 12 V { #p02 }

Untersuche an einer LED, wie ein P-Kanal-MOSFET bei vertauschten Leitungen reagiert.

**Vorbereitung:** F04, F06, F08 · **Bauanleitung:** [P02 · Verpolschutz für 12 V](fet-werkstatt-p02.md) (Entwurf, ungetestet)

### P05 · Konstanter LED-Strom { #p05 }

Erhöhe die Versorgung von 5 auf 9 V. Prüfe mit nur zwei Spannungsmessungen, ob sich der LED-Strom verändert.

**Bauanleitung:** [P05 · Konstanter LED-Strom](fet-werkstatt-p05.md) (Entwurf, ungetestet)

### P03 · Temperaturschalter für den Lüfter { #p03 }

Wärme den Fühler mit den Fingern. Verstelle die Schwelle mit dem Trimmer. Was entscheidet über den Start des Lüfters?

**Vorbereitung:** F07, F08 · **Bauanleitung:** [P03 · Temperaturschalter für den Lüfter](fet-werkstatt-p03.md) (Entwurf, ungetestet)

### P13 · Das Gate erinnert sich { #p13 }

Lade einen Kondensator am Gate. Wie lange leuchtet die LED nach dem Loslassen?

**Bauanleitung:** [P13 · Das Gate erinnert sich](fet-werkstatt-p13.md) (Entwurf, ungetestet)

### P14 · Morsen mit Licht { #p14 }

Übertrage ein Morsezeichen mit einer Taschenlampe. Ein MOSFET schaltet die optische und akustische Anzeige.

**Bauanleitung:** [P14 · Morsen mit Licht](fet-werkstatt-p14.md) (Entwurf, ungetestet)

### P15 · Die unsichtbare Saite { #p15 }

Forme mit dem Schatten deiner Hand eine Melodie. Was passiert, wenn du den Lichtsensor durch einen festen Widerstand ersetzt?

**Bauanleitung:** [P15 · Die unsichtbare Saite](fet-werkstatt-p15.md) (Entwurf, ungetestet)

## C · Nachschlagen und Weiterlesen { #nachschlagen }

<small>Kennung FET-W-C</small>

### Die wichtigsten Grössen

| Zeichen | Bedeutung | So verwendest du es |
|---|---|---|
| \(U_{GS}\) | Gate gegen Source | Gatepotential minus Sourcepotential |
| \(U_{DS}\) | Drain gegen Source | Drainpotential minus Sourcepotential |
| \(I_D\) | Drainstrom | Aus dem Spannungsabfall an einem bekannten Serienwiderstand mit \(I = U / R\) bestimmen |
| \(g_m\) | Steilheit | Änderung des Drainstroms geteilt durch die kleine Änderung von \(U_{GS}\) bei festem \(U_{DS}\) |
| \(R_{DS(on)}\) | Einschaltwiderstand | Nur bei passender Gatespannung und Temperatur vergleichen |
| \(P\) | Leistung | Bei Gleichspannung und konstantem Strom gilt \(P = U \cdot I\) |
| \(\tau\) | Zeitkonstante | \(R \cdot C\), bei der Entladung verbleiben nach einer Zeitkonstante etwa 37 % |

### Abkürzungen am Funkplatz

**HF** bedeutet Hochfrequenz. **ZF** ist die Zwischenfrequenz nach dem Mischer. **NF** bezeichnet hier den hörbaren Teil des Signals. **LO** steht für den lokalen Oszillator, der die zweite Frequenz für den Mischer liefert.

**JFET** bezeichnet einen Feldeffekttransistor mit einem steuernden Halbleiterübergang. Beim **MOSFET** isoliert eine dünne Schicht das Gate vom Halbleiter. **CMOS** kombiniert komplementäre MOSFETs. Ein **TFT** ist ein Dünnschichttransistor.

### Fachliche Grundlagen und Vertiefung

Die folgenden Quellen sind nur als Verweise aufgeführt. Sie wurden für diese Seite nicht zitiert.

- Kapitel 1 bis 4: Computer History Museum, The Silicon Engine, Eintrag zum 1960 vorgeführten MOS-Transistor. IIT Bombay, EE101, Unterlagen zum JFET.
- Kapitel 7 bis 9: Infineon, Unterlagen zum Linearbetrieb und zum sicheren Arbeitsbereich von Leistungs-MOSFETs. Texas Instruments, Understanding Smart Gate Drive (SLVA714D).
- Kapitel 11 bis 14: Analog Devices, Unterlagen zur Rauschzahl-Analyse in modernen Funkempfängern und zum RMS-DC-Wandler (Anwendungshandbuch).
- Kapitel 19 bis 22: Texas Instruments, Logic Guide (SDYU001AC).
- Versuche P01, P05, P10, P13, P14 und P15: onsemi, Datenblatt NDS7002A/D (gemeinsam für 2N7000, 2N7002 und NDS7002A).
- Versuche P02 und P03: Infineon, IRF4905PbF und IRLZ44N. Microchip, MCP6001/2/4 (DS20001733). Prüfe vor dem Aufbau Gehäusezeichnung und elektrische Kennwerte im Datenblatt. Die Angaben wurden für diese Seite nicht gegen die Datenblätter geprüft.

### Zur Ausgabe

Diese Lesefassung dient der freiwilligen Vertiefung für angehende Funkamateurinnen und Funkamateure. Der praktische Test der Versuche P01, P02, P03, P05, P10, P13, P14 und P15 steht noch aus.

!!! question "Deine Meinung zählt"
    Hilft dir diese Form des Lernens? Schreib mir: [hamradio@sauder.ch](mailto:hamradio@sauder.ch?subject=R%C3%BCckmeldung%20FET%20Werkstatt%20(Beta)).
