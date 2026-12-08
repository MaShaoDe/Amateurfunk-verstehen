---
title: QSO-Trainer (Beta)
description: "Beta: QSO-Trainer mit dem Frontpanel eines FT-101E. Band, Betriebsart und Frequenz einstellen, eine CQ-Station finden und ein QSO mit Rapport, Name und QTH führen."
---

# QSO-Trainer (Beta)

!!! warning "Beta-Version, reine Simulation"
    Das ist eine **Beta-Version**. Alle Rufzeichen, Namen und Orte sind **frei erfunden**. Die Simulation erklärt den Ablauf eines QSO, sie ersetzt keine Prüfung und keinen Funkbetrieb. Die Skala des Gerätes ist vereinfacht nachgebildet (Hauptskala als gerader Streifen, 100 kHz pro Umdrehung des Rings, 500 kHz pro Band), die Bedienung am echten FT-101E ist noch nicht mit dem Handbuch abgeglichen.

Das Gerät ist ein **Yaesu FT-101E** (Foto: FerienBSD). Er hat keine Digitalanzeige: Die Frequenz ergibt sich aus Bandschalter und Skala. Genau das übst du hier: Im rechten Fenster steht die Hauptskala (schwarze Zahlen, bei 160, 80, 10B und 10D die roten Zahlen).

Wähle das **Szenario**: «Auf CQ antworten» (Standard) oder «CQ rufen». Bei «CQ rufen» suchst du selbst eine freie Frequenz, fragst «QRL?», rufst CQ und führst das QSO mit der Station, die antwortet.

1. Drücke **Neue Aufgabe**. Bei «Auf CQ antworten» ruft eine Station CQ.
2. Stelle den **Bandschalter** ein (auf eine Beschriftung klicken oder auf die linke oder rechte Hälfte des Knopfes).
3. Wähle die **Betriebsart**. Unter 10 MHz wird LSB benutzt, darüber USB.
4. Drehe an der **Abstimmskala** (mit der Maus ziehen, mit dem Mausrad, mit den Pfeiltasten oder mit den Knöpfen unter dem Foto). Das S-Meter schlägt aus, wenn du eine Station triffst. Daneben hörst du auch Gespräche anderer Stationen.
5. Lies im Empfangsfenster, was die Station sagt, und führe das QSO: Rufzeichen, Antwort, Logbuch, Rapport, Schluss.

Je weniger Hilfe du einschaltest, desto näher kommst du der Prüfung und dem echten Funkbetrieb. Der Ton (Rauschen und Sprachausgabe deines Browsers) ist optional.

[Vollbild öffnen](qso-vollbild.md){ .md-button .md-button--primary }

<div id="qsotrainer"></div>

## Sender abstimmen (Übung)

Ein Röhrensender wie der FT-101E muss nach jedem Bandwechsel abgestimmt werden: **Preselect**, **Plate** und **Loading**. Die Übung folgt dem Ablauf aus dem Handbuch (eigene Worte, vereinfachtes Modell). Die Optimalstellungen der Bänder sind Beispielwerte. Aufpassen: MOX höchstens 10 Sekunden am Stück und IC nicht über 330 mA.

<div id="qsoabstimm"></div>

!!! info "Hinweise zur Simulation"
    - Die Sendebereiche für HB3 und HB9 stammen aus der [Frequenztabelle](uebungsblatt-frequenztabelle.md). Die Lage der Stationen im Band ist eine Annahme und folgt nicht dem offiziellen Bandplan.
    - Rapport: Die erste Ziffer ist die Lesbarkeit, die zweite der S-Wert, den dein S-Meter anzeigt.
    - Nichts wird gespeichert oder gesendet. Alles läuft in deinem Browser.

!!! question "Deine Meinung zählt"
    Was fehlt, was stört, wo ist der Ablauf falsch? Schreib mir: [hamradio@sauder.ch](mailto:hamradio@sauder.ch?subject=R%C3%BCckmeldung%20QSO-Trainer%20(Beta)).
