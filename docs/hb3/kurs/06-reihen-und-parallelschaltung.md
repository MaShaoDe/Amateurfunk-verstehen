---
description: "Reihen- und Parallelschaltung von Widerständen, Spannungsquellen, Innenwiderstand, Leerlauf und Kurzschluss. Mit Beispielen und Übungen für HB3."
---

# Lektion 6: Reihen- und Parallelschaltung

!!! abstract "Das lernst du in dieser Lektion"
    - Wie sich Strom und Spannung in der Reihenschaltung verhalten
    - Wie sich Strom und Spannung in der Parallelschaltung verhalten
    - Wie du den Gesamtwiderstand berechnest
    - Was Knoten und Maschen sind und wie du damit Ströme und Spannungen findest

*Dauer: etwa 70 Minuten. Du brauchst einen Taschenrechner. Voraussetzung: [Lektion 5](05-ohmsches-gesetz-und-leistung.md).*

## Die Reihenschaltung

Die Widerstände hängen hintereinander. Der Strom hat nur einen Weg und muss durch alle.

<div class="grafik" markdown="0"><svg role="img" aria-label="Reihenschaltung: Batterie mit den Widerständen R1 und R2 hintereinander" style="width:260px;height:auto;display:block;margin:1rem auto;" viewbox="0 0 260 160" xmlns="http://www.w3.org/2000/svg"><!-- battery --><line stroke="currentColor" stroke-width="3" x1="20" x2="20" y1="60" y2="100"></line><line stroke="currentColor" stroke-width="3" x1="30" x2="30" y1="70" y2="90"></line><text fill="currentColor" font-family="sans-serif" font-size="13" x="8" y="55">+</text><!-- wires --><line stroke="currentColor" stroke-width="2" x1="20" x2="20" y1="60" y2="20"></line><line stroke="currentColor" stroke-width="2" x1="20" x2="240" y1="20" y2="20"></line><line stroke="currentColor" stroke-width="2" x1="30" x2="30" y1="100" y2="140"></line><line stroke="currentColor" stroke-width="2" x1="30" x2="240" y1="140" y2="140"></line><line stroke="currentColor" stroke-width="2" x1="240" x2="240" y1="20" y2="140"></line><!-- R1 zigzag --><polyline fill="none" points="90,20 96,8 104,32 112,8 120,32 128,8 136,20" stroke="currentColor" stroke-width="2"></polyline><text fill="currentColor" font-family="sans-serif" font-size="15" text-anchor="middle" x="113" y="55">R1</text><!-- R2 zigzag --><polyline fill="none" points="160,20 166,8 174,32 182,8 190,32 198,8 206,20" stroke="currentColor" stroke-width="2"></polyline><text fill="currentColor" font-family="sans-serif" font-size="15" text-anchor="middle" x="183" y="55">R2</text><text fill="currentColor" font-family="sans-serif" font-size="15" x="0" y="85">V</text></svg></div>

- Der Strom ist überall gleich gross: I = I1 = I2
- Die Spannung teilt sich auf: U = U1 + U2
- Die Widerstände werden addiert:

$$R_{ges} = R_1 + R_2 + R_3 + \dots$$

!!! example "Beispiel"
    Drei Widerstände mit 10 Ω, 20 Ω und 30 Ω liegen in Reihe.

    R = 10 + 20 + 30 = **60 Ω**

!!! example "Beispiel: Spannungsteiler"
    An 12 V liegen 100 Ω und 200 Ω in Reihe.

    R = 100 + 200 = 300 Ω, I = 12 / 300 = **0,04 A** (40 mA)

    U1 = 100 · 0,04 = **4 V**, U2 = 200 · 0,04 = **8 V**. Zusammen ergibt das wieder die 12 V.

!!! note "Merksatz"
    In Reihe wird der Gesamtwiderstand immer **grösser** als jeder Einzelwiderstand.

## Die Parallelschaltung

Die Widerstände liegen nebeneinander. Der Strom kann sich auf mehrere Wege verteilen.

