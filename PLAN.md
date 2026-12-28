# Plan: from this starter to a live site

The site has eight designed pages, including Tournaments, plus Terms and Privacy. What remains is real information, a place for form entries to go, Sanity as the CMS, Tailwind for the converted pages, and a connection to the app.

**The date that matters is March 8, 2027, the first match.** Sign-ups have to open well before that, so steps 1 to 4 come first. Step 5 can happen while the site is live. Step 6 is after launch.

| Step | Result | Needed for |
| --- | --- | --- |
| 1. Run it and store it | The site on your computer and in its own repo | Everything |
| 2. Connect the forms | Entries reach a person | Launch |
| 3. Add Sanity and Tailwind | Staff edit copy in the CMS; pages keep the designed layouts | Launch |
| 4. Finish and launch | Live on your domain | Sign-ups |
| 5. Connect the app | Real standings and rankings | First results, week of March 8 |
| 6. Add what is next | Foundation page, accounts, payments | After launch |

## Decisions already made

- **Two repos, two projects.** `npa-site` is public marketing. `npa-app` is the staff admin. They share data over a small read-only connection and nothing else.
- **Next.js replaces Webflow.** Standings were going to be typed into a Webflow CMS. The app already calculates them, so the site should read them from there and nobody enters scores twice.
- **Sanity is the CMS before launch.** Staff edit marketing copy, page sections, FAQs, tournaments, host clubs and district introductions in Sanity. Editors compose pages from approved section types and layout variants. They cannot invent new visual designs. Current pages must still match `docs/design/` at 1440 and 390 pixels wide.
- **The app still owns live results.** Standings, rankings and later operational district facts come from `npa-app` on the server. Do not type scores into Sanity. Never show sample standings on the live site.
- **Tailwind 4, matching the app.** Install it before rewriting pages as CMS sections. Keep the NPA brand colors, Barlow and Barlow Condensed. Layout still uses container queries.
- **Hosting on Vercel** is assumed below. Any host that runs Next.js will work.

## Step 1. Run it and store it

- [ ] Follow `README.md` to install and run the site.
- [ ] Run `npm run build`. This is the first full Next.js build of this code, so fix anything it reports before going on.
- [ ] Compare each page with `docs/design/`.
- [ ] Create the `npa-site` repo and push.
- [ ] Create a separate Vercel project for it. Leave `SITE_LIVE` as `false`, which keeps search engines out.

**Done when** a private preview address shows all seven pages.

## Step 2. Connect the forms

All five forms send to `/api/interest`. It checks the entry and passes it on as JSON to the address in `FORM_WEBHOOK_URL`. Until that is set, visitors see "This form is not connected yet, so nothing was sent."

- [x] Choose where entries go: an email inbox, a spreadsheet, or a table in the app. A Zapier or Make webhook covers the first two with no code.
- [x] Set `FORM_WEBHOOK_URL` in Vercel. Entries go by Resend instead. `FORM_TO_EMAIL` is set. Waiting on `RESEND_API_KEY`.
- [x] Decide who gets each district's entries. The thank-you message promises that the NPA will follow up. One inbox for now: the address in `FORM_TO_EMAIL`.
- [x] Add rate limiting. Only a hidden spam trap is in place today.
- [ ] Send a test from every form and confirm it arrives.

Fields: `form` says which form it was (`home`, `facility`, `league`, `district`, `join`). In `join`, `team` is the team name. In `league` and `district`, `team` is `yes` or `no`, for whether they have one.

**Done when** a test entry from each of the five forms reaches the right person.

## Step 3. Add Sanity and Tailwind

Do this work in `docs/sanity-cms.md`, one piece at a time. Studio lives in `studio/` as its own app. The marketing site stays at the repo root.

- [x] Create a new Sanity project for the NPA and a standalone Studio.
- [x] Add the content model: pages, templates, reusable sections, FAQs, tournaments, districts, host clubs and settings.
- [x] Seed the current copy. Keep missing facts as `[BRACKETS]`.
- [x] Connect the Next.js site so pages read from Sanity on the server.
- [x] Install Tailwind 4, matching the app, and move the brand colors into its theme.
- [ ] Convert each designed page to CMS sections, one page at a time, and compare with `docs/design/`.
- [ ] Use the one list of 21 districts everywhere. Districts and Standings still have their own copies in code today.
- [ ] Build shared pieces: Button, Section, Card, Field, Faq, DistrictMap, Scorecard, DivisionFinder.
- [ ] Turn static sections into server components. Keep only the interactive pieces in the browser.
- [ ] Add tests for the division finder, the scorecard and the form endpoint.

