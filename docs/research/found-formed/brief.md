# Found + Formed — site clone

Source: https://foundformed.framer.website/
Built: Next.js 16 / React 19 / Tailwind v4, production output.

## Scope

The full public site was rebuilt, not just the homepage:

- `/` — hero, about, image collage, pinned three-project sequence, services, news, CTA, footer.
- `/about` — full-screen statement hero, approach, What We Do (shared interactive services block), team, recognition.
- `/projects` — four-up featured gallery with Load More (4 → 6), plus a six-project index.
- `/projects/[slug]` — one detail template for all six projects: Sanur House, Villa Cavaleri, Lake Estate, Villa 248, The Communion, Paradiso House. Full-screen hero, project meta, description, gallery, two pull quotes, and next-project links.
- `/news` — three-column staggered index of all five stories.
- `/news/[slug]` — one article template for all five stories, with metadata, full-bleed image, editorial body, and next-article links.
- `/contact` — enquiry form, studio email and phone, social links.

Header and footer navigation now uses these routes instead of homepage-only anchors.

## Template chrome removed

The source is a paid Framer template. The following promotional chrome was intentionally excluded:

- the floating **Get Template** purchase button;
- the **Made in Framer** badge;
- the footer **Template by VISUVIUM** credit.

No links or text pointing at Framer/VISUVIUM remain in `src/` or `public/`.

## Design system

- Background: `#fcf2e8` (cream)
- Footer/menu: `#6e675f` (olive)
- Ink: `#000000`
- Muted text: `#b8b0a6`
- Display face: DM Sans 300 (self-hosted; 96px project/article titles, 64px section headings, 145px About statement)
- Body face: Inter 300
- Serif accent: Newsreader italic (labels, categories, section kickers)
- Desktop gutter: 30px; mobile header gutter: 20px; mobile content gutter: 30px

Inner pages use dark header text over cream. Full-bleed heroes adapt for contrast: white over dark photography, black over light photography with a soft cream top scrim. The homepage keeps its white-over-image header. Header theme is resolved by a scroll probe against `[data-nav]` sections and hides once the footer reaches the top.

## Assets

`public/sites/found-formed/`

- 42 photographs from `framerusercontent.com`, downloaded at 2048px (source photography is largely square 2400px; some wide frames are used with `object-cover`)
- 5 self-hosted WOFF2 files (DM Sans 300 normal/italic, Inter 300/400, Newsreader italic)
- F+F favicon

Total: about 28 MB. Research captures, source HTML/CSS and the page scraper live in `docs/research/found-formed/`; page screenshots live in `docs/design-references/found-formed/pages/`.

## Verification

- `npm run check` (ESLint, TypeScript, production build) passes and prerenders all routes (home, About, Projects index, six project details, News index, five articles, Contact).
- Playwright at 1440×900 and 390×844 visited all 16 URLs: every response was 200 with no horizontal overflow.
- Header colour checks pass on cream pages (black), light project heroes (black with scrim), dark project heroes (white) and the homepage (white).
- Header menu opens, navigates to `/projects`, closes, and restores body scrolling.
- Projects Load More reveals six cards; the Index lists all six.
- Contact form accepts name, email and message and returns its local confirmation.
- No console or page errors were reported during the route sweep.
- Desktop page heights: home 13,366px; About 5,470px; Projects 2,941px; project details 4,585–5,959px; News 2,539px; articles 4,357–5,285px; Contact 1,800px including the shared footer.
- Motion parity was measured against the live source with Playwright: the hero intro (image 1.2→1, LIVING/FUNCTION rise with 0s/0.6s delays, plus 0.2s, header 0.8s drop, copy wave from ~2.3s), scroll-triggered word reveals, stacked sticky project slides, the collage 1.29→1 zoom, CTA line reveals with ±200px slide, and the expanding menu are all present.
- All 16 routes return 200 with no console/page errors or horizontal overflow, and copy reveals fire when their sections enter view.

## Known deviations

- Source pages beyond the public routes above were not part of the site.
- The newsletter and contact forms are local demos (no email provider is wired).
- Project and article galleries use 3–4 selected source photographs rather than every image in the Framer collection.
- The Contact route includes the shared full-height footer below the fold; the source contact viewport hides it.
- Project hero title colour is adapted for legibility (ink on light photography, white on dark photography).
- Framer's main homepage choreography is ported: intro sequence, copy reveals, collage zoom, stacked project slides, CTA line/slide motion and the expanding menu. Mobile rhythms and the exact spring values of the menu remain adapted rather than frame-identical.
- Copy reveals group characters by word (matching the source's visual wave) rather than emitting one span per character.
- Project images use a full-bleed crop rather than the source's 122%-wide parallax crop; the sticky stacking behaviour matches.
- CTA headings reveal when they enter view rather than being scrubbed continuously with scroll; their ±200px horizontal slide is scroll-linked.
