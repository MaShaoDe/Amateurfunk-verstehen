# Status: Amateurfunk verstehen. Lernen für HB3 und HB9 (Schweiz)

Stand: 16. Dezember 2026, Version 2.48. Für Marcel und neue Chats, nicht auf der Website. Diese Datei bleibt kurz (höchstens 30 Zeilen). Offenes und Laufendes steht in `PENDENZEN.md` (nur bei Bedarf lesen). Aufbau: `planung/aufbau.md`. Start-Prompt: `planung/start-prompt-lehrwerk.md`.

Offenes Lehrwerk von Marcel Sauder aka FerienBSD, CC BY 4.0. Live unter https://www.sauder.ch/HAM-Radio/educ/lizkurs/. Technik: MkDocs 1.6 mit Material, `--strict`, `use_directory_urls: false`, `navigation.instant`.

Laufend: QSO-Trainer (Beta), Geräte bedienen (Beta), FET Werkstatt (ab 2.45, 14.12.2026). Verlauf: `changelog/changelog.txt`. Offene Punkte: `PENDENZEN.md`.

## Veröffentlichen

- Push auf `main` startet die GitHub Action `.github/workflows/deploy.yml`: Seite bauen, MathJax holen, PDFs erzeugen (Chromium, Schritt darf scheitern), per FTPS hochladen (nur der Ordner lizkurs).
- Dauer: nach Umstellung auf wenige PDFs (2.41) noch nicht gemessen, vorher bis 18 Minuten (PDFs und FTP-Upload). Ein neuer Push bricht einen laufenden Lauf ab. Darum Änderungen sammeln und einmal pushen.
- Arbeitskopie: Branch von `origin/main`, Push nur auf den eigenen Branch, dann Pull Request. Nie auf `main`, nie Force Push.
- Commits und PRs: Autor und Committer Marcel Sauder (noreply-Adresse), keine Claude-Zeilen.
- `extra.version` in `mkdocs.yml` um 1 erhöhen, wenn sich die Website ändert. Rein interne Doku (`STATUS.md`, `PENDENZEN.md`, `planung/`) braucht keinen Versionssprung und löst keinen Deploy aus (Vorschlag, gilt ab Merge des Workflow-PR; Marcel Sauder, 16.12.2026). Neu deployen von Hand: Workflow «Run workflow».
- **Changelog nachführen:** Bei jeder Versionserhöhung eine Zeile oben in `changelog/changelog.txt` eintragen (Format: `Version | Datum | Text`). Der Build bricht ab, wenn die oberste Version nicht zu `extra.version` passt. Die Seite heisst «Changelog» (Allgemein), die grüne Versionsnummer in der Fusszeile führt dorthin.
- **Merges:** Marcel hat am 12. Dezember 2026 festgelegt: Claude mergt Pull Requests in diesem Repo immer selbst (nach grünem Build und eigenem Test). Andere Repos: nur auf ausdrückliche Erlaubnis.
- **BAKOM-Merkblatt:** Das Lehrwerk stützt sich auf die Ausgabe vom 30.09.2026. Der Vergleich mit der Ausgabe vom 29.05.2026 stand im Projektdokument `claude/bakom-merkblatt-vergleich.md`. Die Datei fehlt im Repo, ihr Ort ist unbekannt (Stand 16.12.2026, offen). Bei jeder Anpassung wegen neuer BAKOM-Dokumente einen Vermerk «Quelle und Stand» in die Seite setzen.
- Browser-Cache: Skripte und CSS bei Verhaltensänderung umbenennen (aktuell `extra-33.css`, `training-21.js`, `pruefung-10.js`, `print-6.js`, `glossar-1.js`) und `mkdocs.yml` anpassen.

## Beschlossene Regeln

- Drucken: Es gibt keine Druckknöpfe mehr. Jede Seite hat am Ende «PDF herunterladen» (Link auf `pdf/…`). Ausnahmen: Werkstatt (eigene PDF-Blätter pro Thema, ohne Thema «Alle»), Prüfungssimulator und Prüfungsfenster.
- Funktionsknöpfe stehen immer am Ende einer Seite, nie oben.
- Texte in Ich-Form: «Fragen, die ich in diesem Lehrwerk selbst geschrieben habe».
- Keine Fragen und Texte des Funkvereins Iddaburg (HB9ID) übernehmen. Nur Themenvergleich.
- Schreibregeln: Deutsch mit Umlauten, «ss» statt «ß», keine Gedankenstriche, Zahlen als Ziffern, knapp.
- Rufzeichen: vorläufig überall entfernt. Das neue Rufzeichen wird nach Zuteilung wieder in Fuss und Impressum eingetragen (Marcel nennt es).
- Keine Microsoft-Formate, wenn Office, dann LibreOffice.
