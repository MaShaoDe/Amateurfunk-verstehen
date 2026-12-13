# SPDX-FileCopyrightText: Marcel Sauder aka FerienBSD
# SPDX-License-Identifier: GPL-3.0-only
"""Rechenprüfung der Zahlenbeispiele aus dem FET-Buch (Ausgabe 2027), Kapitel für Kapitel.

Jede Prüfung nennt den Fundort im Buch, die Aussage im Text und die Rechnung.
Aufruf: python3 planung/fet-rechenpruefung.py
Ergebnis: eine Zeile je Prüfung (OK oder FEHLER) und am Ende eine Zusammenfassung.
Der Rückgabewert ist 1, wenn mindestens eine Prüfung fehlschlägt.
"""
from math import isclose, log10, pi
import sys

ergebnisse = []


def pruefe(ort, aussage, gerechnet, text, tol=1e-9):
    ok = isclose(gerechnet, text, rel_tol=tol, abs_tol=tol)
    ergebnisse.append(ok)
    print("%-7s %-8s %s | gerechnet %s, Text %s" % ("OK" if ok else "FEHLER", ort, aussage, gerechnet, text))


def kap01():
    # 01.03: Spannungsteiler Quelle 100 mV, Innenwiderstand 10 kOhm, Last 10 kOhm
    u0, ri, rl = 0.100, 10e3, 10e3
    pruefe("01.03", "Spannung an gleicher Last in mV", u0 * rl / (ri + rl) * 1e3, 50)
    pruefe("01.03", "100 Millivolt sind 0,1 Volt", 100e-3, 0.1)
    pruefe("01.03", "10 Kiloohm sind 10 000 Ohm", 10 * 1e3, 10000)
    # 01.01: Batterie 5 V, Vertauschen
    pruefe("01.01", "Rot Plus, Schwarz Plus: 5 V minus 5 V", 5 - 5, 0)
    pruefe("01.01", "vertauscht: 0 V minus 5 V", 0 - 5, -5)
    # Selbsttest 01
    pruefe("01 ST", "4 V minus 4 V", 4 - 4, 0)


def kap02():
    # Selbsttest 02: Source 2 V, Gate 0 V
    pruefe("02 ST", "U_GS = 0 V minus 2 V", 0 - 2, -2)


def kap03():
    # 03.01: Potential im Kanal 0,2 V und 1,8 V, Gate 0 V
    pruefe("03.01", "Gate gegen Kanalpunkt 1 in V", 0 - 0.2, -0.2)
    pruefe("03.01", "Gate gegen Kanalpunkt 2 in V", 0 - 1.8, -1.8)
    # 03.02: 5 V 3,0 mA, 7 V 3,1 mA
    pruefe("03.02", "Stromänderung in mA", 3.1 - 3.0, 0.1, tol=1e-9)
    # Abbildung 3: Modell I_D = I_DSS (1 minus |U_GS| / U_P) im Quadrat mit I_DSS = 6 mA und U_P = 3 V.
    # Die Kurven wurden aus der Grafik abgelesen: 6 mA, etwa 2,67 mA, etwa 0,67 mA, 0 mA.
    idss, up = 6.0, 3.0
    for ugs, abgelesen in [(0, 6.0), (1, 2.67), (2, 0.67), (3, 0.0)]:
        modell = idss * (1 - ugs / up) ** 2
        pruefe("Abb. 3", "Sättigungsstrom bei U_GS = -%d V in mA (abgelesen)" % ugs, round(modell, 2), abgelesen)
        # Knick der Kurve bei U_DS = U_GS minus U_P, also bei 3, 2, 1, 0 V
        pruefe("Abb. 3", "Knick bei U_GS = -%d V in V" % ugs, up - ugs, [3, 2, 1, 0][ugs])


def kap04():
    # 04.04: Gate 3 V, Source 2 V
    pruefe("04.04", "U_GS = 3 V minus 2 V", 3 - 2, 1)
    pruefe("04.04", "beide um 1 V angehoben: 4 V minus 3 V", 4 - 3, 1)
    pruefe("04.04", "p-Kanal, Gate auf 0 V, Source 5 V: U_GS", 0 - 5, -5)
    pruefe("04.04", "p-Kanal, Gate 5 V, Source 5 V: U_GS", 5 - 5, 0)
    # 04.05: Pull-down 100 kOhm an 5 V
    pruefe("04.05", "Strom durch 100 kOhm in µA", 5 / 100e3 * 1e6, 50)
    # Anhang A bei Vergleich: gleiche Rechnung im Abschnitt "Erkläre es selbst"
    pruefe("A", "5 V durch 100 kOhm in µA", 5 / 100e3 * 1e6, 50)


