import { type Category, type CollegeList, type Degree, type Diploma, type Exam, type Stream, type SwitchRule } from "@app/shared";

export interface Content {
  streams: Stream[];
  categories: Category[];
  degrees: Degree[];
  diplomas: Diploma[];
  exams: Exam[];
  switchRules: SwitchRule[];
  colleges: CollegeList[];
}

export interface Report {
  content: Content;
  errors: string[];
  warnings: string[];
}
