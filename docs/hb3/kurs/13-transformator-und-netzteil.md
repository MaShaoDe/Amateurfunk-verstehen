---
description: "Transformator und Netzteil: Übersetzungsverhältnis, Spannungswandlung und Aufbau eines einfachen Netzteils. Mit Übungen für die Prüfung HB3."
---

# Lektion 13: Transformator und Netzteil

!!! abstract "Das lernst du in dieser Lektion"
    - Wie ein Transformator Spannung und Strom umsetzt
    - Aus welchen Stufen ein Netzteil besteht
    - Den Unterschied zwischen konventionellem und Schaltnetzteil

*Dauer: etwa 40 Minuten. Du brauchst einen Taschenrechner. Voraussetzung: [Lektion 12](12-transistor.md).*

## Der Transformator

Ein **Transformator** (Trafo) besteht aus zwei Spulen auf einem gemeinsamen Eisenkern. Die **Primärwicklung** liegt an der Quelle, die **Sekundärwicklung** liefert die umgewandelte Spannung.

<div class="grafik" markdown="0"><svg style="width:300px;max-width:100%;height:auto;display:block;margin:1rem auto;" viewbox="0 0 300 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Schaltzeichen Transformator mit Primärwicklung und Sekundärwicklung"><line stroke="currentColor" stroke-width="2" x1="20" x2="50" y1="35" y2="35"></line><path d="M50,35 a10,10 0 0 1 20,0 a10,10 0 0 1 20,0 a10,10 0 0 1 20,0 a10,10 0 0 1 20,0" fill="none" stroke="currentColor" stroke-width="2"></path><line stroke="currentColor" stroke-width="2" x1="130" x2="160" y1="35" y2="35"></line><line stroke="currentColor" stroke-width="3" x1="50" x2="130" y1="55" y2="55"></line><line stroke="currentColor" stroke-width="3" x1="50" x2="130" y1="62" y2="62"></line><line stroke="currentColor" stroke-width="2" x1="20" x2="50" y1="100" y2="100"></line><path d="M50,100 a10,10 0 0 1 20,0 a10,10 0 0 1 20,0 a10,10 0 0 1 20,0 a10,10 0 0 1 20,0" fill="none" stroke="currentColor" stroke-width="2"></path><line stroke="currentColor" stroke-width="2" x1="130" x2="160" y1="100" y2="100"></line><text fill="currentColor" font-family="sans-serif" font-size="13" text-anchor="start" x="180" y="40">Primär (Np)</text><text fill="currentColor" font-family="sans-serif" font-size="13" text-anchor="start" x="180" y="105">Sekundär (Ns)</text></svg></div>

- Er funktioniert nur mit **Wechselspannung**. Bei Gleichspannung passiert nichts.
- Das Magnetfeld im Kern überträgt die Energie von der Primär- zur Sekundärseite.

## Übersetzungsverhältnis

Die Spannungen verhalten sich wie die Windungszahlen:

$$\frac{U_s}{U_p} = \frac{N_s}{N_p}$$

Die Ströme verhalten sich umgekehrt:

$$\frac{I_s}{I_p} = \frac{N_p}{N_s}$$

Ein idealer Trafo gibt gleich viel Leistung ab, wie er aufnimmt. Wird die Spannung kleiner, wird der Strom grösser.

!!! example "Beispiel"
    Ein Trafo hat primär 1 000 Windungen und sekundär 50 Windungen. Primär liegen 230 V an.

    U<sub>s</sub> = 230 · 50 / 1 000 = **11,5 V**

!!! example "Beispiel Strom"
    Sekundär fliessen 2 A bei 50 zu 1 000 Windungen.

    I<sub>p</sub> = 2 · 50 / 1 000 = **0,1 A**

## Warum der Kern aus Blechen besteht

Der Wechselstrom in der Primärwicklung erzeugt im Eisenkern ein **wechselndes Magnetfeld**. Dieses Feld induziert im leitenden Eisen selbst Spannungen. Im Eisen fliessen deshalb kleine Kreisströme, die **Wirbelströme**. Sie sind nutzlos und **erwärmen den Kern**. Das sind **Verluste**.

Das Gegenmittel: Der Kern besteht aus **dünnen Blechen**, die gegeneinander **isoliert** sind (**Blechpaket**). Die Isolierschichten unterbrechen die grossen Kreise, die Wirbelströme bleiben klein.

