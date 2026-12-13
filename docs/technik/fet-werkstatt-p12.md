---
title: "P12 · Kurzwellenempfänger mit steckbarer Eingangsdämpfung (Beta)"
description: "Beta, ungetestet: Steckbares 10-dB-Dämpfungsglied vor einem USB-Empfänger, um Übersteuerung sichtbar zu machen, mit Messprotokoll und KiCad-Paket zum Download."
kennung: FET-W-P12
---

# P12 · Kurzwellenempfänger mit steckbarer Eingangsdämpfung (Beta)

<small>Kennung FET-W-P12 · Entwurfsstand 0.1 · Elektronik am Funkplatz, Ausgabe 2027</small>

Ein einfacher digitaler Empfänger macht sichtbar, wann zu viel Signal den Empfang verschlechtert. Du baust ein steckbares Dämpfungsglied und kombinierst es mit einem USB-Empfänger. Der Empfänger übernimmt Mischung und Digitalisierung. Die Software macht die Modulation hörbar.

!!! warning "Beta: Entwurfsstand 0.1, nicht aufgebaut"
    Ungeprüft am realen Aufbau. Alle Messangaben sind Sollwerte oder Rechenbeispiele. Beim Umstecken ausschalten. Beachte die [Hinweise vor dem ersten Versuch](fet-werkstatt.md#vorher).

[KiCad-Paket P12 (ZIP, 44 kB)](../assets/downloads/FET-P12-KW-Empfaenger.zip){ .md-button }

## Material und Vorbereitung

RTL-SDR Blog V4, Computer mit zum V4 passendem Treiber und SDR-Software wie SDR++, USB-Verlängerung, Innenantenne aus P07 mit passivem Balun, zwei passende 50-Ω-Koaxadapter mit kurzen Lötenden, Kupplung zum Überbrücken, Multimeter, optional 50-Ω-Abschluss. Für den ersten Versuch bleibt der Verstärker aus P07 vollständig aus dem Signalweg.

Je Zeile ein Bauteil. Widerstände 1 %, 0,25 W, Kondensatoren ungepolt ab 25 V. 1k bedeutet 1 kΩ, 2k2 bedeutet 2,2 kΩ, 1R bedeutet 1 Ω, 1u bedeutet 1 µF. J steht für eine einreihige 2,54-mm-Stiftleiste oder direkte Anschlussdrähte. Für die Steckversuche brauchst du zusätzlich ein Breadboard und Steckkabel.

| Pos. | Wert oder Typ | Netze ab Pin 1 |
|---|---|---|
| J1 | Antenne | IN, GND |
| R1 | 95R3 | IN, GND |
| R2 | 71R5 | IN, RF |
| R3 | 95R3 | RF, GND |
| J2 | SDR | RF, GND |

## Schaltschema

Gleiche Netznamen sind elektrisch verbunden. GND ist der gemeinsame Messbezug. Bei Dioden ist Pin 1 die Kathode. Bei einem IC im DIP-Gehäuse zählst du von der Kerbe links oben gegen den Uhrzeigersinn. 

<figure markdown="span">
  ![Netzschema P12](../assets/images/fet/p12-schema.svg){ loading=lazy }
  <figcaption>Netzschema P12 (KiCad)</figcaption>
</figure>

## Empfangsweg

<figure markdown="span">
  ![Empfangsweg](../assets/images/fet/p12-signalweg.svg){ loading=lazy }
  <figcaption>Empfangsweg, HF ausserhalb der Platine</figcaption>
</figure>

Die HF-Leitungen bleiben ausserhalb des Steckbretts. Die Platine sitzt unmittelbar vor dem Empfänger.

## Aufbau und erste Messung

1. Löte die drei Metallfilmwiderstände direkt auf die Platine. 95R3 bezeichnet 95,3 Ω, 71R5 bezeichnet 71,5 Ω. Führe die Innenleiter kurz an J1.1 und J2.1, beide Schirme an den jeweils zweiten Anschluss. Halte die freien Enden kurz und entlaste die Kabel mechanisch.
2. Miss ohne Empfänger und Antenne den Eingangswiderstand mit offenem und mit 50 Ω abgeschlossenem Ausgang. Diese Gleichstromprüfung entdeckt Bestückungsfehler.
3. Schliesse den V4 am Computer an und wähle die V4-kompatible RTL-SDR-Quelle. Schalte Bias-T und automatische Verstärkung aus. Verbinde zuerst den passiven Balun direkt mit dem Empfänger. Beginne mit kleinem Gewinn und suche etwa im Bereich 5,9 bis 6,2 MHz in AM mit rund 6 kHz Bandbreite eine hörbare Rundfunkstation.
4. Stimme die Mitte des Signals ab. Stelle den Gewinn so ein, dass das Spektrum keine breiten Übersteuerungsprodukte zeigt. Stoppe den Empfang, stecke die Dämpfungsplatine dazwischen und starte erneut. Vergleiche dieselbe Station und eine ruhige Nachbarstelle. Halte alle Einstellungen gleich.

## Messprotokoll

| Messpunkt | Erwartung |
|---|---|
| J1 ohne Antenne und Empfänger|Offener Ausgang etwa 60,6 Ω. Mit 50 Ω am Ausgang etwa 49,8 Ω. Die Werte folgen aus der Parallelschaltung von R1 mit R2 plus dem belasteten R3. |
| Pegelvergleich|Bei beidseitig 50 Ω ergibt das Netzwerk etwa 10 dB Dämpfung. Bei einer realen Antenne kann die Abweichung grösser sein. Eine schwankende Station ist keine Kalibrierquelle. |

Notiere Messwert, Einheit, Bezugspunkt und Abweichung in Messblatt.csv. Öffne die Datei in LibreOffice Calc mit UTF-8 und Semikolon als Trennzeichen.

## Fehlersuche

| Beobachtung | Nächster Prüfschritt |
|---|---|
| Wasserfall ohne Sender|Prüfe zuerst die Geräteerkennung und die V4-Treiber. Versuche eine zweite Tageszeit und kontrolliere Antennenanschluss und Frequenzeinheit. |
| Viele Signale verschwinden mit Dämpfung|Reduziere zur Kontrolle den Gerätegewinn. Werden echte Sender klarer, obwohl ihr Pegel sinkt, war die Eingangsstufe vermutlich übersteuert. |

## Zum Weiterdenken

**Was bedeutet ein Pegelverlust von 10 dB an gleichen Widerständen?**

??? success "Lösung anzeigen"
    Die Leistung sinkt auf ein Zehntel, die Spannung auf etwa 31,6 Prozent. Ein Nutzsignal und gleich stark gedämpftes Antennenrauschen behalten ihren Abstand, solange das Eigenrauschen vernachlässigbar bleibt.

## Platine

Ansicht von oben mit oberer Kupferlage. Die untere Lage findest du im KiCad-Layout. Das quadratische Pad einer Stiftleiste bezeichnet Anschluss 1. Vor der Fertigung die tatsächlich beschafften Gehäuse prüfen. Die Widerstände haben 7,62 mm Raster und die Kondensatoren 5 mm Raster.

<figure markdown="span">
  ![Platinenansicht](../assets/images/fet/p12-platine.svg){ loading=lazy width=480 }
  <figcaption>Platine, Ansicht von oben</figcaption>
</figure>

Zurück zur [FET Werkstatt](fet-werkstatt.md#projekte) und zur [Übersicht der Freiwilligen Vertiefungen](vertiefungen.md).
