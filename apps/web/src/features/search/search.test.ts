import { describe, expect, it } from "vitest";
import { toCards } from "../../../../../packages/content/scripts/lib/cards";
import { loadContent } from "../../../../../packages/content/scripts/lib/loader";
import { buildSearch } from "./buildSearch";

const search = buildSearch(toCards(loadContent().content));

const top = (q: string) => search(q).slice(0, 6).map((c) => c.id);

describe("search", () => {
  it.each([
    ["doctor", "degree:mbbs"],
    ["neet", "exam:neet-ug"],
    ["CA", "exam:ca-foundation"],
    ["drawing", "degree:bdes"],
    ["pilot", "degree:commercial-pilot"],
    ["nursing", "degree:bsc-nursing"],
    ["army", "exam:nda"],
    ["lawyer", "degree:ba-llb"],
    ["jee mian", "exam:jee-main"],
    ["polytechnic", "exam:polytechnic-entrance"],
  ])("finds the right result for %s", (query, id) => {
    expect(top(query)).toContain(id);
  });
  it("returns nothing for empty or nonsense input", () => {
    expect(search("   ")).toEqual([]);
    expect(search("qzxvkw")).toEqual([]);
  });
});
