// Turns database records into the safe shapes the website receives.
import type { BookmarkDto, FeedbackDto, ItemType, PublicUser } from "@app/shared";
import type { UserDoc } from "../models";

const stamp = (d: unknown) => (d instanceof Date ? d.toISOString() : "");

export const toPublicUser = (u: UserDoc): PublicUser => ({
  id: u.id,
  name: u.name,
  email: u.email,
  classLevel: (u.classLevel ?? null) as PublicUser["classLevel"],
  stream: (u.stream ?? null) as PublicUser["stream"],
  state: u.state,
  city: u.city,
});

export const toBookmarkDto = (b: { itemType: string; itemSlug: string; get(path: "createdAt"): unknown }): BookmarkDto => ({
  itemType: b.itemType as ItemType,
  itemSlug: b.itemSlug,
  createdAt: stamp(b.get("createdAt")),
});

export const toFeedbackDto = (f: { id?: string; category: string; message: string; status: string; get(path: "createdAt"): unknown }): FeedbackDto => ({
  id: f.id!,
  category: f.category,
  message: f.message,
  status: f.status,
  createdAt: stamp(f.get("createdAt")),
});