def kap05():
    # 05.02: 1 nF, 5 V
    pruefe("05.02", "Ladung 1 nF mal 5 V in nC", 1e-9 * 5 * 1e9, 5)
    # 10 nC in 1 µs
    pruefe("05.02", "mittlerer Strom 10 nC je 1 µs in mA", 10e-9 / 1e-6 * 1e3, 10)
    # 05.03: 10 nC auf 100 pF
    pruefe("05.03", "Spannung 10 nC auf 100 pF in V", 10e-9 / 100e-12, 100)
    # 05.04: 100 mA gegen 250 µA
    pruefe("05.04", "Verhältnis 100 mA zu 250 µA", 100e-3 / 250e-6, 400)
    # Typ B: 0,20 Ohm bei 0,1 A
    pruefe("05.04", "Spannungsabfall 0,20 Ohm bei 0,1 A in V", 0.20 * 0.1, 0.02)
    # 05.05: Lehrmodell I_D = (U_GS minus 1 V)^2 in mA für U_GS grösser als 1 V
    modell = lambda u: max(u - 1.0, 0.0) ** 2
    tab = {1: 0, 2: 1, 3: 4, 4: 9}
    for u, i in tab.items():
        pruefe("05.05", "Tabelle I_D bei U_GS = %d V in mA" % u, modell(u), i)
    pruefe("05.05", "Zuwachs 2 V auf 3 V (Tabelle: 3 mA)", modell(3) - modell(2), 3)
    pruefe("05.05", "Zuwachs 3 V auf 4 V (Tabelle: 5 mA)", modell(4) - modell(3), 5)
    # Lernlabor F05: 0 V bis 4 V
    for u, i in zip(range(5), [0, 0, 1, 4, 9]):
        pruefe("F05", "Übung, U_GS = %d V in mA" % u, modell(u), i)
    pruefe("F05", "Frage: Zuwachs von 2 V auf 3 V", modell(3) - modell(2), 3)
    # Lernlabor F05 Erklärtext: "Der letzte Schritt bringt 5 mA zusätzlich"
    pruefe("F05", "letzter Schritt 3 V auf 4 V", modell(4) - modell(3), 5)


def kap06():
    # 06.04: 1000 Zeilen, 50 Bilder je Sekunde
    pruefe("06.04", "Zeit je Bild in ms", 1 / 50 * 1e3, 20)
    pruefe("06.04", "Zeit je Zeile in µs", 1 / 50 / 1000 * 1e6, 20)


def kap07():
    # 07.01: 10 MOhm an 1 V
    pruefe("07.01", "Strom in µA", 1 / 10e6 * 1e6, 0.1)
    xc = lambda f, c: 1 / (2 * 3.141592653589793 * f * c)
    pruefe("07.01", "X_C bei 10 pF und 1 kHz in MOhm (gerundet)", round(xc(1e3, 10e-12) / 1e6, 1), 15.9)
    pruefe("07.01", "X_C bei 10 pF und 7,1 MHz in kOhm (gerundet)", round(xc(7.1e6, 10e-12) / 1e3, 2), 2.24)
    # 07.02: Steilheit
    gm = (2.6e-3 - 2.0e-3) / (-0.9 - (-1.1))
    pruefe("07.02", "Steilheit in mS", gm * 1e3, 3)
    pruefe("07.02", "Stromänderung bei 10 mV in µA", gm * 10e-3 * 1e6, 30)
    pruefe("07.02", "Spannung an 10 kOhm in V", gm * 10e-3 * 10e3, 0.3)
    # 07.03: Ausgangswiderstand und Parallelschaltung
    rout = 2 / 0.1e-3
    pruefe("07.03", "Ausgangswiderstand in kOhm", rout / 1e3, 20)
    par = 10e3 * rout / (10e3 + rout)
    pruefe("07.03", "10 kOhm parallel 20 kOhm in kOhm (gerundet)", round(par / 1e3, 2), 6.67)
    pruefe("07.03", "30 µA an 6,67 kOhm in V (gerundet)", round(30e-6 * par, 2), 0.20)
    # 07.05: Leistungsschalter 0,05 Ohm
    pruefe("07.05", "Spannungsabfall bei 2 A in V", 2 * 0.05, 0.1)
    pruefe("07.05", "Verlust bei 2 A in W", 2 ** 2 * 0.05, 0.2)
    pruefe("07.05", "Verlust bei 4 A in W", 4 ** 2 * 0.05, 0.8)
    # Selbsttest 07: 4 mS, 5 mV, 5 kOhm
    pruefe("07 ST", "Stromänderung in µA", 4e-3 * 5e-3 * 1e6, 20)
    pruefe("07 ST", "Spannung in V", 4e-3 * 5e-3 * 5e3, 0.10)
    # F06: Prüfpunkt 0,25 mA gegen 100 mA, Typ B 0,2 Ohm bei 0,1 A
    pruefe("F06", "Spannungsabfall in V", 0.2 * 0.1, 0.02)
    pruefe("F06", "Prüfstrom 0,25 mA gleich 250 µA", 0.25e-3, 250e-6)


