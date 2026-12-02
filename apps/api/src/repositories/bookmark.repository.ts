import type { ItemType } from "@app/shared";
import { Bookmark } from "../models";

interface Key {
  userId: string;
  itemType: ItemType;
  itemSlug: string;
}

export const findByUser = (userId: string, itemType?: ItemType) =>
  Bookmark.find({ userId, ...(itemType ? { itemType } : {}) }).sort({ createdAt: -1 });
export const exportByUser = (userId: string) => Bookmark.find({ userId }).select("itemType itemSlug createdAt -_id").lean();
export const countByUser = (userId: string) => Bookmark.countDocuments({ userId });
export const exists = async (key: Key) => !!(await Bookmark.exists(key));
export const upsert = (key: Key) => Bookmark.updateOne(key, { $setOnInsert: key }, { upsert: true });
export const remove = (key: Key) => Bookmark.deleteOne(key);
export const deleteByUser = (userId: string) => Bookmark.deleteMany({ userId });
