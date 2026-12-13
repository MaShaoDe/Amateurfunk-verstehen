# SPDX-FileCopyrightText: Marcel Sauder aka FerienBSD
# SPDX-License-Identifier: GPL-3.0-only
"""Rechenprüfung der Zahlenbeispiele aus dem FET-Buch (Ausgabe 2027), Kapitel für Kapitel.

Jede Prüfung nennt den Fundort im Buch, die Aussage im Text und die Rechnung.
Aufruf: python3 planung/fet-rechenpruefung.py
Ergebnis: eine Zeile je Prüfung (OK oder FEHLER) und am Ende eine Zusammenfassung.
Der Rückgabewert ist 1, wenn mindestens eine Prüfung fehlschlägt.
"""
from math import isclose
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


if __name__ == "__main__":
    kap01(); kap02(); kap03(); kap04(); kap05()
    n, fehler = len(ergebnisse), ergebnisse.count(False)
    print("\n%d Prüfungen, %d Fehler" % (n, fehler))
    sys.exit(1 if fehler else 0)
