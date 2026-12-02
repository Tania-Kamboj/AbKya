# 05 · Content, Data Model & Accuracy

This is the most important document. The 3D is what makes students stay; **the data is what makes them trust us.** One wrong eligibility rule can cost a student a year.

## 1. Where content lives

Career content is **not** typed into a database admin panel. It lives in the Git repo as YAML files, one file per item:

```
packages/content/data/
  streams/        pcm.yaml, pcb.yaml, pcmb.yaml, commerce-maths.yaml, commerce.yaml, arts.yaml
  categories/     engineering-technology.yaml, medical.yaml, law.yaml …
  degrees/        btech-cse.yaml, mbbs.yaml, bcom-hons.yaml …
  diplomas/       polytechnic-mechanical.yaml, d-pharm.yaml, gnm.yaml …
  exams/          jee-main.yaml, neet-ug.yaml, cuet-ug.yaml, clat.yaml …
  switch-rules/   commerce-to-science.yaml …
  colleges/       (v1.1) iit-bombay.yaml …
  taxonomy/       interests.yaml, subjects.yaml, careers.yaml, synonyms.yaml
```

Why files in Git:
- **Every change is reviewed** (pull request) and has history: who changed what, when, and why.
- Zod validation runs in CI: a missing source, a broken link to another item, or an expired "last verified" date **fails the build**.
- At build time the content is compiled into small static JSON files served from the CDN → fast, free, works offline, scales to lakhs of students without touching the server.

## 2. Data model (TypeScript, lives in `packages/shared/src/content.ts`)

```ts
type Slug = string;                       // "btech-cse"
type Level = "after-10th" | "after-12th";
type StreamSlug = "pcm" | "pcb" | "pcmb" | "commerce-maths" | "commerce" | "arts";

interface Source {
  label: string;                          // "JEE Main 2026 Information Bulletin, NTA"
  url: string;                            // official URL only for facts (see §4)
  type: "official" | "regulator" | "university" | "secondary";
}

interface Verified {
  sources: Source[];                      // ≥1 official source required
  lastVerified: string;                   // ISO date "2026-06-12"
  verifiedBy: string;                     // reviewer handle
}

interface FeeRange {
  type: "government" | "private";
  minInr: number; maxInr: number;
  per: "year" | "total" | "semester";
  year: number;                           // academic year the numbers are from
  note?: string;                          // "Tuition only; hostel extra"
}

interface Career { title: string; description: string; examsOrRoutes?: Slug[] }

interface BaseItem extends Verified {
  slug: Slug;
  name: string;                           // "B.Tech in Computer Science & Engineering"
  shortName: string;                      // "B.Tech CSE"
  aliases: string[];                      // ["BE CSE", "computer engineering", "software engineer"]
  summary: string;                        // ≤ 160 chars, shown on cards
  bestIf: string[];                       // "Best if your interest lies in…"
  interests: Slug[];                      // taxonomy/interests.yaml
  careers: Career[];
  related: { type: ItemType; slug: Slug }[];
  status: "draft" | "review" | "published";
}

interface Stream extends BaseItem {
  level: "after-10th";
  subjects: { compulsory: string[]; optional: string[] };
  coreTopics: { subject: string; topics: string[] }[];   // from NCERT/CBSE syllabus
  examsToPrepare: Slug[];                 // exams to aim for during 11th–12th
  whoShouldAvoid?: string[];              // honest "this may not suit you if…"
}

interface Degree extends BaseItem {
  category: Slug;                         // "engineering-technology"
  eligibleStreams: StreamSlug[];
  durationYears: number;                  // 4
  eligibility: string;                    // plain-language rule
  entranceExams: Slug[];
  coreSubjects: string[];
  fees: FeeRange[];
  governmentExamsAfter: Slug[];           // e.g. GATE, SSC CGL, UPSC CSE
  higherStudies: string[];                // "M.Tech (via GATE)", "MBA (via CAT)"
  lateralEntryFrom?: Slug[];              // diplomas that allow 2nd-year entry
}

interface Diploma extends BaseItem {
  level: Level;
  eligibleStreams?: StreamSlug[];         // for after-12th diplomas
  durationYears: number;
  eligibility: string;
  admissionRoute: string;                 // "State polytechnic entrance (e.g. JEECUP in UP)"
  entranceExams: Slug[];
  coreSubjects: string[];
  fees: FeeRange[];
  governmentExamsAfter: Slug[];
  lateralEntryDegrees: Slug[];
}

interface Exam extends BaseItem {
  fullName: string;
  conductingBody: string;                 // "National Testing Agency (NTA)"
  officialWebsite: string;
  scope: "national" | "state" | "institute" | "professional" | "defence";
  levels: Level[];
  eligibleStreams: StreamSlug[];
  frequency: string;                      // "Twice a year (January and April sessions)"
  usualMonths: string;                    // "Applications Nov; exam Jan & Apr" — never exact dates
  mode: "computer-based" | "pen-and-paper" | "hybrid";
  eligibility: string;
  pattern: {
    durationMinutes: number;
    sections: { subject: string; questions: number; marks: number }[];
    marking: string;                      // "+4 correct, −1 wrong"
    notes?: string;
  };
  usedFor: { type: "degree" | "institute"; ref: string }[];
  prepStrategy: string[];                 // honest, practical steps
  freeResources: Source[];                // NCERT, NTA Abhyas, SWAYAM, NPTEL, previous papers
}

interface SwitchRule extends Verified {
  from: StreamSlug; to: string;           // to: stream, category or degree slug
  verdict: "open" | "extra-step" | "closed";
  explanation: string;
  steps?: string[];
}

interface College extends Verified {      // v1.1
  slug: Slug; name: string; city: string; state: string;
  ownership: "government" | "private" | "deemed";
  nirfRank?: { category: string; rank: number; year: number };
  degrees: Slug[];
  eligibility: string;
  entranceExams: Slug[];
  fees: FeeRange[];
  placement?: { year: number; medianSalaryInr?: number; placedPercent?: number; source: Source };
  hostel: string;
  attendanceRule?: string;                // "75% minimum (as per institute rules)"
}
```

