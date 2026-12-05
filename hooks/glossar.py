"""Baut das Glossar aus glossar/glossar.txt in die Seite technik/glossar.md.
Zeilenformat: Begriff | Stufe | Erklärung | Ziele | Auch bekannt als"""
import html
import re
import unicodedata
from pathlib import Path

from markdown.extensions.toc import slugify

SEITE = "technik/glossar.md"
MARKE = "<!-- GLOSSAR -->"
TECHNIK_NAMEN = {
    "tafel-schaltzeichen": "Tafel Schaltzeichen",
    "tafeln-reihe-parallel-db": "Tafel Reihe, Parallel, dB",
    "groessen-einheiten-vorsilben": "Grössen und Vorsilben",
    "uebungsblatt-q-codes-pruefung": "Q-Codes für die Prüfung",
}


def _schluessel(s):
    s = s.lower().replace("ä", "a").replace("ö", "o").replace("ü", "u").replace("ß", "ss")
    return unicodedata.normalize("NFKD", s)


def _ueberschriften(pfad):
    out = {}
    for z in pfad.read_text(encoding="utf-8").split("\n"):
        m = re.match(r"^#{1,6}\s+(.*?)\s*#*\s*$", z)
        if m:
            t = re.sub(r"[*_`]", "", m.group(1)).strip()
            out[t.lower()] = slugify(t, "-")
    return out


def _ziel(docs, ziel, von):
    """Gibt (Link, Beschriftung, Hinweis) zurück oder wirft einen Fehler."""
    pfad_teil, _, anker = ziel.partition("#")
    art, _, nr = pfad_teil.partition("/")
    if art == "3":
        treffer = sorted((docs / "hb3" / "kurs").glob(nr + "-*.md"))
        text = "Lektion %d" % int(nr)
    elif art == "9":
        treffer = sorted((docs / "hb9").glob(nr + "-*.md"))
        text = "HB9 Kap. %d" % int(nr)
    elif art == "t":
        treffer = [docs / "technik" / (nr + ".md")] if (docs / "technik" / (nr + ".md")).exists() else []
        text = TECHNIK_NAMEN.get(nr, nr)
    else:
        raise ValueError("Glossar: unbekanntes Ziel %r (%s)" % (ziel, von))
    if len(treffer) != 1:
        raise ValueError("Glossar: Ziel %r nicht eindeutig oder nicht gefunden (%s)" % (ziel, von))
    rel = treffer[0].relative_to(docs).with_suffix(".html").as_posix()
    link = "../" + rel if not rel.startswith("technik/") else rel[len("technik/"):]
    hinweis = ""
    if anker:
        h = _ueberschriften(treffer[0])
        if anker.lower() not in h:
            raise ValueError("Glossar: Überschrift %r fehlt in %s (%s)" % (anker, treffer[0].name, von))
        link += "#" + h[anker.lower()]
        hinweis = anker
    return link, text, hinweis


def eintraege(docs, quelle):
    out = []
    for nr, z in enumerate(quelle.read_text(encoding="utf-8").split("\n"), 1):
        if not z.strip() or z.startswith("#"):
            continue
        t = [x.strip() for x in z.rstrip().split(" | ")]
        if t[-1].endswith("|"):
            t[-1] = t[-1][:-1].strip()
            t.append("")
        if len(t) != 5 or t[1] not in ("3", "9") or not t[0] or not t[2]:
            raise ValueError("Glossar Zeile %d fehlerhaft: %s" % (nr, z[:80]))
        links = [_ziel(docs, s.strip(), "Zeile %d" % nr) for s in t[3].split(";") if s.strip()]
        out.append({"b": t[0], "s": t[1], "e": t[2], "links": links, "auch": t[4]})
    namen = [_schluessel(e["b"]) for e in out]
    if len(set(namen)) != len(namen):
        raise ValueError("Glossar: doppelter Begriff")
    out.sort(key=lambda e: _schluessel(e["b"]))
    return out


def _html(eintr):
    esc = html.escape
    buchst = {}
    for e in eintr:
        k = _schluessel(e["b"])
        l = next((c for c in k if c.isalpha()), "#").upper()
        buchst.setdefault(l, []).append(e)
    z = ['<div class="gl" markdown="0">', '<div class="gl-bedienung">',
         '<input type="search" id="gl-suche" class="gl-suche" placeholder="Begriff suchen" aria-label="Glossar durchsuchen" autocomplete="off">',
         '<div class="gl-filter" role="group" aria-label="Stufe wählen">'
         '<button type="button" class="gl-knopf" data-f="alle" aria-pressed="true">Alle</button>'
         '<button type="button" class="gl-knopf" data-f="3" aria-pressed="false">HB3</button>'
         '<button type="button" class="gl-knopf" data-f="9" aria-pressed="false">Nur HB9</button></div>',
         '<p class="gl-az">' + " ".join('<a href="#gl-%s">%s</a>' % (l, l) for l in sorted(buchst)) + "</p>",
         '<p class="gl-zaehler" aria-live="polite"></p>', "</div>"]
    for l in sorted(buchst):
        z.append('<section class="gl-abschnitt" id="gl-%s"><h2 class="gl-h">%s</h2><dl>' % (l, l))
        for e in buchst[l]:
            ident = "gl-" + slugify(e["b"], "-")
            marke = "HB3" if e["s"] == "3" else "nur HB9"
            auch = ('<span class="gl-auch">Auch: %s</span>' % esc(e["auch"])) if e["auch"] else ""
            ls = " ".join('<a href="%s"%s>%s</a>' % (esc(h), (' title="%s"' % esc(t)) if t else "", esc(x)) for h, x, t in e["links"])
            z.append('<div class="gl-e" id="%s" data-s="%s"><dt>%s <span class="gl-b gl-b%s">%s</span></dt><dd>%s%s<span class="gl-links">%s</span></dd></div>'
                     % (ident, e["s"], esc(e["b"]), e["s"], marke, esc(e["e"]), auch, ls))
        z.append("</dl></section>")
    z.append("</div>")
    return "\n".join(z)


def on_page_markdown(markdown, page, config, files):
    if page.file.src_uri != SEITE or MARKE not in markdown:
        return markdown
    docs = Path(config["docs_dir"])
    eintr = eintraege(docs, docs.parent / "glossar" / "glossar.txt")
    return markdown.replace(MARKE, _html(eintr))
