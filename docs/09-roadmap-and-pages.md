# 09 · Roadmap, Milestones & Page Checklist

## 1. Build order

Order matters: **foundation → content → accounts → 3D → polish.** The 3D landing comes after the content pages work, so you always have a usable site even if the 3D takes longer.

| Phase | Goal | Done when |
|---|---|---|
| **0. Setup** | Repo, tooling, CI, deploy pipeline | Empty app deploys to Vercel from `main`; CI runs lint/typecheck/test |
| **1. Design system** | Tokens, fonts, Navbar, MobileTabBar, Footer, Breadcrumbs, BackButton, OptionCard, Button, Tabs, Sheet, Toast | All components visible on a `/dev/ui` page in Night + Day themes |
| **2. Content engine** | Shared schemas, YAML → JSON build, content checks, first batch: **12th PCM + PCB complete** (streams, categories, ~30 degrees, ~15 exams, ~8 diplomas) | `content:check` green; every item has official sources + second-person review |
| **3. Explore pages** | 10th hub, 12th picker, stream hub (3 doors), categories, degree/diploma/exam detail templates, RouteMap, prerender + SEO | A student can go Landing (plain) → … → B.Tech CSE detail with breadcrumbs and back on every step |
| **4. Search** | MiniSearch index, ⌘K overlay, `/search` with filters, synonyms | "doctor", "CA", "drawing", "army" return sensible results |
| **5. Accounts** | Register, login, logout, forgot/reset, profile, security, delete/export data, guardian consent for under-18 | All auth e2e tests pass |
| **6. Bookmarks & wishlist** | Bookmark button everywhere, login-to-save sheet, pending bookmark, wishlist tabs (Streams · Degrees · Diplomas · Exams) | e2e: logged-out bookmark → login → item appears in wishlist |
| **7. 3D world** | Persistent map world, camera per route, landing scroll story, region picker, gateways, depth cards, map pins, RouteMap ribbon, Lite mode + auto-detect (a terrain prototype is tested on a cheap phone in Phase 1) | Lighthouse mobile ≥ 90 in Lite mode; 60 fps on mid-range phone in full mode |
| **8. Remaining content** | Commerce (with/without Maths), Arts, PCMB, after-10th diplomas & exams, Switch Streams rules | Full v1 inventory from doc 05 published |
| **9. Trust & info pages** | About, Contact, FAQ, Sources & Method, Privacy, Terms, Disclaimer, feedback | Legal pages reviewed by someone with legal knowledge |
| **10. Beta** | 30–50 real students (include small-town/village students), fix issues | Top 10 issues fixed; no open data-accuracy reports |
| **11. Launch v1.0** | Public launch, Search Console, share with schools/teachers | Post-deploy checklist (doc 08) all ticked |
| **v1.1+** | Top 10 colleges (NIRF-based), Compare, Hindi, Google sign-in, Find-my-fit quiz | – |

## 2. Page checklist (every page the site needs)

| Page | What goes on it |
|---|---|
| **Landing** | 3D scroll story (doc 04 §5.1), two start buttons, 3 promises, "How we check our data" link, footer |
| **After 10th** | Tabs: Streams · Diplomas · Exams; short "how to choose" tip box |
| **After 12th** | "Which stream did you study?" — 6 regions on the 3D map (cards in Lite mode) |
| **Stream hub** | 3 doors: National Exams · Diplomas · Graduation, each with count and description |
| **Category / list pages** | Grid of OptionCards, filters (duration, govt exam needed, fees range), sort |
| **Detail pages** | Template in doc 03 §5 |
| **Switch Streams** | From/To picker, verdict cards with steps and sources |
| **Search** | Results grouped by type, filters, zero-result help |
| **Login / Register** | Short forms, show/hide password, strength meter, "Why do I need an account? To save options to your Wishlist." Links to Terms & Privacy. Under-18 → guardian step. |
| **Forgot / Reset password** | As in doc 03 §4.3 |
| **Profile → Personal info** | Name, email (read-only), class, stream, state, city (all optional except name) |
| **Profile → My Wishlist** | Tabs: Streams · Degrees · Diplomas · Exams; counts; remove; "Compare" (v1.1); share list |
| **Profile → Feedback & support** | Form (category, message, rating) + list of my past tickets with status; FAQ link |
| **Profile → Account security** | Change password, log out of all devices, download my data, delete account |
| **About** | Why this exists (the problem in 3 lines), what we do / don't do, who's behind it, how it stays free |
| **Contact** | Form (Turnstile-protected) + email address; expected reply time |
| **FAQ** | "Is it really free?", "How accurate is the data?", "Why do I need to log in to save?", "Do you sell my data?" (no), "Can I change my stream after 11th?", etc. |
| **Sources & Method** | Our verification process (doc 05 §4) in plain words; list of official sources; last full data update date |
| **Privacy Policy** | What we collect, why, how long, children's data & guardian consent, your rights (access, correction, deletion), grievance contact |
| **Terms of Service** | Information service only, no guarantee of admission, acceptable use, accounts, changes to terms |
| **Disclaimer** | Rules change; confirm on official sites; we are not affiliated with any exam body or college |
| **404** | Broken signpost illustration, search box, links to 10th/12th |
| **Offline page** (PWA) | "You're offline. Pages you've opened before still work." + list of cached pages |

## 3. Working rhythm (solo or small team)

- Work in short cycles: plan the week's tasks → build → deploy a preview → test on a real phone → merge.
- Keep a `CHANGELOG.md` and a public "Last data update" date in the footer.
- Content is a separate stream of work from code: aim for a steady number of verified items per week instead of rushing everything before launch.
- Recruit 2–3 **content reviewers** (a teacher, a college senior, a counsellor) early — the two-person rule needs them.

## 4. Risks & mitigations

| Risk | Mitigation |
|---|---|
| Wrong or outdated data | Official sources only, two-person review, expiry checks in CI, scheduled re-checks when exam bulletins release |
| 3D too heavy for budget phones | Lite mode auto-detect, 3D only on 2 pages, performance budgets in CI |
| Free tier limits | Static content on CDN; API is small; Plan B hosting documented |
| Minors' data (DPDP) | Minimal data, guardian consent flow, no trackers, legal review before launch |
| Spam accounts / contact spam | Turnstile, rate limits, honeypot fields |
| Scope creep (colleges, AI, etc.) | v1 scope fixed in doc 01; everything else goes to v1.1+ backlog |
