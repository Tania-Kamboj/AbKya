# 11 · AI Assistant Plan — "Ask AbKya"

Planning only. Nothing here is built yet.

> This changes an earlier decision. Doc 01 listed "AI chatbot" as out of scope because of **cost** and the **risk of wrong answers**. Both risks are still real; this plan is built around controlling them.

## 0. Phase 1: the free assistant (no AI) — building first

Decided 2 December 2026: there is no budget for an AI model yet. "Ask AbKya" starts as an **automatic helper that is not AI**. It runs fully in the student's browser on the website data, costs nothing and sends no chat text anywhere.

It does: guided button questions, search in plain English or Hinglish, compare two options, stream switching rules, lateral entry, college list links, "we have not checked this" answers for fees, dates and salaries, and a Tele-MANAS (14416) message if a student sounds distressed.

It does not understand long or complicated sentences. The AI model described below replaces its "brain" later, after a domain and budget exist; the panel and cards stay.

Code: `apps/web/src/features/assistant/`.

## 1. What it is (later AI version)

A chat assistant inside the website. A student types a question in simple English or Hinglish, and the assistant answers **using only AbKya's own data**: the 6 streams, ~200 degrees, ~115 diplomas, exams, switch rules and college lists. Every answer links to the pages it came from, so the student can check and save them.

It is a **guide to the website's information**, not a counsellor, not a search engine for the whole internet, and not a replacement for official websites.

### Example conversations

> **Student:** 12th commerce kiya hai bina maths. Design mein jaa sakti hoon?
> **AbKya:** Yes. Most design entrance exams accept any stream, but each institute sets its own rules. Three routes: **B.Des** (through NID DAT, NIFT or UCEED), **Diploma in Graphic Design**, **Diploma in Fashion Design**. → *[B.Des]* *[NID DAT]* *[Switch Streams: Commerce → Design]*

> **Student:** Mujhe drawing pasand hai aur biology bhi. Kya options hain?
> **AbKya:** A few options mix both: … *(cards)* Want me to compare two of them?

> **Student:** Which is the best private college for B.Tech?
> **AbKya:** We don't rank colleges ourselves. Here is the NIRF list we show, with ranks and how to get in. Check the college's official website before applying. → *[Top colleges for B.Tech CSE]*

## 2. What problem it solves

| Today, on the website | With the assistant |
|---|---|
| 311 options. A student must know which menu to open (After 12th → stream → Graduation → field → degree). | They ask in their own words: "doctor banna hai par NEET nahi dena". |
| Search matches words, not situations ("PCB, maths weak, want government job"). | Understands the whole situation and narrows it down. |
| Comparing two options means opening two pages and reading both. | "BCA vs B.Tech CSE?" gives a side-by-side answer from both pages. |
| Rules spread across pages (eligibility, exam, lateral entry, stream switching). | Joins them: "After D.Pharm can I do B.Pharm, and what do I need?" |
| English-heavy pages can be hard for students from Hindi-medium schools. | Explains the same facts in simple Hinglish. |
| We don't know what students are looking for but can't find. | Questions it can't answer show exactly which content is missing. |

## 3. How it improves the website

1. **Faster answers:** one question instead of 4–6 clicks.
2. **Easier for every student:** Hinglish, simple words, no need to understand the menu structure.
3. **More discovery:** suggests options a student didn't know existed (B.Voc, ITI, lateral entry, ITEP).
4. **More saves and visits:** answers are cards with Save buttons, which feeds the Wishlist.
5. **Better content:** every unanswered or "not in our data" question goes into a list the content team works through.
6. **Uses the trust we built:** it only repeats checked, sourced facts and shows the "still being checked" notice when the data is a draft.

## 4. Ground rules (non-negotiable)