Every type has a matching **Zod schema**; the API reuses them to validate bookmark slugs.

## 3. Content inventory (v1 target)

This is the **research checklist**, not final content. Each item must pass §4 before it is published. Items marked † need extra care because rules change often.

### After 10th

| Type | Items |
|---|---|
| Streams | Science PCM · Science PCB · Science PCMB · Commerce (with Maths) · Commerce (without Maths) · Arts / Humanities |
| Diplomas | Polytechnic diplomas (Mechanical, Civil, Electrical, Electronics, Computer Science, Automobile, Chemical, Mining — 3 years) · ITI trades (Electrician, Fitter, COPA, Welder, Mechanic Motor Vehicle, Electronics Mechanic … 1–2 years) · Diploma in Fine Arts / Commercial Art (some states) |
| Exams / routes | State polytechnic entrance tests† (e.g. JEECUP–UP, Delhi CET, Bihar DCECE, Polycet in AP/Telangana) · ITI admission (mostly merit-based, state portals) · Agniveer entries for 10th pass† · Indian Navy / Army 10th-level entries† · NIOS (to change subjects later) |

### After 12th — degree categories (by stream)

| Category | Typical degrees | Streams |
|---|---|---|
| Engineering & Technology | B.Tech / B.E. (CSE, IT, ECE, EE, ME, Civil, Chemical, Aerospace, Biotech…), B.Tech via Navy 10+2 entry | PCM, PCMB |
| Architecture & Planning | B.Arch, B.Planning | PCM (B.Arch rules set by Council of Architecture†) |
| Pure & Applied Sciences | B.Sc (Physics, Chemistry, Maths, Statistics, CS…), BS-MS (IISERs), Int. M.Sc (NISER via NEST), B.Stat / B.Math (ISI) | PCM / PCB / PCMB |
| Computer Applications | BCA, B.Sc IT | Any (Maths often required†) |
| Medical (NEET) | MBBS, BDS, BAMS, BHMS, BUMS, BSMS, BNYS† | PCB, PCMB |
| Veterinary | B.V.Sc & A.H. | PCB, PCMB |
| Nursing & Allied Health | B.Sc Nursing, BPT, BOT, B.Sc MLT, Radiology, Optometry, B.Pharm (PCB or PCM) | PCB, PCMB (some PCM) |
| Life Sciences | B.Sc Biotechnology, Microbiology, Biochemistry, Zoology, Botany, Forensic Science, Nutrition | PCB, PCMB |
| Agriculture & Allied | B.Sc Agriculture, Horticulture, Forestry, Fisheries, B.Tech Agricultural Engg, Dairy Tech | PCB / PCM / PCMB |
| Commerce & Finance | B.Com, B.Com (Hons), BBA, BMS, BFIA, B.Sc Economics, Actuarial Science | Commerce (some need Maths), open to others |
| Professional Courses | CA, CS, CMA (via ICAI / ICSI / ICMAI) | Any stream |
| Law | 5-yr BA LLB, BBA LLB, B.Com LLB, B.Sc LLB | Any |
| Management (Integrated) | IPM (IIM Indore, Rohtak etc. via IPMAT†) | Any (Maths often required†) |
| Design & Fashion | B.Des, B.FTech (NIFT), B.Des (NID, IITs via UCEED) | Any |
| Arts & Humanities | B.A. (History, Political Science, Psychology, Sociology, English, Geography, Economics, Languages), Liberal Arts | Any |
| Media & Communication | BJMC, BMM, B.A. Journalism | Any |
| Fine & Performing Arts | BFA, B.P.A. (Music, Dance, Theatre) | Any |
| Education | ITEP (4-yr B.A./B.Sc./B.Com B.Ed via NCET†), B.El.Ed | Any |
| Hospitality & Tourism | B.Sc Hospitality & Hotel Administration (NCHM JEE), BHM, BTTM | Any |
| Defence | NDA (Army: any stream; Navy/Air Force: Physics + Maths†), Navy 10+2 B.Tech, Army TES† | Any / PCM |
| Aviation & Merchant Navy | B.Sc Nautical Science, B.Tech Marine Engg (IMU CET), Commercial Pilot (DGCA licence, not a degree) | PCM |
| Social Work & Others | BSW, B.Lib, Physical Education (B.P.Ed / B.P.E.S) | Any |