<div class="grafik" markdown="0"><svg role="img" aria-label="Parallelschaltung: Batterie mit den Widerständen R1 und R2 nebeneinander" style="width:220px;height:auto;display:block;margin:1rem auto;" viewbox="0 0 240 160" xmlns="http://www.w3.org/2000/svg"><!-- battery --><line stroke="currentColor" stroke-width="3" x1="20" x2="20" y1="65" y2="95"></line><line stroke="currentColor" stroke-width="3" x1="30" x2="30" y1="72" y2="88"></line><!-- top / bottom rails --><line stroke="currentColor" stroke-width="2" x1="20" x2="20" y1="65" y2="20"></line><line stroke="currentColor" stroke-width="2" x1="20" x2="210" y1="20" y2="20"></line><line stroke="currentColor" stroke-width="2" x1="30" x2="30" y1="95" y2="140"></line><line stroke="currentColor" stroke-width="2" x1="30" x2="210" y1="140" y2="140"></line><!-- branch R1 --><line stroke="currentColor" stroke-width="2" x1="90" x2="90" y1="20" y2="55"></line><polyline fill="none" points="90,55 78,61 102,69 78,77 102,85 78,93 90,99" stroke="currentColor" stroke-width="2"></polyline><line stroke="currentColor" stroke-width="2" x1="90" x2="90" y1="99" y2="140"></line><text fill="currentColor" font-family="sans-serif" font-size="15" text-anchor="middle" x="65" y="80">R1</text><!-- branch R2 --><line stroke="currentColor" stroke-width="2" x1="150" x2="150" y1="20" y2="55"></line><polyline fill="none" points="150,55 138,61 162,69 138,77 162,85 138,93 150,99" stroke="currentColor" stroke-width="2"></polyline><line stroke="currentColor" stroke-width="2" x1="150" x2="150" y1="99" y2="140"></line><text fill="currentColor" font-family="sans-serif" font-size="15" text-anchor="middle" x="180" y="80">R2</text><line stroke="currentColor" stroke-width="2" x1="150" x2="210" y1="20" y2="20"></line><line stroke="currentColor" stroke-width="2" x1="150" x2="210" y1="140" y2="140"></line><text fill="currentColor" font-family="sans-serif" font-size="15" x="0" y="85">V</text></svg></div>

- Die Spannung ist an allen gleich: U = U1 = U2
- Der Strom teilt sich auf: I = I1 + I2. Durch den kleineren Widerstand fliesst mehr Strom.
- Für zwei Widerstände gilt:

$$R_{ges} = \frac{R_1 \cdot R_2}{R_1 + R_2}$$

!!! example "Beispiel"
    Zwei Widerstände mit 30 Ω und 60 Ω liegen parallel.

    R = (30 · 60) / (30 + 60) = 1 800 / 90 = **20 Ω**

!!! example "Sonderfall: gleiche Widerstände"
    Zwei Widerstände mit je 100 Ω parallel ergeben die Hälfte: **50 Ω**. Bei drei gleichen ist es ein Drittel.

!!! note "Merksatz"
    Parallel wird der Gesamtwiderstand immer **kleiner** als der kleinste Einzelwiderstand.

## Die gemischte Schaltung

Oft kommen Reihe und parallel zusammen.

