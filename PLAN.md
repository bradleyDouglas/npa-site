# Plan: from this starter to a live site

The seven designed pages already run as Next.js routes. What remains is real information, a place for form entries to go, a cleanup of the converted code, and a connection to the app.

**The date that matters is March 8, 2027, the first match.** Sign-ups have to open well before that, so steps 1 to 3 come first. Steps 4 and 5 can happen while the site is live.

| Step | Result | Needed for |
| --- | --- | --- |
| 1. Run it and store it | The site on your computer and in its own repo | Everything |
| 2. Connect the forms | Entries reach a person | Launch |
| 3. Finish and launch | Live on your domain | Sign-ups |
| 4. Clean up the code | Easy to edit and extend | Before adding pages |
| 5. Connect the app | Real standings and rankings | First results, week of March 8 |
| 6. Add what is next | Foundation page, accounts, payments | After launch |

## Decisions already made

- **Two repos, two projects.** `npa-site` is public marketing. `npa-app` is the staff admin. They share data over a small read-only connection and nothing else.
- **Next.js replaces Webflow.** Standings were going to be typed into a Webflow CMS. The app already calculates them, so the site should read them from there and nobody enters scores twice.
- **No CMS at launch.** The copy changes rarely and lives in the code. The app's notes name Sanity for district introductions, so add Sanity when staff need to edit text without a developer.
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
- [x] Decide who gets each district's entries. The thank-you message promises that a District Coordinator will follow up. One inbox for now: the address in `FORM_TO_EMAIL`.
- [x] Add rate limiting. Only a hidden spam trap is in place today.
- [ ] Send a test from every form and confirm it arrives.

Fields: `form` says which form it was (`home`, `facility`, `league`, `district`, `join`). In `join`, `team` is the team name. In `league` and `district`, `team` is `yes` or `no`, for whether they have one.

**Done when** a test entry from each of the five forms reaches the right person.

## Step 3. Finish and launch

- [ ] Replace `[NAME]`, `[EMAIL]` and `[PHONE]` in `lib/site.ts`.
- [ ] Settle the "before launch" questions at the end of this file and correct the copy.
- [ ] Add a privacy policy and terms, linked in the footer. The forms collect names, emails and phone numbers. Have a lawyer review both. Drafts are at `/privacy` and `/terms`.
- [ ] Add a social sharing image and photos you have permission to use. The sharing image is in place. Photos still need permission.
- [ ] Add analytics, and count form submissions as the main result. Page views use Vercel Web Analytics. Successful forms are logged as `form_submit`. Custom events need a Pro plan.
- [ ] Test by keyboard and with a screen reader. Check color contrast.
- [ ] Point the domain at Vercel, set `NEXT_PUBLIC_SITE_URL`, then set `SITE_LIVE=true` and redeploy.

**Done when** a stranger can find the site, sign up, and hear back.

## Step 4. Clean up the code

The pages were converted directly from the design, so they look right but are long, repeat themselves, and carry their styles inline. Work one page at a time and compare with the pictures after each.

- [ ] Move the menu and footer into `components/site/Header.tsx` and `Footer.tsx`. Each page has its own copy today. Facilities has a different menu on purpose.
- [ ] Move the 21 districts into one `data/districts.ts`. The list is repeated in several pages.
- [ ] Install Tailwind 4, matching the app, and move the brand colors into its theme.
- [ ] Build shared pieces: Button, Section, Card, Field, Faq, DistrictMap, Scorecard, DivisionFinder.
- [ ] Turn static sections into server components. Keep only the interactive pieces in the browser. Today each whole page loads as browser code.
- [ ] Add tests for the division finder, the scorecard and the form endpoint.

The design follows Untitled UI's marketing style but uses none of its code. If you want its React components, run `npx untitledui@latest init --nextjs` in this step and check which sections need a paid license.

**Done when** `components/pages/` is empty and every page still matches its picture.

## Step 5. Connect the app

The site needs three read-only feeds from `npa-app`: standings, rankings, and the district map. `docs/npa-app-connection.md` has the exact shapes and the changes the app needs first.

- [ ] In `npa-app`: load the 21 districts, fix the tiebreaker order, and support six-line matches with a Dreambreaker.
- [ ] In `npa-app`: add the public feeds.
- [ ] Here: fetch them on the server, refreshed every few minutes, and replace the sample data in `StandingsView`.
- [ ] Show a clear message when the feed is down or a division has no teams.
- [ ] Set `seasonPhase` to `'season'` in `lib/site.ts`. **Not before the sample data is gone.**

**Done when** a score made official in the app shows on the site within a few minutes.

## Step 6. Add what is next

- **Foundation page.** Needs real facts first. Until then the short section on Home is enough.
- **Find a Facility page**, once there is more than one host club.
- **Player accounts.** The app's notes say players finish signup, and captains sign in, on the public site. Neither is designed yet.
- **Payments.** Fees are shown but not collected. Your outline had registration going through CourtReserve.

## Open questions

**Before launch**
1. Contact name, email and phone.
2. How do players pay, and when? What is the registration deadline?
3. State Championship: the overview gives both 6 and 8 divisions. The site uses 8 teams in each division.
4. DUPR 12, 14, 16 and 18: the site treats these as maximums. Correct?
5. A team with one player over the cap: the site moves the whole team up a division. Correct?
6. Do coordinators really find teams for people who sign up alone? The Join page says so.
7. Omaha North and South, Lincoln North and South: where are the dividing lines?
8. Which host clubs can be named besides Midwest Pickleball Club?
14. Resend API key, so form tests can be sent.
15. How long form entries are kept.
16. Whether players under 18 may join, and how a parent or guardian signs up.
17. Lawyer review of the draft privacy policy and terms.
18. Photos we have permission to use.

**Before the season**
9. Player names in public: first name and last initial, or full names?
10. Does the Dreambreaker count toward lines won or point differential? The sample says no.
11. Norfolk sends 1 team and Scottsbluff sends 2. Is that right for their populations?

**When you can**
12. Counties in each district, to replace the traced map with exact lines.
13. Foundation: schools reached, how the prison program works, donations, a contact.

## Good to know

- The map was traced from the district map PDF. Lines could be off by about a mile, so do not use it to decide which district an address is in.
- `npa-app` is on Next.js 16.4.6. Next.js released security fixes in 16.5.2 on December 15, 2026: https://nextjs.org/blog/december-2026-security-release. This site starts on 16.5.2; update the app too.
