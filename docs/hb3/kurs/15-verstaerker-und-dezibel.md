---
description: "Verstärker und Dezibel: Verstärkung, Dämpfung und der Umgang mit dB einfach erklärt. Mit Rechenbeispielen und Übungen für HB3."
---

# Lektion 15: Verstärker und Dezibel

!!! abstract "Das lernst du in dieser Lektion"
    - Was ein Verstärker macht
    - Wie du Verstärkung und Dämpfung in dB angibst
    - Was Übersteuerung ist und was sie anrichtet

*Dauer: etwa 40 Minuten. Du brauchst einen Taschenrechner. Voraussetzung: [Lektion 14](14-schwingkreis-und-filter.md).*

## Der Verstärker

Ein **Verstärker** macht ein schwaches Signal grösser. Er braucht dazu Energie aus einer Stromversorgung. Aufbauen kann man ihn mit Transistoren (Lektion 12). Die Verstärkung ist das Verhältnis von Ausgang zu Eingang:

$$v = \frac{P_{aus}}{P_{ein}}$$

## Das Dezibel (dB)

Verhältnisse können riesig werden. Darum gibt man sie in **Dezibel (dB)** an. Das ist ein logarithmisches Mass:

$$a = 10 \cdot \log\frac{P_{aus}}{P_{ein}} \qquad\qquad a = 20 \cdot \log\frac{U_{aus}}{U_{ein}}$$

Beide Formeln stehen in der BAKOM-Formelsammlung. Die erste Formel gilt für **Leistungen**, die zweite für **Spannungen**. Ein positiver Wert ist eine Verstärkung, ein negativer eine **Dämpfung**.

Diese Werte solltest du auswendig kennen:

| dB | Leistungsfaktor | Spannungsfaktor |
| --- | --- | --- |
| 0 dB | 1 | 1 |
| 3 dB | 2 | etwa 1,4 |
| 6 dB | 4 | 2 |
| 10 dB | 10 | etwa 3,2 |
| 20 dB | 100 | 10 |
| 30 dB | 1 000 | etwa 32 |

Bei Dämpfung gelten dieselben Werte mit Minus: -3 dB halbiert die Leistung, -10 dB gibt ein Zehntel. Dezibel werden einfach **addiert**, wenn du Stufen hintereinander schaltest.

!!! example "Beispiel 1"
    Ein Verstärker macht aus 5 W am Eingang 50 W am Ausgang. Das ist Faktor 10, also **10 dB**.

!!! example "Beispiel 2"
    Ein Sender gibt 100 W ab. Ein Kabel dämpft um 3 dB. Am Ende kommen **50 W** an.

!!! example "Beispiel 3"
    Zwei Verstärkerstufen mit 10 dB und 6 dB: zusammen **16 dB**.

## Pegel in dBm

Ein dB-Wert ist immer ein **Verhältnis**. Will man eine **tatsächliche Leistung** in dB angeben, braucht man einen Bezug. Bei **dBm** ist das **1 mW**. 0 dBm sind also 1 mW. Man nennt das einen **absoluten Pegel**.

| Pegel | Leistung |
| --- | --- |
| -30 dBm | 1 µW |
| -10 dBm | 0,1 mW |
| 0 dBm | 1 mW |
| 10 dBm | 10 mW |
| 20 dBm | 100 mW |
| 30 dBm | 1 W |
| 40 dBm | 10 W |
| 50 dBm | 100 W |

- Eine Verstärkung oder Dämpfung in dB wird zum Pegel in dBm **addiert** oder abgezogen. Das Ergebnis bleibt in dBm.
- Zwei Pegel in dBm voneinander abgezogen ergeben einen Unterschied in **dB**.
- 3 dB mehr heisst doppelte Leistung, 10 dB mehr heisst zehnfache Leistung, genau wie vorher.

!!! example "Beispiel: 5 W in dBm"
    5 W sind 1 W mal 5. 1 W sind 30 dBm, ein Faktor 5 sind 7 dB (10 dB minus 3 dB). Also **37 dBm**.

!!! example "Beispiel: Sender, Kabel, Verstärker"
    Ein Sender liefert 10 dBm. Ein Verstärker bringt 20 dB. Danach dämpft ein Kabel um 3 dB.

    10 dBm + 20 dB - 3 dB = **27 dBm**. Das sind etwa 500 mW.

## Übersteuerung

Jeder Verstärker hat eine Grenze. Wird das Eingangssignal zu gross, kann der Ausgang nicht mehr mitfolgen. Das Signal wird abgeschnitten, es entstehen **Verzerrungen** und **Oberwellen**.

