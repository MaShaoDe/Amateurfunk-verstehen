"""Erzeugt zu jeder Seite ein PDF mit Kopf, Fuss und Seitenzahl (Chromium).
Aufruf: python3 tools/pdf_erzeugen.py site pdf-ziel [seite.html ...]"""
import sys, os, re, http.server, threading, socketserver, functools, html
from playwright.sync_api import sync_playwright

site, ziel = sys.argv[1], sys.argv[2]
nur = sys.argv[3:]
STIL = "font-family:Helvetica,Arial,sans-serif;font-size:7px;color:#666;width:100%;padding:0 14mm;box-sizing:border-box;"

def kopf(titel):
    return f'<div style="{STIL}display:flex;justify-content:space-between;border-bottom:.5px solid #bbb;padding-bottom:3px;margin:0 14mm;width:calc(100% - 28mm);padding-left:0;padding-right:0;"><span>Amateurfunk verstehen · Lernen für HB3 und HB9 (Schweiz)</span><span>{html.escape(titel)}</span></div>'

FUSS = f'<div style="{STIL}display:flex;justify-content:space-between;border-top:.5px solid #bbb;padding-top:3px;margin:0 14mm;width:calc(100% - 28mm);padding-left:0;padding-right:0;"><span>© 1984 bis 2026 Marcel Sauder aka FerienBSD · CC BY 4.0 · www.sauder.ch/HAM-Radio/educ/lizkurs/</span><span>Seite <span class="pageNumber"></span> von <span class="totalPages"></span></span></div>'

# Nur Tafeln, Übungsblätter und FET Werkstatt bekommen ein PDF (Liste auch in docs/javascripts/print-6.js)
WAHL = re.compile(r"technik/(griechische-buchstaben|groessen-einheiten-vorsilben|tafeln-reihe-parallel-db|tafel-schaltzeichen|uebungsblatt-(frequenztabelle|buchstabieralphabet|q-codes-pruefung|q-codes-alle|spannung-strom-widerstand-leistung)|fet-werkstatt[^/]*)\.html$")

def seiten():
    if nur:
        return nur
    out = []
    for r, _, fs in os.walk(site):
        for f in fs:
            p = os.path.relpath(os.path.join(r, f), site)
            if f.endswith(".html") and WAHL.match(p.replace(os.sep, "/")):
                out.append(p)
    return sorted(out)

class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(("127.0.0.1", 0), functools.partial(H, directory=site))
port = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()

n = 0
with sync_playwright() as pw:
    b = pw.chromium.launch()
    pg = b.new_page()
    for s in seiten():
        pg.goto(f"http://127.0.0.1:{port}/{s}", wait_until="networkidle")
        if pg.query_selector(".arithmatex"):
            try:
                pg.evaluate("async () => { if (window.MathJax && MathJax.startup && MathJax.startup.promise) { await MathJax.startup.promise; await MathJax.typesetPromise(); } }")
            except Exception as e:
                print("WARNUNG MathJax", s, e)
            if not pg.query_selector("mjx-container"):
                print("WARNUNG: Formeln nicht gesetzt in", s)
        pg.evaluate("document.querySelectorAll('details.steckplan').forEach(d => d.open = true)")
        pg.emulate_media(media="print")
        h1 = pg.query_selector("article h1")
        titel = re.sub(r"[¶]", "", h1.inner_text()).strip() if h1 else ""
        pg.evaluate("document.documentElement.classList.add('pdf-modus')")
        out = os.path.join(ziel, s[:-5] + ".pdf")
        os.makedirs(os.path.dirname(out), exist_ok=True)
        pg.pdf(path=out, format="A4", print_background=True, display_header_footer=True,
               header_template=kopf(titel), footer_template=FUSS,
               margin={"top": "18mm", "bottom": "18mm", "left": "14mm", "right": "14mm"})
        n += 1
    b.close()
print(n, "PDF erzeugt")
