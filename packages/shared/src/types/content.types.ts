import { z } from "zod";
import { type ItemType } from "../constants/options";
import { categorySchema } from "../schemas/content/category.schema";
import { collegeListSchema, collegeSchema } from "../schemas/content/college.schema";
import { sourceSchema } from "../schemas/content/common.schema";
import { degreeSchema } from "../schemas/content/degree.schema";
import { diplomaSchema, lateralOptionSchema } from "../schemas/content/diploma.schema";
import { examSchema } from "../schemas/content/exam.schema";
import { streamSchema } from "../schemas/content/stream.schema";
import { switchRuleSchema } from "../schemas/content/switch-rule.schema";

export type Source = z.infer<typeof sourceSchema>;

export type College = z.infer<typeof collegeSchema>;

export type CollegeList = z.infer<typeof collegeListSchema>;

export type LateralOption = z.infer<typeof lateralOptionSchema>;

export type Stream = z.infer<typeof streamSchema>;

export type Category = z.infer<typeof categorySchema>;

export type Degree = z.infer<typeof degreeSchema>;

export type Diploma = z.infer<typeof diplomaSchema>;

export type Exam = z.infer<typeof examSchema>;

export type SwitchRule = z.infer<typeof switchRuleSchema>;

export interface ItemByType {
  stream: Stream;
  degree: Degree;
  diploma: Diploma;
  exam: Exam;
}

/** Lightweight entry used for cards, wishlist and search. */
export interface Card {
  id: string; // "degree:btech-cse"
  type: ItemType;
  slug: string;
  name: string;
  shortName: string;
  summary: string;
  aliases: string[];
  interests: string[];
  careers: string[];
  specialisations?: string[];
  streams: string[];
  levels: ("after-10th" | "after-12th")[];
  category?: string;
  /** Entrance exams that admit to this course. */
  exams?: string[];
  scope?: string;
  /** Diploma field, used for filtering. */
  field?: string;
  entryAfter?: "diploma";
  duration?: string;
  draft: boolean;
}

export interface ContentIndex {
  builtAt: string;
  cards: Card[];
  categories: Category[];
}
