# 03 · Sitemap, Routes & User Flows

Built from the Miro board "Pursuits" (Website Flow + Data Flow), plus the pages needed for a professional, legally safe product.

## 1. Sitemap

```mermaid
flowchart TB
  HOME["/ — 3D Landing"]
  HOME --> E10["/after-10th"]
  HOME --> E12["/after-12th"]
  HOME --> SW["/switch-streams"]
  HOME --> SR["/search"]

  E10 --> S10["/after-10th/streams/:stream"]
  E10 --> D10["/after-10th/diplomas/:diploma"]
  E10 --> X10["/after-10th/exams/:exam"]

  E12 --> ST["/after-12th/:stream<br/>(pcm · pcb · pcmb · commerce-maths · commerce · arts)"]
  ST --> EXL["/after-12th/:stream/exams"]
  ST --> DIL["/after-12th/:stream/diplomas"]
  ST --> GRL["/after-12th/:stream/graduation"]
  GRL --> CAT["/after-12th/:stream/graduation/:category"]

  EXL --> EXD["/exams/:exam"]
  DIL --> DID["/diplomas/:diploma"]
  CAT --> DGD["/degrees/:degree"]
  DID --> LAT["/diplomas/:diploma/lateral-entry"]
  DGD --> COL["/degrees/:degree/colleges (v1.1)"]
  COL --> COLD["/colleges/:college (v1.1)"]

  HOME --> AUTH["/login · /register · /forgot-password · /reset-password/:token"]
  HOME --> PROF["/profile (protected)"]
  PROF --> P1["/profile — personal info"]
  PROF --> P2["/profile/wishlist?tab=streams|degrees|diplomas|exams"]
  PROF --> P3["/profile/security"]
  PROF --> P4["/profile/support"]

  HOME --> INFO["/about · /contact · /faq · /sources · /privacy · /terms · /disclaimer"]
```

### Why detail pages live at a flat URL (`/degrees/btech-cse`) and not under the stream

