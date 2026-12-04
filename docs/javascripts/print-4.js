/* Druckknopf am Seitenende, auch nach Seitenwechsel (Instant Navigation) */
document$.subscribe(function () {
  var art = document.querySelector("article.md-content__inner");
  if (!art || art.querySelector(".print-button-bar")) return;
  var istBlatt = /uebungsblatt-/.test(location.pathname);
  var bar = document.createElement("div");
  bar.className = "print-button-bar";
  var b = document.createElement("button");
  b.className = "print-button";
  b.type = "button";
  b.textContent = istBlatt ? "🖨️ Blatt drucken" : "🖨️ Seite drucken / als PDF speichern";
  b.addEventListener("click", function () { window.print(); });
  bar.appendChild(b);
  art.appendChild(bar);
});

/* Kopf- und Fusszeile für jeden Ausdruck: Inhalt in eine Tabelle mit Kopf (thead) und Fuss (tfoot), die jeder Browser auf jeder Seite wiederholt */
(function () {
  if (window.__druckKF) return;
  window.__druckKF = true;
  function weg() { document.querySelectorAll(".druck-rahmen").forEach(function (e) { e.remove(); }); document.documentElement.classList.remove("druck-rahmen-aktiv"); }
  function zeile(a, b, cls) {
    var d = document.createElement("div"); d.className = cls;
    var x = document.createElement("span"); x.textContent = a; var y = document.createElement("span"); y.textContent = b;
    d.appendChild(x); d.appendChild(y); return d;
  }
  window.addEventListener("beforeprint", function () {
    weg();
    if (document.documentElement.classList.contains("tr-druckmodus") || document.documentElement.classList.contains("pdf-modus")) return;
    var art = document.querySelector("article.md-content__inner");
    if (!art) return;
    var h1 = art.querySelector("h1"), st = document.querySelector(".autor-fuss small");
    var tb = document.createElement("table"); tb.className = "druck-rahmen";
    var th = tb.createTHead().insertRow().insertCell();
    th.appendChild(zeile("Amateurfunk verstehen \u00b7 Lernen für HB3 und HB9 (Schweiz)", h1 ? h1.textContent.replace(/[\u00b6\uf0c1]/g, "").trim() : "", "druck-kz"));
    var tf = tb.createTFoot().insertRow().insertCell();
    tf.appendChild(zeile("\u00a9 1984 bis 2026 Marcel Sauder aka FerienBSD \u00b7 CC BY 4.0 \u00b7 www.sauder.ch/HAM-Radio/educ/lizkurs/", st ? st.textContent.trim().replace(/\s+/g, " ") : "", "druck-fz"));
    var body = tb.appendChild(document.createElement("tbody")).insertRow().insertCell();
    var kopie = art.cloneNode(true);
    kopie.querySelectorAll(".print-button-bar, .md-content__button, script").forEach(function (e) { e.remove(); });
    kopie.querySelectorAll("[id]").forEach(function (e) { e.removeAttribute("id"); });
    kopie.className = "md-typeset druck-inhalt";
    body.appendChild(kopie);
    document.body.appendChild(tb);
    document.documentElement.classList.add("druck-rahmen-aktiv");
  });
  window.addEventListener("afterprint", weg);
})();
