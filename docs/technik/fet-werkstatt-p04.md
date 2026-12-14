---
title: "P04 · Kennlinienschreiber mit ESP32 (Beta)"
description: "Beta, ungetestet: Übertragungskennlinie eines 2N7000 mit zwei ADC-Kanälen des ESP32, mit Steckplan, Arduino-Programm, Messprotokoll und KiCad-Paket zum Download."
kennung: FET-W-P04
---

# P04 · Kennlinienschreiber mit ESP32 (Beta)

<small>Kennung FET-W-P04 · Entwurfsstand 0.1 · Elektronik am Funkplatz, Ausgabe 2027</small>

Wie wächst der Strom, wenn du die Gatespannung langsam erhöhst? Der ESP32 erfasst zwei Spannungen. R1 macht aus dem Spannungsabfall einen berechenbaren Strom. Der Aufbau liefert eine belastete Übertragungskennlinie. Die Drainspannung bleibt dabei nicht konstant.

!!! warning "Beta: Entwurfsstand 0.1, nicht aufgebaut"
    Ungeprüft am realen Aufbau. Alle Messangaben sind Sollwerte oder Rechenbeispiele. Beim Umstecken ausschalten. Beachte die [Hinweise vor dem ersten Versuch](fet-werkstatt.md#vorher).

[KiCad-Paket P04 (ZIP, 100 kB)](../assets/downloads/FET-P04-Kennlinienschreiber.zip){ .md-button }

## Material und Vorbereitung

Klassisches ESP32-DevKit mit ESP32-WROOM-32 und GPIO34 sowie GPIO35, USB-Datenkabel, Arduino-ESP32, lineares 10-kΩ-Potentiometer, Multimeter und LibreOffice Calc. Keine externe Spannungsquelle. Für andere ESP32-Familien ist die Pinbelegung neu zu prüfen.

Je Zeile ein Bauteil. Widerstände 1 %, 0,25 W, Kondensatoren ungepolt ab 25 V. 1k bedeutet 1 kΩ, 2k2 bedeutet 2,2 kΩ, 1R bedeutet 1 Ω, 1u bedeutet 1 µF. J steht für eine einreihige 2,54-mm-Stiftleiste oder direkte Anschlussdrähte. Für die Steckversuche brauchst du zusätzlich ein Breadboard und Steckkabel.

| Pos. | Wert oder Typ | Netze ab Pin 1 |
|---|---|---|
| J1 | ESP32 | V33, GND, ADC34, ADC35 |
| J2 | Poti | V33, GATE, GND |
| Q1 | 2N7000 | GND, GATE, DRAIN |
| R1 | 1k | V33, DRAIN |
| R2 | 10k | GATE, ADC34 |
| R3 | 10k | ADC34, GND |
| R4 | 10k | DRAIN, ADC35 |
| R5 | 10k | ADC35, GND |
| C1 | 100n | ADC34, GND |
| C2 | 100n | ADC35, GND |

## Schaltschema

Gleiche Netznamen sind elektrisch verbunden. GND ist der gemeinsame Messbezug. Bei Dioden ist Pin 1 die Kathode. Bei einem IC im DIP-Gehäuse zählst du von der Kerbe links oben gegen den Uhrzeigersinn. Beim vorgesehenen 2N7000 sind die Anschlüsse 1, 2 und 3 Source, Gate und Drain. Vor dem Einstecken mit dem Datenblatt der gelieferten Variante abgleichen.

<figure markdown="span">
  ![Netzschema P04](../assets/images/fet/p04-schema.svg){ loading=lazy }
  <figcaption>Netzschema P04 (KiCad)</figcaption>
</figure>

## Steckplan

Du brauchst ein Breadboard mit 63 nummerierten Reihen. Die Löcher A bis E einer Reihe sind miteinander verbunden, ebenso F bis J. Zwischen E und F ist die Mitte getrennt. Die langen Stromschienen bleiben frei. Bauteile mit zu kurzen Anschlüssen erhalten isolierte Verlängerungen.

### Schritt 1: Bauteile einsetzen

Stecke die Anschlüsse in aufsteigender Pinfolge in die angegebenen Löcher. J bezeichnet die Enden der externen Leitungen.

| Bauteil | Steckt in Loch (Pin 1, 2, 3 …) |
|---|---|
| J1 · ESP32 | B2, B3, B4, B5 |
| J2 · Poti | B7, B8, B9 |
| Q1 · 2N7000 | B11, B12, B13 |
| R1 · 1k | B15, B18 |
| R2 · 10k | B20, B23 |
| R3 · 10k | B25, B28 |
| R4 · 10k | B30, B33 |
| R5 · 10k | B35, B38 |
| C1 · 100n | B40, B42 |
| C2 · 100n | B44, B46 |

### Schritt 2: Was gehört zusammen

Alle Anschlüsse eines Netzes müssen am Ende elektrisch verbunden sein. Das ist dieselbe Information wie im Schaltschema.

| Netz | Diese Anschlüsse verbinden |
|---|---|
| V33 | J1 Pin 1, J2 Pin 1, R1 Pin 1 |
| GND | J1 Pin 2, J2 Pin 3, Q1 Pin 1, R3 Pin 2, R5 Pin 2, C1 Pin 2, C2 Pin 2 |
| ADC34 | J1 Pin 3, R2 Pin 2, R3 Pin 1, C1 Pin 1 |
| ADC35 | J1 Pin 4, R4 Pin 2, R5 Pin 1, C2 Pin 1 |
| GATE | J2 Pin 2, Q1 Pin 2, R2 Pin 1 |
| DRAIN | Q1 Pin 3, R1 Pin 2, R4 Pin 1 |

### Schritt 3: Kabel stecken

Stecke diese 18 Kabel. Pins, die schon in derselben Reihe sitzen, brauchen keins. Prüfe nach jedem Netz den Durchgang bei abgeschalteter Quelle.

| Netz | Verbinde | Löcher |
|---|---|---|
| V33 | J1 Pin 1 mit J2 Pin 1 | A2 nach A7 |
| V33 | J2 Pin 1 mit R1 Pin 1 | C7 nach A15 |
| GND | J1 Pin 2 mit J2 Pin 3 | A3 nach A9 |
| GND | J2 Pin 3 mit Q1 Pin 1 | C9 nach A11 |
| GND | Q1 Pin 1 mit R3 Pin 2 | C11 nach A28 |
| GND | R3 Pin 2 mit R5 Pin 2 | C28 nach A38 |
| GND | R5 Pin 2 mit C1 Pin 2 | C38 nach A42 |
| GND | C1 Pin 2 mit C2 Pin 2 | C42 nach A46 |
| ADC34 | J1 Pin 3 mit R2 Pin 2 | A4 nach A23 |
| ADC34 | R2 Pin 2 mit R3 Pin 1 | C23 nach A25 |
| ADC34 | R3 Pin 1 mit C1 Pin 1 | C25 nach A40 |
| ADC35 | J1 Pin 4 mit R4 Pin 2 | A5 nach A33 |
| ADC35 | R4 Pin 2 mit R5 Pin 1 | C33 nach A35 |
| ADC35 | R5 Pin 1 mit C2 Pin 1 | C35 nach A44 |
| GATE | J2 Pin 2 mit Q1 Pin 2 | A8 nach A12 |
| GATE | Q1 Pin 2 mit R2 Pin 1 | C12 nach A20 |
| DRAIN | Q1 Pin 3 mit R1 Pin 2 | A13 nach A18 |
| DRAIN | R1 Pin 2 mit R4 Pin 1 | C18 nach A30 |

## Aufbau und erste Messung

1. Verbinde J1.1 mit 3V3, J1.2 mit GND, J1.3 mit GPIO34 und J1.4 mit GPIO35. Die GPIOs bleiben zunächst abgezogen. Lege die beiden Potienden an J2.1 und J2.3, den Schleifer an J2.2.
2. Stecke Q1 mit der bei deinem Typ bestätigten Folge Source, Gate, Drain ein. Drehe das Poti auf Masse. Versorge den ESP32 über USB. Miss V33 und beide Teilerausgänge. Selbst am oberen Anschlag sollen diese höchstens die halbe Versorgung zeigen.
3. Trenne USB, stecke die ADC-Leitungen ein und öffne Kennlinie/Kennlinie.ino. Trage den gemessenen Wert von V33 in Millivolt ein. Wähle das klassische ESP32-Board und lade die Datei.
4. Öffne den seriellen Monitor mit 115200 Baud und Zeilenende LF. Gib nach jeder kleinen Drehung m und Enter ein. Warte vor jeder Probe eine Sekunde. Kopiere die Kopfzeile und Daten in Calc. Wähle Semikolon als Trennzeichen und zeichne ein XY-Diagramm mit UGS_mV horizontal und ID_uA vertikal. Die CSV-Datei ist nur ein Rechenbeispiel.

??? example "Programm Kennlinie.ino anzeigen"
    Nicht auf einem ESP32 übersetzt oder getestet. Die Datei liegt auch im Paket.

    ```cpp
    // ESP32-WROOM-32, Arduino-ESP32. Nach dem Aufbau die Versorgung nachmessen.
    #include <Arduino.h>
    const float supply_mV = 3300.0f;
    float sample(int pin) {
      uint32_t sum = 0;
      analogReadMilliVolts(pin);
      for(int i=0;i<64;i++){sum += analogReadMilliVolts(pin); delay(2);}
      return sum/64.0f;
    }
    void setup(){
      Serial.begin(115200);
      analogReadResolution(12);
      analogSetAttenuation(ADC_11db);
      Serial.println("UGS_mV;UDS_mV;ID_uA;Kontrolle");
    }
    void loop(){
      if(!Serial.available()){delay(5);return;}
      if(Serial.read()!='m')return;
      float g = sample(34), d = sample(35);
      float id = (supply_mV-2*d)-2*d/20;
      Serial.printf("%.0f;%.0f;%.0f;%s\n",2*g,2*d,id,(g<150||d<150||g>1750||d>1750)?"nachmessen":"Bereich_OK");
    }
    ```

## Messprotokoll

| Messpunkt | Erwartung |
|---|---|
| Q1 gesperrt|R4 und R5 ziehen bereits Strom. Bei 3,3 V ergibt der Teiler mit R1 rund 3,14 V an DRAIN und 1,57 V an GPIO35. |
| Stromrechnung in mA bei Spannungen in V|I_D = (V33 − DRAIN) / 1 kΩ − DRAIN / 20 kΩ. Bei 2 V an DRAIN sind es 1,20 mA. |
| Grenzen|Maximal etwa 3,3 mA durch R1. Unter etwa 150 mV am ADC mit dem Multimeter nachmessen. Die Software markiert diesen Bereich. Kleine negative Rechenwerte bleiben als Messfehler sichtbar. |

Notiere Messwert, Einheit, Bezugspunkt und Abweichung in Messblatt.csv. Öffne die Datei in LibreOffice Calc mit UTF-8 und Semikolon als Trennzeichen.

## Fehlersuche

| Beobachtung | Nächster Prüfschritt |
|---|---|
| Kurve bleibt flach|Miss GATE direkt. Der 2N7000 kann bei 3,3 V noch schwach leiten. Prüfe Pinfolge und Poti, erhöhe die ESP32-Spannung nicht. |
| Strom im Sperrbereich deutlich ungleich null|Vergleiche die halbe Drainspannung mit dem ADC und kontrolliere die Widerstandswerte. Mittelung beseitigt keine systematische Abweichung. |

## Zum Weiterdenken

**Weshalb ist die Drainspannung ohne Q1 niedriger als V33?**

??? success "Lösung anzeigen"
    Der 20-kΩ-Messpfad bildet mit 1 kΩ einen Spannungsteiler. Ohne Korrektur würde man bei gesperrtem Transistor rund 157 µA zu viel angeben.

## Platine

Ansicht von oben mit oberer Kupferlage. Die untere Lage findest du im KiCad-Layout. Das quadratische Pad einer Stiftleiste bezeichnet Anschluss 1. Vor der Fertigung die tatsächlich beschafften Gehäuse prüfen. Die Widerstände haben 7,62 mm Raster und die Kondensatoren 5 mm Raster.

<figure markdown="span">
  ![Platinenansicht](../assets/images/fet/p04-platine.svg){ loading=lazy width=480 }
  <figcaption>Platine, Ansicht von oben</figcaption>
</figure>

Zurück zur [FET Werkstatt](fet-werkstatt.md#projekte) und zur [Übersicht der Freiwilligen Vertiefungen](vertiefungen.md).
