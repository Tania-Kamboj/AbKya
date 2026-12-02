import { z } from "zod";
import { verified } from "./common.schema";
import { list, slug, stream, text } from "./fields";

export const switchRuleSchema = z.object({
  ...verified,
  slug,
  from: z.array(stream).min(1),
  to: slug,
  toLabel: text,
  verdict: z.enum(["open", "extra-step", "closed"]),
  explanation: text,
  steps: list,
});
