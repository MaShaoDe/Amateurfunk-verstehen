<!-- SPDX-FileCopyrightText: FerienBSD aka Marcel Sauder -->
<!-- SPDX-License-Identifier: CC-BY-4.0 -->
# Start-Prompt für einen frischen Chat (Lehrwerk)

Aus `STATUS.md` hierher verschoben am 16.12.2026. Achtung, Widerspruch (offen): Der Prompt sagt «git push origin feinschliff:main». Die Regel in `STATUS.md` (Veröffentlichen) lautet: Branch von `origin/main`, Push nur auf den eigenen Branch, dann Pull Request. Die Regel in `STATUS.md` gilt, der Prompt ist zu bereinigen.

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
