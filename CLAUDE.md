# Working rules for the NPA marketing site

This is the public site. `npa-app` is a separate repo and a separate deployment. Never import code from it, connect to its database or copy its secrets here.

Read `PLAN.md` before starting work. Do one step at a time and stop at the end of it.

## Writing
- Never use em dashes in copy, code comments, commits or docs. Use a colon, semicolon, comma or hyphen.
- Do not invent facts: no made-up clubs, testimonials, player counts or program results. If a fact is missing, leave a visible [BRACKET] and add it to the open questions in `PLAN.md`.
- The Nebraska Pickleball Foundation is a separate nonprofit. The NPA is a for-profit LLC. Keep the two distinct.

## Design
- `docs/design/` is the reference. Compare against it at 1440 and 390 pixels wide after any visual change.
- Headings are Barlow Condensed 700, uppercase. Body text is Barlow.
- Colors come from the variables in `app/globals.css`. Sections: Northeast red, Southeast blue, Central gold with dark text, West green.
- Layout uses container queries (`@container`, `cqw`), not window size.

## Code
- Check the docs for the installed Next.js version in `node_modules/next/dist/docs/` before using an API.
- New files are TypeScript. The `.jsx` files in `components/pages/` are converted output: replace them piece by piece (step 4), do not grow them.
- Data from the app is fetched on the server only.
- Never show sample standings on the live site.
- Run `npm run typecheck` and `npm run build` before calling a step done.

## League facts
- 21 districts, 4 sections. Season March 8 to May 2, 2027. Sectionals May 8. State May 29.
- A match: 2 courts, 90 minutes, 6 lines. Four lines win. At 3-3, a singles Dreambreaker to 21.
- A line: rally scoring to 25, win by 1, freeze at 24, final point on serve.
- Tiebreakers in order: match record, lines won, head-to-head, point differential.
- Ranking points per line, win/loss: season 10/3, Sectionals 15/5, State 20/7, over 12 months.
- Fees: membership $15 a year, league $45, Sectionals $30, State $30.
