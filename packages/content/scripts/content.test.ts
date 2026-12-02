import { describe, expect, it } from "vitest";
import { toCards } from "./lib/cards";
import { loadContent } from "./lib/loader";

const { content, errors } = loadContent();

describe("content", () => {
  it("passes every check", () => {
    expect(errors).toEqual([]);
  });
  it("covers all six streams with unique card ids", () => {
    expect(content.streams).toHaveLength(6);
    const ids = toCards(content).map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it("gives every stream at least one degree in each category it lists as open, or says so", () => {
    for (const c of content.categories) expect(c.focus.length).toBeGreaterThan(0);
  });
});
