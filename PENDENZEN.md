<!-- SPDX-FileCopyrightText: FerienBSD aka Marcel Sauder -->
<!-- SPDX-License-Identifier: CC-BY-4.0 -->
# Pendenzen: Amateurfunk verstehen

Stand: 16. Dezember 2026. Hier steht alles Offene und Laufende, damit `STATUS.md` kurz bleibt. Nur lesen, wenn das Thema es braucht. Nichts verlieren: Erledigtes erst streichen, wenn es im Changelog steht. Der Text unten ist am 16.12.2026 unverändert aus `STATUS.md` (Stand 11.12.2026) übernommen und muss bei nächster Gelegenheit auf Aktualität geprüft werden (offen).

## QSO-Trainer (Beta, live seit 8. Dezember 2026)

Live: `technik/qso-trainer.html` und Vollbild `technik/qso-vollbild.html` (Reiter Funkverkehr, Abstimmübung, Übungsdialoge). Enthalten: FT-101E mit Hauptskala, Szenarien «Auf CQ antworten» und «CQ rufen», Abstimmübung (Handbuch S. 10) mit echten Skalen (an Nahaufnahmen nachgemessen), 50 Übungsdialoge mit Filter nach Gerät, Klasse, Typ und Band (FT-101E: 29 von 50, Daten `docs/assets/data/qso-dialoge.json`), HB3 nur auf zugelassenen Bändern. Pflichtenheft: `planung/qso-trainer-pflichtenheft.md`. Phrasen: `planung/qso-phrasenkatalog.md` (Entwurf). Doku-PRs #6 (Digital Display) und #9 (Phrasenkatalog) sind offen.

Erledigt am 8. Dezember 2026: Vollbild (PR #13), echte Skalen (#15), Nachmessung der Winkel (#17), Übungsdialoge (#18). Am 13. Dezember: alle Dialoge durchgesehen und korrigiert, Datensatz auf 850 Dialoge erweitert (2.22). Offen: weitere Fehler melden, Marcel nennt Beispiele. Nächster Schritt (Vorschlag, ein PR, erst nach Okay von Marcel): Sprachausgabe verbessern. Weitere Ideen (offen): PO-Skala (Handbuch S. 7), vollständig freigestelltes Gerätebild (braucht neues Foto mit ganzem Gehäuse, alle Koordinaten müssten neu vermessen werden), Gerätedatei herauslösen (Pflichtenheft B4). Zuerst Rechner, Handy zurückgestellt. Start-Prompt: `planung/start-prompt-qso-trainer.md`. Merges: nur Marcel, ausser er erlaubt es ausdrücklich im jeweiligen Chat (so am 8. Dezember 2026 im QSO-Trainer-Chat).

## Geräte bedienen (Beta, neu)

Seite `technik/geraete-bedienen.html` mit der Abstimmübung (vorher im QSO-Trainer, dort und im Vollbild entfernt). Vorschlag für später (offen): FT-277, ICOM, Kenwood, neue Geräte, Empfänger FRG-7. Ob FT-277 gleich abgestimmt wird, ist nicht geprüft. Abstimmskript aktuell `qso-abstimm-9.js` (2.15): Bedienfläche auf der entzerrten Grafik `ft101e-render.jpg` (eingebrannte Zeiger und Nadel retuschiert, Skript `planung/ft101e-render-retusche.py`, Original `planung/ft101e-render-original.jpg`, Grafik von Marcel Sauder, erstellt mit KI-Hilfe aus eigenen Fotos, Lizenz CC BY 4.0, Namensnennung «Marcel Sauder aka FerienBSD»), Zeiger und Hebel gezeichnet. «Neu starten» wählt ein zufälliges Band, Knöpfe starten zufällig, Ton lauter (2.08). PO-Anzeige und Marken bei 60 und 100 mA nach Handbuch S. 10 (2.10). Neu in 2.14: Grafik statt Foto. Neu in 2.13: Bandwahl per Klick auf die Beschriftung. Neu in 2.12: BAND und AF GAIN am Foto bedienbar, Bandwechsel lässt das Gerät eingeschaltet. Neu in 2.11: erst HEATER und POWER ein (Aufwärmen 5 s statt 60 s), MODE auf TUNE, dann abstimmen; in LSB und USB gibt es keinen Träger. Offen: Test auf echtem Handy, Hörtest des Tons, Verhalten bei Fehlanpassung (Zeiger über Skalenende, Handbuch S. 10) nicht nachgebildet.

## Offen

- iPad-Version (installierbare PWA) des Simulators.
- QSO-Trainer (Beta, `qso-4.js` (2.19), `qso-vollbild-2.css`, Grafik `ft101e-render.jpg` wie in der Abstimmübung, Lautstärke am Knopf AF GAIN (kein Schieberegler mehr)): Skala des FT-101E (100 kHz pro Umdrehung, 500 kHz pro Band) ist eine Annahme und noch nicht mit dem Handbuch geprüft. Lage der Stationen im Band folgt nicht dem offiziellen Bandplan. Vorschläge für später: Preselect, Plate und Loading als Abstimmaufgabe, CW, eigener CQ-Ruf. Code unter GPL-3.0-only (Vorschlag, siehe `LICENSE.md`).
- Nächste Fragenrunde: mehr feste Fragen (Vorschriften, Betrieb, Sicherheit), Ziel über 1 000 Fragen. HB3-Dauer und Fragenzahl klären (Annahme: 95 Minuten, 40 Fragen). Bestehensgrenze ist geklärt: 70 Prozent der maximalen Punktzahl, Art. 11 VVNF (SR 784.102.11). Offen bleibt, ob Vorschriften und Technik einzeln gezählt werden (Angabe eines ETH-Vereins: als Ganzes).
- Weitere didaktische Tafeln: Reihen- und Parallelschaltung von R, C, L, Dämpfung in dB.
- Dualzahlen nur, wenn sie zum Prüfungsstoff gehören (Marcel prüft).
- Hinweis im Prüfungsfenster, dass es eine Beta-Simulation ist.
- Optional: unbenutzte Bilder nach `Archiv/` verschieben, alte Branches (`v2`, `seo`, `spenden`) löschen (nur auf Zuruf), Hell/Dunkel-Umschalter, Search Console und Bing, MathJax-Konsolenmeldung beim lokalen Test.
- GitHub: Social Preview Bild in den Repository-Einstellungen hochladen (Datei hat Marcel).

## Erledigt (zum Streichen beim nächsten Aufräumen)

- Kirchhoff: Knotenregel, Stromteilung, Maschenregel mit Grafiken in HB3 Lektion 6 und HB9 Kapitel 1, Werkstatt-Thema und Simulatorfragen.
- Seite «Grössen, Einheiten und Vorsilben» mit Stellenwerttafel.
- PDF-Erzeugung für alle Seiten und die Werkstatt, Druckknöpfe entfernt.
- Titelbild auf der Startseite und neues Vorschaubild für Link-Vorschauen.
- Frequenztabelle: Spaltenbreiten, Band und Frequenz ohne Umbruch.
