/* SPDX-FileCopyrightText: Marcel Sauder aka FerienBSD
   SPDX-License-Identifier: GPL-3.0-only */
/* Gerätegeräusche für QSO-Trainer und Abstimmübung (Web Audio, alles synthetisch, nichts wird gespeichert).
   Empfang: Rauschen mit Knistern (atmosphärische Störungen). Senden: Relaisklick und Netzbrummen, Rauschen aus.
   Das Brummen ist ein Annäherungsklang (50 und 100 Hz plus Oberwellen, weil Handy- und Laptoplautsprecher
   tiefe Töne kaum wiedergeben), kein Mitschnitt eines echten Gerätes. */
(function () {
  "use strict";
  var CFG = { rauschen: 1, knistern: 1.5, relais: 2.2, brumm: 5, haeufig: 2 }; /* Faktoren zum Einstellen der Lautstärken */
  var A = null, an = false, sendet = false, knisterT = 0, pegel = 0;

  function rauschBuffer(ctx) {
    var len = ctx.sampleRate * 2, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  }

  function init(bett) {
    if (A) { A.ctx.resume && A.ctx.resume(); return; }
    var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    var ctx = new AC(), buf = rauschBuffer(ctx), master = ctx.createGain();
    master.gain.value = 0.8; master.connect(ctx.destination);
    A = { ctx: ctx, buf: buf, master: master, bett: !!bett };
    /* Rauschbett (nur wenn der Aufrufer kein eigenes Rauschen hat) */
    var src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
    var bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 1400; bp.Q.value = 0.5;
    A.rxG = ctx.createGain(); A.rxG.gain.value = 0;
    src.connect(bp); bp.connect(A.rxG); A.rxG.connect(master); src.start();
    /* Brummen: 50 Hz, 100 Hz (stärkster Anteil bei belastetem Trafo), 150 und 200 Hz hörbar auf kleinen Lautsprechern */
    A.txG = ctx.createGain(); A.txG.gain.value = 0; A.txG.connect(master);
    [[50, 0.5], [100, 1], [150, 0.45], [200, 0.3]].forEach(function (p) {
      var o = ctx.createOscillator(); o.type = "triangle"; o.frequency.value = p[0];
      var g = ctx.createGain(); g.gain.value = p[1] * 0.12;
      o.connect(g); g.connect(A.txG); o.start();
    });
    /* leises Netzsurren aus Rauschen */
    var s2 = ctx.createBufferSource(); s2.buffer = buf; s2.loop = true;
    var lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 300;
    var g2 = ctx.createGain(); g2.gain.value = 0.25;
    s2.connect(lp); lp.connect(g2); g2.connect(A.txG); s2.start();
    knistern();
  }

  /* kurzer Rauschimpuls: Hüllkurve in Sekunden, Filter hoch (Knacken) oder tief (Relais) */
  function impuls(dauer, pegelWert, filterTyp, freq) {
    if (!A) return;
    var ctx = A.ctx, t = ctx.currentTime, s = ctx.createBufferSource(); s.buffer = A.buf;
    var f = ctx.createBiquadFilter(); f.type = filterTyp; f.frequency.value = freq;
    var g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(pegelWert, t + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dauer);
    s.connect(f); f.connect(g); g.connect(A.master); s.start(t, Math.random()); s.stop(t + dauer + 0.02);
  }
  function relais() { impuls(0.012, 0.35 * CFG.relais, "lowpass", 3500); setTimeout(function () { impuls(0.02, 0.2 * CFG.relais, "lowpass", 2000); }, 35); }

  /* Knistern zu zufälligen Zeiten, nur im Empfang */
  function knistern() {
    clearTimeout(knisterT);
    if (!A) return;
    knisterT = setTimeout(function () {
      if (an && !sendet && pegel > 0) {
        var n = 1 + Math.floor(Math.random() * 3);
        for (var i = 0; i < n; i++) setTimeout(function () { impuls(0.01 + Math.random() * 0.05, Math.min(0.9, CFG.knistern * pegel * (6 + Math.random() * 10)), "highpass", 600 + Math.random() * 1500); }, i * (20 + Math.random() * 60));
      }
      knistern();
    }, (700 + Math.random() * 3500) / Math.max(0.1, CFG.haeufig));
  }

  window.GeraeteTon = {
    cfg: CFG,
    /* bett true: eigenes Rauschbett, false: Aufrufer hat schon Rauschen (nur Knistern und Sender) */
    ein: function (bett) { an = true; init(bett); },
    aus: function () { an = false; sendet = false; if (A) { A.rxG.gain.value = 0; A.txG.gain.value = 0; A.ctx.suspend && A.ctx.suspend(); } },
    /* Empfangspegel in Gain-Einheiten (etwa 0,015 bis 0,05), steuert Rauschbett und Knistern */
    rx: function (p) { pegel = p; if (A && A.bett && an) A.rxG.gain.setTargetAtTime(sendet ? 0 : p * CFG.rauschen, A.ctx.currentTime, 0.05); },
    /* Senden ein oder aus, last 0 bis 1 macht das Brummen etwas lauter */
    tx: function (ein, last) {
      if (!A || !an) { sendet = !!ein; return; }
      var t = A.ctx.currentTime;
      if (ein !== sendet) { relais(); sendet = ein; if (A.bett) A.rxG.gain.setTargetAtTime(ein ? 0 : pegel * CFG.rauschen, t, 0.03); }
      A.txG.gain.setTargetAtTime(ein ? CFG.brumm * (0.12 + 0.2 * Math.max(0, Math.min(1, last || 0))) : 0, t, ein ? 0.08 : 0.04);
    },
    /* kurze Sendung (zum Beispiel beim Absenden im QSO) */
    burst: function (sek) {
      var self = this; if (!A || !an) return;
      self.tx(true, 0.3); setTimeout(function () { self.tx(false, 0); }, (sek || 1.5) * 1000);
    },
    /* Browser (vor allem Safari und Handys) starten den Ton erst nach einer Berührung: bei jeder Berührung erneut versuchen */
    entsperren: function () { if (A && an && A.ctx.state !== "running" && A.ctx.resume) A.ctx.resume(); },
    sendet: function () { return sendet; }
  };
})();