<div class="grafik" markdown="0"><svg role="img" aria-label="Gemischte Schaltung: R1 in Reihe zu R2 parallel R3, danach R4" style="width:300px;height:auto;display:block;margin:1rem auto;" viewbox="0 -14 320 174" xmlns="http://www.w3.org/2000/svg"><!-- battery --><line stroke="currentColor" stroke-width="3" x1="20" x2="20" y1="65" y2="95"></line><line stroke="currentColor" stroke-width="3" x1="30" x2="30" y1="72" y2="88"></line><line stroke="currentColor" stroke-width="2" x1="20" x2="20" y1="65" y2="20"></line><line stroke="currentColor" stroke-width="2" x1="20" x2="80" y1="20" y2="20"></line><line stroke="currentColor" stroke-width="2" x1="30" x2="30" y1="95" y2="140"></line><line stroke="currentColor" stroke-width="2" x1="30" x2="290" y1="140" y2="140"></line><!-- R1 in series (top left) --><polyline fill="none" points="80,20 86,8 94,32 102,8 110,32 118,8 126,20" stroke="currentColor" stroke-width="2"></polyline><text fill="currentColor" font-family="sans-serif" font-size="14" text-anchor="middle" x="103" y="4">R1</text><line stroke="currentColor" stroke-width="2" x1="126" x2="150" y1="20" y2="20"></line><!-- parallel block R2 / R3 --><line stroke="currentColor" stroke-width="2" x1="150" x2="150" y1="20" y2="55"></line><polyline fill="none" points="150,55 138,61 162,69 138,77 162,85 138,93 150,99" stroke="currentColor" stroke-width="2"></polyline><line stroke="currentColor" stroke-width="2" x1="150" x2="150" y1="99" y2="140"></line><text fill="currentColor" font-family="sans-serif" font-size="14" text-anchor="middle" x="122" y="80">R2</text><line stroke="currentColor" stroke-width="2" x1="210" x2="210" y1="20" y2="55"></line><polyline fill="none" points="210,55 198,61 222,69 198,77 222,85 198,93 210,99" stroke="currentColor" stroke-width="2"></polyline><line stroke="currentColor" stroke-width="2" x1="210" x2="210" y1="99" y2="140"></line><text fill="currentColor" font-family="sans-serif" font-size="14" text-anchor="middle" x="238" y="80">R3</text><line stroke="currentColor" stroke-width="2" x1="150" x2="210" y1="20" y2="20"></line><!-- R4 in series after the parallel block --><line stroke="currentColor" stroke-width="2" x1="210" x2="234" y1="20" y2="20"></line><polyline fill="none" points="234,20 240,8 248,32 256,8 264,32 272,8 280,20" stroke="currentColor" stroke-width="2"></polyline><text fill="currentColor" font-family="sans-serif" font-size="14" text-anchor="middle" x="257" y="4">R4</text><line stroke="currentColor" stroke-width="2" x1="280" x2="290" y1="20" y2="20"></line><line stroke="currentColor" stroke-width="2" x1="290" x2="290" y1="20" y2="140"></line><text fill="currentColor" font-family="sans-serif" font-size="15" x="0" y="85">V</text></svg></div>

So gehst du vor:

1. Suche eine Gruppe, die rein parallel oder rein in Reihe liegt
2. Berechne ihren Ersatzwiderstand
3. Ersetze die Gruppe gedanklich durch diesen einen Wert
4. Wiederhole, bis nur noch ein Widerstand übrig bleibt

!!! example "Beispiel"
    R1 = 10 Ω liegt in Reihe zu R2 und R3 mit je 20 Ω parallel.

    Parallelteil: 20 Ω parallel 20 Ω = 10 Ω. Gesamt: 10 + 10 = **20 Ω**

!!! tip "Prüfungstipp"
    Schätze zuerst: Parallel muss das Ergebnis kleiner sein als der kleinste Widerstand. Wenn dein Resultat grösser ist, hast du dich verrechnet.

## Knoten und Masche: warum das so ist

Zwei einfache Regeln erklären alles in dieser Lektion. Sie heissen **Kirchhoffsche Regeln**. Du kennst sie schon, nur ohne Namen. Mit ihnen kannst du jede Schaltung kontrollieren.

### Die Knotenregel: der Strom

Ein **Knoten** ist ein Punkt, an dem sich Leitungen treffen. Strom geht nicht verloren und entsteht nicht aus dem Nichts. Darum gilt:

!!! note "Knotenregel"
    Was in einen Knoten hineinfliesst, fliesst auch wieder hinaus. Die Summe der zufliessenden Ströme ist gleich der Summe der abfliessenden Ströme.

<div class="grafik" markdown="0"><svg role="img" aria-label="Knoten mit vier Leitungen: 3 A und 2 A fliessen hinein, 4 A und I4 fliessen heraus" style="width:300px;max-width:100%;height:auto;display:block;margin:1rem auto;" viewbox="0 0 300 200" xmlns="http://www.w3.org/2000/svg"><line stroke="currentColor" stroke-width="2" x1="20" x2="280" y1="100" y2="100"></line><line stroke="currentColor" stroke-width="2" x1="150" x2="150" y1="10" y2="190"></line><circle cx="150" cy="100" r="7" fill="currentColor"></circle><line stroke="currentColor" stroke-width="2.5" x1="50" x2="105" y1="100" y2="100"></line><polygon fill="currentColor" points="105,100 96.0,104.3 96.0,95.7"></polygon><text fill="currentColor" font-family="sans-serif" font-size="15" text-anchor="middle" x="78" y="86">3 A</text><line stroke="currentColor" stroke-width="2.5" x1="150" x2="150" y1="30" y2="78"></line><polygon fill="currentColor" points="150,78 145.7,69.0 154.3,69.0"></polygon><text fill="currentColor" font-family="sans-serif" font-size="15" text-anchor="start" x="172" y="58">2 A</text><line stroke="currentColor" stroke-width="2.5" x1="195" x2="250" y1="100" y2="100"></line><polygon fill="currentColor" points="250,100 241.0,104.3 241.0,95.7"></polygon><text fill="currentColor" font-family="sans-serif" font-size="15" text-anchor="middle" x="222" y="86">4 A</text><line stroke="currentColor" stroke-width="2.5" x1="150" x2="150" y1="122" y2="175"></line><polygon fill="currentColor" points="150,175 145.7,166.0 154.3,166.0"></polygon><text fill="currentColor" font-family="sans-serif" font-size="15" text-anchor="start" x="160" y="158">I4 = ?</text></svg></div>

