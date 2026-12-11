---
description: "Störungen und elektromagnetische Verträglichkeit (EMV): Ursachen, Oberwellen, Filter und Abhilfe, mit Übungen zur Amateurfunkprüfung HB3."
---

# Lektion 25: Störungen und EMV

!!! abstract "Das lernst du in dieser Lektion"
    - Wie Störungen entstehen
    - Was Oberwellen und Übersteuerung sind
    - Was du gegen Störungen tun kannst

*Dauer: etwa 30 Minuten. Voraussetzung: [Lektion 24](24-messen.md).*

## Was ist EMV?

**EMV** heisst **elektromagnetische Verträglichkeit**. Geräte sollen einander nicht stören und selbst nicht gestört werden.

Ein Störproblem hat immer drei Teile:

<div class="grafik" markdown="0"><svg style="width:540px;max-width:100%;height:auto;display:block;margin:1rem auto;" viewbox="0 0 580 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Störquelle, Kopplungsweg und Störsenke"><rect x="40" y="20" width="130" height="44" rx="6" fill="none" stroke="currentColor" stroke-width="2"></rect><text fill="currentColor" font-family="sans-serif" font-size="12" text-anchor="middle" x="105.0" y="46.0">Störquelle</text><line stroke="currentColor" stroke-width="2" x1="170" x2="224" y1="42.0" y2="42.0"></line><polygon fill="currentColor" points="230,42.0 222,38.0 222,46.0"></polygon><rect x="230" y="20" width="130" height="44" rx="6" fill="none" stroke="currentColor" stroke-width="2"></rect><text fill="currentColor" font-family="sans-serif" font-size="12" text-anchor="middle" x="295.0" y="39.0">Kopplungs-</text><text fill="currentColor" font-family="sans-serif" font-size="12" text-anchor="middle" x="295.0" y="53.0">weg</text><line stroke="currentColor" stroke-width="2" x1="360" x2="414" y1="42.0" y2="42.0"></line><polygon fill="currentColor" points="420,42.0 412,38.0 412,46.0"></polygon><rect x="420" y="20" width="130" height="44" rx="6" fill="none" stroke="currentColor" stroke-width="2"></rect><text fill="currentColor" font-family="sans-serif" font-size="12" text-anchor="middle" x="485.0" y="46.0">Störsenke</text><text fill="currentColor" font-family="sans-serif" font-size="11" text-anchor="middle" x="105" y="92">zum Beispiel: Sender,</text><text fill="currentColor" font-family="sans-serif" font-size="11" text-anchor="middle" x="105" y="106">Schaltnetzteil</text><text fill="currentColor" font-family="sans-serif" font-size="11" text-anchor="middle" x="295" y="92">Luft, Netzleitung,</text><text fill="currentColor" font-family="sans-serif" font-size="11" text-anchor="middle" x="295" y="106">Kabel</text><text fill="currentColor" font-family="sans-serif" font-size="11" text-anchor="middle" x="485" y="92">Radio, Fernseher,</text><text fill="currentColor" font-family="sans-serif" font-size="11" text-anchor="middle" x="485" y="106">dein Empfänger</text></svg></div>

Das gilt in beide Richtungen: Dein Sender kann andere stören, und andere Geräte können deinen Empfang stören.

## Ursachen von Störungen

- **Oberwellen:** ein Sender erzeugt neben der Sendefrequenz auch Vielfache davon. Sie fallen auf andere Frequenzen und können zum Beispiel den Fernseher stören. Das **Tiefpassfilter** am Senderausgang dämpft sie (Lektion 19).
- **Übersteuerung:** ein sehr starkes Sendesignal kommt in ein fremdes Gerät (Radio, Verstärker, Telefon), das es nicht sauber verarbeitet. Das Gerät hört dich dann auf allen Programmen.
- **Zu breites Signal (Splatter):** Wenn du übersteuerst, wird dein Signal breit und stört Nachbarfrequenzen.
- **Leitungen als Antennen:** Kabel nehmen HF auf und führen sie ins Gerät.
- **Mantelwellen:** HF fliesst aussen auf dem Koaxkabel und strahlt ab.

## Störungen im eigenen Empfang (QRM)

Häufige Störquellen im Haus sind **Schaltnetzteile**, LED-Lampen, Computer, Ladegeräte und Heizungssteuerungen. Sie rauschen oder pfeifen im Empfänger.

