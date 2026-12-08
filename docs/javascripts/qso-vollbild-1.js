/* SPDX-FileCopyrightText: FerienBSD aka Marcel Sauder
   SPDX-License-Identifier: GPL-3.0-only */
/* Vollbild-Ansicht des QSO-Trainers: ordnet die vom Trainer (qso-1.js) erzeugten Elemente neu an
   (Gerät oben fest, Einstellungen im Menü, Konversation darunter) und schaltet die Reiter um.
   Reines Layout, keine neue Funktion. Es wird nichts gespeichert oder gesendet. */
(function () {
  "use strict";

  function mk(tag, cls) { var e = document.createElement(tag); if (cls) e.className = cls; return e; }

  function layout(root, versuche) {
    var q = root.querySelector(".qso");
    if (!q) { if (versuche > 0) setTimeout(function () { layout(root, versuche - 1); }, 50); return; }
    if (q.getAttribute("data-qv")) return;
    q.setAttribute("data-qv", "1");
    q.classList.add("qv");
    var $ = function (id) { return q.querySelector("#" + id); };
    var lab = function (id) { return $(id).closest("label"); };

    var leiste = mk("div", "qv-leiste");
    leiste.appendChild(lab("qso-szen"));
    leiste.appendChild($("qso-neu"));

    var menue = mk("div", "qv-menue");
    var sum = mk("button", "qv-menue-btn"); sum.type = "button"; sum.textContent = "Einstellungen";
    sum.setAttribute("aria-expanded", "false"); sum.setAttribute("aria-controls", "qv-menue-box");
    var box = mk("div", "qv-menue-box"); box.id = "qv-menue-box"; box.hidden = true;
    ["qso-klasse", "qso-call", "qso-name", "qso-qth"].forEach(function (id) { box.appendChild(lab(id)); });
    box.appendChild(mk("hr", "qv-trenner"));
    ["qso-hilfe", "qso-hinweis", "qso-ton"].forEach(function (id) { box.appendChild(lab(id)); });
    ["qso-stimme-w", "qso-stimme-m"].forEach(function (id) { box.appendChild(lab(id)); });
    ["qso-stimme-test", "qso-verz-test"].forEach(function (id) { box.appendChild($(id)); });
    menue.appendChild(sum); menue.appendChild(box);
    leiste.appendChild(menue);
    function auf(an) { box.hidden = !an; sum.setAttribute("aria-expanded", an ? "true" : "false"); }
    sum.addEventListener("click", function () { auf(box.hidden); });

    var geraet = mk("div", "qv-geraet");
    geraet.appendChild($("qso-panel"));
    geraet.appendChild(q.querySelector(".qso-bedien"));

    var unten = mk("div", "qv-unten");
    ["qso-aufgabe", "qso-hilfetext"].forEach(function (id) { unten.appendChild($(id)); });
    unten.appendChild(q.querySelector(".qso-rx"));
    ["qso-dialog", "qso-log"].forEach(function (id) { unten.appendChild($(id)); });

    q.querySelectorAll(".qso-opts").forEach(function (o) { o.remove(); });
    q.appendChild(leiste); q.appendChild(geraet); q.appendChild(unten);

    /* Menü schliessen: Klick daneben oder Escape */
    document.addEventListener("click", function (e) { if (!box.hidden && !menue.contains(e.target)) auf(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !box.hidden) { auf(false); sum.focus(); } });
  }

  function reiter(seite) {
    if (seite.getAttribute("data-qv-reiter")) return;
    seite.setAttribute("data-qv-reiter", "1");
    var tabs = [].slice.call(seite.querySelectorAll(".qv-reiter-btn"));
    function wahl(t, fokus) {
      tabs.forEach(function (b) {
        var an = b === t;
        b.setAttribute("aria-selected", an ? "true" : "false");
        b.tabIndex = an ? 0 : -1;
        document.getElementById(b.getAttribute("aria-controls")).hidden = !an;
      });
      if (fokus) t.focus();
    }
    tabs.forEach(function (b, i) {
      b.addEventListener("click", function () { wahl(b); });
      b.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") { e.preventDefault(); wahl(tabs[(i + 1) % tabs.length], true); }
        if (e.key === "ArrowLeft") { e.preventDefault(); wahl(tabs[(i + tabs.length - 1) % tabs.length], true); }
      });
    });
    if (location.hash === "#abstimmung") wahl(tabs[1]);
    if (location.hash === "#dialoge") wahl(tabs[2]);
  }

  function start() {
    var seite = document.getElementById("qv-seite");
    if (!seite) return;
    reiter(seite);
    var root = document.getElementById("qsotrainer");
    if (root && root.getAttribute("data-vollbild") === "1") layout(root, 40);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  if (typeof document$ !== "undefined" && document$.subscribe) document$.subscribe(start);
})();
