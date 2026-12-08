/* SPDX-FileCopyrightText: FerienBSD aka Marcel Sauder
   SPDX-License-Identifier: GPL-3.0-only */
/* Abstimmübung für einen Röhrensender (Vorbild: FT-101E, Handbuch S. 10, in eigenen Worten).
   Preselect, Plate, Loading und Carrier sind bedienbar, ein Instrument zeigt S-Wert, IC oder PO.
   Alles ist eine vereinfachte Simulation, die Optimalwerte der Bänder sind Beispielwerte und keine Messwerte.
   Es wird nichts gespeichert oder gesendet. */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  /* Optimalstellung je Band: Preselect, Plate (Dip), Loading (Richtwert Handbuch S. 10), Skalenzahl 0 bis 10 */
  var BAENDER = [
    { n: "160 m", P: 1.0, D: 0.8, L: 5 },
    { n: "80 m", P: 2.2, D: 2.0, L: 5 },
    { n: "40 m", P: 3.4, D: 3.3, L: 5.5 },
    { n: "20 m", P: 4.8, D: 4.8, L: 3.5 },
    { n: "15 m", P: 6.2, D: 6.2, L: 3 },
    { n: "10 m (10A)", P: 7.4, D: 7.4, L: 4 },
    { n: "10 m (10B)", P: 7.8, D: 7.8, L: 4 },
    { n: "10 m (10C)", P: 8.2, D: 8.2, L: 4 },
    { n: "10 m (10D)", P: 8.6, D: 8.6, L: 4 }
  ];
  var RUHE = 60, IC_MAX = 330, MOX_MAX = 10, UEBERLAST_S = 1.5;

  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function g(x, s) { return Math.exp(-Math.pow(x / s, 2)); }
  function zahl(x, d) { return (Math.round(x * Math.pow(10, d || 0)) / Math.pow(10, d || 0)).toString().replace(".", ","); }

  function start() {
    var root = document.getElementById("qsoabstimm");
    if (!root || root.getAttribute("data-init")) return;
    root.setAttribute("data-init", "1");

    var S = { band: 2, pre: 5, plate: 5, load: 5, carrier: 0, mox: false, meter: "IC", moxT: 0, ueberT: 0, fehler: [], ok: {}, offP: 0, offD: 0, zeiger: 0 };

    function neu() {
      S.offP = (Math.random() - 0.5) * 0.6; S.offD = (Math.random() - 0.5) * 0.6;
      S.mox = false; S.moxT = 0; S.ueberT = 0; S.fehler = []; S.ok = {};
    }
    neu();
    function opt() { var b = BAENDER[S.band]; return { P: b.P + S.offP, D: b.D + S.offD, L: b.L }; }

    /* Modell: Ansteuerung durch Preselect, Plate-Dip, Loading-Maximum */
    function modell() {
      var o = opt(), c = S.carrier / 10;
      var drive = g(S.pre - o.P, 1.3), dip = g(S.plate - o.D, 0.9), lf = g(S.load - o.L, 1.6);
      var po = S.mox ? 100 * c * drive * (0.15 + 0.85 * dip) * (0.3 + 0.7 * lf) : 0;
      var ic = S.mox ? RUHE + c * drive * 320 * (1 - 0.6 * dip * (0.5 + 0.5 * lf)) : 0;
      var s = 1 + 6 * drive;
      return { drive: drive, po: po, ic: ic, s: s };
    }

    root.innerHTML =
      '<div class="qa">' +
      '<div class="qa-kopf"><label>Band <select id="qa-band"></select></label>' +
      '<button type="button" class="qso-btn" id="qa-neu">Neu starten</button></div>' +
      '<div class="qa-warn"><strong>Reine Simulation.</strong> Am echten Gerät wird nur an einer Dummy-Last oder an einer angepassten Antenne abgestimmt. Für HB3 gelten in der Schweiz 100 W, auch wenn das Gerät mehr kann.</div>' +
      '<div class="qa-spalten"><div class="qa-panel" id="qa-panel"></div><div class="qa-hilfe"><h4>Anleitung</h4><ol id="qa-liste"></ol><div id="qa-meld" class="qa-meld" role="status" aria-live="polite"></div></div></div>' +
      '</div>';

    var sel = root.querySelector("#qa-band");
    BAENDER.forEach(function (b, i) { var o = document.createElement("option"); o.value = i; o.textContent = b.n; sel.appendChild(o); });
    sel.value = S.band;
    sel.addEventListener("change", function () { S.band = +sel.value; neu(); zeichne(); });
    root.querySelector("#qa-neu").addEventListener("click", function () { S.carrier = 0; neu(); zeichne(); });

    var W = 700, H = 340;
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, "class": "qa-svg", role: "group", "aria-label": "Bedienfläche der Abstimmübung" });
    root.querySelector("#qa-panel").appendChild(svg);
    el("rect", { x: 0, y: 0, width: W, height: H, rx: 12, fill: "#2b2a26" }, svg);

    /* Instrument */
    var mx = 170, my = 150, mr = 110;
    el("path", { d: "M" + (mx - mr) + "," + my + " A" + mr + "," + mr + " 0 0 1 " + (mx + mr) + "," + my + " L" + (mx + mr) + "," + (my + 40) + " L" + (mx - mr) + "," + (my + 40) + " Z", fill: "#e4dfc3", stroke: "#111", "stroke-width": 3 }, svg);
    var skala = el("g", {}, svg);
    var einheit = el("text", { x: mx, y: my + 28, "text-anchor": "middle", "font-size": 18, "font-weight": 700, fill: "#161616", "font-family": "Arial, sans-serif" }, svg);
    var zg = el("g", { transform: "translate(" + mx + " " + (my + 10) + ")" }, svg);
    var zl = el("line", { x1: 0, y1: 0, x2: 0, y2: -(mr - 8), stroke: "#1b1b1b", "stroke-width": 3.5, "stroke-linecap": "round" }, zg);
    el("circle", { cx: 0, cy: 0, r: 7, fill: "#1b1b1b" }, zg);
    var ablese = el("text", { x: mx, y: my + 64, "text-anchor": "middle", "font-size": 18, fill: "#f0ead0", "font-family": "Arial, sans-serif" }, svg);

    function skalaZeichnen(max, schritt, fmt) {
      while (skala.firstChild) skala.removeChild(skala.firstChild);
      for (var v = 0; v <= max + 0.001; v += schritt) {
        var a = (-60 + 120 * v / max) * Math.PI / 180;
        var x1 = mx + Math.sin(a) * (mr - 4), y1 = my + 10 - Math.cos(a) * (mr - 4), x2 = mx + Math.sin(a) * (mr - 20), y2 = my + 10 - Math.cos(a) * (mr - 20);
        el("line", { x1: x1, y1: y1 + 0, x2: x2, y2: y2, stroke: "#161616", "stroke-width": 2.4 }, skala);
        var t = el("text", { x: mx + Math.sin(a) * (mr - 36), y: my + 10 - Math.cos(a) * (mr - 36) + 5, "text-anchor": "middle", "font-size": 14, fill: "#161616", "font-family": "Arial, sans-serif" }, skala);
        t.textContent = fmt(v);
      }
    }

    /* Drehknöpfe: Absolutstellung aus dem Winkel, Skala 0 bis 10 bei -135 bis +135 Grad */
    function knopf(cx, cy, r, text, key) {
      var gk = el("g", { tabindex: 0, role: "slider", "aria-label": text, "aria-valuemin": 0, "aria-valuemax": 10, "class": "qa-knopf" }, svg);
      for (var i = 0; i <= 10; i++) {
        var a = (-135 + i * 27) * Math.PI / 180;
        el("line", { x1: cx + Math.sin(a) * (r + 6), y1: cy - Math.cos(a) * (r + 6), x2: cx + Math.sin(a) * (r + 14), y2: cy - Math.cos(a) * (r + 14), stroke: "#d8d2b4", "stroke-width": 2 }, gk);
        var t = el("text", { x: cx + Math.sin(a) * (r + 25), y: cy - Math.cos(a) * (r + 25) + 4, "text-anchor": "middle", "font-size": 11, fill: "#d8d2b4", "font-family": "Arial, sans-serif" }, gk);
        t.textContent = i;
      }
      el("circle", { cx: cx, cy: cy, r: r, fill: "#101010", stroke: "#555", "stroke-width": 3 }, gk);
      el("circle", { cx: cx, cy: cy, r: r - 12, fill: "#b8b8b4", stroke: "#777", "stroke-width": 2 }, gk);
      var ind = el("line", { x1: cx, y1: cy - 4, x2: cx, y2: cy - r + 5, stroke: "#101010", "stroke-width": 5, "stroke-linecap": "round" }, gk);
      var lb = el("text", { x: cx, y: cy + r + 42, "text-anchor": "middle", "font-size": 14, "font-weight": 700, fill: "#f0ead0", "font-family": "Arial, sans-serif" }, gk);
      lb.textContent = text;
      var drag = false;
      function setze(v) { S[key] = Math.max(0, Math.min(10, Math.round(v * 10) / 10)); zeichne(); }
      function ausEreignis(e) {
        var rc = svg.getBoundingClientRect(), sx = W / rc.width;
        var dx = (e.clientX - rc.left) * sx - cx, dy = (e.clientY - rc.top) * sx - cy;
        var a = Math.atan2(dx, -dy) * 180 / Math.PI;
        if (a > 150) a = 135; if (a < -150) a = -135;
        setze((Math.max(-135, Math.min(135, a)) + 135) / 27);
      }
      gk.addEventListener("pointerdown", function (e) { drag = true; gk.setPointerCapture(e.pointerId); gk.focus(); ausEreignis(e); e.preventDefault(); });
      gk.addEventListener("pointermove", function (e) { if (drag) ausEreignis(e); });
      gk.addEventListener("pointerup", function () { drag = false; });
      gk.addEventListener("pointercancel", function () { drag = false; });
      gk.addEventListener("wheel", function (e) { e.preventDefault(); setze(S[key] + (e.deltaY < 0 ? 0.1 : -0.1) * (e.shiftKey ? 5 : 1)); }, { passive: false });
      gk.addEventListener("keydown", function (e) {
        var s = e.shiftKey ? 1 : 0.1;
        if (e.key === "ArrowRight" || e.key === "ArrowUp") { e.preventDefault(); setze(S[key] + s); }
        if (e.key === "ArrowLeft" || e.key === "ArrowDown") { e.preventDefault(); setze(S[key] - s); }
      });
      return function () { ind.setAttribute("transform", "rotate(" + (-135 + S[key] * 27) + " " + cx + " " + cy + ")"); gk.setAttribute("aria-valuenow", zahl(S[key], 1)); };
    }
    var uPre = knopf(365, 75, 30, "PRESELECT", "pre");
    var uPlate = knopf(505, 75, 30, "PLATE", "plate");
    var uLoad = knopf(620, 195, 30, "LOADING", "load");
    var uCar = knopf(455, 240, 30, "CARRIER", "carrier");

    /* Schalter METER und MOX */
    var tasten = {};
    function taste(x, y, w, text, fn, key) {
      var gt = el("g", { tabindex: 0, role: "button", "aria-label": text, "class": "qa-taste" }, svg);
      var r = el("rect", { x: x, y: y, width: w, height: 34, rx: 6, fill: "#3a3933", stroke: "#8c866a", "stroke-width": 2 }, gt);
      var t = el("text", { x: x + w / 2, y: y + 22, "text-anchor": "middle", "font-size": 15, "font-weight": 700, fill: "#f0ead0", "font-family": "Arial, sans-serif" }, gt);
      t.textContent = text;
      gt.addEventListener("click", fn);
      gt.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
      tasten[key] = r;
    }
    var mt = el("text", { x: 40, y: 270, "font-size": 13, fill: "#d8d2b4", "font-family": "Arial, sans-serif" }, svg); mt.textContent = "METER";
    ["IC", "PO", "ALC"].forEach(function (m, i) { taste(40 + i * 70, 278, 62, m, function () { S.meter = m; zeichne(); }, "m" + m); });
    taste(270, 278, 120, "MOX", function () { moxSchalten(!S.mox); }, "mox");

    function moxSchalten(an) { if (S.fehler.length && an) return; S.mox = an; if (!an) { S.moxT = 0; S.ueberT = 0; } zeichne(); }

    var meld = root.querySelector("#qa-meld"), liste = root.querySelector("#qa-liste");

    function schritte() {
      var o = opt(), m = modell(), b = BAENDER[S.band];
      /* Merken, wann ein Schritt erreicht wurde */
      if (!S.mox && Math.abs(S.pre - o.P) <= 0.5) S.ok.rx = true;
      if (S.mox && m.ic > RUHE + 2 && m.ic <= 100 && Math.abs(S.plate - o.D) <= 0.5 && Math.abs(S.pre - o.P) <= 0.6) S.ok.vor = true;
      if (S.mox && S.meter === "PO" && S.carrier >= 9.5 && m.po >= 95) S.ok.fein = true;
      var zu = S.ok.fein && S.carrier <= 0.3 && !S.mox && S.meter === "IC";
      var t = [
        [S.ok.rx, "Empfang: Band wählen, <strong>Preselect</strong> auf das grösste Rauschen (grösster S-Wert) stellen. MOX aus."],
        [S.ok.vor, "Vorabstimmung: <strong>MOX</strong> ein, <strong>Carrier</strong> langsam erhöhen, bis IC knapp über dem Ruhestrom von 60 mA liegt (nicht über 100 mA). Preselect auf Maximum, <strong>Plate</strong> auf Minimum (Dip). Dann MOX aus."],
        [S.ok.fein, "Feinabstimmung: <strong>METER</strong> auf PO, Carrier voll auf, MOX nur kurz (höchstens 10 s am Stück). Preselect, <strong>Loading</strong> und Plate je auf Maximum der Leistung, wiederholen, bis kein Gewinn mehr kommt. Richtwert Loading auf " + b.n + ": " + zahl(b.L, 1) + "."],
        [zu, "Abschluss: Carrier auf 0, MOX aus, METER auf IC. Dann die Betriebsart wählen."],
        [S.fehler.length === 0, "Zeitgrenzen und Stromgrenzen einhalten (MOX höchstens 10 s am Stück, IC nicht über 330 mA)."]
      ];
      liste.innerHTML = t.map(function (x) { return '<li class="' + (x[0] ? "qa-ok" : "") + '"><span class="qa-hk">' + (x[0] ? "✔" : "○") + "</span> " + x[1] + "</li>"; }).join("");
      var fertig = zu && S.fehler.length === 0;
      meld.className = "qa-meld" + (S.fehler.length ? " qa-fehl" : (fertig ? " qa-gut" : ""));
      if (S.fehler.length) meld.innerHTML = S.fehler.join(" ");
      else if (fertig) meld.textContent = "Geschafft: Der Sender ist abgestimmt, Carrier steht auf 0.";
      else meld.textContent = "";
    }

    function zeichne() {
      var m = modell();
      uPre(); uPlate(); uLoad(); uCar();
      var wert, max, schritt, fmt, txt, f;
      if (!S.mox) { max = 10; schritt = 2; fmt = function (v) { return "S" + v; }; wert = m.s; txt = "Empfang: S " + zahl(m.s, 1); einheit.textContent = "S"; }
      else if (S.meter === "IC") { max = 400; schritt = 100; fmt = function (v) { return v; }; wert = m.ic; txt = "IC " + zahl(m.ic) + " mA"; einheit.textContent = "IC (mA)"; }
      else if (S.meter === "PO") { max = 100; schritt = 25; fmt = function (v) { return v; }; wert = m.po; txt = "PO " + zahl(m.po) + " %"; einheit.textContent = "PO (relativ)"; }
      else { max = 10; schritt = 5; fmt = function (v) { return v; }; wert = 0; txt = "ALC 0 (nur bei Sprache)"; einheit.textContent = "ALC"; }
      skalaZeichnen(max, schritt, fmt);
      f = Math.max(0, Math.min(1, wert / max));
      S.zielFraktion = f;
      ablese.textContent = txt;
      zl.setAttribute("stroke", "#1b1b1b");
      ["IC", "PO", "ALC"].forEach(function (k) { tasten["m" + k].setAttribute("fill", S.meter === k ? "#6f6a40" : "#3a3933"); });
      tasten.mox.setAttribute("fill", S.mox ? "#9a2f25" : "#3a3933");
      schritte();
    }

    /* Zeit: MOX-Dauer und Überlast */
    setInterval(function () {
      if (!document.body.contains(root)) return;
      var dt = 0.1, m = modell();
      if (S.mox) {
        S.moxT += dt;
        if (m.ic > IC_MAX) S.ueberT += dt; else S.ueberT = Math.max(0, S.ueberT - dt);
        if (S.moxT > MOX_MAX) { S.fehler.push("Zu lange gesendet: MOX höchstens 10 Sekunden am Stück, sonst werden die Endröhren zu heiss."); S.mox = false; S.moxT = 0; zeichne(); }
        else if (S.ueberT > UEBERLAST_S) { S.fehler.push("Überstrom: IC lag über 330 mA. Plate war nicht im Dip oder Carrier zu hoch. Die Endröhren sind gefährdet."); S.mox = false; S.ueberT = 0; zeichne(); }
      }
      var f = S.zielFraktion || 0; S.zeiger += (f - S.zeiger) * 0.35;
      zg.setAttribute("transform", "translate(" + mx + " " + (my + 10) + ") rotate(" + (-60 + 120 * S.zeiger) + ")");
    }, 100);

    window.__qa = { S: S, zeichne: zeichne, opt: opt };
    zeichne();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  if (typeof document$ !== "undefined" && document$.subscribe) document$.subscribe(start);
})();
