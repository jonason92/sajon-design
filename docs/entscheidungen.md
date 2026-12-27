# Entscheidungen & Begruendungen

Kurze, guerilla-taugliche Doku: eine Entscheidung = ein Eintrag (Datum, was, warum).

## 2026-12-05 — Scaffold
- Repo vor Design-Feinabstimmung angelegt: Design-Sprache wird an realen Assets gebaut, Versionierung von Tag 1.
- Euria-Mindmapping (1h) liefert Example Sheets als Ausgangspunkt; bekannte Euria-Fehler (falsche Emails, Code-Fehler) -> alles vor Uebernahme pruefen.

## 2026-12-05 — Rein digitaler Hub (Nutzeranweisung)
- Keine Mail-Adressen, Orte, Namen im Repo: Sajon Design ist ein rein digitaler Grafik-/Design-Hub, per GitHub ans Oekosystem gekoppelt. Kontakt- und Impressum-Daten gehoeren nicht hierher.
- Phase-5 index.html entsprechend bereinigt.

## 2026-12-05 — tokens.css v1 bis v1.2 (Screenshot-Runden R1–R3)
- Sparten-Paletten konsolidiert; Screenshot-Samples schlagen ungepruefte Näherungen.
- Editions-Petrol #0A1B2B; Euria-Gelb #F2C200 deprecated, Gold-Serif #97873A.
- Neue Tokens: shop-teal, badge-green/amber, panel-sky, gmbh-dark/-green, Kunst-Palette --sd-art-*.
- BibLioSum-Kategorie-Farbkodierung als --sd-biblio-*; Kunst-Palette erweitert.
- SAJΩN-Wortmarke als Logo-Template dokumentiert.

## 2026-12-05 — v1.3 Rundungen & Metall-Glanz
- Keine 90°-Ecken: .oval/.blob/.shield, SVG-Wellen und asymmetrische Radien.
- Metall-Gradient-Tokens mit Sheen und prefers-reduced-motion.
- Microelectronic-Panel BibLioSum; neuer Demo-Raum site/atelier.html.

## 2026-12-05 — v1.4 Jungle
- Text liegt auf gepolsterten Papier-Lagen, nie auf dem Farbstrom.
- site/jungle.html: vertikaler Pflanzenfarb-Strom, Humboldt-Specimens, .mist und .river.
- tokens.css v1.3: --sd-jgl-* Block [JGL].

## 2026-12-05 — v1.5 Vulkan + Komponenten
- components/paper.css, specimens.css und river.css extrahiert.
- site/vulkan.html: Feuer-Strom, Mineral-Blooms, .ember-note.
- tokens.css v1.4: --sd-vln-* Block [VLN].

## 2026-12-06 — v1.6 Anthroposophia
- Erbprinzip: 17 --sd-ath-* Tokens aus bestehenden Haustokens, keine neuen Hexwerte.
- components/ether.css und site/anthroposophia.html; Tageslauf des Lichts.
- Alle Expeditionen miteinander verlinkt; Atelier-Markup repariert.

## 2026-12-27 — v2.0 Bananenbaum & Freiheitsregeln (Nutzeranweisung)
- Hauptseite vollstaendig neu komponiert: asymmetrisches editoriales Raster,
  tiefer botanischer Grund, grosse Grotesk-/Serif-Kontraste und ein eigener
  SVG-Bananenbaum statt dekorativer Vitrinen-Kacheln.
- Sechs Fruechte sind echte Steuerelemente: Jungle, Vulkan, Anthroposophia,
  Atelier, Haustokens und BibLioSum oeffnen einen gemeinsamen Inspektor mit
  Palette und realem Ziel. Maus, Touch, Enter/Leertaste und Pfeiltasten.
- Funktionales Farblabor: sechs Hexwerte kopierbar; Leuchtkraft regelbar;
  Farbanarchie verschiebt Baum und Labor gemeinsam, ohne Quelltokens zu mutieren.
- Fuenf neue Freiheitsregeln verbinden kreative Offenheit mit Herkunft,
  Lesbarkeit, Semantik, reduzierter Bewegung und funktionierenden Wegen.
- Bestandsschutz: Die vollstaendige v1.6-Hauptseite bleibt im Ausgangscommit
  72d6dbd896ff14e4d0cfbb06fc5c6a9485762dc0 erhalten; altversionen/ und alle
  bestehenden Unterseiten bleiben unveraendert.
- Archivo + IBM Plex Mono fuer UI/Prazision, Source Serif 4 als organischer
  Akzent. Responsive bei 375/768/1024/1440; reduced-motion und sichtbarer Fokus.
- Verifikation: alle sechs Fruechte, Regler und Farbanarchie ausgeloest;
  keine Konsolen- oder Ressourcenfehler, kein horizontaler Ueberlauf.
