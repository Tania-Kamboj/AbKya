import { type Card } from "@app/shared";
import { rankCards } from "./relevance";

export const examsFor = (cards: Card[], s: string) => rankCards(cards.filter((c) => c.type === "exam" && c.levels.includes("after-12th") && c.streams.includes(s)), s);

export const diplomasFor = (cards: Card[], s: string) => rankCards(cards.filter((c) => c.type === "diploma" && c.levels.includes("after-12th") && c.streams.includes(s)), s);

export const degreesFor = (cards: Card[], s: string) => rankCards(cards.filter((c) => c.type === "degree" && !c.entryAfter && c.streams.includes(s)), s);
