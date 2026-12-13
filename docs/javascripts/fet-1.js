/* SPDX-FileCopyrightText: Marcel Sauder aka FerienBSD
   SPDX-License-Identifier: GPL-3.0-only */
/* FET-Seite (Technik): Vermutung, virtuelles Voltmeter und Selbstkontrolle.
   Das Modell berechnet nur die Anzeige eines idealen Voltmeters aus vorgegebenen Spannungen.
   Es simuliert weder Drainstrom noch Helligkeit. Es wird nichts gespeichert oder gesendet. */
(function () {
  "use strict";

  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt !== undefined) e.textContent = txt;
    return e;
  }
  function minus(n) { return (n < 0 ? "−" : "") + Math.abs(n); }

  /* Eine Frage mit Knöpfen. onWahl(richtig) meldet das Ergebnis, damit die Selbstkontrolle zählen kann. */
  function frage(host, text, optionen, richtig, rueck, onWahl) {
    var f = el("fieldset", "fet-frage"), l = el("legend", null, text), fb = el("div", "fet-text");
    fb.hidden = true;
    fb.setAttribute("aria-live", "polite");
    f.appendChild(l);
    var knoepfe = [];
    optionen.forEach(function (o, j) {
      var b = el("button", "fet-btn", o);
      b.type = "button";
      b.setAttribute("aria-pressed", "false");
      b.addEventListener("click", function () {
        knoepfe.forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        var ok = j === richtig;
        fb.hidden = false;
        fb.className = "fet-text " + (ok ? "fet-ok" : "fet-nein");
        fb.textContent = (ok ? "Richtig. " : "Versuch es nochmals. ") + rueck[j];
        if (onWahl) onWahl(ok);
      });
      knoepfe.push(b);
      f.appendChild(b);
    });
    f.appendChild(fb);
    host.appendChild(f);
  }

  function startVermutung(host) {
    frage(host, "Deine Vermutung", ["0 V", "3 V", "6 V"], 0, [
      "Gleiche Werte ergeben keinen Unterschied.",
      "3 V gelten jeweils gegenüber Masse. Das Messgerät vergleicht aber die beiden Anschlüsse direkt.",
      "Ein Voltmeter addiert nicht, es bildet die Differenz."
    ]);
  }

  var SVG =
    '<svg class="fet-svg" viewBox="0 0 340 305" role="img" aria-labelledby="fet-t fet-d">' +
    '<title id="fet-t">Messpunkte am FET</title>' +
    '<desc id="fet-d">Gate links, Drain oben, Source unten. Masse ist ein eigener Messpunkt.</desc>' +
    '<path class="w" d="M188 45V85M188 171V211M48 128H125M48 261V275m-16 0h32m-25 6h18m-12 6h6"/>' +
    '<rect class="k" x="125" y="85" width="126" height="86" rx="12"/>' +
    '<text class="t" x="188" y="30" text-anchor="middle">Drain</text>' +
    '<text class="tk" x="188" y="135" text-anchor="middle">MOSFET</text>' +
    '<text class="t" x="21" y="101">Gate</text><text class="t" x="21" y="164">3 V</text>' +
    '<text class="t" x="222" y="217" id="fet-sv">Source 0 V</text>' +
    '<text class="t" x="77" y="267">Masse 0 V</text>' +
    '<circle class="p" cx="48" cy="128" r="7"/><circle class="p" cx="188" cy="211" r="7"/><circle class="p" cx="48" cy="261" r="7"/>' +
    '<g id="fet-rot"><circle class="rot" r="13"/><text class="pb" y="5" text-anchor="middle">R</text></g>' +
    '<g id="fet-sw"><circle class="sw" r="13"/><text class="pb" y="5" text-anchor="middle">S</text></g>' +
    '</svg>';

  function wahl(id, label, optionen, vorgabe) {
    var l = el("label", null, label), s = el("select");
    l.setAttribute("for", id);
    s.id = id;
    optionen.forEach(function (o) {
      var op = el("option", null, o[1]);
      op.value = o[0];
      if (o[0] === vorgabe) op.selected = true;
      s.appendChild(op);
    });
    return { l: l, s: s };
  }

  function startMessen(host) {
    var grid = el("div", "fet-grid"), links = el("div"), rechts = el("div", "fet-bedien");
    links.innerHTML = SVG;
    var hint = el("p", null, "Funktionsbild mit vorgegebenen Spannungen. R steht für die rote, S für die schwarze Spitze. Die Lage der Anschlüsse ist keine Gehäusebelegung.");
    hint.style.fontSize = ".75rem";
    links.appendChild(hint);
    var src = wahl("fet-src", "Source gegenüber Masse", [["0", "Source 0 V"], ["2", "Source 2 V"], ["3", "Source 3 V"]], "0");
    var rot = wahl("fet-r", "Rot (Plus)", [["Gate", "Gate"], ["Source", "Source"], ["Masse", "Masse"]], "Gate");
    var sch = wahl("fet-b", "Schwarz (COM)", [["Gate", "Gate"], ["Source", "Source"], ["Masse", "Masse"]], "Masse");
    var meter = el("output", "fet-meter");
    meter.setAttribute("aria-live", "off");
    var tausch = el("button", "fet-btn", "Spitzen tauschen"), reset = el("button", "fet-btn", "Anfangswerte");
    tausch.type = "button"; reset.type = "button";
    [src, rot, sch].forEach(function (x) { rechts.appendChild(x.l); rechts.appendChild(x.s); });
    rechts.appendChild(meter); rechts.appendChild(tausch); rechts.appendChild(reset);
    grid.appendChild(links); grid.appendChild(rechts);
    host.appendChild(grid);
    var lese = el("div", "fet-text");
    lese.setAttribute("aria-live", "polite");
    host.appendChild(lese);
    var note = el("p", null, "Das Modell berechnet die Anzeige eines idealen Voltmeters. Es simuliert weder den Drainstrom noch die Helligkeit einer realen Anzeige.");
    note.style.fontSize = ".75rem";
    host.appendChild(note);

    var pos = { Gate: [48, 128], Source: [188, 211], Masse: [48, 261] };
    function update() {
      var v = { Gate: 3, Source: +src.s.value, Masse: 0 };
      var r = rot.s.value, b = sch.s.value, d = v[r] - v[b];
      var gleich = r === b;
      [["fet-rot", r, -1], ["fet-sw", b, 1]].forEach(function (a) {
        var p = pos[a[1]];
        document.getElementById(a[0]).setAttribute("transform", "translate(" + (p[0] + (gleich ? 14 * a[2] : 0)) + " " + p[1] + ")");
      });
      document.getElementById("fet-sv").textContent = "Source " + src.s.value + " V";
      meter.textContent = minus(d) + " V";
      var satz;
      if (gleich) satz = "Beide Spitzen liegen am selben Punkt.";
      else if (r === "Gate" && b === "Source") satz = "Du misst direkt die Steuerspannung UGS.";
      else if (r === "Source" && b === "Gate") satz = "Du misst in umgekehrter Richtung. Tausche die Spitzen für UGS.";
      else if (r === "Gate") satz = "Du misst das Gate gegen Masse. Wechsle mit Schwarz zu Source, um die Steuerspannung zu messen.";
      else satz = "Für die Steuerspannung gehört Rot an Gate und Schwarz an Source.";
      lese.textContent = v[r] + " V − " + v[b] + " V = " + minus(d) + " V. " + satz;
    }
    [src.s, rot.s, sch.s].forEach(function (s) { s.addEventListener("change", update); });
    tausch.addEventListener("click", function () { var x = rot.s.value; rot.s.value = sch.s.value; sch.s.value = x; update(); });
    reset.addEventListener("click", function () { src.s.value = "0"; rot.s.value = "Gate"; sch.s.value = "Masse"; update(); });
    update();
  }

  function startQuiz(host, prog, stand, nochmal) {
    var geloest = {};
    var ZIEL = 4;
    function melde(nr, ok) {
      if (ok) geloest[nr] = true; else delete geloest[nr];
      var n = Object.keys(geloest).length;
      prog.value = n;
      stand.textContent = n === ZIEL ? n + " von " + ZIEL + " gelöst. Du kannst den Messwert jetzt begründen." : n + " von " + ZIEL + " gelöst";
    }
    function bau() {
      geloest = {};
      host.textContent = "";
      prog.max = ZIEL; prog.value = 0; stand.textContent = "0 von " + ZIEL + " gelöst";
      frage(host, "1 · Wie misst du UGS direkt?", ["Rot an Gate, Schwarz an Masse", "Rot an Gate, Schwarz an Source"], 1,
        ["Masse und Source können verschiedene Spannungen haben.", "Die beiden Buchstaben geben die Reihenfolge vor."],
        function (ok) { melde(1, ok); });
      frage(host, "2 · Gate 3 V, Source 2 V. Was zeigt die direkte Messung von UGS?", ["5 V", "1 V", "−1 V"], 1,
        ["Ziehe den zweiten Wert vom ersten ab.", "3 V minus 2 V ergibt 1 V.", "Prüfe, wo die rote Spitze liegt."],
        function (ok) { melde(2, ok); });
      frage(host, "3 · Gate und Source steigen beide um 1 V. Wie ändert sich UGS?", ["Steigt um 1 V", "Bleibt gleich", "Sinkt um 1 V"], 1,
        ["Auch Source steigt.", "Beide Werte verschieben sich gleich stark. Die Differenz bleibt gleich.", "Auch das Gate steigt."],
        function (ok) { melde(3, ok); });
      frage(host, "4 · Source an Masse, Gate 3 V, die Anzeige zieht 2 A. Was sagt der Datenblattauszug oben?",
        ["Die Schwellspannung ist erreicht, also leitet er voll.", "Bei 3 V ist kein Einschaltwiderstand zugesichert, der Verlust bleibt offen.", "Bei 10 V ist der Widerstand klein, also gilt das auch bei 3 V."], 1,
        ["Die Schwellspannung gilt für einen sehr kleinen Strom und sagt nichts über 2 A.",
         "Zugesichert sind nur die Werte bei 4,5 V und 10 V. Für 3 V brauchst du eine Angabe des Herstellers oder eine Messung.",
         "Ein Wert bei 10 V lässt sich nicht auf 3 V übertragen."],
        function (ok) { melde(4, ok); });
    }
    nochmal.addEventListener("click", function () { bau(); var b = host.querySelector("button"); if (b) b.focus(); });
    bau();
  }

  function start() {
    var a = document.getElementById("fetvermutung");
    if (a && !a.dataset.fet) { a.dataset.fet = "1"; startVermutung(a); }
    var m = document.getElementById("fetmessen");
    if (m && !m.dataset.fet) { m.dataset.fet = "1"; startMessen(m); }
    var q = document.getElementById("fetquiz");
    if (q && !q.dataset.fet) {
      q.dataset.fet = "1";
      var prog = el("progress", "fet-fortschritt"), stand = el("p"), nochmal = el("button", "fet-btn", "Aufgaben wiederholen");
      prog.setAttribute("aria-label", "Gelöste Aufgaben");
      stand.setAttribute("role", "status");
      nochmal.type = "button";
      var liste = el("div");
      q.appendChild(liste); q.appendChild(prog); q.appendChild(stand); q.appendChild(nochmal);
      startQuiz(liste, prog, stand, nochmal);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  if (typeof document$ !== "undefined" && document$.subscribe) document$.subscribe(start);
})();
