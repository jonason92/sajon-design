# Planungsskizze — Professioneller Aufbau der Sparte Sajon Design

**Stand:** 2026-12-05 · **Ausgangspunkt:** Euria-Mindmapping (1h, Infomaniak-Share) · **Repo:** jonason92/sajon-design

---

## 1. Audit der Euria-Artefakte (was trägt, was geprüft wird)

Aus dem Chat extrahiert: 7 PDF-Entwürfe (als HTML-Quelle), 1 deployment-fertige `index.html` (Phase 5), die Roadmap, Repo-Struktur-Idee und die Chat-Inhalte selbst. Die zwei Screenshots der Sajon-Auftritte (Eurias eigentliche Farbquelle) sind im Share **nicht mitgeliefert** — sie müssen erneut als Referenz beigebracht werden.

### Trägt (übernehmbar)

- **Sparten-Farbwelt (6 Paletten)** als zentrales Konzept — aus den Screenshots abgeleitet:
  - Ethics Framework → Nacht-Violett `#16112E`/`#2A2050`, Kern `#7C5CFF`
  - Editions → Petrol/Tiefblau `#0D2B3E` + Signalgelb `#F2C200`
  - Publishing → Smaragd `#158A5F` + Amber `#E08A2E`
  - Sajon Net → Tusche `#16130D` auf Papierweiß `#ECE5D6`
  - Archiv / Anthroposophia → erdige, gebrochene Reihe (im Code noch unausgegoren)
- **Editions-Ästhetik:** klassische Print-/Zeitungsdruckschrift, Masthead, ruhige kontrastreiche Titelschrift (Empfehlung Euria: Variante B als Signatur)
- **Component-Bibliothek v0.1** als Konzept (Buttons, Karten, Cover-Raster, Badges, Formular, Typo-Skala)
- **Portfolio-Struktur** (5 Belegstücke, je ein Leistungsfeld × eine Palette)
- **Phase-5 `index.html`** (~15 KB) als brauchbarer Startpunkt fürs Web, mit Source Serif 4 als Webfont-Wahl

### Fehler / vor Übernahme prüfen

- `mailto:design@sajon.net` in der index.html — **nicht verifiziert**, Email raus oder durch echte Adresse ersetzen
- Alle HEX-Werte sind **visuelle Näherungen aus Screenshots**, kein Quellcode-Abgleich (Euria sagt das selbst ehrlich)
- Entwürfe I→III sind **inkonsistent** (Entwurf I nutzt `#E2542A`-Orange, das später verschwindet; Anthroposophia/Archiv-Palette wechselt zwischen Entwürfen) → Tokens neu konsolidieren statt kopieren
- Font-Empfehlungen wechseln (Source Serif 4 / PT Serif / Libre Baskerville) → eine Entscheidung treffen und dokumentieren
- Euria-«Web-Suchen» zur Verifikation der Auftritte sind gescheitert (falsche Treffer) — Verifikation machen wir selbst

---

## 2. Phasenplan (Euria-Roadmap, professionalisiert)

**Phase 0 — Quellenprüfung & Audit (jetzt)**
Screenshots/Links der bestehenden Auftritte neu einliefern, echte Farbwerte aus den Live-CSS-Dateien der Sajon-Seiten ziehen (statt Screenshot-Näherung), Chat-Extrakt als Referenz in `altversionen/` ablegen.

**Phase 1 — Design Tokens (Haus-Atlas)**
`tokens.css` konsolidieren: 6 Sparten-Paletten mit verifizierten Werten, semantische Rollen (primary/accent/bg/text), dazu Typo- und Spacing-Tokens. Jeder Token mit Quelle + Begründung in `docs/`.

**Phase 2 — Typo-System**
Webfont-Entscheid (Empfehlung: Source Serif 4 Display + Fließtext, dazu eine reduzierte Sans als UI-Begleiter), Titelschrift-Signatur «Sajon·Design» (Variante B), Typo-Skala finalisieren.

**Phase 3 — Component-Bibliothek v1**
Aus dem PDF-Konzept echte CSS-Klassen bauen: `buttons.css`, `cards.css`, `covers.css`, Badges, Formular — token-basiert, pro Sparte variantenfähig.

**Phase 4 — Portfolio / Belegstücke**
Die 5 Konzept-Belegstücke (Rebranding Editions, Cover-Serie Archiv, UI-Kit Net, Hausschrift, Kampagne Ethics) als echte Assets — hier kommen Logo-, Bild- und Cover-Generierung ins Spiel.

**Phase 5 — Live-Schaltung**
Bereinigte `index.html` (Email geprüft, Tokens gekoppelt) + Portfolio-Seite, GitHub Pages oder Anschluss ans bestehende Deploy-System, Verlinkung ins Ökosystem.

---

## 3. Repo-Ausbau (Zielstruktur)

```
sajon-design/
├── README.md
├── tokens.css               # Phase 1 (existiert als v0-Draft)
├── docs/
│   ├── planungsskizze.md    # dieses Dokument
│   └── entscheidungen.md    # laufende Entscheidungs-Doku
├── tokens/sparten/          # eine Datei pro Sparten-Palette (Phase 1)
├── fonts/                   # Webfonts + Lizenz-Notizen (Phase 2)
├── components/              # buttons.css, cards.css, covers.css … (Phase 3)
├── portfolio/               # Belegstücke (Phase 4)
├── site/index.html          # Phase 5 (bereinigte Euria-Basis)
└── altversionen/            # Euria-Extrakt + alte Versionen, nie löschen
```

---

## 4. Entscheidungspunkte für Jonah

1. **Screenshots erneut liefern** (oder OK für Live-CSS-Abgleich der Sajon-Seiten stattdessen — genauer)
2. **Kontaktadresse** für Sajon Design (die `design@sajon.net` ist unverifiziert)
3. **Webfont-Entscheid**: Source Serif 4 (Empfehlung) vs. PT Serif vs. Libre Baskerville
4. **Reihenfolge bestätigen**: Phase 0 → 1 jetzt starten, oder anders gewichten?

*Guerilla-Prinzip: jede Phase liefert sofort Commit-fähige Artefakte — kein leeres Planungsprodukt.*
