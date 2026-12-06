# Sajon Design

Sparte Design der Sajon GmbH: Design Tokens (Farben, Typografie, Spacing), Templates und Example Sheets.
**Rein digitaler Grafik-/Design-Hub** — keine Kontakt-, Orts- oder Namensdaten im Repo;
Verknuepfung ans Oekosystem ausschliesslich per GitHub. Geteilte Referenzbilder
liegen nicht im Repo — nur die extrahierten Tokens/Studien.

## Struktur

- `tokens.css` — zentrale Design Tokens (Haus-Atlas, v1.5). Quelle je Token markiert
  ([SHOT]/[EURIA], kuratierte Spezialkategorien [JGL]/[VLN]/[ATH]).
- `docs/` — Planungsskizze, Farbstudien (R1/R2/R3), Entscheidungen.
- `components/` — CSS-Bausteine, token-basiert: buttons, cards, covers sowie der
  Naturinformatik-/Aetherkunst-Baukasten (paper, specimens, river, ether).
- `fonts/` — Webfonts + Lizenz-Notizen.
- `site/` — Web-Auftritt: index.html (Haus-Atlas), atelier.html (Demo-Raum),
  jungle.html (Farb-Expedition), vulkan.html (Feuer-Expedition),
  anthroposophia.html (Aether-Expedition).
- `templates/` — Template-Drafts (HTML/CSS).
- `altversionen/` — aeltere Paletten/Templates werden hierhin verschoben, **nie geloescht**.

## Workflow-Regeln

1. Design-Arbeit passiert **im Repo**, nicht in externen Dateien.
2. «Wrong» ist erlaubt: Grobe Paletten/Drafts reinpushen und iterieren.
3. Alte Versionen nach `altversionen/`, mit Datum im Dateinamen.
4. Vorsicht bei externen KI-Artefakten (Euria-Output etc.): Emails, Code und Fakten **vor Uebernahme pruefen**.
5. Keine Mail-Adressen, Orte, Namen — digitaler Hub.

## Status

2026-12-06 — **v1.6 Anthroposophia**: Aether-Expedition als dritte Schwester
(Tageslauf des Lichts: Morgenroete -> Tagesblau -> Abendroete -> Juwelnacht ->
Sternenaehter). Erbprinzip: alle 17 --sd-ath-* Tokens sind kuratierte Erbfarben
aus den screenshot-verifizierten Haus-Paletten, kein neuer Hexwert. Neue
Komponente components/ether.css (.aurora/.halo/.night-note/.stars), dunkle
Papier-Lage .paper--night. Alle Seiten gegenseitig verlinkt; kaputtes
Atelier-Shiny-Markup repariert. tokens.css v1.5.

2026-12-05 — v1.5 Vulkan: Feuer-Expeditionsatlas + Komponenten-Extraktion
(paper/specimens/river), --sd-vln-* (26 Tokens). v1.4 Jungle: Farb-Expeditionsatlas
mit vertikalem Farbstrom ueber die Dokumenthoehe, --sd-jgl-* (33 Tokens),
Papier-Lagen-Regel (Text immer auf Papier, nie auf dem Strom).

2026-12-05 — v1.3: Rundungsregel (keine 90°-Ecken), Metall-Glanz-Tokens,
Circuit-Panel BibLioSum, Atelier-Demo-Raum. v1.2: +20 Screenshots (R3),
BibLioSum-Kategorie-Kodierung, Kunst-Palette erweitert, SAJΩN-Wortmarke dokumentiert.

Offen: Anthroposophia-Auftritt-Screenshots zur nachtraeglichen Verifikation,
restliche ~15 Screenshots, Live-CSS-Abgleich, Oliv-Tag resample, pub-amber Verifikation.
