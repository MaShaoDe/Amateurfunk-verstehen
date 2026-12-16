<!-- SPDX-FileCopyrightText: FerienBSD aka Marcel Sauder -->
<!-- SPDX-License-Identifier: CC-BY-4.0 -->
# Pendenzen: Amateurfunk verstehen

Stand: 16. Dezember 2026, geprüft gegen `changelog/changelog.txt` (bis 2.48) und das Repo. Hier steht alles Offene und Laufende, damit `STATUS.md` kurz bleibt. Nur lesen, wenn das Thema es braucht. Erledigtes ist gestrichen (Belege unten bei «Gestrichen»). Alles, was nicht belegt werden konnte, ist als «offen» markiert.

## QSO-Trainer (Beta, live seit 8. Dezember 2026)

Live: `technik/qso-trainer.html` und Vollbild `technik/qso-vollbild.html` (Reiter Funkverkehr, Abstimmübung, Übungsdialoge). Enthalten: FT-101E mit Hauptskala, Szenarien «Auf CQ antworten» und «CQ rufen», Übungsdialoge mit Filter nach Gerät, Klasse, Typ und Band (850 Dialoge seit 2.22, Daten `docs/assets/data/qso-dialoge.json`), HB3 nur auf zugelassenen Bändern. Pflichtenheft: `planung/qso-trainer-pflichtenheft.md`. Phrasen: `planung/qso-phrasenkatalog.md` (Entwurf). Start-Prompt: `planung/start-prompt-qso-trainer.md`.

Offen: weitere Fehler in den Dialogen melden, Marcel nennt Beispiele. Sprachausgabe: unklar, ob noch ein Schritt nötig ist (1.82, 1.84 und 1.86 haben sie schon verbessert), Marcel fragen. Weitere Ideen (offen): PO-Skala (Handbuch S. 7), vollständig freigestelltes Gerätebild (1.79 hat das Gerät in der Vollbild-Ansicht freigestellt, vollständig braucht ein neues Foto mit ganzem Gehäuse, alle Koordinaten müssten neu vermessen werden), Gerätedatei herauslösen (Pflichtenheft B4). Zuerst Rechner, Handy zurückgestellt.

## Geräte bedienen (Beta, neu)

Seite `technik/geraete-bedienen.html` mit der Abstimmübung. Abstimmskript `qso-abstimm-9.js`: Bedienfläche auf der entzerrten Grafik `ft101e-render.jpg` (eingebrannte Zeiger und Nadel retuschiert, Skript `planung/ft101e-render-retusche.py`, Original `planung/ft101e-render-original.jpg`, Grafik von Marcel Sauder, erstellt mit KI-Hilfe aus eigenen Fotos, Lizenz CC BY 4.0, Namensnennung «Marcel Sauder aka FerienBSD»), Zeiger und Hebel gezeichnet. Ablauf: erst HEATER und POWER ein (Aufwärmen 5 s statt 60 s), MODE auf TUNE, dann abstimmen; in LSB und USB gibt es keinen Träger. Verlauf der Änderungen: Changelog 2.03 bis 2.15.

Vorschlag für später (offen): FT-277, ICOM, Kenwood, neue Geräte, Empfänger FRG-7. Ob FT-277 gleich abgestimmt wird, ist nicht geprüft. Offen: Test auf echtem Handy, Hörtest des Tons, Verhalten bei Fehlanpassung (Zeiger über Skalenende, Handbuch S. 10) nicht nachgebildet.

## Offen

- iPad-Version (installierbare PWA) des Simulators.
- QSO-Trainer (Beta, `qso-4.js` (2.19), `qso-vollbild-2.css`, Grafik `ft101e-render.jpg` wie in der Abstimmübung, Lautstärke am Knopf AF GAIN): Skala des FT-101E (100 kHz pro Umdrehung, 500 kHz pro Band) ist eine Annahme und noch nicht mit dem Handbuch geprüft. Lage der Stationen im Band folgt nicht dem offiziellen Bandplan. Vorschläge für später: Preselect, Plate und Loading als Abstimmaufgabe, CW, eigener CQ-Ruf. Code unter GPL-3.0-only (Vorschlag, siehe `LICENSE.md`).
- Nächste Fragenrunde: mehr feste Fragen (Vorschriften, Betrieb, Sicherheit), Ziel über 1 000 Fragen. Stand der festen Fragen: `fragenbank/hb3.txt` 191 Zeilen, `hb9.txt` 173 Zeilen (16.12.2026). HB3-Dauer und Fragenzahl klären (Annahme: 95 Minuten, 40 Fragen, als nicht amtlich belegt gekennzeichnet seit 1.91). Offen bleibt, ob Vorschriften und Technik einzeln gezählt werden (Angabe eines ETH-Vereins: als Ganzes).
- Dualzahlen nur, wenn sie zum Prüfungsstoff gehören (Marcel prüft).
- Hinweis im Prüfungsfenster, dass es eine Beta-Simulation ist: Die Seite heisst «Prüfungssimulator (Beta)», im Prüfungsfenster selbst (`overrides/pruefung.html`) wurde kein Hinweis gefunden. Offen.
- Optional: unbenutzte Bilder nach `Archiv/` verschieben, alte Branches (`v2`, `seo`, `spenden`) löschen (nur auf Zuruf, sie bestehen noch, dazu viele gemergte Branches), Hell/Dunkel-Umschalter, Search Console und Bing (Sitemap seit 2.42 steuerbar), MathJax-Konsolenmeldung beim lokalen Test.
- BAKOM Merkblatt: Die Vergleichsdatei `claude/bakom-merkblatt-vergleich.md` (Ausgaben 29.05.2026 und 30.09.2026) fehlt im Repo, Ort unbekannt. Suchen oder neu erstellen (Vorschlag), offen.
- GitHub: Social Preview Bild in den Repository-Einstellungen hochladen (Datei hat Marcel). Stand nicht geprüft, offen.

## Gestrichen am 16.12.2026 (Beleg, beim nächsten Aufräumen löschen)

- Doku-PRs #6 (Digital Display) und #9 (Phrasenkatalog): beide gemergt.
- «Merges: nur Marcel»: überholt, Entscheid vom 12.12.2026 steht in `STATUS.md`.
- 50 Übungsdialoge: überholt, 850 seit 2.22. Erledigt am 8. und 13. Dezember (Vollbild, Skalen, Winkel, Dialoge): Changelog 1.77 bis 1.81, 2.22.
- Bestehensgrenze 70 Prozent: Changelog 1.91.
- Tafeln Reihen- und Parallelschaltung und Dämpfung in dB: Changelog 1.62 und 1.66.
- Kirchhoff (Changelog), Seite Grössen, Einheiten und Vorsilben (1.51), PDF-Erzeugung und Druckknöpfe (2.41 und früher), Titelbild und Vorschaubild, Frequenztabelle: im Changelog belegt.
