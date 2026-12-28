# Sanity CMS for the marketing site

Sanity holds marketing copy, page composition, FAQs, tournaments, host clubs and district introductions. `npa-app` holds live standings, rankings and later operational district facts. The site reads both on the server.

Do this work as step 3 of `PLAN.md`, one piece at a time.

## Architecture

- Studio is a standalone app in `studio/`. Do not embed it in Next.js.
- The marketing site stays at the repo root and runs on port 3001. Studio runs on port 3333.
- Create a new Sanity project for the NPA. Do not reuse another project's dataset.
- Published marketing content can live in a public dataset. Draft preview uses a server-only read token.
- Never put a Sanity token in `NEXT_PUBLIC_*`, Studio config or committed files.

## What lives where

- **Sanity:** pages, legal pages, FAQs, tournaments, host clubs, district introductions, navigation, footer, site settings, league marketing settings, SEO.
- **Code:** header and footer behavior, forms, DistrictMap, DivisionFinder, scorecard, MatchNight, CourtSheet, fee math, standings and rankings tables.
- **npa-app:** standings, rankings, and later district operational fields such as sectional spots.
- **This repo, until the app feed exists:** `data/nebraska-districts.json` map geometry.

Do not store sample standings in Sanity. Do not invent clubs, testimonials, player counts or Foundation facts. Missing facts stay as visible `[BRACKETS]`.

## Templates and sections

Pages pick a template. The template holds Hero and Body arrays of section objects, following the composable pattern used on other Sanity marketing sites.

- `marketingTemplate`: Home, League, Facilities, Join, Districts.
- `listingTemplate`: Tournaments.
- `dataTemplate`: Standings and Rankings. Tables stay in code and read the app feeds.
- `legalTemplate`: Privacy and Terms. Title plus rich text.

Name sections by meaning, not by page. One section type can serve several layouts. FAQs, tournaments, host clubs and districts are documents and are referenced where they appear.

Editors compose from approved section types and layout variants. They cannot invent new visual designs.

## Tailwind

Install Tailwind 4 before converting pages to CMS sections. Match `npa-app`: `tailwindcss` and `@tailwindcss/turbopack`. Keep the NPA brand tokens. Layout still uses container queries (`@container`, `cqw`), not window size.

## Work order

1. Create the Sanity project and standalone Studio.
2. Add documents, singletons, shared objects and Studio structure.
3. Add templates and reusable section schemas.
4. Seed the current copy.
5. Connect Next.js to Sanity. Pages fetch published documents on the server. Designed views stay in place until Tailwind and section conversion.
6. Install Tailwind 4 and the NPA theme. Current pages keep their existing CSS until conversion.
7. Convert Home, then the other marketing pages, then Standings and Rankings.
8. Drive header, footer, sitemap, metadata and preview from Sanity.

Compare each converted page with `docs/design/` at 1440 and 390 pixels wide. Run `npm run typecheck` and `npm run build` before calling a piece done.
