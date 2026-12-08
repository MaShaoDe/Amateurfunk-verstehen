<!--
SPDX-FileCopyrightText: FerienBSD aka Marcel Sauder
SPDX-License-Identifier: CC-BY-4.0
-->
# Pflichtenheft QSO-Trainer

Stand: 8. Dezember 2026. Version: Entwurf 0.3. Autor: Marcel Sauder aka FerienBSD (mit Claude). Quelle für Gerätedaten: Instruction Manual FT-101E/EE/EX (Yaesu Musen), 43 Seiten, bisher gelesen: Seiten 1 bis 13. Dieses Dokument wird nicht auf der Website veröffentlicht (Ordner `planung/`).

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
| I8 | Hauptskala im rechten Fenster als beweglicher Streifen mit Haarlinie, gekoppelt an den Abstimmring (schwarz oben, rot unten = schwarz plus 500, 100 kHz = 82 Bildpunkte). Die Foto-Skala ist überdeckt. Bogenform und Keilmaske des Fensters sind vereinfacht | vorhanden, Beta |
| I9 | Band 160 m: Skalenanfang 1500 kHz, 1800 bis 2000 kHz liegen bei Position 300 bis 500, rote Zahlen 800 bis 1000. Am Handbuch S. 9 geprüft: rote Zahl plus 1 MHz (160 m) oder plus 3 MHz (80 m) | vorhanden, geprüft |
| I10 | Skalenring dreht 100 kHz pro Umdrehung (100 Marken zu 1 kHz, passt zu S. 9: Mantel in 1-kHz-Schritten, 100 Marken). Das Handbuch nennt auf S. 6 aber 16 kHz pro Umdrehung. Widerspruch im Handbuch, Annahme 100 kHz bleibt (Vorschlag), am Gerät prüfen | offen |

## 3a. Erkenntnisse aus dem Handbuch (zusammengefasst, nicht kopiert)

Seitenzahlen beziehen sich auf das Handbuch. Alles in eigenen Worten, das Handbuch selbst gehört nicht ins Repo.

- **Hauptskala (S. 9):** Das rechte Fenster ist die Hauptskala, ein beweglicher Streifen mit fester Haarlinie, Teilung 25 kHz je 100 kHz. Schwarze Zahlen (0 bis 500) gelten für 40, 20, 15, 10A, 10C, rote Zahlen für 160, 80, 10B, 10D. Der Mantel um den Abstimmknopf hat 1-kHz-Schritte. Beispiele: schwarz 148 auf 40 m ergibt 7,148 MHz, rot 648 auf 80 m ergibt 3,648 MHz, auf 10B 28,648 MHz.
- **Linkes Instrument (S. 7):** Im Empfang S-Meter. Im Senden wählt der Schalter METER zwischen IC (Katodenstrom der Endröhren), PO (relative Leistung) und ALC.
- **Empfängerkalibrierung (S. 9):** Mit dem Kalibrator 100 kHz auf einen 100-kHz-Punkt abstimmen, Preselect auf grösste S-Meter-Anzeige, auf Schwebungsnull mit dem Kalibratorsignal, dann den Mantel (Reibung) auf 0 drehen. Clarifier aus. Nach jedem Wechsel LSB, USB, AM, CW neu kalibrieren. Kalibrator 25 kHz zur Kontrolle, danach aus.
- **Sender abstimmen (S. 10):** Nur an Dummy-Last oder angepasster Antenne. Vorbereitung: Heizung 60 Sekunden, Ruhestrom 60 mA (BIAS unter dem Deckel), ALC-Abgleich. Vorabstimmung: Preselect auf grösstes Rauschen im Empfang, dann MOX, Carrier bis der Strom knapp über dem Ruhestrom liegt (nicht über 100 mA), Preselect auf Maximum, Plate auf Minimum (Dip), zurück auf PTT. Feinabstimmung: Meter auf PO, Carrier voll auf, MOX nur kurz (höchstens 10 Sekunden am Stück), Preselect, Loading und Plate je auf Maximum, wiederholen bis kein Gewinn mehr. Danach Carrier auf 0, Meter auf IC, Betriebsart wählen. Zeitgrenzen einhalten, sonst droht Schaden an den Endröhren.
- **Loading-Richtwerte (S. 10, Skalenzahl):** 160 m: 5, 80 m: 5, 40 m: 5½, 20 m: 3½, 15 m: 3, 10A bis 10D: 4. Im Scan steht bei 10A eine handschriftliche Notiz (offen).
- **SSB (S. 11):** Meter auf ALC, PTT, Mic Gain so, dass der Zeiger beim Sprechen bis zur Mitte des grünen Bereichs geht. VOX mit VOX Gain, Antitrip und Delay. Process mit Level, Zeiger im grünen Bereich. Strom bei gedrückter Taste höchstens 330 mA (Bänder unter 15 m) und 280 mA (10 m).
- **CW und AM (S. 11):** CW: Leistung über den Carrier-Hebel. AM: Carrier im IC-Bereich auf etwa 150 mA, Mic Gain so, dass sich der Zeiger kaum bewegt, 150 mA nicht überschreiten.
- **Warnungen (S. 3, 11):** Nie ohne Antenne oder Dummy-Last senden. Auf 160 m zwischen 1820 und 1900 kHz Plattenstrom höchstens 140 mA.
- **Technische Daten (S. 2):** 160 bis 10 m, Eingangsleistung 260 W PEP (SSB). Für HB3 gelten in der Schweiz 100 W, der Trainer muss die Leistungsgrenze beim Einstellen des Carriers erwähnen.

