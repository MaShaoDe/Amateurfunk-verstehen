import re
from collections import OrderedDict
from html import escape
from pathlib import Path

SEITE = "allgemein/changelog.md"
MONATE = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"]


def _datum(d):
    if re.fullmatch(r"\d{4}-\d{2}-\d{2}", d):
        j, m, t = d.split("-")
        return "%d. %s %s" % (int(t), MONATE[int(m) - 1], j)
    return d


def eintraege(pfad):
    out = []
    for nr, z in enumerate(Path(pfad).read_text(encoding="utf-8").splitlines(), 1):
        z = z.strip()
        if not z or z.startswith("#"):
            continue
        t = [x.strip() for x in z.split("|", 2)]
        if len(t) != 3 or not t[2] or not t[1] or not (t[0] in ("Start", "Archiv") or re.fullmatch(r"\d+\.\d+", t[0])) or (t[0] != "Archiv" and not re.fullmatch(r"\d{4}-\d{2}-\d{2}", t[1])):
            raise ValueError("Changelog Zeile %d fehlerhaft: %s" % (nr, z[:80]))
        out.append(t)
    return out


def on_page_markdown(markdown, page, config, files):
    if page.file.src_path.replace("\\", "/") != SEITE:
        return markdown
    docs = Path(config["docs_dir"])
    eintr = eintraege(docs.parent / "changelog" / "changelog.txt")
    v = str(config["extra"]["version"])
    if eintr[0][0] != v:
        raise ValueError("Changelog: oberste Version %s passt nicht zu extra.version %s" % (eintr[0][0], v))
    tage = OrderedDict()
    for ver, d, text in eintr:
        tage.setdefault(d, []).append((ver, text))
    h = []
    for d, liste in tage.items():
        h.append('<h2 class="cl-tag">%s</h2>\n<ul class="cl-liste">' % _datum(d))
        for ver, text in liste:
            kl = " cl-archiv" if ver == "Archiv" else ""
            h.append('<li><span class="cl-ver%s">%s</span> %s</li>' % (kl, escape(ver), escape(text)))
        h.append("</ul>")
    return markdown.replace("<!-- CHANGELOG -->", '<div class="cl" markdown="0">\n' + "\n".join(h) + "\n</div>").replace("<!-- VERSION -->", '<span class="version-gruen">Version %s</span>' % escape(v))
