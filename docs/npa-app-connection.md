# Connecting the site to npa-app

The site reads from the app. It never writes to it and never touches its database. All of the work in the first two sections happens in the `npa-app` repo.

## 1. Bring the app in line with the 2027 rules

Found by reading the app's code on December 23, 2026.

| Area | App today | League overview |
| --- | --- | --- |
| Districts | 9 in the sample data | 21 |
| Sections | East, Central, West | Northeast, Southeast, Central, West |
| Tiebreakers | Match wins, head-to-head, line win %, line wins, game differential | Match record, team points, head-to-head, point differential, coin flip |
| Lines per match | 4 by default | 6 |
| 3-3 match | Counted as a tie | Settled by a singles Dreambreaker |
| Forfeited line | Counted as 11 points | Games go to 25. Forfeit score to be decided |
| Divisions | Level per line, such as "3.5 Women's" | NPA 12, 14, 16 and 18 for women and men, 50+ NPA 18 for women and men, and Open (NPA 20) |
| Team points | Not tracked | 1 for each line won, plus 1 for winning a Dreambreaker |
| Defaults | Not handled | A team that defaulted a line loses a 3-3 tie. If both did, the Dreambreaker is played |

Two details to handle in `computeStandings`:
- Head-to-head keeps only the latest meeting, and compares two teams at a time. Decide what happens when three teams tie.
- The Dreambreaker decides the match and adds 1 team point. It does not count toward ratings.

**Map:** `data/nebraska-districts.json` in this repo is the 21-district GeoJSON. The app's Replace map screen should accept it, but this has not been tried. Create the missing districts from that screen.

**Mountain Time:** the app already gives Scottsbluff its own time zone. The other Panhandle districts need checking too.

## 2. Add the public feeds

The app's middleware sends every visitor who is not signed in to the sign-in page. Add `/api/public` to its `PUBLIC` list, then add these routes. `rankingsData()` calls `requireStaff()`, so write separate public queries rather than opening that one up.

Require a shared secret in an `Authorization: Bearer` header, stored as `PUBLIC_FEED_TOKEN` in both Vercel projects. Check it inside each route, not in the middleware.

**Send only what is listed here.** Never send email, phone, birthdate, notes, member number or an internal user ID.

### GET /api/public/standings?district=2&group=womens&division=14

```json
{
  "updatedAt": "2027-04-12T03:10:00Z",
  "district": 2,
  "group": "womens",
  "division": 14,
  "sectionalSpots": 3,
  "teams": [
    {
      "position": 1,
      "name": "Team name",
      "matchesWon": 4, "matchesLost": 1,
      "teamPoints": 22,
      "pointDiff": 66,
      "matches": [
        { "date": "2027-03-08", "opponent": "Other team", "for": 4, "against": 2 },
        { "date": "2027-04-12", "opponent": "Another team", "for": null, "against": null }
      ]
    }
  ]
}
```

`district` is the number from 1 to 21, matching the map. Teams arrive already sorted: the app owns the tiebreakers and the site only displays them.

### GET /api/public/rankings

```json
{
  "updatedAt": "2027-04-12T03:10:00Z",
  "window": { "start": "2026-04-13", "end": "2027-04-12" },
  "players": [
    { "name": "Name as approved for public use", "district": 2, "points": { "3.0": 0, "3.5": 112, "4.0": 53, "4.5": 0 }, "total": 165 }
  ]
}
```

### GET /api/public/districts

The district GeoJSON, with `name`, `section`, `sectionalSpots` and the names of host clubs. Until this exists the site uses its own file.

## 3. Read them from the site

Add `APP_URL` and `PUBLIC_FEED_TOKEN` to this project. Neither starts with `NEXT_PUBLIC_`, so neither reaches the browser.

```ts
// lib/feed.ts
import 'server-only';

export async function getStandings(district: number, group: 'womens' | 'mens' | 'womens-50' | 'mens-50' | 'open', division: number) {
  const url = `${process.env.APP_URL}/api/public/standings?district=${district}&group=${group}&division=${division}`;
  const res = await fetch(url, {
    headers: { authorization: `Bearer ${process.env.PUBLIC_FEED_TOKEN}` },
    next: { revalidate: 300 },
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new Error(`Standings feed answered ${res.status}`);
  return res.json();
}
```

Install the `server-only` package first. Check the shape of the reply before showing it. If the feed fails, keep the last good table and show when it was updated.
