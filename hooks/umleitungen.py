"""Weiterleitungen für alte Adressen (frühere Struktur ohne Unterordner).

Pro alter Seite entsteht im Wurzelordner eine kleine HTML-Datei, die auf die neue Adresse
weiterleitet. Sie läuft auf jedem Hosting, auch ohne Servereinstellungen.
"""
import html
from pathlib import Path

# alter Name (ohne .html) -> Sonderfälle, sonst wird die gleichnamige Seite in den Unterordnern gesucht
SONDER = {
    "00-ueber-dieses-lehrwerk": "allgemein/ueber-dieses-lehrwerk.html",
    "uebungsblatt-q-codes-buchstabieralphabet": "technik/uebungsblatt-q-codes-pruefung.html",
}
ALT = """01-elektrische-grundlagen 02-frequenz-wellenlaenge 03-elektromagnetische-wellen 04-antennen-grundlagen
05-antennenformen 06-impedanz-anpassung-swr 07-speiseleitungen 08-funkwellenausbreitung 09-sender-empfaenger
10-modulation-betriebsarten 11-elektronische-bauteile-schaltungen 12-messtechnik 13-praktischer-antennenbau
14-funkbetrieb 15-dx-relais-satelliten 16-sicherheit-emv 17-amateurfunk-schweiz 18-pruefungsvorbereitung
downloads lernplan pruefung uebungsblatt-aussendungsarten-hb3 uebungsblatt-aussendungsarten-hb9
uebungsblatt-frequenztabelle uebungsblatt-spannung-strom-widerstand-leistung vk-lerncheckliste-hb3
vk-lerncheckliste vk-mathematik-vorkurs-hb3 vk-mathematik-vorkurs vk-uebungsreihe-hb3-resultate vk-uebungsreihe-hb3
vk-uebungsreihe-resultate vk-uebungsreihe was-ist-amateurfunk""".split()

VORLAGE = """<!doctype html>
<html lang="de"><head><meta charset="utf-8">
<title>Diese Seite ist umgezogen</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="{abs}">
<meta http-equiv="refresh" content="0; url={rel}">
<script>location.replace("{rel}" + location.hash);</script>
</head><body><p>Diese Seite ist umgezogen: <a href="{rel}">{rel}</a></p></body></html>
"""


def on_post_build(config):
    docs = Path(config["docs_dir"])
    site = Path(config["site_dir"])
    basis = (config.get("site_url") or "").rstrip("/")
    for name in ALT:
        ziel = SONDER.get(name)
        if not ziel:
            treffer = [p for p in docs.glob("*/%s.md" % name) if p.parent.name in ("hb3", "hb9", "allgemein", "technik")]
            if len(treffer) != 1:
                raise ValueError("Weiterleitung %s: %d Treffer" % (name, len(treffer)))
            ziel = "%s/%s.html" % (treffer[0].parent.name, name)
        if not (site / ziel).exists():
            raise ValueError("Weiterleitungsziel fehlt: %s" % ziel)
        datei = site / (name + ".html")
        if datei.exists():
            continue
        datei.write_text(VORLAGE.format(rel=html.escape(ziel), abs=html.escape(basis + "/" + ziel)), encoding="utf-8")