## 4. Anforderungen

### A. Basismodul

| Nr. | Anforderung | Prio |
|---|---|---|
| A1 | Szenario «CQ rufen»: freie Frequenz suchen, Frage «Ist die Frequenz frei?», CQ-Ruf, Antwort der Gegenstation, QSO | Muss, vorhanden (Beta, PR 8) |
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
| B9 | Hauptskala im rechten Fenster als beweglicher Streifen mit Haarlinie (schwarz und rot, 25-kHz-Teilung), gekoppelt an den Abstimmknopf | Muss |
| B10 | Frequenz = Skalenanfang plus Skalenwert, getrennt nach schwarzen und roten Bändern (siehe 3a) | Muss |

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
| D7 | Inhalt aus dem **Handbuch des FT-101E**. Handbuch liegt vor (Seiten 1 bis 13 gelesen, Zusammenfassung in 3a). Rest des Handbuchs und Abgleich am Gerät **offen** | offen |
| D8 | Warnhinweise in der Anleitung: Dummy-Last, Zeitgrenzen bei MOX, Stromgrenzen, 160-m-Grenze, Leistungsgrenze HB3 | Muss |

### E. Abstimmübung (interaktiv)

| Nr. | Anforderung | Prio |
|---|---|---|
| E1 | Bedienbare Knöpfe Preselect, Plate, Loading (drehen mit Ziehen, Rad, Tasten), Zeigerstellung wie im Foto | Muss |
| E2 | Linkes Instrument zeigt je nach METER-Schalter IC, PO oder ALC (nicht das rechte Fenster, das ist die Hauptskala) | Muss |
| E3 | Modell: Plate hat ein Minimum (Dip), Loading ein Maximum der Leistung, Preselect ein Maximum der Ansteuerung | Muss |
| E4 | Senden nur kurz (Zeitlimit, danach Hinweis «zu lange gesendet»), Sende-Taste im Programm | Soll |
| E5 | Erfolgskontrolle mit Rückmeldung, was fehlt | Muss |
| E6 | Übung folgt der Anleitung aus D, die beiden bleiben im Inhalt gleich | Muss |
| E7 | Mic Gain, Carrier und Kalibrator als Teil der Übung | Soll |
| E8 | Retusche der Bildstellen für Zeiger Plate, Loading, Preselect und das rechte Fenster (Hauptskala) fertigstellen. Messwerte siehe Anhang A | Vorschlag |
| E9 | Empfängerkalibrierung: Kalibrator-Schalter 25 und 100 kHz bedienbar, Mantel mit Anfangsfehler, Schwebungsnull hörbar, Mantel auf 0 stellen | Soll |
| E10 | Vorarbeiten vor dem Senden: Heizer, Aufwärmzeit 60 Sekunden, Ruhestrom 60 mA, ALC-Abgleich | Kann |
| E11 | Ablauf der Abstimmung wie im Handbuch (Vorabstimmung mit MOX, Feinabstimmung mit PO, Loading-Richtwerte je Band) | Muss |
| E12 | MOX-Zeitgrenze (10 Sekunden am Stück) und Überlast als Fehler mit Erklärung | Muss |
| E13 | Echte Skalen nach Fotos: Zifferblatt (S 1 bis 9 und dB 20, 40, 60, IC 0 bis 0,5 A, ALC-Zone grün ab etwa 0,2), Plate und Preselect mit Bandmarken (Plate: 80, 40, 160, 20, 15, 10, Preselect: 160, 80, 40, 20, 15, 10) und Zahlenskala. PO-Skala **offen** (Handbuch S. 7) | Muss, in der Abstimmübung vorhanden (PR Skalen, Version 1.78): Zifferblatt mit S, dB, I.C und ALC grün, Bandmarken Plate und Preselect, Loading-Zahlen, Winkel nach Anhang A. Im Hauptfenster (Funkverkehr) bleibt das Foto. Lage der 10A bis 10D innerhalb der Marke 10 ist eine Annahme |

