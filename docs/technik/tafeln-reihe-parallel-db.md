---
title: "Tafeln: Reihe, Parallel und Dezibel"
description: "Merktafeln für R, C und L in Reihe und parallel, dazu die Dezibel-Leiter, Pegel in dBm und dBu, ppm und Rechentricks, für HB3 und HB9."
---

# Tafeln: Reihe, Parallel und Dezibel

Drei Dinge musst du in der Prüfung blitzschnell können: Bauteile zusammenfassen, Dezibel und Pegel umrechnen und mit ppm rechnen. Diese Seite gibt dir beides als Tafel zum Nachschlagen. Sie gilt für HB3 und HB9.

!!! abstract "Das lernst du hier"
    - Wie **R, C und L** in Reihe und parallel zusammengefasst werden
    - Wo sich **C** anders verhält als R und L
    - Die **dB-Leiter** mit den Faktoren für Leistung und Spannung
    - Wie du mit **3 dB und 10 dB** fast jeden Wert im Kopf findest
    - Was **dBm** und **dBu** bedeuten und wie du Pegel rechnest
    - Wie du mit **ppm** die Frequenzabweichung berechnest

## 1. R, C und L zusammenfassen

Die Formel für «Summe» und die Formel für «Produkt durch Summe» kommen bei allen drei Bauteilen vor. Nur die Zuordnung ist verschieden.

| Bauteil | In Reihe | Parallel |
|---|---|---|
| Widerstand R | R = R1 + R2 | R = (R1 · R2) / (R1 + R2) |
| Spule L | L = L1 + L2 | L = (L1 · L2) / (L1 + L2) |
| Kondensator C | C = (C1 · C2) / (C1 + C2) | C = C1 + C2 |

!!! tip "Merkhilfe"
    **R und L verhalten sich gleich.** Der Kondensator macht es **umgekehrt**. Bei R und L in Reihe wird addiert, bei C parallel wird addiert.

Die Spulen-Zeile gilt, wenn sich die Spulen nicht gegenseitig beeinflussen (kein gemeinsames Magnetfeld).

### Probe ohne Rechnen

Prüfe dein Resultat mit der Schätzregel. Sie funktioniert bei allen drei Bauteilen:

- Wird **addiert**, ist das Ergebnis **grösser** als jeder Einzelwert.
- Gilt **Produkt durch Summe**, ist das Ergebnis **kleiner** als der kleinste Einzelwert.

!!! example "Beispiel: R parallel"
    30 Ω parallel 60 Ω: (30 · 60) / (30 + 60) = 1 800 / 90 = **20 Ω**. Das ist kleiner als 30 Ω. Passt.

!!! example "Beispiel: C in Reihe"
    10 nF in Reihe mit 40 nF: (10 · 40) / (10 + 40) = 400 / 50 = **8 nF**. Das ist kleiner als 10 nF. Passt.

!!! example "Beispiel: L in Reihe"
    2 µH in Reihe mit 3 µH: 2 + 3 = **5 µH**. Das ist grösser als 3 µH. Passt.

!!! note "Sonderfall: gleiche Werte"
    Zwei gleiche Werte, die «Produkt durch Summe» ergeben, halbieren sich. Zwei Widerstände mit je 100 Ω parallel ergeben 50 Ω, zwei Kondensatoren mit je 100 nF in Reihe ergeben 50 nF.

## 2. Die dB-Leiter

Dezibel (dB) geben ein Verhältnis an. Sie werden **addiert**, Faktoren würden multipliziert. Genau darum rechnet man in dB.

