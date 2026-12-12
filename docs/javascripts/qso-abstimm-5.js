/* SPDX-FileCopyrightText: FerienBSD aka Marcel Sauder
   SPDX-License-Identifier: GPL-3.0-only */
/* Abstimmübung für einen Röhrensender (Vorbild: FT-101E, Handbuch S. 10, in eigenen Worten), Bedienfläche auf dem Foto der Frontplatte.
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

    var S = { band: 2, pre: 5, plate: 5, load: 5, carrier: 0, mox: false, meter: "IC", moxT: 0, ueberT: 0, fehler: [], ok: {}, offP: 0, offD: 0, offL: 0, zeiger: -49.5 };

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
      '<button type="button" class="qso-btn" id="qa-neu">Neu starten</button>' +
      '<label><input type="checkbox" id="qa-marken" checked> Marken am Instrument</label></div>' +
      '<div class="qa-warn"><strong>Reine Simulation.</strong> Am echten Gerät wird nur an einer Dummy-Last oder an einer angepassten Antenne abgestimmt. Für HB3 gelten in der Schweiz 100 W, auch wenn das Gerät mehr kann.</div>' +
      '<p class="qa-bedien"><small>Bedienung: Knöpfe mit Maus oder Finger im Kreis ziehen, mit dem Mausrad oder den Pfeiltasten feinstellen (Umschalt: grobe Schritte). MOX und METER stellst du per Klick auf den Schalter. Der Ton startet, sobald du einen Knopf anfasst. Ausschalten mit dem Ton-Knopf.<br>Im Empfang zeigt das Instrument immer den S-Wert. Die METER-Stellungen I.C, P.O und ALC wirken nur mit MOX ein. P.O zeigt relative Leistung: bei voller Leistung an angepasster Last etwa die halbe bis zwei Drittel der Skala (Handbuch S. 10). ALC bleibt auf 0, weil er nur bei Sprache ausschlägt.<br>Marken am Instrument (abschaltbar): grün 60 mA Ruhestrom, gelb 100 mA Grenze in der Vorabstimmung (Handbuch S. 10).</small></p>' +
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

    /* Frontplatte als Foto (2000 x 916 Punkte). Zeiger, Hebel und Instrumentnadel sind darübergezeichnet, die eingebrannten
       Zeiger im Foto wurden entfernt (docs/assets/images/ft101e-abstimm.jpg, Retusche aus ft101e-front.jpg).
       Mittelpunkte und Winkel der Skalen aus dem Foto gemessen, Genauigkeit etwa 3 Grad. */
    var W = 2000, H = 916;
    var sc = document.querySelector('script[src*="qso-abstimm-"]');
    var bildUrl = sc ? sc.src.replace(/javascripts\/qso-abstimm-[^\/]*$/, "assets/images/ft101e-abstimm.jpg") : "ft101e-abstimm.jpg";
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, "class": "qa-svg", role: "group", "aria-label": "Frontplatte des FT-101E, bedienbar" });
    var panelEl = root.querySelector("#qa-panel");
    panelEl.appendChild(svg);
    var ablese = document.createElement("div"); ablese.className = "qa-ablese"; ablese.setAttribute("role", "status"); panelEl.appendChild(ablese);
    el("image", { href: bildUrl, x: 0, y: 0, width: W, height: H, preserveAspectRatio: "none" }, svg);

    var SF = [[1, 0.10], [3, 0.24], [5, 0.36], [7, 0.48], [9, 0.60]];
    function sAnteil(sw) {                                   /* S-Wert 0 bis 9 in Skalenanteil */
      if (sw <= 1) return Math.max(0, sw) * 0.10;
      for (var i = 0; i < SF.length - 1; i++) if (sw <= SF[i + 1][0]) return SF[i][1] + (sw - SF[i][0]) / (SF[i + 1][0] - SF[i][0]) * (SF[i + 1][1] - SF[i][1]);
      return 0.60;
    }

    /* Instrument links: Nadel aus dem Drehpunkt unter dem Fenster. Winkel je Skalenanteil (0 = Anfang, 1 = 60 dB bzw. 0,5 A) aus dem Foto */
    var PX = 404, PY = 338;
    var NADEL = [[0, -48.5], [0.10, -43], [0.24, -33.7], [0.36, -22.5], [0.48, -11.9], [0.60, -2.9], [0.74, 11.6], [0.88, 26.6], [1.0, 41.9]];
    function gradF(f) {
      f = Math.max(0, Math.min(1.04, f));
      for (var i = 0; i < NADEL.length - 1; i++) {
        if (f <= NADEL[i + 1][0] || i === NADEL.length - 2) { var a = NADEL[i], b = NADEL[i + 1]; return a[1] + (b[1] - a[1]) * (f - a[0]) / (b[0] - a[0]); }
      }
    }
    var defsEl = el("defs", {}, svg);
    el("rect", { x: 264, y: 149, width: 244, height: 148 }, el("clipPath", { id: "qa-clip-meter" }, defsEl));
    /* Hilfsmarken auf der IC-Skala: 60 mA Ruhestrom, 100 mA Grenze der Vorabstimmung (Handbuch S. 10) */
    var gm = el("g", { "clip-path": "url(#qa-clip-meter)", "pointer-events": "none" }, svg);
    [[60, "#3fbf6a"], [100, "#f0c030"]].forEach(function (m) {
      var r = m[0] * 0.19 - 49.5;
      var tf = "rotate(" + r + " " + PX + " " + PY + ")";
      el("line", { x1: PX, y1: PY - 104, x2: PX, y2: PY - 124, stroke: "#000", "stroke-opacity": 0.55, "stroke-width": 7, transform: tf }, gm);
      el("line", { x1: PX, y1: PY - 105, x2: PX, y2: PY - 123, stroke: m[1], "stroke-width": 4, transform: tf }, gm);
    });
    root.querySelector("#qa-marken").addEventListener("change", function (e) { gm.style.display = e.target.checked ? "" : "none"; });

    var gz = el("g", { "clip-path": "url(#qa-clip-meter)", "pointer-events": "none" }, svg);
    var zg = el("g", {}, gz);
    el("line", { x1: PX + 2, y1: PY + 16, x2: PX + 2, y2: PY - 162, stroke: "#000", "stroke-opacity": 0.22, "stroke-width": 3.5 }, zg);
    el("line", { x1: PX, y1: PY + 15, x2: PX, y2: PY - 164, stroke: "#1b1b1b", "stroke-width": 3, "stroke-linecap": "round" }, zg);

    /* Drehknöpfe: unsichtbare Fläche über Knopf und Skala, gezeichnete Zeigermarke auf dem Knopfrand.
       Drehen mit Maus oder Finger (Winkel um die Skalenmitte), Mausrad, Pfeiltasten (Umschalt: grob). */
    function knopf(cx, cy, hr, r1, r2, text, key, sp) {
      var angOf = function (v) { return linA(sp, v); };
      var valOf = function (a) { return linV(sp, a); };
      var amin = angOf(0), amax = angOf(10);
      var mark = el("g", { "pointer-events": "none" }, svg);
      el("line", { x1: 0, y1: -r1, x2: 0, y2: -r2, stroke: "#15140f", "stroke-opacity": 0.6, "stroke-width": 13 }, mark);
      el("line", { x1: 0, y1: -r1, x2: 0, y2: -r2, stroke: "#d9d0ae", "stroke-width": 9 }, mark);
      var hit = el("circle", { cx: cx, cy: cy, r: hr, "class": "qa-knopf", tabindex: 0, role: "slider", "aria-label": text, "aria-valuemin": 0, "aria-valuemax": 10 }, svg);
      var drag = false, lastA = 0, cur = 0;
      function setze(v) { S[key] = Math.max(0, Math.min(10, Math.round(v * 10) / 10)); zeichne(); }
      function winkelVon(e) {
        var rc = svg.getBoundingClientRect(), sx = W / rc.width, sy = H / rc.height;
        return Math.atan2((e.clientX - rc.left) * sx - cx, -((e.clientY - rc.top) * sy - cy)) * 180 / Math.PI;
      }
      /* relatives Drehen: der Knopf folgt der Drehbewegung um die Skalenmitte, ein Klick springt nicht */
      hit.addEventListener("pointerdown", function (e) { drag = true; hit.setPointerCapture(e.pointerId); hit.focus(); lastA = winkelVon(e); cur = angOf(S[key]); e.preventDefault(); });
      hit.addEventListener("pointermove", function (e) {
        if (!drag) return;
        var a = winkelVon(e), d = a - lastA;
        if (d > 180) d -= 360; if (d < -180) d += 360;
        lastA = a; cur = Math.max(amin, Math.min(amax, cur + d)); setze(valOf(cur));
      });
      hit.addEventListener("pointerup", function () { drag = false; });
      hit.addEventListener("pointercancel", function () { drag = false; });
      hit.addEventListener("wheel", function (e) { e.preventDefault(); setze(S[key] + (e.deltaY < 0 ? 0.1 : -0.1) * (e.shiftKey ? 5 : 1)); }, { passive: false });
      hit.addEventListener("keydown", function (e) {
        var st = e.shiftKey ? 1 : 0.1;
        if (e.key === "ArrowRight" || e.key === "ArrowUp") { e.preventDefault(); setze(S[key] + st); }
        if (e.key === "ArrowLeft" || e.key === "ArrowDown") { e.preventDefault(); setze(S[key] - st); }
      });
      return function () { mark.setAttribute("transform", "translate(" + cx + " " + cy + ") rotate(" + angOf(S[key]) + ")"); hit.setAttribute("aria-valuenow", zahl(S[key], 1)); };
    }
    var uPre = knopf(1479, 490, 112, 72, 96, "PRESELECT", "pre", PRE);
    var uPlate = knopf(1511, 232, 112, 66, 90, "PLATE", "plate", PLATE);
    var uLoad = knopf(1808, 240, 112, 50, 72, "LOADING", "load", LOAD);
    var uCar = knopf(1808, 486, 112, 44, 66, "CARRIER", "carrier", CAR);

    /* Schalter: METER (P.O, I.C, ALC) und MOX (MOX, PTT). Hebel gezeichnet, Foto zeigt nur den leeren Schlitz */
    function hebelFlaeche(x, y, b, h, text, fn) {
      var r = el("rect", { x: x, y: y, width: b, height: h, "class": "qa-hot", tabindex: 0, role: "button", "aria-label": text }, svg);
      r.addEventListener("click", fn);
      r.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
      return r;
    }
    var hMeter = el("g", { "pointer-events": "none" }, svg);
    el("rect", { x: 580, y: -9, width: 48, height: 18, rx: 8, fill: "#2a2927", stroke: "#5a5851", "stroke-width": 1.5 }, hMeter);
    el("rect", { x: 586, y: -6, width: 34, height: 4, rx: 2, fill: "#8a877c", "fill-opacity": 0.55 }, hMeter);
    var hMox = el("g", { "pointer-events": "none" }, svg);
    el("rect", { x: 366, y: -13, width: 58, height: 26, rx: 13, fill: "#161615", stroke: "#4c4b46", "stroke-width": 1.5 }, hMox);
    el("rect", { x: 374, y: -9, width: 40, height: 5, rx: 2.5, fill: "#8a877c", "fill-opacity": 0.5 }, hMox);
    var METERY = { PO: 190, IC: 220, ALC: 250 };
    hebelFlaeche(556, 150, 96, 48, "METER P.O", function () { S.meter = "PO"; zeichne(); });
    hebelFlaeche(556, 198, 96, 46, "METER I.C", function () { S.meter = "IC"; zeichne(); });
    hebelFlaeche(556, 244, 96, 60, "METER ALC", function () { S.meter = "ALC"; zeichne(); });
    hebelFlaeche(340, 465, 100, 100, "MOX, Sender ein und aus", function () { moxSchalten(!S.mox); });
    function hebelAktualisieren() {
      hMeter.setAttribute("transform", "translate(0 " + METERY[S.meter === "PO" ? "PO" : (S.meter === "ALC" ? "ALC" : "IC")] + ")");
      hMox.setAttribute("transform", "translate(0 " + (S.mox ? 491 : 517) + ")");
    }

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
      var txt, grad;
      /* S-Skala ist nicht linear, die IC-Skala ist am Foto linear im Winkel gemessen: 0 bei -49,5 Grad, 0,5 A bei +45,5 Grad */
      if (!S.mox) { grad = gradF(sAnteil(m.s)); txt = "Empfang: S " + zahl(m.s, 1); }
      else if (S.meter === "IC") { grad = -49.5 + 0.19 * m.ic; txt = "IC " + zahl(m.ic) + " mA"; }
      else if (S.meter === "PO") { var anteil = 0.58 * m.po / 100; grad = -49.5 + 95 * anteil; txt = "PO relativ: " + zahl(anteil * 100) + " % der Skala"; }   /* voll abgestimmt etwa 58 %, Mitte von "halb bis zwei Drittel" */
      else { grad = -49.5; txt = "ALC 0 (nur bei Sprache)"; }
      S.zielGrad = Math.max(-52, Math.min(48, grad));
      ablese.textContent = txt;
      hebelAktualisieren();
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
      var zg0 = (S.zielGrad === undefined ? -49.5 : S.zielGrad); S.zeiger += (zg0 - S.zeiger) * 0.35;
      zg.setAttribute("transform", "rotate(" + S.zeiger.toFixed(2) + " " + PX + " " + PY + ")");
    }, 100);

    window.__qa = { S: S, zeichne: zeichne, opt: opt };
    zeichne();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  if (typeof document$ !== "undefined" && document$.subscribe) document$.subscribe(start);
})();