### F. Betriebsarten

| Nr. | Anforderung | Prio |
|---|---|---|
| F1 | SSB (LSB unter 10 MHz, USB darüber) | vorhanden |
| F2 | CW als **letzter** Ausbaupunkt (Tonausgabe, Tastenübung, Q-Gruppen) | Soll |
| F3 | FM und Relais beim modernen Gerät | Kann |
| F4 | AM | Kann |
| F5 | CW und AM mit Carrier-Hebel und Stromgrenzen nach Handbuch S. 11 | Soll |

### G. Regeln und Inhalte

| Nr. | Anforderung | Prio |
|---|---|---|
| G1 | Sendebereiche und Leistungen aus der Frequenztabelle des Lehrwerks, bei Änderung nachführen | Muss |
| G2 | Lage der Stationen im Band nach offiziellem Bandplan. Quelle **offen** | offen |
| G3 | Abläufe und Formulierungen auf das Lehrwerk abstimmen (Buchstabieralphabet, Rapport, Schluss) | Muss |
| G4 | Hinweis «Beta» und «reine Simulation» auf der Seite | Muss |
| G5 | Phrasenkatalog als Daten mit mehreren richtigen Varianten je Schritt und variierenden Gegenstationen, siehe `planung/qso-phrasenkatalog.md` | Vorschlag |
| G6 | Beispiele und Szenarien nur mit Bändern, die für die gewählte Klasse erlaubt sind (HB3 nicht auf 40 m laut Frequenztabelle) | Muss |
| G7 | 50 Übungsdialoge als Daten mit Markierungen (Band, Betriebsart, Klasse, Typ). Der Trainer zeigt nur Dialoge, die zu den Fähigkeiten des gewählten Geräts passen (FT-101E: 160 bis 10 m SSB, etwa 29 von 50). Namen, Orte und Rufzeichen vorher durch erfundene ersetzen | vorhanden (Version 1.81): Daten in `docs/assets/data/qso-dialoge.json`, Reiter «Übungsdialoge» in der Vollbild-Ansicht, Filter nach Gerät, Klasse, Typ und Band. FT-101E: 29 von 50. Fähigkeiten des Geräts stehen vorläufig im Skript und wandern später in die Gerätedatei (B4) |

### H. Technik, Integration, Qualität

| Nr. | Anforderung | Prio |
|---|---|---|
| H1 | Einbindung in die Website `sauder.ch/HAM-Radio/educ/lizkurs/` (MkDocs). Art der Einbindung **offen** (Seite im Lehrwerk oder eigenständiges Fenster wie der Prüfungssimulator) | offen |
| H2 | Alles läuft im Browser. Nichts wird gesendet oder gespeichert, ausser der Skin-Wahl und den Einstellungen lokal | Muss |
| H3 | Rechner zuerst. iPad zweitrangig (Touch, grosse Bedienflächen, Querformat), Handy zurückgestellt (Wunsch Marcel, 8. Dezember 2026) | Kann |
| H4 | Tastaturbedienung und Beschriftungen für Hilfsmittel | Soll |
| H5 | Offline lauffähig (PWA), passt zu «iPad-Version» in STATUS.md | Kann |
| H6 | Lizenzen: Code GPL-3.0-only, Texte, Fotos, Daten CC BY 4.0, mit SPDX-Hinweisen | Vorschlag |
| H7 | Tests: Bau mit `mkdocs build --strict`, Durchspielen im Browser, Prüfung der Gerätedateien | Soll |
| H8 | Kein Kopieren von Gestaltung oder Inhalten fremder Anwendungen. Handbuchtexte nur in eigenen Worten, Handbuch selbst nicht ins Repo | Muss |

