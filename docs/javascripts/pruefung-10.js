/* Prüfungssimulator: eigene Fragen, Zeitlimit, Vormerken, Auswertung mit Korrekturrunde */
(function () {
  "use strict";
  var DAUER = { hb3: 95, hb9: 95 };   /* Minuten, HB3 ist eine Annahme */
  var SOLL = 40;
  var BESTEHEN = 70;                  /* Prozent, VVNF Art. 11 (SR 784.102.11) */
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
    function () { var w = rz([[3300, "Ω", "kΩ", 3.3], [4700, "Ω", "kΩ", 4.7], [22, "mA", "A", 0.022], [250, "mA", "A", 0.25], [7100, "kHz", "MHz", 7.1], [3500, "kHz", "MHz", 3.5], [145, "MHz", "GHz", 0.145], [100, "nF", "µF", 0.1], [2200, "pF", "nF", 2.2], [47, "µA", "mA", 0.047], [0.5, "µA", "nA", 500], [1.8, "MHz", "kHz", 1800]]), r = w[3]; return mk("Rechnen", zahl(w[0]) + " " + w[1] + " sind wie viele " + w[2] + "?", r, [r * 1000, r / 1000, r * 100], w[2], "Zwischen benachbarten Vorsilben liegt der Faktor 1 000. " + zahl(w[0]) + " " + w[1] + " = " + zahl(r) + " " + w[2]); },
    function () { var p = rz([[10, 10], [20, 5], [30, 60], [12, 4], [10, 40], [15, 30]]), a = p[0], b = p[1], i = rz([1, 2, 3]), w = rz([0, 1]), u = i * a * b / (a + b), r = w ? u / b : u / a; return mk("Rechnen", i + " A fliesst in eine Parallelschaltung aus R1 = " + a + " Ω und R2 = " + b + " Ω. Wie gross ist der Strom durch R" + (w ? 2 : 1) + "?", r, [i / 2, i * a / b, u], "A", "Parallel: U = I · R_ges = " + zahl(u) + " V. Strom durch R" + (w ? 2 : 1) + " = " + zahl(u) + " / " + (w ? b : a) + " = " + zahl(r) + " A"); },
    function () { var p = rz([[5, 10], [10, 20], [100, 200], [20, 30], [10, 50]]), a = p[0], b = p[1], u = rz([6, 12, 15, 24, 30]), w = rz([0, 1]), x = u * (w ? b : a) / (a + b); return mk("Rechnen", "R1 = " + a + " Ω und R2 = " + b + " Ω liegen in Reihe an " + u + " V. Wie gross ist die Spannung an R" + (w ? 2 : 1) + "?", x, [u / 2, u - x, u * (w ? a : b) / (a + b) * 2], "V", "I = U / (R1 + R2). Die Spannung teilt sich im Verhältnis der Widerstände. U" + (w ? 2 : 1) + " = " + zahl(x) + " V"); },
    function () { var a = rz([2, 3, 4, 5]), b = rz([1, 2, 3]), c = rz([1, 2]); return mk("Rechnen", "In einen Knoten fliessen " + a + " A und " + b + " A hinein. Heraus fliessen " + c + " A und ein unbekannter Strom I. Wie gross ist I?", a + b - c, [a + b + c, a + b, a - b + c], "A", "Knotenregel: Was hineinfliesst, fliesst auch heraus. I = " + a + " + " + b + " − " + c + " = " + (a + b - c) + " A"); },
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

  /* Frequenzbereiche und Bänder aus der Frequenztabelle: [Band, von MHz, bis MHz, Bereich, Status, HB9 W, HB3 W] */
  var BAENDER = [
    ["160 m", 1.81, 2.0, "MF", "primär und sekundär", 1000, 100], ["80 m", 3.5, 3.8, "HF", "sekundär", 1000, 100], ["40 m", 7.0, 7.2, "HF", "primär", 1000, 0],
    ["20 m", 14.0, 14.35, "HF", "primär", 1000, 0], ["15 m", 21.0, 21.45, "HF", "primär", 1000, 100], ["10 m", 28.0, 29.7, "HF", "primär", 1000, 100],
    ["6 m", 50, 52, "VHF", "sekundär", 100, 0], ["2 m", 144, 146, "VHF", "primär", 1000, 50], ["70 cm", 430, 440, "UHF", "primär und sekundär", 1000, 50],
    ["23 cm", 1240, 1300, "UHF", "sekundär", 1000, 0]
  ];
  var BEREICHE = [["VLF", "Längstwelle"], ["LF", "Langwelle"], ["MF", "Mittelwelle"], ["HF", "Kurzwelle"], ["VHF", "Ultrakurzwelle (Meterwelle)"], ["UHF", "Dezimeterwelle"], ["SHF", "Zentimeterwelle"]];
  var BGRENZEN = [["VLF", "3 bis 30 kHz"], ["LF", "30 bis 300 kHz"], ["MF", "300 kHz bis 3 MHz"], ["HF", "3 bis 30 MHz"], ["VHF", "30 bis 300 MHz"], ["UHF", "300 MHz bis 3 GHz"], ["SHF", "3 bis 30 GHz"]];
  function mt(t, q, richtig, pool, e) {
    var f = mischen(pool.filter(function (x) { return x !== richtig; })).slice(0, 3);
    return { t: t, q: q, o: [richtig].concat(f), a: 0, e: e };
  }
  var GENB = [
    function () { var b = rz(BAENDER); return mt("Bänder", "Zu welchem Frequenzbereich gehört das " + b[0].replace(" ", "-") + "-Band?", b[3], ["LF", "MF", "HF", "VHF", "UHF", "SHF"], "Das " + b[0] + "-Band liegt bei " + b[1] + " bis " + b[2] + " MHz: " + b[3] + "."); },
    function () { var b = rz(BAENDER), f = Math.round((b[1] + Math.random() * (b[2] - b[1])) * 10) / 10; if (f < b[1]) f = b[1]; return mt("Bänder", "In welchem Amateurfunkband liegt die Frequenz " + zahl(f) + " MHz?", b[0], BAENDER.map(function (x) { return x[0]; }), zahl(f) + " MHz liegen im " + b[0] + "-Band (" + b[1] + " bis " + b[2] + " MHz)."); },
    function () { var b = rz(BEREICHE), p = BEREICHE.map(function (x) { return x[1]; }); return mt("Bänder", "Wie heisst der Frequenzbereich " + b[0] + " auf Deutsch?", b[1], p, b[0] + " ist die " + b[1] + "."); },
    function () { var b = rz(BGRENZEN), p = BGRENZEN.map(function (x) { return x[1]; }); return mt("Bänder", "Welcher Frequenzbereich gehört zu " + b[0] + "?", b[1], p, b[0] + " umfasst " + b[1] + "."); },
    function () { var b = rz(BEREICHE), g = BGRENZEN[BEREICHE.indexOf(b)][1]; return mt("Bänder", "Wie lautet das Kürzel für " + b[1] + " (" + g + ")?", b[0], BEREICHE.map(function (x) { return x[0]; }), b[1] + " heisst " + b[0] + "."); }
  ];
  var GENV3 = [
    function () { var b = rz(BAENDER.filter(function (x) { return x[6] > 0; })); return mt("Vorschriften", "Wie hoch ist die höchste erlaubte Leistung für HB3 im " + b[0].replace(" ", "-") + "-Band?", b[6] + " W", ["10 W", "50 W", "100 W", "500 W", "1000 W"], "Laut Frequenztabelle: " + b[6] + " W (PEP)."); },
    function () { var b = rz(BAENDER.filter(function (x) { return x[6] === 0 && ["40 m", "20 m", "6 m", "23 cm"].indexOf(x[0]) >= 0; })); return mt("Vorschriften", "Darf ein HB3-Inhaber im " + b[0].replace(" ", "-") + "-Band senden?", "Nein", ["Ja", "Nur mit 10 W", "Nur tagsüber"], "Das " + b[0] + "-Band gehört nicht zu den HB3-Bändern."); },
    function () { var b = rz(BAENDER.filter(function (x) { return x[6] > 0; })); return mt("Vorschriften", "Darf ein HB3-Inhaber im " + b[0].replace(" ", "-") + "-Band senden?", "Ja, mit höchstens " + b[6] + " W", ["Nein", "Ja, mit höchstens 5 W", "Nur im Notfall"], "Das " + b[0] + "-Band gehört zu den HB3-Bändern."); }
  ];
  var GENV9 = [
    function () { var b = rz(BAENDER); return mt("Vorschriften", "Wie hoch ist die höchste erlaubte Leistung für HB9 im " + b[0].replace(" ", "-") + "-Band?", b[5] + " W", ["10 W", "100 W", "500 W", "1000 W", "2000 W"], "Laut Frequenztabelle: " + b[5] + " W."); }
  ];

  function genera(lv) {
    var g = (lv === "hb9" ? GEN9.concat(GENV9) : GEN3.concat(GENV3)).concat(GENB, GENB);
    return rz(g)();
  }

  var STARTSEITE = "pruefungssimulator.html";

  function init() {
    var root = document.getElementById("pruefsim");
    if (!root || root.getAttribute("data-init")) return;
    root.setAttribute("data-init", "1");
    var sc = document.querySelector('script[src*="/pruefung-"]');
    var url = sc ? sc.src.replace(/pruefung-\d+\.js.*$/, "pruefung-fragen.json") : "";
    fetch(url).then(function (r) { return r.json(); }).then(function (d) {
      daten = d;
      if (root.getAttribute("data-fenster")) {
        var qs = new URLSearchParams(window.location.search);
        var lv = qs.get("s") === "hb9" ? "hb9" : "hb3", n = parseInt(qs.get("n"), 10) === 20 ? 20 : SOLL;
        lauf(root, lv, n);
      } else start(root);
    }).catch(function () { root.innerHTML = "<p>Die Fragen konnten nicht geladen werden.</p>"; });
  }

  /* Startseite im normalen Layout: Auswahl und Knopf, der das Prüfungsfenster öffnet */
  function start(root) {
    root.innerHTML = '<form class="ps-form"><fieldset><legend>Stufe</legend>' +
      '<label><input type="radio" name="ps" value="hb3" checked> HB3</label> ' +
      '<label><input type="radio" name="ps" value="hb9"> HB9</label></fieldset>' +
      '<fieldset><legend>Umfang</legend><label><input type="radio" name="pn" value="40" checked> Volle Prüfung (40 Fragen, volle Zeit)</label><br>' +
      '<label><input type="radio" name="pn" value="20"> Kurz (20 Fragen, halbe Zeit)</label></fieldset>' +
      '<p id="ps-info"></p><button class="md-button md-button--primary" type="submit">Simulation starten</button>' +
      '<p class="ps-hinweis"><small>Die Prüfung öffnet sich in einem neuen Fenster. Falls nichts passiert, erlaube im Browser Pop-ups für diese Seite und klicke nochmals.</small></p></form>';
    var form = root.querySelector("form");
    function wahl() { return { s: form.querySelector('input[name="ps"]:checked').value, n: parseInt(form.querySelector('input[name="pn"]:checked').value, 10) }; }
    function info() {
      var w = wahl();
      document.getElementById("ps-info").textContent = w.n + " Fragen, " + Math.round(DAUER[w.s] * w.n / SOLL) + " Minuten. Bestehensgrenze " + BESTEHEN + " % (VVNF Art. 11). Die Fragen sind bunt gemischt (Pool: " + daten[w.s].length + " feste Fragen plus unbegrenzt viele Rechen- und Bänderfragen). Dauer und Fragenzahl sind Annahmen.";
    }
    form.querySelectorAll("input").forEach(function (i) { i.addEventListener("change", info); });
    info();
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var w = wahl(), u = "pruefung-fenster.html?s=" + w.s + "&n=" + w.n;
      var win = window.open(u, "pruefung", "popup=yes,width=1180,height=860");
      if (!win) window.location.href = u;
    });
  }

  /* Prüfungsfenster */
  function lauf(root, lv, n) {
    var gen = Math.round(n * 0.35), pool = mischen(daten[lv].slice()), sel = [], seen = {};
    function nimm(f) { if (!seen[f.q]) { seen[f.q] = 1; sel.push(f); } }
    for (var gi = 0; gi < 300 && sel.length < gen; gi++) nimm(genera(lv));
    for (var pi = 0; pi < pool.length && sel.length < n; pi++) nimm(pool[pi]);
    for (var gj = 0; gj < 800 && sel.length < n; gj++) nimm(genera(lv));
    var fs = mischen(sel).map(function (f) {
      var idx = [0, 1, 2, 3], fest = f.o.some(function (o) { return /^(alle|keine|beide)\b/i.test(o); });
      if (!fest) mischen(idx);
      return { q: f.q, o: idx.map(function (i) { return f.o[i]; }), a: idx.indexOf(f.a), e: f.e, g: -1, m: false, k: -2 };
    });
    var total = Math.round(DAUER[lv] * n / SOLL) * 60, t0 = Date.now(), pos = 0, fertig = false, timer, dauer = 0;
    var titel = "Prüfungssimulation " + lv.toUpperCase() + " · " + n + " Fragen";
    document.title = titel;
    var ZEIT = '<span class="ps-zeit" id="ps-zeit"></span>';

    function rest() { return total - (Date.now() - t0) / 1000; }
    function tick() { var z = document.getElementById("ps-zeit"); if (z) { z.textContent = mmss(rest()); z.className = "ps-zeit" + (rest() < 300 ? " ps-knapp" : ""); } }
    function rahmen(inhalt, fuss, modus) {
      var bea = fs.filter(function (x) { return x.g >= 0; }).length, vor = fs.filter(function (x) { return x.m; }).length;
      var h = '<div class="ps-ident"><span class="ps-logo">Amateurfunk verstehen</span><span>' + titel + "</span></div>";
      h += '<div class="ps-titel"><div class="ps-tl">' + (modus === "frage" ? "Frage " + (pos + 1) + " von " + n : modus === "uebersicht" ? "Übersicht" : modus === "korrektur" ? "Nochmals beurteilen" : "Abschluss") + "</div>";
      if (modus === "frage" || modus === "uebersicht") h += '<div class="ps-tm"><span>Beantwortet ' + bea + "/" + n + "</span><span>Vorgemerkt " + vor + "</span></div><div class=\"ps-tr\">" + ZEIT + "</div>";
      h += '</div><div class="ps-balken"><div style="width:' + Math.round(100 * bea / n) + '%"></div></div>';
      h += '<main class="ps-main">' + inhalt + "</main>";
      if (fuss) h += '<footer class="ps-fuss">' + fuss + "</footer>";
      root.innerHTML = h; window.scrollTo(0, 0); tick();
    }
    function abbrechen() {
      if (!window.confirm("Simulation abbrechen? Dein Stand geht verloren.")) return;
      clearInterval(timer);
      if (window.opener && !window.opener.closed) window.close(); else window.location.href = STARTSEITE;
      setTimeout(function () { window.location.href = STARTSEITE; }, 300);
    }

    function frage() {
      var f = fs[pos], h = '<div class="ps-box"><p class="ps-q">' + esc(f.q) + '</p><div class="ps-antworten">';
      f.o.forEach(function (o, i) { h += '<label class="ps-opt' + (f.g === i ? " ps-gew" : "") + '"><input type="radio" name="a" value="' + i + '"' + (f.g === i ? " checked" : "") + '><span class="ps-ring"></span><span>' + esc(o) + "</span></label>"; });
      h += "</div></div>";
      var fuss = '<button class="ps-btn" id="ps-zu"' + (pos === 0 ? " disabled" : "") + '>Zurück</button><button class="ps-btn ps-merk' + (f.m ? " ps-gemerkt" : "") + '" id="ps-merk">' + (f.m ? "Vormerkung aufheben" : "Vormerken") + '</button><button class="ps-btn" id="ps-uebers">Übersicht</button><button class="ps-btn ps-hell" id="ps-abbr">Abbrechen</button><button class="ps-btn" id="ps-vor">' + (pos === n - 1 ? "Zur Übersicht" : "Überspringen") + "</button>";
      rahmen(h, fuss, "frage");
      root.querySelectorAll('input[name="a"]').forEach(function (r) { r.addEventListener("change", function () {
        f.g = parseInt(r.value, 10);
        root.querySelectorAll(".ps-opt").forEach(function (l) { l.classList.remove("ps-gew"); }); r.closest(".ps-opt").classList.add("ps-gew");
        setTimeout(function () { if (pos < n - 1) { pos++; frage(); } else uebersicht(); }, 260);
      }); });
      document.getElementById("ps-zu").onclick = function () { if (pos > 0) { pos--; frage(); } };
      document.getElementById("ps-vor").onclick = function () { if (pos < n - 1) { pos++; frage(); } else uebersicht(); };
      document.getElementById("ps-merk").onclick = function () { f.m = !f.m; frage(); };
      document.getElementById("ps-uebers").onclick = uebersicht;
      document.getElementById("ps-abbr").onclick = abbrechen;
    }

    function uebersicht() {
      var vor = fs.filter(function (x) { return x.m; }).length, offen = fs.filter(function (x) { return x.g < 0; }).length;
      var h = '<p class="ps-leg"><span class="ps-pt ps-ok"></span> beantwortet <span class="ps-pt ps-vm"></span> vorgemerkt <span class="ps-pt ps-leer"></span> unbeantwortet</p><div class="ps-raster">';
      fs.forEach(function (x, i) { h += '<button class="ps-nr ' + (x.m ? "ps-vm" : x.g >= 0 ? "ps-ok" : "ps-leer") + '" data-i="' + i + '">' + (i + 1) + "</button>"; });
      h += "</div>";
      var fuss = (vor ? '<button class="ps-btn" id="ps-zvm">Vorgemerkte ansehen (' + vor + ")</button>" : "") + (offen ? '<button class="ps-btn" id="ps-zoff">Unbeantwortete ansehen (' + offen + ")</button>" : "") +
        '<button class="ps-btn" id="ps-zf">Zurück zur Frage</button><button class="ps-btn ps-hell" id="ps-abbr">Abbrechen</button><button class="ps-btn ps-haupt" id="ps-ende">Abgeben</button>';
      rahmen(h, fuss, "uebersicht");
      root.querySelectorAll(".ps-nr").forEach(function (b) { b.onclick = function () { pos = parseInt(b.getAttribute("data-i"), 10); frage(); }; });
      var zv = document.getElementById("ps-zvm"); if (zv) zv.onclick = function () { pos = fs.findIndex(function (x) { return x.m; }); frage(); };
      var zo = document.getElementById("ps-zoff"); if (zo) zo.onclick = function () { pos = fs.findIndex(function (x) { return x.g < 0; }); frage(); };
      document.getElementById("ps-zf").onclick = frage;
      document.getElementById("ps-abbr").onclick = abbrechen;
      document.getElementById("ps-ende").onclick = function () {
        var m = [];
        if (offen) m.push(offen + " unbeantwortet");
        if (vor) m.push(vor + " vorgemerkt");
        if (!m.length || window.confirm(m.join(" und ") + ". Trotzdem abgeben?")) ende();
      };
    }

    function punkte() { return fs.filter(function (x) { return (x.k !== -2 ? x.k : x.g) === x.a; }).length; }
    function ende() {
      if (!fertig) { fertig = true; clearInterval(timer); dauer = Math.min(total, (Date.now() - t0) / 1000); }
      var ok1 = fs.filter(function (x) { return x.g === x.a; }).length, ok2 = punkte(), p1 = Math.round(100 * ok1 / n), p2 = Math.round(100 * ok2 / n);
      var falsch = fs.filter(function (x) { return (x.k !== -2 ? x.k : x.g) !== x.a; });
      var h = '<div class="ps-karte ps-res ' + (p1 >= BESTEHEN ? "ps-richtig" : "ps-falsch") + '"><strong class="ps-gross">' + (p1 >= BESTEHEN ? "Bestanden" : "Nicht bestanden") + "</strong>" + ok1 + " von " + n + " richtig (" + p1 + " %), " + (n - ok1) + " falsch (" + (100 - p1) + " % Fehler).<br>Zeit: " + mmss(dauer) + " von " + mmss(total) + " Minuten. Bestehensgrenze: " + BESTEHEN + " % (VVNF Art. 11).</div>";
      if (ok2 !== ok1) h += '<p class="ps-korrres">Nach deiner Korrektur: <strong>' + ok2 + " von " + n + " richtig (" + p2 + " %)</strong>. Das zählt nur zum Üben.</p>";
      h += '<p class="ps-hinw">Spekulative Simulation. Anders als in der echten Prüfung siehst du hier danach, was falsch war.</p>';
      if (falsch.length) {
        h += "<h2>Falsch oder unbeantwortet (" + falsch.length + ")</h2><ol class=\"ps-rev\">";
        falsch.forEach(function (x) { var g = x.k !== -2 ? x.k : x.g; h += '<li class="ps-karte"><strong>' + esc(x.q) + "</strong><br>Deine Antwort: " + (g < 0 ? "keine" : "ABCD"[g] + ") " + esc(x.o[g])) + "</li>"; });
        h += "</ol>";
      } else h += "<h2>Alles richtig</h2>";
      var fuss = (falsch.length ? '<button class="ps-btn ps-haupt" id="ps-korr">Diese nochmals beurteilen</button><button class="ps-btn" id="ps-lsg">Lösungen mit Erklärung</button>' : "") +
        '<a class="ps-btn ps-link" href="mailto:hamradio@sauder.ch?subject=R%C3%BCckmeldung%20Pr%C3%BCfungssimulator%20(Beta)">Rückmeldung geben</a><button class="ps-btn" id="ps-neu">Neue Serie</button><button class="ps-btn ps-hell" id="ps-zu2">Fenster schliessen</button>';
      rahmen(h, fuss, "ende");
      var kb = document.getElementById("ps-korr"); if (kb) kb.onclick = function () { korrektur(falsch); };
      var lb = document.getElementById("ps-lsg"); if (lb) lb.onclick = function () { loesungen(falsch); };
      document.getElementById("ps-neu").onclick = function () { window.location.reload(); };
      document.getElementById("ps-zu2").onclick = function () { if (window.opener && !window.opener.closed) window.close(); else window.location.href = STARTSEITE; setTimeout(function () { window.location.href = STARTSEITE; }, 300); };
    }

    function korrektur(liste) {
      var h = '<p class="ps-hinw">Hier gibt es kein Zeitlimit. Wähle neu und prüfe.</p>';
      liste.forEach(function (x, qi) {
        h += '<div class="ps-box ps-kq"><p class="ps-q">' + esc(x.q) + '</p><div class="ps-antworten">';
        x.o.forEach(function (o, i) { h += '<label class="ps-opt"><input type="radio" name="k' + qi + '" value="' + i + '"><span class="ps-ring"></span><span>' + esc(o) + "</span></label>"; });
        h += "</div></div>";
      });
      rahmen(h, '<button class="ps-btn" id="ps-zab">Zurück zur Abschlussseite</button><button class="ps-btn ps-haupt" id="ps-pruef">Prüfen</button>', "korrektur");
      root.querySelectorAll(".ps-opt input").forEach(function (r) { r.addEventListener("change", function () { r.closest(".ps-antworten").querySelectorAll(".ps-opt").forEach(function (l) { l.classList.remove("ps-gew"); }); r.closest(".ps-opt").classList.add("ps-gew"); }); });
      document.getElementById("ps-zab").onclick = ende;
      document.getElementById("ps-pruef").onclick = function () {
        liste.forEach(function (x, qi) { var c = root.querySelector('input[name="k' + qi + '"]:checked'); if (c) x.k = parseInt(c.value, 10); });
        ende();
      };
    }

    function loesungen(liste) {
      var h = '<ol class="ps-rev">';
      liste.forEach(function (x) { h += '<li class="ps-karte"><strong>' + esc(x.q) + "</strong><br>Richtig: " + "ABCD"[x.a] + ") " + esc(x.o[x.a]) + "<br><em>" + esc(x.e) + "</em></li>"; });
      rahmen(h + "</ol>", '<button class="ps-btn ps-haupt" id="ps-zab">Zurück zur Abschlussseite</button>', "korrektur");
      document.getElementById("ps-zab").onclick = ende;
    }

    timer = setInterval(function () { if (rest() <= 0) ende(); else tick(); }, 1000);
    frage();
  }

  window.__ps = { genera: genera };
  init();
  if (typeof document$ !== "undefined") { document$.subscribe(init); }
})();
