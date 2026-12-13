# NEEDS-VERIFICATION.md

## Legal pages (added 2026-12-13)

- **`impressum.html`** — needs the street and house number before it is legally complete (§ 5 DDG). Placeholder marked with `.todo`.
- **`datenschutz.html`** — two items depend on server-side settings that cannot be read from the repo:
  1. Matomo instance (`matomo-tracker.fly.dev`) should have IP anonymisation enabled (at least two bytes) and a defined raw-data retention (180 days suggested).
  2. Confirm that the Fly.io region/hosting details are still accurate.
- **Contact address** — the pages use `ddemaio@opensuse.org`. It appears in `about.html`, `impressum.html`, `datenschutz.html` and `scripts/build-seo.js` (which writes it into `llms.txt`), so changing it means touching those four places and re-running the script.

## Known limitation, deliberately deferred (2026-12-13)

Search engines only ever see the German version of each page, and all 50 sights share the single URL `site.html?slug=…`. Visiting works fine in all 14 languages — this is purely a discovery problem. Two fixes exist and both need a generator script:

1. static per-language trees (`/en/`, `/ja/`, …) with `hreflang`, and
2. a static HTML page per sight generated from `data/sites.json`.

Decision: neither for now, to keep the site build-free. Revisit if organic traffic matters.

## Site data

All 50 sites in `sites.json` are flagged `"verified": false`. The following data points could not be confirmed from official sources and **must be ground-truthed on foot or via the venue's own website** before the v1 ship build.

**Shortfall:** Target is 58 site records. Currently 34 exist. 24 remaining sites are deferred — see "Missing Sites" at bottom of this file.

---

## A1 — Bamberger Dom

- **In-place question answer:** "22" (count of columns flanking the Fürstenportal). Needs visual confirmation. Wikipedia says 11 per side = 22, but the exact configuration at ground level should be verified.
- **Accessibility:** Marked `true` — the Westzugang is currently blocked due to construction (source: bamberger-dom.de, July 2026). Status should be updated post-construction.
- **Hours:** Sourced from official website `bamberger-dom.de` — confirmed. Liturgy-priority note is accurate.

## A3 — Kloster St. Michael

- **In-place question answer:** "14" (steps at church entrance). **Unverified.** Must be counted on site.
- **Hours:** Confirmed from bamberg.info — Fri-Sun 11-16 only, limited renovation access. Verify that this still holds in late 2026.
- **Accessibility:** Marked `false` — presume steps at entrance. Verify.
- **History 60w:** Renovation status "since 2012" — the church actually reopened May 2026 (source: Bürgerspitalstiftung). Update wording.

## A5 — Obere Pfarre

- **In-place question answer:** "7" (flying buttresses). **Unverified.** Must be counted on site.
- **Hours:** Null — needs to be sourced from parish website.
- **Accessibility:** Marked `false` — Kaulberg is steep. Confirm.

## B1 — Neue Residenz

- **In-place question answer:** "4" (fountain angels). **Unverified.** Needs count.
- **Hours:** Confirmed from official Bayerische Schlösserverwaltung website.
- **Coordinates:** Derived from OpenStreetMap / FactGrid.

## B7 — Altes Rathaus

- **In-place question answer:** "rot" / "gold und rot" (cherub boot colour). The spec says the cherub detail has a red/blue/gold striped stocking. **Verify actual colours on site.**
- **Hours:** Null — exterior is always visible; interior museum hours need sourcing.

## C1 — Klein Venedig

- **In-place question answer:** "8" (houses in the row). **Unverified.** Must be counted from Untere Brücke.
- **Coordinates:** Confirmed from Wikidata.

## C2 — Untere Brücke

- **In-place question answer:** "nord" (direction Kunigunde faces). **Unverified.** Must be checked with a compass/observation.
- **History:** Multiple rebuilds — verify against city archive.

## D1 — Schlenkerla

- **In-place question answer:** "1405" (year above door). Visually confirm this numeral is displayed above the entrance.
- **Hours:** Confirmed from official website `schlenkerla.de`. Still accurate as of July 2026.
- **Code word system:** Needs discussion with brewery management before launch.

## E1 — Gärtner- und Häckermuseum

- **In-place question answer:** "12" (garden beds). **Unverified.** Must be counted.
- **Hours:** Confirmed from `gaertner-und-haecker-museum.byseum.de` — seasonal hours (April to November).
- **Coordinates:** Verify on site.

## F8 — Zentrum Welterbe

- **In-place question answer:** "52" (World Heritage sites on wall map). **Unverified.** Count changes as UNESCO adds sites. Needs checking.
- **Hours:** Sourced from bamberg.info — verify.

---

## NEW SITES (added July 2026, all unverified)

### A6 — St. Stephan
- **In-place question:** "3" (west facade arched windows). **Unverified.** Must be counted on site.
- **Hours:** Sourced from typical church hours. Verify on site.
- **Accessibility:** Presumed true. Confirm step-free entrance exists.

