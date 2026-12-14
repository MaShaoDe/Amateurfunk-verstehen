/* PDF-Knopf am Seitenende (Instant Navigation beachtet). Nur für Tafeln, Übungsblätter und FET Werkstatt (Liste auch in tools/pdf_erzeugen.py). Das PDF wird beim Veröffentlichen erzeugt. */
document$.subscribe(function () {
  var art = document.querySelector("article.md-content__inner");
  if (!art || art.querySelector(".pdf-knopf-leiste")) return;
  var scope = window.__md_scope ? window.__md_scope.pathname : "/";
  var rel = location.pathname.indexOf(scope) === 0 ? location.pathname.slice(scope.length) : "";
  if (!rel || rel === "") rel = "index.html";
  if (/\/$/.test(rel)) rel += "index.html";
  if (!/\.html$/.test(rel)) return;
  if (!/^technik\/(griechische-buchstaben|groessen-einheiten-vorsilben|tafeln-reihe-parallel-db|tafel-schaltzeichen|uebungsblatt-(frequenztabelle|buchstabieralphabet|q-codes-pruefung|q-codes-alle|spannung-strom-widerstand-leistung)|fet-werkstatt)/.test(rel)) return;
  var bar = document.createElement("div");
  bar.className = "print-button-bar pdf-knopf-leiste";
  var a = document.createElement("a");
  a.className = "print-button";
  a.href = new URL("pdf/" + rel.replace(/\.html$/, ".pdf"), window.__md_scope || location.origin + "/").href;
  a.setAttribute("download", "");
  a.target = "_blank";
  a.rel = "noopener";
  a.style.textDecoration = "none";
  a.textContent = "📄 PDF herunterladen";
  bar.appendChild(a);
  art.appendChild(bar);
});
