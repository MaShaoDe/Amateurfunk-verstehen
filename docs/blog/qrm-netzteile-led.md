---
title: "QRM von Netzteilen und LED Lampen verstehen"
description: "Warum das Kurzwellenband plötzlich rauscht, wie Schaltnetzteile und LED Lampen stören und wie du den Störer findest und zähmst."
image: blog/qrm-vorschau.jpg
hide:
  - navigation
  - toc
---

<div class="bl" markdown="1">

<div class="bl-hero" markdown="1">
<div class="bl-hero-text" markdown="1">

<div class="bl-chips"><span class="bl-chip">Tech Blog</span><span class="bl-chip bl-chip--o">Störungen</span><span class="bl-chip bl-chip--g">Für Einsteiger</span><span class="bl-chip bl-chip--p">ca. 4 Min. Lesezeit</span></div>

<h1>QRM von Netzteilen und LED Lampen verstehen</h1>

<p class="bl-lead">Warum dein Kurzwellenband plötzlich rauscht, und was du dagegen tun kannst.</p>

[Störer finden](#detektiv){ .bl-btn .bl-btn--primary } [Was hilft?](#hilft){ .bl-btn }

<p class="bl-klein">13. Dezember 2026 · Marcel Sauder aka FerienBSD</p>

</div>

![Aquarell eines alten Radios, aus dem bunte Störsignale aufsteigen, daneben eine LED Lampe und ein Steckernetzteil](qrm-titelbild.jpg){ .bl-bild }
</div>

Du schaltest abends das Funkgerät ein, drehst aufs 40 m Band und hörst: nichts als ein Rauschteppich, S7, mal pfeifend, mal brummend. Gestern war es noch ruhig. Willkommen beim QRM, der Funkstörung von menschengemachten Quellen. Die gute Nachricht: Man kann den Störenfried fast immer finden, und oft auch zähmen.

<div class="bl-kurz" markdown="1">

<p>Kurz gesagt</p>

- :material-flash: **Ursache:** Schaltnetzteile, LED Treiber und Dimmer.
- :material-magnify: **Finden:** Sicherungen einzeln ausschalten und mit dem Portabelradio suchen.
- :material-tools: **Zähmen:** Gerät ersetzen, Ferritkerne, Abstand zur Antenne.

</div>

<div class="bl-section" markdown="1">

## Der Übeltäter: das Schaltnetzteil

Fast jedes moderne Gerät hat eines: Handyladegerät, LED Lampe, Fernseher, Laptopnetzteil, Solarwechselrichter. Ein Schaltnetzteil schaltet einen Transistor mit 30 bis 150 kHz hart ein und aus. Das ist effizient und klein, aber es hat einen Preis: Die steilen Rechteckflanken enthalten nicht nur die Schaltfrequenz, sondern auch deren Vielfache (Oberwellen), die bis weit in den Kurzwellenbereich reichen.

Gelangen diese Signale ins Netzkabel, wird das Kabel zur Sendeantenne. Das Haus strahlt dann Störungen ab, genau dort, wo du empfangen willst.

</div>

<div class="bl-section bl-section--o" markdown="1">

## Und die LED Lampe?

<div class="bl-cols" markdown="1">
<div class="bl-card bl-card--o" markdown="1">
<p class="bl-icon" markdown="1">:material-lightbulb-on-outline:</p>
<p class="bl-t" markdown="1">Die LED ist unschuldig</p>
Der Treiber im Sockel wandelt die 230 V in eine passende Gleichspannung um. Das ist ein kleines Schaltnetzteil, bei günstigen Lampen oft ohne ordentliche Entstörung.
</div>
<div class="bl-card bl-card--p" markdown="1">
<p class="bl-icon" markdown="1">:material-tune-vertical:</p>
<p class="bl-t" markdown="1">Dimmer machen Impulse</p>
Dimmer arbeiten mit Phasenanschnitt und erzeugen bei jeder Netzhalbwelle einen Impuls.
</div>
</div>

</div>

<div class="bl-section bl-section--p" markdown="1">

## So sieht und hört man es

<div class="bl-tabelle" markdown="1">

| Quelle | Typisches Bild | Typischer Klang |
| --- | --- | --- |
| Schaltnetzteil | Linien im regelmässigen Abstand (Vielfache der Schaltfrequenz), im SDR Wasserfall wie ein Zaun | Pfeifen, Zwitschern, Rasseln |
| LED Treiber | Breite Rauschberge oder Linienkamm | Dauerndes Rauschen, Brummen |
| Dimmer | Impulse im Takt von 100 Hz | Brummen, Knattern |

</div>

Der Wasserfall eines SDR ist hier Gold wert: Was das Ohr nur als «irgendwas rauscht» hört, wird plötzlich zur erkennbaren Struktur. Hier schlagen Alt und Neu eine Brücke. Ob du ein Röhrengerät oder ein SDR hast: Beide hören den Störer, das SDR zeigt ihn dir zusätzlich.

</div>

<div class="bl-section bl-section--o" markdown="1">

<h2 id="detektiv">Detektivarbeit in 5 Schritten</h2>

<div class="bl-steps" markdown="1">
<div class="bl-step" markdown="1">
<span class="bl-num">1</span>
<p class="bl-t" markdown="1">Zeitpunkt merken</p>
Kommt die Störung zu bestimmten Zeiten? Dann ist ein Gerät im Spiel, das zu diesen Zeiten läuft.
</div>
<div class="bl-step" markdown="1">
<span class="bl-num">2</span>
<p class="bl-t" markdown="1">Haus stromlos testen</p>
Mit einem batteriebetriebenen Empfänger (Portabelradio oder Handfunkgerät) hören. Dann nacheinander Sicherungen ausschalten. Verschwindet das Rauschen, ist der Verursacher in diesem Stromkreis.
</div>
<div class="bl-step" markdown="1">
<span class="bl-num">3</span>
<p class="bl-t" markdown="1">Geräte einzeln ausstecken</p>
Ladegeräte, LED Lampen, Netzteile, Fernseher. Jedes für sich.
</div>
<div class="bl-step" markdown="1">
<span class="bl-num">4</span>
<p class="bl-t" markdown="1">Mit dem Portabelradio suchen</p>
Ein AM Radio auf die gestörte Frequenz oder die Mittelwelle stellen und langsam durchs Haus tragen. Das Rauschen wird lauter, je näher du dem Störer kommst.
</div>
<div class="bl-step" markdown="1">
<span class="bl-num">5</span>
<p class="bl-t" markdown="1">Nachbarn nicht vergessen</p>
Hört die Störung beim Stromunterbruch im eigenen Haus nicht auf, kommt sie von aussen (Nachbarhaus, Wechselrichter, Strassenbeleuchtung).
</div>
</div>

<div class="bl-warn" markdown="1">
**Sicherheit:** Arbeite nur an den Sicherungen, nie im Verteiler.
</div>

</div>

<div class="bl-section bl-section--g" markdown="1">

<h2 id="hilft">Was hilft?</h2>

<div class="bl-cols" markdown="1">
<div class="bl-card bl-card--o" markdown="1">
<p class="bl-icon" markdown="1">:material-flash:</p>
<p class="bl-t" markdown="1">Am Störer</p>

- **Verursacher ersetzen.** Die billige LED Lampe oder das Ladegerät durch ein Markengerät tauschen. Das ist oft die wirksamste Massnahme.
- **Netzfilter** vor das störende Gerät stecken.

</div>
<div class="bl-card" markdown="1">
<p class="bl-icon" markdown="1">:material-link-variant:</p>
<p class="bl-t" markdown="1">Auf den Kabeln</p>

- **Ferritkerne** (Klappferrit) auf Netz- und Anschlusskabel. Das Material muss zum Frequenzbereich passen, Typ 31 eher für tiefe Kurzwelle, Typ 43 für höhere Bänder (Richtwerte, bitte nach Datenblatt prüfen).
- **Mantelwellensperre** auf dem Koaxkabel der Antenne, damit der Mantel kein Rauschen einfängt.

</div>
<div class="bl-card bl-card--g" markdown="1">
<p class="bl-icon" markdown="1">:material-antenna:</p>
<p class="bl-t" markdown="1">Am Empfang</p>

- **Abstand schaffen.** Die Antenne so weit wie möglich von Haus und Elektronik entfernt montieren. Jeder Meter zählt, weil die Störung im Nahfeld sehr schnell abnimmt.
- **Empfangsantenne.** Eine Magnetloop oder eine kleine, abgesetzte Antenne empfängt oft deutlich weniger Haushaltsrauschen als ein Draht am Haus.
- **Noise Blanker und Rauschunterdrückung.** Der Noise Blanker hilft vor allem bei Impulsstörungen (z.B. Dimmer), die Rauschunterdrückung (DSP) bei Dauerrauschen. Beides ist Pflaster, nicht Heilung.

</div>
</div>

</div>

<div class="bl-section bl-section--b" markdown="1">

## Wenn es der Nachbar ist

<div class="bl-cols" markdown="1">
<div class="bl-card bl-card--b" markdown="1">
<p class="bl-icon" markdown="1">:material-handshake-outline:</p>
<p class="bl-t" markdown="1">Freundlich anfangen</p>
Zuerst fragen, ob man gemeinsam nachsehen darf. Das Gerät ist meist nicht böswillig, sondern einfach schlecht entstört.
</div>
<div class="bl-card bl-card--g" markdown="1">
<p class="bl-icon" markdown="1">:material-gift-outline:</p>
<p class="bl-t" markdown="1">Ein Geschenk wirkt Wunder</p>
Ein gutes Ladegerät löst das Problem oft für beide Seiten. Hilft das nicht, kann der Funkclub beraten.
</div>
</div>

</div>

<div class="bl-merk" markdown="1">

Rauschen ist kein Schicksal. <span>Es hat eine Ursache, und die lässt sich suchen.</span>

</div>

<div class="bl-section" markdown="1">

## Weiterlesen im Lehrwerk

[Sicherheit und EMV (HB9, Kapitel 16)](../hb9/16-sicherheit-emv.md){ .bl-btn .bl-btn--primary } [Glossar](../technik/glossar.md){ .bl-btn } [Zurück zum Tech Blog](index.md){ .bl-btn }

</div>

<div class="bl-panel" markdown="1">

## Deine Erfahrung zählt

Welches Gerät hat bei dir schon einmal das Band zugerauscht? Wie hast du es gefunden? Erzähl es in der Gruppe, andere freuen sich über deinen Trick.

[Zur Facebook Gruppe](https://www.facebook.com/groups/amateurfunkverstehen){ .bl-btn } [Alle Beiträge](index.md){ .bl-btn .bl-btn--zweit }

</div>

</div>
