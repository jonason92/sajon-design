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

## 2026-12-05 — v1.3 Rundungen & Metall-Glanz (Nutzeranweisung)
- Keine 90°-Ecken mehr: organische border-radius-Formen (.oval/.blob/.shield),
  SVG-Wellen-Trenner, asymmetrische Eckradien als Trennform-Signatur (Infoboxen
  0/44/44/44 bzw. 44/44/0/44, Cover 18/40/18/40). Buttons bleiben pill-rund (999px).
- Metall-Gradient-Tokens: --gold-lin, --copper-lin, --diamond-lin, --rare-lin
  mit Sheen-Layer (keyframes sheen), respektiert prefers-reduced-motion.
- Microelectronic-Atmosphere: circuit-Pattern-Panel (BibLioSum) mit rounded nodes
  und Connector-Traces — rein CSS, keine Library.
- Neue Unterseite site/atelier.html als Demo-Raum: Logo-Templates (SAJΩN Positiv/
  Negativ/Gold-Foil), Scroll-over Referenz-Popups (reiner CSS-Hover), Infoboxen,
  Cover-Raster, Shiny-Templates (Juwel Flow/Ember Conic/Ethics Silk, Moss Orb),
  Buttons & Badges aller Sparten.

## 2026-12-05 — v1.4 Jungle-Spezialkategorie Naturinformatik (Nutzeranweisung)
- Lesbarkeits-Regel: Text liegt immer auf grosszuegig gepolsterten Papier-Lagen
  (.paper--snow glitzerndes Schneeweiss, .paper--aged gealtertes Beige/Braun) —
  keine Form schneidet Text ab, Padding >= 40px, keine Texte direkt auf dem
  Farbstrom.
- Neue Unterseite site/jungle.html: Farb-Expeditionsatlas mit durchgehendem
  vertikalem Farbwandel ueber die gesamte Dokumenthoehe (entfaltet sich beim
  Scrollen): Hellgruen -> Bluetenstaub/Mattgelb -> Fluss-Tuerkis -> Wasserblau ->
  Tiefenblau (tiefenentspannend) -> Dunkelgruen -> Wald/Waldlichtung ->
  Pflanzen-/Blumengruen -> Blueten-Regenbogen (7 Blueten mit Botanik-Namen).
- Stationen statt Boxen: Specimen-Karten (runde Farbprobe + Botanik-Name + Hex
  + Verwendung) im Humboldt-Skizzenbuch-Stil, gestrichelte Linien statt harter
  Rahmen, gepunktete Blatt-Trenner.
- Traumhafte Wandlung: .mist-Atem (28s), .river-Strom (60s background-flow),
  alles respektiert prefers-reduced-motion.
- tokens.css v1.3: --sd-jgl-* Block (33 Tokens) angehaengt, Marker [JGL]
  (kuratiert, screenshot-ungeprueft).

## 2026-12-05 — v1.5 Vulkan + Komponenten-Extraktion (Nutzeranweisung)
- Extraktion: components/paper.css (Papier-Lagen), components/specimens.css
  (Humboldt-Specimen, Trennformen, Blueten/Kristall-Drehform), components/river.css
  (.mist Atem, .river Strom, .river-cap) — wiederverwendbarer Naturinformatik-
  Baukasten, aus jungle.html/vulkan.html destilliert.
- Neue Unterseite site/vulkan.html: Feuer-Expeditionsatlas, Schwester des
  Jungles. Beruhigende Steigerung als vertikaler Strom: Basalt/Obsidian ->
  Glut -> Lava -> Magma-Gold/Schwefel -> Rauch/Asche/Bims -> Mineral-Regenbogen
  (7 Kristalle: Zinnober, Schwefel, Malachit, Azurit, Amethyst, Haematit, Kalzit).
  Gleiche Papier-Lagen, Specimen-Form und Strom-Mechanik wie der Jungle;
  .ember-note als Glut-Schwester der .depth-note. Footer-Farbe kontextabhaengig
  (heller Strom -> dunkler Footer-Text).
- tokens.css v1.4: --sd-vln-* Block (26 Tokens), Marker [VLN].
- Navigation: index.html (beide Dropdowns), jungle.html und atelier.html
  verlinken Vulkan; vulkan.html verlinkt Jungle.

## 2026-12-06 — v1.6 Anthroposophia-Spezialkategorie Aetherkunst (Nutzeranweisung)
- Nutzeranweisung: Anthroposophia-Platzhalter aktivieren — nicht durch Shot-Patching,
  sondern als kreative Neukomposition auf Basis der vorhandenen, screenshot-
  verifizierten Paletten. Erbprinzip: KEIN neuer Hexwert erfunden, alle 17
  --sd-ath-* Tokens sind kuratierte Erbfarben aus Archiv/Editions/Ethics (R1)
  und Lichtfarbenkunst (R2/R3). Marker [ATH].
- tokens.css v1.5: --sd-ath-* Block (17 Tokens) ersetzt den Platzhalter.
  Strom-Logik = Tageslauf des Lichts: Morgenroete (Creme/Gold/Gelb) ->
  Tagesblau (Editions) -> Abendroete (Rose/Sunset/Plum) -> Juwelnacht
  (Ethics/art-night) -> Sternenaehter (ether-core/-dim + Goldstern/Sternlicht).
- Neue Komponente components/ether.css: .aurora (Schleier-Drift 36s,
  Schwester von .mist), .halo (konzentrische Aether-Ringe, 9s Puls),
  .night-note (Juwelnacht-Lage, Schwester von depth/ember-note),
  .stars (CSS-Sternenschicht). Alles prefers-reduced-motion-sicher.
