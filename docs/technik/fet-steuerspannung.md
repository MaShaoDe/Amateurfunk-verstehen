---
title: "FET: Wo misst du die Steuerspannung? (Beta)"
description: "Beta: Am Gate liegen 3 Volt. Reicht das zum Einschalten? Mit virtuellem Voltmeter die Steuerspannung UGS messen, Datenblattangaben lesen und das Verständnis selbst prüfen."
---

# FET: Wo misst du die Steuerspannung? (Beta)

!!! warning "Beta-Version, reine Simulation"
    Das Voltmeter rechnet mit vorgegebenen Spannungen und zeigt, was ein ideales Messgerät anzeigen würde. Es ersetzt keine Messung an einer echten Schaltung. Der Datenblattauszug unten ist ein erfundenes Beispiel mit Übungswerten, kein echtes Bauteil.

## Am Gate liegen 3 Volt. Reicht das zum Einschalten?

Du prüfst die Schaltung einer Stationsanzeige. Dein Messgerät zeigt am Gate 3 V an. Eine Kollegin fragt dich, wo die schwarze Messspitze liegt. Warum ist das wichtig?

!!! abstract "Dein Ziel in 10 Minuten"
    Du kannst die Steuerspannung selbst messen und erklären, warum die Anzeige am Gate allein zu wenig verrät.

??? note "Zum ersten Mal hier? Drei Begriffe genügen."
    Ein **Feldeffekttransistor**, kurz FET, ist ein elektronisches Bauteil. Eine elektrische Spannung beeinflusst, wie gut sein Stromweg leitet. Wir betrachten einen bestimmten Typ, einen selbstsperrenden n-Kanal-MOSFET.

    Das **Gate** ist der Steueranschluss. **Source** ist der Anschluss, mit dem wir das Gate vergleichen. Der dritte Anschluss heisst **Drain**. Zwischen Drain und Source verläuft der gesteuerte Stromweg.

    Eine Spannung beschreibt einen Unterschied zwischen zwei Punkten. Die Einheit ist Volt, kurz V. Als gemeinsamen Nullpunkt wählen wir die Schaltungsmasse.

## 1. Vermuten

**Was passiert, wenn beide Punkte auf 3 V liegen?** Die rote Messspitze liegt am Gate, die schwarze an Source. Beide Anschlüsse haben gegenüber Masse je 3 V. Was zeigt dein Messgerät zwischen den Anschlüssen?

<div id="fetvermutung" class="fet"></div>

## 2. Ausprobieren

Wähle zuerst **Source 0 V**, danach **Source 3 V**. Lass die rote Spitze am Gate. Vergleiche beide Fälle einmal mit Schwarz an Masse und einmal mit Schwarz an Source.

<div id="fetmessen" class="fet"></div>

## 3. Verstehen: Das Gate braucht einen Bezugspunkt

Beim Messen ziehst du den Wert an der schwarzen Spitze vom Wert an der roten ab. Für die Steuerung zählt der Unterschied zwischen Gate und Source. Dafür schreiben wir \(U_{GS}\). Der erste Buchstabe nach dem U nennt den roten Messpunkt, der zweite den schwarzen.

\[
U_{GS} = U_G - U_S
\]

Beide Einzelwerte beziehen sich auf dieselbe Masse.

Bei 3 V am Gate und 3 V an Source bleiben **3 V − 3 V = 0 V**. Der hier betrachtete MOSFET sperrt bei dieser Steuerspannung im normalen Betrieb. Bei 0 V an Source beträgt die Steuerspannung dagegen 3 V.

!!! note "Merksatz"
    Eine Spannung am Gate allein sagt nichts. Gemessen wird immer zwischen zwei Punkten: Rot an Gate, Schwarz an Source ergibt \(U_{GS}\).

**Reichen die 3 V?** Ob der Transistor den gewünschten Strom mit wenig Verlust leitet, hängt vom Typ und von der Last ab. Das prüfst du im Datenblatt.

??? info "Vertiefung (HB9): Warum genügt der Schwellenwert im Datenblatt nicht?"
    Die Schwellspannung wird bei einem festgelegten, oft sehr kleinen Drainstrom gemessen. Eine Anzeige kann deutlich mehr Strom brauchen. Suche deshalb den maximalen Einschaltwiderstand bei einer für die Schaltung passenden Gate-Source-Spannung. Beachte auch die Temperatur und den angegebenen Prüfstrom.

    Ist ein niedriger Widerstand nur bei 10 V zugesichert, lässt sich daraus für 3 V keine entsprechende Garantie ableiten.

## 4. Datenblatt lesen

Auszug aus dem Datenblatt eines **erfundenen** n-Kanal-MOSFET (Übungswerte):

| Grösse | Bedingung | Wert |
|---|---|---|
| Schwellspannung \(U_{GS(th)}\) | \(I_D\) = 250 µA | 1,0 V bis 2,5 V |
| Einschaltwiderstand \(R_{DS(on)}\), max. | \(U_{GS}\) = 10 V, \(I_D\) = 5 A | 0,045 Ω |
| Einschaltwiderstand \(R_{DS(on)}\), max. | \(U_{GS}\) = 4,5 V, \(I_D\) = 4 A | 0,080 Ω |

Für 3 V steht keine Zeile im Auszug. Die Frage 4 unten bezieht sich auf diese Tabelle.

## 5. Selbstkontrolle

Eigene Übungsfragen. Du kannst jede Antwort korrigieren.

<div id="fetquiz" class="fet"></div>

## 6. Am Funkplatz: Was würdest du deiner Kollegin sagen?

Formuliere deine Antwort laut, bevor du den Vorschlag öffnest.

??? success "Mit einer möglichen Antwort vergleichen"
    «Die 3 V habe ich gegen Masse gemessen. Jetzt messe ich direkt zwischen Gate und Source. Danach prüfe ich im Datenblatt, ob dieser Wert für unsere Anzeige reicht.»

Zurück zum Kurs: [HB3 Lektion 12, Der Transistor](../hb3/kurs/12-transistor.md) und [HB9 Kapitel 11, Elektronische Bauteile und Schaltungen](../hb9/11-elektronische-bauteile-schaltungen.md).

!!! question "Deine Meinung zählt"
    Hilft dir diese Form des Übens? Schreib mir: [hamradio@sauder.ch](mailto:hamradio@sauder.ch?subject=R%C3%BCckmeldung%20FET%20Steuerspannung%20(Beta)).
