import { type Card } from "@app/shared";

export const examsFor = (cards: Card[], s: string) => cards.filter((c) => c.type === "exam" && c.levels.includes("after-12th") && c.streams.includes(s));

export const diplomasFor = (cards: Card[], s: string) => cards.filter((c) => c.type === "diploma" && c.levels.includes("after-12th") && c.streams.includes(s));

export const degreesFor = (cards: Card[], s: string) => cards.filter((c) => c.type === "degree" && !c.entryAfter && c.streams.includes(s));
