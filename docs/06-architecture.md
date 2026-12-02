# 06 · Technical Architecture

## 1. Key idea: static content, tiny API

Career content is the same for every student, so it should **never hit a server**. It is compiled to static JSON at build time and served from a free CDN. The API only handles what is personal: **accounts, bookmarks, feedback, contact.**

This is how a ₹0 setup can serve 50,000+ students: 95% of requests are static files on a CDN; the database sees a few requests per student (login, bookmark).

```mermaid
flowchart LR
  subgraph Browser["Student's phone (PWA)"]
    UI[React app<br/>R3F 3D scenes]
    SW[Service worker<br/>offline cache]
    IDX[Search index<br/>MiniSearch, in-browser]
  end
  subgraph Vercel["Vercel (free Hobby plan)"]
    CDN[CDN: HTML, JS, prerendered pages,<br/>content JSON, search index]
    FN["Serverless function /api/*<br/>Express 5 + TypeScript"]
  end
  DB[(MongoDB Atlas M0<br/>free 512 MB)]
  MAIL[Brevo / Resend<br/>free email tier]
  TS[Cloudflare Turnstile<br/>free bot check]
  UI -->|GET pages + /data/*.json| CDN
  UI -->|/api/auth, /api/bookmarks…<br/>same origin, httpOnly cookie| FN
  FN --> DB
  FN --> MAIL
  UI -.-> TS
  FN -.verify.-> TS
```

## 2. Tech stack

| Layer | Choice | Why |
|---|---|---|
| Language | **TypeScript** everywhere (strict mode) | One set of types shared by web, API and content |
| Monorepo | **npm workspaces** | Built into npm, no extra tool to learn |
| Frontend framework | **React 19 + Vite** | Fast dev server, huge ecosystem |
| Routing | **React Router v7** (framework mode, SPA + `prerender`) | Prerenders every content page to static HTML → Google can index all of them (big for organic reach) |
| Styling | **Tailwind CSS v4** + CSS variables | Design tokens from doc 04, tiny CSS output |
| 3D | **three.js + @react-three/fiber + @react-three/drei** | React-friendly 3D, adaptive performance helpers |
| Scroll animation | **GSAP + ScrollTrigger** | Smooth scroll-driven camera paths |
| UI animation | **Motion** (`motion/react`) | Card tilt, layout/shared-element transitions |
| Server state | **TanStack Query v5** | Caching, retries, optimistic bookmarks |
| Client state | **Zustand** | Lite mode, auth modal, pending bookmark |
| Forms | **react-hook-form + Zod** | Same Zod schemas as the API |
| Search | **MiniSearch** (client-side) | Typo-tolerant, prefix search, filters; zero server cost |
| PWA | **vite-plugin-pwa** (Workbox) | Installable, offline for visited pages |
| Backend | **Node.js 24 LTS + Express 5** | MERN as requested; runs locally as a server and on Vercel as a function |
| Database | **MongoDB Atlas M0 + Mongoose** | Free forever tier |
| Auth | Email + password, **bcryptjs**, **JWT in httpOnly cookie** | Simple, secure, no paid provider |
| Email | **Brevo** (free 300 emails/day) or **Resend** (free tier) | Password reset + contact notifications |
| Bot protection | **Cloudflare Turnstile** | Free, privacy-friendly CAPTCHA alternative on register/contact |
| Validation | **Zod** | Shared request schemas |
| Security | helmet, express-rate-limit (Mongo store), CORS locked to our origin | |
| Logging / errors | **pino** (API) + **Sentry** free tier (web + API) | |
| Analytics | **Cloudflare Web Analytics** or **Umami** (free, no cookies) | Privacy-friendly, no consent banner needed for analytics |
| Testing | **Vitest**, React Testing Library, **Supertest**, **Playwright** | Unit, API, end-to-end |
| Quality | ESLint, Prettier, TypeScript, Husky + lint-staged, **Lighthouse CI** | |
| CI/CD | **GitHub Actions** + Vercel Git integration | Preview deploy for every pull request |

> Pin exact versions when you scaffold (`npm create vite@latest` etc. pulls the latest stable). Majors above are what this plan was written against.

## 3. Rendering strategy

| Page type | How it's rendered |
|---|---|
| Content pages (streams, degrees, diplomas, exams, info, legal) | **Prerendered to HTML at build** + hydrated. Fast first paint, full SEO, works with JS disabled for reading. |
| Landing | Prerendered HTML hero + static poster; 3D canvas is lazy-loaded on the client only. |
| Profile, wishlist, auth | Client-rendered (no SEO needed), `noindex`. |

