// Answers like a helpful senior: first the question, in sentences; then the options.
import { STREAMS, type Degree, type Diploma, type Exam, type Stream, type StreamSlug } from "@app/shared";
import { startChoice } from "./guide";
import type { Card, Choice, Knowledge, Reply } from "./types";

const streamOf = (slug: string) => STREAMS.find((s) => s.slug === slug)!;
const joined = (items: string[]) => (items.length > 1 ? `${items.slice(0, -1).join(", ")} and ${items.at(-1)}` : (items[0] ?? ""));
const lower = (s: string) => (/^[A-Z][a-z]/.test(s) ? s[0]!.toLowerCase() + s.slice(1) : s);
const examNames = (k: Knowledge, slugs: string[]) => slugs.map((slug) => k.cards.find((c) => c.type === "exam" && c.slug === slug)?.shortName).filter(Boolean) as string[];
const openTo = (card: Card, stream: StreamSlug) => card.streams.includes(stream);

/** Keeps only the words of the question that really name something in the results ("i love cooking" -> "cooking"). */
export function topicOf(question: string, hits: Card[]) {
  const known = new Set(hits.slice(0, 5).flatMap((c) => [c.name, c.shortName, ...c.aliases, ...c.interests]).join(" ").toLowerCase().split(/[^a-z]+/));
  const words = question.toLowerCase().split(/[^a-z]+/).filter((w) => w.length > 2 && (known.has(w) || known.has(`${w}s`)));
  return [...new Set(words)].join(" ");
}

interface Question {
  /** The words that name what the student is interested in, e.g. "fashion design". */
  topic: string;
  hits: Card[];
  stream?: StreamSlug;
  level?: "10th" | "12th";
}

export async function advise(k: Knowledge, { topic: asked, hits, stream, level }: Question): Promise<Reply> {
  const first = hits[0]!;
  if (first.type === "exam") return aboutExam(k, first, hits);
  if (first.type === "stream") return aboutStream(k, first);

  const degreeCard = hits.slice(0, 5).find((c) => c.type === "degree");
  const diplomaCard = hits.slice(0, 4).find((c) => c.type === "diploma");
  const main = degreeCard ?? diplomaCard!;
  const degree = degreeCard ? await k.item("degree", degreeCard.slug) : null;
  const diploma = diplomaCard ? await k.item("diploma", diplomaCard.slug) : null;
  const item = (degree ?? diploma)! as Degree | Diploma;
  const topic = topicOf(asked, hits) || main.shortName;

  const eligible = stream ? [degreeCard, diplomaCard].filter((c): c is Card => !!c && openTo(c, stream)) : [];
  if (stream && !eligible.length) return notDirectly(k, stream, main, hits);

  const text: string[] = [];
  if (stream) text.push(`Yes, you can! 😊 Your interest in “${topic}” is open to you after ${streamOf(stream).short}.`);
  else if (level === "10th") text.push(`Great that you are thinking about “${topic}” this early! 😊`);
  else text.push(`Nice choice! 😊 Here is how you can go ahead with “${topic}”.`);

  const exams = degree ? [...examNames(k, degree.entranceExams), ...(degree.entranceExams.length ? [] : degree.otherEntrance.slice(0, 2))] : [];
  const showDiploma = diploma && (!stream || openTo(diplomaCard!, stream));
  if (level === "10th") {
    if (showDiploma && diploma.level === "after-10th") text.push(`You can start right after Class 10 with this diploma: ${diplomaCard!.shortName} (${diploma.duration}).`);
    if (degree) {
      const needs = degree.eligibleStreams.length === STREAMS.length ? "any stream" : degree.eligibleStreams.map((x) => streamOf(x).short).join(" or ");
      text.push(`Or finish Class 11 and 12 with ${needs}, then join ${degreeCard!.shortName}. It takes ${degree.duration}.`);
    }
  } else if (degree) {
    text.push(`The main route is ${degreeCard!.shortName}. It takes ${degree.duration}, and you study things like ${joined(degree.coreSubjects.slice(0, 3).map(lower))}.`);
    if (exams.length) text.push(`To get in, prepare for ${joined(exams.slice(0, 3))}. Check each exam's official website for this year's form and rules.`);
    if (showDiploma) text.push(`Want something shorter? There is also a diploma: ${diplomaCard!.shortName} (${diploma.duration}).`);
  } else if (diploma) {
    text.push(`You can do this diploma: ${diplomaCard!.shortName} (${diploma.duration}). ${diploma.admissionRoute}`);
  }
  const jobs = item.careers.slice(0, 2).map((c) => lower(c.title));
  if (jobs.length) text.push(`Jobs it can lead to: ${jobs.join(", ")}.`);
  text.push("One honest note: this information is still being checked, so please confirm the rules officially before you apply.");

  const choices: Choice[] = [];
  if (degree?.collegeList) choices.push({ label: "Show me colleges", send: `${degreeCard!.shortName} colleges` });
  if (degreeCard && diplomaCard) choices.push({ label: "Degree or diploma?", send: `${diplomaCard.shortName} vs ${degreeCard.shortName}` });
  if (!stream && level !== "10th") {
    choices.push(...(["pcm", "pcb", "commerce", "arts"] as const).map((s) => ({ label: `I studied ${streamOf(s).short}`, send: `can i do ${topic} after ${s}` })));
  }
  choices.push(startChoice);

  const cards = hits.filter((c) => (c.type === "degree" || c.type === "diploma") && (!stream || openTo(c, stream))).slice(0, 4);
  return { text, cardsTitle: "Here are your options. Tap one to read more:", cards, choices };
}

