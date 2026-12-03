/* Prüfungssimulator: eigene Fragen, Zeitlimit, Auswertung ohne Bestehensgrenze */
(function () {
  "use strict";
  var DAUER = { hb3: 75, hb9: 95 };   /* Minuten für 40 Fragen; HB3 ist eine Annahme */
  var SOLL = 40;
  var daten = null;

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function mischen(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function mmss(s) { s = Math.max(0, Math.round(s)); var m = Math.floor(s / 60), r = s % 60; return m + ":" + (r < 10 ? "0" : "") + r; }

  function init() {
    var root = document.getElementById("pruefsim");
    if (!root || root.getAttribute("data-init")) return;
    root.setAttribute("data-init", "1");
    var sc = document.querySelector('script[src*="pruefung-1.js"]');
    var url = sc ? sc.src.replace("pruefung-1.js", "pruefung-fragen.json") : "";
    fetch(url).then(function (r) { return r.json(); }).then(function (d) { daten = d; start(root); })
      .catch(function () { root.innerHTML = '<p>Die Fragen konnten nicht geladen werden.</p>'; });
  }

  function start(root) {
    var h = '<form class="ps-form"><fieldset><legend>Stufe</legend>' +
      '<label><input type="radio" name="ps" value="hb3" checked> HB3</label> ' +
      '<label><input type="radio" name="ps" value="hb9"> HB9</label></fieldset>' +
      '<p id="ps-info"></p><button class="md-button md-button--primary" type="submit">Simulation starten</button></form>';
    root.innerHTML = h;
    var form = root.querySelector("form");
    function info() {
      var lv = form.querySelector("input:checked").value, n = Math.min(SOLL, daten[lv].length), min = Math.round(DAUER[lv] * n / SOLL);
      var t = n + " Fragen, " + min + " Minuten." + (lv === "hb3" ? " Die Dauer für HB3 ist eine Annahme." : "");
      if (n < SOLL) t += " Der Fragenpool ist noch klein, darum sind es weniger als 40 Fragen (die Zeit ist im gleichen Verhältnis gekürzt).";
      document.getElementById("ps-info").textContent = t;
    }
    form.querySelectorAll("input").forEach(function (i) { i.addEventListener("change", info); });
    info();
    form.addEventListener("submit", function (e) { e.preventDefault(); lauf(root, form.querySelector("input:checked").value); });
  }

  function lauf(root, lv) {
    var n = Math.min(SOLL, daten[lv].length);
    var fs = mischen(daten[lv].slice()).slice(0, n).map(function (f) {
      var idx = [0, 1, 2, 3], fest = f.o.some(function (o) { return /^(alle|keine|beide)\b/i.test(o); });
      if (!fest) mischen(idx);
      return { q: f.q, o: idx.map(function (i) { return f.o[i]; }), a: idx.indexOf(f.a), e: f.e, g: -1 };
    });
    var total = Math.round(DAUER[lv] * n / SOLL) * 60, t0 = Date.now(), pos = 0, fertig = false, timer;

    function rest() { return total - (Date.now() - t0) / 1000; }
    function zeichne() {
      var f = fs[pos], h = '<div class="ps-kopf"><span>Frage ' + (pos + 1) + " von " + n + '</span><span id="ps-zeit" class="ps-zeit"></span></div>';
      h += '<p class="ps-frage">' + esc(f.q) + "</p>";
      f.o.forEach(function (o, i) { h += '<label class="ps-opt"><input type="radio" name="a" value="' + i + '"' + (f.g === i ? " checked" : "") + "> " + "ABCD"[i] + ") " + esc(o) + "</label>"; });
      h += '<p class="ps-nav"><button class="md-button" id="ps-zu">Zurück</button> <button class="md-button" id="ps-vor">Weiter</button> <button class="md-button md-button--primary" id="ps-ende">Abgeben</button></p><p class="ps-raster">';
      fs.forEach(function (x, i) { h += '<button class="ps-nr' + (x.g >= 0 ? " ps-ok" : "") + (i === pos ? " ps-akt" : "") + '" data-i="' + i + '">' + (i + 1) + "</button>"; });
      root.innerHTML = h + "</p>";
      root.querySelectorAll('input[name="a"]').forEach(function (r) { r.addEventListener("change", function () { f.g = parseInt(r.value, 10); zeichne(); }); });
      root.querySelectorAll(".ps-nr").forEach(function (b) { b.addEventListener("click", function () { pos = parseInt(b.getAttribute("data-i"), 10); zeichne(); }); });
      document.getElementById("ps-zu").onclick = function () { if (pos > 0) { pos--; zeichne(); } };
      document.getElementById("ps-vor").onclick = function () { if (pos < n - 1) { pos++; zeichne(); } };
      document.getElementById("ps-ende").onclick = function () {
        var offen = fs.filter(function (x) { return x.g < 0; }).length;
        if (!offen || window.confirm(offen + " Fragen sind noch offen. Trotzdem abgeben?")) ende();
      };
      tick();
    }
    function tick() { var z = document.getElementById("ps-zeit"); if (z) z.textContent = "Restzeit " + mmss(rest()); }
    function ende() {
      if (fertig) return; fertig = true; clearInterval(timer);
      var dauer = Math.min(total, (Date.now() - t0) / 1000), ok = fs.filter(function (x) { return x.g === x.a; }).length;
      var h = '<h2>Auswertung</h2><p class="ps-res"><strong>' + ok + " von " + n + " richtig, " + Math.round(100 * ok / n) + " %</strong><br>Benötigte Zeit: " + mmss(dauer) + " von " + mmss(total) + " Minuten.</p>";
      h += '<div class="admonition note"><p class="admonition-title">Einordnung</p><p>Es gibt keine Bestehensgrenze. Das Ergebnis zeigt nur, wo du stehst. Die Simulation ist spekulativ und nicht mit einer echten Prüfung gleichzusetzen.</p></div><ol class="ps-rev">';
      fs.forEach(function (x) {
        var richtig = x.g === x.a;
        h += '<li class="' + (richtig ? "ps-richtig" : "ps-falsch") + '"><strong>' + esc(x.q) + "</strong><br>" +
          "Deine Antwort: " + (x.g < 0 ? "keine" : "ABCD"[x.g] + ") " + esc(x.o[x.g])) + (richtig ? " ✓" : " ✗") +
          (richtig ? "" : "<br>Richtig: " + "ABCD"[x.a] + ") " + esc(x.o[x.a])) + "<br><em>" + esc(x.e) + "</em></li>";
      });
      h += '</ol><p><button class="md-button md-button--primary" id="ps-neu">Neue Simulation</button></p>';
      root.innerHTML = h;
      document.getElementById("ps-neu").onclick = function () { start(root); window.scrollTo(0, 0); };
      window.scrollTo(0, 0);
    }
    timer = setInterval(function () { if (rest() <= 0) ende(); else tick(); }, 1000);
    zeichne();
  }

  init();
  if (typeof document$ !== "undefined") { document$.subscribe(init); }
})();
