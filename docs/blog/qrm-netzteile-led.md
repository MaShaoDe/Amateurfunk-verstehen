---
title: "QRM von Netzteilen und LED Lampen verstehen"
description: "Warum das Kurzwellenband plötzlich rauscht, wie Schaltnetzteile und LED Lampen stören und wie du den Störer findest und zähmst."
---

# QRM von Netzteilen und LED Lampen verstehen

*Warum dein Kurzwellenband plötzlich rauscht, und was du dagegen tun kannst.*

![Aquarell eines alten Radios, aus dem bunte Störsignale aufsteigen, daneben eine LED Lampe und ein Steckernetzteil](qrm-titelbild.jpg){ width="480" loading="lazy" }

*Bild: Marcel Sauder, erstellt mit KI Hilfe, CC BY 4.0, Namensnennung «FerienBSD aka Marcel Sauder».*

!!! note "Stand"
    13. Dezember 2026. Der Artikel ist noch nicht fachlich gegengelesen. Richtwerte sind als solche markiert. Hinweise und Korrekturen sind willkommen.

Du schaltest abends das Funkgerät ein, drehst aufs 40 m Band und hörst: nichts als ein Rauschteppich, S7, mal pfeifend, mal brummend. Gestern war es noch ruhig. Willkommen beim QRM, der Funkstörung von menschengemachten Quellen. Die gute Nachricht: Man kann den Störenfried fast immer finden, und oft auch zähmen.

## Der Übeltäter: das Schaltnetzteil

Fast jedes moderne Gerät hat eines: Handyladegerät, LED Lampe, Fernseher, Laptopnetzteil, Solarwechselrichter. Ein Schaltnetzteil schaltet einen Transistor mit 30 bis 150 kHz hart ein und aus. Das ist effizient und klein, aber es hat einen Preis: Die steilen Rechteckflanken enthalten nicht nur die Schaltfrequenz, sondern auch deren Vielfache (Oberwellen), die bis weit in den Kurzwellenbereich reichen.

Gelangen diese Signale ins Netzkabel, wird das Kabel zur Sendeantenne. Das Haus strahlt dann Störungen ab, genau dort, wo du empfangen willst.

## Und die LED Lampe?

Die LED selbst ist unschuldig. Der Treiber im Sockel ist es, der die 230 V in eine passende Gleichspannung umwandelt. Das ist ein kleines Schaltnetzteil, bei günstigen Lampen oft ohne ordentliche Entstörung. Dazu kommen Dimmer, die mit Phasenanschnitt arbeiten und bei jeder Netzhalbwelle einen Impuls erzeugen.

## So sieht und hört man es

| Quelle | Typisches Bild | Typischer Klang |
| --- | --- | --- |
| Schaltnetzteil | Linien im regelmässigen Abstand (Vielfache der Schaltfrequenz), im SDR Wasserfall wie ein Zaun | Pfeifen, Zwitschern, Rasseln |
| LED Treiber | Breite Rauschberge oder Linienkamm | Dauerndes Rauschen, Brummen |
| Dimmer | Impulse im Takt von 100 Hz | Brummen, Knattern |

Der Wasserfall eines SDR ist hier Gold wert: Was das Ohr nur als «irgendwas rauscht» hört, wird plötzlich zur erkennbaren Struktur. Hier schlagen Alt und Neu eine Brücke. Ob du ein Röhrengerät oder ein SDR hast: Beide hören den Störer, das SDR zeigt ihn dir zusätzlich.

## Detektivarbeit in 5 Schritten

1. **Zeitpunkt merken.** Kommt die Störung zu bestimmten Zeiten? Dann ist ein Gerät im Spiel, das zu diesen Zeiten läuft.
2. **Haus stromlos testen.** Mit einem batteriebetriebenen Empfänger (Portabelradio oder Handfunkgerät) hören. Dann nacheinander Sicherungen ausschalten. Verschwindet das Rauschen, ist der Verursacher in diesem Stromkreis. Arbeite nur an den Sicherungen, nie im Verteiler.
3. **Geräte einzeln ausstecken.** Ladegeräte, LED Lampen, Netzteile, Fernseher. Jedes für sich.
4. **Mit dem Portabelradio suchen.** Ein AM Radio auf die gestörte Frequenz oder die Mittelwelle stellen und langsam durchs Haus tragen. Das Rauschen wird lauter, je näher du dem Störer kommst.
5. **Nachbarn nicht vergessen.** Hört die Störung beim Stromunterbruch im eigenen Haus nicht auf, kommt sie von aussen (Nachbarhaus, Wechselrichter, Strassenbeleuchtung).

## Was hilft?

- **Verursacher ersetzen.** Die billige LED Lampe oder das Ladegerät durch ein Markengerät tauschen. Das ist oft die wirksamste Massnahme.
- **Netzfilter** vor das störende Gerät stecken.
- **Ferritkerne** (Klappferrit) auf Netz- und Anschlusskabel. Das Material muss zum Frequenzbereich passen, Typ 31 eher für tiefe Kurzwelle, Typ 43 für höhere Bänder (Richtwerte, bitte nach Datenblatt prüfen).
- **Mantelwellensperre** auf dem Koaxkabel der Antenne, damit der Mantel kein Rauschen einfängt.
- **Abstand schaffen.** Die Antenne so weit wie möglich von Haus und Elektronik entfernt montieren. Jeder Meter zählt, weil die Störung im Nahfeld sehr schnell abnimmt.
- **Empfangsantenne.** Eine Magnetloop oder eine kleine, abgesetzte Antenne empfängt oft deutlich weniger Haushaltsrauschen als ein Draht am Haus.
- **Noise Blanker und Rauschunterdrückung.** Der Noise Blanker hilft vor allem bei Impulsstörungen (z.B. Dimmer), die Rauschunterdrückung (DSP) bei Dauerrauschen. Beides ist Pflaster, nicht Heilung.

## Wenn es der Nachbar ist

Zuerst freundlich fragen, ob man gemeinsam nachsehen darf. Das Gerät ist meist nicht böswillig, sondern einfach schlecht entstört. Ein Geschenk (ein gutes Ladegerät) wirkt oft Wunder. Hilft das nicht, kann der Funkclub beraten. Wie weit Behörden in solchen Fällen helfen, ist hier noch nicht geprüft.

## Merksatz

> Rauschen ist kein Schicksal. Es hat eine Ursache, und die lässt sich suchen.

## Deine Erfahrung zählt

Welches Gerät hat bei dir schon einmal das Band zugerauscht? Wie hast du es gefunden? Erzähl es in der Facebook Gruppe [Amateurfunk verstehen](https://www.facebook.com/groups/amateurfunkverstehen), andere freuen sich über deinen Trick.
