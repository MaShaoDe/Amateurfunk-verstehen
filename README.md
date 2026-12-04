# Amateurfunk verstehen. Lernen für HB3 und HB9 (Schweiz)

<p align="center"><a href="https://www.sauder.ch/HAM-Radio/educ/lizkurs/"><img src="docs/images/startbild-2.jpg" alt="Amateurfunk verstehen. Lernen für HB3 und HB9 (Schweiz)" width="420"></a></p>

Freies Lernmaterial für die schweizerischen Amateurfunkprüfungen **HB3** (Novice) und **HB9**.

Das Material führt Schritt für Schritt durch Mathematik-Vorkurs, Grundlagen, Technik, Betriebstechnik und Vorschriften. Es enthält Übungsreihen mit separaten Resultaten, Lernchecklisten und Merkblätter.

> Stand: Version 2 mit dem vollständigen HB3-Kurs (29 Lektionen) und den 18 HB9-Kapiteln.

## Aufbau

- `docs/`: alle Inhalte als Markdown
- `mkdocs.yml`: Navigation und Design (MkDocs mit Material-Theme)
- `LICENSES/`: Lizenztext

## Lokal ansehen

```
pip install -r requirements.txt
mkdocs serve
```

Die Seite ist dann unter http://127.0.0.1:8000 erreichbar. Mit `mkdocs build` entsteht der Ordner `site/` mit reinem HTML, den du auf jeden Webserver legen kannst.

## Lizenz

Inhalte: [CC BY 4.0](LICENSE.md). Autor: Marcel Sauder aka FerienBSD.
