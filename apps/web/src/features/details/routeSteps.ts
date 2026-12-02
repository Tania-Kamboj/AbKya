import { type Card, type Degree, type Diploma, type Exam, type ItemType, type Stream } from "@app/shared";
import { Item } from "../../types/content";

const join = (list: string[], max = 3) => list.slice(0, max).join(", ");

export function routeSteps(type: ItemType, item: Item, cards: Card[]) {
  const names = (t: ItemType, slugs: string[]) => join(slugs.map((s) => cards.find((c) => c.type === t && c.slug === s)?.shortName).filter(Boolean) as string[]);
  const jobs = join(item.careers.map((c) => c.title));
  const steps: { title: string; text: string }[] = [];
  if (type === "stream") {
    const s = item as Stream;
    steps.push({ title: "You are here", text: "Class 10" }, { title: `Class 11 and 12: ${s.shortName}`, text: join(s.subjects.compulsory, 5) }, { title: "Exams to aim for", text: names("exam", s.examsToPrepare) || "Depends on the course you choose" });
  } else if (type === "degree") {
    const d = item as Degree;
    steps.push({ title: "You are here", text: "Class 12" }, { title: "Get admission", text: names("exam", d.entranceExams) || d.otherEntrance[0] || "As per the college" }, { title: d.shortName, text: d.duration });
    if (d.higherStudies.length) steps.push({ title: "Study further (optional)", text: join(d.higherStudies) });
  } else if (type === "diploma") {
    const d = item as Diploma;
    steps.push({ title: "You are here", text: d.level === "after-10th" ? "Class 10" : "Class 12" }, { title: "Get admission", text: d.admissionRoute }, { title: d.shortName, text: d.duration });
    if (d.lateralEntry.length) steps.push({ title: "Optional: lateral entry", text: `Continue to ${names("degree", d.lateralEntry.map((o) => o.degree))}` });
  } else {
    const e = item as Exam;
    steps.push({ title: "You are here", text: e.levels.includes("after-10th") ? "Class 10" : "Class 11 or 12" }, { title: e.shortName, text: e.usualMonths });
  }
  if (jobs) steps.push({ title: "Work you can do", text: jobs });
  return steps;
}