!!! example "Beispiel: ein Strom fehlt"
    In den Knoten fliessen 3 A und 2 A hinein. Heraus fliessen 4 A und der unbekannte Strom I4.

    Hinein: 3 A + 2 A = 5 A. Heraus muss auch 5 A sein. Also I4 = 5 A − 4 A = **1 A**.

### Der Strom teilt sich auf

Im Knoten vor einer Parallelschaltung teilt sich der Strom. An allen parallelen Widerständen liegt **dieselbe Spannung**. Darum fliesst durch den kleineren Widerstand mehr Strom.

<div class="grafik" markdown="0"><svg role="img" aria-label="Stromteilung: 1 A fliesst in zwei parallele Widerstände mit 10 Ω und 5 Ω" style="width:400px;max-width:100%;height:auto;display:block;margin:1rem auto;" viewbox="0 0 360 190" xmlns="http://www.w3.org/2000/svg"><line stroke="currentColor" stroke-width="2" x1="40" x2="330" y1="40" y2="40"></line><line stroke="currentColor" stroke-width="2" x1="40" x2="330" y1="160" y2="160"></line><line stroke="currentColor" stroke-width="2" x1="40" x2="40" y1="40" y2="90"></line><line stroke="currentColor" stroke-width="2" x1="40" x2="40" y1="110" y2="160"></line><line stroke="currentColor" stroke-width="3" x1="30" x2="50" y1="95" y2="95"></line><line stroke="currentColor" stroke-width="3" x1="35" x2="45" y1="105" y2="105"></line><text fill="currentColor" font-family="sans-serif" font-size="14" text-anchor="start" x="58" y="91">+</text><line stroke="currentColor" stroke-width="2" x1="120" x2="120" y1="40" y2="81"></line><polyline fill="none" stroke="currentColor" stroke-width="2" points="120,81.0 110,87.0 130,97.0 110,107.0 130,117.0 110,123.0 120,129.0"></polyline><line stroke="currentColor" stroke-width="2" x1="120" x2="120" y1="129" y2="160"></line><line stroke="currentColor" stroke-width="2" x1="250" x2="250" y1="40" y2="81"></line><polyline fill="none" stroke="currentColor" stroke-width="2" points="250,81.0 240,87.0 260,97.0 240,107.0 260,117.0 240,123.0 250,129.0"></polyline><line stroke="currentColor" stroke-width="2" x1="250" x2="250" y1="129" y2="160"></line><line stroke="currentColor" stroke-width="2" x1="330" x2="330" y1="40" y2="160"></line><circle cx="120" cy="40" r="5" fill="currentColor"></circle><circle cx="250" cy="40" r="5" fill="currentColor"></circle><circle cx="120" cy="160" r="5" fill="currentColor"></circle><circle cx="250" cy="160" r="5" fill="currentColor"></circle><line stroke="currentColor" stroke-width="2.5" x1="60" x2="100" y1="28" y2="28"></line><polygon fill="currentColor" points="100,28 91.0,32.3 91.0,23.7"></polygon><text fill="currentColor" font-family="sans-serif" font-size="15" text-anchor="middle" x="80" y="18">I = 1 A</text><line stroke="currentColor" stroke-width="2" x1="120" x2="120" y1="50" y2="74"></line><polygon fill="currentColor" points="120,74 115.7,65.0 124.3,65.0"></polygon><text fill="currentColor" font-family="sans-serif" font-size="14" text-anchor="start" x="132" y="66">I1</text><line stroke="currentColor" stroke-width="2" x1="250" x2="250" y1="50" y2="74"></line><polygon fill="currentColor" points="250,74 245.7,65.0 254.3,65.0"></polygon><text fill="currentColor" font-family="sans-serif" font-size="14" text-anchor="start" x="262" y="66">I2</text><text fill="currentColor" font-family="sans-serif" font-size="14" text-anchor="start" x="136" y="110">R1 = 10 Ω</text><text fill="currentColor" font-family="sans-serif" font-size="14" text-anchor="start" x="266" y="110">R2 = 5 Ω</text></svg></div>

