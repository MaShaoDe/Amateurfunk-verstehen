---
title: "P08 · Empfangsvorverstärker für 70 cm (Beta)"
description: "Beta, ungetestet: Bandfilter und fertiger Vorverstärker für 435 MHz mit Versorgungs- und Messplatine, mit Steckplan, Messprotokoll und KiCad-Paket zum Download."
kennung: FET-W-P08
---

# P08 · Empfangsvorverstärker für 70 cm (Beta)

<small>Kennung FET-W-P08 · Entwurfsstand 0.1 · Elektronik am Funkplatz, Ausgabe 2027</small>

Ein schwaches Signal um 435 MHz soll hörbarer werden. Das Bandfilter vor dem Verstärker begrenzt starke Signale ausserhalb des Empfangsbereichs. Seine Durchlassdämpfung kostet Empfindlichkeit. Vergleiche deshalb drei Zustände mit identischen Empfängereinstellungen. Die Platine enthält die Strommessung. Das HF-Signal bleibt vollständig im geschirmten 50-Ω-Pfad.

!!! warning "Beta: Entwurfsstand 0.1, nicht aufgebaut"
    Ungeprüft am realen Aufbau. Alle Messangaben sind Sollwerte oder Rechenbeispiele. Beim Umstecken ausschalten. Beachte die [Hinweise vor dem ersten Versuch](fet-werkstatt.md#vorher).

[KiCad-Paket P08 (ZIP, 65 kB)](../assets/downloads/FET-P08-Vorverstaerker-70cm.zip){ .md-button }

## Material und Vorbereitung

Nooelec LaNA Breitband 20 MHz bis 4 GHz mit zugänglichem DC-Eingang, 50-Ω-Bandpass mit dokumentiertem Durchlass um 435 MHz, etwa ein auf 435 MHz abgeglichener Amphenol Procom BPF 70/4-HX/H, passende kurze Koaxleitungen und Adapter, Durchgangskupplung, 50-Ω-Abschluss, 70-cm-Empfangsantenne und reiner Empfänger, 4,8 V mit 120 mA Grenze. Für den Filtertest optional ein für 435 MHz geeigneter kalibrierter Netzwerkanalysator. Kein Sender am Aufbau.

Je Zeile ein Bauteil. Widerstände 1 %, 0,25 W, Kondensatoren ungepolt ab 25 V. 1k bedeutet 1 kΩ, 2k2 bedeutet 2,2 kΩ, 1R bedeutet 1 Ω, 1u bedeutet 1 µF. J steht für eine einreihige 2,54-mm-Stiftleiste oder direkte Anschlussdrähte. Für die Steckversuche brauchst du zusätzlich ein Breadboard und Steckkabel.

| Pos. | Wert oder Typ | Netze ab Pin 1 |
|---|---|---|
| J1 | Eingang | V5, GND |
| R1 | 1R | V5, DC |
| C1 | 100n | DC, GND |
| C2 | 1u | DC, GND |
| J2 | LNA | DC, GND |
| R2 | 2k2 | V5, A |
| D1 | LED_rot | GND, A |

## Schaltschema

Gleiche Netznamen sind elektrisch verbunden. GND ist der gemeinsame Messbezug. Bei Dioden ist Pin 1 die Kathode. Bei einem IC im DIP-Gehäuse zählst du von der Kerbe links oben gegen den Uhrzeigersinn. 

<figure markdown="span">
  ![Netzschema P08](../assets/images/fet/p08-schema.svg){ loading=lazy }
  <figcaption>Netzschema P08 (KiCad)</figcaption>
</figure>

## Empfangsweg

<figure markdown="span">
  ![Empfangsweg](../assets/images/fet/p08-signalweg.svg){ loading=lazy }
  <figcaption>Empfangsweg, HF ausserhalb der Platine</figcaption>
</figure>

Die HF-Leitungen bleiben ausserhalb des Steckbretts. Die Platine dient ausschliesslich der DC-Versorgung und Strommessung.

## Steckplan

Du brauchst ein Breadboard mit 63 nummerierten Reihen. Die Löcher A bis E einer Reihe sind miteinander verbunden, ebenso F bis J. Zwischen E und F ist die Mitte getrennt. Die langen Stromschienen bleiben frei. Bauteile mit zu kurzen Anschlüssen erhalten isolierte Verlängerungen.

### Schritt 1: Bauteile einsetzen

Stecke die Anschlüsse in aufsteigender Pinfolge in die angegebenen Löcher. J bezeichnet die Enden der externen Leitungen.

| Bauteil | Steckt in Loch (Pin 1, 2, 3 …) |
|---|---|
| J1 · Eingang | B2, B3 |
| R1 · 1R | B5, B8 |
| C1 · 100n | B10, B12 |
| C2 · 1u | B14, B16 |
| J2 · LNA | B18, B19 |
| R2 · 2k2 | B21, B24 |
| D1 · LED_rot | B26, B28 |

### Schritt 2: Was gehört zusammen

Alle Anschlüsse eines Netzes müssen am Ende elektrisch verbunden sein. Das ist dieselbe Information wie im Schaltschema.

| Netz | Diese Anschlüsse verbinden |
|---|---|
| V5 | J1 Pin 1, R1 Pin 1, R2 Pin 1 |
| GND | J1 Pin 2, C1 Pin 2, C2 Pin 2, J2 Pin 2, D1 Pin 1 |
| DC | R1 Pin 2, C1 Pin 1, C2 Pin 1, J2 Pin 1 |
| A | R2 Pin 2, D1 Pin 2 |

### Schritt 3: Kabel stecken

Stecke diese 10 Kabel. Pins, die schon in derselben Reihe sitzen, brauchen keins. Prüfe nach jedem Netz den Durchgang bei abgeschalteter Quelle.

| Netz | Verbinde | Löcher |
|---|---|---|
| V5 | J1 Pin 1 mit R1 Pin 1 | A2 nach A5 |
| V5 | R1 Pin 1 mit R2 Pin 1 | C5 nach A21 |
| GND | J1 Pin 2 mit C1 Pin 2 | A3 nach A12 |
| GND | C1 Pin 2 mit C2 Pin 2 | C12 nach A16 |
| GND | C2 Pin 2 mit J2 Pin 2 | C16 nach A19 |
| GND | J2 Pin 2 mit D1 Pin 1 | C19 nach A26 |
| DC | R1 Pin 2 mit C1 Pin 1 | A8 nach A10 |
| DC | C1 Pin 1 mit C2 Pin 1 | C10 nach A14 |
| DC | C2 Pin 1 mit J2 Pin 1 | C14 nach A18 |
| A | R2 Pin 2 mit D1 Pin 2 | A24 nach A28 |

## Aufbau und erste Messung

1. Prüfe zuerst den passiven Filter allein. Kalibriere gegebenenfalls bis zu den Kabelenden. Miss S21 bei 430, 433, 435, 437 und 440 MHz. Notiere die Dämpfung bei 435 MHz. Ein schmaler Filter deckt unter Umständen nur einen Teil des Bandes ab. Ohne Messgerät verwende die dokumentierte Durchlasskurve des konkret abgeglichenen Exemplars.
2. Stecke die Strommessung auf oder bestücke die Platine. Miss J2 vor dem Anschluss. Verbinde bei abgeschalteter Quelle J2.1 mit dem beschrifteten DC-Plusanschluss des LaNA und J2.2 mit GND. USB und Bias-T bleiben aus. Kontrolliere die tatsächliche Modulbelegung.
3. Montiere den Filter am Eingang und den Verstärker direkt dahinter auf einer festen Unterlage. Trenne Eingangsleitung und Ausgangsleitung räumlich. Verbinde den Ausgang mit dem Empfänger und schliesse den Filtereingang zunächst mit 50 Ω ab. Schalte ein, prüfe R1 und suche nach unerwarteten festen Linien. Bei Verdacht auf Schwingen abschalten.
4. Ersetze den Abschluss durch die Antenne. Vergleiche bei festem Gewinn und gleicher Messbandbreite zuerst direkt, dann mit Filter allein, zuletzt mit Filter und LaNA. Schalte zum Umstecken ab. Wähle ein stabiles Empfangssignal im gemessenen Durchlass und einen ruhigen Nachbarkanal. Eine unveränderte Frequenz, Bandbreite und Antennenlage sind wichtiger als ein hoher S-Meter-Wert.

## Messprotokoll

| Messpunkt | Erwartung |
|---|---|
| R1 und J2|Bei typisch 85 mA am 1-Ω-Widerstand etwa 85 mV und an J2 rund 4,72 V. Der reale Wert hängt vom Modul ab. |
| Verstärkung als Rechenbeispiel|Direkt −100 dBFS, hinter dem Filter −102 dBFS, nach beiden Stufen −84 dBFS. Das sind 2 dB Filterverlust, 18 dB Stufengewinn und 16 dB Gesamtgewinn. Nur im linearen Bereich vergleichbar. |

Notiere Messwert, Einheit, Bezugspunkt und Abweichung in Messblatt.csv. Öffne die Datei in LibreOffice Calc mit UTF-8 und Semikolon als Trennzeichen.

## Fehlersuche

| Beobachtung | Nächster Prüfschritt |
|---|---|
| Signal wird schwächer|Kontrolliere die Mittenfrequenz und die Durchlasskurve. Ein falsch abgeglichener Filter kann den Gewinn vollständig aufzehren. |
| Hoher Rauschpegel und neue Linien|Schliesse den Eingang mit 50 Ω ab. Bleiben neue Linien bestehen, prüfe Schirmung, Stromversorgung und Rückkopplung. Verbinde das aktive Modul nicht direkt mit einem Analysatorausgang. |

## Zum Weiterdenken

**Der Nutzpegel steigt um 16 dB und der Rauschboden um 13 dB. Was hast du gewonnen?**

??? success "Lösung anzeigen"
    Der Abstand verbessert sich um 3 dB. Der Aufbau erhöht den Pegel stärker als den nutzbaren Abstand. Wiederhole die Messung bei einem zweiten Signal.

## Platine

Ansicht von oben mit oberer Kupferlage. Die untere Lage findest du im KiCad-Layout. Das quadratische Pad einer Stiftleiste bezeichnet Anschluss 1. Vor der Fertigung die tatsächlich beschafften Gehäuse prüfen. Die Widerstände haben 7,62 mm Raster und die Kondensatoren 5 mm Raster.

<figure markdown="span">
  ![Platinenansicht](../assets/images/fet/p08-platine.svg){ loading=lazy width=480 }
  <figcaption>Platine, Ansicht von oben</figcaption>
</figure>

Zurück zur [FET Werkstatt](fet-werkstatt.md#projekte) und zur [Übersicht der Freiwilligen Vertiefungen](vertiefungen.md).