- Auf Sendung: das Signal wird breiter und stört Nachbarfrequenzen, ausserdem können Oberwellen auf andere Bänder gelangen
- Im Empfänger: ein starkes Signal übersteuert die Eingangsstufe, man hört Pfeifen, Brummen oder Geisterstationen

Gegenmittel: Eingangspegel oder Mikrofonverstärkung zurücknehmen und die Leistung nur so hoch wählen wie nötig.

!!! note "Merksatz"
    Verstärkung in dB: 3 dB ist doppelte Leistung, 10 dB ist zehnfache Leistung. Dezibel werden addiert.

!!! tip "Prüfungstipp"
    Achte, ob nach Leistung oder Spannung gefragt ist. 6 dB bedeuten vierfache Leistung, aber nur doppelte Spannung.

## Verzerrung und Klirrfaktor

Ein Verstärker soll das Signal nur **grösser** machen und nicht **verändern**. Ist seine Kennlinie nicht gerade oder wird er übersteuert, ändert sich die Kurvenform. Das Signal ist **verzerrt**.

Eine Verzerrung erzeugt **Oberwellen**. Das sind ganzzahlige Vielfache der Grundfrequenz. Der **Klirrfaktor** gibt an, **wie gross dieser Anteil** ist, in Prozent. Ein reiner Sinus hat 0 Prozent.

- **Kleiner** Klirrfaktor: sauberes Signal, geringe Verzerrung
- **Grosser** Klirrfaktor: starke Verzerrung, das Signal klingt rau

!!! example "Beispiel"
    Ein NF-Verstärker hat 1 Prozent Klirrfaktor, ein zweiter 10 Prozent. Der erste verzerrt viel weniger.

!!! note "Merksatz"
    Der Klirrfaktor sagt, wie gross die Verzerrungen eines Signals sind. Verzerrungen erzeugen Oberwellen.

!!! info "Alles auf einen Blick"
    Die Formeln für R, C und L in Reihe und parallel und die dB-Leiter stehen auf einer Seite: [Tafeln: Reihe, Parallel und Dezibel](../../technik/tafeln-reihe-parallel-db.md).

## Mini-Übung

1. Ein Verstärker macht aus 1 W am Eingang 100 W am Ausgang. Wie viele dB sind das?
2. Wie viel Leistung bleibt von 100 W nach 3 dB Dämpfung?
3. Wie viele dB entsprechen einer Spannungsverdopplung?
4. Zwei Stufen verstärken um 12 dB und 8 dB. Wie viele dB sind es zusammen?
5. Wie viele dBm sind 100 mW?
6. Was passiert bei Übersteuerung eines Senders?
7. Was sagt der Klirrfaktor eines Signals aus?

??? success "Resultate anzeigen"

    | Aufgabe | Resultat |
    | --- | --- |
    | 1 | Faktor 100, also 20 dB |
    | 2 | 50 W |
    | 3 | 6 dB |
    | 4 | 20 dB |
    | 5 | 20 dBm (0 dBm sind 1 mW, 10 dB mehr gibt 10 mW, 20 dB mehr gibt 100 mW) |
    | 6 | Das Signal wird verzerrt, es entstehen Oberwellen, das Signal wird breiter und kann stören |
    | 7 | Wie gross die Verzerrungen (der Anteil an Oberwellen) sind |

## Das Wichtigste in 3 Sätzen

- Ein Verstärker macht ein Signal grösser, die Verstärkung wird in dB angegeben.
- 3 dB sind doppelte, 10 dB zehnfache Leistung, die dB werden addiert.
- Übersteuerung verzerrt das Signal und erzeugt Oberwellen.

!!! tip "Noch mehr üben?"
    Zu diesem Thema (Dezibel) erzeugt dir die [Übungswerkstatt](../../technik/uebungswerkstatt.md?s=hb3&t=db) beliebig viele neue Aufgaben mit Lösungen, auch zum Ausdrucken.

    [:octicons-arrow-right-24: Aufgaben erzeugen](../../technik/uebungswerkstatt.md?s=hb3&t=db){ .md-button .md-button--primary .werkstatt }

**Weiter:** [Lektion 16: Oszillator und PLL](16-oszillator-und-pll.md)

---

*© 1984 bis 2026 Marcel Sauder aka FerienBSD. Lizenz: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.de). Du darfst die Inhalte teilen und bearbeiten, wenn du den Urheber nennst.*
