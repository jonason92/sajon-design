# Sajon Design

Sparte Design der Sajon GmbH: Design Tokens, Templates und Example Sheets.
**Rein digitaler Grafik-/Design-Hub** — keine Kontakt-, Orts- oder Namensdaten;
Verknuepfung ans Oekosystem ausschliesslich per GitHub. Geteilte Referenzbilder
liegen nicht im Repo — nur extrahierte Tokens und Studien.

## Struktur

- `tokens.css` — zentrale Design Tokens (Haus-Atlas v1.6), Quelle je Token markiert.
- `docs/` — Planungsskizze, Farbstudien und Entscheidungen.
- `components/` — token-basierte CSS-Bausteine inklusive Naturinformatik/Aetherkunst.
- `fonts/` — Webfonts und Lizenz-Notizen.
- `site/` — index.html (interaktiver Bananenbaum und Farblabor), atelier.html,
  jungle.html, vulkan.html, anthroposophia.html, teer.html und wegweiser.html.
- `templates/` — Template-Drafts.
- `altversionen/` — aeltere Paletten/Templates, **nie loeschen**.

## Hauptseite v2.0

Der SVG-Bananenbaum ist ein bedienbarer Design-Index. Sechs Fruechte oeffnen
Jungle, Vulkan, Anthroposophia, Atelier, Haustokens und BibLioSum in einem
gemeinsamen Inspektor. Enter, Leertaste und Pfeiltasten funktionieren neben
Maus und Touch. Die Frucht-Trefferflächen bleiben räumlich stabil; nur die
inneren Bananen reagieren mit einer dezenten Skalierung. Leuchtkraft ist
regelbar; Hexwerte und Freiheitsregeln sind kopierbar. «Farbanarchie» verschiebt nur die aktuelle Ansicht, nicht die Tokens.

## Silber/Teer-Expedition

`site/teer.html` verbindet einen prozeduralen, regelbaren Silber-Strassenfluss
mit 39 aufsteigenden Grau-Silber-Proben. Jede Probe und der komplette Tokenblock
sind kopierbar; drei Filter zeigen exakt 13 Stufen. Materialstationen behandeln
Pech, Weinbeere, heisse Strasse, verunreinigtes Weiss, dunkelviolette
Einstrahlung und den zuruecktretenden Wald. Fliesstext liegt auf gealtertem
Naturpapier. Ein versiegelter Logbuch-Nachtrag und der tastaturbedienbare
Eckensprung des steifen Meersoeuli sind echte Interaktionen. Alle Bewegungen
respektieren `prefers-reduced-motion`.

## Navigation & Wegweiser v2.1

`site/wegweiser.html` erschließt alle Hauptseiten, Expeditionen, Stationen,
Atelier-Demos und Quellbereiche in einer nummerierten Hierarchie. Die Stations-
menüs verwenden native `details`/`summary`-Elemente ohne Zeigerlücke. Maus,
Touch und Tastatur funktionieren auch ohne JavaScript; die kleine Progressive
Enhancement ergänzt Escape, Aussenklick, Fokusverhalten und jeweils nur ein
geöffnetes Menü. Auf schmalen Bildschirmen liegen Panels im Textfluss.

## Workflow-Regeln

1. Design-Arbeit passiert **im Repo**, nicht in externen Dateien.
2. «Wrong» ist erlaubt: Grobe Paletten/Drafts reinpushen und iterieren.
3. Alte Versionen bleiben in Git und gegebenenfalls in `altversionen/` erhalten.
4. Externe KI-Artefakte vor Uebernahme pruefen.
5. Keine Mail-Adressen, Orte, Namen — digitaler Hub.
6. Herkunft, Lesbarkeit und Semantik bleiben auch bei freier Farbwahl sichtbar.
7. Keine dekorativen Blindgaenger: Interaktionen brauchen Information, Aktion oder Ziel.

## Status

2026-12-27 — **v2.1 Navigation & Wegweiser**: Hover-Lücken durch native,
klick- und tastaturbedienbare Stationsmenüs ersetzt; Bananenfrüchte besitzen
feste Treffergruppen. Zentraler Wegweiser mit 30 Direktzielen und drei
Quellbereichen; Anthroposophia-Stationen haben eigene Anker. Vier Breiten,
reale Mauswege, Tastatur, reduced-motion und Live-Deployment geprüft.

2026-12-27 — **Silber/Teer**: neue Expedition V mit 39 `[TEER]`-Silberstufen,
Materialstationen, Flaschenpost-Papier, regelbarem Zaehfluss und Eckensprung.
Hauptseite verlinkt die Expedition; `altversionen/` bleibt unveraendert.

2026-12-27 — **v2.0 Bananenbaum**: Hauptseite vollstaendig neu entworfen.
Responsive bei 375/768/1024/1440, reduced-motion-sicher, ohne Konsolenfehler.
Die vollstaendige v1.6-Hauptseite bleibt im Ausgangscommit `72d6dbd` nachlesbar;
bestehende Unterseiten und `altversionen/` wurden nicht veraendert.

2026-12-06 — **v1.6 Anthroposophia**: dritte Farbexpedition, Erbfarbenprinzip,
components/ether.css, dunkle Papier-Lage und seitenuebergreifende Navigation.

2026-12-05 — **v1.3–v1.5**: organische Rundungen, Metall-Glanz, Atelier,
Jungle, Vulkan und wiederverwendbare Naturinformatik-Komponenten.