def kap08():
    # 08.01: 9 V, 2,2 kOhm, 2 mA
    pruefe("08.01", "Spannung am Drainwiderstand in V", 2e-3 * 2.2e3, 4.4)
    pruefe("08.01", "Drainspannung in V", 9 - 2e-3 * 2.2e3, 4.6)
    # 08.02: 470 Ohm, 2 mA
    pruefe("08.02", "Sourcepotential in V", 2e-3 * 470, 0.94)
    pruefe("08.02", "U_DS in V", 4.6 - 0.94, 3.66)
    # 08.03: Differenzverstärker
    pruefe("08.03", "Summe der Ströme in mA", 1.3 + 0.7, 2.0)
    pruefe("08.03", "gleiche Aufteilung in mA", 2.0 / 2, 1.0)
    # 08.04: Aussteuerbereich 2 bis 8 V
    pruefe("08.04", "Platz nach oben bei 7 V in V", 8 - 7, 1)
    pruefe("08.04", "Platz nach unten bei 7 V in V", 7 - 2, 5)
    pruefe("08.04", "Platz nach oben bei 5 V in V", 8 - 5, 3)
    pruefe("08.04", "Platz nach unten bei 5 V in V", 5 - 2, 3)
    pruefe("08.04", "Spitze-zu-Spitze bei 2 V Spitzenwert in V", 2 * 2, 4)
    # Selbsttest 08
    pruefe("08 ST", "Spannung am Widerstand in V", 9 - 6.8, 2.2)
    pruefe("08 ST", "Strom in mA", (9 - 6.8) / 2.2e3 * 1e3, 1)
    # F12: Ruhelage 1 V, 2,5 V, 4 V mit Signal von 2 V Spitze, Grenzen 0 bis 5 V
    for ruhe, unten, oben in [(1, -1, 3), (2.5, 0.5, 4.5), (4, 2, 6)]:
        pruefe("F12", "untere Spitze bei Ruhelage %s V" % ruhe, ruhe - 2, unten)
        pruefe("F12", "obere Spitze bei Ruhelage %s V" % ruhe, ruhe + 2, oben)


def kap09():
    xc = lambda f, c: 1 / (2 * 3.141592653589793 * f * c)
    # 09.03: 10 nF
    pruefe("09.03", "X_C bei 1 kHz in kOhm (gerundet)", round(xc(1e3, 10e-9) / 1e3, 1), 15.9)
    pruefe("09.03", "X_C bei 1 MHz in Ohm (gerundet)", round(xc(1e6, 10e-9), 1), 15.9)
    # 09.04: Klasse A
    pruefe("09.04", "untere Spitze in mA", 2 - 1.5, 0.5)
    pruefe("09.04", "obere Spitze in mA", 2 + 1.5, 3.5)
    pruefe("09.04", "untere Spitze bei 2,5 mA Änderung in mA", 2 - 2.5, -0.5)
    # 09.05: 10 V und 1 A
    pruefe("09.05", "Wärmeleistung in W", 10 * 1, 10)
    # 09.06: PWM
    pruefe("09.06", "Periodendauer in ms", 2 + 8, 10)
    pruefe("09.06", "Perioden je Sekunde", 1 / 10e-3, 100)
    pruefe("09.06", "Tastgrad in Prozent", 2 / 10 * 100, 20)
    # Selbsttest 09 und F08
    pruefe("09 ST", "erster Transistor in W", 4 * 0.5, 2)
    pruefe("09 ST", "zweiter Transistor in W", 0.1 * 0.5, 0.05)
    pruefe("09 ST", "Faktor", (4 * 0.5) / (0.1 * 0.5), 40)
    for i, v, w in [(0.25, 0.05, 0.0125), (0.5, 0.1, 0.05), (1, 0.2, 0.2), (2, 0.4, 0.8)]:
        pruefe("F08", "Spannungsabfall bei %s A in V" % i, i * 0.2, v)
        pruefe("F08", "Leistung bei %s A in W" % i, i ** 2 * 0.2, w)
    pruefe("F08", "doppelter Strom: Leistungsfaktor", (0.5 ** 2 * 0.2) / (0.25 ** 2 * 0.2), 4)


def kap10():
    pruefe("10.03", "dritte Harmonische in MHz", round(38.66 * 3, 2), 115.98)
    pruefe("10.03", "Abweichung zu 116 MHz in kHz", round((116 - 115.98) * 1000), 20)
    pruefe("10.04", "Differenz 145 minus 116", 145 - 116, 29)
    pruefe("10.04", "Summe 145 plus 116", 145 + 116, 261)
    pruefe("10.04", "Spiegel: 116 minus 87", 116 - 87, 29)
    pruefe("10.04", "Tabelle: 145 minus 115,98 in MHz", round(145 - 115.98, 3), 29.02)
    pruefe("10 ST", "116 plus 28", 116 + 28, 144)
    pruefe("10 ST", "116 minus 28", 116 - 28, 88)


def kap11():
    pruefe("11.02", "10 nH bei 145 MHz in Ohm", round(2 * pi * 145e6 * 10e-9, 1), 9.1)
    f0 = lambda l, c: 1 / (2 * pi * (l * c) ** 0.5)
    pruefe("11.03", "5 µH und 100 pF in MHz", round(f0(5e-6, 100e-12) / 1e6, 2), 7.12)
    pruefe("11.03", "5 µH und 110 pF in MHz", round(f0(5e-6, 110e-12) / 1e6, 2), 6.79)
    pruefe("11.03", "Verschiebung in kHz (gerundet auf 10)", round((f0(5e-6, 100e-12) - f0(5e-6, 110e-12)) / 1e4) * 10, 330)
    # F13
    for cz, f in [(0, 7.12), (10, 6.79), (25, 6.37), (100, 5.03)]:
        pruefe("F13", "Resonanz bei %s pF zusätzlich in MHz" % cz, round(f0(5e-6, (100 + cz) * 1e-12) / 1e6, 2), f)
    pruefe("F13", "Frequenzverhältnis bei doppelter Kapazität in Prozent", round(100 / 2 ** 0.5), 71)


