# GTA VI WORLD — Implementation Plan

## Product approach
Build a polished, single-page website that behaves like a compact gaming portal: the URL hash is the route, sections are deep-linkable, and reusable render functions power characters, locations, vehicles, weapons, gallery, news, trailers and FAQ content. The source remains vanilla HTML/CSS/JavaScript as requested, with no server or database because this is a content-led fan guide and all interactions can be client-side.

The website will use verified public-facing facts only. Where a fact is not officially confirmed, the UI will visibly label it as fan interpretation, speculative, or editorial context. The world map is explicitly an original illustrative interface, not an official map reproduction. Official trailer cards will link to Rockstar's verified YouTube channel rather than rehosting copyrighted video.

## Structure
- `index.html`: semantic shell, metadata, navigation, section anchors, modals and live regions.
- `style.css`: full visual system, responsive layouts, theme variables, animation and component styles.
- `script.js`: content data, hash routing, filters/search, map zoom and markers, lightbox, FAQ accordion, theme persistence, menu, modal/detail views, toast/empty states.
- `assets/`: generated hero, map texture and section visuals used by the homepage and gallery.
- `public/manus-routes.json`: source route manifest for the managed preview.
- `sitemap.xml`, `robots.txt`, `favicon.svg`: lightweight SEO and metadata support.
- `TODO.md`: outcome-based delivery checklist maintained during implementation.

## Design direction options
- `Neon editorial / Miami After Dark` — 0.07 probability: an art-directed magazine layout with oversized type, editorial dividers and saturated dusk photography.
- `Tactical dossier / Vice City intelligence` — 0.05 probability: a dark research terminal with map grids, metadata labels and restrained neon accents.
- `Sunset arcade / 1980s road atlas` — 0.04 probability: playful synthwave cards, brighter gradients and a more game-like navigation language.

### Chosen direction: Neon editorial / Miami After Dark

- **Design Movement:** cinematic neo-noir editorial, influenced by Miami nightlife photography, 1980s travel posters and modern game UI.
- **Core Principles:** atmosphere before ornament; verified facts over hype; layered depth with clear hierarchy; every interactive control gives immediate feedback.
- **Color Philosophy:** midnight navy and ink-black establish a serious information base; electric pink is the ownable signal color; warm coral and amber pull the eye toward actions and sunset imagery; cyan is reserved for metadata and map intelligence.
- **Layout Paradigm:** asymmetrical editorial bands with offset cards, oversized section numbers and horizontal “dispatch” rails instead of uniform centered grids. The hero uses a split composition: statement left, visual evidence right.
- **Signature Elements:** a thin magenta “signal line” that follows active navigation; monospaced evidence labels; glass cards with a grainy halo and corner brackets.
- **Interaction Philosophy:** interactions feel like opening a field file—filters expose relevant evidence, detail panels slide in, and lightboxes preserve a strong cinematic focus without losing context.
- **Animation:** subtle reveal-on-scroll, 180–260ms hover transitions, slow atmospheric gradient drift, a restrained loading intro, and reduced-motion fallbacks. No perpetual high-cost animation on content cards.
- **Typography System:** `Space Grotesk` for display and UI hierarchy, `DM Sans` for readable body copy, and `IBM Plex Mono` for labels, dates, categories and map coordinates. The system falls back to installed sans-serif fonts gracefully.
- **Brand Essence:** the fan-made intelligence desk for exploring GTA VI's confirmed world; informed, cinematic, alert.
- **Brand Voice:** concise, confident and observant; headlines sound like dispatches, not clickbait. Example lines: “Read the signal, then follow the neon.” / “Confirmed facts. Clearly marked theories. One living world guide.”
- **Wordmark & Logo:** an original stacked wordmark where “GTA VI” sits inside a skewed neon-outline frame and “WORLD” tracks wide beneath it; no Rockstar/R logos or copied marks.
- **Signature Brand Color:** Vice Magenta `#F05A9D`, used as the active signal and the visual anchor across dark and light themes.

## Content and interaction decisions
The homepage surfaces the key areas first: verified overview, two revealed protagonists, known regions, featured vehicles/weapon categories, official trailer links, gallery, news/editorial notes, community/fan-theory boundary, and FAQ. Search indexes all content groups and opens a dedicated overlay with live suggestions and result cards. Filters are client-side and preserve the content's current section context.

The map uses an original abstract Leonida-style illustration made for this site. Pins are clickable and show a short, explicitly non-official location note. Gallery images are local/generated so there are no broken external image dependencies. Theme state is stored in `localStorage`. All navigation and primary controls resolve to a visible section, modal or external official link.

## Serving and delivery
Use a zero-dependency static server (`python3 -m http.server 3000`) declared through `webdev.config` so Preview is stable and the same files serve in a production-like way. The project remains serverless and database-free. Before delivery, run language diagnostics, HTTP checks for `/`, `/manus-routes.json`, `robots.txt`, `sitemap.xml`, and the favicon; inspect source for broken asset references and verify the route manifest stays synchronized.
