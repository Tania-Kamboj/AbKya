import { z } from "zod";
import { verified } from "./common.schema";
import { slug, text } from "./fields";

/** Details are optional on purpose: leave a field out until it has been checked. */
export const collegeSchema = z.object({
  slug,
  name: text,
  city: text,
  state: text,
  rank: z.number().int().positive(),
  ownership: z.enum(["government", "private"]),
  admission: text,
  website: z.url().optional(),
  eligibility: text.optional(),
  fees: text.optional(),
  placement: text.optional(),
  hostel: text.optional(),
  attendance: text.optional(),
});

export const collegeListSchema = z.object({
  ...verified,
  slug,
  title: text,
  year: z.number().int(),
  note: text,
  colleges: z.array(collegeSchema).min(1),
});
