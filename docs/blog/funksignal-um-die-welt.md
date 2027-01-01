---
title: "Wie kommt ein Funksignal um die halbe Welt?"
description: "Wie die Ionosphäre Kurzwellensignale zur Erde zurückwirft, warum Tageszeit und Sonne zählen und welches Band wann funktioniert."
image: blog/ionosphaere-vorschau.jpg
hide:
  - navigation
  - toc
---

<div class="bl" markdown="1">

<div class="bl-hero" markdown="1">
<div class="bl-hero-text" markdown="1">

<div class="bl-chips"><span class="bl-chip">Tech Blog</span><span class="bl-chip bl-chip--o">Ausbreitung</span><span class="bl-chip bl-chip--g">Für Einsteiger</span><span class="bl-chip bl-chip--p">ca. 4 Min. Lesezeit</span></div>

<h1>Wie kommt ein Funksignal um die halbe Welt?</h1>

<p class="bl-lead">Mit wenig Leistung ans andere Ende der Erde: Die Ionosphäre macht es möglich.</p>

[Welches Band wann?](#baender){ .bl-btn .bl-btn--primary } [Selbst ausprobieren](#ausprobieren){ .bl-btn }

<p class="bl-klein">26. Dezember 2026 · Marcel Sauder aka FerienBSD</p>

</div>

![Skizze: Ein Funksignal geht vom Sender zur Ionosphäre, wird dort zur Erde zurückgeworfen und erreicht den Empfänger](ionosphaere.svg){ .bl-bild }
</div>

Du drehst am Abend am Kurzwellenempfänger und plötzlich meldet sich eine Station aus Südamerika, mit gerade einmal 100 Watt. Kein Satellit, kein Internet, nur ein Draht und etwas Physik. Der Trick liegt hoch über unseren Köpfen.

<div class="bl-kurz" markdown="1">

<p>Kurz gesagt</p>

- :material-weather-sunny: **Sonne:** Sie ionisiert hohe Luftschichten, die Ionosphäre.
- :material-swap-vertical: **Spiegel:** Kurzwellensignale werden dort zur Erde zurückgeworfen.
- :material-clock-outline: **Zeit:** Tageszeit und Sonnenaktivität entscheiden, welches Band offen ist.

</div>

<div class="bl-section bl-section--b" markdown="1">

## Was ist die Ionosphäre?

Die Sonne bestrahlt die dünne Luft in grosser Höhe so stark, dass Atome Elektronen verlieren. Es entstehen geladene Teilchen (Ionen und freie Elektronen). Diese Schichten heissen zusammen Ionosphäre. Sie beginnt etwa 60 km über dem Boden und reicht bis mehrere hundert Kilometer hinauf (Richtwerte).

Für uns zählt: Freie Elektronen können Funkwellen ablenken. Ein Kurzwellensignal, das schräg nach oben geht, wird in der Ionosphäre gebogen und kehrt zur Erde zurück. Es sieht aus, als würde es an einem Spiegel reflektiert.

<div class="bl-cols" markdown="1">
<div class="bl-card bl-card--o" markdown="1">
<p class="bl-icon" markdown="1">:material-weather-sunny:</p>
<p class="bl-t">Tagsüber</p>
Die Sonne ionisiert stark. Die untere Schicht (D) dämpft tiefe Frequenzen. Höhere Bänder können über die obere Schicht (F) weit tragen.
</div>
<div class="bl-card bl-card--p" markdown="1">
<p class="bl-icon" markdown="1">:material-weather-night:</p>
<p class="bl-t">Nachts</p>
Die untere Schicht verschwindet weitgehend. Tiefe Bänder tragen dann oft sehr weit, höhere Bänder werden häufig schwächer.
</div>
</div>

</div>

<div class="bl-section bl-section--o" markdown="1">

## Warum nicht jede Frequenz zurückkommt

Je höher die Frequenz, desto weniger lässt sich eine Welle biegen. Über einer Grenzfrequenz, die sich ständig ändert, geht das Signal durch die Ionosphäre hindurch ins All. Darum sind die hohen Bänder oft leer und öffnen sich nur zu bestimmten Zeiten.

Zwischen dem Ende der Bodenwelle und dem Punkt, an dem das zurückgeworfene Signal ankommt, gibt es eine Zone ohne Empfang, die tote Zone. Dort hörst du die Station nicht, in 1000 km Entfernung aber vielleicht laut.

</div>

<div class="bl-section bl-section--g" markdown="1">

<h2 id="baender">Welches Band wann?</h2>

<div class="bl-tabelle" markdown="1">

| Band | Tag | Nacht | Typisch |
| --- | --- | --- | --- |
| 80 m und 40 m | meist nah und mittlere Entfernung | oft weltweit | Abend und Nacht |
| 20 m | oft weltweit | wird häufig ruhiger | Tagsüber und Abend |
| 15 m und 10 m | nur bei hoher Sonnenaktivität offen | meist zu | Tagsüber, Zyklus abhängig |

</div>

Das sind **Richtwerte**. Die Realität schwankt mit Jahreszeit, Sonnenaktivität und Wetter im Weltraum. Die Sonne wechselt etwa alle 11 Jahre zwischen ruhig und aktiv. Bei hoher Aktivität öffnen sich die hohen Bänder besonders oft.

</div>

<div class="bl-section bl-section--p" markdown="1">

<h2 id="ausprobieren">Selbst ausprobieren in 3 Schritten</h2>

<div class="bl-steps" markdown="1">
<div class="bl-step" markdown="1">
<span class="bl-num">1</span>
<p class="bl-t">Morgens hören</p>
Hör kurz nach Sonnenaufgang auf 40 m und 20 m rein. Notiere, was du hörst.
</div>
<div class="bl-step" markdown="1">
<span class="bl-num">2</span>
<p class="bl-t">Mittags vergleichen</p>
Gleiche Bänder, gleiche Antenne. Was ist neu, was ist weg?
</div>
<div class="bl-step" markdown="1">
<span class="bl-num">3</span>
<p class="bl-t">Abends wiederholen</p>
Jetzt sind oft die tiefen Bänder voller Stationen aus fernen Ländern.
</div>
</div>

Wer nicht selbst sendet, kann mit einem SDR oder einem Webempfänger mithören und ein Band über den Tag beobachten.

</div>

<div class="bl-merk" markdown="1">

Die Ionosphäre ist <span>dein Spiegel am Himmel, und er verändert sich jede Stunde.</span>

</div>

<div class="bl-section" markdown="1">

## Weiterlesen im Lehrwerk

[Ausbreitung (HB3)](../hb3/kurs/23-ausbreitung.md){ .bl-btn .bl-btn--primary } [Funkwellenausbreitung (HB9, Kapitel 8)](../hb9/08-funkwellenausbreitung.md){ .bl-btn } [Zurück zum Tech Blog](index.md){ .bl-btn }

</div>

<div class="bl-panel" markdown="1">

## Deine Erfahrung zählt

Welche weiteste Station hast du schon gehört oder erreicht? Und zu welcher Tageszeit? Erzähl es in der Gruppe, andere freuen sich auf deine Geschichte.

[Zur Facebook Gruppe](https://www.facebook.com/groups/amateurfunkverstehen){ .bl-btn } [Alle Beiträge](index.md){ .bl-btn .bl-btn--zweit }

</div>

</div>
