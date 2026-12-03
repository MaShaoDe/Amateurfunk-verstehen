import json
import re
from pathlib import Path


def _lese(pfad):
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
    return [f for f in fragen if "a" in f and len(f["o"]) == 4]


def on_post_build(config):
    docs = Path(config["docs_dir"])
    daten = {
        "hb3": _lese(docs / "hb3" / "uebungsfragen-hb3.md"),
        "hb9": _lese(docs / "hb9" / "uebungsfragen-hb9.md"),
    }
    ziel = Path(config["site_dir"]) / "javascripts" / "pruefung-fragen.json"
    ziel.write_text(json.dumps(daten, ensure_ascii=False), encoding="utf-8")
