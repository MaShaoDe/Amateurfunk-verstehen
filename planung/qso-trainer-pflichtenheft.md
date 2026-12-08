<!--
SPDX-FileCopyrightText: FerienBSD aka Marcel Sauder
SPDX-License-Identifier: CC-BY-4.0
-->
# Pflichtenheft QSO-Trainer

Stand: 8. Dezember 2026. Version: Entwurf 0.1. Autor: Marcel Sauder aka FerienBSD (mit Claude). Dieses Dokument wird nicht auf der Website veröffentlicht (Ordner `planung/`).

Kennzeichnung: **vorhanden** (gebaut, in PR #4), **Vorschlag** (noch nicht entschieden), **offen** (Frage oder Klärung nötig). Prioritäten sind Vorschläge.

## 1. Ziel

Ein Lernwerkzeug im Browser, mit dem man den Ablauf eines QSO übt: Gerät bedienen, Station finden, Rapport, Name und QTH austauschen, Logbuch führen. Es ist Teil des Lehrwerks «Amateurfunk verstehen» (HB3 und HB9) und läuft ohne Server, ohne Konto und ohne laufende Kosten.

## 2. Architektur (Vorschlag)

Drei Schichten, damit sich Geräte austauschen lassen:

1. **Basismodul QSO-Trainer**: Szenarien, Gegenstationen, Logbuch, Auswertung, Regeln (Klassen, Bänder). Kennt kein bestimmtes Gerät.
2. **Gerätemodul (Skin)**: Foto oder Zeichnung eines Transceivers, bedienbare Flächen, Instrumente, Geräteverhalten, eigene Abstimm-Anleitung. Beschrieben durch eine Gerätedatei (Daten, kein Programmcode).
3. **Zubehörmodul**: Antennentuner, später weitere Geräte (zum Beispiel Mikrofon, Taste), ebenfalls als Skin mit Gerätedatei.

Das Basismodul fragt das Gerätemodul nach Fähigkeiten, nicht nach dem Modell. Beispiele für Fähigkeiten: digitale Frequenzanzeige ja oder nein, eingebauter Antennentuner ja oder nein, Sender mit Abstimmung (Preselect, Plate, Loading) ja oder nein, Kalibrator 25 und 100 kHz, MOX, CW, FM, Relais.

## 3. Ist-Stand (PR #4, Beta)

| Nr. | Was | Status |
|---|---|---|
| I1 | Skin FT-101E aus eigenem Foto, zugeschnitten, Zeiger entfernt | vorhanden |
| I2 | Bandschalter, Betriebsart, Abstimmskala bedienbar (Klick, Ziehen, Mausrad, Tasten) | vorhanden |
| I3 | S-Meter mit Zeiger, Pegel abhängig von der Abstimmung, Störstationen | vorhanden |
| I4 | Szenario «Auf CQ antworten» mit Logbuch, Rapport aus S-Meter, Schluss | vorhanden |
| I5 | Sendeberechtigung HB3 und HB9 aus der Frequenztabelle | vorhanden |
| I6 | Ablesehilfe, Suchbereich, Ton (Rauschen, Sprachausgabe des Browsers) | vorhanden |
| I7 | Code unter GPL-3.0-only, Foto und Doku unter CC BY 4.0 | Vorschlag, in PR #4 |

## 4. Anforderungen

### A. Basismodul

| Nr. | Anforderung | Prio |
|---|---|---|
| A1 | Szenario «CQ rufen»: freie Frequenz suchen, Frage «Ist die Frequenz frei?», CQ-Ruf, Antwort der Gegenstation, QSO | Muss |
| A2 | Szenario «Sender abstimmen» (siehe E) | Muss |
| A3 | Weitere Szenarien als Daten: SOTA und POTA, Contest, DX mit Split, Relais und Simplex | Kann |
| A4 | Auswertung mit Punkten, Fehlerliste und Erklärung zu jedem Fehler | Soll |
| A5 | Logbuch mit Verlauf, Export als ADIF und Textdatei (nur lokal, nichts wird gesendet) | Soll |
| A6 | Reiter «Nachschlagen» (Q-Gruppen, Buchstabieralphabet, Rapport) und «Bandplan» neben dem Logbuch | Soll |
| A7 | Rundgang: kurze Einführung in die Oberfläche beim ersten Start | Kann |
| A8 | Einstellungen: Klasse, Rufzeichen, Name, QTH, Hilfen, Ton | Muss |
| A9 | Oberfläche und QSO-Sprache wählbar (Deutsch zuerst, Englisch später) | Kann |
| A10 | Schwierigkeitsstufen: mit Hilfen, ohne Hilfen, prüfungsnah | Soll |
| A11 | Gegenstationen regelbasiert. Freie Antworten durch ein Sprachmodell nur nach Rückfrage wegen Mehrkosten | Vorschlag |
| A12 | Rufzeichen, Namen und Orte frei erfunden, Hinweis im Programm | Muss |

### B. Gerätemodule (Skins)

| Nr. | Anforderung | Prio |
|---|---|---|
| B1 | Skin FT-101E (Röhrengerät mit Preselect, Plate, Loading) | vorhanden |
| B2 | Skin eines modernen Allband-Transceivers von Yaesu, Modell **offen** (eigenes Foto nötig, Rechte klären) | Soll |
| B3 | Weitere Skins möglich, ohne das Basismodul zu ändern. Ein Skin besteht aus Bild, Gerätedatei, Anleitung | Muss |
| B4 | Gerätedatei beschreibt: Bänder und Segmente, Betriebsarten, Bedienflächen mit Koordinaten, Instrumente mit Zeigerwinkeln, Fähigkeiten, Abstimmverfahren | Muss |
| B5 | Skin wählbar in den Einstellungen, Auswahl wird nur im Browser gemerkt | Soll |
| B6 | Gerät mit digitaler Anzeige zeigt die Frequenz, Gerät ohne (FT-101E) verlangt Ablesen von Band und Skala | Muss |
| B7 | Wiederholbarer Ablauf zur Skin-Herstellung (Foto zuschneiden, Zeiger entfernen, Hebel zeichnen), als Skript im Repo dokumentiert | Vorschlag |
| B8 | Bild so klein wie möglich (aktuell etwa 240 KB), Ladezeit auf dem Handy beachten | Soll |

### C. Antennentuner (Zubehörmodul)

| Nr. | Anforderung | Prio |
|---|---|---|
| C1 | Zuschaltbar, nur für Geräte ohne eingebauten Tuner | Soll |
| C2 | Skin Sommerkamp FC-902 aus eigenem Foto (Instrumente SWR und Leistung, Tune, Load, Band, Power/SWR, SWR Set, Ant Select) | Soll |
| C3 | Weitere Tuner als Skin wählbar. Alle folgen demselben Modell (Tune, Load, Bandbereich, SWR-Abgleich), nur Aussehen und Beschriftung unterscheiden sich | Soll |
| C4 | Der Tuner passt nach Bandwahl die Fehlanpassung an. Ziel: SWR nahe 1 bei kleiner Leistung, dann Betrieb | Soll |
| C5 | Gegenüber dem FC-902 darf ein genauerer Tuner angeboten werden, der besser zum FT-101E passt. Modell **offen** | Kann |
| C6 | Geräte mit eingebautem Tuner blenden den Zubehör-Tuner aus | Muss |

### D. Schritt-für-Schritt-Anleitung zum Abstimmen

| Nr. | Anforderung | Prio |
|---|---|---|
| D1 | Aufrufbar jederzeit, vor allem nach einem Bandwechsel und vor dem Senden | Muss |
| D2 | Optisch ansprechend gestaltet (Schritte nummeriert, Bild des Gerätes mit markiertem Bedienelement, Zeigerstellung, Hinweis zur Anzeige) | Muss |
| D3 | Inhalt je Gerät: Preselect, Plate, Loading, Carrier, Mic Gain, Betriebsart, Anzeigewahl, Sendedauer | Muss |
| D4 | Zwei Wege: mit MOX und mit Kalibrator 25 kHz und 100 kHz | Soll |
| D5 | Moderner Transceiver: Schritte für Preselect, Plate und Loading entfallen, dafür andere Schritte (Leistung einstellen, Tuner, SWR prüfen) | Muss |
| D6 | Anleitung wechselt mit dem Skin automatisch | Muss |
| D7 | Inhalt aus dem **Handbuch des FT-101E**. Es ist **noch nicht geprüft**. Bis dahin sind Abläufe im Trainer als vereinfacht gekennzeichnet | offen |

### E. Abstimmübung (interaktiv)

| Nr. | Anforderung | Prio |
|---|---|---|
| E1 | Bedienbare Knöpfe Preselect, Plate, Loading (drehen mit Ziehen, Rad, Tasten), Zeigerstellung wie im Foto | Muss |
| E2 | Linkes Instrument zeigt im Senden den Plattenstrom (Skala IC), rechtes Instrument die Ausgangsleistung | Muss |
| E3 | Modell: Plate hat ein Minimum (Dip), Loading ein Maximum der Leistung, Preselect ein Maximum der Ansteuerung | Muss |
| E4 | Senden nur kurz (Zeitlimit, danach Hinweis «zu lange gesendet»), Sende-Taste im Programm | Soll |
| E5 | Erfolgskontrolle mit Rückmeldung, was fehlt | Muss |
| E6 | Übung folgt der Anleitung aus D, die beiden bleiben im Inhalt gleich | Muss |
| E7 | Mic Gain, Carrier und Kalibrator als Teil der Übung | Soll |
| E8 | Retusche der Bildstellen für Zeiger Plate, Loading, Preselect und rechtes Instrument fertigstellen | Vorschlag |

### F. Betriebsarten

| Nr. | Anforderung | Prio |
|---|---|---|
| F1 | SSB (LSB unter 10 MHz, USB darüber) | vorhanden |
| F2 | CW als **letzter** Ausbaupunkt (Tonausgabe, Tastenübung, Q-Gruppen) | Soll |
| F3 | FM und Relais beim modernen Gerät | Kann |
| F4 | AM | Kann |

### G. Regeln und Inhalte

| Nr. | Anforderung | Prio |
|---|---|---|
| G1 | Sendebereiche und Leistungen aus der Frequenztabelle des Lehrwerks, bei Änderung nachführen | Muss |
| G2 | Lage der Stationen im Band nach offiziellem Bandplan. Quelle **offen** | offen |
| G3 | Abläufe und Formulierungen auf das Lehrwerk abstimmen (Buchstabieralphabet, Rapport, Schluss) | Muss |
| G4 | Hinweis «Beta» und «reine Simulation» auf der Seite | Muss |

### H. Technik, Integration, Qualität

| Nr. | Anforderung | Prio |
|---|---|---|
| H1 | Einbindung in die Website `sauder.ch/HAM-Radio/educ/lizkurs/` (MkDocs). Art der Einbindung **offen** (Seite im Lehrwerk oder eigenständiges Fenster wie der Prüfungssimulator) | offen |
| H2 | Alles läuft im Browser. Nichts wird gesendet oder gespeichert, ausser der Skin-Wahl und den Einstellungen lokal | Muss |
| H3 | Handy und iPad: Touch, grosse Bedienflächen, Querformat | Soll |
| H4 | Tastaturbedienung und Beschriftungen für Hilfsmittel | Soll |
| H5 | Offline lauffähig (PWA), passt zu «iPad-Version» in STATUS.md | Kann |
| H6 | Lizenzen: Code GPL-3.0-only, Texte, Fotos, Daten CC BY 4.0, mit SPDX-Hinweisen | Vorschlag |
| H7 | Tests: Bau mit `mkdocs build --strict`, Durchspielen im Browser, Prüfung der Gerätedateien | Soll |
| H8 | Kein Kopieren von Gestaltung oder Inhalten fremder Anwendungen | Muss |

## 5. Themen aus der Muster-Darstellung (nur Inspiration)

Eine fremde Anwendung diente als Anregung. Übernommen werden nur Themen, nicht Aussehen oder Texte:

- Liste der Szenarien links, nach Gruppen (Standard, SOTA und POTA, Contest, DX, Relais), mit Kurzbeschreibung.
- Grosse Frequenzanzeige oben mit Betriebsart, Band, SWR, Zeit und S-Meter (bei Geräten mit Anzeige).
- Logbuch rechts mit Reitern «Logbuch», «Nachschlagen», «Bandplan», dazu ADIF-Export.
- Rundgang und Einstellungen in der Kopfzeile, Sprachwahl Oberfläche und QSO.
- Verlauf der Funksprüche als Gespräch, am Ende Auswertung mit Punkten.
- Zusätzlich eigene Ideen: Skins, Zubehör, Anleitungen, Abstimmübung.

## 6. Arbeitsweise

- Kleine Schritte, ein Thema pro Pull Request, Branch von `origin/main`, vor dem Push `origin/main` einmischen.
- Merges darf Claude bei Bedarf selbst ausführen (Anweisung von Marcel vom 8. Dezember 2026). Ein Merge auf `main` startet die Veröffentlichung der Website (etwa 7 Minuten).
- Kosten: Sonnet als Standard. Mehrkosten (Opus, viele grosse Dateien, Websuchen, lange Läufe) nur nach Rückfrage.

## 7. Reihenfolge (Vorschlag)

1. PR #4 prüfen und freigeben (FT-101E, Antworten auf CQ).
2. D7 klären: Handbuch FT-101E beschaffen und Abläufe daraus übernehmen.
3. Gerätedatei (B4) herauslösen, FT-101E als erstes Gerätemodul.
4. Anleitung (D) und Abstimmübung (E).
5. Szenario «CQ rufen» (A1).
6. Antennentuner FC-902 (C).
7. Modernes Allband-Gerät (B2).
8. Logbuch-Ausbau, Nachschlagen, Bandplan (A5, A6, G2).
9. CW (F2).

## 8. Offene Fragen

1. Liegt das Handbuch des FT-101E vor (Abstimmablauf, Skalenablesung, Kalibrator, Meterfunktionen)?
2. Welches moderne Gerät als zweites Skin, und gibt es ein eigenes Foto oder eine Zeichnung?
3. Bleibt es bei Fotos als Skin, oder sollen später gezeichnete Skins dazukommen?
4. Wie wird das Modul in die Website eingebunden (Seite im Lehrwerk, eigenes Fenster, eigene Unterseite)?
5. Welcher Bandplan gilt als Quelle für die Lage der Stationen?
6. Soll es ein genauerer Antennentuner als der FC-902 sein, und welches Modell?
7. Soll die Oberfläche früh zweisprachig sein (Deutsch und Englisch)?
