/* SPDX-FileCopyrightText: Marcel Sauder aka FerienBSD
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
  var PRE = { amin: -180, amax: 132 }, PLATE = { amin: -76, amax: 80 }, LOAD = { amin: -90, amax: 90 }, CAR = { amin: -144, amax: 144 };
  function linA(k, v) { return k.amin + v * (k.amax - k.amin) / 10; }
  function linV(k, a) { return (a - k.amin) * 10 / (k.amax - k.amin); }
  /* Optimalstellung je Band: Winkel von Preselect (Pa) und Plate (Da) in der Mitte des Bandbogens, Loading (Richtwert Handbuch S. 10) als Skalenzahl.
     10A bis 10D liegen innerhalb der Marke 10 (Annahme, vereinfacht). */
  var BAENDER = [
    { n: "160 m", Pa: -146, Da: -60, L: 5 },
    { n: "80 m", Pa: -35, Da: -32, L: 5 },
    { n: "40 m", Pa: 24, Da: 0, L: 5.5 },
    { n: "20 m", Pa: 58, Da: 52, L: 3.5 },
    { n: "15 m", Pa: 90, Da: 65, L: 3 },
    { n: "10 m (10A)", Pa: 108, Da: 70, L: 4 },
    { n: "10 m (10B)", Pa: 115, Da: 73, L: 4 },
    { n: "10 m (10C)", Pa: 122, Da: 75, L: 4 },
    { n: "10 m (10D)", Pa: 129, Da: 77, L: 4 }
  ];
  BAENDER.forEach(function (b) { b.P = linV(PRE, b.Pa); b.D = linV(PLATE, b.Da); });
  var RUHE = 60, IC_MAX = 330, MOX_MAX = 10, UEBERLAST_S = 1.5, WARM = 5;   /* WARM: Aufwärmzeit der Endröhren, im Handbuch 60 s, hier verkürzt auf 5 s */
  var MODES = ["LSB", "USB", "TUNE", "CW", "AM"], MODEW = { LSB: -62, USB: -31, TUNE: 0, CW: 28, AM: 62 };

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

    var S = { band: 2, pre: 5, plate: 5, load: 5, carrier: 0, mox: false, meter: "IC", power: false, heater: false, warm: 0, mode: "USB", moxT: 0, ueberT: 0, fehler: [], ok: {}, offP: 0, offD: 0, offL: 0, zeiger: -46.5, af: 5 };

    /* Neuer Durchgang: Optima streuen, Knöpfe starten zufällig mit deutlichem Abstand zum Optimum */
    function neu() {
      S.offP = (Math.random() - 0.5) * 0.8; S.offD = (Math.random() - 0.5) * 1.4; S.offL = (Math.random() - 0.5) * 2;
      S.mox = false; S.moxT = 0; S.ueberT = 0; S.fehler = []; S.ok = {}; S.carrier = 0; S.meter = "IC";
      S.power = false; S.heater = false; S.warm = 0; S.mode = ["LSB", "USB", "CW", "AM"][Math.floor(Math.random() * 4)];
      var o = opt();
      [["pre", o.P], ["plate", o.D], ["load", o.L]].forEach(function (k) {
        var v, n = 0;
        do { v = Math.round(Math.random() * 100) / 10; n++; } while (Math.abs(v - k[1]) < 2.5 && n < 50);
        S[k[0]] = v;
      });
    }
    function bereit() { return S.power && S.heater && S.warm >= WARM; }
    function opt() { var b = BAENDER[S.band]; return { P: Math.max(0, Math.min(10, b.P + S.offP)), D: Math.max(0, Math.min(10, b.D + S.offD)), L: Math.max(0, Math.min(10, b.L + S.offL)) }; }

    neu();

    /* Modell: Ansteuerung durch Preselect, Plate-Dip, Loading-Maximum */
    function modell() {
      var o = opt(), tx = S.mox && bereit();
      var c = (S.mode === "TUNE" || S.mode === "CW" || S.mode === "AM") ? S.carrier / 10 : 0;   /* in LSB und USB gibt es ohne Sprache keinen Träger (Handbuch S. 7) */
      var drive = g(S.pre - o.P, 1.06), dip = g(S.plate - o.D, 1.43), lf = g(S.load - o.L, 1.6);
      var po = tx ? 100 * c * drive * (0.15 + 0.85 * dip) * (0.3 + 0.7 * lf) : 0;
      var ic = tx ? RUHE + c * drive * 320 * (1 - 0.6 * dip * (0.5 + 0.5 * lf)) : 0;
      var s = S.power ? 1 + 6 * drive : 0;
      return { drive: drive, po: po, ic: ic, s: s };
    }

    root.innerHTML =
      '<div class="qa">' +
      '<div class="qa-kopf"><label>Band <select id="qa-band"></select></label>' +
      '<button type="button" class="qso-btn" id="qa-ton" aria-pressed="false">🔇 Ton einschalten</button>' +
      '<button type="button" class="qso-btn" id="qa-neu">Neu starten</button>' +
      '<label><input type="checkbox" id="qa-marken" checked> Marken am Instrument</label></div>' +
      '<div class="qa-spalten"><div class="qa-panel" id="qa-panel"></div><div class="qa-hilfe"><h4>Anleitung</h4><ol id="qa-liste"></ol><div id="qa-meld" class="qa-meld" role="status" aria-live="polite"></div></div></div>' +
      '<details class="qa-info"><summary>So bedienst du das Gerät</summary><ul>' +
      '<li><strong>Drehknöpfe</strong> (PRESELECT, PLATE, LOADING, CARRIER, AF GAIN): mit Maus oder Finger im Kreis ziehen. Fein: Mausrad oder Pfeiltasten, mit Umschalt grob.</li>' +
      '<li><strong>Schalter</strong> (POWER, HEATER, MOX, METER): auf den Schalter klicken. <strong>MODE</strong> und <strong>BAND</strong>: ziehen oder Pfeiltasten.</li>' +
      '<li><strong>Ton</strong> startet, sobald du einen Knopf anfasst. AF GAIN regelt die Lautstärke im Empfang. Ausschalten mit dem Ton-Knopf oben.</li>' +
      '<li><strong>Bandwechsel</strong> lässt das Gerät eingeschaltet, nur die Abstimmung beginnt neu.</li></ul></details>' +
      '<details class="qa-info"><summary>Das Instrument lesen</summary><ul>' +
      '<li>Im Empfang zeigt es immer den S-Wert.</li>' +
      '<li>Die METER-Stellungen I.C, P.O und ALC wirken nur mit MOX ein.</li>' +
      '<li>P.O zeigt relative Leistung: bei voller Leistung an angepasster Last etwa die halbe bis zwei Drittel der Skala (Handbuch S. 10).</li>' +
      '<li>ALC bleibt auf 0, weil er nur bei Sprache ausschlägt.</li>' +
      '<li>Marken (abschaltbar): grün 60 mA Ruhestrom, gelb 100 mA Grenze in der Vorabstimmung (Handbuch S. 10).</li></ul></details>' +
      '<p class="qa-warn"><strong>Reine Simulation.</strong> Am echten Gerät wird nur an einer Dummy-Last oder angepassten Antenne abgestimmt. Für HB3 gelten in der Schweiz 100 W.</p>' +
      '</div>';

    var sel = root.querySelector("#qa-band");
    BAENDER.forEach(function (b, i) { var o = document.createElement("option"); o.value = i; o.textContent = b.n; sel.appendChild(o); });
    sel.value = S.band;
    /* Bandwechsel: Gerät bleibt eingeschaltet, nur die Abstimmung beginnt neu */
    function bandWechsel(i) {
      var k = { power: S.power, heater: S.heater, warm: S.warm, mode: S.mode, af: S.af };
      S.band = i; neu();
      S.power = k.power; S.heater = k.heater; S.warm = k.warm; S.mode = k.mode; S.af = k.af;
      sel.value = i; zeichne();
    }
    sel.addEventListener("change", function () { bandWechsel(+sel.value); });
    root.querySelector("#qa-neu").addEventListener("click", function () {
      var b; do { b = Math.floor(Math.random() * BAENDER.length); } while (b === S.band);
      S.band = b; sel.value = b; neu(); zeichne();
    });

    /* Frontplatte als Grafik (2000 x 870 Punkte). Zeiger, Hebel und Instrumentnadel sind darübergezeichnet, die eingebrannten
       Zeiger im Foto wurden entfernt (docs/assets/images/ft101e-render.jpg, Retusche aus planung/ft101e-render-original.jpg).
       Mittelpunkte und Winkel der Skalen aus dem Foto gemessen, Genauigkeit etwa 3 Grad. */
    var W = 2000, H = 870;
    var sc = document.querySelector('script[src*="qso-abstimm-"]');
    var bildUrl = sc ? sc.src.replace(/javascripts\/qso-abstimm-[^\/]*$/, "assets/images/ft101e-render.jpg") : "ft101e-render.jpg";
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
    var PX = 345, PY = 297;
    var NADEL = [[0, -46.5], [0.10, -41], [0.24, -33.7], [0.36, -22.5], [0.48, -11.9], [0.60, -2.9], [0.74, 11.6], [0.88, 26.6], [1.0, 41.9]];
    function gradF(f) {
      f = Math.max(0, Math.min(1.04, f));
      for (var i = 0; i < NADEL.length - 1; i++) {
        if (f <= NADEL[i + 1][0] || i === NADEL.length - 2) { var a = NADEL[i], b = NADEL[i + 1]; return a[1] + (b[1] - a[1]) * (f - a[0]) / (b[0] - a[0]); }
      }
    }
    var defsEl = el("defs", {}, svg);
    el("rect", { x: 205, y: 100, width: 280, height: 153 }, el("clipPath", { id: "qa-clip-meter" }, defsEl));
    /* Hilfsmarken auf der IC-Skala: 60 mA Ruhestrom, 100 mA Grenze der Vorabstimmung (Handbuch S. 10) */
    var gm = el("g", { "clip-path": "url(#qa-clip-meter)", "pointer-events": "none" }, svg);
    [[60, "#3fbf6a"], [100, "#f0c030"]].forEach(function (m) {
      var r = m[0] * 0.184 - 46.5;
      var tf = "rotate(" + r + " " + PX + " " + PY + ")";
      el("line", { x1: PX, y1: PY - 114, x2: PX, y2: PY - 146, stroke: "#000", "stroke-opacity": 0.55, "stroke-width": 7, transform: tf }, gm);
      el("line", { x1: PX, y1: PY - 115, x2: PX, y2: PY - 145, stroke: m[1], "stroke-width": 4, transform: tf }, gm);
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
      el("line", { x1: 0, y1: -r1, x2: 0, y2: -r2, stroke: "#000", "stroke-opacity": 0.55, "stroke-width": 11 }, mark);
      el("line", { x1: 0, y1: -r1, x2: 0, y2: -r2, stroke: "#f3f3f0", "stroke-width": 7, "stroke-linecap": "round" }, mark);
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
    var uPre = knopf(1463, 427, 80, 45, 72, "PRESELECT", "pre", PRE);
    var uPlate = knopf(1463, 197, 80, 48, 73, "PLATE", "plate", PLATE);
    var uLoad = knopf(1780, 193, 80, 48, 73, "LOADING", "load", LOAD);
    var uCar = knopf(1783, 427, 80, 62, 100, "CARRIER", "carrier", CAR);
    var uAf = knopf(670, 683, 72, 52, 92, "AF GAIN", "af", { amin: -144, amax: 144 });

    /* BAND: Klickkreise auf den Beschriftungen (80, 40, 20, 15, 10A bis 10D), Zeiger zeigt auf die gewählte Beschriftung.
       Zusätzlich Mausrad, Pfeiltasten und Drehen am Knopf (je 18 Grad eine Raste). Lage der Beschriftungen am Foto gemessen. */
    var BCX = 1463, BCY = 695, BANDP = [[1595, 773], [1338, 773], [1338, 725], [1338, 677], [1338, 635], [1320, 598], [1462, 580], [1595, 598], [1597, 635]];
    var BANDW = [143, -141, -106.5, -78.7, -55.8, -30, 0, 25.7, 53.5];   /* Winkel der Rasten, aus den Anschlusslinien der Beschriftung gemessen */
    var bMark = el("g", { "pointer-events": "none" }, svg);
    el("line", { x1: 0, y1: -45, x2: 0, y2: -73, stroke: "#000", "stroke-opacity": 0.55, "stroke-width": 11 }, bMark);
    el("line", { x1: 0, y1: -45, x2: 0, y2: -73, stroke: "#f3f3f0", "stroke-width": 7, "stroke-linecap": "round" }, bMark);
    var bHit = el("circle", { cx: BCX, cy: BCY, r: 72, "class": "qa-knopf", tabindex: 0, role: "slider", "aria-label": "BAND", "aria-valuemin": 0, "aria-valuemax": BAENDER.length - 1 }, svg);
    var bRing = el("circle", { r: 24, fill: "none", stroke: "#E9D07A", "stroke-width": 4, "pointer-events": "none" }, svg);
    var bDrag = false, bLast = 0, bAcc = 0;
    function bandStufe(d) { var i = S.band + d; if (i >= 0 && i < BAENDER.length && i !== S.band) bandWechsel(i); }
    BANDP.forEach(function (q, i) {
      var c = el("circle", { cx: q[0], cy: q[1], r: 21, "class": "qa-hot", tabindex: 0, role: "button", "aria-label": "Band " + BAENDER[i].n }, svg);
      c.addEventListener("click", function () { bandWechsel(i); });
      c.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); bandWechsel(i); } });
    });
    function bWinkel(e) { var rc = svg.getBoundingClientRect(); return Math.atan2((e.clientX - rc.left) * W / rc.width - BCX, -((e.clientY - rc.top) * H / rc.height - BCY)) * 180 / Math.PI; }
    bHit.addEventListener("pointerdown", function (e) { bDrag = true; bAcc = 0; bLast = bWinkel(e); bHit.setPointerCapture(e.pointerId); bHit.focus(); e.preventDefault(); });
    bHit.addEventListener("pointermove", function (e) {
      if (!bDrag) return;
      var a = bWinkel(e), d = a - bLast; if (d > 180) d -= 360; if (d < -180) d += 360; bLast = a; bAcc += d;
      while (bAcc >= 18) { bAcc -= 18; bandStufe(1); }
      while (bAcc <= -18) { bAcc += 18; bandStufe(-1); }
    });
    bHit.addEventListener("pointerup", function () { bDrag = false; });
    bHit.addEventListener("pointercancel", function () { bDrag = false; });
    bHit.addEventListener("wheel", function (e) { e.preventDefault(); bandStufe(e.deltaY < 0 ? 1 : -1); }, { passive: false });
    bHit.addEventListener("keydown", function (e) {
      var d = (e.key === "ArrowRight" || e.key === "ArrowUp") ? 1 : (e.key === "ArrowLeft" || e.key === "ArrowDown") ? -1 : 0;
      if (d) { e.preventDefault(); bandStufe(d); }
    });
    function uBand() {
      bMark.setAttribute("transform", "translate(" + BCX + " " + BCY + ") rotate(" + BANDW[S.band] + ")");
      bRing.setAttribute("cx", BANDP[S.band][0]); bRing.setAttribute("cy", BANDP[S.band][1]);
      bHit.setAttribute("aria-valuenow", S.band); bHit.setAttribute("aria-valuetext", BAENDER[S.band].n);
    }

    /* Schalter: METER (P.O, I.C, ALC) und MOX (MOX, PTT). Hebel gezeichnet, Foto zeigt nur den leeren Schlitz */
    function hebelFlaeche(x, y, b, h, text, fn) {
      var r = el("rect", { x: x, y: y, width: b, height: h, "class": "qa-hot", tabindex: 0, role: "button", "aria-label": text }, svg);
      r.addEventListener("click", fn);
      r.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
      return r;
    }
    /* METER (P.O, I.C, ALC): senkrechter Schlitz, Kugelhebel. MOX (MOX, PTT): kurzer Schlitz, Kipphebel. Die Schlitze der Grafik werden überdeckt. */
    el("rect", { x: 550, y: 126, width: 48, height: 98, rx: 22, fill: "#0b0b0a", "pointer-events": "none" }, svg);
    el("rect", { x: 357, y: 400, width: 38, height: 86, rx: 18, fill: "#0b0b0a", "pointer-events": "none" }, svg);
    var hMeter = el("g", { "pointer-events": "none" }, svg);
    el("circle", { cx: 574, cy: 0, r: 17, fill: "#1d1d1b", stroke: "#4a4944", "stroke-width": 2 }, hMeter);
    el("ellipse", { cx: 570, cy: -5, rx: 7, ry: 5, fill: "#8d8b82", "fill-opacity": 0.55 }, hMeter);
    var hMox = el("g", { "pointer-events": "none" }, svg);
    el("rect", { x: 360, y: -12, width: 32, height: 24, rx: 8, fill: "#1d1d1b", stroke: "#4a4944", "stroke-width": 2 }, hMox);
    el("rect", { x: 364, y: -3, width: 24, height: 5, rx: 2, fill: "#cfcdc4", "fill-opacity": 0.85 }, hMox);
    var METERY = { PO: 150, IC: 175, ALC: 200 };
    hebelFlaeche(520, 100, 110, 52, "METER P.O", function () { S.meter = "PO"; zeichne(); });
    hebelFlaeche(520, 152, 110, 46, "METER I.C", function () { S.meter = "IC"; zeichne(); });
    hebelFlaeche(520, 198, 110, 52, "METER ALC", function () { S.meter = "ALC"; zeichne(); });
    hebelFlaeche(340, 395, 80, 100, "MOX, Sender ein und aus", function () { moxSchalten(!S.mox); });
    /* POWER und HEATER: Wippschalter, oben = ein (Handbuch S. 7). Körper neu gezeichnet, das Foto zeigt nur die Aussparung */
    function wippe(x0, x1, y0, y1, text, key) {
      var mid = (y0 + y1) / 2;
      el("rect", { x: x0, y: y0, width: x1 - x0, height: y1 - y0, rx: 5, fill: "#080807", "pointer-events": "none" }, svg);
      var oben = el("rect", { x: x0 + 4, y: y0 + 4, width: x1 - x0 - 8, height: mid - y0 - 6, rx: 3, "pointer-events": "none" }, svg);
      var unten = el("rect", { x: x0 + 4, y: mid + 2, width: x1 - x0 - 8, height: y1 - mid - 6, rx: 3, "pointer-events": "none" }, svg);
      var kante = el("line", { x1: x0 + 4, x2: x1 - 4, stroke: "#6b6a60", "stroke-width": 2.5, "pointer-events": "none" }, svg);
      var hit = el("rect", { x: x0 - 8, y: y0 - 4, width: x1 - x0 + 16, height: y1 - y0 + 8, "class": "qa-hot", tabindex: 0, role: "switch", "aria-label": text }, svg);
      function setze(an) { S[key] = an; if (!an && key === "heater") S.warm = 0; zeichne(); }
      hit.addEventListener("click", function (e) { var rc = svg.getBoundingClientRect(); var y = (e.clientY - rc.top) * H / rc.height; setze(y < mid); });
      hit.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setze(!S[key]); } });
      return function () {
        var an = S[key];
        oben.setAttribute("fill", an ? "#3a3935" : "#11110f"); unten.setAttribute("fill", an ? "#11110f" : "#3a3935");
        kante.setAttribute("y1", an ? y0 + 5 : y1 - 5); kante.setAttribute("y2", an ? y0 + 5 : y1 - 5);
        hit.setAttribute("aria-checked", an ? "true" : "false");
      };
    }
    var uPow = wippe(101, 157, 401, 519, "POWER", "power");
    var uHeat = wippe(231, 290, 401, 519, "HEATER", "heater");

    /* MODE: Drehschalter mit 5 Stellungen (LSB, USB, TUNE, CW, AM), Mitte der Skala am Foto gemessen */
    var MCX = 388, MCY = 688;
    var mMark = el("g", { "pointer-events": "none" }, svg);
    el("line", { x1: 0, y1: -45, x2: 0, y2: -70, stroke: "#000", "stroke-opacity": 0.55, "stroke-width": 11 }, mMark);
    el("line", { x1: 0, y1: -45, x2: 0, y2: -70, stroke: "#f3f3f0", "stroke-width": 7, "stroke-linecap": "round" }, mMark);
    var mHit = el("circle", { cx: MCX, cy: MCY, r: 72, "class": "qa-knopf", tabindex: 0, role: "slider", "aria-label": "MODE", "aria-valuemin": 0, "aria-valuemax": 4 }, svg);
    var mDrag = false;
    function modeSetzen(i) { S.mode = MODES[Math.max(0, Math.min(4, i))]; zeichne(); }
    function modeAusEreignis(e) {
      var rc = svg.getBoundingClientRect(), dx = (e.clientX - rc.left) * W / rc.width - MCX, dy = (e.clientY - rc.top) * H / rc.height - MCY;
      var a = Math.atan2(dx, -dy) * 180 / Math.PI, best = 0, bd = 1e9;
      MODES.forEach(function (m, i) { var d = Math.abs(a - MODEW[m]); if (d < bd) { bd = d; best = i; } });
      modeSetzen(best);
    }
    mHit.addEventListener("pointerdown", function (e) { mDrag = true; mHit.setPointerCapture(e.pointerId); mHit.focus(); modeAusEreignis(e); e.preventDefault(); });
    mHit.addEventListener("pointermove", function (e) { if (mDrag) modeAusEreignis(e); });
    mHit.addEventListener("pointerup", function () { mDrag = false; });
    mHit.addEventListener("pointercancel", function () { mDrag = false; });
    mHit.addEventListener("wheel", function (e) { e.preventDefault(); modeSetzen(MODES.indexOf(S.mode) + (e.deltaY < 0 ? 1 : -1)); }, { passive: false });
    mHit.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowUp") { e.preventDefault(); modeSetzen(MODES.indexOf(S.mode) + 1); }
      if (e.key === "ArrowLeft" || e.key === "ArrowDown") { e.preventDefault(); modeSetzen(MODES.indexOf(S.mode) - 1); }
    });
    function uMode() { mMark.setAttribute("transform", "translate(" + MCX + " " + MCY + ") rotate(" + MODEW[S.mode] + ")"); mHit.setAttribute("aria-valuenow", MODES.indexOf(S.mode)); mHit.setAttribute("aria-valuetext", S.mode); }

    function hebelAktualisieren() {
      uPow(); uHeat(); uMode(); uBand();
      hMeter.setAttribute("transform", "translate(0 " + METERY[S.meter === "PO" ? "PO" : (S.meter === "ALC" ? "ALC" : "IC")] + ")");
      hMox.setAttribute("transform", "translate(0 " + (S.mox ? 422 : 450) + ")");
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
      if (bereit() && S.mode === "TUNE" && S.carrier <= 0.3 && S.meter === "IC" && !S.mox) S.ok.start = true;
      if (S.ok.start && !S.mox && Math.abs(S.pre - o.P) <= 0.41) S.ok.rx = true;
      if (S.mode === "TUNE" && S.mox && m.ic > RUHE + 2 && m.ic <= 100 && Math.abs(S.plate - o.D) <= 0.8 && Math.abs(S.pre - o.P) <= 0.48) S.ok.vor = true;
      if (S.mode === "TUNE" && S.mox && S.meter === "PO" && S.carrier >= 9.5 && m.po >= 95) S.ok.fein = true;
      var zu = S.ok.fein && S.carrier <= 0.3 && !S.mox && S.meter === "IC" && S.mode !== "TUNE" && bereit();
      var t = [
        [S.ok.start, "Einschalten: <strong>HEATER</strong> und <strong>POWER</strong> ein (Schalter nach oben). Die Endröhren heizen auf, im Handbuch 60 Sekunden, hier 5 Sekunden. <strong>MODE</strong> auf TUNE, <strong>Carrier</strong> auf 0, <strong>METER</strong> auf I.C, MOX aus."],
        [S.ok.rx, "Empfang: Band wählen, <strong>Preselect</strong> auf das grösste Rauschen (grösster S-Wert) stellen. MOX aus."],
        [S.ok.vor, "Vorabstimmung: <strong>MOX</strong> ein, <strong>Carrier</strong> langsam erhöhen, bis IC knapp über dem Ruhestrom von 60 mA liegt (nicht über 100 mA). Preselect auf Maximum, <strong>Plate</strong> auf Minimum (Dip). Dann MOX aus."],
        [S.ok.fein, "Feinabstimmung: <strong>METER</strong> auf PO, Carrier voll auf, MOX nur kurz (höchstens 10 s am Stück). Preselect, <strong>Loading</strong> und Plate je auf Maximum der Leistung, wiederholen, bis kein Gewinn mehr kommt. Richtwert Loading auf " + b.n + ": " + zahl(b.L, 1) + "."],
        [zu, "Abschluss: Carrier auf 0, MOX aus, METER auf IC, <strong>MODE</strong> auf die gewünschte Betriebsart (LSB, USB, CW oder AM)."],
        [S.fehler.length === 0, "Zeitgrenzen und Stromgrenzen einhalten (MOX höchstens 10 s am Stück, IC nicht über 330 mA)."]
      ];
      liste.innerHTML = t.map(function (x) { return '<li class="' + (x[0] ? "qa-ok" : "") + '"><span class="qa-hk">' + (x[0] ? "✔" : "○") + "</span> " + x[1] + "</li>"; }).join("");
      var fertig = zu && S.fehler.length === 0;
      meld.className = "qa-meld" + (S.fehler.length ? " qa-fehl" : (fertig ? " qa-gut" : ""));
      if (S.fehler.length) meld.innerHTML = S.fehler.join(" ") + " Du kannst MOX wieder einschalten. Für eine saubere Wertung starte mit «Neu starten» von vorn.";
      else if (fertig) meld.textContent = "Geschafft: Der Sender ist abgestimmt, Carrier steht auf 0.";
      else if (S.mox && bereit() && (S.mode === "LSB" || S.mode === "USB")) meld.textContent = "In " + S.mode + " gibt es ohne Sprache keinen Träger. Für das Abstimmen MODE auf TUNE stellen.";
      else meld.textContent = "";
    }

    function zeichne() {
      var m = modell();
      uPre(); uPlate(); uLoad(); uCar(); uAf();
      var txt, grad;
      /* S-Skala ist nicht linear, die IC-Skala ist am Foto linear im Winkel gemessen: 0 bei -46,5 Grad, 0,5 A bei +45,5 Grad */
      if (!S.power) { grad = -46.5; txt = "Gerät ist aus: POWER einschalten"; }
      else if (!S.mox) {
        grad = gradF(sAnteil(m.s)); txt = "Empfang: S " + zahl(m.s, 1);
        if (!S.heater) txt += " · HEATER ist aus";
        else if (S.warm < WARM) txt += " · Endröhren heizen auf, noch " + zahl(Math.ceil(WARM - S.warm)) + " s (in echt 60 s)";
      }
      else if (!bereit()) { grad = -46.5; txt = !S.heater ? "Senden nicht möglich: HEATER ist aus, die Endröhren sind kalt" : "Senden noch nicht möglich: Endröhren heizen auf, noch " + zahl(Math.ceil(WARM - S.warm)) + " s"; }
      else if (S.meter === "IC") { grad = -46.5 + 0.184 * m.ic; txt = "IC " + zahl(m.ic) + " mA"; }
      else if (S.meter === "PO") { var anteil = 0.58 * m.po / 100; grad = -46.5 + 92 * anteil; txt = "PO relativ: " + zahl(anteil * 100) + " % der Skala"; }   /* voll abgestimmt etwa 58 %, Mitte von "halb bis zwei Drittel" */
      else { grad = -46.5; txt = "ALC 0 (nur bei Sprache)"; }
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
        window.GeraeteTon.rx(S.power ? 10 * (0.015 + 0.035 * Math.min(m.s, 9) / 9) * Math.pow(S.af / 5, 2) : 0);
        window.GeraeteTon.tx(S.mox && bereit(), S.mox ? Math.max(0, (m.ic - RUHE) / 270) : 0);
      }
      var warmAlt = S.warm;
      if (S.power && S.heater) S.warm = Math.min(WARM, S.warm + dt); else S.warm = 0;
      if (Math.floor(warmAlt) !== Math.floor(S.warm) || (warmAlt < WARM && S.warm >= WARM)) zeichne();
      if (S.mox && bereit()) {
        S.moxT += dt;
        if (m.ic > IC_MAX) S.ueberT += dt; else S.ueberT = Math.max(0, S.ueberT - dt);
        if (S.moxT > MOX_MAX) { S.fehler.push("Zu lange gesendet: MOX höchstens 10 Sekunden am Stück, sonst werden die Endröhren zu heiss."); S.mox = false; S.moxT = 0; zeichne(); }
        else if (S.ueberT > UEBERLAST_S) { S.fehler.push("Überstrom: IC lag über 330 mA. Plate war nicht im Dip oder Carrier zu hoch. Die Endröhren sind gefährdet."); S.mox = false; S.ueberT = 0; zeichne(); }
      }
      var zg0 = (S.zielGrad === undefined ? -46.5 : S.zielGrad); S.zeiger += (zg0 - S.zeiger) * 0.35;
      zg.setAttribute("transform", "rotate(" + S.zeiger.toFixed(2) + " " + PX + " " + PY + ")");
    }, 100);

    window.__qa = { S: S, zeichne: zeichne, opt: opt };
    zeichne();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  if (typeof document$ !== "undefined" && document$.subscribe) document$.subscribe(start);
})();