def kap12():
    pruefe("12.01", "Impedanzfaktor bei einem Fünftel der Windungen", 5 ** 2, 25)
    pruefe("12.01", "umgerechnete Last in Ohm", 25 * 50, 1250)
    pruefe("12.04", "Abstand ohne Vorverstärker in dB", -100 - (-110), 10)
    pruefe("12.04", "Abstand mit Vorverstärker in dB", -85 - (-95), 10)
    pruefe("12.04", "Anstieg Signal in dB", -85 - (-100), 15)
    pruefe("12.04", "Anstieg Rauschen in dB", -95 - (-110), 15)
    pruefe("12 ST", "Abstandsänderung in dB", 12 - 16, -4)
    # F14: 100 mV, 10 kOhm Innenwiderstand, Last 2,5 kOhm
    pruefe("F14", "Detektorspannung an 2,5 kOhm in mV", 100 * 2.5 / (10 + 2.5), 20)
    pruefe("F14", "Detektorspannung am Puffer 990 kOhm in mV (gerundet)", round(100 * 990 / (10 + 990)), 99)


def kap13():
    pruefe("13.02", "Rückführung: Gesamtverstärkung bei 100", 100 / (1 + 100 * 0.09), 10)
    pruefe("13.02", "interne Differenz in V", 1 / 100, 0.01)
    pruefe("13.02", "Rückführanteil in V", 1 * 0.09, 0.09)
    pruefe("13.02", "Eingang für 1 V in V", 0.09 + 0.01, 0.10)
    pruefe("13.02", "interne Differenz bei 200 in V", 1 / 200, 0.005)
    pruefe("13.02", "Eingang für 1 V bei 200 in V", 0.09 + 0.005, 0.095)
    pruefe("13.02", "Gesamtverstärkung bei 200 (gerundet)", round(200 / (1 + 200 * 0.09), 2), 10.53)
    pruefe("13.03", "Spannungsabfall in mV", 0.1 * 0.1 * 1000, 10)
    pruefe("13.04", "Verstärkung in Mitte", 1 / 0.010, 100)
    pruefe("13.04", "0,707 in dB (gerundet)", round(20 * log10(0.707)), -3)
    pruefe("13 ST", "Faktor 0,5 in dB (gerundet)", round(20 * log10(0.5)), -6)
    pruefe("13 ST", "Spannung bei 0,707 mal 2 V (Halbleistungspunkt, gerundet)", round(2 * 0.7071, 2), 1.41)
    pruefe("13 ST", "Spannung für genau -3 dB liegt innerhalb 0,01 V", abs(2 * 10 ** (-3 / 20) - 1.41) < 0.01 + 1e-9, True)


def kap14():
    def teil(r):
        return 100 * r / (10 + r)
    for r, mv in [(2.5, 20), (10, 50), (90, 90), (990, 99)]:
        pruefe("14.01", "Spannung an %s kOhm in mV" % r, teil(r), mv)
    pruefe("14.01", "Verlust bei 2,5 kOhm als Anteil", 1 - 2.5 / 12.5, 0.8)
    pruefe("14.02", "Puffer 90 Prozent von 99 mV", 99 * 0.9, 89.1)
    pruefe("14.02", "Verhältnis zu 50 mV (gerundet)", round(89.1 / 50, 2), 1.78)
    pruefe("14.03", "Spannung über dem Widerstand in mV", 100 - 99, 1)
    pruefe("14.03", "scheinbarer Widerstand in GOhm", 22e6 * 100 / 1 / 1e9, 2.2)
    pruefe("14.04", "Spannung bei 1 GOhm und 1 nA in V", 1e9 * 1e-9, 1)
    par = 1 / (1 / 10e6 + 1 / 1e9)
    pruefe("14.04", "10 MOhm parallel 1 GOhm in MOhm (gerundet)", round(par / 1e6, 1), 9.9)
    pruefe("14 ST", "Mindestlast in kOhm", 10 * 95 / 5, 190)
    pruefe("14 ST", "Anteil bei 190 kOhm", 190 / (190 + 10), 0.95)
    # F10 und F11
    for r, mv in [(10, 50), (90, 90), (990, 99)]:
        pruefe("F10", "Eingang %s kOhm in mV (gerundet)" % r, round(100 * r / (10 + r)), mv)
    pruefe("F10", "Verlust bei 990 kOhm in Prozent", round((1 - 990 / 1000) * 100), 1)
    pruefe("F10", "Anteil bei 90 kOhm in Prozent", 90 / 100 * 100, 90)
    pruefe("F11", "Puffer am Ausgang in mV", 99 * 0.9, 89.1)


