import { z } from "zod";
import { base } from "./common.schema";
import { list, slugs, stream, text } from "./fields";

export const streamSchema = z.object({
  ...base,
  slug: stream,
  subjects: z.object({ compulsory: z.array(text).min(1), optional: list }),
  coreTopics: z.array(z.object({ subject: text, topics: z.array(text).min(1) })).min(1),
  examsToPrepare: slugs,
  degreeCategories: slugs,
});
