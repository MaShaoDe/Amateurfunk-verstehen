/* Glossar: Suche und Filter. Ohne JavaScript bleibt die ganze Liste sichtbar. */
document$.subscribe(function () {
  var wurzel = document.querySelector(".gl");
  if (!wurzel || wurzel.dataset.bereit) return;
  wurzel.dataset.bereit = "1";
  var feld = wurzel.querySelector(".gl-suche");
  var knoepfe = wurzel.querySelectorAll(".gl-knopf");
  var eintr = Array.prototype.slice.call(wurzel.querySelectorAll(".gl-e"));
  var abschn = Array.prototype.slice.call(wurzel.querySelectorAll(".gl-abschnitt"));
  var zaehler = wurzel.querySelector(".gl-zaehler");
  var az = wurzel.querySelectorAll(".gl-az a");
  var stufe = "alle";
  var leer = document.createElement("p");
  leer.className = "gl-nichts";
  leer.hidden = true;
  leer.textContent = "Kein Begriff gefunden. Probiere ein kürzeres Suchwort.";
  wurzel.appendChild(leer);

  function norm(s) {
    return s.toLowerCase().replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u").replace(/ß/g, "ss").replace(/[^a-z0-9µ ]+/g, " ").replace(/\s+/g, " ").trim();
  }
  eintr.forEach(function (e) { e.dataset.t = norm(e.textContent); });

  function anwenden() {
    var q = norm(feld.value), worte = q ? q.split(" ") : [], sichtbar = 0;
    eintr.forEach(function (e) {
      var ok = (stufe === "alle" || e.dataset.s === stufe) && worte.every(function (w) { return e.dataset.t.indexOf(w) !== -1; });
      e.classList.toggle("gl-weg", !ok);
      if (ok) sichtbar++;
    });
    abschn.forEach(function (a) {
      var n = a.querySelectorAll(".gl-e:not(.gl-weg)").length;
      a.classList.toggle("gl-weg", n === 0);
    });
    az.forEach(function (l) {
      var a = document.getElementById(l.hash.slice(1));
      l.classList.toggle("gl-leer", !!a && a.classList.contains("gl-weg"));
    });
    leer.hidden = sichtbar !== 0;
    zaehler.textContent = (q || stufe !== "alle") ? sichtbar + " von " + eintr.length + " Begriffen" : eintr.length + " Begriffe";
  }
  /* HB3 zeigt den Stoff für HB3, "Nur HB9" zeigt nur die zusätzlichen HB9-Begriffe. */
  feld.addEventListener("input", anwenden);
  Array.prototype.forEach.call(knoepfe, function (k) {
    k.addEventListener("click", function () {
      stufe = k.dataset.f;
      Array.prototype.forEach.call(knoepfe, function (x) { x.setAttribute("aria-pressed", x === k ? "true" : "false"); });
      anwenden();
    });
  });
  var m = /[?&]q=([^&]*)/.exec(location.search);
  if (m) feld.value = decodeURIComponent(m[1].replace(/\+/g, " "));
  anwenden();
});
