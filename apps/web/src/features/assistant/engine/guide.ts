// The button-by-button questions.
import { STREAMS } from "@app/shared";
import { rankCards } from "../../explore/relevance";
import type { Card, GuideState, Knowledge, Reply } from "./types";
import { INTERESTS } from "./words";

const KIND_LABEL = { degree: "Degrees", diploma: "Diplomas", exam: "Exams" } as const;

const matches = (card: Card, interest: (typeof INTERESTS)[number]) =>
  card.type === "degree" ? interest.categories.includes(card.category ?? "") : card.type === "diploma" && !!interest.field && card.field === interest.field;

const afterTwelfth = (k: Knowledge, stream: string) => k.cards.filter((c) => c.levels.includes("after-12th") && !c.entryAfter && c.streams.includes(stream));

export const startChoice = { label: "Help me choose", step: {} };

export function guide(state: GuideState, k: Knowledge): Reply {
  if (!state.level) {
    return {
      text: ["Let us narrow it down. Where are you now?"],
      choices: [{ label: "10th done", step: { level: "10th" } }, { label: "12th done", step: { level: "12th" } }],
    };
  }
  if (state.level === "10th") {
    return {
      text: ["After Class 10 you can pick a stream for Class 11 and 12, or start a diploma or ITI trade right away."],
      cards: rankCards(k.cards.filter((c) => c.type === "stream"), "after-10th"),
      links: [{ label: "Diplomas and ITI after 10th", to: "/after-10th?tab=diploma" }, { label: "Open After 10th", to: "/after-10th" }],
    };
  }
  if (!state.stream) {
    return { text: ["Which stream did you study?"], choices: STREAMS.map((s) => ({ label: s.short, step: { ...state, stream: s.slug } })) };
  }
  const stream = STREAMS.find((s) => s.slug === state.stream)!;
  const open = afterTwelfth(k, stream.slug);
  if (!state.interest) {
    return {
      text: [`You studied ${stream.short}. What do you enjoy the most?`],
      choices: INTERESTS.filter((i) => open.some((c) => matches(c, i))).map((i) => ({ label: i.label, step: { ...state, interest: i.id } })),
    };
  }
  const interest = INTERESTS.find((i) => i.id === state.interest)!;
  const found = open.filter((c) => matches(c, interest));
  if (!state.kind) {
    return {
      text: ["Do you want a degree or a shorter diploma?"],
      choices: (["degree", "diploma"] as const)
        .map((kind) => ({ kind, count: found.filter((c) => c.type === kind).length }))
        .filter((x) => x.count)
        .map((x) => ({ label: `${KIND_LABEL[x.kind]} (${x.count})`, step: { ...state, kind: x.kind } })),
    };
  }
  const result = rankCards(found.filter((c) => c.type === state.kind), stream.slug);
  return {
    text: [`${result.length} ${KIND_LABEL[state.kind].toLowerCase()} match ${interest.label.toLowerCase()} after ${stream.short}. Here are some to begin with.`],
    cards: result.slice(0, 6),
    links: [{ label: `See all ${KIND_LABEL[state.kind].toLowerCase()} after ${stream.short}`, to: `/after-12th/${stream.slug}/${state.kind === "degree" ? "graduation" : "diplomas"}` }],
    choices: [{ label: "Try another interest", step: { level: "12th", stream: stream.slug } }],
  };
}
