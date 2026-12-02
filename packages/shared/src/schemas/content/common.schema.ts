import { z } from "zod";
import { list, slug, text } from "./fields";

export const sourceSchema = z.object({
  label: text,
  url: z.url(),
  type: z.enum(["official", "regulator", "university", "secondary"]).default("official"),
});

export const verified = {
  sources: z.array(sourceSchema).min(1),
  lastVerified: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable().default(null),
  verifiedBy: z.string().nullable().default(null),
  status: z.enum(["draft", "review", "published"]).default("draft"),
};

/** Branches a student can move into with this course, e.g. criminal law. */
export const specialisations = z.array(z.object({ name: text, description: text })).default([]);

export const base = {
  ...verified,
  slug,
  name: text,
  shortName: text,
  aliases: list,
  summary: text.max(160),
  bestIf: z.array(text).min(1),
  notForYouIf: list,
  interests: list,
  careers: z.array(z.object({ title: text, description: text.optional() })).default([]),
};
