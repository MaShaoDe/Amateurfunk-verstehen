/* Prüfungssimulator: eigene Fragen, Zeitlimit, Auswertung ohne Bestehensgrenze */
(function () {
  "use strict";
  var DAUER = { hb3: 95, hb9: 95 };   /* Minuten für 40 Fragen; HB3 ist eine Annahme */
  var SOLL = 40;
  var daten = null;

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function mischen(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function mmss(s) { s = Math.max(0, Math.round(s)); var m = Math.floor(s / 60), r = s % 60; return m + ":" + (r < 10 ? "0" : "") + r; }


  /* Rechenfragen mit berechneten Antworten und typischen Fehlern als falsche Antworten */
  function rz(a) { return a[Math.floor(Math.random() * a.length)]; }
  function zahl(x) {
    var a = Math.abs(x), s;
    if (a >= 100) s = String(Math.round(x)); else if (a >= 10) s = String(Math.round(x * 10) / 10); else if (a >= 1) s = String(Math.round(x * 100) / 100); else s = String(Math.round(x * 1000) / 1000);
    s = s.replace(".", ",");
    return s.replace(/\B(?=(\d{3})+(?!\d))/g, " ").replace(" ,", ",");
  }
  function mk(t, q, richtig, falsch, einheit, e) {
    var f = [], seen = {}; seen[zahl(richtig)] = 1;
    falsch.concat([richtig * 2, richtig / 2, richtig * 10, richtig / 10]).forEach(function (x) {
      var k = zahl(x); if (isFinite(x) && x > 0 && !seen[k] && f.length < 3) { seen[k] = 1; f.push(x); }
    });
    return { t: t, q: q, o: [richtig].concat(f).map(function (x) { return zahl(x) + " " + einheit; }), a: 0, e: e };
  }
  var GEN3 = [
    function () { var f = rz([3.6, 7.1, 14.2, 21.2, 28.5, 50, 145, 435]), l = 300 / f; return mk("Rechnen", "Wie gross ist die Wellenlänge bei " + zahl(f) + " MHz ungefähr?", l, [300 * f, f / 300, 150 / f], "m", "λ = 300 / f = 300 / " + zahl(f) + " ≈ " + zahl(l) + " m"); },
    function () { var r = rz([10, 22, 47, 100, 220, 470]), u = rz([5, 9, 12, 24]), i = u / r * 1000; return mk("Rechnen", "An einem Widerstand von " + r + " Ω liegen " + u + " V. Wie gross ist der Strom?", i, [r / u * 1000, u * r, i * 1000], "mA", "I = U / R = " + u + " / " + r + " = " + zahl(i) + " mA"); },
    function () { var u = rz([5, 9, 12, 13.8, 24]), i = rz([0.5, 1, 2, 3, 5, 10]), p = u * i; return mk("Rechnen", "Ein Gerät nimmt bei " + zahl(u) + " V einen Strom von " + zahl(i) + " A auf. Wie gross ist die Leistung?", p, [u / i, u + i, p * 1000], "W", "P = U · I = " + zahl(u) + " · " + zahl(i) + " = " + zahl(p) + " W"); },
    function () { var a = rz([100, 150, 220, 330, 470]), b = rz([220, 330, 680, 1000]), r = a + b; return mk("Rechnen", "Zwei Widerstände mit " + a + " Ω und " + b + " Ω liegen in Reihe. Wie gross ist der Gesamtwiderstand?", r, [a * b / (a + b), a * b, Math.abs(b - a)], "Ω", "In Reihe addieren sich die Widerstände: " + a + " + " + b + " = " + r + " Ω"); },
    function () { var a = rz([100, 220, 330, 470, 1000]), b = rz([100, 220, 470, 680]); if (a === b) b = b + 100; var r = a * b / (a + b); return mk("Rechnen", "Zwei Widerstände mit " + a + " Ω und " + b + " Ω liegen parallel. Wie gross ist der Gesamtwiderstand ungefähr?", r, [a + b, Math.min(a, b) * 2, (a + b) / 2], "Ω", "R = (R1 · R2) / (R1 + R2) ≈ " + zahl(r) + " Ω"); },
    function () { var f = rz([1, 2, 5, 10, 50, 100, 1000]), t = 1 / f * 1000; return mk("Rechnen", "Eine Schwingung hat eine Frequenz von " + f + " kHz. Wie gross ist die Periodendauer?", t, [f * 1000, f, t * 1000], "µs", "T = 1 / f = 1 / " + f + " kHz = " + zahl(t) + " µs"); },
    function () { var up = rz([230, 230, 120]), n1 = rz([1000, 500, 2000]), n2 = rz([50, 100, 200]), us = up * n2 / n1; return mk("Rechnen", "Ein Transformator hat primär " + n1 + " und sekundär " + n2 + " Windungen. Primär liegen " + up + " V an. Wie gross ist die Sekundärspannung?", us, [up * n1 / n2, up * n2, up / n2], "V", "Us = Up · Ns / Np = " + up + " · " + n2 + " / " + n1 + " = " + zahl(us) + " V"); },
    function () { var p = rz([5, 10, 20, 50, 100]), d = rz([3, 6, 10, 20]), pe = p * Math.pow(10, d / 10); return mk("Rechnen", "Ein Verstärker mit " + d + " dB Verstärkung bekommt " + p + " W Eingangsleistung. Wie gross ist die Ausgangsleistung ungefähr?", d === 3 ? p * 2 : d === 6 ? p * 4 : pe, [p * d, p + d, p * d / 3], "W", d + " dB entsprechen dem Leistungsfaktor " + zahl(Math.pow(10, d / 10)) + ". Ausgang: " + zahl(pe) + " W"); }
  ];
  var GEN9 = GEN3.concat([
    function () { var l = rz([1, 2, 5, 10, 22]), c = rz([10, 47, 100, 220, 470]), f = 1 / (2 * Math.PI * Math.sqrt(l * 1e-6 * c * 1e-12)) / 1e6; return mk("Rechnen", "Ein Schwingkreis hat L = " + l + " µH und C = " + c + " pF. Wie gross ist die Resonanzfrequenz ungefähr?", f, [f * Math.PI, f / Math.PI, f * 2 * Math.PI], "MHz", "f = 1 / (2π · √(L · C)) ≈ " + zahl(f) + " MHz"); },
    function () { var f = rz([1, 3.6, 7, 14, 28]), l = rz([1, 2, 5, 10]), x = 2 * Math.PI * f * 1e6 * l * 1e-6; return mk("Rechnen", "Wie gross ist der induktive Blindwiderstand einer Spule mit " + l + " µH bei " + f + " MHz ungefähr?", x, [x / (2 * Math.PI), x * 2 * Math.PI, f * l], "Ω", "X_L = 2π · f · L ≈ " + zahl(x) + " Ω"); },
    function () { var f = rz([1, 3.6, 7, 14, 28]), c = rz([100, 220, 470, 1000]), x = 1 / (2 * Math.PI * f * 1e6 * c * 1e-12); return mk("Rechnen", "Wie gross ist der kapazitive Blindwiderstand eines Kondensators mit " + c + " pF bei " + f + " MHz ungefähr?", x, [x * 2 * Math.PI, x / (2 * Math.PI), 2 * Math.PI * f * c], "Ω", "X_C = 1 / (2π · f · C) ≈ " + zahl(x) + " Ω"); },
    function () { var k = rz([1.5, 2, 3]), r = (k - 1) / (k + 1); return mk("Rechnen", "Das SWR beträgt " + zahl(k) + " : 1. Wie gross ist der Reflexionsfaktor ungefähr?", r, [k, 1 / k, r * 2], "", "r = (SWR − 1) / (SWR + 1) = " + zahl(r)); }
  ]);
  function genera(lv) { var g = lv === "hb9" ? GEN9 : GEN3; return rz(g)(); }

  function init() {
    var root = document.getElementById("pruefsim");
    if (!root || root.getAttribute("data-init")) return;
    root.setAttribute("data-init", "1");
    var sc = document.querySelector('script[src*="pruefung-2.js"]');
    var url = sc ? sc.src.replace("pruefung-2.js", "pruefung-fragen.json") : "";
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
      var lv = form.querySelector("input:checked").value;
      var t = SOLL + " Fragen, " + DAUER[lv] + " Minuten. Pool: " + daten[lv].length + " feste Fragen plus unbegrenzt viele Rechenfragen." + (lv === "hb3" ? " Dauer und Fragenzahl für HB3 sind eine Annahme." : "");
      document.getElementById("ps-info").textContent = t;
    }
    form.querySelectorAll("input").forEach(function (i) { i.addEventListener("change", info); });
    info();
    form.addEventListener("submit", function (e) { e.preventDefault(); lauf(root, form.querySelector("input:checked").value); });
  }

  function lauf(root, lv) {
    var n = SOLL, gen = Math.round(n * 0.3), pool = mischen(daten[lv].filter(function (x) { return x.t !== "Rechnen"; }).slice()), sel = [], seen = {};
    function nimm(f) { if (!seen[f.q]) { seen[f.q] = 1; sel.push(f); } }
    for (var gi = 0; gi < 200 && sel.length < gen; gi++) nimm(genera(lv));
    for (var pi = 0; pi < pool.length && sel.length < n; pi++) nimm(pool[pi]);
    for (var gj = 0; gj < 500 && sel.length < n; gj++) nimm(genera(lv));
    var fs = mischen(sel).map(function (f) {
      var idx = [0, 1, 2, 3], fest = f.o.some(function (o) { return /^(alle|keine|beide)\b/i.test(o); });
      if (!fest) mischen(idx);
      return { q: f.q, o: idx.map(function (i) { return f.o[i]; }), a: idx.indexOf(f.a), e: f.e, g: -1, t: f.t };
    });
    var total = DAUER[lv] * 60, t0 = Date.now(), pos = 0, fertig = false, timer;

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

  window.__ps = { genera: genera };
  init();
  if (typeof document$ !== "undefined") { document$.subscribe(init); }
})();
