import { z } from "zod";
import { base, sourceSchema } from "./common.schema";
import { list, stream, text } from "./fields";

export const examSchema = z.object({
  ...base,
  fullName: text,
  conductingBody: text,
  officialWebsite: z.url(),
  scope: z.enum(["national", "state", "institute", "professional", "defence"]),
  levels: z.array(z.enum(["after-10th", "after-12th"])).min(1),
  eligibleStreams: z.array(stream).default([]),
  frequency: text,
  usualMonths: text,
  mode: text,
  eligibility: text,
  pattern: z
    .object({
      duration: text,
      sections: z.array(z.object({ subject: text, questions: text, marks: text })).min(1),
      marking: text,
      notes: z.string().optional(),
    })
    .optional(),
  subjects: list,
  prepStrategy: z.array(text).min(1),
  freeResources: z.array(sourceSchema).default([]),
});
