# 07 · Folder Structure and 4-Layer Architecture

This matches the code as it is today. Read sections 1 and 2 and you can explain the project to anyone.

## 1. The project in one minute

| Folder | In simple words |
|---|---|
| `apps/web` | The **website** students see (React + TypeScript) |
| `apps/api` | The **server** that handles accounts, wishlist, feedback (Node + Express + MongoDB) |
| `packages/content` | The **career data** (streams, degrees, diplomas, exams) |
| `packages/shared` | Rules and types used by **both** website and server |
| `api/` | A 2-line file Vercel needs to run the server |
| `docs/` | Planning and guides |

## 2. The 4 layers

Each layer only talks to the layer directly below it.

| Layer | Server (`apps/api/src`) | Its only job |
|---|---|---|
| 1. Routes | `routes/` | Which URL goes where, and which checks run first |
| 2. Controllers | `controllers/` | Read the request, send the response |
| 3. Services | `services/` | Business rules ("max 300 bookmarks", "reset link lasts 30 minutes") |
| 4. Repositories | `repositories/` (uses `models/`) | Read and write the database |

| Layer | Website (`apps/web/src`) | Its only job |
|---|---|---|
| 1. Pages | `pages/` | One screen per file |
| 2. Features and components | `features/`, `components/` | Reusable pieces of the screen |
| 3. Hooks and store | `features/*/hooks`, `hooks/`, `store/` | State and data fetching |
| 4. Services | `services/` | The only place that knows server addresses |

### Example: a student taps "Save" on MBBS

```
Website                                          Server
-------                                          ------
features/bookmarks/components/BookmarkButton     routes/bookmark.routes.ts        (1) POST /bookmarks, login required
  -> features/bookmarks/hooks/useToggleBookmark  controllers/bookmark.controller  (2) check the input
  -> services/bookmark.service.ts   ---------->  services/bookmark.service        (3) does MBBS exist? under the limit?
                                                 repositories/bookmark.repository (4) save in MongoDB
```

### Rules for the team

- A controller never queries the database. It calls a service.
- A service never touches `req` or `res`. It calls repositories.
- Only repositories import from `models/` to read or write data.
- A page never calls `fetch` for accounts or wishlist. It uses `services/`.

## 3. Server

```
apps/api/src/
├── server.ts                 starts the server on your computer
├── app.ts                    builds the Express app
├── vercel.ts                 entry used on Vercel
├── config/env.ts             settings from .env
├── database/connection.ts    connects to MongoDB
├── routes/                   LAYER 1   auth, user, bookmark, feedback, contact, health (+ index.ts)
├── controllers/              LAYER 2   one file per route file
├── services/                 LAYER 3   auth, user, bookmark, feedback, contact,
│                                       notification, mail, turnstile
├── repositories/             LAYER 4   user, bookmark, feedback, contact, rate-limit
├── models/                   database record shapes
├── middlewares/              login check, rate limit, security, errors
├── templates/                email wording
├── utils/                    password, token, login cookie, validation, mappers
└── scripts/mail-test.ts      npm run mail:test
apps/api/tests/               auth, account, rate-limit tests (+ helpers.ts)
```

## 4. Website

```
apps/web/src/
├── main.tsx                  the website starts here
├── app/
│   ├── router.tsx            ALL page URLs
│   ├── RootLayout.tsx        navbar + footer + 3D background around every page
│   └── providers.tsx
├── pages/                    LAYER 1
│   ├── home/                 Landing
│   ├── after-10th/           After10th
│   ├── after-12th/           After12th, StreamHub, StreamList, Graduation, CategoryPage
│   ├── details/              Detail (stream, degree, diploma, exam), LateralEntry, LateralDegree
│   ├── colleges/             DegreeColleges, CollegeDetail
│   ├── switch-streams/       SwitchStreams
│   ├── search/               SearchPage
│   ├── auth/                 Login, Register, ForgotPassword, ResetPassword
│   ├── profile/              ProfileLayout, PersonalInfo, Wishlist, Support, Security
│   ├── info/                 About, Contact, FAQ, Sources, Privacy, Terms, Disclaimer
│   └── errors/               NotFound
├── features/                 LAYER 2 + 3, grouped by feature
│   ├── auth/                 components/, hooks/
│   ├── bookmarks/            components/, hooks/, pending.ts
│   ├── search/               components/, hooks/, buildSearch.ts, synonyms.ts
│   ├── explore/              components/, hooks/, filters.ts
│   ├── details/              components/, routeSteps.ts
│   ├── content/              loads career data
│   ├── info/ · landing/ · profile/
├── components/               pieces used everywhere
│   ├── layout/               Navbar, TabBar, Footer, Page, Breadcrumbs, ScrollToTop
│   ├── ui/                   Field, PasswordField, SelectField, Toast, Turnstile, states
│   ├── cards/                Depth, DoorCard
│   └── brand/                Logo
├── services/                 LAYER 4   http, auth, user, bookmark, feedback, contact, content
├── store/                    ui.store (theme, Lite mode), world.store (3D)
├── hooks/                    useForm
├── three/                    the 3D map
│   ├── World.tsx · Backdrop.tsx
│   ├── objects/              Terrain, Rig, Beacon, Route, Gateways, Bridge, Pins
│   ├── shaders/ · config/ · hooks/ · lite/
├── config/brand.ts           product name and tagline (change the name here)
├── styles/globals.css        colours, fonts, design
├── types/ · utils/
```

## 5. Career data

```
packages/content/
├── data/
│   ├── README.md             how to add data
│   ├── streams/
│   ├── categories/
│   ├── degrees/<category>.yaml       one list per field, e.g. degrees/law.yaml
│   ├── diplomas/after-10th/<field>.yaml
│   ├── diplomas/after-12th/<field>.yaml
│   ├── exams/<field>/                e.g. exams/engineering/jee-main.yaml
│   ├── colleges/                     top colleges per field
│   └── switch-rules/
└── scripts/
    ├── build.ts              turns data into website files
    ├── new-item.ts           creates a new data file
    └── lib/                  loader, checks, cards, banned words
```

The content check fails if a degree is in the wrong category file, a diploma is in the wrong level or field file,
two courses share a slug, or a file points to something that does not exist.

## 6. Shared code

```
packages/shared/src/
├── constants/                streams, item types
├── schemas/api/              form rules used by website and server
├── schemas/content/          rules for data files
└── types/
```

## 7. Where do I change…?

| I want to change | File or folder |
|---|---|
| A page's look | `apps/web/src/pages/…` |
| Colours or fonts | `apps/web/src/styles/globals.css` |
| Product name | `apps/web/src/config/brand.ts` (also the email texts in `apps/api/src/templates/`, `index.html`, `vite.config.ts`) |
| Add a page | create it in `pages/`, add one line in `app/router.tsx` |
| Career information | `packages/content/data/…` |
| A server rule | `apps/api/src/services/…` |
| Email wording | `apps/api/src/templates/…` |
| Add an API | repository → service → controller → route |
