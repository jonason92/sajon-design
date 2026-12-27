# Sajon Design

Sparte Design der Sajon GmbH: Design Tokens, Templates und Example Sheets.
**Rein digitaler Grafik-/Design-Hub** — keine Kontakt-, Orts- oder Namensdaten;
Verknuepfung ans Oekosystem ausschliesslich per GitHub. Geteilte Referenzbilder
liegen nicht im Repo — nur extrahierte Tokens und Studien.

## Struktur

- `tokens.css` — zentrale Design Tokens (Haus-Atlas v1.5), Quelle je Token markiert.
- `docs/` — Planungsskizze, Farbstudien und Entscheidungen.
- `components/` — token-basierte CSS-Bausteine inklusive Naturinformatik/Aetherkunst.
- `fonts/` — Webfonts und Lizenz-Notizen.
- `site/` — index.html (interaktiver Bananenbaum und Farblabor), atelier.html,
  jungle.html, vulkan.html und anthroposophia.html.
- `templates/` — Template-Drafts.
- `altversionen/` — aeltere Paletten/Templates, **nie loeschen**.

## Hauptseite v2.0

Der SVG-Bananenbaum ist ein bedienbarer Design-Index. Sechs Fruechte oeffnen
Jungle, Vulkan, Anthroposophia, Atelier, Haustokens und BibLioSum in einem
gemeinsamen Inspektor. Enter, Leertaste und Pfeiltasten funktionieren neben
Maus und Touch. Leuchtkraft ist regelbar; Hexwerte und Freiheitsregeln sind
kopierbar. «Farbanarchie» verschiebt nur die aktuelle Ansicht, nicht die Tokens.

## Workflow-Regeln

1. Design-Arbeit passiert **im Repo**, nicht in externen Dateien.
2. «Wrong» ist erlaubt: Grobe Paletten/Drafts reinpushen und iterieren.
3. Alte Versionen bleiben in Git und gegebenenfalls in `altversionen/` erhalten.
4. Externe KI-Artefakte vor Uebernahme pruefen.
5. Keine Mail-Adressen, Orte, Namen — digitaler Hub.
6. Herkunft, Lesbarkeit und Semantik bleiben auch bei freier Farbwahl sichtbar.
7. Keine dekorativen Blindgaenger: Interaktionen brauchen Information, Aktion oder Ziel.

## Status

2026-12-27 — **v2.0 Bananenbaum**: Hauptseite vollstaendig neu entworfen.
Responsive bei 375/768/1024/1440, reduced-motion-sicher, ohne Konsolenfehler.
Die vollstaendige v1.6-Hauptseite bleibt im Ausgangscommit `72d6dbd` nachlesbar;
bestehende Unterseiten und `altversionen/` wurden nicht veraendert.

2026-12-06 — **v1.6 Anthroposophia**: dritte Farbexpedition, Erbfarbenprinzip,
components/ether.css, dunkle Papier-Lage und seitenuebergreifende Navigation.

2026-12-05 — **v1.3–v1.5**: organische Rundungen, Metall-Glanz, Atelier,
Jungle, Vulkan und wiederverwendbare Naturinformatik-Komponenten.