### A7 — St. Jakob
- **In-place question:** "8" (nave columns). **Unverified.** Must be counted on site.
- **Hours:** Typical church hours. Verify on site.
- **Coordinates:** Approximate. Refine with GPS on site.

### A8 — Altenburg
- **In-place question:** "7" (window axes, city side). **Unverified.** Must be counted on site.
- **Hours:** Sourced from bambergtravel.net. Verify current season hours.
- **Accessibility:** Marked `false` — Altenburg hill is steep. Confirm.
- **History 60w:** Based on general knowledge. Verify with official sources.

### A9 — Abtsberg
- **In-place question:** "46" (steps to Neue Residenz). **Unverified.** Must be counted on site.
- **Coordinates:** Approximate. Refine on site.
- **Accessibility:** Marked `false` — park with uneven paths. Confirm.

### B2 — Rosengarten
- **In-place question:** "4" (stone cherubs on balustrade). **Unverified.** Must be counted on site.
- **Hours:** Typical park hours. Confirm posted signage.
- **Accessibility:** Marked `false` — terrace has steps. Confirm.

### B3 — Alte Hofhaltung
- **In-place question:** "16" (courtyard arcades). **Unverified.** Must be counted on site.
- **Museum hours:** Di–So 10–17. Confirm current hours.
- **Accessibility:** Courtyard yes, museum floors confirm.

### B5 — Böttingerhaus
- **In-place question:** "5" (mascaron heads on facade). **Unverified.** Must be counted on site.
- **Hours:** Exterior only — correct. Verify no public interior access.
- **History 60w:** Sourced from visitbamberg.com. Confirm details.

### B9 — Maxplatz
- **In-place question:** "6" (linden trees). **Unverified.** Must be counted on site.
- **Market hours:** General knowledge. Post signage check.
- **History 60w:** General knowledge. Verify with official sources.

### C3 — Obere Brücke
- **In-place question:** "4" (lamps on bridge). **Unverified.** Must be counted on site.
- **Hours:** Always accessible — correct.
- **History 60w:** General knowledge. Verify.

### C5 — Am Kranen
- **In-place question:** "6" (stone bollards on quay). **Unverified.** Must be counted on site.
- **Hours:** Always accessible — correct.

### E4 — Sandstraße
- **In-place question:** "1" (gardeners' fountain). **Unverified.** Must be confirmed on site.
- **Hours:** Always accessible — correct.

### F4 — Historisches Museum
- **In-place question:** "3" (floors in Alte Hofhaltung). **Unverified.** Confirm inside.
- **Hours:** Di–So 10–17. Confirm current hours.
- **History 60w:** General knowledge. Verify.
- **Accessibility:** Presumed true. Confirm lift access.

### F9 — E.T.A.-Hoffmann-Theater
- **In-place question:** "4" (portico columns). **Unverified.** Must be counted on site.
- **Hours:** Box office hours from general knowledge. Confirm.
- **History 60w:** General knowledge. Verify.

## MISSING SITES (24 remaining, deferred to future build)

To reach the 58-site target, the following categories need filling:

### B (Stone & Power) — 5 needed
- **B4** Schloss Geyerswörth (Bronze)
- **B6** Villa Concordia (Silver)
- **B8** Concordia Cherub leg (Bronze)
- **B10** Grüner Markt (Bronze)
- **B11** Schillerplatz (Bronze)

### C (Water & Bridges) — 3 needed
- **C4** Kettenbrücke (Bronze)
- **C6** Alte Fischerei (Silver)
- **C7** Main-Donau-Kanal Schleuse (Bronze)

### E (Gardens) — 3 needed
- **E2** Gärtnerei am Stephansberg (Silver)
- **E5** Schranne (Bronze)
- **E7** Wunderburg (Silver)

### F (Ghosts & Spirits) — 10 needed
- **F1** E.T.A. Hoffmann Haus (Gold — interior)
- **F2** Naturkundemuseum (Silver)
- **F3** Diözesanmuseum (Silver)
- **F5** Sammlung Ludwig (Gold)
- **F6** Synagogen-Mahnmal (Solemn — HOLD for human review)
- **F7** Hexen-Mahnmal (Solemn — HOLD for human review)
- **F10** Bruderwald (Silver)
- **F11** Concordia-Park (Bronze)
- **F12** St. Getreu (Silver)
- **F13** Kapuzinerstraße Bunker (Bronze)

### Original 10 (A–F category expansion) — 3 needed
- More Gold-tier sites for the Cartographer's Cipher chain.

---

## Systematic verification needed

| Item | Method |
|------|--------|
| All 58 coordinates | OpenStreetMap + on-foot check |
| All opening hours | Venue websites, re-checked quarterly |
| All in-place question answers | On-foot count/observation |
| Riddle quality | Playtest with 5 non-German-speakers |
| Photo licensing | Wikimedia Commons CC-BY-SA; store attribution |
| F6 sensitivity | Human review before writing |
| F7 sensitivity | Human review before writing |
| Brewery code words | Written permission from each venue |
