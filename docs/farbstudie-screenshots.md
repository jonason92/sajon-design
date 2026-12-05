# Farbstudie v1 — Screenshot-Extraktion (2026-12-05)

20 Screenshots (Auswahl aus 75+) der bestehenden Auftritte. Methode: Pixel-Samples
nach Hue/Saettigung/Value gefiltert, Median. JPEG-Screenshots => Toleranz ~±8.
Screenshot-Referenzen sind lokal abgelegt, nicht im Repo.

## Kategorisierung der 20 Shots

| Datei | Auftritt | Rolle |
|---|---|---|
| 7743 | sajon.ch / GmbH-Landing | Narwhal-Logo, Tusche/Papier |
| 7747 | Die Bruecke (jonason.ch) | Creme, Rot-Akzente, minimal |
| 7753 | THE BRIDGE UI | Weiss, Blau-Chips |
| 7755 | jonason.ch/shop GmbH-Seite | Creme-Serif, dunkelrote Akzente |
| 7759 | Bibliothek-Plattform (zh) | Creme, Rot |
| 7763 | Sajon Publishing (light) | Weiss, Gruen-Akzente, Narwhal |
| 7767 | Sajon Publishing (dark) | Dunkelgruen-Schwarz, gruene Nav |
| 7771 | archiv.sajon.shop Start | Creme, Gold-Zeilen, Serif |
| 7773 | Lebendige Bibliothek | Creme, Weinrot-Display |
| 7775 | «lebende Substanz» Panel | Burgund-Panel auf Creme |
| 7777 | Software-Mix Infografik | Weiss, dezent |
| 7795 | Archiv «Maerchenwald» | Creme, Oliv-Tags |
| 7797 | Archiv «Sajon Notizen» | Creme, Dunkelgruen-Button |
| 7799 | editions.sajon «Massstab» | Creme, Violett-Links |
| 7825 | Ethics Framework (zh) | Dunkelviolett, Violett-Akzent |
| 7827 | editions.sajon Slider | Hellblau-Dummy, Blau-Slider |
| 7829 | archiv.sajon.shop Text | Creme, Gold «EXPANSIONS» |
| 7861 | Ethics Framework History | Dunkelviolett, Timeline-Violett |
| 7863 | Galerie-Uebersicht | Meta |
| 7865 | Galerie-Uebersicht | Meta |

## Gesamplete Werte (Median)

- Ethics bg: #21192E (Bandbreite, Dunkelgrund ~#16112E) · Violett dim: #5A4699
- Editions Blau: #2F6AA6 (Slider) · Hellblau: #84A6CB (Buch-Dummy)
- Publishing Gruen: #26965E (Light, Median) · Dunkelgrund: #15201A
- Archiv Creme: #E7DACA · Gold: #BEAA72 · Button: #0C4116
- Weinrot (sajon.ch/shop): #8C382C · Burgund-Panel: #6A3E3D
- Oliv-Tags (7795): zu wenige gesaettigte Pixel — Nachsample noetig
- Anthroposophia: kein Shot in dieser Auswahl — offen

## Abgleich Euria-Extrakt vs. Samples

| Token | Euria | Sample | Status |
|---|---|---|---|
| ethics-core | #7C5CFF | (dim #5A4699) | [EURIA] uebernommen, Sample deckt nur dim |
| ethics-bg | #16112E | #21192E | konsistent (Band) |
| editions-base | #0D2B3E | — | unverifiziert |
| editions-gelb | #F2C200 | — | unverifiziert |
| pub-green | #158A5F | #26965E | leicht abweichend, Sample uebernommen |
| pub-amber | #E08A2E | — | unverifiziert |
| archiv-cream | #ECE5D6 (Euria) | #E7DACA | Sample uebernommen |

## Fazit

Die Euria-Palette ist richtungsrichtig, aber Naeherung. tokens.css v1 nutzt
Screenshot-Samples wo vorhanden, markiert Euria-Werte als [EURIA]/unverifiziert.
Naechste Samples: Oliv-Tags, Editions-Petrol/Gelb, Pub-Amber, Anthroposophia
(restliche ~55 Screenshots oder Live-CSS-Abgleich).
