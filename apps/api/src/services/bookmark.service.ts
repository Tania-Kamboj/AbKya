import type { ItemType } from "@app/shared";
import { SLUGS } from "@app/shared/slugs";
import * as bookmarks from "../repositories/bookmark.repository";
import { HttpError } from "../utils/http-error";
import { toBookmarkDto } from "../utils/mappers";

const MAX_BOOKMARKS = 300;

export async function list(userId: string, type?: ItemType) {
  return (await bookmarks.findByUser(userId, type)).map(toBookmarkDto);
}

export async function add(userId: string, itemType: ItemType, itemSlug: string) {
  if (!SLUGS[itemType].includes(itemSlug)) throw new HttpError(404, "unknown_item", "This option no longer exists");
  const key = { userId, itemType, itemSlug };
  if (await bookmarks.exists(key)) return;
  if ((await bookmarks.countByUser(userId)) >= MAX_BOOKMARKS) {
    throw new HttpError(400, "limit_reached", "Your wishlist is full. Remove something first.");
  }
  await bookmarks.upsert(key);
}

export function remove(userId: string, itemType: ItemType, itemSlug: string) {
  return bookmarks.remove({ userId, itemType, itemSlug });
}
