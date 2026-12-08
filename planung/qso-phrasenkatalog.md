<!--
SPDX-FileCopyrightText: FerienBSD aka Marcel Sauder
SPDX-License-Identifier: CC-BY-4.0
-->
# Phrasenkatalog QSO-Trainer

Stand: 8. Dezember 2026. Version: Entwurf 0.1. Dieses Dokument wird nicht auf der Website veröffentlicht (Ordner `planung/`).

Quelle: Beispiel-Gespräche von Marcel (8. Dezember 2026), Rufzeichen illustrativ. Namen und Orte sind hier durch erfundene ersetzt. **Offen:** nicht an amtlichen Quellen oder weiteren Praxisbeispielen geprüft. Die bisherigen Formulierungen im Trainer (PR 8) stammen von Claude und sind nicht praxisnah (zum Beispiel «Kommen»).

## 1. Phasen und Varianten

| Phase | Beispiele für richtige Varianten (Platzhalter in Klammern) |
|---|---|
| Frequenz prüfen | «Ist die Frequenz frei? Hier ist (Buchstabiert), (Rufzeichen).» Dann kurze Hörpause. Schweizerdeutsch: «Isch die Frequenz frei?» |
| CQ rufen | «CQ, CQ, CQ (Band). Hier ist (Buchstabiert), (Rufzeichen) aus (Ort), (Kanton). Allgemeiner Anruf auf (Band), ich höre.» Weitere: «CQ 40, höre auf Anruf», «hört auf Anruf», «Irgend e Station für es churzes QSO?» |
| Antwort der Gegenstation | Kurz, nur Rufzeichen: «(Rufzeichen A) von (Buchstabiert B).» |
| Erste Runde (Anrufer) | Gruss, Dank für den Anruf, Rapport, Name, QTH, Frage «Wie empfängst du mich?», Übergabe mit «Mikrofon zu dir» |
| Erste Runde (Gegenstation) | Rapport, Name, QTH, oft eine Frage nach Station, Leistung oder Antenne, Übergabe mit «Zurück zu dir» |
| Station und Bedingungen | Transceiver, Leistung, Antenne, Bedingungen auf dem Band (Beispiele aus der Vorlage: Dipol, Inverted-V, 50 Watt) |
| Abschluss | Dank, Wünsche, 73, beide Rufzeichen, «Frequenz ist wieder frei» |
| Sonderfälle | Rufzeichen wiederholen lassen («bitte langsam»), schwieriger Empfang (QSB, QRM), Einstieg in eine Runde («darf ich kurz dazukommen?»), Weitergabe in der Runde |

Stil: Hochdeutsch, auf Wunsch Schweizerdeutsch (Vorschlag). Nach dem Rapport reicht «fünf neun», auch «fünf neun plus zehn», «fünf sieben, zeitweise fünf neun».

## 2. Wortschatz aus der Vorlage

CQ, QTH, QRM, QRN, QSB, QRP, QSL, Roger, «Mikrofon zu dir», «Die Frequenz ist wieder frei», 73, 55, «fünf neun plus zwanzig». Bedeutungen jeweils laut Vorlage. **Offen:** 55 und Roger gegen eine Quelle prüfen.

## 3. Befunde (offen)

1. **HB3 auf 40 m:** Die Vorlage nutzt das Rufzeichen einer HB3-Station auf 40 m (Beispiele 1, 3, 5). Nach der Frequenztabelle des Trainers darf HB3 dort nicht senden. Entscheid nötig: Rufzeichen der Beispiele ändern (HB9) oder Band ändern.
2. **«und hört»:** Beispiel 3 der Vorlage enthält «ruft CQ und hört», obwohl Marcel diese Wendung nie gehört hat. Entscheid nötig: Variante streichen oder als seltene Variante behalten.
3. **Rapport über S9:** Die Vorlage nutzt «plus zehn» und «plus zwanzig». Der Trainer kennt bisher nur 51 bis 59. Vorschlag: S10 bis S12 des S-Meters als 59 plus 10, 20, 40 dB.
4. **Wer gibt den Rapport zuerst:** In der Vorlage gibt meist der CQ-Rufer den Rapport zuerst. Der Trainer lässt die antwortende Station zuerst melden. Beides zulassen (Vorschlag).

## 4. Umsetzung (Vorschlag)

- Phrasen als Daten (Datei im Repo), mit Platzhaltern für Rufzeichen, Namen, Orte, Band, Rapport. Der Code setzt zusammen.
- Pro Schritt mehrere richtige Varianten. Falsche Varianten bleiben, mit Erklärung (Rufzeichen fehlt, QRZ statt CQ).
- Gegenstationen variieren: kurz oder länger, mit oder ohne Frage nach Station, Schweizerdeutsch oder Hochdeutsch.
- Schwierigkeitsstufen: feste Reihenfolge der Schritte, später freier Ablauf mit Rückfragen (Rufzeichen wiederholen, QSB).
- Eigener PR nach Entscheid zu den Befunden.
