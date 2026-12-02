# 10 · Build Status (1 December 2026)

What exists in code today, and where it differs from the plan in docs 01–09. When they disagree, this page is correct.

## Working

- Monorepo: `apps/web`, `apps/api`, `packages/shared`, `packages/content`, arranged in 4 layers (see doc 07)
- 3D map world (one canvas, camera per page, region markers, routes, gateways, switch bridge, wishlist pins) and a Lite mode
- Landing, After 10th, After 12th (picker, hub, exams, diplomas, graduation, categories), detail pages, lateral entry, Switch Streams, Search
- Register, login, logout, forgot and reset password (the under-18 guardian step was removed on 1 December 2026 at the owner's request)
- Feedback and contact messages are saved and emailed to `CONTACT_INBOX` (set in `apps/api/.env`)
- Sticky breadcrumb bar with Back button on every inner page
- Bookmarks (login required; the pending option is saved after login), Wishlist tabs
- Profile, feedback, change password, log out everywhere, download data, delete account
- About, Contact, FAQ, Sources, Privacy, Terms, Disclaimer, 404
- Installable PWA with offline caching of visited content
- "Ask AbKya" free helper (not AI): guided questions, search in English/Hinglish, compare, stream switching, lateral entry, college links. Runs in the browser; see doc 11

## Content: NOT yet verified

311 items: 6 streams, about 200 degrees, about 115 diplomas, 14 exams, plus 8 switch rules and 8 college lists.
Every stream has at least 99 degrees and 72 diplomas after Class 12.

- Every item is `status: draft` and shows a "still being checked" notice.
- Courses were written from general knowledge. Eligibility, duration and subjects have not been compared with official sources, and source links were not opened.
- Fees are not shown on degrees or diplomas (removed at the owner's request).
- College ranks come from the NIRF 2025 lists as reprinted by admissionchalo.com. nirfindia.org and pib.gov.in refused automated access, so ranks are NOT checked against the official lists. Only the law and college lists were partly cross-checked with a second site.
- Government or private labels, admission routes and the choice of which institutes to leave out (postgraduate-only ones) are from general knowledge and need checking.
- College fee, placement, hostel and attendance details are empty. The page says "Not verified yet" with a search link. Add them in `packages/content/data/colleges/`.
- Fewer than ten entries: government pharmacy (5), private agriculture (2). Courses without a ranked list (design, media, management, nursing and others) show a message instead.
- Lateral entry routes are listed only for some diplomas; confirm seats and rules.
- The Vercel build command in `vercel.json` sets `SHOW_DRAFTS=1`, so the live site shows all items with the notice. Remove it later to hide unverified items.

## Not built yet

| Item | Note |
|---|---|
| Prerendered HTML / sitemap for SEO | The site is a single-page app for now |
| GSAP, Motion, drei, react-hook-form | Replaced with small custom code to keep the download light |
| Card-to-page morph, custom cursor, 3D logo, noise labels in 3D | Logo is a placeholder until naming is decided |
| Tap directly on 3D regions | Students tap cards; the matching region lights up |
| ESLint, Playwright end-to-end tests, Lighthouse CI | CI runs content check, type check, tests and build |
| Sentry, analytics | Add before launch (update the Privacy Policy if so) |
| Legal review of under-18 sign-ups | The DPDP Act asks for parental consent for children; there is no such step now. Get legal advice before launch. This overrides the guardian flow in docs 03, 06, 08 and 09. |
| Verified college details, compare, Hindi | College pages exist; details still need to be collected |

## Run it on this computer

Needs Node 22 or newer and MongoDB running locally (both are already installed here).

```powershell
npm install
```
```powershell
npm run dev
```

Open http://localhost:5173. With `MAIL_PROVIDER=console`, emails (password reset, feedback, contact) are only printed in the terminal.

If it says another dev server is already running, press Ctrl+C in the old terminal tab first.

Check everything:

```powershell
npm run typecheck
```
```powershell
npm test
```
```powershell
npm run build
```

Tests use a separate local database, `abkyakarun_test`, and erase it each run.

Setting differences from doc 08: the local API port variable is `API_PORT`; the web app has only one optional variable, `VITE_TURNSTILE_SITE_KEY`. Production also needs `APP_URL`, `MONGODB_URI`, `JWT_SECRET`, `MAIL_PROVIDER`, `MAIL_API_KEY` and `CONTACT_INBOX` (the API refuses to start without them).

Deployment to Vercel has not been tried yet.
