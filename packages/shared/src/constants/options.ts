export const ITEM_TYPES = ["stream", "degree", "diploma", "exam"] as const;

export type ItemType = (typeof ITEM_TYPES)[number];

export const CLASS_LEVELS = ["class-10", "class-11", "class-12", "passed-12", "other"] as const;

export const FEEDBACK_CATEGORIES = ["bug", "idea", "content", "other"] as const;
