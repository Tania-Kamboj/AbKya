import type { Card, Category, College, CollegeList, ItemByType, ItemType, SwitchRule } from "@app/shared";

export interface Link {
  label: string;
  to: string;
}

/** A button the student can tap instead of typing. */
export interface Choice {
  label: string;
  /** Text sent as the student's message, or the next step of the guided questions. */
  send?: string;
  step?: GuideState;
}

export interface Reply {
  text: string[];
  cardsTitle?: string;
  cards?: Card[];
  table?: { heads: [string, string]; rows: [string, string, string][] };
  links?: Link[];
  external?: { label: string; href: string }[];
  choices?: Choice[];
}

export interface GuideState {
  level?: "10th" | "12th";
  stream?: string;
  interest?: string;
  kind?: "degree" | "diploma" | "exam";
}

export interface Knowledge {
  cards: Card[];
  categories: Category[];
  switchRules: () => Promise<SwitchRule[]>;
  colleges: () => Promise<CollegeList[]>;
  item: <T extends ItemType>(type: T, slug: string) => Promise<ItemByType[T]>;
}

export type { Card, College };
