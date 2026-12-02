import { z } from "zod";
import { base, specialisations } from "./common.schema";
import { list, slug, slugs, stream, text } from "./fields";

export const degreeSchema = z.object({
  ...base,
  category: slug,
  eligibleStreams: z.array(stream).min(1),
  duration: text,
  eligibility: text,
  entranceExams: slugs,
  otherEntrance: list,
  coreSubjects: z.array(text).min(1),
  specialisations,
  governmentExamsAfter: list,
  higherStudies: list,
  /** Which college list (data/colleges) applies to this course. */
  collegeList: slug.optional(),
  /** Set for courses joined after a diploma, so they are not listed after Class 12. */
  entryAfter: z.enum(["diploma"]).optional(),
});
