# Sajon Design

Sparte Design der Sajon GmbH: Design Tokens (Farben, Typografie, Spacing), Templates und Example Sheets.

## Struktur

- `tokens.css` — zentrale Design Tokens (Farbpalette, Typo-Skala, Spacing). Jeder Token-Wechsel wird hier dokumentiert.
- `templates/` — Template-Drafts (HTML/CSS). Erste grobe Versionen duerfen unvollständig sein — Iteration per Commits.
- `altversionen/` — aeltere Paletten/Templates werden hierhin verschoben, **nie geloescht** (Konvention aus dem Living Archive).
- `docs/` — Entscheidungen + Begruendungen (kurz halten, guerilla-tauglich).

## Workflow-Regeln

1. Design-Arbeit passiert **im Repo**, nicht in externen Dateien (kein doppeltes Uebertragen).
2. «Wrong» ist erlaubt: Grobe Paletten/Drafts reinpushen und iterieren.
3. Alte Versionen nach `altversionen/`, mit Datum im Dateinamen (z. B. `tokens_v1_stand-YYYY-MM-DD.css`).
4. Vorsicht bei externen KI-Artefakten (Euria-Output etc.): Emails, Code und Fakten **vor Uebernahme pruefen**. Euria-Sheets duerfen als Referenz inspirieren, aber nicht blind uebernommen werden.

## Status

2026-12-05 — Scaffold angelegt. Erste Palette + Template-Drafts folgen (basierend auf Euria-Example-Sheets, geprueft und bereinigt).
