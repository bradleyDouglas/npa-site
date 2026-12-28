# NPA marketing site

The public website for the Nebraska Pickleball Association, built with Next.js. It is separate from `npa-app`, the staff admin. Marketing copy is moving to Sanity. The Next.js site reads published Sanity documents on the server. Live standings and rankings will still come from the app.

## Run it

You need Node 22 or later.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3001. The app uses port 3000, so both can run at once.

Studio runs separately:

```bash
npm --prefix studio install
npm run studio
```

Open http://localhost:3333.

## Put it in its own repo

```bash
git init
git add .
git commit -m "Start the NPA marketing site"
```

Create an empty repo named `npa-site` on GitHub, then follow the "push an existing repository" steps it shows you.

## What to read next

- `PLAN.md`: what to do, in order, to take this live
- `docs/sanity-cms.md`: how Sanity, Tailwind and the app feeds fit together
- `docs/npa-app-connection.md`: how the site gets standings and rankings from the app
- `docs/design/`: a picture of every page on desktop and phone
- `CLAUDE.md`: rules Claude Code follows when it works here

To start with Claude Code, open this folder and say: "Read PLAN.md and do step 1."

## Where things are

| Path | What it holds |
| --- | --- |
| `app/` | One folder per page, plus the form endpoint in `app/api/interest` |
| `components/pages/` | One file per page. Standings and Rankings share one |
| `components/league/`, `components/facilities/` | Sections of the League and Facilities pages |
| `lib/tournaments.ts` | Tournament names, dates and registration links |
| `lib/divisions.ts` | The divisions and the rule behind the division finder |
| `lib/site.ts` | Contact details, season start and the preseason or in-season switch |
| `lib/district-map.js` | Draws the map from the GeoJSON |
| `data/nebraska-districts.json` | The 21 district shapes |
| `app/globals.css` | Brand colors, Tailwind 4 theme and shared styles |
| `docs/sanity-cms.md` | CMS content model, templates and work order |
| `sanity/` | Server-only Sanity client, queries and fetch helpers |
| `studio/` | Standalone Sanity Studio for marketing copy |

## Addresses

`/`, `/league`, `/tournaments`, `/districts`, `/join`, `/facilities`, `/standings`, `/rankings`. The in-season standings design, with made-up results, is at `/preview/standings` until `SITE_LIVE` is `true`.