### After 12th — national exams (~40)

JEE Main · JEE Advanced · BITSAT · NEET-UG · CUET-UG · CLAT · AILET · NDA & NA · IPMAT (Indore) · JIPMAT · NCHM JEE · NIFT entrance · NID DAT · UCEED · NATA · JEE Main Paper 2 (B.Arch/B.Planning) · IISER Aptitude Test · NEST · ISI Admission Test · IMU CET · CA Foundation · CSEET · CMA Foundation · NCET (ITEP) · ICAR seats via CUET† · Navy 10+2 B.Tech (via JEE Main rank) · Army TES† · Agniveer (Army/Navy/Air Force)† · SSC CHSL · SSC GD Constable · SSC Stenographer · Railway (RRB NTPC undergraduate level)† · State Police Constable (overview) · **State engineering/medical CETs** (MHT CET, KCET, WBJEE, AP EAPCET, TS EAPCET, KEAM, GUJCET, OJEE…) as one "State entrance exams" hub card with a table of states.

### After 12th — diplomas (~25)

D.Pharm · D.El.Ed · GNM (nursing) · ANM · DMLT · Diploma in Radiology / X-ray Technology · Diploma in Optometry · Diploma in Physiotherapy† · Diploma in Hotel Management · Diploma in Food Production · Diploma in Animation & VFX · Diploma in Graphic Design · Diploma in Fashion Design · Diploma in Interior Design · Diploma in Journalism · Diploma in Digital Marketing (free govt courses on Skill India first) · Diploma in Agriculture · Polytechnic lateral entry (12th PCM → diploma 2nd year†) · Diploma in Computer Applications (DCA) · Diploma in Tally / Accounting (with honest note on value) · Diploma in Aircraft Maintenance Engineering (DGCA-approved only) · Diploma in Banking & Finance · Diploma in Foreign Languages · Diploma in Event Management.

### Switch Streams rules (examples to research)

