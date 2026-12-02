import { type Card } from "@app/shared";
import { describe, expect, it } from "vitest";
import { rankCards, rankCategories, rankFields } from "./relevance";

const degree = (slug: string, category: string) => ({ type: "degree", slug, name: slug, category, streams: ["pcb"] }) as unknown as Card;

describe("stream relevance", () => {
  it("shows medical fields before arts for PCB", () => {
    const out = rankCategories([{ slug: "arts-humanities" }, { slug: "nursing-allied" }, { slug: "medical" }], "pcb");
    expect(out.map((c) => c.slug)).toEqual(["medical", "nursing-allied", "arts-humanities"]);
  });

  it("puts the best-known course first", () => {
    const out = rankCards([degree("ba-hindi", "arts-humanities"), degree("bams", "medical"), degree("mbbs", "medical")], "pcb");
    expect(out.map((c) => c.slug)).toEqual(["mbbs", "bams", "ba-hindi"]);
  });

  it("orders diploma fields by stream", () => {
    expect(rankFields(["Computers & IT", "Business, Finance & Office"], "commerce")[0]).toBe("Business, Finance & Office");
  });
});
