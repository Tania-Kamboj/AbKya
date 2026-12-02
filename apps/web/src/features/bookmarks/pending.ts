import { type ItemType } from "@app/shared";

export type Pending = { itemType: ItemType; itemSlug: string };

/** The option a logged-out student tried to save; kept until they log in. */
export const pending = {
  get(): Pending | null {
    try {
      return JSON.parse(sessionStorage.getItem("pending-bookmark") ?? "null");
    } catch {
      return null;
    }
  },
  set(value: Pending | null) {
    try {
      if (value) sessionStorage.setItem("pending-bookmark", JSON.stringify(value));
      else sessionStorage.removeItem("pending-bookmark");
    } catch {
      /* private mode */
    }
  },
};