## Was hilft?

1. **Störquelle finden:** Gerät für Gerät ausschalten und im Empfänger beobachten
2. **Antenne weg von der Störquelle:** Abstand hilft sehr
3. **Ferrite:** Ferritkerne oder -ringe auf Kabeln dämpfen Mantelwellen und Störungen auf Leitungen
4. **Filter:** Netzfilter oder Tiefpassfilter
5. **Abschirmung und Erdung:** metallische Gehäuse und gute Verbindungen
6. **Leistung senken:** wenn dein Sender ein fremdes Gerät stört, hilft weniger Leistung und ein sauberes Signal

Bei Empfangsstörungen empfiehlt das BAKOM, zuerst im eigenen Haushalt nach der Quelle zu suchen. Erst dann ist eine Meldung sinnvoll.

!!! note "Merksatz"
    Störquelle, Kopplungsweg, Störsenke. Wer einen der drei Teile unterbricht, löst das Problem.

!!! tip "Prüfungstipp"
    Oberwellen bekämpfst du mit einem Tiefpass am Senderausgang. Übersteuerung bekämpfst du mit weniger Pegel am Mikrofon.

## Störung durch das Kabelfernsehnetz

Ein Kabelfernsehnetz überträgt Fernsehkanäle auch zwischen den normalen Kanälen, auf **Sonderkanälen**. Einige davon liegen in oder nahe bei Amateurfunkbändern. Ist das Netz **undicht**, zum Beispiel durch eine lose Steckerverbindung oder schlechte Abschirmung, strahlt es diese Signale aus. Dein Empfänger hört sie dann wie eine Funkstation.

!!! example "Beispiel aus dem Prüfungsstoff"
    Du suchst das 2-m-Band ab und hörst auf 145,750 MHz Sprache und Musik. Ursache ist der **Tonträger** eines Sonderkanals des Kabelnetzes. Der zugehörige Bildträger liegt 5,5 MHz tiefer, bei 140,250 MHz.

- **Erkennen:** Das Signal ist dauernd da, hat keinen Funkverkehr und kein Rufzeichen. Sprache und Musik aus dem Fernsehton sind typisch.
- **Was tun:** Der Fehler liegt im Kabelnetz, nicht bei dir. Informiere den **Netzbetreiber**, damit er das Leck sucht und abdichtet.

!!! info "Hinweis des BAKOM"
    Das BAKOM schreibt im Merkblatt (Ausgabe vom 30.09.2026, Ziffer 1.9), Störungen gingen meistens nicht auf undichte Kabelnetze zurück, sondern auf mangelhafte Installationen in Wohnungen und Gebäuden. Prüfe darum zuerst die Geräte im eigenen Haus. Das BAKOM misst bei solchen Meldungen in der Regel nicht.

## Funkenlöscher

Öffnest du einen Kontakt, durch den Strom in eine **Spule** fliesst (Relais, Motor, Klingel), entsteht durch **Selbstinduktion** eine **Spannungsspitze**. Sie lässt am Kontakt einen **Funken** überspringen. Der Funke ist ein kurzer Störimpuls auf vielen Frequenzen. Im Radio hörst du ihn als **Knacken**.

Dagegen hilft ein **Funkenlöscher**. Das ist ein **RC-Glied** aus Widerstand und Kondensator in Reihe, **parallel zum Kontakt**.

