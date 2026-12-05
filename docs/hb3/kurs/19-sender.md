---
description: "Der Sender: Aufbau, Endstufe, Filter und Regelung (ALC) von Amateurfunksendern. Verständlich erklärt, mit Übungen zur Prüfung HB3."
---

# Lektion 19: Der Sender

!!! abstract "Das lernst du in dieser Lektion"
    - Den Aufbau eines Senders
    - Wozu Endstufe und Ausgangsfilter da sind
    - Was Ausgangsleistung und Wirkungsgrad bedeuten

*Dauer: etwa 45 Minuten. Du brauchst einen Taschenrechner. Voraussetzung: [Lektion 18](18-empfaenger.md).*

## Das Blockschaltbild

Der Sender macht den Weg des Empfängers rückwärts.

<div class="grafik" markdown="0"><svg style="width:560px;max-width:100%;height:auto;display:block;margin:1rem auto;" viewbox="0 0 560 110" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Blockschaltbild Sender vom Mikrofon bis zur Antenne"><rect x="10" y="30" width="90" height="40" rx="6" fill="none" stroke="currentColor" stroke-width="2"></rect><text fill="currentColor" font-family="sans-serif" font-size="12" text-anchor="middle" x="55.0" y="47.0">NF-</text><text fill="currentColor" font-family="sans-serif" font-size="12" text-anchor="middle" x="55.0" y="61.0">Verstärker</text><line stroke="currentColor" stroke-width="2" x1="100" x2="114" y1="50.0" y2="50.0"></line><polygon fill="currentColor" points="120,50.0 112,46.0 112,54.0"></polygon><rect x="120" y="30" width="90" height="40" rx="6" fill="none" stroke="currentColor" stroke-width="2"></rect><text fill="currentColor" font-family="sans-serif" font-size="12" text-anchor="middle" x="165.0" y="54.0">Modulator</text><line stroke="currentColor" stroke-width="2" x1="210" x2="224" y1="50.0" y2="50.0"></line><polygon fill="currentColor" points="230,50.0 222,46.0 222,54.0"></polygon><rect x="230" y="30" width="90" height="40" rx="6" fill="none" stroke="currentColor" stroke-width="2"></rect><text fill="currentColor" font-family="sans-serif" font-size="12" text-anchor="middle" x="275.0" y="54.0">Treiber</text><line stroke="currentColor" stroke-width="2" x1="320" x2="334" y1="50.0" y2="50.0"></line><polygon fill="currentColor" points="340,50.0 332,46.0 332,54.0"></polygon><rect x="340" y="30" width="90" height="40" rx="6" fill="none" stroke="currentColor" stroke-width="2"></rect><text fill="currentColor" font-family="sans-serif" font-size="12" text-anchor="middle" x="385.0" y="54.0">Endstufe</text><line stroke="currentColor" stroke-width="2" x1="430" x2="444" y1="50.0" y2="50.0"></line><polygon fill="currentColor" points="450,50.0 442,46.0 442,54.0"></polygon><rect x="450" y="30" width="90" height="40" rx="6" fill="none" stroke="currentColor" stroke-width="2"></rect><text fill="currentColor" font-family="sans-serif" font-size="12" text-anchor="middle" x="495.0" y="47.0">Tiefpass-</text><text fill="currentColor" font-family="sans-serif" font-size="12" text-anchor="middle" x="495.0" y="61.0">filter</text><text fill="currentColor" font-family="sans-serif" font-size="12" text-anchor="middle" x="55" y="12">Mikrofon</text><line stroke="currentColor" stroke-width="2" x1="55" x2="55" y1="16" y2="30"></line><line stroke="currentColor" stroke-width="2" x1="495" x2="495" y1="70" y2="86"></line><text fill="currentColor" font-family="sans-serif" font-size="12" text-anchor="middle" x="495" y="100">Antenne</text><rect x="120" y="82" width="90" height="26" rx="6" fill="none" stroke="currentColor" stroke-width="2"></rect><text fill="currentColor" font-family="sans-serif" font-size="12" text-anchor="middle" x="165" y="100">Oszillator</text><line stroke="currentColor" stroke-width="2" x1="165" x2="165" y1="82" y2="70"></line></svg></div>

1. **NF-Verstärker:** verstärkt das schwache Mikrofonsignal
2. **Oszillator:** erzeugt den Träger (meist über eine PLL, Lektion 16)
3. **Modulator:** prägt dem Träger die Sprache auf (Lektion 17)
4. **Treiber:** verstärkt das Signal auf mittlere Leistung
5. **Endstufe (PA, power amplifier):** bringt die Sendeleistung auf den gewünschten Wert
6. **Tiefpassfilter:** dämpft Oberwellen, bevor das Signal zur Antenne geht

## Die Endstufe

In der Endstufe wird nicht alle zugeführte Energie zu Sendeleistung. Der Rest wird zu **Wärme**. Das Verhältnis heisst **Wirkungsgrad**:

$$\eta = \frac{P_{HF}}{P_{zu}}$$

η (gesprochen «Eta») ist der Wirkungsgrad.

!!! example "Beispiel"
    Eine Endstufe gibt 50 W HF ab und nimmt 100 W aus der Stromversorgung auf.

    η = 50 / 100 = 0,5 = **50 %**. Die anderen 50 W werden zu Wärme und müssen abgeführt werden.

Darum haben Endstufen Kühlkörper und oft einen Lüfter.

## Ausgangsleistung

Die Ausgangsleistung wird in Watt angegeben. Bei SSB schwankt sie mit der Sprache. Darum nennt man die **Spitzenleistung der Hüllkurve** (PEP, peak envelope power).

Wie viel Leistung du senden darfst, hängt von deiner Zulassung ab (Lektion 28).

### PEP bei AM rechnen

Bei AM mit Träger steigt die Hüllkurve beim Modulieren über die Trägeramplitude. Bei 100 % Modulation **verdoppelt** sich die Spannung an der Spitze. Die Leistung wächst mit dem Quadrat der Spannung, also auf das **Vierfache**.

**PEP = P<sub>T</sub> · (1 + m)²**

P<sub>T</sub> ist die Trägerleistung, m der Modulationsgrad (100 % entspricht m = 1).

| Modulationsgrad m | Faktor (1 + m)² | PEP bei 25 W Träger |
|:-:|:-:|:-:|
| 0 (nur Träger) | 1 | 25 W |
| 0,5 (50 %) | 2,25 | 56,25 W |
| 1 (100 %) | 4 | 100 W |

!!! example "Beispiel"
    Ein AM-Sender gibt 100 W Träger ab. Du modulierst ihn mit 100 %. Das PEP-Wattmeter zeigt: PEP = 100 W · (1 + 1)² = 100 W · 4 = **400 W**.

!!! warning "Wichtig für die Zulassung"
    Das Leistungslimit gilt als **PEP**. Bei einem Limit von 100 W PEP darf der AM-Träger bei voller Modulation also höchstens **25 W** haben.

## Pufferstufe und ALC

- **Pufferstufe:** trennt den Oszillator von den folgenden Stufen. So beeinflusst die Last die Frequenz nicht.
- **ALC (automatische Aussteuerungsregelung):** begrenzt die Aussteuerung, damit die Endstufe nicht übersteuert wird.

Ein guter Sender wird nicht nur nach der Leistung beurteilt, sondern auch nach seiner **spektralen Reinheit**: möglichst wenig Oberwellen und Nebenaussendungen. Ein Ausgangsfilter repariert aber keine breite Modulation, die durch Übersteuerung entsteht. Die Formel für den Wirkungsgrad steht in der BAKOM-Formelsammlung.

## Oberwellen und Übersteuerung

Eine nicht ganz saubere Endstufe erzeugt **Oberwellen**. Das sind Vielfache der Sendefrequenz. Sie stören andere Funkdienste. Das **Tiefpassfilter** am Ausgang soll sie dämpfen.

Auch Übersteuerung (Lektion 15) erzeugt Verzerrungen und Oberwellen. Darum beim Sprechen die Mikrofonverstärkung nicht zu hoch einstellen.

!!! note "Merksatz"
    Der Sender erzeugt den Träger, moduliert ihn, verstärkt ihn in der Endstufe und filtert Oberwellen am Ausgang weg.

!!! tip "Prüfungstipp"
    Das Filter am Senderausgang ist ein Tiefpass. Es lässt die Sendefrequenz durch und dämpft die höheren Oberwellen.

## Das Pi-Filter am Senderausgang

Oberwellen werden am Senderausgang von einem **Tiefpass** gedämpft. Bewährt hat sich das **Pi-Filter**. Es heisst so, weil die Schaltung wie der griechische Buchstabe **π** aussieht.