<div class="grafik" markdown="0"><svg role="img" aria-label="Vergleich: massiver Eisenkern mit grossen Wirbelströmen, Blechpaket mit kleinen Wirbelströmen in jedem Blech" style="width:460px;max-width:100%;height:auto;display:block;margin:1rem auto;" viewbox="0 0 460 200" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="25" width="170" height="110" fill="none" stroke="currentColor" stroke-width="2"></rect><circle cx="80" cy="82" r="26" fill="none" stroke="currentColor" stroke-width="2"></circle><polygon fill="currentColor" points="84,52 77,56 84,60"></polygon><circle cx="150" cy="82" r="26" fill="none" stroke="currentColor" stroke-width="2"></circle><polygon fill="currentColor" points="154,52 147,56 154,60"></polygon><text fill="currentColor" font-family="sans-serif" font-size="14" text-anchor="middle" font-weight="bold" x="115" y="158">Massiver Kern</text><text fill="currentColor" font-family="sans-serif" font-size="12" text-anchor="middle" x="115" y="178">grosse Wirbelströme, viel Wärme</text><rect x="262" y="25" width="16" height="110" fill="none" stroke="currentColor" stroke-width="2"></rect><circle cx="270" cy="82" r="5.5" fill="none" stroke="currentColor" stroke-width="2"></circle><polygon fill="currentColor" points="274,72.5 267,76.5 274,80.5"></polygon><rect x="288" y="25" width="16" height="110" fill="none" stroke="currentColor" stroke-width="2"></rect><circle cx="296" cy="82" r="5.5" fill="none" stroke="currentColor" stroke-width="2"></circle><polygon fill="currentColor" points="300,72.5 293,76.5 300,80.5"></polygon><rect x="314" y="25" width="16" height="110" fill="none" stroke="currentColor" stroke-width="2"></rect><circle cx="322" cy="82" r="5.5" fill="none" stroke="currentColor" stroke-width="2"></circle><polygon fill="currentColor" points="326,72.5 319,76.5 326,80.5"></polygon><rect x="340" y="25" width="16" height="110" fill="none" stroke="currentColor" stroke-width="2"></rect><circle cx="348" cy="82" r="5.5" fill="none" stroke="currentColor" stroke-width="2"></circle><polygon fill="currentColor" points="352,72.5 345,76.5 352,80.5"></polygon><rect x="366" y="25" width="16" height="110" fill="none" stroke="currentColor" stroke-width="2"></rect><circle cx="374" cy="82" r="5.5" fill="none" stroke="currentColor" stroke-width="2"></circle><polygon fill="currentColor" points="378,72.5 371,76.5 378,80.5"></polygon><rect x="392" y="25" width="16" height="110" fill="none" stroke="currentColor" stroke-width="2"></rect><circle cx="400" cy="82" r="5.5" fill="none" stroke="currentColor" stroke-width="2"></circle><polygon fill="currentColor" points="404,72.5 397,76.5 404,80.5"></polygon><text fill="currentColor" font-family="sans-serif" font-size="14" text-anchor="middle" font-weight="bold" x="345" y="158">Blechpaket</text><text fill="currentColor" font-family="sans-serif" font-size="12" text-anchor="middle" x="345" y="178">kleine Wirbelströme, wenig Wärme</text></svg></div>

Bei hohen Frequenzen nimmt man statt Eisenblech **Ferrit**. Dieses Material leitet den Strom kaum, darum gibt es dort fast keine Wirbelströme.

!!! note "Merksatz"
    Massiver Eisenkern: grosse Wirbelströme, viel Wärme. Blechpaket: kleine Wirbelströme, wenig Wärme.

## Das Netzteil

Ein **konventionelles Netzteil** wandelt die 230 V der Steckdose in die Gleichspannung um, die das Funkgerät braucht (oft 13,8 V):

