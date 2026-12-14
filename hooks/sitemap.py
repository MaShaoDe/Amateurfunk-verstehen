# SPDX-License-Identifier: CC-BY-4.0
# Copyright: FerienBSD aka Marcel Sauder
"""Sitemap steuern: Seiten ohne Suchnutzen aus sitemap.xml entfernen.

MkDocs nimmt jede Seite in die Sitemap auf. Dieser Hook entfernt danach:
- Seiten aus der Liste AUSSCHLUSS (Adresse relativ zur Seite, mit .html),
- Seiten mit `noindex: true` im Seitenkopf,
- Seiten mit `sitemap: false` im Seitenkopf.
"""
import gzip
import re
from pathlib import Path

AUSSCHLUSS = {
    "allgemein/changelog.html",
    "allgemein/impressum.html",
}

_ausgeschlossen = set()


def on_pre_build(config):
    _ausgeschlossen.clear()


def on_page_context(context, page, config, nav):
    meta = page.meta or {}
    if meta.get("noindex") is True or meta.get("sitemap") is False:
        _ausgeschlossen.add(page.file.dest_uri)
    return context


def on_post_build(config):
    pfad = Path(config["site_dir"]) / "sitemap.xml"
    if not pfad.exists():
        return
    weg = AUSSCHLUSS | _ausgeschlossen
    text = pfad.read_text(encoding="utf-8")
    entfernt = []

    def pruefen(treffer):
        loc = re.search(r"<loc>(.*?)</loc>", treffer.group(0))
        adresse = loc.group(1) if loc else ""
        if any(adresse.endswith("/" + w) or adresse == w for w in weg):
            entfernt.append(adresse)
            return ""
        return treffer.group(0)

    neu = re.sub(r"\s*<url>.*?</url>", pruefen, text, flags=re.S)
    unbekannt = [w for w in AUSSCHLUSS if not any(e.endswith("/" + w) for e in entfernt)]
    if unbekannt:
        raise ValueError("Sitemap Ausschluss ohne Treffer: %s" % ", ".join(sorted(unbekannt)))
    pfad.write_text(neu, encoding="utf-8")
    gz = Path(config["site_dir"]) / "sitemap.xml.gz"
    if gz.exists():
        gz.write_bytes(gzip.compress(neu.encode("utf-8")))