Each content page gets: `<title>`, meta description, canonical URL, Open Graph image, and JSON-LD (`BreadcrumbList`, `Course` for degrees, `FAQPage` for FAQ). A `sitemap.xml` and `robots.txt` are generated at build.

## 4. Content build pipeline

```
packages/content/data/**/*.yaml
   │  npm run content:build
   ▼
1. Parse YAML → validate with Zod (fail on any error)
2. Check cross-references (every exam/degree slug mentioned exists)
3. Check freshness (lastVerified ≤ 12 months), sources present, banned words
4. Write apps/web/public/data/
     index/streams.json, index/degrees.json …   (lightweight card lists)
     streams/pcm.json, degrees/btech-cse.json … (full detail, one file each)
     search-index.json                           (MiniSearch, gzip ~100–200 KB)
     meta.json                                   (build date, counts)
5. Write packages/shared/generated/slugs.ts      (valid slugs for API validation)
```

## 5. Database schema (MongoDB)

```ts
// users
{
  _id, name: string, email: string (unique, lowercase),
  passwordHash: string,
  classLevel?: "class-10" | "class-11" | "class-12" | "passed-12" | "other",
  stream?: StreamSlug, state?: string, city?: string,
  isAdult: boolean, guardianConsentAt?: Date,       // see §9
  emailVerified: boolean,
  tokenVersion: number,                              // ++ on password change / logout-all
  passwordResetHash?: string, passwordResetExpires?: Date,
  createdAt, updatedAt, lastLoginAt
}

// bookmarks  — unique index { userId: 1, itemType: 1, itemSlug: 1 }
{ _id, userId: ObjectId, itemType: "stream" | "degree" | "diploma" | "exam" | "college",
  itemSlug: string, note?: string (≤ 280), createdAt }

// feedback (logged-in "Feedback & support")
{ _id, userId, category: "bug" | "idea" | "content" | "other", message, rating?: 1-5,
  pageUrl?, status: "open" | "in-progress" | "closed", createdAt }

// contactMessages (public contact form)
{ _id, name, email, subject, message, ipHash, status, createdAt }

// rateLimits — managed by rate-limit store (TTL index)
```

Atlas M0 has 512 MB storage: 50,000 users × ~1 KB + 500,000 bookmarks × ~150 B ≈ 125 MB. Comfortable.

## 6. API (v1)

Base path `/api/v1`. JSON only. Errors: `{ error: { code, message, fields? } }`.

| Method | Path | Auth | Body / notes |
|---|---|---|---|
| GET | `/health` | – | uptime + DB ping |
| POST | `/auth/register` | – | `{name, email, password, isAdult, guardianConsent?, turnstileToken}` → sets cookie |
| POST | `/auth/login` | – | `{email, password}` → sets cookie |
| POST | `/auth/logout` | ✅ | clears cookie |
| GET | `/auth/me` | ✅ | current user (no hash) |
| POST | `/auth/forgot-password` | – | `{email}` → always 200 |
| POST | `/auth/reset-password` | – | `{token, password}` |
| PATCH | `/users/me` | ✅ | `{name?, classLevel?, stream?, state?, city?}` |
| PATCH | `/users/me/password` | ✅ | `{currentPassword, newPassword}` → bumps tokenVersion |
| POST | `/users/me/logout-all` | ✅ | bumps tokenVersion |
| DELETE | `/users/me` | ✅ | `{password}` → deletes user + bookmarks + feedback |
| GET | `/users/me/export` | ✅ | downloads my data as JSON (privacy right) |
| GET | `/bookmarks` | ✅ | `?type=degree` optional → `[{itemType, itemSlug, createdAt}]` |
| POST | `/bookmarks` | ✅ | `{itemType, itemSlug}` — slug validated against generated list; idempotent |
| DELETE | `/bookmarks/:itemType/:itemSlug` | ✅ | |
| POST | `/feedback` | ✅ | `{category, message, rating?, pageUrl?}` |
| GET | `/feedback/mine` | ✅ | my past feedback + status |
| POST | `/contact` | – | `{name, email, subject, message, turnstileToken}` + honeypot field |

The Wishlist page fetches `/bookmarks` and joins with the static `index/*.json` on the client to show cards — no content in the database.

## 7. Authentication & security