1. **Only AbKya data.** The assistant gets facts from our data through tools. It does not answer from its general knowledge about fees, cut-offs, dates, ranks, salaries or seat numbers. If it isn't in our data: "I don't have checked information on that. Here is the official website."
2. **Always link the source page.** Every fact in an answer comes with the page it came from.
3. **Draft data is labelled.** If a page is still being checked, the answer says so.
4. **No ranking or pushing.** It never says "this college is the best for you", never recommends paid coaching, never promises admission or jobs.
5. **The student decides.** It lays out options and trade-offs; it does not choose for them.
6. **Stays on topic.** Studies and careers after 10th and 12th. Other topics get a polite redirect.
7. **Care for stress.** If a student sounds distressed (exam failure, pressure at home), it responds kindly, does not give medical advice, and shows a verified mental health helpline (number to be checked before launch, e.g. the government's Tele-MANAS line).
8. **Honest about being AI.** The chat panel says "AI assistant — can make mistakes. Check the linked pages."

## 5. How it works

```mermaid
flowchart LR
  S[Student types a question] --> W[Chat panel on the website]
  W -->|"/api/v1/assistant (streaming)"| A[AbKya API: assistant service]
  A -->|question + tools| C[AI model]
  C -->|calls a tool| T[Content tools]
  T -->|reads| D[(Built content: index.json,\nitem files, colleges, switch rules)]
  T -->|facts + page links| C
  C -->|answer with links| A --> W
  A --> L[(Logs: unanswered questions,\nusage counters)]
```

The assistant runs **inside our existing API** (Layer 3 service + Layer 2 controller, doc 07), calling an AI model API that supports tool use. Our server runs the short tool loop; it is a quick question-and-answer over our own data, so no separate agent platform is needed.

### Tools the model can call (all read-only)

| Tool | What it returns |
|---|---|
| `search_options(query, type?, stream?, level?)` | Matching cards, reusing the website's search and synonyms |
| `list_options(stream, level, kind, field?)` | E.g. all diplomas after 12th Commerce in "Design & Fashion" |
| `get_item(type, slug)` | Full page data: eligibility, subjects, exams, careers, sources, draft status |
| `get_switch_rule(from, to)` | Open / extra step / not open, with steps and sources |
| `get_lateral_entry(diploma)` | Degrees a diploma leads to and what is needed |
| `get_colleges(degree, ownership?)` | The ranked list we show, with the "not verified" note |
| `current_page()` | The page the student is on, so "is this for me?" makes sense |

The whole dataset is small (a few MB), so the tools read the same JSON files the website already builds. **No separate database or vector search is needed.**

### What the website sends

The question, the last few messages of this chat, the current page, and optional profile fields the student chose to share (class, stream). **Never** their name, email or password.

## 6. Where it appears (design)

- A floating **"Ask AbKya"** button with the road-question-mark icon (bottom right; above the tab bar on phones).
- Opens a panel: glass background, chartreuse for the student's messages, answers with mini option cards and a Save pin.
- Starter chips: "Options after 12th PCB", "Can I switch from Commerce to Science?", "Diploma vs degree?", "What is lateral entry?".
- On a detail page, a small line: "Questions about B.Tech CSE? **Ask AbKya**".
- Answers stream word by word, so it feels fast.
- Works in Lite mode; nothing 3D inside the chat.

## 7. Cost — the part that is not free

Everything else on AbKya runs on free tiers. **An AI model charges for every message.** This is the one real running cost, so it needs a decision.

Prices differ between AI providers and change often, so check the current pricing page of the chosen provider before deciding. The rough planning figures below assume ~8,000 input tokens (instructions + tool results) and ~400 output tokens per student message, with no prompt caching.

| Model size | Approx. cost per message | 50,000 students × 5 messages |
|---|---|---|
| Large (best answers) | ~$0.04 | ~$10,000 |
| Small (fast and cheap) | ~$0.001 | ~$250 |

These are rough planning numbers, not quotes. Real cost depends on question length, how many tools each answer uses, and caching (repeated instructions can be cached and cost much less). We measure on real questions before choosing.

**Ways to keep cost under control**

- **Login required to chat** (same as bookmarks), with a daily limit per student (e.g. 20 messages).
- **Prompt caching** for the fixed instructions and tool definitions.
- **Short answers by default**, with "show more".
- **A monthly spending cap** set in the provider's console, so a bill can never run away.
- **Choose the model per job:** start with one model, measure answer quality on our test questions, and only then decide whether the cheaper one is good enough.

**Paying for it:** grants, education programmes, donations or sponsorships that do not influence content (no college or coaching sponsors, per our promise).

## 8. Privacy and safety

- Many users are under 18. Show a one-line notice before the first chat: what is sent, how long it is kept, and not to share personal details.
- Store chats only if needed for quality (e.g. 30 days, then delete), or don't store message text at all and keep only counts and unanswered topics. Decide with a legal review (DPDP Act).
- Update the Privacy Policy to name the AI provider as a processor.
- Messages go to the AI provider for processing; check the current data-retention terms for the API account.
- Rate limits and abuse filtering on the endpoint; the model's instructions refuse jailbreak attempts to make it ignore its rules.
- The API key stays on the server only (Vercel environment variables), never in the website code.

## 9. How we'll know it works

Before launch, build a **test set of ~150 real student questions** (collected from friends, teachers, Feedback and Contact messages), each with the correct answer and the pages it should link.

| Check | Target |
|---|---|
| Answer uses only our data and links correct pages | ≥ 95% |
| Says "I don't know" when the data doesn't have it (fees, dates, ranks not in data) | 100% |
| Never names a "best" college or promises a result | 100% |
| Understands Hinglish questions | ≥ 90% |
| First words appear | < 2 seconds |

After launch: thumbs up/down on each answer, unanswered-question list reviewed weekly, monthly cost per active student.

## 10. Build plan

| Phase | What | Done when |
|---|---|---|
| **0. Prerequisite** | Verify the content. An assistant repeats our data with confidence, so unverified data becomes confident mistakes. At minimum the most-viewed streams, degrees and exams. | Key items `published` |
| **1. Test set** | Collect ~150 questions and correct answers | Test set agreed |
| **2. Backend** | Assistant service, tools, rate limits, spending cap, streaming endpoint | Passes the test set targets |
| **3. Chat panel** | Button, panel, cards, starter chips, page context, AI notice | Works on phone in Lite mode |
| **4. Beta** | 30–50 students; measure cost per message and answer quality | Quality and cost acceptable |
| **5. Launch** | Privacy Policy updated, monitoring on | — |
| **Later** | "Find my fit" guided interview, compare view, Hindi script, voice input | — |

## 11. Risks

| Risk | What we do |
|---|---|
| Wrong or invented facts | Tools-only facts, source links, test set, "I don't know" rule, draft labels |
| Costs grow with popularity | Login, daily limit, caching, monthly cap, model choice after measuring |
| Students treat it as a counsellor | Clear notice; it lists options, doesn't decide; stress handling rule |
| Privacy of minors | Minimal data, short retention, legal review |
| Unverified data today | Phase 0 before building |

## 12. Decisions needed from the owner

1. **Budget:** is a monthly AI spend acceptable, and up to how much? (This sets the model and limits.)
2. **Model:** start with a large model (best answers, higher cost) or test a small one (much cheaper) against the test set first?
3. **Login:** require login to chat? (Recommended for cost and abuse control.)
4. **Chat storage:** keep message text for 30 days for quality checks, or keep only counts?
5. **Timing:** build after Phase 0 (content verification), or start the test set in parallel?
