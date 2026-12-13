/* SPDX-FileCopyrightText: FerienBSD aka Marcel Sauder
   SPDX-License-Identifier: GPL-3.0-only */
/* QSO-Trainer: Frontpanel eines FT-101E als Skin, Sucher mit Bandschalter, Seitenband und Abstimmung,
   danach ein QSO in vier Schritten. Alles läuft im Browser, nichts wird gespeichert oder gesendet.
   Alle Rufzeichen und Namen sind frei erfunden. */
(function () {
  "use strict";

  var NS = "http://www.w3.org/2000/svg";
  var VW = 2000, VH = 870;
  var HK = 0.64;                      /* Hauptskala: Bildpunkte je kHz (100 kHz = 64 Punkte) */
  var FENSTER = { x: 866, y: 101, w: 370, h: 148, hair: 1038 };

  /* ---------- Gerätedaten (Koordinaten im zugeschnittenen Foto) ---------- */
  /* base: Frequenz in kHz bei Skalenposition 0 (Haarlinie auf schwarz 0). rot: Das Band wird an den roten Zahlen
     abgelesen, rot = Position plus 500. 160 m: Skalenanfang 1500 kHz, Bereich 1800 bis 2000 kHz, rote Zahl 800 bis 1000 (Handbuch S. 9) */
  var BAENDER = [
    { id: "A",   name: "80 m",  base: 3500, rot: true,  lo: 3610,  hi: 3790,  hot: [1338, 773], ang: 219 },
    { id: "B",   name: "40 m",  base: 7000,  lo: 7070,  hi: 7190,  hot: [1338, 725], ang: 253.5 },
    { id: "C",   name: "20 m",  base: 14000, lo: 14130, hi: 14340, hot: [1338, 677], ang: 281 },
    { id: "D",   name: "15 m",  base: 21000, lo: 21160, hi: 21440, hot: [1338, 635], ang: 304 },
    { id: "E",   name: "10 m (10A)", base: 28000, lo: 28310, hi: 28490, hot: [1320, 598], ang: 330 },
    { id: "F",   name: "10 m (10B)", base: 28500, rot: true, lo: 28510, hi: 28990, hot: [1462, 580], ang: 0 },
    { id: "G",   name: "10 m (10C)", base: 29000, lo: 0, hi: 0, hot: [1595, 598], ang: 26 },
    { id: "H",   name: "10 m (10D)", base: 29500, rot: true, lo: 0, hi: 0, hot: [1597, 635], ang: 53.5 },
    { id: "AUX", name: "AUX",   base: null,  lo: 0, hi: 0, hot: [1600, 678], ang: 88 },
    { id: "WWV", name: "JJY/WWV", base: null, lo: 0, hi: 0, hot: [1588, 713], ang: 125 },
    { id: "160", name: "160 m", base: 1500, rot: true,  lo: 1840,  hi: 1990,  hot: [1595, 773], ang: 143 }
  ];
  var MODEN = [
    { id: "LSB",  hot: [251, 640], ang: 298 },
    { id: "USB",  hot: [283, 606], ang: 329 },
    { id: "TUNE", hot: [387, 579], ang: 0 },
    { id: "CW",   hot: [483, 606], ang: 28 },
    { id: "AM",   hot: [506, 640], ang: 62 }
  ];
  /* Sendebereiche in kHz laut Frequenztabelle dieser Seite (HB3 und HB9, nur Bänder des FT-101E) */
  var TX = {
    HB3: [[1810, 2000], [3500, 3800], [21000, 21450], [28000, 29700]],
    HB9: [[1810, 2000], [3500, 3800], [7000, 7200], [14000, 14350], [21000, 21450], [28000, 29700]]
  };
  /* Zeigerwinkel des S-Meters: [S-Wert, Grad]; S10 bis S12 stehen für 20, 40 und 60 dB über S9 */
  var SKALA = [[0, -46.5], [1, -41], [3, -33.7], [5, -22.5], [7, -11.9], [9, -2.9], [10, 11.6], [11, 26.6], [12, 41.9]];

  var STATIONEN = [
    { call: "HB9QSO", name: "Hans",   qth: "Bern" },
    { call: "HB9ZAP", name: "Beat",   qth: "Luzern" },
    { call: "HB9ZUG", name: "Ruedi",  qth: "Zug" },
    { call: "DL1TRN", name: "Jürgen", qth: "Stuttgart" },
    { call: "DK2TRN", name: "Petra",  qth: "Hamburg" },
    { call: "OE3TRN", name: "Gerda",  qth: "Wien" },
    { call: "I2TRN",  name: "Marco",  qth: "Mailand" },
    { call: "F6TRN",  name: "Claire", qth: "Lyon" },
    { call: "OK1TRN", name: "Pavel",  qth: "Prag" },
    { call: "PA3TRN", name: "Joost",  qth: "Utrecht" }
  ];

  var BUCHST = { A: "Alfa", B: "Bravo", C: "Charlie", D: "Delta", E: "Echo", F: "Foxtrot", G: "Golf", H: "Hotel", I: "India",
    J: "Juliett", K: "Kilo", L: "Lima", M: "Mike", N: "November", O: "Oscar", P: "Papa", Q: "Quebec", R: "Romeo", S: "Sierra",
    T: "Tango", U: "Uniform", V: "Victor", W: "Whiskey", X: "X-ray", Y: "Yankee", Z: "Zulu",
    "0": "Null", "1": "Eins", "2": "Zwei", "3": "Drei", "4": "Vier", "5": "Fünf", "6": "Sechs", "7": "Sieben", "8": "Acht", "9": "Neun" };
  var ZIFFERN = ["null", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun"];

  /* ---------- Hilfsfunktionen ---------- */
  function rnd(n) { return Math.floor(Math.random() * n); }
  function pick(a) { return a[rnd(a.length)]; }
  function mischen(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) { if (Object.prototype.hasOwnProperty.call(attrs, k)) e.setAttribute(k, attrs[k]); }
    if (parent) parent.appendChild(e);
    return e;
  }
  function wort(call) { return call.split("").map(function (c) { return BUCHST[c] || c; }).join(" "); }
  function rsWort(rs) { return rs.split("").map(function (c) { return ZIFFERN[+c]; }).join(" "); }
  function rsText(rs) { return rs.split("").join(" "); }
  function kHz(f) { return (Math.round(f * 10) / 10).toString().replace(".", ","); }
  function sauber(s) { return String(s).toUpperCase().replace(/[^A-Z0-9]/g, ""); }
  function gradFuerS(s) {
    var i = 0;
    while (i < SKALA.length - 2 && s > SKALA[i + 1][0]) i++;
    var a = SKALA[i], b = SKALA[i + 1];
    var t = Math.max(0, Math.min(1, (s - a[0]) / (b[0] - a[0])));
    return a[1] + (b[1] - a[1]) * t;
  }
  function seedRnd(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function verzerren(text, p, umdrehen, seed) {
    var r = seedRnd(seed);
    var s = text.split(" ").map(function (w) { return umdrehen ? w.split("").reverse().join("") : w; }).join(" ");
    return s.split("").map(function (c) { return /[A-Za-zÄÖÜäöüß0-9]/.test(c) && r() < p ? "▒" : c; }).join("");
  }
  function luecken(text, p, seed) {
    var r = seedRnd(seed);
    var w = text.split(" ").filter(function (x) { return r() >= p; });
    return w.length ? w.join(" ") : text.split(" ")[0];
  }
  /* Gespräche der Störstationen: 10 verschiedene Vorlagen, in einer Aufgabe kommt jede höchstens einmal vor.
     A wird angesprochen, B spricht (b = Rufzeichen, Name und QTH von B). */
  var DECOY_TEXTE = [
    function (a, b) { return "…ja, vielen Dank für den Rapport. Hier ist es bewölkt, etwa 12 Grad. Wie sieht es bei dir aus? " + wort(a.call) + ", hier ist " + wort(b.call) + ", kommen."; },
    function (a, b) { return "…verstanden, dein Rapport ist fünf sieben. Mein Name ist " + b.name + ", mein QTH ist " + b.qth + ". " + wort(a.call) + ", hier ist " + wort(b.call) + ", kommen."; },
    function (a, b) { return "…danke für den Anruf. Ich arbeite heute mit hundert Watt und einer Dipolantenne. Wie ist dein Gerät? " + wort(b.call) + " an " + wort(a.call) + ", kommen."; },
    function (a, b) { return "…ja, das Band ist heute recht ruhig. Bei mir regnet es leicht in " + b.qth + ". " + wort(a.call) + " von " + wort(b.call) + ", bitte kommen."; },
    function (a, b) { return "…alles klar, ich habe dein Rufzeichen vollständig aufgenommen. Besten Dank für das QSO. " + wort(a.call) + ", hier ist " + wort(b.call) + ", 73."; },
    function (a, b) { return "…ich bin seit drei Jahren lizenziert und funke gern auf diesem Band. Und du, wie lange schon? " + wort(a.call) + ", hier ist " + wort(b.call) + ", kommen."; },
    function (a, b) { return "…ich wiederhole meinen Namen. Ich heisse " + b.name + ", " + b.name + ". Mein Standort ist " + b.qth + ". " + wort(a.call) + ", hier ist " + wort(b.call) + ", kommen."; },
    function (a, b) { return "…dein Signal schwankt etwas, im Mittel fünf sechs. Bitte wiederhole deinen Standort. " + wort(b.call) + " an " + wort(a.call) + ", kommen."; },
    function (a, b) { return "…danke, die Antenne ist ein Draht im Garten, etwa zwanzig Meter lang. " + wort(a.call) + " von " + wort(b.call) + ", kommen."; },
    function (a, b) { return "…gut, dann schliesse ich für heute. Beste 73 und ein schönes Wochenende. " + wort(a.call) + ", hier ist " + wort(b.call) + ", Ende."; }
  ];
  /* Störstation Nummer i: eigenes Rufzeichenpaar und eigener Text, nichts doppelt (bis 9 Stationen) */
  function decoyGespraech(pool, texte, i) {
    var a = pool[i % pool.length], b = pool[(i + 4) % pool.length];
    return { a: a.call, b: b.call, bName: b.name, text: DECOY_TEXTE[texte[i % texte.length]](a, b) };
  }
  function weiblichName(n) { return /^(Petra|Gerda|Claire)$/.test(n || ""); }
  function sendeBereichOk(klasse, f) {
    var t = TX[klasse] || TX.HB9;
    for (var i = 0; i < t.length; i++) { if (f >= t[i][0] && f <= t[i][1]) return true; }
    return false;
  }
  function seitenband(f) { return f < 10000 ? "LSB" : "USB"; }
  function rsAusS(s) { return "5" + Math.max(1, Math.min(9, Math.round(s))); }

  /* ---------- Aufgaben ---------- */
  function neueAufgabe(klasse, hinweis, typ) {
    if (typ === "cq") return neueCqAufgabe(klasse, hinweis);
    var erlaubt = BAENDER.filter(function (b) {
      if (!b.lo) return false;
      return klasse === "HB3" ? sendeBereichOk("HB3", b.lo) : true;
    });
    var band = pick(erlaubt);
    var st = pick(STATIONEN);
    var rest = mischen(STATIONEN.filter(function (s) { return s !== st; }));
    var f = Math.round((band.lo + Math.random() * (band.hi - band.lo)) * 10) / 10;
    var station = { call: st.call, name: st.name, qth: st.qth, f: f, s: 3 + rnd(7), rstMein: "5" + (5 + rnd(5)) };
    var decoys = [], dTexte = mischen(DECOY_TEXTE.map(function (x, k) { return k; }));
    for (var i = 0; i < 5; i++) {
      var df;
      var versuche = 0;
      do { df = Math.round((band.lo + Math.random() * (band.hi - band.lo)) * 10) / 10; versuche++; }
      while ((Math.abs(df - f) < 9 || decoys.some(function (d) { return Math.abs(d.f - df) < 9; })) && versuche < 200);
      var dg = decoyGespraech(rest, dTexte, i); decoys.push({ f: df, s: 2 + rnd(7), a: dg.a, b: dg.b, bName: dg.bName, text: dg.text });
    }
    var unten = Math.floor((f - (10 + rnd(40))) / 10) * 10;
    var fenster = [unten, unten + 60];
    return { klasse: klasse, band: band, station: station, decoys: decoys, fenster: fenster, hinweis: hinweis,
      schritt: "suche", fehler: 0, versuche: 0, verlauf: [], start: new Date() };
  }

  /* Szenario «CQ rufen»: ein paar Gespräche belegen das Band, eine Station antwortet erst, wenn du auf freier Frequenz CQ rufst */
  function neueCqAufgabe(klasse, hinweis) {
    var erlaubt = BAENDER.filter(function (b) { return b.lo && (klasse === "HB3" ? sendeBereichOk("HB3", b.lo) : true); });
    var band = pick(erlaubt), alle = mischen(STATIONEN.slice()), st = alle[0], decoys = [], cqPool = alle.slice(1), dTexte = mischen(DECOY_TEXTE.map(function (x, k) { return k; }));
    for (var i = 0; i < 6; i++) {
      var df, versuche = 0;
      do { df = Math.round((band.lo + Math.random() * (band.hi - band.lo)) * 10) / 10; versuche++; }
      while (decoys.some(function (d) { return Math.abs(d.f - df) < 9; }) && versuche < 200);
      var dg = decoyGespraech(cqPool, dTexte, i); decoys.push({ f: df, s: 3 + rnd(6), a: dg.a, b: dg.b, bName: dg.bName, text: dg.text });
    }
    return { typ: "cq", klasse: klasse, band: band, station: { call: st.call, name: st.name, qth: st.qth, f: null, s: 3 + rnd(7), rstMein: "5" + (5 + rnd(5)) },
      decoys: decoys, fenster: [band.lo, band.hi], hinweis: hinweis, aktiv: false, freiF: null,
      schritt: "frei", fehler: 0, versuche: 0, verlauf: [], start: new Date(), rxText: "" };
  }

  function aufgabenText(t) {
    if (t.typ === "cq") {
      var z = "Du willst auf dem " + t.band.name + "-Band CQ rufen (SSB). Suche eine freie Frequenz, frage nach, ob sie frei ist, rufe CQ und führe das QSO mit der Station, die antwortet.";
      if (t.hinweis) z += " Im Band " + t.fenster[0] + " bis " + t.fenster[1] + " kHz sind schon Gespräche im Gang.";
      return z;
    }
    var s = "Auf dem " + t.band.name + "-Band ruft eine Station CQ (SSB). Stelle Bandschalter, Betriebsart und Abstimmung ein, finde sie und führe das QSO.";
    if (t.hinweis) s += " Suchbereich: " + t.fenster[0] + " bis " + t.fenster[1] + " kHz.";
    return s;
  }

  /* ---------- Hauptprogramm ---------- */
  function init() {
    var root = document.getElementById("qsotrainer");
    if (!root || root.getAttribute("data-init")) return;
    root.setAttribute("data-init", "1");
    var sc = document.querySelector('script[src*="qso-3.js"]');
    var bildUrl = sc ? sc.src.replace(/javascripts\/qso-3\.js.*$/, "assets/images/ft101e-render.jpg") : "ft101e-render.jpg";

    /* Zustand */
    var S = {
      szen: "antworten",
      band: 0, modus: 0,            /* Index: A (80 m), LSB, wie im Foto */
      dial: 120.0,                  /* kHz ab Bandanfang, 0 bis 500 */
      lautstaerke: 0.5, ton: false, hilfe: true, hinweis: true,
      klasse: "HB9", klasseWahl: "HB9", call: "HB9XYZ", name: "Peter", qth: "Zürich",
      zeiger: 0, zeigerZiel: 0, task: null
    };

    root.innerHTML =
      '<div class="qso">' +
      '<div class="qso-opts">' +
      '<label>Klasse <select id="qso-klasse"><option value="HB9">HB9</option><option value="HB3">HB3</option></select> <span id="qso-klasse-hinweis" class="qso-klasse-hinweis"></span></label>' +
      '<label>Dein Rufzeichen <input id="qso-call" type="text" value="HB9XYZ" maxlength="8" autocomplete="off" spellcheck="false"></label>' +
      '<label>Szenario <select id="qso-szen"><option value="antworten">Auf CQ antworten</option><option value="cq">CQ rufen</option></select></label>' +
      '<label>Name <input id="qso-name" type="text" value="Peter" maxlength="20" autocomplete="off"></label>' +
      '<label>QTH <input id="qso-qth" type="text" value="Zürich" maxlength="24" autocomplete="off"></label>' +
      '</div>' +
      '<div class="qso-opts qso-opts2">' +
      '<label><input id="qso-hilfe" type="checkbox" checked> Frequenz anzeigen (Hilfe)</label>' +
      '<label><input id="qso-hinweis" type="checkbox" checked> Suchbereich nennen</label>' +
      '<label><input id="qso-ton" type="checkbox"> Ton (Rauschen, Knistern, Sender und Sprache)</label>' +
      '<label>Frauenstimme <select id="qso-stimme-w"><option value="auto">Automatisch</option></select></label>' +
      '<label>Männerstimme <select id="qso-stimme-m"><option value="auto">Automatisch</option></select></label>' +
      '<button type="button" id="qso-stimme-test" class="md-button">Stimme testen</button>' +
      '<button type="button" id="qso-verz-test" class="md-button">Verzerrung testen</button>' +
      '<button type="button" id="qso-neu" class="md-button md-button--primary">Neue Aufgabe</button>' +
      '</div>' +
      '<div id="qso-aufgabe" class="qso-aufgabe"></div>' +
      '<div class="qso-panel" id="qso-panel"></div>' +
      '<div class="qso-bedien">' +
      '<span class="qso-fein">Feinabstimmung: ' +
      [-10, -1, -0.1, 0.1, 1, 10].map(function (d) { return '<button type="button" class="qso-btn" data-d="' + d + '">' + (d > 0 ? "+" : "−") + String(Math.abs(d)).replace(".", ",") + '</button>'; }).join("") +
      ' kHz</span>' +
      '<label class="qso-vol">Lautstärke <input id="qso-vol" type="range" min="0" max="100" value="50"></label>' +
      '</div>' +
      '<div id="qso-hilfetext" class="qso-hilfetext" aria-live="off"></div>' +
      '<div class="qso-rx"><div class="qso-rx-kopf" id="qso-rx-kopf">Empfang</div><div class="qso-rx-text" id="qso-rx-text"></div>' +
      '<button type="button" id="qso-nochmals" class="md-button">Nochmals hören</button> <span class="qso-nochmals-hinweis">Übungshilfe: Im echten Funkverkehr gibt es keine Wiederholung. Klingt es verstimmt, hörst du es auch verstimmt.</span></div>' +
      '<div class="qso-dialog" id="qso-dialog"></div>' +
      '<div class="qso-log" id="qso-log"></div>' +
      '</div>';

    var $ = function (id) { return root.querySelector("#" + id); };

    /* ----- SVG-Panel ----- */
    var svg = el("svg", { viewBox: "0 0 " + VW + " " + VH, "class": "qso-svg", role: "group", "aria-label": "Frontpanel des Transceivers FT-101E, bedienbar" });
    $("qso-panel").appendChild(svg);
    var defs = el("defs", {}, svg);
    function kreisClip(id, cx, cy, r) { var c = el("clipPath", { id: id }, defs); el("circle", { cx: cx, cy: cy, r: r }, c); }
    var DIAL = { cx: 1042, cy: 584, r: 201, ri: 145 };
    kreisClip("qso-clip-dial", 1042, 584, 146);
    var cs = el("clipPath", { id: "qso-clip-s" }, defs); el("rect", { x: 205, y: 100, width: 280, height: 153 }, cs);
    var lg = el("linearGradient", { id: "qso-ringshade", x1: "0", y1: "0", x2: "1", y2: "1" }, defs);
    el("stop", { offset: "0", "stop-color": "#fff", "stop-opacity": "0.22" }, lg);
    el("stop", { offset: "0.5", "stop-color": "#000", "stop-opacity": "0.10" }, lg);
    el("stop", { offset: "1", "stop-color": "#000", "stop-opacity": "0.45" }, lg);

    var fg = el("linearGradient", { id: "qso-fenstershade", x1: "0", y1: "0", x2: "0", y2: "1" }, defs);
    el("stop", { offset: "0", "stop-color": "#000", "stop-opacity": "0.28" }, fg);
    el("stop", { offset: "0.25", "stop-color": "#000", "stop-opacity": "0" }, fg);
    el("stop", { offset: "1", "stop-color": "#000", "stop-opacity": "0.12" }, fg);

    el("image", { href: bildUrl, x: 0, y: 0, width: VW, height: VH, preserveAspectRatio: "none" }, svg);

    /* Zeiger von Band- und Modusschalter: weisser Balken auf dem Knopfrand (die Grafik hat keinen eingebrannten Zeiger) */
    function hebel(cx, cy, r1, r2) {
      var g = el("g", { "class": "qso-hebel", "pointer-events": "none" }, svg);
      g.style.transformOrigin = cx + "px " + cy + "px";
      el("line", { x1: cx, y1: cy - r1, x2: cx, y2: cy - r2, stroke: "#000", "stroke-opacity": 0.55, "stroke-width": 11, "stroke-linecap": "round" }, g);
      el("line", { x1: cx, y1: cy - r1, x2: cx, y2: cy - r2, stroke: "#f3f3f0", "stroke-width": 7, "stroke-linecap": "round" }, g);
      return g;
    }
    var hBand = hebel(1463, 695, 45, 73);
    var hModus = hebel(388, 688, 45, 70);

    /* Abstimmskala: gezeichneter Ring, darüber der feste Foto-Ausschnitt mit Knauf und Blende */
    var ringAussen = el("g", { transform: "translate(" + DIAL.cx + " " + DIAL.cy + ")" }, svg);
    var ringDreh = el("g", {}, ringAussen);
    var R = DIAL.r, RI = DIAL.ri;
    el("path", { d: "M" + (-R) + ",0 a" + R + "," + R + " 0 1,0 " + (2 * R) + ",0 a" + R + "," + R + " 0 1,0 " + (-2 * R) + ",0 Z M" + (-RI) + ",0 a" + RI + "," + RI + " 0 1,1 " + (2 * RI) + ",0 a" + RI + "," + RI + " 0 1,1 " + (-2 * RI) + ",0 Z",
      "fill-rule": "evenodd", fill: "#d4d6d8" }, ringDreh);
    for (var i = 0; i < 100; i++) {
      var w = i * 3.6 * Math.PI / 180, major = i % 10 === 0, mid = i % 5 === 0;
      var l = major ? 28 : (mid ? 19 : 12), ro = R - 4, rin = ro - l;
      el("line", { x1: Math.sin(w) * ro, y1: -Math.cos(w) * ro, x2: Math.sin(w) * rin, y2: -Math.cos(w) * rin,
        stroke: "#161616", "stroke-width": major ? 2.6 : (mid ? 2 : 1.5) }, ringDreh);
      if (major) {
        var t = el("text", { x: 0, y: -150, "text-anchor": "middle", "font-size": 30, "font-weight": 700,
          "font-family": "Arial, Helvetica, sans-serif", fill: "#161616", transform: "rotate(" + (i * 3.6) + ")" }, ringDreh);
        t.textContent = String(i);
      }
    }
    el("path", { d: "M" + (-R) + ",0 a" + R + "," + R + " 0 1,0 " + (2 * R) + ",0 a" + R + "," + R + " 0 1,0 " + (-2 * R) + ",0 Z M" + (-RI) + ",0 a" + RI + "," + RI + " 0 1,1 " + (2 * RI) + ",0 a" + RI + "," + RI + " 0 1,1 " + (-2 * RI) + ",0 Z",
      "fill-rule": "evenodd", fill: "url(#qso-ringshade)", "pointer-events": "none" }, ringAussen);
    var gd = el("g", { "clip-path": "url(#qso-clip-dial)", "pointer-events": "none" }, svg);
    el("image", { href: bildUrl, x: 0, y: 0, width: VW, height: VH, preserveAspectRatio: "none" }, gd);

    /* Hauptskala im rechten Fenster: beweglicher Streifen, feste Haarlinie (Handbuch S. 9). Ersetzt das starre Foto */
    var cw = el("clipPath", { id: "qso-clip-fenster" }, defs); el("rect", { x: FENSTER.x, y: FENSTER.y, width: FENSTER.w, height: FENSTER.h }, cw);
    var gw = el("g", { "clip-path": "url(#qso-clip-fenster)", "pointer-events": "none" }, svg);
    el("rect", { x: FENSTER.x, y: FENSTER.y, width: FENSTER.w, height: FENSTER.h, fill: "#efe0b8" }, gw);
    var streifen = el("g", {}, gw);
    var zS = el("g", {}, streifen), zR = el("g", {}, streifen), SY = 186, HX = FENSTER.hair;
    el("line", { x1: HX, y1: SY, x2: HX + 500 * HK, y2: SY, stroke: "#161616", "stroke-width": 2.4 }, streifen);
    for (var q = 0; q <= 500; q += 25) {
      var xq = HX + q * HK, gross = q % 100 === 0, halb = q % 50 === 0;
      el("line", { x1: xq, y1: SY, x2: xq, y2: SY - (gross ? 30 : (halb ? 21 : 14)), stroke: "#161616", "stroke-width": gross ? 2.8 : 2 }, streifen);
      if (gross) {
        var ts = el("text", { x: xq, y: SY - 40, "text-anchor": "middle", "font-size": 28, "font-weight": 700, "font-family": "Arial, Helvetica, sans-serif", fill: "#161616" }, zS);
        ts.textContent = String(q);
        var tr = el("text", { x: xq, y: SY + 36, "text-anchor": "middle", "font-size": 28, "font-weight": 700, "font-family": "Arial, Helvetica, sans-serif", fill: "#a23a2c" }, zR);
        tr.textContent = String(q + 500);
      }
    }
    el("rect", { x: FENSTER.x, y: FENSTER.y, width: FENSTER.w, height: FENSTER.h, fill: "url(#qso-fenstershade)" }, gw);
    el("line", { x1: HX, y1: FENSTER.y, x2: HX, y2: FENSTER.y + FENSTER.h, stroke: "#111", "stroke-width": 3 }, gw);

    /* S-Meter-Zeiger */
    var gs = el("g", { "clip-path": "url(#qso-clip-s)", "pointer-events": "none" }, svg);
    var zeiger = el("g", { "class": "qso-zeiger" }, gs);
    zeiger.style.transformOrigin = "345px 297px";
    el("line", { x1: 348, y1: 300, x2: 348, y2: 140, stroke: "#000", "stroke-opacity": 0.22, "stroke-width": 4 }, zeiger);
    el("line", { x1: 345, y1: 313, x2: 345, y2: 133, stroke: "#1b1b1b", "stroke-width": 3.4, "stroke-linecap": "round" }, zeiger);

    /* Bedienflächen */
    var heiss = [];
    function flaeche(cx, cy, r, text, fn, ziel) {
      var c = el("circle", { cx: cx, cy: cy, r: r, "class": "qso-hot", tabindex: 0, role: "button", "aria-label": text }, svg);
      c.addEventListener("click", fn);
      c.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
      heiss.push({ c: c, ziel: ziel });
      return c;
    }
    BAENDER.forEach(function (b, i) { flaeche(b.hot[0], b.hot[1], 22, "Band " + b.name, function () { S.band = i; wechsel(); }, { t: "band", i: i }); });
    MODEN.forEach(function (m, i) { flaeche(m.hot[0], m.hot[1], 22, "Betriebsart " + m.id, function () { S.modus = i; wechsel(); }, { t: "modus", i: i }); });
    function knopf(cx, cy, r, text, fn) {
      var c = el("circle", { cx: cx, cy: cy, r: r, "class": "qso-knopf", tabindex: 0, role: "button", "aria-label": text }, svg);
      c.addEventListener("click", function (e) { var rc = svg.getBoundingClientRect(); var x = (e.clientX - rc.left) * VW / rc.width; fn(x < cx ? -1 : 1); });
      c.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") { e.preventDefault(); fn(-1); } if (e.key === "ArrowRight") { e.preventDefault(); fn(1); } });
      c.addEventListener("wheel", function (e) { e.preventDefault(); fn(e.deltaY > 0 ? 1 : -1); }, { passive: false });
      return c;
    }
    knopf(1463, 695, 56, "Bandschalter, linke Hälfte zurück, rechte Hälfte vor", function (r) { S.band = (S.band + r + BAENDER.length) % BAENDER.length; wechsel(); });
    knopf(388, 688, 56, "Betriebsartschalter", function (r) { S.modus = Math.max(0, Math.min(MODEN.length - 1, S.modus + r)); wechsel(); });

    /* AF GAIN: Lautstärke, Hebel zeigt von 0 (links unten) bis 10 (rechts unten), gekoppelt mit dem Schieberegler */
    var AFX = 670, AFY = 683, afG = el("g", { "pointer-events": "none" }, svg);
    el("line", { x1: AFX, y1: AFY - 50, x2: AFX, y2: AFY - 92, stroke: "#000", "stroke-opacity": 0.55, "stroke-width": 12, "stroke-linecap": "round" }, afG);
    el("line", { x1: AFX, y1: AFY - 50, x2: AFX, y2: AFY - 92, stroke: "#f3f3f0", "stroke-width": 8, "stroke-linecap": "round" }, afG);
    var afHit = el("circle", { cx: AFX, cy: AFY, r: 62, "class": "qso-knopf", tabindex: 0, role: "slider", "aria-label": "AF GAIN, Lautstärke", "aria-valuemin": 0, "aria-valuemax": 100 }, svg);
    var afDrag = null;
    function afSetzen(v) { S.lautstaerke = Math.max(0, Math.min(1, v)); $("qso-vol").value = Math.round(S.lautstaerke * 100); afZeichnen(); }
    function afZeichnen() { afG.setAttribute("transform", "rotate(" + (-144 + 288 * S.lautstaerke).toFixed(1) + " " + AFX + " " + AFY + ")"); afHit.setAttribute("aria-valuenow", Math.round(S.lautstaerke * 100)); }
    function afWinkel(e) { var rc = svg.getBoundingClientRect(); return Math.atan2((e.clientX - rc.left) * VW / rc.width - AFX, -((e.clientY - rc.top) * VH / rc.height - AFY)) * 180 / Math.PI; }
    afHit.addEventListener("pointerdown", function (e) { afDrag = afWinkel(e); afHit.setPointerCapture(e.pointerId); afHit.focus(); e.preventDefault(); });
    afHit.addEventListener("pointermove", function (e) {
      if (afDrag === null) return;
      var a = afWinkel(e), d = a - afDrag; if (d > 180) d -= 360; if (d < -180) d += 360; afDrag = a;
      afSetzen(S.lautstaerke + d / 288);
    });
    afHit.addEventListener("pointerup", function () { afDrag = null; });
    afHit.addEventListener("pointercancel", function () { afDrag = null; });
    afHit.addEventListener("wheel", function (e) { e.preventDefault(); afSetzen(S.lautstaerke + (e.deltaY < 0 ? 0.05 : -0.05)); }, { passive: false });
    afHit.addEventListener("keydown", function (e) {
      var d = (e.key === "ArrowRight" || e.key === "ArrowUp") ? 0.05 : (e.key === "ArrowLeft" || e.key === "ArrowDown") ? -0.05 : 0;
      if (d) { e.preventDefault(); afSetzen(S.lautstaerke + d); }
    });

    /* Abstimmring: ziehen, Mausrad, Pfeiltasten */
    var ring = el("circle", { cx: DIAL.cx, cy: DIAL.cy, r: DIAL.r + 2, "class": "qso-ring", tabindex: 0, role: "slider", "aria-label": "Abstimmknopf", "aria-valuemin": 0, "aria-valuemax": 500 }, svg);
    var zieh = null;
    function winkel(e) { var rc = svg.getBoundingClientRect(); var sx = rc.width / VW, sy = rc.height / VH;
      return Math.atan2(e.clientY - (rc.top + DIAL.cy * sy), e.clientX - (rc.left + DIAL.cx * sx)) * 180 / Math.PI; }
    ring.addEventListener("pointerdown", function (e) { zieh = winkel(e); ring.setPointerCapture(e.pointerId); e.preventDefault(); });
    ring.addEventListener("pointermove", function (e) {
      if (zieh === null) return;
      var a = winkel(e), d = a - zieh;
      if (d > 180) d -= 360; if (d < -180) d += 360;
      zieh = a;
      stimme(-d / 3.6);   /* im Uhrzeigersinn drehen verkleinert die Anzeige, wie beim Ring im Foto */
    });
    ring.addEventListener("pointerup", function () { zieh = null; });
    ring.addEventListener("pointercancel", function () { zieh = null; });
    ring.addEventListener("wheel", function (e) { e.preventDefault(); stimme((e.deltaY < 0 ? 1 : -1) * (e.shiftKey ? 10 : 1)); }, { passive: false });
    ring.addEventListener("keydown", function (e) {
      var s = e.shiftKey ? 10 : 1;
      if (e.key === "ArrowUp" || e.key === "ArrowRight") { e.preventDefault(); stimme(s); }
      if (e.key === "ArrowDown" || e.key === "ArrowLeft") { e.preventDefault(); stimme(-s); }
      if (e.key === "PageUp") { e.preventDefault(); stimme(10); }
      if (e.key === "PageDown") { e.preventDefault(); stimme(-10); }
    });

    function stimme(d) { S.dial = Math.max(0, Math.min(500, Math.round((S.dial + d) * 10) / 10)); zeichne(); }
    function wechsel() { zeichne(); }

    /* HB3 ist nur wählbar, wenn das eingestellte Band für HB3 zugelassen ist (Sendebereiche aus der Frequenztabelle), sonst gilt HB9 */
    function bandHb3(b) { return b.base !== null && TX.HB3.some(function (r) { return r[1] >= b.base && r[0] <= b.base + 500; }); }
    function klasseAnpassen() {
      var b = BAENDER[S.band], ok = bandHb3(b), sel = $("qso-klasse"), hn = $("qso-klasse-hinweis");
      sel.querySelector('option[value="HB3"]').disabled = !ok;
      S.klasse = (S.klasseWahl === "HB3" && ok) ? "HB3" : "HB9";
      sel.value = S.klasse;
      hn.textContent = (S.klasseWahl === "HB3" && !ok) ? (b.base === null ? "Diese Stellung ist kein Band" : b.name + " ist für HB3 nicht zugelassen") + ", es gilt HB9." : (!ok ? "HB3 ist auf " + (b.base === null ? "dieser Stellung" : b.name) + " nicht zugelassen." : "");
    }

    function frequenz() { var b = BAENDER[S.band]; return b.base === null ? null : b.base + S.dial; }

    function zeichne() {
      var b = BAENDER[S.band];
      klasseAnpassen(); afZeichnen();
      hBand.style.transform = "rotate(" + b.ang + "deg)";
      hModus.style.transform = "rotate(" + MODEN[S.modus].ang + "deg)";
      ringDreh.setAttribute("transform", "rotate(" + (-(S.dial % 100) * 3.6) + ")");
      ring.setAttribute("aria-valuenow", Math.round(S.dial));
      streifen.setAttribute("transform", "translate(" + (-S.dial * HK) + " 0)");
      zS.style.opacity = S.hilfe && b.base !== null && b.rot ? 0.35 : 1;
      zR.style.opacity = S.hilfe && b.base !== null && !b.rot ? 0.35 : 1;
      heiss.forEach(function (h) {
        var aktiv = h.ziel.t === "band" ? h.ziel.i === S.band : h.ziel.i === S.modus;
        h.c.setAttribute("class", "qso-hot" + (aktiv ? " qso-aktiv" : ""));
      });
      var ht = $("qso-hilfetext");
      if (S.hilfe) {
        if (b.base === null) ht.textContent = "Stellung " + b.name + ": kein Amateurfunkband.";
        else {
          var hu = Math.floor(S.dial / 100), r = S.dial - hu * 100, wert = Math.round(S.dial) + (b.rot ? 500 : 0);
          ht.innerHTML = "<strong>Ablesehilfe:</strong> Haarlinie auf " + (b.rot ? "rot " : "schwarz ") + wert + ", Skalenanfang " + b.base + " kHz plus Position " +
            String(Math.round(S.dial * 10) / 10).replace(".", ",") + " kHz (Mantel " + String(Math.round(r * 10) / 10).replace(".", ",") + ") = <strong>" + kHz(b.base + S.dial) + " kHz</strong> (" + MODEN[S.modus].id + ")";
        }
      } else ht.textContent = "Frequenz selbst ablesen: Skalenanfang des Bandes plus Position der Haarlinie (schwarze Zahlen, bei 160, 80, 10B und 10D rote Zahlen minus 500) plus Mantel. Hilfe lässt sich oben einschalten.";
    }

    /* ----- Empfänger ----- */
    function empfang(now) {
      var f = frequenz(), t = S.task, res = { s: 0.6 + 0.35 * Math.random(), quelle: null, d: 99 };
      if (f === null || !t) return res;
      var quellen = (t.typ === "cq" && !t.aktiv) ? [] : [{ f: t.station.f, s: t.station.s, typ: "ziel" }];
      t.decoys.forEach(function (d) { quellen.push({ f: d.f, s: d.s, typ: "decoy", ref: d }); });
      quellen.forEach(function (q) {
        var d = Math.abs(f - q.f);
        var pegel = q.s / (1 + Math.pow(d / 1.6, 4)) * (1 + 0.015 * Math.sin(now / 700 + q.f));
        if (pegel > res.s) { res.s = pegel; res.quelle = q; res.d = d; }
      });
      return res;
    }

    var rxLetzt = "", rxSpeech = "", rxWunsch = "", rxSeit = 0;
    function rxAnzeige(res, now) {
      var t = S.task, f = frequenz(), kopf = "Empfang", text = "";
      var modus = MODEN[S.modus].id, b = BAENDER[S.band];
      if (f === null) { kopf = "Empfang: " + b.name; text = "Nur Rauschen."; }
      else if (!t) { kopf = "Empfang"; text = "Starte eine Aufgabe mit «Neue Aufgabe»."; }
      else if (!res.quelle || res.d > 3) { kopf = "Empfang: Rauschen"; text = "Nur Rauschen. Keine Station auf dieser Frequenz."; }
      else {
        var q = res.quelle, richtig = modus === seitenband(f);
        var msg = q.typ === "ziel" ? t.rxText : q.ref.text;
        var seed = Math.round(q.f * 10);
        if (modus === "AM") { kopf = "Empfang: pfeift und zischt"; text = "Ein SSB-Signal im AM-Modus bleibt unverständlich (Pfeifen, Zischen)."; }
        else if (modus === "CW") { kopf = "Empfang: Pfeifton"; text = "In der CW-Stellung hörst du nur einen Pfeifton."; }
        else if (modus === "TUNE") { kopf = "Empfang: Dauerton"; text = "Die Stellung TUNE ist zum Abstimmen des Senders, nicht zum Hören von Stationen."; }
        else if (!richtig) { kopf = "Empfang: Stimme wie Donald Duck"; text = verzerren(msg, 0.1, true, seed); }
        else if (res.d <= 0.5) { kopf = "Empfang: klar"; text = msg; res.klar = q.typ === "ziel" ? "ziel" : "decoy"; }
        else if (res.d <= 1.3) { kopf = "Empfang: leicht verstimmt (Stimme zu hoch oder zu tief)"; text = verzerren(msg, 0.08, false, seed); }
        else if (res.d <= 2.5) { kopf = "Empfang: stark verstimmt"; text = verzerren(msg, 0.35, false, seed); }
        else { kopf = "Empfang: sehr schwach"; text = verzerren(msg, 0.7, false, seed); }
      }
      var hoer = null;
      if (res.quelle && res.d <= 3 && t && f !== null) {
        var qq = res.quelle, sg = f > qq.f ? 1 : -1, sd = Math.round(qq.f * 10);
        var mm = qq.typ === "ziel" ? t.rxText : qq.ref.text, wb = weiblichName(qq.typ === "ziel" ? t.station.name : qq.ref.bName);
        if (modus === "AM" || modus === "CW" || modus === "TUNE") hoer = null;
        else if (modus !== seitenband(f)) hoer = { kat: "falsch", text: mm, seed: sd, w: wb, pitch: 1.45, rate: 1.1, vol: 1 };
        else if (res.d <= 0.5) hoer = { kat: "klar", text: mm, seed: sd, w: wb };
        else if (res.d <= 1.3) hoer = { kat: "leicht" + sg, text: mm, seed: sd, w: wb, pitch: 1 + sg * (0.08 + 0.17 * (res.d - 0.5) / 0.8), rate: 0.9, vol: 1 };
        else if (res.d <= 2.5) hoer = { kat: "stark" + sg, text: luecken(mm, 0.35, sd), seed: sd, w: wb, pitch: 1 + sg * 0.3, rate: 0.95, vol: 0.7 };
        else hoer = { kat: "schwach" + sg, text: luecken(mm, 0.7, sd), seed: sd, w: wb, pitch: 1 + sg * 0.4, rate: 0.95, vol: 0.4 };
      }
      S.hoerAkt = hoer;
      var key = kopf + "|" + text;
      if (key !== rxLetzt) { rxLetzt = key; $("qso-rx-kopf").textContent = kopf; $("qso-rx-text").textContent = text; }
      /* Sprachausgabe nur bei klarem Empfang einer neuen Meldung */
      if (S.ton && "speechSynthesis" in window) {
        var kat = hoer && hoer.text ? hoer.kat + "|" + hoer.text : "";
        if (kat !== rxWunsch) { rxWunsch = kat; rxSeit = now; }
        /* erst sprechen, wenn die Einstellung 300 ms stabil ist (kein Stottern beim Drehen) */
        if (kat !== rxSpeech && now - rxSeit > 300) {
          rxSpeech = kat;
          if (hoer && hoer.text) sprechen(hoer.text, hoer.seed, hoer); else sprechStopp();
        }
      }
    }

    /* Sprachausgabe: eine Frauen- und eine Männerstimme (Auswahl wird im Browser gemerkt), Text aufbereitet und in Sätzen */
    var stimmen = [], sprechId = 0;
    var FRAUEN = /anna|petra|marlene|vicki|katja|hedda|marie|helena|steffi|sabine|amala|seraphina|monika|elke|female|weiblich|grandma|flo\b|sandy|shelley/i;
    var MAENNER = /markus|yannick|viktor|stefan|conrad|jonas|martin|klaus|killian|florian|bernd|(^|\W)male(\W|$)|männlich|grandpa|eddy|reed|rocko/i;
    function geschlecht(v) { var n = v.name || ""; return FRAUEN.test(n) ? "w" : (MAENNER.test(n) ? "m" : "u"); }
    function qualiTag(v) { var u = (v.name || "") + " " + (v.voiceURI || ""); return /premium/i.test(u) ? "Premium" : (/enhanced|erweitert/i.test(u) ? "Erweitert" : (/compact|kompakt/i.test(u) ? "Kompakt" : "")); }
    function stimmenPunkte(v) {
      var p = 0, n = (v.name || "") + " " + (v.voiceURI || ""), l = (v.lang || "").replace("_", "-").toLowerCase();
      if (l === "de-ch") p += 30; else if (l === "de-de") p += 20; else if (l === "de-at") p += 10;
      if (/natural|neural|premium|enhanced|erweitert|online|siri/i.test(n)) p += 100;
      if (v.localService) p += 15;
      if (/compact|kompakt|espeak/i.test(n)) p -= 50;
      if (/grandma|grandpa|eddy|flo\b|reed|rocko|sandy|shelley/i.test(v.name || "")) p -= 40;
      if (v.default) p += 1;
      return p;
    }
    function merken(k, w) { try { if (w == null) return window.localStorage.getItem(k); window.localStorage.setItem(k, w); } catch (e) { /* egal */ } return null; }
    S.sw = merken("qso-stimme-w") || "auto"; S.sm = merken("qso-stimme-m") || "auto";
    function stimmenLaden() {
      var l = [];
      try { l = window.speechSynthesis.getVoices() || []; } catch (e) { l = []; }
      var gesehen = {};
      stimmen = l.filter(function (v) { return /^de([-_]|$)/i.test(v.lang || ""); });
      stimmen.sort(function (a, b) { return stimmenPunkte(b) - stimmenPunkte(a); });
      /* doppelte Einträge (gleicher Name, gleiche Sprache, gleiche Qualität) nur einmal zeigen */
      stimmen = stimmen.filter(function (v) { var k = v.name + "|" + v.lang + "|" + qualiTag(v); if (gesehen[k]) return false; gesehen[k] = 1; return true; });
      [["w", $("qso-stimme-w"), "sw"], ["m", $("qso-stimme-m"), "sm"]].forEach(function (x) {
        var g = x[0], sel = x[1], schluessel = x[2];
        if (!sel) return;
        var best = waehleStimme(g === "w", false, "auto");
        sel.innerHTML = "";
        var o = document.createElement("option"); o.value = "auto";
        o.textContent = best ? "Automatisch (" + best.name + ")" : "Automatisch (keine deutsche Stimme gefunden)";
        sel.appendChild(o);
        stimmen.forEach(function (v) {
          if (geschlecht(v) !== g && geschlecht(v) !== "u") return;
          var op = document.createElement("option"), q = qualiTag(v);
          op.value = v.voiceURI; op.textContent = v.name + " (" + v.lang + ")" + (q ? " " + q : ""); sel.appendChild(op);
        });
        sel.value = S[schluessel]; if (sel.value !== S[schluessel]) sel.value = "auto";
      });
    }
    /* Stimme für Frau (w = true) oder Mann: Auswahl, sonst beste passende. lokal = lokale Stimme bevorzugen (für Verzerrung) */
    function waehleStimme(w, lokal, wahl) {
      var gew = wahl != null ? wahl : (w ? S.sw : S.sm), i;
      if (gew && gew !== "auto") { for (i = 0; i < stimmen.length; i++) { if (stimmen[i].voiceURI === gew) return stimmen[i]; } }
      var g = w ? "w" : "m";
      var liste = stimmen.filter(function (v) { return geschlecht(v) === g; });
      if (!liste.length) liste = stimmen.filter(function (v) { return geschlecht(v) === "u"; });
      if (!liste.length) liste = stimmen;
      if (lokal) { for (i = 0; i < liste.length; i++) { if (liste[i].localService) return liste[i]; } }
      return liste[0] || null;
    }
    function sprechtext(t) {
      return t.replace(/…/g, " ")
        .replace(/\b73\b/g, "drei und siebzig").replace(/\b88\b/g, "acht und achtzig")
        .replace(/\bQ([A-Z]{2})\b/g, function (m, r) { return "Q " + r.split("").join(" "); })
        .replace(/\bCQ\b/g, "C Q").replace(/\bSSB\b/g, "S S B")
        .replace(/\bkHz\b/g, "Kilohertz").replace(/\bMHz\b/g, "Megahertz")
        .replace(/\s+/g, " ").trim();
    }
    function satzteile(t) {
      var out = [];
      (t.match(/[^.!?]+[.!?]*/g) || [t]).forEach(function (s) {
        s = s.trim(); if (!s) return;
        if (s.length <= 140) { out.push(s); return; }
        var akku = "";
        (s.match(/[^,]+,?/g) || [s]).forEach(function (k) {
          k = k.trim();
          if (akku && (akku + " " + k).length > 140) { out.push(akku); akku = k; } else { akku = akku ? akku + " " + k : k; }
        });
        if (akku) out.push(akku);
      });
      return out;
    }
    function sprechStopp() { sprechId++; try { window.speechSynthesis.cancel(); } catch (e) { /* egal */ } }
    function sprechen(text, seed, opt) {
      opt = opt || {};
      try {
        var syn = window.speechSynthesis, id = ++sprechId;
        syn.cancel();
        /* kurze Pause nach cancel(): sonst verschluckt Chrome manchmal den neuen Text */
        setTimeout(function () {
          if (id !== sprechId) return;
          var v = waehleStimme(opt.w !== false, opt.pitch != null), pitch = opt.pitch != null ? opt.pitch : 1;
          satzteile(sprechtext(text)).forEach(function (teil) {
            var u = new SpeechSynthesisUtterance(teil);
            u.lang = v ? v.lang : "de-DE"; if (v) u.voice = v;
            u.rate = (opt.rate || 0.9) * (v && /google/i.test(v.name || "") ? 0.85 : 1); u.pitch = Math.max(0.1, Math.min(2, pitch)); u.volume = S.lautstaerke * (opt.vol != null ? opt.vol : 1);
            syn.speak(u);
          });
        }, 60);
      } catch (e) { /* egal */ }
    }

    /* Rauschen */
    var audio = null;
    function tonEin() {
      if (window.GeraeteTon) window.GeraeteTon.ein(false);
      if (audio) { audio.ctx.resume && audio.ctx.resume(); return; }
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      var ctx = new AC(), len = ctx.sampleRate * 2, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
      for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      var src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
      var bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 1400; bp.Q.value = 0.5;
      var g = ctx.createGain(); g.gain.value = 0;
      src.connect(bp); bp.connect(g); g.connect(ctx.destination); src.start();
      audio = { ctx: ctx, g: g };
    }
    function tonAus() { if (window.GeraeteTon) window.GeraeteTon.aus(); if (audio) { audio.g.gain.value = 0; audio.ctx.suspend && audio.ctx.suspend(); } sprechStopp(); rxSpeech = ""; }

    /* Schleife */
    var zuletzt = 0;
    function schleife(now) {
      if (!root.isConnected) return;
      if (now - zuletzt > 30) {
        zuletzt = now;
        var res = empfang(now);
        var sAnz = res.s;
        S.zeigerZiel = gradFuerS(Math.min(12, sAnz <= 9 ? sAnz : 9 + (sAnz - 9) * 1.5));
        S.zeiger += (S.zeigerZiel - S.zeiger) * 0.25;
        zeiger.style.transform = "rotate(" + S.zeiger.toFixed(2) + "deg)";
        rxAnzeige(res, now);
        S.sNow = res.s;
        var gt = window.GeraeteTon, tx = !!(gt && gt.sendet());
        if (audio && S.ton) audio.g.gain.value = tx ? 0 : S.lautstaerke * (0.015 + 0.02 * Math.min(res.s, 9) / 9);
        if (gt && S.ton) gt.rx(S.lautstaerke * (0.015 + 0.02 * Math.min(res.s, 9) / 9));
      }
      requestAnimationFrame(schleife);
    }
    S.zeiger = gradFuerS(0);
    requestAnimationFrame(schleife);

    /* ----- QSO-Ablauf ----- */
    function meine() { return sauber(S.call); }
    function verlauf(wer, text) { S.task.verlauf.push({ wer: wer, text: text }); if (wer === "gegen") S.task.rxText = text; }

    function startAufgabe() {
      S.task = neueAufgabe(S.klasse, S.hinweis, S.szen);
      var t = S.task, st = t.station;
      if (t.typ !== "cq") t.rxText = "CQ CQ CQ, hier ist " + wort(st.call) + ", " + wort(st.call) + ", ruft CQ und hört. Kommen.";
      $("qso-aufgabe").textContent = aufgabenText(t);
      dialogZeichnen();
      logZeichnen();
    }

    function sendeCheck() {
      var t = S.task, f = frequenz(), b = BAENDER[S.band];
      if (f === null) return { ok: false, text: "Der Bandschalter steht auf " + b.name + ". Das ist kein Amateurfunkband.", zaehlt: false };
      if (!sendeBereichOk(S.klasse, f)) return { ok: false, text: "Mit der Klasse " + S.klasse + " darfst du auf " + kHz(f) + " kHz nicht senden. Wähle ein Band, das deine Klasse benutzen darf (siehe Frequenztabelle).", zaehlt: true };
      var m = MODEN[S.modus].id;
      if (m !== seitenband(f)) return { ok: false, text: "Betriebsart " + m + ": Die Gegenstation versteht dich nicht. Unterhalb von 10 MHz wird LSB benutzt, darüber USB.", zaehlt: false };
      if (t.station.f !== null && Math.abs(f - t.station.f) > 0.5) return { ok: false, text: "Du sendest auf " + kHz(f) + " kHz, die Gegenstation hört dich nicht. Stimme auf die Frequenz der Station ab (höchstens 0,5 kHz daneben).", zaehlt: false };
      return { ok: true };
    }

    function meldung(text, art) { var m = $("qso-meld"); if (m) { m.className = "qso-meld " + (art || ""); m.textContent = text; } }

    function dialogZeichnen() {
      var t = S.task, d = $("qso-dialog"), h = "";
      if (!t) { d.innerHTML = "<p class=\"qso-leer\">Noch keine Aufgabe. Drücke «Neue Aufgabe».</p>"; return; }
      var st = t.station, my = meine();
      h += '<div class="qso-verlauf">';
      t.verlauf.forEach(function (v) { h += '<div class="qso-zeile qso-' + v.wer + '"><span class="qso-wer">' + (v.wer === "du" ? "Du" : v.wer === "gegen" ? "Gegenstation" : "Hinweis") + '</span> ' + esc(v.text) + '</div>'; });
      h += '</div><div id="qso-meld" class="qso-meld"></div><div id="qso-schritt" class="qso-schritt"></div>';
      d.innerHTML = h;
      var box = d.querySelector("#qso-schritt");
      if (t.schritt === "frei") schrittWahl(box, "Du hast eine Frequenz eingestellt und eine Weile zugehört. Was sendest du als Erstes?", optionenFrei(), freiGefragt);
      else if (t.schritt === "cqruf") schrittWahl(box, "Auf der Frequenz kam keine Antwort. Wie rufst du CQ?", optionenCq(), cqGerufen);
      else if (t.schritt === "rufz") schrittRufz(box);
      else if (t.schritt === "suche" || t.schritt === "ruf1") schrittRuf(box);
      else if (t.schritt === "antwort1") schrittWahl(box, "Was sendest du als Antwort auf den CQ-Ruf?", optionenAntwort1(), function () { t.schritt = "log"; verlauf("gegen", gegenAntwort1()); dialogZeichnen(); });
      else if (t.schritt === "log") schrittLog(box);
      else if (t.schritt === "antwort2") schrittWahl(box, "Was sendest du jetzt? Lies den S-Wert am Messinstrument für deinen Rapport.", optionenAntwort2(), function () { if (t.typ === "cq") { t.schritt = "log"; verlauf("gegen", gegenAntwortCq()); } else { t.schritt = "schluss"; verlauf("gegen", gegenAntwort2()); } dialogZeichnen(); });
      else if (t.schritt === "schluss") schrittWahl(box, "Die Gegenstation will beenden. Was sendest du zum Schluss?", optionenSchluss(), function () { t.schritt = "fertig"; t.ende = new Date(); dialogZeichnen(); logZeichnen(); });
      else if (t.schritt === "fertig") {
        var ok = t.fehler === 0;
        box.innerHTML = '<div class="qso-fertig"><strong>QSO beendet.</strong> ' + (ok ? "Fehlerfrei, gut gemacht." : t.fehler + " Fehler. Versuche es mit einer neuen Aufgabe nochmals.") +
          (t.versuche ? " Sendeversuche ohne Verbindung: " + t.versuche + "." : "") + '</div>';
      }
    }

    /* ----- Szenario «CQ rufen» ----- */
    function optionenFrei() {
      var m = meine();
      return mischen([
        { ok: true, text: "QRL? Ist die Frequenz frei? Hier ist " + m + "." },
        { ok: false, text: "CQ CQ CQ, hier ist " + m + ", ruft CQ. Kommen.", warum: "Zuerst fragst du, ob die Frequenz frei ist. Sonst störst du vielleicht ein laufendes QSO, das du nicht hörst." },
        { ok: false, text: "QRZ? Hier ist " + m + ". Kommen.", warum: "QRZ? fragt, wer dich gerufen hat. Du willst aber wissen, ob die Frequenz frei ist (QRL?)." },
        { ok: false, text: "QRL? Ist die Frequenz frei? Kommen.", warum: "Dein Rufzeichen fehlt. Auch die Frage nach der Frequenz sendest du mit deinem Rufzeichen." }
      ]);
    }
    function freiGefragt() {
      var t = S.task, f = frequenz(), belegt = null;
      t.decoys.forEach(function (d) { if (Math.abs(f - d.f) <= 3) belegt = d; });
      if (belegt) {
        verlauf("gegen", "Besetzt. Hier ist " + wort(belegt.a) + ", die Frequenz ist in Gebrauch.");
      } else {
        t.freiF = f;
        verlauf("info", "Keine Antwort auf " + kHz(f) + " kHz. Die Frequenz scheint frei zu sein.");
        t.schritt = "cqruf";
      }
      dialogZeichnen();
      if (belegt) meldung("Die Frequenz ist besetzt. Suche eine andere Stelle im Band, höre zu und frage erneut.", "qso-bad");
    }
    function optionenCq() {
      var m = meine();
      return mischen([
        { ok: true, text: "CQ CQ CQ, hier ist " + m + ", " + m + ", ruft CQ und hört. Kommen." },
        { ok: false, text: "CQ CQ CQ, ruft CQ und hört. Kommen.", warum: "Dein Rufzeichen fehlt. Ein CQ-Ruf ohne Rufzeichen ist unzulässig und nutzlos." },
        { ok: false, text: "QRZ? Hier ist " + m + ". Kommen.", warum: "QRZ? ist keine Einladung zum Gespräch. Mit CQ lädst du alle Stationen zum Antworten ein." },
        { ok: false, text: "CQ CQ CQ, hier ist " + m + ". Ende.", warum: "«Ende» heisst, du hörst nicht mehr zu. Beim CQ-Ruf schliesst du mit «Kommen» oder «und hört»." }
      ]);
    }
    function cqGerufen() {
      var t = S.task, f = frequenz(), m = meine(), st = t.station;
      if (t.freiF === null || Math.abs(f - t.freiF) > 0.5) {
        t.fehler++; t.verlauf.pop(); t.schritt = "frei"; t.freiF = null;
        dialogZeichnen();
        meldung("Du hast die Frequenz gewechselt, nachdem du gefragt hast. Auf der neuen Frequenz musst du wieder fragen, ob sie frei ist.", "qso-bad");
        return;
      }
      st.f = f; t.aktiv = true;
      t.rxText = wort(m) + ", hier ist " + wort(st.call) + ", " + wort(st.call) + ". Kommen.";
      verlauf("gegen", t.rxText);
      t.schritt = "rufz";
      dialogZeichnen();
    }
    function schrittRufz(box) {
      var t = S.task;
      box.innerHTML = '<p><strong>Schritt: Wer antwortet?</strong> Eine Station hat auf deinen CQ-Ruf geantwortet. Schreibe ihr Rufzeichen auf. Der S-Wert auf deinem Instrument gibt dir später den Rapport.</p>' +
        '<label class="qso-eing">Rufzeichen der Station <input id="qso-rz" type="text" maxlength="8" autocomplete="off" spellcheck="false"></label> ' +
        '<button type="button" class="md-button" id="qso-rz-ok">Prüfen</button>';
      var inp = box.querySelector("#qso-rz");
      function pruef() {
        if (sauber(inp.value) === sauber(t.station.call)) { verlauf("info", "Gehört: Antwort von " + t.station.call + "."); t.schritt = "antwort2"; dialogZeichnen(); }
        else {
          t.fehler++;
          var fg = fremdGespraech(inp.value);
          meldung(fg ? "Das Rufzeichen gehört zu einem anderen Gespräch (" + fg.a + " und " + fg.b + "). Auf deinen CQ-Ruf hat eine andere Station geantwortet. Höre auf ihr Rufzeichen, nach «hier ist»."
            : "Das stimmt nicht. Übersetze die Wörter mit dem Buchstabieralphabet in Buchstaben und Ziffern.", "qso-bad");
        }
      }
      box.querySelector("#qso-rz-ok").addEventListener("click", pruef);
      inp.addEventListener("keydown", function (e) { if (e.key === "Enter") pruef(); });
    }
    function gegenAntwortCq() {
      var t = S.task, st = t.station, m = meine();
      t.rsMir = st.rstMein;
      return wort(m) + ", hier ist " + wort(st.call) + ". Danke für deinen Rapport. Dein Rapport ist " + rsWort(t.rsMir) + ". Mein Name ist " + st.name + ", mein QTH ist " + st.qth + ". " +
        wort(m) + ", hier ist " + wort(st.call) + ", kommen.";
    }

    /* Gehört das eingegebene Rufzeichen zu einem Fremdgespräch auf dem Band? Dann erklärt der Hinweis, warum es nicht die gesuchte Station ist */
    function fremdGespraech(eingabe) {
      var e = sauber(eingabe), t = S.task, hit = null;
      if (e.length < 4) return null;
      t.decoys.forEach(function (d) { if (!hit && (e.indexOf(sauber(d.a)) >= 0 || e.indexOf(sauber(d.b)) >= 0 || sauber(d.a).indexOf(e) === 0 || sauber(d.b).indexOf(e) === 0)) hit = d; });
      return hit;
    }
    function schrittRuf(box) {
      var t = S.task;
      box.innerHTML = '<p><strong>Schritt 1: Station finden.</strong> Wenn du die CQ-Station klar hörst, schreibe ihr Rufzeichen auf (das Buchstabieralphabet siehst du im Empfangsfenster).</p>' +
        '<label class="qso-eing">Rufzeichen der CQ-Station <input id="qso-rz" type="text" maxlength="8" autocomplete="off" spellcheck="false"></label> ' +
        '<button type="button" class="md-button" id="qso-rz-ok">Prüfen</button>';
      var inp = box.querySelector("#qso-rz");
      function pruef() {
        if (sauber(inp.value) === sauber(t.station.call)) { verlauf("info", "Gehört: CQ-Ruf von " + t.station.call + "."); t.schritt = "antwort1"; dialogZeichnen(); }
        else {
          t.fehler++;
          var fg = fremdGespraech(inp.value);
          meldung(fg ? "Das Rufzeichen gehört zu einem laufenden Gespräch zwischen " + fg.a + " und " + fg.b + ". Das ist kein CQ-Ruf. Die gesuchte Station ruft «CQ». Stimme weiter ab."
            : "Das stimmt nicht. Höre nochmals genau hin und übersetze die Wörter mit dem Buchstabieralphabet in Buchstaben und Ziffern.", "qso-bad");
        }
      }
      box.querySelector("#qso-rz-ok").addEventListener("click", pruef);
      inp.addEventListener("keydown", function (e) { if (e.key === "Enter") pruef(); });
    }

    function schrittWahl(box, frage, opts, weiter) {
      var t = S.task;
      var h = '<p><strong>' + esc(frage) + '</strong></p><div class="qso-opts-liste">';
      opts.forEach(function (o, i) { h += '<button type="button" class="qso-opt" data-i="' + i + '">' + esc(o.text) + '</button>'; });
      box.innerHTML = h + '</div>';
      box.querySelectorAll(".qso-opt").forEach(function (bn) {
        bn.addEventListener("click", function () {
          var o = opts[+bn.getAttribute("data-i")];
          var c = sendeCheck();
          if (!c.ok) { if (c.zaehlt) t.fehler++; else t.versuche++; meldung(c.text, "qso-bad"); return; }
          if (o.ok) { verlauf("du", o.text); if (S.ton && window.GeraeteTon) window.GeraeteTon.burst(1.6); weiter(); }
          else { t.fehler++; bn.disabled = true; bn.classList.add("qso-falsch"); meldung("Nicht richtig: " + o.warum, "qso-bad"); }
        });
      });
    }

    function optionenAntwort1() {
      var t = S.task, c = t.station.call, m = meine();
      return mischen([
        { ok: true, text: c + ", hier ist " + m + ", " + m + ". Kommen." },
        { ok: false, text: "CQ CQ CQ, hier ist " + m + ", ruft CQ. Kommen.", warum: "Die Station ruft schon CQ. Du antwortest mit ihrem Rufzeichen, nicht mit einem neuen CQ-Ruf." },
        { ok: false, text: "QRZ? Hier ist " + m + ". Kommen.", warum: "QRZ heisst «Von wem werde ich gerufen?». Du hast aber eine CQ-Station gehört." },
        { ok: false, text: c + ", wie ist dein QTH? Kommen.", warum: "Zuerst nennst du dein eigenes Rufzeichen, sonst weiss die Station nicht, wer sie ruft." }
      ]);
    }
    function gegenAntwort1() {
      var t = S.task, st = t.station, m = meine();
      t.rsMir = st.rstMein;   /* Rapport, den die Gegenstation dir gibt */
      return wort(m) + ", hier ist " + wort(st.call) + ". Guten Tag und danke für den Anruf. Dein Rapport ist " + rsWort(t.rsMir) + ". Mein Name ist " + st.name +
        ", mein QTH ist " + st.qth + ". Wie hörst du mich? " + wort(m) + ", hier ist " + wort(st.call) + ", kommen.";
    }

    function schrittLog(box) {
      var t = S.task;
      box.innerHTML = '<p><strong>Schritt 2: Logbuch.</strong> Schreibe auf, was die Gegenstation gesagt hat.</p>' +
        '<div class="qso-felder">' +
        '<label>Rapport für dich <input id="qso-l-rs" type="text" maxlength="3" inputmode="numeric" autocomplete="off" placeholder="z. B. 59"></label>' +
        '<label>Name <input id="qso-l-name" type="text" maxlength="20" autocomplete="off"></label>' +
        '<label>QTH <input id="qso-l-qth" type="text" maxlength="24" autocomplete="off"></label>' +
        '</div><button type="button" class="md-button" id="qso-l-ok">Eintragen</button>';
      box.querySelector("#qso-l-ok").addEventListener("click", function () {
        var rs = box.querySelector("#qso-l-rs").value.replace(/[^0-9]/g, ""), nm = sauber(box.querySelector("#qso-l-name").value), qt = sauber(box.querySelector("#qso-l-qth").value);
        var fehl = [];
        if (rs !== t.rsMir) fehl.push("Rapport");
        if (nm !== sauber(t.station.name)) fehl.push("Name");
        if (qt !== sauber(t.station.qth)) fehl.push("QTH");
        if (fehl.length) { t.fehler++; meldung("Noch nicht richtig: " + fehl.join(", ") + ". Lies die Meldung der Gegenstation oben nochmals genau.", "qso-bad"); }
        else { verlauf("info", "Logbuch ausgefüllt: Rapport " + rsText(t.rsMir) + ", " + t.station.name + ", " + t.station.qth + ".");
          if (t.typ === "cq") { verlauf("gegen", gegenAntwort2()); t.schritt = "schluss"; } else t.schritt = "antwort2";
          dialogZeichnen(); }
      });
    }

    function optionenAntwort2() {
      var t = S.task, c = t.station.call, m = meine(), richtig = rsAusS(t.station.s);
      t.rsGeg = richtig;
      var falsche = mischen(["59", "57", "55", "53", "51", "33"].filter(function (x) { return Math.abs(+x[1] - +richtig[1]) >= 2; })).slice(0, 2);
      var kern = function (rs) { return c + ", hier ist " + m + ". Danke für den Anruf, dein Rapport ist " + rsText(rs) + ". Mein Name ist " + S.name + ", mein QTH ist " + S.qth + ". Zurück zu dir. " + c + ", hier ist " + m + ", kommen."; };
      return mischen([
        { ok: true, text: kern(richtig) },
        { ok: false, text: kern(falsche[0]), warum: "Dein Rapport passt nicht zum S-Meter. Die erste Ziffer ist die Lesbarkeit (5 = gut verständlich), die zweite der S-Wert, den dein Instrument anzeigt." },
        { ok: false, text: kern(falsche[1]), warum: "Dein Rapport passt nicht zum S-Meter. Die zweite Ziffer ist der S-Wert, den dein Instrument anzeigt." },
        { ok: false, text: c + ", danke, dein Rapport ist " + rsText(richtig) + ". Mein Name ist " + S.name + ", mein QTH ist " + S.qth + ". Kommen.", warum: "Dein eigenes Rufzeichen fehlt. Du musst dich immer mit deinem Rufzeichen melden." }
      ]);
    }
    function gegenAntwort2() {
      var t = S.task, st = t.station, m = meine();
      return wort(m) + ", hier ist " + wort(st.call) + ". Alles klar, vielen Dank für den Rapport " + rsWort(t.rsGeg) + " und für Name und QTH. Ich beende das QSO. Danke, 73 und alles Gute. " + wort(m) + ", hier ist " + wort(st.call) + ", Ende.";
    }
    function optionenSchluss() {
      var t = S.task, c = t.station.call, m = meine();
      return mischen([
        { ok: true, text: c + ", hier ist " + m + ". Danke für das QSO, 73 und alles Gute. Ende." },
        { ok: false, text: "Danke, 73, Ende.", warum: "Beide Rufzeichen fehlen. Auch zum Schluss nennst du die Rufzeichen." },
        { ok: false, text: "CQ CQ CQ, hier ist " + m + ", ruft CQ. Kommen.", warum: "Das QSO ist noch nicht beendet. Verabschiede dich mit Rufzeichen und 73." },
        { ok: false, text: c + ", hier ist " + m + ". QRZ? Kommen.", warum: "QRZ? fragt nach einem unbekannten Anrufer. Die Gegenstation hat sich schon verabschiedet." }
      ]);
    }

    function logZeichnen() {
      var t = S.task, l = $("qso-log");
      if (!t || t.schritt !== "fertig") { l.innerHTML = ""; return; }
      var f = t.station.f, p = function (n) { return (n < 10 ? "0" : "") + n; }, e = t.ende || new Date();
      l.innerHTML = '<h4>Logbucheintrag</h4><table class="qso-tab"><thead><tr><th>Datum</th><th>UTC</th><th>Band</th><th>Frequenz</th><th>Betriebsart</th><th>Gegenstation</th><th>Rapport gesendet</th><th>Rapport erhalten</th><th>Name</th><th>QTH</th></tr></thead><tbody><tr>' +
        '<td>' + e.getUTCFullYear() + '-' + p(e.getUTCMonth() + 1) + '-' + p(e.getUTCDate()) + '</td><td>' + p(e.getUTCHours()) + ':' + p(e.getUTCMinutes()) + '</td><td>' + esc(t.band.name) + '</td><td>' + kHz(f) + ' kHz</td><td>' + seitenband(f) +
        '</td><td>' + esc(t.station.call) + '</td><td>' + rsText(t.rsGeg) + '</td><td>' + rsText(t.rsMir) + '</td><td>' + esc(t.station.name) + '</td><td>' + esc(t.station.qth) + '</td></tr></tbody></table>';
    }

    /* ----- Bedienelemente ausserhalb des Fotos ----- */
    $("qso-klasse").addEventListener("change", function (e) { S.klasseWahl = e.target.value; klasseAnpassen(); });
    $("qso-szen").addEventListener("change", function (e) { S.szen = e.target.value; });
    $("qso-call").addEventListener("input", function (e) { S.call = e.target.value.toUpperCase(); });
    $("qso-name").addEventListener("input", function (e) { S.name = e.target.value; });
    $("qso-qth").addEventListener("input", function (e) { S.qth = e.target.value; });
    $("qso-hilfe").addEventListener("change", function (e) { S.hilfe = e.target.checked; zeichne(); });
    $("qso-hinweis").addEventListener("change", function (e) { S.hinweis = e.target.checked; if (S.task && S.task.schritt === "suche") { S.task.hinweis = S.hinweis; $("qso-aufgabe").textContent = aufgabenText(S.task); } });
    $("qso-nochmals").addEventListener("click", function () {
      var h = S.hoerAkt, r = $("qso-rx-kopf");
      if (!("speechSynthesis" in window)) { return; }
      if (!S.ton) { r.textContent = "Schalte oben «Ton» ein, um die Station zu hören."; rxLetzt = ""; return; }
      if (h && h.text) sprechen(h.text, h.seed, h); else { r.textContent = "Keine Station hörbar. Stimme zuerst auf eine Station ab."; rxLetzt = ""; }
    });
    $("qso-ton").addEventListener("change", function (e) { S.ton = e.target.checked; if (S.ton) tonEin(); else tonAus(); });
    $("qso-vol").addEventListener("input", function (e) { S.lautstaerke = e.target.value / 100; afZeichnen(); });
    if ("speechSynthesis" in window) {
      stimmenLaden();
      if (window.speechSynthesis.addEventListener) window.speechSynthesis.addEventListener("voiceschanged", stimmenLaden);
      else window.speechSynthesis.onvoiceschanged = stimmenLaden;
      $("qso-stimme-w").addEventListener("change", function (e) { S.sw = e.target.value; merken("qso-stimme-w", S.sw); });
      $("qso-stimme-m").addEventListener("change", function (e) { S.sm = e.target.value; merken("qso-stimme-m", S.sm); });
      var tTest = 0, vzTest = 0, vzListe = [
        { n: "falsches Seitenband", o: { pitch: 1.45, rate: 1.1, vol: 1 } },
        { n: "leicht verstimmt, zu hoch", o: { pitch: 1.15, rate: 0.9, vol: 1 } },
        { n: "leicht verstimmt, zu tief", o: { pitch: 0.85, rate: 0.9, vol: 1 } },
        { n: "stark verstimmt, schwach", o: { pitch: 1.3, rate: 0.95, vol: 0.5, luecke: 0.35 } }
      ];
      $("qso-stimme-test").addEventListener("click", function () {
        stimmenLaden();
        var w = tTest % 2 === 0; tTest++;
        sprechen("CQ CQ CQ, hier ist " + wort(w ? "HB9TRN" : "HB9TRM") + ", ruft CQ und hört. Kommen. Dein Rapport ist " + rsWort("59") + ". Vielen Dank für das QSO, 73.", 3, { w: w });
        $("qso-stimme-test").textContent = "Stimme testen (" + (w ? "Frau" : "Mann") + ")";
      });
      $("qso-verz-test").addEventListener("click", function () {
        stimmenLaden();
        var e = vzListe[vzTest % vzListe.length], w = vzTest % 2 === 0; vzTest++;
        var t = "CQ CQ CQ, hier ist " + wort("HB9TRN") + ", ruft CQ und hört. Kommen.";
        sprechen(e.o.luecke ? luecken(t, e.o.luecke, 7) : t, 3, { pitch: e.o.pitch, rate: e.o.rate, vol: e.o.vol, w: w });
        $("qso-verz-test").textContent = "Verzerrung testen (" + e.n + ")";
      });
    } else {
      $("qso-verz-test").disabled = true;
      $("qso-stimme-w").disabled = true; $("qso-stimme-m").disabled = true; $("qso-stimme-test").disabled = true;
      $("qso-stimme-test").title = "Dein Browser hat keine Sprachausgabe.";
    }
    $("qso-neu").addEventListener("click", function () {
      if (!sauber(S.call)) { S.call = "HB9XYZ"; $("qso-call").value = S.call; }
      startAufgabe();
    });
    root.querySelectorAll(".qso-btn").forEach(function (bn) { bn.addEventListener("click", function () { stimme(parseFloat(bn.getAttribute("data-d"))); }); });

    zeichne();
    dialogZeichnen();
    $("qso-aufgabe").textContent = "Drücke «Neue Aufgabe», um zu beginnen.";
    window.__qso = { S: S, neueAufgabe: neueAufgabe, stimme: stimme };
  }

  init();
  if (typeof document$ !== "undefined") { document$.subscribe(init); }
})();
