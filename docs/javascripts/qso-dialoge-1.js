/* SPDX-FileCopyrightText: FerienBSD aka Marcel Sauder
   SPDX-License-Identifier: GPL-3.0-only */
/* Übungsdialoge für den QSO-Trainer. Zeigt die Dialoge (Deutsch und Englisch) aus assets/data/qso-dialoge.json und filtert sie
   nach Sprache, Gerät (Fähigkeiten), Klasse, Typ und Band. Alle Rufzeichen, Namen und Orte sind frei erfunden.
   Es wird nichts gespeichert oder gesendet. */
(function () {
  "use strict";
  /* Fähigkeiten der Geräte (wird später in die Gerätedatei verschoben, siehe Pflichtenheft B4) */
  var GERAETE = {
    ft101e: { name: "FT-101E", baender: ["160 m", "80 m", "40 m", "20 m", "15 m", "10 m"], modi: ["LSB", "USB", "AM", "CW"] },
    alle: { name: "Alle Dialoge (kein Gerätefilter)", baender: null, modi: null }
  };
  var HB3_BAENDER = ["160 m", "80 m", "15 m", "10 m", "2 m", "70 cm"];
  var BAND_ORDER = ["160 m", "80 m", "60 m", "40 m", "20 m", "17 m", "15 m", "12 m", "10 m", "6 m", "2 m", "70 cm"];

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function mk(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }

  function start() {
    var root = document.getElementById("qsodialoge");
    if (!root || root.getAttribute("data-init")) return;
    root.setAttribute("data-init", "1");
    var sc = document.querySelector('script[src*="qso-dialoge-1.js"]');
    var url = sc ? sc.src.replace(/javascripts\/qso-dialoge-1\.js.*$/, "assets/data/qso-dialoge.json?v=1.85") : "qso-dialoge.json";
    root.innerHTML = '<p class="qd-leer">Dialoge werden geladen …</p>';
    fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (daten) { bauen(root, daten); })
      .catch(function () { root.innerHTML = '<p class="qd-leer">Die Dialoge konnten nicht geladen werden.</p>'; });
  }

  function bauen(root, daten) {
    var alle = daten.dialoge, S = { geraet: "ft101e", klasse: "HB9", typ: "", band: "", nr: null, de: true, en: true };
    root.innerHTML =
      '<div class="qd">' +
      '<div class="qd-opts">' +
      '<label>Gerät <select id="qd-geraet"></select></label>' +
      '<label>Klasse <select id="qd-klasse"><option value="HB9">HB9</option><option value="HB3">HB3</option></select></label>' +
      '<label>Typ <select id="qd-typ"><option value="">alle</option><option value="frei">freies QSO</option><option value="contest">Contest</option><option value="relais">Relais</option></select></label>' +
      '<label>Band <select id="qd-band"></select></label>' +
      '<label><input type="checkbox" id="qd-de" checked> Deutsch</label>' +
      '<label><input type="checkbox" id="qd-en" checked> Englisch</label>' +
      '</div>' +
      '<p class="qd-zahl" id="qd-zahl" aria-live="polite"></p>' +
      '<div class="qd-spalten"><ul class="qd-liste" id="qd-liste"></ul><div class="qd-text" id="qd-text"></div></div>' +
      '<p class="qd-hinweis">' + esc(daten._meta.hinweis) + '</p>' +
      '</div>';
    var $ = function (id) { return root.querySelector("#" + id); };
    var selG = $("qd-geraet"); Object.keys(GERAETE).forEach(function (k) { var o = mk("option", null, GERAETE[k].name); o.value = k; selG.appendChild(o); });
    var baender = BAND_ORDER.filter(function (b) { return alle.some(function (d) { return d.band === b; }); });
    var selB = $("qd-band"); var o0 = mk("option", null, "alle"); o0.value = ""; selB.appendChild(o0);
    baender.forEach(function (b) { var o = mk("option", null, b); o.value = b; selB.appendChild(o); });

    function passtSprache(d) { return (d.sprache || "de") === "en" ? S.en : S.de; }
    function passtGeraet(d) { var g = GERAETE[S.geraet]; return !g.baender || (g.baender.indexOf(d.band) >= 0 && g.modi.indexOf(d.modus) >= 0); }
    function passtKlasse(d) { return S.klasse === "HB9" || HB3_BAENDER.indexOf(d.band) >= 0; }
    function liste() {
      var pool = alle.filter(passtSprache), gerät = pool.filter(passtGeraet), vis = gerät.filter(function (d) { return passtKlasse(d) && (!S.typ || d.typ === S.typ) && (!S.band || d.band === S.band); });
      $("qd-zahl").textContent = vis.length + " von " + pool.length + " Dialogen. " + (GERAETE[S.geraet].baender ? gerät.length + " passen zum " + GERAETE[S.geraet].name + " (" + GERAETE[S.geraet].baender[0].replace(" m", "") + " bis " + GERAETE[S.geraet].baender[GERAETE[S.geraet].baender.length - 1] + ", " + GERAETE[S.geraet].modi.join(", ") + ")." : "");
      var ul = $("qd-liste"); ul.innerHTML = "";
      vis.forEach(function (d) {
        var li = mk("li"), bt = mk("button", "qd-eintrag" + (d.nr === S.nr ? " qd-aktiv" : ""));
        bt.type = "button"; bt.innerHTML = '<span class="qd-nr">' + (d.nr < 10 ? "0" : "") + d.nr + '</span> <strong>' + esc(d.band) + ' · ' + esc(d.modus) + '</strong> · ' + esc(d.titel) + ' <span class="qd-tag">' + esc(d.typ) + '</span> <span class="qd-tag">' + ((d.sprache || "de") === "en" ? "EN" : "DE") + '</span>';
        bt.addEventListener("click", function () { S.nr = d.nr; liste(); zeigen(); });
        li.appendChild(bt); ul.appendChild(li);
      });
      if (!vis.length) ul.innerHTML = '<li class="qd-leer">Kein Dialog passt zu diesen Einstellungen.</li>';
      if (S.nr != null && !vis.some(function (d) { return d.nr === S.nr; })) { S.nr = null; zeigen(); }
    }
    function zeigen() {
      var t = $("qd-text"); t.innerHTML = "";
      var d = alle.filter(function (x) { return x.nr === S.nr; })[0];
      if (!d) { t.appendChild(mk("p", "qd-leer", "Wähle links einen Dialog.")); return; }
      t.appendChild(mk("h4", null, d.nr + ". " + d.band + " · " + d.modus + " · " + d.titel));
      d.zeilen.forEach(function (z) {
        var p = mk("p", z.hinweis ? "qd-info" : "qd-zeile");
        if (z.hinweis) p.textContent = z.hinweis; else p.innerHTML = '<strong>' + esc(z.wer) + ':</strong> ' + esc(z.text);
        t.appendChild(p);
      });
    }
    selG.addEventListener("change", function () { S.geraet = selG.value; liste(); });
    $("qd-klasse").addEventListener("change", function (e) { S.klasse = e.target.value; liste(); });
    $("qd-typ").addEventListener("change", function (e) { S.typ = e.target.value; liste(); });
    selB.addEventListener("change", function () { S.band = selB.value; liste(); });
    $("qd-de").addEventListener("change", function (e) { S.de = e.target.checked; liste(); });
    $("qd-en").addEventListener("change", function (e) { S.en = e.target.checked; liste(); });
    liste(); zeigen();
    window.__qd = { S: S, liste: liste };
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  if (typeof document$ !== "undefined" && document$.subscribe) document$.subscribe(start);
})();