!!! example "Beispiel: 1 A teilt sich auf 10 Ω und 5 Ω auf"
    1 A fliesst in zwei parallele Widerstände mit 10 Ω und 5 Ω. So rechnest du:

    1. Gesamtwiderstand: R = (10 · 5) / (10 + 5) = 50 / 15 = 3,33 Ω
    2. Gemeinsame Spannung: U = R · I = 3,33 Ω · 1 A = 3,33 V
    3. Strom durch R1: I1 = U / R1 = 3,33 V / 10 Ω = **0,33 A**
    4. Strom durch R2: I2 = U / R2 = 3,33 V / 5 Ω = **0,67 A**
    5. Kontrolle mit der Knotenregel: 0,33 A + 0,67 A = 1 A. Das stimmt.

    Der 5-Ω-Widerstand ist halb so gross und bekommt darum doppelt so viel Strom.

!!! example "Beispiel: drei Widerstände parallel"
    Wieder fliesst 1 A hinein, nun in 10 Ω, 20 Ω und 20 Ω parallel.

    Gesamtwiderstand: 1/R = 1/10 + 1/20 + 1/20 = 0,2 und damit R = 5 Ω. Spannung: U = 5 Ω · 1 A = 5 V.

    Ströme: I1 = 5 / 10 = **0,5 A**, I2 = 5 / 20 = **0,25 A**, I3 = 5 / 20 = **0,25 A**. Zusammen sind das wieder 1 A.

### Die Maschenregel: die Spannung

Eine **Masche** ist ein geschlossener Weg durch die Schaltung, der wieder am Anfang ankommt. Das ist wie eine Wanderung im Kreis: Du steigst auf und ab, am Ende bist du auf derselben Höhe. Die Quelle hebt die Spannung an, die Widerstände verbrauchen sie wieder.

!!! note "Maschenregel"
    Die Spannung der Quelle ist gleich der Summe der Spannungen an den Widerständen in der Masche.

<div class="grafik" markdown="0"><svg role="img" aria-label="Reihenschaltung als Masche: 15 V Quelle, 5 Ω und 10 Ω, Umlauf im Uhrzeigersinn" style="width:330px;max-width:100%;height:auto;display:block;margin:1rem auto;" viewbox="0 0 330 180" xmlns="http://www.w3.org/2000/svg"><line stroke="currentColor" stroke-width="2" x1="40" x2="96" y1="30" y2="30"></line><line stroke="currentColor" stroke-width="2" x1="144" x2="196" y1="30" y2="30"></line><line stroke="currentColor" stroke-width="2" x1="244" x2="290" y1="30" y2="30"></line><line stroke="currentColor" stroke-width="2" x1="40" x2="290" y1="150" y2="150"></line><line stroke="currentColor" stroke-width="2" x1="290" x2="290" y1="30" y2="150"></line><line stroke="currentColor" stroke-width="2" x1="40" x2="40" y1="30" y2="85"></line><line stroke="currentColor" stroke-width="2" x1="40" x2="40" y1="105" y2="150"></line><line stroke="currentColor" stroke-width="3" x1="30" x2="50" y1="95" y2="95"></line><line stroke="currentColor" stroke-width="3" x1="35" x2="45" y1="105" y2="105"></line><text fill="currentColor" font-family="sans-serif" font-size="14" text-anchor="start" x="58" y="91">+</text><polyline fill="none" stroke="currentColor" stroke-width="2" points="96.0,30 102.0,20 112.0,40 122.0,20 132.0,40 138.0,20 144.0,30"></polyline><polyline fill="none" stroke="currentColor" stroke-width="2" points="196.0,30 202.0,20 212.0,40 222.0,20 232.0,40 238.0,20 244.0,30"></polyline><text fill="currentColor" font-family="sans-serif" font-size="14" text-anchor="middle" x="120" y="64">R1 = 5 Ω</text><text fill="currentColor" font-family="sans-serif" font-size="14" text-anchor="middle" x="220" y="64">R2 = 10 Ω</text><text fill="currentColor" font-family="sans-serif" font-size="14" text-anchor="middle" font-weight="bold" x="120" y="84">U1 = 5 V</text><text fill="currentColor" font-family="sans-serif" font-size="14" text-anchor="middle" font-weight="bold" x="220" y="84">U2 = 10 V</text><text fill="currentColor" font-family="sans-serif" font-size="14" text-anchor="start" font-weight="bold" x="76" y="128">U = 15 V</text><text fill="currentColor" font-family="sans-serif" font-size="34" text-anchor="middle" x="165" y="125">↻</text><text fill="currentColor" font-family="sans-serif" font-size="13" text-anchor="middle" x="165" y="146">Umlauf</text></svg></div>