- **Passwords:** min 8 chars, checked against a small common-password list; hashed with **bcryptjs, cost 12**.
- **Session:** signed JWT `{sub, tv}` (tv = tokenVersion) in a cookie: `HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=30 days`. Web and API are on the **same origin** (`/api/*`), so no third-party-cookie problems and CSRF risk is low; we also require a custom header `X-Requested-With: abkyakarun` on state-changing requests.
- **Logout everywhere / password change:** bump `tokenVersion`; old cookies stop working.
- **Reset tokens:** 32 random bytes, only the **SHA-256 hash** is stored, expires in 30 minutes, single use.
- **Rate limits:** login 5/min/IP + 20/hour/email; register 5/hour/IP; forgot-password 3/hour/email; contact 5/hour/IP. Store in Mongo (serverless functions don't share memory).
- **Headers:** helmet with a strict Content-Security-Policy (allow only our origin, Turnstile, Sentry, analytics).
- **Validation:** every request body through Zod; unknown fields stripped; Mongo queries never built from raw input.
- **Secrets:** only in environment variables (Vercel dashboard / local `.env`), never committed.
- **Account enumeration:** login says "Email or password is wrong"; forgot-password always the same message.
- **Dependencies:** Dependabot + `npm audit` in CI.

## 8. Search design

- MiniSearch index fields: `name` (boost 3), `shortName` (3), `aliases` (2.5), `summary` (1), `interests` (1.5), `careers` (1).
- `fuzzy: 0.2`, `prefix: true`, combine with `AND` for multi-word queries, fall back to `OR` if no results.
- Synonym file (`taxonomy/synonyms.yaml`): doctor → MBBS, NEET; CA → chartered accountant; IAS → UPSC; drawing → design, BFA, architecture; computer → CSE, BCA, IT; "fauj"/army → NDA, Agniveer.
- Facets: type, level, stream (applied after search, counts shown on chips).
- Index (~150 KB gzip) loads only when the search box is first focused, then cached by the service worker.
- Zero-result queries are sent (anonymously, no user ID) to analytics as content gaps.

## 9. Legal & privacy (India)

> Not legal advice. Have a lawyer or a law-school legal aid clinic review the Privacy Policy and Terms before launch.

- **Digital Personal Data Protection Act, 2023 (DPDP) and DPDP Rules, 2025** apply. Many users will be **under 18**. The Act requires **verifiable consent of a parent/guardian** to process a child's personal data and forbids tracking/behavioural monitoring of children and targeted ads at them. Plan for this from day one:
  - Collect the minimum: name, email, password. Class/stream/state optional. **No phone, no date of birth, no photo.**
  - At register ask "Are you 18 or older?". If not, require a guardian consent step (guardian email + confirmation link) before the account is active. Check the current DPDP Rules for the exact acceptable consent method and implementation dates.
  - No ad trackers, no third-party marketing pixels. Cookie-less analytics only.
  - Give users: see my data, download my data, delete my account (built into `/profile/security`).
  - Name a contact for privacy requests (grievance) on the Privacy page.
- **Terms of Service:** information only, not professional counselling; we may be wrong — always confirm on the official site before applying; acceptable use; account termination.
- **Disclaimer** on every detail page footer: "We check every fact against official sources, but rules change. Confirm on the official website before you apply."
- No logos of colleges/exam bodies used as decoration (trademark); text links to official sites are fine.

## 10. Free-tier map & what happens at scale

| Service | Free tier used for | Watch out for |
|---|---|---|
| Vercel Hobby | Hosting web + API function, preview deploys | Hobby is for non-commercial use (a free student service fits). Check current bandwidth/function limits on their pricing page. |
| MongoDB Atlas M0 | Users, bookmarks, feedback | 512 MB, shared CPU, ~500 connections — cache the Mongoose connection across function calls. |
| Brevo / Resend | Password-reset emails | Daily send caps; reset emails are low volume. |
| Cloudflare | DNS (if custom domain), Turnstile, Web Analytics | – |
| GitHub | Code, Actions CI (free minutes for public repos; limited for private) | Keep CI fast. |
| Sentry | Error tracking | Monthly event cap → sample 10% of traces. |

**Plan B (no lock-in):** the Express app also runs as a normal Node server (`npm start`), so the API can move to Render / Railway / Koyeb / a ₹400/month VPS without code changes, and the web build (static files) can move to Cloudflare Pages or Netlify.
