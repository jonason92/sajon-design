# Entscheidungen & Begruendungen

Kurze, guerilla-taugliche Doku: eine Entscheidung = ein Eintrag (Datum, was, warum).

## 2026-12-05 — Scaffold
- Repo vor Design-Feinabstimmung angelegt: Design-Sprache wird an realen Assets gebaut, Versionierung von Tag 1.
- Euria-Mindmapping (1h) liefert Example Sheets als Ausgangspunkt; bekannte Euria-Fehler (falsche Emails, Code-Fehler) -> alles vor Uebernahme pruefen.

## 2026-12-05 — Rein digitaler Hub (Nutzeranweisung)
- Keine Mail-Adressen, Orte, Namen im Repo: Sajon Design ist ein rein digitaler
  Grafik-/Design-Hub, per GitHub ans Oekosystem gekoppelt (Cover, Buttons, Fonts,
  Paletten, Logos, Headings, Farbstudien, Webdesign, Lernwerkstatt, Bildgen,
  Schriftsatz, Print). Kontakt- und Impressum-Daten gehoeren nicht hierher.
- Phase-5 index.html entsprechend bereinigt: mailto:design@sajon.net (unverifiziert)
  entfernt, «Sajon GmbH · Bern» -> «Sajon GmbH · digital».

## 2026-12-05 — tokens.css v1 (Screenshot-verifiziert)
- 6 Sparten-Paletten konsolidiert. Screenshot-Samples (Median, Toleranz ±8)
  schlagen Euria-Naeherungen wo beides vorliegt; Euria-Werte ohne Sample als
  [EURIA] markiert. Details: docs/farbstudie-screenshots.md.
- Webfont: Source Serif 4 (Display+Fliess) + System-Sans als UI-Begleiter —
  deckt sich mit Euria-Empfehlung und der gewuenschten News-Roman-Richtung
  (nicht 1:1). PT Serif / Libre Baskerville als Fallback notiert.

## 2026-12-05 — tokens.css v1.1 (Runde 2)
- Editions-Petrol auf #0A1B2B korrigiert (Screenshot schlaegt Euria-Naeherung);
  Euria-Gelb #F2C200 im Sample nicht gefunden -> deprecated, Gold-Serif ist #97873A.
- Neue Tokens: shop-teal, badge-green/amber, panel-sky, gmbh-dark/-green,
  Kunst-Palette --sd-art-* aus den FB-Collagen (Lichtfarbenkunst).
- Formensprache R2 in docs/farbstudie-runde2.md (Linien-Icons, Kasten, Badges,
  Dark-Heroes) — Vorlage fuer components/icons.css und Karten-Varianten.

## 2026-12-05 — tokens.css v1.2 (Runde 3)
- BibLioSum-Kategorie-Farbkodierung als --sd-biblio-* (violet/blue/red/olive/green) —
  thematische Farbcodierung, Schwester des Archiv-Tag-Systems.
- Kunst-Palette erweitert (sunset/gelb/ember/rose/plum).
- SAJΩN-Wortmarke als Logo-Template dokumentiert (docs/farbstudie-runde3.md):
  Omega-N-Signet, monochrom. Vorlage fuer templates/logo/.