### J. Digitale Frequenzanzeige und Mini-Shack (Option, später)

Idee von Marcel (8. Dezember 2026): Neben dem Antennentuner ein zuschaltbares Digital Display, das die Frequenz anzeigt. Zusammen mit Transceiver und Tuner entsteht ein kleines Shack auf dem Bildschirm. Kein Bestandteil der ersten Ausbaustufen.

| Nr | Anforderung | Prio |
|---|---|---|
| J1 | Zubehörmodul «Digital Display» als Skin aus eigenem Foto (Yaesu YC-601B: 6-stellige Anzeige, HOLD, COUNTER 1S und 0.1S, INPUT, BAND-Schalter 160 bis 10D, AUX, JJY/WWV, CALIB, POWER) | Vorschlag |
| J2 | Zuschaltbar wie der Tuner. Zeigt die Frequenz des Transceivers (Fähigkeit «digitale Frequenzanzeige» ersetzt das Ablesen, siehe B6) | Vorschlag |
| J3 | Der BAND-Schalter des Zählers folgt dem Bandschalter des Transceivers, Fehlstellung ergibt falsche oder keine Anzeige (Lerneffekt) | Vorschlag |
| J4 | Mini-Shack: Transceiver, Antennentuner und Digital Display gleichzeitig auf dem Bildschirm, einzeln ein- und ausblendbar, Handy im Querformat mit Umschalten | Vorschlag |
| J5 | Anleitung «Frequenzzähler benutzen» (Einschalten, Band, Torzeit 1 s und 0.1 s, HOLD, Kalibrierung, Ablesen). Inhalt aus dem Handbuch des YC-601B, **offen** (Handbuch noch nicht gelesen) | Vorschlag |
| J6 | Anleitung «Antennentuner benutzen» (Tune, Load, SWR-Abgleich, Ablauf mit kleiner Leistung), passt zu C und D | Vorschlag |
| J7 | Beide Anleitungen aufrufbar wie D1, mit Bild und markiertem Bedienelement | Vorschlag |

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
- PRs merged nur Marcel, ausser er erlaubt es ausdrücklich im jeweiligen Chat. Ein Merge auf `main` startet die Veröffentlichung der Website (etwa 7 Minuten). Kein Push auf `main`, kein Force Push, kein Rebase. Commits und PRs ohne Claude-Zeilen, Autor Marcel Sauder (noreply-Adresse).
- Kosten: Sonnet als Standard. Mehrkosten (Opus, viele grosse Dateien, Websuchen, lange Läufe) nur nach Rückfrage.

## 7. Reihenfolge (Vorschlag)

1. PR #4 prüfen und freigeben (FT-101E, Antworten auf CQ).
2. PR #4 korrigieren: Hauptskala im rechten Fenster (B9, B10), 160 m (I9), Skalenring (I10, am Gerät prüfen). Handbuch liegt vor.
3. Gerätedatei (B4) herauslösen, FT-101E als erstes Gerätemodul.
4. Anleitung (D) und Abstimmübung (E).
5. Szenario «CQ rufen» (A1).
6. Antennentuner FC-902 (C).
7. Modernes Allband-Gerät (B2).
8. Logbuch-Ausbau, Nachschlagen, Bandplan (A5, A6, G2).
9. CW (F2).
10. Option: Digital Display und Mini-Shack mit Anleitungen (J), nach dem Tuner (6).

## 8. Offene Fragen