| From → To | Likely verdict | Research note |
|---|---|---|
| Any → Law (5-yr LLB via CLAT) | ✅ open | Check CLAT minimum marks |
| Any → Design (NIFT/NID/UCEED) | ✅ open | |
| Any → CA / CS / CMA | ✅ open | |
| Any → B.A. / BJMC / BBA | ✅ open | |
| Commerce without Maths → B.Com (Hons) / Economics (Hons) | ⚠️ depends | Many universities require Maths for Eco (Hons) |
| Commerce/Arts → Engineering | ⚠️ extra step | Needs Physics + Maths (+ Chem/Bio/CS/IT etc. per AICTE rules†); possible via NIOS additional subjects |
| Commerce/Arts → MBBS | ⚠️ extra step | Needs PCB + English; NMC rules on additional subjects via a recognised board† |
| PCM → MBBS | ⚠️ extra step | Add Biology as additional subject (NIOS) if NMC allows† |
| PCB → B.Tech | ⚠️ depends | AICTE allows some combinations; JEE Main needs Maths†; some colleges offer bridge courses |
| PCB → NDA Navy/Air Force | ❌ closed | Needs Physics + Maths |

## 4. Accuracy process (Definition of Done for every item)

```mermaid
flowchart LR
  R[Research<br/>official sources] --> W[Write in YAML<br/>status: draft]
  W --> V[Automated checks<br/>schema · links · dates]
  V --> PR[Pull request]
  PR --> F[Fact-check by 2nd person<br/>teacher / counsellor / senior]
  F --> P[status: published]
  P --> M[Re-verify every 6 months<br/>or when exam bulletin releases]
  M --> R
  U[Student mentions a mistake<br/>in Feedback or Contact] --> T[Triage within 48 h] --> R
```

**Rules:**

1. **Official sources only for facts.** Eligibility, exam pattern, fees, duration, conducting body → must come from the regulator, conducting body, university or college's own website / information bulletin. Coaching sites, Shiksha, Collegedunia, Wikipedia and YouTube can help you *find* things, never *prove* them.
2. **Two-person rule.** The writer can't publish their own item. A second person checks every fact against the source link.
3. **Exact dates are never hard-coded.** Write "Usually applications in Nov–Dec; exam in January and April" and link the official site. Dates change every year.
4. **Money and placement numbers always carry a year and a source.** "₹X–₹Y per year (2025–26, institute fee notice)". No vague "average salary ₹12 LPA" claims without a source like NIRF data.
5. **Expiry.** CI fails if any published item's `lastVerified` is older than **12 months** and warns at 6 months. Exams are re-checked every year when the new bulletin comes out.
6. **Admit uncertainty.** If rules differ by state or college, say so plainly and link where to check. Better "Rules vary by state — check your state's admission portal" than a wrong number.
7. **Mistakes flagged by students** arrive through Feedback (category "content") or the Contact form. Fix within 7 days and reply to the student.
8. **Show it.** Every page shows its sources and "Last checked on …". The `/sources` page explains this process to students and parents.

### Official sources directory (start here)

