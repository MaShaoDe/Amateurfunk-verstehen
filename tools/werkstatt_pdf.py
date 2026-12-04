"""Erzeugt fertige Werkstatt-Blätter als PDF (Aufgaben und Lösungen), mit Chromium.
Aufruf: python3 tools/werkstatt_pdf.py site site/pdf/werkstatt [Blätter pro Thema]"""
import sys, os, http.server, threading, socketserver, functools
from playwright.sync_api import sync_playwright

site, ziel = sys.argv[1], sys.argv[2]
anzahl = int(sys.argv[3]) if len(sys.argv) > 3 else 5
os.makedirs(ziel, exist_ok=True)

class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(("127.0.0.1", 0), functools.partial(H, directory=site))
port = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()

n = 0
with sync_playwright() as pw:
    b = pw.chromium.launch()
    pg = b.new_page()
    pg.goto(f"http://127.0.0.1:{port}/technik/uebungswerkstatt.html", wait_until="load")
    themen = pg.evaluate("window.__trainingTest.THEMEN.map(t => ({id: t.id, s: t.s}))")
    kombis = []
    for lv in ("hb3", "hb9"):
        for t in themen:
            if lv in t["s"]:
                kombis.append((lv, t["id"]))
    for lv, tid in kombis:
        for nr in range(1, anzahl + 1):
            seed = 1000 + nr * 37 + (hash(tid) % 7) * 0
            for modus, suffix in (("druck", ""), ("loesung", "-loesung")):
                url = f"http://127.0.0.1:{port}/technik/uebungswerkstatt.html?s={lv}&t={tid}&n=20&k={seed}&m={modus}"
                pg.goto(url, wait_until="load")
                pg.wait_for_selector(".tr-bogen", timeout=10000)
                pg.evaluate("document.documentElement.classList.add('pdf-modus','tr-druckmodus')")
                pg.emulate_media(media="print")
                ueber = pg.evaluate("Math.max(...[...document.querySelectorAll('.tr-seite')].map(e => e.scrollHeight - e.clientHeight))")
                if ueber > 1:
                    print("WARNUNG Überlauf", lv, tid, nr, modus, ueber)
                pg.pdf(path=os.path.join(ziel, f"{lv}-{tid}-{nr}{suffix}.pdf"), format="A4", print_background=True, prefer_css_page_size=True)
                n += 1
    b.close()
print(n, "Werkstatt-PDFs erzeugt")