def kap15():
    from math import exp, log
    pruefe("15.01", "Zeitkonstante 100 kOhm mal 10 µF in s", 100e3 * 10e-6, 1)
    pruefe("15.01", "Laden nach einer Zeitkonstante in Prozent (gerundet)", round((1 - exp(-1)) * 100), 63)
    pruefe("15.01", "Entladen nach einer Zeitkonstante in Prozent (gerundet)", round(exp(-1) * 100), 37)
    pruefe("15.01", "5 V nach 1 s in V (gerundet)", round(5 * exp(-1), 2), 1.84)
    pruefe("15.01", "5 V nach 2 s in V (gerundet)", round(5 * exp(-2), 2), 0.68)
    pruefe("15.02", "Maschensumme in V", 1.8 + 0.7 - 2.5, 0)
    pruefe("15.02", "Voltmeter Gate gegen Source in V", 1.8 - 2.5, -0.7)
    pruefe("15.03", "1 V über 10 MOhm in µA", 1 / 10e6 * 1e6, 0.1)
    pruefe("15.03", "100 kOhm und 8 µF in s", 100e3 * 8e-6, 0.8)
    pruefe("15.03", "100 kOhm und 12 µF in s", 100e3 * 12e-6, 1.2)
    pruefe("15.03", "halbe Spannung nach Zeitkonstanten (gerundet)", round(log(2), 2), 0.69)
    pruefe("15.04", "100 kOhm und 47 µF in s", 100e3 * 47e-6, 4.7)
    pruefe("15.04", "Schwelle 1,84 V entspricht 5 V mal e hoch minus 1", round(5 * exp(-1), 2), 1.84)
    pruefe("15 ST", "Produkt R mal C bei doppeltem R und halbem C", (2 * 100e3) * (10e-6 / 2), 100e3 * 10e-6)


def kap16():
    pruefe("16.01", "1 V an 10 kOhm in mA", 1 / 10e3 * 1e3, 0.1)
    pruefe("16.01", "1 V an 8 Ohm in mA", 1 / 8 * 1e3, 125)
    pruefe("16.01", "Stromverhältnis", 125 / 0.1, 1250)
    pruefe("16.02", "10 Ohm bei 20 mA in V", 10 * 20e-3, 0.20)
    pruefe("16.02", "10 Ohm bei 25 mA in V", 10 * 25e-3, 0.25)
    pruefe("16.02", "Änderung in mV", round((0.25 - 0.20) * 1000), 50)
    pruefe("16.03", "8 Ohm bei Übersetzung 10 zu 1 in Ohm", 8 * 10 ** 2, 800)
    pruefe("16.04", "2 V effektiv an 8 Ohm in W", 2 ** 2 / 8, 0.5)
    pruefe("16.04", "Wirkungsgrad in Prozent", 0.5 / 2 * 100, 25)
    pruefe("16.04", "Verlust in W", 2 - 0.5, 1.5)
    pruefe("16.04", "Effektivwert bei 1 V Spitze (gerundet)", round(1 / 2 ** 0.5, 3), 0.707)
    pruefe("16.04", "Leistung bei 2 V Spitze-Spitze in W", round((1 / 2 ** 0.5) ** 2 / 8, 4), 0.0625)
    pruefe("16.04", "Faktor zwischen den Angaben", 0.5 / 0.0625, 8)
    pruefe("16 ST", "2 V effektiv an 8 Ohm in W", 2 ** 2 / 8, 0.5)


def kap17():
    pruefe("17.01", "Spannung am Vorwiderstand in V", 9 - 5, 4)
    pruefe("17.01", "Gesamtstrom in mA", 4 / 200 * 1e3, 20)
    pruefe("17.01", "Regelzweig bei 6 mA Last in mA", 20 - 6, 14)
    pruefe("17.01", "Regelzweig bei 15 mA Last in mA", 20 - 15, 5)
    pruefe("17.03", "Verlust im Regelzweig bei 14 mA in mW", 5 * 14, 70)
    pruefe("17.03", "Verlust ohne Last in mW", 5 * 20, 100)
    pruefe("17 ST", "maximale Last in mA", 20 - 3, 17)


def kap18():
    pruefe("18.02", "Eingangsänderung in Prozent (gerundet)", round(6 / 36 * 100, 2), 16.67)
    pruefe("18.02", "Ausgangsänderung in Prozent", 0.05 / 20 * 100, 0.25)
    pruefe("18.02", "Verhältnis der relativen Änderungen", round((0.05 / 20) / (6 / 36), 3), 0.015)
    pruefe("18.02", "Kehrwert (gerundet)", round((6 / 36) / (0.05 / 20), 1), 66.7)
    pruefe("18.03", "Spitze-Spitze in mV", round((5.04 - 4.96) * 1000), 80)
    pruefe("18.03", "Abweichung vom Mittelwert in mV", round((5.04 - 4.96) / 2 * 1000), 40)
    pruefe("18.03", "Mittelwert in V", (5.04 + 4.96) / 2, 5.0)
    pruefe("18.04", "Spannungsabfall in V", 0.010 * 0.010 / 0.001, 0.10)
    pruefe("18.04", "bei doppelter Kapazität in V", 0.010 * 0.010 / 0.002, 0.05)


def bits(liste):
    """Liste von Wahrheitswerten als Zahl (1 für wahr), damit pruefe() sie vergleichen kann."""
    return int("".join("1" if x else "0" for x in liste), 2)


