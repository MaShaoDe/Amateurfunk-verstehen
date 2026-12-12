/* SPDX-FileCopyrightText: FerienBSD aka Marcel Sauder
   SPDX-License-Identifier: GPL-3.0-only */
/* Abstimmübung für einen Röhrensender (Vorbild: FT-101E, Handbuch S. 10, in eigenen Worten).
   Preselect, Plate, Loading und Carrier sind bedienbar, ein Instrument zeigt S-Wert, IC oder PO.
   Alles ist eine vereinfachte Simulation, die Optimalwerte der Bänder sind Beispielwerte und keine Messwerte.
   Es wird nichts gespeichert oder gesendet. */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  /* Knopfwinkel aus den Nahaufnahmen vom 8. Dezember 2026 gemessen (Grad, 0 = oben, im Uhrzeigersinn, Genauigkeit etwa 3 Grad).
     Alle Skalen laufen linear über die aufgedruckten Zahlen 0 bis 10:
     Preselect 0 bei 164 Grad (= -196) bis 10 bei 135 Grad, Plate -85 bis 83, Loading -90 bis 90, Carrier -150 bis 150. */
  var PRE = { amin: -196, amax: 135 }, PLATE = { amin: -85, amax: 83 }, LOAD = { amin: -90, amax: 90 }, CAR = { amin: -150, amax: 150 };
  function linA(k, v) { return k.amin + v * (k.amax - k.amin) / 10; }
  function linV(k, a) { return (a - k.amin) * 10 / (k.amax - k.amin); }
  /* Optimalstellung je Band: Winkel von Preselect (Pa) und Plate (Da) in der Mitte des Bandbogens, Loading (Richtwert Handbuch S. 10) als Skalenzahl.
     10A bis 10D liegen innerhalb der Marke 10 (Annahme, vereinfacht). */
  var BAENDER = [
    { n: "160 m", Pa: -158, Da: 22, L: 5 },
    { n: "80 m", Pa: -78, Da: -43, L: 5 },
    { n: "40 m", Pa: 5, Da: -1, L: 5.5 },
    { n: "20 m", Pa: 54, Da: 47, L: 3.5 },
    { n: "15 m", Pa: 93, Da: 61, L: 3 },
    { n: "10 m (10A)", Pa: 105, Da: 70, L: 4 },
    { n: "10 m (10B)", Pa: 114, Da: 73, L: 4 },
    { n: "10 m (10C)", Pa: 122, Da: 76, L: 4 },
    { n: "10 m (10D)", Pa: 131, Da: 79, L: 4 }
  ];
  BAENDER.forEach(function (b) { b.P = linV(PRE, b.Pa); b.D = linV(PLATE, b.Da); });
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

    var S = { band: 2, pre: 5, plate: 5, load: 5, carrier: 0, mox: false, meter: "IC", moxT: 0, ueberT: 0, fehler: [], ok: {}, offP: 0, offD: 0, offL: 0, zeiger: 0 };

    /* Neuer Durchgang: Optima streuen, Knöpfe starten zufällig mit deutlichem Abstand zum Optimum */
    function neu() {
      S.offP = (Math.random() - 0.5) * 0.8; S.offD = (Math.random() - 0.5) * 1.4; S.offL = (Math.random() - 0.5) * 2;
      S.mox = false; S.moxT = 0; S.ueberT = 0; S.fehler = []; S.ok = {}; S.carrier = 0; S.meter = "IC";
      var o = opt();
      [["pre", o.P], ["plate", o.D], ["load", o.L]].forEach(function (k) {
        var v, n = 0;
        do { v = Math.round(Math.random() * 100) / 10; n++; } while (Math.abs(v - k[1]) < 2.5 && n < 50);
        S[k[0]] = v;
      });
    }
    function opt() { var b = BAENDER[S.band]; return { P: Math.max(0, Math.min(10, b.P + S.offP)), D: Math.max(0, Math.min(10, b.D + S.offD)), L: Math.max(0, Math.min(10, b.L + S.offL)) }; }

    neu();

    /* Modell: Ansteuerung durch Preselect, Plate-Dip, Loading-Maximum */
    function modell() {
      var o = opt(), c = S.carrier / 10;
      var drive = g(S.pre - o.P, 1.06), dip = g(S.plate - o.D, 1.43), lf = g(S.load - o.L, 1.6);
      var po = S.mox ? 100 * c * drive * (0.15 + 0.85 * dip) * (0.3 + 0.7 * lf) : 0;
      var ic = S.mox ? RUHE + c * drive * 320 * (1 - 0.6 * dip * (0.5 + 0.5 * lf)) : 0;
      var s = 1 + 6 * drive;
      return { drive: drive, po: po, ic: ic, s: s };
    }

    root.innerHTML =
      '<div class="qa">' +
      '<div class="qa-kopf"><label>Band <select id="qa-band"></select></label>' +
      '<button type="button" class="qso-btn" id="qa-ton" aria-pressed="false">🔇 Ton einschalten</button>' +
      '<button type="button" class="qso-btn" id="qa-neu">Neu starten</button></div>' +
      '<div class="qa-warn"><strong>Reine Simulation.</strong> Am echten Gerät wird nur an einer Dummy-Last oder an einer angepassten Antenne abgestimmt. Für HB3 gelten in der Schweiz 100 W, auch wenn das Gerät mehr kann.</div>' +
      '<p class="qa-bedien"><small>Bedienung: Knöpfe mit Maus oder Finger drehen, mit dem Mausrad oder den Pfeiltasten feinstellen (Umschalt: grobe Schritte). Der Ton startet, sobald du einen Knopf anfasst. Ausschalten mit dem Ton-Knopf.<br>Im Empfang zeigt das Instrument immer den S-Wert. Die Tasten IC, PO und ALC wirken nur mit MOX ein. ALC bleibt dabei auf 0, weil er nur bei Sprache ausschlägt.</small></p>' +
      '<div class="qa-spalten"><div class="qa-panel" id="qa-panel"></div><div class="qa-hilfe"><h4>Anleitung</h4><ol id="qa-liste"></ol><div id="qa-meld" class="qa-meld" role="status" aria-live="polite"></div></div></div>' +
      '</div>';

    var sel = root.querySelector("#qa-band");
    BAENDER.forEach(function (b, i) { var o = document.createElement("option"); o.value = i; o.textContent = b.n; sel.appendChild(o); });
    sel.value = S.band;
    sel.addEventListener("change", function () { S.band = +sel.value; neu(); zeichne(); });
    root.querySelector("#qa-neu").addEventListener("click", function () {
      var b; do { b = Math.floor(Math.random() * BAENDER.length); } while (b === S.band);
      S.band = b; sel.value = b; neu(); zeichne();
    });

    var W = 700, H = 340;
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, "class": "qa-svg", role: "group", "aria-label": "Bedienfläche der Abstimmübung" });
    root.querySelector("#qa-panel").appendChild(svg);
    el("rect", { x: 0, y: 0, width: W, height: H, rx: 12, fill: "#2b2a26" }, svg);

    /* Instrument: Zifferblatt nach Foto. Obere Skala S 1 bis 9 und rot 20, 40, 60 dB, darunter I.C 0 bis 0,5 A,
       darunter die ALC-Zone in grün (ab etwa 0,2). Die Lage der Marken ist aus dem Foto geschätzt. PO-Skala: laut Handbuch S. 7 noch offen. */
    var px = 170, py = 245, SW = 38;                       /* Drehpunkt, halber Zeigerausschlag in Grad */
    var FARBE = "#1a1a1a", ROT = "#c0272d", GRUEN = "#2e9a5a";
    function wk(f) { return -SW + 2 * SW * f; }             /* Skalenanteil 0 bis 1 in Winkel */
    function pol(r, f) { var a = wk(f) * Math.PI / 180; return [px + Math.sin(a) * r, py - Math.cos(a) * r]; }
    function bogen(r, f1, f2, farbe, breite, parent) {
      var p1 = pol(r, f1), p2 = pol(r, f2);
      return el("path", { d: "M" + p1[0] + "," + p1[1] + " A" + r + "," + r + " 0 0 1 " + p2[0] + "," + p2[1], fill: "none", stroke: farbe, "stroke-width": breite }, parent);
    }
    function marke(r1, r2, f, farbe, breite, parent) {
      var p1 = pol(r1, f), p2 = pol(r2, f);
      el("line", { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: farbe, "stroke-width": breite }, parent);
    }
    function beschr(r, f, text, farbe, gr, parent) {
      var p = pol(r, f);
      var t = el("text", { x: p[0], y: p[1] + 4, "text-anchor": "middle", "font-size": gr, "font-weight": 700, fill: farbe, "font-family": "Arial, sans-serif" }, parent);
      t.textContent = text; return t;
    }
    var SF = [[1, 0.10], [3, 0.24], [5, 0.36], [7, 0.48], [9, 0.60]], DBF = [[20, 0.74], [40, 0.88], [60, 1.0]];
    function sAnteil(sw) {                                   /* S-Wert 0 bis 9 in Skalenanteil */
      if (sw <= 1) return Math.max(0, sw) * 0.10;
      for (var i = 0; i < SF.length - 1; i++) if (sw <= SF[i + 1][0]) return SF[i][1] + (sw - SF[i][0]) / (SF[i + 1][0] - SF[i][0]) * (SF[i + 1][1] - SF[i][1]);
      return 0.60;
    }
    var defsEl = el("defs", {}, svg);
    var klip = el("clipPath", { id: "qa-clip-meter" }, defsEl);
    el("rect", { x: 48, y: 28, width: 244, height: 172, rx: 10 }, klip);
    el("rect", { x: 44, y: 24, width: 252, height: 180, rx: 12, fill: "#1a1914", stroke: "#555", "stroke-width": 2 }, svg);
    el("rect", { x: 48, y: 28, width: 244, height: 172, rx: 10, fill: "#efe6c8" }, svg);
    var zif = el("g", { "clip-path": "url(#qa-clip-meter)" }, svg);
    /* S-Skala und dB-Skala (oben) */
    bogen(150, 0.0, 0.60, FARBE, 1.6, zif); bogen(150, 0.60, 1.0, ROT, 4.5, zif);
    for (var i = 0; i <= 10; i++) marke(150, i % 2 ? 155 : 158, i * 0.06, FARBE, 1.4, zif);
    SF.forEach(function (x) { marke(150, 160, x[1], FARBE, 1.8, zif); beschr(171, x[1], x[0], FARBE, 13, zif); });
    DBF.forEach(function (x) { marke(150, 160, x[1], ROT, 1.8, zif); beschr(171, x[1], x[0], ROT, 13, zif); });
    beschr(150, -0.14, "S", FARBE, 18, zif); beschr(150, 1.06, "DB", ROT, 18, zif);
    /* I.C-Skala 0 bis 0,5 A (Mitte) */
    bogen(128, 0, 1, FARBE, 1.6, zif);
    for (var k = 0; k <= 10; k++) marke(128, k % 2 ? 132 : 136, k / 10, FARBE, 1.3, zif);
    [[0, "0"], [0.2, ".1"], [0.4, ".2"], [0.6, ".3"], [0.8, ".4"], [1.0, ".5"]].forEach(function (x) { beschr(117, x[0], x[1], FARBE, 11, zif); });
    /* ALC-Zone grün (unten) */
    bogen(100, 0.4, 1.0, GRUEN, 6, zif);
    beschr(100, 0.4, ".2", GRUEN, 10, zif).setAttribute("dy", "-9");
    var zb = el("text", { x: px, y: 190, "text-anchor": "middle", "font-size": 11, "font-weight": 700, fill: FARBE, "font-family": "Arial, sans-serif" }, svg); zb.textContent = "I.C  A    ALC";
    zb.setAttribute("clip-path", "url(#qa-clip-meter)");
    var zw = el("g", { "clip-path": "url(#qa-clip-meter)" }, svg);
    var zg = el("g", { transform: "translate(" + px + " " + py + ")" }, zw);
    el("line", { x1: 0, y1: 8, x2: 0, y2: -168, stroke: "#1b1b1b", "stroke-width": 2.2, "stroke-linecap": "round" }, zg);
    var ablese = el("text", { x: 170, y: 224, "text-anchor": "middle", "font-size": 16, fill: "#f0ead0", "font-family": "Arial, sans-serif" }, svg);

    /* Drehknöpfe. Zustand 0 bis 10, Winkel je nach Knopf (Foto). Carrier: 0 bis 10 bei -135 bis +135 Grad.
       Plate und Preselect tragen Bandmarken, Loading die Skalenzahlen. */
    function knopf(cx, cy, r, text, key, sp) {
      var gk = el("g", { tabindex: 0, role: "slider", "aria-label": text, "aria-valuemin": 0, "aria-valuemax": 10, "class": "qa-knopf" }, svg);
      var angOf = function (v) { return linA(sp, v); };
      var valOf = function (a) { return linV(sp, a); };
      var amin = angOf(0), amax = angOf(10);
      var FKL = "#d8d2b4";
      function pt(rr, a) { var w = a * Math.PI / 180; return [cx + Math.sin(w) * rr, cy - Math.cos(w) * rr]; }
      function t(rr, a, txt, gr, farbe) { var q = pt(rr, a); var e = el("text", { x: q[0], y: q[1] + 4, "text-anchor": "middle", "font-size": gr, "font-weight": 700, fill: farbe || FKL, "font-family": "Arial, sans-serif" }, gk); e.textContent = txt; }
      function strich(r1, r2, a, br) { var p1 = pt(r1, a), p2 = pt(r2, a); el("line", { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: FKL, "stroke-width": br || 2 }, gk); }
      function arc(rr, a1, a2, br) { var p1 = pt(rr, a1), p2 = pt(rr, a2); el("path", { d: "M" + p1[0] + "," + p1[1] + " A" + rr + "," + rr + " 0 " + ((a2 - a1) > 180 ? 1 : 0) + " 1 " + p2[0] + "," + p2[1], fill: "none", stroke: FKL, "stroke-width": br }, gk); }
      if (sp.marks) {
        /* Bandbögen und Zahlen 0 bis 10 nach Foto, Bandbeschriftung aussen */
        (sp.bogen || []).forEach(function (bg) { arc(r + 7, bg[0], bg[1], bg[2] || 3); });
        (sp.bloecke || []).forEach(function (a3) { arc(r + 7, a3 - 2, a3 + 2, 5); });
        for (var z = 0; z <= 10; z++) { var az = angOf(z); t(r + 17, az, z, 8); }
        sp.marks.forEach(function (m) { t(r + 30, m.a, m.t, 11); });
      } else {
        for (var j = 0; j <= 10; j++) { var a2 = angOf(j); strich(r + 6, r + (j % 2 ? 10 : 14), a2, j % 2 ? 1.5 : 2); if (j % 2 === 0) t(r + 25, a2, j, 11); }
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
        var luecke = 360 - (amax - amin);
        if (a > amax + luecke / 2) a -= 360;
        if (a < amin - luecke / 2) a += 360;
        a = Math.max(amin, Math.min(amax, a));
        setze(valOf(a));
      }
      gk.addEventListener("pointerdown", function (e) { drag = true; gk.setPointerCapture(e.pointerId); gk.focus(); ausEreignis(e); e.preventDefault(); });
      gk.addEventListener("pointermove", function (e) { if (drag) ausEreignis(e); });
      gk.addEventListener("pointerup", function () { drag = false; });
      gk.addEventListener("pointercancel", function () { drag = false; });
      gk.addEventListener("wheel", function (e) { e.preventDefault(); setze(S[key] + (e.deltaY < 0 ? 0.1 : -0.1) * (e.shiftKey ? 5 : 1)); }, { passive: false });
      gk.addEventListener("keydown", function (e) {
        var st = e.shiftKey ? 1 : 0.1;
        if (e.key === "ArrowRight" || e.key === "ArrowUp") { e.preventDefault(); setze(S[key] + st); }
        if (e.key === "ArrowLeft" || e.key === "ArrowDown") { e.preventDefault(); setze(S[key] - st); }
      });
      return function () { ind.setAttribute("transform", "rotate(" + angOf(S[key]) + " " + cx + " " + cy + ")"); gk.setAttribute("aria-valuenow", zahl(S[key], 1)); };
    }
    var PMARKEN = [{ t: "160", a: -158 }, { t: "80", a: -78 }, { t: "40", a: 5 }, { t: "20", a: 54 }, { t: "15", a: 93 }, { t: "10", a: 118 }];
    var PBOGEN = [[-192, -125], [-125, -30], [-28, 37], [39, 70], [87, 99], [101, 135]];
    var DMARKEN = [{ t: "80", a: -43 }, { t: "40", a: -1 }, { t: "160", a: 22 }, { t: "20", a: 47 }, { t: "15", a: 61 }, { t: "10", a: 76 }];
    var DBOGEN = [[-66, -20], [-15, 13], [17, 36]];
    var uPre = knopf(365, 90, 30, "PRESELECT", "pre", { amin: PRE.amin, amax: PRE.amax, marks: PMARKEN, bogen: PBOGEN });
    var uPlate = knopf(505, 90, 30, "PLATE", "plate", { amin: PLATE.amin, amax: PLATE.amax, marks: DMARKEN, bogen: DBOGEN, bloecke: [47, 61, 74] });
    var uLoad = knopf(620, 195, 30, "LOADING", "load", LOAD);
    var uCar = knopf(455, 240, 30, "CARRIER", "carrier", CAR);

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

    function moxSchalten(an) { S.mox = an; if (an) { S.moxT = 0; S.ueberT = 0; } if (!an) { S.moxT = 0; S.ueberT = 0; } zeichne(); }

    var tonAn = false, tonAus = false, tonKnopf = root.querySelector("#qa-ton");
    function tonSetzen(an) {
      tonAn = an;
      tonKnopf.textContent = an ? "🔊 Ton ausschalten" : "🔇 Ton einschalten";
      tonKnopf.setAttribute("aria-pressed", an ? "true" : "false");
      if (!window.GeraeteTon) return;
      if (an) window.GeraeteTon.ein(true); else window.GeraeteTon.aus();
    }
    tonKnopf.addEventListener("click", function () { tonAus = tonAn; tonSetzen(!tonAn); });
    /* Browser erlauben Ton erst nach einer Berührung: darum startet er beim ersten Anfassen der Bedienfläche */
    ["pointerdown", "pointerup", "keydown"].forEach(function (ev) {
      root.querySelector("#qa-panel").addEventListener(ev, function () { if (!tonAn && !tonAus) tonSetzen(true); else if (tonAn && window.GeraeteTon) window.GeraeteTon.entsperren(); });
    });
    var meld = root.querySelector("#qa-meld"), liste = root.querySelector("#qa-liste");

    function schritte() {
      var o = opt(), m = modell(), b = BAENDER[S.band];
      /* Merken, wann ein Schritt erreicht wurde */
      if (!S.mox && Math.abs(S.pre - o.P) <= 0.41) S.ok.rx = true;
      if (S.mox && m.ic > RUHE + 2 && m.ic <= 100 && Math.abs(S.plate - o.D) <= 0.8 && Math.abs(S.pre - o.P) <= 0.48) S.ok.vor = true;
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
      if (S.fehler.length) meld.innerHTML = S.fehler.join(" ") + " Du kannst MOX wieder einschalten. Für eine saubere Wertung starte mit «Neu starten» von vorn.";
      else if (fertig) meld.textContent = "Geschafft: Der Sender ist abgestimmt, Carrier steht auf 0.";
      else meld.textContent = "";
    }

    function zeichne() {
      var m = modell();
      uPre(); uPlate(); uLoad(); uCar();
      var wert, txt, f;
      if (!S.mox) { wert = m.s; f = sAnteil(m.s); txt = "Empfang: S " + zahl(m.s, 1); }
      else if (S.meter === "IC") { wert = m.ic; f = m.ic / 500; txt = "IC " + zahl(m.ic) + " mA"; }
      else if (S.meter === "PO") { wert = m.po; f = m.po / 100; txt = "PO " + zahl(m.po) + " % (Skala offen)"; }
      else { wert = 0; f = 0; txt = "ALC 0 (nur bei Sprache)"; }
      f = Math.max(0, Math.min(1.04, f));
      S.zielFraktion = f;
      ablese.textContent = txt;
      ["IC", "PO", "ALC"].forEach(function (k) { tasten["m" + k].setAttribute("fill", S.meter === k ? "#6f6a40" : "#3a3933"); });
      tasten.mox.setAttribute("fill", S.mox ? "#9a2f25" : "#3a3933");
      schritte();
    }

    /* Zeit: MOX-Dauer und Überlast */
    setInterval(function () {
      if (!document.body.contains(root)) { if (window.GeraeteTon) window.GeraeteTon.aus(); return; }
      var dt = 0.1, m = modell();
      if (window.GeraeteTon && tonAn) {
        window.GeraeteTon.rx(10 * (0.015 + 0.035 * Math.min(m.s, 9) / 9));
        window.GeraeteTon.tx(S.mox, S.mox ? Math.max(0, (m.ic - RUHE) / 270) : 0);
      }
      if (S.mox) {
        S.moxT += dt;
        if (m.ic > IC_MAX) S.ueberT += dt; else S.ueberT = Math.max(0, S.ueberT - dt);
        if (S.moxT > MOX_MAX) { S.fehler.push("Zu lange gesendet: MOX höchstens 10 Sekunden am Stück, sonst werden die Endröhren zu heiss."); S.mox = false; S.moxT = 0; zeichne(); }
        else if (S.ueberT > UEBERLAST_S) { S.fehler.push("Überstrom: IC lag über 330 mA. Plate war nicht im Dip oder Carrier zu hoch. Die Endröhren sind gefährdet."); S.mox = false; S.ueberT = 0; zeichne(); }
      }
      var f = S.zielFraktion || 0; S.zeiger += (f - S.zeiger) * 0.35;
      zg.setAttribute("transform", "translate(" + px + " " + py + ") rotate(" + wk(S.zeiger) + ")");
    }, 100);

    window.__qa = { S: S, zeichne: zeichne, opt: opt };
    zeichne();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  if (typeof document$ !== "undefined" && document$.subscribe) document$.subscribe(start);
})();
