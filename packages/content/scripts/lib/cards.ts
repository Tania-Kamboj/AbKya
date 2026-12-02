import { type Card, type Degree, type Diploma, type Exam, type Stream } from "@app/shared";
import { Content } from "./types";

export function toCards(c: Content): Card[] {
  const card = (type: Card["type"], i: Stream | Degree | Diploma | Exam, extra: Pick<Card, "streams" | "levels"> & Partial<Card>): Card => ({
    id: `${type}:${i.slug}`,
    type,
    slug: i.slug,
    name: i.name,
    shortName: i.shortName,
    summary: i.summary,
    aliases: i.aliases,
    interests: i.interests,
    careers: i.careers.map((x) => x.title),
    draft: i.status !== "published",
    ...extra,
  });
  return [
    ...c.streams.map((s) => card("stream", s, { streams: [s.slug], levels: ["after-10th"] })),
    ...c.degrees.map((d) => card("degree", d, { streams: d.eligibleStreams, levels: ["after-12th"], category: d.category, specialisations: d.specialisations.map((x) => x.name), duration: d.duration, exams: d.entranceExams, entryAfter: d.entryAfter })),
    ...c.diplomas.map((d) => card("diploma", d, { streams: d.eligibleStreams, levels: [d.level], duration: d.duration, exams: d.entranceExams, field: d.field, specialisations: d.specialisations.map((x) => x.name) })),
    ...c.exams.map((e) => card("exam", e, { streams: e.eligibleStreams, levels: e.levels, scope: e.scope })),
  ];
}