def kap19():
    pruefe("19.02", "Breite der Hysterese in V", round(2.2 - 1.8, 2), 0.4)

    def lauf(werte, start=False, ein=2.2, aus=1.8):
        z, folge = start, []
        for v in werte:
            if v >= ein:
                z = True
            elif v <= aus:
                z = False
            folge.append(z)
        return folge
    pruefe("19.02", "Tabelle: Zustandsfolge", bits(lauf([1.5, 2.0, 2.3, 2.0, 1.7])), bits([False, False, True, True, False]))
    pruefe("19.01", "einzelne Schwelle 2 V, Folge 1,9 2,1 1,95 2,05", bits([v > 2 for v in [1.9, 2.1, 1.95, 2.05]]), bits([False, True, False, True]))
    f = lauf([2.1, 2.4, 1.9, 1.6])
    wechsel = sum(1 for a, b in zip([False] + f[:-1], f) if a != b)
    pruefe("19 ST", "Anzahl Zustandswechsel", wechsel, 2)
    pruefe("19.04", "Lüfter bei 38 °C nach warmer Phase (Start 40, Stopp 35)", int(lauf([41, 38], False, 40, 35)[-1]), 1)
    pruefe("19.04", "Lüfter bei 38 °C aus kaltem Zustand", int(lauf([30, 38], False, 40, 35)[-1]), 0)
    # F07
    pruefe("F07", "LED-Strom in mA", (5 - 2) / 1e3 * 1e3, 3)
    pruefe("F07", "Strom durch R2 bei 100 kOhm in µA", 5 / 100e3 * 1e6, 50)


def kap20():
    tab = {(0, 0): (0, 0, 1, 1), (0, 1): (0, 1, 1, 0), (1, 0): (0, 1, 1, 0), (1, 1): (1, 1, 0, 0)}
    for (a, b), erw in tab.items():
        ist = (a & b, a | b, 1 - (a & b), 1 - (a | b))
        pruefe("20.04", "Wahrheitstabelle A=%d B=%d" % (a, b), bits(ist), bits(erw))
    pruefe("20.02", "XOR bei 1 und 1", 1 ^ 1, 0)
    pruefe("20.04", "De Morgan: NOR gleich nicht-A und nicht-B", int(all((1 - (a | b)) == ((1 - a) & (1 - b)) for a in (0, 1) for b in (0, 1))), 1)
    pruefe("20.04", "De Morgan: NAND gleich nicht-A oder nicht-B", int(all((1 - (a & b)) == ((1 - a) | (1 - b)) for a in (0, 1) for b in (0, 1))), 1)
    pruefe("20 ST", "Warnlampe: mindestens eine Freigabe fehlt gleich NAND", int(all((1 - (a & b)) == (1 if (a == 0 or b == 0) else 0) for a in (0, 1) for b in (0, 1))), 1)


def kap21():
    pruefe("21.03", "Spannungsänderung über der Kapazität in V", 0.1 + 0.5, 0.6)
    pruefe("21.03", "Ladung in pC", 2 * 0.6, 1.2)
    pruefe("21.03", "scheinbare Kapazität in pF", 1.2 / 0.1, 12)
    pruefe("21.04", "Anstiegszeit 100 Ohm, 50 pF in ns", round(2.2 * 100 * 50e-12 * 1e9, 1), 11)
    pruefe("21.04", "Anstiegszeit bei doppelter Kapazität in ns", round(2.2 * 100 * 100e-12 * 1e9, 1), 22)
    pruefe("21.05", "fehlende Reserve in V", round(3.5 - 2.9, 2), 0.6)
    pruefe("21 ST", "Reserve für hoch in V", 3.0 - 2.0, 1.0)


def kap22():
    pruefe("22.01", "Spannungsänderung in 1 ms in V", 1e-9 * 1e-3 / 10e-12, 0.1)
    pruefe("22.04", "Leistung bei 3,3 V in mW (gerundet)", round(20e-12 * 3.3 ** 2 * 1e6 * 1e3, 3), 0.218)
    pruefe("22.04", "Leistung bei 5 V in mW", 20e-12 * 5 ** 2 * 1e6 * 1e3, 0.5)
    pruefe("22 ST", "Leistungsfaktor bei halber Spannung", (0.5) ** 2, 0.25)


def kap23():
    pruefe("23.01", "5 Ohm bei 3 mA in mV", 5 * 3e-3 * 1e3, 15)
    pruefe("23.01", "5 Ohm bei 2 A in V", 5 * 2, 10)
    pruefe("23.01", "5 Ohm bei 2 A in W", 5 * 2 ** 2, 20)
    pruefe("23.03", "Strom durch 1 kOhm bei 3 V in mA", 3 / 1e3 * 1e3, 3)
    pruefe("23.04", "Detektor mit 10 kOhm Last in mV", 100 * 10 / (10 + 10), 50)
    pruefe("23.04", "Detektor mit 990 kOhm Puffer in mV (gerundet)", round(100 * 990 / 1000), 99)
    pruefe("23.04", "hinter dem Puffer in mV", 99 * 0.9, 89.1)
    pruefe("F15", "3,0 V durch 1 kOhm in mA", 3.0 / 1e3 * 1e3, 3)
    pruefe("F09", "Spannung über dem Kabel in V (vorne 5 V, hinten 0 V)", 5 - 0, 5)


