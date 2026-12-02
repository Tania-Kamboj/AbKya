// Turns a typed question into an answer, using only the website's own data. This is not AI.
import { rankCards } from "../../explore/relevance";
import { STREAMS, type Degree, type Diploma, type Exam, type Stream } from "@app/shared";
import { buildSearch } from "../../search/buildSearch";
import { itemPath } from "../../../utils/content";
import { advise } from "./advise";
import { guide, startChoice } from "./guide";
import type { Card, Knowledge, Reply } from "./types";
import * as W from "./words";

const clean = (q: string) => q.replace(/[^\p{L}\p{N}.& ]/gu, " ").split(/\s+/).filter((w) => w && !W.STOPWORDS.has(w)).join(" ");
const streamName = (slug: string) => STREAMS.find((s) => s.slug === slug)?.label ?? slug;
const list = (items: string[], max = 4) => items.slice(0, max).join(", ") || "Not listed";

export function createAssistant(k: Knowledge) {
  const search = buildSearch(k.cards);
  const find = (q: string, types?: Card["type"][]) => {
    const text = clean(q.toLowerCase());
    if (!text) return [];
    // A course typed by its exact name ("BCA", "MBBS") must come before longer names that contain it.
    const plain = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
    const wanted = plain(text);
    const exact = k.cards.filter((c) => plain(c.shortName) === wanted || plain(c.name) === wanted);
    const hits = [...exact, ...search(text).filter((c) => !exact.includes(c))];
    return types ? hits.filter((c) => types.includes(c.type)) : hits;
  };

  async function compare(left: string, right: string): Promise<Reply | null> {
    const a = find(left)[0];
    const b = find(right)[0];
    if (!a || !b || a.id === b.id) return null;
    const facts = async (card: Card) => {
      const item = await k.item(card.type, card.slug);
      const examNames = (slugs: string[]) => list(slugs.map((s) => k.cards.find((c) => c.type === "exam" && c.slug === s)?.shortName).filter(Boolean) as string[]);
      const jobs = list(item.careers.map((c) => c.title), 3);
      if (card.type === "degree") {
        const d = item as Degree;
        return { Type: "Degree", Duration: d.duration, Admission: d.entranceExams.length ? examNames(d.entranceExams) : list(d.otherEntrance, 2), "You study": list(d.coreSubjects), "Work after": jobs };
      }
      if (card.type === "diploma") {
        const d = item as Diploma;
        return { Type: "Diploma", Duration: d.duration, Admission: d.admissionRoute, "You study": list(d.coreSubjects), "Work after": jobs };
      }
      if (card.type === "exam") {
        const e = item as Exam;
        return { Type: "Exam", Duration: e.frequency, Admission: e.conductingBody, "You study": list(e.subjects), "Work after": jobs };
      }
      const s = item as Stream;
      return { Type: "Stream", Duration: "2 years (Class 11 and 12)", Admission: "After Class 10", "You study": list(s.subjects.compulsory, 5), "Work after": jobs };
    };
    const [x, y] = await Promise.all([facts(a), facts(b)]);
    return {
      text: [`${a.shortName} and ${b.shortName}, side by side. Open both pages before you decide.`],
      table: {
        heads: [a.shortName, b.shortName],
        rows: Object.keys(x).map((key) => [key, x[key as keyof typeof x] ?? "-", y[key as keyof typeof y] ?? "-"]),
      },
      cards: [a, b],
    };
  }

  async function switching(q: string): Promise<Reply> {
    const rules = await k.switchRules();
    // The part before "se" / "to" is where the student is now.
    const from = W.findStreams(q.split(/\b(?:se|to)\b/)[0] ?? q)[0] ?? W.findStreams(q)[0];
    const after = q.split(/\b(?:se|to)\b/).slice(1).join(" ") || q;
    const targets = W.SWITCH_TARGETS.find(([pattern]) => pattern.test(after))?.[1];
    const page = { label: "Open Switch Streams", to: "/switch-streams" };
    if (!from) return { text: ["Which stream did you study, and where do you want to go? For example: “commerce se design”."], links: [page] };
    const applicable = rules.filter((r) => (r.from as string[]).includes(from) && (!targets || targets.includes(r.to)));
    if (!applicable.length) {
      return { text: [`We have not written a switching rule for this from ${streamName(from)}. It may already be a normal route for you.`], links: [page, { label: `Options after ${streamName(from)}`, to: `/after-12th/${from}` }] };
    }
    const label = { open: "Open to you", "extra-step": "Needs an extra step", closed: "Not open" };
    return {
      text: [
        `From ${streamName(from)}:`,
        ...applicable.slice(0, targets ? 3 : 4).map((r) => `${r.toLabel}: ${label[r.verdict]}. ${r.explanation}`),
        "These rules are still being checked. Confirm on the official website.",
      ],
      links: [page],
    };
  }

  async function lateral(q: string): Promise<Reply | null> {
    const card = find(q.replace(W.LATERAL, " ").replace(/\blateral\b|\bentry\b/g, " "), ["diploma"])[0];
    if (!card) {
      return { text: ["Lateral entry means joining a degree without starting from the first year, after a diploma. Tell me your diploma, for example “after D.Pharm” or “polytechnic civil ke baad”."] };
    }
    const d = await k.item("diploma", card.slug);
    if (!d.lateralEntry.length) {
      return { text: [`We do not have a common lateral entry route listed for ${card.shortName}. You can still apply to degrees that accept Class 12 students.`], cards: [card] };
    }
    const degrees = d.lateralEntry.map((o) => k.cards.find((c) => c.type === "degree" && c.slug === o.degree)).filter(Boolean) as Card[];
    return {
      text: [`After ${card.shortName} you may be able to continue into: ${degrees.map((c) => c.shortName).join(", ")}.`, `You need: ${d.lateralEntry[0]!.requirements.join("; ")}.`],
      cards: degrees,
      links: [{ label: "Full lateral entry details", to: `/diplomas/${card.slug}/lateral-entry` }],
    };
  }

  async function colleges(q: string): Promise<Reply> {
    const degree = find(q.replace(W.COLLEGE, " ").replace(/\b(top|best|government|govt|private|sarkari)\b/g, " "), ["degree"])[0];
    const honest = "We do not pick a “best” college for you.";
    if (!degree) return { text: [honest, "Tell me the course, for example “B.Tech colleges” or “MBBS colleges”."] };
    const item = await k.item("degree", degree.slug);
    const found = item.collegeList ? (await k.colleges()).some((l) => l.slug === item.collegeList) : false;
    if (!found) return { text: [`We have not added a ranked college list for ${degree.shortName} yet. Check that a college is recognised before you apply.`], cards: [degree] };
    return {
      text: [honest, `For ${degree.shortName} we show government and private colleges from the national ranking. The ranks are still being verified.`],
      links: [{ label: `Top colleges for ${degree.shortName}`, to: `/degrees/${degree.slug}/colleges` }],
      cards: [degree],
    };
  }

  function unchecked(q: string): Reply {
    const card = find(q.replace(new RegExp(W.UNCHECKED.source, "gi"), " "))[0];
    return {
      text: ["I do not have checked information on fees, dates, cut-offs, salaries or placements, so I will not guess.", "Please look on the official website of the exam or college."],
      cards: card ? [card] : undefined,
    };
  }

  /** "12th pcb options", "arts ke baad diplomas" */
  function streamOptions(stream: string, kind: Card["type"] | undefined): Reply {
    const open = k.cards.filter((c) => c.levels.includes("after-12th") && !c.entryAfter && c.streams.includes(stream));
    const count = (type: Card["type"]) => open.filter((c) => c.type === type).length;
    const base = `/after-12th/${stream}`;
    return {
      text: [`After ${streamName(stream)} we list ${count("degree")} degrees, ${count("diploma")} diplomas and ${count("exam")} exams.`],
      cards: kind ? rankCards(open.filter((c) => c.type === kind), stream).slice(0, 6) : undefined,
      links: [{ label: "Degrees by field", to: `${base}/graduation` }, { label: "Diplomas", to: `${base}/diplomas` }, { label: "National exams", to: `${base}/exams` }],
      choices: [{ label: "Narrow by interest", step: { level: "12th", stream } }],
    };
  }

  return async function respond(message: string): Promise<Reply> {
    const q = message.trim().toLowerCase().slice(0, 300);
    if (W.DISTRESS.test(q)) {
      return {
        text: [
          "I am sorry you are feeling this way. A result or a career choice does not decide your worth.",
          "Please talk to someone today. Tele-MANAS is a free government mental health line, open 24 hours, in Indian languages: call 14416.",
          "If you are in immediate danger, call 112 or tell an adult near you right now.",
        ],
        external: [{ label: "Call Tele-MANAS 14416", href: "tel:14416" }, { label: "Call 112", href: "tel:112" }],
      };
    }
    if (!q || W.GREETING.test(q)) return { text: ["Hey! 👋 I am happy you are here.", "Tell me what you studied and what you like, for example “I did arts and I want to do fashion design”. Or I can ask you a few easy questions."], choices: [startChoice] };
    if (W.THANKS.test(q)) return { text: ["You are welcome! 😊 Take your time. You do not have to decide everything today."], choices: [startChoice] };

    const [left, right] = q.split(W.COMPARE);
    const difference = q.match(W.DIFFERENCE);
    const pair = right ? [left!, right] : difference ? [difference[1]!, difference[2]!] : null;
    if (pair) {
      const answer = await compare(pair[0]!, pair[1]!);
      if (answer) return answer;
    }
    if (W.UNCHECKED.test(q)) return unchecked(q);
    if (W.SWITCH.test(q) && (W.findStreams(q).length || /stream/.test(q))) return switching(q);
    if (W.COLLEGE.test(q)) return colleges(q);
    if (W.LATERAL.test(q) && (/lateral/.test(q) || find(q.replace(W.LATERAL, " "), ["diploma"])[0] && /diploma|pharm|polytechnic|gnm|dmlt/.test(q))) {
      const answer = await lateral(q);
      if (answer) return answer;
    }

    const stream = W.findStreams(q)[0];
    const level = W.findLevel(q);
    const kind = W.findKind(q);
    const rest = clean(q).split(" ").filter((w) => !/^(10|10th|12|12th|class|stream|science|commerce|arts|humanities|pcm|pcb|pcmb|maths|without|bina|diplomas?|degrees?|exams?|graduation|entrance)$/.test(w)).join(" ");
    if (!rest && stream && level !== "10th") return streamOptions(stream, kind);
    if (!rest && level) return guide({ level }, k);

    const hits = find(rest || q).filter((c) => !kind || c.type === kind);
    if (hits.length) {
      const answer = await advise(k, { topic: rest || clean(q), hits, stream, level });
      return { ...answer, links: [...(answer.links ?? []), { label: "See all results", to: `/search?q=${encodeURIComponent(rest || q)}` }] };
    }
    return {
      text: ["Sorry, I did not quite get that. I am a simple helper, not an AI, so short and clear words help me.", "Try something like “I want to be a teacher” or “options after PCB”. Or let me ask you a few questions."],
      choices: [startChoice],
      links: [{ label: "Tell us what you were looking for", to: "/contact" }, { label: "Browse everything", to: "/search" }],
    };
  };
}

export const pageLink = (card: Card) => itemPath(card.type, card.slug);
