/* PDF-Knopf am Seitenende (Instant Navigation beachtet). Das PDF wird beim Veröffentlichen erzeugt. */
document$.subscribe(function () {
  var art = document.querySelector("article.md-content__inner");
  if (!art || art.querySelector(".pdf-knopf-leiste")) return;
  var scope = window.__md_scope ? window.__md_scope.pathname : "/";
  var rel = location.pathname.indexOf(scope) === 0 ? location.pathname.slice(scope.length) : "";
  if (!rel || rel === "") rel = "index.html";
  if (/\/$/.test(rel)) rel += "index.html";
  if (!/\.html$/.test(rel)) return;
  if (/^(404|search|technik\/pruefung-fenster|technik\/pruefungssimulator|technik\/uebungswerkstatt|links\/)/.test(rel)) return;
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