def werkstatt():
    # Anhang A, Versuch P01
    pruefe("A", "Strom durch R2 bei 5 V in µA", 5 / 100e3 * 1e6, 50)
    pruefe("A", "Strom durch R1 bei 3 V in mA", 3 / 1e3 * 1e3, 3)
    pruefe("A", "Spannung an R1 bei 5 V Versorgung und 2 V LED in V", 5 - 2, 3)
    pruefe("A", "3 mA liegen unter der Strombegrenzung von 20 mA", int(3 < 20), 1)
    # Farbcode: braun 1, schwarz 0, rot 2 Nullen, gelb 4 Nullen
    farbe = {"schwarz": 0, "braun": 1, "rot": 2, "orange": 3, "gelb": 4}
    pruefe("A", "R1 braun schwarz rot in Ohm", (farbe["braun"] * 10 + farbe["schwarz"]) * 10 ** farbe["rot"], 1000)
    pruefe("A", "R2 braun schwarz gelb in Ohm", (farbe["braun"] * 10 + farbe["schwarz"]) * 10 ** farbe["gelb"], 100000)
    pruefe("A", "Spannungsabfall am Transistor bei 3 mA und höchstens 5,3 Ohm in mV (gerundet)", round(5.3 * 3e-3 * 1e3), 16)
    pruefe("A", "Schwellenspannung maximal 3 V liegt unter 5 V am Gate", int(3 < 5), 1)
    # Anhang C
    from math import exp
    pruefe("C", "Rest nach einer Zeitkonstante in Prozent (gerundet)", round(exp(-1) * 100), 37)


def bau_p02_p04():
    # Bauanleitungen P02 bis P04 (Entwurfsstand 0.1)
    pruefe("P02", "LED-Strom bei 12 V, 2 V LED, 2,2 kOhm in mA", round((12 - 2) / 2200 * 1e3, 2), 4.55)
    pruefe("P02", "Strom durch R1 (100 kOhm) bei 12 V in mA", round(12 / 100e3 * 1e3, 2), 0.12)
    pruefe("P02", "Verlust einer Schutzdiode bei 0,6 V und 5 mA in mW", 0.6 * 5, 3)
    ref = 5 * 22 / (15 + 22)
    pruefe("P03", "Referenzspannung REF in V", round(ref, 2), 2.97)
    par = lambda a, b: a * b / (a + b)
    def temp(r_ntc, out):
        g = 1 / r_ntc + 1 / 10e3 + 1 / 100e3
        return (5 / r_ntc + out / 100e3) / g
    pruefe("P03", "TEMP mit 10 kOhm und OUT 0 V in V", round(temp(10e3, 0), 2), 2.38)
    pruefe("P03", "TEMP mit 5,6 kOhm vor dem Umschalten in V", round(temp(5.6e3, 0), 2), 3.09)
    pruefe("P03", "TEMP mit 5,6 kOhm nach dem Umschalten in V (Anleitung: 3,36, korrigiert)", round(temp(5.6e3, 5), 2), 3.27)
    pruefe("P03", "NTC beim Einschalten in kOhm", round(par(10e3, 100e3) * (5 / ref - 1) / 1e3, 1), 6.2)
    g = (ref * (1 / 10e3 + 1 / 100e3) - 5 / 100e3) / (5 - ref)
    pruefe("P03", "NTC beim Ausschalten in kOhm", round(1 / g / 1e3, 1), 7.3)
    pruefe("P03", "Gatespannung bei OUT 5 V in V (fast 5 V)", round(5 * 100e3 / (100e3 + 100), 2), 5.0)
    pruefe("P04", "DRAIN bei gesperrtem Q1 in V", round(3.3 * 20 / 21, 2), 3.14)
    pruefe("P04", "GPIO35 bei gesperrtem Q1 in V", round(3.3 * 20 / 21 / 2, 2), 1.57)
    pruefe("P04", "Strom bei 2 V am Drain in mA", round((3.3 - 2) / 1 - 2 / 20, 2), 1.2)
    pruefe("P04", "Maximaler Strom durch R1 in mA", 3.3 / 1, 3.3)
    pruefe("P04", "Fehlstrom im Messpfad in µA", round(3.143 / 20e3 * 1e6), 157)
    # Beispiel.csv: ID = (V33 - UDS) - UDS/20 in µA (mV durch kOhm)
    for uds, soll in ((3140, 3), (3000, 150), (2000, 1200), (400, 2880)):
        pruefe("P04", "Beispiel.csv ID bei UDS %d mV in µA" % uds, round((3300 - uds) - uds / 20), soll)


