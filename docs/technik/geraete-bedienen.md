---
title: Geräte vorbereiten und bedienen (Beta)
description: "Beta: Geräte für Senden und Empfangen vorbereiten und bedienen üben. Start mit der Yaesu FT-101-Serie: Röhrensender abstimmen mit Preselect, Plate und Loading."
---

# Geräte vorbereiten und bedienen (Beta)

!!! warning "Beta-Version, reine Simulation"
    Das ist eine **Beta-Version**. Die Simulation ist vereinfacht, die Optimalstellungen sind Beispielwerte und keine Messwerte. Sie ersetzt weder das Handbuch deines Gerätes noch den Funkbetrieb.

Hier übst du, wie du ein Gerät **schnell und sicher** zum Empfangen und Senden bringst. Das Kapitel wächst Gerät für Gerät. Das Üben von Gesprächen steht im [QSO-Trainer](qso-trainer.md).

## Yaesu FT-101-Serie (Röhrenendstufe)

Der FT-101E hat eine Röhrenendstufe. Nach jedem Bandwechsel müssen **Preselect**, **Plate** und **Loading** abgestimmt werden. Der Ablauf unten folgt dem Handbuch (S. 10, in eigenen Worten).

!!! tip "Kurzablauf"
    1. **Empfang:** Band wählen, Preselect auf das grösste Rauschen (grösster S-Wert) stellen. MOX aus.
    2. **Vorabstimmung:** MOX ein, Carrier langsam erhöhen, bis IC knapp über dem Ruhestrom von 60 mA liegt (nicht über 100 mA). Preselect auf Maximum, Plate auf Minimum (Dip). MOX aus.
    3. **Feinabstimmung:** Meter auf PO, Carrier voll auf, MOX nur kurz. Preselect, Loading und Plate je auf Maximum der Leistung, wiederholen, bis kein Gewinn mehr kommt.
    4. **Abschluss:** Carrier auf 0, MOX aus, Meter auf IC, dann die Betriebsart wählen.

    Aufpassen: MOX höchstens 10 Sekunden am Stück, IC nicht über 330 mA. Zum Abstimmen am echten Gerät eine Dummy Load (künstliche Antenne) anschliessen.

<div id="qsoabstimm"></div>

## Weitere Geräte (offen)

Vorschlag für die Reihenfolge, noch nichts davon ist gebaut oder geprüft:

- Sommerkamp FT-277 und weitere Röhrengeräte (ob der Ablauf gleich ist, wird am Handbuch des Gerätes geprüft).
- Geräte von ICOM und Kenwood.
- Neue Geräte (Transceiver mit Digitalanzeige).
- Reine Empfänger, zum Beispiel Yaesu FRG-7.

!!! question "Deine Meinung zählt"
    Welches Gerät soll als Nächstes kommen? Schreib mir: [hamradio@sauder.ch](mailto:hamradio@sauder.ch?subject=R%C3%BCckmeldung%20Ger%C3%A4te%20bedienen%20(Beta)).
