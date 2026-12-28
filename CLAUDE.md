# Working rules for the NPA marketing site

This is the public site. `npa-app` is a separate repo and a separate deployment. Never import code from it, connect to its database or copy its secrets here.

Read `PLAN.md` before starting work. Do one step at a time and stop at the end of it. Sanity work also follows `docs/sanity-cms.md`.

## Writing
- Never use em dashes in copy, code comments, commits or docs. Use a colon, semicolon, comma or hyphen.
- Do not invent facts: no made-up clubs, testimonials, player counts or program results. If a fact is missing, leave a visible [BRACKET] and add it to the open questions in `PLAN.md`.
- The Nebraska Pickleball Foundation is a separate nonprofit. The NPA is a for-profit LLC. Keep the two distinct.

## Design
- `docs/design/` is the reference, updated December 28, 2026. Compare against it at 1440 and 390 pixels wide after any visual change.
- Headings are Barlow Condensed 700, uppercase. Body text is Barlow.
- Colors come from the variables in `app/globals.css`. Sections: Northeast red, Southeast blue, Central gold with dark text, West green.
- Layout uses container queries (`@container`, `cqw`), not window size.
- New CMS section components use Tailwind 4. Map the NPA brand tokens into the Tailwind theme. Do not copy the app's shadcn theme.

## Code
- Check the docs for the installed Next.js version in `node_modules/next/dist/docs/` before using an API.
- New files are TypeScript. The `.jsx` files in `components/pages/` are converted output: replace them piece by piece (step 3), do not grow them.
- Marketing copy comes from Sanity. Studio lives in `studio/`. Do not embed Studio in the Next.js app.
- Editors compose pages from approved section types and layout variants. They cannot invent new visual designs.
- Data from the app is fetched on the server only. Do not type standings or rankings into Sanity.
- Never show sample standings on the live site.
- Never put a Sanity token in `NEXT_PUBLIC_*`, Studio config or committed files.
- Run `npm run typecheck` and `npm run build` before calling a step done.

## Naming
- The NPA is the association. Nebraska Team Pickleball is a league run by the NPA. Never write "the NPA league".
- Site-wide buttons say "Join the NPA" and "Partner with us". "Join the league" stays on the League page only.
- Divisions are NPA 12, 14, 16, 18 and Open (NPA 20). Say "NPA Total", not combined DUPR. Use the word DUPR only where the site explains that a first NPA rating starts there, or that the two use the same scale.
- The contact is the NPA, not a District Coordinator.

## League facts (rules as of December 23, 2026)
- 21 districts, 4 sections. Season March 8 to April 25, 2027 (7 weeks). Sectionals May 15-16. State May 29-30, in Omaha.
- Registration closes February 15, 2027. Rosters lock that day.
- A match: 2 courts for 2 hours (15-minute warm-up, then 1 hour 45 minutes), 6 lines, always played to the finish. Four lines win. At 3-3, a singles Dreambreaker to 21, win by 1.
- A line: rally scoring to 25, win by 1. No freeze.
- Standings order: match record, team points (1 per line won, plus 1 for winning a Dreambreaker), head-to-head, point differential, coin flip.
- Fees: membership $20 a year, league $45 for each team, Sectionals $30, State $30. Launch offer: first 250 members free, 251 to 500 pay $10, first year only.
- Host clubs set their own court fees, and the two teams split them evenly.
- Leave dates, spots, prizes and point values for the NPA Finals off the site until the NPA confirms them.
