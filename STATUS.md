# Status: Amateurfunk verstehen. Lernen für HB3 und HB9 (Schweiz)

Stand: 11. Dezember 2026, Version 1.96. Diese Datei ist für Marcel und für neue Chats. Sie wird nicht auf der Website veröffentlicht.

## QSO-Trainer (Beta, live seit 8. Dezember 2026)

Live: `technik/qso-trainer.html` und Vollbild `technik/qso-vollbild.html` (Reiter Funkverkehr, Abstimmübung, Übungsdialoge). Enthalten: FT-101E mit Hauptskala, Szenarien «Auf CQ antworten» und «CQ rufen», Abstimmübung (Handbuch S. 10) mit echten Skalen (an Nahaufnahmen nachgemessen), 50 Übungsdialoge mit Filter nach Gerät, Klasse, Typ und Band (FT-101E: 29 von 50, Daten `docs/assets/data/qso-dialoge.json`), HB3 nur auf zugelassenen Bändern. Pflichtenheft: `planung/qso-trainer-pflichtenheft.md`. Phrasen: `planung/qso-phrasenkatalog.md` (Entwurf). Doku-PRs #6 (Digital Display) und #9 (Phrasenkatalog) sind offen.

Erledigt am 8. Dezember 2026: Vollbild (PR #13), echte Skalen (#15), Nachmessung der Winkel (#17), Übungsdialoge (#18). Am 13. Dezember: alle Dialoge durchgesehen und korrigiert, Datensatz auf 850 Dialoge erweitert (2.22). Offen: weitere Fehler melden, Marcel nennt Beispiele. Nächster Schritt (Vorschlag, ein PR, erst nach Okay von Marcel): Sprachausgabe verbessern. Weitere Ideen (offen): PO-Skala (Handbuch S. 7), vollständig freigestelltes Gerätebild (braucht neues Foto mit ganzem Gehäuse, alle Koordinaten müssten neu vermessen werden), Gerätedatei herauslösen (Pflichtenheft B4). Zuerst Rechner, Handy zurückgestellt. Start-Prompt: `planung/start-prompt-qso-trainer.md`. Merges: nur Marcel, ausser er erlaubt es ausdrücklich im jeweiligen Chat (so am 8. Dezember 2026 im QSO-Trainer-Chat).

## Geräte bedienen (Beta, neu)

Seite `technik/geraete-bedienen.html` mit der Abstimmübung (vorher im QSO-Trainer, dort und im Vollbild entfernt). Vorschlag für später (offen): FT-277, ICOM, Kenwood, neue Geräte, Empfänger FRG-7. Ob FT-277 gleich abgestimmt wird, ist nicht geprüft. Abstimmskript aktuell `qso-abstimm-9.js` (2.15): Bedienfläche auf der entzerrten Grafik `ft101e-render.jpg` (eingebrannte Zeiger und Nadel retuschiert, Skript `planung/ft101e-render-retusche.py`, Original `planung/ft101e-render-original.jpg`, Grafik von Marcel Sauder, erstellt mit KI-Hilfe aus eigenen Fotos, Lizenz CC BY 4.0, Namensnennung «Marcel Sauder aka FerienBSD»), Zeiger und Hebel gezeichnet. «Neu starten» wählt ein zufälliges Band, Knöpfe starten zufällig, Ton lauter (2.08). PO-Anzeige und Marken bei 60 und 100 mA nach Handbuch S. 10 (2.10). Neu in 2.14: Grafik statt Foto. Neu in 2.13: Bandwahl per Klick auf die Beschriftung. Neu in 2.12: BAND und AF GAIN am Foto bedienbar, Bandwechsel lässt das Gerät eingeschaltet. Neu in 2.11: erst HEATER und POWER ein (Aufwärmen 5 s statt 60 s), MODE auf TUNE, dann abstimmen; in LSB und USB gibt es keinen Träger. Offen: Test auf echtem Handy, Hörtest des Tons, Verhalten bei Fehlanpassung (Zeiger über Skalenende, Handbuch S. 10) nicht nachgebildet.

## Was das ist

Offenes Lehrwerk von Marcel Sauder aka FerienBSD, CC BY 4.0. Live unter https://www.sauder.ch/HAM-Radio/educ/lizkurs/. Technik: MkDocs 1.6 mit Material, `--strict`, `use_directory_urls: false`, `navigation.instant`.

## Veröffentlichen

- Push auf `main` startet die GitHub Action `.github/workflows/deploy.yml`: Seite bauen, MathJax holen, PDFs erzeugen (Chromium, Schritt darf scheitern), per FTPS hochladen (nur der Ordner lizkurs).
- Dauer: nach Umstellung auf wenige PDFs (2.41) noch nicht gemessen, vorher bis 18 Minuten (PDFs und FTP-Upload). Ein neuer Push bricht einen laufenden Lauf ab. Darum Änderungen sammeln und einmal pushen.
- Arbeitskopie: Branch von `origin/main`, Push nur auf den eigenen Branch, dann Pull Request. Nie auf `main`, nie Force Push.
- Commits und PRs: Autor und Committer Marcel Sauder (noreply-Adresse), keine Claude-Zeilen.
- `extra.version` in `mkdocs.yml` bei jedem Push um 1 erhöhen.
- **Changelog nachführen:** Bei jeder Versionserhöhung eine Zeile oben in `changelog/changelog.txt` eintragen (Format: `Version | Datum | Text`). Der Build bricht ab, wenn die oberste Version nicht zu `extra.version` passt. Die Seite heisst «Changelog» (Allgemein), die grüne Versionsnummer in der Fusszeile führt dorthin.
- **Merges:** Marcel hat am 12. Dezember 2026 festgelegt: Claude mergt Pull Requests in diesem Repo immer selbst (nach grünem Build und eigenem Test). Andere Repos: nur auf ausdrückliche Erlaubnis.
- **BAKOM-Merkblatt:** Das Lehrwerk stützt sich auf die Ausgabe vom 30.09.2026. Änderungen gegenüber der Ausgabe vom 29.05.2026 stehen im Projektdokument `claude/bakom-merkblatt-vergleich.md`. Bei jeder Anpassung wegen neuer BAKOM-Dokumente einen Vermerk «Quelle und Stand» in die Seite setzen.
- **PDFs (seit 2.41):** Seiten-PDFs gibt es nur für Tafeln, Übungsblätter und FET Werkstatt, nicht für Glossar und Lernseiten. Eine neue Tafel oder ein neues Übungsblatt bekommt nur dann ein PDF, wenn sie in der Liste in `tools/pdf_erzeugen.py` (`WAHL`) und in `docs/javascripts/print-6.js` eingetragen ist, in beiden gleich. Werkstatt-Blätter der Übungswerkstatt kommen aus `tools/werkstatt_pdf.py`.
- Browser-Cache: Skripte und CSS bei Verhaltensänderung umbenennen (aktuell `extra-32.css`, `training-21.js`, `pruefung-10.js`, `print-6.js`, `glossar-1.js`) und `mkdocs.yml` anpassen.

## Aufbau

- `docs/hb3/` (29 Lektionen unter `kurs/`), `docs/hb9/` (18 Kapitel), `docs/allgemein/`, `docs/technik/` (Übungsblätter, Griechische Buchstaben, Grössen, Einheiten und Vorsilben, Frequenztabelle, Übungswerkstatt, Prüfungssimulator, QSO-Trainer).
- `hooks/`: `stand.py` (Stand und Bauzeit), `fragen.py` (baut `pruefung-fragen.json` aus Übungsfragen und `fragenbank/`), `umleitungen.py` (38 alte Adressen).
- `overrides/`: `main.html` (Fuss mit Version, Rückmeldung), `pruefung.html` (Prüfungsfenster).
- `tools/pdf_erzeugen.py`: erzeugt zu jeder Seite ein PDF mit Kopf, Fuss und Seitenzahl nach `site/pdf/`.
- `tools/werkstatt_pdf.py`: erzeugt 5 Aufgaben- und Lösungsblätter pro Thema und Stufe nach `site/pdf/werkstatt/`.
- `fragenbank/hb3.txt`, `hb9.txt`: feste Simulatorfragen. Format: `Thema | Frage | richtig | falsch1 | falsch2 | falsch3 | Erklärung`, richtige Antwort immer zuerst. Aktuell 127 und 80 Zeilen.

## Beschlossene Regeln

- Drucken: Es gibt keine Druckknöpfe mehr. Jede Seite hat am Ende «PDF herunterladen» (Link auf `pdf/…`). Ausnahmen: Werkstatt (eigene PDF-Blätter pro Thema, ohne Thema «Alle»), Prüfungssimulator und Prüfungsfenster.
- Funktionsknöpfe stehen immer am Ende einer Seite, nie oben.
- Texte in Ich-Form: «Fragen, die ich in diesem Lehrwerk selbst geschrieben habe».
- Keine Fragen und Texte des Funkvereins Iddaburg (HB9ID) übernehmen. Nur Themenvergleich.
- Schreibregeln: Deutsch mit Umlauten, «ss» statt «ß», keine Gedankenstriche, Zahlen als Ziffern, knapp.
- Rufzeichen: vorläufig überall entfernt. Das neue Rufzeichen wird nach Zuteilung wieder in Fuss und Impressum eingetragen (Marcel nennt es).
- Keine Microsoft-Formate, wenn Office, dann LibreOffice.

## Zuletzt erledigt

- Kirchhoff: Knotenregel, Stromteilung, Maschenregel mit Grafiken in HB3 Lektion 6 und HB9 Kapitel 1, Werkstatt-Thema und Simulatorfragen.
- Seite «Grössen, Einheiten und Vorsilben» mit Stellenwerttafel.
- PDF-Erzeugung für alle Seiten und die Werkstatt, Druckknöpfe entfernt.
- Titelbild auf der Startseite und neues Vorschaubild für Link-Vorschauen.
- Frequenztabelle: Spaltenbreiten, Band und Frequenz ohne Umbruch.

## Offen

- iPad-Version (installierbare PWA) des Simulators.
- QSO-Trainer (Beta, `qso-4.js` (2.19), `qso-vollbild-2.css`, Grafik `ft101e-render.jpg` wie in der Abstimmübung, Lautstärke am Knopf AF GAIN (kein Schieberegler mehr)): Skala des FT-101E (100 kHz pro Umdrehung, 500 kHz pro Band) ist eine Annahme und noch nicht mit dem Handbuch geprüft. Lage der Stationen im Band folgt nicht dem offiziellen Bandplan. Vorschläge für später: Preselect, Plate und Loading als Abstimmaufgabe, CW, eigener CQ-Ruf. Code unter GPL-3.0-only (Vorschlag, siehe `LICENSE.md`).
- Nächste Fragenrunde: mehr feste Fragen (Vorschriften, Betrieb, Sicherheit), Ziel über 1 000 Fragen. HB3-Dauer und Fragenzahl klären (Annahme: 95 Minuten, 40 Fragen). Bestehensgrenze ist geklärt: 70 Prozent der maximalen Punktzahl, Art. 11 VVNF (SR 784.102.11). Offen bleibt, ob Vorschriften und Technik einzeln gezählt werden (Angabe eines ETH-Vereins: als Ganzes).
- Weitere didaktische Tafeln: Reihen- und Parallelschaltung von R, C, L, Dämpfung in dB.
- Dualzahlen nur, wenn sie zum Prüfungsstoff gehören (Marcel prüft).
- Hinweis im Prüfungsfenster, dass es eine Beta-Simulation ist.
- Optional: unbenutzte Bilder nach `Archiv/` verschieben, alte Branches (`v2`, `seo`, `spenden`) löschen (nur auf Zuruf), Hell/Dunkel-Umschalter, Search Console und Bing, MathJax-Konsolenmeldung beim lokalen Test.
- GitHub: Social Preview Bild in den Repository-Einstellungen hochladen (Datei hat Marcel).

## Start-Prompt für einen frischen Chat

```
Wir arbeiten am Lehrwerk «Amateurfunk verstehen. Lernen für HB3 und HB9 (Schweiz)»
(Repo MaShaoDe/Amateurfunk-verstehen, MkDocs Material, live unter
https://www.sauder.ch/HAM-Radio/educ/lizkurs/). Lies zuerst STATUS.md im Repo.
Dort stehen Aufbau, Deploy, Regeln und offene Punkte.

Arbeitsweise:
- Klone das Repo, arbeite auf dem Branch «feinschliff», pushe mit
  «git push origin feinschliff:main». Änderungen sammeln und einmal pushen,
  weil ein neuer Push einen laufenden Build abbricht. Version in mkdocs.yml
  jeweils um 1 erhöhen, Skripte und CSS bei Änderung umbenennen.
- Vor jedem Push «mkdocs build --strict». Seiten im Browser prüfen (Playwright).
- Ich bin Marcel, du/Du, Deutsch, Umlaute korrekt, «ss» statt «ß», keine
  Gedankenstriche, Zahlen als Ziffern, knapp und lösungsorientiert, keine
  Microsoft-Formate. Gib mir Links direkt und zeig mir Ergebnisse nach dem Push.
- Funktionsknöpfe stehen immer am Seitenende. Kein Drucken, nur «PDF herunterladen».

Als Nächstes: [hier eintragen, zum Beispiel «nächste Fragenrunde» oder «iPad-Version»]
```
