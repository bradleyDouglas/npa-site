# NPA marketing site

The public website for the Nebraska Pickleball Association, built with Next.js. It is separate from `npa-app`, the staff admin.

## Run it

You need Node 22 or later.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3001. The app uses port 3000, so both can run at once.

## Put it in its own repo

```bash
git init
git add .
git commit -m "Start the NPA marketing site"
```

Create an empty repo named `npa-site` on GitHub, then follow the "push an existing repository" steps it shows you.

## What to read next

- `PLAN.md`: what to do, in order, to take this live
- `docs/npa-app-connection.md`: how the site gets standings and rankings from the app
- `docs/design/`: a picture of every page on desktop and phone
- `CLAUDE.md`: rules Claude Code follows when it works here

To start with Claude Code, open this folder and say: "Read PLAN.md and do step 1."

## Where things are

| Path | What it holds |
| --- | --- |
| `app/` | One folder per page, plus the form endpoint in `app/api/interest` |
| `components/pages/` | The seven designed pages, converted from the design canvas. Standings and Rankings share one file |
| `lib/site.ts` | Contact details, season start and the preseason or in-season switch |
| `lib/district-map.js` | Draws the map from the GeoJSON |
| `data/nebraska-districts.json` | The 21 district shapes |
| `app/globals.css` | Brand colors and shared styles |

## Addresses

`/`, `/league`, `/districts`, `/join`, `/facilities`, `/standings`, `/rankings`. The in-season standings design, with made-up results, is at `/preview/standings` until `SITE_LIVE` is `true`.