A degree like **B.Com** is open to Commerce, Arts and Science students. One canonical page per item means:
- one URL for Google, one place to fix a mistake, one bookmark ID;
- the breadcrumb still shows **how the student got there** (we pass the path the student came from in navigation state, and fall back to the item's primary stream when they arrive from search or Google).

## 2. Route table

| Route | Page | Auth | Notes |
|---|---|---|---|
| `/` | Landing (3D) | – | Lite-mode fallback |
| `/after-10th` | 10th hub: Streams · Diplomas · Exams tabs | – | Miro: "after 10th class" |
| `/after-10th/streams/:stream` | Stream detail | – | Bookmark: `stream` |
| `/after-12th` | "Which stream did you study?" picker | – | 6 options incl. Commerce with/without Maths |
| `/after-12th/:stream` | Three doors: National Exams · Diplomas · Graduation | – | Miro: "cards with description + explore buttons" |
| `/after-12th/:stream/exams` | Exam cards for that stream | – | Filter: national / state / defence / professional |
| `/after-12th/:stream/diplomas` | Diploma cards | – | |
| `/after-12th/:stream/graduation` | Degree categories | – | e.g. Engineering & Technology, Medical, Law |
| `/after-12th/:stream/graduation/:category` | Degree cards | – | |
| `/degrees/:slug` | Degree detail | – | Bookmark: `degree` |
| `/diplomas/:slug` | Diploma detail | – | Bookmark: `diploma` |
| `/diplomas/:slug/lateral-entry` | Lateral-entry degree cards | – | Miro: "lateral entry option degree cards" |
| `/exams/:slug` | Exam detail | – | Bookmark: `exam` |
| `/switch-streams` | Stream switch guide (from → to matrix) | – | New page, requested in brief |
| `/search?q=&type=&level=&stream=` | Search results | – | Also a ⌘K / `/` overlay on every page |
| `/login`, `/register` | Auth | guest only | `?next=` redirect back |
| `/forgot-password`, `/reset-password/:token` | Password reset | guest only | |
| `/profile` | Personal info | ✅ | |
| `/profile/wishlist` | Wishlist, tabs per type | ✅ | |
| `/profile/security` | Change password, log out all devices, delete account | ✅ | |
| `/profile/support` | Feedback form + my past feedback | ✅ | |
| `/about`, `/contact`, `/faq` | Info | – | |
| `/sources` | How we collect & verify data | – | Trust page — very important |
| `/privacy`, `/terms`, `/disclaimer` | Legal | – | |
| `*` | 404 with search box | – | |

## 3. Navigation system

**Navbar (desktop):** Logo · After 10th · After 12th · Switch Streams · Search (⌘K) · Wishlist (heart + count) · Login / Avatar menu.
**Mobile:** top bar (Logo · Search · Avatar) + **bottom tab bar** (Home · 10th · 12th · Search · Wishlist), because thumbs live at the bottom of the screen.

**Breadcrumbs + Back button** on every page except Landing:

```
←  Home / After 12th / PCM / Graduation / Engineering & Technology / B.Tech CSE
```

- Back button uses browser history when the previous page is ours, otherwise goes to the parent breadcrumb (so it never throws the student out of the site).
- Breadcrumbs are generated from the route config (`handle.crumb` per route), never hand-written per page.
- Breadcrumbs also output `BreadcrumbList` JSON-LD for Google.
- On mobile the breadcrumb collapses to `← … / Engineering / B.Tech CSE` and scrolls horizontally.

**Footer:** logo + tagline · Explore (10th, 12th, Exams, Switch) · Help (FAQ, Contact) · Legal (Privacy, Terms, Disclaimer, Sources) · "Made for Indian students. Free forever." · last data update date.

## 4. Key user flows

### 4.1 Explore after 12th (Miro "Flow of data 12th degree")

```mermaid
sequenceDiagram
  actor S as Student
  participant L as Landing
  participant P as Stream picker
  participant H as Stream hub
  participant C as Categories
  participant D as Degree detail
  S->>L: scrolls the 3D road, taps "After 12th"
  L->>P: camera rises to the map, 6 stream regions light up
  S->>P: taps "PCM"
  P->>H: 3 doors: Exams · Diplomas · Graduation
  S->>H: taps Graduation
  H->>C: categories (Engineering, Architecture, Pure Science, Defence…)
  S->>C: taps Engineering & Technology
  C->>D: degree cards → taps B.Tech CSE → card expands into detail page
  S->>D: taps ♡ bookmark
```

### 4.2 Bookmark when logged out (must log in)

```mermaid
flowchart LR
  A[Tap ♡ on a card] --> B{Logged in?}
  B -- yes --> C[Save instantly<br/>3D pin drops on the map, Wishlist count ticks up]
  B -- no --> D[Bottom sheet: Log in to save this<br/>Login · Register]
  D --> E[Login / Register]
  E --> F[Return to same page + scroll position]
  F --> G[Pending bookmark is saved automatically<br/>toast: Saved to Wishlist]
```

The pending bookmark (`{type, slug}`) is kept in memory + `sessionStorage` while the student logs in, so they never have to find the card again.

### 4.3 Forgot password

1. `/forgot-password` → enter email → always show the same message ("If this email is registered, we've sent a link") — never reveal whether an account exists.
2. Email has a one-time link valid for **30 minutes**.
3. `/reset-password/:token` → new password twice → all old sessions are logged out → redirect to login with a success toast.

### 4.4 Search

- Open with the search icon, `/` key or ⌘K / Ctrl+K.
- Results appear as you type (no Enter needed), grouped: Streams · Degrees · Diplomas · Exams.
- Understands short forms and common words: "doctor" → MBBS, NEET; "CA" → Chartered Accountancy, CA Foundation; "drawing" → B.Des, BFA, NID DAT, B.Arch.
- Filters on the full page: Type, Level (after 10th / after 12th), Stream.
- No results → suggestions + "Tell us what you were looking for" (logged as a content gap).

### 4.5 Switch streams

`/switch-streams` → pick "I studied" (e.g. Commerce without Maths) and "I want to go towards" (e.g. Design) → shows: ✅ what's open, ⚠️ what needs an extra step (e.g. take Maths as an additional subject via NIOS where the rules allow it), ❌ what's closed and why — each rule with its official source.

## 5. Page templates (what every detail page shows)

Exact fields come from the Miro board; schemas are in [05-content-and-data.md](05-content-and-data.md).

| Section | Stream | Degree | Diploma | Exam |
|---|---|---|---|---|
| Header: name, one-line summary, bookmark, share | ✅ | ✅ | ✅ | ✅ |
| "Best if your interest lies in…" | ✅ | ✅ | ✅ | ✅ (best if you want to pursue…) |
| Quick facts strip (duration, level, eligibility, fees range) | ✅ | ✅ | ✅ | ✅ (conducting body, mode, months) |
| Subjects (compulsory + optional) / core subjects | ✅ | ✅ | ✅ | ✅ (subjects + weightage) |
| Core topics in the curriculum | ✅ | – | – | – |
| Eligibility | – | ✅ | ✅ | ✅ |
| Entrance exams (linked chips) | ✅ (exams to prepare for in 11th–12th) | ✅ | ✅ | – |
| Exam pattern | – | – | – | ✅ |
| Route map (you → this → next steps → jobs) | ✅ | ✅ | ✅ | ✅ |
| Career options | ✅ | ✅ | ✅ | ✅ |
| Government exams you can apply to after this | – | ✅ | ✅ | – |
| Average fee structure (Govt vs Private) | – | ✅ | ✅ | ✅ (application fee) |
| Preparation strategy + free official study material | – | – | – | ✅ |
| Lateral entry options button | – | – | ✅ | – |
| Top 10 colleges button (v1.1) | – | ✅ | – | – |
| Related options | ✅ | ✅ | ✅ | ✅ |
| Sources + "Last checked on" | ✅ | ✅ | ✅ | ✅ |
