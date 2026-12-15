---
title: "P03 · Temperaturschalter für den Stationslüfter (Beta)"
description: "Beta, ungetestet: NTC, Komparator und MOSFET schalten einen 5-V-Lüfter. Mit Steckplan und Gerber-Dateien zum Bestellen der Leiterplatte."
kennung: FET-W-P03
---

# P03 · Temperaturschalter für den Stationslüfter (Beta)

<small>Kennung FET-W-P03 · Probeaufbau · Elektronik am Funkplatz, Ausgabe 2027</small>

!!! warning "Beta: noch nicht praktisch getestet"
    Probeaufbau, noch nicht praktisch getestet. Nur mit strombegrenzter Gleichspannungsquelle arbeiten. Vor dem Umstecken ausschalten. Beachte die [Hinweise vor dem ersten Versuch](fet-werkstatt.md#vorher).

[Gerber-Dateien und Beschreibung (ZIP, 28 kB)](../assets/downloads/FET-P03-Temperaturschalter.zip){ .md-button }

Die Leiterplatte kannst du mit den Gerber-Dateien selbst bestellen. Den fertigen Bausatz mit Leiterplatte und Bauteilen kannst du bei uns online bestellen.

Ein warmer Fühler soll einen Lüfter einschalten. Der NTC wird bei Erwärmung niederohmiger. TEMP steigt. U1A vergleicht diese Spannung mit REF. R5 verschiebt nach dem Umschalten die Rückschaltschwelle. Der Lüfter flattert so weniger am Grenzwert. Dies ist ein Zweipunktregler.

> Laborentwurf 0.3 · Ungeprüft am realen Aufbau. Alle Messangaben sind Sollwerte oder Rechenbeispiele. Beim Umstecken ausschalten.

[Direkt zur Erklärung und den Versuchen](#versuche)

## Material und Vorbereitung

5 V mit 150 mA Grenze, kleiner zweipoliger 5-V-Gleichstromlüfter mit höchstens 100 mA Anlaufstrom, isolierter NTC 10 kΩ bei 25 °C mit B etwa 3950 K, Multimeter. Zwei Prüfwiderstände 10 kΩ und 5,6 kΩ ersetzen zunächst den Fühler. Keine sicherheitsrelevante Kühlung.

Je Zeile ein Bauteil. Widerstände 1 %, 0,25 W, Kondensatoren ungepolt ab 25 V. 1k bedeutet 1 kΩ, 2k2 bedeutet 2,2 kΩ, 1R bedeutet 1 Ω, 1u bedeutet 1 µF. J steht für eine einreihige 2,54-mm-Stiftleiste oder direkte Anschlussdrähte. Für die Steckversuche brauchst du zusätzlich ein Breadboard und Steckkabel.

| Pos. | Wert oder Typ | Netze ab Pin 1 |
|---|---|---|
| U1 | MCP6002 | OUT, REF, TEMP, GND, REF, BUF, BUF, V5 |
| C1 | 100n | V5, GND |
| R1 | NTC_10k | V5, TEMP |
| R2 | 10k | TEMP, GND |
| R3 | 15k | V5, REF |
| R4 | 12k | REF, ADJ |
| R5 | 100k | OUT, TEMP |
| R6 | 100R | OUT, GATE |
| R7 | 100k | GATE, GND |
| Q1 | IRLZ44N | GATE, FAN, GND |
| D1 | 1N5819 | V5, FAN |
| J1 | Quelle | V5, GND |
| J2 | Motor | V5, FAN |
| RV1 | 20 kΩ linear | GND, ADJ, ADJ |
| TP1 | Messauge REF | REF |

**Neu in Revision 0.3** · R4 hat 12 kΩ. Für die Platine ist RV1 ein Bourns 3386P-1-203LF mit Einstellung von oben. Das Messauge TP1 ist Teil der Platine. Es braucht kein zusätzliches Bauteil. Für die Messreihe benötigst du ein Thermometer und einen passenden kleinen Schraubendreher. Für das Breadboard drei zusätzliche Leitungen und einen zweiten 100-nF-Kondensator bereitlegen.

**Abgleich vor dem Einbau** · Identifiziere den Schleifer mit dem Ohmmeter am unbeschalteten Trimmer. Zwischen 1 und 3 bleiben etwa 20 kΩ. Zwischen 1 und 2 nimmt der Widerstand beim Rechtsdrehen zu. Prüfe die Pinfolge am Aufdruck der Platine. Grundlage ist das Bourns-Datenblatt 3386, Seiten 1 und 2, Widerstandscode 203 und Anschlussbild 3386P.

## Schaltschema

Gleiche Netznamen sind elektrisch verbunden. GND ist der gemeinsame Messbezug. Bei Dioden ist Pin 1 die Kathode. Bei einem IC im DIP-Gehäuse zählst du von der Kerbe links oben gegen den Uhrzeigersinn. 

<figure markdown="span">
  ![Netzschema P03](../assets/images/fet/p03-schema.svg){ loading=lazy }
  <figcaption>Netzschema P03</figcaption>
</figure>

## Steckplan

<figure markdown="span">
  ![Breadboard von oben mit allen Bauteilen und Kabeln von P03 Temperaturschalter](../assets/images/fet/p03-steckplan.svg){ loading=lazy }
  <figcaption>Steckplan P03 Temperaturschalter: so sieht dein Breadboard am Ende aus</figcaption>
</figure>

Hellblaue Balken zeigen, welche Löcher miteinander verbunden sind: oben A bis E einer Spalte, unten F bis J. Die Mitte trennt oben und unten. Rote und schwarze Kabel führen zu den Stromschienen. Stecke zuerst die Bauteile, dann die Kabel und schliesse das Netzteil zuletzt an. Mehr dazu: [So liest du den Steckplan](fet-werkstatt.md#steckplan-lesen).

RV1 wird beim Steckversuch über drei flexible Anschlussleitungen angeschlossen: Leitung 1 an GND, die Leitungen 2 und 3 zusammen an ADJ, wie im Bild. Stecke den Trimmer wegen seiner versetzten Pins nicht direkt in die Löcher. TP1 auf der Platine entspricht der blauen Messöse im Bild (Loch D6).

??? note steckplan "Lochtabelle: welches Bauteil in welches Loch"

    | Bauteil | Anschlüsse und Löcher |
    |---|---|
    | U1 · MCP6002 | Pin 1: E5, Pin 2: E6, Pin 3: E7, Pin 4: E8, Pin 5: F8, Pin 6: F7, Pin 7: F6, Pin 8: F5 |
    | C1 · 100n | Pin 1: E1, Pin 2: F1 |
    | R1 · NTC 10 kΩ | Pin 1: B3, Pin 2: B7 |
    | R2 · 10k | Pin 1: D7, Pin 2: D12 |
    | R3 · 15k | Pin 1: E9, Pin 2: F9 |
    | R4 · 12k | Pin 1: I9, Pin 2: I12 |
    | R5 · 100k | Pin 1: C4, Pin 2: C7 |
    | R6 · 100R | Pin 1: E4, Pin 2: F4 |
    | R7 · 100k | Pin 1: I4, Pin 2: I1 |
    | Q1 · IRLZ44N | Pin 1 (G): G4, Pin 2 (D): G3, Pin 3 (S): G2 |
    | D1 · 1N5819 | Pin 1 (Kathode, Ring): E3, Pin 2 (Anode): F3 |
    | RV1 · Trimmer 20 kΩ linear | Anschluss 1: E12, Anschlüsse 2 und 3 zusammen: F12 |
    | TP1 · Messöse | Loch D6 |

??? note steckplan "Kabelliste"

    | Kabel | Von Loch | Nach | Bemerkung |
    |---|---|---|---|
    | violett | A4 | A5 | Netz OUT |
    | violett | A6 | J8 | Netz REF |
    | violett | I8 | J9 | Netz REF |
    | schwarz | J1 | Schiene − (schwarz) |  |
    | schwarz | J2 | Schiene − (schwarz) |  |
    | schwarz | A8 | Schiene − (schwarz) |  |
    | schwarz | A12 | Schiene − (schwarz) |  |
    | violett | J6 | J7 | Netz BUF |
    | rot | A1 | Schiene + (rot) |  |
    | rot | A3 | Schiene + (rot) |  |
    | rot | J5 | Schiene + (rot) |  |
    | rot | A9 | Schiene + (rot) |  |
    | braun | J3 | Schiene + (rot) | J2 Motor (Lüfter) dazwischen |

    Verbinde zusätzlich die obere mit der unteren Schiene: rotes Kabel zwischen den beiden roten Schienen, schwarzes Kabel zwischen den beiden schwarzen Schienen (rechts im Bild). Bei Breadboards mit durchgehenden Schienen entfällt das.

## Was stellst du mit RV1 ein?

Der Fühler liegt auf dem Tisch und seine Temperatur bleibt gleich. Du drehst an RV1 und der Lüfter startet. Wie kann sich etwas ändern, obwohl der Fühler gleich warm ist?

**TEMP sagt, wie warm der Fühler ist. REF legt fest, ab wann der Lüfter einschalten soll.** Der Drehknopf verändert REF. Er regelt keine Drehzahl. Bei diesem Versuch läuft der Lüfter mit der vollen Versorgungsspannung oder steht still.

### Erst die Spannung teilen

R3 liegt zwischen +5 V und dem Messpunkt TP1. Von TP1 führen R4 und der einstellbare Teil von RV1 in Reihe nach GND. Durch alle drei Widerstände fliesst praktisch derselbe Strom. Je grösser der Widerstand unterhalb von TP1 ist, desto grösser ist sein Anteil an den 5 V.

Stelle RV1 gedanklich auf 10 kΩ. Unterhalb von TP1 liegen dann 12 + 10 = 22 kΩ. Insgesamt sind es 15 + 22 = 37 kΩ. Von der Versorgung entfallen 22 von 37 Teilen auf den unteren Abschnitt.

**U_REF = 5 V · 22 / 37 ≈ 2,97 V**

Allgemein gilt **U_REF = U_Versorgung · (R4 + RV1) / (R3 + R4 + RV1)**. Dabei bezeichnet RV1 den wirksamen Widerstand zwischen Pin 1 und dem Schleifer. R4 begrenzt den Einstellbereich nach unten. REF folgt der Versorgung. Es ist eine einstellbare Vergleichsspannung.

Im Buch findest du das Prinzip in [14.01 · Hochohmige Eingänge](#b1401). [17.03 · Zenerreferenz und Kennlinienknick](#b1703) zeigt, wie man eine Referenz erzeugt, die weniger von der Versorgung abhängt.

### Dann die Temperatur vergleichen

R1 ist ein NTC. Sein Widerstand sinkt bei Wärme. Dadurch steigt die Spannung TEMP an Pin 3 von U1. U1 vergleicht TEMP mit REF an Pin 2. Überschreitet TEMP den Vergleichswert, steigt OUT an Pin 1 und Q1 schaltet den Lüfter ein.

Drehe RV1 von oben gesehen im Uhrzeigersinn Richtung Plus. Der wirksame Widerstand steigt. REF steigt ebenfalls. Jetzt muss der Fühler wärmer werden, bevor der Lüfter startet. **Plus bedeutet höhere Einschalttemperatur.** Auf der Platine steht CW für «clockwise», also im Uhrzeigersinn.

### Warum der Lüfter beim Abkühlen länger läuft

Sobald OUT hoch ist, hebt R5 die Spannung TEMP ein wenig an. Der Fühler muss wieder etwas kühler werden, damit TEMP unter REF fällt. Dieser Unterschied zwischen Ein- und Ausschalten heisst [Hysterese, siehe 19.02](#b1902). Bei 34 °C und 2,97 V Referenz kann der Lüfter deshalb laufen oder stillstehen. Es kommt darauf an, ob du von 40 °C oder von 25 °C kommst.

## Aufbau und erste Messung { #versuche }

1. Schalte die Versorgung ab. Stecke U1 mit der Kerbe nach links ein. Pin 1 liegt links oben. Pin 8 erhält 5 V, Pin 4 Masse. Der zweite Verstärker folgt mit seinem Ausgang BUF der Referenz.
2. Setze Q1 mit Gate, Drain, Source in dieser Reihenfolge ein. Der Ring von D1 gehört an V5. Eine umgekehrte Diode würde beim Einschalten einen Kurzschluss bilden.
3. Setze RV1 ein. Auf der Platine verbindet eine Leiterbahn den Schleifer 2 mit Pin 3. Pin 1 liegt an GND. Auf dem Breadboard die drei Leitungen gemäss Steckplan stecken. Ein normaler 20-kΩ-Drehregler mit linearem Verlauf und drei Anschlussleitungen eignet sich ebenfalls für den Steckversuch.
4. Lass J2 vorerst frei. Ersetze den NTC R1 durch den 10-kΩ-Prüfwiderstand. Stelle RV1 ungefähr in Mittelstellung. Prüfe die Verdrahtung. Verbinde J1.1 mit +5 V und J1.2 mit GND. Verwende die angegebene Strombegrenzung. Schalte ein.
5. Stelle das Multimeter auf Gleichspannung. Schwarz bleibt an GND, Rot kommt an TP1. Auf dem Breadboard liegt REF an der blauen Messöse (Loch D6) neben U1. Verwende für Messungen an den IC-Anschlüssen freie Löcher derselben Kontaktgruppe.

## Versuch 1 · Der Fühler bleibt gleich

Drehe RV1 langsam durch seinen Bereich. Beobachte REF. Stelle nacheinander die drei Vergleichsspannungen der Tabelle ein. Bei abweichender Versorgung verwende die Formel oben. Die mechanische Mitte ist nur eine erste Orientierung. Drehe nie mit Kraft über einen Anschlag.

| RV1 wirksam | REF bei 5 V | Lüfter ein beim Erwärmen | Lüfter aus beim Abkühlen |
|---|---|---|---|
| 0 kΩ | 2,22 V | 22,2 °C | 17,2 °C |
| 10 kΩ | 2,97 V | 36,2 °C | 32,2 °C |
| 20 kΩ | 3,40 V | 45,5 °C | 41,9 °C |

Die Temperaturspalten gelten für den NTC in Versuch 2. Es sind Modellwerte für 10 kΩ bei 25 °C, B = 3950 K und ideale Ausgangspegel. Fertigungstoleranzen, Wärmeübergang und die tatsächlichen Ausgangsspannungen verschieben die Schaltpunkte. Notiere die erreichten Endwerte, auch wenn sie von der Tabelle abweichen.

**Jetzt den Umschaltpunkt finden.** Beginne mit hoher REF. Miss OUT an U1.1. Drehe langsam Richtung Minus, bis OUT hoch wird. Halte den Trimmer an und miss REF. Drehe anschliessend Richtung Plus, bis OUT wieder tief ist. Miss REF erneut.

Mit dem festen 10-kΩ-Widerstand schaltet die Stufe beim Absenken von REF ungefähr bei 2,38 V ein und beim Anheben ungefähr bei 2,62 V aus. R5 verändert TEMP beim Schalten. Du kannst die Hysterese also messen, ohne den Fühler zu erwärmen.

**Gegenprobe.** Stelle REF wieder auf 2,97 V. Mit 10 kΩ bleibt OUT tief. Schalte aus und tausche den Prüfwiderstand gegen 5,6 kΩ. Schalte wieder ein. OUT sollte nun hoch sein. Der kleinere Widerstand simuliert einen wärmeren Fühler.

## Versuch 2 · Die Referenz bleibt gleich

1. Schalte aus. Ersetze den Prüfwiderstand durch den NTC. Verbinde Lüfterplus mit J2.1 und Minus mit J2.2. Halte den Rotor frei. Lege das Thermometer unmittelbar neben den Fühler und ausserhalb des Luftstroms.
2. Schalte ein und stelle REF auf 2,97 V. Beginne unterhalb der Ausschalttemperatur. Wärme beide Fühler langsam gemeinsam mit einem trockenen Wärmekissen an. Halte Platine und Lüfter von der Wärmequelle fern.
3. Lies beim Start des Lüfters die Temperatur ab. Lass den Fühler langsam abkühlen und notiere die Temperatur beim Stillstand. Ziehe den zweiten Wert vom ersten ab. Diese Differenz ist die gemessene Hysterese.
4. Wiederhole den Versuch bei einer zweiten Einstellung. Falls der Raum zu warm ist, um den unteren Schaltpunkt zu erreichen, vermerke «nicht erreicht». Bei 2,22 V kann der Lüfter bei normaler Raumtemperatur anbleiben. Verwende keine Flüssigkeit und vermeide Kondenswasser.

## Messprotokoll

| Messpunkt | Erwartung bei REF = 2,97 V |
|---|---|
| TP1 und BUF an U1.7 | Beide ungefähr 2,97 V |
| TEMP mit 10 kΩ | Etwa 2,38 V bei tiefem OUT |
| TEMP mit 5,6 kΩ | Rechnerisch 3,09 V vor dem Umschalten und 3,27 V bei hohem OUT |
| GATE und FAN | Bei Wärme fast 5 V am Gate und FAN nahe Masse. Im kalten Zustand liegt FAN über den angeschlossenen Lüfter nahe 5 V. |

Öffne Messblatt.csv in LibreOffice Calc mit UTF-8 und Semikolon als Trennzeichen. Trage deine Messwerte ein und vergleiche sie mit dem Modell.

## Fehlersuche

| Beobachtung | Nächster Prüfschritt |
|---|---|
| REF verändert sich nicht | Miss die Versorgung und prüfe R3, R4 sowie die Verbindung von RV1.2 mit RV1.3 bei ausgeschalteter Quelle. |
| Temperatur steigt beim Linksdrehen | Prüfe beim externen Potentiometer die Anschlussfolge. Der Widerstand von Pin 1 zu 2 soll beim Rechtsdrehen steigen. |
| OUT hoch, Lüfter steht | Miss zwischen den beiden Pins von J2. Bei knapp 5 V prüfe Polung und Anlaufstrom, sonst Q1 und R6. |
| Lüfter läuft ständig | Stelle REF auf 2,97 V. Prüfe mit dem 10-kΩ-Ersatzwiderstand. Kontrolliere danach die Positionen von R1 und R2. |

## Zum Weiterdenken

**Du möchtest, dass der Lüfter früher startet. In welche Richtung drehst du?**

Richtung Minus. Der kleinere Widerstand unter TP1 ergibt eine tiefere Referenz. Schon bei geringerer Erwärmung erreicht TEMP diesen Wert.

**Bei welchem NTC-Widerstand kippt die Stufe bei mittlerer Einstellung?**

Bei OUT = 0 V liegen 10 kΩ und 100 kΩ parallel. Aus 9,09 kΩ · (5 / 2,97 − 1) folgen etwa 6,2 kΩ. Beim Abkühlen mit OUT = 5 V liegen R5 und der NTC parallel. Für den NTC ergeben sich etwa 7,3 kΩ. Die Berechnung verwendet idealisierte Ausgangspegel.

## Nachlesen

Die folgenden drei Abschnitte stammen aus dem Buch «Feldeffekttransistoren · Ausgabe 2027» und stehen hier zum direkten Nachlesen. Mehr dazu in [FET 3](fet-3-empfangstechnik.md#fet-14), [FET 4](fet-4-zeit-audio-netzteil.md) und [FET 5](fet-5-schalten-logik.md#fet-19).


<a id="b1401"></a>

### 14.01 · Hochohmige Eingänge

Die Quelle liefert im Leerlauf 100 mV. Ihr Innenwiderstand beträgt 10 kΩ. Ein angeschlossener Eingang bildet mit ihm einen Spannungsteiler. Derselbe Strom fliesst durch beide Widerstände. Der grössere Anteil der Gesamtspannung entfällt auf den grösseren Widerstand.

**U_Last = U₀ · R_Last / (R_innen + R_Last)**

| Eingang | Anteil an der Gesamtspannung | Spannung am Eingang |
|---|---|---|
| 2,5 kΩ | 2,5 / 12,5 | 20 mV |
| 10 kΩ | 10 / 20 | 50 mV |
| 90 kΩ | 90 / 100 | 90 mV |
| 990 kΩ | 990 / 1000 | 99 mV |

Das erste Ergebnis erklärt einen besonders starken Einbruch. Der kleine Eingangswiderstand des angeschlossenen Geräts beansprucht so viel Strom, dass vier Fünftel der Leerlaufspannung im Modell am Innenwiderstand abfallen. Der Sender draussen hat seine Leistung nicht verändert.

[Zurück zum Versuch](#versuche)

<a id="b1703"></a>

### 17.03 · Zenerreferenz und Kennlinienknick

Ein Regler braucht eine Vergleichsgrösse, die sich möglichst wenig mit der Versorgung ändert. Im historischen Beispiel übernehmen Zenerdioden diese Aufgabe. In Sperrrichtung steigt der Strom ab einem bestimmten Bereich stark an, während sich die Spannung nur noch wenig ändert.

Die Kennlinie besitzt einen Knick. Darunter ist die Spannung für eine Referenz oft zu stark vom Strom abhängig. Oberhalb davon bleibt immer noch eine kleine Steigung. Die Spannung ist daher weder für jeden Strom gleich noch unabhängig von der Temperatur.

Im Parallelbeispiel aus diesem Kapitel ergeben 5 V und 14 mA eine Verlustleistung von 70 mW im Regelzweig. Ohne Last wären es 100 mW. Diese einfache Bilanz erklärt, weshalb für die Auswahl einer Referenz sowohl der kleinste als auch der grösste erwartete Strom wichtig sind.

[Zurück zum Versuch](#versuche)

<a id="b1902"></a>

### 19.02 · Hysterese

Wir vereinbaren eine nichtinvertierende Anzeige. Sie schaltet ab 2,2 V ein und bei 1,8 V oder darunter wieder aus. Dazwischen behält sie ihren bisherigen Zustand. Diesen Unterschied der Schaltschwellen nennen wir **Hysterese**. Seine Breite beträgt 2,2 V minus 1,8 V, also 0,4 V.

| Eingang in zeitlicher Reihenfolge | Anzeige | Begründung |
|---|---|---|
| 1,5 V | AUS | unter der unteren Schwelle |
| 2,0 V | AUS | obere Schwelle noch nicht erreicht |
| 2,3 V | EIN | obere Schwelle überschritten |
| 2,0 V | EIN | untere Schwelle noch nicht erreicht |
| 1,7 V | AUS | untere Schwelle unterschritten |

Bei 2,0 V erscheinen in der Tabelle beide Zustände. Das ist beabsichtigt. Ohne den vorherigen Zustand oder einen bekannten Startpunkt lässt sich die Anzeige in diesem Bereich nicht eindeutig vorhersagen.

<figure markdown="span">
  ![Zweimal 2 V, zwei verschiedene Zustände. Der letzte Schwellenübertritt entscheidet.](../assets/images/fet/p03-hysterese.svg){ loading=lazy }
  <figcaption>Abb. 19 · Zweimal 2 V, zwei verschiedene Zustände. Der letzte Schwellenübertritt entscheidet.</figcaption>
</figure>

[Zurück zum Versuch](#versuche)

## Platine

Ansicht der Bestückungsseite mit Bauteilwerten. Das quadratische Pad einer Stiftleiste bezeichnet Anschluss 1. Vor der Fertigung die tatsächlich beschafften Gehäuse prüfen. Die axialen Festwiderstände haben 7,62 mm Raster und die Kondensatoren 5 mm Raster.

<figure markdown="span">
  ![Platinenansicht](../assets/images/fet/p03-platine.svg){ loading=lazy }
  <figcaption>Platinenansicht</figcaption>
</figure>

## Rückseite

<figure markdown="span">
  ![Rückseite mit Copyright](../assets/images/fet/p03-rueckseite.svg){ loading=lazy }
  <figcaption>Rückseite mit Copyright</figcaption>
</figure>

Zurück zur [FET Werkstatt](fet-werkstatt.md#projekte) und zur [Übersicht der Freiwilligen Vertiefungen](vertiefungen.md).
