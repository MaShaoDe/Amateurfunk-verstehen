import json
import re
from pathlib import Path


def _lese_md(pfad):
    t = Path(pfad).read_text(encoding="utf-8")
    kopf, _, rest = t.partition("??? success")
    fragen = []
    for m in re.finditer(r"\*\*(\d+)\.\s+(.*?)\*\*\s*\n\n((?:- [A-D]\) .*\n?)+)", kopf):
        opt = [re.sub(r"^- [A-D]\) ", "", z).strip() for z in m.group(3).strip().split("\n")]
        fragen.append({"n": int(m.group(1)), "q": m.group(2).strip(), "o": opt})
    for z in rest.split("\n"):
        m = re.match(r"\s*\|\s*(\d+)\s*\|\s*([A-D])\s*\|\s*(.*?)\s*\|\s*$", z)
        if m:
            for f in fragen:
                if f["n"] == int(m.group(1)):
                    f["a"] = "ABCD".index(m.group(2))
                    f["e"] = m.group(3)
    return [{"t": "Übungsfragen", "q": f["q"], "o": f["o"], "a": f["a"], "e": f["e"]}
            for f in fragen if "a" in f and len(f["o"]) == 4]


def _lese_bank(pfad):
    """Zeilenformat: Thema | Frage | richtig | falsch 1 | falsch 2 | falsch 3 | Erklärung"""
    fragen = []
    for nr, z in enumerate(Path(pfad).read_text(encoding="utf-8").split("\n"), 1):
        if not z.strip() or z.startswith("#"):
            continue
        teile = [x.strip() for x in z.split(" | ")]
        if len(teile) != 7 or len(set(teile[2:6])) != 4:
            raise ValueError("Fragenbank %s Zeile %d fehlerhaft: %s" % (pfad, nr, z[:80]))
        fragen.append({"t": teile[0], "q": teile[1], "o": teile[2:6], "a": 0, "e": teile[6]})
    return fragen


def on_post_build(config):
    docs = Path(config["docs_dir"])
    bank = docs.parent / "fragenbank"
    daten = {}
    for s, md in (("hb3", "hb3/uebungsfragen-hb3.md"), ("hb9", "hb9/uebungsfragen-hb9.md")):
        daten[s] = _lese_md(docs / md) + _lese_bank(bank / (s + ".txt"))
    ziel = Path(config["site_dir"]) / "javascripts" / "pruefung-fragen.json"
    ziel.write_text(json.dumps(daten, ensure_ascii=False), encoding="utf-8")
