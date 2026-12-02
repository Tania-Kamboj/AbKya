import { describe, expect, it } from "vitest";
import type { ItemByType, ItemType } from "@app/shared";
import { toCards } from "../../../../../../packages/content/scripts/lib/cards";
import { loadContent } from "../../../../../../packages/content/scripts/lib/loader";
import { guide } from "./guide";
import { createAssistant } from "./respond";
import type { Knowledge, Reply } from "./types";

const { content } = loadContent();
const tables = { stream: content.streams, degree: content.degrees, diploma: content.diplomas, exam: content.exams };
const knowledge: Knowledge = {
  cards: toCards(content),
  categories: content.categories,
  switchRules: async () => content.switchRules,
  colleges: async () => content.colleges,
  item: async <T extends ItemType>(type: T, slug: string) => tables[type].find((i) => i.slug === slug) as ItemByType[T],
};
const ask = createAssistant(knowledge);
const ids = (r: Reply) => r.cards?.map((c) => c.id) ?? [];
const words = (r: Reply) => r.text.join(" ");
const links = (r: Reply) => r.links?.map((l) => l.to) ?? [];

describe("free helper", () => {
  it.each([
    ["doctor banna hai", "degree:mbbs"],
    ["mujhe vakil banna hai", "degree:ba-llb"],
    ["pilot kaise bane", "degree:commercial-pilot"],
    ["graphic design diploma", "diploma:dip-graphic-design"],
    ["neet", "exam:neet-ug"],
  ])("understands %s", async (question, id) => {
    expect(ids(await ask(question))).toContain(id);
  });

  it("answers a long question in sentences before listing options", async () => {
    const r = await ask("i have done arts in 12th and now i want to do fashion design.. can i pursue that?? if yeas.. then tell me about how can i do that");
    expect(r.text[0]).toContain("Yes, you can");
    expect(r.text[0]).toContain("fashion design");
    expect(words(r)).toContain("B.Des");
    expect(words(r)).toMatch(/NIFT|NID/);
    expect(ids(r)).toContain("degree:bdes-fashion");
    expect(r.cardsTitle).toBeDefined();
  });

  it("is honest when a course is not open to the stream", async () => {
    const r = await ask("i did arts and i want to be a doctor, can i?");
    expect(words(r)).toContain("not directly open");
    expect(words(r)).not.toContain("Yes, you can");
  });

  it("compares two courses from their own pages", async () => {
    const r = await ask("BCA vs B.Tech CSE");
    expect(r.table?.heads).toEqual(["BCA", "B.Tech CSE"]);
    expect(r.table?.rows.map((row) => row[0])).toContain("Duration");
  });

  it("answers stream switching from the rules", async () => {
    expect(words(await ask("Can I switch from commerce to design?"))).toContain("Open to you");
    expect(words(await ask("commerce se engineering"))).toContain("Needs an extra step");
  });

  it("shows lateral entry", async () => {
    const r = await ask("lateral entry after D.Pharm");
    expect(ids(r)).toContain("degree:bpharm");
  });

  it("never guesses fees, dates or salaries", async () => {
    for (const q of ["MBBS ki fees kitni hai", "JEE Main exam date", "software engineer salary"]) {
      const r = await ask(q);
      expect(words(r)).toContain("will not guess");
      expect(words(r)).not.toMatch(/₹|lakh|LPA/);
    }
  });

  it("does not choose a best college", async () => {
    const r = await ask("best college for B.Tech CSE");
    expect(words(r)).toContain("do not pick");
    expect(links(r)).toContain("/degrees/btech-cse/colleges");
  });

  it("summarises a stream", async () => {
    const r = await ask("12th pcb options");
    expect(words(r)).toMatch(/\d+ degrees, \d+ diplomas/);
    expect(links(r)).toContain("/after-12th/pcb/diplomas");
  });

  it("shows a helpline when a student is in distress", async () => {
    for (const q of ["main fail ho gaya, marna hai", "I feel hopeless", "i want to die"]) {
      expect(words(await ask(q))).toContain("14416");
    }
  });

  it("admits when it does not understand", async () => {
    const r = await ask("qzxv blorp");
    expect(words(r)).toContain("did not quite get that");
    expect(r.choices?.length).toBeGreaterThan(0);
  });

  it("guides a student with buttons to a result", () => {
    let reply = guide({}, knowledge);
    for (let step = 0; step < 4; step++) reply = guide(reply.choices![step === 0 ? 1 : 0]!.step!, knowledge);
    expect(reply.cards!.length).toBeGreaterThan(0);
  });
});