!!! example "Beispiel: 5 Ω und 10 Ω in Reihe"
    An 15 V liegen 5 Ω und 10 Ω in Reihe.

    1. Gesamtwiderstand: R = 5 + 10 = 15 Ω
    2. Strom: I = U / R = 15 V / 15 Ω = **1 A**. Er ist überall gleich.
    3. Spannung an R1: U1 = 5 Ω · 1 A = **5 V**
    4. Spannung an R2: U2 = 10 Ω · 1 A = **10 V**
    5. Kontrolle mit der Maschenregel: 5 V + 10 V = 15 V. Das ist genau die Quellenspannung.

    Die Spannung teilt sich im Verhältnis der Widerstände auf: 5 Ω zu 10 Ω ist 1 zu 2, und 5 V zu 10 V ist auch 1 zu 2.

!!! tip "Merke dir den Unterschied"
    **Knoten** gehören zu den **Strömen**: hinein gleich hinaus. **Maschen** gehören zu den **Spannungen**: Quelle gleich Summe der Abfälle. Wenn eine der beiden Regeln nicht aufgeht, hast du dich verrechnet.

## Die Spannungsquelle

Eine **Spannungsquelle** liefert eine Spannung, zum Beispiel eine Batterie, ein Akku, ein Netzgerät oder eine Solarzelle. Eine ideale Quelle hält ihre Spannung konstant, egal wie viel Strom fliesst.

Eine echte Quelle hat einen **Innenwiderstand R<sub>i</sub>**. Du kannst sie dir als ideale Quelle mit einem Widerstand in Reihe vorstellen.

- **Leerlauf:** Es fliesst kein Strom. Die Klemmenspannung ist gleich der Leerlaufspannung.
- **Belastung:** Es fliesst Strom I. Am Innenwiderstand fällt die Spannung I · R<sub>i</sub> ab. Die Klemmenspannung sinkt.
- **Kurzschluss:** Die Klemmen sind direkt verbunden. Es fliesst ein sehr grosser Strom, nur der Innenwiderstand begrenzt ihn. Das kann gefährlich werden, darum gehört eine Sicherung in die Zuleitung.

!!! example "Beispiel"
    Eine Quelle hat im Leerlauf 12,0 V. Bei 2 A sinkt die Klemmenspannung auf 11,6 V.

    Spannungsabfall im Inneren: 12,0 − 11,6 = 0,4 V. R<sub>i</sub> = 0,4 / 2 = **0,2 Ω**

Eine **Stromquelle** ist das Gegenstück: Sie hält den **Strom** konstant, unabhängig von der angeschlossenen Last. Das kommt vor allem in elektronischen Schaltungen vor, zum Beispiel bei LED-Treibern. Eine Batterie ist normalerweise eine Spannungsquelle.

### Batterien und Akkus

Eine Batterie wandelt chemische Energie in elektrische um. Ein Akku ist wiederaufladbar. Packs bestehen aus mehreren Zellen.

- **Zellen in Reihe:** Die Spannungen addieren sich. 4 Zellen mit je 1,5 V ergeben **6 V**.
- **Zellen parallel:** Die Spannung bleibt gleich, die Kapazität und die mögliche Stromabgabe werden grösser.

Auf Akkus stehen zwei Angaben:

- **Ah (Amperestunden):** Ladungsmenge. 5 Ah können 5 A während 1 Stunde oder 1 A während 5 Stunden liefern.
- **Wh (Wattstunden):** Energiemenge. Es gilt W = U · Ah.

!!! example "Beispiel"
    Ein Akku mit 12 V und 5 Ah enthält W = 12 · 5 = **60 Wh**.

!!! info "Alles auf einen Blick"
    Die Formeln für R, C und L in Reihe und parallel und die dB-Leiter stehen auf einer Seite: [Tafeln: Reihe, Parallel und Dezibel](../../technik/tafeln-reihe-parallel-db.md).

