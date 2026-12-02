import { type Card } from "@app/shared";
import MiniSearch from "minisearch";
import { SYNONYMS } from "./synonyms";

export function buildSearch(cards: Card[]) {
  const mini = new MiniSearch<Card>({
    fields: ["name", "shortName", "aliases", "summary", "interests", "careers", "specialisations"],
    extractField: (doc, field) => {
      const value = doc[field as keyof Card];
      return Array.isArray(value) ? value.join(" ") : ((value as string | undefined) ?? "");
    },
  });
  mini.addAll(cards);
  const byId = new Map(cards.map((c) => [c.id, c]));

  return (query: string): Card[] => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const options = {
      boost: { shortName: 4, name: 3, aliases: 3, interests: 1.5, careers: 1, specialisations: 2 },
      prefix: (term: string) => term.length > 1,
      fuzzy: (term: string) => (term.length > 3 ? 0.2 : false),
    };
    let hits = mini.search(q, { ...options, combineWith: "AND" });
    const extra = q.split(/\s+/).map((w) => SYNONYMS[w]).filter(Boolean).join(" ");
    if (extra) {
      const seen = new Set(hits.map((h) => h.id));
      hits = [...hits, ...mini.search(extra, { ...options, prefix: false, fuzzy: false }).filter((h) => !seen.has(h.id))];
    }
    if (!hits.length) hits = mini.search(q, options);
    return hits.map((h) => byId.get(h.id)!).filter(Boolean);
  };
}