| Area | Source |
|---|---|
| National exams (JEE Main, NEET-UG, CUET-UG, NCET, NCHM JEE, CUET-PG…) | National Testing Agency — nta.ac.in |
| JEE Advanced / IIT admission | jeeadv.ac.in · josaa.nic.in |
| Medical counselling & regulation | mcc.nic.in · nmc.org.in |
| Higher-education rules & recognised universities | ugc.gov.in · AICTE official site |
| Rankings + placement data | nirfindia.org (each institute's NIRF data PDF has placement & median salary) |
| CA / CS / CMA | icai.org · icsi.edu · icmai.in |
| CLAT | consortiumofnlus.ac.in |
| NDA & other UPSC exams | upsc.gov.in |
| Fashion / design | nift.ac.in · NID admissions site · UCEED (IIT Bombay) |
| Architecture | Council of Architecture — coa.gov.in · NATA site |
| Pharmacy, nursing | Pharmacy Council of India · Indian Nursing Council |
| Class 11–12 syllabus | ncert.nic.in · cbse.gov.in (curriculum) · state boards |
| Changing subjects | nios.ac.in |
| ITI / vocational | DGT (Directorate General of Training) · Skill India Digital |
| Free study material | NCERT books · NTA Abhyas app · SWAYAM · NPTEL · DIKSHA · official previous-year papers |
| Careers overview | National Career Service — ncs.gov.in |

## 5. Sample entry (format reference — re-verify every number against the current official bulletin before publishing)

```yaml
# packages/content/data/exams/neet-ug.yaml
slug: neet-ug
name: NEET-UG
fullName: National Eligibility cum Entrance Test (Undergraduate)
shortName: NEET
aliases: [neet, doctor exam, mbbs entrance, medical entrance, "doctor banna hai"]
summary: The single national exam for MBBS, BDS, AYUSH (BAMS, BHMS, BUMS, BSMS) and veterinary seats across India.
status: draft
conductingBody: National Testing Agency (NTA)
officialWebsite: https://neet.nta.nic.in
scope: national
levels: [after-12th]
eligibleStreams: [pcb, pcmb]
frequency: Once a year
usualMonths: Registration usually Feb–Mar; exam usually in early May; results in June. Check the official site for this year's dates.
mode: pen-and-paper
eligibility: >
  Passed or appearing in Class 12 with Physics, Chemistry, Biology/Biotechnology and English.
  Minimum aggregate in PCB as set in the bulletin (general category has been 50%, with lower
  cut-offs for reserved categories). Must be at least 17 years old by 31 December of the admission year.
pattern:
  durationMinutes: 180
  sections:
    - { subject: Physics, questions: 45, marks: 180 }
    - { subject: Chemistry, questions: 45, marks: 180 }
    - { subject: Biology (Botany + Zoology), questions: 90, marks: 360 }
  marking: "+4 for a correct answer, −1 for a wrong answer, 0 if left blank"
bestIf:
  - You want to become a doctor, dentist or AYUSH practitioner
  - You enjoy Biology and can handle long hours of memorising and practice
usedFor:
  - { type: degree, ref: mbbs }
  - { type: degree, ref: bds }
  - { type: degree, ref: bams }
  - { type: degree, ref: bvsc-ah }
prepStrategy:
  - Finish NCERT Biology (Class 11 and 12) line by line first; most Biology questions come from it.
  - Solve the last 10 years of official papers under a 3-hour timer.
  - Practise free mock tests on the NTA Abhyas app.
freeResources:
  - { label: NCERT textbooks, url: https://ncert.nic.in/textbook.php, type: official }
sources:
  - { label: NEET-UG Information Bulletin (current year), url: https://neet.nta.nic.in, type: official }
lastVerified: null        # must be filled by the reviewer after checking the current bulletin
verifiedBy: null
```

## 6. Writing style guide

**Reader:** a 15–18 year old, maybe reading in their second language, on a phone.

1. **Reading level:** Class 8 English. Average sentence ≤ 15 words. One idea per sentence.
2. **Answer first.** "B.Tech takes 4 years." — not "When it comes to engineering education…".
3. **Use "you".** Talk to the student.
4. **Numbers > adjectives.** "4 years, ~₹1–2.5 lakh/year at govt colleges (2025–26)" beats "affordable".
5. **Honest trade-offs.** Every degree gets a "This may not suit you if…" line.
6. **Hinglish is allowed in UI microcopy** (buttons, empty states, headings like "Aage kya?"), **not** in facts. Facts stay in simple English (Hindi version in v2).
7. **Define jargon once.** "Lateral entry (joining a degree directly in the 2nd year)".

**Banned words and phrases** (CI lint fails if found in content files):
> unlock, unleash, embark, journey (in content), delve, dive into, navigate the landscape, realm, tapestry, seamless, empower, elevate, leverage, cutting-edge, game-changer, revolutionize, holistic, synergy, robust, myriad, plethora, in today's fast-paced world, it's important to note, look no further, whether you're … or …, a world of possibilities, dream career awaits, passionate about (as filler), boundless, vibrant, foster, pivotal.

**Card summary template:** `[What it is] + [what you do in it / where it leads]`, ≤ 160 characters.
> "A 4-year engineering degree on software, hardware and how computers work. Leads to jobs in software, data and electronics."