## Mini-Übung

1. Widerstände mit 47 Ω, 100 Ω und 220 Ω liegen in Reihe. Wie gross ist der Gesamtwiderstand?
2. An 12 V liegen 10 Ω und 20 Ω in Reihe. Wie gross ist der Strom?
3. Zwei Widerstände mit je 100 Ω liegen parallel. Wie gross ist der Gesamtwiderstand?
4. 12 Ω und 4 Ω liegen parallel. Wie gross ist der Gesamtwiderstand?
5. An 12 V liegen zwei Widerstände mit je 12 Ω parallel. Wie gross ist der Gesamtstrom?
6. Eine Quelle hat 12,0 V im Leerlauf und 11,5 V bei 1 A Belastung. Wie gross ist der Innenwiderstand?
7. Vier Zellen mit je 1,2 V liegen in Reihe. Wie gross ist die Gesamtspannung?
8. Ein Akku hat 12 V und 7 Ah. Wie viele Wattstunden sind das?
9. Was hält eine Stromquelle konstant?
10. In einen Knoten fliessen 4 A und 1 A hinein. Heraus fliessen 2 A und ein weiterer Strom. Wie gross ist dieser Strom?
11. 1 A fliesst in eine Parallelschaltung mit 10 Ω und 5 Ω. Wie gross sind die beiden Zweigströme?
12. An 15 V liegen 5 Ω und 10 Ω in Reihe. Welche Spannung liegt an jedem Widerstand?
13. Eine Quelle hat 12 V. An R1 in Reihe liegen 7 V. Welche Spannung liegt an R2?

??? success "Resultate anzeigen"

    | Aufgabe | Resultat |
    | --- | --- |
    | 1 | R = 47 + 100 + 220 = 367 Ω |
    | 2 | R = 30 Ω, I = 12 / 30 = 0,4 A |
    | 3 | R = 100 / 2 = 50 Ω |
    | 4 | R = (12 · 4) / (12 + 4) = 48 / 16 = 3 Ω |
    | 5 | Jeder Zweig: 12 / 12 = 1 A, gesamt 2 A |
    | 6 | R<sub>i</sub> = 0,5 / 1 = 0,5 Ω |
    | 7 | 4 · 1,2 = 4,8 V |
    | 8 | 12 · 7 = 84 Wh |
    | 9 | den Strom |
    | 10 | 4 A + 1 A = 5 A hinein, also 5 A − 2 A = 3 A |
    | 11 | R = 3,33 Ω, U = 3,33 V, I1 = 0,33 A, I2 = 0,67 A |
    | 12 | I = 1 A, U1 = 5 V, U2 = 10 V |
    | 13 | 12 V − 7 V = 5 V |

## Das Wichtigste in 3 Sätzen

- In Reihe ist der Strom gleich, die Spannung teilt sich auf, die Widerstände addieren sich.
- Parallel ist die Spannung gleich, der Strom teilt sich auf, der Gesamtwiderstand wird kleiner.
- Gemischte Schaltungen löst du Schritt für Schritt von innen nach aussen, und mit Knotenregel (Ströme) und Maschenregel (Spannungen) kontrollierst du das Resultat.

Zum Üben gibt es das [Übungsblatt zu Spannung, Strom, Widerstand und Leistung](../../technik/uebungsblatt-spannung-strom-widerstand-leistung.md).

!!! tip "Noch mehr üben?"
    Zu diesem Thema (Reihen- und Parallelschaltung) erzeugt dir die [Übungswerkstatt](../../technik/uebungswerkstatt.md?s=hb3&t=schaltung) beliebig viele neue Aufgaben mit Lösungen, auch zum Ausdrucken.

    [:octicons-arrow-right-24: Aufgaben erzeugen](../../technik/uebungswerkstatt.md?s=hb3&t=schaltung){ .md-button .md-button--primary .werkstatt }

    Knoten und Maschen üben: [:octicons-arrow-right-24: Kirchhoffsche Regeln](../../technik/uebungswerkstatt.md?s=hb3&t=kirchhoff){ .md-button .werkstatt }

**Weiter:** [Lektion 7: Gleichstrom und Wechselstrom](07-gleichstrom-und-wechselstrom.md)

---

*© 1984 bis 2026 Marcel Sauder aka FerienBSD. Lizenz: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.de). Du darfst die Inhalte teilen und bearbeiten, wenn du den Urheber nennst.*