<div class="grafik" markdown="0"><svg role="img" aria-label="Dezibel-Leiter: 0 dB Faktor 1, 3 dB Faktor 2, 6 dB Faktor 4, 10 dB Faktor 10, 20 dB Faktor 100, 30 dB Faktor 1000 bei der Leistung" style="width:520px;max-width:100%;height:auto;display:block;margin:1rem auto;" viewBox="0 0 520 230" xmlns="http://www.w3.org/2000/svg"><text fill="currentColor" font-family="sans-serif" font-size="13" font-weight="bold" x="10" y="22">Leistung</text><line stroke="currentColor" stroke-width="2" x1="40" x2="500" y1="60" y2="60"/><g stroke="currentColor" stroke-width="2"><line x1="40" x2="40" y1="50" y2="70"/><line x1="130" x2="130" y1="50" y2="70"/><line x1="220" x2="220" y1="50" y2="70"/><line x1="310" x2="310" y1="50" y2="70"/><line x1="400" x2="400" y1="50" y2="70"/><line x1="490" x2="490" y1="50" y2="70"/></g><g fill="currentColor" font-family="sans-serif" font-size="14" text-anchor="middle"><text x="40" y="42" font-weight="bold">0 dB</text><text x="130" y="42" font-weight="bold">3 dB</text><text x="220" y="42" font-weight="bold">6 dB</text><text x="310" y="42" font-weight="bold">10 dB</text><text x="400" y="42" font-weight="bold">20 dB</text><text x="490" y="42" font-weight="bold">30 dB</text><text x="40" y="92">× 1</text><text x="130" y="92">× 2</text><text x="220" y="92">× 4</text><text x="310" y="92">× 10</text><text x="400" y="92">× 100</text><text x="490" y="92">× 1 000</text></g><text fill="currentColor" font-family="sans-serif" font-size="13" font-weight="bold" x="10" y="140">Spannung</text><line stroke="currentColor" stroke-width="2" x1="40" x2="500" y1="178" y2="178"/><g stroke="currentColor" stroke-width="2"><line x1="40" x2="40" y1="168" y2="188"/><line x1="130" x2="130" y1="168" y2="188"/><line x1="220" x2="220" y1="168" y2="188"/><line x1="310" x2="310" y1="168" y2="188"/><line x1="400" x2="400" y1="168" y2="188"/><line x1="490" x2="490" y1="168" y2="188"/></g><g fill="currentColor" font-family="sans-serif" font-size="14" text-anchor="middle"><text x="40" y="160" font-weight="bold">0 dB</text><text x="130" y="160" font-weight="bold">3 dB</text><text x="220" y="160" font-weight="bold">6 dB</text><text x="310" y="160" font-weight="bold">10 dB</text><text x="400" y="160" font-weight="bold">20 dB</text><text x="490" y="160" font-weight="bold">40 dB</text><text x="40" y="210">× 1</text><text x="130" y="210">× 1,4</text><text x="220" y="210">× 2</text><text x="310" y="210">× 3,2</text><text x="400" y="210">× 10</text><text x="490" y="210">× 100</text></g></svg></div>

Die gleiche Leiter als Tabelle. Bei Dämpfung (Minus) wird der Faktor zum Kehrwert.

| dB | Leistung (Faktor) | Spannung (Faktor) | Mit Minus (Dämpfung) |
|---:|---:|---:|---|
| 0 dB | 1 | 1 | 1 |
| 1 dB | 1,26 | 1,12 | 0,79 |
| 3 dB | 2 | 1,4 | halbe Leistung |
| 6 dB | 4 | 2 | ein Viertel Leistung |
| 10 dB | 10 | 3,2 | ein Zehntel Leistung |
| 20 dB | 100 | 10 | ein Hundertstel Leistung |
| 30 dB | 1 000 | 32 | ein Tausendstel Leistung |
| 40 dB | 10 000 | 100 | ein Zehntausendstel Leistung |

!!! warning "Leistung oder Spannung?"
    Bei der **Leistung** gelten die Werte der Tabelle direkt. Bei der **Spannung** zählt der Faktor im Quadrat: 6 dB sind vierfache Leistung, aber nur **doppelte Spannung**. Achte in der Aufgabe auf das Wort «Leistung» oder «Spannung».

## 3. Rechentricks mit 3 dB und 10 dB

Du brauchst nur zwei Bausteine: **3 dB = × 2** und **10 dB = × 10**. Alles andere setzt du zusammen. Die dB addierst du, die Faktoren multiplizierst du.

| Wert | Zerlegt | Leistungsfaktor |
|---:|---|---:|
| 6 dB | 3 + 3 | 2 · 2 = 4 |
| 9 dB | 3 + 3 + 3 | 2 · 2 · 2 = 8 |
| 13 dB | 10 + 3 | 10 · 2 = 20 |
| 16 dB | 10 + 3 + 3 | 10 · 2 · 2 = 40 |
| 7 dB | 10 − 3 | 10 / 2 = 5 |
| 17 dB | 20 − 3 | 100 / 2 = 50 |

!!! example "Beispiel: Kabel und Verstärker"
    Ein Sender gibt 100 W ab. Das Kabel dämpft um 3 dB, danach folgt ein Verstärker mit 6 dB.

    Insgesamt: −3 dB + 6 dB = **+3 dB**. Das ist doppelte Leistung, also **200 W**.

!!! example "Beispiel: 13 dB"
    Ein Verstärker hat 13 dB Verstärkung. Eingang 2 W.

    13 dB = 10 dB + 3 dB = × 10 und × 2 = × 20. Ausgang: 2 W · 20 = **40 W**.

!!! example "Beispiel: von Faktor zu dB"
    Ein Signal wird von 1 W auf 400 W verstärkt. Faktor 400 = 4 · 100 = 6 dB + 20 dB = **26 dB**.