def bau_p05_p08():
    # Bauanleitungen P05 bis P08 (Entwurfsstand 0.1)
    ref = 5 * 10 / (39 + 10)
    pruefe("P05", "REF in V", round(ref, 3), 1.020)
    pruefe("P05", "Strom bei 100 Ohm in mA", round(ref / 100 * 1e3, 1), 10.2)
    pruefe("P05", "Spannung über R6 (150 Ohm) in V", round(ref / 100 * 150, 2), 1.53)
    pruefe("P05", "DRAIN bei TEST 5 V in V", round(5 - ref / 100 * 150, 2), 3.47)
    pruefe("P05", "Verlustleistung Q1 in mW", round((5 - ref / 100 * 150 - ref) * ref / 100 * 1e3), 25)
    pruefe("P05", "R5 und R6 bei 10,2 mA in V", round(0.0102 * 250, 2), 2.55)
    pruefe("P06", "HALF bei 5 V in V", 5 * 10 / 20, 2.5)
    pruefe("P06", "Eingang über 100 kOhm und 1 MOhm in mVss", round(100 * 1e6 / (1e6 + 1e5)), 91)
    pruefe("P06", "Direkt an 10 kOhm in mVss (gerundet 0,1)", round(100 * 10e3 / (10e3 + 100e3), 1), 9.1)
    pruefe("P06", "Verstärkung 1 + 10/10", 1 + 10 / 10, 2)
    pruefe("P06", "OUT in mVss", round(91 * 2), 182)
    last = 10e3 * 100e3 / (10e3 + 100e3)
    pruefe("P06", "LINE mit Last in mVss", round(182 * last / (last + 1e3)), 164)
    pruefe("P06", "Verstärkung bei R5 = 22 kOhm", round(1 + 22 / 10, 1), 3.2)
    pruefe("P07", "Spannung über 1 Ohm bei 25 mA in mV", 25e-3 * 1 * 1e3, 25)
    pruefe("P07", "Modulspannung in V (kaufmännisch auf 0,01 gerundet)", round(4.8 - 25e-3 * 1 + 1e-9, 2), 4.78)
    pruefe("P07", "Abstand ohne Verstärker in dB", -90 - (-105), 15)
    pruefe("P07", "Abstand mit Verstärker in dB", -75 - (-90), 15)
    pruefe("P07", "Halbe Wellenlänge bei 7 MHz in m (gerundet 0,1)", round(299.79 / 7 / 2, 1), 21.4)
    pruefe("P08", "Spannung über 1 Ohm bei 85 mA in mV", 85e-3 * 1 * 1e3, 85)
    pruefe("P08", "Modulspannung in V (kaufmännisch auf 0,01 gerundet)", round(4.8 - 85e-3 + 1e-9, 2), 4.72)
    pruefe("P08", "Filterverlust in dB", -100 - (-102), 2)
    pruefe("P08", "Stufengewinn in dB", -84 - (-102), 18)
    pruefe("P08", "Gesamtgewinn in dB", -84 - (-100), 16)
    pruefe("P08", "Abstandsgewinn 16 dB minus 13 dB", 16 - 13, 3)


def bau_p09_p12():
    # Bauanleitungen P09 bis P12 (Entwurfsstand 0.1)
    from math import pi, sqrt, log10
    pruefe("P09", "Zeitkonstante 0,91 MOhm mal 10 nF in ms", round(1 / (1 / 1e6 + 1 / 10e6) * 10e-9 * 1e3, 1), 9.1)
    pruefe("P09", "Scheitelwert bei 2 Vss in V", 2 / 2, 1)
    pruefe("P10", "Frequenz 1,44 / ((10k + 2 mal 100k) mal 10 nF) in Hz", round(1.44 / ((10e3 + 2 * 100e3) * 10e-9)), 686)
    pruefe("P10", "Frequenz bei R2 = 82 kOhm in Hz", round(1.44 / ((10e3 + 2 * 82e3) * 10e-9)), 828)
    pruefe("P10", "Untere Schwelle bei 5 V in V", round(5 / 3, 2), 1.67)
    pruefe("P10", "Obere Schwelle bei 5 V in V", round(5 * 2 / 3, 2), 3.33)
    pruefe("P11", "Mittenfrequenz mit 22 kOhm und 10 nF in Hz", round(1 / (2 * pi * 22e3 * 10e-9)), 723)
    def h(f, r=22e3, c=10e-9):
        w = 2 * pi * f
        zc = 1 / (1j * w * c)
        zb = r + zc
        zl = r * zb / (r + zb)
        return abs(zl / (zc + zl) * zc / zb)
    pruefe("P11", "Ausgang bei 720 Hz und 200 mVss in mVss (gerundet, Anleitung: 67)", round(200 * h(720)), 67)
    pruefe("P11", "Ausgang bei 72 Hz in mVss", round(200 * h(72)), 19)
    pruefe("P11", "Ausgang bei 7200 Hz in mVss", round(200 * h(7200)), 19)
    pruefe("P11", "Mittenfrequenz mit 27 kOhm in Hz", round(1 / (2 * pi * 27e3 * 10e-9)), 589)
    par = lambda a, b: a * b / (a + b)
    pruefe("P12", "Eingangswiderstand bei offenem Ausgang in Ohm", round(par(95.3, 71.5 + 95.3), 1), 60.6)
    ein = par(95.3, 71.5 + par(95.3, 50))
    pruefe("P12", "Eingangswiderstand mit 50 Ohm am Ausgang in Ohm", round(ein, 1), 49.8)
    last = par(95.3, 50)
    dam = -20 * log10(last / (71.5 + last) * 1.0)
    pruefe("P12", "Dämpfung bei beidseitig 50 Ohm in dB (Spannungsverhältnis, gerundet)", round(dam), 10)
    pruefe("P12", "Spannung bei 10 dB in Prozent", round(10 ** (-10 / 20) * 100, 1), 31.6)


if __name__ == "__main__":
    kap01(); kap02(); kap03(); kap04(); kap05()
    kap06(); kap07(); kap08(); kap09()
    kap10(); kap11(); kap12(); kap13(); kap14()
    kap15(); kap16(); kap17(); kap18()
    kap19(); kap20(); kap21(); kap22()
    kap23()
    werkstatt()
    bau_p02_p04()
    bau_p05_p08()
    bau_p09_p12()
    n, fehler = len(ergebnisse), ergebnisse.count(False)
    print("\n%d Prüfungen, %d Fehler" % (n, fehler))
    sys.exit(1 if fehler else 0)