The design follows Untitled UI's marketing style but uses none of its code. Do not copy the app's shadcn theme.

**Done when** staff can edit the live copy in Sanity, every designed page still matches its picture, and `components/pages/` is empty.

## Step 4. Finish and launch

- [ ] Replace `[NAME]` and `[PHONE]` in Sanity site settings, once those settings exist. Until then they still live in `lib/site.ts`. The email is set.
- [ ] Add the four MPC Circuit Series registration links in Sanity tournament documents, once those documents exist. Until then they still live in `lib/tournaments.ts`.
- [ ] Confirm the tournament points, or hide them in Sanity league settings. Until then `showTournamentPoints` in `lib/site.ts` controls them.
- [ ] Settle the "before launch" questions at the end of this file and correct the copy.
- [ ] Add a privacy policy and terms, linked in the footer. The forms collect names, emails and phone numbers. Have a lawyer review both. Drafts are at `/privacy` and `/terms`.
- [ ] Add a social sharing image and photos you have permission to use. The sharing image is in place. Photos still need permission.
- [ ] Add analytics, and count form submissions as the main result. Page views use Vercel Web Analytics. Successful forms are logged as `form_submit`. Custom events need a Pro plan.
- [ ] Test by keyboard and with a screen reader. Check color contrast.
- [ ] Point the domain at Vercel, set `NEXT_PUBLIC_SITE_URL`, then set `SITE_LIVE=true` and redeploy.

**Done when** a stranger can find the site, sign up, and hear back.

## Step 5. Connect the app

The site needs three read-only feeds from `npa-app`: standings, rankings, and the district map. `docs/npa-app-connection.md` has the exact shapes and the changes the app needs first. Sanity holds the surrounding copy. The tables themselves come from the app.

- [ ] In `npa-app`: load the 21 districts, match the five-step standings order, and support six-line matches with a Dreambreaker.
- [ ] In `npa-app`: add the public feeds.
- [ ] Here: fetch them on the server, refreshed every few minutes, and replace the sample data in the standings view.
- [ ] Show a clear message when the feed is down or a division has no teams.
- [ ] Set the season phase to in-season in Sanity league settings, once those settings exist. Until then `seasonPhase` lives in `lib/site.ts`. **Not before the sample data is gone.**

**Done when** a score made official in the app shows on the site within a few minutes.

## Step 6. Add what is next

- **Foundation page.** Needs real facts first. The NPA took the Foundation off the site for now.
- **Rulebook link** on the League page and in the footer, once a public version exists.
- **NPA Finals details**, once confirmed.
- **Find a Facility page**, once there is more than one host club.
- **Player accounts.** The app's notes say players finish signup, and captains sign in, on the public site. Neither is designed yet.
- **Payments.** Fees are shown but not collected. Your outline had registration going through CourtReserve.

## Open questions

**Before launch**
1. Contact name and phone.
2. How players pay. When they pay is settled: membership at membership registration, the league fee at team registration, Sectionals and State before each event.
3. Tournament points: the update notes show 150, 100 and 50 on the Tournaments page, but also say to keep final point values off the site until confirmed. They are showing now.
4. Registration links for the four MPC Circuit Series tournaments.
5. How long form entries are kept.
6. Lawyer review of the draft privacy policy and terms.
7. Resend API key, so form tests can be sent.
8. The Join form is only for team league sign-ups. How does someone join the NPA just for tournaments?
9. A team with one player over the cap: the division finder moves the whole team up a division. Correct?
10. Omaha North and South, Lincoln North and South: where are the dividing lines?
11. Which host clubs can be named besides Midwest Pickleball Club?
12. Photos we have permission to use.

**Before the season**
13. Player names in public: first name and last initial, or full names?
14. Does the Dreambreaker count toward point differential? The sample says no.

**When you can**
15. Public link to the rulebook.
16. Counties in each district, to replace the traced map with exact lines.
17. Foundation: schools reached, how the prison program works, donations, a contact.

## Good to know

- The map was traced from the district map PDF. Lines could be off by about a mile, so do not use it to decide which district an address is in.
- `npa-app` is on Next.js 16.4.6. Next.js released security fixes in 16.5.2 on December 15, 2026: https://nextjs.org/blog/december-2026-security-release. This site starts on 16.5.2; update the app too.
