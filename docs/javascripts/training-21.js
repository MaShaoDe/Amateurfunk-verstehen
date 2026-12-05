/* Übungswerkstatt: erzeugt Rechenaufgaben mit Lösungen. Alles läuft im Browser, nichts wird gespeichert oder gesendet. */
(function () {
  var NB = " ";
  var rng = Math.random;
  function seeded(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function rnd(n) { return Math.floor(rng() * n); }
  function pick(a) { return a[rnd(a.length)]; }
  function sig(x, n) { return x === 0 ? 0 : parseFloat(x.toPrecision(n)); }
  function r2(x) { return Math.round((x + Number.EPSILON) * 100) / 100; }
  function comma(s) { return String(s).replace(".", ","); }
  function group(s) {
    var p = s.split(","); var i = p[0].replace(/\s/g, "");
    var neg = i[0] === "-"; if (neg) i = i.slice(1);
    if (i.length > 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    return (neg ? "-" : "") + i + (p[1] ? "," + p[1] : "");
  }
  function plain(x) {
    var v = parseFloat(x.toPrecision(12));
    var s = v.toFixed(12).replace(/0+$/, "").replace(/\.$/, "");
    return group(comma(s));
  }
  var PRE = { "-12": "p", "-9": "n", "-6": "µ", "-3": "m", "0": "", "3": "k", "6": "M", "9": "G" };
  function eng(x, u) {
    if (x === 0) return "0" + NB + u;
    var e = Math.floor(Math.log10(Math.abs(x)) / 3) * 3;
    e = Math.max(-12, Math.min(9, e));
    var m = r2(x / Math.pow(10, e));
    if (Math.abs(m) >= 1000 && e < 9) { m = r2(m / 1000); e += 3; }
    return group(comma(String(m))) + NB + PRE[e] + u;
  }
  function g3(x) { return group(comma(String(r2(x)))); }
  var SUP = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻" };
  function sup(n) { return String(n).split("").map(function (c) { return SUP[c]; }).join(""); }

  var RW = [10, 22, 33, 47, 68, 100, 150, 220, 330, 470, 680, 1000, 2200, 3300, 4700, 10000];
  var UW = [3, 5, 6, 9, 12, 24, 48, 230];
  var IW = [0.001, 0.002, 0.005, 0.01, 0.02, 0.025, 0.05, 0.1, 0.2, 0.5, 1, 2, 5];
  function T(q, a) { return { q: q, a: a }; }

  /* ---------- Mathematik ---------- */
  function prozent(l) {
    var t = rnd(l === "hb9" ? 4 : 3);
    var p = pick([5, 10, 12, 15, 20, 25, 30, 40, 60, 75]);
    var g = pick([40, 80, 120, 200, 250, 400, 500, 1200]);
    var w = g * p / 100;
    if (t === 0) return T("Wie viel sind " + p + " % von " + g + "?", "W = G · p / 100 = " + g + " · " + p + " / 100 = <b>" + plain(w) + "</b>");
    if (t === 1) return T("Von " + g + " sind " + plain(w) + ". Wie viel Prozent ist das?", "p = W / G · 100 = " + plain(w) + " / " + g + " · 100 = <b>" + p + " %</b>");
    if (t === 2) return T(plain(w) + " sind " + p + " %. Wie gross ist der Grundwert?", "G = W / p · 100 = " + plain(w) + " / " + p + " · 100 = <b>" + g + "</b>");
    var r = pick([100, 220, 470, 1000, 4700]), tol = pick([1, 2, 5, 10]);
    var hi = r * (1 + tol / 100), lo = r * (1 - tol / 100);
    return T("Ein Widerstand mit " + r + NB + "Ω hat " + tol + " % Toleranz. Zwischen welchen Werten liegt er?", "Abweichung = " + r + " · " + tol + " / 100 = " + plain(r * tol / 100) + NB + "Ω<br>Von <b>" + plain(lo) + NB + "Ω</b> bis <b>" + plain(hi) + NB + "Ω</b>");
  }
  function si(l) {
    var units = [["V", "Spannung"], ["A", "Strom"], ["Ω", "Widerstand"], ["Hz", "Frequenz"], ["W", "Leistung"], ["F", "Kapazität"], ["H", "Induktivität"]];
    var exps = l === "hb9" ? [-12, -9, -6, -3, 0, 3, 6, 9] : [-6, -3, 0, 3, 6];
    var t = rnd(3);
    var m = pick([1, 2.2, 4.7, 10, 22, 47, 100, 220, 470]);
    var u = pick(units)[0];
    var e1 = pick(exps), e2 = pick(exps);
    while (e2 === e1 || Math.abs(e1 - e2) > (l === "hb9" ? 9 : 6)) { e1 = pick(exps); e2 = pick(exps); }
    if (t < 2) {
      var v = m * Math.pow(10, e1 - e2);
      var from = PRE[e1] + u, to = PRE[e2] + u;
      return T("Rechne um: " + plain(m) + NB + from + " = ? " + to, plain(m) + NB + from + " = " + plain(m) + " · 10" + sup(e1) + NB + u + " = <b>" + plain(v) + NB + to + "</b>");
    }
    var ez = Math.max(-6, Math.min(6, e1)); if (ez === 0) ez = 3;
    var x = m * Math.pow(10, ez);
    var mant = sig(x / Math.pow(10, Math.floor(Math.log10(Math.abs(x)))), 3);
    var ex = Math.floor(Math.log10(Math.abs(x)));
    return T("Schreibe als Zehnerpotenz: " + plain(x) + NB + u, plain(x) + NB + u + " = <b>" + comma(String(mant)) + " · 10" + sup(ex) + NB + u + "</b>");
  }
  var FORM = [
    { n: "U = R · I", v: { U: "U = R · I", R: "R = U / I", I: "I = U / R" }, hb: 3 },
    { n: "P = U · I", v: { P: "P = U · I", U: "U = P / I", I: "I = P / U" }, hb: 3 },
    { n: "f = 1 / T", v: { f: "f = 1 / T", T: "T = 1 / f" }, hb: 3 },
    { n: "λ = c / f", v: { "λ": "λ = c / f", c: "c = λ · f", f: "f = c / λ" }, hb: 3 },
    { n: "W = P · t", v: { W: "W = P · t", P: "P = W / t", t: "t = W / P" }, hb: 3 },
    { n: "P = I² · R", v: { P: "P = I² · R", I: "I = √(P / R)", R: "R = P / I²" }, hb: 9 },
    { n: "P = U² / R", v: { P: "P = U² / R", U: "U = √(P · R)", R: "R = U² / P" }, hb: 9 },
    { n: "X_L = 2π · f · L", v: { f: "f = X_L / (2π · L)", L: "L = X_L / (2π · f)" }, hb: 9 },
    { n: "X_C = 1 / (2π · f · C)", v: { f: "f = 1 / (2π · C · X_C)", C: "C = 1 / (2π · f · X_C)" }, hb: 9 }
  ];
  function umstellen(l) {
    var list = FORM.filter(function (f) { return l === "hb9" || f.hb === 3; });
    var f = pick(list), subj = f.n.split(" =")[0], keys = Object.keys(f.v).filter(function (x) { return x !== subj; }), k = pick(keys);
    return T("Stelle die Formel " + f.n + " nach " + k + " um.", "<b>" + f.v[k] + "</b>");
  }

  /* ---------- Technik ---------- */
  function ohm(l) {
    var t = rnd(3);
    var r, i, u;
    if (l === "hb9") {
      do {
        r = pick([100, 220, 470, 1000, 2200, 4700, 10000, 47000, 100000, 1000000]);
        i = pick([0.000001, 0.000002, 0.000005, 0.00001, 0.00005, 0.0001, 0.001, 0.002, 0.005, 0.01, 0.02]);
      } while (r * i > 250 || r * i < 0.001);
    } else {
      r = pick(RW); i = pick(IW);
    }
    u = r * i;
    if (l !== "hb9") { u = pick(UW); }
    if (l !== "hb9") {
      if (t === 0) { i = u / r; return T("An " + eng(r, "Ω") + " liegen " + eng(u, "V") + ". Wie gross ist der Strom?", "I = U / R = " + eng(u, "V") + " / " + eng(r, "Ω") + " = <b>" + eng(i, "A") + "</b>"); }
      if (t === 1) { var i2 = pick(IW); r = u / i2; return T("Durch einen Widerstand fliessen " + eng(i2, "A") + " bei " + eng(u, "V") + ". Wie gross ist der Widerstand?", "R = U / I = " + eng(u, "V") + " / " + eng(i2, "A") + " = <b>" + eng(r, "Ω") + "</b>"); }
      var i3 = pick(IW); var r3 = pick(RW); var u3 = i3 * r3;
      return T("Durch " + eng(r3, "Ω") + " fliessen " + eng(i3, "A") + ". Welche Spannung liegt an?", "U = R · I = " + eng(r3, "Ω") + " · " + eng(i3, "A") + " = <b>" + eng(u3, "V") + "</b>");
    }
    if (t === 0) { return T("An " + eng(r, "Ω") + " fliessen " + eng(i, "A") + ". Welche Spannung liegt an?", "U = R · I = " + eng(r, "Ω") + " · " + eng(i, "A") + " = <b>" + eng(u, "V") + "</b>"); }
    if (t === 1) { return T("An " + eng(r, "Ω") + " liegen " + eng(u, "V") + ". Wie gross ist der Strom?", "I = U / R = " + eng(u, "V") + " / " + eng(r, "Ω") + " = <b>" + eng(i, "A") + "</b>"); }
    return T("Bei " + eng(u, "V") + " fliessen " + eng(i, "A") + ". Wie gross ist der Widerstand?", "R = U / I = " + eng(u, "V") + " / " + eng(i, "A") + " = <b>" + eng(r, "Ω") + "</b>");
  }
  function leistung(l) {
    var t = rnd(l === "hb9" ? 6 : 4);
    var u = pick(UW), i = pick(IW), r = pick(RW);
    if (t === 0) return T("Ein Gerät hat " + eng(u, "V") + " und " + eng(i, "A") + ". Wie gross ist die Leistung?", "P = U · I = " + eng(u, "V") + " · " + eng(i, "A") + " = <b>" + eng(u * i, "W") + "</b>");
    if (t === 1) { var p = u * i; return T("Ein Gerät nimmt " + eng(p, "W") + " bei " + eng(u, "V") + " auf. Wie gross ist der Strom?", "I = P / U = " + eng(p, "W") + " / " + eng(u, "V") + " = <b>" + eng(i, "A") + "</b>"); }
    if (t === 2) { var pw = pick([10, 20, 50, 60, 100, 200, 500, 1000, 2000]), h = pick([0.5, 1, 2, 3, 4, 5, 8]); return T("Ein Gerät mit " + eng(pw, "W") + " läuft " + comma(String(h)) + " Stunden. Wie viel Energie ist das in Wh?", "W = P · t = " + eng(pw, "W") + " · " + comma(String(h)) + " h = <b>" + plain(pw * h) + NB + "Wh</b>" + (pw * h >= 1000 ? " (= " + plain(pw * h / 1000) + NB + "kWh)" : "")); }
    if (t === 3) { var pw2 = pick([100, 200, 500, 1000, 2000]), h2 = pick([1, 2, 3, 4, 5, 10]); return T("Ein Heizgerät mit " + eng(pw2, "W") + " läuft " + h2 + " Stunden. Wie viel Energie in kWh?", "W = " + pw2 + NB + "W · " + h2 + NB + "h = " + plain(pw2 * h2) + NB + "Wh = <b>" + plain(pw2 * h2 / 1000) + NB + "kWh</b>"); }
    if (t === 4) return T("Durch " + eng(r, "Ω") + " fliessen " + eng(i, "A") + ". Wie gross ist die Leistung?", "P = I² · R = (" + eng(i, "A") + ")² · " + eng(r, "Ω") + " = <b>" + eng(i * i * r, "W") + "</b>");
    return T("An " + eng(r, "Ω") + " liegen " + eng(u, "V") + ". Wie gross ist die Leistung?", "P = U² / R = (" + eng(u, "V") + ")² / " + eng(r, "Ω") + " = <b>" + eng(u * u / r, "W") + "</b>");
  }
  function schaltung(l) {
    var t = rnd(l === "hb9" ? 6 : 3);
    var a = pick(RW), b = pick(RW), c = pick(RW);
    if (t === 0) return T("Zwei Widerstände " + eng(a, "Ω") + " und " + eng(b, "Ω") + " liegen in Reihe. Wie gross ist der Gesamtwiderstand?", "R = R1 + R2 = " + eng(a, "Ω") + " + " + eng(b, "Ω") + " = <b>" + eng(a + b, "Ω") + "</b>");
    if (t === 1) return T("Drei Widerstände " + eng(a, "Ω") + ", " + eng(b, "Ω") + " und " + eng(c, "Ω") + " liegen in Reihe. Gesamtwiderstand?", "R = R1 + R2 + R3 = <b>" + eng(a + b + c, "Ω") + "</b>");
    if (t === 2) return T("Zwei Widerstände " + eng(a, "Ω") + " und " + eng(b, "Ω") + " liegen parallel. Wie gross ist der Gesamtwiderstand?", "R = (R1 · R2) / (R1 + R2) = (" + plain(a) + " · " + plain(b) + ") / (" + plain(a) + " + " + plain(b) + ") = <b>" + eng(a * b / (a + b), "Ω") + "</b>");
    if (t === 3) return T("Drei Widerstände " + eng(a, "Ω") + ", " + eng(b, "Ω") + " und " + eng(c, "Ω") + " liegen parallel. Gesamtwiderstand?", "1/R = 1/R1 + 1/R2 + 1/R3<br>R = <b>" + eng(1 / (1 / a + 1 / b + 1 / c), "Ω") + "</b>");
    if (t === 4) { var par = b * c / (b + c); return T(eng(a, "Ω") + " liegt in Reihe mit der Parallelschaltung aus " + eng(b, "Ω") + " und " + eng(c, "Ω") + ". Gesamtwiderstand?", "Parallel: (" + plain(b) + " · " + plain(c) + ") / (" + plain(b) + " + " + plain(c) + ") = " + eng(par, "Ω") + "<br>Gesamt: " + eng(a, "Ω") + " + " + eng(par, "Ω") + " = <b>" + eng(a + par, "Ω") + "</b>"); }
    var u = pick([5, 9, 12, 24, 48]);
    return T("Spannungsteiler: " + eng(u, "V") + " an " + eng(a, "Ω") + " (R1) in Reihe mit " + eng(b, "Ω") + " (R2). Welche Spannung liegt an R2?", "U2 = U · R2 / (R1 + R2) = " + eng(u, "V") + " · " + plain(b) + " / " + plain(a + b) + " = <b>" + eng(u * b / (a + b), "V") + "</b>");
  }
  /* Kirchhoffsche Regeln: Knoten (Ströme) und Maschen (Spannungen) */
  function kirchhoff(l) {
    var t = rnd(l === "hb9" ? 8 : 4), a, b, c, d, u, i, rp;
    if (t === 0) { a = 1 + rnd(8); b = 1 + rnd(8); c = 1 + rnd(a + b - 1); d = a + b - c;
      return T("In einen Knoten fliessen " + a + NB + "A und " + b + NB + "A hinein. Heraus fliessen " + c + NB + "A und der Strom I4. Wie gross ist I4?", "Hinein: " + a + " + " + b + " = " + (a + b) + NB + "A. Heraus muss gleich viel sein.<br>I4 = " + (a + b) + " − " + c + " = <b>" + d + NB + "A</b>"); }
    if (t === 1) { var P = pick([[10, 10], [20, 5], [30, 60], [12, 4], [10, 40], [15, 30], [20, 30], [100, 25], [12, 6]]); i = pick([1, 1, 2, 3]); rp = P[0] * P[1] / (P[0] + P[1]); u = rp * i;
      var w = rnd(2), rw = P[w];
      return T(i + NB + "A fliesst in eine Parallelschaltung aus R1 = " + P[0] + NB + "Ω und R2 = " + P[1] + NB + "Ω. Wie gross ist der Strom durch R" + (w + 1) + "?", "R = (R1 · R2) / (R1 + R2) = " + g3(rp) + NB + "Ω<br>U = R · I = " + g3(rp) + " · " + i + " = " + g3(u) + NB + "V<br>I" + (w + 1) + " = U / R" + (w + 1) + " = " + g3(u) + " / " + rw + " = <b>" + g3(u / rw) + NB + "A</b>"); }
    if (t === 2) { var Q = pick([[5, 10], [10, 20], [20, 40], [100, 200], [10, 30], [12, 24]]); u = pick([6, 9, 12, 15, 24]); var rs = Q[0] + Q[1]; i = u / rs; var w2 = rnd(2);
      return T("An " + u + NB + "V liegen R1 = " + Q[0] + NB + "Ω und R2 = " + Q[1] + NB + "Ω in Reihe. Welche Spannung liegt an R" + (w2 + 1) + "?", "R = R1 + R2 = " + rs + NB + "Ω<br>U" + (w2 + 1) + " = U · R" + (w2 + 1) + " / R = " + u + " · " + Q[w2] + " / " + rs + " = <b>" + g3(Q[w2] * u / rs) + NB + "V</b><br>Kontrolle: U1 + U2 = " + u + NB + "V"); }
    if (t === 3) { u = pick([9, 12, 15, 24, 48]); a = 1 + rnd(Math.floor(u / 3)); b = 1 + rnd(Math.floor((u - a) / 2)); d = u - a - b;
      return T("Eine Quelle hat " + u + NB + "V. Drei Widerstände liegen in Reihe. An R1 liegen " + a + NB + "V, an R2 " + b + NB + "V. Welche Spannung liegt an R3?", "Maschenregel: U = U1 + U2 + U3<br>U3 = " + u + " − " + a + " − " + b + " = <b>" + d + NB + "V</b>"); }
    if (t === 4) { var R3 = pick([[10, 20, 20], [100, 200, 200], [30, 60, 60], [12, 12, 6], [20, 20, 10]]); i = pick([1, 2, 3]); rp = 1 / (1 / R3[0] + 1 / R3[1] + 1 / R3[2]); u = rp * i; var w3 = rnd(3);
      return T(i + NB + "A fliesst in drei parallele Widerstände mit " + R3[0] + NB + "Ω, " + R3[1] + NB + "Ω und " + R3[2] + NB + "Ω. Wie gross ist der Strom durch den Widerstand mit " + R3[w3] + NB + "Ω (Nummer " + (w3 + 1) + ")?", "1/R = 1/" + R3[0] + " + 1/" + R3[1] + " + 1/" + R3[2] + " → R = " + g3(rp) + NB + "Ω<br>U = R · I = " + g3(u) + NB + "V<br>I" + (w3 + 1) + " = " + g3(u) + " / " + R3[w3] + " = <b>" + g3(u / R3[w3]) + NB + "A</b>"); }
    var N = pick([[100, 300, 600, 24], [100, 100, 100, 12], [50, 100, 100, 10], [200, 300, 600, 24], [60, 100, 150, 12], [20, 30, 60, 12], [30, 60, 60, 18], [100, 200, 200, 10]]);
    var r1 = N[0], r2 = N[1], r3 = N[2]; u = N[3]; var r23 = r2 * r3 / (r2 + r3), rg = r1 + r23; i = u / rg; var u1 = r1 * i, u2 = u - u1;
    var head = "Eine Quelle mit " + u + NB + "V speist R1 = " + r1 + NB + "Ω in Reihe zur Parallelschaltung aus R2 = " + r2 + NB + "Ω und R3 = " + r3 + NB + "Ω. ";
    var rest = "R23 = " + g3(r23) + NB + "Ω, R = " + g3(rg) + NB + "Ω<br>I = U / R = " + g3(i * 1000) + NB + "mA<br>U1 = R1 · I = " + g3(u1) + NB + "V<br>Maschenregel: U2 = " + u + " − " + g3(u1) + " = ";
    if (t === 5) return T(head + "Welche Spannung liegt an der Parallelschaltung?", rest + "<b>" + g3(u2) + NB + "V</b>");
    if (t === 6) return T(head + "Wie gross ist der Strom durch R3?", rest + g3(u2) + NB + "V<br>I3 = U2 / R3 = " + g3(u2) + " / " + r3 + " = <b>" + g3(u2 / r3 * 1000) + NB + "mA</b>");
    a = 120; b = 80; c = 150; d = 90;
    var in1 = pick([60, 80, 120, 150, 200]), in2 = pick([40, 90, 100, 250]), out1 = pick([30, 70, 90, 110]), tot = in1 + in2 - out1;
    return T("In einen Knoten fliessen " + in1 + NB + "mA und " + in2 + NB + "mA hinein. Heraus fliessen " + out1 + NB + "mA und ein weiterer Strom. Wie gross ist dieser?", "Hinein: " + in1 + " + " + in2 + " = " + (in1 + in2) + NB + "mA<br>Heraus: " + out1 + " + I = " + (in1 + in2) + NB + "mA<br>I = <b>" + tot + NB + "mA</b>");
  }
  function freq(l) {
    var fs = [1.8, 3.6, 7.1, 14.2, 21.3, 28.5, 50.2, 145.5, 433.5];
    var f = pick(fs), t = rnd(l === "hb9" ? 5 : 3);
    if (t === 0) return T("Wie lang ist die Welle bei " + comma(String(f)) + NB + "MHz? (c = 300 000 000" + NB + "m/s)", "λ = c / f = 300 / " + comma(String(f)) + " = <b>" + g3(300 / f) + NB + "m</b>");
    if (t === 1) { var lam = pick([2, 10, 20, 40, 80]); return T("Welche Frequenz hat eine Welle mit " + lam + NB + "m Wellenlänge?", "f = c / λ = 300 / " + lam + " = <b>" + g3(300 / lam) + NB + "MHz</b>"); }
    if (t === 2) { var tt = pick([1, 2, 4, 5, 10, 20, 50]); return T("Eine Schwingung dauert " + tt + NB + "µs. Welche Frequenz hat sie?", "f = 1 / T = 1 / " + tt + NB + "µs = <b>" + eng(1 / (tt * 1e-6), "Hz") + "</b>"); }
    if (t === 3) return T("Wie lang ist ein Halbwellendipol für " + comma(String(f)) + NB + "MHz (ohne Verkürzung)?", "λ = 300 / " + comma(String(f)) + " = " + g3(300 / f) + NB + "m<br>λ/2 = <b>" + g3(300 / f / 2) + NB + "m</b>");
    var k = pick([0.66, 0.8, 0.82, 0.95]);
    return T("Ein Kabel hat den Verkürzungsfaktor " + comma(String(k)) + ". Welche Länge hat λ/4 im Kabel bei " + comma(String(f)) + NB + "MHz?", "λ = 300 / " + comma(String(f)) + " = " + g3(300 / f) + NB + "m<br>λ/4 im Kabel = λ / 4 · k = " + g3(300 / f / 4) + " · " + comma(String(k)) + " = <b>" + g3(300 / f / 4 * k) + NB + "m</b>");
  }
  function trafo() {
    var np = pick([1, 2, 5, 10, 20]), ns = pick([1, 2, 4, 5, 10, 20]); var t = rnd(2);
    var up = pick([12, 24, 230]);
    if (t === 0) return T("Ein Trafo hat " + np * 100 + " Windungen primär und " + ns * 100 + " sekundär. Primär liegen " + up + NB + "V. Welche Spannung gibt er sekundär ab?", "Us = Up · Ns / Np = " + up + " · " + ns * 100 + " / " + np * 100 + " = <b>" + eng(up * ns / np, "V") + "</b>");
    var is = pick([0.5, 1, 2, 5]);
    return T("Ein Trafo mit Windungsverhältnis Np : Ns = " + np + " : " + ns + " gibt sekundär " + eng(is, "A") + " ab. Wie gross ist der Primärstrom?", "Ip = Is · Ns / Np = " + plain(is) + " · " + ns + " / " + np + " = <b>" + eng(is * ns / np, "A") + "</b>");
  }
  var DBZ = [[6, "3 + 3", "2 · 2", 4], [9, "3 + 3 + 3", "2 · 2 · 2", 8], [13, "10 + 3", "10 · 2", 20], [16, "10 + 3 + 3", "10 · 2 · 2", 40], [7, "10 − 3", "10 / 2", 5], [17, "20 − 3", "100 / 2", 50], [23, "20 + 3", "100 · 2", 200], [26, "20 + 3 + 3", "100 · 2 · 2", 400]];
  function dbzerl(t) {
    var z = pick(DBZ);
    if (t === 0) return T("Welchem Leistungsfaktor entsprechen etwa " + z[0] + NB + "dB? Zerlege in 3" + NB + "dB und 10" + NB + "dB.", z[0] + NB + "dB = " + z[1] + NB + "dB, also " + z[2] + " = Faktor <b>" + group(String(z[3])) + "</b>");
    return T("Wie viel dB entsprechen etwa dem Leistungsfaktor " + group(String(z[3])) + "? Zerlege in 2 und 10.", "Faktor " + group(String(z[3])) + " = " + z[2] + ", also " + z[1] + " = <b>" + z[0] + NB + "dB</b>");
  }
  function db(l) {
    if (l === "hb3") {
      var tab = [[0, 1], [3, 2], [6, 4], [10, 10], [20, 100], [30, 1000], [-3, 0.5], [-10, 0.1], [-20, 0.01]];
      var e = pick(tab), t = rnd(5);
      if (t >= 3) return dbzerl(t - 3);
      if (t === 0) return T("Wie viel dB sind ein Leistungsfaktor von " + comma(String(e[1])) + "?", "Aus der Tabelle: Faktor " + comma(String(e[1])) + " = <b>" + e[0] + NB + "dB</b>");
      if (t === 1) return T("Wie gross ist der Leistungsfaktor bei " + e[0] + NB + "dB?", "Aus der Tabelle: " + e[0] + NB + "dB = Faktor <b>" + comma(String(e[1])) + "</b>");
      var a = pick([3, 6, 10, 20]), b = pick([3, 6, 10]);
      return T("Ein Verstärker bringt +" + a + NB + "dB, danach dämpft ein Kabel um " + b + NB + "dB. Wie gross ist die Gesamtverstärkung in dB?", "dB werden addiert: " + a + " − " + b + " = <b>" + (a - b) + NB + "dB</b>");
    }
    var t2 = rnd(6);
    if (t2 >= 4) return dbzerl(t2 - 4);
    var ratio = pick([1.5, 2.5, 5, 8, 20, 50, 200, 500, 2000]);
    if (t2 === 0) return T("Ein Verstärker erhöht die Leistung um den Faktor " + comma(String(ratio)) + ". Wie viel dB sind das?", "dB = 10 · log(P2 / P1) = 10 · log(" + comma(String(ratio)) + ") = <b>" + comma(String(r2(10 * Math.log10(ratio)))) + NB + "dB</b>");
    if (t2 === 1) return T("Die Spannung steigt um den Faktor " + comma(String(ratio)) + ". Wie viel dB sind das?", "dB = 20 · log(U2 / U1) = 20 · log(" + comma(String(ratio)) + ") = <b>" + comma(String(r2(20 * Math.log10(ratio)))) + NB + "dB</b>");
    var x = pick([1, 2, 5, 7, 12, 15, 17, 23]);
    if (t2 === 2) return T(x + NB + "dB Verstärkung: Um welchen Leistungsfaktor wächst die Leistung?", "Faktor = 10^(dB / 10) = 10^(" + x + " / 10) = <b>" + g3(Math.pow(10, x / 10)) + "</b>");
    return T(x + NB + "dB: Um welchen Spannungsfaktor wächst die Spannung?", "Faktor = 10^(dB / 20) = 10^(" + x + " / 20) = <b>" + g3(Math.pow(10, x / 20)) + "</b>");
  }
  function kapspule(l) {
    var t = rnd(l === "hb9" ? 6 : 4);
    var P = pick([[10, 40], [30, 60], [12, 24], [15, 30], [20, 30], [40, 60], [100, 100], [22, 22], [10, 15], [100, 300]]);
    var a = P[0], b = P[1];
    if (t < 4) {
      var sc = pick([1e-12, 1e-9, 1e-6]), u = sc === 1e-12 ? "pF" : (sc === 1e-9 ? "nF" : "µF");
      var A = eng(a * sc, "F"), B = eng(b * sc, "F");
      if (t === 0) return T("Zwei Kondensatoren mit " + A + " und " + B + " liegen parallel. Wie gross ist die Gesamtkapazität?", "Parallel wird addiert: C = C1 + C2 = " + A + " + " + B + " = <b>" + eng((a + b) * sc, "F") + "</b>");
      if (t === 1) return T("Zwei Kondensatoren mit " + A + " und " + B + " liegen in Reihe. Wie gross ist die Gesamtkapazität?", "C = (C1 · C2) / (C1 + C2) = (" + a + " · " + b + ") / (" + a + " + " + b + ")" + NB + u + " = " + plain(a * b) + " / " + plain(a + b) + NB + u + " = <b>" + eng(a * b / (a + b) * sc, "F") + "</b>");
      if (t === 2) return T("Zwei gleiche Kondensatoren mit je " + A + " liegen in Reihe. Wie gross ist die Gesamtkapazität?", "Zwei gleiche Kondensatoren in Reihe ergeben die Hälfte: " + A + " / 2 = <b>" + eng(a * sc / 2, "F") + "</b>");
      return T("Zwei Kondensatoren mit " + A + " und " + B + " liegen in Reihe. Ist die Gesamtkapazität grösser oder kleiner als " + A + "?", "In Reihe wird die Kapazität <b>kleiner</b> als die kleinste Einzelkapazität. Hier sind es " + eng(a * b / (a + b) * sc, "F") + ".");
    }
    var sl = pick([1e-6, 1e-3]), ul = sl === 1e-6 ? "µH" : "mH";
    var LA = eng(a * sl, "H"), LB = eng(b * sl, "H");
    if (t === 4) return T("Zwei Spulen mit " + LA + " und " + LB + " liegen in Reihe, ohne gemeinsames Magnetfeld. Wie gross ist die Gesamtinduktivität?", "In Reihe wird addiert: L = L1 + L2 = " + LA + " + " + LB + " = <b>" + eng((a + b) * sl, "H") + "</b>");
    return T("Zwei Spulen mit " + LA + " und " + LB + " liegen parallel, ohne gemeinsames Magnetfeld. Wie gross ist die Gesamtinduktivität?", "L = (L1 · L2) / (L1 + L2) = (" + a + " · " + b + ") / (" + a + " + " + b + ")" + NB + ul + " = " + plain(a * b) + " / " + plain(a + b) + NB + ul + " = <b>" + eng(a * b / (a + b) * sl, "H") + "</b>");
  }
  /* Pegel (dBm, dBu) und ppm */
  var PEGEL = [[1, 0], [2, 3], [4, 6], [10, 10], [20, 13], [100, 20], [200, 23], [500, 27], [1000, 30], [2000, 33], [5000, 37], [10000, 40], [50000, 47], [100000, 50], [0.1, -10], [0.5, -3]];
  function pegel(l) {
    var t = rnd(l === "hb9" ? 6 : 4);
    var e = pick(PEGEL), mw = e[0], d = e[1];
    var P = eng(mw / 1000, "W");
    if (t === 0) return T("Wie viel dBm sind " + P + "?", "0" + NB + "dBm = 1" + NB + "mW. " + P + " = <b>" + d + NB + "dBm</b>");
    if (t === 1) return T("Welcher Leistung entsprechen " + d + NB + "dBm?", "0" + NB + "dBm = 1" + NB + "mW. " + d + NB + "dBm = <b>" + P + "</b>");
    if (t === 2) { var v = pick([3, 6, 10, 13, 20]), p0 = pick([-10, 0, 10, 20, 30]); return T("Ein Sender liefert " + p0 + NB + "dBm. Ein Verstärker bringt " + v + NB + "dB. Welchen Pegel hat der Ausgang?", "Verstärkung wird zum Pegel addiert: " + p0 + " + " + v + " = <b>" + (p0 + v) + NB + "dBm</b>"); }
    if (t === 3) { var a = pick([3, 6, 10, 13]), p1 = pick([20, 30, 37, 40, 47]); var pw = Math.pow(10, (p1 - a) / 10) / 1000; return T("Ein Pegel von " + p1 + NB + "dBm geht durch ein Kabel mit " + a + NB + "dB Dämpfung. Welchen Pegel hat er danach?", "Dämpfung wird abgezogen: " + p1 + " − " + a + " = <b>" + (p1 - a) + NB + "dBm</b> (etwa " + eng(sig(pw, 2), "W") + ")"); }
    if (t === 4) { var u = pick([0, 6, 10, 20, -10, 14]); return T("Welcher Spannung entsprechen " + u + NB + "dBu? (0" + NB + "dBu = 775" + NB + "mV)", "U = 0,775 V · 10^(" + u + " / 20) = <b>" + eng(sig(0.775 * Math.pow(10, u / 20), 3), "V") + "</b>"); }
    var U = pick([0.5, 1, 2, 5, 10]), pp = U * U / 50;
    return T("An " + eng(50, "Ω") + " liegen " + eng(U, "V") + ". Wie viele dBm sind das?", "P = U² / R = (" + eng(U, "V") + ")² / 50" + NB + "Ω = " + eng(pp, "W") + "<br>dBm = 10 · lg(P / 1" + NB + "mW) = <b>" + g3(10 * Math.log10(pp * 1000)) + NB + "dBm</b>");
  }
  function ppm(l) {
    var t = rnd(l === "hb9" ? 4 : 3);
    var f = pick([3.5, 7.1, 10, 14, 14.2, 28.1, 50.2, 144, 432]), q = pick([1, 2, 2.5, 5, 8, 10, 20]);
    var F = eng(f * 1e6, "Hz"), dev = f * q;
    if (t === 0) return T("Ein Quarz hat ±" + comma(String(q)) + NB + "ppm. Wie gross ist die Abweichung bei " + F + "?", "Abweichung in Hz = f in MHz · ppm = " + comma(String(f)) + " · " + comma(String(q)) + " = <b>±" + g3(dev) + NB + "Hz</b>");
    if (t === 1) return T("Ein Sender auf " + F + " liegt " + g3(dev) + NB + "Hz daneben. Wie viele ppm sind das?", "ppm = Abweichung in Hz / f in MHz = " + g3(dev) + " / " + comma(String(f)) + " = <b>" + comma(String(q)) + NB + "ppm</b>");
    if (t === 2) { var z = pick([1, 10, 100, 1000]); return T("Wie viel Prozent sind " + group(String(z)) + NB + "ppm?", "1" + NB + "ppm = 0,0001" + NB + "%. " + group(String(z)) + NB + "ppm = <b>" + comma(String(z * 0.0001)) + NB + "%</b>"); }
    return T("Ein Zähler hat ±" + comma(String(q)) + NB + "ppm. Welche Anzeige ist bei " + F + " höchstens zu erwarten (Abweichung in Hz)?", "f in MHz · ppm = " + comma(String(f)) + " · " + comma(String(q)) + " = <b>±" + g3(dev) + NB + "Hz</b>");
  }
  function pep(l) {
    var t = rnd(l === "hb9" ? 4 : 3), Pc = pick([10, 20, 25, 40, 50, 100]), m = pick([0.5, 1, 1, 0.8]), pp = Pc * Math.pow(1 + m, 2);
    var M = m === 1 ? "100" + NB + "%" : comma(String(m * 100)) + NB + "%";
    if (t === 0) return T("Ein AM-Sender hat " + Pc + NB + "W Trägerleistung und wird mit " + M + " moduliert. Welche Leistung zeigt ein PEP-Wattmeter?", "PEP = P_T · (1 + m)² = " + Pc + NB + "W · (1 + " + comma(String(m)) + ")² = <b>" + g3(pp) + NB + "W</b>");
    if (t === 1) { var lim = pick([50, 100, 400]); return T("Ein AM-Sender darf höchstens " + lim + NB + "W PEP abgeben. Wie gross darf der Träger bei 100" + NB + "% Modulation sein?", "PEP = 4 · P_T, also P_T = " + lim + " / 4 = <b>" + g3(lim / 4) + NB + "W</b>"); }
    if (t === 2) return T("Ein AM-Sender mit " + Pc + NB + "W Träger wird mit 100" + NB + "% moduliert. Das Wattmeter zeigt den Träger ohne Modulation. Um welchen Faktor steigt die PEP?", "PEP = P_T · (1 + 1)² = 4 · P_T, also <b>Faktor 4</b> (" + Pc + NB + "W werden " + g3(4 * Pc) + NB + "W)");
    return T("Ein AM-Sender hat " + Pc + NB + "W Träger und " + M + " Modulation. Wie gross ist die mittlere Leistung?", "P = (1 + m² / 2) · P_T = (1 + " + comma(String(m)) + "² / 2) · " + Pc + NB + "W = <b>" + g3((1 + m * m / 2) * Pc) + NB + "W</b>");
  }
  function shunt(l) {
    var Ri = pick([10, 50, 100, 200, 500]), IM = pick([0.1, 0.5, 1, 2, 5]), n = pick([2, 5, 10, 20, 100]), t = rnd(4);
    var UM = Ri * IM / 1000, im = eng(IM / 1000, "A"), ri = eng(Ri, "Ω");
    if (t === 0) return T("Ein Messwerk hat " + ri + " und Vollausschlag bei " + im + ". Es soll bis " + eng(n * IM / 1000, "A") + " messen. Wie gross ist der Shunt?", "n = " + n + ", R_S = R_M / (n − 1) = " + Ri + " / " + (n - 1) + " = <b>" + eng(Ri / (n - 1), "Ω") + "</b>");
    if (t === 1) { var U = pick([5, 10, 15, 30, 100]); return T("Ein Messwerk hat " + ri + " und Vollausschlag bei " + im + ". Es soll bis " + U + NB + "V messen. Wie gross ist der Vorwiderstand?", "U_M = R_M · I_M = " + eng(UM, "V") + "<br>R_V = (U − U_M) / I_M = (" + U + " − " + comma(String(UM)) + ") / " + comma(String(IM / 1000)) + " = <b>" + eng((U - UM) / (IM / 1000), "Ω") + "</b>"); }
    if (t === 2) return T("Ein Drehspulinstrument hat Vollausschlag bei " + im + ". Wie gross ist die Empfindlichkeit?", "E = 1 / I_i = 1 / " + comma(String(IM / 1000)) + NB + "A = <b>" + g3(1000 / IM) + NB + "Ω/V</b>");
    var G = pick([1, 1.5, 2.5]), WE = pick([10, 30, 100]), WM = WE / pick([2, 4, 5]), F = G / 100 * WE / WM * 100;
    return T("Ein Instrument der Klasse " + comma(String(G)) + " hat den Endwert " + WE + NB + "V. Abgelesen werden " + comma(String(WM)) + NB + "V. Wie gross ist der relative maximale Fehler?", "F = ± G / 100 · W_E / W_M = ± " + comma(String(G)) + " / 100 · " + WE + " / " + comma(String(WM)) + " = <b>±" + g3(F) + NB + "%</b>");
  }
  function logik(l) {
    var G = [["AND", function (a, b) { return a && b; }], ["OR", function (a, b) { return a || b; }], ["NAND", function (a, b) { return !(a && b); }], ["NOR", function (a, b) { return !(a || b); }]];
    var g = pick(G), a = rnd(2), b = rnd(2), o = function (x) { return x ? 1 : 0; };
    if (l === "hb9" && rnd(2) === 0) {
      var h = pick([G[0], G[1]]), c = rnd(2);
      return T("Ein " + g[0] + "-Gatter verknüpft A = " + a + " und B = " + b + ". Sein Ausgang geht auf ein " + h[0] + "-Gatter zusammen mit C = " + c + ". Welchen Pegel hat der Ausgang?", g[0] + "(" + a + ", " + b + ") = " + o(g[1](a, b)) + "<br>" + h[0] + "(" + o(g[1](a, b)) + ", " + c + ") = <b>" + o(h[1](o(g[1](a, b)), c)) + "</b>");
    }
    if (rnd(3) === 0) return T("Ein NOT-Gatter hat am Eingang " + a + ". Welchen Pegel hat der Ausgang?", "NOT kehrt um: <b>" + (1 - a) + "</b>");
    return T("Ein " + g[0] + "-Gatter hat die Eingänge A = " + a + " und B = " + b + ". Welchen Pegel hat der Ausgang?", g[0] + "(" + a + ", " + b + ") = <b>" + o(g[1](a, b)) + "</b>");
  }
  function datenrate() {
    var n = pick([1, 2, 3, 4, 6]), Rs = pick([31.25, 300, 1200, 2400, 4800, 9600]), t = rnd(4);
    var M = Math.pow(2, n), ver = { 1: "BPSK", 2: "QPSK", 3: "8-PSK", 4: "16-QAM", 6: "64-QAM" }[n];
    if (t === 0) return T("Ein Verfahren (" + ver + ") überträgt " + n + NB + (n === 1 ? "Bit" : "Bits") + " pro Symbol bei " + g3(Rs) + NB + "Baud. Wie gross ist die Datenübertragungsrate?", "R_D = R_S · n = " + g3(Rs) + " · " + n + " = <b>" + g3(Rs * n) + NB + "bit/s</b>");
    if (t === 1) return T("Eine Datenrate von " + g3(Rs * n) + NB + "bit/s wird mit " + n + NB + (n === 1 ? "Bit" : "Bits") + " pro Symbol übertragen. Wie gross ist die Symbolrate?", "R_S = R_D / n = " + g3(Rs * n) + " / " + n + " = <b>" + g3(Rs) + NB + "Baud</b>");
    if (t === 2) return T("Ein Verfahren hat " + M + " Symbolzustände. Wie viele Bits trägt ein Symbol?", "M = 2<sup>n</sup>, also n = log₂(" + M + ") = <b>" + n + "</b>");
    var f = pick([1500, 3000, 6000, 12000]);
    return T("Ein Signal enthält Frequenzen bis " + g3(f) + NB + "Hz. Wie hoch muss die Abtastfrequenz mindestens sein?", "Nyquist: f<sub>abtast</sub> &gt; 2 · f<sub>max</sub> = 2 · " + g3(f) + " = <b>über " + g3(2 * f) + NB + "Hz</b>");
  }
  function snr(l) {
    var t = rnd(l === "hb9" ? 5 : 3), k = pick([2, 4, 10, 20, 100, 1000]), dB = 10 * Math.log(k) / Math.LN10;
    if (t === 0) return T("Das Nutzsignal hat " + g3(k) + "-mal mehr Leistung als das Rauschen. Wie gross ist das SNR?", "SNR = 10 · lg(" + g3(k) + ") = <b>" + g3(dB) + NB + "dB</b>");
    if (t === 1) { var b = pick([2, 4, 10, 100]); return T("Die Empfängerbandbreite wird " + b + "-mal kleiner. Wie ändert sich die thermische Rauschleistung?", "Δp = 10 · lg(B1 / B2) = 10 · lg(" + b + ") = <b>" + g3(10 * Math.log(b) / Math.LN10) + NB + "dB weniger</b>"); }
    if (t === 2) return T("Das SNR beträgt " + g3(dB) + NB + "dB. Wievielmal stärker ist das Signal (Leistung) als das Rauschen?", "Faktor = 10<sup>dB/10</sup> = 10<sup>" + g3(dB / 10) + "</sup> = <b>" + g3(k) + "</b>");
    if (t === 3) { var u = pick([2, 5, 10, 100, 1000]); return T("Die Signalspannung ist " + g3(u) + "-mal grösser als die Rauschspannung. Wie gross ist das SNR?", "SNR = 20 · lg(" + g3(u) + ") = <b>" + g3(20 * Math.log(u) / Math.LN10) + NB + "dB</b>"); }
    var e = pick([20, 25, 30, 40]), d = pick([2, 3, 6, 10]);
    return T("Das SNR am Eingang einer Stufe beträgt " + e + NB + "dB, am Ausgang " + (e - d) + NB + "dB. Wie gross ist die Rauschzahl?", "n<sub>F</sub> = SNR<sub>ein</sub> − SNR<sub>aus</sub> = " + e + " − " + (e - d) + " = <b>" + d + NB + "dB</b>");
  }
  function blind() {
    var t = rnd(2), f = pick([0.5, 1.8, 3.6, 7.1, 14.2, 28.5, 145.5]);
    var PI2 = 2 * Math.PI;
    if (t === 0) { var L = pick([1, 2.2, 4.7, 10, 22, 47, 100]); return T("Wie gross ist der induktive Blindwiderstand einer Spule mit " + comma(String(L)) + NB + "µH bei " + comma(String(f)) + NB + "MHz?", "X_L = 2π · f · L = 2π · " + comma(String(f)) + "·10⁶ · " + comma(String(L)) + "·10⁻⁶ = <b>" + eng(PI2 * f * 1e6 * L * 1e-6, "Ω") + "</b>"); }
    var C = pick([10, 22, 47, 100, 220, 470]);
    return T("Wie gross ist der kapazitive Blindwiderstand eines Kondensators mit " + C + NB + "pF bei " + comma(String(f)) + NB + "MHz?", "X_C = 1 / (2π · f · C) = 1 / (2π · " + comma(String(f)) + "·10⁶ · " + C + "·10⁻¹²) = <b>" + eng(1 / (PI2 * f * 1e6 * C * 1e-12), "Ω") + "</b>");
  }
  function schwing() {
    var L = pick([1, 2.2, 4.7, 10, 22, 47]), C = pick([10, 22, 47, 100, 220, 470]);
    var f0 = 1 / (2 * Math.PI * Math.sqrt(L * 1e-6 * C * 1e-12));
    if (rnd(2) === 0) return T("Ein Schwingkreis hat " + comma(String(L)) + NB + "µH und " + C + NB + "pF. Wie gross ist die Resonanzfrequenz?", "f₀ = 1 / (2π · √(L · C)) = 1 / (2π · √(" + comma(String(L)) + "·10⁻⁶ · " + C + "·10⁻¹²)) = <b>" + eng(f0, "Hz") + "</b>");
    var fz = pick([3.6, 7.1, 14.2, 28.5]), Lz = pick([1, 2.2, 4.7, 10, 22]);
    var Cz = 1 / (Math.pow(2 * Math.PI * fz * 1e6, 2) * Lz * 1e-6);
    return T("Ein Schwingkreis mit " + comma(String(Lz)) + NB + "µH soll bei " + comma(String(fz)) + NB + "MHz schwingen. Welche Kapazität braucht er?", "C = 1 / ((2π · f)² · L) = 1 / ((2π · " + comma(String(fz)) + "·10⁶)² · " + comma(String(Lz)) + "·10⁻⁶) = <b>" + eng(Cz, "F") + "</b>");
  }

  function grund(l) {
    var ri = function (a, b) { return a + rnd(b - a + 1); };
    var v = rnd(l === "hb9" ? 7 : 6), a, b, c, d, e, k, s, show, js;
    if (v === 0) { a = ri(2, 20); b = ri(2, 9); c = ri(2, 9); d = ri(1, 30); show = a + " + " + b + " \u00b7 " + c + " \u2212 " + d; js = a + "+" + b + "*" + c + "-" + d; }
    else if (v === 1) { c = ri(2, 6); k = ri(2, 6); s = c * k; a = ri(1, s - 1); b = s - a; d = ri(2, 6); e = ri(2, 6); show = "(" + a + " + " + b + ") / " + c + " + " + d + " \u00b7 " + e; js = "(" + a + "+" + b + ")/" + c + "+" + d + "*" + e; }
    else if (v === 2) { a = ri(20, 60); b = ri(2, 6); c = ri(2, 12); d = ri(2, 12); show = a + " \u2212 " + b + " \u00b7 (" + c + " + " + d + ")"; js = a + "-" + b + "*(" + c + "+" + d + ")"; }
    else if (v === 3) { b = ri(2, 6); k = ri(2, 9); a = b * k; c = ri(2, 9); d = ri(2, 9); e = ri(1, 20); show = a + " / " + b + " + " + c + " \u00b7 " + d + " \u2212 " + e; js = a + "/" + b + "+" + c + "*" + d + "-" + e; }
    else if (v === 4) { a = ri(2, 15); b = ri(2, 6); c = ri(2, 6); d = ri(1, 6); e = ri(2, 5); k = ri(2, 6); show = a + " + " + b + " \u00b7 (" + c + " \u2212 " + d + ") + " + (e * k) + " / " + e; js = a + "+" + b + "*(" + c + "-" + d + ")+" + (e * k) + "/" + e; if (c <= d) return grund(l); }
    else if (v === 5) { a = ri(2, 9); b = ri(2, 9); c = ri(2, 12); d = ri(1, 20); show = a + " \u00b7 " + b + " + " + c + " \u00b7 " + c + " \u2212 " + d; js = a + "*" + b + "+" + c + "*" + c + "-" + d; }
    else { a = ri(2, 12); b = ri(2, 6); c = ri(10, 50); show = a + "\u00b2 + " + b + " \u00b7 " + b + "\u00b3 \u2212 " + c; js = a + "*" + a + "+" + b + "*" + b + "*" + b + "*" + b + "-" + c; }
    var r = Function("return " + js)();
    return T("Berechne: " + show, "Zuerst Klammern, dann Potenzen, dann Punkt vor Strich.<br>" + show + " = <b>" + plain(r) + "</b>");
  }

  /* Kürzel: Einheitenzeichen, Formelzeichen, Vorsätze */
  var EINH = [
    ["V", "Volt", "Spannung", 3], ["A", "Ampere", "Stromstärke", 3], ["\u03a9", "Ohm", "Widerstand", 3], ["W", "Watt", "Leistung", 3],
    ["Hz", "Hertz", "Frequenz", 3], ["F", "Farad", "Kapazität", 3], ["H", "Henry", "Induktivität", 3], ["s", "Sekunde", "Zeit", 3],
    ["m", "Meter", "Länge", 3], ["Wh", "Wattstunde", "Energie", 3], ["Ws", "Wattsekunde (= Joule)", "Energie", 3], ["dB", "Dezibel", "Verhältnis (Verstärkung oder Dämpfung)", 3],
    ["VA", "Voltampere", "Scheinleistung", 9], ["var", "Voltampere reaktiv", "Blindleistung", 9], ["S", "Siemens", "Leitwert", 9],
    ["dBm", "Dezibel bezogen auf 1 mW", "Leistungspegel", 9], ["J", "Joule", "Energie", 9], ["Ah", "Amperestunde", "Ladung (Akkukapazität)", 9]
  ];
  var FORMELZ = [
    ["U", "Spannung", "Volt (V)", 3], ["I", "Stromstärke", "Ampere (A)", 3], ["R", "Widerstand", "Ohm (\u03a9)", 3], ["P", "Leistung", "Watt (W)", 3],
    ["W", "Arbeit oder Energie", "Wattstunde (Wh) oder Wattsekunde (Ws)", 3], ["f", "Frequenz", "Hertz (Hz)", 3], ["T", "Periodendauer", "Sekunde (s)", 3],
    ["\u03bb", "Wellenlänge", "Meter (m)", 3], ["t", "Zeit", "Sekunde (s)", 3], ["c", "Lichtgeschwindigkeit", "Meter pro Sekunde (m/s)", 3],
    ["C", "Kapazität", "Farad (F)", 9], ["L", "Induktivität", "Henry (H)", 9], ["X_L", "induktiver Blindwiderstand", "Ohm (\u03a9)", 9], ["X_C", "kapazitiver Blindwiderstand", "Ohm (\u03a9)", 9], ["Z", "Impedanz (Scheinwiderstand)", "Ohm (\u03a9)", 9]
  ];
  var VORS = [
    ["m", "Milli", "10\u207b\u00b3", "ein Tausendstel", 3], ["k", "Kilo", "10\u00b3", "tausend", 3], ["M", "Mega", "10\u2076", "eine Million", 3], ["\u00b5", "Mikro", "10\u207b\u2076", "ein Millionstel", 3],
    ["p", "Piko", "10\u207b\u00b9\u00b2", "ein Billionstel", 9], ["n", "Nano", "10\u207b\u2079", "ein Milliardstel", 9], ["G", "Giga", "10\u2079", "eine Milliarde", 9]
  ];
  var GRIECH = [
    ["\u03bb", "Lambda", "Wellenlänge", 3], ["\u03a9", "Omega (gross)", "die Einheit Ohm", 3], ["\u00b5", "My", "der Vorsatz Mikro", 3], ["\u03c0", "Pi", "die Kreiszahl (etwa 3,14)", 3],
    ["\u03b7", "Eta", "der Wirkungsgrad", 3], ["\u03b2", "Beta", "die Stromverstärkung des Transistors", 3], ["\u0394", "Delta (gross)", "eine Änderung oder Abweichung, zum Beispiel \u0394f", 3],
    ["\u03c1", "Rho", "der spezifische Widerstand", 9], ["\u03c9", "Omega (klein)", "die Kreisfrequenz (2\u03c0 \u00b7 f)", 9], ["\u03b5", "Epsilon", "die Permittivität", 9]
  ];
  function kuerzel(l) {
    var lv = l === "hb9" ? 9 : 3, t = rnd(8);
    var ei = EINH.filter(function (x) { return x[3] <= lv; }), fo = FORMELZ.filter(function (x) { return x[3] <= lv; }), vo = VORS.filter(function (x) { return x[4] <= lv; });
    var e, f, v;
    if (t === 0) { e = pick(ei); return T("Was bedeutet das Einheitenzeichen \u00ab" + e[0] + "\u00bb?", "<b>" + e[1] + "</b>, die Einheit der Grösse " + e[2] + "."); }
    if (t === 1) { e = pick(ei); return T("Welches Einheitenzeichen hat die Einheit " + e[1] + "?", "<b>" + e[0] + "</b> (Grösse: " + e[2] + ")"); }
    if (t === 2) { f = pick(fo); return T("Wofür steht das Formelzeichen \u00ab" + f[0].replace("X_L", "X\u2097") + "\u00bb" + (f[0] === "W" ? " (als Grösse, nicht als Einheit)" : "") + "?", "<b>" + f[1] + "</b>, gemessen in " + f[2] + "."); }
    if (t === 3) { f = pick(fo); return T("Mit welchem Formelzeichen schreibt man " + f[1] + "?", "<b>" + f[0] + "</b> (Einheit: " + f[2] + ")"); }
    if (t === 4) { v = pick(vo); return T("Was bedeutet der Vorsatz \u00ab" + v[0] + "\u00bb, zum Beispiel in " + v[0] + "Hz?", "<b>" + v[1] + "</b>, das heisst " + v[2] + " (" + v[3] + ")."); }
    if (t === 6) { var g = pick(GRIECH.filter(function (x) { return x[3] <= lv; })); return T("Wie heisst der griechische Buchstabe \u00ab" + g[0] + "\u00bb?", "<b>" + g[1] + "</b>"); }
    if (t === 7) { var h = pick(GRIECH.filter(function (x) { return x[3] <= lv; })); return T("Wofür steht der griechische Buchstabe " + h[1] + " (" + h[0] + ") in der Technik?", "<b>" + h[2] + "</b>"); }
    v = pick(vo); return T("Welcher Vorsatz steht für " + v[2] + " (" + v[3] + ")?", "<b>" + v[1] + " (" + v[0] + ")</b>");
  }

  var THEMEN = [
    { id: "grund", g: "Mathematik", n: "Grundrechenarten mit Klammern", f: grund, s: ["hb3", "hb9"] },
    { id: "prozent", g: "Mathematik", n: "Prozentrechnen und Toleranz", f: prozent, s: ["hb3", "hb9"] },
    { id: "si", g: "Mathematik", n: "Vorsätze und Zehnerpotenzen", f: si, s: ["hb3", "hb9"] },
    { id: "umstellen", g: "Mathematik", n: "Formeln umstellen", f: umstellen, s: ["hb3", "hb9"] },
    { id: "ohm", g: "Technik", n: "Ohmsches Gesetz", f: ohm, s: ["hb3", "hb9"] },
    { id: "leistung", g: "Technik", n: "Leistung und Energie", f: leistung, s: ["hb3", "hb9"] },
    { id: "schaltung", g: "Technik", n: "Reihen- und Parallelschaltung", f: schaltung, s: ["hb3", "hb9"] },
    { id: "kapspule", g: "Technik", n: "Kondensatoren und Spulen zusammenschalten", f: kapspule, s: ["hb3", "hb9"] },
    { id: "kirchhoff", g: "Technik", n: "Kirchhoffsche Regeln (Knoten und Masche)", f: kirchhoff, s: ["hb3", "hb9"] },
    { id: "freq", g: "Technik", n: "Frequenz, Wellenlänge und Antennenlänge", f: freq, s: ["hb3", "hb9"] },
    { id: "trafo", g: "Technik", n: "Transformator", f: trafo, s: ["hb3", "hb9"] },
    { id: "db", g: "Technik", n: "Dezibel", f: db, s: ["hb3", "hb9"] },
    { id: "pegel", g: "Technik", n: "Pegel in dBm und dBu", f: pegel, s: ["hb3", "hb9"] },
    { id: "ppm", g: "Technik", n: "Frequenzgenauigkeit in ppm", f: ppm, s: ["hb3", "hb9"] },
    { id: "pep", g: "Technik", n: "PEP und mittlere Leistung bei AM", f: pep, s: ["hb3", "hb9"] },
    { id: "kuerzel", g: "Mathematik", n: "Kürzel, Einheiten und Formelzeichen", f: kuerzel, s: ["hb3", "hb9"] },
    { id: "shunt", g: "Technik", n: "Messbereich erweitern (Shunt, Vorwiderstand)", f: shunt, s: ["hb9"] },
    { id: "logik", g: "Technik", n: "Logiktore (AND, OR, NAND, NOR, NOT)", f: logik, s: ["hb3", "hb9"] },
    { id: "datenrate", g: "Technik", n: "Datenrate, Symbolrate, Abtasttheorem", f: datenrate, s: ["hb9"] },
    { id: "snr", g: "Technik", n: "Signal-Rausch-Verhältnis und Rauschzahl", f: snr, s: ["hb3", "hb9"] },
    { id: "blind", g: "Technik", n: "Blindwiderstand (Spule, Kondensator)", f: blind, s: ["hb9"] },
    { id: "schwing", g: "Technik", n: "Schwingkreis", f: schwing, s: ["hb9"] }
  ];

  function make(level, ids, count, seed) {
    rng = seeded(seed);
    var ts = THEMEN.filter(function (t) { return (ids.indexOf("alle") >= 0 || ids.indexOf(t.id) >= 0) && t.s.indexOf(level) >= 0; });
    var out = [], seen = {}, tries = 0;
    while (out.length < count && tries < count * 40) {
      var t = ts[out.length % ts.length]; tries++;
      var a = t.f(level);
      if (seen[a.q]) continue;
      seen[a.q] = 1; out.push(a);
    }
    rng = Math.random;
    return out;
  }

  function init() {
    var root = document.getElementById("training");
    if (!root || root.getAttribute("data-ready")) return;
    root.setAttribute("data-ready", "1");
    var qs = new URLSearchParams(window.location.search);
    var level = qs.get("s") === "hb9" ? "hb9" : "hb3";
    var html = '<form class="tr-form"><div class="tr-grid"><div class="tr-links">' +
      '<fieldset><legend>Stufe und Anzahl</legend><span class="tr-zeile"><label><input type="radio" name="s" value="hb3"> HB3</label> <label><input type="radio" name="s" value="hb9"> HB9</label>' +
      ' <span class="tr-pipe">|</span> <label><input type="radio" name="n" value="10"> 10</label> <label><input type="radio" name="n" value="20" checked> 20</label> <label><input type="radio" name="n" value="30"> 30</label></span></fieldset>' +
      '<p><button type="submit" class="md-button md-button--primary">Blatt erzeugen</button></p></div>' +
      '<fieldset><legend>Thema (eines wählen)</legend><div id="tr-themen"></div></fieldset></div></form><div id="tr-out"></div>';
    root.innerHTML = html;
    var form = root.querySelector(".tr-form"), out = document.getElementById("tr-out");
    form.querySelector('input[name="s"][value="' + level + '"]').checked = true;

    function themenListe() {
      var lv = form.querySelector('input[name="s"]:checked').value;
      var gr = {}, h = "";
      THEMEN.forEach(function (t) { if (t.s.indexOf(lv) >= 0) { (gr[t.g] = gr[t.g] || []).push(t); } });
      h += '<p><label class="tr-th"><input type="radio" name="t" value="alle"> <strong>Alle Themen gemischt</strong></label></p>';
      Object.keys(gr).forEach(function (g) {
        h += "<p><strong>" + g + "</strong></p>";
        gr[g].forEach(function (t) { h += '<label class="tr-th"><input type="radio" name="t" value="' + t.id + '"> ' + t.n + "</label><br>"; });
      });
      document.getElementById("tr-themen").innerHTML = h;
      var wanted = (qs.get("t") || "").split(",");
      var any = false;
      form.querySelectorAll('input[name="t"]').forEach(function (c) { if (!any && wanted.indexOf(c.value) >= 0) { c.checked = true; any = true; } });
      if (!any) form.querySelector('input[name="t"]:not([value="alle"])').checked = true;
    }
    form.querySelectorAll('input[name="s"]').forEach(function (r) { r.addEventListener("change", themenListe); });
    themenListe();

    function aktuell() {
      var ids = [];
      form.querySelectorAll('input[name="t"]:checked').forEach(function (c) { ids.push(c.value); });
      return { s: form.querySelector('input[name="s"]:checked').value, t: ids, n: parseInt(form.querySelector('input[name="n"]:checked').value, 10) };
    }
    function link(c, seed, mode) {
      var p = new URLSearchParams({ s: c.s, t: c.t.join(","), n: c.n, k: seed, m: mode });
      return window.location.pathname + "?" + p.toString();
    }
    function zeige(c, seed, mode) {
      var aufg = make(c.s, c.t, c.n, seed);
      var h = '<h2>' + (mode === "loesung" ? "Lösungsblatt" : "Aufgabenblatt") + " " + c.s.toUpperCase() + " (Nr. " + seed + ")</h2>";
      var st = document.querySelector(".autor-fuss small");
      var kopf = '<div class="tr-id"><img src="../assets/images/favicon.png" alt="" width="40" height="40"><div><strong>Amateurfunk verstehen</strong><br>Lernen für HB3 und HB9 (Schweiz)<br><small>' + (st ? st.textContent.trim().replace(/\s+/g, " ") : "") + "</small></div></div>";
      var tn = c.t.indexOf("alle") >= 0 ? "Alle Themen gemischt" : THEMEN.filter(function (x) { return c.t.indexOf(x.id) >= 0 && x.s.indexOf(c.s) >= 0; }).map(function (x) { return x.n; }).join(", ");
      var hinw = '<p class="tr-hinweis"><strong>Thema:</strong> ' + tn + ". " + c.n + " Übungsaufgaben, die ich in diesem Lehrwerk selbst geschrieben habe. Gerundet auf 2 Stellen nach dem Komma.</p>";
      var label = (mode === "loesung" ? "Lösungsblatt " : "Aufgabenblatt ") + c.s.toUpperCase() + " \u00b7 Nr. " + seed;
      function bogen(teile) {
        var N = teile.length;
        return '<div class="tr-bogen">' + teile.map(function (p, k) {
          return '<section class="tr-seite"><div class="tr-kz"><span>Amateurfunk verstehen \u00b7 Lernen für HB3 und HB9 (Schweiz)</span><span>' + label + '</span></div><div class="tr-inhalt">' + p + '</div><div class="tr-fz"><span>\u00a9 1984 bis 2026 Marcel Sauder aka FerienBSD \u00b7 CC BY 4.0 \u00b7 www.sauder.ch/HAM-Radio/educ/lizkurs/</span><span>Seite ' + (k + 1) + " von " + N + "</span></div></section>";
        }).join("") + "</div>";
      }
      if (mode === "druck") {
        var n = aufg.length, LC = n > 20 ? 2 : 4, LM = n > 20 ? 2 : 3, P = 2; while (4 + 6 * (P - 2) + LC < n) P++;
        var L = n <= 4 ? n : Math.min(LC, Math.max(LM, n - 4 - 6 * (P - 2))), gr = [Math.min(4, n)];
        if (n > 4) { var mitte = n - gr[0] - L; while (mitte > 0) { var s = Math.min(6, mitte); gr.push(s); mitte -= s; } gr.push(L); }
        var teile = [], pos = 0;
        gr.forEach(function (g, k) {
          var r = "";
          if (k === 0) r += kopf + h + hinw + '<p class="tr-kopf">Name: ______________________ &nbsp; Datum: ______________</p>';
          r += '<table class="tr-blatt"><tbody>';
          aufg.slice(pos, pos + g).forEach(function (a, i) { r += '<tr><td class="tr-frage"><strong>' + (pos + i + 1) + ".</strong> " + a.q + '</td><td class="tr-platz"><span class="tr-res">Resultat:</span></td></tr>'; });
          r += "</tbody></table>"; pos += g;
          if (k === gr.length - 1) {
            r += '<div class="tr-streifen"><p>Resultate zur Kontrolle (abschneiden oder umknicken)</p><table><tbody>';
            for (var z = 0; z < aufg.length; z += 5) {
              r += "<tr>"; aufg.slice(z, z + 5).forEach(function (a, j) { r += "<th>" + (z + j + 1) + ".</th>"; }); r += "</tr><tr>";
              aufg.slice(z, z + 5).forEach(function (a) { var m = a.a.match(/<b>.*?<\/b>/g) || []; r += "<td>" + m.join(" bis ").replace(/<\/?b>/g, "").replace(/\u00a0/g, " ") + "</td>"; }); r += "</tr>";
            }
            r += "</tbody></table></div>";
          }
          teile.push(r);
        });
        h = bogen(teile);
      } else if (mode === "loesung") {
        var m1 = Math.min(10, aufg.length), rest = aufg.length - m1, pg = Math.max(1, Math.ceil(rest / 16)), sz = pg ? Math.ceil(rest / pg) : 0;
        var tl = [], q0 = 0, gs = [m1];
        for (var u = 0; u < rest; u += sz) gs.push(Math.min(sz, rest - u));
        gs.forEach(function (g, k) {
          var r = k === 0 ? kopf + h + hinw : "";
          r += '<ol start="' + (q0 + 1) + '">' + aufg.slice(q0, q0 + g).map(function (a) { return "<li>" + a.a + "</li>"; }).join("") + "</ol>";
          q0 += g; tl.push(r);
        });
        h = bogen(tl);
      } else {
        h += hinw;
        h += "<ol>";
        aufg.forEach(function (a) { h += '<li>' + a.q + '<details class="success"><summary>Lösung</summary><p>' + a.a + "</p></details></li>"; });
        h += "</ol>";
      }
      h += '<p class="tr-knoepfe">';
      if (mode === "bild") {
        h += '<button type="button" class="md-button werkstatt" id="tr-neu">Noch ein Blatt</button>';
      } else {
        h += '<a class="md-button tr-mode" data-mode="bild" href="' + link(c, seed, "bild") + '">Am Bildschirm</a>';
      }
      h += "</p>";
      if (mode === "bild" && c.t.length === 1) {
        var sc = window.__md_scope || new URL("../", location.href);
        var pf = function (nr, l) { return new URL("pdf/werkstatt/" + c.s + "-" + c.t[0] + "-" + nr + (l ? "-loesung" : "") + ".pdf", sc).href; };
        h += '<div class="tr-pdf"><h3>Als PDF herunterladen</h3><p>Fertige Blätter mit je 20 Aufgaben, Platz zum Schreiben und Kontrollstreifen. Dazu das passende Lösungsblatt.</p><table><tbody>';
        for (var nr = 1; nr <= 5; nr++) {
          h += "<tr><th>Blatt " + nr + '</th><td><a class="md-button werkstatt" download target="_blank" rel="noopener" href="' + pf(nr, false) + '">Aufgaben (PDF)</a></td><td><a class="md-button werkstatt" download target="_blank" rel="noopener" href="' + pf(nr, true) + '">Lösungen (PDF)</a></td></tr>';
        }
        h += "</tbody></table></div>";
      }
      root.setAttribute("data-blatt", (mode === "loesung" ? "Lösungsblatt" : "Aufgabenblatt") + " " + c.s.toUpperCase() + " \u00b7 Nr. " + seed);
      out.innerHTML = h;
      out.querySelectorAll("a.tr-mode").forEach(function (a) {
        a.addEventListener("click", function (ev) {
          ev.preventDefault(); ev.stopPropagation();
          var m = a.getAttribute("data-mode");
          try { window.history.replaceState(window.history.state, "", a.getAttribute("href")); } catch (e) {}
          zeige(c, seed, m);
          window.scrollTo(0, 0);
        });
      });
      out.querySelectorAll("button.tr-druckknopf").forEach(function (bt) {
        bt.addEventListener("click", function () {
          var m = bt.getAttribute("data-mode");
          try { window.history.replaceState(window.history.state, "", link(c, seed, m)); } catch (e) {}
          zeige(c, seed, m);
          window.scrollTo(0, 0);
          setTimeout(function () { window.print(); }, 250);
        });
      });
      var neu = document.getElementById("tr-neu");
      if (neu) neu.addEventListener("click", function () { zeige(aktuell(), Math.floor(Math.random() * 90000) + 10000, "bild"); });
      root.setAttribute("data-mode", mode);
      window.__trLetzte = { fn: zeige, c: c, seed: seed, temp: false };
    }
    if (!window.__trDruck) {
      window.__trDruck = true;
      window.addEventListener("beforeprint", function () {
        var r = document.getElementById("training"), L = window.__trLetzte;
        if (!r || !L || !L.fn) return;
        var m = r.getAttribute("data-mode");
        if (m === "bild") { L.fn(L.c, L.seed, "druck"); window.__trLetzte.temp = true; }
        m = r.getAttribute("data-mode");
        if (m === "druck" || m === "loesung") document.documentElement.classList.add("tr-druckmodus");
      });
      window.addEventListener("afterprint", function () {
        document.documentElement.classList.remove("tr-druckmodus");
        var L = window.__trLetzte;
        if (L && L.temp && L.fn && document.getElementById("training")) { L.temp = false; L.fn(L.c, L.seed, "bild"); }
      });
    }
    form.addEventListener("submit", function (e) { e.preventDefault(); zeige(aktuell(), Math.floor(Math.random() * 90000) + 10000, "bild"); });

    if (!qs.get("k") && qs.get("t")) { zeige(aktuell(), Math.floor(Math.random() * 90000) + 10000, "bild"); }
    if (qs.get("k")) {
      var cc = { s: level, t: (qs.get("t") || "").split(",").filter(Boolean), n: parseInt(qs.get("n"), 10) || 20 };
      var f = form.querySelector('input[name="n"][value="' + cc.n + '"]'); if (f) f.checked = true;
      if (cc.t.length) zeige(cc, parseInt(qs.get("k"), 10), qs.get("m") || "bild");
    }
  }
  init();
  if (typeof document$ !== "undefined") { document$.subscribe(init); }
  window.__trainingTest = { make: make, THEMEN: THEMEN };
})();
