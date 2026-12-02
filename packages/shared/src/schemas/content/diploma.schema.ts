import { z } from "zod";
import { base, specialisations } from "./common.schema";
import { list, slug, slugs, stream, text } from "./fields";

/** A degree a diploma holder can join directly, without starting from the first year. */
export const lateralOptionSchema = z.object({
  degree: slug,
  joinYear: text,
  yearsLeft: text,
  requirements: z.array(text).min(1),
  admission: text,
});

export const diplomaSchema = z.object({
  ...base,
  level: z.enum(["after-10th", "after-12th"]),
  field: text,
  eligibleStreams: z.array(stream).default([]),
  duration: text,
  eligibility: text,
  admissionRoute: text,
  entranceExams: slugs,
  coreSubjects: z.array(text).min(1),
  specialisations,
  governmentExamsAfter: list,
  lateralEntry: z.array(lateralOptionSchema).default([]),
});