- Neue Unterseite site/anthroposophia.html: Expedition III, fuenf Stationen
  mit Humboldt-Specimens, Papier-Regel erweitert um .paper--night (dunkle
  Papier-Lage: helle Schrift, gleiche Polster, gleiche Rundung), sieben
  Aetherblueten als Sterne, .river-Langprobe des Gesamtstroms.
- Navigation: index.html verlinkt Anthroposophia in beiden Dropdowns + neuer
  Expeditions-Teaserblock (alle drei Schwestern); anthroposophia.html
  verlinkt Jungle/Vulkan/Atelier/Index. Footer Haus-Atlas v1.6.
- Offen bleibt: Anthroposophia-Auftritt-Screenshots zur nachtraeglichen
  Verifikation, sobald der Auftritt live ist.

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

## 2026-12-27 — Silber/Teer-Expedition V (Nutzeranweisung)
- Neue Unterseite `site/teer.html`: dunkler Full-Bleed-Raum mit prozeduralem
  SVG-Strassenfluss, grobem Teer, metallischen Reflexen und violetter
  Einstrahlung. Dunkelgruene Baeume bleiben Kontrastfolie statt Hauptakzent.
- 39 aufsteigende Grau-Silber-Stufen bilden einen funktionalen Atlas: Jede
  Probe zeigt Nummer, Namen, Hexwert und Einsatzort und ist kopierbar. Filter
  zeigen exakt 13 Asphalt-, 13 Silber- und 13 Lichtstufen; der gesamte
  CSS-Tokenblock laesst sich ebenfalls kopieren.
- `tokens.css` v1.6 ergaenzt die 39 Werte sowie Beere, Dunkelgelb, UV,
  Wald und Flaschenpost-Papier mit Herkunftsmarker `[TEER]` (kreative
  Neukomposition, keine Screenshot-Samples).
- Papierregel aus Jungle/Vulkan bleibt verbindlich und wird als zwanzig Jahre
  gereistes, fleckiges Naturpapier mit Salzraendern weitergefuehrt. Fliesstext
  liegt nicht auf dem bewegten Teer.
- Materialstationen: Pechschatten, Weinbeere, heisse Strasse, verunreinigtes
  Weiss, dunkelviolette Einstrahlung und stummer Wald. Der versiegelte
  Logbuch-Nachtrag oeffnet sich per Button und `aria-expanded`.
- Steifes Meersoeuli als eigene SVG-Figur mit ausloesbarem Vier-Ecken-Sprung,
  Statusmeldung und gesperrter Mehrfachausloesung waehrend der Animation.
- Bedienung: Zaehfluss-Regler, Kopierfunktionen, Filter, Nachtrag und Sprung
  sind native Buttons bzw. Eingaben; sichtbarer Fokus und reduced-motion-
  Alternative bleiben erhalten. Keine externen Laufzeitbibliotheken.
- Hauptseite: neuer Expeditionslink V und direkter Navigationslink; die sechs
  Bananenfruechte und ihre Komposition bleiben unveraendert. `altversionen/`
  und die bestehenden Unterseiten werden nicht angetastet.


## 2026-12-27 — v2.1 Navigation, stabile Früchte & Wegweiser (Nutzeranweisung)
- Die Hover-Dropdowns in Jungle, Vulkan und Atelier verloren den Zeiger an einer
  zehn Pixel grossen Lücke. Alle Stationsmenüs — jetzt auch Anthroposophia —
  verwenden native `details`/`summary`-Elemente ohne räumliche Unterbrechung.
  Klick, Touch, Enter und Leertaste funktionieren ohne JS.
- `components/navigation.js` ist Progressive Enhancement: Escape schliesst und
  stellt den Fokus wieder her, Aussenklick und Fokuswechsel schliessen, und nur
  ein Stationsmenü ist gleichzeitig offen. Links schliessen ihr Menü vor dem Weg.
- `components/navigation.css` bündelt Fokus-, Panel- und Umbruchregeln. Unter
  860px liegt das geöffnete Panel statisch im Navigationsfluss; Ziele bleiben
  mindestens 44px hoch und kein absolut positioniertes Menü ragt seitlich heraus.
- Bananenbaum: Keine CSS-Transformation mehr auf `.fruit`, weil diese Gruppen
  bereits positionsgebende SVG-Attribute `transform="translate(...)"` tragen.
  Nur die inneren `.banana`-Pfade skalieren dezent; `.fruit` und `.hit` bleiben
  räumlich stabil. Filter/Leuchten bleiben auf der unbewegten Gruppe.
- Neue Seite `site/wegweiser.html`: nummerierte, verschachtelte Wege von sechs
  Arbeitsräumen zu 30 Direktzielen plus Tokens, Komponenten und Entscheidungen.
  Die Übersicht ist aus allen sieben Seitennavigationen erreichbar.
- Anthroposophia erhält die IDs `morgenroete`, `tageslicht`, `abendroete`,
  `juwelnacht` und `sternenaehter`; Ateliers sechste Demo `buttons` ist ebenfalls
  im Stationsmenü. `aria-current="page"` kennzeichnet die jeweils aktuelle Seite.
- Nebenbefund Atelier: Unsichtbare Referenz-Popups verbreiterten den mobilen
  Viewport. Unter 640px erscheinen sie innerhalb der Bildschirmraender; Fokus
  oeffnet dieselbe Information wie Hover. Ein fehlerhafter schliessender Tag im
  Abschnittslabel wurde korrigiert.
- Bestandsschutz: Teeratlas, Meersoeuli, Palettenwerte und `altversionen/`
  bleiben unverändert. Keine externen Laufzeitbibliotheken.
