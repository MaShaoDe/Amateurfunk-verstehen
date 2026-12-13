---
title: "FET Werkstatt: Versuche und Projekte (Beta)"
description: "Beta, ungetestet: Stationsanzeige mit MOSFET auf dem Breadboard (Versuch P01) mit Steckplan, Messtabelle und KiCad-Paket zum Download, dazu Bauanleitungen P02 bis P12 und eine Übersicht der wichtigsten Grössen."
kennung: FET-W
---

# FET Werkstatt: Versuche und Projekte (Beta)

<small>Kennung FET-W · Anhang A bis C · Elektronik am Funkplatz, Ausgabe 2027</small>

!!! warning "Beta: noch nicht auf dem Breadboard erprobt"
    Der Versuch P01 ist ein Entwurf. Ein Probeaufbau und Messungen stehen aus. Alle Zahlen in der Messtabelle sind Modellwerte, keine Messungen. Für P02 bis P12 gibt es Bauanleitungen im Entwurfsstand 0.1, ebenfalls nicht aufgebaut. Der Versuch läuft mit einer eigenen 5-V-Quelle. Schliesse keine Funkgeräte oder Netzspannung an.

Hier setzt du um, was du am Bildschirm geübt hast. Beginne mit den Übungen in [FET 1](fet-1-grundlagen.md) bis [FET 6](fet-6-auswahl-fehlersuche.md). Zurück zur [Übersicht der Freiwilligen Vertiefungen](vertiefungen.md).

## A · Stationsanzeige auf dem Breadboard { #p01 }

<small>Kennung FET-W-A · Versuch P01</small>

**Ziel.** Du schaltest eine rote LED über einen Transistor. Dann ziehst du das Steuerkabel ab und prüfst, weshalb die Anzeige von selbst erlischt. Der Versuch verwendet eine eigene 5-V-Quelle. Er ist ein Vorversuch für eine spätere 12-V-Anwendung.

### Erst am Bildschirm