async function notDirectly(k: Knowledge, stream: StreamSlug, main: Card, hits: Card[]): Promise<Reply> {
  const short = streamOf(stream).short;
  const rules = await k.switchRules();
  const rule = rules.find((r) => r.to === main.category && (r.from as string[]).includes(stream));
  const open = hits.filter((c) => openTo(c, stream)).slice(0, 4);
  const text = [`I can see this matters to you. Honestly, ${main.shortName} is not directly open after ${short}.`];
  if (rule) {
    text.push(rule.explanation);
    if (rule.steps.length) text.push(`What you can try: ${rule.steps.join(" ")}`);
  } else {
    text.push(`It is usually for ${joined(main.streams.map((s) => streamOf(s).short))} students. Please check the official rules, because some colleges differ.`);
  }
  text.push("Don't lose heart. There is often another road to the same kind of work.");
  return {
    text,
    cardsTitle: open.length ? `Related options that are open to ${short}:` : undefined,
    cards: open.length ? open : [main],
    links: [{ label: "See Switch Streams", to: "/switch-streams" }],
    choices: [{ label: `What can I do after ${short}?`, send: `12th ${stream} options` }],
  };
}

async function aboutExam(k: Knowledge, card: Card, hits: Card[]): Promise<Reply> {
  const exam = (await k.item("exam", card.slug)) as Exam;
  return {
    text: [
      `Sure! ${exam.shortName} is the ${exam.fullName}, conducted by ${exam.conductingBody}.`,
      exam.summary,
      `Who can write it: ${exam.eligibility}`,
      `When: ${exam.usualMonths}`,
      "A small tip: start with the syllabus and past papers, a little every day.",
    ],
    cardsTitle: "Open the full page for the pattern and preparation:",
    cards: [card, ...hits.slice(1, 3)],
  };
}

async function aboutStream(k: Knowledge, card: Card): Promise<Reply> {
  const s = (await k.item("stream", card.slug)) as Stream;
  return {
    text: [
      `Happy to help! In ${s.shortName} you mainly study ${joined(s.subjects.compulsory)}.`,
      `It suits you if ${lower(s.bestIf[0]!)}.`,
      "Think about which subjects you actually enjoy, not just what others suggest.",
    ],
    cards: [card],
    choices: [{ label: `What comes after ${s.shortName}?`, send: `12th ${card.slug} options` }],
  };
}
