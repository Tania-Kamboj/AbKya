import type { BookmarkDto, ItemType } from "@app/shared";
import { api } from "./http";

export const bookmarkService = {
  list: () => api<{ bookmarks: BookmarkDto[] }>("/bookmarks"),
  add: (item: { itemType: ItemType; itemSlug: string }) => api("/bookmarks", "POST", item),
  remove: (itemType: ItemType, itemSlug: string) => api(`/bookmarks/${itemType}/${itemSlug}`, "DELETE"),
};
