<!-- SPDX-FileCopyrightText: FerienBSD aka Marcel Sauder -->
<!-- SPDX-License-Identifier: CC-BY-4.0 -->
# Aufbau des Repositorys

Aus `STATUS.md` hierher verschoben am 16.12.2026 (unverändert, Stand 11.12.2026). Nur lesen, wenn die Aufgabe Aufbau, Hooks oder Werkzeuge berührt.

- `docs/hb3/` (29 Lektionen unter `kurs/`), `docs/hb9/` (18 Kapitel), `docs/allgemein/`, `docs/technik/` (Übungsblätter, Griechische Buchstaben, Grössen, Einheiten und Vorsilben, Frequenztabelle, Übungswerkstatt, Prüfungssimulator, QSO-Trainer).
- `hooks/`: `stand.py` (Stand und Bauzeit), `fragen.py` (baut `pruefung-fragen.json` aus Übungsfragen und `fragenbank/`), `umleitungen.py` (38 alte Adressen).
- `overrides/`: `main.html` (Fuss mit Version, Rückmeldung), `pruefung.html` (Prüfungsfenster).
- `tools/pdf_erzeugen.py`: erzeugt zu jeder Seite ein PDF mit Kopf, Fuss und Seitenzahl nach `site/pdf/`.
- `tools/werkstatt_pdf.py`: erzeugt 5 Aufgaben- und Lösungsblätter pro Thema und Stufe nach `site/pdf/werkstatt/`.
- `fragenbank/hb3.txt`, `hb9.txt`: feste Simulatorfragen. Format: `Thema | Frage | richtig | falsch1 | falsch2 | falsch3 | Erklärung`, richtige Antwort immer zuerst. Aktuell 127 und 80 Zeilen.