<div class="grafik" markdown="0"><svg style="width:540px;max-width:100%;height:auto;display:block;margin:1rem auto;" viewbox="0 0 520 110" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Blockschaltbild Netzteil: Transformator, Gleichrichter, Siebung, Regler"><rect x="5" y="10" width="105" height="40" rx="6" fill="none" stroke="currentColor" stroke-width="2"></rect><text fill="currentColor" font-family="sans-serif" font-size="12" text-anchor="middle" x="57" y="35">Trafo</text><rect x="135" y="10" width="105" height="40" rx="6" fill="none" stroke="currentColor" stroke-width="2"></rect><text fill="currentColor" font-family="sans-serif" font-size="12" text-anchor="middle" x="187" y="35">Gleichrichter</text><rect x="265" y="10" width="105" height="40" rx="6" fill="none" stroke="currentColor" stroke-width="2"></rect><text fill="currentColor" font-family="sans-serif" font-size="12" text-anchor="middle" x="317" y="35">Siebung</text><rect x="395" y="10" width="105" height="40" rx="6" fill="none" stroke="currentColor" stroke-width="2"></rect><text fill="currentColor" font-family="sans-serif" font-size="12" text-anchor="middle" x="447" y="35">Regler</text><line stroke="currentColor" stroke-width="2" x1="110" x2="135" y1="30" y2="30"></line><polygon fill="currentColor" points="135,30 128,26 128,34"></polygon><line stroke="currentColor" stroke-width="2" x1="240" x2="265" y1="30" y2="30"></line><polygon fill="currentColor" points="265,30 258,26 258,34"></polygon><line stroke="currentColor" stroke-width="2" x1="370" x2="395" y1="30" y2="30"></line><polygon fill="currentColor" points="395,30 388,26 388,34"></polygon><text fill="currentColor" font-family="sans-serif" font-size="11" text-anchor="middle" x="57" y="70">tiefe</text><text fill="currentColor" font-family="sans-serif" font-size="11" text-anchor="middle" x="57" y="84">Wechsel-</text><text fill="currentColor" font-family="sans-serif" font-size="11" text-anchor="middle" x="57" y="98">spannung</text><text fill="currentColor" font-family="sans-serif" font-size="11" text-anchor="middle" x="187" y="70">pulsierende</text><text fill="currentColor" font-family="sans-serif" font-size="11" text-anchor="middle" x="187" y="84">Gleich-</text><text fill="currentColor" font-family="sans-serif" font-size="11" text-anchor="middle" x="187" y="98">spannung</text><text fill="currentColor" font-family="sans-serif" font-size="11" text-anchor="middle" x="317" y="70">geglättete</text><text fill="currentColor" font-family="sans-serif" font-size="11" text-anchor="middle" x="317" y="84">Gleich-</text><text fill="currentColor" font-family="sans-serif" font-size="11" text-anchor="middle" x="317" y="98">spannung</text><text fill="currentColor" font-family="sans-serif" font-size="11" text-anchor="middle" x="447" y="70">stabile</text><text fill="currentColor" font-family="sans-serif" font-size="11" text-anchor="middle" x="447" y="84">Gleich-</text><text fill="currentColor" font-family="sans-serif" font-size="11" text-anchor="middle" x="447" y="98">spannung</text></svg></div>

1. **Trafo:** setzt 230 V auf eine tiefe Wechselspannung herunter und trennt vom Netz
2. **Gleichrichter:** macht daraus pulsierende Gleichspannung (Lektion 11)
3. **Siebung:** ein grosser Elko glättet die Spannung (Lektion 9)
4. **Regler:** hält die Spannung konstant, auch wenn die Last wechselt

Ein **Schaltnetzteil** arbeitet mit einer hohen Schaltfrequenz. Es ist viel kleiner und leichter und hat einen guten Wirkungsgrad. Es kann aber Störungen im Funkempfang erzeugen.

!!! warning "Vorsicht"
    Am Eingang des Netzteils liegen 230 V. Das ist lebensgefährlich. Nie am geöffneten Netzteil arbeiten, solange es am Netz hängt.

!!! note "Merksatz"
    Der Trafo setzt Wechselspannung um: mehr Windungen bedeuten mehr Spannung, aber weniger Strom.

## Mini-Übung

1. Primär 1 000 Windungen, sekundär 100 Windungen, 230 V primär. Wie gross ist die Sekundärspannung?
2. Funktioniert ein Trafo an einer Batterie?
3. Wie lautet die Reihenfolge im konventionellen Netzteil?
4. Der Trafo gibt 5 A bei 10 : 1 Windungsverhältnis (primär zu sekundär) ab. Wie gross ist der Primärstrom?
5. Welchen Vorteil hat ein Schaltnetzteil, welchen Nachteil?
6. Warum besteht der Kern eines Netztransformators aus isolierten Blechen?

??? success "Resultate anzeigen"

    | Aufgabe | Resultat |
    | --- | --- |
    | 1 | U<sub>s</sub> = 230 · 100 / 1 000 = 23 V |
    | 2 | Nein, er braucht Wechselspannung |
    | 3 | Trafo, Gleichrichter, Siebung, Regler |
    | 4 | I<sub>p</sub> = 5 / 10 = 0,5 A |
    | 5 | klein und leicht, kann aber Störungen verursachen |
    | 6 | Damit die Wirbelstromverluste klein bleiben |

## Das Wichtigste in 3 Sätzen

- Ein Trafo setzt Wechselspannung nach dem Windungsverhältnis um.
- Das konventionelle Netzteil: Trafo, Gleichrichter, Siebung, Regler.
- Das Schaltnetzteil ist klein und leicht, kann aber stören.

!!! tip "Noch mehr üben?"
    Zu diesem Thema (Transformator, Leistung und Energie) erzeugt dir die [Übungswerkstatt](../../technik/uebungswerkstatt.md?s=hb3&t=trafo,leistung) beliebig viele neue Aufgaben mit Lösungen, auch zum Ausdrucken.

    [:octicons-arrow-right-24: Aufgaben erzeugen](../../technik/uebungswerkstatt.md?s=hb3&t=trafo,leistung){ .md-button .md-button--primary .werkstatt }

**Weiter:** [Lektion 14: Schwingkreis und Filter](14-schwingkreis-und-filter.md)

---

*© 1984 bis 2026 Marcel Sauder aka FerienBSD. Lizenz: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.de). Du darfst die Inhalte teilen und bearbeiten, wenn du den Urheber nennst.*