Öffne die Übung F07 in [FET 5, Kapitel 19](fet-5-schalten-logik.md#fet-19). Wähle «5 V mit R2», danach «Offen mit R2». Wiederhole den Versuch mit «Offen ohne R2». Was ist nach dem Abziehen noch vorhersagbar?

### Material

- Ein Breadboard mit 830 Kontakten und Steckkabel mit Stiften an beiden Enden
- Eine geregelte 5-V-Gleichspannungsquelle, für diesen Versuch auf 20 mA Strombegrenzung eingestellt, und ein Multimeter
- Q1, ein 2N7000 im bedrahteten TO-92-Gehäuse. Pin 1 ist Source, Pin 2 Gate, Pin 3 Drain. Prüfe die Gehäuseansicht im Datenblatt deines Herstellers, denn die Pinfolge muss zu deinem Bauteil passen (siehe Hinweis «Datenblatt» weiter unten). Die Reihenfolge im Steckplan folgt den Pinnummern. Der 2N7002 hat ein anderes Gehäuse.
- D1, eine bedrahtete rote 5-mm-LED, die schon bei 3 mA gut sichtbar ist. Das lange Bein einer ungekürzten LED ist üblicherweise die Anode. Kontrolliere die Markierung der Kathode.
- R1 mit 1 kΩ und R2 mit 100 kΩ, je ¼ W. Bei vier Farbringen sind die ersten drei bei R1 braun, schwarz, rot und bei R2 braun, schwarz, gelb.

!!! tip "Einkaufsliste (Vorschlag)"
    Mengen sind ein Vorschlag, mit Reserve für Fehler beim Probieren.

    - 2N7000, bedrahtet im TO-92-Gehäuse: 5 Stück
    - Rote 5-mm-LED: 2 Stück
    - Widerstand 1 kΩ, ¼ W: 2 Stück
    - Widerstand 100 kΩ, ¼ W: 2 Stück

    Breadboard, Steckkabel, Netzgerät und Multimeter werden vorausgesetzt. Achte beim Kauf auf «TO-92» (nicht SOT-23) und besorge das Datenblatt des Händlers, damit du die Pinfolge prüfen kannst.

### Schaltbild

<figure markdown="span">
  ![KiCad-Schaltung der Stationsanzeige mit Q1, R1, R2, D1 und der Stiftleiste J1](../assets/images/fet/p01-schema.svg){ loading=lazy }
  <figcaption>Schaltung der Stationsanzeige (KiCad)</figcaption>
</figure>

J1 bezeichnet die spätere Stiftleiste. Auf dem Breadboard genügen Kabel. Gleich beschriftete Anschlüsse sind elektrisch verbunden. CTRL ist der Steuereingang. GND ist unser gemeinsamer Nullpunkt.

Verfolge den Weg vom Pluspol über R1, die LED und den leitenden Transistor zurück zu GND. R1 begrenzt den Strom durch die LED. R2 verbindet das Gate hochohmig mit Source und entlädt es, wenn du die Steuerleitung löst.

### Steckplan für den eingeschalteten Zustand

<figure markdown="span">
  ![Ausschnitt des Breadboards mit fünf verbundenen Löchern je Nummer und dem grünen Steuerkabel](../assets/images/fet/p01-steckplan.svg){ loading=lazy }
  <figcaption>Steckplan, Ausschnitt der Kontaktgruppe A bis E (Steuerkabel gesteckt)</figcaption>
</figure>

Gezeigt ist ein Ausschnitt der Kontaktgruppe A bis E. A2 bis E2 sind untereinander verbunden. A2 und A3 sind getrennt. Prüfe das an deinem leeren Board mit dem Durchgangsprüfer. Die langen Versorgungsschienen bleiben frei. Das gezeichnete Gehäuse ist zur besseren Lesbarkeit versetzt. Nur die Endpunkte der Kabel stellen Kontakte her.

1. Schalte die Versorgung aus. Lass das grüne Kabel zunächst weg.
2. Setze Q1 mit Source in E8, Gate in E9 und Drain in E10. Spreize die Drähte bei Bedarf vorsichtig mit Abstand zum Gehäuse.
3. Verbinde D4 mit D8. Damit liegt Source an Masse, sobald die Quelle angeschlossen ist.
4. Stecke R2 zwischen C4 und C9. Prüfe, dass C9 und E9 dieselbe Nummer haben.
5. Stecke R1 zwischen B2 und B6. Stecke die Anode der LED in A6 und die Kathode in A10.
6. Verbinde den Minuspol mit A4 und +5 V mit A2. Kontrolliere die Anschlüsse vor dem Einschalten. Die LED sollte aus bleiben.
7. Schalte aus. Stecke das grüne Kabel von D9 nach E2. Schalte wieder ein. Die LED sollte leuchten.
8. Ziehe das grüne Kabel an E2 ab, halte den freien Stift von anderen Kontakten fern und beobachte die LED. R2 zieht das Gate wieder auf 0 V. Schalte danach aus.

### Messen

Schwarz in COM, Rot in die Spannungsbuchse. Wähle Gleichspannung. Lass die schwarze Spitze an B4. Nutze freie Kontakte der angegebenen Gruppe. Alle Zahlen sind Modellwerte, keine Messungen an einem Prototyp.

| Messpunkt | Steuerkabel offen | Steuerkabel an +5 V |
|---|---|---|
| C2, Versorgung | 5 V | 5 V |
| B8, Source | 0 V | 0 V |
| B9, Gate | etwa 0 V | etwa 5 V |
| B10, Drain | kein fester Sollwert, siehe unten | näherungsweise 0 V |
| C6, LED-Anode | etwa 5 V | bei angenommener LED-Spannung 2 V ungefähr 2 V |

!!! info "Drain bei offenem Steuerkabel (Vorschlag, ungetestet)"
    Bei gesperrtem Transistor fliesst nur ein winziger Strom durch R1 und die LED. Der Wert am Drain hängt dann vom Eingangswiderstand deines Messgeräts und vom Sperrstrom des Transistors ab. Er ist nicht festgelegt und kann von Messgerät zu Messgerät und von Exemplar zu Exemplar abweichen. Notiere deinen Wert. Er ist kein Fehler. Die Anode liegt dagegen wegen des kleinen Stroms durch R1 nahe bei 5 V. Die frühere Formulierung zu B10 in der Messtabelle war unklar und ist hier umgeschrieben.

Für den Strom messen wir direkt über R1. Rot an C2, Schwarz an C6. Beispiel bei leuchtender LED mit 3 V über R1. Teile 3 V durch 1000 Ω. Das ergibt 0,003 A oder 3 mA. Du brauchst dafür keinen Strommessbereich.

### Wenn die Anzeige dunkel bleibt

- Fehlen an C2 die 5 V? Schalte aus und prüfe die Quelle und A2/A4. Bei aktiver Strombegrenzung erst nach Kurzschlüssen suchen.
- Liegen bei gesteckter Brücke an B9 gegen B8 keine 5 V an? Kontrolliere D9 und E2.
- Stimmen Versorgung und Steuerspannung? Prüfe spannungslos die LED-Polung, die Pinfolge von Q1 und den Wert von R1.
- Bleibt die Anzeige nach Entfernen der Brücke an? Prüfe R2 und die Verbindung zwischen D4 und D8.

Die systematische Methode dazu steht in [FET 6, Kapitel 23](fet-6-auswahl-fehlersuche.md#fet-23).

### Erkläre es selbst

Warum leuchtet die LED, obwohl R2 an Masse liegt? Die Brücke hält das Gate auf 5 V. Durch R2 fliessen dabei nur 5 V geteilt durch 100 kΩ, also 50 µA. Der LED-Strom fliesst in einem anderen Zweig.

Warum ist ein niedriger Wert am Drain bei leuchtender LED plausibel? Der leitende MOSFET verbindet Drain über einen kleinen Widerstand mit Source. Ein grosser Teil der Versorgungsspannung fällt an R1 und der LED ab.

### Download: KiCad-Paket

[KiCad-Paket P01 (ZIP, 30 kB)](../assets/downloads/FET-P01-Stationsanzeige.zip){ .md-button }

Enthalten sind Schaltplan, Leiterplatte, Materialliste, ein SPICE-Lehrmodell und die Berichte der automatischen Prüfungen (ERC und DRC) mit 0 Meldungen. Das Paket wurde mit KiCad 10.0.8 erstellt. Die automatischen Prüfungen sagen nichts darüber, ob der Aufbau in der Praxis funktioniert. Das SPICE-Modell ist ungetestet und hat frei gewählte Parameter. Lizenzen und Herkunft stehen in der Datei `LIZENZ.md` im Paket.

### Stand

Entwurf für das Lernlabor. Der 2N7000 ist hier für eine kleine LED-Last mit 5 V am Gate gewählt. Die Schaltung ist nicht als allgemeiner Lastschalter für Stationszubehör ausgelegt. Vor einer Kursfreigabe sind ein Probeaufbau und Messungen erforderlich.

!!! info "Datenblatt"
    Das Datenblatt **NDS7002A/D von onsemi** ist ein gemeinsames Datenblatt für 2N7000, 2N7002 und NDS7002A. Es passt also auch zum 2N7000 im TO-92-Gehäuse. Die Angaben dazu: Gate-Schwellenspannung 0,8 V bis 3 V (typisch 2,1 V), Einschaltwiderstand bei 4,5 V am Gate höchstens 5,3 Ω, Gate-Source-Spannung dauerhaft höchstens ±20 V. Damit reichen 5 V am Gate für diese kleine Last. Beim Strom von 3 mA fällt über dem leitenden Transistor höchstens etwa 16 mV ab. Diese Werte sind nicht an der Originaldatei gegengeprüft, bitte im Datenblatt kontrollieren (Seiten 2 und 3).

    **Pinfolge:** Das Datenblatt zeigt für den 2N7000 im TO-92-Gehäuse mehr als eine Gehäusevariante, und die Zuordnung der Pinfolge zur Variante geht aus dem Text nicht eindeutig hervor. Auch zwischen Herstellern kann sie abweichen. Kontrolliere die Pinfolge deines Bauteils im Datenblatt. Leuchtet die LED schon in Schritt 6 ohne Steuerkabel, sind vermutlich Source und Drain vertauscht (Vorschlag, ungetestet).

## B · Weitere Projekte { #projekte }

<small>Kennung FET-W-B</small>

Die folgenden Versuche bauen auf P01 auf. Für P02 bis P12 liegen Entwurfsanleitungen vor (Entwurfsstand 0.1, nicht aufgebaut). Beginne mit den genannten Bildschirmversuchen.

**Empfohlene Reihenfolge:** Beginne mit P01 und P10. Nutze P10 danach als Tonquelle für P11. Wenn du lieber misst, kombiniere P04 mit P05 als zwei getrennte Versuche. P07 und P12 lassen sich zu einem Kurzwellenplatz verbinden. P08 gehört zum 70-cm-Empfang. P09 und P12 sind Lötprojekte, P05 ist eine Kleinlast bis 5 V. Bei P07 und P08 bildet das KiCad-Projekt die Speise- und Messplatine ab, die HF-Module und Filter werden extern verbunden. Bei P12 ist es das passive Dämpfungsglied vor dem USB-Empfänger.

### Vor dem ersten Versuch { #vorher }

Baue nur mit strombegrenzter, isolierter Kleinspannung auf. Schalte zum Umstecken ab. Schliesse keine Sender, Fahrzeugbatterien oder Netzspannung an. Für HF-Versuche verwendest du nur Empfangsgeräte oder kleine Laborsignale. Die Schaltungen sind Entwicklungsentwürfe, die Sollwerte sind gerechnet oder stammen aus Datenblättern. Kein Versuch wurde hier physisch aufgebaut. Prüfe vor einer Fertigung Gehäuse, Pinfolgen, Bohrungen und Abmessungen. Die Bauteilwerte sind Spezifikationen, die Lieferbarkeit einzelner Varianten wurde nicht überprüft. ERC.txt und DRC.txt in den Paketen dokumentieren nur die maschinellen Prüfungen.

### P02 · Verpolschutz für 12-V-Zubehör { #p02 }

Vergleiche die Verlustspannung einer Diode mit der eines P-Kanal-MOSFET bei derselben Last. Miss den Rückstrom zunächst nur im Modell. Prüfe vor dem Aufbau die Richtung der internen Diode.

**Vorbereitung:** F04, F06, F08 · **Bauanleitung:** [P02 · Verpolschutz für 12 V](fet-werkstatt-p02.md) (Entwurf, ungetestet)

### P03 · Temperaturgeregelter Stationslüfter { #p03 }

Stelle in einem Diagramm die Temperatur der Drehzahl gegenüber. Prüfe, ob der Lüfter aus dem Stillstand anläuft. Für die Auslegung ist die Schnittstelle des konkreten Lüfters entscheidend.

**Vorbereitung:** F07, F08 · **Bauanleitung:** [P03 · Temperaturschalter für den Stationslüfter](fet-werkstatt-p03.md) (Entwurf, ungetestet)

### P04 · Kennlinienschreiber mit ESP32 { #p04 }

Vergleiche zwei Exemplare bei gleicher Drainspannung und Temperatur. Notiere Messbereich, Auflösung und Streuung. Erst die manuelle Messung, dann die Automatisierung.

**Vorbereitung:** F05, F06, F15 · **Bauanleitung:** [P04 · Kennlinienschreiber mit ESP32](fet-werkstatt-p04.md) (Entwurf, ungetestet)

### P05 · Elektronische Kleinlast mit Konstantstrom { #p05 }

Eine Last nimmt bei veränderlicher Prüfspannung etwa 10 mA auf. Ein Operationsverstärker regelt das Gate eines 2N7000. Die Kleinlast ist auf höchstens 5 V am Prüfeingang ausgelegt.

**Vorbereitung:** F08, F09, F15 · **Bauanleitung:** [P05 · Elektronische Kleinlast mit Konstantstrom](fet-werkstatt-p05.md) (Entwurf, ungetestet)

### P06 · Hochohmiger Audio-Messverstärker { #p06 }

Ein Messverstärker mit etwa 1 MΩ Eingangswiderstand liefert ein schwaches Tonsignal, das ein hochohmiger Quellwiderstand beim direkten Messen stark abschwächen würde. Du vergleichst beide Messungen.

**Vorbereitung:** F10, F11, F12 · **Bauanleitung:** [P06 · Hochohmiger Audio-Messverstärker](fet-werkstatt-p06.md) (Entwurf, ungetestet)

### P07 · Aktive Kurzwellenantenne für den Innenraum { #p07 }

Ein Drahtdipol im Zimmer, ein Balun und ein fertiges HF-Modul. Prüfe, ob ein Verstärker am Speisepunkt den Abstand zwischen Station und Rauschen verbessert. Die Platine versorgt das Modul und misst seinen Strom.

**Vorbereitung:** F11, F13, F14 · **Bauanleitung:** [P07 · Aktive Kurzwellenantenne für den Innenraum](fet-werkstatt-p07.md) (Entwurf, ungetestet)

### P08 · Empfangsvorverstärker für 70 cm { #p08 }

Ein Bandfilter und ein fertiger Verstärker vor dem Empfänger für das 70-cm-Band um 435 MHz. Du vergleichst drei Zustände bei gleichen Empfängereinstellungen. Das HF-Signal bleibt im geschirmten 50-Ω-Pfad.

**Vorbereitung:** F05, F12, F13 · **Bauanleitung:** [P08 · Empfangsvorverstärker für 70 cm](fet-werkstatt-p08.md) (Entwurf, ungetestet)

### P09 · Passiver HF-Tastkopf für Kurzwelle { #p09 }

Ein passiver Tastkopf mit Schottky-Diode macht die Stärke eines HF-Signals mit dem Multimeter vergleichbar. Er ist kein kalibrierter Leistungsmesser.

**Bauanleitung:** [P09 · Passiver HF-Tastkopf für Kurzwelle](fet-werkstatt-p09.md) (Entwurf, ungetestet)

### P10 · CW-Übungsgenerator mit Morsetaste { #p10 }

Mit einer Morsetaste startest du einen lokalen Ton. Ein TLC555 erzeugt ihn, ein Piezoelement macht ihn hörbar. Keine Verbindung zu einem Funkgerät.

**Bauanleitung:** [P10 · CW-Übungsgenerator mit Morsetaste](fet-werkstatt-p10.md) (Entwurf, ungetestet)

### P11 · Aktives NF-Filter für CW-Empfang { #p11 }

Ein passives RC-Filter mit Pufferverstärker hebt einen CW-Ton um 720 Hz hervor. P10 dient dabei als Tonquelle.

**Bauanleitung:** [P11 · Aktives NF-Filter für CW-Empfang](fet-werkstatt-p11.md) (Entwurf, ungetestet)

### P12 · Kurzwellenempfänger mit steckbarer Eingangsdämpfung { #p12 }

Ein steckbares Dämpfungsglied vor einem USB-Empfänger zeigt, wann zu viel Signal den Empfang verschlechtert. Mit der Antenne aus P07 ergibt das einen einfachen Kurzwellenplatz.

**Bauanleitung:** [P12 · Kurzwellenempfänger mit steckbarer Eingangsdämpfung](fet-werkstatt-p12.md) (Entwurf, ungetestet)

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
- Versuch P01: onsemi, Datenblatt NDS7002A/D (gemeinsam für 2N7000, 2N7002 und NDS7002A).
- Versuche P02 bis P12: Infineon, IRF4905PbF und IRLZ44N. onsemi, 2N7000 und NDS7002A/D. Microchip, MCP6001/2/4 (DS20001733). Texas Instruments, TLC555 (Abschnitt Astable Operation). Espressif, Arduino-ESP32 ADC API (analogReadMilliVolts). Nooelec, LaNA HF und LaNA (Datenblatt Revision 1, Stromversorgung und typische Stromaufnahme). Amphenol Procom, BPF 70/4-HX (Ausführung H). RTL-SDR Blog, V4 Datasheet und V4 Users Guide. Prüfe vor dem Aufbau Gehäusezeichnung und elektrische Kennwerte im Datenblatt. Die Angaben wurden für diese Seite nicht gegen die Datenblätter geprüft.

### Zur Ausgabe

Diese Lesefassung dient der freiwilligen Vertiefung für angehende Funkamateurinnen und Funkamateure. Der praktische Test der Versuche P01 bis P12 steht noch aus.

!!! question "Deine Meinung zählt"
    Hilft dir diese Form des Lernens? Schreib mir: [hamradio@sauder.ch](mailto:hamradio@sauder.ch?subject=R%C3%BCckmeldung%20FET%20Werkstatt%20(Beta)).