<div class="grafik" markdown="0"><svg role="img" aria-label="Funkenlöscher: Schalter in Reihe mit einer Spule, parallel zum Schalter ein Widerstand und ein Kondensator in Reihe" style="width:380px;max-width:100%;height:auto;display:block;margin:1rem auto;" viewbox="0 0 380 215" xmlns="http://www.w3.org/2000/svg"><line stroke="currentColor" stroke-width="2" x1="40" x2="110" y1="90" y2="90"></line><circle cx="110" cy="90" r="4" fill="currentColor"></circle><circle cx="235" cy="90" r="4" fill="currentColor"></circle><line stroke="currentColor" stroke-width="2" x1="110" x2="222" y1="90" y2="64"></line><line stroke="currentColor" stroke-width="2" x1="235" x2="330" y1="90" y2="90"></line><line stroke="currentColor" stroke-width="2" x1="110" x2="110" y1="90" y2="35"></line><line stroke="currentColor" stroke-width="2" x1="110" x2="140" y1="35" y2="35"></line><rect x="140" y="27" width="40" height="16" fill="none" stroke="currentColor" stroke-width="2"></rect><line stroke="currentColor" stroke-width="2" x1="180" x2="196" y1="35" y2="35"></line><line stroke="currentColor" stroke-width="3" x1="196" x2="196" y1="21" y2="49"></line><line stroke="currentColor" stroke-width="3" x1="206" x2="206" y1="21" y2="49"></line><line stroke="currentColor" stroke-width="2" x1="206" x2="235" y1="35" y2="35"></line><line stroke="currentColor" stroke-width="2" x1="235" x2="235" y1="35" y2="90"></line><text fill="currentColor" font-family="sans-serif" font-size="14" text-anchor="middle" x="160" y="18">R</text><text fill="currentColor" font-family="sans-serif" font-size="14" text-anchor="middle" x="201" y="14">C</text><text fill="currentColor" font-family="sans-serif" font-size="13" text-anchor="middle" x="172" y="118">Schalter</text><text fill="currentColor" font-family="sans-serif" font-size="12" text-anchor="end" x="100" y="56">Funkenlöscher</text><line stroke="currentColor" stroke-width="2" x1="40" x2="40" y1="90" y2="120"></line><line stroke="currentColor" stroke-width="3" x1="28" x2="52" y1="120" y2="120"></line><line stroke="currentColor" stroke-width="3" x1="34" x2="46" y1="130" y2="130"></line><line stroke="currentColor" stroke-width="2" x1="40" x2="40" y1="130" y2="190"></line><text fill="currentColor" font-family="sans-serif" font-size="13" text-anchor="start" x="58" y="116">+</text><line stroke="currentColor" stroke-width="2" x1="330" x2="330" y1="90" y2="110"></line><path d="M330 110 a10 10 0 0 1 0 20 a10 10 0 0 1 0 20 a10 10 0 0 1 0 20" fill="none" stroke="currentColor" stroke-width="2"></path><line stroke="currentColor" stroke-width="2" x1="330" x2="330" y1="170" y2="190"></line><line stroke="currentColor" stroke-width="2" x1="40" x2="330" y1="190" y2="190"></line><text fill="currentColor" font-family="sans-serif" font-size="13" text-anchor="start" x="352" y="145">Spule</text><text fill="currentColor" font-family="sans-serif" font-size="12" text-anchor="start" x="352" y="161">(Relais)</text></svg></div>

- Der **Kondensator** nimmt die Spannungsspitze auf.
- Der **Widerstand** begrenzt den Strom beim Laden und Entladen.
- Der Funke wird klein oder bleibt ganz aus.

!!! tip "Bei Gleichstrom-Relais"
    Eine **Diode parallel zur Spule**, in Sperrrichtung zur Betriebsspannung, schützt ebenfalls (Freilaufdiode).

## Mini-Übung

1. Welche drei Teile hat ein Störproblem?
2. Was sind Oberwellen?
3. Womit dämpft man Oberwellen am Sender?
4. Nenne zwei Störquellen im Haushalt.
5. Was machst du zuerst, wenn dein Empfang gestört ist?
6. Wie ist ein Funkenlöscher aufgebaut?

??? success "Resultate anzeigen"

    | Aufgabe | Resultat |
    | --- | --- |
    | 1 | Störquelle, Kopplungsweg, Störsenke |
    | 2 | Vielfache der Sendefrequenz |
    | 3 | mit einem Tiefpassfilter |
    | 4 | zum Beispiel Schaltnetzteil und LED-Lampe |
    | 5 | Quelle im eigenen Haushalt suchen, Geräte einzeln ausschalten |
    | 6 | RC-Glied (Widerstand und Kondensator in Reihe) parallel zum Kontakt |

## Das Wichtigste in 3 Sätzen

- Eine Störung besteht aus Quelle, Kopplungsweg und Senke.
- Oberwellen dämpft ein Tiefpass, Übersteuerung vermeidest du mit weniger Pegel.
- Zuerst die Störquelle im eigenen Haus suchen.

**Weiter:** [Lektion 26: Sicherheit und Strahlung (NIS)](26-sicherheit-nis.md)

---

*© 1984 bis 2026 Marcel Sauder aka FerienBSD. Lizenz: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.de). Du darfst die Inhalte teilen und bearbeiten, wenn du den Urheber nennst.*