1. Handbuch liegt vor. Offen: Seiten 14 bis 43 (Abgleich, Schaltbilder) lesen, nur falls nötig. Welche Variante hat dein Gerät (E, EE oder EX)?
2. Welches moderne Gerät als zweites Skin, und gibt es ein eigenes Foto oder eine Zeichnung?
3. Bleibt es bei Fotos als Skin, oder sollen später gezeichnete Skins dazukommen?
4. Wie wird das Modul in die Website eingebunden (Seite im Lehrwerk, eigenes Fenster, eigene Unterseite)?
5. Welcher Bandplan gilt als Quelle für die Lage der Stationen?
6. Soll es ein genauerer Antennentuner als der FC-902 sein, und welches Modell?
7. Soll die Oberfläche früh zweisprachig sein (Deutsch und Englisch)?
8. Wie viele kHz bewegt eine Umdrehung des Abstimmknopfes an deinem Gerät (Handbuch S. 6: 16 kHz, S. 9 und Mantelskala: Mantel 0 bis 99)?
9. Wo bildet das Haarlinienfenster die 100-kHz-Marken ab (Abstand der Zahlen im Fenster), damit die Hauptskala masstäblich gezeichnet werden kann?
10. Digital Display: Handbuch des YC-601B vorhanden, und genügt das eigene Foto als Skin?

## Anhang A. Messwerte Skin FT-101E

Koordinaten gelten für das zugeschnittene Foto (2576 mal 1180 Punkte, Zuschnitt aus dem Original 2576 mal 1450 ab y = 150). Winkel in Grad, 0 = oben, im Uhrzeigersinn. Werte sind aus dem Foto geschätzt und im Code (`docs/javascripts/qso-1.js`) für Band, Betriebsart, Skalenring und S-Meter schon verwendet. Die Werte für Plate, Loading, Preselect und Hauptskala sind noch **nicht im Code**.

| Element | Mitte der Kappe | Radius | Hebel oder Zeiger | Stellungen (Winkel) |
|---|---|---|---|---|
| Plate | 1978, 302 | 56 | Keil, Radius 118, jetzt bei -27 (40 m) | 80: -50, 40: -23,5, 160: -6, 20: 28, 15: 54, 10: 79 |
| Loading | 2413, 305 | 55 | Lasche, Radius 122, jetzt bei -56 | Skalenzahl 0: -91, 2: -75, 4: -51, 6: -26, 8: 9, 10: 47 |
| Preselect | 1969, 662 | 56 | Keil, Radius 129, jetzt bei -2 (40 m) | 160: -123, 80: -45, 40: -1, 20: 30, 15: 69, 10: 110 |
| Skalenring | Mitte 1389, 829, Aussenradius 260 | | fester Foto-Ausschnitt um 1392, 860 mit Radius 202 darüber | 100 Teilungen, Zahlen alle 10 |
| Hauptskala (rechtes Fenster) | Haarlinie x = 1385, Fenster x 1157 bis 1612, y 195 bis 390 | | Streifen schwarz 0 bis 500, rot 500 bis 1000 | Teilung 25 kHz |

Retusche (Foto vom 8. Dezember 2026, Original 2576 mal 1450): S-Meter-Zeiger, Zeigerlappen von Band und Betriebsart sind im Repo-Bild entfernt. Entfernt, aber noch nicht im Repo-Bild: Keile von Plate und Preselect, Lasche von Loading, Zeiger im rechten Fenster. Beim rechten Fenster bleiben nach dem Entfernen Artefakte (Ziffer 0 beschädigt), besser Fenster neu zeichnen.

### Nachmessung an Nahaufnahmen (8. Dezember 2026, Version 1.80)

Gemessen an den Nahaufnahmen (Genauigkeit etwa 3 Grad). Sie ersetzen die Schätzwerte der Tabelle oben für Preselect, Plate, Loading und Carrier in der Abstimmübung. Alle Skalen laufen linear über die aufgedruckten Zahlen 0 bis 10.

| Knopf | Zahl 0 | Zahl 10 | Bandmitten (Winkel) |
|---|---|---|---|
| Preselect | 164 (= -196) | 135 | 160: -158, 80: -78, 40: 5, 20: 54, 15: 93, 10: 118 (Bogen 101 bis 135) |
| Plate | -85 | 83 | 80: -43, 40: -1, 160: 22, 20: 47, 15: 61, 10: 74 |
| Loading | -90 | 90 | Richtwerte aus dem Handbuch als Skalenzahl |
| Carrier (Mic Gain) | -150 | 150 | - |

Abweichung gegenüber der ersten Schätzung: Die Preselect-Skala läuft über etwa 330 Grad (nicht 240), Loading und Carrier sind gleichmässig geteilt. Die Lage von 10A bis 10D innerhalb der Marke 10 bleibt eine Annahme.
