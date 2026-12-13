---
title: Geräte vorbereiten und bedienen (Beta)
description: "Beta: Geräte für Senden und Empfangen vorbereiten und bedienen üben. Start mit der Yaesu FT-101-Serie: Röhrensender abstimmen mit Preselect, Plate und Loading."
---

# Geräte vorbereiten und bedienen (Beta)

!!! warning "Beta-Version, reine Simulation"
    Das ist eine **Beta-Version**. Die Simulation ist vereinfacht, die Optimalstellungen sind Beispielwerte und keine Messwerte. Sie ersetzt weder das Handbuch deines Gerätes noch den Funkbetrieb.

Hier übst du, wie du ein Gerät **schnell und sicher** zum Empfangen und Senden bringst. Das Kapitel wächst Gerät für Gerät. Das Üben von Gesprächen steht im [QSO-Trainer](qso-trainer.md).

## Yaesu FT-101-Serie (Röhrenendstufe)

### Worum geht es?

Eine Transistor-Endstufe nimmt fast jede Antenne breitbandig hin. Eine **Röhrenendstufe** nicht: Ihr Anodenkreis ist ein Schwingkreis, der auf die Sendefrequenz **abgestimmt** und an die Antenne **angepasst** werden muss. Ist das nicht der Fall, liefert der Sender wenig Leistung, die Röhren werden zu heiss und es entstehen Oberwellen, die andere stören.

Drei Knöpfe machen das:

- **Preselect:** stimmt den Vorkreis vor der Endstufe auf das Band ab. Im Empfang stellst du ihn auf das grösste Rauschen.
- **Plate:** stimmt den Anodenkreis der Endröhren ab. Bei richtiger Stellung fällt der Anodenstrom (IC) kurz ein, das ist der **Dip**.
- **Loading:** koppelt den Sender an die Antenne. Mehr Loading entzieht dem Kreis mehr Leistung und verbreitert die Abstimmung.

Die Knöpfe beeinflussen sich gegenseitig, darum wird in der Reihenfolge Empfang, Vorabstimmung, Feinabstimmung mehrmals nachgestellt. Abgestimmt wird mit wenig Leistung und nur kurz, weil die Röhren in falscher Stellung Schaden nehmen.

### Welche Geräte betrifft das?

Alle Geräte mit Röhren in der Endstufe. Aus meiner Kenntnis sind das zum Beispiel die Yaesu FT-101-Serie und der Sommerkamp FT-277 sowie die Hybridgeräte (Röhrenendstufe, sonst Transistoren) anderer Hersteller aus den 1970er-Jahren. Das ist **noch nicht geprüft**. Ob der Ablauf bei jedem Gerät gleich ist, und wo er abweicht (Knöpfe, Reihenfolge, Strom- und Zeitgrenzen), wird recherchiert und hier nachgetragen (offen). Reine Transistorgeräte brauchen diese Abstimmung nicht.

### Ablauf am FT-101E

Der Ablauf folgt dem Handbuch (S. 10, in eigenen Worten).

!!! tip "Kurzablauf"
    1. **Empfang:** Band wählen, Preselect auf das grösste Rauschen (grösster S-Wert) stellen. MOX aus.
    2. **Vorabstimmung:** MOX ein, Carrier langsam erhöhen, bis IC knapp über dem Ruhestrom von 60 mA liegt (nicht über 100 mA). Preselect auf Maximum, Plate auf Minimum (Dip). MOX aus.
    3. **Feinabstimmung:** Meter auf PO, Carrier voll auf, MOX nur kurz. Preselect, Loading und Plate je auf Maximum der Leistung, wiederholen, bis kein Gewinn mehr kommt.
    4. **Abschluss:** Carrier auf 0, MOX aus, Meter auf IC, dann die Betriebsart wählen.

    Aufpassen: MOX höchstens 10 Sekunden am Stück, IC nicht über 330 mA. Zum Abstimmen am echten Gerät eine Dummy Load (künstliche Antenne) anschliessen.

**Ton einschalten (Beta):** Im Empfang hörst du Rauschen mit gelegentlichem Knistern, wie es bei Kurzwelle durch atmosphärische Störungen typisch ist. Mit MOX schaltet das Relais (Klick), das Empfangsrauschen verstummt und es brummt das Netzteil, bei mehr Strom etwas stärker. Der Klang ist angenähert und kein Mitschnitt eines echten Gerätes.

<div id="qsoabstimm"></div>

<small>Grafik der Frontplatte: Marcel Sauder aka FerienBSD, mit KI-Hilfe aus eigenen Fotos erstellt, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.de).</small>

## Weitere Geräte (offen)

Vorschlag für die Reihenfolge, noch nichts davon ist gebaut oder geprüft:

- Sommerkamp FT-277 und weitere Röhrengeräte (ob der Ablauf gleich ist, wird am Handbuch des Gerätes geprüft).
- Geräte von ICOM und Kenwood.
- Neue Geräte (Transceiver mit Digitalanzeige).
- Reine Empfänger, zum Beispiel Yaesu FRG-7.

!!! question "Deine Meinung zählt"
    Welches Gerät soll als Nächstes kommen? Schreib mir: [hamradio@sauder.ch](mailto:hamradio@sauder.ch?subject=R%C3%BCckmeldung%20Ger%C3%A4te%20bedienen%20(Beta)).
