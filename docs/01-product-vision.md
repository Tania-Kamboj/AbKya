# 01 · Product Vision & Scope

> Name: **AbKya** (final). See [02-naming-and-brand.md](02-naming-and-brand.md).

## 1. One-line pitch

**AbKya shows Indian students what they can do after Class 10 and Class 12: what they will study, which exams they need, and what jobs it leads to. Free, no ads for colleges or coaching.**

## 2. The problem

Every year lakhs of students finish Class 10 or 12 and are asked the same question: *"Ab aage kya?"*

- Information online is scattered across coaching sites, college ads, YouTube and forums. Much of it is outdated or selling something.
- Students pick a stream because friends did, or because a relative said "science is safe".
- Students in small towns and villages often have no career counsellor at all.
- Changing stream later (Science → Commerce, Commerce → Law, Arts → Design) is possible, but almost nobody explains how.

## 3. What we promise the student

| Promise | What it means in the product |
|---|---|
| **Clear paths** | Every option sits in one of a few buckets: Streams, Degrees, Diplomas, Exams (later: Colleges). No endless lists. |
| **Real details** | Every card answers the same questions: Is this for me? What will I study? Am I eligible? Which exam? How long? Roughly what does it cost? What jobs after? |
| **Honest guidance** | No paid listings, no "partner colleges", no coaching ads. Every fact has an official source and a "last checked" date. |

## 4. Who it is for

| Persona | Situation | What they need from us |
|---|---|---|
| **Riya, 15, Class 10 pass, Tier-2 city** | Has to pick a stream in 2 weeks. Likes drawing and biology. | Compare PCB vs Arts honestly; see careers on both sides. |
| **Aman, 17, Class 12 PCM, village in Bihar** | Low-end Android, patchy 4G, Hindi-first. Cousins say "JEE karo". | Know options beyond B.Tech; which exams are free/cheap; works on slow phones. |
| **Sana, 18, Class 12 Commerce without Maths** | Wants to do something in design or law; unsure if allowed. | A clear "can I switch?" answer with eligibility rules. |
| **Parent / teacher** | Helping a child decide. | Trustworthy, ad-free facts they can show the student. |

Design decisions follow from Aman: **every page must work on a ₹8,000 Android phone on 3G**, with 3D as a bonus, not a requirement.

## 5. The core journey (from the Miro flowchart)

```mermaid
flowchart LR
  L[3D Landing] --> A10[After 10th]
  L --> A12[After 12th]
  A10 --> S10[Stream cards<br/>PCM · PCB · PCMB · Commerce · Arts]
  S10 --> SD[Stream detail]
  A10 --> D10[Diplomas after 10th<br/>Polytechnic · ITI]
  A12 --> S12[Pick the stream you studied]
  S12 --> EX[National exams]
  S12 --> DI[Diplomas]
  S12 --> GR[Graduation]
  EX --> EXD[Exam detail]
  DI --> DID[Diploma detail] --> LAT[Lateral entry degrees]
  GR --> CAT[Degree categories<br/>e.g. Engineering & Technology]
  CAT --> DEG[Degree cards] --> DEGD[Degree detail]
  DEGD --> COL[Top 10 colleges<br/>Govt · Private] --> COLD[College detail]
```

Commerce students first choose **"Commerce with Maths"** or **"Commerce without Maths"** (from the Miro board), because some degrees (e.g. B.A. (Hons) Economics at many universities) need Maths.

## 6. Scope

### MVP (v1.0, the launch)

- 3D landing page with Lite-mode fallback
- After 10th: 5 streams + Polytechnic + ITI, each with a full detail page
- After 12th: stream picker → Exams / Diplomas / Graduation → categories → degree detail
- ~40 national exams, ~25 diplomas, ~80 degrees (inventory in [05-content-and-data.md](05-content-and-data.md))
- **Stream Switch** page: what you can still do if you want to move to another stream
- Global search with filters (type, level, stream)
- Register / login / logout / forgot + reset password
- Bookmark any stream, degree, diploma or exam (login required) → Wishlist with separate tabs
- Profile: personal info, wishlist, feedback & support, account security, delete account
- About, Contact, Privacy Policy, Terms of Service, Disclaimer, Sources & Method, FAQ, 404
- Breadcrumbs + back button on every inner page
- Installable PWA, works offline for pages already visited

### v1.1 – v2 (after launch)

- **Top 10 colleges** per degree (Govt + Private) with fees, placement %, hostel, attendance rules — sourced from NIRF data and official college sites. Schema is ready in v1; data is the heavy part.
- **Compare** any two options side by side
- **Hindi** (and later other Indian languages)
- **Google sign-in** (fewer passwords for students)
- **"Find my fit"** — a short, rule-based interest quiz (no fake AI) that points to 3–5 options
- Diploma → degree lateral-entry explorer

### Out of scope (on purpose)

- College admissions, paid counselling, coaching listings, ads
- Phone-OTP login (SMS costs money)
- AI chatbot (cost + risk of wrong answers on facts that matter)

## 7. Success measures

| Measure | Target (first 6 months) |
|---|---|
| Students reached | 50,000 unique visitors |
| Registered students | 10,000 |
| Students who bookmark ≥ 3 options | 40% of registered |
| Median pages per visit | ≥ 5 |
| Lighthouse performance (mobile, Lite mode) | ≥ 90 |
| Data errors found (by reviewers or via feedback) fixed | within 7 days |
| Running cost | ₹0 / month (optional domain ~₹600/yr) |

## 8. Non-negotiables

1. **Accuracy first.** No fact goes live without an official source and a last-verified date.
2. **Free forever for students.** No paywalls, no data selling.
3. **Fast on cheap phones.** 3D is progressive enhancement.
4. **Plain language.** Written for a 15-year-old, not for a brochure.
5. **Privacy.** Collect the minimum. Many users are under 18 (see legal notes in [06-architecture.md](06-architecture.md#9-legal--privacy-india)).