!!! tip "Prüfungstipp"
    Zerlege jede dB-Zahl in 10er und 3er (auch mit Minus). Dann brauchst du keinen Taschenrechner. Kontrolle: Bei Verstärkung muss der Faktor grösser als 1 sein, bei Dämpfung kleiner als 1.

## 4. Pegel in dBm und dBu

Ein Pegel ist ein dB-Wert mit festem Bezug. Bei **dBm** ist der Bezug **1 mW**, bei **dBu** ist er **775 mV** (das ist 1 mW an 600 Ω).

| dBm | Leistung |
|---:|---|
| -30 dBm | 1 µW |
| -10 dBm | 0,1 mW |
| 0 dBm | 1 mW |
| 10 dBm | 10 mW |
| 20 dBm | 100 mW |
| 27 dBm | etwa 500 mW |
| 30 dBm | 1 W |
| 37 dBm | etwa 5 W |
| 40 dBm | 10 W |
| 47 dBm | etwa 50 W |
| 50 dBm | 100 W |

- Pegel in dBm plus Verstärkung in dB ergibt wieder einen Pegel in dBm.
- Zwei Pegel in dBm voneinander abgezogen ergeben dB.
- Bei dBu gilt die Spannungsformel: 20 dBu sind Faktor 10, also 7,75 V.
- An 50 Ω: Leistung aus P = U² / R, danach in dBm umrechnen. 1 V an 50 Ω sind 20 mW, also 13 dBm.

!!! example "Beispiel"
    100 W sind 50 dBm. Ein Kabel mit 3 dB Dämpfung lässt 47 dBm durch. Das sind etwa **50 W**.

## 5. ppm: Frequenzabweichung

1 ppm ist ein Millionstel. Mit der Frequenz in **MHz** gilt: **Abweichung in Hz = Frequenz in MHz mal ppm**.

| Frequenz | Genauigkeit | Abweichung |
|---:|---:|---:|
| 14 MHz | 5 ppm | 70 Hz |
| 28,1 MHz | 8 ppm | etwa 225 Hz |
| 144 MHz | 2,5 ppm | 360 Hz |
| 432 MHz | 1 ppm | 432 Hz |

!!! note "Merke"
    Gleiche ppm geben bei höherer Frequenz mehr Hertz. 1 ppm entspricht 0,0001 Prozent.

## Mini-Übung

1. Zwei Spulen mit 4 µH und 12 µH liegen in Reihe. Wie gross ist L?
2. Zwei Kondensatoren mit 30 nF und 60 nF liegen in Reihe. Wie gross ist C?
3. Zwei Kondensatoren mit 30 nF und 60 nF liegen parallel. Wie gross ist C?
4. Welcher Leistungsfaktor gehört zu 16 dB?
5. 50 W gehen durch ein Kabel mit 10 dB Dämpfung. Wie viel Leistung kommt an?
6. Welchem Spannungsfaktor entsprechen 20 dB?
7. Wie viele dBm sind 5 W?
8. Eine Stufe liefert 20 dBm, ein Kabel dämpft 10 dB. Wie viele dBm bleiben, und welche Leistung ist das?
9. Ein Quarz hat ±5 ppm. Wie gross ist die Abweichung bei 14 MHz?

??? success "Lösungen"
    1. 16 µH (addieren)
    2. (30 · 60) / (30 + 60) = 1 800 / 90 = 20 nF
    3. 90 nF (addieren)
    4. 16 dB = 10 + 3 + 3, also 10 · 2 · 2 = Faktor 40
    5. 10 dB Dämpfung heisst ein Zehntel, also 5 W
    6. Faktor 10
    7. 37 dBm (30 dBm für 1 W, dazu 7 dB für Faktor 5)
    8. 10 dBm, das sind 10 mW
    9. 14 · 5 = 70 Hz

!!! tip "Noch mehr üben?"
    Die Übungswerkstatt erzeugt dir beliebig viele Aufgaben mit Lösungen:

    [:octicons-arrow-right-24: Schaltungen und Dezibel üben](uebungswerkstatt.md){ .md-button .md-button--primary .werkstatt }

    Ausführlich erklärt: [Lektion 6: Reihen- und Parallelschaltung](../hb3/kurs/06-reihen-und-parallelschaltung.md), [Lektion 9: Kondensator](../hb3/kurs/09-kondensator.md), [Lektion 10: Spule](../hb3/kurs/10-spule.md) und [Lektion 15: Verstärker und Dezibel](../hb3/kurs/15-verstaerker-und-dezibel.md).

---

*© 1984 bis 2026 Marcel Sauder aka FerienBSD. Lizenz: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.de). Du darfst die Inhalte teilen und bearbeiten, wenn du den Urheber nennst.*