<div class="grafik" markdown="0"><svg role="img" aria-label="Pi-Filter: Eingang, Kondensator C1 gegen Masse, Spule L im Signalweg, Kondensator C2 gegen Masse, Ausgang" style="width:340px;max-width:100%;height:auto;display:block;margin:1rem auto;" viewbox="0 0 360 185" xmlns="http://www.w3.org/2000/svg"><line stroke="currentColor" stroke-width="2" x1="30" x2="150" y1="45" y2="45"></line><path d="M150 45 a10 10 0 0 1 20 0 a10 10 0 0 1 20 0 a10 10 0 0 1 20 0" fill="none" stroke="currentColor" stroke-width="2"></path><line stroke="currentColor" stroke-width="2" x1="210" x2="330" y1="45" y2="45"></line><line stroke="currentColor" stroke-width="2" x1="30" x2="330" y1="140" y2="140"></line><line stroke="currentColor" stroke-width="2" x1="100" x2="100" y1="45" y2="86"></line><line stroke="currentColor" stroke-width="3" x1="86" x2="114" y1="86" y2="86"></line><line stroke="currentColor" stroke-width="3" x1="86" x2="114" y1="98" y2="98"></line><line stroke="currentColor" stroke-width="2" x1="100" x2="100" y1="98" y2="140"></line><line stroke="currentColor" stroke-width="2" x1="260" x2="260" y1="45" y2="86"></line><line stroke="currentColor" stroke-width="3" x1="246" x2="274" y1="86" y2="86"></line><line stroke="currentColor" stroke-width="3" x1="246" x2="274" y1="98" y2="98"></line><line stroke="currentColor" stroke-width="2" x1="260" x2="260" y1="98" y2="140"></line><circle cx="100" cy="45" r="4" fill="currentColor"></circle><circle cx="100" cy="140" r="4" fill="currentColor"></circle><circle cx="260" cy="45" r="4" fill="currentColor"></circle><circle cx="260" cy="140" r="4" fill="currentColor"></circle><circle cx="30" cy="45" r="5" fill="none" stroke="currentColor" stroke-width="2"></circle><circle cx="30" cy="140" r="5" fill="none" stroke="currentColor" stroke-width="2"></circle><circle cx="330" cy="45" r="5" fill="none" stroke="currentColor" stroke-width="2"></circle><circle cx="330" cy="140" r="5" fill="none" stroke="currentColor" stroke-width="2"></circle><text fill="currentColor" font-family="sans-serif" font-size="13" text-anchor="middle" x="30" y="28">Eingang</text><text fill="currentColor" font-family="sans-serif" font-size="13" text-anchor="middle" x="330" y="28">Ausgang</text><text fill="currentColor" font-family="sans-serif" font-size="15" text-anchor="end" x="78" y="98">C1</text><text fill="currentColor" font-family="sans-serif" font-size="15" text-anchor="start" x="282" y="98">C2</text><text fill="currentColor" font-family="sans-serif" font-size="15" text-anchor="middle" x="180" y="28">L</text><text fill="currentColor" font-family="sans-serif" font-size="13" text-anchor="middle" x="180" y="165">Masse</text></svg></div>

- Die **Spule** im Signalweg lässt tiefe Frequenzen durch und bremst hohe.
- Die beiden **Kondensatoren** gegen Masse leiten hohe Frequenzen ab.
- Ergebnis: Die Sendefrequenz kommt durch, die **Oberwellen** werden gedämpft.

!!! tip "So erkennst du ein Pi-Filter"
    Spule in der Mitte, je ein Kondensator nach Masse am Eingang und am Ausgang. Merke: **C, L, C**. Hat die Schaltung zwei Spulen im Signalweg und einen Kondensator nach Masse, ist es ein T-Filter.

## Mini-Übung

1. Wie lautet die Reihenfolge der Stufen im Sender?
2. Wozu dient das Filter am Senderausgang?
3. Eine Endstufe nimmt 200 W auf und gibt 100 W HF ab. Wie gross ist der Wirkungsgrad?
4. Wohin geht die nicht abgestrahlte Energie?
5. Wofür steht PEP?
6. Wozu dient die ALC?
7. Wozu dient eine Pufferstufe?
8. Wie ist ein Pi-Filter aufgebaut, und wozu dient es am Senderausgang?
9. Ein AM-Sender hat 20 W Träger und wird mit 100 % moduliert. Welche PEP zeigt das Wattmeter?
10. Das Limit ist 50 W PEP. Wie gross darf der AM-Träger bei 100 % Modulation sein?

??? success "Resultate anzeigen"

    | Aufgabe | Resultat |
    | --- | --- |
    | 1 | NF-Verstärker, Modulator, Treiber, Endstufe, Tiefpass (mit Oszillator als Trägerquelle) |
    | 2 | Es dämpft Oberwellen (Tiefpass) |
    | 3 | 100 / 200 = 50 % |
    | 4 | in Wärme |
    | 5 | Spitzenleistung der Hüllkurve (peak envelope power) |
    | 6 | sie begrenzt die Aussteuerung, damit die Endstufe nicht übersteuert |
    | 7 | sie trennt den Oszillator von den folgenden Stufen |
    | 8 | Spule im Signalweg, je ein Kondensator nach Masse am Eingang und Ausgang. Es ist ein Tiefpass und dämpft Oberwellen |
    | 9 | 20 W · (1 + 1)² = 80 W |
    | 10 | 50 W / 4 = 12,5 W |

## Das Wichtigste in 3 Sätzen

- Der Sender erzeugt den Träger, moduliert und verstärkt ihn.
- Die Endstufe verliert einen Teil als Wärme (Wirkungsgrad).
- Das Tiefpassfilter dämpft Oberwellen.

**Weiter:** [Lektion 20: SDR, die Grundidee](20-sdr.md)

---

*© 1984 bis 2026 Marcel Sauder aka FerienBSD. Lizenz: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.de). Du darfst die Inhalte teilen und bearbeiten, wenn du den Urheber nennst.*
